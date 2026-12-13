# Echoes of a Forgotten War I1-I2: CAN continuity notes (2026-12-12)

CAN, OPS-0160, from the approved 12-12 drafts (`operations/handoffs/2026-12-12-wr-drafts.md`, rows 16, 17 and 20). Recipe text quoted here is from the EFW compile PR #724. Edits to `scenes_e01.json` and `scenes_e02.json` wait until #724 merges; they are listed at the end.

## 1. DRILLER (I1 S01) matches the sling-wearing worker in approved I1 S06

Checked against the pixels of approved `EFW_S1E01_S06` (panel 1, right background, and again out of focus in panel 4). Role label only; no reference sheet.

- **Look note:** a man around thirty (the recipe's "young" means this, not a teenager), with a stocky, broad-shouldered build, olive-tan skin, short dark wavy hair and a full, short dark beard. He wears the crew's dusty mottled-brown work jacket and coveralls. In S06 his right arm is in a white triangular sling.
- **S01 (before the accident):** no sling, both arms free, helmet lamp, and the dented lunch tin with tape on the lid under one arm, as the recipe says. Pronouns follow the art: he/him.
- **For the S01 package (OPS-0167):** attach approved S06 as the DRILLER's identity reference. Panel 1 shows him clearly.
- **Recipe line to add after #724 merges** (S01 panel 1, after "the DRILLER, a young worker on Theo's crew"): "a stocky man around thirty with olive-tan skin, short dark wavy hair and a full short dark beard, in the crew's dusty mottled-brown workwear (the same man who sits in the triage tent with his right arm in a sling on S06)".

## 2. I1 EDITOR_OPEN layout note (nine caption lines)

This is for the EFW I1 package (OPS-0167). New page, 5:8 portrait (992 × 1586). The recipe has nine captions in this order: series title, issue title, five prose lines, the signature and the imprint.

- **Text field:** keep one clear vertical column about 60% of the page width down the center, from the top edge to just above the lower fifth. Fill it with dark sky and a few faint stars only: no rock, figures, lights or bright stars behind the letters.
- **Top band (about the top 20%):** "ECHOES OF A FORGOTTEN WAR" as the large title, then the issue line, smaller, directly under it.
- **Middle (about 25% to 70%):** the five prose captions as five separate short paragraphs, left-aligned in the column, with the same body size and even spacing. Don't merge or split them.
- **Bottom of the column (about 72% to 80%):** "— Jeff Hines" set right in the column, then "Star Splitter Visions" smaller beneath it. Keep both above the figures.
- **Figures:** Theo is small at the bottom of the black-rock trench in the lower-left corner, under amber work light. Rae is small on a high, clean archive ledge at the right edge, at mid-to-lower height. Neither crosses into the text column. The recipe asks for Rae "high" in the setting text and in a "lower corner" in the panel plan; this placement satisfies both without giving up text room.
- **Check on return:** all nine lines present once, in order and readable at reader size. The signature isn't cropped or overlapping art.

## 3. Nuxis archive reading room (I2)

The room appears on I2 EDITOR_OPEN, S00A, S00B, S01 and S15, and the approved I1 EDITOR_CLOSE teaser already shows it. None of these recipes is tagged with a setting, and there was no shelf entry.

**Recommendation: yes, give it a setting reference.** It recurs on five I2 units, three of them back to back, and the page-to-page props (table, green lamp, kettle and mugs, drip bucket) are continuity the reader will notice. This change adds the shelf entry `EFW_NuxisArchive` to `settings.json`. The revised reference prompt is in `IMG/2-HELD/IMG-Echoes-Forgotten-War__references-add__2026-12-12.zip`, and it replaces prompt 30 of the 12-10 part 3 zip, which predates the 12-12 drafts (bowl and plain lamp, no kettle, mugs or bucket). Canon crops: the approved I1 EDITOR_CLOSE.

**Consistency across the four units:**

| Unit | Table | Green lamp | Kettle and mugs | Drip bucket | Fix after #724 |
|---|---|---|---|---|---|
| S00A | Long, scarred wooden worktable | Yes | Yes, on the filing cabinet | Yes, under the window | none |
| S00B | Same | Yes | Yes (Rae pours) | Yes | none |
| S01 | Same | Yes (direction) | Two unmatched mugs | Yes | none |
| EDITOR_OPEN | Long, scarred worktable | in the LIGHT AND COLOR direction only | in the direction only | in the direction only | Already stated in the direction line ("one green-shaded desk lamp… a dented electric kettle and two unmatched mugs on a filing cabinet… a bucket under the window catching a slow drip"). No change needed. |
| S15 (also in the room) | Same | "practical lamp" | not stated | not stated | Change "practical lamp" to "the green-shaded desk lamp". |

After #724 merges, also tag these five units with `"setting": "EFW_NuxisArchive"` (`region` stays empty; Nuxis has no region entry, and the I1 opener doesn't say whether Olyria-Prime, Zenith and Nuxis share a world).

## Waiting on compile (#724)

- S01 DRILLER look line (section 1).
- EDITOR_OPEN and S15 prop lines, and the setting tags (section 3).
- The I1 EDITOR_OPEN layout note goes into the recipe's `pageLayout` or the OPS-0167 package, whichever COS prefers (section 2).
