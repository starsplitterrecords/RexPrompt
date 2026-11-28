# Vikings 2026 Issue 2 — lettering write-back proposal (WR)

- Book: `vikings-2026::vikings-2026-s1-e02` ("Landfall Bushwick"), 23 units.
- Status: **proposal only** under the publisher's Option B. Nothing has been compiled into RexPrompt. No data, image or ledger file was changed.
- Recipes: assembled with `index.html`'s `assembleScene` (lane B harness) at `origin/main` 4b087b0. They are byte-identical to the set the QA evaluation used. Recipe data: `data/shows/vikings-2026-s1/pages_i02.json` (plain JSON, not gzip+base64).
- Art: `production/drafts/vikings-2026/vikings-2026-s1-e02/vik_s1e02_pNN.png`, all `approved-production-draft`. Lettering was read from the pixels: every page at half scale and in native-resolution thirds, with enlarged crops for P05, P13 and other close tail calls.
- Input QA: `operations/qa/2026-11-28-vikings-2026-i02-evaluation.md`. This pass confirms its lettering findings and adds three that it missed: P05 panel 4 "Then why does water climb…" is tailed to Carrie, P13 panel 3 Gunnar's "And if he fails his agreement?" is tailed to Carrie, and the P23 painted "5B" is treated as stray lettering. Two QA counts are corrected: P05 has two Bjorn lines in panel 4, not three, and P19 has three First Male Kin lines, not four.
- Text and speaker are classified separately. On P09–P21 many lines have the right words and a tail to the right *position*, but the figure is drawn as the drifted model. Those rows are `speaker`/FIX-ART with the repair "redraw figure". They are not lettering repairs.

## Summary

| Classification | Count |
|---|---|
| ADOPT | 2 |
| FIX-ART | 41 |
| ASK | 4 |
| **Total differences** | 47 |

By kind: extra 1, missing 1, order 6, speaker 34, text 4, text+speaker 1.

Main finding: lettering **text** departs from the recipe on only one page, P04 (5 lines rewritten). One more line is missing on P09. Every other lettered line matches the recipe word for word. So the publisher's hypothesis (writing improved at generation time and never written back) can apply only to P04 in this issue. Even there, the change is a judgment call rather than a clear improvement (see Q1–Q3). The rest of the issue needs art repair: tails, balloon order and figure identity. The recipes do not need changes there.

Units with no lettering differences: P01, P02, P03. Checked but not counted:
- P22 panel 5 DISPLAY: words and period exact; the space before the dash is lost at the line break (typesetting only).
- Incidental prop text consistent with recipes: '5B' door plates (P03-P05, P10), P12 form labels 'APPLICANT (THUMBPRINT)' / 'WITNESS', P13 'LEASE' folder.
- P23 captions: exact and arranged bottom-to-top as the recipe specifies.

## Per-unit tables

### VIK_S1E02_P04

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 1 | 3 | text+speaker | `VIK_S1E02_P04_L02` First Male Kin: "Door needs the width." | Bjorn: "Let's block the door. We need something wide enough." | **ASK** (Q1) | Makes the barricade instinct explicit (one reading of the recipe line) and moves it to Bjorn, but drops the clipped household register and the First Male Kin's only line; publisher must choose. | If not adopted: re-letter to recipe text and restore the First Male Kin moving the table (he is absent from the page). |
| 2 | 3 | text | `VIK_S1E02_P04_L03` Gunnar: "More than that. It opens inward." | Gunnar: "Yes and it is ideal that it opens inward." | **ASK** (Q1) | Only works if Q1 is adopted (agrees with a barricade proposal); as lettered it lacks a comma after 'Yes'. | If not adopted: re-letter to recipe text. |
| 3 | 3 | text | `VIK_S1E02_P04_L05` Astrid: "Water works." | Astrid: "Water!" | **ASK** (Q2) | Wonder-reading previews P05, but breaks the terse parallel inventory with 'Window opens.'; low stakes. | If not adopted: re-letter to 'Water works.' |
| 4 | 3 | order | `VIK_S1E02_P04_L05 / VIK_S1E02_P04_L06` Astrid then Second Male Kin: "Water works. / Window opens." | Second Male Kin then Astrid: "Window opens. / Water!" | **ADOPT** | Two independent observations; the art reads left to right following figure placement (Kin at window left of Astrid at sink). No meaning change. | — |
| 5 | 4 | text | `VIK_S1E02_P04_L07` Gunnar: "The rear window opens onto the iron stair." | Gunnar: "In fact it opens onto the iron platform." | **FIX-ART** | 'Platform' drops the stair that P09 ('second road'), P20 ('The iron goes higher') and P23 ('The iron stairs continue upward') pay off; 'In fact it' has no clear antecedent. | Re-letter to recipe text. |
| 6 | 4 | text | `VIK_S1E02_P04_L08` Carrie: "Emergency use only." | Carrie: "No, uh... it's for emergencies only." | **ASK** (Q3) | 'No' answers no proposal on the page and the hesitation softens Carrie's dry, clipped voice; could be a deliberate flustered beat. | If not adopted: re-letter to 'Emergency use only.' |

### VIK_S1E02_P05

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 7 | 3 | speaker | `VIK_S1E02_P05_L02` Gunnar: "And leaves through that hole." | Bjorn-model figure (short hair, short beard): "And leaves through that hole." | **FIX-ART** | Text exact; Bjorn and Gunnar figures are swapped in panels 3-5. | Redraw figure as Gunnar (no lettering change). |
| 8 | 4 | speaker | `VIK_S1E02_P05_L04` Bjorn: "Where is the well?" | Gunnar figure (eye paint, ginger hair): "Where is the well?" | **FIX-ART** | Text exact; panel 4 two-shot draws Gunnar instead of Bjorn. | Redraw figure as Bjorn. |
| 9 | 4 | speaker | `VIK_S1E02_P05_L06` Bjorn: "Then why does water climb five floors when Astrid turns that metal?" | Carrie (tail points to Carrie): "Then why does water climb five floors when Astrid turns that metal?" | **FIX-ART** | Text exact; tail points right to Carrie, so she appears to ask the question she then answers. Not in the QA list. | Re-tail to the Bjorn figure (after redraw). |
| 10 | 5 | speaker | `VIK_S1E02_P05_L11` Gunnar: "The metal under here is warm." | Bjorn-model figure crouched under the sink: "The metal under here is warm." | **FIX-ART** | Text exact; crouched figure is Bjorn's model. | Redraw figure as Gunnar. |

### VIK_S1E02_P06

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 11 | 5 | speaker | `VIK_S1E02_P06_L13` Carrie: "Astrid, I am not taking six people into one corner store." | Bjorn (tail): "Astrid, I am not taking six people into one corner store." | **FIX-ART** | Text exact; tail lands on Bjorn's head. | Re-tail to Carrie. |

### VIK_S1E02_P07

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 12 | 4 | order | `VIK_S1E02_P07_L05 / VIK_S1E02_P07_L08` Carrie then Bjorn: "I'll pay. / You touched two black things. Where is the money?" | Bjorn then Carrie: "You touched two black things. Where is the money? / I'll pay." | **FIX-ART** | Bjorn's question reacts to Carrie paying by card; read first it has nothing to react to. | Re-letter: place 'I'll pay.' first. |
| 13 | 5 | speaker | `VIK_S1E02_P07_L12` Bjorn: "How much?" | ambiguous (tail between Bjorn and Gunnar): "How much?" | **FIX-ART** | Text exact; minor, tail does not commit to Bjorn. | Re-tail to Bjorn. |
| 14 | 5 | speaker | `VIK_S1E02_P07_L14` Bjorn: "Then I owe you that." | Carrie (tail): "Then I owe you that." | **FIX-ART** | Text exact; Bjorn's debt line reads as Carrie's. | Re-tail to Bjorn. |

### VIK_S1E02_P08

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 15 | 1 | order | `VIK_S1E02_P08_L02 / VIK_S1E02_P08_L03` Second Male Kin then Carrie: "For dinner. / We brought dinner." | possibly Carrie then Second Male Kin: "We brought dinner. / For dinner." | **FIX-ART** | Minor: Carrie's second balloon is stacked under her first, left of 'For dinner.', so some readers take it first and the joke inverts. | Re-letter: move 'We brought dinner.' clearly after 'For dinner.' |
| 16 | 4 | speaker | `VIK_S1E02_P08_L11` Carrie: "Nobody touch the pigeon for one minute." | Bjorn (tail): "Nobody touch the pigeon for one minute." | **FIX-ART** | Text exact; tail to Bjorn. | Re-tail to Carrie. |

### VIK_S1E02_P09

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 17 | 3 | speaker | `VIK_S1E02_P09_L04` Bjorn: "Then it is a second road from the room." | Gunnar figure (tail): "Then it is a second road from the room." | **FIX-ART** | Text exact; swapped with the next line. Recipe panel 3 is 'Medium on Bjorn ... second road'. | Re-tail to Bjorn. |
| 18 | 3 | speaker | `VIK_S1E02_P09_L05` Gunnar: "A narrow one." | Bjorn (tail): "A narrow one." | **FIX-ART** | Text exact; swapped with previous line. | Re-tail to Gunnar. |
| 19 | 4 | speaker | `VIK_S1E02_P09_L10` Bjorn: "Those are two judgments." | Gunnar figure (Bjorn absent from panel): "Those are two judgments." | **FIX-ART** | Text exact; given to Gunnar. | Re-tail off-panel or add Bjorn. |
| 20 | 4 | speaker | `VIK_S1E02_P09_L11` Carrie: "I am making both." | Second Male Kin (tail): "I am making both." | **FIX-ART** | Text exact; Carrie's ruling reads as the Kin's. | Re-tail to Carrie. |
| 21 | 5 | speaker | `VIK_S1E02_P09_L12` Second Male Kin: "The bird is still food." | Carrie (tail): "The bird is still food." | **FIX-ART** | Text exact; tail to Carrie. | Re-tail to Second Male Kin. |
| 22 | 5 | missing | `VIK_S1E02_P09_L13` Carrie: "The bird is leaving." | (none): "(not lettered)" | **FIX-ART** | Carrie's ruling is the scene's button and motivates the release referenced in P10 ('The bird was released.') and P15 ('Bird released unharmed.'). A dropped line, not a rewrite. | Letter the missing balloon for Carrie in panel 5. |

### VIK_S1E02_P10

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 23 | 4 | order | `VIK_S1E02_P10_L08 / VIK_S1E02_P10_L09` Upstairs Neighbor then Astrid: "What is it? / Spicy." | Astrid then Upstairs Neighbor: "Spicy. / What is it?" | **FIX-ART** | Answer reads before the question. | Re-letter: 'What is it?' first. |
| 24 | 4 | speaker | `VIK_S1E02_P10_L11` Bjorn: "The bird was released." | Gunnar figure (not in this page's cast): "The bird was released." | **FIX-ART** | Text exact; Bjorn is not drawn in panel 4 and Gunnar is not in the P10 cast. | Redraw figure as Bjorn (or off-panel tail to Bjorn). |

### VIK_S1E02_P11

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 25 | 4 | order | `VIK_S1E02_P11_L05 / VIK_S1E02_P11_L06` Carrie then Bjorn: "Don't hit the ceiling. It senses smoke and warns us. / We can see the smoke." | Bjorn then Carrie: "We can see the smoke. / Don't hit the ceiling..." | **FIX-ART** | Bjorn's retort reads before the line it answers. | Re-letter: Carrie's line first. |
| 26 | 5 | speaker | `VIK_S1E02_P11_L10` Bjorn: "So it senses smoke but doesn't know what smoke is?" | Bjorn/Gunnar hybrid figure (second clean Bjorn at right): "So it senses smoke but doesn't know what smoke is?" | **FIX-ART** | Text exact; speaker is an unidentifiable hybrid and Bjorn appears twice. | Redraw (drift run). |

### VIK_S1E02_P12

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 27 | 1 | speaker | `VIK_S1E02_P12_L03` Carrie: "Different agreement. Same thumb." | Bjorn (tail): "Different agreement. Same thumb." | **FIX-ART** | Text exact; tail to Bjorn. | Re-tail to Carrie. |

### VIK_S1E02_P13

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 28 | 1 | speaker | `VIK_S1E02_P13_L01` Bjorn: "He owns the building, and we pay to remain in it." | Carrie (tail): "He owns the building, and we pay to remain in it." | **FIX-ART** | Text exact; tail toward Carrie. | Re-tail to Bjorn. |
| 29 | 3 | speaker | `VIK_S1E02_P13_L07` Gunnar: "And if he fails his agreement?" | Carrie (tail): "And if he fails his agreement?" | **FIX-ART** | Text exact; tail points left to Carrie, so she asks and answers. Not in the QA list. The Gunnar figure is also drifted. | Re-tail to Gunnar; redraw Gunnar. |
| 30 | 4 | speaker | `VIK_S1E02_P13_L09` Gunnar: "Then we should know what he gave us." | drifted Kin-model figure: "Then we should know what he gave us." | **FIX-ART** | Text exact; tail correct, but the figure reads as the Kin, not Gunnar. | Redraw figure as Gunnar. |

### VIK_S1E02_P14

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 31 | 4 | speaker | `VIK_S1E02_P14_L07` Bjorn: "It was removed." | Carrie (tail): "It was removed." | **FIX-ART** | Text exact; tail to Carrie. | Re-tail to Bjorn. |

### VIK_S1E02_P15

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 32 | 4 | speaker | `VIK_S1E02_P15_L05` DTI Floor Supervisor: "Complete the follow-up tomorrow. Another building-safety complaint can trigger reassessment." | off-panel plain balloon (no phone-voice style): "Complete the follow-up tomorrow. Another building-safety complaint can trigger reassessment." | **FIX-ART** | Text exact; minor: panel 1 uses a jagged phone balloon, panel 4 a plain off-panel one, so the source is less clear. | Optional: restyle as phone voice. |

### VIK_S1E02_P16

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 33 | 4 | speaker | `VIK_S1E02_P16_L04` Gunnar: "If one person carries the key away, everyone else waits outside." | drifted Kin-model figure: "(exact)" | **FIX-ART** | Text and tail correct; figure unidentifiable as Gunnar. | Redraw figure as Gunnar. |

### VIK_S1E02_P17

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 34 | 4 | speaker | `VIK_S1E02_P17_L06` Gunnar: "This door hangs lower on one side." | drifted Kin-model figure: "(exact)" | **FIX-ART** | Text and tail correct; figure unidentifiable as Gunnar. | Redraw figure as Gunnar. |

### VIK_S1E02_P18

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 35 | 1 | speaker | `VIK_S1E02_P18_L01` Gunnar: "Cold air comes through here." | drifted Kin-model figure: "(exact)" | **FIX-ART** | Text and tail correct; figure unidentifiable as Gunnar. | Redraw figure as Gunnar. |
| 36 | 2 | speaker | `VIK_S1E02_P18_L06` Bjorn: "Without anyone tending it." | Carrie (tail; Bjorn absent from panel): "Without anyone tending it." | **FIX-ART** | Text exact; reads as Carrie. | Re-tail off-panel to Bjorn or add Bjorn. |
| 37 | 4 | speaker | `VIK_S1E02_P18_L09` Gunnar: "One key for five people." | drifted Kin-model figure: "(exact)" | **FIX-ART** | Text and tail correct; figure unidentifiable as Gunnar. | Redraw figure as Gunnar. |

### VIK_S1E02_P19

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 38 | 3 | speaker | `VIK_S1E02_P19_L02` First Male Kin: "Why?" | drifted long-auburn, green-tunic model (reads as Second Male Kin / drifted Gunnar): "(exact)" | **FIX-ART** | Text and tail correct; First Male Kin (dark curly hair, brown tunic) is not identifiable. | Redraw figure as First Male Kin. |
| 39 | 4 | speaker | `VIK_S1E02_P19_L04` First Male Kin: "From the ceiling." | drifted long-auburn, green-tunic model (reads as Second Male Kin / drifted Gunnar): "(exact)" | **FIX-ART** | Text and tail correct; First Male Kin (dark curly hair, brown tunic) is not identifiable. | Redraw figure as First Male Kin. |
| 40 | 5 | speaker | `VIK_S1E02_P19_L10` First Male Kin: "The wool has a chair now." | drifted long-auburn, green-tunic model (reads as Second Male Kin / drifted Gunnar): "(exact)" | **FIX-ART** | Text and tail correct; First Male Kin (dark curly hair, brown tunic) is not identifiable. | Redraw figure as First Male Kin. |

### VIK_S1E02_P20

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 41 | 3 | order | `VIK_S1E02_P20_L02 / VIK_S1E02_P20_L03` Bjorn then Gunnar: "To the roof. / Higher ground would show more of the city." | Gunnar then Bjorn: "Higher ground would show more of the city. / To the roof." | **ADOPT** | Gunnar completes his own observation and Bjorn names the destination last, so Carrie's 'You are not climbing anything outside tonight.' answers 'To the roof.' directly; speakers and words unchanged. | — |
| 42 | 2-3 | speaker | `VIK_S1E02_P20_L01 / VIK_S1E02_P20_L03` Gunnar: "The iron goes higher than our window. / Higher ground would show more of the city." | drifted Kin-model figure: "(exact)" | **FIX-ART** | Text correct; Gunnar, the page's main actor, is the drifted model throughout. | Redraw figure as Gunnar. |

### VIK_S1E02_P21

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 43 | 1 | speaker | `VIK_S1E02_P21_L02` Bjorn: "The marks are yours." | Carrie (tail; Bjorn absent from panel): "The marks are yours." | **FIX-ART** | Text exact; reads as Carrie. | Re-tail off-panel to Bjorn or add Bjorn. |
| 44 | 2 | speaker | `VIK_S1E02_P21_L04` Gunnar: "You speak into it." | drifted Kin-model figure: "(exact)" | **FIX-ART** | Text and tail correct; figure unidentifiable as Gunnar. | Redraw figure as Gunnar. |
| 45 | 2 | speaker | `VIK_S1E02_P21_L05` Carrie: "That is not enough to summon an ambulance." | Bjorn (tail): "That is not enough to summon an ambulance." | **FIX-ART** | Text exact; tail to Bjorn. | Re-tail to Carrie. |

### VIK_S1E02_P22

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 46 | 4 | speaker | `VIK_S1E02_P22_L07` Gunnar: "For the record." | First Male Kin (tail): "For the record." | **FIX-ART** | Text exact; tail to First Male Kin. | Re-tail to Gunnar. |

### VIK_S1E02_P23

| # | Panel | Kind | Recipe (fid) speaker: text | Lettered speaker: text | Class | Reason | Art repair |
|---|---|---|---|---|---|---|---|
| 47 | 1 | extra | `None` (none): "(none)" | exterior signage: "5B (painted on brick)" | **FIX-ART** | Invented lettering with no recipe counterpart; not plausible building signage (QA L). | Remove the painted '5B'. |

## Recipe edits proposed for ADOPT items

These are not applied. Each one needs publisher approval before compilation. Both are order-only edits. They change no wording and no speakers. `dialogueIndices` are positional in `index.html` (`assembleScene` / indexed panel lettering), so the panel mappings stay valid.

- **#4 VIK_S1E02_P04 panel 3**: file `data/shows/vikings-2026-s1/pages_i02.json`, record `VIK_S1E02_P04`, field `dialogueInline`. Swap array entries fid VIK_S1E02_P04_L05 (Astrid) and VIK_S1E02_P04_L06 (KinMan2) so KinMan2 precedes Astrid. Keep fids unchanged. panelPlan[panel 3].dialogueIndices stays [1,2,3,4,5] (positional).
- **#41 VIK_S1E02_P20 panel 3**: file `data/shows/vikings-2026-s1/pages_i02.json`, record `VIK_S1E02_P20`, field `dialogueInline`. Move entry fid VIK_S1E02_P20_L03 (@vik.Gunnar, 'Higher ground would show more of the city.') before fid VIK_S1E02_P20_L02 (@vik.Bjorn, 'To the roof.'). New order L01, L03, L02, L04, L05; keep fids. panelPlan[panel 3].dialogueIndices stays [1,2] (positional). Optional source mirror: data/shows/vikings-2026-s1/issue_02_reordered_script.md lines 492-493 (not assembler-visible).

## ASK — publisher decisions

**Q1.** P04 panel 3: adopt the art's explicit barricade exchange (Bjorn: "Let's block the door. We need something wide enough." / Gunnar: "Yes and it is ideal that it opens inward." / Carrie: "Yes. Great. Don't block the door.") or restore the recipe (First Male Kin: "Door needs the width." / Gunnar: "More than that. It opens inward.")?

- Context: The recipe lines can be read as the household clearing the door or as barricading it; the art commits to barricading and gives the line to Bjorn, which fits his P03 tactical stance but removes the First Male Kin's only line on the page and moves to a plainer modern register. QA read the art as reversing the meaning.
- If adopted, edits in `data/shows/vikings-2026-s1/pages_i02.json`, record `VIK_S1E02_P04`:
  - dialogueInline fid VIK_S1E02_P04_L02: text -> "Let's block the door. We need something wide enough."; handle @vik.KinMan1 -> @vik.Bjorn
  - dialogueInline fid VIK_S1E02_P04_L03: text -> "Yes and it is ideal that it opens inward." (WR suggests the publisher decide whether to add a comma after 'Yes')
  - panelPlan panel 3 action: 'Kin1 starts moving a small table away from the wall' -> Bjorn (needs publisher wording)
  - panelPlan panel 4 action 'Bjorn checks the clear path back to the entry door' may conflict and should be reviewed
  - charactersInline keeps @vik.KinMan1 (panel 1)
- If restored: FIX-ART: re-letter both lines to recipe and restore the First Male Kin moving the table.

**Q2.** P04 panel 3: Astrid "Water!" (art) or "Water works." (recipe)?

- Context: 'Water works.' pairs with the Kin's 'Window opens.' as a terse inventory; 'Water!' is wonder that previews P05.
- If adopted, edits in `data/shows/vikings-2026-s1/pages_i02.json`, record `VIK_S1E02_P04`:
  - dialogueInline fid VIK_S1E02_P04_L05: text -> "Water!"
- If restored: FIX-ART: re-letter to 'Water works.'

**Q3.** P04 panel 4: Carrie "No, uh... it's for emergencies only." (art) or "Emergency use only." (recipe)?

- Context: The art's 'No' answers a proposal nobody makes on the page (Gunnar only observes), and the hesitation softens Carrie's dry voice elsewhere in the issue. WR leans restore, but it is a voice call.
- If adopted, edits in `data/shows/vikings-2026-s1/pages_i02.json`, record `VIK_S1E02_P04`:
  - dialogueInline fid VIK_S1E02_P04_L08: text -> "No, uh... it's for emergencies only."
- If restored: FIX-ART: re-letter to 'Emergency use only.'

Item #1's speaker change (First Male Kin to Bjorn) is part of Q1. Item #5 (P04 panel 4, "iron platform") is FIX-ART whichever way Q1 goes. If the Q1 rewrite is adopted, WR would propose keeping "iron stair" in Gunnar's panel 4 line so the P09/P20/P23 payoff holds.

## FIX-ART priorities (for the art-repair owner)

1. P09 panel 5: Carrie's missing "The bird is leaving." Lettering repair.
2. P04 panel 4: "In fact it opens onto the iron platform." Restore "The rear window opens onto the iron stair."
3. Figure swaps and drift that put correct lines on the wrong-looking speaker: P05 panels 3–5 (Bjorn and Gunnar swapped), P10 panel 4, P11 panel 5, P13, P16–P21 (Gunnar drawn as the Kin model), and P19 (First Male Kin drawn as the Kin model). These need redraws, not lettering changes.
4. Wrong-speaker tails (lettering-only): P05 panel 4, P06 panel 5, P07 panel 5 (two lines), P08 panel 4, P09 panels 3–5 (five lines), P12 panel 1, P13 panels 1 and 3, P14 panel 4, P18 panel 2, P21 panels 1–2, P22 panel 4.
5. Answer-before-question order: P07 panel 4, P10 panel 4 and P11 panel 4. P08 panel 1 is a minor ambiguity.
6. Cosmetic: P15 panel 4 phone-voice style, and the P23 painted "5B".
