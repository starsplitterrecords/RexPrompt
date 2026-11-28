# Grading engine demonstration, 2026-11-28

**Demonstration only.** This exercises `tools/grade_issue_masters.py` on the four master-size Rex Fleet Issue 2 pages. The grade is not a proposed or approved look; grading decisions belong to the publisher.

| Unit | Decision | Pixels changed | Mean / max change (0–255) | Balloon-white pixels unchanged |
|---|---|---:|---|---:|
| RF_I02_P03 | Hold (series anchor) | 0% | 0 / 0 | 100% |
| RF_I02_P09 | Ease olive cast: temperature −0.015, saturation 0.95, yellow 0.92 | 76.8% | 1.51 / 18 | 100% |
| RF_I02_P10 | Contrast 1.04, blue saturation 0.94 | 81.4% | 1.82 / 6 | 99.86% |
| RF_I02_P11 | Hold | 0% | 0 / 0 | 100% |

- **Technical gate:** passed for all four (`validation.json`): 2400 × 3840, 5:8, 8-bit RGB PNG, embedded sRGB, alpha and geometry unchanged, clipping increase within tolerance. Independently re-checked with a separate Pillow build.
- **Provenance:** `grade-record.json` holds source and output SHA-256, Git blob SHA verified against the approved-bytes lock, plan hash, anchors and effective grades.
- **Visual review:** before/after at reading size and a 1:1 crop of P09 (`p09-native-crop.jpg`): lettering and linework unchanged, complexions intact, background and jacket yellow reduced as planned. This is an engineering check, not editorial approval.
- **State:** `graded-candidate-unapproved`, partial (4 of 24 units). Approved drafts were not modified; nothing was registered in `production/masters/`. The 10 MB graded PNGs are not committed; rerun the command to reproduce them.

```bash
python3 tools/grade_issue_masters.py --plan operations/qa/2026-11-28-grade-demo/plan.json --out /tmp/grade-demo
```
