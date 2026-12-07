# Backyard Rockets Issues 1–8: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon and caption in the eight Backyard Rockets book manifests (`production/book-manifests.json`, `backyard-rockets::backyard-rockets-s1-e01` to `-e08`): covers, editorial pages, story pages and documentary pages. Each issue was assembled with `tools/assemble_recipes.cjs` and read line by line, with the panel plans read wherever a line's sense depended on the art or staging.
**Released canon:** Issues 1 and 2 are released (`production/released-links.json`; `sites/visions/public/images/pages/backyard-rockets/issue-01/` and `issue-02/`). Their recipes already carry the released lettering (#610, #611), so the recipe and the art agree for every balloon below. I checked each Issue 1–2 page with an entry against the released image. Issues 3–8 are unreleased and follow the canon decisions in #614.
**Constraint for Issues 1–2:** The art is fixed. Every replacement keeps the panel's action and is about the same length as the balloon it replaces, or shorter.
**Not duplicated:** The Issue 1–2 editorial pages are covered by `2026-12-07-backyard-rockets-i01-i02-editorials.md`. This file proposes no change to `BR_S1E01_EDITOR_CLOSE`, `BR_S1E02_EDITOR_OPEN` or `BR_S1E02_EDITOR_CLOSE`. The only Issue 1–2 editorial line it touches is an optional temporal caption in `BR_S1E01_EDITOR_OPEN`, which that proposal does not change.

## Summary

| Issue | then | meta-joke | unclear | inconsistent | Total |
|---|---|---|---|---|---|
| 1 (released) | 1 | 4 | 2 | 0 | 7 |
| 2 (released) | 3 | 4 | 4 | 0 | 11 |
| 3 | 6 | 0 | 2 | 0 | 8 |
| 4 | 6 | 0 | 0 | 2 | 8 |
| 5 | 6 | 1 | 0 | 0 | 7 |
| 6 | 3 | 0 | 2 | 0 | 5 |
| 7 | 4 | 0 | 2 | 0 | 6 |
| 8 | 0 | 0 | 0 | 0 | 0 |
| **Total** | **29** | **9** | **12** | **2** | **52** |

Entries tagged with two reasons are counted under the first one.

**How the "Then" lines were handled.** I found every spoken "then" in the eight issues (33 lines, plus one editorial caption). 29 are consequent lines ("Then mark both and pack it.", "Then don't.", "Then what did?"), and each one has an entry with a new line. The new lines are a decision, a question, an action, or a plain statement in the speaker's voice. None of them just drops the word. Four spoken lines use "then" for plain sequence in time, and I left them alone; they are listed under "Lines checked and kept." One editorial caption that narrates time is in the optional list.

**How the meta jokes were found.** I flagged any balloon where a character comments on a sentence, a word, a question's form, how something "sounds," or whether a line was "poetic" or "sentimental." All nine are in Issues 1, 2 and 5. Issues 3–8 were already cleaned of this kind of joke in August ("Tighten Backyard Rockets dialogue and remove meta/filler exchanges"), and I found none left in their dialogue. One panel direction in Issue 3 still has one; see D1.

**Issue 8.** I read all 25 units and found nothing to change.

## Proposed changes, by issue and page

Each entry gives the unit, panel and speaker, then **current → proposed**, then the reason. For Issues 3–8 the recipes do not tie each line to a panel, so the panel is taken from the panel plan's staging.

### Issue 1 (released; art is fixed)

**Page 5 (`BR_S1E01_R2_P05`, released page-006)**

1. P05, panel 7, Milo: "You did ask an open-ended question." → "You did ask." (meta-joke: comments on how Lucia's question was phrased. The new line keeps the dry beat after "That is a better answer than I expected.")

**Page 7 (`BR_S1E01_R2_P07`, released page-008)**

2. P07, panel 4, Milo: "That was almost poetic." → "You've thought about that." (meta-joke)
3. P07, panel 5, Arvin: "Orbital mechanics can be poetic. Do not tell anyone I said that." → "Every time we launch. Do not tell anyone." (meta-joke; keeps Arvin's private soft spot, which is the point of the panel)

**Page 8 (`BR_S1E01_R2_P08`, released page-009)**

4. P08, panel 3, Milo: "That sounds reassuring." → "So why do it?" (meta-joke: how the line "sounds." The question sets up Arvin's answer in panel 4.)

**Page 9 (`BR_S1E01_R2_P09`, released page-010)**

5. P09, panel 7, Lucia: "They expose what we are actually protecting. Then we build a better plan around that." → "They expose what we are actually protecting. We build the next plan around that." (then)

**Page 15 (`BR_S1E01_R2_P15`, released page-016)**

6. P15, panel 5, Milo: "You answered before I finished." → "You didn't even think about it." (unclear: Milo had finished; his answer was "The spare regulator.")
7. P15, panel 5, Arvin: "I know. That is why I answered before you finished." → "I know. I did not need to." (unclear: a loop that only echoes the line before it. The balloon's tail points at Lucia; see Question 3.)

### Issue 2 (released; art is fixed)

**Page 6 (`BR_S1E02_R2_P06`, released page-029)**

8. P06, panel 3, Milo: "Because sometimes he says it differently." → "Because sometimes I hear what the numbers miss." (meta-joke: about how something is said. Also unclear: Arvin asked Milo what the metal says, so "he" has no clear referent.)
9. P06, panel 5, Milo: "That is usually the part that matters." → "That is usually the part that breaks." (meta-joke, goes with entry 8. Lucia's "And that matters?" in panel 4 still leads into it.)

**Page 7 (`BR_S1E02_R2_P07`, released page-030)**

10. P07, panel 2, Milo: "Then Coyote gets a read-only node." → "Give Coyote a read-only node." (then. Lucia's "That was fast." still follows. "Read-only" stays, because P22 calls back to it: "Read-only, like they asked.")

**Page 8 (`BR_S1E02_R2_P08`, released page-031)**

11. P08, panel 2, Lucia: "That sounded sentimental." → "I mean that part." (meta-joke: Lucia grading her own line)
12. P08, panel 3, Arvin: "It was sentimental. The geometry simply supports it." → "So do I. The geometry simply supports it." (meta-joke, goes with entry 11. Milo's "You two make everything worse when you agree." in panel 4 now lands on an actual agreement.)

**Page 9 (`BR_S1E02_R2_P09`, released page-032)**

13. P09, panel 5, Arvin: "Then the people are the fixed point. The vehicle is only how home moves." → "The people stay the fixed point. The vehicle is only how home moves." (then)

**Page 18 (`BR_S1E02_R2_P18`, released page-041)**

14. P18, panel 2, Arvin: "And what is yours protecting?" → "And what is your fear protecting?" (unclear: "yours" has no antecedent on the page. The new line picks up Lucia's P13 line, "Find out what the anger is protecting.")
15. P18, panel 4, Arvin: "Time is not an emotion, but I understand why losing it scares you." → "Time cannot be repaired. I understand why losing it scares you." (unclear, goes with entry 14. Lucia's "You have clearly never managed a schedule." in panel 5 still answers it.)

**Page 19 (`BR_S1E02_R2_P19`, released page-042)**

16. P19, panel 2, Lucia: "What would you put in it?" → "What does it carry first?" (unclear: "it" and "windows" read as a pun on "launch window," and nothing on the page explains them)
17. P19, panel 3, Milo: "Windows." → "Water." (unclear, goes with entry 16)
18. P19, panel 4, Arvin: "Windows, then. Good ones." → "Water first. Always." (then; also unclear. This repeats Lucia's priority from P18, "The payload opens their purifiers first," so Milo's "See? He can be taught." now has something to point at.)

### Issue 3: Public Sky

**`BR_S1E03_PS_A01_SC01`**

19. Panel 2, Arvin: "And then you need more tank to hold it. More structure to hold the tank. It eats itself." → "More fuel needs more tank. More tank needs more structure. It eats itself." (then)

**`BR_S1E03_PS_A01_SC02`**

20. Panel 4, Milo: "Then put both on the sheet." → "So count both. Put them on the sheet." (then. The panel plan has Milo "name the need to count both harms.")

**`BR_S1E03_PS_A01_SC05`**

21. Panel 4, Cyrus: "Don't invent anything. The board gave us a real one." → "Don't fake an emergency. We already have a real one." (unclear: "a real one" has no noun, and the emergency comes from Tetherwell's own records, not from the board)

**`BR_S1E03_PS_A02_SC01`**

22. Panel 5, Arvin: "Then I guess we're driving toward Cyrus." → "Forty miles it is. Toward Cyrus." (then)

**`BR_S1E03_PS_A02_SC04`**

23. Panel 4, Arvin: "Then mark both and pack it." → "Mark both. We check the seat before we fly." (then; also unclear. Milo has just said the seat matters, so packing without a plan for it contradicts him. The new line is the "one remaining condition that still requires verification later" from the panel plan.)

**`BR_S1E03_PS_A03_SC01`**

24. Panel 4, Arvin: "Then less is what they get." → "They get what they asked for." (then. See D1 for this panel's direction.)

**`BR_S1E03_PS_A03_SC02`**

25. Panel 4, Lucia: "Regret it later. Route opens in forty." → "Save the look. Route opens in forty." (unclear: since #614 the panel is a raised eyebrow and a deadpan look, not a joke, so "Regret it later" answers nothing)

**`BR_S1E03_PS_A03_SC03`**

26. Panel 3, Cyrus: "Then seize it after they're clear." → "After they're clear. Not before." (then)

### Issue 4: The Trip Point

**`BR_S1E04_A01_SC02`**

27. Panel 3, Lucia: "Then what did?" → "So what failed?" (then)

**`BR_S1E04_A01_SC04`**

28. Panel 3, Rhonda: "Then tell us how much is safe and what happens if we go past it. We'll make the call." → "That's our call. Tell us how much is safe and what happens past it." (then)

**`BR_S1E04_A01_SC05`**

29. Panel 5, Lucia: "Then window's gone. Roll it back." → "That's the window. Roll it back." (then)

**`BR_S1E04_A02_SC02`**

30. Panel 3, Lucia: "Then keep one emergency credential. Log it every time." → "We keep one emergency credential and log every use." (then. Rhonda's "And when your emergency wrecks my well?" still follows.)

**`BR_S1E04_A02_SC03`**

31. Panel 2, Rhonda: "This one's backwards." → "This one's backward." (inconsistent: Milo's reply is "I wired it backward." "Backward" is the American form.)

**`BR_S1E04_DOC_TG04`**

32. Narration, Tetherwell Narrator: "The Launch-Shop calls it liberation." → "Launch-Shop calls it liberation." (inconsistent: every other recipe, editorial and caption uses the name without "The")

**`BR_S1E04_A03_SC02`**

33. Panel 3, Lucia: "Then they're doing their job. Watch the part that's working." → "The wells are doing their job. Watch the part that's working." (then)

**`BR_S1E04_A03_SC03`**

34. Panel 4, Rhonda: "Then don't. Shut it down. We'll truck what we've got." → "No. Shut it down. We'll truck what we've got." (then)

### Issue 5: Reserve Margin

**`BR_S1E05_EDITOR_OPEN`**

35. Caption 1: "Reserve sounds like abundance." → "Reserve feels like abundance." (meta-joke: a comment on how the word sounds. Caption 2, "It is usually the opposite.", still follows.)

**`BR_S1E05_A01_SC03`**

36. Panel 4, Arvin: "Then I like ugly." → "I'll take ugly." (then)

**`BR_S1E05_A01_SC04`**

37. Panel 3, Rhonda: "Then don't put a why on the board." → "The board gets the drop, not a guess." (then. It fits the panel, where Arvin has just struck the two guesses, and it leads into Lucia's "I'll post the source notes with the reading.")

**`BR_S1E05_A01_SC05`**

38. Panel 3, Clinic Attendant: "Then we miss tomorrow's sterilizer fill." → "Fifteen means we miss tomorrow's sterilizer fill." (then)

**`BR_S1E05_A02_SC03`**

39. Panel 2, Rhonda: "Then you took four thousand from somewhere. Find it." → "Four thousand came from somewhere. Find it." (then)
40. Panel 3, Rhonda: "Then at least they're looking at the real number." → "Good. They'll be looking at the real number." (then)

**`BR_S1E05_A03_SC02`**

41. Panel 3, Board Counsel: "Then give me evidence the board can act on." → "Find me something the board can act on." (then)

### Issue 6: Ground Loop

**`BR_S1E06_A01_SC01`**

42. Panel 3, Arvin: "Then fix the handoff." → "Can you fix the handoff?" (then. Rhonda's "Already am." now answers a question, which matches panel 4, where she fixes it before anyone suggests it.)

**`BR_S1E06_A01_SC02`**

43. Panel 3, Arvin: "Then maybe it's not the boxes." → "Or it's not the boxes." (then. Milo's "Pump starter?" still follows.)

**`BR_S1E06_A01_SC05`**

44. Panel 3, Arvin: "Also all the stuff keeping people from drowning." → "We take the governor. Nothing else." (unclear: it restates Lucia's "live flood control" in plain words as a gag, and "Also" adds nothing. The new line states the job; Milo's "Governor housing is in the retired gallery." follows.)

**`BR_S1E06_A02_SC03`**

45. Panel 3, Arvin: "Then she needs to see the valve without calling us." → "Can she see the valve without calling us?" (then. Milo's "Mechanical flag." answers it.)

**`BR_S1E06_A02_SC05`**

46. Panel 5, Arvin: "It keeps the local limit alive." → "Good. Cut off, it still holds a limit." (unclear: "it" could be the plug, the path or the node. The new line says what panel 5 shows: the isolated node holding its stricter limit.)

### Issue 7: Ablative Armor

**`BR_S1E07_A01_SC05`**

47. Panel 4, Lucia: "Then we spread out anything only you can do." → "Fine. Teach someone else anything only you can do." (then)

**`BR_S1E07_A03_SC01`**

48. Panel 2, Cyrus: "I have evidence for Rhonda." → "I have evidence on Rhonda." (unclear: "for Rhonda" reads as evidence in her favor)
49. Panel 3, Board Counsel: "Then use the opening." → "That's your opening. Use it." (then)

**`BR_S1E07_A03_SC05`**

50. Panel 4, Arvin: "Twelve minutes to close the shield." → "Twelve minutes." (unclear: it repeats Milo's question word for word)
51. Panel 4, Lucia: "Then we move in twelve." → "We roll in twelve." (then)

**`BR_S1E07_A03_SC06`**

52. Panel 2, Lucia: "Then what are you leaving behind?" → "What comes off to make room?" (then. Arvin's "Truck's full." still follows.)

## Panel directions with the same problems (not lettered)

These lines are staging, not dialogue, so they are not counted above. They should change with the entries they belong to.

- **D1.** `BR_S1E03_PS_A03_SC01`, panelPlan[3]: "Milo needles him for having had twelve hours to edit the line" is a writing joke in the direction. Proposed: "Milo grins sideways at him, releasing the day's tension." The rest of the panel stays.
- **D2.** `BR_S1E01_R2_P15` and `BR_S1E02_R2_P19` have no panelPlan. If entries 6–7 and 16–18 are approved, only the lettering changes.

## Optional list: captions that narrate time

These are not entries. Change them only if you want every "Then" gone.

- `BR_S1E01_EDITOR_OPEN`, caption 8: "Then something changed." → optional "Something changed." The 2026-12-07 editorials proposal lists this page under "Checked, no change," so this is the only line on the page in question.

## Lines checked and kept

**Spoken "then" that only means sequence in time (left alone, per the brief):**
- I1 P03, Arvin: "I see what it survived, then I ask what it can become."
- I1 P08, Arvin: "I decided the people waiting for that signal were worth the risk. Then I asked all of you to decide for yourselves." (It tells what he did first and what he did next.)
- I2 P20, Cyrus: "Visible, first. Then predictable."
- I8 A02_SC04, Arvin: "Fix the drag. Then show me we still have control margin." (Two steps, in order.)

**Kept on purpose (not language jokes):**
- I1 P10, Lucia: "That is a more interesting question." She is reacting to the idea that Cyrus gets tired, not to the wording, and it sets up Cyrus's own "What would I have done at their age?" on P11.
- I1 P13, Lucia: "That answer is exactly why I keep writing it down." The released art shows her writing in a notebook, so the line describes an action.
- I1 P03, "biography" / "another chapter" / "Same hobby. Different ending." This is a metaphor about salvaged parts, not a comment on language.
- I1 P20 and I2 P02 open with a technical question from Milo that nobody answers ("Will that uneven bead open up…", "If conductivity keeps falling…"). The art answers both: Milo is re-welding the bead, and the conductivity gauge closes P02. Re-lettering them is not worth it.
- I2 P05, Milo: "You answered that very fast." It is about how fast Lucia answered, not about wording.
- I2 P16, Lucia: "For us to become legible." This is Lucia's word for being readable to Cyrus. It is a plot point, and I4 A03_SC04 pays it off ("Stop putting Arvin at the center of every model").
- I3 A03_SC04, Lucia: "Can we fly without knowing which?" It repeats Arvin's A02_SC04 question on purpose: the crew faces the same kind of unknown twice. With entry 23 the first time ends in a check and the second ends in "We can. I hate it."
- I8 A03_SC06: Milo answers "Anybody slept?" with the seal analysis. The non-answer is the joke, and Lucia's "Milo sleeps first." lands on it.
- Profanity, Cyrus's clipped orders and the documentary narration were read and left as they are.

## Callbacks checked

Across the batch, and into the next issue in each case:

- **"Repeatable"**: I1 P18 ("Next time we make it repeatable.") → I2 P23 ("Repeatable."). Untouched.
- **"Read-only"**: I2 P07 → I2 P22. Entry 10 keeps "read-only."
- **"What … is protecting"**: I1 P06, I1 P09, I2 P13 → I2 P18. Entries 5 and 14 keep the motif; entry 14 now points back to P13 directly.
- **Purifiers first**: I2 P18 → I2 P19 (entries 16–18) → I3's "Purifier only" (A03_SC01). Consistent.
- **Seat and mount**: I3 A02_SC04 (entry 23) → I3 A03_SC04 ("the mount's shaking it"). Consistent: the seat gets checked, and the mount stays an open question.
- **Tile numbers**: I7 A03_SC05 "Tile one ninety-one" → I8 A01_SC01 "Tile one ninety-eight". Untouched.
- **Guidance kicked a fix**: I5 A03_SC06 → I8 A03_SC03. Untouched.
- **The master override and Arvin's token**: I4 A01_SC02 ("Pull mine." / "Start there.") → I6 A03_SC04 ("Try my credential." / "Credential rejected.") → I6 editorial close. Entry 27 does not change it.
- **Twelve-minute shield**: I7 A03_SC05 (entries 50–51) → I7 editorial close ("one route"). Consistent.
- No changed line is quoted or echoed in a later issue. I searched every Issue 1–8 unit for the key words of each changed line ("poetic," "sentimental," "fixed point," "windows," "open-ended," "reassuring," "says it differently," "evidence for," "spread out," "flood control," "witness path").

## Questions for the publisher

1. **The `sourceAuthoredDialogue` flag in Issues 4–8.** Most Issue 4–8 pages carry `sourceAuthoredDialogue: true`. The history shows the flag arrived with the 2026-08-22 "Enhance Backyard Rockets Issues 4-8" rewrite ("validate the fully authored eight-issue sequence"), so I read it as "this page has written dialogue, not an outline." I did not read it as "the publisher wrote these lines." No recipe, test or note names any Backyard Rockets line as yours.
   - **Recommended:** treat entries 27–52 as ordinary entries.
   - **Alternative:** if you wrote any of the Issue 4–8 lines yourself, tell me which. I will move those entries here as suggestions and leave the lines as they are.
2. **Arvin's and Lucia's voices across the season.** In released Issues 1–2, Arvin and Lucia almost never use contractions ("I will," "That is," "do not"). In Issues 3–8 they use them freely ("That's not the same thing," "Don't touch it"). My Issue 1–2 replacements keep the released formal voice, and my Issue 3–8 replacements keep the later voice.
   - **Recommended:** leave it. The later issues are field shorthand under pressure, and the change reads as the crew getting comfortable.
   - **Alternative:** a separate pass that gives Arvin the formal voice in Issues 3–8. That would touch many lines that have nothing else wrong with them.
3. **I1 P15, the balloon near Lucia.** The released balloon that becomes "I know. I did not need to." (entry 7) sits beside Lucia with its tail toward her. The #610 write-back kept Arvin as the speaker because of the sense.
   - **Recommended:** keep Arvin as the speaker and move the tail when the page is re-lettered.
   - **Alternative:** give the balloon to Lucia as "I know. He did not need to.", which fits where it is drawn.
4. **Write-back once approved.**
   - **Recommended:** re-letter the eleven Issue 1–2 pages that have entries. Then compile the approved lines into `encoded/scenes_e01_oxidizer_gap_rebuilt`, `scenes_e02_copper_lattice_rebuilt`, the six Issue 3–8 encoded scene files, `editorial_e05_open.json` (entry 35), and D1, in one PR. I would assemble every touched unit before and after and confirm that nothing else changed.
   - **Alternative:** compile Issues 3–8 now, and hold Issues 1–2 until the re-lettered pages exist, so the recipe never runs ahead of the released art.
