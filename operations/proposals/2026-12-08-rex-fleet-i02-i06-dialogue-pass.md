# Rex Fleet Issues 2–6: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon, caption and DISPLAY line in Issues 2 to 6 (cover, editorial opening, cast, every story page, end matter and editorial close), read in the assembled output (`node tools/assemble_recipes.cjs`, units from `production/book-manifests.json`, origin/main `eb8ff256`). Callbacks checked across Issues 2 to 6 and against Issue 7.

**Release status.** None of Issues 2 to 6 is released (`production/released-links.json` has no Rex Fleet entries; Visions has only `rex-fleet/issue-01`). Issue 2 has approved release-candidate art on `release/rex-fleet-issue-02-candidate` in StarSplitterVisions. Because that art exists, I kept every Issue 2 replacement about the same length as its balloon or shorter, kept the panel action, and quote the candidate balloon where it differs (spot-checked against candidate pages 13 and 17, which are P10 and P14). Issues 3 to 6 are free on length; every entry still keeps the panel action.

**Approved punch-up.** Issues 3 to 6 were rewritten in the approved punch-up (`operations/rex-fleet-punchup/`, plan v2). Following your direction, an approved punch-up line is changed only if it has the "Then" construction or a meta joke. Every other problem I found on those pages is listed under **Held** with a suggestion, not as an entry, so you can release them one by one.

**Publisher-authored lines.** Issue 3 P09 (your eight authored lines) and Issue 3 P26 (your mixed version) are untouched. Neither has a "Then" line or a meta joke.

## Summary

| Issue | Then | Meta-joke | Unclear | Inconsistent | Entries | Held |
|---|---|---|---|---|---|---|
| I2 | 12 | 0 | 2 | 2 | 16 | 0 |
| I3 | 15 | 1 | 0 | 1 | 17 | 0 |
| I4 | 7 | 0 | 0 | 0 | 7 | 2 |
| I5 | 4 | 0 | 0 | 1 | 5 | 3 |
| I6 | 7 | 2 | 0 | 0 | 9 | 0 |
| **Total** | **45** | **3** | **2** | **4** | **54** | **5** |

Entries tagged with two reasons are counted under the first.

**How the "Then" lines were found.** I read every line, then grepped the assembled dialogue for `\bThen\b` and for "So …" openers used as the same consequent. Every spoken consequent is an entry. The replacement says the thing directly, as an order, a decision, a question or an action, in the speaker's register from `continuity-plan.md` §A2. Plain sequence ("Protest, then cut") is kept and listed under "Lines checked and kept."

**The meta jokes.** Three: Sera's "Those are different verbs" (I3 P01) and Jex and Halev's exchange about making the announcement "sound less awful" (I6 P03). The replacements are about rooms and clinics.

## Proposed changes

### Issue 2

Issue 2's dialogue is not mapped to panels in the recipe, so each entry gives the balloon's position on the page.

**Page 1 (`RF_I02_P01`)**

1. P01, balloon 11, Halev: "Then they can tell me after the ship docks." → "They can pull it after the ship docks." (then; answers Wallace's "The traders will pull their support.")

**Page 5 (`RF_I02_P05`)**

2. P05, balloon 4, Venn: "Then give me a way in before the hold loses pressure." → "How do we get in before the hold loses pressure?" (then; Venn asks the Verge captain, and the Second's answer follows naturally)

**Page 6 (`RF_I02_P06`)**

3. P06, balloon 6, Junior Rescuer: "Then you're staying aboard." → "That was your seat." (then; Naomi has just given her restraint to the caregiver)

**Page 7 (`RF_I02_P07`)**

4. P07, balloon 4, Tess: "Then it's staying here." → "It stays." (then; Tess's clipped register)

**Page 9 (`RF_I02_P09`)**

5. P09, balloon 5, Halev: "Then use the emergency band." → "And the emergency band?" (then. Halev asks; Jex's reply, "That puts the approach to three safe houses in the open," now answers a question.)

**Page 10 (`RF_I02_P10`)**

6. P10, balloon 8 (candidate panel 4), Naomi: "Then go around." → "Go around us." (then. Candidate art letters "THEN GO AROUND." Venn's "Already turning." still follows.)

**Page 11 (`RF_I02_P11`)**

7. P11, balloon 2, Billie: "Tess comes aboard Ashfang. Then I let the cargo go." → "Tess comes aboard Ashfang, and the cargo goes." (then: a bargain dressed as a consequence)
8. P11, balloon 4, Billie: "Then the spine stays where I can break it." → "Fine. The spine stays where I can break it." (then)

**Page 14 (`RF_I02_P14`)**

9. P14, balloon 4, Venn: "Separating patients from their carers will make it one." → "Separating patients from their caregivers will make it one." (inconsistent: "carers" is British. Candidate art letters "carers.")
10. P14, balloon 10, Dominion: the recipe reads "Lieutenant Erin Deka will assume command of Thunderbreak once you're safely berthed. Until then, the ship remains your responsibility." The candidate art letters "Your replacement will be sent. You retain responsibility for your ship until relieved." → **no new wording**; see Question 1. (inconsistent: art vs. recipe)
11. P14, balloon 11, Venn: "Then I'll bring her to a safe berth and hand her over intact." → "Understood. She'll be intact when I hand her over." (then. Candidate art letters "THEN I'LL BRING HER TO A SAFE BERTH AND HAND HER OVER INTACT." The new line follows either version of Dominion's balloon.)

**Page 15 (`RF_I02_P15`)**

12. P15, balloon 5, Halev: "Then we use the inner rooms only." → "Inner rooms only. Keep them together." (then; "them" is Richard's care groups from the line before)

**Page 16 (`RF_I02_P16`)**

13. P16, balloon 2, Venn: "The route kept the people alive. I should have had a way to recover more freight." → "We kept the people alive. I should have found a way to save more freight." (unclear: "the route" didn't do anything; Venn's choice did)
14. P16, balloon 6, Venn: "The replacement can recall Fleet personnel. I can't bind the Admiralty to more relief." → "Fleet personnel go home. I can't bind the Admiralty to more relief." (unclear: "the replacement" reads as a person; Naomi asked what happens when Dominion cancels the order)

**Page 17 (`RF_I02_P17`)**

15. P17, balloon 8, Halev: "Then publish the count. People need to know what remains." → "Post the count. People need to know what remains." (then)

**Page 18 (`RF_I02_P18`)**

16. P18, balloon 4, Venn: "Then the ship is yours. The refusal and the rescue are both in my log." → "She's yours, Lieutenant. The refusal and the rescue are both in my log." (then)

### Issue 3

**Page 1 (`RF_I03_P01`)**

17. P01, panel 4, Sera: "You can ask. Those are different verbs." → "You can look. I've already counted." (meta-joke. Halev said he'd "find another room"; Sera's answer is the room count, which P06 pays off with "twenty-three rooms we can heat safely.")

**Page 4 (`RF_I03_P04`)**

18. P04, panel 5, Dominion: "Then answer a hard one. The next time a damaged hull calls for help, what does a captain do?" → "Here is a hard one. The next time a damaged hull calls for help, what does a captain do?" (then)

**Page 5 (`RF_I03_P05`)**

19. P05, panel 5, Tess: "Then they'll come for them." → "They'll come looking for those." (then; Richard's "They've been coming since Tal Corvus." still follows)

**Page 8 (`RF_I03_P08`)**

20. P08, panel 5, Tali: "Then keep that promise." → "Keep that one." (then; P20's "You promised it would stay off the maps" still lands)

**Page 10 (`RF_I03_P10`)**

21. P10, panel 5, Abby: "Then don't. Run them through Naomi." → "Good. Run them through Naomi." (then; one of the brief's own examples)

**Page 12 (`RF_I03_P12`)**

22. P12, panel 4, Venn: "Then it should say what I did." → "Let it say what I did." (then)

**Page 14 (`RF_I03_P14`)**

23. P14, panel 4, Richard: "Then you won't." → "Stand beside me." (then; Paul's "I'm not sitting there." and "Read the names." still bracket it)

**Page 16 (`RF_I03_P16`)**

24. P16, panel 5, Billie: "Then everyone sees what defying us costs." → "Everyone sees what that costs." (then; Billie's few-words menace)

**Page 18 (`RF_I03_P18`)**

25. P18, panel 3, Sera: "Then we say that too." → "We say so. Out loud." (then)

**Page 19 (`RF_I03_P19`)**

26. P19, panel 4, Halev: "Then my order's wrong. Let them through. Write down that I corrected it." → "I got it wrong. Let them through. Write down that I corrected it." (then)

**Page 20 (`RF_I03_P20`)**

27. P20, panel 4, Tali: "Then I warn the families and tell you when. This time I'm writing the invoice." → "I warn the families first and tell you when. This time I'm writing the invoice." (then)

**Page 21 (`RF_I03_P21`)**

28. P21, panel 4, Tali: "Then stop spending it on me." → "Stop wasting it on me." (then)

**Page 22 (`RF_I03_P22`)**

29. P22, panel 3, Billie: "Then make it count." → "Stop talking and move." (then; answers Pike's "We're losing our window.")

**Page 25 (`RF_I03_P25`)**

30. P25, panel 3, Dominion: "Then your suspension stands." → "Your suspension stands, Commodore." (then; keeps the echo in panel 4, Venn's "My suspension stands.")

**Page 28 (`RF_I03_P28`)**

31. P28, panel 5, Venn: "Then the Admiralty can put my reasons beside its decision." → "File my reasons with it." (then; Venn's restraint)

**Page 30 (`RF_I03_P30`)**

32. P30, panel 4, Naomi: "Then come back with something Auric can actually use." → "Bring back something Auric can actually use." (then)

**Cast (`RF_I03_CAST`)**

33. Wallace speaks on P06 but is not on the cast page. → Add "BRENT WALLACE" under THE VERGE, after "CHRIS HALEV." (inconsistent)

### Issue 4

**Page 5 (`RF_I04_P05`)**

34. P05, panel 2, Dominion: "Then we understand each other." → "We agree on that much." (then; Deka's "On the route, yes." still answers it)

**Page 8 (`RF_I04_P08`)**

35. P08, panel 3, Naomi: "Then when it arrives we can have this argument with warm people." → "When it docks, you can have this argument with warm people." (then)

**Page 12 (`RF_I04_P12`)**

36. P12, panel 2, Crewmate: "Then the last one's ours." → "We'll test the last one." (then; turns Pike's own "I tested the cake" back on him, and "The last slice is ceremonial" still follows)

**Page 14 (`RF_I04_P14`)**

37. P14, panel 2, Deka: "Then we'll put Thunderbreak between them. It won't be a fast turn." → "Thunderbreak goes between them. It won't be a fast turn." (then)

**Page 18 (`RF_I04_P18`)**

38. P18, panel 3, Pike: "Then turn. Drop the camera feed." → "Turn us. Drop the camera feed." (then)

**Page 22 (`RF_I04_P22`)**

39. P22, panel 4, Naomi: "Good. Then everybody gets to complain about something tomorrow." → "Good. They can complain with everyone else tomorrow." (then; "they" is Tess's radiators)

**Page 25 (`RF_I04_P25`)**

40. P25, panel 3, Billie: "Then it ends." → "Let it." (then; answers the Emissary's "Your fuel ends if you refuse." See callback C3.)

### Issue 5

**Page 2 (`RF_I05_P02`)**

41. P02, panel 3, Halev: "Then feed tonight. Nobody counts that freighter until it docks." → "Open it all tonight. Nobody counts that freighter until it docks." (then)

**Page 5 (`RF_I05_P05`)**

42. P05, panel 2, Naomi: "Then the corrections go out too." → "Send the corrections with it." (then)

**Page 6 (`RF_I05_P06`)**

43. P06, panel 1, Billie: "Then we don't fight there." → "Nobody said fight." (then; the panel 2 target, a freighter, explains what she does mean)

**Page 8 (`RF_I05_P08`)**

44. P08, panel 2, Billie: "Then stay on her. Leave her drive alone." → "Come around again. Leave her drive alone." (then)

**Editorial opening (`RF_I05_EDITOR_OPEN`)**

45. Caption 6: "The Fleet formed a blockade." → "The Fleet formed a screen." (inconsistent: in Issue 4 Thunderbreak screens the civilians, P04 "Third-window screen orders," and the blockade is the Shard and Triarch side's)

### Issue 6

**Page 1 (`RF_I06_P01`)**

46. P01, panel 1, Trade Mask: "The manifests. Inspection access. Then the grain moves." → "The manifests and inspection access, or the grain stays." (then: a demand dressed as a sequence)
47. P01, panel 2, Trade Mask: "Then they can learn whose signature we're waiting for." → "Tell them whose signature we're waiting for." (then; the Triarch's clinical menace)

**Page 3 (`RF_I06_P03`)**

48. P03, panel 1, Jex: "Want a minute to make that sound less awful?" → "Want me to tell the clinics?" (meta-joke: about how Halev's order sounds)
49. P03, panel 1, Halev: "No. I'll start with the part that's true." → "No. I'll tell them myself." (meta-joke, follows entry 48; Halev takes the cost on himself, his register)

**Page 4 (`RF_I06_P04`)**

50. P04, panel 1, Deka: "Then track the hulls." → "Hulls don't go dark. Track those." (then; Deka's procedural deadpan)

**Page 6 (`RF_I06_P06`)**

51. P06, panel 2, Raid Mask: "Then your command is forfeit." → "Surrender your command." (then; Tess's "Gravefire leaves with me." now refuses an order)

**Page 7 (`RF_I06_P07`)**

52. P07, panel 2, Tess: "Then ask them. Don't order them." → "Ask them, Abby. Don't order them." (then)

**Page 11 (`RF_I06_P11`)**

53. P11, panel 4, Trade Mask: "Then use the ships we still command. Close the approach." → "Send the ships we still command. Close the approach." (then)

**Page 14 (`RF_I06_P14`)**

54. P14, panel 2, Billie: "Then don't start one." → "Nobody's starting one." (then)

## Held: approved punch-up lines with problems other than "Then" or meta

Not proposed as changes. Each needs your release from the punch-up approval.

- **H1. I4 P29, panel 3, Fear Mask:** "End the public sequence before them." Suggest "Cut the broadcast before the rescues." (unclear: "them" has no clear antecedent; the Emissary's reply, "People will think the convoy was abandoned," shows the mask means the rescues)
- **H2. I4 P30, panel 2, Mother:** "My husband's terrible biscuits." Suggest "My husband's terrible cookies." (inconsistent: "biscuits" in a tin is British; to an American reader a biscuit is bread. Naomi's "Are they still terrible?" still follows.)
- **H3. I5 P02, panel 2, Crew:** "Tonight. Not tomorrow." (answering Halev's "What's in the hall?") Suggest "Enough for tonight. Not tomorrow." (unclear)
- **H4. I5 P03, panel 3, Halev:** "He'll want paying." Suggest "He'll want to be paid." (inconsistent: "want paying" is British)
- **H5. I5 P21, panel 3, Fear Mask:** "Find the couriers. Give Trade the cargo lanes they depend on." Suggest "Find the couriers. Trade takes the lanes they depend on." (unclear: "give Trade the lanes" reads as a gift to the Trade mask)

## Lines checked and kept

- **Plain sequence, kept:** I3 P05 Richard, "Protest, then cut. Protest, then cut."; I3 P06 Wallace, "For a night. Then the shipments stop." (time, not a deduction); I4 P19 Deka, "Record it accurately. Then help me bring them back." (two tasks in order).
- **Not meta, kept:** I4 P01–P02 teapot, saucepan, rolls and jam (the punch-up's household comedy); I4 P11 Billie's customs-office story (the boots are drawn as crates in panel 3); I4 P23 Selene, "I don't prefer facts, Admiral. I enter them. Both."; I6 P15 Deka, "Good. Awkward suits it." (about the report, not about a word).
- **Publisher's lines:** I3 P09 and I3 P26, all balloons.
- I4 P30 Mother's "Ask me in the morning, love." is approved and works as American speech too.

## Optional: temporal captions

These captions narrate time with "Then." They are not entries. Change them only if you want the word gone everywhere.

- `RF_I02_EDITOR_ENDMATTER`: "Venn risks her career to save the passengers, then refuses…" (mid-sentence; fine as is)
- `RF_I04_EDITOR_OPEN`: "Then the heat went out." / "Then Richard Secundo found the records." Possible: "The heat went out." / "Richard Secundo found the records."
- `RF_I04_EDITOR_CLOSE`: "Then the crowd reaches his door." Possible: "Until the crowd reaches his door."
- `RF_I06_EDITOR_OPEN`: "Then hungry people came looking for him." Possible: "Until hungry people came looking for him."
- `RF_I06_EDITOR_ENDMATTER` teaser: "Then the survey crew sees a second ship where no ship can be." Possible: "Until the survey crew sees a second ship where no ship can be."
- `RF_I06_EDITOR_CLOSE`: "Then a survey ship sees itself." Possible: "Until a survey ship sees itself."

## Callbacks checked

- **C1. I2 P14 → P18.** Entry 11 ("She'll be intact when I hand her over") is paid off by entry 16 ("She's yours, Lieutenant…") when Deka takes the bridge.
- **C2. I3 P08 → P20.** Tali's "Keep that one." (entry 20) still sets up "You promised it would stay off the maps."
- **C3. I4 P25 → I10 P16.** Billie's "Let it." (entry 40) is when she loses her fuel. The I7–I12 file uses it in I10 P16 ("They cut our fuel already."), so the two should be approved together.
- **C4. I3 P25.** Dominion's "Your suspension stands" and Venn's "My suspension stands" stay an echo.
- **C5. I6 P07 → P12.** Tess's "Ask them, Abby. Don't order them." is what Abby does on P12 ("Decide which order you'll carry.") and still matches I12 P03 ("They can refuse me too.").
- **C6. I5 opening ↔ I4.** Entry 45 matches I4's screen orders.
- **Against Issue 7.** I7's opening recap ("Seven Shard captains opened the lane without firing.") and P04 are unaffected by any change here. I searched I7 for "suspension," "promise," "chair," "fuel," "screen" and "blockade"; only "blockade" appears, in the I7 recap for the Triarch's blockade, which is consistent with entry 45.

## Questions for the publisher

1. **I2 P14, Dominion's last balloon (entry 10).** The candidate art letters "Your replacement will be sent. You retain responsibility for your ship until relieved." The recipe names Deka. Recommended: keep the candidate art's wording and change the recipe to match, since the art is approved and P18 introduces Deka by name on the bridge anyway. Alternative: re-letter the candidate page with the recipe line, which names Deka one page earlier.
2. **Held items H1 to H5.** Recommended: release all five; each is a one-phrase fix and keeps the punch-up's intent. Alternative: keep the approved punch-up exactly and drop them.
3. **Dominion and Selene on cast pages.** Dominion speaks in I4, I6 and I7 and Selene in I4, but neither is on those cast pages (the I2 and I3 cast pages do list Dominion). Recommended: leave them off, since the cast pages list the issue's principal players and both appear only on screens or at a console. Alternative: add them under THE FLEET wherever they speak.
4. **Write-back once approved.** Recommended: compile I2 and I3 into `pages_i02.json` and `pages_i03.json`, I4 to I6 into the files that currently carry their dialogue (the encoded `pages_i04`–`pages_i06` and, for I4, the `issue_04_*` overlays, after checking which one wins in assembly), and the I3 cast and I5 caption into `editorial_pages.json`. Re-letter the I2 candidate pages that change (P01, P05–P07, P09–P11, P14–P18).
