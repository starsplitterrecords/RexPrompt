# Sunforge Outlaw Issues 1 to 6: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon and caption in Issues 1 to 6, all units in `production/book-manifests.json` (`SUN_S1E01_*` to `SUN_S1E06_*`: editorials, pages, teasers). Assembled with `tools/assemble_recipes.cjs` from origin/main at `eb8ff256` and read in full. Covers carry no dialogue. The second file, `2026-12-08-sunforge-outlaw-i07-i12-dialogue-pass.md`, covers Issues 7 to 12.
**Release state:** No Sunforge issue is released (no entry in `production/released-links.json` and no pages on the Visions site). However, **Issue 1 (all pages except P08) and Issue 2 (cover, editorial, P01 to P10) have approved lettered art** in `production/drafts/`, and the Issue 1 recipe dialogue was written back from that art (publisher decision 2026-11-30, #472). I treated those pages like released pages: every replacement keeps the panel action and is about the same length as the balloon, or shorter. They are marked **(approved art)**. I checked the Issue 2 P04 and P06 art; it matches the recipe word for word.
**Protected lines:** No Sunforge line is marked as publisher-authored, and `tools/test_prompt_assembly.cjs` has no Sunforge protected beats. The approved Sand Rider arc (#510) changed speakers only in Issue 2 ("Let go." and "Gladly." are untouched here).

## Summary

| Issue | then | meta-joke | unclear | inconsistent | Total |
|---|---|---|---|---|---|
| 1 | 6 | 0 | 0 | 0 | 6 |
| 2 | 4 | 1 | 2 | 0 | 7 |
| 3 | 3 | 1 | 5 | 1 | 10 |
| 4 | 7 | 2 | 3 | 1 | 13 |
| 5 | 8 | 1 | 3 | 0 | 12 |
| 6 | 8 | 1 | 1 | 1 | 11 |
| **Total** | **36** | **6** | **14** | **3** | **59** |

Entries with two reasons are counted under the first one.

**How the "Then" lines were handled.** Every spoken "Then X." used as a logical consequent is replaced with a line that says the thing directly: a decision, an order, a question or an action. In no case is the word just deleted. Plain time sequence ("He stayed three days. Then he realized…") is left alone; those twelve lines, and the four "Then" captions, are listed at the end with optional alternatives in case you want the construction gone completely (Question 5).

**Meta lines.** Six lines comment on wording, a word or a sentence. All are replaced. I also checked idioms like "That sounds small"; where the line is about the thing and not about how it was said, I kept it (see "Lines checked and kept").

## Proposed changes, by issue and page

Each entry gives the unit, panel (or dialogue line number where the recipe has no panel labels) and speaker, then **current → proposed**, then the reason.

### Issue 1: Dust on the Lens (approved art)

1. P02, panel 5, Jessie: "Because then you'll come back for it." → "So you'll come back for it." (then; shorter, same joke)
2. P03, panel 1, Bartender: "Then charge admission." → "Sell tickets." (then; Eva's "To this?" and "People pay for worse." still follow)
3. P12, line 6 (panel 3), Brandon: "Then give me a hand." → "Grab his legs." (then; the panel has Brandon already moving to the barrel; an order fits the action)
4. P13, panel 1, Brandon: "Then stay out of the way." → "Stand back." (then; Marcus's "Still giving orders." now answers a real order)
5. P18, panel 4, Brandon: "Then ask him about it if he comes back." → "Take that up with him if he comes back." (then; the P18 panel plan quotes this line, so write-back changes it there too)
6. P20, panel 4, Eva: "Then you walked in looking enough like whoever Brannock was." → "And you walked in with a face close enough to fit." (then; Jessie's "So he filled in the rest." still follows. Eva's panel 5 "Him first. Then everybody else." is time sequence and is kept.)

### Issue 2: Dead Weight in the Basin

7. EDITOR, caption 4 (approved art): "He has also acquired Jessie and Eva, though he may dispute the wording." → "He has also acquired Jessie and Eva, though he may not see it that way." (meta-joke)
8. P04, panel 2, Brandon (approved art): "Then I think you'd know him better than I would." → "Years is a long time to remember a face." (then; also unclear: the old line doesn't answer Pilar's "It has been years." The new one does, gently, and is shorter.)
9. P06, panel 2, Brandon (approved art): "Then it belongs with you." → "You kept it. It's yours." (then; panel 4 still shows him returning the token)
10. P13, panel 4, Eva: "They agree with you when you stand up and when you sit down." → "Whatever you do, both sides say you're with them." (unclear)
11. P16, panel 4, Brandon: "Then don't pull it again." → "You pulled it anyway." (then; answers Nico's "I wasn't going to." "Diaz would have said the same." still follows)
12. P17, panel 3, Brandon: "Then keep it for him." → "He left it with you." (then; echoes Pilar's own P06 line "He left this with us." as he puts the token in her palm)
13. P20, panel 4, caption: "A wrong name had followed Brandon out of the Last Drop. This time, somebody had reached the next one first." → "A wrong name had followed Brandon out of the Last Drop. This time, somebody had reached Cinder Basin before him." (unclear: "the next one" reads as the next wrong name)

### Issue 3: A Shadow on the Glass

14. P02, panel 3, Attendant: "Evening. There's room by the mirrors." → "Afternoon. There's room by the mirrors." (inconsistent: Isabella says "all afternoon" on P16, and P19 has the trio climbing out into hot white daylight)
15. P04, panel 1, Isabella: "Then you've had ten minutes to fix that." → "Ten minutes is plenty. Go eat." (then)
16. P06, panel 4, caption: "For one name, the room had made room for a thousand different memories." → "One name, and everyone in the room remembered something different." (unclear: "room had made room" muddles the image)
17. P09, panel 3, Brandon: "Then say it. I'll listen." → "Say it to me. I'll listen." (then)
18. P12, panel 4, Isabella: "That's what he said. I didn't ask him when." → "He didn't say. I didn't ask." (unclear: Eva asked "What flare?", not when)
19. P14, panel 1, Isabella: "Then stop theorizing and look at what he left." → "Stop guessing. Come see what he left." (then)
20. P15, panel 3, Isabella: "He did. More than once." → "He said it more than once." (unclear: "He did" reads as "he did come back")
21. P15, panel 4, caption: "A room can hold a person's belongings longer than anyone can hold a conversation with him." → "The room had kept his things. It couldn't keep him." (unclear)
22. P17, panel 1, Eva: "I can stand still and still have an idea." → "I have an idea. You won't like it." (meta-joke: a pun on "still," and it answers nothing; nobody told her to stand still)
23. P19, panel 1, Isabella: "Find him instead." → "If you want answers, find Samuel." (unclear: "instead" of what, and "him" could be Merritt. Brandon's "If we do, what do you want said?" still follows.)

### Issue 4: The Edge of the Sunfields

24. P04, panel 4, Brandon: "Then you have a grievance with that man. Not with me." → "Your grievance is with that man. Not with me." (then)
25. P06, panel 4, Eva: "He built the denial into the test again." → "He told Pilar you'd deny it, too." (inconsistent: nobody knows these are tests until P13. The new line points back to Pilar's "Said he'd deny the name." in Issue 2 P19.)
26. P07, panel 4, Ray: "Stop separating yourself from the man in front of me." → "Stop talking about him like he's somebody else." (unclear: Brandon *is* the man in front of him. Brandon's "That's the only useful distinction I have." still follows.)
27. P08, panel 2, Brandon: "Then somebody promised you something that wasn't theirs to give." → "That wasn't Samuel's to promise." (then; Ray named Samuel Hayes on P03)
28. P13, panel 3, Eva: "Then you arrived first and made people expect him." → "You got there ahead of us and told them he was coming." (then)
29. P13, panel 4, Samuel: "Tests. That word does not make it kinder." → "Tests. They were no kinder." (meta-joke)
30. P14, panel 4, Eva: "You built Cinder Basin after the accident gave you the idea." → "So the Last Drop gave you the idea for Cinder Basin." (unclear: they didn't build Cinder Basin. Samuel's "Raina had the idea. I knew how to place it." still follows.)
31. P15, panel 4, Jessie: "Then your operation didn't create the pattern." → "You didn't start the pattern. You joined it." (then)
32. P16, panel 4, Jessie: "Then you knew exactly what you were spending." → "You knew what it would cost them." (then)
33. P18, panel 4, Brandon: "How many failures did you need before Brandon became possible?" → "How many wrong names before you believed mine?" (unclear: Brandon speaking of himself in the third person reads as a slip)
34. P19, panel 3, Ray: "Then don't give me one." → "Good. I don't want one." (then)
35. P22, panel 3, Jessie: "Some is doing a lot of work." → "Not the part that matters." (meta-joke: a comment on Eva's word "some")
36. P22, panel 4, Brandon: "Then we still don't know who started it." → "Somebody started it. We don't know who." (then; Eva's "Or whether anyone did." now pushes back on his assumption)

### Issue 5: The Useful Lie

37. P02, panel 3, Brandon: "I want them to stop waiting for me on purpose." → "I want them to stop waiting for a man who isn't coming." (unclear: an echo of Eva's "on purpose" that doesn't parse)
38. P03, panel 4, Jessie: "Then earn the next hour too." → "Keep earning it. Stay out here." (then)
39. P05, panel 4, Brandon: "Because he did it." → "Because of what he told you." (unclear: "he" could be Nathan)
40. P07, panel 4, Brandon: "Then why does one absent man get to settle it?" → "Why should a man who isn't here settle it?" (then)
41. P08, panel 2, Brandon: "Then why are you waiting for him?" → "Why wait for him at all?" (then)
42. P10, panel 3, Brandon: "Then you would have a witness you know is false." → "You'd know it was a lie the moment I said it." (then; completes Mary's interrupted "If you would only say she promised—")
43. P11, panel 1, Eva: "You could help them with one sentence." → "You could settle this for them right now." (meta-joke; Brandon's "By lying." still follows)
44. P12, panel 2, Jessie: "Then you need a second lie to protect the first one." → "That's a second lie to protect the first one." (then; Brandon's "And a third when…" still follows)
45. P15, panel 4, Mary Bell: "Then you can explain why you thought my grief was a useful place to put him." → "Explain why my grief seemed like a good place to put him." (then; Samuel's "I can explain it. I cannot make it decent." still follows)
46. P17, panel 4, Jessie: "Then start with ordinary explanations before we invent another one." → "Ordinary explanations first. We've had enough invented ones." (then)
47. P21, panel 3, Brandon: "I could have stopped the argument. I couldn't make tomorrow depend on something true." → "I could have stopped tonight's argument. Tomorrow would still rest on a lie." (unclear: the second sentence says the opposite of what he means)
48. P22, panel 4, Brandon: "Then leave both possibilities alive until you know more." → "Keep both until you know more." (then; Eva's "I am getting better at that." still follows)

### Issue 6: Brannock Stayed

49. P01, panel 3, Jessie: "Cleanest is generous. We know where the first mistake came from." → "It's the one we can check. We know where the first mistake came from." (meta-joke: a quibble with Eva's word)
50. P04, panel 4, Tomas: "He told us twice." → "Jessie shouted it enough times." (inconsistent: in Issue 1, Brandon says his name once, to Marcus on P18. Jessie calls "Brandon." on P03, P11, P17 and P18.)
51. P09, panel 4, Jessie: "Then the control case is actually clean." → "This one really is clean." (then; Raina's "Clean enough to ruin my first explanation." still follows)
52. P11, panel 3, Jessie: "Then people can ask Brannock to approve things Brandon never agreed to." → "And Brannock can approve things Brandon never agreed to." (then; Brandon's "Exactly." still follows)
53. P12, panel 3, Brandon: "Then paint the porch." → "Paint the porch instead." (then)
54. P13, panel 3, Brandon: "Then why is there a space for me?" → "Who's the space for?" (then; he knows the answer, and the local's reply supplies it)
55. P14, panel 4, Brandon: "Then I'm not signing it." → "That's not my name. I'm not signing it." (then)
56. P15, panel 4, Local: "Then what are we supposed to show Marcus?" → "What do we show Marcus instead?" (then; Brandon's "Each other." still follows)
57. P16, panel 1, Brandon: "I won't sign as Brannock. I can still hear what you wrote." → "I won't sign as Brannock. But I'll listen to what you wrote." (unclear)
58. P18, panel 3, Tomas: "Then he finds more people on the porch than he left." → "He'll find more people on the porch than he left." (then; a flat prediction answering "What if Marcus comes back with men?")
59. P19, panel 4, Brandon: "Then I heard you." → "I'm glad you did." (then)

## Callbacks checked

- Issue 1 "It has water." → Issue 3 P01 "I said they had water." Unchanged.
- Issue 2 P06 → P17, the token: entries 9 and 12 now make P17 echo P06 ("He left this with us." → "He left it with you.").
- Issue 2 P19 "Said he'd deny the name." → Issue 4 P06 (entry 25) now refers to it directly. Issue 2's teaser ("He said Brandon would deny being Diaz.") is unchanged.
- Issue 3 P17 Isabella "Don't do it again." → Issue 4 P12 "Isabella said not to use her again." Unchanged.
- Issue 1 Jessie calling "Brandon." → Issue 6 P04 (entry 50).
- Issue 4 P13 "Tests" → P17 "You used me to test him." and the Issue 5 editorial ("Samuel Hayes helped test it."). Still consistent after entry 29.
- Issue 4 P22 "who started it" → Issue 5 editorial "Unfortunately, not the beginning." Still consistent after entry 36.
- Issue 6 "porch": P03 "Marcus lost the porch.", P12 (entry 53) and P18 (entry 58) all still point at the same image.
- Running gag "I can hear both of you" (Issue 1 P10), "I can still hear you" (Issue 1 P21, Issue 3 P20): kept. See Question 2 on Issue 1 P21.
- Issue 7 opens on Rowan Hold and does not quote any changed Issue 6 line. "No Brannock required." and Issue 6's teaser are unchanged.

## Optional list: "Then" lines kept as time sequence

These are plain time order, so the brief says to leave them. If you want every "Then" gone, these are the alternatives (Question 5).

- Issue 1 P08, Scarred patron: "Not then he didn't." Keep; no good alternative.
- Issue 1 P16, Local woman: "I was. Then you hanged Tomas." Alternative: "I was, until you hanged Tomas."
- Issue 1 P20, panel 5, Eva: "Him first. Then everybody else." Alternative: "Him first. Everybody else after." (approved art)
- Issue 2 P12, Rosa: "He'd ask for a vote and then argue with the result." Alternative: "He'd ask for a vote and argue with the result."
- Issue 3 P17, Eva: "…Something ridiculous. Then see who repeats it." Alternative: "…Something ridiculous, and see who repeats it."
- Issue 5 P05, Owen Bell: "Then the preacher came and told us Nathan was finally on the road." Alternative: "And the preacher came and told us Nathan was finally on the road."
- Issue 6 P05, Tomas: "Then he realized people were waiting…" Alternative: "By the third day he realized people were waiting…"
- Issue 6 P06, Local: "Then he cut Tomas down in front of everybody." Alternative: "And he cut Tomas down in front of everybody."
- Issue 6 P07, Eva: "Then the bartender told the mill crew." Alternative: "And the bartender told the mill crew."

Temporal captions:

- Issue 5 TEASER, caption 2: "Then Bellweather gave it a detail he never knew." Alternative: "Bellweather gave it a detail he never knew."

## Lines checked and kept

These look like hits but are about the story, not about language: Issue 2 P06 caption "Nobody had asked Brandon to be himself."; Issue 4 P16 Samuel "A harmless name only tests whether he recognizes a word." (his method); Issue 5 P08 Owen "I want the words, not his opinion." and Eva "Unless the words still need somebody to interpret them." (their mother's actual promise); Issue 5 P16 to P18 "that phrase" / "the words" (the blue-room phrase is the issue's clue); Issue 6 P03 Eva "That sounds small." (about the porch, not about wording). Also kept: Issue 1 P19 "Why are we always leaving before we know what happened?" / "Because it keeps working.", and Issue 5 P21 "Somebody should. We keep leaving.", which pays it off.

## Questions for the publisher

1. **Re-lettering approved art.** Nine entries touch approved, unreleased art: Issue 1 entries 1 to 6 and Issue 2 entries 7 to 9. Recommended: approve them and re-letter those balloons before release; each replacement is the same length or shorter and keeps the panel action. Note that the Issue 1 P20 scene is one of the shifted files in the QA report (`operations/qa/2026-11-30-sunforge-outlaw-i01.md`), so the letterer should work from that report's mapping. Alternative: keep the approved pages as drawn and apply the pass only to pages without art (Issue 2 P11 onward).
2. **Issue 1 P21 repeats P10.** After the 2026-11-30 write-back, P21 repeats P10's exchange almost word for word ("You had his bag…", "You trust him." / "I trust what I've seen him do.", "That's a careful answer.", "I can still hear you."). The QA report flagged this. Recommended: re-letter P21 with new dialogue in the same cab three-shots, keeping "That's the part I don't like." / "How fast they decided." and the panel 5 handoff to P22 ("Good. Where are we going?"). If you want this, I'll draft the middle lines for your approval. Alternative: keep the repeat as an intentional callback.
3. **Contractions.** From Issue 4 on, Brandon, Jessie and Eva often speak without contractions ("I am", "That is", "Do not"). In Issues 1 to 3 they nearly always use them. Samuel, Raina and the older townspeople are formal on purpose. Recommended: once this pass is approved, a separate light pass that restores contractions for the trio only, with no other wording changes. Alternative: leave their speech as it is.
4. **Issue 3 time of day (entry 14).** Recommended: "Afternoon." Alternative: keep "Evening." as the club's house greeting below ground and change Isabella's P16 "all afternoon" to "all evening"; P19's daylight would then need a panel note.
5. **Temporal "Then" lines.** Recommended: keep the twelve time-sequence lines and four captions across both files, as the brief directs. Alternative: apply the listed alternatives too, so no "Then" remains anywhere in the series.
6. **Write-back once approved.** Recommended: compile the approved lines into `data/shows/sunforge-outlaw-s1/pages_e01.json` to `pages_e06.json`, updating any panel-plan quotes that repeat a changed line, then reassemble and confirm that no other text changed.
