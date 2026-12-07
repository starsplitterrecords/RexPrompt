# QA: Stardust Station I1 redo assessment (OPS-0123)

Read-only QA of the 23 recovered I1 drafts (`stardust-station::stardust-station`, COVER and P01-P22; byte-identical to the released site pages, #605). Each was checked against recipes assembled from origin/main daac2ab4 with tools/assemble_recipes.cjs, against characters.json, and against I2 pixels (cover, P01, P12; house standard per 2026-12-07-new-approvals-b). Every page was viewed from pixels. Recipe drift was measured by decoding the E01 recipe source at 3947848d (2026-08-24, the last change before the 2026-08-29 release) and at HEAD. Severity: blocker, local defect, acceptable variance.

Limitations: the reader test was not blind, because the recipe diff was read first. Lettering was read at 1024x1536 (P20 was viewed downscaled from 1600x2400). Tails were confirmed with full-resolution crops only on P01, P06, P14 and P19, so other tail notes are from whole-page views. No mastering gates were run; size, format and profile were measured only. No separate released script exists, so the released pages and the 3947848d recipes serve as the released script. The EDITOR and TEASER units appear in the recipe order but have no drafts and were not assessed.

## Issue-wide findings

| Area | Severity | Finding |
|---|---|---|
| Recipe drift | blocker | The lettering on all 22 interior pages differs from the current recipe. The art letters the released script (3947848d) almost exactly. Since release, d43311d7 (09-07 "sanitize") and ed8097f2 (11-07 "normalize") cut the script from 283 to 227 lines: 174 lines are unchanged, 109 released lines were cut or reworded, and 53 lines are new. Most cut lines are jokes and callbacks: "Pixa." beats, "adorable" (P13 to P21), "recently observable" (P03 to P17), "Souvenir./Unrequested." (P09). |
| Recipe internal conflicts | blocker (WR) | The current recipes contradict themselves. P17 panel 4's plan still calls for Mira to revise "new" to "recently observable" as a P03 callback, but neither page has that line any more. P10 panels 3-5 stage Jax's warning to Brick and Mira hearing Astra's escape hatches, but both lines are cut and the panels are silent. P13 panel 5 is staged "after Noola says his name" ("Brick." is cut), and panel 7 says "Zib rejects 'adorable'" (that exchange is cut). P04 panel 2 and P09 panel 7 are now silent although the plans still stage their beats. |
| House style | blocker | I1 does not match I2. I1 letters in all caps, uses numbered panel boxes on P01-P10, has black gutters and prints page numbers on every page. I2 uses mixed-case lettering, white gutters, no panel numbers and no page numbers. I1 also shifts rendering inside the issue: P01-P10 are bright, P11-P14 are dark and gritty, P15-P16 are desaturated, and P17-P22 are bright again. All of this is baked into the pixels, so re-lettering cannot fix it. |
| Size/format | blocker for mastering | 21 pages are 1024x1536 and P20 is 1600x2400. All are 2:3 JPEGs with no embedded color profile; the spec is 2400x3840, 5:8, sRGB PNG. None can become a native or normalized master; the best available is an enhanced derivative with a 5:8 reframe. The cover is 700x989, which no current standard covers. |
| Character models | blocker | Several models drift inside I1 and from I2. The Inspector is a man in a gray, black or tan coat (P06-P09) and then a woman, with glasses on P11-P14 and P21 and without on P17 and P20. Noola is an octopus in a dome (P01-P10), then a dark purple octopus labeled NOOLA (P11-P13), then a humanoid purple alien with tentacle hair (P19-P21). Zib wears goggles and a polka-dot shirt with a ZIB-labeled vest on P11-P14 and P21. Jax wears a jacket over a white tee (P01-P10), then a navy work shirt (P11-P14), then a coverall (P15-P16), then a StarTrust jacket (P19-P22). Mira's hair, earrings and glasses change on P17, P18 and P20. Brick smokes on P13-P14, which is not in any recipe. |
| Trade dress (cover) | acceptable variance | The cover carries STARDUST STATION / MANDATORY PROXIMITY / ISSUE #1 and the publisher bug, and the masthead matches I2. The cover is byte-identical to the trade-dress reference, so regenerating it would be circular. Its legible environmental text (QARB7919-17, the mug, SUPPLY STORE B-17) is accepted canon. |

## Per-page defects (released art against the released script)

| Page | Severity | Problem |
|---|---|---|
| P01 | local defect | Panel 5: Astra's "I am giving uncertainty a staff badge." tail points at Zib. Panel 1: the sign "TEMPORARY STORAGE IS NOT A PERSONALITY." is missing. |
| P02 | acceptable variance | Panel 1 repeats P01 panel 1 almost exactly. The unscripted SFX "GLURGLE GLOP..." was added. |
| P03 | acceptable variance | The sign reads "TEAMWORK THRIVES IN ZERO-G"; P01, P02 and P06 read "TEAMWORK: BECAUSE AIR IS SHARED." |
| P04 | local defect | Panel 2 has no panel-number box. Panel 3: Zib's "I can tape a panel..." is placed before Astra's "Zib, reduce visible panic points.", so it reads first. |
| P05 | blocker | Panel 6: Noola's "You have it memorized." is missing. Astra's badge reads STATION MANAGER here and REG. MANAGER elsewhere (variance). |
| P06 | blocker | Panel 7: "WORKPLACE" is misspelled "WORRPLACE". Panel 4: Astra's "What I need is calm transparency." is given to Pixa, and Mira's "I love the ambition..." is missing. Panel 5: Noola's line is placed before Astra's "Calm transparency-adjacent behavior." |
| P07 | pass (released script) | Inspector introduced as a man in a gray coat. |
| P08 | blocker | Panel 2: Zib is drawn twice. The Inspector wears a black leather jacket. |
| P09 | local defect | Panel 7: the Inspector wears a tan trench coat and tie (third costume). Panel 1 repeats the P01 composition. |
| P10 | pass (released script) | |
| P11 | blocker | Off-model: the Inspector is now a woman with glasses, Noola and Zib are redesigned, and the rendering is dark. There are no panel numbers, which breaks I1's own format. |
| P12 | blocker | Same off-model cast and style as P11. |
| P13 | blocker | Same off-model cast. Panel 1: Jax's "Clear as fear." tail points at Pixa. "Open it slow, if it sings" uses a comma where the script has a period. Brick smokes. |
| P14 | blocker | Same off-model cast. Panel 5: Jax's "Maybe say 'team-wide warmup.'" tail points at Zib. |
| P15 | local defect | Panel 1: Glorp's line is placed before Kreeb's opening line. Panel 2: Jax's "No." tail points at Glorp. The palette is desaturated. |
| P16 | local defect | Jax in a coverall and Zib redesigned; lines exact. |
| P17 | local defect | Mira is restyled (headband, loose hair). The Inspector has no glasses. Lines exact. |
| P18 | local defect | Panel 1: Astra's line is placed before Mira's opening line. Mira is restyled. Panel 2 switches to a mismatched font for "Enough to affect operating status." |
| P19 | blocker | Noola is a humanoid alien. Panel 6: Jax's "I'm being menaced by stationery." tail points at Brick. |
| P20 | local defect | Humanoid Noola, Mira in glasses, Astra in a skirt. Panels 3-4: the comma and period swaps ("boundaries, but", "real, not magic"). This is the only 1600x2400 page. |
| P21 | blocker | Panel 7: Pixa is absent and Kreeb speaks Pixa's lines. Noola is a humanoid alien. |
| P22 | local defect | Panel 5: a small drone speaks Pixa's line (the plan says "Pixa appears"). Panel 4: Jax's "Good stupid or paperwork stupid?" is placed before Mira's line. |
| COVER | acceptable variance | See trade dress above. Keep it. |

Totals against the released script: 11 blocker pages (P05, P06, P08, P11-P14, P19, P21, plus house style and size on all pages), 9 local-defect pages, 2 pages with variance only. Against the current recipe, all 22 pages fail lettering.

## Scope options

| Option | Pages | What it fixes | What it leaves |
|---|---|---|---|
| (a) Full regeneration from current recipes | 22 interior pages plus mastering (the cover is kept) | House style, models, size, all generation defects | It locks in the 109 cut or reworded lines and the plan/dialogue conflicts on P03, P04, P09, P10, P13 and P17, which are blockers. |
| (b) Targeted regeneration plus re-lettering | 13 regenerations (P08, P11-P22) plus 9 re-letters (P01-P07, P09, P10) = 22 pages touched | Model breaks and lettering errors | The baked-in all caps, panel boxes, page numbers and black gutters on 9 pages, so the issue mixes two styles. No page reaches native 5:8. Re-lettering painted lettering is inpainting on dense pages. |
| (c) WR pass first, then regeneration | WR reviews dialogue on 22 recipes, with conflict fixes required on 6 (P03, P04, P09, P10, P13, P17); then 22 pages regenerated and mastered (the cover is kept) | Everything in (a), plus a script the publisher has chosen | It adds a WR step before image work. |

Recommend (c). Every page has to be regenerated whichever option is chosen, because of house style and size. The only open question is which script to letter, and the current recipes cannot be used as they stand.

## Assignments (on publisher decision)

- WR: reconcile the E01 dialogue between the released script (3947848d) and the current recipes, and fix the plan/dialogue conflicts on P03, P04, P09, P10, P13 and P17.
- Recipe compilation: lock the Inspector to the P06-P09 design (a man in a gray coat) unless the publisher chooses otherwise, and lock Noola to the dome-octopus model shown in I2.
- Image system: regenerate P01-P22 in the I2 house style at 2400x3840.

## Publisher questions

1. Which script does the redo letter? (a) WR reconciles the released and current text first; (b) the current recipes as they stand; (c) the released script exactly. Recommend (a).
2. Redo scope? (c) WR pass, then full regeneration of 22 pages; (a) full regeneration from the current recipes; (b) targeted: 13 regenerations and 9 re-letters. Recommend (c).
3. Inspector design? (a) a man in a gray coat (P06-P09, his first appearance); (b) a woman with glasses (P11-P14, P21). Recommend (a).
4. Cover? (a) keep the released cover as canon, unchanged; (b) produce a higher-resolution derivative of the same image; (c) regenerate it. Recommend (a).
