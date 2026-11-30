# Division Threshold Issue 1: image-system repair list

- Issue: `division-threshold::division-threshold-s1-e01` ("Purpose Updated"). Date: 2026-11-30. Role: WR. Assignment context: OPS-0043 (publisher decision) feeding OPS-0044 (image repair).
- Publisher decision, 2026-11-30: "Write back all, the images are more current." The approved art now governs the recipes, including P19–P22. The recipes in `data/shows/division-threshold-s1/pages_e01_compiled.json` were rewritten to match the art (branch `wr/dt-i01-writeback`).
- So the items below are not lettering or content corrections. They are the defects that remain in the art after the write-back: things the recipe cannot absorb, or that the publisher ruled unacceptable.
- Source evidence: `operations/qa/2026-11-28-division-threshold-i01-mastering.md` (pixel measurements, hashes) and `operations/writeback/2026-11-28/division-threshold-i01.md` (lettering read).

## 1. White padding bands (publisher: not acceptable)

Flat RGB 255 rows were added above and below the art to reach 2400 × 3840. Recompose each page natively at 5:8. Do not crop the lettering, and do not add white or any other flat fill.

| Unit | Band (top and bottom) | Art area |
|---|---|---|
| `DT_E001_PROLOGUE_02` | 224 px | 2400 × 3392 |
| `DT_E001_PROLOGUE_04` | 224 px | 2400 × 3392 (otherwise master-ready per QA) |
| `DT_E001_P05` | 420 px | 2400 × 3000 |
| `DT_E001_P16` | 224 px | 2400 × 3392 |
| `DT_E001_P17` | 224 px | 2400 × 3392 |
| `DT_E001_P19` | 224 px | 2400 × 3392 |
| `DT_E001_P20` | 224 px | 2400 × 3392 |
| `DT_E001_P21` | 224 px | 2400 × 3392 |
| `DT_E001_P22` | 224 px | 2400 × 3392 |

The other pages have generated near-white page margins that belong to the art. QA accepted these, and they are not part of this item.

## 2. `DT_E001_INTRO` is a byte copy of P01

`dt_e001_intro.png` and `dt_e001_p01.png` are identical (sha256 `8f6602b2…e0756fa`). Supply a real INTRO page, generated from the `DT_E001_INTRO` recipe: a full-page Ostra portrait with the seven exact captions. The recipe is unchanged by the write-back.

## 3. `DT_E001_PROLOGUE_01`: wrong page header

The header band carries an unscripted series header, "DIVISION THRESHOLD / E001 P01", and the page label is wrong because this unit is PROLOGUE_01. Remove that header with a lettering-only fix. Keep the art and every other lettered line, which are now in the recipe, including the header-band tagline "SOME PEOPLE DON'T GET A SECOND CHANCE. HE SHOULDN'T HAVE. BUT HUMANITY HAD OTHER PLANS." (recipe panel 1 CAPTION).

## 4. `DT_E001_PROLOGUE_03` shows the wrong beat

The recipe calls for the origin of Intelligence: operators celebrate a city-grid optimization, a wall of systems, TECHNICIAN "Good run. Shut it down.", the interface stays active, machine text WHY?, and CAPTION "We taught machines to think.". The art instead shows a second Organic awakening: a grown woman in a tank, about 12 scientist lines, and WHY? in machine boxes. That folds the Intelligence history into the Organics, and the prologue loses its third population and Axiom's lineage. Regenerate the page (PAGE_REGEN) to the unchanged recipe. The art's lettering for this page was deliberately not written back.

## 5. Garbled text

Every balloon and caption is legible and was written back word for word. The garbled text is in small in-world display and signage text. Re-render or replace it with clean text or plain texture when each page is touched for another reason, or as a lettering-only pass:

| Unit | Where | What |
|---|---|---|
| `DT_E001_P06` | Panel 5, CIVIC NEWS feed footer | Pseudo-word "Fdrcydsg" |
| `DT_E001_P07` | Panel 1, "B2" wayfinding sign | "HERBAS" (presumably REHAB) |
| `DT_E001_P11` | Panel 7, EVENT ANALYSIS wall, center labels | Unreadable glyph strings |
| `DT_E001_P13` | Panels 1–3, 9, screen file trees | Pseudo-text entries |
| `DT_E001_P18` | Panel 1, screen side menu | Pseudo-text menu items |

I read the pages at 900 px wide and checked these regions at 1:1. Other small UI text may hold similar pseudo-text, so this list is not exhaustive.

## 6. `DT_E001_TEASER` is missing

The production drafts have no TEASER image. The `DT_E001_TEASER` recipe (Ostra and Nico in late-night transit, eight captions ending "NEXT: ATTRIBUTION") is unchanged. If the publisher wants a teaser, generate it from the recipe. Note that the teaser's captions ("Tomorrow morning, Concourse 17 opens for business.") now follow an Issue 1 ending that already takes place at Concourse 17 on opening morning. See the Issue 2 question in the write-back report.

## Not repairs: held for the publisher

The following were written back as drawn and are listed for a decision. The image system should not act on them unless the publisher asks:

- Invented dates disagree with each other. P09: access 07.14 02:31, collapse 07.14 08:17. P10: packet prepared 2026-09-16 08:14:27, request 2026-09-17 14:03:11. P14: events 2026-09-16 and 2026-09-21, both at 03:14/08:00, "~4d 20h" apart (the stamps are exactly 5 days apart), next to Nico's "Tomorrow." P22: "MAINTENANCE CADENCE MATCH" 07:14–07:17. Times also clash: P06 CAM 12 08:14:27 against P07/P11 10:24:17, and P12's "T-12:00 maintenance access" against P09's access-to-collapse gap of about 5h46m. P12's timeline also lists T-04:30 before T-04:40.
- The character designs split between the halves of the issue. Nathan wears glasses and has no facial augments on P07/P12, but has augments on P16/P20. John wears a plain T-shirt on P07/P12 and tactical armor on P16/P20. Axiom is a glossy android on P11/P18 but faceted and cloaked on P21. The recipes do not encode either design; the Keeper references govern.
- One-off world names: "CITY OF VELLEN" (P06), "B7 ORGANIC DISTRICT" (P08), "DIVISION ZERO / CIVIL DIRECTORATE" (P19) against Civic Oversight, and "BLOCK 9" across the issue against the shelf's "Checkpoint 9".
- P03 shows no plate fracture, but P08, P09 and P14 show Ostra's arm and shoulder damaged.
- P11 has "Display actual intervention." lettered after the actual intervention has already been shown.
