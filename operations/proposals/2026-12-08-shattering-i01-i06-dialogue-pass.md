# Shattering of the Corridors Issues 1–6: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every spoken line in all six issues (`SHAT_I01_P01` to `SHAT_I06_P24`; about 560 spoken lines in the assembled recipes). Covers, opening and closing splashes, and silent pages were read too; the splashes carry no lettering. Assembled with `tools/assemble_recipes.cjs` from the units in `production/book-manifests.json`.
**Release status:** No Shattering issue is released (`production/released-links.json` has no Shattering entries, and the Visions site has no Shattering pages). **Issue 1 has approved, unreleased draft art for every page** (`production/drafts/shattering/shattering-i01/`). I spot-checked P03 and P23: the balloons are lettered exactly from the recipe. Every Issue 1 entry below therefore keeps the panel action and is about the same length as the balloon it replaces, so those pages can be re-lettered rather than regenerated (Question 1). Issues 2–6 have no approved art.
**Recipe format note:** Shattering pages carry dialogue as an ordered list (`dialogueInline`) without panel numbers, so entries cite the line's position on the page ("line 3").

## Summary

| Kind | I1 | I2 | I3 | I4 | I5 | I6 | Total |
|---|---|---|---|---|---|---|---|
| "Then" causality lines | 7 | 4 | 4 | 6 | 13 | 11 | **45** |
| Meta jokes about writing or language | 0 | 0 | 0 | 0 | 0 | 2 | **2** |
| Lines that don't make sense | 0 | 0 | 1 | 0 | 2 | 0 | **3** |
| Inconsistencies | 0 | 0 | 1 | 0 | 1 | 0 | **2** |
| **Entries** | **7** | **4** | **6** | **6** | **16** | **13** | **52** |

Entries tagged with two reasons are counted under the first one.

**The "Then" count.** The series has 48 spoken lines that begin with "Then." This proposal replaces 45 of them. The other three are plain time sequence and stay (see "Lines checked and kept"). No line was fixed by just deleting the word: each replacement says the thing directly, asks, acts or decides. I also avoided swapping "Then" for "So," which is the same construction in different clothes.

**Meta jokes.** Shattering has very few. The two cut here are Ruben's joke about the phrase "that's it" (I6 P14) and Iskara telling Lochran to stop calling the job "command" (I6 P19). Two more lines turn on a word and are fixed as part of other entries (I5 P16 "Every time you say 'false'" and I6 P10 "what we call it"). The faction-naming beats (I5 P21 "Shard repair," I5 P22 "verge routes") are in-world origin canon, not jokes about language, and stay.

**Publisher-authored lines.** `SHAT_I01_P04` was rewritten by hand on 2026-11-01 (commit `e83edd2a`, "Update SHAT_I01_P04 dialogue": "Oh stop. We need to talk." / "Ok, so what?" / "So we'd hate to have something worse happen on camera than us talking."). I treat that page as publisher-authored and make no entries on it; see Question 2.

## Proposed changes, by issue and page

### Issue 1 (approved draft art; lengths kept)

**Page 7 (`SHAT_I01_P07`)**
1. Line 4, Liora: "Then it isn't a port problem." → "Two arcs. That's not a port." (then; Alan's "No. It's the network." still answers it)

**Page 9 (`SHAT_I01_P09`)**
2. Line 5, Festival Announcer: "Then the archive can applaud." → "Tell the archive to applaud." (then; keeps the announcer's brush-off)

**Page 10 (`SHAT_I01_P10`)**
3. Line 2, Liora: "Then it isn't the archive." → "Your standard's fine. Mine's wrong too." (then; sets up P11, "These are the same offset.")

**Page 12 (`SHAT_I01_P12`)**
4. Line 3, Heska: "Then the archive can no longer establish sequence." → "I can't prove what happened first anymore." (then; Liora's "Neither can transit control." still follows)

**Page 22 (`SHAT_I01_P22`)**
5. Line 3, Iskara: "Then restrict traffic now." → "I move we restrict traffic now." (then; a Council motion, which is what panel 2 stages)

**Page 23 (`SHAT_I01_P23`)**
6. Line 2, Liora: "Then what are you waiting for?" → "What would you accept?" (then; Lochran's "A failure we can verify." now answers the question directly)
7. Line 5, Lochran: "Then we deal with what actually happened." → "We answer to what happened, not what might." (then; the final panel's balloon has room for it)

### Issue 2

**Page 2 (`SHAT_I02_P02`)**
8. Line 3, Liora: "Then it belongs in the report. Get me the unprocessed returns first." → "That trace goes in the report. Get me the unprocessed returns first." (then)

**Page 13 (`SHAT_I02_P13`)**
9. Line 2, Damian: "Then that goes out under your authorization, not a safety clearance from my office." → "Sign it yourself. My office won't certify that as safe." (then)

**Page 15 (`SHAT_I02_P15`)**
10. Line 3, Concerned Traveler: "Then stop sending us up the ramp." → "So why is anyone boarding?" (then; the staffer's "Clear the boarding lane. I'm signing a local hold." answers it)

**Page 19 (`SHAT_I02_P19`)**
11. Line 3, Iskara: "Then I can't keep certifying traffic as if these routes are sound." → "I won't keep certifying traffic on routes I know aren't sound." (then)

### Issue 3

**Page 6 (`SHAT_I03_P06`)**
12. Line 7, Damian: "Then I'll have to explain why we ignored the warning." → "And I'll be the one explaining why we ignored the warning." (then)

**Page 13 (`SHAT_I03_P13`)**
13. Line 1, Coalition Technician: "Your emergency key does not satisfy the engineering lockout." → "The key opened the channel. It can't clear engineering validation." (inconsistent: on P12 the same technician says the key "just reopened a local lockout," so saying it does not satisfy the lockout contradicts the page before. The conflict is the failed validation, which P12 line 5 sets up.)

**Page 16 (`SHAT_I03_P16`)**
14. Line 2, Alan: "That makes the instability self-reinforcing." → "It won't stop on its own!" (unclear: a lecture that restates Liora's line while he is being thrown into the railing)

**Page 17 (`SHAT_I03_P17`)**
15. Line 5, Liora: "Then we lose it. If we keep chasing this, we make it worse." → "We lose it either way. If we keep chasing this, we make it worse." (then)

**Page 21 (`SHAT_I03_P21`)**
16. Line 3, Lochran: "Then make the message broad enough. People are asking who's in charge." → "Write one broad enough for all of them. People are asking who's in charge." (then)

**Page 22 (`SHAT_I03_P22`)**
17. Line 4, Damian: "Then at least they know what they're running from." → "They're already running. Let them know from what." (then)

### Issue 4

**Page 3 (`SHAT_I04_P03`)**
18. Line 3, Ship Captain: "Then what am I supposed to hold?" → "Idle doesn't hold anything." (then; Liora's "Hold what you've got." still answers it)

**Page 9 (`SHAT_I04_P09`)**
19. Line 5, Alan: "Then don't ask me how much." → "That's why. Get them moving." (then and unclear: the original doesn't answer the captain's "There are still people on that section.")

**Page 14 (`SHAT_I04_P14`)**
20. Line 5, Transit Controller: "Then why are you still standing here?" → "You're still standing here." (then; Ava's "I wanted somebody to know where we went." answers it)

**Page 15 (`SHAT_I04_P15`)**
21. Line 5, Ruben: "Then we don't give it one more surge." → "Not if we shed load first. Kill everything that isn't air." (then; sets up P16, where the crew isolates nonessential loads)

**Page 18 (`SHAT_I04_P18`)**
22. Line 3, Iskara: "Then stop acting like they're waiting on this room." → "They're not waiting on this room, Lochran." (then)

**Page 20 (`SHAT_I04_P20`)**
23. Line 4, Ship Captain: "Then we use it now." → "Long enough's all we've got. Moving." (then)

### Issue 5

**Page 2 (`SHAT_I05_P02`)**
24. Line 5, Local Leader: "You didn't answer me. Who decides?" → "And who decides who gets them?" (unclear: the leader hasn't asked anything yet. Ava's P03 "For tonight? We do." still answers it.)

**Page 4 (`SHAT_I05_P04`)**
25. Line 3, Core Advocate: "Then the ledger has to move with them." → "Somebody moves the ledger, or this child doesn't exist." (then; states the panel's point, that people disappear between systems)

**Page 6 (`SHAT_I05_P06`)**
26. Line 4, Outer Technician: "Then find me something that will." → "What will? Quick." (then; the advocate's "Door rail." answers it)

**Page 8 (`SHAT_I05_P08`)**
27. Line 2, Ruben: "Then stop making it standard." → "Forget standard. Make it fit." (then)

**Page 10 (`SHAT_I05_P10`)**
28. Line 6, Ava: "Then write Jalen, not 'open.'" → "Put Jalen's name on it. Not 'open.'" (then; panel 4 still shows her writing the name on a card)

**Page 11 (`SHAT_I05_P11`)**
29. Line 2, Ava: "Then one report isn't enough." → "One crossing isn't proof." (then)
30. Line 4, Ava: "Then mark those yellow and tell the driver why." → "Those get a yellow border. Tell the driver why." (then; matches panel 4)

**Page 12 (`SHAT_I05_P12`)**
31. Line 3, Lochran: "Then use it only where somebody checked the place." → "Make it mean that again. Only on rooms somebody checked." (then)

**Page 13 (`SHAT_I05_P13`)**
32. Line 4, Lochran: "Then change the mark." → "Change what it says." (then; the officer's "You want a whole new safety system painted on a wall?" still follows)

**Page 14 (`SHAT_I05_P14`)**
33. Line 5, Iskara: "Then mark that. Don't mark 'safe.'" → "Mark it 'occupied and monitored.' Not 'safe.'" (then)

**Page 16 (`SHAT_I05_P16`)**
34. Line 3, Iskara: "Then don't put it up." → "No inspector, no mark." (then; answers Lochran's "When we have inspectors.")
35. Line 4, Lochran: "Every time you say 'false,' you're talking about the chamber." → "This is about the chamber, isn't it?" (unclear and meta-joke: Iskara never says "false" anywhere in the scene, and the line turns on her word choice. The new line keeps the chamber entering the argument, as panel 3 requires, and leads into his "I regret it.")
36. Line 6, Iskara: "Then make promises you can keep." → "Make smaller ones. Keep them." (then)

**Page 17 (`SHAT_I05_P17`)**
37. Line 2, Field Officer: "Then I inspect it myself." → "I'll inspect it myself. Tonight." (then)

**Page 22 (`SHAT_I05_P22`)**
38. Line 3, Port Staffer: "Mira, then Ko's crew. Two crossings." → "Jalen's crew and Ko's. Two crossings." (inconsistent: "Mira" is one letter from Mera, the traveler's sister on the Harrow Line in Issue 1, and Mira is also a recurring name in other series. Jalen is already the Orban pilot who vouches for a route on P10, so this adds no new name. The original "then" was time order, not causality.)

**Page 23 (`SHAT_I05_P23`)**
39. Line 3, Iskara: "Then write down exactly what you did and why." → "You write down exactly what you did and why." (then)

### Issue 6

**Page 4 (`SHAT_I06_P04`)**
40. Line 4, Ruben: "Then put that in." → "Write what broke first next to it." (then)

**Page 8 (`SHAT_I06_P08`)**
41. Line 3, Courier: "Then why should I carry your list?" → "And I'm supposed to just carry it?" (then)

**Page 9 (`SHAT_I06_P09`)**
42. Line 4, Ruben: "Then it died very responsibly on the way here." → "Must have died very responsibly on the way." (then; keeps Ruben's dry humor)

**Page 10 (`SHAT_I06_P10`)**
43. Line 5, Ruben: "Then don't ask us to ignore the pattern because you don't like what we call it." → "Shortage or sabotage, our lights went out the same way." (then and meta-joke; panel 3's point, that neglect and hostility produce the same result, said plainly)

**Page 12 (`SHAT_I06_P12`)**
44. Line 3, Iskara: "Then the standard needs an exception." → "Fine. The standard gets an exception." (then)

**Page 13 (`SHAT_I06_P13`)**
45. Line 5, Resolve Engineer: "Then the handoff needs a traceable chain from maker to carrier to receiver." → "Every part travels with its chain: maker, carrier, receiver." (then)

**Page 14 (`SHAT_I06_P14`)**
46. Line 3, Ruben: "The second you say 'that's it,' it means more." → "Paint it on a hull and people will decide what it means." (meta-joke: a joke about Iskara's phrase. Panel 2's point, that a shared symbol gets meanings its authors can't control, stays.)
47. Line 4, Ava: "Then the mark should mean somebody answers when you use it." → "Make it mean somebody answers when you ask for help." (then)

**Page 15 (`SHAT_I06_P15`)**
48. Line 3, Iskara: "Then the mark promises an accountable point of help, not that the place or route is safe." → "It promises somebody will answer. It doesn't promise the place is safe." (then; also echoes entry 36)

**Page 16 (`SHAT_I06_P16`)**
49. Line 3, Heska: "Then none of them gets priority yet." → "Nobody gets to be first yet." (then)

**Page 17 (`SHAT_I06_P17`)**
50. Line 4, Heska: "Then preserve all three. Label provenance. Do not collapse the disagreement." → "We keep all three. Label provenance. Don't collapse the disagreement." (then)

**Page 19 (`SHAT_I06_P19`)**
51. Line 1, Iskara: "Stop calling the job 'command.'" → "This ship doesn't need a Council chair aboard." (meta-joke: an objection to a word. Panel 2 has her challenging old-style command, and Lochran's "The vessel still needs a captain." still follows.)

**Page 20 (`SHAT_I06_P20`)**
52. Line 6, Ruben: "Then stop admiring it. People need it." → "Quit admiring it. People are waiting." (then)

## Optional list: temporal captions

Shattering has no narrative captions. No entries.

## Lines checked and kept

- **Plain time sequence, not causality:** I1 P21 Liora "Here. One arc slips, the next carries more. Then it slips." (the cascade in order); I4 P06 traveler "And then?" / Ava "Then we move when we get a real opening." (asks for, and gives, the next step); I5 P03 Ava "Heat and water. Then we see what's left."; I5 P22 "Mira, then Ko's crew." (time order; the line changes only for the name, entry 38).
- **Naming beats that are canon, not language jokes:** I5 P21 "Relay tagged the file 'Shard repair.'" / "Because nobody asked us what to call it."; I5 P22 "People are calling these the verge routes." / "Use the local name and keep the witnesses attached."; I6 P11 "Stop quoting me at the ship." (people using her treatise as authority, not a comment on wording).
- **Repeats that are deliberate:** I6 P20/P21 Ava "Routes are loaded." twice (a launch checklist); "Break formation" on I4 P21 and P22 (split up, then clear out).
- **Issue 1 page 4:** not changed (publisher-authored; Question 2).

## Callbacks checked

Shattering ends at Issue 6, so the next-issue check is within the batch. I searched all six issues for each changed line's key terms ("archive," "applaud," "standard," "forecast," "verify," "clearance," "ramp," "certify," "lockout," "validation," "surge," "ledger," "standard clamp," "Jalen," "yellow," "mark," "inspect," "promise," "chain," "command," "captain").
- Entry 13 now agrees with P12's "your emergency key just reopened a local lockout."
- Entry 21 sets up P16's isolated nonessential loads.
- Entries 31–37 keep the I5 thread intact: Lochran wants the mark to mean "somebody checked" (P12, P13 line 6), Iskara ties it to inspection (P14, P16), and the field officer takes responsibility (P17).
- Entry 36 ("Make smaller ones. Keep them.") is answered by entry 48 in Issue 6 ("It promises somebody will answer.").
- Entry 38 reuses Jalen from P10, so the two Orban witness scenes agree.
- Entry 44 keeps the exception idea that P13 and the engineer's chain (entry 45) resolve.
- No other issue quotes any changed line.

## Questions for the publisher

1. **Issue 1 approved art.** Every Issue 1 page has approved draft art lettered from the recipe. Entries 1–7 change seven balloons on P07, P09, P10, P12, P22 and P23. **Recommended:** re-letter those six pages; every replacement is the same length or shorter and keeps the panel action. Alternative: leave Issue 1's seven "Then" lines as they are so the approved art stays untouched, and apply the pass from Issue 2 on.
2. **Issue 1 page 4 (your rewrite of 2026-11-01).** I made no entries here. Two small things you may want: (a) "Ok, so what?" uses "Ok"; the American form is "OK." (b) The panel plan still ends "on the ceremony continuing smoothly under his call for steady language," but no line on the page now calls for steady language. **Recommended:** change "Ok" to "OK" and change the panel 5 direction to "End on the ceremony continuing smoothly behind them while the three keep their voices down." Alternative: leave the page exactly as it is.
3. **Issue 1 page 3, Lochran: "With half the Cooperative arriving at once, a recurring timing error is not noise."** The panel plan says he dismisses the pattern as "produced by looking too hard for one," but the line says the opposite. Your P04 rewrite has Lochran say "We have a bad reading," which fits the line as written. **Recommended:** keep the line and change the P03 panel 3–4 direction so that he accepts the reading and chooses caution, which matches P04 and his later "verify the scale" position. Alternative: make him dismiss it, for example "With half the Cooperative arriving at once, some timing noise is normal." (same length as the approved balloon).
