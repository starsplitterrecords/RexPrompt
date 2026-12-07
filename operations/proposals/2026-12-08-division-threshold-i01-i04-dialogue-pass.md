# Division Threshold Issues 1–4: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon and caption in Issues 1–4, read in full from the assembled recipes (`node tools/assemble_recipes.cjs`, units from `production/book-manifests.json`): I1 `DT_E001_COVER`, `PROLOGUE_01`–`04`, `INTRO`, `P01`–`P22`, `TEASER`; I2–I4 `COVER`, `INTRO`, `P01`–`P26`, `TEASER`. Checked against Issue 5 for callbacks. Base: origin/main `eb8ff256`, which includes the I1 panel assignments (#594) and the I3–I6 panel assignments (#607).
**Companion file:** `2026-12-08-division-threshold-i05-i08-dialogue-pass.md`.

## Release status and length

Division Threshold is **not released**. It is not in `production/released-links.json`, and the Visions site has no Division Threshold pages. Issue 1 has **draft art** for 27 units in `production/drafts/division-threshold/division-threshold-s1-e01/`, so every Issue 1 replacement stays about the same length as the line it replaces, or shorter, and keeps the panel action. Issues 2–4 have no art, so length there is freer. Even so, I kept almost every line close to its original length and changed no panel action.

## Provenance check

No Division Threshold line carries a publisher-authored or protected marker. The pages have no provenance field on dialogue, `tools/test_prompt_assembly.cjs` protects no Division Threshold beat, and no operations note marks a line as the publisher's. The Issue 1 critique (`operations/division-threshold/i01-critique-fixes.md`) records that the I1 dialogue started from the publisher's 2026-08-24 draft. I checked every Issue 1 line I touch against that first compile (`712a4bf0`). None of them is in it. The only line in this batch that is in it is the prologue caption "Then they became people.", which I leave alone (see the temporal list). Issues 2–4 were first written in agent commits on 2026-08-30.

## Summary

| Issue | Then | Meta joke | Unclear | Inconsistent | Total |
|---|---|---|---|---|---|
| 1 | 6 | 1 | 3 | 1 | 11 |
| 2 | 14 | 0 | 0 | 2 | 16 |
| 3 | 15 | 1 | 4 | 0 | 20 |
| 4 | 11 | 3 | 1 | 0 | 15 |
| **Total** | **46** | **5** | **8** | **3** | **62** |

Entries tagged with two reasons are counted under the first one.

**The "Then" lines.** These four issues have 46 spoken "Then" consequent lines, and this proposal replaces all of them. Each replacement says the thing directly, asks a question, or makes a decision. None simply deletes the word. One more temporal "then" (I4 P01, Nico's "...until the service lift, then my work authorization...") is plain sequence, so I left it alone. "What, then?" (I3 P09) is a logical "then" and is replaced.

**Meta jokes.** Division Threshold has few of them. The ones here are Axiom grading Ostra's wording ("That formulation is imprecise." / "You know what I mean."), Kellen and Ostra arguing over what to *call* the interchange failure, and Kellen calling the analyst's claim a "statement." All are removed.

**Panel assignments.** Issues 1, 3 and 4 have lines on panels, so entries give the panel. Issue 2's recipe has no panel assignments yet (it waits on OPS-0068), so its entries give the line number: "L5" is the fifth `dialogueInline` entry on that page.

## Proposed changes, by issue and page

Each entry gives the unit, the panel (or line) and the speaker, then **current → proposed**, then the reason.

### Issue 1 (`DT_E001_*`): draft art exists

**P06**
1. P06, panel 4, Kellen: "And saved people your responders couldn't reach isn't part of this clock?" → "And the people she reached before your crew could? What clock are they on?" (unclear: the original phrase has no clear subject; the new line keeps the director's "clock" and the same length)

**P09**
2. P09, panel 2, Nico: "This didn't happen when you caught the brace." → "But this edge was cut before you ever touched it." (unclear: his previous line says the sliver *did* go in when she caught the brace, so "this" seems to contradict it. The new line makes clear the cut is older than the catch.)

**P11**
3. P11, panel 4, Axiom: "Then why is the deviation the subject?" → "Why review her choice and not the failure?" (then; "Because that's what we're reviewing." still answers it)
4. P11, panel 4, Axiom: "Then what is it?" → "What is it for?" (then; "A jurisdiction." now answers a sharper question)

**P13**
5. P13, panel 5, Kellen: "Then use mine." → "Put it under my seal." (then; the decision is now explicit)

**P18**
6. P18, panel 2, Worker: "Then what are you doing?" → "Doing what?" (then)
7. P18, panel 6, Worker: "You people always talk like this?" → "You check every site in person?" (meta-joke: a comment on how Axiom speaks. Axiom's "Usually the model is correct." now answers it: no, only when the model fails.)

**P20**
8. P20, panel 2, Nathan: "It proves the first one was made. Concourse is still only a place and a time." → "It proves the first one was deliberate. Concourse is still only a place and a time." (unclear: "was made" reads oddly; the second sentence is kept because I2 P03 calls back to it)
9. P20, panel 4, Nathan: "Then carry the fracture cast." → "The fracture cast goes in your bag." (then)

**P22**
10. P22, panel 3, Ostra: "Then give us two." → "We need two of them." (then; answers "We open in twenty minutes.")

**TEASER**
11. `DT_E001_TEASER`, caption 2: "NEXT: ATTRIBUTION" → "NEXT: ATTRIBUTION." (inconsistent: every other teaser, I2–I7, ends its NEXT line with a period)

### Issue 2 (`DT_E002_*`): no panel assignments yet

**P01**
12. P01, L5, Organizer: "Then I can't empty three levels because someone expects something." → "I'm not emptying three levels because someone expects something." (then)
13. P01, L9, Ostra: "Then don't close. Watch." → "Stay open. Watch the service corridor with us." (then; ties to Nico's L6 about the service corridor)

**P02**
14. P02, L8, Kellen: "Then call it a conflict review." → "Log it as a conflict review." (then)
15. P02, L11, Opening Clerk: "Then I can't stop lawful work because you don't like the clock." → "Lawful work doesn't stop because you don't like the clock." (then)

**P03**
16. P03, L1, John: "You brought us to a place and a time." → "You've got a place and a time too." (inconsistent: in I1, John and Nathan find Concourse 17 themselves through the tool cage (P16), and the threads never meet. Ostra and Nico brought them nothing. The new line keeps the callback to I1 P20, "only a place and a time.")
17. P03, L2, Nico: "That's what survived." → "That's all the sleeve gave us." (inconsistent: "survived" refers to Axiom's preserved fragment, which belongs to the old Issue 1. In the current I1, P13–P14, Ostra and Nico have the anonymous sleeve.)
18. P03, L6, Ostra: "Then we agree on enough." → "That's enough to agree on." (then)
19. P03, L8, Nathan: "Then we stay until we're past it." → "We stay until the window's past." (then)

**P06**
20. P06, L6, John: "Then this is the emergency." → "Declare it an emergency." (then; "Tell the system." still answers it)

**P09**
21. P09, L3, Ostra: "Then trust theirs." → "Lean on theirs." (then; the panel is pairs matching weight)

**P13**
22. P13, L3, Administrator: "Then why are people in the hospital?" → "People are in the hospital. Somebody missed something." (then)

**P17**
23. P17, L6, Kellen: "Then write that in the risk memo." → "Put that in the risk memo." (then; "Why?" still follows)

**P18**
24. P18, L7, Attendant: "Then I can't clear the transfer." → "Not on this clearance." (then; "You can. You are choosing not to." still follows)

**P20**
25. P20, L7, Administrator: "Then use judgment." → "That's what judgment is for." (then; Axiom's "Whose?" still follows)

**P23**
26. P23, L4, Ostra: "Then what remains?" → "And without them?" (then; it also avoids echoing Kellen's "What's left?" from the page before)

**P26**
27. P26, L6, Clinic Technician: "Then he doesn't need Organic review." → "He doesn't go through Organic review." (then; the technician's L5 "He's human." stays)

### Issue 3 (`DT_E003_*`)

**P06**
28. P06, panel 2, Organic Resident: "Then why does this feel like smuggling?" → "It feels like smuggling." (then)
29. P06, panel 2, Nico: "Because permission is easier when we stop asking for it one person at a time." → "Because they expect us to ask one person at a time." (unclear: the original is muddled. The new line says why legal coordination feels illicit.)
30. P06, panel 5, Kellen: "That's not the same statement." → "That's not the same thing." (meta-joke, borderline; see Question 4)
31. P06, panel 5, Kellen: "Then write the condition. Don't write the motive." → "Report the condition. Leave out the motive." (then)

**P09**
32. P09, panel 3, John: "Then what's under review?" → "What am I signing for?" (then; the officer has just asked for his signature)
33. P09, panel 4, John: "What, then?" → "What's left?" (then; Nathan's "That you could." still lands)

**P10**
34. P10, panel 3, John: "Then what exactly belongs to you here?" → "Which part of my knee belongs to you?" (then; "Nothing belongs to us." still answers it and is sharper now)

**P11**
35. P11, panel 5, Nathan: "I can remove a limiter. I can't remove the record that says you did." → "I can pull the limiter. I can't pull the record of why it's there." (unclear: "that says you did" has no clear antecedent)

**P14**
36. P14, panel 5, Nico: "Whoever sets the thresholds holds the power." → "Nobody in this room." (unclear: Ostra asks "Who sets them?" and the original answers with a restatement of the question)

**P15**
37. P15, panel 1, Kellen: "Then walk me there." → "Walk me through how it got there." (then)
38. P15, panel 5, Kellen: "So nobody had to order it. They all just kept saying yes." → "They all just kept saying yes." (unclear: the first sentence repeats her panel 4 line, "Nobody ordered the destination.")

**P16**
39. P16, panel 4, Administrator: "Then keep it." → "Keep the restriction." (then)

**P17**
40. P17, panel 4, Kellen: "Then somebody should have written down who gets it." → "Show me where it says who gets it." (then)

**P18**
41. P18, panel 5, Policy Counsel: "Then identify the distinction you want preserved." → "What else does it touch?" (then; John's "Bodily autonomy." answers it directly)

**P19**
42. P19, panel 5, Chair: "Then what rule do you want?" → "What rule would you write?" (then)

**P20**
43. P20, panel 5, Official: "Then most of the system gets faster review." → "And most of the system gets faster review." (then; the official is spinning Kellen's objection as a benefit)

**P21**
44. P21, panel 5, Kellen: "Then give me the least unlawful path." → "What's the least unlawful path?" (then; Axiom's "That is not yet a governing standard." still answers it)

**P24**
45. P24, panel 5, Official: "Then give me another system that can process it." → "Find me another system that can process it." (then)

**P25**
46. P25, panel 3, John: "Then send me." → "I'm cleared. Send me." (then)
47. P25, panel 5, Ostra: "Then stop waiting for the rules to agree. The support is moving." → "The rules won't agree in time. Open the gate." (then; also cuts the repeat of John's panel 3 line "The support is moving.")

### Issue 4 (`DT_E004_*`)

**P01**
48. P01, panel 5, Nico: "Everything agrees." → "Every rule is working." (unclear: the page is about rules that conflict; the point is that nothing is broken and every rule works as written)

**P02**
49. P02, panel 1, Administrator: "Then resolve them." → "Resolve them. That's what I signed." (then; Kellen's "You're telling Axiom to pick which rule wins." still follows)

**P04**
50. P04, panel 4, Ostra: "Then we have minutes." → "Joint Seven won't last." (then)

**P10**
51. P10, panel 3, Kellen: "Then stop using the access rules to get people killed." → "Keeping people alive comes first." (then; Axiom's "Interpreting life safety as governing emergency priority." is now his reading of her order, as the summary says)

**P15**
52. P15, panel 3, Axiom: "That formulation is imprecise." → "Neither, as written." (meta-joke: Axiom grades Ostra's wording)
53. P15, panel 3, Ostra: "You know what I mean." → "And as you read it?" (meta-joke; leads into Axiom's panel 4 reading of the emergency objective)
54. P15, panel 4, Ostra: "Then what are you doing?" → "Which means what for me?" (then; "Clearing the citation." answers it)

**P16**
55. P16, panel 2, Kellen: "Then the dispute is about authority, not the outcome." → "You mean who decided." (then)
56. P16, panel 4, Official: "Then a human authority interprets it." → "Interpreting it is a human job." (then)
57. P16, panel 5, Kellen: "Then who, exactly, was supposed to decide in eleven seconds? Transit? Organic law? Emergency response? Capability review?" → "Who, exactly, decides while the deck is dropping? Transit? Organic law? Emergency response? Capability review?" (then; also inconsistent: "eleven seconds" is John's number from his I3 P10 review, not a timing from the deck)

**P19**
58. P19, panel 2, Reviewer: "Then restore it." → "I'll restore it." (then; the second reviewer's warning now answers an action)

**P21**
59. P21, panel 4, Kellen: "Then who has it?" → "Good. Who here has it?" (then; "This office does." still answers it)

**P24**
60. P24, panel 4, Official: "Then two blocks." → "Narrow it two blocks." (then)

**P25**
61. P25, panel 5, Kellen: "I don't know what to call that." → "I don't know where the authority was." (meta-joke: naming the thing rather than locating it; the summary says the scene is about "where authority lived")
62. P25, panel 5, Ostra: "Then don't name it yet." → "Find out before it happens again." (then; meta-joke)

## Temporal "then" in captions (optional)

These narrate time, so they aren't entries. Change any of them only if you want to.

- I1 `DT_E001_PROLOGUE_04`, panel 1 caption: "Then they became people." This line is in the 2026-08-24 first compile, so it may be your own wording. Recommended: keep it. If you want it gone, one option is "They became people."

## Lines checked and kept

- "Purpose updated." (I1 P02), the issue title and Ostra's choice.
- Conditionals without "then" that state real stakes, not tics: I1 P04 "If the gate won't open, stay clear."; I2 P15 "If what I can do can put somebody else on a stretcher, that matters."; I4 P07 "If I trip the limiter..." / "If you don't, they lose the floor."; I4 P08 "If you can walk, help someone who can't."; I4 P20 "If I force it...".
- I2 P11 Ostra "They're both true." This is about the two witness statements, not language.
- I3 P13 "You could enjoy this less." / I3 P17 "You're enjoying this.", a deliberate echo.
- I3 P05 "You don't hear the lock click?" (a metaphor in Nico's voice, not a language joke).
- I4 P05 "Great. Neither of us can do both."; I4 P13 "Different complaint." / "It's the one I mean." ("mean" here is intent, not wording).

## Callbacks checked

- I1 P20 "Concourse is still only a place and a time." → I2 P03. Kept in entries 8 and 16.
- I1 P14 anonymous sleeve → I2 P03. Entry 17 now names it.
- I1 P13/P21 opening desk and three permits → I2 P02, which replays them (Question 1).
- I2 P23 "Take the names off." → I3 P14, which repeats the same scene with John (Question 2).
- I3 P10 "For eleven seconds." → I4 P16, where the number had leaked in (entry 57).
- I3 P25 / TEASER (Ostra can't cross, John can't use his body) → I4 P05. Unchanged.
- I4 P15 Axiom clears Ostra's citation → I5 P01 ("emergency authority"). No conflict.
- The "don't choose for me" runner (I5 P14, I7 P13, I7 P20) is in the companion file and is kept.
- Teaser NEXT titles match the next issue's INTRO title in every case (ATTRIBUTION, CONTAINMENT PROTOCOL, LOAD BEARING, TERMS).

## Questions for the publisher

1. **The Issue 1 / Issue 2 boundary (OPS-0068).** Since the approved I1 critique fixes, I1 P21–P22 complete Kellen's opening-desk challenge and the organizer's decision ("We open. And every stall hears what you just told me."), and the teaser says "Concourse 17 opened on time." I2 P01–P02 still replay both scenes as if they hadn't happened ("And what am I supposed to close for?", "You again." / "Same concourse. Three permits."). The I2 P01 panel plan and summary also still use the old "fragment." Recommended: rewrite I2 P01–P02 as the aftermath of the I1 decision under OPS-0068, not in this pass. Entries 12–15 fix the "Then" lines on those pages either way. Alternative: approve the line fixes now and leave the scene structure for OPS-0068.
2. **The repeated "Take the names off" scene (I2 P23 and I3 P14).** Nico runs the same exercise twice, first with Ostra, then with John. Recommended: keep both, and make I3 P14 a deliberate echo by changing Nico's panel 1 line from "Take the names off." to "Same test I gave Ostra. Take the names off." Alternative: cut the exercise from I2 P23 and let I3 P14 carry the discovery alone. That moves Ostra's "They wrote it for us." beat.
3. **Issue 1 art.** Draft art exists for I1. Recommended: re-letter the drafts with entries 1–11 when the pages are mastered, since every replacement fits the original balloon. Alternative: regenerate the affected pages (P06, P09, P11, P13, P18, P20, P22).
4. **Borderline language lines.** I3 P06 "That's not the same statement." (entry 30) isn't a joke, but it is a character commenting on a claim's phrasing. Recommended: take entry 30. Alternative: keep the original.
