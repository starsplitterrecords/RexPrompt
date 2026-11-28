# Vikings 2026 Issue 2 — first-pass creative evaluation (QA)

- Book: `vikings-2026::vikings-2026-s1-e02` ("Landfall Bushwick"), 23 units, order from `production/book-manifests.json`.
- Images: `production/drafts/manifest.json` → `production/drafts/vikings-2026/vikings-2026-s1-e02/vik_s1e02_pNN.png` (all 23 marked `approved-production-draft`).
- Recipes: assembled from the browser assembler in `index.html` (slice `SHOW_MANIFEST` … `safeFilePart(`), run in Node with a file-backed `fetch` shim, using the `vikings-2026-s1-e02` entry in `data/shows.json` (`covers.json` + `pages_i02.json`, `includeIdPattern ^VIK_S1E02_P\d+$`) and `assembleScene(scene, store, i, {includeManual:false})`, the same call `buildIssueBundle` makes. All 23 units assembled. `tools/test_prompt_assembly.cjs` passes on this revision.
- Source revision: `origin/main` at `231283a`.
- Released canon compared: StarSplitterVisions `sites/visions/public/images/pages/vikings-2026/issue-01/page-001…026.jpg`, plus `production/references/vikings-2026/assets/covers/issue-01-cover-trade-dress.jpg`.
- Standard: `docs/standards/source/comic-production-continuity.md` (Post-Generation Audit, Defect Classification, Issue-Level Review, False-Pass Prevention).
- QA gives notes only. The publisher makes every creative call. No production data, images or ledger entries were changed.

## 1. Summary verdict

**Not ready for release candidate as it stands.** Pages P01–P08 and P22–P23 are mostly sound and on-model, and the lettering text is exact on 21 of 23 units. But a structural character-identity drift runs from P09 through P21. Gunnar loses his identifying features (black eye paint, enormous beard, fur mantle) and merges with a drifted Second Male Kin model. By P19 the First Male Kin is drawn with the same model. Speaking lines therefore land on figures readers cannot identify. Two pages, P04 and P09, also have lettering that departs from the recipe. A recurring balloon-tail defect gives many lines visually to the wrong speaker.

| Grade | Count | Units |
|---|---|---|
| Blocker | 12 | P04, P05, P09, P10, P11, P13, P16, P17, P18, P19, P20, P21 |
| Local defect | 9 | P01, P06, P07, P08, P12, P14, P15, P22, P23 |
| Acceptable variance | 1 | P02 |
| Pass | 1 | P03 |

Lettering text (exact words) is wrong on 2 units: P04 (5 of 8 lines rewritten) and P09 (1 line omitted). Speaker attribution through balloon tails or the figure drawn is wrong or reversed on 18 units (details below).

First causal defects for repair, in order:
1. **P04 lettering and cast**: the first unit that tells a different story.
2. **P09 Second Male Kin model drift**: tied-back blond hair becomes long loose auburn. The rest of the run inherits this.
3. **P11 Gunnar collapse**: Gunnar is first drawn as the drifted Kin model, and a Bjorn/Gunnar hybrid speaks Bjorn's line. From here to P21 the drift has spread through the run. Per the standard's repair order, this is a "short affected run" rebuild from the proper authorities: Issue 1 released pages, plus P02–P08 and P22 of this issue as on-model current-production art. Do not rebuild from the drifted pages.

## 2. Per-unit notes

Severity labels: **B** = blocker, **L** = local defect, **V** = acceptable variance. Panel numbers follow reading order on the page.

### 1 — VIK_S1E02_P01 (cover) — Local defect
- Reader test: reads at once as the household hauling belongings up a Bushwick stair, with Carrie unlocking the door. Strong.
- Cast: all six present and distinguishable (Carrie, Bjorn, Gunnar, Astrid, dark-haired Kin, blond Kin).
- **L — trade dress**: the recipe says the Issue 1 top band "remains essentially fixed across the run". Against `issue-01-cover-trade-dress.jpg`:
  - The publisher mark changed from an outlined box ("Star Splitter" / rule / "VISIONS" / five-point star) to a solid black inverted panel ("STAR ✦ SPLITTER / VISIONS") with a four-point sparkle.
  - The masthead is black with a speckled, distressed texture and is taller and more condensed. Issue 1 used clean dark slate.
  - The field is pure white. Issue 1 used light grey.
  - The subtitle is flanked by rules on both sides. Issue 1 set it between full-width rules above and below.
- **V/L — recipe composition**: the recipe asks for a "steep diagonal ascent … across multiple elevations and turns", with the door and key as "small destination details". The image shows a single flight with the party in one line, and Carrie at the door is a primary focal point. The six figures do have distinct body behaviour as specified.
- Bjorn costume: see Issue-level note A.
- Lettering: PASS. "STAR SPLITTER VISIONS", "VIKINGS 2026!", "2026 Issue #2" and "LANDFALL BUSHWICK" are present and exact. No other text.

### 2 — VIK_S1E02_P02 (editorial title splash) — Acceptable variance
- Reader test: clear. The weary party climbs the stairwell and Carrie is ahead with the key.
- **V**: the recipe asks for "one person … back down the stairwell, one resting briefly at a landing". Everyone faces upward on one flight and no one rests. The "thin DTI folder" reads as a dark tablet or folder. The humour still works.
- Lettering: PASS. All 7 captions are exact and in order, set as editorial captions, not balloons.

### 3 — VIK_S1E02_P03 — Pass
- Reader test: clear arrival at 5B, Bjorn's tactical concern, Gunnar's eye on the fire escape.
- Recipe fidelity: all 5 beats are present. Panel 3 is an interior wide with the fire escape visible through the window, as written.
- Characters are on-model with each other. Bjorn's costume differs from Issue 1 (Issue-level note A).
- Lettering: PASS. All 12 lines exact, tails correct, order correct.

### 4 — VIK_S1E02_P04 — Blocker
- **B — lettering rewritten (panels 3–4)**. Rendered text against the recipe:
  - Panel 3, recipe First Male Kin: "Door needs the width." Rendered: "Let's block the door. We need something wide enough." This reverses the meaning: the scene is about *not* blocking the door.
  - Panel 3, recipe Gunnar: "More than that. It opens inward." Rendered: "Yes and it is ideal that it opens inward."
  - Panel 3, recipe Astrid: "Water works." Rendered: "Water!"
  - Panel 4, recipe Gunnar: "The rear window opens onto the iron stair." Rendered: "In fact it opens onto the iron platform."
  - Panel 4, recipe Carrie: "Emergency use only." Rendered: "No, uh... it's for emergencies only."
  - Exact: "Okay. Before we start moving things—", "Yes. Great. Don't block the door.", "Window opens."
  - The rendered variants appear in no I02 source in this repository (`pages_i02.json`, `issue_02_reordered_script.md`).
- **B — cast/agency**: the First Male Kin (dark-haired, brown tunic) is absent from the page. His action of moving the table and his line go to Bjorn (fur mantle, brooch). In panel 1, Bjorn is crouched rather than "standing in the center taking the whole room in".
- Minor: Carrie holds two folders in panel 2, where the recipe has the single thin DTI folder.
- Lettering: FAIL. 5 of 8 lines invented or altered, and 1 line on the wrong speaker.

### 5 — VIK_S1E02_P05 — Blocker
- Lettering text: PASS (all 10 lines exact).
- **B — Bjorn and Gunnar swapped in panels 3–5**:
  - Panel 3, recipe "Gunnar crouches beneath the sink": the figure is Bjorn's model (close-cropped hair, short beard). Gunnar's line "And leaves through that hole." is tailed to him.
  - Panel 4, recipe "Two-shot Bjorn/Carrie": the figure is Gunnar (long ginger hair, eye paint). Bjorn's three lines, including "Where is the well?", are tailed to Gunnar.
  - Panel 5: Gunnar's line "The metal under here is warm." is tailed to the crouched Bjorn-model figure.
- **V**: Carrie's jacket badge reads as a "B" monogram (panel 4) instead of Issue 1's circular hourglass seal.

### 6 — VIK_S1E02_P06 — Local defect
- Reader test: clear. Thin rations, the street smell, who goes out.
- Lettering text: PASS (all 11 lines exact).
- **L — panel 5**: Carrie's "Astrid, I am not taking six people into one corner store." is tailed to Bjorn's head, so it reads as Bjorn speaking.
- **V**: panel 1 shows four or five crackers against Gunnar's "Six crackers." Pigeons on the ironwork are present but not commented on, as specified.

### 7 — VIK_S1E02_P07 — Local defect
- Lettering text: PASS (all 13 lines exact).
- **L — panel 4 order**: Bjorn's "You touched two black things. Where is the money?" sits top-left, ahead of Carrie's "I'll pay.", so it reads before the line it answers.
- **L — panel 5 tails**: Bjorn's "Then I owe you that." is tailed to Carrie. "How much?" points between Bjorn and Gunnar.
- **V — setting**: the store reads as a large supermarket with long aisles rather than a "compact bodega". Sal (bodega owner) is distinct and consistent across panels.

### 8 — VIK_S1E02_P08 — Local defect
- Reader test: clear pigeon-in-a-bowl reveal and the snare cord at the window.
- Lettering text: PASS (all 11 lines exact).
- **L — panel 4**: Carrie's "Nobody touch the pigeon for one minute." is tailed to Bjorn.
- **V — panel 1**: Carrie's "We brought dinner." is stacked under her first balloon, left of and below Second Male Kin's "For dinner.". Some readers may read it before "For dinner.".
- **V**: in panel 4 Carrie wears a hooded jacket, where the established look is a collared DTI jacket.
- Second Male Kin here is blond with tied-back hair and a green tunic (reference state for later pages).

### 9 — VIK_S1E02_P09 — Blocker
- **B — omitted line**: panel 5, Carrie's "The bird is leaving." is missing.
- **B — dialogue ownership**:
  - Panel 3: Bjorn's "Then it is a second road from the room." is tailed to Gunnar, and Gunnar's "A narrow one." is tailed to Bjorn (swapped).
  - Panel 4: Bjorn is not present. His "Those are two judgments." is tailed to Gunnar. Carrie's "I am making both." is tailed to Second Male Kin.
  - Panel 5: Second Male Kin's "The bird is still food." is tailed to Carrie.
- **B/L — character drift begins here**:
  - Second Male Kin changes from tied-back blond (P08) to long, loose auburn hair.
  - Carrie reads younger, with darker brown hair and no grey streaks, and her jacket is hooded.
  - This is the first causal page of the drift that later swallows Gunnar.
- Other lettering: exact text on the remaining 10 lines.

### 10 — VIK_S1E02_P10 — Blocker
- **B — panel 4**: Bjorn is not on the page. His line "The bird was released." is tailed to Gunnar (eye paint, long hair), who is not in this scene's cast list.
- **L — panel 4 order**: Astrid's "Spicy." sits top-left, ahead of the neighbour's "What is it?", so the answer reads before the question.
- Upstairs Neighbor is clear and consistent across panels. Astrid's snack handoff reads well.
- Lettering text: PASS (13 lines exact).

### 11 — VIK_S1E02_P11 — Blocker
- Lettering text: PASS (SFX "BEEP! BEEP! BEEP! BEEP!" and 9 lines exact).
- **L — panel 4 order**: Bjorn's "We can see the smoke." sits left of and before Carrie's "Don't hit the ceiling…", the line it answers.
- **B — Gunnar collapse begins**:
  - Panel 4 (recipe: Bjorn and Gunnar react): the second reactor is the drifted Kin model (long auburn hair, green tunic, no eye paint).
  - Panel 5: Bjorn's "So it senses smoke but doesn't know what smoke is?" is tailed to a hybrid figure with Bjorn's close-cropped head plus Gunnar's eye paint and ginger beard. A second, clean Bjorn sits at the right of the same table. That is two Bjorns, and the speaker is ambiguous.

### 12 — VIK_S1E02_P12 — Local defect
- Lettering text: PASS (all 7 lines exact).
- **L — panel 1**: Carrie's "Different agreement. Same thumb." is tailed to Bjorn.
- The third figure in panel 1 is the drifted Kin model. The recipe's cast list includes Gunnar, but this figure is not identifiable as Gunnar. He does not speak.
- **L (drift)**: from here Bjorn reads markedly older and more weathered (deep forehead lines), and rendering shifts to a grainy, orange-cast, spiky-fur texture. Both continue to P21.
- **V**: the small form labels in panel 3 ("APPLICANT (THUMBPRINT)", "WITNESS") are fine. The panel 4 repeat of the same labels is garbled at small size. It is incidental.

### 13 — VIK_S1E02_P13 — Blocker
- **B**: Gunnar is replaced by the drifted Kin model (no eye paint, no fur mantle, green tunic). Gunnar's lines "And if he fails his agreement?" and "Then we should know what he gave us." come from a figure readers will take for the Kin.
- **L — panel 1**: Bjorn's "He owns the building, and we pay to remain in it." is tailed toward Carrie.
- Lettering text: PASS (11 lines exact).

### 14 — VIK_S1E02_P14 — Local defect
- Lettering text: PASS (10 lines exact).
- **L — panel 4**: Bjorn's "It was removed." is tailed to Carrie.
- Second Male Kin (panel 3) matches his drifted P09+ model. Bjorn and Carrie show the drift noted at P12/P09.

### 15 — VIK_S1E02_P15 — Local defect
- Lettering text: PASS (6 lines exact). In panel 1 the supervisor's line correctly uses a jagged phone tail.
- **L — panel 1**: the recipe has "Bjorn and Gunnar listen from the table". The second listener is the drifted Kin model, not Gunnar. He does not speak.
- **V — panel 4**: the supervisor's second line is a plain round balloon with an off-panel tail, not the phone-voice style used in panel 1. Carrie has already set the phone down. It is readable, but the off-panel source is less clear.

### 16 — VIK_S1E02_P16 — Blocker
- **B — panel 4**: Gunnar's "If one person carries the key away, everyone else waits outside." comes from the drifted Kin model. Gunnar cannot be identified.
- Key continuity is good: the same scratched brass key throughout, tested in the lock, hung by the door.
- Lettering text: PASS (6 lines exact, tails correct).

### 17 — VIK_S1E02_P17 — Blocker
- **B — panel 4**: Gunnar's "This door hangs lower on one side." comes from the drifted Kin model.
- **L — environment**: the kitchenette changes from navy cabinets, gooseneck faucet and polished wood floor (P04–P11) to off-white peeling cabinets, a small free-standing sink and a different stove.
- Lettering text: PASS (8 lines exact).

### 18 — VIK_S1E02_P18 — Blocker
- **B**: Gunnar's "Cold air comes through here." and "One key for five people." come from the drifted Kin model.
- **L — panel 2**: Bjorn's "Without anyone tending it." is tailed to Carrie. Bjorn is not in the panel.
- **L — costume**: Astrid wears a hooded brown cloak over her dress. Elsewhere she wears the sleeveless blue dress.
- Lettering text: PASS (SFX "KONK." and 13 lines exact).

### 19 — VIK_S1E02_P19 — Blocker
- **B**: the First Male Kin (dark curly hair and beard, brown tunic in P02, P03, P08 and P22) is drawn as the same long-auburn, green-tunic model. All four of his lines go to a figure readers will identify as the other Kin, or as "Gunnar" in P13–P18.
- Recipe beats (garment on pipe, sprinkler head, chair, Bjorn pointing at the phone) are all present and clear.
- Lettering text: PASS (9 lines exact, tails correct).

### 20 — VIK_S1E02_P20 — Blocker
- **B**: Gunnar, the main actor on this page, is the drifted Kin model throughout.
- **L — panel 3 order**: Gunnar's "Higher ground would show more of the city." sits left of and before Bjorn's "To the roof.", reversing the recipe order.
- Lettering text: PASS (5 lines exact).

### 21 — VIK_S1E02_P21 — Blocker
- **B**: Gunnar's "You speak into it." (panel 2) comes from the drifted Kin model.
- **L — panel 1**: Bjorn is not in the panel. His "The marks are yours." is tailed to Carrie.
- **L — panel 2**: Carrie's "That is not enough to summon an ambulance." is tailed to Bjorn.
- Lettering text: PASS (10 lines exact).

### 22 — VIK_S1E02_P22 — Local defect
- All recurring models return to their P02–P08 state: Gunnar with eye paint and mantle, dark-haired First Male Kin, blond Second Male Kin, grey-streaked Carrie, and Bjorn's earlier face. This page confirms that P09–P21 is drift.
- Recipe props are present: bedding, groceries, recovered cord, wet garment on the chair, key, and the deadbolt insert.
- **L — panel 4**: Gunnar's "For the record." is tailed to the First Male Kin.
- Lettering text: PASS (8 lines exact). The phone DISPLAY reads "FIRE-ESCAPE INCIDENT / ATTACHED TO / PLACEMENT FILE— / FOLLOW-UP / REQUIRED." The words and final period are exact. Spacing around the dash is lost at the line break (V).
- **V**: panel 5 is split into a hallway panel and a phone close-up. The beat is preserved.

### 23 — VIK_S1E02_P23 (closing editorial splash) — Local defect
- Lettering: PASS. All 9 captions are exact and set as editorial captions, arranged bottom to top as the recipe specifies ("arranged upward"), ending at "NEXT: TERRITORY". Publisher note: a reader who scans top-down will hit "NEXT: TERRITORY" first. The recipe intends the upward order.
- **L — geography**: the lit 5B window sits on the third storey (ground, AC floor, 5B, one floor above, roof). This contradicts "fifth floor", "five flights" and "four floors beneath us" (P02/P03). The 5B window is also beside the fire escape rather than on it, while the interior pages show the window opening onto the ironwork.
- **L — signage**: a large "5B" is painted on the exterior brick. This is invented and not plausible as building signage.
- **V**: the warm curtained 5B window is soft against the "no warm golden ambience" direction, which is written for interiors. The captions are italic, where P02 uses roman. The two editorial pages differ in typographic voice.
- No Silas, rooftop fire, construction or climbing is shown (compliant).

## 3. Issue-level review

- **Reading order**: matches the manifest (cover P01, editorial P02, story P03–P22, closing P23). Transitions P03→P08 and P22→P23 work well.
- **A. Bjorn's costume against released canon** (publisher decision): Issue 1 Bjorn wears a long dark coat with a large fur collar, a black shirt, a round pendant and black gloves. Throughout Issue 2 (P01–P22) he wears a fur mantle with a round brooch, a layered tunic and leather bracers, with no pendant or gloves. His face and hair stay on-model through P11. The recipe direction does not specify a costume change. If this is not an approved change, it is a series-level costume substitution.
- **B. Identity drift run P09–P21** (main blocker): Second Male Kin drifts first (P09). From P11 Gunnar is redrawn with the drifted Kin model, and from P19 so is the First Male Kin. Three male characters collapse into one face. Bjorn ages markedly from P12. Carrie loses her grey streaks and reads younger from P09. P22 restores all models. This is the false-pass pattern the standard warns about: each page looks plausible on its own, and the drift shows only in sequence.
- **C. Balloon-tail attribution**: 14 lines across P06, P07, P08, P09, P11, P12, P13, P14, P18, P21 and P22 are tailed to the wrong speaker. These are separate from the figure substitutions. Most are lettering-only repairs: order 1 in the standard's repair ladder.
- **D. Balloon order reversals**: P07 panel 4, P10 panel 4, P11 panel 4 and P20 panel 3. Each puts an answer before its question.
- **E. Rendering and visual language**: P12–P21 shift to a heavy grain, orange cast and spiky fur texture compared with P02–P11 and P22. The apartment's kitchenette changes design at P17–P18. Palette and lighting are otherwise intentional, with night continuity throughout.
- **F. Props**: key, cord, pigeon, groceries, wet garment and lease all carry correctly. Strong prop continuity.
- **G. Ending**: P22→P23 lands causally and emotionally. The P23 floor-count contradiction weakens the final image's geography.
- **H. Format compared with Issue 1** (publisher question, not graded): Issue 1 opens with a DTI reader-orientation notice and closes with a "Case Continues" credits and rights page carrying the copyright and fiction notice. Issue 2's 23 units have no equivalent credits or rights page. If the release needs one, it is outside these 23 units.

## 4. Limitations

- **Reader test was not blind.** For most pages I read the assembled recipe before viewing the image, so the reader test was done with recipe knowledge. An independent cold read is still needed.
- **Pixels inspected**:
  - Every unit was viewed whole: interior pages at native 992×1585/1586, the cover downscaled to 1000×1600.
  - Native-resolution half-page crops were made for every page.
  - Enlarged crops were used to confirm balloon tails and text on P04, P06, P07, P08, P09, P11, P12, P13, P14, P22 and P23, and the cover masthead.
  - Other tails were judged at native page view. An image viewer may have downscaled slightly.
- **Character comparison**:
  - Bjorn, Gunnar and Carrie were compared against Issue 1 released pages.
  - Astrid and both male Kin appear only as background figures in Issue 1, so their reference was this issue's own P02–P08 and P22.
  - The repository holds no Keeper character references for Vikings 2026, only two setting references and the cover trade-dress plate.
- **Recipe/image revision link not verified.** The clone is shallow, so I could not confirm that each image was generated from the recipe revision assembled here (images dated 2026-10-09 to 2026-11-02; `pages_i02.json` was last touched in this history by #406 on 2026-11-28). The P04 rendered lines appear in no I02 source in the repository.
- **Mastering not performed.** Observed only:
  - No ICC profile or sRGB chunk in any of the 23 PNGs.
  - Interior pages are 992 px wide, with heights of 1585 or 1586 px (1-px inconsistency).
  - The cover is 2400×3840 as the recipe requires.
  - No PDF was built or checked.
- No ledger state was changed (per instructions). COS owns ledger updates for OPS-0007/OPS-0008.
