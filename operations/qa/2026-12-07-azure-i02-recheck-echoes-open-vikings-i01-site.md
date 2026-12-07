# QA, 2026-12-07: Azure Reach I2 re-check, Echoes I1 EDITOR_OPEN, Vikings I1 as released

Read-only. RexPrompt origin/main ef842aa9; StarSplitterVisions origin/main a13ba52. Images viewed from pixels; recipes assembled with tools/assemble_recipes.cjs.

## Azure Reach I2 (OPS-0074)

Verdict: not releasable.
- No I2 image or I2 recipe has changed since the 12-01 review (git diff 4c50be93..ef842aa9 is empty), so 2026-12-01-azure-reach-i02.md stands as written.
- Blocker: P01–P11 carry the superseded September script. The publisher chose option A on 12-01 and the package was issued, but no replacement art has been stored yet.
- Local defect: P13 panel 4 draws Nia on Dora's model. No publisher call is recorded.
- Next: full re-QA of P01–P11 when the new art arrives. Mastering (2400×3840, color profile, 2:3 to 5:8 trim) is still outstanding for all 25 units.
- Record: 2026-12-01-new-approvals.md (added in fe01e499) was deleted in a12ec488 (#493). Restore it from fe01e499 unless the deletion was intended.

## Echoes I1 EDITOR_OPEN (OPS-0083)

Confirmed: the stored image is EFW_S1E02_S02.
- File: efw_s1e01_editor_open.png, 992×1586, sha256 05ed2191…, stored e16c7033.
- Panel 1 is silent: the fractured road, the west bridge and evacuating civilians.
- All 4 S02 lines are exact, in order and tailed correctly (Starbreaker x2, Mero x2).
- Starbreaker and Mero match their anchors.
- None of the 7 EDITOR_OPEN captions are present.
- Note: Mero wears a wristwatch in panel 4.

| Unit | Verdict | Action |
|---|---|---|
| EFW_S1E02_S02 | Pass (if re-filed) | Publisher: approve re-filing these bytes as S02. |
| EFW_S1E01_EDITOR_OPEN | Missing | Clear the entry; regenerate from the current recipe (splash, Theo and Rae small in the lower corners, 7 captions, no spoilers). |

## Vikings 2026 I1 as released (site, 18 pages)

Order: page-001..018 and dailyPages 1–18 are in book order. The PDF has 18 pages; pages 019–026 have been removed. Pages 01–08 and 10–18 match the approved drafts (mean pixel difference 0.9–3.2 of 255, from JPEG re-encoding).

| Page | Severity | Finding |
|---|---|---|
| P07 | Write-back (publisher) | Panel 3 is lettered "Take me to your jarl."; the recipe has "Where are you taking us?" The line has never been in the recipe. P08 panel 1 still answers it. |
| P07–P08 | Note (continuity) | Officer Miller has no glasses and a different face; P06 (per the recipe) and P09 show rectangular glasses and a graying beard. |
| P09 | Known old page (OPS-0025) | Panel 1: Miller's line is tailed toward Bjorn. The panel 4 Miller line is missing. Bjorn wears a leather jacket with a fur collar (no brooch or cloak). Gunnar has straight blond hair. Lettering is all caps. Aspect is 3:4. The regeneration should fix all of these. |
| P11 | Acceptable | Panel 3: the "They will soon share…" caption is read before Carrie's line. |
| Run | Note (technical) | Page sizes are mixed: P01 2400×3600, P09 1536×2048, seven pages at 992×1586, eight at 2400×3840. Mastering for print must normalize them. |
| Others | Pass | Every other line is exact, including all form text on P02 and P18. Bjorn wears the brooch and medallion pendant from P06 on; Gunnar and Carrie are on model throughout. |

## Vikings I4 regeneration: recipe items not superseded

- VIK_S1E04_P19 still reads "stamp it at the first place".
- VIK_S1E04_P03 and P06 both have Carrie drinking or finishing her coffee.

Both will reappear in the regenerated pages unless WR changes the recipe first.

## Limitations

- Lettering was read from 760–900 px previews. No 1:1 tail pass was done.
- Keeper references for Mero and Starbreaker are low-resolution, so identity was checked against the characters.json anchors.
- Vikings I1 P09 could not be compared with its approved draft, because that draft is truncated.
