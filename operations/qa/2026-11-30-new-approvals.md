# Early acceptance check: approvals stored since 2026-11-30 06:00 UTC

- **Scope:** the 23 units with a "Store approved production draft" commit on `origin/main` since 2026-11-30 06:00 UTC (24 commits; RF_I04_P01 was stored twice, and the second upload `b0a5e16a` replaced the first `6fe6eaec` about 30 seconds later).
- **Purpose:** catch problems early, before issue-end QA. These are notes for the publisher, who makes every creative call. This is not an issue review and not mastering.
- **Evaluator:** QA (Claude Code). **Sources:** RexPrompt `75609832` (origin/main). Recipes were assembled with `node tools/assemble_recipes.cjs` (all 23 assembled, none failed). Characters were compared with the Keeper references in `production/references/reference-keeper-manifest.json` and the visual anchors in each series' `characters.json`.
- **Standard:** `docs/standards/source/comic-production-continuity.md` (Post-Generation Audit, Defect Classification). Grades: **blocker** means wrong story, wrong speaker or wrong script; **minor** means a bounded local defect; **pass** means pass or acceptable variance.

## Checks performed

1. **Right page.** Each image was viewed whole at 600 px wide (the FOD strips at 1200 × 600). A reader test came first, then a comparison with the unit's own SETTING and PANEL PLAN. SHA-256 was compared against every image in `production/drafts/manifest.json`. There are no byte duplicates, and no unit shows a neighbor's scene.
2. **Lettering.** Every balloon and caption was read against the current assembled `[DIALOGUE]`, checking panel and speaker (tail direction). One balloon was confirmed with a 1:1 crop (AZR P15, panel 5). For RF_I04_P01, the encoded recipe was also decoded before and after the I4 punch-up compile `fd41d366`.
3. **Characters.**
   - Keeper sheets used: Azure Reach (Fleur, Pip, Beatrice, Maya, Sal, Julian, Kyler); Rex Fleet (Deka, Naomi, Halev, Abby, Tessa, Billie, Jex, Luminara mother); Vikings (Gunnar, Bjorn, Carrie, Astrid, Silas, the Kin); FOD (`characters_all`).
   - The RF I4 cast page was also compared with the approved RF I3 cast page.
4. **Technical.** Each file was fully decoded with Pillow. I recorded size, mode, embedded profile, uniform edge rows and columns (padding check) and duplicate hashes.

**Limitations:**
- Sunforge Outlaw has no Keeper character references. Its pages were checked only for consistency with each other and with the I1 cover.
- There are no Keeper references for Raf, Elliot, Nia, Dora, Sera Dain, Oren Pike, Richard or Paul Secundo.
- This was a quick check: no 1:1 inspection of every balloon, and no adjacent-page transition review beyond what is noted below.

## Results

| Unit | Grade | Why (one line) |
|---|---|---|
| AZR_S1E02_P12 | pass | Correct reef-arcade scene. 4/4 lines exact. Fleur, Pip, Beatrice and Maya on model. |
| AZR_S1E02_P13 | minor | 5/5 lines exact. Fleur wears a high ponytail in panels 1, 3 and 5. Her anchor says long loose hair, "never a ponytail or bun". |
| AZR_S1E02_P14 | pass | Correct cookie-tray scene. 4/4 lines exact, correct speakers. |
| AZR_S1E02_P15 | **blocker** | 6/6 lines exact, but the tail of Fleur's "If there's space." (panel 5) points to the trainer behind the glass, so the wrong person says it. Fleur is also in a ponytail again and absent from panel 6. |
| AZR_S1E02_P16 | pass | Correct beauty reveal. 5/5 lines exact. See the recipe note on the repeated "Watch the far window." |
| SUN_S1E02_COVER | minor | Right cover: Los Lagartos, Brandon, Sand Rider and Sunforge ribs. The trade dress does not follow the I1 cover: different masthead type, no sun emblem in the O, and the corner box reads "STAR SPLITTER / ISSUE 02 / $4.99 US" instead of I1's "STARSPLITTER VISIONS / #1". The price is unscripted text. |
| SUN_S1E02_EDITOR | pass | 12/12 captions exact. Text field is clean and nothing is invented. |
| SUN_S1E02_P01 | pass | Correct road-to-Cinder-Basin page. 8/8 lines exact, panel order kept. |
| SUN_S1E02_P03 | pass | Correct "General Diaz" recognition page. 9/9 lines exact, tails correct. |
| SUN_S1E02_P04 | pass | Correct water-table page. 8/8 lines exact. Nico's holster and Rosa at the edge are present. |
| SUN_S1E02_P05 | pass | Correct quarrel-and-supper page. 8/8 lines exact, head-chair insert present. |
| RF_I04_EDITOR_OPEN | pass | 15/15 recap captions exact. Civilians and the record packet in the foreground match the recipe. |
| RF_I04_CAST | minor | 18/18 display labels exact, 11 portraits in the right factions. Deka, Naomi, Halev, Abby, Tessa, Billie and Jex match Keeper. Oren Pike (long hair, gaunt), Richard (grey, no glasses) and Sera Dain (curly hair) do not match the approved I3 cast page. |
| RF_I04_P01 | **blocker** | Right scene, but 4 of 7 balloons differ from the current recipe (details below). |
| RF_I04_P02 | minor | 9/9 lines exact, correct speakers, ship drawings present. Panel 3 omits the Neighbor ("the Mechanic and Neighbor stand together"). |
| VIK_S1E03_P10 | pass | Correct roof/Silas-recording page. 10/10 lines exact. Gunnar, Bjorn, Carrie and Silas on model. |
| VIK_S1E03_P11 | pass | Correct bodega pot page. 7/7 lines exact, correct speakers. |
| VIK_S1E03_P12 | pass | Correct stove-and-wait page. 4/4 lines exact. Astrid and the two Kin are present and silent. |
| VIK_S1E03_P13 | **blocker** | 3/3 lines exact, but the panel 5 two-shot is Silas and **Bjorn** (short hair, fur cloak, brooch), not Gunnar. Gunnar's "The merchant had no use for it." is therefore spoken by Bjorn. |
| FOD_V01_S07 | **blocker** | Correct scene (Eric, Murray, petrified villager; title "The Undo Spell"), but **0 of 6 recipe lines** appear. The strip carries a different script that is not in any recipe version. |
| FOD_V01_S10 | pass | 4/4 lines exact (italic "us" is lettering emphasis). Catapult reveal present. |
| FOD_V01_S11 | minor | All 6 lines present and verbatim, but Raindew's "Of course." is in panel 2. The recipe puts it in panel 3. |
| FOD_V01_S13 | pass | 4/4 lines exact. Returning wounded army present. Hork and Eric on model. |

**Counts:** 14 pass, 5 minor, 4 blocker.

## Notes

### Blockers

- **AZR_S1E02_P15, panel 5.** "If there's space." has its tail aimed down-right at the uniformed trainer, not at Fleur, who is at the left edge of the panel. This is a wrong dialogue owner.
  - Repair: move the tail to Fleur, a lettering-only fix.
  - In the same repair, consider giving Fleur loose hair and putting her back in panel 6 ("Fleur gives Julian only a sliver of the camera frame").
- **RF_I04_P01.** The I4 punch-up was compiled at `fd41d366` (2026-11-30 14:14Z), before this page was approved at 19:33Z. The page still carries the pre-punch-up script:
  - Mother, panel 2: the art has "Please don't make me choose who gets the saucepan. I can't carry both of you." The current recipe has "They've been having this fight since before she was born."
  - Mother, panel 3: the art has "They know. Keep your place by me." The current recipe has "They know. Stay by me."
  - Mechanic, panels 1 and 2: the art has "teapot" where both the old and the current recipe have "kettle" ("You still have my teapot.", "A teapot has a spout."). The first upload (`6fe6eaec`) said "kettle". The replacement uploaded 30 seconds later changed it, so the change looks deliberate.
  - Publisher decision: re-letter these 4 balloons to the current recipe, or write the approved wording back. If "teapot" is kept, the recipe summary ("borrowed kettle") would also need updating.
- **VIK_S1E03_P13, panel 5.** The panel shows Bjorn where the recipe calls for a Silas/Gunnar two-shot.
  - Repair: regenerate the panel with Gunnar (long blond hair, blue face paint).
  - Alternative: if the publisher prefers Bjorn there, change the line's speaker in the recipe.
- **FOD_V01_S07.** The art's script is "Murray, the village baker's been turned to stone." / "His protection plan expired." / "Protection from what?" / "Petrification." / "Then who turned him to stone?" / "Accounts receivable."
  - The recipe's script is the forty-gold-piece curse-reversal exchange ("Could you reverse this curse?" … "The curse is free. The reversal is our business.").
  - The art's wording appears nowhere in RexPrompt's history. It is a protection-racket version of the same joke.
  - Publisher decision: re-letter to the recipe, or write the art's six lines back. This is a write-back candidate.

### Write-back candidates (the art may have improved the wording; publisher's call)

- **FOD_V01_S07:** the whole six-line script above.
- **FOD_V01_S11:** move "Of course." from panel 3 to panel 2. This lets panel 3 carry only "Wonderful!" and the punchline, which arguably tightens the beat.
- **RF_I04_P01:** "teapot" for "kettle", only if the replacement was intentional. The two Mother lines are the superseded script, not an improvement. Keeping them would mean reverting that part of the approved punch-up.
- **VIK_S1E03_P13:** speaker Gunnar to Bjorn for "The merchant had no use for it.", only if the panel is kept as drawn.

### Recipe-compilation observations (not art defects)

- **AZR_S1E02_P15/P16:** "Watch the far window." is scripted twice, as Julian's last line on P15 (panel 6) and his first line on P16 (panel 1). Both pages letter it faithfully, so the reader sees it twice across the page turn.
- **VIK_S1E03_P12:** the recipe puts "Wind turned toward the building." in panel 2, but the wind shift is the panel 4 action. The art follows the recipe.
- **RF_I04_P01/P02:** the recipe's panel text calls the Mechanic "he"/"his". Both pages draw an older woman, consistently. This is acceptable variance, unless the publisher wants the recipe or the art aligned.

### Character continuity for the publisher

- **Fleur ponytail.** Fleur's hair is loose on P12 but in a ponytail on P13 and P15. Her anchor in `data/shows/azure-reach-s1/characters.json` forbids a ponytail or bun.
- **Nia and Dora look alike.** On AZR P13 (Nia), P15 and P16 (Dora), both are drawn as the same model: light-blue shirt and dark ponytail. Neither has a Keeper reference, so this is not graded. It is a likely confusion point when the issue is read in order.
- **RF cast drift.** On RF I4 the Pike, Richard and Sera tiles do not match the I3 cast. Richard already had three models in I3 (`2026-11-30-rex-fleet-i03.md`). A canonical Richard, Pike and Sera reference would stop further drift.

### Technical

- All 23 files decode fully as PNG RGB.
- The 19 pages are 1024 × 1536 (2:3). The four FOD strips are 1774 × 887, matching every other FOD strip in the manifest.
- None has an embedded colour profile, and none is master size (2400 × 3840). This is acceptable for approved drafts under `masterPolicy`.
- No padding bands: the widest uniform edge is 8 px, which is panel-frame margin (RF_I04_P01 7–8 px, RF_I04_P02 5–7 px, VIK P11–P13 2–6 px, FOD bottom edge 2–7 px).
- No byte duplicates against any approved draft.

### Coverage gaps noted, not graded

SUN_S1E02_P02 is not yet approved, so Sunforge I2 currently jumps from P01 to P03.
