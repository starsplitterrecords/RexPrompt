# Rex Fleet Academy: Between the Beacons — visual reference baseline

Image production has not started.

Before generating P01, establish continuity from released Rex Fleet canon and approved current Rex Fleet production. Use Shattering only for historical BHA/corridor lineage where chronologically appropriate. The cast is Inspector Joan Sasaki, Captain Lorna Beck and the two students of all seven Academy courses, Desmond Creel and Camille Dupree. P17 uses the approved Verdant Tides plate in `keeper/vehicle/`.

Do not use the previous Academy page as the sole reference for a new scene. Preserve the functional color grammar: green civilian/public/ecology; Fleet blue-gold-white; bright-red Shards; purple survey; subtle-cyan blockade runner; yellow maintenance/science; dark-purple/gold Tempest; deep-crimson/gold Crimson.

No Between the Beacons image is approved or durable at this checkpoint.


P01 is the publisher's letter, a designed text page with no cast. Set its copy as page typography in clear white space, not as signs, screens or narration boxes.

## Cover reference gate

- Cover recipe authority lives in `data/shows/rex-fleet-academy-between-beacons/covers.json` and is exposed through the existing RexPrompt assembler as a `COVER` production unit.
- Issue 1 is the founding cover. Before generating it, retrieve and visually inspect the released Rex Fleet Issue 1 cover pixels from StarSplitterVisions as parent-family guidance for masthead weight, publisher-lockup logic, issue-number prominence, and premium finish only.
- Once `RFA_BB_I01_COVER` is approved, persist the exact approved pixels at `production/references/rex-fleet-academy-between-beacons/assets/covers/issue-01-cover-trade-dress.png`.
- Then update `cover-production-normalization.json` from `bootstrap-required` to active and mark the founding cover as `approved-trade-dress-reference`.
- For every later cover, the actual approved Issue 1 pixels must be brought into active multimodal context and inspected before generation. Paths, hashes, text descriptions, thumbnails, or memory do not satisfy the pixel-read gate.
- The Issue 1 cover controls recurring trade dress only. The current assembled cover recipe controls each later issue's actual selling image, setting, cast, composition, palette, lighting, action, and spoiler ceiling.
