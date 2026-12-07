# Dialogue pass: approval list, 2026-12-08

Nine WR workers read every line of every series (except Azure Reach I1, already done) for: "Then …" causality lines, jokes about the writing, lines that don't make sense, and inconsistencies. About 910 proposed changes in 18 files. Nothing is compiled until you approve.

**How to answer:** "recs" approves every entry and every recommendation below. Or approve by file, e.g. "approve SDS I1, RF I1; hold Vikings". To change single lines, give file and entry number.

**Order:** Stardust I1 and Rex Fleet I1 first, because their redraw packages wait on them.

| # | File | Entries |
|---|---|---|
| 1 | Stardust Station I1 (redraw pending): `operations/proposals/2026-12-08-stardust-station-i01-dialogue-pass.md` | ~19 |
| 2 | Rex Fleet I1 (redraw pending): `operations/proposals/2026-12-08-rex-fleet-i01-dialogue-pass.md` | ~13 |
| 3 | Azure Reach I2–I6: `operations/proposals/2026-12-08-azure-reach-i02-i06-dialogue-pass.md` | ~76 |
| 4 | Stardust Station I2–I5: `operations/proposals/2026-12-08-stardust-station-i02-i05-dialogue-pass.md` | ~63 |
| 5 | Stardust Station I6–I10: `operations/proposals/2026-12-08-stardust-station-i06-i10-dialogue-pass.md` | ~38 |
| 6 | Sunforge Outlaw I1–I6: `operations/proposals/2026-12-08-sunforge-outlaw-i01-i06-dialogue-pass.md` | ~65 |
| 7 | Sunforge Outlaw I7–I12: `operations/proposals/2026-12-08-sunforge-outlaw-i07-i12-dialogue-pass.md` | ~55 |
| 8 | Shattering I1–I6: `operations/proposals/2026-12-08-shattering-i01-i06-dialogue-pass.md` | ~55 |
| 9 | Echoes I1–I8: `operations/proposals/2026-12-08-echoes-forgotten-war-i01-i08-dialogue-pass.md` | ~63 |
| 10 | Division Threshold I1–I4: `operations/proposals/2026-12-08-division-threshold-i01-i04-dialogue-pass.md` | ~66 |
| 11 | Division Threshold I5–I8: `operations/proposals/2026-12-08-division-threshold-i05-i08-dialogue-pass.md` | ~57 |
| 12 | Vikings I1–I6: `operations/proposals/2026-12-08-vikings-2026-i01-i06-dialogue-pass.md` | ~62 |
| 13 | Vikings I7–I12: `operations/proposals/2026-12-08-vikings-2026-i07-i12-dialogue-pass.md` | ~70 |
| 14 | Rex Fleet I2–I6: `operations/proposals/2026-12-08-rex-fleet-i02-i06-dialogue-pass.md` | ~58 |
| 15 | Rex Fleet I7–I12: `operations/proposals/2026-12-08-rex-fleet-i07-i12-dialogue-pass.md` | ~32 |
| 16 | Rex Fleet spin-offs and Academy (13 books): `operations/proposals/2026-12-08-rex-fleet-spinoffs-dialogue-pass.md` | ~103 |
| 17 | Backyard Rockets I1–I8: `operations/proposals/2026-12-08-backyard-rockets-i01-i08-dialogue-pass.md` | ~56 |
| 18 | Low Tide C1–C7: `operations/proposals/2026-12-08-low-tide-c01-c07-dialogue-pass.md` | ~36 |

Entry counts include a few numbered questions or notes; exact counts are in each file's summary table.

## 1. Stardust Station I1 (redraw pending)

1. **Released wording.** Twelve of the sixteen entries change balloons that were on the released pages. Recommended: treat the Issue 1 dialogue as open for this redo, since the regeneration already replaces the released lettering with the current recipes (which differ from the release on 109 lines). Alternative: approve only entries 3, 4, 14 and 16, which touch lines that were never released, and leave the released balloons as they are in the current recipes.
2. **Entry 13 (P15, "I am respecting the future.").** Recommended: replace it as proposed; nobody can tell what it means. Alternative: keep it, if it is a line you wrote and like as a Jax non sequitur.
3. **Write-back once approved.** Recommended: compile the approved lines into the four `encoded/pages_e01_*` files, apply the one P08 panel 3 plan change, then re-run `node tools/assemble_recipes.cjs` and `node tools/test_prompt_assembly.cjs` before the image work starts. Alternative: hold the write-back until the Issues 2 to 10 files are approved too and compile everything at once. I don't recommend this, because it would hold up the Issue 1 regeneration.

## 2. Rex Fleet I1 (redraw pending)

*COS note: question 1 is already settled. #636 fixed the P03 casing, and #640 (awaiting your merge) adds Naomi's "So". The "-please-" was also fixed in #636.*

1. **Your P03 lines.** The recipe keeps your typed text exactly ("something is behind that wreck…", "…fall behind the Thunderbreak" with no period, "…better than they do. so they can kiss our flank", "captain sol says…"). The released page letters them with capitals and end punctuation ("Something is behind that wreck. Are we detecting Shard ships?", "The fleet is telling us to fall behind the Thunderbreak.", "Captain Sol says she's staying in the lead, -please- protect us from the rear."), but it keeps "they do. so they can kiss our flank" and the "-please-" as you typed them. Recommended: before regeneration, make the recipe match the released balloons exactly, so the new art letters what readers already saw. The words don't change. Alternative: leave the recipe as typed and let the letterer normalize it again.
2. **Write-back.** Recommended: once you approve, compile the approved lines into `pages_i01.json` before the regeneration package is assembled, so the new pages are lettered with them. Alternative: hold them and apply them with the regeneration package itself.

## 3. Azure Reach I2–I6

1. **Issue 2 approved pages P13, P14 and P19.** Entries 10 to 13 change four balloons on pages that are approved and lettered with the current recipe.
   - **Recommended:** re-letter those four balloons in the same pass that produces the new P01 to P11 art. Each replacement is the same length or shorter, and no panel action changes.
   - **Alternative:** leave the approved pages as they are and drop entries 10 to 13. That would leave four "Then" lines and one unclear line in Issue 2.
2. **Beatrice's "Let me walk the whole gala first. Then we'll decide." (I6 P02).**
   - **Recommended:** keep it. "First … then" is plain time order, and the page is about her refusing to decide yet.
   - **Alternative:** "Let me walk the whole gala before we decide."
3. **Turtle-Helmet Kid at the gala (I6 P22).** Maya and Sal talk about the Kid reacting to the open-ocean school, but he doesn't appear anywhere else in Issue 6, and the gala reads as a sponsor, board and donor night.
   - **Recommended:** keep the lines and add him as a silent background figure in the P16 arrival crowd (an art-direction note only; no new dialogue).
   - **Alternative:** leave it as an offscreen moment, as written.
4. **Issue 1 "Then" lines (outside this batch).** PR #637 still has three spoken "Then" lines. One of them was introduced by the approved I1 pass itself (entry 52). If you want Issue 1 brought into line, these replacements are the same length or shorter for re-lettering:
   - P08, Julian: "Then we move." → "We move it."
   - P10, Maya: "Fine. Then the choreography needs room. …" → "Fine. But the choreography needs room. …" (rest unchanged)
   - P11, Maya: "Then say the boring thing." → "Say it anyway."

   The I1 teaser captions "Then they tell the story." / "Then the story gets better." narrate time and are optional ("They tell the story." / "And the story gets better.").
   - **Recommended:** a small I1 addendum with these three lines, compiled with or after #637.
   - **Alternative:** leave Issue 1 as #637 compiles it.
5. **Write-back once approved.**
   - **Recommended:** after you approve this, compile the approved lines into the `pages_e02_*`, `pages_e03_*`, `pages_e04_*`, `pages_e05` and `pages_e06` overlays and the I3 and I5 intro editorials. In the same pass, update the production text that quotes a changed line, so the assembled prompt doesn't contradict its own `[DIALOGUE]`:
     - I3 P04 panel plan: "three meters" → "ten feet" (two places).
     - I6 P22 summary: "service lift" → "service elevator".

     Entry 67 needs no panel-plan change; the plan already gives the question to Fleur.
   - **Alternative:** compile the dialogue only and leave the panel plans and summaries as they are.

## 4. Stardust Station I2–I5

1. **Issue 4 editor's intro.** It is built on a word: "Temporary is one of the most useful words in maintenance... On Stardust Station, both definitions are useful." It is signed by you, so I left it out of the entries. Recommended: keep it, since it is the editor's voice, not a character commenting on language. Alternative, if you want the series free of word jokes: "Temporary patch. Temporary authorization. Temporary workaround. On Stardust Station, temporary means this is not the solution, and please stop asking when the solution gets here."
2. **Issue 2 re-lettering.** Recommended: re-letter the 14 Issue 2 balloons and teaser caption on the existing art, which is the house standard. Every replacement is about the same length or shorter, and no panel action changes. Alternative: regenerate only the pages whose balloons change length noticeably (P12 and P14 are the only two that grow, by a few words).
3. **Whose gathering is it in I5 P20?** Recommended: keep it Mira's, as the plan and Pixa's line say, with Kreeb vouching for her (entry 57). Alternative: make Kreeb the host, as for the I2 dinner where Mira cooked. Pixa would then say "Kreeb is having people over. Mira's cooking." and Kreeb keeps "You're welcome," but the panel 2 plan ("mentions Mira's gathering") would change.
4. **Write-back once approved.** Recommended: compile I2 and I3 into their `encoded/pages_e02_*` and `pages_e03_*` files and I4 and I5 into `pages_e04.json` and `pages_e05.json`, then re-run `node tools/assemble_recipes.cjs` and `node tools/test_prompt_assembly.cjs`. Alternative: compile Issue 2 first so its re-lettering can start, and the rest afterward.

## 5. Stardust Station I6–I10

1. **"Central" or "central."** Dialogue mostly writes the head office as "central" (lowercase) in Issues 3 to 10, while captions and one card write "Central" and "Corporate." Recommended: capitalize "Central" everywhere it names the office, as the Issue 8 and 9 teasers already do. Alternative: leave the lowercase as in-world shorthand.
2. **I6 P15 panel 2 (plan note B).** Recommended: change the plan to match the dialogue. Alternative: add the temperature exchange to match the plan.
3. **Write-back once approved.** Recommended: compile into `pages_e06.json` to `pages_e10.json` with the approved plan notes, then re-run `node tools/assemble_recipes.cjs` and `node tools/test_prompt_assembly.cjs`. Alternative: compile Issues 6 to 10 together with Issues 2 to 5 in one pass.

## 6. Sunforge Outlaw I1–I6

1. **Re-lettering approved art.** Nine entries touch approved, unreleased art: Issue 1 entries 1 to 6 and Issue 2 entries 7 to 9. Recommended: approve them and re-letter those balloons before release; each replacement is the same length or shorter and keeps the panel action. Note that the Issue 1 P20 scene is one of the shifted files in the QA report (`operations/qa/2026-11-30-sunforge-outlaw-i01.md`), so the letterer should work from that report's mapping. Alternative: keep the approved pages as drawn and apply the pass only to pages without art (Issue 2 P11 onward).
2. **Issue 1 P21 repeats P10.** After the 2026-11-30 write-back, P21 repeats P10's exchange almost word for word ("You had his bag…", "You trust him." / "I trust what I've seen him do.", "That's a careful answer.", "I can still hear you."). The QA report flagged this. Recommended: re-letter P21 with new dialogue in the same cab three-shots, keeping "That's the part I don't like." / "How fast they decided." and the panel 5 handoff to P22 ("Good. Where are we going?"). If you want this, I'll draft the middle lines for your approval. Alternative: keep the repeat as an intentional callback.
3. **Contractions.** From Issue 4 on, Brandon, Jessie and Eva often speak without contractions ("I am", "That is", "Do not"). In Issues 1 to 3 they nearly always use them. Samuel, Raina and the older townspeople are formal on purpose. Recommended: once this pass is approved, a separate light pass that restores contractions for the trio only, with no other wording changes. Alternative: leave their speech as it is.
4. **Issue 3 time of day (entry 14).** Recommended: "Afternoon." Alternative: keep "Evening." as the club's house greeting below ground and change Isabella's P16 "all afternoon" to "all evening"; P19's daylight would then need a panel note.
5. **Temporal "Then" lines.** Recommended: keep the twelve time-sequence lines and four captions across both files, as the brief directs. Alternative: apply the listed alternatives too, so no "Then" remains anywhere in the series.
6. **Write-back once approved.** Recommended: compile the approved lines into `data/shows/sunforge-outlaw-s1/pages_e01.json` to `pages_e06.json`, updating any panel-plan quotes that repeat a changed line, then reassemble and confirm that no other text changed.

## 7. Sunforge Outlaw I7–I12

1. **Rumor chain names in Issue 10 P17.** The chain runs "Mary at South Cut" → "Len" → "Bellweather." Mary Bell (Bellweather, Issue 5) and Len (the Mirage pianist, Issue 3) are established characters, so readers will take these as callbacks, and Samuel saying "Len told me" suggests he has kept up with the Mirage. Recommended: if they are meant as callbacks, keep them and I'll add one line making the connection clear; if not, use unnamed sources ("A carter at South Cut." / "The carter got it from a drover.") so no new fact is implied. Either choice is yours, because it decides whether these people know each other.
2. **Write-back once approved.** Recommended: compile the approved lines into `data/shows/sunforge-outlaw-s1/pages_e07.json` to `pages_e12.json`, updating any panel-plan quotes that repeat a changed line, then reassemble and confirm that no other text changed. The contraction pass (Question 3 in the Issues 1 to 6 file) would follow as a separate proposal.

## 8. Shattering I1–I6

1. **Issue 1 approved art.** Every Issue 1 page has approved draft art lettered from the recipe. Entries 1–7 change seven balloons on P07, P09, P10, P12, P22 and P23. **Recommended:** re-letter those six pages; every replacement is the same length or shorter and keeps the panel action. Alternative: leave Issue 1's seven "Then" lines as they are so the approved art stays untouched, and apply the pass from Issue 2 on.
2. **Issue 1 page 4 (your rewrite of 2026-11-01).** I made no entries here. Two small things you may want: (a) "Ok, so what?" uses "Ok"; the American form is "OK." (b) The panel plan still ends "on the ceremony continuing smoothly under his call for steady language," but no line on the page now calls for steady language. **Recommended:** change "Ok" to "OK" and change the panel 5 direction to "End on the ceremony continuing smoothly behind them while the three keep their voices down." Alternative: leave the page exactly as it is.
3. **Issue 1 page 3, Lochran: "With half the Cooperative arriving at once, a recurring timing error is not noise."** The panel plan says he dismisses the pattern as "produced by looking too hard for one," but the line says the opposite. Your P04 rewrite has Lochran say "We have a bad reading," which fits the line as written. **Recommended:** keep the line and change the P03 panel 3–4 direction so that he accepts the reading and chooses caution, which matches P04 and his later "verify the scale" position. Alternative: make him dismiss it, for example "With half the Cooperative arriving at once, some timing noise is normal." (same length as the approved balloon).

## 9. Echoes I1–I8

1. **Issue 1 approved art.** Entries 2–9 change eight balloons on seven approved pages (S08, S11, S12, S13, S15, S17, S20). Entry 7 is recipe-only. **Recommended:** re-letter those seven pages; each replacement is the same length or shorter and keeps the panel action. Alternative: keep Issue 1's approved art as it is, apply only entries 1 and 7 there, and start the pass at Issue 2.
2. **Rae's naming-the-cost thread (I6 S13, I7 S12, I8 S10–S11).** Several lines turn on what something is called ("calling it mercy," "What should I call it?"). **Recommended:** keep them. They are about the war's decisions, not jokes about language, and they build to Rae's "Nobody chooses for everyone again." Alternative: WR drafts versions that keep the argument but drop the word "call," for example I8 S10 "I disagree with calling it mercy." → "It isn't mercy." and I8 S11 "What should I call it?" → "What is it?"
3. **The Issue 8 closing editorial.** **Recommended:** entry 60, which restores the antecedent in one caption. Alternative: restore the cut caption as it was ("Eight issues ago, Echoes began with a man who could not explain why he kept digging."), or simply drop "him": "Now the universe has started answering."

**Write-back note.** Once lines are approved, they must be compiled into `scenes_e01.json` to `scenes_e08.json` in both places they appear: the dialogue list and the panel-plan text that quotes the same lines (the "Exact lettering placed in this panel" cues in I1–I2, and the quoted lines in the I3–I8 panel plans). If the two disagree, the assembler gives the artist two versions of the line.

## 10. Division Threshold I1–I4

1. **The Issue 1 / Issue 2 boundary (OPS-0068).** Since the approved I1 critique fixes, I1 P21–P22 complete Kellen's opening-desk challenge and the organizer's decision ("We open. And every stall hears what you just told me."), and the teaser says "Concourse 17 opened on time." I2 P01–P02 still replay both scenes as if they hadn't happened ("And what am I supposed to close for?", "You again." / "Same concourse. Three permits."). The I2 P01 panel plan and summary also still use the old "fragment." Recommended: rewrite I2 P01–P02 as the aftermath of the I1 decision under OPS-0068, not in this pass. Entries 12–15 fix the "Then" lines on those pages either way. Alternative: approve the line fixes now and leave the scene structure for OPS-0068.
2. **The repeated "Take the names off" scene (I2 P23 and I3 P14).** Nico runs the same exercise twice, first with Ostra, then with John. Recommended: keep both, and make I3 P14 a deliberate echo by changing Nico's panel 1 line from "Take the names off." to "Same test I gave Ostra. Take the names off." Alternative: cut the exercise from I2 P23 and let I3 P14 carry the discovery alone. That moves Ostra's "They wrote it for us." beat.
3. **Issue 1 art.** Draft art exists for I1. Recommended: re-letter the drafts with entries 1–11 when the pages are mastered, since every replacement fits the original balloon. Alternative: regenerate the affected pages (P06, P09, P11, P13, P18, P20, P22).
4. **Borderline language lines.** I3 P06 "That's not the same statement." (entry 30) isn't a joke, but it is a character commenting on a claim's phrasing. Recommended: take entry 30. Alternative: keep the original.

## 11. Division Threshold I5–I8

1. **The lab administrator's last line (I6 P15).** Recommended: entry 15, "I won't defend all of it. I'd still measure.", which keeps him the non-villain the summary describes. Alternative: keep "I can't defend what we did." as a deliberate collapse under Kellen's pressure. If you choose this, I recommend cutting his panel 4 argument so the turn is earned.
2. **I6 P19 panel plan vs. dialogue.** The panel 5 plan has Kellen call Axiom's answer "almost moral" and Axiom call it "accountable." The dialogue has neither. Recommended: add Axiom's "No." (entry 19), keep the current panel 5 dialogue, and update the panel 5 plan at write-back so it matches. Alternative: write panel 5 lines that match the plan (for example, Kellen: "That's almost moral." / Axiom: "It is accountable.").
3. **Borderline "sounds" lines.** I5 P24 "they sound narrower" (entry 12) and I8 P23 "That sounds like what you were asking for" (entry 53) use "sound" in its ordinary sense, not as a joke about language. Recommended: take both, since the change costs nothing and nothing about how things "sound" survives. Alternative: keep the originals.
4. **I6 P20 speaker change (entry 20).** Recommended: move "They're not one thing either." to Ostra, as proposed. Alternative: keep it with Nico and change his next line to a statement, for example "Disagreement doesn't scare you." That keeps Ostra's "I find it honest."

## 12. Vikings I1–I6

1. **I1 released lines.** All of them are yours, so I made no entries. Two read oddly on a fresh pass: P13 Bjorn "That mud of your mark smells bad." and P04 Bjorn "And it is land still." Recommended: keep both as released; they read as Bjorn's old-world voice. Alternative: re-letter P13 as "Your mark-mud stinks." (shorter) and P04 as "Land. Real land." I won't touch either without your word.
2. **I1 P15 "Well, alright then." and P11 "But first.... There's paperwork to do."** The released art matches the recipe. "Then" here is an idiom, not a causal line. Recommended: keep "Well, alright then." as your line. For American spelling, re-letter only "alright" → "all right", and fix the four-dot ellipsis on P11 to "But first... there's paperwork to do." Alternative: leave both pages as released.
3. **Carrie's formal register in I2–I3** ("It is a lease violation," "Do not give me today's problem before breakfast"). Her dialogue pattern calls for fast, contracted New York speech. I only changed the lines that also had another problem (entry 23). Recommended: leave the rest; her formality reads as on-the-record caseworker speech in the early issues. Alternative: I draft a contraction pass on Carrie for I2–I3.
4. **I4 P19 "When Astrid was young I—".** It hints that Bjorn raised Astrid, and that fact is in no canon file. Recommended: entry 31 removes the hint. Alternative: keep it and record a Bjorn–Astrid history in `characters.json`. That would be new canon, and I12's "five adults, not one household hierarchy" would then need care.
5. **I6 P16 "Budget." / "Tally."** Bjorn swaps Carrie's word for his own. The panel plan calls for it, and it names the issue. It is a correction of a word, though not a joke about language. Recommended: keep it, as it is the title beat. Alternative: Carrie "Look at that. You're under." / Bjorn "Tally holds."
6. **Write-back once approved.** Recommended: compile the approved lines into `pages_i02.json`, `pages_i03_territory.json`, `pages_i05_neighborhood.json` and `pages_i06_tally_of_dishonor.json`, along with the matching panel-plan paraphrases. Send the five Issue 4 lines to the image system with the queued P06/P15/P19 fixes, and write them into `pages_i04_iron_worm.json` in the same change. Alternative: hold Issue 4 until the queued fixes land, then re-letter in a second pass.

## 13. Vikings I7–I12

1. **Bjorn's contractions in I9–I12.** From I9 on, Bjorn says "I'll," "It's not fine," "He's an idiot" and "What's the folder for." In I1–I8 he says "do not" and "I will." Recommended: keep it as a deliberate loosening as he settles in, which fits the Trial of Toil arc. Alternative: I draft a voice pass that restores his uncontracted speech in I9–I12.
2. **I7 P12, Gunnar reading aloud.** "I can hear where it turns." and "Hearing it is different." are about how writing sounds. They are the premise of The Skaldic Interface, not a joke. Recommended: keep them with entries 3 to 5 applied. Alternative: cut the exchange down to "You are reading it aloud." / "Quietly." / "Like a skald." / "Read it to me."
3. **Names for the two male Kin.** Their personal names are an open, optional decision in `characters.json`. In I10 P05 Carrie speaks the production labels. Recommended: entries 29 to 31, which avoid names. Alternative: you supply two names, and I use them in I10 P05 and anywhere else a character addresses them.
4. **I12 P13 vs P19, Carrie's intake confession.** Recommended: entries 59 and 60, which keep the full explanation for the hearing on P19 and drop "three languages in the room," a fact that appears nowhere else. Alternative: keep P13 as written and shorten P19 to "Bjorn could answer. I used his. And I never fixed it."
5. **"Ms. Carrie" / "Mr. Bjorn" in the hearing (I12 P09, P15, P21, P22, P24).** A hearing officer would normally use surnames, and Carrie's legal name is an open decision. Recommended: keep the first-name honorifics. They read as a kind officer working from DTI file names. Alternative: you lock Carrie's surname, and I re-draft the five officer lines.
6. **Write-back once approved.** Recommended: compile the approved lines, and the panel-plan paraphrases that quote them, into `pages_i07_skaldic_interface.json`, `pages_i08_provision.json`, `pages_i09_trial_of_toil.json`, `pages_i10_belonging.json`, `pages_i11_war_council.json` and `pages_i12_trial_by_combat.json` in one change per issue. Alternative: compile I7–I9 first and I10–I12 after art review.

## 14. Rex Fleet I2–I6

1. **I2 P14, Dominion's last balloon (entry 10).** The candidate art letters "Your replacement will be sent. You retain responsibility for your ship until relieved." The recipe names Deka. Recommended: keep the candidate art's wording and change the recipe to match, since the art is approved and P18 introduces Deka by name on the bridge anyway. Alternative: re-letter the candidate page with the recipe line, which names Deka one page earlier.
2. **Held items H1 to H5.** Recommended: release all five; each is a one-phrase fix and keeps the punch-up's intent. Alternative: keep the approved punch-up exactly and drop them.
3. **Dominion and Selene on cast pages.** Dominion speaks in I4, I6 and I7 and Selene in I4, but neither is on those cast pages (the I2 and I3 cast pages do list Dominion). Recommended: leave them off, since the cast pages list the issue's principal players and both appear only on screens or at a console. Alternative: add them under THE FLEET wherever they speak.
4. **Write-back once approved.** Recommended: compile I2 and I3 into `pages_i02.json` and `pages_i03.json`, I4 to I6 into the files that currently carry their dialogue (the encoded `pages_i04`–`pages_i06` and, for I4, the `issue_04_*` overlays, after checking which one wins in assembly), and the I3 cast and I5 caption into `editorial_pages.json`. Re-letter the I2 candidate pages that change (P01, P05–P07, P09–P11, P14–P18).

## 15. Rex Fleet I7–I12

1. **Held items H6 and H7.** Recommended: release both. Alternative: keep the approved punch-up lines.
2. **Dominion and Selene on cast pages.** Dominion speaks in I7, I11 and I12 and Selene in I8, I11 and I12, but neither is on those cast pages. Recommended: leave them off. They appear on screens or at the record console, and the cast pages list the principals. Alternative: add them under THE FLEET wherever they speak. (Halev is different: he is a principal and is listed in I9, I11 and I12, so entries 7 and 19 add him.) The I12 cast's listing of Pike and Tali, who appear on no I12 page, was already reported to COS in the punch-up and is not repeated here.
3. **Write-back once approved.** Recommended: compile the story-page lines into the encoded `pages_i07`–`pages_i12`, and the cast and opening fixes into `editorial_pages.json`, then reassemble and confirm every other line is byte-identical.

## 16. Rex Fleet spin-offs and Academy (13 books)

1. **Between the Beacons: Rhea Orun or Rhea Calder?** The private survey captain is introduced as "Captain Rhea Orun" in Jia's P12 balloon and in the P12 panel plan. Her shelf record, her handle and the speaker labels on all 20 of her lines say "Captain Rhea Calder." Aegis Vigil already has a different Chief Rhea Calder. Recommended: make her **Rhea Orun** everywhere (shelf name, handle `@starsplit.rhea.orun`, speaker labels) and leave the dialogue as written. Alternative: keep Calder and change Jia's balloon to "Captain Rhea Calder. Private survey.," accepting two unrelated Rhea Calders in the same universe.
2. **Name reuse across the Rex Fleet books.** These 13 books reuse many first and last names for unrelated people. Pell appears five times (Niko, Jonas, Joren, Oren, Iona) and Tomas six. Rhea appears five times (Solenne, Calder ×2, Kell, Malk) and Kade four (Imani, Elian, Tomas, Sera). Mira appears four times (Tann, Dace, Cale, Sen), and Imani, Korr, Nadi, Lysa and Renn three each. Released canon adds Billie Rusk beside Stormwell's Imani Rusk. Recommended: no change in this pass, and a separate naming pass later if you want one, starting with the pairs readers will meet side by side in the Academy line. Alternative: accept the reuse as a deliberately common naming culture.
3. **One line appears in two books.** Aegis Vigil P19, Mira: "No, you know the number. I know who ordered them." Doctrine of Many Crowns P18, Sela: "No. You know the number. I am the one saying no." Recommended: keep it in Aegis Vigil, where it drives the scene, and change Doctrine P18 to "No. You heard the number. I have to give the order." Alternative: keep both as an intentional echo, since Sela's lesson is the Aegis doctrine.
4. **"Especially then."** Three Academy teachers say it in reply to a cadet's "even if": Miko (Between the Beacons P10), Oris (Physics of the Lattice P09) and Corven (Doctrine of Many Crowns P23). It isn't the causal "Then" tic, but repeated across a course line it reads as one. Recommended: keep Miko's, the original lesson, and change Oris to "That's exactly when it matters." and Corven to "Your own side first." Alternative: leave all three.
5. **Aegis Vigil timing on P07.** Tern gives Good Measure "fifteen minutes to the verified edge" on P04, but Kade tells Rhea "You have sixteen minutes" on P07, after the turn has already used time. Recommended: change Kade's line to "You have until they reach the edge. I'll be asking how fast you can work." so it carries no number. Alternative: give a number you choose, such as fourteen. I didn't invent one.
6. **Far Lantern and Glass Horizon across books.** Stormwell Archive's lost survey ship is *Far Lantern*, and Navigating the Mirrorfold's flashback ship is *RFV Far Lantern*. Mirrorfold also uses "Glass Horizon Survey Docks," while Glass Horizon is a ship in its own series. Recommended: confirm whether these are the same ship and place. I made no change. If they are the same, I will draft continuity notes for both shelves for your approval. Alternative: rename one in each pair.
7. **Write-back once approved.** Recommended: compile the approved lines into each series' `pages_i01.json` `dialogueInline` or `dialogue` entries and, for Question 1, into the Between the Beacons `characters.json`. Then reassemble all 13 issues and confirm that no other line changed. Alternative: approve series by series, and I will compile each one as it is approved.

## 17. Backyard Rockets I1–I8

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

## 18. Low Tide C1–C7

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

## Other open items

- Azure Reach I1 addendum: three "Then" lines still in the approved I1 pass (P08 "Then we move." → "We move it."; P10 "Fine. Then the choreography…" → "Fine. But the choreography…"; P11 "Then say the boring thing." → "Say it anyway."). Rec: approve.
- Low Tide / BR QA (operations/qa/2026-12-08-low-tide-c01-br-i03-approvals.md): (1) BR I3 matches I1–I2 inked rendering; (2) Low Tide captions standardized on the sans face; (3) regenerate the LT cover, P02, P03 from current recipes. Rec: yes to all three.
- Rex Fleet Full Performance (12 issues, 138 "Then" lines): live or retired? Not included in this pass.
- Stardust Inspector keeper image shows the woman: replace it with a crop of the man from released P06–P09? Rec: yes.
- RexPrompt #640 (Naomi's "So"): needs "merge 640".
