# Stardust Station Issue 1: dialogue pass before regeneration (proposal)

**Status:** Proposal only. Nothing compiled. No recipe changed. Waiting for publisher approval.
**Prepared by:** WR, 2026-12-08
**Scope:** Every balloon and caption in Issue 1 as the current recipes assemble it (`SDS_S1E01_EDITOR`, `SDS_S1E01_P01` to `P22`, `SDS_S1E01_TEASER`; the cover has no lettering beyond trade dress). Assembled from origin/main eb8ff256 with `tools/assemble_recipes.cjs`, using the units in `production/book-manifests.json`. Checked against the released script (the 3947848d recipes, which the released pages letter almost exactly; see `operations/qa/2026-12-07-stardust-i01-redo.md`), against the #633 panel plans, and against the Issue 2 recipes.
**Constraint:** Issue 1 is released, but it is about to be fully regenerated from the current recipes (OPS-0123, #633, package "i01-full-regen"). The art will be new, so replacements are **not length-bound**. I still kept every panel action unless an entry says otherwise. This file is separate from Issues 2 to 10 so it can be approved first.

## Summary

| Kind | Entries |
|---|---|
| "Then" causality lines | 5 |
| Meta jokes about writing or language | 1 |
| Lines that don't make sense | 10 |
| Inconsistencies | 0 |
| **Total entries** | **16** |

Entries tagged with two reasons are counted under the first one.

**What the earlier passes already did.** The 09-07 "sanitize" and 11-07 "normalize" passes cut most of the released script's language jokes ("one good sentence away from readiness," "I respect the sentence," "recently observable"). What survives in the current recipes is mostly the "Then" construction and a set of lines whose setup was cut out from under them. Entry 1 is the clearest case: Zib's "Then the west corridor is breaking a promise" answered a Kreeb line about routines being promises, and that line is gone.

**Released wording.** "(released)" after an entry means the current line is also the balloon readers saw on the released page. The redo replaces the released lettering anyway, so these are not re-lettering fixes, but they are changes to text that was published (Question 1).

**Panel actions.** Only one new line needs a panel plan change: entry 6 (P08 panel 3). Every other replacement fits the #633 plan as written. See "Panel actions affected" below.

**Publisher decisions honored.** The publisher's answers on #633 stand: Astra's "Also keep the sandwich out of the briefing." (P06) and Zib's "A problem with bolts." (P04) are kept and are not entries. No line in Issue 1 is marked as publisher-authored or protected in the recipes, and `tools/test_prompt_assembly.cjs` has no protected beats for this issue.

## Proposed changes, by page

Each entry gives the unit, panel and speaker, then **current → proposed**, then the reason.

### Page 2 (`SDS_S1E01_P02`)

1. P02, panel 5, Zib: "Then the west corridor is breaking a promise. It's making soup sounds again." → "Tell that to the west corridor. It's making soup sounds again." (then; also unclear: "a promise" pointed back to the released Kreeb line "A routine is a promise the group makes before it is frightened," which the recipe has since changed to "A routine is what people can still follow when they're frightened." The new line answers the current Kreeb line.) (released)

### Page 5 (`SDS_S1E01_P05`)

2. P05, panel 6, Noola: "Then I'll stand where people avoid looking." → "I'll stand wherever people go to avoid things." (then; Jax's "Is there a station map for that?" and Noola's "You have it memorized." now land harder, because the line names his hiding places) (released)

### Page 6 (`SDS_S1E01_P06`)

3. P06, panel 6, Astra: "We are ahead of schedule." → "The inspector is early. We are still on schedule." (unclear: the monitor reads INSPECTOR ARRIVAL: NOW / PREVIOUS ESTIMATE: LATER, so "we are ahead" says the opposite of what is on screen)
4. P06, panel 6, Mira: "Or behind a schedule that got ambitious." → "Ours, maybe. Not his." (unclear, goes with entry 3. Zib's "We are two minutes behind." still caps the exchange.)

### Page 7 (`SDS_S1E01_P07`)

5. P07, panel 4, Mira: "I want to believe "temporary," but the door seam is already doing a very committed thing." → "I'd love this to be temporary, but the door seam is already very committed." (meta-joke: quotes the system's word back at it) (released)

### Page 8 (`SDS_S1E01_P08`)

6. P08, panel 3, Zib: "Then the positive elbow moves left." → "Fine. Elbow, step left. Please." (then; also a riff on Astra's wording "inspector-positive." **Panel action:** the #633 plan for panel 3 reads "Zib requests the 'positive elbow' move left"; it would become "Zib asks the Inspector to step left, with a strained please.") (released)

### Page 9 (`SDS_S1E01_P09`)

7. P09, panel 1, Astra: "Why is the microwave in the corridor with us?" → "Why is the microwave's paperwork in the corridor with us?" (unclear: there is no microwave in the corridor; the form is what followed them in) (released)
8. P09, panel 2, Kreeb (comm screen): "The lunchroom is asking to be restored." → "We're trying to get the break room back." (unclear; also inconsistent: every other page says "break room") (released)
9. P09, panel 2, Zib: "Lunchroom can ask after the door opens." → "Break room can wait till the door opens." (unclear, goes with entry 8) (released)

### Page 11 (`SDS_S1E01_P11`)

10. P11, panel 2, Jax: "Very small door, Brick. Do not decorate it." → "Small admission, Brick. Don't make it a case." (unclear: "door" reads as the corridor doors; Brick is leaning in like a detective) (released)
11. P11, panel 6, Jax: "I worked hard on not doing that." → "Avoidance takes effort. Thank you for noticing." (unclear: "not doing that" reads as Jax claiming he tried not to avoid it, which is the opposite of the joke) (released)

### Page 14 (`SDS_S1E01_P14`)

12. P14, panel 1, Jax: "I accept ugly-helpful as a personal review." → "Ugly but stable. I'll take that as my performance review." (unclear: nobody says "ugly-helpful"; Mira's last line on P13 is "Structurally ugly, but stable.") (released)

### Page 15 (`SDS_S1E01_P15`)

13. P15, panel 2, Jax: "I am respecting the future." → "I came in for soup. Why is there a circle?" (unclear: a non sequitur. Panel 2 has him recognizing the trap of chairs before anyone speaks.) (released)

### Page 16 (`SDS_S1E01_P16`)

14. P16, panel 1, Mira: "Then hold still." → "We are. Hold still and watch." (then; also unclear: holding still doesn't follow from keeping to the repair. The plan's action, Mira telling him to hold still without looking away, is unchanged.)
15. P16, panel 2, Jax: "I've always hoped my failures would have post value." → "I always hoped my failures would be educational." (unclear: "post value" doesn't parse) (released)

### Page 19 (`SDS_S1E01_P19`)

16. P19, panel 5, Noola: "Then decline the speaking role." → "You could just say no." (then. The plan for panel 5, "decline the speaking role, no speech needed," and Jax being disarmed by the efficiency both still fit.)

### Editorial units

The editor's intro is signed by the publisher and has no meta jokes, "Then" lines or unclear lines. The teaser has none either. No entries.

## "Then" lines left alone (plain time sequence)

- P11, panel 4, Jax: "Then I thought, if I call Zib, I have to admit I left it." This is the second step of his account ("I thought... Then I thought..."), so it is a time sequence, not a logical consequent.
- P13, panel 1, Zib: "High whine, then vibration."

## Temporal captions (optional)

None in Issue 1.

## Panel actions affected (against the #633 plans)

| Entry | Page and panel | Change needed |
|---|---|---|
| 6 | P08 panel 3 | Plan text "Zib requests the 'positive elbow' move left" → "Zib asks the Inspector to step left, with a strained please." |

No other entry changes an action. I checked each against the #633 plan: P02 p5, P05 p6, P06 p6 (the arrival monitor still contradicts Astra, now on purpose), P07 p4, P09 p1-p2 (Glorp and Kreeb stay on the wall comm screen), P11 p2 and p6, P14 p1, P15 p2, P16 p1-p2, P19 p5.

## Callbacks checked

- **Inside Issue 1.** The microwave's "social life" (P05) still pays off in Zib's P16 line. "Observation, not target." (P18) still answers Mira's P06 line. "Shared patience" (P07) still feeds Pixa's P09 spike. Entry 12 points back to Mira's P13 "Structurally ugly, but stable."
- **Into Issue 2.** I searched every Issue 2 recipe for the changed lines and their key terms ("promise," "lunchroom," "break room," "positive," "elbow," "temporary," "review," "speaking role," "circle," "Form 8C"). Issue 2's callbacks to Issue 1 are the taped microwave, the soup, the old printer, Form 8C (I2 P19, "Form 8C. I thought we broke up.") and the yellow chair. No entry touches any of them, so **no Issue 2 line needs to change** because of this file.

## Lines checked and kept

These are jokes about the situation, not about language: P01 "You are making fear wear a little hat." / "I am giving uncertainty a staff badge."; P02 "Today-today..." and "Rude amount of today."; P03 Pixa's "appliance narrative" (her corporate register) and "Snack Risk"; P04 "Records are how a simple almost-task becomes a lifestyle," "Breathing is pauses," "I object to the lighting," and Zib's "A problem with bolts." (publisher decision); P05 "That is not how forms mature."; P06 the sandwich line (publisher decision) and "warmly unsurprising"; P07 "assigned a feeling by architecture"; P09 Glorp's "lunch-adjacent incident language" (that is the plot: the form's wording is what pulled the procedure into the corridor); P15 "soup and no archaeology"; P17 "overdue for your microwave feeling" and "leadership briskness" (Mira reading a checkbox off the form); P19 "furniture with witnesses"; P21 "occurred emotionally but not spatially"; P22 "hunger with exact change."

## Questions for the publisher

1. **Released wording.** Twelve of the sixteen entries change balloons that were on the released pages. Recommended: treat the Issue 1 dialogue as open for this redo, since the regeneration already replaces the released lettering with the current recipes (which differ from the release on 109 lines). Alternative: approve only entries 3, 4, 14 and 16, which touch lines that were never released, and leave the released balloons as they are in the current recipes.
2. **Entry 13 (P15, "I am respecting the future.").** Recommended: replace it as proposed; nobody can tell what it means. Alternative: keep it, if it is a line you wrote and like as a Jax non sequitur.
3. **Write-back once approved.** Recommended: compile the approved lines into the four `encoded/pages_e01_*` files, apply the one P08 panel 3 plan change, then re-run `node tools/assemble_recipes.cjs` and `node tools/test_prompt_assembly.cjs` before the image work starts. Alternative: hold the write-back until the Issues 2 to 10 files are approved too and compile everything at once. I don't recommend this, because it would hold up the Issue 1 regeneration.
