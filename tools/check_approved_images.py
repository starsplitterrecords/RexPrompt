#!/usr/bin/env python3
"""Fully decode every approved draft image (not just its header).

Fails if any image in production/drafts/manifest.json is missing, truncated or
undecodable. Read-only. Replaces the readback-based inventory decode.

  python3 tools/check_approved_images.py
"""
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def main():
    drafts = json.loads((ROOT / "production/drafts/manifest.json").read_text())["drafts"]
    failures = []
    for key, d in sorted(drafts.items()):
        path = ROOT / d["image"]
        try:
            with Image.open(path) as im:
                im.load()
        except Exception as e:  # missing, truncated, or not an image
            failures.append(f"{key}: {d['image']}: {e}")
    print(f"APPROVED IMAGES: {len(drafts) - len(failures)} of {len(drafts)} decode fully")
    for f in failures:
        print("FAIL " + f)
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
