# Rex Fleet Issue 1: dialogue pass before regeneration (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon, caption and DISPLAY line in Issue 1 (`RF_I01_COVER`, `RF_I01_EDITOR_OPEN`, `RF_I01_CAST`, `RF_I01_P01` to `P18`, `RF_I01_EDITOR_CLOSE`), read in the assembled output (`node tools/assemble_recipes.cjs`, units from `production/book-manifests.json`, origin/main `eb8ff256`). Checked against the Issue 2 recipes (`RF_I02_*`) for callbacks.
**Constraint:** Issue 1 is released on Visions (`sites/visions/public/images/pages/rex-fleet/issue-01/`), but it is about to be fully regenerated in the new style (#629, #636). The art is new, so these lines are **not length-bound**. This file is separate so it can be approved before the regeneration package is built.

## Summary

| Kind | Entries |
|---|---|
| "Then" causality lines | 6 |
| Meta jokes about writing or language | 0 |
| Lines that don't make sense | 2 |
| Inconsistencies (facts, Britishisms) | 3 |
| **Total entries** | **11** |

Issue 1 has no meta jokes. Its "Then" lines are concentrated in the political second half (P13 to P17), where three different speakers (the Raid mask, Halev and Dominion twice) open with the same construction.

**Released lettering.** I spot-checked the released pages for P03 (`page-006.jpg`) and P06 (`page-009.jpg`). P06 letters the recipe word for word, including "Then we stay." P03 letters the publisher's own lines with light cleanup (see Question 1). Because the regeneration letters from the recipe, the released wording only matters where it is the publisher's.

**Publisher-authored lines.** P03 is the publisher's hand-typed page (the punch-up README cites its "kiss our flank" line as the model for the publisher's voice). Nothing on P03 is an entry. The "A NOTE FROM STAR SPLITTER VISIONS" caption in `RF_I01_EDITOR_CLOSE` ("Yes, it's AI…") is in the publisher's voice and is untouched.

**Issue 1 does not have panel numbers.** Its dialogue is not mapped to panels yet, so each entry gives the balloon's position on the page (captions count).

## Proposed changes, by page

### Page 1 (`RF_I01_P01`)

1. P01, balloon 3, Mother: "Keep hold of your bag. The passenger line's moving." → "Hold on to your bag. The passenger line's moving." (inconsistent: "keep hold of" is British; American English rule)

### Page 6 (`RF_I01_P06`)

2. P06, balloon 3, Venn: "Then we stay. Keep the freighter covered." → "Let them go. Keep the freighter covered." (then. Tactical has just offered to chase one cutter at the cost of leaving the freighter; Venn's answer is the decision itself. Released balloon is identical to the recipe.)

### Page 8 (`RF_I01_P08`)

3. P08, balloon 5, Halev: "There will be places to register tonight. I won't tell you the queues are short." → "You can register tonight. I won't tell you the lines are short." (inconsistent: "queues" is British)

### Page 10 (`RF_I01_P10`)

4. P10, balloon 5, Tessa: "And lost the others when the hold broke. That wasn't all Fleet's doing." → "And split a fourth pulling free. That wasn't all Fleet's doing." (inconsistent: Ashfang took three containers and kept all three, per P06 "Three containers taken," P08 "Three containers stolen and another spoiled" and P09 "The three we took are intact." There were no "others" to lose. The fourth container split on the freighter's collar, P06.)
5. P10, balloon 7, Billie: "I want enough that our people won't be waiting on their next convoy." → "I want enough that our people stop waiting on convoys." (unclear: "their next convoy" reads as the merchants' convoy Abby just mentioned)

### Page 11 (`RF_I01_P11`)

6. P11, balloon 5, Abby: "Then we need the collar intact and enough grain left for people who can't board a cutter." → "The collar holds this time. And we keep grain back for people who can't board a cutter." (then; Abby's plain register, two short decisions)

### Page 13 (`RF_I01_P13`)

7. P13, balloon 4, Abby: "The damaged shipment cost us as well. I can intercept cargo. I can't make merchants replace wrecked ships." → "The damaged shipment cost us as well. I can intercept cargo. I can't make merchants keep sailing." (unclear: no ship was wrecked at Kaldr; the new ending answers Trade's line just before it, "Two merchants have suspended crossings since Kaldr.")
8. P13, balloon 5, Raid: "Then ensure the next interception brings food home intact." → "Bring the next one home intact." (then; the Raid mask speaks in imperatives)

### Page 15 (`RF_I01_P15`)

9. P15, balloon 5, Halev: "Then the council will have to decide what that costs. Send Venn the proposed terms." → "That's for the council to price. Send Venn the proposed terms." (then)

### Page 16 (`RF_I01_P16`)

10. P16, balloon 3, Dominion: "Then we have a chance to make a reopened route dependable. Patrols, maintained markers, regular service." → "That is our chance to make a reopened route dependable. Patrols, maintained markers, regular service." (then; Dominion's formal certainty)

### Page 17 (`RF_I01_P17`)

11. P17, balloon 3, Dominion: "Then we judge its value honestly. People have spent generations traveling the slow way." → "Let it. People have spent generations traveling the slow way." (then. It answers Rhyne's "A trial can become a permanent obligation faster than we can supply it" with a decision instead of a deduction.)

## Lines checked and kept

- P02, Naomi: "Ride the inversion to the exit mark. Then slow the convoy before the wreck field." This "Then" is plain sequence (two navigation orders in time order), so it stays.
- P03, every balloon: the publisher's lines (see Question 1).
- P09, Jex and Billie's whole exchange ("I can usually get them to pick up when I call"); P12, "I didn't say I could sell it." (a CAN model line for Abby); P14, Naomi's "Don't sign away Verge traffic control to get an escort."; P18, Tessa's tools runner. These are jokes about the situation, not about language, and they make sense as written.
- Cover, editorial opening, cast page and editorial close: no "Then" lines, no meta jokes, no factual conflicts with the story pages.

## Optional: temporal captions

None. No Issue 1 caption narrates time with "Then."

## Callbacks checked

- **Within Issue 1.** Entry 4 brings P10 into line with P06, P08 and P09 (three taken, one split). Entry 7 now answers P13's own Trade line. Entry 11 still sets up P17's "Agreed. Keep that route open if the measurements allow it."
- **Against Issue 2.** I searched the Issue 2 recipes for every changed line and its key terms ("three containers," "fourth," "collar," "queues," "council," "trial," "obligation," "slow way"). Issue 2 refers back to Issue 1 only through its opening recap ("Halev negotiated Verge control. Fleet agreed to patrol. Venn backed the experiment."). None of the entries changes those facts, so **no Issue 2 recipe needs to change** because of this file.

## Questions for the publisher

1. **Your P03 lines.** The recipe keeps your typed text exactly ("something is behind that wreck…", "…fall behind the Thunderbreak" with no period, "…better than they do. so they can kiss our flank", "captain sol says…"). The released page letters them with capitals and end punctuation ("Something is behind that wreck. Are we detecting Shard ships?", "The fleet is telling us to fall behind the Thunderbreak.", "Captain Sol says she's staying in the lead, -please- protect us from the rear."), but it keeps "they do. so they can kiss our flank" and the "-please-" as you typed them. Recommended: before regeneration, make the recipe match the released balloons exactly, so the new art letters what readers already saw. The words don't change. Alternative: leave the recipe as typed and let the letterer normalize it again.
2. **Write-back.** Recommended: once you approve, compile the approved lines into `pages_i01.json` before the regeneration package is assembled, so the new pages are lettered with them. Alternative: hold them and apply them with the regeneration package itself.
