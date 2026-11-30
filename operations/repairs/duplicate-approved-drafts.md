# Duplicate approved drafts (OPS-0056)

Prepared 2026-11-30 by ENG from `origin/main` 75adb36a. One-off report; not regenerated.

Seven pairs of units hold byte-identical approved drafts (same Git blob SHA).
For each pair, ENG assembled both active recipes with `tools/assemble_recipes.cjs`
and compared them with the stored image. The "likely wrong" unit is the one whose
recipe the image does not depict. The publisher decides; nothing has been cleared.

| # | Blob | Image depicts | Keep (image matches) | Likely wrong — clear | Evidence |
|---|------|---------------|----------------------|----------------------|----------|
| 1 | a6e06eb4 | Warming room: Richard, Paul, Luminara mother and boy, elderly mother wheezing, blanket | `rex-fleet::rex-fleet-i03::RF_I03_P07` | `rex-fleet::rex-fleet-i03::RF_I03_P08` | P08 recipe is Jex and Tali in the Veil Market office/safehouse; neither appears. Uploaded 36 s after P07. |
| 2 | 224878c0 | Abby and Tess in the Auric clinic, Shard medallion | `rex-fleet::rex-fleet-i03::RF_I03_P11` | `rex-fleet::rex-fleet-i03::RF_I03_P10` | P10 recipe is the Auric security lock with Halev, Sera Dain and Naomi Sol; none appear. P10 uploaded 24 min after P11. Note: lettering in the image differs from the current P11 recipe dialogue. |
| 3 | 43e90014 | Jessie in the saloon doorway with Brandon's satchel: "It's too hot here for you. We're leaving." / "We?" | `sunforge-outlaw::sunforge-outlaw-s1-e01::SUN_S1E01_P09` | `sunforge-outlaw::sunforge-outlaw-s1-e01::SUN_S1E01_P08` | P08 recipe is the gossip montage with the scarred patron; P09 ("Too Hot Here") matches panel for panel. |
| 4 | c8685a41 | Gunnar climbing the fire escape outside 5B, Bjorn at the window: "Where are you going?" / "Up." | `vikings-2026::vikings-2026-s1-e03::VIK_S1E03_P03` | `vikings-2026::vikings-2026-s1-e03::VIK_S1E03_P01` | The active P03 recipe (`pages_i03_territory.json`) is this fire-escape page with identical dialogue. The active P01 recipe is Gunnar alone on a Bushwick rooftop at dawn. |
| 5 | b9c87182 | Multi-panel Checkpoint 9 page: Ostra in the commuter flow, ID scan, trembling cup, "Maintenance." | `division-threshold::division-threshold-s1-e01::DT_E001_P01` | `division-threshold::division-threshold-s1-e01::DT_E001_INTRO` | INTRO recipe is a single full-page portrait of Ostra with seven editorial captions; the image has no captions. INTRO uploaded later. Note: lettering differs from the current P01 recipe dialogue. |
| 6 | 757ee19a | Multi-panel page: Harbor Phase skyline, Matt on raised transit, "Minor tidal flooding downtown. Route adjusted." | `low-tide-signal::low-tide-signal-c01::LTS_C01_P02` | `low-tide-signal::low-tide-signal-c01::LTS_C01_EDITOR_OPEN` | EDITOR_OPEN recipe is a splash with no core-character faces and the "FROM THE EDITOR" letter; the image shows Matt and no editor letter. Note: the image is six panels with a page number "1"; the current P02 recipe is three panels. |
| 7 | 43bae878 | "REX FLEET — ISSUE ONE · THE CAST": Fleet Venn/Dominion/Rhyne; Shards with three Triarch masks; Jex | `rex-fleet::rex-fleet-i01::RF_I01_CAST` | `rex-fleet::rex-fleet-i02::RF_I02_CAST` | Not a legitimate reuse: the Issue 2 recipe letters "ISSUE 2", puts Janet Keating and Erin Deka in the Fleet section, and Richard and Paul Secundo in the Shards. The image shows the Issue 1 roster. |

## Clearing a unit

In RexPrompt, select the unit, then press **Clear Approved Draft**. Type the recipe ID
to confirm it and give a reason (for example `Duplicate of RF_I03_P07 (OPS-0056)`).
A single commit removes the manifest entry, the image file and its approved-bytes lock,
and records the clear under `cleared` in `tools/fixtures/approved-draft-blob-locks.json`.
The unit then needs a draft again and returns to work orders.

From a checkout, the same change is made by:

    node tools/approved_bytes_lock.cjs clear <manifestKey> --reason "..."

Upload now refuses an image whose bytes match another unit's approved draft, so each
replacement must be a different image.
