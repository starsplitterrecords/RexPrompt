#!/usr/bin/env python3
"""Integration tests for the issue grading adapter and the grading engine.

Run: python3 tools/test_grade_issue_masters.py   (needs tools/requirements-mastering.txt)
Each test builds a synthetic repository root; no production data is read or written.
"""
import hashlib
import json
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace

import numpy as np
from PIL import Image, ImageCms

sys.path.insert(0, str(Path(__file__).resolve().parent))
import grade_issue_masters as gim  # noqa: E402
import series_color  # noqa: E402

ICC = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()
SERIES, ISSUE = "test-series", "test-series-i01"
UNITS = ["T_I01_COVER", "T_I01_P01", "T_I01_P02", "T_I01_P03"]


def blob(data):
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def png16_rgb(height, width):
    """A genuine 16-bit-per-channel RGB PNG with an sRGB ICC chunk (Pillow cannot write one)."""
    import struct
    import zlib

    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)
    row = b"\x00" + b"\x75\x30\x40\x00\x20\x00" * width
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 16, 2, 0, 0, 0))
            + chunk(b"iCCP", b"sRGB\x00\x00" + zlib.compress(ICC))
            + chunk(b"IDAT", zlib.compress(row * height)) + chunk(b"IEND", b""))


def page_pixels(seed, alpha=False):
    rng = np.random.default_rng(seed)
    x = rng.integers(40, 216, size=(96, 60, 3), dtype=np.uint8)
    x[:10] = 255          # white band (neutral protection)
    x[-10:] = 0           # black band
    if alpha:
        a = np.full((96, 60, 1), 255, np.uint8)
        a[20:30] = 0
        x = np.concatenate([x, a], axis=2)
    return x


class Repo:
    """Minimal RexPrompt-shaped root: book manifest, drafts manifest, byte locks, images."""

    def __init__(self, root, formats=None, untagged=(), alpha=(), other_series_unit=False):
        self.root = Path(root)
        formats = formats or {}
        drafts, locks = {}, {}
        for i, unit in enumerate(UNITS):
            ext = formats.get(unit, "png")
            rel = f"production/drafts/{SERIES}/{ISSUE}/{unit.lower()}.{ext}"
            path = self.root / rel
            path.parent.mkdir(parents=True, exist_ok=True)
            img = Image.fromarray(page_pixels(i, alpha=unit in alpha))
            kwargs = {} if unit in untagged else {"icc_profile": ICC}
            if ext == "jpg":
                img.convert("RGB").save(path, format="JPEG", quality=95, **kwargs)
            else:
                img.save(path, format="PNG", **kwargs)
            key = f"{SERIES}::{ISSUE}::{unit}"
            drafts[key] = {"seriesId": SERIES, "issueId": ISSUE, "recipeId": unit, "status": "approved-production-draft",
                           "image": rel, "mimeType": "image/jpeg" if ext == "jpg" else "image/png"}
            locks[key] = {"image": rel, "gitBlobSha": blob(path.read_bytes())}
        if other_series_unit:
            rel = "production/drafts/other/other-i01/o_p01.png"
            (self.root / rel).parent.mkdir(parents=True, exist_ok=True)
            Image.fromarray(page_pixels(9)).save(self.root / rel, icc_profile=ICC)
            drafts["other::other-i01::O_P01"] = {"seriesId": "other", "issueId": "other-i01", "recipeId": "O_P01",
                                                 "status": "approved-production-draft", "image": rel}
            locks["other::other-i01::O_P01"] = {"image": rel, "gitBlobSha": blob((self.root / rel).read_bytes())}
        self.write("production/book-manifests.json", {"issues": {f"{SERIES}::{ISSUE}": {"units": UNITS}}})
        self.write("production/drafts/manifest.json", {"schemaVersion": 1, "drafts": drafts})
        self.write("tools/fixtures/approved-draft-blob-locks.json", {"schemaVersion": 1, "records": locks})
        self.drafts = drafts

    def write(self, rel, obj):
        p = self.root / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(obj, indent=2))

    def image(self, unit):
        return self.root / self.drafts[f"{SERIES}::{ISSUE}::{unit}"]["image"]

    def snapshot(self):
        return {u: self.image(u).read_bytes() for u in UNITS}


def plan(pages, **extra):
    p = {"schemaVersion": 1, "kind": gim.PLAN_KIND, "issue": f"{SERIES}::{ISSUE}",
         "seriesAnchor": "T_I01_P01", "identityAnchors": ["T_I01_P02"],
         "sceneFamilies": {"interior": {"anchor": "T_I01_P01", "grade": {}}},
         "pages": pages}
    p.update(extra)
    return p


def page(grade=None, family="interior", reason="test decision", **kw):
    d = {"sceneFamily": family, "reason": reason, "grade": grade if grade is not None else {}}
    d.update(kw)
    return d


class AdapterTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self.tmp.name)

    def tearDown(self):
        self.tmp.cleanup()

    def run_plan(self, repo, plan_obj, out="out", preview=None, evidence=None):
        plan_path = self.dir / "plans" / f"{out}.json"
        plan_path.parent.mkdir(parents=True, exist_ok=True)
        plan_path.write_text(json.dumps(plan_obj))
        args = SimpleNamespace(plan=str(plan_path), out=str(self.dir / out), preview_max=preview,
                               max_clip_increase=0.02, untagged_srgb_evidence=evidence)
        return gim.run(args, root=repo.root), self.dir / out

    def pixels(self, path):
        with Image.open(path) as im:
            return np.asarray(im)

    def output(self, record, out, unit):
        u = next(x for x in record["units"] if x["unit"] == unit)
        return out / u["output"]

    def test_non_identity_grade_changes_pixels_and_passes_technical_gate(self):
        repo = Repo(self.dir / "repo")
        record, out = self.run_plan(repo, plan({"T_I01_P01": page({"saturation": 0.8, "exposure": 0.15, "contrast": 1.08})}))
        self.assertEqual(record["state"], "graded-candidate-unapproved")
        self.assertTrue(record["validation"]["pass_technical"])
        src, dst = self.pixels(repo.image("T_I01_P01")), self.pixels(self.output(record, out, "T_I01_P01"))
        self.assertEqual(src.shape, dst.shape)
        mid = slice(12, 84)
        self.assertGreater(np.abs(src[mid].astype(int) - dst[mid].astype(int)).mean(), 2)
        with Image.open(self.output(record, out, "T_I01_P01")) as im:
            self.assertEqual(im.format, "PNG")
            self.assertEqual(im.info.get("icc_profile"), series_color.ICC)

    def test_identity_grade_is_pixel_exact(self):
        repo = Repo(self.dir / "repo")
        record, out = self.run_plan(repo, plan({"T_I01_P02": page({})}))
        self.assertTrue(np.array_equal(self.pixels(repo.image("T_I01_P02")), self.pixels(self.output(record, out, "T_I01_P02"))))

    def test_per_page_overrides_merge_over_family_and_defaults(self):
        repo = Repo(self.dir / "repo")
        p = plan({"T_I01_P01": page({"saturation": 0.9}), "T_I01_P02": page({"strength": 0})},
                 defaults={"contrast": 1.05},
                 sceneFamilies={"interior": {"anchor": "T_I01_P01", "grade": {"temperature": 0.02}}})
        record, out = self.run_plan(repo, p)
        g1 = next(u for u in record["units"] if u["unit"] == "T_I01_P01")["effectiveGrade"]
        self.assertEqual((g1["contrast"], g1["temperature"], g1["saturation"]), (1.05, 0.02, 0.9))
        self.assertTrue(np.array_equal(self.pixels(repo.image("T_I01_P02")), self.pixels(self.output(record, out, "T_I01_P02"))),
                        "strength 0 must hold the page unchanged")

    def test_protect_mask_preserves_exact_pixels(self):
        repo = Repo(self.dir / "repo")
        mask = Image.new("L", (60, 96), 0)
        mask.paste(255, (0, 40, 30, 60))
        (self.dir / "plans").mkdir(exist_ok=True)
        mask.save(self.dir / "plans" / "mask.png")
        record, out = self.run_plan(repo, plan({"T_I01_P01": page({"saturation": 0.6, "exposure": 0.3}, protectMask="mask.png")}))
        src, dst = self.pixels(repo.image("T_I01_P01")), self.pixels(self.output(record, out, "T_I01_P01"))
        self.assertTrue(np.array_equal(src[40:60, :30], dst[40:60, :30]))
        self.assertFalse(np.array_equal(src[40:60, 30:], dst[40:60, 30:]))

    def test_alpha_is_preserved(self):
        repo = Repo(self.dir / "repo", alpha={"T_I01_P03"})
        record, out = self.run_plan(repo, plan({"T_I01_P03": page({"saturation": 0.8})}))
        self.assertTrue(np.array_equal(self.pixels(repo.image("T_I01_P03"))[..., 3], self.pixels(self.output(record, out, "T_I01_P03"))[..., 3]))

    def test_untagged_source_requires_documented_evidence(self):
        repo = Repo(self.dir / "repo", untagged={"T_I01_P01"})
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({})}), out="a")
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({})}), out="b", evidence="too short")
        record, _ = self.run_plan(repo, plan({"T_I01_P01": page({})}), out="c",
                                  evidence="Reviewed export settings: generator writes sRGB without a tag")
        self.assertIn("assumed sRGB", record["units"][0]["sourceColorInterpretation"])
        self.assertTrue(record["untaggedSourceEvidence"])

    def test_sixteen_bit_source_is_rejected(self):
        repo = Repo(self.dir / "repo")
        path = repo.image("T_I01_P01")
        path.write_bytes(png16_rgb(96, 60))  # Pillow reads this as plain RGB; only the bit-depth check can reject it
        locks = json.loads((repo.root / "tools/fixtures/approved-draft-blob-locks.json").read_text())
        locks["records"][f"{SERIES}::{ISSUE}::T_I01_P01"]["gitBlobSha"] = blob(path.read_bytes())
        repo.write("tools/fixtures/approved-draft-blob-locks.json", locks)
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({})}))

    def test_jpeg_source_maps_to_png_output(self):
        repo = Repo(self.dir / "repo", formats={"T_I01_P02": "jpg"})
        record, out = self.run_plan(repo, plan({"T_I01_P02": page({"saturation": 0.9})}))
        u = record["units"][0]
        self.assertTrue(u["sourceImage"].endswith(".jpg") and u["output"].endswith(".png"))
        with Image.open(out / u["output"]) as im:
            self.assertEqual(im.format, "PNG")

    def test_approved_sources_are_never_modified(self):
        repo = Repo(self.dir / "repo")
        before = repo.snapshot()
        self.run_plan(repo, plan({u: page({"saturation": 0.7}) for u in UNITS[1:]}))
        self.assertEqual(before, repo.snapshot())

    def test_source_not_matching_lock_is_rejected(self):
        repo = Repo(self.dir / "repo")
        Image.fromarray(page_pixels(42)).save(repo.image("T_I01_P01"), icc_profile=ICC)
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({})}))

    def test_canonical_book_order_and_partial_scope(self):
        repo = Repo(self.dir / "repo")
        record, out = self.run_plan(repo, plan({"T_I01_P03": page({}), "T_I01_P01": page({})}))
        self.assertEqual([u["unit"] for u in record["units"]], ["T_I01_P01", "T_I01_P03"])
        self.assertEqual([u["readingOrder"] for u in record["units"]], [2, 4])
        self.assertEqual(sorted(p.name for p in (out / "source").iterdir()), ["002__T_I01_P01.png", "004__T_I01_P03.png"])
        self.assertTrue(record["partial"])
        self.assertEqual(record["omittedUnits"], ["T_I01_COVER", "T_I01_P02"])

    def test_units_outside_the_book_are_rejected(self):
        repo = Repo(self.dir / "repo")
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P99": page({})}))

    def test_anchor_from_another_series_is_rejected(self):
        repo = Repo(self.dir / "repo", other_series_unit=True)
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({})}, seriesAnchor="O_P01"))

    def test_invalid_parameters_and_unknown_keys_fail_without_a_record(self):
        repo = Repo(self.dir / "repo")
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({"saturation": 9})}), out="bad1")
        self.assertFalse((self.dir / "bad1" / "grade-record.json").exists())
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({"glow": 1})}), out="bad2")
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({}, extra=True)}), out="bad3")
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({}, reason=" ")}), out="bad4")

    def test_output_must_be_new_and_outside_canonical_storage(self):
        repo = Repo(self.dir / "repo")
        self.run_plan(repo, plan({"T_I01_P01": page({})}), out="once")
        with self.assertRaises(ValueError):
            self.run_plan(repo, plan({"T_I01_P01": page({})}), out="once")
        for inside in ("repo/production/drafts/x", "repo/production/masters"):
            with self.assertRaises(ValueError):
                self.run_plan(repo, plan({"T_I01_P01": page({})}), out=inside)

    def test_preview_is_not_a_master(self):
        repo = Repo(self.dir / "repo")
        record, out = self.run_plan(repo, plan({"T_I01_P01": page({"saturation": 0.8})}), preview=32)
        self.assertEqual(record["state"], "preview-not-a-master")
        self.assertIsNone(record["validation"])
        code = series_color.validate(SimpleNamespace(output=str(out / "preview"), source_dir=str(out / "source"),
                                                     report=str(self.dir / "pv.json"), max_clip_increase=0.02, assume_srgb=False))
        self.assertEqual(code, 1)

    def test_engine_rejects_output_filename_collision(self):
        src = self.dir / "flat"
        src.mkdir()
        Image.new("RGB", (8, 8), "red").save(src / "a.png", icc_profile=ICC)
        Image.new("RGB", (8, 8), "red").save(src / "a.jpg", icc_profile=ICC)
        engine_plan = {"schema_version": 1, "series_anchor": "x", "identity_anchors": ["x"], "order": ["a.jpg", "a.png"],
                       "scene_families": {"f": {"anchor": "x"}},
                       "pages": {n: {"scene_family": "f", "reason": "r", "grade": {}} for n in ("a.jpg", "a.png")}}
        (self.dir / "ep.json").write_text(json.dumps(engine_plan))
        with self.assertRaises(ValueError):
            series_color.apply(SimpleNamespace(input=str(src), plan=str(self.dir / "ep.json"), output=str(self.dir / "o"),
                                               preview_max=None, assume_srgb=False))

    def test_mastering_session_accepts_the_issue_grade_plan_shape(self):
        # The session maps a rexprompt-issue-grade-plan to per-unit grade proposals.
        text = (Path(__file__).resolve().parent / "issue_mastering_session.py").read_text()
        self.assertIn('look.get("kind")=="rexprompt-issue-grade-plan"', text)


if __name__ == "__main__":
    unittest.main(verbosity=2)
