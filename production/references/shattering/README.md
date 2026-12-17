# Shattering visual references

No approved page image (canonical or current-production draft) is stored in this directory at this checkpoint.

## Keeper

`keeper/` holds the reference sheets the publisher approved on 2026-12-17 (characters, settings, props and vehicles from the 12-15/12-16 returns). Each is registered in `production/references/reference-keeper-manifest.json` and in `keeper/characters-from-released.json`, with its SHA-256 and QA notes in the source record. Characters are listed by data ID (`data/characters.json`); setting sheets carry `settings[]` with their `data/settings.json` ID.

`recovery-binary-note.md` contains provenance for historical image-generation candidates only. Those candidates are not approved drafts and must not be used as visual continuity authority until their original pixels are recovered, inspected, mapped to an exact active page recipe, and approved.

The active production package is page-based. source-scene IDs in recovery records must be translated through `data/shows/shattering/README.md` and then resolved to one exact page by pixel inspection.

Until an image is approved:

- do not add it to `production/drafts/manifest.json`;
- do not treat filenames or scene-level metadata as visual canon;
- do not use regenerated substitutes as recovered references.

The production frontier remains `SHAT_I01_P01` until an approved page image is durably registered.

## Structured inventory

`reference-inventory.json` is the authoritative intake inventory for unresolved Shattering visual material. It currently records 29 historical File Library candidates across 13 source-scene groups, their candidate active-page spans, the missing visual baselines required before image production, and the downstream Rex Fleet continuity boundary.

The inventory is not a visual-reference pack. No entry in it is approved visual authority until original pixels are inspected, mapped to one exact active page, and explicitly approved.


## Cover trade-dress bootstrap

Chef-facing cover recipes are stored in `data/shows/shattering/covers.json` and are registered through the single `shattering-covers` `COVER` shelf. The cover-specific visual contract is `cover-production-normalization.json`.

`SHAT_I01_COVER` is the founding trade-dress recipe. There is no approved Shattering cover image yet, so the future asset path `production/references/shattering/assets/covers/issue-01-cover-trade-dress.png` is not visual authority at this checkpoint.

After the Issue 1 cover is generated and explicitly approved, persist those exact pixels at that path and activate the contract. Before generating `SHAT_I02_COVER` through `SHAT_I06_COVER`, retrieve and visually inspect those actual pixels. The reference controls only recurring masthead/trade-dress identity; the assembled current cover recipe controls the issue-specific image, composition, cast, palette, setting, symbolism, and spoiler ceiling.
