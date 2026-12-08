# Sunforge Outlaw dialogue pass: follow-ups (proposal)

**Status: NEEDS PUBLISHER APPROVAL.** These are drafts only. Nothing in this file is compiled, and no recipe uses it.
**Prepared by:** WR, 2026-12-08
**Source:** the publisher approved both Sunforge dialogue-pass proposals with "recs" on 2026-12-08. Two of those recommendations need new writing before they can be compiled:
- Question 2 in `2026-12-08-sunforge-outlaw-i01-i06-dialogue-pass.md`: new middle lines for Issue 1 P21.
- Question 3 in the same file: a light contraction pass for Brandon, Jessie and Eva from Issue 4 onward.

All other approved entries are compiled on the same branch. Every "current" line below is the text after that compile.

## 1. Issue 1 P21: new middle lines (Question 2)

**Problem.** P21 repeats P10's exchange almost word for word: the bag, the three men outside, "You trust him." / "I trust what I've seen him do.", "That's a careful answer." and "…well enough to be careless." P21 has approved art, so the new lines have to be re-lettered into the existing panels.

**What stays.** Panel 1, Jessie: "That's the part I don't like." / "How fast they decided." Panel 3, Eva: "That's not what I asked." / Jessie: "I know." Panel 5: Brandon's running gag "I can still hear you." and Eva's handoff to P22, "Good. Where are we going?"

**Approach.** Most of the new lines are not new. Before the 2026-11-30 write-back (#472), the recipe's P21 dialogue moved this conversation away from P10, to Marcus and the man who threw the bottle on P06. I have fitted that earlier recipe wording to the drawn panels and changed as little as I could. Only Eva's added "Why?" is new.

### Proposed dialogue, by panel

| Panel | Current | Proposed |
|---|---|---|
| 1 | Jessie: "That's the part I don't like." / Jessie: "How fast they decided." | Unchanged |
| 2 | Eva: "You had his bag ready before it started." | Eva: "You had his bag before Marcus even showed up. Why?" |
| 2 | Jessie: "Three men were already outside waiting to remember him." | Jessie: "Three men outside were asking if Brannock was armed." |
| 3 | Eva: "That's not what I asked." / Jessie: "I know." | Unchanged. It now answers Jessie's dodge in panel 2. |
| 4 | Eva: "You trust him." | Eva: "You never asked Brandon if he was." |
| 4 | Jessie: "I trust what I've seen him do." | Jessie: "I'd already watched him not draw on a man throwing bottles." |
| 4 | Eva: "That's a careful answer." | Remove balloon |
| 4 | Jessie: "I don't know him well enough to be careless." | Remove balloon |
| 5 | Brandon: "I can still hear you." / Eva: "Good. Where are we going?" | Unchanged |

Result: 10 balloons instead of 12. Panels 1, 3 and 5 are lettered exactly as drawn. Panel 4 loses two balloons. That also fixes the QA defect on that panel, where the answer sits ahead of the question.

**Panel actions that would change with it** (`pages_e01.json`, SUN_S1E01_P21):
- Panel 2: "Eva points out that Jessie had Brandon's bag ready before the situation escalated. Jessie answers with the three men already outside waiting to 'remember' him." → "Eva points out that Jessie had Brandon's bag ready before Marcus showed up and asks why. Jessie dodges with the three men outside asking whether Brannock was armed."
- Panel 4: "Eva says Jessie trusts Brandon. Jessie gives the exact limit of that trust: what she has seen him do. Eva calls the answer careful; Jessie says she does not know him well enough to be careless." → "Eva points out that Jessie never asked Brandon whether he was armed. Jessie gives the exact basis of her trust: she had already watched him not draw on the man throwing bottles."
- The title "Careful Answers" and the summary still fit. No change is proposed.

**Alternative.** Keep P21 as drawn, as a deliberate callback to P10 (Question 2's alternative).

## 2. Contraction pass: Brandon, Jessie and Eva, Issues 4 to 12 (Question 3)

**Rule.** This pass only contracts forms that are already in the line. No other word changes. Samuel, Raina, Ray, the Bells and the townspeople keep their formal speech. A form is left alone when it ends a sentence ("what kind of man you are", "Some days it is.", "I know who you are."), when it is a possessive "have" ("I have several ideas."), or when the contraction would read worse ("That would…" to "That'd…", "it would have" to "it'd have").

None of these pages has art, so nothing needs re-lettering. The lines compiled by this dialogue pass already use contractions where these speakers would.

### Issue 4
No candidates. The Issue 4 lines changed in this pass already use contractions.

### Issue 5
1. P02, Brandon: "They are already waiting for a man who looks like me." → "They're already waiting for a man who looks like me."
2. P02, Jessie: "You are done going first." → "You're done going first." (Keeping the full form for emphasis also works. Your call.)
3. P05, Brandon: "He should not have done that." → "He shouldn't have done that."
4. P12, Jessie: "The family does not stop existing after the houses are settled." → "The family doesn't stop existing after the houses are settled."
5. P13, Jessie: "But you want the argument finished before we leave. That is not the same thing as helping them live with the answer." → "But you want the argument finished before we leave. That's not the same thing as helping them live with the answer."
6. P14, Brandon: "I am learning a great deal about this family without becoming part of it." → "I'm learning a great deal about this family without becoming part of it."
7. P22, Eva: "I am getting better at that." → "I'm getting better at that."

### Issue 6
8. P01, Eva: "That is also useful information." → "That's also useful information."
9. P01, Brandon: "It is useful to Tomas." → "It's useful to Tomas."
10. P02, Brandon: "That is not an improvement." → "That's not an improvement."
11. P06, Brandon: "That part did not." → "That part didn't."
12. P08, Eva: "I am documenting the damage." → "I'm documenting the damage."
13. P14, Brandon: "Maybe. At least he'll know who is actually standing there." → "Maybe. At least he'll know who's actually standing there."
14. P22, Brandon: "I would consider that a gift." → "I'd consider that a gift."

### Issue 7
15. P07, Brandon: "I am learning that." → "I'm learning that."
16. P09, Jessie: "No. That is how I learned about the socks." → "No. That's how I learned about the socks."
17. P13, Brandon: "She is standing outside the circle." → "She's standing outside the circle."
18. P14, Brandon: "But choosing that the records must be kept is not the same as choosing Nessa to keep them." → "But choosing that the records must be kept isn't the same as choosing Nessa to keep them."
19. P14, Jessie: "You can divide work. You cannot vote somebody into wanting it." → "You can divide work. You can't vote somebody into wanting it."
20. P18, Jessie: "That is closer." → "That's closer."
21. P20, Jessie: "The goat is not helping your case." → "The goat isn't helping your case."

### Issue 8
22. P09, Brandon: "Those are not the same claim." → "Those aren't the same claim."
23. P12, Eva: "We finally have something that does not fit." → "We finally have something that doesn't fit."
24. P12, Brandon: "That does not make the person ours." → "That doesn't make the person ours."
25. P14, Eva: "That is a lot closer." → "That's a lot closer."
26. P18, Eva: "You are the one telling me to stop?" → "You're the one telling me to stop?"
27. P18, Brandon: "Let the stranger decide whether there is a conversation." → "Let the stranger decide whether there's a conversation."
28. P19, Eva: "That is becoming your favorite answer." → "That's becoming your favorite answer."
29. P19, Brandon: "It is useful when it is true." → "It's useful when it's true."

### Issue 9
30. P09, Eva: "He is a terrible loser." → "He's a terrible loser."
31. P11, Eva: "Maybe it is the wrong kind." → "Maybe it's the wrong kind."
32. P17, Brandon: "It was not much better earlier." → "It wasn't much better earlier."
33. P17, Jessie: "He is angry because he lost at cards before supper." → "He's angry because he lost at cards before supper."
34. P21, Jessie: "We learned Brandon hates sweet coffee, does not cheat and is awful at cards." → "We learned Brandon hates sweet coffee, doesn't cheat and is awful at cards."

### Issue 10
35. P01, Brandon: "That is called a town." → "That's called a town."
36. P08, Brandon: "That is encouraging." → "That's encouraging."
37. P09, Eva: "It is mixing the names together now." → "It's mixing the names together now."
38. P11, Eva: "You are enjoying that conclusion too much." → "You're enjoying that conclusion too much."
39. P20, Jessie: "Which means seeing the mechanism is not proof somebody is exploiting it now." → "Which means seeing the mechanism isn't proof somebody is exploiting it now."

### Issue 11
40. P02, Jessie: "That was not the entrance I wanted." → "That wasn't the entrance I wanted."
41. P02, Jessie: "I am considering driving away." → "I'm considering driving away."
42. P03, Jessie: "Do not encourage her." → "Don't encourage her."
43. P07, Jessie: "I did not know I owed everybody a ceremony." → "I didn't know I owed everybody a ceremony."
44. P09, Jessie: "That is a strange thing to hold against me." → "That's a strange thing to hold against me."
45. P13, Brandon: "If I tell you, you will start listening to Jessie for proof of it." → "If I tell you, you'll start listening to Jessie for proof of it."
46. P14, Brandon: "You can tell her why it matters. You still do not get to demand her history." → "You can tell her why it matters. You still don't get to demand her history."
47. P15, Jessie: "I am shocked." → "I'm shocked."
48. P15, Jessie: "Because staying had started becoming a life I had not chosen." → "Because staying had started becoming a life I hadn't chosen."
49. P16, Jessie: "I liked the work. I liked Rachael. Then everybody started talking about next year like I had already signed something." → "I liked the work. I liked Rachael. Then everybody started talking about next year like I'd already signed something." ("Then" is time sequence, kept under Question 5.)
50. P16, Jessie: "That is close enough for today." → "That's close enough for today."
51. P17, Eva: "Rachael thinks you leave whenever people start assuming you will stay." → "Rachael thinks you leave whenever people start assuming you'll stay."
52. P18, Eva: "That is a terrible answer." → "That's a terrible answer."
53. P18, Jessie: "It is the honest one." → "It's the honest one."
54. P18, Jessie: "I am here today because I chose to stay after yesterday. I can promise that much." → "I'm here today because I chose to stay after yesterday. I can promise that much."
55. P19, Jessie: "Packing is not leaving." → "Packing isn't leaving."

### Issue 12
56. P02, Brandon: "That is a long time to wait for the wrong man." → "That's a long time to wait for the wrong man."
57. P08, Jessie: "That is more specific than a face." → "That's more specific than a face."
58. P11, Eva: "You could not have gotten Brandon's description from her." → "You couldn't have gotten Brandon's description from her."
59. P12, Eva: "The Last Drop story had not happened yet." → "The Last Drop story hadn't happened yet."
60. P14, Eva: "That leaves room for people he knew. It does not make him Andrew." → "That leaves room for people he knew. It doesn't make him Andrew."
61. P14, Jessie: "It changes what I am willing to believe without evidence." → "It changes what I'm willing to believe without evidence."
62. P17, Brandon: "Wanting to be finished does not make you foolish." → "Wanting to be finished doesn't make you foolish."
63. P18, Brandon: "I only know that giving it to the wrong man would not keep the promise." → "I only know that giving it to the wrong man wouldn't keep the promise."
64. P19, Brandon: "That is your decision." → "That's your decision."
65. P20, Eva: "And if the person does not explain all of it, we keep going." → "And if the person doesn't explain all of it, we keep going."
66. P21, Eva: "I am done trying to rename you." → "I'm done trying to rename you."

### Left uncontracted on purpose
- Issue 4 P11, Jessie: "You make it difficult to decide what kind of man you are." (ends the sentence)
- Issue 4 P16, Jessie: "You knew what it would cost them." ("it'd" reads worse)
- Issue 5 P03, Brandon: "That would be a useful change." / Issue 8 P01, Brandon: "That would simplify several conversations." (Brandon's dry register, and "That'd" reads worse)
- Issue 5 P17, Eva: "Because it would have made the setup stronger." ("it'd have" reads worse)
- Issue 6 P13, Eva: "It would probably help."
- Issue 7 P18, Jessie: "Some days it is." / Issue 12 P21, Eva: "I know who you are." (end the sentence)
- Issue 11 P06, Jessie: "I have schedules now." / Issue 11 P13, Brandon: "I have several ideas." / Issue 12 P21, Eva: "I have another question." (possessive "have")

**Once approved:** compile into `pages_e05.json` to `pages_e12.json`. Then confirm that no panel action quotes a changed line, reassemble, and check that only these 66 lines changed.

## Questions for the publisher

1. **P21.** Approve the panel 2 and panel 4 lines above, and the matching panel-action wording, for re-lettering. Recommended: approve. Alternative: keep P21 as drawn.
2. **Contractions.** Approve the 66 lines above. Recommended: approve, including entry 2 ("You're done going first."). Alternative: approve them but keep any line you want formal. List those by number.
