# Azure Reach Issue 2: release-candidate evaluation

- **Book:** `azure-reach::azure-reach-s1-e02`, 25 units: cover, editorial intro, P01–P22 and the editorial teaser. All 25 are `approved-production-draft` in `production/drafts/manifest.json`.
  - P01–P11 were approved on 2026-09-06 as `recovery-substantial-pass`.
  - The cover and intro were approved on 2026-11-30 (00:57Z and 01:02Z).
  - P12–P16 were approved on 2026-11-30 (19:27–19:29Z).
  - P17–P22 and the teaser were approved on 2026-12-01 (16:04–16:06Z).
- **Assignment context:** release-candidate QA requested by COS on 2026-12-01, after the issue reached 25/25. These notes are for the publisher, who makes every creative call.
- **Evaluator:** QA (Claude Code).
- **Sources:**
  - RexPrompt `4c50be93` (origin/main).
  - Reading order from `production/book-manifests.json`. It is identical to the compiled recipe order.
  - Recipes assembled with `node tools/assemble_recipes.cjs` (all 25 units in one request; none failed).
  - Recipe history from `git log` on `data/shows/azure-reach-s1/encoded/pages_e02_*.json.gzb64`.
  - Canon: the Azure Reach Keeper character references (Maya, Sal, Pip, Julian, Fleur, Kyler, Beatrice) and `production/references/azure-reach/covers/issue-01-cover.jpg` for trade dress. The approved I1 teaser was used for the teaser format.
- **Technical:** `python3 tools/qa_technical_checks.py azure-reach::azure-reach-s1-e02`. Facts are summarised in section 3. The JSON output was not committed.
- **Standard:** `docs/standards/source/comic-production-continuity.md`, sections Post-Generation Audit, Defect Classification, Issue-Level Review and False-Pass Prevention.
- **Standing publisher calls applied:** Fleur's ponytail is accepted on Azure Reach I2. The AZR_S1E02_P15 write-back is in force: the trainer says "If there's space." (`96783fcb`).

## 1. Summary verdict

**Blocked.** The back half of the book (P12–P22, cover, intro, teaser) is release quality: every line is exact and only one local defect remains. The front half is not.

1. **Story pages P01–P11 carry a superseded script.** These pages were recovered and approved on 2026-09-06. Their lettering matches the Issue 2 recipe as it stood at `b4b25e7b` (2026-09-03): 24 of 24 sampled lines are found there.
   - Later revisions rewrote this dialogue:
     - `9902f27a` and `da44b11f` (09-20)
     - `58f4da0c` (09-23)
     - the 10-04 dialogue clean-ups
     - `47070d02`, `6f8617b9` and `190c2478` (10-10, "character-first script and continuity pass")
     - `101dce93` (11-07)
     - `d860d990` (11-29, panel mapping)
   - Of the 70 current recipe lines on P01–P11, **4 appear in the art**: P03's "I was hoping for a department.", P04's "Are those dolphin?" and P07's two live comments.
   - On three pages the revision also changed what is drawn, not just the words:
     - **P01:** the current recipe has a staff member recover the phone from a dry ledge "far from the water". The art shows the dolphin's rostrum on the phone at the ledge.
     - **P09:** the current recipe is a food-court line with the old DOLPHIN NUGGETS photo. The art is a staff meeting in a conference room.
     - **P10:** the current recipe has Beatrice "in front of a stunning reef view". The art is the same conference room with a "DOLPHIN CONNECTION PACKAGE" screen.
2. **Two scripts and two looks in one book.** P01–P11 are lettered in the September voice, which is formal and uncontracted ("It is not.", "That is not the same as gifting."). P12–P22 use the current, contracted voice.
   - The art also changes register at the P11→P12 page turn. P01–P11 are darker and muted (mean luma 51–68). P12–P22 are brighter and cleaner (92–111).
   - A reader will feel the seam, though the story still follows.
3. **One local defect in the current-script half:** on P13, Nia is drawn on Dora's model (see section 2).

| Grade | Count | Units |
|---|---|---|
| Blocker | 11 | P01–P11 (superseded script; P01, P09 and P10 also differ in staging) |
| Local defect | 1 | P13 |
| Acceptable variance | 0 | – |
| Pass | 13 | COVER, EDITOR_INTRO, P12, P14–P22, EDITOR_TEASER |

There are no missing pages, no duplicates (all 25 SHA-256 values are distinct and differ from every other approved draft) and no wrong-neighbor pages. Every unit shows its own beat in the right order.

**Publisher decision needed first.** There are two ways to reach a release candidate. This is the same choice as Rex Fleet I3.

- **(A) Re-letter or regenerate P01–P11 to the current recipe.** This keeps the October revision as authority. P02–P08 and P11 can mostly be re-lettered, because the scenes match. P01, P09 and P10 need new art.
- **(B) Write the September lettering back into `pages_e02_p01_p06` and `pages_e02_p07_p12`.** This follows the Azure Reach I1 precedent (#425: 113 lines adopted from approved art on 18 pages).
  - P01, P09 and P10 would also need their panel actions written back.
  - I found nothing in P12–P22 that depends on the revised P01–P11 content. The P20 menu ("exactly as corrected on Page 5") matches the P05 art, and the later Retrieval Window and blue-token pages fit either version.
  - Under (B) the book would grade **minor fixes**: P13 Nia, plus optional P10 and P04/P05 notes. The voice seam described above would remain.

## 2. Per-unit notes

Method:

1. A reader test on a 600 px preview of every unit, before reading the recipe.
2. Line-by-line comparison with the current assembled `[DIALOGUE]`. For P01–P11 the comparison was also made with the recipe history.
3. Character identity against the Keeper sheets and against the other pages of the issue.

1:1 crops were taken of the cover masthead and the teaser captions. "Old script" means `b4b25e7b`. Panels are numbered from the top.

### 1. AZR_S1E02_COVER — Pass
- **Reader test:** A spectacular dolphin is the first read. A phone on the dry-side return ledge is the second read, and a gasping guest is the third. Julian and Pip are small, at the rail. This is the hierarchy the recipe asks for.
- **Trade dress:** It matches the I1 cover exactly: the star-mark lockup, "AZURE REACH", the tagline and the "ISSUE #2" rail. All 4 DISPLAY strings are exact. Nothing is spoiled (no tokens, no Retrieval Window).

### 2. AZR_S1E02_EDITOR_INTRO — Pass
- 8/8 captions are exact and in order.
- **Art:** A dolphin passes close to the glass in front of an awed family. There is no phone and no object in the habitat.

### 3. AZR_S1E02_P01 — Blocker (superseded script and staging)
- **Lettering:** 0 of 5 current lines. The art has 5 old-script lines: "She brought it back to me.", "Our staff recovered it from the return ledge.", "After she brought it back to me.", "That sentence is going to cost us." and "Already has."
- **Staging:** In panels 1 and 2 the dolphin's rostrum is on the phone at the ledge. The current recipe says the staff recovery happens on a dry ledge "far from the water", with only an accident of perspective. P02's current line "The phone never reached the water." depends on that.
- **Characters:** Pip, Maya and Sal are on model.

### 4. AZR_S1E02_P02 — Blocker (superseded script)
- **Lettering:** 0 of 5 current lines. The art has 7 old lines, for example Dora's "They are not giving gifts. They are repeating a behavior that gets a response." and Sal's "Sign's up." (current: "I made a sign.").
- The sign "KEEP YOUR THINGS. IT IS NOT PERSONAL." is exact.
- **Art:** It fits the current plan: backstage with Dora, Maya and Sal, the hat guest through the glass, Pip on the radio screen.

### 5. AZR_S1E02_P03 — Blocker (superseded script)
- **Lettering:** 1 of 7 current lines ("I was hoping for a department."). The other lines are old near-paraphrases, for example "That was a retrieval, not a relationship milestone." where the current recipe has "The phone came back from staff, not the dolphin.", and "Away from the dolphins." where it has "Literally anywhere else."
- **Characters:** Nia is introduced here with a short bob, a light-blue polo and a "NIA" badge. Pip wears a ponytail on this page. Her Keeper sheet has loose waves, and she wears them loose on most other pages. This is acceptable variance.

### 6. AZR_S1E02_P04 — Blocker (superseded script)
- **Lettering:** 1 of 7 current lines ("Are those dolphin?"). The rest is old, for example "The shape is not winning this argument." and "Lunch was before the dolphins started giving gifts."
- **Note:** A large wrapped gift box appears in the dolphin window on panels 1–5, and again on P05 panel 2. It reads as a promotional screen, but a reader may take it as an object in the habitat, against the issue's premise. This is acceptable variance unless the publisher objects.

### 7. AZR_S1E02_P05 — Blocker (superseded script)
- **Lettering:** 0 of 6 current lines. Elliot's sign line is close to the current one ("…accurate modifier, no implied marine protein." where the current recipe has "…accurate modifier. No marine protein implied."). Beatrice's beat is the old "It reads like a deposition." / "I would prefer the menu survive contact with joy.", not the current question about what the nuggets contain.
- **Art:** The DOLPHIN-SHAPED CHICKEN NUGGETS menu is legible. P20 depends on it, and it matches.

### 8. AZR_S1E02_P06 — Blocker (superseded script)
- **Lettering:** 0 of 6 current lines. The art has 8 old lines, for example "…outperforming turtles by four hundred percent." and "It can be responsible and emotionally legible." The current recipe's "Kyler, find me the full footage." is absent.
- **Characters:** Kyler, Julian, Maya and Dora are on model.

### 9. AZR_S1E02_P07 — Blocker (superseded script)
- **Lettering:** 2 of 7 current lines (the two live comments). The rest is old: "Mine is biodegradable.", "The boundary is not a materials policy.", "They are performing for each other now." and "Quiet reset. We are done for this session."
- **Art:** The montage, the scarf catch, the bracelet group and the session close all read.

### 10. AZR_S1E02_P08 — Blocker (superseded script)
- **Lettering:** 0 of 7 current lines. The art has 9 old lines, for example "People think attention means affection…" and "Then we do not call it gifting." The current page's turn ("Then I owe them the part they missed. The keeper, the token, all of it.") is absent.

### 11. AZR_S1E02_P09 — Blocker (superseded script and scene)
- **Lettering:** 0 of 9 current lines. The art has 7 old lines, for example Raf's "For the record, only the right screen is Food Services." and Fleur's "We need one coherent picture."
- **Scene:** The art is an all-staff meeting under "DOLPHIN GIFTING" and "DOLPHIN-SHAPED CHICKEN NUGGETS" screens. The current recipe is the food-court line, with Guest 1's old DOLPHIN NUGGETS photo, Guest 2's bracelet and Beatrice recalling that she approved the abbreviation. Re-lettering cannot fix this. It needs new art or a write-back of the panel actions.
- **Characters:** Fleur is on her Keeper model here (long loose hair, navy and magenta zip suit).

### 12. AZR_S1E02_P10 — Blocker (superseded script and setting)
- **Lettering:** 0 of 6 current lines. The art has 8 old lines, including an empty "…" balloon for "Everyone".
- **Setting:** A conference room with a "DOLPHIN CONNECTION PACKAGE" screen. The current recipe is at a reef view.
- **Character note:** In panels 4 and 6 Julian wears Fleur's navy and magenta zip jacket. In panel 1 he wears his blue T-shirt. Fleur herself is not drawn. This is a local defect if the page is kept.

### 13. AZR_S1E02_P11 — Blocker (superseded script)
- **Lettering:** 0 of 5 current lines. The art has 7 old lines, for example "Trainer objects only. Identical material, controlled timing, no guest transfer." and "I would also like that in writing."
- **Art:** It fits the current plan: the blue tokens, the locked case, Julian expecting more ceremony.

### 14. AZR_S1E02_P12 — Pass
- 4/4 lines exact, correct speakers. The tokens move away from the gallery route, and the family leaves empty-handed.

### 15. AZR_S1E02_P13 — Local defect
- 5/5 lines exact. The Retrieval Window tablet, Sal's rail and Maya's final view all read. Fleur's ponytail is accepted.
- **Defect:** In panel 4, Nia ("Lower the rail here…") has a long black ponytail and a light-blue shirt. That is Dora's model on P15, P16 and P18. On P03, P05, P07 and P19, Nia has a short bob. A reader can take Dora for the person testing the rail.
- **Repair:** Single-panel. Give Nia her bob.

### 16. AZR_S1E02_P14 — Pass
- 4/4 lines exact. The "retrieval cookies" tray, Sal passing, Julian taking the name and Beatrice's nod all read.

### 17. AZR_S1E02_P15 — Pass (after the 11-30 write-back)
- 6/6 lines exact. "If there's space." now belongs to the trainer behind the glass, as written back.
- Panel 6 shows Julian at the frame edge with Maya and Dora looking on, which matches the updated panel action.

### 18. AZR_S1E02_P16 — Pass
- 5/5 lines exact. The blue-token return beauty panel, the child's "She turned so fast!" and Julian's "So was I." all read.

### 19. AZR_S1E02_P17 — Pass
- 8/8 lines exact. The bracelet stays outside the habitat. "Over by the far window." is the third "far window" line in three pages (see section 3).

### 20. AZR_S1E02_P18 — Pass
- 5/5 lines exact. Dora signals the end of the session and Julian ends the segment at once. Kyler's tablet shows a rising line but no claimed metric, which is acceptable.

### 21. AZR_S1E02_P19 — Pass
- 5/5 lines exact. Nia and Pip run the keepsake station, and Beatrice and Elliot observe.

### 22. AZR_S1E02_P20 — Pass
- 6/6 lines exact. The menu still reads DOLPHIN-SHAPED CHICKEN NUGGETS. Raf, Fleur, Beatrice and Elliot are present.

### 23. AZR_S1E02_P21 — Pass
- 4/4 lines exact. The four walk the kelp gallery. Maya reads Dora's message and pockets the phone.

### 24. AZR_S1E02_P22 — Pass
- 4/4 lines exact. Maya and Sal at the sunset dock, and a dolphin surfaces independently. This is a strong last story page.

### 25. AZR_S1E02_EDITOR_TEASER — Pass
- 9/9 captions exact (checked at 1:1), including "VIP TIDEPOOL EXPERIENCE" and "ISSUE 3".
- The format matches the approved I1 teaser (caption column top right, title lockup bottom).
- Nothing from the Issue 3 conflict is shown.

## 3. Issue-level review

- **Order and completeness:** All 25 units exist, decode, and follow the `book-manifests.json` order, which equals the recipe order. The issue has the same structure as I1 (cover, intro, 22 pages, teaser).
- **Causality as read now:** The art tells one coherent story from cover to teaser:
  1. phone incident
  2. "gifting" spreads
  3. nuggets confusion
  4. session closed
  5. Julian chooses the real behavior
  6. Retrieval Window, souvenirs and rehearsal
  7. live demonstration
  8. Julian stops on Dora's cue
  9. quiet close

  The problem is authority, not readability. P01–P11 follow a script that no longer exists in RexPrompt.
- **Two scripts:** P01–P11 use the September voice. P12–P22 use the current one. Characters stop speaking without contractions at the P11→P12 turn.
- **Recurring characters:**
  - **On model throughout:** Maya (curly updo, navy uniform), Sal, Julian, Kyler, Beatrice, Elliot and Raf. Raf's hair is straighter on P04 and P05 and curlier on P14 and P20, which is acceptable variance.
  - **Pip:** loose red waves on most pages, a ponytail on P03 and P10 panel 6. Acceptable variance.
  - **Fleur:**
    - **Hair:** on her Keeper model on P09 (loose hair). From P12 onward she wears a high ponytail, which the publisher has accepted.
    - **Outfit:** it changes from the Keeper zip suit (P09) to a navy and magenta bodysuit (P12, P13) to a sleeveless top with magenta trim (P15, P18, P20). This is acceptable variance, but a canonical I2 outfit would help Issue 3.
    - **Costume swap:** on P10 her jacket appears on Julian (see P10).
  - **Nia and Dora:**
    - **Dora** is consistent: straight black hair in a ponytail and a grey-blue staff shirt or jacket (P02, P08, P11, P15, P16, P18).
    - **Nia** is consistent except on one page: a short bob and a light-blue polo (P03, P04, P05, P07, P19). P13 panel 4 draws her on Dora's model.
    - This is the one place the two read as the same person. The 11-30 note that they looked alike on P13, P15 and P16 traces back to P13 alone: on P15 and P16 the ponytailed woman is Dora, as scripted.
    - Neither has a Keeper reference. A Nia and Dora reference pair would prevent this in Issue 3.
- **Repeated line:** "Watch the far window." ends P15 and opens P16 (both scripted). P17 then ends on "Over by the far window." The recipe repeats the line, not the art. If the repetition is not a deliberate refrain, consider dropping one of the P15/P16 pair.
- **Editorial pages:** The cover reads "ISSUE #2" and the teaser reads "ISSUE 3". The intro welcomes readers back. All are consistent with Issue 2 and do not spoil it.
- **Technical (measured facts, not grades, per the publisher's 2026-11-28 decision):**
  - All 25 PNGs fully decode with Pillow `load()`. None is near-blank.
  - Sizes: 23 are 1024 × 1536, and 2 are 1023 × 1537 (P06 and P10).
  - None is at master size (2400 × 3840), and none carries an embedded colour profile. All would be `needs-color-profile` once upscaled, and all need 2:3 to 5:8 trim and fit handling at mastering.
  - Edge bands:
    - The cover has a 27 px uniform navy field at the top, above the masthead. It is part of the design, not padding.
    - P01–P11 have 5–9 px panel-frame margins.
    - P14 has 4 px.
    - The rest have 0–7 px.
    - No letterboxing or banding.
  - **Luma:** P01–P11 average 51–68 against 92–111 for P12–P22. This is the darker register noted above. It is measured, not graded.

## 4. Defect counts by kind

| Kind | Units |
|---|---|
| Lettering from superseded recipe (whole page) | 11: P01–P11 |
| Staging or setting from superseded recipe (art must change under option A) | 3: P01 (dolphin at the phone), P09 (meeting, not food court), P10 (meeting room, not reef view) |
| Character identity (wrong model) | 1: P13 (Nia on Dora's model) |
| Costume swap | 1: P10 (Julian in Fleur's jacket; only matters if P10 is kept) |
| Recipe repetition | 1: "far window" across P15, P16 and P17 |
| Missing, duplicate or wrong-neighbor page | 0 |
| Wrong dialogue owner (tails) | 0 |

## 5. Write-back candidates

- **P01–P11 (option B), page by page.** The September lettering is the approved art's text. It reverses the October "character-first" pass, so it is a publisher decision, not an improvement found at generation. If adopted, write back the panel actions of P01, P09 and P10 as well, so that the recipe describes the pages as drawn. Specific lines the publisher may prefer on their merits:
  - P02: "They are repeating a behavior that gets a response."
  - P04: "The shape is not winning this argument."
  - P09: "There should not be a sentence containing all of those nouns."
- **None in P12–P22 or the editorial pages.** Every line there is exact.

## 6. Limitations

- **Lettering resolution:** P01–P22 were read from 600 px previews (about 59% of native). 1:1 crops were taken only of the cover masthead and the teaser captions. P12–P22 tails were checked at preview size. A full 1:1 tail pass is recommended before mastering. If option B is chosen, P01–P11 need a 1:1 pass against `b4b25e7b`.
- **Recipe history:** I sampled 24 distinctive lettered lines across P01–P11, and all 24 are found in `b4b25e7b`. I did not compare every balloon against every historical version.
- **Canon coverage:** There are no Keeper references for Nia, Dora, Raf or Elliot. For them I checked only consistency within the issue.
- **Not evaluated:** Fonts, spread pairing and page turns, because there is no imposition layout.
- **Scope:** No production data, images or ledger entries were changed. QA does not repair.

**Repairs are routed as assignments:**

- **Publisher:** option A or B for P01–P11. Also whether "far window" repeats.
- **Image system:**
  - P13 panel 4 (Nia)
  - under option A: new P01, P09 and P10, with P02–P08 and P11 re-lettered
  - under option B: optional P10 jacket fix
- **WR/CAN (recipe data):** the P01–P11 write-back (dialogue and the P01, P09 and P10 panel actions) if the publisher chooses B.
- **CAN:** Nia and Dora reference pair, and a canonical Fleur I2 outfit, before Issue 3.
