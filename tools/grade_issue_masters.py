#!/usr/bin/env python3
"""Apply an explicit, reviewed color grade to an issue's approved pages.

RexPrompt adapter for tools/series_color.py (the deterministic grading engine).
It resolves the issue's canonical reading order from production/book-manifests.json,
takes only exact approved bytes (checked against the approved-bytes lock), stages
copies outside canonical storage, renders a preview or native-size graded PNGs with
the same engine, validates them, and writes a provenance record.

It never writes to production/drafts or production/masters and never approves or
registers anything. Graded output is a candidate; geometry, lettering and
continuity remain separate gates (production/approval-policy.json masterPolicy).

  python3 tools/grade_issue_masters.py --plan PLAN.json --out OUT_DIR --preview-max 1600
  python3 tools/grade_issue_masters.py --plan PLAN.json --out OUT_DIR

Plan (kind "rexprompt-issue-grade-plan", schemaVersion 1):
  {
    "schemaVersion": 1,
    "kind": "rexprompt-issue-grade-plan",
    "issue": "<seriesId>::<issueId>",
    "seriesAnchor": "<approved unit of the same series>",
    "identityAnchors": ["<approved unit>", ...],
    "defaults": {<grade parameters>},
    "sceneFamilies": {"<name>": {"anchor": "<approved unit>", "grade": {...}}},
    "pages": {"<unit>": {"sceneFamily": "<name>", "reason": "...", "grade": {...},
                         "protectMask": "<path relative to the plan>"}}
  }
Grade parameters and ranges: tools/series_color.py (RANGES, HUES).
"""
import argparse
import hashlib
import json
import shutil
import stat
import sys
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parent))
import series_color  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
PLAN_KIND = "rexprompt-issue-grade-plan"
PAGE_KEYS = {"sceneFamily", "reason", "grade", "protectMask"}
MASTER_SIZE = (2400, 3840)


class GradeError(ValueError):
    pass


def require(ok, msg):
    if not ok:
        raise GradeError(msg)


def sha256(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def git_blob_sha(data):
    return hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest()


def read_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def load_plan(path):
    plan = read_json(path)
    require(plan.get("schemaVersion") == 1 and plan.get("kind") == PLAN_KIND,
            f'Plan must be {{"schemaVersion": 1, "kind": "{PLAN_KIND}"}}')
    unknown = set(plan) - {"schemaVersion", "kind", "issue", "seriesAnchor", "identityAnchors",
                           "defaults", "sceneFamilies", "pages", "notes"}
    require(not unknown, f"Unknown plan keys: {sorted(unknown)}")
    require(isinstance(plan.get("issue"), str) and plan["issue"].count("::") == 1, "Plan needs issue '<series>::<issue>'")
    require(isinstance(plan.get("pages"), dict) and plan["pages"], "Plan needs at least one page decision")
    require(isinstance(plan.get("sceneFamilies"), dict) and plan["sceneFamilies"], "Plan needs scene families")
    require(plan.get("seriesAnchor") and isinstance(plan.get("identityAnchors"), list) and plan["identityAnchors"],
            "Record the series anchor and identity anchors")
    return plan


def resolve(plan, root):
    """Return ordered jobs for the plan's pages, using canonical book order and approved bytes."""
    series, issue = plan["issue"].split("::")
    books = read_json(root / "production/book-manifests.json")["issues"]
    drafts = read_json(root / "production/drafts/manifest.json")["drafts"]
    locks = read_json(root / "tools/fixtures/approved-draft-blob-locks.json")["records"]
    book = books.get(plan["issue"])
    require(book and book.get("units"), f"No complete-book manifest for {plan['issue']}")
    order = book["units"]
    require(len(order) == len(set(order)), "Book manifest has duplicate units")

    pages = plan["pages"]
    stray = [u for u in pages if u not in order]
    require(not stray, f"Plan pages not in the book: {stray}")

    def approved(unit, purpose):
        key = f"{series}::{issue}::{unit}"
        d = drafts.get(key)
        if d is None:  # anchors may come from other issues of the same series
            matches = [k for k, v in drafts.items() if v["seriesId"] == series and v["recipeId"] == unit]
            require(len(matches) == 1, f"{purpose} {unit}: no single approved draft in series {series}")
            key, d = matches[0], drafts[matches[0]]
        require(d["seriesId"] == series, f"{purpose} {unit} is not from series {series}")
        require(d.get("status") == "approved-production-draft", f"{purpose} {unit} is not an approved draft")
        path = (root / d["image"]).resolve()
        require(path.is_file(), f"{purpose} {unit}: image missing ({d['image']})")
        data = path.read_bytes()
        lock = locks.get(key)
        require(lock and lock["image"] == d["image"] and lock["gitBlobSha"] == git_blob_sha(data),
                f"{purpose} {unit}: bytes do not match the approved-bytes lock")
        return key, d, path, data

    anchors = {"seriesAnchor": plan["seriesAnchor"], "identityAnchors": plan["identityAnchors"]}
    anchor_records = []
    for unit in [plan["seriesAnchor"], *plan["identityAnchors"],
                 *[f.get("anchor") for f in plan["sceneFamilies"].values()]]:
        require(isinstance(unit, str) and unit, "Every anchor must be an approved unit ID")
        key, d, path, data = approved(unit, "Anchor")
        anchor_records.append({"unit": unit, "draftKey": key, "image": d["image"], "sha256": hashlib.sha256(data).hexdigest()})

    jobs = []
    for position, unit in enumerate(order, 1):
        if unit not in pages:
            continue
        page = pages[unit]
        require(isinstance(page, dict) and not set(page) - PAGE_KEYS, f"{unit}: unknown page keys")
        require(page.get("sceneFamily") in plan["sceneFamilies"], f"{unit}: unknown scene family")
        require(isinstance(page.get("reason"), str) and page["reason"].strip(), f"{unit}: a review reason is required")
        require("grade" in page, f"{unit}: explicit grade required ({{}} means inherit)")
        key, d, path, data = approved(unit, "Page")
        jobs.append({"position": position, "unit": unit, "draftKey": key, "draft": d, "path": path, "data": data, "page": page})
    omitted = [u for u in order if u not in pages]
    return series, issue, order, jobs, omitted, anchors, anchor_records


def stage(jobs, plan, plan_path, out):
    """Copy exact approved bytes into an isolated, ordered staging folder and build the engine plan."""
    src = out / "source"
    src.mkdir(parents=True)
    engine_pages, names = {}, []
    width = max(3, len(str(max(j["position"] for j in jobs))))
    masks = out / "masks"
    for j in jobs:
        ext = Path(j["draft"]["image"]).suffix.lower()
        name = f"{j['position']:0{width}d}__{j['unit']}{ext}"
        dest = src / name
        dest.write_bytes(j["data"])
        dest.chmod(stat.S_IRUSR | stat.S_IRGRP | stat.S_IROTH)
        j["staged"] = name
        names.append(name)
        page = {"scene_family": j["page"]["sceneFamily"], "reason": j["page"]["reason"], "grade": j["page"]["grade"]}
        if j["page"].get("protectMask"):
            mask_src = (plan_path.parent / j["page"]["protectMask"]).resolve()
            require(mask_src.is_file(), f"{j['unit']}: protect mask missing")
            masks.mkdir(exist_ok=True)
            shutil.copyfile(mask_src, masks / f"{j['unit']}.png")
            page["protect_mask"] = f"masks/{j['unit']}.png"
        engine_pages[name] = page
    engine_plan = {
        "schema_version": 1,
        "series_anchor": plan["seriesAnchor"],
        "identity_anchors": plan["identityAnchors"],
        "order": names,
        "defaults": plan.get("defaults", {}),
        "scene_families": {k: {"anchor": v["anchor"], "grade": v.get("grade", {})} for k, v in plan["sceneFamilies"].items()},
        "pages": engine_pages,
    }
    engine_plan_path = out / "engine-plan.json"
    engine_plan_path.write_text(json.dumps(engine_plan, indent=2) + "\n")
    return src, engine_plan_path


def run(args, root=ROOT):
    plan_path = Path(args.plan).resolve()
    out = Path(args.out).resolve()
    for protected in ("production/drafts", "production/masters"):
        guarded = (root / protected).resolve()
        require(not (out == guarded or out.is_relative_to(guarded)), f"Output must be outside {protected}")
    require(not out.exists() or (out.is_dir() and not any(out.iterdir())), "Output directory must be new or empty")
    evidence = (args.untagged_srgb_evidence or "").strip()
    require(not args.untagged_srgb_evidence or len(evidence) >= 12,
            "--untagged-srgb-evidence must document how the source colour space was identified")

    plan = load_plan(plan_path)
    series, issue, order, jobs, omitted, anchors, anchor_records = resolve(plan, root)
    require(jobs, "No plan pages resolved to approved drafts")
    out.mkdir(parents=True, exist_ok=True)
    src, engine_plan = stage(jobs, plan, plan_path, out)

    preview = bool(args.preview_max)
    rendered = out / ("preview" if preview else "masters")
    engine_args = SimpleNamespace(input=str(src), plan=str(engine_plan), output=str(rendered),
                                  preview_max=args.preview_max, assume_srgb=bool(evidence))
    series_color.apply(engine_args)

    validation = None
    if not preview:
        report = out / "validation.json"
        code = series_color.validate(SimpleNamespace(output=str(rendered), source_dir=str(src), report=str(report),
                                                     max_clip_increase=args.max_clip_increase, assume_srgb=bool(evidence)))
        validation = read_json(report)
        validation["exitCode"] = code

    engine_manifest = read_json(rendered / "grade-manifest.json")
    by_source = {r["source"]: r for r in engine_manifest["order"]}
    units = []
    from PIL import Image
    for j in jobs:
        r = by_source[j["staged"]]
        with Image.open(rendered / r["output"]) as im:
            size = im.size
        units.append({
            "readingOrder": j["position"], "unit": j["unit"], "draftKey": j["draftKey"],
            "sourceImage": j["draft"]["image"], "sourceSha256": r["source_sha256"],
            "sourceGitBlobSha": git_blob_sha(j["data"]), "approvedBytesLockVerified": True,
            "output": f"{rendered.name}/{r['output']}", "outputSha256": r["output_sha256"],
            "outputPixels": list(size), "outputColorProfile": "embedded sRGB",
            "sourceColorInterpretation": r["source_profile"],
            "masterGeometry": "master-size" if tuple(size) == MASTER_SIZE else "below-master-size (not an approved-master candidate; geometry is a separate gate)",
            "sceneFamily": r["scene_family"], "reason": r["reason"], "effectiveGrade": r["grade"],
            "technique": "COLOR_GRADE",
        })
    record = {
        "schemaVersion": 1,
        "kind": "rexprompt-issue-grade-record",
        "state": "preview-not-a-master" if preview else "graded-candidate-unapproved",
        "issue": f"{series}::{issue}",
        "engine": "tools/series_color.py (reconstructed implementation)",
        "plan": str(plan_path), "planSha256": sha256(plan_path), "enginePlanSha256": sha256(engine_plan),
        "anchors": anchors, "anchorSources": anchor_records,
        "untaggedSourceEvidence": evidence or None,
        "partial": bool(omitted), "omittedUnits": omitted,
        "units": units,
        "validation": validation,
        "visualReview": {"status": "required", "reviewer": None, "evidence": None},
        "approval": {"status": "not-approved", "approvedBy": None, "approvedAt": None},
        "notes": ["Approved drafts were not modified.",
                  "Graded files are candidates. Registration in production/masters requires the mastering gates and publisher approval."],
    }
    (out / "grade-record.json").write_text(json.dumps(record, indent=2) + "\n")
    return record


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--plan", required=True)
    p.add_argument("--out", required=True)
    p.add_argument("--preview-max", type=int, help="Render a downscaled preview instead of native-size candidates")
    p.add_argument("--max-clip-increase", type=float, default=0.02)
    p.add_argument("--untagged-srgb-evidence", help="Documented evidence that untagged sources are sRGB")
    args = p.parse_args()
    try:
        require(args.preview_max is None or args.preview_max > 0, "--preview-max must be positive")
        record = run(args)
    except (GradeError, ValueError, OSError) as e:
        print(f"ERROR: {e}", file=sys.stderr)
        return 1
    v = record["validation"]
    print(json.dumps({"state": record["state"], "issue": record["issue"], "units": len(record["units"]),
                      "partial": record["partial"], "technicalPass": None if v is None else v["pass_technical"],
                      "record": str(Path(args.out).resolve() / "grade-record.json")}, indent=2))
    return 0 if v is None or v["pass_technical"] else 1


if __name__ == "__main__":
    sys.exit(main())
