# Echoes of a Forgotten War Issues 1–8: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon, message and caption in all eight issues (`EFW_S1E01_*` to `EFW_S1E08_*`: story pages and the opening and closing editorial pages; about 740 lines of dialogue and caption in the assembled recipes). Covers were read; they carry only trade dress. Assembled with `tools/assemble_recipes.cjs` from the units in `production/book-manifests.json`.
**Release status:** No Echoes issue is released (`production/released-links.json` has no Echoes entries, and the Visions site has no Echoes pages). **Issue 1 has approved, unreleased draft art for S02–S21 and the closing teaser**, and Issue 2 has approved art for S02. I spot-checked I1 S17: it is lettered exactly from the recipe, which matches the 2026-12-07 check-in note that the approved I1 art is lettered from the dialogue list. Every Issue 1 entry on an approved page keeps the panel action and is about the same length or shorter, so those pages can be re-lettered (Question 1). I1 S01 has no approved art.

## Summary

| Kind | I1 | I2 | I3 | I4 | I5 | I6 | I7 | I8 | Total |
|---|---|---|---|---|---|---|---|---|---|
| "Then" causality lines | 8 | 6 | 3 | 3 | 2 | 4 | 7 | 5 | **38** |
| Meta jokes about writing or language | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | **1** |
| Lines that don't make sense | 0 | 1 | 4 | 1 | 2 | 1 | 2 | 3 | **14** |
| Inconsistencies | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 2 | **7** |
| **Entries** | **9** | **7** | **9** | **5** | **5** | **6** | **9** | **10** | **60** |

Entries tagged with two reasons are counted under the first one.

**The "Then" count.** The series has 40 lines that begin with "Then." This proposal replaces 38. The other two are time sequence: one spoken line and one caption (see "Lines checked and kept" and the optional caption list). No line was fixed by just deleting the word, and I didn't swap "Then" for "So."

**Orphaned lines.** Several of the unclear entries are not writing problems in the original scenes. They are answers whose questions were cut in earlier passes: the 2026-12-07 decision that the dialogue list is the lettering (#606) removed panel-only exchanges in I3, and the October cleanups removed captions from two teasers. Entries 21–23, 25, 30 and 60 repair those.

**Meta jokes.** Only one: Theo's "That sounded like Atlas." (I3 S07). The series has a deliberate thread in which Rae challenges what the powerful call people and decisions (I6 S13, I7 S12, I8 S10–S11). Those lines are about the war, not about language, and I kept them; see Question 2.

**Publisher-authored lines.** None found. No Echoes unit carries a provenance mark, and the protected story beats in `tools/test_prompt_assembly.cjs` cover other series.

## Proposed changes, by issue and page

### Issue 1 (approved draft art on S02–S21; lengths kept)

**S01 (`EFW_S1E01_S01`; no approved art)**
1. Panel 2, Theo: "Then I was wrong about the depth." → "It's deeper than I figured." (then; Vark's "You don't know the depth." still answers it)

**S08 (`EFW_S1E01_S08`)**
2. Panel 2, Rae: "Then why is the place missing from the old index?" → "Why does the old index skip that site?" (then)

**S11 (`EFW_S1E01_S11`)**
3. Panel 4, Theo: "Then why can I remember him?" → "How can I remember him?" (then; Adrian's "I don't know. I won't pretend I do." still answers it)

**S12 (`EFW_S1E01_S12`)**
4. Panel 4, Vark: "Then we'll make sure nobody's down there when they do." → "Let them. Nobody'll be down there when they do." (then)

**S13 (`EFW_S1E01_S13`)**
5. Panel 4, Rae: "Then let someone else see it." → "Show it to someone outside Zenith." (then; Caelum's "Not with their names attached." still answers it)

**S15 (`EFW_S1E01_S15`)**
6. Panel 3, Rae: "Then don't tell them where I went." → "You won't know where I went." (then; she protects him as well as herself, which fits the "familiar colleagues" staging)

**S17 (`EFW_S1E01_S17`)**
7. Panel 2, the lettering cue in the panel plan reads `I: "We'll need eyes on it at first light."` → `Inspector: "We'll need eyes on it at first light."` (inconsistent: a stray one-letter speaker label in the recipe. The dialogue list already says INSPECTOR, and the approved art has no labels, so the art is unaffected.)
8. Panel 5, Theo: "Then this isn't over." → "And we'll still be here." (then)

**S20 (`EFW_S1E01_S20`)**
9. Panel 4, Theo: "Then that's where I'm going." → "I'm going to Nuxis." (then; the teaser's "At Nuxis, their stories will collide." picks it up)

### Issue 2

**Opening editorial (`EFW_S1E02_EDITOR_OPEN`)**
10. Caption 6: "Starbreaker was real. REDLIN PROTOCOL had returned to the archive. The broken sky was real." → **cut the caption.** (unclear: captions 3–5 have just said all three things, and caption 7 picks up from caption 5)

**S01 (`EFW_S1E02_S01`)**
11. Panel 3, Theo: "Then why don't we remember the same people?" → "We don't even remember the same people." (then)

**S03 (`EFW_S1E02_S03`)**
12. Panel 4, Redlin: "Then help us empty them." → "We don't have to. Help us empty them." (then)

**S04 (`EFW_S1E02_S04`)**
13. Panel 4, Redlin: "Then I've put them where I can't reach them." → "I'll have sent them there myself." (then and unclear: he is accepting that, if his hold fails, he sent this family onto the bridge)

**S10 (`EFW_S1E02_S10`)**
14. Panel 3, Redlin: "Then look at her when you do it." → "Don't look away when you do it." (then)

**S12 (`EFW_S1E02_S12`)**
15. Panel 1, Starbreaker: "Then hold it." → "Hold the road!" (then; he is answering Redlin's "Don't." as he acts, and Redlin's "I'm trying." still follows)

**S15 (`EFW_S1E02_S15`)**
16. Panel 5, Rae: "Then there's somewhere we can check." → "And Vael-Tor's still there." (then; leads straight into S16, "What survived at Vael-Tor?")

### Issue 3

**S01 (`EFW_S1E03_S01`)**
17. Panel 4, Adrian: "Then don't go there." → "Rae. Leave it." (then; Rae's "That hasn't worked for either of us yet." still answers it)

**S04 (`EFW_S1E03_S04`)**
18. Panel 6, Adrian: "Then help them. Leave the history alone." → "Go help them. The history can wait." (then)

**S06 (`EFW_S1E03_S06`)**
19. Panel 1, Atlas: "Then we save that one too." → "We'll hold that one when we get there." (then; Starbreaker's "That's not an answer." and Atlas's "I don't have another one." still follow)

**S07 (`EFW_S1E03_S07`)**
20. Panel 5, Theo: "That sounded like Atlas." → "Atlas would have done that." (meta-joke: comments on how her line sounds. Rae's "Don't do that." and the S14 callback "I said don't do that." still work.)

**S08 (`EFW_S1E03_S08`)**: the three lines below repair an exchange whose middle was cut. As it stands, Adrian answers "What's under us?" with "Enough." and then "It was, once.," which answers nothing, and Theo's "A city?" has no prompt.
21. Panel 2, Adrian: "Enough." → "Something older than the city." (unclear)
22. Panel 3, Adrian: "It was, once." → "It isn't a foundation." (unclear; matches panel 3, where the stone is "too regular for any cellar")
23. Panel 4, Theo: "A city?" → "What is it?" (unclear; Adrian's "A warship." now answers it)

**S09 (`EFW_S1E03_S09`)**
24. Panel 4, Rae: "They're people, Adrian. Stop talking about them like wreckage." → "They're people. Not wreckage. Keep that gate open." (inconsistent: Adrian is under the city with Theo on S08 and S10. The voice on the field speaker is an unnamed authority, and its "easier option" is never lettered.)

**S13 (`EFW_S1E03_S13`)**
25. Panel 3, Adrian: "You won't think that for long." → "You're relieved. That won't last." (unclear: Theo's relief is silent, so "that" points at nothing)

### Issue 4

**S01 (`EFW_S1E04_S01`)**
26. Panel 3, Adrian: "Then we should leave." → "We're leaving. Now." (then; Rae's "You knew we'd say that." and his "I hoped you wouldn't." still follow)

**S03 (`EFW_S1E04_S03`)**
27. Panel 5, Arbiter: "Until one of us decides someone else can't." → "Until one of us decides someone else has to go." (unclear: "can't" leaves the verb for the reader to supply. The empty chair is still the image.)

**S06 (`EFW_S1E04_S06`)**
28. Panel 6, Atlas: "Then we keep the transports moving." → "Keep them moving. All of them." (then)

**S12 (`EFW_S1E04_S12`)**
29. Panel 2, Atlas: "Then what do you call this?" → "Whose is this?" (then; Arbiter's one-word answer, "Mine.," now answers the question exactly)

**Closing teaser (`EFW_S1E04_EDITOR_CLOSE`)**
30. Caption 1: "There is a worse one." → "There is a worse question:" (inconsistent: the original teaser set this up with "Until now, Theo and Rae have been asking the safest question: / What happened? / That question is over." Those captions were cut, so "one" has no antecedent. "What did I do?" follows.)

### Issue 5

**S01 (`EFW_S1E05_S01`)**
31. Panel 2, Theo: "No. You don't get to say that and make it true." → "No. You don't get to tell us we're the same people and make it true." (unclear: Adrian's claim is not lettered on this page, and Rae's "Same people for how long?" depends on it)

**S08 (`EFW_S1E05_S08`)**
32. Panel 4, Afterlight: "Then give me the hour." → "I'll take it." (then)

**S11 (`EFW_S1E05_S11`)**
33. Panel 3, Theo: "No. I mean I remember writing it like that." → "And I remember writing it like that." (unclear: "No. I mean" corrects a misunderstanding nobody voiced)

**S15 (`EFW_S1E05_S15`)**
34. Panel 4, Rae: "Arbiter asked me something too." → "Arbiter asked me something else." (inconsistent: on S05–S06 we see Arbiter's question and Rae's lettered answer, "Especially that part." This recollection is a different, unseen question, and her S16 "Neither do I." still follows.)

**S16 (`EFW_S1E05_S16`)**
35. Panel 1, Adrian: "Then don't rush it." → "Give it time." (then; Rae's "You don't get to ask us not to remember anymore." still answers it)

### Issue 6

**S02 (`EFW_S1E06_S02`)**
36. Panel 3, Flux: "Then they're improving." → "They're getting good at it." (then; also clearer: they've been waiting since breakfast)

**S05 (`EFW_S1E06_S05`)**
37. Panel 1, Flux: "Then stop asking me to make the decision feel safer." → "Neither have I. Stop asking me to make the decision feel safer." (then; answers Mero's "I haven't slept in months." from S04)

**S06 (`EFW_S1E06_S06`)**
38. Panel 3, Theo: "Then why does everything call us ancient?" → "That sign upstairs calls my bag ancient." (then; panel 3 has him pointing up toward the museum, and S01 ended on Adrian telling him not to read the sign)
39. Panel 3, Theo: "And it made one up?" → "So somebody made one up?" (unclear: "it" has no referent)

**S08 (`EFW_S1E06_S08`)**
40. Panel 2, message from Caelum: "Zenith pulled three more returning records this morning. I sent the titles before someone else decides what they mean." → "Zenith pulled three more returning records this morning. I'm sending the titles before someone else decides what they mean." (inconsistent: the tenses clash)

**S09 (`EFW_S1E06_S09`)**
41. Panel 4, Flux: "Then maybe I'll finally be surprised." → "Good. I'd like to be surprised." (then)

### Issue 7

**S02 (`EFW_S1E07_S02`)**
42. Panel 2, Arbiter: "Of what?" → "Lose to what?" (unclear: "Of what?" doesn't follow "Neo-Vectra is the first city we lose.")
43. Panel 4, Arbiter: "Or because you keep checking until you find it." → "Or you keep checking until you find it." (unclear: "Or because" answers a "because" nobody said)

**S04 (`EFW_S1E07_S04`)**
44. Panel 3, Atlas: "Then help me save both." → "I'm saving both." (then; Oryon's "We don't have enough ships for both." still answers it)
45. Panel 4, Mero: "Then find me a third option instead of announcing there isn't one." → "Find me a third option. Stop announcing there isn't one." (then)

**S05 (`EFW_S1E07_S05`)**
46. Panel 5, Woman: "Then look at me." → "Look at me. Not at that." (then; panel 5 has him forcing his eyes from the symbol back to her)
47. Panel 7, Rae: "Then give me something we can do." → "Being afraid isn't a plan. Give me something we can do." (then; answers Adrian's "This is what I was afraid of.")

**S11 (`EFW_S1E07_S11`)**
48. Panel 4, Theo: "Then what did we fix?" → "Did we fix anything?" (then)

**S12 (`EFW_S1E07_S12`)**
49. Panel 4, Rae: "Then say both." → "Read the names with the sectors." (then; panel 4 has her tapping the list of names)

**S14 (`EFW_S1E07_S14`)**
50. Panel 4, Arbiter: "Then write that." → "Put that in the record." (then; Rae's "I will." still answers it, and entry 56 keeps the I8 callback)

### Issue 8

**S01 (`EFW_S1E08_S01`)**
51. Panel 4, Rae: "Neither did I yesterday." → "Neither did I. I asked for those fences." (unclear: Adrian's "You stopped." needs to know what she stopped. This points to I7 S15, where the official says "Your team requested site separation.")

**S03 (`EFW_S1E08_S03`)**
52. Panel 1, Kyn: "Children wake up screaming in rooms where nothing is happening." → "People mourn friends they never met." (inconsistent: Kyn's last line on S02 is "Children wake from battles they cannot see.," so this repeats it on the next page. The new line matches panel 3, the name returning.)
53. Panel 4, Oryon: "Then we stop it before it reaches another city." → "It has to stop before it reaches another city." (then; Arbiter's "We've been saying that for years." still follows)

**S05 (`EFW_S1E08_S05`)**
54. Panel 3, Atlas: "Then we stop doing it." → "We could stop breaking it." (then; Starbreaker's "And wait for the next one to hit?" still follows)

**S06 (`EFW_S1E08_S06`)**
55. Panel 4, Kyn: "There isn't a clean one. Stop waiting for it." → "There's no clean choice. Stop waiting for one." (unclear: "one" has no antecedent after Arbiter's line)

**S11 (`EFW_S1E08_S11`)**
56. Panel 4, Rae: "Then write that too." → "Put that in the record too." (then; keeps the callback to I7 S14, entry 50)

**S15 (`EFW_S1E08_S15`)**
57. Panel 6, Theo: "Then let me do this." → "You agree. Let me do this." (then; Rae's "No." still lands)

**S17 (`EFW_S1E08_S17`)**
58. Panel 6, Rae: "Then we stop the war." → "We stop it ourselves. Nobody erases anything." (then)
59. Panel 6, Adrian: "That's not the same thing." → "Stopping it isn't preventing it." (unclear: "the same thing" as what?)

**Closing editorial (`EFW_S1E08_EDITOR_CLOSE`)**
60. Caption 1: "Now the universe has started answering him." → "Theo kept digging without knowing why. Now the universe has started answering him." (inconsistent: the caption before it, "Eight issues ago, Echoes began with a man who could not explain why he kept digging.," was cut in commit `37ef3f19`, so "him" has no antecedent. See Question 3.)

## Optional list: temporal captions

These narrate time. They are not entries; change them only if you want.
- `EFW_S1E08_EDITOR_OPEN`, caption 5: "Then she asked Adrian the question that mattered:" Optional: "And she asked Adrian the question that mattered:"

## Lines checked and kept

- **Plain time sequence:** I7 S14 Rae "South gate. Then river housing." (an order of evacuation).
- **The naming-the-cost thread (Question 2):** I5 S07 "You let me call it someone else's history."; I6 S13 "About what we called the people inside it."; I7 S12 "You mean the people we haven't reached." / "I mean both."; I8 S10 "I disagree with calling it mercy."; I8 S11 "What should I call it?" / "What it is. We're taking something from everyone because we couldn't stop." These are about how the war's decision-makers describe people and the Reset, and they carry Rae's arc into the Core-Forge.
- **In-world memory, not language jokes:** I6 S14 "No. That's not what it was called." / "What did you call it?" (the transit worker's recovered memory); I6 S01 "Don't read the sign."
- **Deliberate echoes:** "Don't do that." (I3 S07, I3 S14, I5 S10 Afterlight); "You know what happens if I do." (I1 S05, I5 S02); "Flux left." (I7 S06, twice); Adrian's "I carried messages. I opened doors." (I8 S12) beside Theo's "I carried messages." (I5 S13).

## Callbacks checked

Echoes ends at Issue 8, so the next-issue check is within the batch. I searched all eight issues (dialogue, captions, panel plans and direction) for the key terms of each changed line.
- Entry 9 ("I'm going to Nuxis.") matches the I1 teaser and the I2 archive scenes.
- Entry 16 leads into I2 S16, "What survived at Vael-Tor?"
- Entries 21–23 keep "A warship." on I3 S08, which I3 S10 ("It didn't move the ship.") and S12 depend on.
- Entry 20 keeps both "Don't do that." callbacks in I3.
- Entry 29 makes Arbiter's "Mine." an exact answer. I5 S05 replays that composition without the dialogue, so nothing else changes.
- Entry 30 still leads into the I5 opening ("This time, Theo and Rae know to look for themselves.") and I5 S16's "what did I choose?"
- Entry 38 follows from I6 S01, where Adrian says "Don't read the sign."
- Entries 50 and 56 keep the "record" callback between Arbiter in I7 and Rae in I8.
- Entry 51 matches I7 S15, where the official says "Your team requested site separation."
- Entry 60 keeps the season's opening image of Theo at the drill (I1 S01).

## Questions for the publisher

1. **Issue 1 approved art.** Entries 2–9 change eight balloons on seven approved pages (S08, S11, S12, S13, S15, S17, S20). Entry 7 is recipe-only. **Recommended:** re-letter those seven pages; each replacement is the same length or shorter and keeps the panel action. Alternative: keep Issue 1's approved art as it is, apply only entries 1 and 7 there, and start the pass at Issue 2.
2. **Rae's naming-the-cost thread (I6 S13, I7 S12, I8 S10–S11).** Several lines turn on what something is called ("calling it mercy," "What should I call it?"). **Recommended:** keep them. They are about the war's decisions, not jokes about language, and they build to Rae's "Nobody chooses for everyone again." Alternative: WR drafts versions that keep the argument but drop the word "call," for example I8 S10 "I disagree with calling it mercy." → "It isn't mercy." and I8 S11 "What should I call it?" → "What is it?"
3. **The Issue 8 closing editorial.** **Recommended:** entry 60, which restores the antecedent in one caption. Alternative: restore the cut caption as it was ("Eight issues ago, Echoes began with a man who could not explain why he kept digging."), or simply drop "him": "Now the universe has started answering."

**Write-back note.** Once lines are approved, they must be compiled into `scenes_e01.json` to `scenes_e08.json` in both places they appear: the dialogue list and the panel-plan text that quotes the same lines (the "Exact lettering placed in this panel" cues in I1–I2, and the quoted lines in the I3–I8 panel plans). If the two disagree, the assembler gives the artist two versions of the line.
