# Vikings 2026! Issues 1 to 6: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon and caption in Issues 1 to 6, using the units in `production/book-manifests.json` (`VIK_S1I01_P01`–`P18`, `VIK_S1E02_P01`–`P23`, `VIK_S1E03_P01`–`P21`, `VIK_S1E04_P01`–`P27`, `VIK_S1E05_P01`–`P24`, `VIK_S1E06_P01`–`P27`). I assembled each issue with `tools/assemble_recipes.cjs` from origin/main and read every line of the output. For panel order and staging I checked the panel plans.
**Model:** `operations/proposals/2026-12-07-azure-reach-i01-dialogue-pass.md`.
**Companion file:** `operations/proposals/2026-12-08-vikings-2026-i07-i12-dialogue-pass.md`.

## Release state and constraints

- **Issue 1 is released** (`production/released-links.json`, 18 pages; `sites/visions/public/images/pages/vikings-2026/issue-01/`). The writing and lettering credit on the closing page is the publisher's. I read the released art for the lines I quote, and it matches the recipe. Every Issue 1 line is publisher-authored released canon, so **this file has no Issue 1 entries**. The Issue 1 lines worth a look are under Questions 1 and 2.
- **Issue 4 was just regenerated.** Its lettering fixes are already queued (`operations/qa/2026-12-07-new-approvals-b.md`: P06 tail, P15 SFX, P19 line; local regenerations on P11 and P16). I treat every Issue 4 change as a re-letter. Each replacement is the same length as the balloon or shorter, and the panel action does not change. One entry (13) falls on P19, which already has a queued lettering fix. The two fixes should go to the letterer together.
- **Issues 2, 3, 5 and 6 are unreleased.** Length is freer there. No entry changes panel action unless the entry says so.
- **Publisher-decided lines are not touched:** I1 P07 "Take me to your jarl." (Q14, 2026-12-07); the I2 P04 lettering write-back and the I2 P20 order (2026-11-29); I3 P13 "The merchant had no use for it." (2026-11-30); and I4 P19 "in the first place" (Q1, 2026-12-07). No Vikings recipe carries a provenance or protection marker per line, and `tools/test_prompt_assembly.cjs` has no Vikings protected beats.

## Summary

| Issue | then | meta-joke | unclear | inconsistent | Total |
|---|---|---|---|---|---|
| I1 (released) | 0 | 0 | 0 | 0 | 0 (see Questions 1–2) |
| I2 | 10 | 0 | 4 | 1 | 15 |
| I3 | 6 | 0 | 5 | 1 | 12 |
| I4 (re-letter) | 4 | 0 | 0 | 1 | 5 |
| I5 | 4 | 1 | 1 | 0 | 6 |
| I6 | 9 | 2 | 3 | 3 | 17 |
| **Total** | **33** | **3** | **13** | **6** | **55** |

Entries tagged with two reasons are counted under the first one.

**How the "Then" lines were found.** I grepped every balloon for `\bthen\b` and then read every line by hand to judge each hit. Each consequent "Then ..." line has its own entry. Mid-line uses that are plain time sequence stay as written ("Rent first. Then debt."). Every replacement says something new: a decision, a question, an action or a plain statement in the character's voice. None of them simply drops the word.

## Proposed changes, by issue and page

### Issue 2: Landfall Bushwick (unreleased)

1. P03, panel 4, Carrie: "We're going to keep the list at fire." → "Let's keep the list to fires." (unclear)
2. P05, panel 4, Bjorn: "Then why does water climb five floors when Astrid turns that metal?" → "Who carries water up five floors when Astrid turns that metal?" (then; the panel plan has him asking where the source is and who moves it)
3. P06, panel 2, Bjorn: "Your department prepares for hunger by making it measurable." → "Your department counted the crackers. Not the people." (inconsistent: a polished maxim, which Bjorn's dialogue pattern rules out)
4. P07, panel 5, Bjorn: "Then I owe you that." → "I will repay it. All of it." (then)
5. P07, panel 5, Carrie: "You can owe me dinner by not starting a monetary theory before we eat it." → "Pay me back by letting us eat first." (unclear: "owe me dinner by not starting" doesn't follow)
6. P08, panel 4, Carrie: "Then nobody improve the situation while I look at it." → "Hands off while I look at it." (then)
7. P09, panel 3, Bjorn: "Then it is a second road from the room." → "We counted it already. Our second way out." (then; calls back to his P03 plan to "leave by the rear iron")
8. P09, panel 4, Second Male Kin: "Then the snare was badly placed." → "I put the snare in the wrong place." (then)
9. P10, panel 3, Astrid: "For trouble." → "For the trouble." (unclear)
10. P13, panel 4, Gunnar: "Then we should know what he gave us." → "Let us look at what he gave us." (then; leads into Carrie's "we record what needs fixing")
11. P14, panel 2, Bjorn: "Not knowing what the water in the wall is." → "And not knowing what the water in the wall is?" (unclear: it is a question but is lettered as a statement; Carrie's reply answers a question)
12. P14, panel 5, Bjorn: "Then they need a reason to take the room." → "They will need a reason to take the room." (then; Carrie's "A real one." still follows)
13. P16, panel 5, Bjorn: "Then tonight the key belongs to the room." → "Tonight the key stays with the room." (then; now matches P22 "The key stays with the room." and I4 P03 "Keep the key with the room.")
14. P18, panel 5, Bjorn: "Then the city remembers both sides." → "Good. Now the city has our side too." (then; Carrie's "It remembers what gets documented." still follows)
15. P19, panel 5, Bjorn: "Then record that too." → "Put that in the record too." (then)

### Issue 3: Territory (unreleased)

16. P05, panel 3, Gunnar: "Does the glass tell you where north is?" → "How does the glass know?" (unclear: Silas has just shown him north on the phone; "That's as much as I know." now answers)
17. P06, panel 2, Bjorn: "Then later." → "Try again tonight." (then; P21 "Last night, Gunnar found north.")
18. P08, panel 4, Bjorn: "Then we will use something else." → "We will find something else." (then; sets up P10 "And we find iron that belongs to us.")
19. P09, panel 2, Carrie: "Then why are we doing this today?" → "Why today?" (then)
20. P09, panel 4, Bjorn: "Because winter does not wait until you are cold to begin preparing." → "Because winter does not wait for us to be ready." (unclear: as written, winter is the one preparing)
21. P09, Bjorn line L04 (entry 20) is tagged Panel 4 but is listed before Gunnar's Panel 3 line. → Move L04 to **Panel 2**, the Carrie/Bjorn two-shot, where it answers her question. (inconsistent: panel order; no wording change beyond entry 20)
22. P10, panel 2, Silas: "Then that is what the recording will show." → "Good. My video shows that too." (then)
23. P10, panel 3, Carrie: "The placement can be endangered without anyone burning." → "You don't need a fire to lose the room." (unclear; also stiff for Carrie)
24. P10, panel 4, Gunnar: "Then the building's metal stays here." → "We leave the building's metal alone." (then)
25. P11, panel 2, Sal: "That depends why." → "Depends. What for?" (unclear)
26. P11, panel 4, Sal: "I already regret being specific." → "You didn't get it from me." (unclear: doesn't answer "You gave it to us."; the new line also explains why Bjorn keeps Sal's name out on P13 and P15)
27. P12, panel 2, Bjorn: "Then we wait." → "Hold the fire until it turns." (then; the wind is blowing toward the building, and smoke would bring another complaint)

### Issue 4: The Iron Worm (regenerated; re-letter rules)

28. P09, panel 4, Bjorn: "Then he trusts the crowd." → "He sings on trust." (then; shorter)
29. P10, panel 2, DTI Floor Supervisor: "Then you're halfway to somewhere else." → "Now you're halfway to the wrong place." (then; same length)
30. P14, panel 5, Carrie: "Then we go around the side." → "Follow them." (then; Gunnar has just pointed at the people going around; shorter)
31. **REJECTED by the publisher 2026-12-08: the line is authored; Bjorn knew Astrid when she was young (Vikings lived in tight communities). Keep the current line.** P19, panel 6, Bjorn: "Ha! This I recognize. When Astrid was young I—" → "Ha! I said that on every long voyage—" (inconsistent: implies Bjorn raised Astrid, which is not canon. The Kin are three adults, and I12 rests on five independent adults. Shorter. "Anyway, I respect this." still follows. See Question 4.) **Same page as the queued P19 "in the first place" fix; letter both together.**
32. P22, panel 2, Bjorn: "Then the room is that way." → "Our room is near it." (then; shorter; Gunnar's "I know one thing that is here." still follows)

### Issue 5: The Neighborhood (unreleased)

33. P07, panel 4, Coffee Vendor: "Yeah." → "You come every morning." (unclear: "Yeah." answers "How do you know my name?" with nothing; P08 "You have been there six times." still follows)
34. P08, panel 4, Bjorn: "You have a weak word for many things." → "He did not have to remember me." (meta-joke; Gunnar's "Coffee is binding now?" still follows)
35. P10, panel 4, Sal: "Then we're good." → "Cash works." (then)
36. P14, panel 3, Bjorn: "Then why?" → "Why give him more?" (then; Gunnar is carving a token for Sal, whom he has already paid)
37. P18, panel 5, First Male Kin: "Then why give it numbers?" → "Why does it show numbers at all?" (then)
38. P21, panel 4, Astrid: "Then give this one back." → "I can take this one back." (then; the neighbor's "I didn't say that." still follows)

### Issue 6: The Tally of Dishonor (unreleased)

39. P03, panel 1, Bjorn: "Then we get the account today." → "Where is this bank?" (then; Gunnar's "I remember the glass place." now answers)
40. P03, panel 4, Carrie: "Good. Then at least one of us is awake." → "Good. Somebody was paying attention." (then)
41. P05, panel 2, Kevin: "Was he born in eight seventy-nine?" → "Nineteen eighty-seven?" (unclear: Carrie's "Not nineteen eighty-seven" corrects a year nobody has said; now Kevin assumes the typo)
42. P05, panel 3, Kevin: "I was hoping the first read was a typo." → "I was hoping that was a typo." (unclear, follows from entry 41)
43. P06, panel 3, Gunnar: "Different word." → "Not false. Just not seen." (meta-joke)
44. P06, panel 4, Carrie: "Important different word." → "And here, seen is everything." (meta-joke)
45. P06, panel 4, Bjorn: "Then teach the bank to trust this one." → "Take this one to the man above you." (then; leads into Carrie's "Manager.")
46. P08, panel 4, Carrie: "Then don't. Owe me fifty. After rent and food." → "It's not alms. Owe me fifty. After rent and food." (then; answers "I do not take alms.")
47. P09, panel 6, Bjorn: "Then your promise is what spends." → "We spend your promise. Not silver." (then; calls back to the silver on P07)
48. P14, panel 5, Bjorn: "One, then." → "One. Choose well." (then)
49. P17, panel 3, Carrie: "Because then I can rob you." → "So I can't rob you." (then; Bjorn's "You would not." still answers)
50. P23: Bjorn's "You wrote everything down." and Gunnar's "So we don't have to remember all of it." are tagged Panel 4 but are listed before the three Panel 3 lines. → Move both to **Panel 1**, where Gunnar rewrites the tally. (inconsistent: panel order)
51. P23, panel 3, Second Male Kin: "Remaining changes." → "What is left changes." (unclear; he is pointing at the REMAINING line)
52. P23, panel 4, Gunnar: "Then we change the numbers." → "We cross them out and write new ones." (then; Bjorn's "And everyone sees." still follows)
53. P24, panel 2, Carrie: "You are eating." → "Eating isn't staying." (inconsistent: the panel 2 plan has Carrie insisting that eating and staying are different, but the recipe gives that point to Astrid)
54. P24, panel 2, Astrid: "That is not the same as staying." → "Eat first." (inconsistent, follows from entry 53)
55. P26, panel 4, Bjorn: "Then the list survives until tomorrow." → "Put bread on the list." (then; answers Astrid's "Tomorrow we need bread.")
56. P16, panel 5: **No change** to "Look at that. Budget." / "Tally." See Question 5.

Entry 56 is a decision, not a change, and is not counted in the table.

### Lines checked and kept

These are plain time sequence or situational jokes, not causality or language jokes: I2 P11 "You have found the philosophical weakness of the smoke alarm."; I2 P21 "For tonight."; I3 P04 Silas's "keeping my eye on you" runner; I3 P13/P15 "The merchant had no use for it." (publisher line; its repeat is a deliberate callback); I4 P08 "So everyone is responsible for remembering for himself."; I4 P18 the horses; I5 P06 "That's how enemies start."; I6 P11 "Rent first. Then debt." and P26 "Rent. Food. Then me." (time sequence); I6 P13 "See? Accountant." / "What is accountant?" (a vocabulary gap, not a comment on wording); I6 P24 "Work will still exist after toast."

## Optional list: captions that narrate time

No caption in Issues 1 to 6 starts with or turns on "Then." The recap captions that narrate time ("The first night is over." I3 P02; "Last night, Gunnar found north." I3 P21 and I4 P02; "This morning, Carrie needs one stamp across town." I4 P02) read well and need no change.

## Callbacks checked

I checked each changed line against every Vikings recipe, Issues 2 to 12, by key term.

- **"The key stays with the room":** I2 P16 (entry 13), I2 P22, I4 P03, I10 P16, I12 P26/P27. Entry 13 makes the first instance match the others.
- **"Last night, Gunnar found north":** I3 P21 and I4 P02, identical on purpose. Entry 17 keeps "tonight," which matches.
- **Sal's "Then we're good.":** I5 P10 (entry 35) and I9 P15. Both are changed (the I9 change is in the companion file), so the shared phrase does not survive in either.
- **"I respect this.":** I4 P19 ("Anyway, I respect this.") and the I5 P10 panel 5 Gunnar caption "He did not ask questions. I respect this." Entry 31 leaves the I4 balloon in place, so the echo holds.
- **"Machine lied":** I5 P18, P20, P23 and I10 P20. Entry 37 doesn't touch the runner.
- **"Separate ledger":** I6 P18 and P20. Unchanged.
- **Into Issue 7:** I6 P27 "Where does it store yesterday?" sets up I7. Entry 3 of the companion file (I7 P03) aligns Gunnar's line with it.

## Questions for the publisher

1. **I1 released lines.** All of them are yours, so I made no entries. Two read oddly on a fresh pass: P13 Bjorn "That mud of your mark smells bad." and P04 Bjorn "And it is land still." Recommended: keep both as released; they read as Bjorn's old-world voice. Alternative: re-letter P13 as "Your mark-mud stinks." (shorter) and P04 as "Land. Real land." I won't touch either without your word.
2. **I1 P15 "Well, alright then." and P11 "But first.... There's paperwork to do."** The released art matches the recipe. "Then" here is an idiom, not a causal line. Recommended: keep "Well, alright then." as your line. For American spelling, re-letter only "alright" → "all right", and fix the four-dot ellipsis on P11 to "But first... there's paperwork to do." Alternative: leave both pages as released.
3. **Carrie's formal register in I2–I3** ("It is a lease violation," "Do not give me today's problem before breakfast"). Her dialogue pattern calls for fast, contracted New York speech. I only changed the lines that also had another problem (entry 23). Recommended: leave the rest; her formality reads as on-the-record caseworker speech in the early issues. Alternative: I draft a contraction pass on Carrie for I2–I3.
4. **ANSWERED 2026-12-08: keep the line. Bjorn knew Astrid when she was young; nothing more (no shared household).** **I4 P19 "When Astrid was young I—".** It hints that Bjorn raised Astrid, and that fact is in no canon file. Recommended: entry 31 removes the hint. Alternative: keep it and record a Bjorn–Astrid history in `characters.json`. That would be new canon, and I12's "five adults, not one household hierarchy" would then need care.
5. **I6 P16 "Budget." / "Tally."** Bjorn swaps Carrie's word for his own. The panel plan calls for it, and it names the issue. It is a correction of a word, though not a joke about language. Recommended: keep it, as it is the title beat. Alternative: Carrie "Look at that. You're under." / Bjorn "Tally holds."
6. **Write-back once approved.** Recommended: compile the approved lines into `pages_i02.json`, `pages_i03_territory.json`, `pages_i05_neighborhood.json` and `pages_i06_tally_of_dishonor.json`, along with the matching panel-plan paraphrases. Send the five Issue 4 lines to the image system with the queued P06/P15/P19 fixes, and write them into `pages_i04_iron_worm.json` in the same change. Alternative: hold Issue 4 until the queued fixes land, then re-letter in a second pass.
