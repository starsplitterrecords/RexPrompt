# Division Threshold Issue 1: lettering and content write-back proposal (WR)

- Issue: `division-threshold::division-threshold-s1-e01` ("Purpose Updated"). Date: 2026-11-28. Branch `wr/writeback-division-i01-20261128`.
- Status: **proposal only (publisher decision Option B).** I have edited no data, image or ledger file and compiled nothing. Every ADOPT item below needs publisher approval before it is written to `data/shows/division-threshold-s1/pages_e01_compiled.json`.
- Companion data: `operations/writeback/2026-11-28/division-threshold-i01.json` (same items, machine-readable).

## Summary

- Counts (classified items): **ADOPT 20**, **FIX-ART 111**, **ASK 103**. That is 198 lettering and 36 content items; another 13 lettered lines are exact and need no action. The ASK items reduce to **11 publisher questions** (Q1–Q11).
- Pages carrying each class: ADOPT on P02, P04, P07, P08, P12, PROLOGUE_02; ASK on P01, P04, P05, P06, P07, P08, P09, P10, P11, P12, P13, P14, P17, P18; FIX-ART on P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11, P12, P14, P15, P16, P18, P19, P20, P21, P22, PROLOGUE_01, PROLOGUE_03.

**Does the art form one coherent alternate version? No.** It breaks into three parts:

1. **P01–P18 mostly follow the 2026-09-20 version.** That is the cast, settings and methods recorded on the 09-20 continuity sheet: Kellen alone or with the director against screens (P06, P13, P17); Axiom alone in the Data Core (P11, P18); a maintenance map and devices for Ostra and Nico (P09, P14); the SYNTH ASSET scan (P01); and Nico's "rescue becomes an expected function" argument (P08, which matches issue-map beat 6). This part is broadly coherent and could be written back if the publisher chooses it (Q1–Q5). The current recipes are the 2026-09-30 character-first rewrite (clerks, archivist, analyst, worker; handled evidence; "not a screen-reading sequence") plus the 2026-10-04 polish. For Issue 1 that polish touches only P08 and P20, and it is already compiled.
2. **P19–P22 follow neither version.** The art ends at Concourse 17. P19 has Kellen transmit the anonymous fragment, which is out of order because Ostra and Nico already receive it on P14. P20 has John and Nathan arriving at Concourse 17 "in twenty minutes", which is E002_P03's beat. P21 has Axiom repeat P18's model-A/model-B beat; it is close to the 09-20 **P22**, so it looks shifted. P22 pulls Issue 2's opening conversation (E002_P01, the organizer) into Issue 1, which the 09-20 sheet and the current recipe both forbid. Adopting this ending would mean rewriting E002_P01–P03: E002_P02 also needs "the same clerk from Issue 1", whom only the current P21 introduces. It would also lose the bodily-autonomy confrontation (P19, issue-map beat 12) and Nathan's hidden tremor (P20). I classify P19–P22 as FIX-ART. If the publisher *wants* a concourse ending, that is a new development task across the I1/I2 boundary, not a write-back.
3. **The art contradicts itself in places**, whichever version is chosen. Invented dates disagree (P09 "07.14", P10 "2026-09-16/17", P14 "2026-09-16 → 09-21" next to "Tomorrow", P22 "07:14–07:17"). Character designs split between the halves (Nathan and John on P07/P12 against P16/P20 and Keeper; Axiom on P11/P18 against P21 and the shelf). One-off place names appear ("CITY OF VELLEN", "DIVISION ZERO / CIVIL DIRECTORATE", "B7"). The prologue was improvised: PROLOGUE_01 has a wrong "E001 P01" header, and PROLOGUE_03 has the wrong beat.

ADOPT is limited to small lettering changes and one cast detail. In each case the art's version is at least as good as the recipe and fits it: the PROLOGUE_02 crew and technician lines; P02 and P04 wording; the female checkpoint attendant; six P07 lines; the P08 neighbour greeting; two P12 lines. Adopting them removes re-lettering work without changing any dramatic choice.

Method and limits: I re-read every page from the approved PNGs, downscaled to 1100 px wide, and compared them against the raw recipe records. These records are identical to the assembled recipes in `laneE2-work/recipes/`; the only assembler path for this series is `pages_e01_compiled.json` plus `covers.json`. **The 2026-09-20 recipe text itself is not in the repository.** The git history is shallow and begins on 2026-11-14 with the current `pages_e01_compiled.json`. So "09-20" here means the 09-20 continuity sheet and readiness note, which give the cast, location and props per page, not the dialogue. I infer that the art's dialogue on the 09-20 pages is the 09-20 dialogue; I cannot verify it. Balloon speakers are read from tails and staging, and the few ambiguous ones are marked. I did not touch the ledger because this lane forbids ledger edits.

## Which version the art follows, page by page

| Unit | Art follows | Lettering | Call |
|---|---|---|---|
| PROLOGUE_01 | 2026-08-25 prologue recipe (the only version); lettering improvised | Neither: caption missing, about 17 invented lines | FIX-ART |
| PROLOGUE_02 | 2026-08-25 prologue | Recipe, plus five invented lines that are worth keeping | ADOPT |
| PROLOGUE_03 | Neither (an Organic awakening, not the Intelligence origin) | Wrong beat | FIX-ART |
| PROLOGUE_04 | 2026-08-25 prologue | Exact | — |
| P01 | 09-20 (SYNTH ASSET scan; issue-map beat 1) | Attendant dialogue missing | ASK Q6 |
| P02 | Shared spine; lettering paraphrased | Mixed | ADOPT/FIX-ART |
| P03 | Current (lettering exact) | Plate fracture missing | FIX-ART |
| P04 | Shared spine; HUD device and new closing line | Mixed | ADOPT/ASK/FIX-ART |
| P05 | Current (lines exact) | Order wrong | FIX-ART |
| P06 | 09-20 (Kellen and the director, raw footage, framed feed) | Different cast | ASK Q1 |
| P07 | Shared scene; lettering is a fuller variant | Mixed | ADOPT/ASK/FIX-ART |
| P08 | Pre-10-04 argument (matches issue-map beat 6) | Competes with the 10-04 polish | ASK Q5 |
| P09 | 09-20 (maintenance map) | Different method | ASK Q3 |
| P10 | Same scene; parallel dialogue (probably 09-20) | Parallel script | ASK Q4 |
| P11 | 09-20 (Axiom alone, counterfactual) | Different cast | ASK Q2 |
| P12 | Same scene; lettering paraphrased, HUD added | Mixed | ADOPT/ASK/FIX-ART |
| P13 | 09-20 (lineage, schema, window) | Different cast/method | ASK Q1 |
| P14 | 09-20 (anonymous fragment, device) | Different method | ASK Q3 |
| P15 | Same scene; paraphrase reverses the ending | Paraphrase | FIX-ART |
| P16 | Neither (overpass, no clerk; 09-20 had the clinic, current has the tool cage) | Wrong setting | FIX-ART |
| P17 | 09-20 (Kellen alone, scoring priorities) | Different cast | ASK Q1 |
| P18 | 09-20 (Axiom, model variable) | Different setting/cast | ASK Q2 |
| P19 | Neither (Kellen sends the fragment; out of order against P14) | Wrong page | FIX-ART |
| P20 | Neither (J/N at Concourse 17; Issue 2 P03 territory) | Wrong page | FIX-ART |
| P21 | Neither (≈ 09-20 P22, and duplicates P18) | Wrong page | FIX-ART |
| P22 | Neither (Issue 2 P01 pulled back) | Issue-boundary breach | FIX-ART |

## ASK: questions for the publisher

Each question gives the version the art shows (labelled 09-20/art) and the version in the current recipe. Recipe consequences follow the answer: if the publisher picks the art's version, WR will draft the exact record edits for approval; if the publisher picks the current recipe, those pages go to image repair.

### Q1. Kellen's investigation thread (P06, P13, P17)

- **Art / 09-20:** Kellen works alone or with the unnamed director against screens: P06 she and the director review raw footage while an 'Organosynthetic interference' feed is already framed; P13 she queries procurement lineage on screens and finds 'Response legibility / Authority compliance / Public attribution' and the Concourse 17 window; P17 she asks a SYSTEM for scoring priorities (casualties fourth). The art follows this version.
- **Current recipe:** Kellen works through people and handled records: P06 Oversight intake with a dusty RESPONDER, an aide handing the director prepared copy, 13 lines and the 'UPPER LEVELS — CIVIC OVERSIGHT' caption; P13 a NIGHT ARCHIVIST opens a sealed procurement container (overpass already filed 'completed', next sleeve Concourse 17); P17 Kellen and Axiom lay out archive records on a table.
- Note: The current version is the 2026-09-30 character-first rewrite, which says 'not a screen-reading sequence'. Choosing 09-20 means writing the art's dialogue back and dropping the responder, aide, archivist and Axiom from these pages. Choosing current means regenerating three pages.

### Q2. Axiom's thread (P11, P18)

- **Art / 09-20:** Axiom works alone in the Civic Data Core and talks to a SYSTEM. On P11 it runs the authorized-response counterfactual (7–11 projected deaths against 0) and ends on 'Preserve contradiction.' On P18 it models Ostra from assigned purpose only (LOW) and then with independent judgment (HIGH), and ends on 'Preserve agency as an independent variable.' The art follows this version.
- **Current recipe:** On P11 a CIVIC ANALYST assigns the review and argues 'It isn't a prediction.' / 'A jurisdiction.' / 'Keep both.' On P18 Axiom stands at the repaired Checkpoint 9 at night with a WORKER and locates the decision 'When waiting became a choice.', which pays off P12's 'Whether to wait.'
- Note: The art's P21 repeats the P18 model-A/model-B beat almost word for word. Even under 09-20, one of the two would have to go. The Axiom design also differs between P11/P18 (glossy android) and P21/the shelf (faceted, cloaked).

### Q3. How Ostra and Nico get their evidence (P09, P14, P15)

- **Art / 09-20:** Displays carry the evidence. On P09 a holographic FRACTURE ANALYSIS and a MAINTENANCE ACCESS LOG/map of 'STRUCTURE S7-42' give the access time. On P14 an 'Anonymous Oversight packet' arrives on a handheld, with EVENT 01/EVENT 02 date panels. On P15 the warning debate runs over Concourse schematics and a POTENTIAL OUTCOMES screen. The 2026-09-20 sheet lists a 'maintenance map' on P09.
- **Current recipe:** The evidence is physical. On P09 Nico handles the plate and finds young sealant and a resonance cut ('rather than consulting a map or explanatory display'). On P14 a paper sleeve comes through a neighbourhood delivery rack and is compared physically with the plate. On P15 Nico packs the evidence and Ostra tests the repaired arm.
- Note: Under either choice the art's invented dates must be fixed: P09 has 07.14, P14 has 2026-09-16/21 and P22 has 07:14–07:17. They contradict each other, and they contradict 'Tomorrow' on P14.

### Q4. P10 packet scene: which dialogue

- **Art / 09-20:** Art dialogue: 'You asked for the legacy basis. Here it is.' / 'This says Synth asset.' / 'That was the classification.' / 'You're suggesting this Organic was city property.' / 'I'm telling you how the old contract was written.' / 'When did you prepare this packet?' / 'Does that matter?' / 'It predates my request.' / 'We anticipated the question.' / 'No. You anticipated the answer.' / 'You're not here to help me. You're here to steer me.' The proof comes from a 'Document Properties' screen.
- **Current recipe:** Recipe dialogue: 'I asked for records.' / 'This is a case.' / 'It's organized.' / 'It's argued.' … 'I requested this twelve minutes ago.' / 'The index predates my request.' / 'Does the distinction matter tonight?' / 'It tells me you knew what I'd find.' Timing and the physical index carry the proof ('Do not require the reader to decipher packet text').
- Note: The scene and the cast are the same in both. Under either choice the classification sheet and the Document Properties screen (with real-world 2026-09-16/17 dates) are FIX-ART. If the art's dialogue is chosen, the proof line has to be re-pointed at the physical index stamp.

### Q5. P08 Nico's argument

- **Art / 09-20:** Art: Nico is angry that the rescue 'reinforced the idea that people like us will always step in' and ends on 'And next time they'll expect it, even if it gets you killed.' This matches season issue-map beat 6, where Nico argues that reliable rescue can become another assigned function.
- **Current recipe:** 2026-10-04 polish (already compiled into the recipe): 'I can fix the plate. I can't fix what they'll make of today.' … 'Tell me what I should have done.' / 'I don't have an answer I can live with.' Nico cannot name an alternative.
- Note: This is the only Issue 1 page where the 10-04 polish and the art directly compete. The art's opening 'Hold still.' / 'I am.' / 'No. You're pretending damage doesn't count if you can stand.' letters the recipe's own panel 3 direction, and it can be kept under either choice if the publisher wants it in place of 'Stop bracing.'

### Q6. P01: how the asset classification is shown

- **Art / 09-20:** A reader-facing scanner screen ('ID SCAN: LANE 8 / CLASSIFICATION ORGANOSYNTHETIC / LOT 9 / HAZARDOUS-ZONE MANIPULATION / STATUS SYNTH ASSET'), a cup tremor, 'CHK CHK CHK' and one line from Ostra: 'Maintenance.' This matches the 09-20 sheet ('scanner exposes SYNTH ASSET') and issue-map beat 1.
- **Current recipe:** No display. The ATTENDANT says 'Same scan.' / 'It still has you under the old asset code.' / 'I can flag it again.', Ostra replies 'That's moving.', the attendant asks 'The rail?' and Ostra answers 'Above us.' The direction reads 'not a reader-facing data display'.
- Note: The art drops the attendant's sympathy, which P02 depends on. Ostra's 'Maintenance.' has no referent in either version.

### Q7. P04 Ostra's last line

- **Art / 09-20:** Art: 'If you need permission, I will wait. If you need help, I won't.' A thematic declaration, but it says 'I will wait' while she is already under the load.
- **Current recipe:** Recipe: 'If the gate won't open, stay clear.' Ostra protects the responders and does not lecture them; the direction is 'Do not portray them as cowards.'

### Q8. Ostra's structural-read overlay (P04, P05)

- **Art / 09-20:** Art: HUD boxes as Ostra's perception ('SECONDARY FRACTURE … EST. FAILURE: 38 SECONDS' on P04, 'LOAD PATH: UNSTABLE … FAILURE VECTOR AWAY FROM CONCOURSE' on P05). P12's timeline repeats '38 SECONDS', so the device is used consistently.
- **Current recipe:** No overlay. 'Let brakes, impact and human reaction carry the urgency rather than explanatory interface text' (P03). The series line says 'no encyclopedia-style exposition'.
- Note: If adopted, this becomes a series-level visual device and belongs in the Ostra shelf entry, not in single pages.

### Q9. Place naming: 'Block 9' and 'Checkpoint 9'

- **Art / 09-20:** Art signage is consistent across the issue: 'BLOCK 9 COMMUTER CHECKPOINT', 'BLOCK 9 — INCIDENT REVIEW', 'BLOCK 9 OVERPASS', 'BLOCK 9. EXTRACTION ZONE', 'BLOCK 9'.
- **Current recipe:** The shelf setting is DT_Checkpoint9 ('Checkpoint 9'). 'Block 9' appears nowhere in the data.
- Note: The two can coexist (Checkpoint 9 sits in Block 9) through a one-line regionText/settingText addition. That is a shelf change, so it needs the publisher. The art's other one-off names ('CITY OF VELLEN' on P06, 'DIVISION ZERO / CIVIL DIRECTORATE' on P19, 'B7 ORGANIC DISTRICT' on P08) are not consistent and are listed as FIX-ART.

### Q10. P07 Nathan's political read

- **Art / 09-20:** Art adds Nathan: 'Good. They'll make her into a threat either way.'
- **Current recipe:** No such line. Nathan's reluctance is carried by 'Get off my rig before you decide that's our problem.'
- Note: The added line gives the Augment thread its own political reading (issue-map beat 6), but it anticipates Nico's 'what they'll make of today' on P08.

### Q11. P12 'were handed the top layer'

- **Art / 09-20:** Art (John): 'Repair crews were handed the top layer.' This implies someone steered the repair crews.
- **Current recipe:** Recipe (John): 'Repair got the top layer.' Only the surface damage was assessed; there is no suggestion of handling.

## ADOPT: exact recipe edits (pending approval; do not compile before then)

All edits are to `data/shows/division-threshold-s1/pages_e01_compiled.json`, which is plain JSON and not encoded. Array indexes refer to the record **as it is now**, before any insertion. Apply the inserts in the order listed.

| Item | Unit | Edit | Reason |
|---|---|---|---|
| DT1-017 | PROLOGUE_02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_PROLOGUE_02` · field `dialogueInline` · insert before the existing CAPTION entry (index 0), in this order: {"speaker": "HAZMAT RESPONDER", "text": "Radiation's still climbing.", "subtext": "Panel 1"} | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-018 | PROLOGUE_02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_PROLOGUE_02` · field `dialogueInline` · insert before the existing CAPTION entry (index 0), in this order: {"speaker": "FACILITY ENGINEER", "text": "No human suit lasts long enough to reach the breach.", "subtext": "Panel 1"} | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-019 | PROLOGUE_02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_PROLOGUE_02` · field `dialogueInline` · insert before the existing CAPTION entry (index 0), in this order: {"speaker": "TECHNICIAN", "text": "Lot is viable.", "subtext": "Panel 2"} | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-020 | PROLOGUE_02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_PROLOGUE_02` · field `dialogueInline` · insert before the existing CAPTION entry (index 0), in this order: {"speaker": "SECOND TECHNICIAN", "text": "For how long?", "subtext": "Panel 2"} | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-021 | PROLOGUE_02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_PROLOGUE_02` · field `dialogueInline` · insert before the existing CAPTION entry (index 0), in this order: {"speaker": "THIRD TECHNICIAN", "text": "Long enough to finish the repair.", "subtext": "Panel 2"} | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-049 | P02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P02` · field `dialogueInline[1].text` · replace: The joint is failing. | The meaning is the same and the art's version is clean. Adopting it costs nothing. |
| DT1-050 | P02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P02` · field `dialogueInline[2].text` · replace: Then I need emergency authorization. | 'Then' links the line to Ostra's warning, which is a small improvement. |
| DT1-054 | P02 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P02` · field `panelPlan[0].text / panelPlan[1].text / panelPlan[3].text` · replace pronouns: [0] 'he tries the gate rather than merely blocking her' -> 'she tries the gate rather than merely blocking Ostra'; [1] 'looks past him' -> 'looks past her'; [3] 'within his authority' -> 'within her authority' | The art is consistent across both pages and no dramatic choice depends on the attendant's gender. |
| DT1-060 | P04 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P04` · field `dialogueInline[2].text` · replace: Bring him to me. | Same meaning, and more personal while she holds the load. |
| DT1-063 | P04 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P04` · field `dialogueInline` · insert after index 4: {"speaker": "RESPONDER", "text": "I know."} | A short, human reply that supports 'Do not portray them as cowards'. |
| DT1-084 | P07 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P07` · field `dialogueInline[1].text` · replace: Your left knee is compensating again. | More specific and clinical; it matches the scripted knee calibration. |
| DT1-085 | P07 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P07` · field `dialogueInline[2].text` · replace: I'm functional. | Together with Nathan's reply, this sharpens the body-as-function theme and Nathan's care. |
| DT1-086 | P07 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P07` · field `dialogueInline` · insert after index 2: {"handle": "@dt.NathanPrice", "text": "That's not the same thing."} | A coherent reply that serves Nathan's self-neglect and care arc. |
| DT1-087 | P07 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P07` · field `dialogueInline` · insert after the new 'That's not the same thing.' entry: {"handle": "@dt.JohnMercer", "text": "Pause the feed."} | Fits the scripted silent replay (PP3). The news headline around it is a separate FIX-ART item. |
| DT1-091 | P07 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P07` · field `dialogueInline[5].text` · replace: That break started before she touched it. | Same meaning; reads naturally as reported speech over the replay. |
| DT1-093 | P07 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P07` · field `dialogueInline[7].text` · replace: Get your kit. We're going to see what actually happened. | States John's intent plainly at the turn. Acceptable, and avoids a re-letter. |
| DT1-097 | P08 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P08` · field `dialogueInline` · insert after index 0 (the CAPTION): {"speaker": "NEIGHBOR", "text": "Ostra."} | Stages PP1 ('greeted normally; she belongs here') with two words. |
| DT1-098 | P08 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P08` · field `dialogueInline` · insert after the new 'Ostra.' entry: {"speaker": "NEIGHBOR", "text": "You're back."} | Pairs with the line above. |
| DT1-143 | P12 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P12` · field `dialogueInline[0].text` · replace: Repair crews say fatigue. | Same meaning, clearer. |
| DT1-148 | P12 | `data/shows/division-threshold-s1/pages_e01_compiled.json` · record `DT_E001_P12` · field `dialogueInline[5].text` · replace: Induced. Then hidden by the break. | Equivalent and reads cleanly. |

After approval and write-back, WR re-runs the assembler (the `tools/test_prompt_assembly.cjs` technique) for PROLOGUE_02, P02, P04, P07, P08 and P12. WR then confirms that every pre-existing dialogue entry and panelPlan entry is still present.

## Per-unit tables

Panel numbers are the art's reading-order panels. "—" means none. Rows with no class are exact matches, kept for completeness.

### DT_E001_PROLOGUE_01

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-016 | beat | P1 wide on surgeons around a dying patient; P4 a surgeon who expected failure simply stares | P1 is an unplanned field-rescue panel; P4 shows a monitor with captions and no staring surgeon | FIX-ART | The art departs from the panel plan with nothing gained; the recipe's restraint is the point. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-001 | header | — | — | (page header) | DIVISION THRESHOLD / E001 P01 | FIX-ART | This is an unscripted header, and the page label is wrong: the unit is PROLOGUE_01, not P01. |
| DT1-002 | header | — | — | (tagline) | SOME PEOPLE DON'T GET A SECOND CHANCE. / HE SHOULDN'T HAVE. / BUT HUMANITY HAD OTHER PLANS. | FIX-ART | This marketing tagline is not in the recipe and breaks the quiet register of the prologue. |
| DT1-003 | 1 | — | (none) | CAPTION | BLOCK 9. / EXTRACTION ZONE. / 17:42. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-004 | 1 | — | (none) | MEDIC | BP FALLING! WE'RE LOSING HIM. PUSH FASTER! | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-005 | 2 | — | (none) | CAPTION | TRAUMA BAY. / STABILIZE. ASSESS. DECIDE. / THERE ISN'T MUCH LEFT / TO WORK WITH. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-006 | 2 | — | (none) | SURGEON | MULTIPLE ORGAN FAILURES. SPINAL COLUMN SHATTERED. HE WON'T SURVIVE STANDARD PROTOCOL. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-007 | 2 | — | (none) | SECOND SURGEON | THEN WE DON'T DO STANDARD. / PREP AUGMENTED INTEGRATION. NOW. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-008 | 3 | — | (none) | CAPTION | EXPERIMENTAL HARDWARE. / A CHANCE HE WASN'T SUPPOSED TO GET. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-009 | 3 | — | (none) | CAPTION | SYNTHETIC SPINE. / AUGMENTED ORGANS. / HUMAN INTENT. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-010 | 3 | — | (none) | CAPTION | WE DON'T JUST REPAIR HIM. / WE REBUILD HIM. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-011 | 4 | — | (none) | CAPTION | VITALS STABILIZING. / INTEGRATION HOLDING. / HE MADE IT. / NOW WE WAIT / TO SEE WHO HE BECOMES. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-012 | 5 | — | (none) | CAPTION | HE OPENS HIS EYES. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-013 | 5 | — | (none) | CAPTION | STILL HUMAN. / SOMETHING MORE. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-014 | 5 | — | (none) | CAPTION | THIS / IS WHERE / IT BEGINS. | FIX-ART | This invented text replaces the recipe's single caption. The prologue's 'We built… / We grew… / We taught…' triad depends on that one caption. |
| DT1-015 | 5 | CAPTION | We built machines to repair our bodies. | — | (missing) | FIX-ART | This scripted caption is missing. It opens the three-page triad that PROLOGUE_02 and PROLOGUE_03 complete. |

### DT_E001_PROLOGUE_02

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-017 | 1 | — | (none) | HAZMAT RESPONDER | Radiation's still climbing. | ADOPT | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-018 | 1 | — | (none) | FACILITY ENGINEER | No human suit lasts long enough to reach the breach. | ADOPT | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-019 | 2 | — | (none) | TECHNICIAN | Lot is viable. | ADOPT | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-020 | 2 | — | (none) | SECOND TECHNICIAN | For how long? | ADOPT | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-021 | 2 | — | (none) | THIRD TECHNICIAN | Long enough to finish the repair. | ADOPT | These lines stage the panel plan's own direction ('human response crews held behind a hazard line'; 'technicians discuss capability, not personhood') economically and on theme. They are coherent and worth keeping. |
| DT1-022 | 4 | CAPTION | We grew life to go where we couldn't. | CAPTION | We grew life to go / where we couldn't. | exact | Exact. |

### DT_E001_PROLOGUE_03

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-023 | beat / cast | The origin of Intelligence: operators celebrate a city-grid optimisation, a wall of systems, TECHNICIAN 'Good run. Shut it down.', the interface stays active, and machine text reads WHY? | A second Organic awakening: a grown woman in a tank is tested by scientists and says WHY? | FIX-ART | The page merges the Intelligence origin into the Organics, so the prologue loses its third population and Axiom's lineage. Neither recipe version has this page. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-024 | 1 | — | (none) | CAPTION | Organosynthetic / Series One. / Growth complete. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-025 | 1 | — | (none) | SCIENTIST | Start the baseline suite. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-026 | 2 | — | (none) | SCIENTIST | Neural activity is coming online. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-027 | 2 | — | (none) | SCIENTIST | Cognitive response times are within predicted range. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-028 | 3 | — | (none) | SCIENTIST | Sensory, cognitive, motor... all nominal. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-029 | 4 | — | (none) | SCIENTIST | She's stable. Let's proceed with awareness testing. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-030 | 6 | — | (none) | SCIENTIST | She's awake. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-031 | 7 | — | (none) | SCIENTIST | Can you hear me? / Do you understand where you are? | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-032 | 8 | — | (none) | SCIENTIST | Good. Let's run a basic function test. / Move your hand if you can. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-033 | 9 | — | (none) | SCIENTIST | Movement confirmed. | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-034 | 10 | — | (none) | SUBJECT (machine box) | WHY? | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-035 | 10 | — | (none) | SCIENTIST | Repeat that? | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-036 | 10 | — | (none) | SUBJECT (machine box) | WHY? | FIX-ART | This belongs to the wrong-beat page and goes with the page regeneration. |
| DT1-037 | 3 | TECHNICIAN | Good run. Shut it down. | — | (missing) | FIX-ART | This is the page's only scripted line, and it is missing. |
| DT1-038 | 10 | CAPTION | We taught machines to think. | CAPTION | We taught machines to think. | exact | Exact (but attached to the wrong beat). |

### DT_E001_P01

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-039 | method | No display; the attendant's conversation carries the classification | A reader-facing scanner screen (SYNTH ASSET, LOT 9) | ASK Q6 | The 09-20 and current versions differ here; see Q6. |
| DT1-047 | signage | Checkpoint 9 | 'BLOCK 9 / COMMUTER CHECKPOINT', LANE 7/8/9 | ASK Q9 | Place naming; see Q9. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-040 | 2–7 | ATTENDANT | Same scan. | — | (missing) | ASK Q6 | Missing from the art; the line goes with the Q6 decision. |
| DT1-041 | 2–7 | ATTENDANT | It still has you under the old asset code. | — | (missing) | ASK Q6 | Missing from the art; the line goes with the Q6 decision. |
| DT1-042 | 2–7 | ATTENDANT | I can flag it again. | — | (missing) | ASK Q6 | Missing from the art; the line goes with the Q6 decision. |
| DT1-043 | 2–7 | @dt.Ostra9 | That's moving. | — | (missing) | ASK Q6 | Missing from the art; the line goes with the Q6 decision. |
| DT1-044 | 2–7 | ATTENDANT | The rail? | — | (missing) | ASK Q6 | Missing from the art; the line goes with the Q6 decision. |
| DT1-045 | 2–7 | @dt.Ostra9 | Above us. | — | (missing) | ASK Q6 | Missing from the art; the line goes with the Q6 decision. |
| DT1-046 | 7 | — | (none) | @dt.Ostra9 | Maintenance. | FIX-ART | This invented line has no referent in either version. Remove it, whichever way Q6 is decided. |

### DT_E001_P02

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-054 | cast detail | Attendant written as male (he/him in panelPlan) | Attendant drawn female, consistently on P01 and P02 | ADOPT | The art is consistent across both pages and no dramatic choice depends on the attendant's gender. |
| DT1-055 | action | Attendant tries the gate (P1) and another authorization path (P3) | Attendant blocks with a raised palm | FIX-ART | This contradicts 'he tries the gate rather than merely blocking her'. It needs a local repair of panels 1 and 5. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-048 | 1 | ATTENDANT | Structural route's locked. | ATTENDANT | Your route isn't cleared for structural access. | FIX-ART | Together with the added 'Stay behind the line.' and the raised palm, this turns the attendant into a gatekeeper. The recipe says 'The attendant is trying to help within his authority.' |
| DT1-049 | 2 | @dt.Ostra9 | That joint is failing. | @dt.Ostra9 | The joint is failing. | ADOPT | The meaning is the same and the art's version is clean. Adopting it costs nothing. |
| DT1-050 | 4 | ATTENDANT | I need emergency authorization. | ATTENDANT | Then I need emergency authorization. | ADOPT | 'Then' links the line to Ostra's warning, which is a small improvement. |
| DT1-051 | 5 | @dt.Ostra9 | How long? | @dt.Ostra9 | How long? | exact | Exact. |
| DT1-052 | 6 | ATTENDANT | I don't know. | ATTENDANT | I don't know. Stay behind the line. | FIX-ART | The added sentence makes the attendant block Ostra and contradicts the direction. Remove it. |
| DT1-053 | 7 | @dt.Ostra9 | Purpose updated. | @dt.Ostra9 | Purpose updated. | exact | Exact. |

### DT_E001_P03

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-056 | continuity | Large image: Ostra's ceramic plates fracture under load | No visible plate fracture (QA 1:1 crop) | FIX-ART | P04–P09 and Nico's discovery depend on this damage. |
| DT1-057 | interface text | 'rather than explanatory interface text' | 'EMERGENCY BRAKE ENGAGED.' sign | FIX-ART | Low priority. Incidental signage, but it is unscripted explanatory text. |

### DT_E001_P04

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-065 | interface | No overlay | Ostra-POV HUD 'SECONDARY FRACTURE … 38 SECONDS'; an 'ENTRY DENIED' panel listing 'ORGANOSYNTHETIC PERSONNEL' | ASK Q8 | A visual device that recurs on P05 and P12; see Q8. If Q8 goes against the art, the ENTRY DENIED panel is acceptable as the gate refusing. |
| DT1-066 | action | Responders physically try the structural gate | Responders stand at the barrier and do not try it | FIX-ART | Minor local repair. It is needed if the recipe line 'It won't give us structural.' is kept. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-058 | 1 | @dt.Ostra9 | Blue arch. Keep moving. | @dt.Ostra9 | Blue arch. Keep moving. | exact | Exact. |
| DT1-059 | 2 | PARENT | My son— | PARENT | My son— | exact | Exact. |
| DT1-060 | 2 | @dt.Ostra9 | Bring him here. | @dt.Ostra9 | Bring him to me. | ADOPT | Same meaning, and more personal while she holds the load. |
| DT1-061 | 4 | RESPONDER | It won't give us structural. | RESPONDER | We don't have entry clearance. | FIX-ART | The recipe line belongs to the responders physically trying the gate (PP4). Keep it and repair the action. |
| DT1-062 | 4 | SECOND RESPONDER | She's holding the load. | SECOND RESPONDER | She's holding the load. | exact | Exact. |
| DT1-063 | 4 | — | (none) | RESPONDER | I know. | ADOPT | A short, human reply that supports 'Do not portray them as cowards'. |
| DT1-064 | 5 | @dt.Ostra9 | If the gate won't open, stay clear. | @dt.Ostra9 | If you need permission, I will wait. If you need help, I won't. | ASK Q7 | The meaning changes; see Q7. |

### DT_E001_P05

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-070 | interface | No overlay | 'LOAD PATH: UNSTABLE … FAILURE VECTOR: AWAY FROM CONCOURSE' HUD | ASK Q8 | See Q8. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-067 | 1 | @dt.Ostra9 / RESPONDER | 'Clear?' then 'Last group is through!' | RESPONDER / @dt.Ostra9 | 'Last group is through!' reads before 'Clear?' | FIX-ART | Wrong reading order: the answer comes before the question. Re-letter with Ostra's balloon first (top left). |
| DT1-068 | 3 | @dt.Ostra9 | Stand back. | @dt.Ostra9 | Stand back. | exact | Exact. |
| DT1-069 | 5 | SECURITY | UNAUTHORIZED STRUCTURAL INTERVENTION. REMAIN STILL. | SECURITY (drone display) | UNAUTHORIZED STRUCTURAL INTERVENTION. REMAIN STILL. | exact | Exact. Rendering it as a drone display is acceptable. |

### DT_E001_P06

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-071 | cast / setting / beat | Oversight intake: dusty RESPONDER, an aide hands the director prepared copy, the 'UPPER LEVELS — CIVIC OVERSIGHT' caption, 14 entries | Kellen and the director alone with a 'BLOCK 9 — INCIDENT REVIEW' wall screen and a 'CIVIC NEWS' feed; no responder, no aide, no caption | ASK Q1 | The art follows the 09-20 sheet ('raw rescue footage; already-framed public feed; unnamed director'). See Q1. |
| DT1-082 | world naming | — | 'CITY OF VELLEN' on the screen | FIX-ART | This city name appears nowhere in the data. Remove it whichever way Q1 goes. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-072 | 2 | — | (14 recipe entries; none lettered) | @dt.KellenCartwright | Pause there. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-073 | 2 | — | (14 recipe entries; none lettered) | DIRECTOR | Why? | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-074 | 2 | — | (14 recipe entries; none lettered) | @dt.KellenCartwright (tail ambiguous) | Because that's the moment she crossed the barrier. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-075 | 3 | — | (14 recipe entries; none lettered) | DIRECTOR | Unauthorized. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-076 | 4 | — | (14 recipe entries; none lettered) | @dt.KellenCartwright | And twelve seconds later the support failed. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-077 | 4 | — | (14 recipe entries; none lettered) | DIRECTOR | Which is why we have clearance rules. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-078 | 5 | — | (14 recipe entries; none lettered) | @dt.KellenCartwright | Clearance would've killed people. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-079 | 5 | — | (14 recipe entries; none lettered) | DIRECTOR | Then we'll call it a tragedy avoided by luck. And we'll reassert protocol. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-080 | 6 | — | (14 recipe entries; none lettered) | @dt.KellenCartwright | You want cause or attribution? | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |
| DT1-081 | 6 | — | (14 recipe entries; none lettered) | DIRECTOR | I want an attribution pathway by end of day. Give the public a story that holds. | ASK Q1 | Goes with Q1. If the art version is chosen, this becomes the P06 dialogue; the speaker of the 'Because…' balloon needs confirming. |

### DT_E001_P07

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-094 | interface | 'without turning the scene into a news-reading sequence' | 'CIVIC NEWS … HERO OR HAZARD? THE QUESTION DIVIDES THE STACK' screen | FIX-ART | This contradicts the direction. Replace it with the silent replay only. |
| DT1-095 | character design | Nathan: visible neural-overclock interfaces (shelf/Keeper); John: Keeper wardrobe | Nathan in glasses with no facial augments; John in a plain T-shirt (also on P12; unlike P16/P20/Keeper) | FIX-ART | Design drift between the two halves of the issue. Keeper governs. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-083 | 1 | CAPTION | AUGMENT CLINIC — LOWER MIDLEVELS | — | (missing; signage 'STACK HEALTH AUGMENT CLINIC' instead) | FIX-ART | This location caption orients the first cut to the John/Nathan thread. Lettering-only fix. |
| DT1-084 | 2 | @dt.NathanPrice | You're leaning left again. | @dt.NathanPrice | Your left knee is compensating again. | ADOPT | More specific and clinical; it matches the scripted knee calibration. |
| DT1-085 | 2 | @dt.JohnMercer | I'm standing. | @dt.JohnMercer | I'm functional. | ADOPT | Together with Nathan's reply, this sharpens the body-as-function theme and Nathan's care. |
| DT1-086 | 2 | — | (none) | @dt.NathanPrice | That's not the same thing. | ADOPT | A coherent reply that serves Nathan's self-neglect and care arc. |
| DT1-087 | 3 | — | (none) | @dt.JohnMercer | Pause the feed. | ADOPT | Fits the scripted silent replay (PP3). The news headline around it is a separate FIX-ART item. |
| DT1-088 | 4 | @dt.NathanPrice | You watching her or the steel? | @dt.NathanPrice | You watching the Organic or the structure? | FIX-ART | The recipe line is tighter and personal. 'The Organic' gives Nathan a categorical distance the recipe does not establish. |
| DT1-089 | 5 | @dt.JohnMercer | Steel. | @dt.JohnMercer | Structure. | FIX-ART | Paired with the line above. |
| DT1-090 | 6 | — | (none) | @dt.NathanPrice | Good. They'll make her into a threat either way. | ASK Q10 | See Q10. |
| DT1-091 | 7 | @dt.JohnMercer | Break starts before she touches it. | @dt.JohnMercer | That break started before she touched it. | ADOPT | Same meaning; reads naturally as reported speech over the replay. |
| DT1-092 | 8 | @dt.NathanPrice | Get off my rig before you decide that's our problem. | @dt.NathanPrice | You sure? | FIX-ART | Generic filler replaces Nathan's characterising line. Re-letter panel 8 with the recipe line. |
| DT1-093 | 9 | @dt.JohnMercer | Get your kit. | @dt.JohnMercer | Get your kit. We're going to see what actually happened. | ADOPT | States John's intent plainly at the turn. Acceptable, and avoids a re-letter. |

### DT_E001_P08

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-109 | beat | 10-04 polish: Nico cannot name an alternative he could live with | Nico argues that rescue becomes an expected function ('even if it gets you killed') | ASK Q5 | See Q5. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-096 | 1 | CAPTION | SERVICE VOLUME 14 — ORGANIC DISTRICT | — | (missing; signage 'B7 ORGANIC DISTRICT') | FIX-ART | This scripted location caption is missing, and the signage name 'B7' conflicts with it. |
| DT1-097 | 1 | — | (none) | NEIGHBOR | Ostra. | ADOPT | Stages PP1 ('greeted normally; she belongs here') with two words. |
| DT1-098 | 1 | — | (none) | NEIGHBOR | You're back. | ADOPT | Pairs with the line above. |
| DT1-099 | 2 | @dt.Nico14 | Stop bracing. | @dt.Nico14 | Hold still. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-100 | 2 | — | (none) | @dt.Ostra9 | I am. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-101 | 3 | — | (none) | @dt.Nico14 | No. You're pretending damage doesn't count if you can stand. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-102 | 4 | @dt.Ostra9 | Can you fix it? | @dt.Ostra9 | What are you so angry about? Can you repair it? | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-103 | 5 | @dt.Nico14 | I can fix the plate. I can't fix what they'll make of today. | @dt.Nico14 | Yes. But that's not what I'm angry about. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-104 | 6 | @dt.Ostra9 | People got out. | @dt.Nico14 | You stopped the collapse. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-105 | 6 | @dt.Nico14 | They'll remember what crossed the barrier. | @dt.Ostra9 | So what? | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-106 | 7 | @dt.Ostra9 | People were under it. | @dt.Nico14 | So you also reinforced the idea that people like us will always step in. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-107 | 8 | @dt.Ostra9 | Tell me what I should have done. | @dt.Ostra9 | I don't think so... | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |
| DT1-108 | 9 | @dt.Nico14 | I don't have an answer I can live with. | @dt.Nico14 | And next time they'll expect it, even if it gets you killed. | ASK Q5 | This is the 09-20 (issue-map) argument against the 10-04 polish; see Q5. |

### DT_E001_P09

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-110 | method | Handled evidence: young sealant and a resonance cut, 'rather than consulting a map or explanatory display' | Holographic FRACTURE ANALYSIS and a MAINTENANCE ACCESS LOG/map with access times | ASK Q3 | The art follows the 09-20 sheet ('maintenance map'). See Q3. |
| DT1-120 | invented data | — | '07.14 02:31' access, 'COLLAPSE POINT 07.14 08:17', 'STRUCTURE S7-42 SOUTH OVERPASS' | FIX-ART | These dates contradict P10 (2026-09-16/17) and P14 (2026-09-16). Fix whichever way Q3 goes. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-111 | 1 | @dt.Nico14 | Wait. / Bad? / Different. | @dt.Nico14 | This fracture isn't from the load. | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-112 | 1 | @dt.Ostra9 | What did? | @dt.Ostra9 | What is it from? | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-113 | 2 | @dt.Nico14 | Resonance cutter. | @dt.Nico14 | Resonance scoring. Small. Precise. | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-114 | 2 | @dt.Ostra9 | Accident? | @dt.Ostra9 | Intentional? | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-115 | 3 | @dt.Nico14 | Not with a cut that clean. | @dt.Nico14 | Someone knew where to touch it. | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-116 | 3 | @dt.Ostra9 | Maintenance? | @dt.Ostra9 | Could maintenance have done that by accident? | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-117 | 4 | @dt.Nico14 | Sealant's still young. | @dt.Nico14 | Not with this access time. | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-118 | 4 | @dt.Ostra9 | Meaning? | @dt.Ostra9 | When? | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |
| DT1-119 | 5 | @dt.Nico14 | Somebody opened the underside access shortly before it failed. | @dt.Nico14 | Before you reached the checkpoint. | ASK Q3 | A parallel dialogue (12 recipe lines, 9 lettered). It goes with Q3: the art's lines depend on the access-log display. |

### DT_E001_P10

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-121 | dialogue | Recipe dialogue (12 entries) | Parallel art dialogue (11 lines) | ASK Q4 | Same scene and cast, two scripts; see Q4. |
| DT1-132 | interface | 'Do not require the reader to decipher packet text' | A readable ASSET CLASSIFICATION sheet and a 'DOCUMENT PROPERTIES' screen with 2026-09-16/17 dates | FIX-ART | This contradicts the direction and uses real-world dates. Fix whichever way Q4 goes. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-122 | 1 | INTERMEDIARY | You wanted the legacy basis. | INTERMEDIARY | You asked for the legacy basis. Here it is. | ASK Q4 | See Q4. |
| DT1-123 | 2 | @dt.KellenCartwright | I asked for records. / This is a case. | @dt.KellenCartwright | This says Synth asset. | ASK Q4 | See Q4. |
| DT1-124 | 2 | INTERMEDIARY | It's organized. | INTERMEDIARY | That was the classification. | ASK Q4 | See Q4. |
| DT1-125 | 3 | @dt.KellenCartwright | It's argued. / The old contract really calls her an asset? | @dt.KellenCartwright | You're suggesting this Organic was city property. | ASK Q4 | See Q4. |
| DT1-126 | 3 | INTERMEDIARY | It records what the city believed it bought. | INTERMEDIARY | I'm telling you how the old contract was written. | ASK Q4 | See Q4. |
| DT1-127 | 4 | @dt.KellenCartwright | I requested this twelve minutes ago. | @dt.KellenCartwright | When did you prepare this packet? | ASK Q4 | See Q4. |
| DT1-128 | 4 | INTERMEDIARY | The exhibits were already indexed. | INTERMEDIARY | Does that matter? | ASK Q4 | See Q4. |
| DT1-129 | 4 | @dt.KellenCartwright | The index predates my request. | @dt.KellenCartwright | It predates my request. | ASK Q4 | See Q4. |
| DT1-130 | 4 | INTERMEDIARY | Does the distinction matter tonight? | INTERMEDIARY | We anticipated the question. | ASK Q4 | See Q4. |
| DT1-131 | 5 | @dt.KellenCartwright | It tells me you knew what I'd find. | @dt.KellenCartwright | No. You anticipated the answer. / You're not here to help me. You're here to steer me. | ASK Q4 | See Q4. |

### DT_E001_P11

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-133 | cast / method | A CIVIC ANALYST in an incident-reconstruction bay; 15-line conversation; 'not reading a dashboard' | Axiom alone with SYSTEM captions and dashboards | ASK Q2 | The art follows the 09-20 sheet; see Q2. |
| DT1-142 | character design | Faceted machine body (shelf; P21) | Glossy humanoid android | FIX-ART | Design drift; the shelf and Keeper govern. This applies if the page is kept. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-134 | 1 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | CAPTION (SYSTEM) | SYSTEM: ASSIGNMENT: POSTHUMAN VOLATILITY REVIEW. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-135 | 1 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | @dt.Axiom | Display authorized-response counterfactual. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-136 | 2 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | CAPTION | Projected fatalities: seven to eleven. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-137 | 3 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | CAPTION (SYSTEM) | SYSTEM: Confirmed fatalities: zero. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-138 | 4 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | @dt.Axiom | Display actual intervention. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-139 | 6 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | @dt.Axiom | The deviation improved the outcome. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-140 | 6 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | CAPTION (SYSTEM) | SYSTEM: Classification unchanged. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |
| DT1-141 | 7 | — | (15 recipe entries; only 'CIVIC DATA CORE' appears, as signage) | @dt.Axiom | Preserve contradiction. | ASK Q2 | See Q2. Under the art version, note that 'Display actual intervention.' is lettered after the actual intervention is already shown. |

### DT_E001_P12

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-153 | method | John hands Nathan a magnifier; 'Keep the deduction tactile' | A 'FRACTURE DETAIL' HUD and an 'EVENT TIMELINE (RECONSTRUCTED)' interface | FIX-ART | This contradicts the direction. Local repair of panels 3–4. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-143 | 1 | @dt.NathanPrice | Repair says fatigue. | @dt.NathanPrice | Repair crews say fatigue. | ADOPT | Same meaning, clearer. |
| DT1-144 | 1 | @dt.JohnMercer | Repair got the top layer. | @dt.JohnMercer | Repair crews were handed the top layer. | ASK Q11 | Adds an insinuation of steering; see Q11. |
| DT1-145 | 2 | @dt.NathanPrice | And you're under it? | @dt.NathanPrice | And you're under it? | exact | Exact. |
| DT1-146 | 2 | @dt.JohnMercer | Here. | @dt.JohnMercer | Here. | exact | Exact. |
| DT1-147 | 3 | @dt.NathanPrice | That's cut. | @dt.NathanPrice | That's cut. | exact | Exact. |
| DT1-148 | 3 | @dt.JohnMercer | Induced. Break hid most of it. | @dt.JohnMercer | Induced. Then hidden by the break. | ADOPT | Equivalent and reads cleanly. |
| DT1-149 | 4 | @dt.NathanPrice | If they wanted bodies— | @dt.NathanPrice | If they wanted bodies, they could've had them. | FIX-ART | The art spells out what the recipe leaves for John to complete. |
| DT1-150 | 4 | @dt.JohnMercer | They picked a bad way to get them. | @dt.JohnMercer | Exactly. | FIX-ART | Loses John's dry voice. |
| DT1-151 | 6 | @dt.NathanPrice | So what did they want? | @dt.NathanPrice | So what did they want? | exact | Exact. |
| DT1-152 | 7 | @dt.JohnMercer | Somebody had to decide. / (Nathan) Decide what? / Whether to wait. | @dt.JohnMercer | They wanted the choice. | FIX-ART | The three-line close is collapsed. 'Whether to wait' is the setup for P18's 'When waiting became a choice'. |

### DT_E001_P13

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-154 | cast / method | A NIGHT ARCHIVIST, a sealed procurement container and physical folders; 'not a screen-reading sequence' | Kellen alone querying screens (lineage, archived scope, observation sets) | ASK Q1 | The art follows the 09-20 sheet ('program lineage; response-legibility schema'). See Q1. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-155 | 1 | — | (15 recipe entries; none lettered) | @dt.KellenCartwright | Open procurement lineage. | ASK Q1 | See Q1. |
| DT1-156 | 1 | — | (15 recipe entries; none lettered) | SCREEN | Program inactive. | ASK Q1 | See Q1. |
| DT1-157 | 2 | — | (15 recipe entries; none lettered) | @dt.KellenCartwright | Open archived scope. | ASK Q1 | See Q1. |
| DT1-158 | 3 | — | (15 recipe entries; none lettered) | @dt.KellenCartwright | Show event outputs. | ASK Q1 | See Q1. |
| DT1-159 | 4 | — | (15 recipe entries; none lettered) | @dt.KellenCartwright | Window. | ASK Q1 | See Q1. |
| DT1-160 | 5 | — | (15 recipe entries; none lettered) | SCREEN | Terminology retained from program schema. | ASK Q1 | See Q1. |
| DT1-161 | 6 | — | (15 recipe entries; none lettered) | @dt.KellenCartwright | You weren't predicting it. / You were measuring us. | ASK Q1 | See Q1. |
| DT1-162 | 7 | — | (15 recipe entries; none lettered) | SCREEN | NEXT OBSERVATION WINDOW: CONCOURSE 17. | ASK Q1 | See Q1. |

### DT_E001_P14

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-163 | method | A paper sleeve through a neighbourhood delivery rack, compared physically with the plate | A handheld device and screens with event-window dates | ASK Q3 | See Q3. |
| DT1-175 | invented data | — | EVENT 01 '2026-09-16 03:14/08:00', EVENT 02 '2026-09-21', interval '~4d 20h' | FIX-ART | These dates contradict P09 (07.14) and the lettered 'Tomorrow'. Fix whichever way Q3 goes. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-164 | 1 | @dt.Nico14 | Oversight routing. | @dt.Nico14 | Anonymous Oversight packet. | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-165 | 1 | @dt.Ostra9 | From who? | @dt.Ostra9 | Useful? | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-166 | 2 | @dt.Nico14 | Someone who doesn't want an answer. | @dt.Nico14 | Useful things can still be traps. | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-167 | 3 | @dt.Nico14 | Same cadence. | @dt.Nico14 | Maintenance cadence. Same interval. Same planning clock. | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-168 | 4 | @dt.Ostra9 | Same? | @dt.Ostra9 | Does it match? | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-169 | 6 | @dt.Ostra9 | — | @dt.Ostra9 | Where? | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-170 | 6 | @dt.Nico14 | Concourse 17. | @dt.Nico14 | Concourse 17. | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-171 | 7 | @dt.Ostra9 | When? | @dt.Ostra9 | When? | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-172 | 7 | @dt.Nico14 | Opening cycle. | @dt.Nico14 | Tomorrow. Opening cycle. | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-173 | 8 | @dt.Ostra9 | What happens? | @dt.Ostra9 | Mechanism? | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |
| DT1-174 | 8 | @dt.Nico14 | Doesn't say. | @dt.Nico14 | Nothing. | ASK Q3 | A parallel dialogue tied to the device-based method; see Q3. 'When?' and 'Concourse 17.' are exact. |

### DT_E001_P15

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-184 | method | Nico packs the plate evidence; Ostra tests the repaired arm (PP1, PP5) | Concourse schematics and a 'POTENTIAL OUTCOMES' screen; no packing, no arm test | FIX-ART | This contradicts 'Let repair, packing, pauses and disagreement carry the scene'. If Q3 goes to the art, the screens stay but the arm test is still owed. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-176 | 1 | @dt.Nico14 | So we walk in tomorrow and tell them something happens at a particular time. | @dt.Nico14 | If we warn them with this, they will ask how we know. | FIX-ART | A looser paraphrase of the same exchange. The recipe lines are tighter, and 'We'll say we don't know.' contradicts 'tell them what we know'. |
| DT1-177 | 1 | @dt.Ostra9 | We tell them what we know. | @dt.Ostra9 | We'll say we don't know. | FIX-ART | A looser paraphrase of the same exchange. The recipe lines are tighter, and 'We'll say we don't know.' contradicts 'tell them what we know'. |
| DT1-178 | 2 | @dt.Nico14 | Which is almost nothing. | @dt.Nico14 | That's just too hard to believe. | FIX-ART | A looser paraphrase of the same exchange. The recipe lines are tighter, and 'We'll say we don't know.' contradicts 'tell them what we know'. |
| DT1-179 | 3 | @dt.Ostra9 | Enough for them to decide. | @dt.Ostra9 | We could show them the evidence and let them decide. | FIX-ART | A looser paraphrase of the same exchange. The recipe lines are tighter, and 'We'll say we don't know.' contradicts 'tell them what we know'. |
| DT1-180 | 4 | @dt.Nico14 | They might close three levels for nothing. | @dt.Nico14 | They may close three levels for nothing. | FIX-ART | A looser paraphrase of the same exchange. The recipe lines are tighter, and 'We'll say we don't know.' contradicts 'tell them what we know'. |
| DT1-181 | 5 | @dt.Ostra9 | Their decision. | @dt.Ostra9 | ... or they may do nothing. Either way their decision. | FIX-ART | A looser paraphrase of the same exchange. The recipe lines are tighter, and 'We'll say we don't know.' contradicts 'tell them what we know'. |
| DT1-182 | 6 | @dt.Nico14 | They might want you to stay. | @dt.Nico14 | They may want you to be there. | FIX-ART | Reverses the meaning: the recipe's worry is that Ostra will be unwelcome. |
| DT1-183 | 7 | @dt.Ostra9 | People will be there. | @dt.Ostra9 | If there are people there in danger... they WILL want me to be there. | FIX-ART | Ostra presumes other people's wishes, which contradicts issue-map beat 10 ('rather than … claiming authority over the organizer's decision'). |

### DT_E001_P16

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-185 | setting / cast | A municipal tool cage with a MAINTENANCE CLERK comparing cutter heads (current); the Augment clinic with the tool inventory (09-20) | The overpass repair site, no clerk; John and Nathan deduce from a tablet | FIX-ART | Matches neither version. It reuses P12's location and gives the clerk's information to the leads. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-186 | 1 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.JohnMercer | The fracture tool was municipal stock. | FIX-ART | This is the clerk's information placed in John's mouth. |
| DT1-187 | 1 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.NathanPrice | That's comforting. | FIX-ART | Invented. |
| DT1-188 | 2 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.JohnMercer | It was checked back into service inventory six hours later. | FIX-ART | This is the clerk's 'Six hours later.' |
| DT1-189 | 3 | (15 entries incl. MAINTENANCE CLERK ×7) | — | (unclear, off-panel) | Where? | FIX-ART | Speaker unclear. |
| DT1-190 | 3 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.NathanPrice | Concourse 17 maintenance network. | FIX-ART | This is the clerk's line. |
| DT1-191 | 4 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.JohnMercer | At the same interval as the overpass access. | FIX-ART | A near match to the recipe's 'At the same interval.' |
| DT1-192 | 4 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.NathanPrice | That proves a tool moved. / Still not an attack. | FIX-ART | A near match to the recipe ('That proves a tool moved.' / 'Still doesn't prove another attack.') |
| DT1-193 | 5 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.NathanPrice | So we're observing. | FIX-ART | Speaker swap. |
| DT1-194 | 5 | (15 entries incl. MAINTENANCE CLERK ×7) | — | @dt.JohnMercer | No. / We're observing. | FIX-ART | Self-contradictory exchange ('So we're observing.' / 'No. We're observing.'). A lettering error. |

### DT_E001_P17

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-195 | cast / method | Kellen and Axiom rearrange durable records on a table; 14-line conversation | Kellen alone at night with a SYSTEM ranking screen | ASK Q1 | The art follows the 09-20 sheet ('scoring priorities'); see Q1. Axiom is absent. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-196 | 1 | — | — | @dt.KellenCartwright | Show scoring priorities. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-197 | 2 | @dt.Axiom | Response visibility. Authority compliance. Attribution stability. | SYSTEM | AUTHORITY COMPLIANCE. RESPONSE LEGIBILITY. PUBLIC ATTRIBUTION. CASUALTY OUTCOME. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-198 | 3 | @dt.KellenCartwright | Casualties are fourth. | @dt.KellenCartwright | Casualties are fourth. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-199 | 3 | @dt.Axiom | In this test. | SYSTEM | WEIGHT VARIES BY TEST TYPE. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-200 | 4 | @dt.KellenCartwright | The overpass scored well. | @dt.KellenCartwright | What made the overpass useful? | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-201 | 4 | @dt.Axiom | The response was unauthorized, successful, public and easy to attribute. | SYSTEM | UNAUTHORIZED RESPONSE WAS PUBLIC, SUCCESSFUL, AND ATTRIBUTABLE TO A REGULATED SUBJECT. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-202 | 5 | @dt.KellenCartwright | So it didn't need bodies. | @dt.KellenCartwright | It didn't need people dead. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-203 | 5 | — | — | SYSTEM | NO. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-204 | 6 | @dt.Axiom | It needed a choice observers could name. | @dt.KellenCartwright | It needed a choice people could see. | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |
| DT1-205 | — | (Concourse 17 / mechanism / 'whether someone acts without sufficient authority…') | (6 recipe entries) | — | (missing) | ASK Q1 | See Q1. The art's priority order also differs (authority compliance first; the recipe puts response visibility first). |

### DT_E001_P18

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-206 | setting / cast / method | Repaired Checkpoint 9 at night, a WORKER, physical sightlines; 'not a confidence-score interface' | Data Core; Axiom alone with 'PREDICTION CONFIDENCE: LOW/HIGH' screens | ASK Q2 | The art follows the 09-20 sheet ('independent judgment retained as model variable'). See Q2. |
| DT1-212 | character design | Faceted machine body (shelf) | Glossy humanoid android (as on P11) | FIX-ART | Design drift; applies if the page is kept. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-207 | 1 | — | (14 recipe entries with WORKER; none lettered) | @dt.Axiom | Model Ostra-9 from assigned purpose only. | ASK Q2 | See Q2. The art's P21 repeats this beat. |
| DT1-208 | 2 | — | (14 recipe entries with WORKER; none lettered) | @dt.Axiom | Add observed independent judgment. | ASK Q2 | See Q2. The art's P21 repeats this beat. |
| DT1-209 | 3 | — | (14 recipe entries with WORKER; none lettered) | @dt.Axiom | Next-window mechanism? | ASK Q2 | See Q2. The art's P21 repeats this beat. |
| DT1-210 | 4 | — | (14 recipe entries with WORKER; none lettered) | @dt.Axiom | Then the tested variable is response under uncertainty. | ASK Q2 | See Q2. The art's P21 repeats this beat. |
| DT1-211 | 5 | — | (14 recipe entries with WORKER; none lettered) | @dt.Axiom | Preserve agency as an independent variable. | ASK Q2 | See Q2. The art's P21 repeats this beat. |

### DT_E001_P19

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-213 | page content | Ostra and Nico at a vertical-transit interchange; an INCIDENT CLERK asks for the removed plate; Ostra refuses ('I kept my arm.'). The 09-20 sheet has the same beat. | Kellen alone at night assembling and transmitting an anonymous 'external fragment' to a public relay | FIX-ART | Matches neither version, and it is out of order inside the art: Ostra and Nico already receive the 'Anonymous Oversight packet' on P14. The issue's only bodily-autonomy confrontation (issue-map beat 12) is lost. |
| DT1-221 | world naming | Civic Oversight | 'DIVISION ZERO / CIVIL DIRECTORATE' signage | FIX-ART | This name appears in no data shelf and contradicts Oversight. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-214 | 2 | — | (13 recipe entries; none lettered) | @dt.KellenCartwright | Prepare external fragment. | FIX-ART | Goes with the wrong page. |
| DT1-215 | 3 | — | (13 recipe entries; none lettered) | @dt.KellenCartwright | Reduce scope. | FIX-ART | Goes with the wrong page. |
| DT1-216 | 4 | — | (13 recipe entries; none lettered) | @dt.KellenCartwright | No names. No access path. | FIX-ART | Goes with the wrong page. |
| DT1-217 | 4 | — | (13 recipe entries; none lettered) | SYSTEM | Packet narrowed: location, schedule, procurement lineage. | FIX-ART | Goes with the wrong page. |
| DT1-218 | 5 | — | (13 recipe entries; none lettered) | SYSTEM (blue balloon) | Destination? | FIX-ART | Goes with the wrong page. |
| DT1-219 | 5 | — | (13 recipe entries; none lettered) | @dt.KellenCartwright | Unregistered public relay. | FIX-ART | Goes with the wrong page. |
| DT1-220 | 5 | — | (13 recipe entries; none lettered) | @dt.KellenCartwright | If this is a test, someone should know there's another window. | FIX-ART | Goes with the wrong page. |

### DT_E001_P20

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-222 | setting / beat | The clinic at night (10-04 polish): Nathan packs a trauma kit, the evidentiary limits are stated, Nathan's hidden tremor, 'I packed for being wrong.' | John and Nathan arriving at Concourse 17 before dawn ('opens in twenty minutes') | FIX-ART | Matches neither version. It moves into Issue 2's territory (E002_P03: 'John and Nathan arrive independently to observe') and loses the tremor setup that P22 and Issue 2 pay off. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-223 | 2 | — | (10 recipe entries; none lettered) | @dt.NathanPrice | You usually call this observing when it gets us up before daylight? | FIX-ART | Goes with the wrong page. |
| DT1-224 | 2 | — | (10 recipe entries; none lettered) | @dt.JohnMercer | Concourse 17 opens in twenty minutes. | FIX-ART | Goes with the wrong page. |
| DT1-225 | 4 | — | (10 recipe entries; none lettered) | @dt.NathanPrice | Still no attack. Still no mechanism. | FIX-ART | Goes with the wrong page. |
| DT1-226 | 4 | — | (10 recipe entries; none lettered) | @dt.JohnMercer | Then we watch the routes, the joints, and the people using them. | FIX-ART | Goes with the wrong page. |
| DT1-227 | 5 | — | (10 recipe entries; none lettered) | @dt.NathanPrice | And if nothing happens? | FIX-ART | Goes with the wrong page. |
| DT1-228 | 5 | — | (10 recipe entries; none lettered) | @dt.JohnMercer | Then nothing happens on purpose. | FIX-ART | Goes with the wrong page. |

### DT_E001_P21

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-229 | cast / beat | Kellen at the opening desk with an OPENING CLERK and three permit packets; 'Because you came down here in person.' | Axiom in the Data Core with SYSTEM: next window pending, model A/B, 'Record that also.' | FIX-ART | Matches neither P21. It is close to the 09-20 P22 (Axiom, window pending) and repeats P18's model-A/model-B beat. E002_P02 needs 'the same clerk from Issue 1', and this page does not provide that clerk. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-230 | 1 | — | (13 recipe entries; none lettered) | SYSTEM | NEXT OBSERVATION WINDOW: CONCOURSE 17. OPENING CYCLE. | FIX-ART | Goes with the wrong page. |
| DT1-231 | 1 | — | (13 recipe entries; none lettered) | AXIOM | Intervention trigger remains undefined. | FIX-ART | Goes with the wrong page. |
| DT1-232 | 2 | — | (13 recipe entries; none lettered) | SYSTEM | TEST VARIABLE: REGULATED RESPONSE UNDER UNCERTAINTY. | FIX-ART | Goes with the wrong page. |
| DT1-233 | 3 | — | (13 recipe entries; none lettered) | AXIOM | Probability subject Ostra-9 will intervene? | FIX-ART | Goes with the wrong page. |
| DT1-234 | 3 | — | (13 recipe entries; none lettered) | SYSTEM | LOW when modeled from assigned purpose only. | FIX-ART | Goes with the wrong page. |
| DT1-235 | 4 | — | (13 recipe entries; none lettered) | AXIOM | And when independent judgment is retained? | FIX-ART | Goes with the wrong page. |
| DT1-236 | 4 | — | (13 recipe entries; none lettered) | SYSTEM | HIGH. | FIX-ART | Goes with the wrong page. |
| DT1-237 | 5 | — | (13 recipe entries; none lettered) | AXIOM | Then preserve agency as an independent variable. | FIX-ART | Goes with the wrong page. |
| DT1-238 | 5 | — | (13 recipe entries; none lettered) | SYSTEM | CLASSIFICATION UNCHANGED. | FIX-ART | Goes with the wrong page. |
| DT1-239 | 5 | — | (13 recipe entries; none lettered) | AXIOM | Record that also. | FIX-ART | Goes with the wrong page. |

### DT_E001_P22

Content:

| Item | Aspect | Recipe | Art | Class | Reason |
|---|---|---|---|---|---|
| DT1-240 | beat / issue boundary | A silent four-thread montage ending on an ordinary Concourse 17 morning; 'No countdown, no explanatory final line' | Ostra and Nico persuade a Concourse operations worker to choose; 'Opening cycle starts in ten.'; 'Then we stay.' | FIX-ART | This breaches the issue boundary. Both the 09-20 sheet ('Do not pull that conversation backward into Issue 1') and the current recipe reserve it for E002_P01 (ORGANIZER: 'And what am I supposed to close for?' … 'Then don't close. Watch.'). Adopting it would mean rewriting E002_P01–P03. |

Lettering:

| Item | Panel | Recipe speaker | Recipe text | Lettered speaker | Lettered text | Class | Reason |
|---|---|---|---|---|---|---|---|
| DT1-241 | 1 | — | (silent page; no dialogue) | @dt.Nico14 | We have a location and a window. No mechanism. | FIX-ART | The recipe page is silent; this is Issue 2 material. |
| DT1-242 | 2 | — | (silent page; no dialogue) | WORKER | You want me to clear the concourse on that? | FIX-ART | The recipe page is silent; this is Issue 2 material. |
| DT1-243 | 3 | — | (silent page; no dialogue) | @dt.Ostra9 | I want you to see what we have and choose. | FIX-ART | The recipe page is silent; this is Issue 2 material. |
| DT1-244 | 3 | — | (silent page; no dialogue) | WORKER | If I move too soon, I make the panic. | FIX-ART | The recipe page is silent; this is Issue 2 material. |
| DT1-245 | 3 | — | (silent page; no dialogue) | @dt.Nico14 | If you wait too long, choice gets taken from you. | FIX-ART | The recipe page is silent; this is Issue 2 material. |
| DT1-246 | 4 | — | (silent page; no dialogue) | WORKER | Opening cycle starts in ten. | FIX-ART | The recipe page is silent; this is Issue 2 material. |
| DT1-247 | 5 | — | (silent page; no dialogue) | @dt.Nico14 | Then we stay. | FIX-ART | The recipe page is silent; this is Issue 2 material. |

## Out of scope, noted for COS

- `DT_E001_INTRO` is byte-identical to P01 (QA). It has no lettering of its own to write back, so the image system has to supply the real INTRO.
- The cover and `DT_E001_TEASER` (missing) are not covered here.
- The art's P19–P22 should be checked against any other IMG run before regeneration, in case art for the current P19–P22 exists elsewhere (QA assignment 3).
