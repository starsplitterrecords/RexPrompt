#!/usr/bin/env python3
"""Technical QA checks for complete books (OPS-0007).

Measures each approved draft in a book's reading order and records facts, not
pass/fail: there is no numeric print specification, and the publisher has
accepted web quality for current releases (2026-11-28).

    python3 tools/qa_technical_checks.py rex-fleet::rex-fleet-i02 [more book keys] [--json out.json]

Requires Pillow. Read-only: never modifies images or manifests.
"""
import hashlib
import io
import json
import sys
from pathlib import Path

from PIL import Image, ImageCms, ImageStat

ROOT = Path(__file__).resolve().parent.parent
MASTER = (2400, 3840)  # docs/standards/comic-page-master-standard.md


def icc_name(im):
    raw = im.info.get("icc_profile")
    if not raw:
        return None
    try:
        return ImageCms.getProfileDescription(ImageCms.ImageCmsProfile(io.BytesIO(raw))).strip()
    except Exception:
        return "unreadable profile"


def check_image(path, mime):
    data = path.read_bytes()
    facts = {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
    with Image.open(io.BytesIO(data)) as im:
        facts.update(format=im.format, mode=im.mode, width=im.size[0], height=im.size[1], icc=icc_name(im))
        im.load()  # full decode, not just the header
        stat = ImageStat.Stat(im.convert("L"))
        facts["lumaStdDev"] = round(stat.stddev[0], 1)
    w, h = facts["width"], facts["height"]
    facts["aspect"] = round(w / h, 4)
    notes = []
    if (w, h) != MASTER:
        notes.append(f"not master size ({w}x{h}; master {MASTER[0]}x{MASTER[1]})")
    if abs(facts["aspect"] - 0.625) > 0.01:
        notes.append(f"aspect {facts['aspect']} differs from 5:8")
    if facts["icc"] is None:
        notes.append("no embedded colour profile")
    elif "srgb" not in facts["icc"].lower():
        notes.append(f"profile is {facts['icc']}")
    expected = {"image/png": "PNG", "image/jpeg": "JPEG"}.get(mime)
    if expected and facts["format"] != expected:
        notes.append(f"file is {facts['format']} but manifest says {mime}")
    if facts["lumaStdDev"] < 4:
        notes.append("near-uniform image (possible blank page)")
    facts["notes"] = notes
    return facts


def check_book(key, books, drafts):
    book = books.get(key)
    if not book:
        return {"book": key, "error": "no complete-book manifest"}
    series, issue = key.split("::")
    by_recipe = {d["recipeId"]: d for d in drafts.values() if d["seriesId"] == series and d["issueId"] == issue}
    pages, missing, failed = [], [], []
    for position, unit in enumerate(book["units"], 1):
        d = by_recipe.get(unit)
        if not d:
            missing.append(unit)
            continue
        try:
            facts = check_image(ROOT / d["image"], d.get("mimeType"))
        except Exception as e:  # decode failure is a finding, not a crash
            failed.append({"unit": unit, "error": str(e)})
            continue
        pages.append({"position": position, "unit": unit, "image": d["image"], **facts})
    sizes = {}
    for p in pages:
        sizes[f"{p['width']}x{p['height']}"] = sizes.get(f"{p['width']}x{p['height']}", 0) + 1
    return {
        "book": key,
        "units": len(book["units"]),
        "checked": len(pages),
        "missing": missing,
        "decodeFailures": failed,
        "sizes": sizes,
        "masterSize": sum(1 for p in pages if (p["width"], p["height"]) == MASTER),
        "withProfile": sum(1 for p in pages if p["icc"]),
        "nearBlank": [p["unit"] for p in pages if p["lumaStdDev"] < 4],
        "pages": pages,
    }


def main(argv):
    out = None
    if "--json" in argv:
        i = argv.index("--json")
        out = argv[i + 1]
        argv = argv[:i] + argv[i + 2:]
    books = json.loads((ROOT / "production/book-manifests.json").read_text())["issues"]
    drafts = json.loads((ROOT / "production/drafts/manifest.json").read_text())["drafts"]
    results = [check_book(k, books, drafts) for k in argv]
    for r in results:
        if "error" in r:
            print(f"{r['book']}: {r['error']}")
            continue
        print(f"{r['book']}: {r['checked']}/{r['units']} decoded; master size {r['masterSize']}; "
              f"profile {r['withProfile']}; sizes {r['sizes']}; missing {r['missing'] or 'none'}; "
              f"decode failures {len(r['decodeFailures'])}; near-blank {r['nearBlank'] or 'none'}")
    if out:
        Path(out).write_text(json.dumps(results, indent=2) + "\n")
    return 1 if any(r.get("decodeFailures") or r.get("error") for r in results) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
