# Low Tide Chapters 1–7: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon, caption and lettered display line in the seven Low Tide book manifests (`production/book-manifests.json`, `low-tide::low-tide-c01` to `-c07`): covers, editorial openers and closers, and all story pages. Each chapter was assembled with `tools/assemble_recipes.cjs` and read line by line. I read the panel plans wherever a line's sense depended on the staging.
**Release state:** No Low Tide chapter is released (`production/released-links.json`; nothing under `sites/visions/public/images/pages/`). **Chapter 1's final art is arriving now, so I treated it as fixed art that will need re-lettering:** every Chapter 1 replacement keeps the panel action and is about the same length as the balloon it replaces, or shorter. Chapters 2–7 are unreleased. Their lengths are freer, but every replacement still keeps the panel action.
**Provenance:** No Low Tide line is marked as publisher-authored or protected. The recipes carry `dialogueSource: "Low Tide creative writing pass"` and `source` labels only. The one lock in the package, the naming lock in `show.json` ("The place deliberately carries different names at different social layers"), is respected: no entry changes what anyone calls the place.

## Summary

| Chapter | then | meta-joke | unclear | inconsistent | Total |
|---|---|---|---|---|---|
| 1 (art arriving; fixed) | 1 | 4 | 0 | 0 | 5 |
| 2 | 2 | 2 | 1 | 0 | 5 |
| 3 | 0 | 3 | 1 | 0 | 4 |
| 4 | 3 | 1 | 1 | 0 | 5 |
| 5 | 1 | 2 | 1 | 0 | 4 |
| 6 | 1 | 1 | 2 | 2 | 6 |
| 7 | 1 | 2 | 0 | 0 | 3 |
| **Total** | **9** | **15** | **6** | **2** | **32** |

Entries tagged with two reasons are counted under the first one.

**How the "Then" lines were handled.** Across the seven chapters there are 12 spoken "then" lines, three editorial captions that start with "Then," and one editorial caption that asks "Then what?" Nine are consequent lines ("Then stay.", "Then stop thinking.", "Then why didn't you say knew?"), and each one has an entry with a new line. Four spoken lines mean plain sequence in time ("Ten. Then we move.", "Five. Then we leave…", "By then they're in it.", Ryan's "Then the water changed."). I left them alone. Three captions that narrate time are in the optional list.

**How the meta jokes were found.** I flagged any balloon or caption where someone comments on a sentence, a word, spelling, how something "sounds," a definition ("Define functional"), comedy "material," or editing. Chris is written as the group's mythmaker (`characters.json`: "Material, stories, names, language"), so I separated two kinds of line. Lines where Chris records, names or retells things are plot, and his arc depends on them, so I kept them. Lines that are jokes about wording itself are cut. That line between the two is Question 1.

## Proposed changes, by chapter and page

Each entry gives the unit, panel and speaker, then **current → proposed**, then the reason. Low Tide recipes do not tie each line to a panel, so the panel is taken from the panel plan's staging.

### Chapter 1: The Flats (final art arriving; re-letter at the same length or shorter)

**`LT_C01_P03`**

1. Panel 4, caption 1: "On bad days, the job meant exactly what it said." → "On bad days, that click mattered." (meta-joke: a comment on the wording of the system's prompt. The new caption describes panel 4, where Matt clicks the confirmation. Caption 2, "Tonight was not a bad day.", still follows.)

**`LT_C01_P07`**

2. Panel 2, Kevin: "You spelled tourniquet three different ways." → "You put the tourniquet on the dummy's neck." (meta-joke: spelling. Justin's "Hostile grading." still answers it, and Kevin still says it without looking up.)

**`LT_C01_P08`**

3. Panel 4, Justin: "Strong argument." → "So stay." (meta-joke: grading Chris's argument as rhetoric. Chris's "Yeah, I know. That's not helping me." answers the new line directly. The panel plan quotes the old line ("after 'Strong argument'"), so that note changes too.)

**`LT_C01_P18`**

4. Panel 5, Ryan: "He'll live. Then we'll never hear the end of it." → "He'll live. And brag about it forever." (then)

**`LT_C01_P24`**

5. Panel 1, caption 2: "From here, the name stopped sounding like a joke." → "From here, it stopped looking like a joke." (meta-joke: how a name "sounds." The new caption is about what they see on the splash page. Caption 1 still names Tide Town.)

### Chapter 2: The Dead Mall

**`LT_C02_P01`**

6. Panel 3, Justin: "Very persuasive." → "Boring." (meta-joke: grading Ryan's one-word answer. In panel 4 Justin is still looking right, so he is unconvinced.)

**`LT_C02_P02`**

7. Panel 4, Matt: "Then we don't stand around." → "Keep walking." (then. Panel 4 has Matt waving them through "like a crossing guard.")

**`LT_C02_P04`**

8. Panel 2, Chris: "I had better material planned." → "I was promised ghosts." (meta-joke: comedy "material." It keeps his comic disappointment at finding people, and Justin's "You sound disappointed." still sets it up.)
9. Panel 4, Nicole: "Then stop thinking." → "Perfect. Don't." (then. Nicole's dry voice, answering Justin's "That looks safe if you don't think about it.")

**`LT_C02_P14`**

10. Panel 5, Chris: "A personality, apparently." → "Something to do with my hands." (unclear: it doesn't answer "You needed something?" The new line goes with panel 5, where Chris holds the phone up hunting for a signal.)

### Chapter 3: No Signal

**`LT_C03_P20`**

11. Panel 3, Nicole: "You're polishing it already." → "You're already making it bigger." (meta-joke)
12. Panel 3, Chris: "I'm editing for pace." → "I'm making it better." (meta-joke: an editing joke. Nicole's "Chris." and Chris's "Probably." still close the page; "Probably" now admits he will make it bigger. Panel 2's direction, "Chris is already smiling at the phrasing," should read "smiling at the story.")

**`LT_C03_P23`**

13. Panel 3, Chris: "That is a deeply unhelpful sentence." → "Thanks, Kevin. Very calming." (meta-joke)

**`LT_C03_P25`**

14. Panel 4, Ryan: "It's tide being temporarily absent." → "It's seabed." (unclear: a definition joke that slows the page's warning. It sits between "No." and "It's underwater half the day." Panel 4's direction quotes the old line and changes with it.)

### Chapter 4: Between Runs

**`LT_C04_P09`**

15. Panel 3, Ryan: "That's the part you keep guessing." → "You're guessing it's the same." (unclear: "the part" has no clear referent. The new line answers Matt's "Same thing tonight.")

**`LT_C04_P16`**

16. Panel 4, Ryan: "Then make one you know." → "Make one you can back up." (then)

**`LT_C04_P18`**

17. Panel 2, Coworker: "Then stay." → "So why leave?" (then. Matt's "I have something after." now answers the question.)

**`LT_C04_P20`**

18. Panel 3, Matt: "Then we take east cut." → "East cut it is." (then. Panel 3: "Matt leans in and listens this time.")

**`LT_C04_P24`**

19. Panel 3, Chris: "That sounds almost healthy." → "Careful. That's almost healthy." (meta-joke: how it "sounds." Nicole's "Don't ruin it." still follows.)

### Chapter 5: Return Tide

**`LT_C05_P02`**

20. Panel 2, Chris: "Define functional." → "You've never been functional at nine." (meta-joke: a definition gag)
21. Panel 4, Matt: "Then we don't push it." → "Noted. Nobody pushes it." (then. It answers Kevin's "I'm serious about the wind." in Matt's short, practical voice.)

**`LT_C05_P06`**

22. Panel 3, Chris: "That sentence has never stopped him." → "That's never stopped him." (meta-joke. Nicole's "Or us." still follows.)

**`LT_C05_P07`**

23. Panel 3, Justin: "Finally, a retirement plan." → "Finally, a fan club." (unclear: nothing about being recognized suggests retiring. The new line fits Justin's arc, "confuses being watched with being needed.")

### Chapter 6: After the Water

**`LT_C06_EDITOR_OPEN`**

24. Caption 2: "That is the only fact that matters to his friends." → "That is the only fact that matters this morning." (inconsistent: "his friends" points at one of the six. On P09 Ryan comes back, and the person who doesn't is the kid from the roof (P10), who isn't one of the group. Caption 1, "One person did not come home.", stays.)

**`LT_C06_P15`**

25. Panel 2, Nicole: "Then why didn't you say knew?" → "Why didn't you tell us?" (then. The current line also has a typo, "say knew.")

**`LT_C06_P16`**

26. Panel 2, Matt: "And I said yes." → "And I let us go." (inconsistent: in C05 P14 Matt asks Ryan, and Ryan gives the five minutes. Matt never says yes to ten that night. He did let the group go on to the plaza.)

**`LT_C06_P23`**

27. Panel 3, Kevin: "When I was right out there, something happened." → "Out there, when I was right, people moved." (unclear: "something happened" is vague, and Nicole's reply then repeats it. The new line states his arc: being right only mattered when people acted on it.)
28. Panel 3, Nicole: "Something happened here too." → "People listen here too." (unclear, goes with entry 27. Kevin's "Not that fast." still answers it.)

**`LT_C06_EDITOR_NEXT`**

29. Caption 9: "And the name Tide Town sounds like something they made up to avoid saying what it actually was." → "And Tide Town no longer feels like a secret worth keeping." (meta-joke: how a name "sounds" and what it avoids "saying." The place keeps its name, which follows the naming lock.)

### Chapter 7: The Last Low Tide

**`LT_C07_P17`**

30. Panel 5, Chris: "Great. We walked five miles for "I don't know."" → "Great. Five miles for a shrug." (meta-joke: quoting Matt's words back at him. The new line answers Matt's "I don't know." directly.)

**`LT_C07_P23`**

31. Panel 4, Matt: "You practice that?" → "You've been saving that." (meta-joke: about how Ryan delivered "Could've told you that." Ryan's smile and "Fuck you." in panel 5 still follow. Panel 4's direction quotes the old line and changes with it.)

**`LT_C07_EDITOR_CLOSE`**

32. Caption 3: "Then what?" → "What would be left to want?" (then: a consequent, not time. Caption 4, "People still want consequence. Mystery…", answers the new question.)

## Optional list: captions that narrate time

These are not entries. Change them only if you want every "Then" gone.

- `LT_C02_EDITOR_OPEN`, caption 5: "Then the fog opened." → optional "The fog opened."
- `LT_C03_EDITOR_OPEN`, caption 3: "Then the water moved." → optional "The water moved."
- `LT_C06_EDITOR_NEXT`, caption 10: "Then the tide drops one more time." → optional "The tide drops one more time."
- Spoken, for the same reason: `LT_C02_P16`, Ryan: "Then the water changed." This narrates time inside a balloon ("They really thought people were gonna live out here." / "Yeah." / "Then the water changed."). I recommend keeping it, because it is Ryan's whole history of the district in four words. The optional form is "And the water changed."

## Lines checked and kept

**Spoken "then" that only means sequence in time:**
- C04 P15, Matt: "Ten. Then we move."
- C05 P14, Ryan: "Five. Then we leave whether anybody likes it or not."
- C05 P22, Ryan: "By then they're in it."

**Chris's mythmaker lines (plot, not jokes about language):** C03 P17 and C04 P11 ("Saddest food court on Earth," "See? I made a thing."), C04 P22 ("I'm calling it Matt's Cut."), C04 P23 ("I can stop saying it." / "Wall's still there."), C05 P03 ("You literally named half this stuff."), C06 P14 ("I made it sound funnier every time."), C06 P17 ("Delete project?"), C07 P08 ("Retire it." / "Retired."), C07 P14 and P25 ("Personal archive," "Thought you retired that."). These are his arc: he turns danger into story, and then he deletes and retires it. See Question 1.

**Kevin's "plain" thread (plot, not a joke):** C04 P14 ("could refill earlier" / "Could.") → C05 P20 ("Say it plain.") → C06 P08 ("I kept saying 'could.'") → C07 P03 ("Plain version."). The shelf voice is "technical when anxious, plain when emotionally clear," and the thread is his arc from hedging to making the call. See Question 2.

**Other lines kept on purpose:**
- C01 editorial opener, "Most of it sounds exaggerated." / "Probably." This is about the rumors, not about wording.
- C01 P13, the casino exchange ending in Chris's "Visionary." The panel plan stages it as a bow from Justin, so it reads.
- C01 P19, Nicole: "So that's a lot of road for 'nothing out here.'" She quotes what people say about the flats in order to prove it wrong. It is a story point, not a language joke.
- C02 P19, Chris: "We contain multitudes." A quotation used as a joke about a mildewed jacket, not a comment on language.
- C03 P03, Chris: "Emotionally, much farther." A joke about exaggeration, in his voice.
- C03 P25, Ryan: "You're all starting to talk about it like it's land." He means how they treat the place, and it sets up the warning.
- C04 P26, Matt: "What does that mean?" He is asking what Ryan means by "I know." It is a real question, not a comment on wording.
- C06 P19, Kevin: "You don't sound glad." This is about her tone and feelings, not her words.
- C07 P24, Nicole: "Don't say it out loud." Superstition (a jinx), not a language joke.
- The editorial closer for C04 ("That should sound like an opportunity.") and C02 ("starts sounding less like a problem…") use "sound" to mean "seem." They make no comment on language.

## Callbacks checked

Across the batch and into the next chapter:

- **"Waterproof-ish"**: C01 P14 → C07 P22. Untouched.
- **"That's a city."**: C01 P21 → C02 P15 ("A city."). Untouched.
- **"Saddest food court on Earth"**: C03 P17 → C04 P05, P11 → C07 P08. Untouched.
- **South Teeth**: C03 P06 → C04 P06 → C05 P07, P16 → C06 P11. Entry 23 changes only Justin's reaction, not the name.
- **Matt's Cut**: C04 P22 → C05 P10 → C06 P11. Untouched.
- **The counting**: C05 P24 ("One, two, three, four, five—") → C07 P24 ("One, two, three, four, five."). Untouched.
- **"Loud"**: C04 P21 ("You said it loud enough.") → C07 P23 ("Turns out saying it loud doesn't make it right."). Entry 31 changes only Matt's follow-up.
- **The ten minutes**: C04 P15 (Matt grants ten) → C05 P14 (Ryan sets five) → C06 P16. Entry 26 fixes the C06 line to match C05.
- **"Movies"**: C04 P03 → C06 P20 ("I remember movies."). Untouched.
- **The school**: C05 P15 ("There was going to be a school.") → C07 P12 and P16. Untouched.
- **Ryan's return**: C05 editorial ("Five friends came back across the flats. One did not.") is true when it is read, because Ryan is still out. C06 P09 brings him back. Entry 24 removes the C06 opener's "his friends," which pointed the loss at the group.
- No changed line is quoted or echoed in a later chapter. I searched all seven chapters for the key words of each changed line ("tourniquet," "Strong argument," "persuasive," "material," "personality," "polishing," "editing," "sentence," "temporarily absent," "keep guessing," "Define," "retirement," "said yes," "something happened," "sounds like," "practice").

## Questions for the publisher

1. **Chris and language.** Chris's role is "mythmaker," and what the district gives him is "material, stories, names, language." Under your rule, I cut his jokes about wording (entries 8, 11–13, 19, 20, 22, 30). I kept every line where he records, names, retells or retires a story, because those lines carry his arc to the deleted archive.
   - **Recommended:** keep that split.
   - **Alternative:** also cut "I can stop saying it." (C04 P23) and "I made it sound funnier every time." (C06 P14). They are the closest to talk about wording. Suggested replacements: "I can take it down." and "I made it funnier every time."
2. **Kevin's "plain" thread.** "Say it plain." (C05 P20), "I kept saying 'could.'" (C06 P08) and "Plain version." (C07 P03) are characters commenting on how Kevin speaks. They are also his arc, and the shelf voice ("plain when emotionally clear") is built on them.
   - **Recommended:** keep all three.
   - **Alternative:** "Yes or no?" (C05 P20) and "Bottom line." (C07 P03), keeping C06 P08 because it is grief, not a joke.
3. **Chapter 1 re-lettering.**
   - **Recommended:** when the final art lands, check entries 1–5 against the balloons as drawn, then re-letter only those five. Every replacement is the same length as the original or shorter, and none changes a panel's action. If the delivered lettering differs from the recipe anywhere else, I will list it in a follow-up and change nothing else.
   - **Alternative:** hold Chapter 1 entries until the art is in, and compile Chapters 2–7 first.
4. **Write-back once approved.**
   - **Recommended:** compile the approved lines into `pages_ch01_ch03_compiled.json` (Chapters 1–3) and the four `encoded/pages_c04`–`c07` files. Put the editorial lines in `pages_editorial_openers.json` and `pages_editorial_closers.json`. Make the four panel-direction updates (C01 P08, C03 P20, C03 P25, C07 P23) in the same page files as their dialogue. Do all of it in one PR. I would assemble every touched unit before and after and confirm that nothing else changed.
   - **Alternative:** compile only the dialogue and leave the direction notes as they are. I don't recommend this, because the directions would then quote lines that no longer exist.
