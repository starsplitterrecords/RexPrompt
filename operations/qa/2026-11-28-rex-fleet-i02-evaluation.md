# Rex Fleet Issue 2: first-pass creative evaluation

- **Book:** `rex-fleet::rex-fleet-i02`, 24 units (cover, editorial open, cast, P01–P19, editorial end matter, editorial close)
- **Assignment context:** OPS-0007 (QA evidence) feeding OPS-0008 (release candidate). Lane A of the publisher-approved parallel run, 2026-11-28.
- **Evaluator:** QA (Claude Code). These are notes to support the publisher. The publisher makes every creative call.
- **Sources:** RexPrompt `231283a` (origin/main). Images from `production/drafts/manifest.json`, order from `production/book-manifests.json`. Canon is StarSplitterVisions Issue 1 released pages, `sites/visions/public/images/pages/rex-fleet/issue-01/`, read from the local checkout at `16c6770`. Those files are identical to the local `origin/main` ref `da1c0e0`.
- **Standard:** `docs/standards/source/comic-production-continuity.md`, sections Post-Generation Audit, Defect Classification, Issue-Level Review and False-Pass Prevention.

## 1. Summary verdict

**I found blockers.** The issue is not ready for the publisher to sign off as it stands, but the story art is mostly in good shape. Five of the six blockers can be fixed with lettering only or one bounded art repair. The sixth (the cast page) needs a new Issue 2 page.

| Grade | Count | Units |
|---|---|---|
| Blocker | 6 | RF_I02_EDITOR_OPEN, RF_I02_CAST, RF_I02_P01, RF_I02_P03, RF_I02_P05, RF_I02_P14 |
| Local defect | 12 | RF_I02_COVER, P02, P04, P06, P07, P09, P10, P11, P12, P15, P18, RF_I02_EDITOR_ENDMATTER |
| Acceptable variance | 3 | P08, P13, P19 |
| Pass | 3 | P16, P17, RF_I02_EDITOR_CLOSE |

Blockers in brief:
1. **RF_I02_CAST** is the released **Issue 1** cast page, not an Issue 2 page. It reads "ISSUE ONE · THE CAST", lists Colin Rhyne and the three Triarch masks, and omits Keating, Deka and Richard and Paul Secundo.
2. **RF_I02_EDITOR_OPEN:** 2 of the 11 recap captions have different text from the recipe, and the change alters the recap facts.
3. **RF_I02_P01:** Wallace and Jex do not look like themselves. Wallace is drawn as a balding, clean-shaven heavy man, and Jex is drawn as a white-haired, bearded elder who looks like canonical Wallace.
4. **RF_I02_P03:** Three of Abby's lines are rewritten. Two of them give her command authority over Billie, which the recipe explicitly rules out.
5. **RF_I02_P05:** The balloon "Officer, Sol leads passenger contact." is corrupted to "Officer, go leads passenger contact.", so it no longer says who leads.
6. **RF_I02_P14:** Dominion's final line drops the naming of Lieutenant Erin Deka, which sets up the handover on P18.

## 2. Per-unit notes

Method for every unit: I assembled the recipe by running the browser assembler from `index.html` (see Limitations). I read the full page from pixels before looking at the recipe (reader test), then checked recipe fidelity and continuity against the Issue 1 released pages and earlier Issue 2 pages. I checked every lettered line against the assembled `[DIALOGUE]` block. Most pages are native 992×1586, so I read them at 1:1. For the 2400×3840 units I read a downscaled copy plus 1:1 crops of the text areas. I also took 1:1 crops of the specific balloons named below.

Panel locations use row/position on the page (for example "row 3 right").

### 1. RF_I02_COVER — Local defect
- **Reader test:** Clear. Venn, in silver-streaked hair and navy and gold, stands at the bridge rail looking at a burning civilian hulk under red hostile fire. She matches the Issue 1 model.
- **Recipe fidelity:** Venn is lower left, in three-quarter profile, not centred and not looking at the reader, as specified. The wounded ship sits below the tagline. Hostile fire comes in as three clean vectors from the upper left.
- **Local defect (composition):** The "two diverging paths" fork is weak. The relief convoy at upper right has its engines glowing on its right-hand ends, so it reads as moving *toward* the scene rather than receding on the opposite vector. Nothing shows Thunderbreak's turn or sightline bending toward the hulk. At thumbnail size the decision reads as "Venn watches a battle", not "Venn chooses". The recipe lists "relief convoy omitted so there is no visible sacrifice" as a failure mode; here the convoy is present, but its direction is ambiguous. I am noting this for the publisher's judgment.
- The hulk has white plating with red bands, which reads as Shard-built. That is acceptable for a mixed Verge–Shard ship.
- **Lettering:** Pass. "STAR SPLITTER VISIONS", "REX FLEET", "THREE POWERS. ONE FRONTIER." and "ISSUE #2" are all present, with stacked treatments consistent with the Issue 1 cover.
- **Technical:** 1024×1536 (2:3), unlike the 5:8 interiors.

### 2. RF_I02_EDITOR_OPEN — Blocker (lettering only)
- The art fits the recipe: verified green corridor lines, Auric rings, framing Fleet and Shard silhouettes, and no Issue 2 action.
- **Lettering:** 9 of 11 captions are exact. Two differ:
  - Recipe: "The reblazed Green Corridor made distant settlements close again." → Image: "The green corridor was supposed to be a humanitarian lane."
  - Recipe: "Halev negotiated Verge control. Fleet agreed to patrol." → Image: "Halev opened it because every alternative was worse."
- **Why it blocks:** The recap now states a different premise ("humanitarian lane"; Halev "opened it") instead of the negotiated Verge control and Fleet patrol agreement that Issue 1 ends on. This is lettering that changes the meaning.
- **Repair:** Lettering correction only. The art can stay.

### 3. RF_I02_CAST — Blocker
- The pixels match the released Issue 1 cast page (`issue-01/page-003.jpg`). After resizing, the mean absolute difference is about 1.5–2.7 per channel out of 255, which is consistent with JPEG recompression of the same image. The heading reads "ISSUE ONE · THE CAST".
- **Recipe fidelity fails:**
  - The recipe asks for 15 portraits: Fleet ×4 (Venn, Dominion, **Keating**, **Deka**), Verge ×5, Shards ×5 (Abby, Tessa, Billie, **Dr. Richard Secundo**, **Paul Secundo**) and Independents ×1.
  - The image has 15 tiles, but with the Issue 1 cast: Colin Rhyne, and the Raid, Trade and Fear Masks. Keating, Deka and both Secundos are missing, and the Shard order is wrong (Billie before Tessa).
  - The labels drop the required titles. For example, the recipe has "Commodore Ella Venn" and the image has "ELLA VENN".
  - The headings differ: "THE FLEET", "THE VERGE", "THE SHARDS" and "INDEPENDENT" against the recipe's "FLEET", "VERGE", "SHARDS" and "INDEPENDENTS".
  - The required "ISSUE 2" is missing.
- **Why it blocks:** It is the wrong unit (wrong cast) and contradicts the issue.
- **Repair:** A new Issue 2 cast page. That is image-system work, using approved Keeper references for Keating, Deka and the Secundos.

### 4. RF_I02_P01 — Blocker (character substitution)
- **Reader test:** Clear sequence. The mother warms her son; Wallace hands Halev the petition; Jex is at the receiver; the burning freighter appears; Halev gives the order; workers open the berth.
- **Blocker:** The figure given Wallace's lines (rows 2, 4 and 5, left) is a balding, clean-shaven heavy man. Canonical Wallace (Issue 1 cast, and Issue 2 P13, P15 and P17) has long grey hair and a grey beard. The figure given Jex's lines (row 2 right, row 3 middle) is a white-haired, bearded elder who looks like canonical Wallace. Canonical Jex is dark-haired with stubble (Issue 1 cast). A reader cannot connect this "Wallace" with the Wallace on P13 onward, and may read this "Jex" as Wallace. This is the first page where the drift appears.
- **Local defects:**
  - The Luminara Mother has light-brown hair in a bun, and the boy has straight brown hair. In the Issue 1 canon both have dark curly hair. Issue 2 is then self-consistent through P13, but P19 changes again (see section 3).
  - The final panel (row 5 right) is a narrow third-width panel. It does not get the "dominant, large" weight the page composition asks for, and Wallace watching the workers obey is not shown.
- **Lettering:** Pass. All 11 lines are exact and in order, with correct tails.
- **Repair:** Replace the Wallace and Jex faces in rows 2–5. If that is not possible, rebuild the page and keep its staging.

### 5. RF_I02_P02 — Local defect (balloon tails)
- **Reader test and recipe fidelity:** Both work. The hold bracing, the mask handed to the child, Paul in the crawlspace with the slate, venting the empty bridge, and the torches at the hull all read.
- **Local defects (lettering ownership):**
  - Row 1: Richard's "You're still short of air." has its tail pointing at the caregiver.
  - Row 2 left: Richard's "Bridge cameras clear?" also points up-left at the caregiver.
  - Row 3: Paul's "Every compartment. Nobody up there." points into Richard's panel. Richard's "Keep the ones you can use." sits in Paul's panel with its tail toward Paul.
  - The text can be followed from content, but four tails point at the wrong speaker. These touch the blocker example "wrong dialogue owner", so the publisher may want to raise the grade.
- Row 5: Paul is visible in the background of the hold while Richard heads for the breach. The recipe puts them in different parts of the ship. This is minor.
- **Lettering text:** All 12 lines exact and in order.
- **Repair:** Lettering only.

### 6. RF_I02_P03 — Blocker (lettering changes meaning)
- **Reader test:** Clear. There is a cargo-line establishing shot, Billie at Ashfang's helm, Tess and Abby on comms, the raider at the collar, and Ashfang locking on.
- **Lettering:** 9 of 12 lines are exact. Three of Abby's lines differ:
  - "We agreed on cargo. The freighter and its passengers are off limits." → "Cargo only. The freighter and its passengers are off limits."
  - "Change course, Billie. That's not what we agreed." → "Change course. This is not the raid I authorized."
  - "Billie, stop. I'm asking you." → "Billie, stand down."
- **Why it blocks:** The recipe direction says "Abby cannot issue binding orders to Billie; her objections are demands made of a trusted fellow captain". "The raid I authorized" and "stand down" give Abby command authority. That changes the political premise that P11 (the voluntary skiff split) depends on.
- **Local defects:**
  - Row 4 middle puts Tess and Billie in the same frame, as if both were aboard Ashfang. Tess is aboard Gravefire, and the last panel has her ordering Gravefire.
  - Tess's hair is silver-grey. Canonical Tessa (Issue 1) is blonde, and she is blonde again on P10 and P11.
- **Repair:** Lettering correction for the three Abby balloons. Separate Tess into her own frame in row 4.

### 7. RF_I02_P04 — Local defect (balloon order)
- **Reader test and fidelity:** Good. The two crises appear on one tactical view, Dominion is on screen, the order is noted on the log, Venn orders the turn, and the cruiser takes fire. Venn and Dominion are on model.
- **Local defect:** In row 1, Venn's reply "The freighter's transmitting…" sits top left and is read before Dominion's opening order "Your assignment is the supply convoy…". The scripted order is reversed.
- **Lettering text:** All 10 lines exact.
- **Repair:** Re-letter row 1.

### 8. RF_I02_P05 — Blocker (corrupted lettering)
- **Reader test and fidelity:** Good. Naomi and her second are in the cockpit, Richard is on the feed, Venn is on the bridge, the shuttle alternative is shown, and Naomi boards with medics and lowered rifles. Naomi (bun, green scarf, Verge leaf patch) and Venn are recognisable.
- **Blocker:** Row 4 reads "Officer, **go** leads passenger contact." The recipe has "Officer, **Sol** leads passenger contact." This is corrupted text, and the panel no longer states who leads contact, which is the page's decision. I confirmed it in a 1:1 crop.
- **Local defects (ownership):**
  - Row 2 right: Venn's "Then give me a way in before the hold loses pressure." sits in Naomi's panel with its tail pointing at Naomi.
  - Row 4: Naomi's "Your officer has never met the people behind that door." points at the Fleet officer. Naomi is not in that panel; she is on comms.
- Other lines are exact. There are 11 lines and the order is correct.
- **Repair:** Lettering only.

### 9. RF_I02_P06 — Local defect
- **Reader test and fidelity:** Good. The one-load choice, the child refusing to leave without the caregiver, Naomi giving her restraint, Paul's spine report, the shuttle departing and Paul at the spine hatch all read.
- **Local defects:**
  - Row 2 left: the child who received the oxygen has auburn and light-brown hair. On P02 and P13 she is dark-haired.
  - Paul's jacket is pale and cream. On P02 it is dark grey with red.
  - Row 2 right: the junior rescuer's "Then you're staying aboard." has its tail pointing toward Naomi.
- **Lettering text:** All 12 lines exact and in order.

### 10. RF_I02_P07 — Local defect
- **Reader test and fidelity:** Good. Gravefire's collar, Tess confronting the raider over the medical packs, Tess and Naomi holding the plate, the bent spine hatch, Gravefire separating, and Billie on the feed all read.
- **Local defects:**
  - Rows 2–3: Naomi has multiple braids and a facial scar, and her face differs from the Naomi on P05 and P06. Her Verge kit keeps her faction readable.
  - The raider in rows 1–2 has red-brown hair and could be misread as Billie.
  - Tess is silver-haired again (see P03).
- **Lettering:** All 12 lines exact and in order, with correct tails.

### 11. RF_I02_P08 — Acceptable variance
- **Reader test and fidelity:** Good. The joint tears, the tractor holds one section, Paul is sealed in the red-lit spine, Richard is in the hull, Halev is in civic control, and the clock and decision follow. Gravefire is visible at upper right.
- Naomi wears braids here, as on P07 and P18, but a bun on P05, P06, P16 and P19. Taken on its own the page is on model.
- **Lettering:** All 10 lines exact and in order.

### 12. RF_I02_P09 — Local defect
- **Reader test and fidelity:** Good. The route table, the radio problem, the scribe's shear warning, Jex's choice, the open-band send, and the private routes struck out on the board all read.
- **Local defect (ownership):** Row 1: Halev's "That spine still has a chance. You know a way through." points down-left to Jex, not to Halev.
- **Continuity:** Jex here, and on P19, is a weathered grey-bearded man in a beaded mosaic scarf. That is consistent within Issue 2 from P09 on, but it is older and greyer than the dark-haired Issue 1 Jex, and it does not match the P01 "Jex".
- **Lettering text:** All 12 lines exact and in order.

### 13. RF_I02_P10 — Local defect
- **Reader test and fidelity:** Good. The geography is explicit: Naomi on the hull, Paul in the spine, Tess in Gravefire, Venn on the bridge, Thunderbreak going around, and damaged cargo venting in the final panel.
- **Local defects (ownership):**
  - Row 4: Naomi's "Then go around." has its tail pointing to Venn, so it reads as Venn talking to herself.
  - Row 5: Naomi's "You'll tear Gravefire apart." points toward Tess.
- Tess is blonde here, which matches canon but not P03 and P07.
- **Lettering text:** All 12 lines exact and in order.

### 14. RF_I02_P11 — Local defect (missing story action)
- **Reader test:** The grapple, Billie's ultimatum, Abby's arrival and her shot at the grappler all read.
- **Local defect (recipe fidelity, final beat):** Required actions are not shown:
  - the cutting charge being armed
  - skiff captains "visibly choose sides: some hold beside Abby, others form on Billie's damaged flagship"
  - Billie retreating beyond range
  
  The final panel is Abby and an undivided formation. The Shard split is carried only by dialogue, so the reader cannot see the split that P12 and P18 rely on.
- **Lettering:** All 12 lines exact and in order, with correct tails.
- **Repair:** Single-panel replacement of the final panel, or an insert showing the formation split.

### 15. RF_I02_P12 — Local defect (final-panel substitution)
- **Reader test and fidelity:** The bridge sequence is good. Firing solution against tractor, cancelling the strike, the patched-armour hit and Venn's command all read.
- **Local defect:** Row 6 right should show Paul seeing frost inside his gloves. It shows a bearded adult man in a gold-trim helmet, not 19-year-old Paul. The final panel loses its meaning.
- **Lettering:** All 10 lines exact and in order.
- **Repair:** Single-panel replacement.

### 16. RF_I02_P13 — Acceptable variance
- **Reader test and fidelity:** Good. The red barrier, Richard leading the patients, the Wallace and Halev exchange, the mother offering half her berth, the boy's blanket and Halev's order to take down the partitions all read.
- Wallace is on model with Issue 1 here.
- The "partial cargo" damage is only lightly shown, as stacked containers at upper right, which is weaker than the direction asks.
- The Luminara Mother and boy match P01, though both differ from Issue 1 (see section 3).
- **Lettering:** All 12 lines exact and in order.

### 17. RF_I02_P14 — Blocker (missing story information)
- **Reader test and fidelity:** The detention order, Keating, the officer's protest and Venn's recorded refusal read well. Dominion is on model.
- **Blocker:** Dominion's final line is replaced. Recipe: "Lieutenant Erin Deka will assume command of Thunderbreak once you're safely berthed. Until then, the ship remains your responsibility." Image: "Your replacement will be sent. You retain responsibility for your ship until relieved." The required naming of Deka is gone, so Deka arrives unintroduced on P18.
- **Local defect:** Row 1: Dominion's balloon has two tails, one toward Venn and one toward Dominion.
- The other 10 lines are exact and in order.
- **Repair:** Lettering only.

### 18. RF_I02_P15 — Local defect (balloon order and ownership)
- **Reader test and fidelity:** Good. The Crown Ring, the fracture, Paul with the ring engineer, the shoring and the families moving in all read. The resident at the apartment window makes the ownership stake visible.
- **Local defects:**
  - Richard's "The other plan separates care groups…" (row 1) is read before Paul's "These sensors still respond…" (row 2).
  - Paul's "We need a second watch on the crack and a clear route out." appears in row 2, before Halev's decision, and its tail points to the engineer.
  - Row 3: Wallace's "The traders hold the leases…" is read before Halev's "Then we use the inner rooms only."
  - These changes alter the decision logic: in the script, Halev decides and then Wallace objects.
- **Lettering text:** All 11 lines exact.
- **Repair:** Lettering only, rearranging the balloons.

### 19. RF_I02_P16 — Pass
- Naomi and Venn talk at the airlock, with damaged Thunderbreak, medics and the limited written arrangement. Both are on model.
- **Lettering:** All 11 lines exact and in order, with correct tails.
- The shot/reverse-shot rows are repetitive, but that suits the quiet negotiation.

### 20. RF_I02_P17 — Pass
- The concourse confrontation, the owner's photograph, the caregiver, the shared kitchen, the clerk's tally and the sunset order all read. Wallace leaves without theatrics.
- **Lettering:** All 10 lines exact and in order.
- **Recipe compilation note (not an art defect):** The assembled `[SETTING]` reads "AURIC APPROACH — REFUGEE SERVICE TUG / SHARD COMMS", which contradicts this page's panel plan (Auric civic concourse). The art follows the panel plan. I am reporting this to WR/CAN for a recipe data fix.

### 21. RF_I02_P18 — Local defect (spelling)
- **Reader test and fidelity:** Good. The handover is separated from the Auric compact, as required. Deka presents the relief order, and Venn hands over an authorization plate, not her rank. Naomi and Halev are at the civic table, Abby is on a separate channel, and Thunderbreak is berthed.
- **Local defect:** Row 4 right reads "Each one has to **agrere**." I confirmed this in a 1:1 crop.
- The other 10 lines are exact and in order.
- **Technical:** 1055×1491 (about 1:1.41), a different aspect ratio from the other interiors.

### 22. RF_I02_P19 — Acceptable variance
- **Reader test and fidelity:** Good. The morning gallery, Richard checking Paul's hands, the mother and boy with the caregiver and her sister, Jex's route copied, Naomi and Halev's terms, Venn's tribunal notice, and the closing "Are we staying here?" / "Tonight." all read.
- The Luminara Mother and boy in row 2 and row 5 have different faces from P01 and P13 (see section 3).
- **Lettering:** All 13 lines exact and in order.

### 23. RF_I02_EDITOR_ENDMATTER — Local defect
- **Lettering:** The body copy, "A NOTE FROM THE FRONTIER", "NEXT REX FLEET" and the teaser line are exact (checked at 1:1). Three things differ:
  - The heading "FROM THE EDITOR" is rendered as "EDITOR'S LETTER".
  - "ISSUE 3" and "COMING SOON" are merged into "ISSUE 3 · COMING SOON". This is acceptable.
  - An unscripted "THREE POWERS. ONE FRONTIER." line appears under the teaser. The recipe says not to add extra slogans. The masthead tagline is approved trade dress and is fine.
- **Local defect (inset):** The Issue 3 cover inset is **not** the approved `RF_I03_COVER`. The approved cover (`production/drafts/rex-fleet/rex-fleet-i03/rf_i03_cover.png`, updated 2026-10-12) shows refugees under a cracked gallery window with a ship beyond. The inset shows a woman in a fur coat at a lit apartment doorway. The recipe says "Never fabricate or redraw its cover".
- **Repair:** Bounded. Replace the inset with the approved cover and fix the heading. The vignette (Naomi, Venn, Halev and the refugee family) is good.
- **Technical:** 2400×3840 with no ICC profile.

### 24. RF_I02_EDITOR_CLOSE — Pass
- The luxury-ring corridor has refugee bedding, a sealed family door, a teddy bear and shoes at the threshold, and a heater, with no villain posed. It does not reveal Issue 3.
- **Lettering:** All 11 captions exact and in order.

## 3. Issue-level review

- **Order:** The assembled order matches `book-manifests.json`: cover, editorial open, cast, P01–P19, end matter, close. The browser assembler produced the same 24 units in the same order.
- **Flow and causality:** The story reads cleanly from start to finish:
  - Auric opens the berth (P01).
  - The freighter crisis (P02) and Billie's diversion (P03) force Venn's disobedience (P04).
  - The Verge-led rescue (P05–P07) leads to the one-tractor choice (P08).
  - Jex's disclosure (P09) leads to the Shatterwake (P10), the Shard split (P11) and the strike that Venn declines (P12).
  - Then come the arrivals (P13), the relief order (P14), the Crown Ring (P15), the limited arrangement (P16), the political loss (P17), the handover and compact (P18), and the unresolved morning (P19).
  
  Agency stays with the right characters. The ending follows from what comes before. The causal chain is not broken anywhere.
- **Setups that lose their payoff because of a defect:**
  - Deka's appointment (P14 → P18) loses its setup because of the P14 lettering.
  - The Shard split (P11 → P12/P18) is not visualised.
  - Paul's cold injury (P12 → P19) loses its first image because of the P12 substitution.
- **Recurring-character continuity across pages:**
  - **On model throughout:** Venn, Dominion, Abby, Billie and Halev. Halev's age and hair vary slightly but he stays recognisable through the brown coat.
  - **Wallace:** wrong on P01 only (blocker above); on model on P13, P15 and P17.
  - **Jex:** P01 (white-haired elder) does not match P09 and P19 (grey-bearded, beaded scarf). Both differ from the dark-haired Issue 1 Jex. The publisher should decide which Jex is canon for Issue 2.
  - **Tessa Banks:** blonde on P10 and P11, which matches canon; silver-grey on P03 and P07.
  - **Naomi Sol:** a bun on P05, P06, P16 and P19; braids on P07, P08 and P18, where her face also differs on P07. Issue 1 Naomi wears a long braid.
  - **Luminara Mother and boy:** P01 and P13 agree with each other but not with Issue 1, where both have dark curly hair. P19 differs from both.
  - **The oxygen child:** dark-haired on P02 and P13; auburn on P06.
  - **Paul:** jacket colour shifts on P06. He is replaced by an adult on P12.
- **Props and damage:** Thunderbreak's patched port armour and accumulated damage carry from P04 and P12 through to P16, P18 and P19. Paul's repair slate is present from P02 to P10. The spine's partial cargo loss is shown on P10 and P13 and stated on P17.
- **Visual language:** The Fleet navy and gold, the Verge olive with the leaf patch, and the Shard white and red stay distinct. I saw no faction collapse. The palette is intentional. The issue does not get busier as it goes on.
- **Page turns:** I could not assess the spread pairing (see Limitations). In single-page reading order, every page's final panel works as a turn, apart from P11 (the split is not shown) and P12 (the wrong figure in the final panel).
- **Technical (measured, not grades, per the publisher's 2026-11-28 decision):**
  - Sizes are mixed: 992×1586 (17 units), 2400×3840 (P03, P09, P10, P11, end matter), 1024×1536 (cover, P05) and 1055×1491 (P18). The cover, P05 and P18 have different aspect ratios from the 5:8 interiors, so mastering will need to handle trim and fit.
  - Only P03, P09, P10 and P11 carry an ICC profile.
  - All 24 PNGs decode fully with Pillow `load()`.

## 4. Limitations

- **Recipes:** I assembled all 24 units with the actual `index.html` assembler code (the `SHOW_MANIFEST` … `safeFilePart` span), run in a Node `vm`. A file-system `fetch` shim fed it `loadShow` with the `rex-fleet-i02` entry from `data/shows.json`, and I called `assembleScene` with `includeManual:false`. Manual UI selections, which only exist in the browser, were therefore not included. No unit failed to assemble. `tools/test_prompt_assembly.cjs` passes on this revision.
- **Recipe history:** The worktree is a depth-1 clone, so I could not check whether any recipe text changed after an image was approved. The image `updatedAt` dates run from 2026-10-11 to 2026-10-23. This matters most for EDITOR_OPEN, P03 and P14, where the art may have been lettered from an earlier recipe. My grades apply the current assembled recipe, as the standard requires.
- **Canon:** I compared characters against the released Issue 1 pages, read as downscaled contact sheets about 1000 px tall. I did not read the Keeper reference images. For characters new in Issue 2 (Keating, Deka, Richard and Paul Secundo, the caregiver), I could only check consistency within Issue 2.
- **Lettering:** I read the text at native resolution (992 px wide pages) or from 1:1 crops of the 2400 px units. Balloon tails were judged by eye. I have not verified the fonts. Spelling was checked by reading, not by OCR. These lettering notes are a first pass for the publisher's own check.
- **Page turns and spreads:** No spread or imposition layout exists for this issue, so I did not evaluate left/right page pairing.
- **Ledger:** As instructed for this lane, I did not run `ops_ledger.cjs` start or review. COS owns the ledger update for OPS-0007 and OPS-0008.
- **Repairs:** QA does not repair. Each defect above names its smallest sufficient repair as an assignment:
  - image system: CAST, P01, P03 row 4, P11, P12, the end-matter inset
  - lettering correction: EDITOR_OPEN, P02, P03, P04, P05, P09, P10, P14, P15, P18, the end-matter heading
  - recipe data (WR/CAN): the P17 setting header
