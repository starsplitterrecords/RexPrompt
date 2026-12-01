# Division Threshold Issue 1: response to the editorial critique (OPS-0077, WR)

**Status: proposal for publisher approval (Option B). Nothing is compiled, and no data or ledger file is touched.** Base: the pre-#474 story, `git show 2c0a1c4c^:data/shows/division-threshold-s1/pages_e01_compiled.json` (a31204bb). This is the version the critique reviews. Branch cut from origin/main `45d458ab`. Machine-readable version: `i01-critique-fixes.json`.

Line references such as "P12 L10" count the `dialogueInline` entries of that pre-#474 record from 1.

1. **Pages.** Dialogue changes on 9 story pages: P08, P09, P12, P13, P14, P17, P18, P21 and P22. Panel actions alone change on 3: P03, P15 and P19. INTRO and TEASER are reduced. The other 14 units (PROLOGUE_01–04, P01, P02, P04–P07, P10, P11, P16, P20) assemble byte-identical to the pre-#474 recipe. The issue stays at 22 story pages.
2. **No existing line is reworded.** The history shows the Issue 1 dialogue went through several agent passes after the publisher's 2026-08-24 draft (09-20 Enhance, 09-28/09-30 embodiment, 10-04 polish), and I can't tell the publisher's words from those edits. So I only add lines, and every cut is listed as a candidate: 17 story lines, 4 INTRO captions and 7 TEASER captions.
3. **Three best changes.**
   - P09 and P03: the cut is on a **sliver of the brace driven into Ostra's plate when she caught it**. The sabotage evidence becomes part of her body, and that gives P19's custody refusal and P22's ending their stakes.
   - P17 and P18: the program **amended the Concourse 17 record after the overpass** to name "Organosynthetic" as the expected responders. Axiom works out why: the official model only predicts Ostra once her judgment is a variable, "Not if someone else is running the test." This is critique Fix 1.
   - P22: Ostra puts the plate she refused the clerk **into the organizer's hands** and says "I want you to decide. You'll be here." The organizer opens on time and has every stall told. This is critique Fix 3.
4. **You decide.**
   - (a) **Which version governs** (see Versions): A, the pre-#474 story with these fixes; B, the art-governed recipe with the fixes adapted; or C, a hybrid. The fixes are drafted against A, and each page says what carries over to B.
   - (b) **Kellen as the sender** of the anonymous sleeve (P13, silent last panel). The art version already shows her sending it, but on P19.
   - (c) **The Issue 1/Issue 2 boundary.** Fix 3 performs Issue-map I2 beat 1 (the warning) in Issue 1 and changes the I1 `endImage`. Both need your approval, and I2 P01–P03 change (see Issue 2 impact).
   - (d) The cut candidates, page by page below.
   - (e) TEASER: reduce to two captions, or cut it.
   - (f) P22 drops Axiom; his thread closes on P18.
5. **Verified.** I applied the JSON to the pre-#474 records in a scratch copy outside the repo and ran the real assembler (`tools/assemble_recipes.cjs`).
   - All 28 units assemble without errors.
   - Every proposed line appears verbatim, and on story pages each line is assigned to a panel ("Panel N —").
   - No cut line remains.
   - The 14 unchanged units are byte-identical to the pre-#474 assembly.

## 1. My read of the critique

I checked each claim against the pre-#474 recipe. Overall I agree with the diagnosis and the "surgery, not rewrite" prescription. My refinements are mostly about scope: the problems are a little wider in B and a little narrower in A than the critique says.

| Claim | Verdict | Evidence (pre-#474) |
|---|---|---|
| Rescue opening (P01–P05) strong | Agree | Clear choice and cost; "Purpose updated." (P02 L6) lands. |
| Ostra and Nico are the emotional center (P08) | Agree | P08 L8–L9: "Tell me what I should have done." / "I don't have an answer I can live with." |
| Each investigator discovers differently | Agree | John by hand (P12), Kellen through records and people (P10, P13), Axiom by counterfactual (P11). P11's "A jurisdiction." is the best nonhuman beat in the issue and needs no change. |
| Civic workers aren't villains | Agree | The attendant, responders, archivist and both clerks are all competent and decent. |
| **A.** Ostra loses ownership P06–P18 | **Agree, refined** | Ostra is on 4 of the 13 pages (P08, P09, P14, P15), but on the two discovery pages she only asks questions. P09: L2, L5, L7, L9 and L11 are "Bad?", "What did?", "Maintenance?", "Meaning?", "Accident?". P14: L2, L5, L7 and L9 are "From who?", "When?", "Same?", "What happens?". Nico discovers and Ostra feeds him. P15 *is* a real Ostra decision (L2, L4, L6, L8: "Enough for them to decide." / "Their decision."), but Issue 1 never pays it off: it is deferred to I2 P01. P19 restores her, as the critique says. |
| **B.** P12–P18 repeat one revelation | **Agree, and it's wider** | The "why" is stated four times: P12 L10–L12 ("Somebody had to decide." / "Whether to wait."), P13 L13–L15 ("They were waiting to see what we'd do with it."), P17 L8 and L13–L14 (said twice on one page), and P18 L6–L12 ("When waiting became a choice."). The "where and when" is also found three times: P13 L9–L12, P14 L4–L8 and P16 L8–L13. I keep P16, because a tool checkout record is John's lawful evidence, which is a different kind of leverage. |
| **C.** P22 positions people, no irreversible choice | **Agree** | P22 has no dialogue and is a four-thread montage; the summary says "without yet becoming a team", and the final image is "Nothing looks like an attack." No one chooses anything. This was the design, though: issue-map beat 12 and the I1 `endImage` (Axiom watching CONCOURSE 17 "PENDING") call for a pending ending. Fix 3 changes an approved design, so it is your call. |
| **D.** Drone aftermath unexplained | **Agree** | P05 L4: "UNAUTHORIZED STRUCTURAL INTERVENTION. REMAIN STILL." Ostra is absent from P06 and P07, and on P08 panel 1 she "enters … and is greeted normally". No page says she was held, cited or released, yet P10 (an asset case) and P19 (a custody claim) assume a proceeding. |
| **D.** Preexisting cut found in her body | **Agree** | P09 summary: "physically lodged in Ostra's damaged plate: a precise resonance cut". Panel 2: "a fine preexisting resonance-cut line buried beneath the catastrophic fracture". A cut made before the collapse can't be in her plate unless part of the support is. P03 panel 3 has the plates fracture but no fragment. The gap carries forward: P14 panel 3 compares timing with "evidence recovered from Ostra's damaged plate", and P19 carries "a sealed sample of Ostra's damaged plate". |
| Program's intention toward Ostra ambiguous | **Agree** | P17 L13 says "whoever acts", which makes her incidental. The TEASER's "Someone else knew where she would be standing." says she was targeted. The two contradict each other, and nothing in the pages supports the teaser. |
| Intro and teaser explain what's dramatized | **Agree** | INTRO captions 3–6 narrate P01–P02 beat by beat. The TEASER's eight captions summarize the issue. |
| Production finding: art doesn't match the recipes | **Right conclusion, partly wrong reason** | The art files are per unit (`dt_e001_prologue_01…04`, `dt_e001_p01…p22`). Counted in reading order, image 1 is PROLOGUE_01, the medical opening, which both recipe versions keep. Images 5–9 are P01–P05. So "P05–P09 follow the current P01–P05" looks like a four-page counting offset, not a mismatch. The real divergence starts at P06: per `operations/writeback/2026-11-28/division-threshold-i01.md`, the art follows the 09-20 version on P06, P09, P11, P13, P14, P17 and P18, and neither version on P16 and P19–P22. #474 then wrote that art back. |

**The issue map already holds two of the fixes.**
- Beat 10 of `season_01_issue_map.json` Issue 1: "They decide to warn the Concourse organizer with only what they can prove…". I2 beat 1 performs the warning: "Ostra and Nico warn organizers at a crowded Organic concourse…". So Fix 3 moves an existing beat across the boundary; it doesn't invent one. Issue 1's `revisionRequirement` ("do not … run the Concourse 17 incident before Issue 2") still holds, because no incident starts.
- Beat 11: "Axiom confirms that adding independent judgment makes Ostra more predictable than assigned purpose alone". That is critique Fix 1 almost word for word. The pre-#474 P18 had drifted from it to "when waiting became a choice", and the art's P18 and P21 follow it.

**Do-not-change list, checked.**
- No supervillain: the program stays a dormant procurement line run by ordinary filers.
- Axiom orchestrates nothing.
- Workers stay competent.
- Threads stay independent: Kellen never meets Ostra, John never meets anyone, and no one shares evidence across threads in Issue 1.
- No coalition forms.

## 2. Proposed page changes

The progression after these changes:
- P01–05: the act.
- P06–11: the contradiction (P08 now answers the drones; P09 makes the evidence physical).
- P12–18: the discovery, with different leverage for each investigator:
  - John: a cast and a tool type (P12), then the tool record (P16).
  - Kellen: her seal in the log and the sleeve she sends (P13), then a dated amendment she can hold (P17).
  - Ostra: "Us." (P14).
  - Axiom: the classification is the model's error, and Ostra's predictability is the threat (P18).
- P19–21: the price. Ostra's refusal is logged (P19), Nathan's tremor is still hidden (P20), and Kellen's badge is on an unsourced challenge (P21).
- P22: the next decision, made by someone else because Ostra insists on it.


### P03 (dialogue unchanged)
- P1: Establish the failure: one support shears, a transit car brakes hard above, and civilians are trapped below.
  - CIVILIAN: Move! Move!
  - CIVILIAN: It's coming down!
- P2: Ostra launches into the load path using anchoring, leverage and engineered strength while people scramble clear. *(silent)*
- P3: Large image: Ostra catches and redirects the brace; her forearm plates fracture under the load, and a dark splinter of the brace drives into the cracked plate. *(silent)*

*Panel action only. Seeds the evidence P09 finds: the splinter of the brace enters Ostra's plate on the page where she catches it (critique D, provenance).*

Post-#474: Applies. The approved P03 art shows no plate fracture at all (repairs list, 'Not repairs'); panel 5 needs the fracture and splinter, so inpaint or regenerate that panel.

### P08
- P1: Ostra walks into the lived-in Service Volume 14 neighborhood. A bright orange municipal incident tag is clamped around her cracked forearm plate. A neighbor at a steaming food counter greets her normally, then sees the tag.
  - CAPTION: SERVICE VOLUME 14 — ORGANIC DISTRICT
  - NEIGHBOR: They let you walk? **[new]**
  - OSTRA: Pending review. Too many people filmed it. **[new]**
- P2: Nico sees the damage and the tag and begins the repair without ceremony. He works around the tag and leaves it on.
  - NICO: Stop bracing.
  - OSTRA: Can you fix it?
- P3: As Nico seats damaged tissue and plate, he calls out Ostra for bracing and pretending damage doesn't count if she can stay upright.
  - NICO: I can fix the plate. I can't fix what they'll make of today.
- P4: Their disagreement about the public rescue surfaces while Nico works. He fears what institutions will make of a visibly successful unauthorized Organic intervention.
  - OSTRA: People got out.
  - NICO: They'll remember what crossed the barrier.
  - OSTRA: People were under it.
- P5: Nico can't answer Ostra's question about what he would have done differently.
  - OSTRA: Tell me what I should have done.
  - NICO: I don't have an answer I can live with.

*Two lines added, none changed. Answers the critique's drone question in two balloons: she was held, tagged and released pending review, and the reason is the survivors' recordings from P05. The tag stays on the plate and pays off on P19, where it's why the clerk recognizes the sample. (11 balloons with the caption.)*

Post-#474: Applies unchanged in intent. The art's P08 has the same gap (neighbor: 'Ostra.' / 'You're back.'). Add the tag to panel 1 (inpaint) and the two lines; the art's Nico argument is otherwise unaffected.

### P09
- P1: Nico unclamps the cracked plate section, the orange incident tag still on it, and lifts it free of Ostra's forearm. Repair gel strings between the plate and the living tissue beneath.
  - NICO: Wait.
  - OSTRA: Bad?
  - NICO: Different.
- P2: Close: Nico turns the removed plate to the lamp. A dark sliver of the brace is driven into the fracture. One face of the sliver is torn and ragged. The other is mirror-flat, with fine, regular scoring.
  - NICO: Piece of the brace. It went in when you caught it. **[new]**
  - NICO: This didn't happen when you caught the brace.
  - OSTRA: What did?
  - NICO: Resonance cutter.
- P3: One of Nico's sensory filaments presses a bead of gray structural sealant along the sliver's flat edge. It dents, still soft.
  - OSTRA: Maintenance?
  - NICO: Sealant's still young.
  - OSTRA: Meaning?
  - NICO: Somebody opened the underside access shortly before it failed.
- P4: Ostra looks at her bare forearm under fresh repair gel and slowly closes her hand, remembering the catch.
  - OSTRA: Accident?
  - NICO: Not with a cut that clean.
  - OSTRA: It gave before I had it. I felt it. **[new]**

*Two lines added, none changed. Critique D: the cut is on a piece of the support, which entered her plate when she caught it (seeded on P03), so the provenance is physical and unambiguous. Ostra's closing line makes her a witness to her own evidence rather than only asking questions (critique A). (14 balloons; most are one or two words.)*

Post-#474: Applies, and the art needs more work. The approved P09 tells this through a holographic FRACTURE ANALYSIS and a MAINTENANCE ACCESS LOG on a screen, with the cut read from Ostra's forearm: the same provenance problem plus a screen. Regenerate.

### P12
- P1: John and Nathan enter the reopened edge of the concourse among ordinary repair crews and rerouted commuters.
  - NATHAN: Repair says fatigue.
  - JOHN: Repair got the top layer.
- P2: John gets beneath the repair line while Nathan holds a work light. John exposes the concealed scoring under the natural-looking break.
  - NATHAN: And you're under it?
  - JOHN: Here.
- P3: John hands Nathan a magnifier so Nathan can see the induced cut for himself.
  - NATHAN: That's cut.
  - JOHN: Induced. Break hid most of it.
- P4: Nathan looks from the cut to the evacuation path and realizes a more lethal sabotage would have been easy.
  - NATHAN: If they wanted bodies—
  - JOHN: They picked a bad way to get them.
- P5: John glances toward the barrier Ostra crossed, then back to the steel, and shakes his head.
  - NATHAN: So what did they want?
  - JOHN: Steel doesn't say why. **[new]**
  - NATHAN: What does it say? **[new]**
- P6: John runs a thumbnail along the regular scoring. Nathan squeezes wound-casting gel from his trauma kit into the cut while John takes the work light; the gel sets around the mark.
  - JOHN: Municipal cutter head. Somebody signed that tool out. **[new]**
  - NATHAN: Hold the light. **[new]**
- Cut (candidates; publisher decides): "JOHN: Somebody had to decide." / "NATHAN: Decide what?" / "JOHN: Whether to wait."

*Cuts John's purpose conclusion, the first of the four 'someone wanted a choice' beats (critique B). He now finds usable mechanical evidence: a tool type and a cast. P16 opens with 'a cast of the overpass scoring mark' that no page made until now. The medic's wound gel used on steel is Nathan's own. (13 balloons.)*

Post-#474: Applies. The art's P12 ends 'They wanted the choice.' with a reconstructed-timeline HUD. Reletter P12 (cut that exchange, add the four lines) and redraw the last panel as the casting.

### P13
- P1: Late office traffic has thinned. Kellen brings the physical packet to a staffed night archive desk rather than conducting a clandestine hack.
  - NIGHT ARCHIVIST: Dormant line.
  - KELLEN: Tonight's packet came through it.
- P2: The archivist retrieves a neglected procurement container and breaks its archive seal.
  - NIGHT ARCHIVIST: Dormant doesn't mean dead.
  - NIGHT ARCHIVIST: Usually means nobody owns the cleanup.
- P3: Inside, the overpass evaluation folder has already been moved to the completed stack despite the still-open public investigation.
  - KELLEN: That's closed.
  - NIGHT ARCHIVIST: In here.
  - KELLEN: The investigation is still open.
  - NIGHT ARCHIVIST: Apparently not to whoever filed this.
- P4: The archivist finds the next prepared work sleeve: Concourse 17, opening cycle.
  - KELLEN: What's next?
  - NIGHT ARCHIVIST: Concourse 17.
  - KELLEN: When?
  - NIGHT ARCHIVIST: Opening cycle.
- P5: Kellen presses her Oversight seal into the archive access log beside her name while the archivist runs a copy of the Concourse sleeve.
  - KELLEN: I need a copy of that sleeve. **[new]**
  - NIGHT ARCHIVIST: Copies go out under the requester's seal. **[new]**
  - KELLEN: Then use mine. **[new]**
- P6: Later, alone at a public mail drop, Kellen addresses a plain, unmarked sleeve, copying the residence line from the legacy packet's tab on Ostra-9: SERVICE VOLUME 14. Her thumb rests on Ostra's file photo. *(silent)*
- Cut (candidates; publisher decides): "KELLEN: They weren't forecasting the accident." / "NIGHT ARCHIVIST: Doesn't look like it." / "KELLEN: They were waiting to see what we'd do with it."

*Cuts the second 'they were watching what we'd do' conclusion (critique B) and replaces it with a costly act (critique Fix 2, P13–14). Kellen puts her seal in the log and chooses to send the evidence to the person the packet is about. The silent last panel answers 'who sent it?' without making her an ally: she never meets Ostra. (15 balloons, same as before.)*

Post-#474: Partly already there, in the wrong order. In the art, Kellen sends a fragment to an 'unregistered public relay' on P19, after Ostra and Nico have received it on P14. Moving the send onto P13 fixes the order. The art's P13 (screens, 'You were measuring us.') would need relettering and a new last panel.

### P14
- P1: A plain, unmarked sleeve arrives through an ordinary neighborhood delivery rack while Nico is still finishing Ostra's repair.
  - NICO: Oversight routing.
  - OSTRA: From who?
  - NICO: Someone who doesn't want an answer.
- P2: Nico treats the material as a possible trap. It holds procurement routing, a location and a time window, but no predicted mechanism.
  - NICO: Concourse 17.
  - OSTRA: When?
  - NICO: Opening cycle.
- P3: Nico lays the sleeve's overpass access time against the removed plate, tag and brace sliver still in it, where the young sealant says the access happened.
  - OSTRA: Same?
  - NICO: Same cadence.
- P4: They read the Concourse page: a place and a time, and no explanation of what will happen.
  - OSTRA: What happens?
  - NICO: Doesn't say.
- P5: Ostra turns the last sheet herself and reads the single stamped line at its foot before Nico does. Her repaired hand stops on it.
  - OSTRA: It names who answers. **[new]**
  - NICO: Who? **[new]**
  - OSTRA: Us. **[new]**

*Three lines added, none changed. Gives Ostra the discovery on her own page and makes the conspiracy personal (critique A and Fix 1): the next test expects her kind to respond. The stamped line is the issue map's own wording ('RESPONSE SUBJECT CLASS: ORGANOSYNTHETIC', I1 endImage). It also agrees with the Issue 2 intro ('someone expects an Organic response'). (13 balloons.)*

Post-#474: Applies. The art's P14 uses a handheld and timeline screens; add the last beat by relettering plus one new panel (Ostra reading the line), or regenerate.

### P15 (dialogue unchanged)
- P1: Nico seals the removed plate section into a clear evidence sleeve, the orange tag still clamped on it and the brace sliver in its fracture, while finishing the last steps of Ostra's repair. *(silent)*
- P2: They talk through the practical problem: a location and a time without a device, an attacker or a failure mode.
  - NICO: So we walk in tomorrow and tell them something happens at a particular time.
  - OSTRA: We tell them what we know.
  - NICO: Which is almost nothing.
  - OSTRA: Enough for them to decide.
- P3: Nico worries that an unsupported warning could itself produce the public reaction the program is measuring.
  - NICO: They might close three levels for nothing.
- P4: Ostra insists that uncertainty doesn't take the decision away from the people who will be there.
  - OSTRA: Their decision.
- P5: Ostra tests the repaired arm; they prepare to leave for Concourse 17 before opening cycle.
  - NICO: They might want you to stay.
  - OSTRA: People will be there.

*Dialogue unchanged; this is the issue's strongest Ostra decision and already sets up Fix 3. Only panel 1 changes: the evidence they pack is now the tagged plate with the brace sliver in it. After P14's 'Us.', Nico's 'They might want you to stay.' carries the risk without a new line.*

Post-#474: Applies to panel 1 only. The art's P15 is the paraphrased version (the writeback list classes it FIX-ART); the publisher's version choice decides its lettering.

### P17
- P1: Kellen lays several durable program records from the archive across an Oversight table rather than opening a wall of scoring screens.
  - KELLEN: Casualties are fourth.
- P2: Axiom physically rearranges the records by their actual weighting; casualty count falls below response visibility, authority compliance and attribution stability.
  - AXIOM: In this test.
  - KELLEN: What's above them?
  - AXIOM: Response visibility. Authority compliance. Attribution stability.
- P3: They test the overpass against those priorities.
  - KELLEN: The overpass scored well.
  - AXIOM: The response was unauthorized, successful, public and easy to attribute.
- P4: Kellen realizes the program didn't require catastrophe.
  - KELLEN: So it didn't need bodies.
  - AXIOM: It needed a choice observers could name.
- P5: Kellen pulls the Concourse 17 work record from the stack.
  - KELLEN: And Concourse 17?
  - AXIOM: No mechanism is specified.
- P6: Axiom lays the Concourse record beside the overpass record and points to one field: fresh ink on an old form, its amendment stamp dated after the overpass. Kellen goes still.
  - AXIOM: One field was amended after the overpass. **[new]**
  - KELLEN: Which? **[new]**
  - AXIOM: Response subject class. Organosynthetic. **[new]**
  - KELLEN: They didn't plan for her. Now they're planning for her. **[new]**
- Cut (candidates; publisher decides): "KELLEN: That's deliberate." / "AXIOM: Consistent." / "KELLEN: Because whoever acts is what they're measuring." / "AXIOM: More precisely: whether someone acts without sufficient authority to explain the action afterward."

*This page now holds the issue's one statement of the program's purpose ('a choice observers could name'). The two restatements after it are cut (critique B). The new beat is critique Fix 1: Ostra was the unexpected variable, and the program rebuilt the next test around her. It's a dated amendment in a record Kellen can hold, so it is also her legal leverage. (14 balloons, as before.)*

Post-#474: Applies. The art's P17 is Kellen alone with a SYSTEM ranking ('It needed a choice people could see.'). Add the amendment beat by relettering plus one panel; no Axiom needed.

### P18
- P1: Night crews are unbolting the damaged structural-access barrier at Checkpoint 9 when Axiom arrives and stands where Ostra stood before the rescue.
  - WORKER: We're closed.
- P2: A worker approaches. Axiom studies the actual sightline from Ostra's spot to the failed support.
  - AXIOM: I am not attempting entry.
  - WORKER: Then what are you doing?
  - AXIOM: Locating the decision.
  - WORKER: Looks pretty obvious from there.
- P3: Axiom steps into the diverted scan lane and rests one hand on the secondary rail that held Ostra on P01.
  - AXIOM: Assigned purpose predicts she waits here. **[new]**
  - WORKER: She didn't. **[new]**
- P4: Close on Axiom, the failed support beyond.
  - AXIOM: The error is the classification. Model her judgment, and she is predictable. **[new]**
- P5: The worker looks from Axiom to the empty bolt holes where the barrier stood.
  - WORKER: That good for her? **[new]**
  - AXIOM: Not if someone else is running the test. **[new]**
- P6: The worker shakes his head and goes back to the bolts. Axiom stays in the asset lane.
  - WORKER: You people always talk like this?
  - AXIOM: Usually the model is correct.
- Cut (candidates; publisher decides): "AXIOM: The model begins too late." / "WORKER: Meaning?" / "AXIOM: It treats crossing this line as the decision." / "WORKER: Wasn't it?" / "AXIOM: The decision occurred before she moved." / "WORKER: When?" / "AXIOM: When waiting became a choice."

*Replaces the fourth 'waiting was a choice' conclusion (critique B) with a deduction only Axiom would make (critique Fix 1, Fix 2 for P17–18): the model fits Ostra only when it treats her as someone who decides, so the classification is the model's error. Her predictability is the threat. Matches issue-map beat 11 ('adding independent judgment makes Ostra more predictable than assigned purpose alone'), which the pre-#474 P18 had drifted from. The worker's closing exchange is kept, and it now lands as irony. (12 balloons.)*

Post-#474: The art already has this idea: P18 Model A / Model B and 'Preserve agency as an independent variable.', repeated on P21. Under the art version, keep P18, add the threat ('Not if someone else is running the test.') by relettering, and free P21.

### P19 (dialogue unchanged)
- P1: Ostra and Nico move through a busy vertical-transit interchange. Nico carries the clear evidence sleeve: the removed plate section, orange incident tag still clamped on, the dark brace sliver in its fracture. *(silent)*
- P2: A municipal incident-retention clerk's handheld chirps at the tag; she recognizes the overpass sample and asks Ostra for the damaged component.
  - INCIDENT CLERK: Overpass incident?
  - OSTRA: I was there.
  - INCIDENT CLERK: I need the damaged component.
  - NICO: Component.
  - INCIDENT CLERK: The removed plate.
- P3: The clerk checks the ordinary claim basis and, awkwardly but without hostility, explains that legacy custody treats the removed plate as incident material.
  - OSTRA: Also me.
  - INCIDENT CLERK: I don't write the category.
  - INCIDENT CLERK: Legacy custody says incident material transfers for review.
- P4: Ostra takes the sleeve from Nico and holds it against her repaired arm. The clerk marks the refusal on the handheld and steps back.
  - OSTRA: The plate stays with me.
  - INCIDENT CLERK: I can mark refusal.
  - OSTRA: Do that.
  - INCIDENT CLERK: It may trigger review.
- P5: Ostra and Nico continue toward Concourse 17; the logged refusal glows on the clerk's handheld behind them.
  - OSTRA: I kept my arm.

*Dialogue unchanged; the critique names this as a beat to keep. Panel actions now show why it costs: the tag (P08) is how the clerk finds her, and the plate she refuses to surrender holds the only physical proof of the sabotage. The refusal is logged, which is the price. Ostra takes the sleeve from Nico herself.*

Post-#474: Doesn't exist in the art. The art's P19 is Kellen sending the fragment. Restoring this scene under the art version means regenerating P19; its send beat moves to P13.

### P21
- P1: At the opening desk, a clerk Kellen knows lays three physical permit packets on the counter: suppression, ventilation and security readiness.
  - KELLEN: Same concourse. Three permits.
  - OPENING CLERK: Suppression. Ventilation. Security.
  - OPENING CLERK: Clean. Clean. Clean.
- P2: Each permit is individually approved and ordinary; Kellen points to their shared time and place rather than reading fields on a screen.
  - KELLEN: All at the same time.
  - OPENING CLERK: Different offices.
  - KELLEN: Same concourse.
- P3: The clerk asks for the conflict. Kellen can't expose the source and has to admit she can't give one.
  - OPENING CLERK: What's the conflict?
  - KELLEN: I can't show you.
- P4: The clerk tells Kellen to provide something legally stoppable by opening cycle.
  - OPENING CLERK: Give me something I can legally stop.
  - KELLEN: Keep the challenge open.
- P5: The clerk turns the challenge slip toward Kellen: her name and badge number are already stamped on it. Kellen looks at her own name.
  - OPENING CLERK: With no source, it files under your badge. **[new]**
  - KELLEN: File it. **[new]**
  - OPENING CLERK: Already did.
  - KELLEN: Why?
  - OPENING CLERK: Because you came down here in person.

*Two lines added, none changed. Critique Fix 2, P21: the challenge now visibly costs Kellen. Her name goes on an unsourced challenge against three approved offices, the same night her seal went into the archive log (P13). 'Already did.' now answers both requests. (15 balloons.)*

Post-#474: Doesn't exist in the art. The art's P21 is Axiom repeating P18. Restoring Kellen's desk page means regenerating P21; Issue 2 P02 ('the same clerk from Issue 1', 'You again.') depends on it.

### P22
- P1: Small inset, silent: before dawn, John and Nathan ride a near-empty transit car toward the Concourse district, the trauma kit at Nathan's feet and the fracture cast on John's knee. *(silent)*
- P2: Small inset, silent: Kellen arrives at the Civic Oversight opening desk as the clerk unlocks the day's permit storage; the badge-stamped challenge slip lies between them. *(silent)*
- P3: Concourse 17 before opening: shutters half up, food steam, deliveries. Ostra and Nico find the local organizer, an Organic woman chalking the day's stall plan on a board by the gates.
  - CAPTION: CONCOURSE 17 — BEFORE OPENING CYCLE **[new]**
  - ORGANIZER: We open in twenty minutes. **[new]**
  - OSTRA: Then give us two. **[new]**
- P4: Ostra unwraps the evidence sleeve on the organizer's counter: the removed plate section, orange tag still on it, the brace sliver in its fracture. Nico lays the anonymous sheets beside it.
  - OSTRA: Someone cut the overpass before it fell. This was in my arm. **[new]**
  - NICO: Same cadence. This concourse. This morning. **[new]**
  - ORGANIZER: Doing what? **[new]**
- P5: Ostra puts the plate in the organizer's hands. The organizer looks from it to the crowd gathering outside the gates.
  - OSTRA: We don't know. **[new]**
  - NICO: Only that it expects one of us to answer. **[new]**
  - ORGANIZER: You want me to close? **[new]**
  - OSTRA: I want you to decide. You'll be here. **[new]**
- P6: The organizer hands the plate back to Ostra and turns to her staff.
  - ORGANIZER: We open. And every stall hears what you just told me. **[new]**
- P7: Final large image: Concourse 17 opens. Shutters rise and families and commuters flow in. The organizer's staff move stall to stall, leaning in to vendors: one keeps frying, one pulls her shutter back down, one keeps her children behind the counter. Ostra and Nico stay just inside the gates. Nothing looks like an attack. *(silent)*

*Replaces the silent convergence montage (critique C, Fix 3; issue-map beat 10, 'warn the Concourse organizer with only what they can prove'). Ostra's last choice inverts P19: the plate she refused the institution, she puts in the hands of the person at risk. The organizer makes the decision herself, and the choice is open, informed and unresolved. Axiom leaves the page (his thread closes on P18). That changes the issue map's endImage, which needs approval. No incident starts. (11 balloons.)*

Post-#474: Most of this is in the art already: P22 is Ostra and Nico at a CONCOURSE OPERATIONS desk. But the worker doesn't decide ('Opening cycle starts in ten.' / 'Then we stay.'). Under the art version: add the organizer's decision line (reletter), show the plate in panel 2, and make the final panel show the warning spreading. There are no John, Nathan or Kellen insets in the art (they're already at the concourse on the art's P20).

### INTRO
- Image: Full-page intimate portrait dominated by Ostra, not the checkpoint: living dark dermis, subtle humidity, integrated hard structures, one hand feeling vibration through a worn rail; her eyes already on something above, out of frame. Ordinary commuters secondary. Clean negative space for the captions.
  - CAPTION: People have been telling Ostra-9 what she is for since before she could disagree.
  - CAPTION: Hazard work. Structural response. Follow the assignment.
  - CAPTION: Welcome to PURPOSE UPDATED.
- Cut (candidates; publisher decides): "CAPTION: This morning, something above Checkpoint 9 starts to fail." / "CAPTION: There are people under it." / "CAPTION: Authorization is not moving nearly as fast." / "CAPTION: Ostra is."

*Reduce: keep the two character captions and the title. Cut the four plot captions, which narrate P01–P02 before the reader sees them. The art doesn't exist yet (the INTRO file is a copy of P01), so nothing approved is lost.*

Post-#474: Applies identically; the INTRO recipe is the same in both versions.

### TEASER
- Image: Ostra's repaired forearm in close-up, a fresh plate seated where the evidence came out, repair gel still glossy at the seam; beyond her, out of focus, Concourse 17 busy and ordinary in full morning. No suppressant, panic or attack imagery.
  - CAPTION: Concourse 17 opened on time. **[new]**
  - CAPTION: NEXT: ATTRIBUTION
- Cut (candidates; publisher decides): "CAPTION: Ostra made one decision." / "CAPTION: Someone had already prepared a file about it." / "CAPTION: Someone else knew where she would be standing." / "CAPTION: Tomorrow morning, Concourse 17 opens for business." / "CAPTION: Ostra and Nico know where." / "CAPTION: They know when." / "CAPTION: They do not know what."

*Reduce (or cut, if the publisher prefers ending on P22). The current eight captions retell the issue. 'Someone else knew where she would be standing' contradicts Fix 1, and 'Tomorrow morning, Concourse 17 opens' is stale once P22 opens it. No teaser art exists.*

Post-#474: Applies identically; the TEASER recipe is the same in both versions.

## 3. Intro and teaser

- **INTRO: reduce.** Keep the two character captions and the title, and cut captions 3–6. Those four narrate P01–P02 before the reader sees them, and the four-page prologue has already set the stakes. The image stays a portrait, with Ostra's eyes on something out of frame rather than the plot. Proposed text:
  - People have been telling Ostra-9 what she is for since before she could disagree.
  - Hazard work. Structural response. Follow the assignment.
  - Welcome to PURPOSE UPDATED.

  There is no INTRO art to lose: `dt_e001_intro.png` is a byte copy of P01 (repairs list, item 2).
- **TEASER: cut, or reduce to two captions.** Cutting lets P22's final image end the issue. If a teaser page is wanted, use:
  - Concourse 17 opened on time.
  - NEXT: ATTRIBUTION

  The image is Ostra's freshly repaired forearm with the concourse busy behind her. The current captions should go whichever way you decide, for three reasons:
  - "Someone else knew where she would be standing." contradicts Fix 1.
  - "Tomorrow morning, Concourse 17 opens for business." is stale once P22 opens it.
  - The rest summarize the issue.

  No teaser art exists (OPS-0005, blocked on you), so nothing approved is lost.

## 4. Issue 2 impact if Fix 3 lands

At present, I2 P01 stages the organizer conversation, I2 P02 is Kellen's desk at 09:36 and I2 P03 is John and Nathan arriving. After Fix 3:

- **I2 INTRO.** Captions 1–3 still work, and "someone expects an Organic response" now matches I1 P14. Caption 4 ("three levels are full of people who have no idea they are part of the question") becomes false, because everyone has been told. Proposed: "And by opening time, three levels are full of people who know exactly as little as Ostra does."
- **I2 P01: rewrite.** The conversation has already happened, so the page becomes its first consequence: the gates are open and the warning has gone stall to stall. Keep the page's own panel 4, where shutters move and stop as merchants object that an unexplained closure "will be treated as Organic panic", and panel 5, where Ostra watches the window begin. Retire lines L2–L9. Sketch for approval:
  - CAPTION: CONCOURSE 17 — OPENING CYCLE
  - MERCHANT: Half the row's got shutters down.
  - ORGANIZER: Half the row heard what I heard.
  - MERCHANT: Oversight will call that Organic panic.
  - ORGANIZER: They'll call it something either way.
  - NICO: Some stayed open.
  - OSTRA: They chose to.

  Also fix the P01 summary. "identified in Axiom's preserved response-window fragment" contradicts both I1 versions; the source is Kellen's anonymous sleeve.
- **I2 P02: unchanged.** "You again." still works, since Kellen was at the desk on I1 P21 and again in the P22 inset. The clerk exists, because P21 is kept.
- **I2 P03: light touch.**
  - John and Nathan now arrive on their own tool trace (I1 P16) and hear the warning from the stalls, not from Nico. Panel 3 ("Nico gives John the same incomplete warning") becomes John repeating what a vendor told him.
  - L1 "You brought us to a place and a time." no longer fits. Candidate replacement: JOHN: "Every stall in here is telling people something's coming."
  - L2–L8 stand.
- **Season consequence (an opportunity, not a fix).** Officials in I2 beats 5 and 7 can now say Organics were warned in advance, so they "knew". That sharpens ATTRIBUTION: an honest, informed warning becomes evidence of premeditation. The I2 suppressant beats (P04 onward) are unaffected, because the warning named no mechanism.
- **Issue map.** Edits for your approval:
  - I1 beat 10: they "warn" the organizer, not "decide to warn".
  - I1 beat 12: P22's convergence now includes the warning.
  - I1 `endImage`: the concourse opens, informed and undecided, instead of Axiom watching PENDING.
  - I2 beat 1: becomes "the warning's consequences".

  This is also the I2 reconciliation that OPS-0068 queues for you, so both can be decided together.

## 5. Versions: what you must decide

The critique read the pre-#474 story. On 2026-11-30 (#474) you had the older approved art's lettering written back, so main now carries the art version. The two versions differ in what the critique asks for:

| Critique item | Pre-#474 story (critique's basis) | Post-#474 art recipe (main) |
|---|---|---|
| Ostra's custody refusal (keep) | P19, "Also me." / "I kept my arm." | **Absent.** P19 is Kellen sending the fragment. |
| Fix 1: predictable only with her judgment | Missing (P18 is "when waiting became a choice") | **Present.** P18 Model A/B, then repeated on P21 |
| Who sends the evidence | Unseen | Kellen, but on P19, after Ostra receives it on P14 |
| Kellen's opening-desk challenge (P21; I2 P02 needs the clerk) | Present | **Absent.** P21 repeats Axiom. |
| Nathan's hidden tremor (P20) | Present | Absent; John and Nathan are already at Concourse 17. |
| Fix 3: warn the organizer | Absent (silent montage) | **Mostly present.** The worker doesn't decide: "Opening cycle starts in ten." / "Then we stay." |
| Drones (D), plate provenance (D), repeated conclusions (B) | Gaps present | The same gaps; P09 also adds a holographic readout. |

**Option A: the pre-#474 story governs, with these fixes.** You would reverse the #474 write-back and then compile this proposal. Art consequence:
- Regenerate P06, P09, P11, P13, P14, P16, P17, P18, P19, P20, P21 and P22, which follow another version or are changed by the fixes.
- Regenerate or inpaint panels on P03 (fracture and splinter), P08 (tag; the art's argument differs) and P12 (casting panel). That makes 15 pages in all.
- Reletter only: P01, P02, P04, P05, P07, P10 and P15.
- Separately, the repairs list items (INTRO, PROLOGUE_01 header, PROLOGUE_03, white bands, teaser) remain.

**Option B: the art recipe on main governs, with the fixes adapted.** Nothing is reversed. WR redrafts the fixes against the art lines; each page above has a "Post-#474" note. Art consequence:
- Regenerate P09 (provenance).
- Regenerate P19 to restore the custody scene. The send beat moves to P13 as a new last panel.
- Regenerate P21 to restore Kellen's desk, which also removes the Axiom duplicate.
- P22: reletter the organizer's decision and redraw the final panel.
- Inpaint P03 and P08.
- Reletter P12, P13, P14, P17 and P18 (P18 adds only the threat line).
- Roughly 4 pages regenerated and 7 relettered or inpainted. P20 stays as drawn (John and Nathan already at the concourse), and P22 drops the intercut.

**Option C: a hybrid.** The art version runs P01–P18 with the fixes adapted, and the pre-#474 P19–P21 return with P22 as proposed here. Art consequence:
- Regenerate P19–P22. All four are classed FIX-ART in the write-back report, and all four already need recomposition for white padding bands.
- Regenerate P09; inpaint P03 and P08.
- Reletter P12, P13, P14, P17 and P18.

This keeps the beats the critique praises from each version: P19 custody, P20 tremor and P21 Kellen from pre-#474; P18 Fix 1 from the art. It needs the fewest new pages after B, and it is the only option with all of the critique's beats. The cost is that P01–P18 keep the art's dialogue, Kellen alone with screens, which the 09-30 character-first pass had replaced with handled records.

All three options leave Issue 2 P01–P03 changed (section 4, and OPS-0068). The choice between them is yours. Once you choose, WR will draft B or C against the art lines in this format; A is ready as written here.
