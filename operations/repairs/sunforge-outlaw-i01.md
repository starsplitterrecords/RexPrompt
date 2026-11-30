# Sunforge Outlaw Issue 1: repair list for the image system

- **Book:** `sunforge-outlaw::sunforge-outlaw-s1-e01` ("Issue 1 — Dust on the Lens").
- **Source:** QA report `operations/qa/2026-11-30-sunforge-outlaw-i01.md` (and `.json`), plus the publisher's decisions of 2026-11-30 under OPS-0055.
- **Images:** `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_*.png`.
- **Recipes:** `data/shows/sunforge-outlaw-s1/pages_e01.json` and `covers.json`.
- **Recipe status:** the publisher chose to write the approved art's dialogue back into the recipes. That write-back is done on branch `wr/sun-i01-writeback`. Every repair below uses the **current recipe** as the lettering authority. Where the recipe and the art still disagree, the art is wrong.
- **Not on this list:** the cover. The publisher ruled that the approved cover governs, and the cover recipe now names it as the authority.

## 1. Slot mapping: wrong art in six slots (blockers)

Investigate first, before any new art is made. Find out how these files came to be stored in these slots, and whether real P08, P16 and P19 art exists anywhere. Do not fix this by renaming files until the publisher has decided on the two alternate renders now in P19 and P20.

| Slot | What the file holds | What the slot needs |
|---|---|---|
| P08 | A byte-identical copy of P09 (SHA-256 `eff80bd3…`) | The P08 scene (see §2) |
| P16 | The P17 scene (rig arrives, "Brandon." / "He's breathing.") | The P16 scene (see §2) |
| P17 | The P18 scene ("I am." / "Who the hell are you?") | The P17 scene, now in the P16 file |
| P18 | The P20 scene (on the road, memory insets, "Not that fast.") | The P18 scene, now in the P17 file |
| P19 | An earlier render of the P21 conversation | The P19 scene (see §2) |
| P20 | An earlier render of P22, with a sunset final wide | The P20 scene, now in the P18 file |

- **Moving files:** if the P16, P17 and P18 files are moved to P17, P18 and P20, their lettering already matches the updated recipes. The exception is the tail in the P18 file (§4).
- **Alternate renders:** the P19 and P20 files duplicate P21 and P22. The publisher decides whether to discard them. QA notes that the sunset final panel in the P20 file suits "By sundown" better than the daylight wide in the P22 file.

## 2. Missing scenes: three pages need new art (blockers)

Render each from its current recipe in `pages_e01.json`.

- **P08 — `SUN_S1E01_P08`:** the rumor spreads in several versions at once, and Jessie's doorway reveal. Ten lines: the gossip about gray hair, Rusk, "That's healthy", the back door, "committed to lunch". This is the issue's theme beat.
- **P16 — `SUN_S1E01_P16`:** the town turns on Marcus. The local woman, the cloth, "This is my yard." / "I live here too." Ten lines.
- **P19 — `SUN_S1E01_P19`:** the escape. "Shut the door.", "Why is Eva on the rig?", "I packed.", "Could you stop the rig?" and the rest of its lines.

## 3. Character continuity

- **P10 — Jessie off-model (blocker):** in all six of her panels she is drawn as a different woman, with long auburn braids, a brown cowboy hat, a red neckerchief and a leather coat.
  - Redraw her from the P02 and P11 model: black messy bun, brass goggles, pale high-collared shirt, leather harness.
  - Eva, Brandon and the street are sound. Keep them.
- **P09 — Jessie's costume (local):** she has no goggles and wears a dark leather jacket over a dark top. Her hair and face are close to the model. Restore the goggles and the pale shirt to match P01, P02 and P11, which take place the same afternoon.
- **Brandon's hat, P11 onward (local):** he wears his hat on P01–P10, then is bareheaded from P11 to P22 and in the shifted files. He never takes it off on the page. Either restore the hat from P11 on, or the publisher accepts him as hatless from P11. **Publisher decision needed before redraws.**
- **Marcus's armor, P16 and P17 files (local):** he wears plate shoulder armor, gauntlets and a studded harness. On P12–P15, in the same continuous scene, he wears a leather vest and apron with bracers. Redraw him to the P12–P15 look; the best reference is P15 panel 1 or P14 panel 1. This applies to the P17 and P18 scenes wherever they end up.

## 4. Lettering mistakes: re-letter to the recipe (7)

These are art defects, not write-backs. The recipe text is correct and stays as written.

1. **P01, panel 1 caption (blocker):** the art reads "KAEL MACK IS A DRIFTER." It should read "BRANDON MACK IS A DRIFTER."
2. **P04, duplicate and order:**
   - Panel 1 reads "Brannock." and should read "You're Brannock."
   - Remove the second "Brannock." balloon from panel 2.
   - Reorder the bottom row so it reads: Brandon "I'm sorry. You've got the wrong man." → patron "Don't smile at me." → Brandon "I wasn't." At present "Don't smile at me." is read first.
3. **P05, word order:** "I think you don't know me." should read "I don't think you know me."
4. **P11, panel 3 split-balloon order:** Brandon's "…noise is." must be read before Eva's "What is it?" The order is "I just wonder what that..." (panel 2) → "...noise is." → "What is it?" → "I don't know." At present Eva's balloon sits above his continuation.
5. **P14, panel 2:** "You drove my brother out of this place." should read "You burned my brother out of this place."
6. **P21, panel 4 order:** Eva's "You trust him." must be read before Jessie's "I trust what I've seen him do." At present the answer sits top-left, ahead of the question.
7. **P18 file (P20 scene), panel 3 tail:** Eva's off-panel "He heard Brannock." is tailed toward Jessie in the memory image. Retail it to Eva, off-panel.

## 5. Cause: Keeper sheets print old names

- Each Sunforge Keeper character sheet has a pre-rename name printed in its pixels:
  - `production/references/sunforge-outlaw/keeper/character/sf-character-brandon.png` reads "KAEL MACK". Its source file is `SF_Character_Kael (1).png`.
  - `sf-character-jessa.png` reads "JESSA PETRESCU".
  - `sf-character-eva.png` reads "EVA O'LEARY". This now matches canon, because the publisher adopted O'Leary on 2026-11-30.
- The P01 "KAEL MACK" caption almost certainly came from the Brandon sheet. Any page rendered against these sheets can pick up the printed name.
- **Fix at the source:** the publisher will supply clean Keeper sheets without printed names. Use them for every redraw and new page on this list, especially the P01 re-letter and the P08, P16 and P19 renders.
- Until the clean sheets arrive, do not attach the current sheets to any render that letters a character's name.

## 6. Not repairs, for awareness

- **Mastering, per the QA's §6:**
  - P01–P20 are about 2.34× enlargements and have blurred top and bottom bands; P17 has dark side pillars.
  - No page has an embedded ICC profile.
  - Page sizes are mixed between 5:8 and 2:3.
  - Handle these at mastering, not as art repair.
