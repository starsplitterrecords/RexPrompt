# QA: Low Tide C01 and Backyard Rockets I3 approvals (741b989c, 0610b775)

Read-only QA of 23 drafts: the 19 stored in 741b989c (Low Tide C01 P05-P09, P11, P12, P15-P22, P24, EDITOR_NEXT; Backyard Rockets I3 EDITOR_OPEN and PS_A01_SC01) and the 4 stored in 0610b775 (LT C01 P10, P13, P14, P23). Recipes were assembled with tools/assemble_recipes.cjs from origin/main 12ef0f4f. None of the 741b989c recipes changed between 741b989c and 12ef0f4f. Every image was viewed from its pixels, and lettering was read from full-resolution crops. Verdicts are pass / fix-lettering / regenerate / publisher call. Severities are blocker, local defect and acceptable variance.

Limitations: the reader test was not blind, because each recipe was read next to its page. All drafts are 1024x1536. Low Tide faces were compared with the #583 keeper front sheets (production/references/low-tide/keeper/character). The back sheets were not opened. BR faces were compared with the keeper crops (brk-arvin, brk-milo, about 320 px) and with released I2 P01-P02. P15's SFX letters were counted by glyph segmentation. No mastering gates were applied.

## Low Tide, Chapter 1 (P05-P24, EDITOR_NEXT)

House style holds across all 21 units. The look is painted, not HDR, with a muted teal and gray palette under sodium-amber light. Balloons are white, upright and in a sans font with plain tails. Every scripted line, display and SFX is present, exact and in order. The one exception is P18, where a line is placed in the wrong panel.

Cast against the #583 sheets:
- Matt, Chris, Justin, Nicole and Kevin are on model throughout.
- Chris wears the maroon hoodie on every page and never the Mariners jacket. That is correct, because his anchor applies the jacket (faded navy, teal trim) only from Chapter 2.
- Matt's tide monitor and contractor bag, Justin's vest and rope, Nicole's map, Kevin's glasses and sensor all carry through.

Carry-over from P01:
- The P01 pixels still have no tide-height stripe. That is open item 11 from 2026-12-07; the hazard chevrons on the gate are not the stripe.
- No new page re-shows the harbor gate or the stripe. P07's painted flood line and plaque in the bar is present as scripted. The ferry-lot floodwall (P11-P16) is a separate location and does not conflict with P01's gate.
- There are no phone balloons in these pages. P09's posts are on-screen text. P04's tailed "Booth?" balloon is still open (item 12).

| Page | Verdict | Problem |
|---|---|---|
| P18 | fix-lettering (local defect) | Panel 4: Chris's "Excellent use of municipal technology." is lettered in the Nicole/Justin panel. Its tail points down-left at Nicole, so it reads as her line. Move it into panel 3 with a tail to Chris. |
| P13 | fix-lettering (local defect) | Panel 4: a stray white sliver floats beside the "Visionary." tail (crop at about x=840, y=1080). Remove it. |
| P14 | acceptable variance | Panel 2: the last pair of feet, in Chris's gray chinos, wears canvas sneakers. In panel 3 he lifts a brown boot on "I brought boots." The joke still reads. |
| P23, P24 | acceptable variance | Lit caged amber lamps hang on the tower and transit pillars. They are not scripted (P24 asks only for scattered white runner lights). They fit EDITOR_NEXT's "Lights inside buildings nobody finished", so treat them as canon for C02. |
| P11, P16, P24, EDITOR_NEXT | acceptable variance (house style) | Captions and editorial copy are set in a sans face. P01's captions and EDITOR_OPEN are set in a serif. See question 2. |
| P05, P15, P16 | acceptable variance | Ryan's hair drifts to loose black curls, close to Justin's. The sheet has short, straight, spiky hair, which P10, P14, P17, P18 and P22 match. His face, coat and boots hold, and he stays distinct from Justin. |
| P19 | note | Matt, not Chris, stands over Nicole in panel 3. Chris's detective line moved to panel 2. It reads cleanly. |
| P17 | note | Panel 4: the figure behind Chris is dark-haired and headlamped, where the recipe has Ryan ahead of him. It is minor. |

Pass: P05, P06, P07, P08, P09, P10, P11, P12, P14, P15, P16, P17, P19, P20, P21, P22, P23, P24, EDITOR_NEXT. P15's "BWWWWAAAAAAM" was counted as 4 W and 6 A, which is exact. P07's italic *tourniquet* is acceptable.

Issue-level: the stored cover, P02 and P03 predate the #583 cast. The cover shows the old cast (a blond lead, a dark-bob Nicole). Stored P03 repeats the beats of the new P05-P06 (old item 13, still open). Read in order, the chapter would show two casts and the montage twice.

## Backyard Rockets, Issue 3 (EDITOR_OPEN, PS_A01_SC01)

| Unit | Verdict | Problem |
|---|---|---|
| EDITOR_OPEN | pass | All 10 captions are exact and in order, with MORE. as the display beat. The title "PUBLIC SKY" matches the issue label. There is no stray text. The payload silhouette is absent and the basin map and cards carry the image; this is acceptable variance. |
| PS_A01_SC01 | regenerate (local defect, panels 1, 3, 5; style) | All three lines are exact and attributed correctly. Problems: (1) Milo has a full beard, while the keeper and I1-I2 show him clean-shaven. His facial markings shrink to faint dots in panels 1 and 5 and are clear only in panel 2. (2) Arvin has longer, wavy, tousled hair and a neckerchief; his anchor says short steel-gray hair. The graft is correctly on the right hand, and the natural left holds the file. (3) The rendering is a smooth, warm painterly look with a large rounded balloon font. I1-I2 are inked and hatched with small balloon type, and the recipe makes I1-I2 strict rendering canon. (4) Panel 3 shows one cradle being carried, not the old and new cradles side by side, which weakens the redesign beat; the scale is a kitchen balance, not a beam scale. |

Recipe note for compilation: SC01 panel 4 says "Milo asks an unrelated personal question and Arvin answers", but [DIALOGUE] has no lines for it. The page is silent there.

## Assignments

- Image system, LT C01: re-letter P18 (move "Excellent use of municipal technology." to panel 3, tail to Chris) and P13 (remove the stray mark by "Visionary.").
- Image system, BR I3: regenerate PS_A01_SC01 to the keeper (Milo clean-shaven with full facial markings; Arvin with short steel-gray hair) in I1-I2 rendering and balloon style, with the two cradles side by side in panel 3.
- Recipe compilation, BR I3: either add the panel 4 exchange to SC01's dialogue or drop the "asks a question" direction.

## Publisher questions

1. BR I3 rendering, which sets the precedent for the rest of I3: (a) match I1-I2's inked, hatched rendering and small balloon type, or (b) adopt SC01's smoother painterly look from I3 on. Recommend (a).
2. LT C01 caption typeface (serif on P01 and EDITOR_OPEN, sans on P11, P16, P24 and EDITOR_NEXT): (a) standardize on sans and letter the pending P01 regeneration that way, accepting EDITOR_OPEN as is, (b) re-letter the sans pages in serif, or (c) accept the mix. Recommend (a).
3. LT C01 issue assembly: the cover, P02 and P03 still predate the #583 cast, and P03 duplicates P05-P06. (a) Regenerate all three from current recipes, or (b) keep them. Recommend (a). This extends open item 13 to the cover.
