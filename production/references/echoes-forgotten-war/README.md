# Echoes of a Forgotten War — Production Visual Baseline

Echoes is currently unreleased. Current StarSplitterVisions `main` contains no released Echoes pages, covers, or issue assets, so there is no released visual canon yet.

## Current authority

Until released canon exists, use this order for image production:

1. Exact assembled RexPrompt recipe for the selected production page.
2. Explicitly approved durable Echoes image references stored in this repository.
3. Approved production drafts stored against the exact recipe ID.
4. Assembler-visible visual anchors and continuity locks in `data/shows/echoes-forgotten-war-s1/characters.json`.
5. Relevant setting and region production language in the Echoes package.
6. Immediate continuity from the previous approved page when applicable.

A previous generated page is never the sole character or world reference.

## Recovered durable identity references

The current recovered visual-reference pack is `visual-reference-pack.json`. Its character images are stored under `characters/` and include:

- Theo
- Rae
- Adrian
- Starbreaker
- Redlin
- Atlas
- Afterlight
- Flux
- Oryon
- Regent
- Arbiter
- Kyn
- General Mero (since 2026-12-18 the pack points at the Keeper sheet `keeper/character/mero.png`; the dark-armor `characters/mero.jpg` was retired)

These references are approved current-production identity and pantheon-differentiation references. They supplement the assembler-visible character anchors. They are not released canon and do not control page layout, lettering, captions, story staging, or promotional typography.

## Not visual authority

Do not use any of the following as continuity references unless the user explicitly approves and stores them as such:

- failed, rejected, repeated, superseded, or abandoned generations
- unlabeled prior-chat images whose approval status cannot be established
- promotional lineups or labeled character graphics as page-style authority
- contact sheets, montages, covers, title pages, credits, editorial pages, or production annotations
- the 22-beat development map in `comic_page_spine_v1.json` as an image-production cursor
- remembered visual descriptions when durable production data is available

## Recovery result

No historical Issue #1 comic-page generation from the recovered chat substantially passed current recipe fidelity and continuity review, so no Echoes recipe-level approved production draft was created from those pages.

The production frontier therefore remains `EFW_S1E01_S01`.

## Durable approval rule

When an Echoes page passes reader test, recipe fidelity, character/world continuity, composition, and lettering review, store the approved image as a recipe-level approved production draft under `production/drafts/` and register it in `production/drafts/manifest.json`.

A standalone approved character or world reference should be stored under this reference directory with its scope stated clearly.


## Cover production

Season 1 cover recipes are assembled through the normal RexPrompt UI from the show entry `echoes-forgotten-war-s1-covers` and `data/shows/echoes-forgotten-war-s1/covers.json`. No cover-specific assembler code is required.

Generate `EFW_S1E01_COVER` first. That recipe establishes the series masthead/trade-dress system. After the user approves the finished Issue 1 cover, persist the exact approved image at:

`production/references/echoes-forgotten-war/covers/issue-01-cover.jpg`

Then update `cover-production-normalization.json` from pending to approved. Before generating Issues 2-8, retrieve and visually inspect those actual Issue 1 cover pixels. Use them only for masthead and trade-dress continuity; use each selected cover recipe for issue-specific composition, cast, symbolism, emotional promise, thumbnail logic and spoiler ceiling.

A repository path, SHA, metadata record, prose description or remembered prior view is not a substitute for pixel readback.
