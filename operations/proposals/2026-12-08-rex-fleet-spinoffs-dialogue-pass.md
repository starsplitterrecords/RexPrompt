# Rex Fleet spin-offs and Academy: dialogue pass (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon, caption and display line in the 13 single-issue Rex Fleet spin-off and Academy books listed in `production/book-manifests.json`:

- `rex-fleet-stormwell-archive` I01 (Velma Guest and Keo Martin, as renamed in #618)
- `rex-fleet-glass-horizon` I01
- `rex-fleet-aegis-vigil` I01
- `rex-fleet-ghostwind-arrow` I01
- `rex-fleet-slip-knife` I01
- `rex-fleet-crimson-warden` I01
- `rfa-reach-resolve` I01
- `rex-fleet-academy-anomalies` I01
- `rex-fleet-academy-between-beacons` I01
- `rex-fleet-academy-navigating-mirrorfold` I01
- `rex-fleet-academy-core-worlds` I01
- `rex-fleet-academy-doctrine-many-crowns` I01
- `rex-fleet-academy-physics-lattice` I01

`rex-fleet` and `rex-fleet-full-performance` are out of scope. `rex-fleet-academy-accord` and `rex-fleet-academy-travelers-atlas` have shelf folders but no manifest entry, so they are not in this pass.

**Method:** I assembled all 13 issues from their manifest units with `tools/assemble_recipes.cjs` and read every line of every `[DIALOGUE]` block, alongside its panel plan. I checked the speakers against each series' `characters.json` and against the released Rex Fleet cast.
**Release status:** None of these 13 issues is released. `production/released-links.json` has no entries for them, and the Visions site has pages only for `rex-fleet/issue-01`. Length is therefore freer than in the Azure Reach pass. Even so, every replacement keeps the panel action and is about the same length as the original, or shorter.
**Protected lines:** None found. No page in these series carries a provenance or publisher-authored marker, and `tools/test_prompt_assembly.cjs` protects only field types (dialogue, panel plan, continuity), not specific lines. The signed editorials (Glass Horizon "— Jeff Hines," Between the Beacons "—The Editor") have no findings and are untouched.

## Summary

| Series (issue 1) | then | meta-joke | unclear | inconsistent | Total |
|---|---|---|---|---|---|
| Stormwell Archive | 3 | 1 | 2 | 1 | 7 |
| Glass Horizon | 4 | 3 | 1 | 0 | 8 |
| Aegis Vigil | 11 | 0 | 4 | 0 | 15 |
| Ghostwind Arrow | 6 | 2 | 0 | 0 | 8 |
| Slip Knife | 4 | 1 | 0 | 0 | 5 |
| Crimson Warden | 8 | 4 | 0 | 0 | 12 |
| Academy: Reach and Resolve | 3 | 1 | 1 | 0 | 5 |
| Academy: Anomalies of Broken Space | 0 | 4 | 1 | 0 | 5 |
| Academy: Between the Beacons | 0 | 4 | 1 | 3 | 8 |
| Academy: Navigating the Mirrorfold | 3 | 6 | 0 | 0 | 9 |
| Academy: The Core Worlds | 2 | 2 | 0 | 0 | 4 |
| Academy: Doctrine of Many Crowns | 5 | 0 | 1 | 0 | 6 |
| Academy: Physics of the Lattice | 2 | 2 | 0 | 0 | 4 |
| **Total** | **51** | **30** | **11** | **4** | **96** |

An entry tagged with two reasons is counted under the first one. A reply that changes only because the line before it changed is counted under that earlier line's reason and marked "follows."

**What counted as a "Then" line.** I counted every spoken line that opens with "Then" as a logical consequent ("Then don't." "Then we do not mark it green."), plus "But then" and "Then the next" used the same way. The tic is heaviest in Aegis Vigil (11) and Crimson Warden (8), where captains answer almost every report with "Then...". I left a plain "then" that orders steps in time alone; those lines are listed under "Lines checked and kept" in each section.

**What counted as a meta joke.** I counted any line where a character comments on a sentence, a word, a definition, grammar ("Past tense."), spelling, rhyme, or how someone else phrased something ("That sounded encouraging," "Say the whole answer"). I kept "sounds like" when it is the everyday idiom for "seems" ("That sounds like no.", "That sounds like a different class."). Those lines are about the situation, not the wording.

**Callbacks.** Every series here has only Issue 1 in RexPrompt, so there is no next-issue recipe to check against. Within the batch, I checked the shared Academy motifs: "Usually," "riding the inversion," "Unknown is red," "Especially then," "There's another you," "Green is a promise," "the expensive probe," and "It still looks like the center." I also checked the cross-book links: the Between the Beacons teaser leads into Navigating the Mirrorfold I01, "The First Instrument," and Doctrine of Many Crowns P24 points back to Reach and Resolve. No entry below breaks a callback. The callbacks each section relies on are listed in that section.

---

## 1. Rex Fleet: Stormwell Archive, Issue 1 (`STORM_I01_*`)

### Page 8 (`STORM_I01_P08`)

1. P08, panel 2, Velma: "Then the Fold didn't do anything impossible." → "The Fold didn't break physics after all." (then)
2. P08, panel 3, Selene: "The file did nothing impossible. Those are different statements." → "The file broke nothing. The Fold, we don't know yet." (meta-joke; it also sets up Arden's "What remains?" and Keo's shear spike)

### Page 9 (`STORM_I01_P09`)

3. P09, panel 3, Selene: "Then we stop asking who changed the number. Show me how the map descended from the measurement." → "Nobody changed the number by hand. Show me how the map descended from the measurement." (then; Selene answers Velma's "We did not smooth that" without accusing the crew)

### Page 21 (`STORM_I01_P21`)

4. P21, panel 2, Selene: "Then the finding did what it needed to do." → "Good. That's what the finding was for." (then)
5. P21, panel 2, Keo: "Not impossible. Just badly inherited." → "Not impossible. Just read off the wrong clock." (unclear: the twelve minutes came from the decoder reading the ingestion clock (P07). The "inherited" mistake was Model 4.3's filter, a separate finding.)

### Page 22 (`STORM_I01_P22`)

6. P22, panel 1, Imani: "Keeping the old controller still feel excessive?" → "Anyone still think keeping a working one is excessive?" (inconsistent: Imani defended keeping the controller on P06. Keo was the one who asked "Why keep a working one?" The new line turns it into her callback to him.)
7. P22, panel 1, Selene: "Ask me after we stop making descendants." → "Not while anyone is still making copies." (unclear; it now answers the question directly and still leads into "NEXT: TWO ORIGINALS")

**Lines checked and kept.** P02 Selene: "First we establish what happened to it. Then we decide what its file can mean." This is a plain sequence of steps and the panel is about order of operations. P11 "Clean is not correct." is Selene separating a signature check from a correctness claim. That is her charter voice, not wordplay. P19 "Observed. Repeated. Not explained." Callbacks kept: P06 "Why keep a working one?" pays off in entry 6. The names Velma Guest and Keo Martin are consistent on every page and in the shelf; no old names survive.

---

## 2. Rex Fleet: Glass Horizon, Issue 1 (`GH_I01_*`)

### Page 6 (`GH_I01_P06`)

1. P06, panel 3, Mira: "Compared with everything except the corridor." → "Compared with every clock we have." (unclear: the corridor is not a clock. Anik's "Ship time is clean." still follows.)

### Page 8 (`GH_I01_P08`)

2. P08, panel 2, Anik: "But then we are not just measuring it." → "And if they are, we are not just measuring it." (then)
3. P08, panel 4, Rhea: "Then test the tuning." → "Show me. Design a test for the tuning." (then; "Do not fall in love with it first." still follows)

### Page 9 (`GH_I01_P09`)

4. P09, panel 3, Kess: "No heroics. I found that line in the brief." → "No heroics. It's in every brief." (meta-joke)
5. P09, panel 3, Rhea: "I keep adding it for you." → "Only the ones you fly." (meta-joke, follows 4)

### Page 13 (`GH_I01_P13`)

6. P13, panel 5, Rhea: "Test the sentence before you publish it." → "Prove it scales before anyone plans around it." (meta-joke)

### Page 14 (`GH_I01_P14`)

7. P14, panel 4, Rhea: "Then we do not mark it green." → "Which is why it stays violet." (then; it answers Pia's "Which means miners will use it...")

### Page 21 (`GH_I01_P21`)

8. P21, panel 2, Anik: "Then the next ship costs more correction. Then the next." → "The next ship costs more correction. And the one after that." (then)

**Lines checked and kept.** P01 "Mark an observation. Do not call it a route yet." This is about certification, not wording. P02 "I said six cheap things survived it." / "A route is what happens after you send something expensive." pays off on P20 with "You were the expensive probe." P19 "It is getting honest." / "I will take honest." Callbacks kept: "Green is a promise" (P04, P14), the expensive probe (P02 to P20), and blank maps (P22).

---

## 3. Rex Fleet: Aegis Vigil, Issue 1 (`RF_AV_I01_*`)

### Page 1 (`RF_AV_I01_P01`)

1. P01, panel 4, Kade: "Then they agree enough." → "Inside the line is formation enough." (then; it answers Greer's "eight different ideas of formation")

### Page 2 (`RF_AV_I01_P02`)

2. P02, panel 4, Mira: "Then we all understand the schedule." → "Good. Everyone here answers to the schedule." (then)

### Page 5 (`RF_AV_I01_P05`)

3. P05, panel 4, Mira: "Then do not make me wait for you." → "Twenty-seven people. Go." (then; the panel has her accept the order without thanks. The original line also repeated her P06 line about not waiting.)

### Page 6 (`RF_AV_I01_P06`)

4. P06, panel 4, Mira: "Kade, I will not burn the window waiting for your silhouette." → "Kade, I will not burn the window watching for you behind us." (unclear; Kade's "You shouldn't." and "Catch us." still follow)

### Page 7 (`RF_AV_I01_P07`)

5. P07, panel 5, Rhea: "Ask now. Same answer." → "Ask now. As fast as it's safe." (unclear: she has not given an answer yet. See Question 5 for Kade's "sixteen minutes.")

### Page 8 (`RF_AV_I01_P08`)

6. P08, panel 4, Rhea: "Then I brought the right harnesses." → "We brought harnesses for that." (then)

### Page 10 (`RF_AV_I01_P10`)

7. P10, panel 3, Menon: "Then keep this one. Their pressure is falling when you accelerate." → "Make one. Their pressure is falling when you accelerate." (then; it answers Rhea's "We are out of slow options.")
8. P10, panel 4, Menon: "More than the clock wants. Less than they need." → "More than the clock allows. Exactly what they need." (unclear: "less than they need" contradicts Kade's reply, "Use what they need.")

### Page 12 (`RF_AV_I01_P12`)

9. P12, panel 2, Arlen: "Then it knows the routine." → "Good. It's had practice." (then)

### Page 13 (`RF_AV_I01_P13`)

10. P13, panel 4, Kade: "Then we do not spend the rescue ship too." → "We hold here. I will not lose the rescue ship too." (then)

### Page 18 (`RF_AV_I01_P18`)

11. P18, panel 2, Kade: "Then we do not stop everybody. What can Fieldglass lose?" → "Nobody stops. Fieldglass gets lighter." (then; inconsistent: Kade already asked "What is Fieldglass carrying that it can lose?" on P17. Arlen's tonnage line still follows.)

### Page 19 (`RF_AV_I01_P19`)

12. P19, panel 5, Kade: "Then do not let me call it cheap." → "Put their names in the loss report." (then; it answers "I know who ordered them" and sets up P22's "Put my order on it")
13. P19, panel 5, Mira: "I won't." → "I will." (then, follows 12)

### Page 22 (`RF_AV_I01_P22`)

14. P22, panel 4, Mira: "I am not asking permission to be angry about them." → "I am not asking permission to be angry about this." (unclear: "them" has no antecedent after Kade's line)

### Page 24 (`RF_AV_I01_P24`)

15. P24, panel 5, Kade: "Then load now." → "Start loading tonight." (then)

**Lines checked and kept.** P03 "Nine minutes if nobody develops a personality." / "Personality is structural." is a joke about old ships, not language. P14 Jae: "Red handle, then the wheel. Not together." is a sequence of steps. P04 "We have nine." / "We had nine." P22 "I did not hear a request." P23 "She got twenty-seven people to the lock." Callbacks kept: twenty-seven aboard (P04, P08, P14, P23), "Two seasons" (P11, P15), and Hearthline Six on P24. See Question 3 for the P19 line Mira shares with Doctrine of Many Crowns.

---

## 4. Rex Fleet: Ghostwind Arrow, Issue 1 (`GWA_I01_*`)

This series letters its dialogue without panel tags, so entries give the line's position on the page.

### Page 2 (`GWA_I01_P02`)

1. P02, line 5, Pell: "Then what do you need?" → "What would make it a yes?" (then; it calls back his "Is that a yes?" and sets up "A second answer that agrees with the first.")

### Page 5 (`GWA_I01_P05`)

2. P05, line 3, Mina: "Then stop asking which screen moved." → "Two systems, two answers. Neither one is broken." (then; Nessa's "Ask what the corridor is doing." still follows)

### Page 9 (`GWA_I01_P09`)

3. P09, line 5, Tomas: "Then nothing played it back to us." → "Nothing on the ship played that back." (then; Mina's "The volume did." still follows)

### Page 15 (`GWA_I01_P15`)

4. P15, line 4, Samira: "Can or should?" → "Before any freighter does?" (meta-joke: a quibble over Nessa's word choice)
5. P15, line 5, Nessa: "Should, if we want an answer before we put a freighter in it." → "That's the point. We go first so a freighter doesn't have to." (meta-joke, follows 4; "Agreed." still follows)

### Page 17 (`GWA_I01_P17`)

6. P17, line 6, Nessa: "Then give me us." → "Lock me to it." (then)

### Page 18 (`GWA_I01_P18`)

7. P18, line 6, Samira: "Then calculate it for freighter margins, not ours." → "Good. Work it out for freighter margins, not ours." (then)

### Page 22 (`GWA_I01_P22`)

8. P22, line 6, Samira: "Then do not name it yet." → "Log it. Don't name it yet." (then; it keeps her P11 rule of no mechanism without evidence)

**Lines checked and kept.** P12 "That sounds like no." / "It means I will not call it public-safe." uses the idiom, and the exchange is about what red status means. P16 "Do not fly what used to be true." P19 "Transit possible is not route certified." This is policy, not wordplay. P21 "Good crossing, Pell." / "Good answer, Arrow." Callbacks kept: the uneven three-pulse (P10, P17).

---

## 5. Rex Fleet: Slip Knife, Issue 1 (`RFSK_I01_*`)

Entries give the line's position on the page.

1. P05, line 6, Tomas: "Then it isn't a gap." → "We wait for the next one." (then)
2. P09, line 3, Nadi: "Then plan again." → "Plan for eighty-four." (then)
3. P13, line 3, Bram: "Then pull harder." → "Put your weight on it." (then; it matches P14, where Jonas leans his full weight into the winch)
4. P21, line 2, Bram: "Then get it." → "Good. Keep the line moving." (then; the panel has him send the next pallet around the spill)
5. P22, line 3, Nadi: "If he rhymes my drive with 'alive,' I'm leaving." → "If my drive explodes in the chorus, I'm leaving." (meta-joke: a joke about rhyme. The new line keeps the joke about the song growing.)

**Lines checked and kept.** P06 "They sound rested." is about the blockade crew, not wording. P07 "It means they're looking where we were." P17 "Please don't say that where it can hear you." P22 "There will be by the second verse." This is about the tall tale growing, not language. P19 "Tomas, be boring." / "Finally."

---

## 6. Rex Fleet: Crimson Warden, Issue 1 (`RFCW_I01_*`)

Entries give the line's position on the page.

### Page 1 (`RFCW_I01_P01`)

1. P01, line 4, Quill: "Then ask twice." → "Write it up. Nobody signs it off on one ask." (then; the panel has Cal write the fault down)
2. P01, line 7, Korr: "Then don't." → "Everyone's busy. Fly your launch." (then)

### Page 4 (`RFCW_I01_P04`)

3. P04, line 2, Korr: "Then stop looking for weapons." → "Stop hunting. Look at the ships." (then)

### Page 5 (`RFCW_I01_P05`)

4. P05, line 6, Rooke: "Then spend the six minutes." → "Launch them." (then)

### Page 6 (`RFCW_I01_P06`)

5. P06, line 6, Quill: "Then no." → "No. It flies once and lands on somebody." (then; this foreshadows the P09 to P10 recovery crash)

### Page 8 (`RFCW_I01_P08`)

6. P08, line 6, Shaw: "Good word. Keep using it." → "Thanks, Hart. Stay right there." (meta-joke)

### Page 12 (`RFCW_I01_P12`)

7. P12, line 6, Rooke: "Then it isn't an alternate." → "So we have no alternate." (then; Neral's "No." still follows)

### Page 14 (`RFCW_I01_P14`)

8. P14, line 7, Rooke: "So say the whole answer." → "And what does that cost us, Dax?" (meta-joke: about how Neral phrased it; "We preserve the carrier by leaving people behind." still follows)

### Page 21 (`RFCW_I01_P21`)

9. P21, line 3, Rooke: "Then don't fire a full pattern." → "Fire a partial. Mind our traffic." (then)

### Page 22 (`RFCW_I01_P22`)

10. P22, line 2, Quill: "Then stop asking for the whole bus." → "Lane one I can do. Not the whole bus." (then; unclear: Malk had just asked for lane one only)

### Page 26 (`RFCW_I01_P26`)

11. P26, line 4, Korr: "That's a generous description." → "Not much of it." (meta-joke)
12. P26, line 5, Malk: "Land on the generous part." → "Land on that part." (meta-joke, follows 11)

**Lines checked and kept.** P11 Nyr: "No, you can stand up. Those are different findings." This is a medical distinction. P15 "After that I stop promising." P23 "Suit's pessimistic." / "Professionally." P25 Neral: "Recovery order Korr one, then cover three." is a sequence. P27 "I count it." / "All right." Callbacks kept: "lying" hardware (P01, P09), four meters (P16, P20), and Cal's mug (P01, P27).

---

## 7. Rex Fleet Academy: Reach and Resolve, Issue 1 (`RFA_RR_I01_*`)

Entries give the line's position on the page.

1. P01, caption 7: "This course is about what happens when the words stop agreeing." → "This course is about what happens when they pull in opposite directions." (meta-joke: the caption treats the doctrine as wording. "Every cadet can repeat the words." stays; it is about rote learning.)
2. P06, line 3, Mira Cale: "Then the next one." → "There's always a next one." (then; it keeps her denial)
3. P14, line 4, Ava: "Then we keep sending the numbers." → "We send every update anyway." (then)
4. P15, line 5, Technician: "...We're out." → "...We're out of tolerance." (unclear: "out" can read as out of stock)
5. P23, line 4, Nadi Voss: "Then we leave them something that works without us." → "Whatever we leave has to work without us." (then)

**Lines checked and kept.** P08 Ava: "Food first." / "Then seed stock and machine patterns." This is an unloading order. P09 "That's not the same thing." / "No." P12 "We buried everyone who trusted a green light." Callbacks kept: the two route tokens (P02, P19, P23), Reach/Resolve, echoed by Doctrine of Many Crowns P24, and the P24 teaser for Issue 2.

---

## 8. Rex Fleet Academy: Anomalies of Broken Space, Issue 1 (`RFAA_ABS_I01_*`)

Entries give the line's position on the page.

1. P14, line 4, Talia: "Changes. Phase down to the next anchor, then gap up." → "Changes. Phase down, one anchor at a time." (unclear: "gap up" is never defined. The panel plan describes an ordered sequence of anchor relationships.)
2. P20, line 3, Jonah: "Working." → "So they could change?" (meta-joke)
3. P20, line 4, Jia: "Important word." → "They might." (meta-joke, follows 2; Talia's "Because they overlap." and Jia's "filing system" line still follow)
4. P21, line 9, Jonah: "Usually." → "And when it isn't?" (meta-joke, goes with 5)
5. P21, line 10, Jia: "You'll learn to hate that word." → "That's most of this course." (meta-joke)

**Lines checked and kept.** P02 "That's a sensor problem, not a definition." / "Operational definition or physics?" This is the lesson question itself, not a language joke. P13 "So the straight run closed." P22 "All of them badly." / "That's reassuring." / "It shouldn't be." Callbacks kept: "Distance is not position" (P19, P24). Jia's "Phase-heavy. Usually." stays, so the Academy "usually" motif in Between the Beacons, Physics of the Lattice and Doctrine of Many Crowns is unaffected.

---

## 9. Rex Fleet Academy: Between the Beacons, Issue 1 (`RFA_BB_I01_*`)

Entries give the line's position on the page.

### Page 5 (`RFA_BB_I01_P05`)

1. P05, line 3, Tomas: "That sounded encouraging for half a second." → "So I can just keep going?" (meta-joke; Jia's "Correction load climbs..." now answers it)

### Page 9 (`RFA_BB_I01_P09`)

2. P09, line 4, Miko: "Different sentence." → "Not the same thing." (meta-joke; "Remember that difference." still follows)

### Page 12 (`RFA_BB_I01_P12`)

3. P12, line 2, Rhea: "Academy makes that sound tidy." → "Until the field changes its mind." (meta-joke)
4. P12, line 3, Jia: "Captain Rhea Orun. Private survey." **The dialogue and panel plan say Rhea Orun. The shelf record and every speaker label say "Captain Rhea Calder."** → Keep this balloon as written and use **Rhea Orun** everywhere (shelf name, handle and speaker labels). (inconsistent: "Rhea Calder" is also Aegis Vigil's rescue chief, a different person. See Question 1.)

### Page 18 (`RFA_BB_I01_P18`)

5. P18, line 1, Elian: "I thought green was ours." → "Green still isn't ours, is it?" (inconsistent: Jia corrected Elian on exactly this on P02, "The Fleet corridor network." / "No.", so he can't make the mistake fresh)
6. P18, line 2, Jia: "Common mistake." → "No. It never was." (inconsistent, follows 5; "Green is the Verge." still follows)

### Page 19 (`RFA_BB_I01_P19`)

7. P19, line 5, Tomas: "Not the road crew." → "Nobody remembers the road crew." (unclear: as written it can mean the road crew doesn't remember Rome)

### Page 26 (`RFA_BB_I01_P26`, teaser)

8. P26, caption 5: "The Mirrorfold is what happens when “usually” stops being useful." → "The Mirrorfold is where those stop holding." (meta-joke: the caption is about a word. The "Usually." caption before it stays.)

**Lines checked and kept.** P07 "That is why we call it riding the inversion." This names a technique for students and is not a joke. It matches Physics of the Lattice P15. P10 "Unknown is red." / "Especially then." (see Question 4). P13 "Third begins an argument." / "With who?" / "Tomorrow." P25 "That sounds like a different class." uses the idiom. Callbacks kept: the teaser's "NEXT: THE FIRST INSTRUMENT" and "trust the instruments" match Navigating the Mirrorfold I01, "The First Instrument," whose P02 answer is "Your eyes."

---

## 10. Rex Fleet Academy: Navigating the Mirrorfold, Issue 1 (`RFA_NM_I01_*`)

1. P02, panel 3, Nadi: "You said instrument." → "Does it have to be a machine?" (meta-joke)
2. P02, panel 4, Vale: "I did." → "No." (meta-joke, follows 1; "Your eyes." still follows)
3. P05, panel 5, Tamsin: "Then one of us is finally getting enough sleep." → "Good. One of us looks rested." (then)
4. P15, panel 3, Pell: "Best sentence I've heard all day." → "Best news I've had all day." (meta-joke)
5. P15, panel 5, Vale: "Then we take the pod with us." → "We tow the whole pod out with us." (then)
6. P17, panel 3, Vale: "Past tense." → "It worked before the tide moved." (meta-joke: grammar; this ties to the Lattice tide on P16)
7. P19, panel 4, Pell: "You enjoy that sentence too much." → "You're enjoying this." (meta-joke)
8. P19, panel 5, Vale: "I will enjoy it when we are outside." → "I will when we are outside." (meta-joke, follows 7)
9. P21, panel 3, Vale: "Then we ask a different question." → "We need a different test." (then; "Which is?" and "Which one can we physically block?" still follow)

**Lines checked and kept.** P08 "Agreement without independence is confidence wearing a uniform." is Vale's teaching voice and is not about language. P12 "Difference feels academic." / "Not if you want to arrive." P17 "Red does not mean doomed. It means unverified." is about status, not words. P19 "That is light from a wall." P22 "Ugly is honest." Callbacks kept: "There's another you" (P05 Lio, P18 Pell), "Your partner is a physical fact" (P04, P18), and the field practicum at Glass Horizon Survey Docks (P10, P24).

---

## 11. Rex Fleet Academy: The Core Worlds, Issue 1 (`RFA_CW_I01_*`)

Entries give the line's position on the page.

1. P04, line 4, Teral: "I want you to discover what the word means before you print it." → "I want you to find out what the Core actually is before you draw it." (meta-joke)
2. P09, line 4, Ma Neris: "Then make a better map." → "Make one that does." (then; it answers "That is not how maps work.")
3. P09, line 6, Ma Neris: "Spell my name right." → "Put the bakery in too." (meta-joke)
4. P22, line 7, Lysa: "Then spend it." → "Yes. That's what it's for." (then; it answers "You are spending Core privilege.")

**Lines checked and kept.** P08 "Shatterbread." / "My grandmother called it ration brick." This is food history, not wordplay. P11 "Center of what?" P20 "A useful answer that learned to call itself the question." / "That sounds unfair to Meridian." (idiom) / "Good. Defend it." Callbacks kept: "It still looks like the center." (P10, P23).

---

## 12. Rex Fleet Academy: Doctrine of Many Crowns, Issue 1 (`RFA_DMC_I01_*`)

Entries give the line's position on the page.

1. P02, line 2, Bex: "Then count the food before you do anything clever." → "Food first. Count it before anyone does anything clever." (then)
2. P05, line 5, Iona: "Then we cannot afford to lose tomorrow inside a bad count." → "And hungrier tomorrow if we count wrong." (then; it answers "People are hungry now.")
3. P06, line 5, Iona: "Eat the seed tonight and the ledger will look very clean when we starve." → "Eat the seed tonight and there is no crop next year." (unclear: the ledger irony works against Iona's own case)
4. P08, line 4, Cal: "Then we become the part that sees both." → "We can see both." (then; "One board. One clock." still follows)
5. P17, line 6, Sela: "Then we do not have two escorts." → "We have no escorts to spare." (then)
6. P22, line 4, Kez: "Then why preserve the Crowns at all?" → "Why keep the Crowns at all?" (then)

**Lines checked and kept.** P12 Maera: "And when this is over?" / "Then you bring this order to me." This "then" means "at that time." P03 "You're all answering a different question." This frames the lesson and is not wordplay. P20 "Later, we called them Crowns." P23 "That sounds like something the Crowns would object to." (idiom) / "Frequently." Callbacks kept: P24 "Reach... Resolve..." matches Reach and Resolve. See Question 3 for Sela's P18 line and Question 4 for "Especially then."

---

## 13. Rex Fleet Academy: Physics of the Lattice, Issue 1 (`RFAPL_I01_*`)

Entries give the line's position on the page.

1. P09, line 4, Oris: "Then the segment is red." → "Segment goes red." (then; "Even if it might be fine." / "Especially then." still follow)
2. P10, line 3, Jo Vale: "No. I said what we measured." → "No. Quiet is what we measured." (meta-joke)
3. P10, line 4, Kade: "Keep those sentences separate." → "Safe is what you'd still have to prove." (meta-joke)
4. P11, line 3, Mira Sen: "Then what are we solving?" → "What are we solving, if nobody crosses?" (then)

**Lines checked and kept.** P07 "That answer has killed people." P13 "Green never meant flat." / "It meant verified." These are about status, not words. P15 "Name it." / "Riding the inversion." This names a technique and matches Between the Beacons P07. P17 "Pretty route, actually." P19 "Let me enjoy one thing." Callbacks kept: the opening and closing "Shortest path between two points?" (P01, P22).

---

## Optional: time-narrating captions

These are not entries. They are listed for the publisher to decide.

- Between the Beacons P26 teaser, caption 13: "Then the instruments disagree." It reads as a punchline built on "Then." Optional alternative: "Until the instruments disagree."

No other caption in the batch uses "Then."

## Questions

*Publisher 2026-12-08: naming questions (Rhea Orun/Calder, names reused across books, Far Lantern and Glass Horizon) are DEFERRED to a future pass under the name rules. Not decided now.* for the publisher

1. **Between the Beacons: Rhea Orun or Rhea Calder?** The private survey captain is introduced as "Captain Rhea Orun" in Jia's P12 balloon and in the P12 panel plan. Her shelf record, her handle and the speaker labels on all 20 of her lines say "Captain Rhea Calder." Aegis Vigil already has a different Chief Rhea Calder. Recommended: make her **Rhea Orun** everywhere (shelf name, handle `@starsplit.rhea.orun`, speaker labels) and leave the dialogue as written. Alternative: keep Calder and change Jia's balloon to "Captain Rhea Calder. Private survey.," accepting two unrelated Rhea Calders in the same universe.
2. **Name reuse across the Rex Fleet books.** These 13 books reuse many first and last names for unrelated people. Pell appears five times (Niko, Jonas, Joren, Oren, Iona) and Tomas six. Rhea appears five times (Solenne, Calder ×2, Kell, Malk) and Kade four (Imani, Elian, Tomas, Sera). Mira appears four times (Tann, Dace, Cale, Sen), and Imani, Korr, Nadi, Lysa and Renn three each. Released canon adds Billie Rusk beside Stormwell's Imani Rusk. Recommended: no change in this pass, and a separate naming pass later if you want one, starting with the pairs readers will meet side by side in the Academy line. Alternative: accept the reuse as a deliberately common naming culture.
3. **One line appears in two books.** Aegis Vigil P19, Mira: "No, you know the number. I know who ordered them." Doctrine of Many Crowns P18, Sela: "No. You know the number. I am the one saying no." Recommended: keep it in Aegis Vigil, where it drives the scene, and change Doctrine P18 to "No. You heard the number. I have to give the order." Alternative: keep both as an intentional echo, since Sela's lesson is the Aegis doctrine.
4. **"Especially then."** Three Academy teachers say it in reply to a cadet's "even if": Miko (Between the Beacons P10), Oris (Physics of the Lattice P09) and Corven (Doctrine of Many Crowns P23). It isn't the causal "Then" tic, but repeated across a course line it reads as one. Recommended: keep Miko's, the original lesson, and change Oris to "That's exactly when it matters." and Corven to "Your own side first." Alternative: leave all three.
5. **Aegis Vigil timing on P07.** Tern gives Good Measure "fifteen minutes to the verified edge" on P04, but Kade tells Rhea "You have sixteen minutes" on P07, after the turn has already used time. Recommended: change Kade's line to "You have until they reach the edge. I'll be asking how fast you can work." so it carries no number. Alternative: give a number you choose, such as fourteen. I didn't invent one.
6. **Far Lantern and Glass Horizon across books.** Stormwell Archive's lost survey ship is *Far Lantern*, and Navigating the Mirrorfold's flashback ship is *RFV Far Lantern*. Mirrorfold also uses "Glass Horizon Survey Docks," while Glass Horizon is a ship in its own series. Recommended: confirm whether these are the same ship and place. I made no change. If they are the same, I will draft continuity notes for both shelves for your approval. Alternative: rename one in each pair.
7. **Write-back once approved.** Recommended: compile the approved lines into each series' `pages_i01.json` `dialogueInline` or `dialogue` entries and, for Question 1, into the Between the Beacons `characters.json`. Then reassemble all 13 issues and confirm that no other line changed. Alternative: approve series by series, and I will compile each one as it is approved.
