#!/usr/bin/env python3
"""Export a GlobalComix upload package for one issue, as derivatives of approved artwork.

  python3 tools/export_globalcomix.py --issue azure-reach::azure-reach-s1 --out DIR [--allow-drafts]

Sources, per unit in complete-book order: the approved master (production/masters/manifest.json);
with --allow-drafts, the approved draft when no master exists. Source files are never modified.

Writes DIR/<issue>-globalcomix/:
  cover.jpg          the cover unit, uploaded separately
  pages/NNN.jpg      every other unit in book order
  <issue>.cbz        the pages as one archive
  manifest.json      source kind, source and output SHA-256, size and warnings per unit
Settings come from the globalcomix-web-v1 profile in production/mastering/publication-profiles.json.
"""
import argparse
import hashlib
import io
import json
import sys
import zipfile
from pathlib import Path

from PIL import Image, ImageCms

ROOT = Path(__file__).resolve().parents[1]
PROFILE_ID = "globalcomix-web-v1"


def read_json(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def sha256(b):
    return hashlib.sha256(b).hexdigest()


def to_srgb_rgb(img):
    """RGB pixels in sRGB. A tagged source is converted; an untagged one is left as is."""
    icc = img.info.get("icc_profile")
    converted = False
    if icc:
        src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
        desc = ImageCms.getProfileDescription(src).strip().lower()
        if "srgb" not in desc:
            img = ImageCms.profileToProfile(img.convert("RGB"), src, ImageCms.createProfile("sRGB"), outputMode="RGB")
            converted = True
    if img.mode in ("RGBA", "LA", "P"):
        rgba = img.convert("RGBA")
        bg = Image.new("RGB", rgba.size, (255, 255, 255))
        bg.paste(rgba, mask=rgba.getchannel("A"))
        img = bg
    else:
        img = img.convert("RGB")
    return img, bool(icc), converted


def encode(img, fmt, tagged):
    buf = io.BytesIO()
    kw = {"quality": fmt["quality"], "subsampling": 0 if fmt["chromaSubsampling"] == "4:4:4" else 2,
          "progressive": fmt["progressive"], "optimize": True}
    if tagged:
        kw["icc_profile"] = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()
    img.save(buf, "JPEG", **kw)
    return buf.getvalue()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--issue", required=True, help="<series>::<issue>")
    ap.add_argument("--out", required=True)
    ap.add_argument("--allow-drafts", action="store_true", help="Use approved drafts where no master exists")
    a = ap.parse_args()

    profile = read_json(ROOT / "production/mastering/publication-profiles.json")["profiles"][PROFILE_ID]
    book = read_json(ROOT / "production/book-manifests.json")["issues"].get(a.issue)
    if not book:
        sys.exit(f"ERROR: no complete-book manifest for {a.issue}")
    units = book["units"]
    structure = read_json(ROOT / "production/issue-structure.json").get("issues", {}).get(a.issue, {})
    roles = {u["unitId"]: u["role"] for u in structure.get("specialUnits", [])}
    drafts = read_json(ROOT / "production/drafts/manifest.json")["drafts"]
    masters = read_json(ROOT / "production/masters/manifest.json")["masters"]

    sources, missing = [], []
    for unit in units:
        key = f"{a.issue}::{unit}"
        m, d = masters.get(key), drafts.get(key)
        if m:
            sources.append((unit, "approved-master", ROOT / m["image"], m.get("sha256")))
        elif a.allow_drafts and d and d.get("status") == "approved-production-draft":
            sources.append((unit, "approved-draft", ROOT / d["image"], None))
        else:
            missing.append(unit)
    if missing:
        hint = "" if a.allow_drafts else " (no approved master; pass --allow-drafts to use approved drafts)"
        sys.exit(f"ERROR: {len(missing)} unit(s) have no usable source{hint}: {', '.join(missing)}")

    reader_w = profile["geometry"]["readerWidthSinglePx"]
    decoded, bad = [], []
    for unit, kind, path, expected in sources:
        raw = path.read_bytes()
        if expected and sha256(raw) != expected:
            bad.append(f"{unit}: master bytes do not match the recorded SHA-256")
            continue
        try:
            with Image.open(io.BytesIO(raw)) as im:
                im.load()
                decoded.append((unit, kind, path, raw, *to_srgb_rgb(im)))
        except OSError as e:
            bad.append(f"{unit}: {e} ({path.relative_to(ROOT)})")
    if bad:
        sys.exit("ERROR: source images that cannot be exported:\n  " + "\n  ".join(bad))

    issue_id = a.issue.split("::")[1]
    out = Path(a.out) / f"{issue_id}-globalcomix"
    (out / "pages").mkdir(parents=True, exist_ok=True)

    records, page_files, n = [], [], 0
    for unit, kind, path, raw, img, tagged, converted in decoded:
        jpg = encode(img, profile["format"], tagged)
        if roles.get(unit) == "cover":
            arc = "cover.jpg"
        else:
            n += 1
            arc = f"pages/{n:03d}.jpg"
            page_files.append(arc)
        (out / arc).write_bytes(jpg)
        warn = []
        if img.width < reader_w:
            warn.append(f"width {img.width} px is below the {reader_w} px reader width; readers will enlarge it")
        if not tagged:
            warn.append("source has no embedded colour profile; left untagged")
        records.append({"unit": unit, "role": roles.get(unit, "story"), "file": arc, "sourceKind": kind,
                        "source": str(path.relative_to(ROOT)), "sourceSha256": sha256(raw),
                        "width": img.width, "height": img.height, "convertedToSrgb": converted,
                        "sha256": sha256(jpg), "warnings": warn})

    cbz = out / f"{issue_id}.cbz"
    with zipfile.ZipFile(cbz, "w", zipfile.ZIP_STORED) as z:
        for arc in page_files:
            z.write(out / arc, Path(arc).name)
    manifest = {"schemaVersion": 1, "profile": PROFILE_ID, "issue": a.issue,
                "profileStatus": profile["status"], "cover": "cover.jpg" if "cover" in roles.values() else None,
                "pages": len(page_files), "cbz": cbz.name, "cbzSha256": sha256(cbz.read_bytes()), "units": records}
    (out / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
    kinds = {k: sum(r["sourceKind"] == k for r in records) for k in ("approved-master", "approved-draft")}
    print(json.dumps({"out": str(out), "pages": len(page_files), "cover": manifest["cover"], "sources": kinds,
                      "belowReaderWidth": sum(any("reader width" in w for w in r["warnings"]) for r in records)}, indent=2))


if __name__ == "__main__":
    main()
