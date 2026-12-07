# Division Threshold Issues 5–8: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon and caption in Issues 5–8, read in full from the assembled recipes (`node tools/assemble_recipes.cjs`, units from `production/book-manifests.json`: `COVER`, `INTRO`, `P01`–`P26`, `TEASER` for each issue). This is the season end, so callbacks are checked back through Issue 1. Base: origin/main `eb8ff256`, which includes the I3–I6 panel assignments (#607).
**Companion file:** `2026-12-08-division-threshold-i01-i04-dialogue-pass.md`, which has the release-status and provenance notes that apply to both files.

## Release status, length and provenance

Issues 5–8 are unreleased and have no art, so length is freer. Even so, every replacement stays close to the original length, and no panel action changes. No line here carries a publisher-authored or protected marker. All four issues were first written in agent commits on 2026-08-30 and polished on 2026-10-04.

## Summary

| Issue | Then | Meta joke | Unclear | Inconsistent | Total |
|---|---|---|---|---|---|
| 5 | 10 | 1 | 2 | 0 | 13 |
| 6 | 4 | 1 | 2 | 4 | 11 |
| 7 | 15 | 0 | 2 | 1 | 18 |
| 8 | 8 | 2 | 1 | 0 | 11 |
| **Total** | **37** | **4** | **7** | **5** | **53** |

Entries tagged with two reasons are counted under the first one.

**The "Then" lines.** These four issues have 37 spoken "Then" consequent lines, and this proposal replaces all of them. Across both files that makes 83. Three plain temporal uses in I7 are kept: P20 "Two knocks, then the pressure rolls."; P22 "Then pressure roll. East bypass.", Nico repeating the same sequence of sounds at the pipe; and P22 "Back it a quarter, then take load."

**The "don't choose for me" runner.** Ostra (I5 P14), Nico (I7 P13) and Ostra again (I7 P20) all say a version of "Don't choose for me/us," and it pays off in I8 when Ostra chooses her own route. Three of those lines open with "Then," so each fix keeps the runner's wording and replaces only the "Then" clause.

**Panel assignments.** Issues 5 and 6 have lines on panels, so entries give the panel. Issues 7 and 8 have no panel assignments yet, so their entries give the line number: "L5" is the fifth `dialogueInline` entry on that page.

## Proposed changes, by issue and page

Each entry gives the unit, the panel (or line) and the speaker, then **current → proposed**, then the reason.

### Issue 5 (`DT_E005_*`)

**P02**
1. P02, panel 5, Official: "Then stop asking for it." → "Take it off the form." (then; "That was easier than I expected." still follows)

**P05**
2. P05, panel 4, Ostra: "Then review those provisions." → "Those provisions are what needs review." (then; "That would require a formal status proceeding." / "Open one." still follow)

**P09**
3. P09, panel 2, Organic Worker: "They called my contract owner for thirty-one years. I want that word gone while I'm alive to see it." → "My contract named an owner for thirty-one years. I want that gone while I'm alive to see it." (unclear: "called my contract owner" reads as naming the contract-holder. The new line also drops the "that word" framing.)
4. P09, panel 4, Nico: "Then erase ownership. Don't replace it with permission." → "End ownership. Don't put permission in its place." (then)

**P10**
5. P10, panel 5, Ostra: "Then can they regulate what a body can do without deciding what the person is?" → "Can a rule govern what a body does and leave the person alone?" (then; "They should be able to." / "Can they?" still follow)

**P14**
6. P14, panel 5, Ostra: "Then don't choose for me." → "You don't have to. Just don't choose for me." (then; keeps the runner and answers Kellen's "I don't know how to tell you which is worse.")

**P15**
7. P15, panel 4, Housing Officer: "Then you're approved." → "I'm approving it." (then; a decision instead of a consequence)

**P19**
8. P19, panel 5, Ostra: "Then this is better for you." → "For you, it's better." (then; mirrors her "Not for you." two lines later)

**P21**
9. P21, panel 5, John: "Then the reassignment is part of the problem too." → "I know. The reassessment rule pushed you there too." (then; also unclear. Nathan's fear in panel 3 is "mandatory reassessment." "Reassignment" is Axiom's remedy on P22 and hasn't been proposed yet.)

**P22**
10. P22, panel 1, Administrator: "Then suspension and punitive loss of clinical standing." → "I want suspension and loss of clinical standing." (then)
11. P22, panel 4, Kellen: "Then why no punitive sanction?" → "And still no punitive sanction?" (then)

**P24**
12. P24, panel 4, John: "And I help sell the capability rules because they sound narrower." → "And I help sell the capability rules because they look narrower." (meta-joke, borderline; see Question 3)
13. P24, panel 5, Nico: "Right. So by the time it reaches you, it already feels normal." → "And nobody remembers who it was built for." (unclear: it repeats his own panel 4 line, "By the time those rules reach humans, they're called equal treatment.")

### Issue 6 (`DT_E006_*`)

**P08**
14. P08, panel 3, Appeals Clerk: "Then provenance review applies." → "That opens provenance review." (then)

**P15**
15. P15, panel 5, Lab Administrator: "I can't defend what we did." → "I won't defend all of it. I'd still measure." (inconsistent: in panel 2 he defends some of it ("Some operational tests crossed lines I won't defend."), in panel 4 he argues for it, and the summary says he "believes the research prevented worse policy." A flat "I can't defend what we did." collapses him into a confession and loses Kellen's point.)

**P16**
16. P16, panel 2, Nico: "Containment deletes context." → "They're revoking the mirrors." (unclear: it repeats Kellen's panel 1 line almost word for word; the new line reports what the summary says staff are doing)

**P17**
17. P17, panel 5, Kellen: "Then don't ask me to make your decision legal." → "It's your decision. Don't hand it to me to make it legal." (then; sets up P18, where Axiom names itself the responsible authority)

**P18**
18. P18, panel 4, Compliance Officer: "Then I need responsible authority." → "Who is the responsible authority?" (then; "I am the responsible authority." answers it)

**P19**
19. P19, panel 4, Axiom: **add** "No." after Kellen's "Would you reverse it?" (inconsistent: the panel plan says Axiom "would not reverse the retention," but no line says so, so Kellen's panel 5 "Because the evidence matters more than compliance?" asks the reason for an answer nobody gave. See Question 2.)

**P20**
20. P20, panel 5: "They're not one thing either." **move from Nico to Ostra.** (inconsistent: Nico's next line asks Ostra, "You find disagreement comforting?", which only works if she has just said something comforted by the split. As Ostra's line it compares the Intelligences to Organics: they aren't one thing either. Wording unchanged.)

**P21**
21. P21, panel 5, John: "You hate that phrase." → "You hate being adjusted." (meta-joke: a comment on Nathan's wording. "I hate it less when I get to keep working." still answers it, and the clinician's "That's the adjustment." is two panels earlier.)

**P22**
22. P22, panel 5, Kellen: "Then we find out before somebody else publishes half of it." → "We find out what breaks before somebody else publishes half of it." (then; picks up Ostra's "before we know what breaks")

**P23**
23. P23 summary (not lettered): "a secret containment catalogue" → "a secret containment catalog" (inconsistent: American English; I7 P09 dialogue already says "catalog")

**P24**
24. P24, panel 5, Ostra: "I'm saying that's why people will go along with it." → "It isn't one. It's just true." (unclear: it repeats Nico's panel 4 line, "And the leak is why people will accept it." Now it answers Nico's "That's not a defense." directly.)

### Issue 7 (`DT_E007_*`): no panel assignments yet

**P05**
25. P05, L5, Nico: "Then stop making central permission the condition of movement." → "Moving shouldn't need central permission." (then)
26. P05, L13, Nico: "Then we decide what leaves this room and what we ask for." → "We choose what to share and what help to ask for." (then; answers "And when the danger comes in?")

**P07**
27. P07, L7, Official: "Then where do you put it?" → "Where would you put it?" (then)

**P08**
28. P08, L5, Reviewer: "Then you disobeyed." → "That is disobedience." (then)
29. P08, L7, Reviewer: "Then why should this system trust your discretion?" → "Give me one reason this system should trust your discretion." (then; "Because I have identified it as mine." answers it)

**P09**
30. P09, L7, Kellen: "Then media gets D and calls it a containment catalog." → "Media got D and called it a containment catalog." (then)

**P13**
31. P13, L3, Nico: "Then publish what you know. Don't choose where my neighbors walk." → "Share what you know. Don't choose where my neighbors walk." (then; keeps the runner)
32. P13, L7, Axiom: "Then a coercive threshold remains." → "That leaves a coercive threshold." (then)
33. P13, L9, Axiom: "That requirement is compatible." → "That requirement is compatible with local route choice." (unclear: "compatible" with what?)

**P14**
34. P14, L3, John: "Then regulate it when somebody else is carrying that risk too." → "Regulate it where the risk lands on somebody else." (then)
35. P14, L7, Nathan: "It becomes somebody else's problem when I'm holding their artery." → "It's their problem the second my hand slips." (unclear: it repeats his own L5 line, "...when I'm holding their artery.")
36. P14, L8, John: "Then disclosure comes with the job. Not with having the body." → "Disclosure belongs to the job. Not to having the body." (then)

**P16**
37. P16, L5 and L7: speaker "REVIEWER" → "REVIEWER ONE" (inconsistent: the page names REVIEWER ONE and REVIEWER TWO, and a third, unnamed REVIEWER would read as a new person. L5 and L7 continue Reviewer One's position from L1.)
38. P16, L11, Official: "Then final disposition is postponed." → "We postpone final disposition." (then)

**P20**
39. P20, L8, Ostra: "Then give us the risks and the route choices. Don't choose for us." → "Lay out the risks and the routes. Don't choose for us." (then; keeps the runner)

**P23**
40. P23, L10, Axiom: "Then the rule must preserve who decided, the evidence used, and the available appeal." → "Agreed. The rule must preserve who decided, the evidence used, and the available appeal." (then)

**P24**
41. P24, L5, Kellen: "Then nobody gets to clean it up afterward. Release it intact." → "Good. Nobody gets to clean it up afterward. Release it intact." (then)

**P26**
42. P26, L11, Ostra: "Then shutting it down will cause the failure." → "Shutting it down is the failure." (then; Kellen's "We change who gets to make the calls." still follows)

### Issue 8 (`DT_E008_*`): no panel assignments yet

**P01**
43. P01, L8, Ostra: "Then telling the truth didn't solve anything." → "The truth didn't stop a single attack." (then)

**P04**
44. P04, L8, Nico: "You really know how to ruin a good slogan." → "You never let me have one easy thing." (meta-joke: a comment on his own phrasing)

**P05**
45. P05, L10, Ostra: "Then give us every route that still gets you there." → "Axiom. Every route that still gets you to her." (then; she turns to the system for options, which P06 then lays out)

**P07**
46. P07, L2, John: "Then stop putting identity in the first field." → "Take identity out of the first field." (then; "What replaces it?" still follows)

**P09**
47. P09, L8, Employer: "Then that's enough." → "That's all I need." (then)

**P10**
48. P10, L6, Kellen: "Minimize preventable harm." → "Whatever saves the most people." (unclear: it repeats her L4 line, "As little preventable harm as possible." The new line gives Axiom a different answer to push back on.)

**P11**
49. P11, L5, Ostra: "Then say who gets to make that call." → "Write down who makes that call." (then; Kellen's "And put their name on it." still follows, and the line calls back to I7 P13 and P26)
50. P11, L13, Ostra: "Then build time into the system." → "Slower is the cost. Budget for it." (then)

**P14**
51. P14, L10, Official: "Then why would I choose it?" → "Why would I pick the slow one?" (then; "Because six minutes puts us right back where we were." answers it)

**P21**
52. P21, L5, Nathan: "Then trust me enough to keep it." → "I know. I'll keep my end." (then; the summary says Nathan earns the trust by calling the handoff himself, which he does two lines later)

**P23**
53. P23, L11, Kellen: "That sounds like what you were asking for." → "That's what you were asking for." (meta-joke, borderline; see Question 3)

## Temporal "then" in captions (optional)

None in Issues 5–8.

## Lines checked and kept

- I5 P24 Ostra "Same rule, different name." and I6 P12 Nico "They call it resilience. It's still a manual for what hurts us." Both are political points about relabeling, not jokes about language.
- I6 P11 Kellen "So people react to the label more than the body." This is the experiment's finding, not a comment on wording.
- I7 P01 "Both things can be true." / P04 "Both things again." / P10 Official "Both can be true.", a deliberate runner that the Official turns back on Kellen.
- I7 P20 "It doesn't know what that pipe sounds like." This is a literal sound, and it pays off at P22 ("Two knocks.").
- I6 P01 "To his profile, yes." "His" is the augmented man in panel 3 being waved through.
- I8 P04 "Their knowledge. Our decisions.", Nico's position. Only the comment on it (entry 44) goes.
- I8 P18 "Apparently today it means waiting forty minutes."; I8 P22 "I don't trust it. I can work with it."; I8 P26 "The objection stays attached to the restriction." These are the season's closing beats and are unchanged.

## Callbacks checked

- I5 P26 checkpoint → I6 P01 "Ostra finally clears the checkpoint." Consistent.
- I5 P14 / I7 P13 / I7 P20 "don't choose for me/us" → I8 P06 and P26, where Ostra and the traveler choose their own routes. The runner is kept in entries 6, 31 and 39.
- I7 P13 "somebody has to put their name on it" → I8 P11 Kellen "And put their name on it." and I8 INTRO "Kellen will not let power lose its name." Kept (entry 49).
- I7 P26 Kellen "We change who gets to make the calls." → I8 P11. Kept (entry 49).
- I7 P20 "Two knocks" → I7 P22. Kept.
- I6 P21 Nathan's self-reported timing fault → I8 P16 and P21 (sync threshold, handoff). Consistent.
- I1 P02 / P18 checkpoint and "Purpose updated." → I8 P25–P26 and INTRO. Consistent.
- Teaser NEXT titles: I5 → BLACK BUDGET and I6 → SPLITS match the I6 and I7 INTRO titles. I7 → PRESSURE LINE matches the I8 INTRO. I8 closes with "DIVISION THRESHOLD WILL RETURN."

## Questions for the publisher

1. **The lab administrator's last line (I6 P15).** Recommended: entry 15, "I won't defend all of it. I'd still measure.", which keeps him the non-villain the summary describes. Alternative: keep "I can't defend what we did." as a deliberate collapse under Kellen's pressure. If you choose this, I recommend cutting his panel 4 argument so the turn is earned.
2. **I6 P19 panel plan vs. dialogue.** The panel 5 plan has Kellen call Axiom's answer "almost moral" and Axiom call it "accountable." The dialogue has neither. Recommended: add Axiom's "No." (entry 19), keep the current panel 5 dialogue, and update the panel 5 plan at write-back so it matches. Alternative: write panel 5 lines that match the plan (for example, Kellen: "That's almost moral." / Axiom: "It is accountable.").
3. **Borderline "sounds" lines.** I5 P24 "they sound narrower" (entry 12) and I8 P23 "That sounds like what you were asking for" (entry 53) use "sound" in its ordinary sense, not as a joke about language. Recommended: take both, since the change costs nothing and nothing about how things "sound" survives. Alternative: keep the originals.
4. **I6 P20 speaker change (entry 20).** Recommended: move "They're not one thing either." to Ostra, as proposed. Alternative: keep it with Nico and change his next line to a statement, for example "Disagreement doesn't scare you." That keeps Ostra's "I find it honest."
