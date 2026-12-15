# Low Tide image-production baseline

This directory records the durable visual-authority rules for Low Tide image production.

## Released preview state

StarSplitterVisions currently publishes a **Preview**, not a released interior issue. The current public preview asset is:

- `/images/covers/low-tide-issue-01-cover.png`

That asset is a published preview/cover artifact. It is **not an interior production reference** and must not be used to establish recurring character faces, body models, wardrobe, interior page layout, panel language, or story geography.

Do **not** use its typography, title treatment, trade dress, labels, framing, cover composition, or depicted figures as authority for sequential page generation.

There are currently no released Low Tide interior pages in StarSplitterVisions, so there is no released page-layout baseline and no released page-to-recipe mapping to infer.


## Active recipe contract

Current story production uses page-level `LT_CNN_PNN` recipes, wrapped by explicit editorial framing recipes.

- Chapter 1: `LT_C01_EDITOR_OPEN` + 24 story pages + `LT_C01_EDITOR_NEXT`
- Chapter 2: `LT_C02_EDITOR_OPEN` + 26 story pages + `LT_C02_EDITOR_NEXT`
- Chapter 3: `LT_C03_EDITOR_OPEN` + 28 story pages + `LT_C03_EDITOR_NEXT`
- Chapter 4: `LT_C04_EDITOR_OPEN` + 26 story pages + `LT_C04_EDITOR_NEXT`
- Chapter 5: `LT_C05_EDITOR_OPEN` + 24 story pages + `LT_C05_EDITOR_NEXT`
- Chapter 6: `LT_C06_EDITOR_OPEN` + 26 story pages + `LT_C06_EDITOR_NEXT`
- Chapter 7: `LT_C07_EDITOR_OPEN` + 26 story pages + `LT_C07_EDITOR_CLOSE`

The 180 story-page recipes remain unchanged. Editorial framing lives in separate opener/closer overlays so story payloads and story IDs are not renumbered. The retired scene-level Chapter 1 recovery structure is not an active production contract and must not be mixed with current page IDs. No approved Low Tide production image is currently persisted in the draft manifest.

## Character visual state

The six core characters have assembler-visible textual design baselines in `data/shows/low-tide/characters.json`, but no approved character image reference is currently stored in RexPrompt.

The new editorial framing pages deliberately use environments and objects rather than identifiable core-character faces. They may be produced before recurring-character identity references are approved, but they do not satisfy or bypass the identity gate for the first character-bearing story page.

Before sequential production advances into character-bearing pages, establish and approve visual identity references for:

- Matt Donnelly
- Ryan Kelleher
- Chris Barlow
- Justin Rourke
- Nicole Hanley
- Kevin Marsh

Once approved, use those images as identity authority for faces, apparent ages, body models, hair, proportions, and stable wardrobe language. Text descriptions remain supplementary.

## Environment baseline

The publisher's art direction of 2026-12-15 (`operations/art-direction/low-tide-publisher-direction-2026-12-15.md`) governs. Low Tide has four kinds of beauty, each with its own palette, light and materials:

- **Inland Harbor Phase (civilization):** the future that succeeded. Comfortable, predictable and genuinely attractive, with warmth, history and individuality; never sterile white or cyan-heavy. Nighttime Harbor Phase is beautiful. Porcelain #E8E5DC, warm limestone #C9C2B3, coastal sage #8D9F91, harbor blue #56788B, brushed aluminum #A8B0B1, honey oak #B68B58, soft amber #EABD79, deep navy #253B48, botanical green #52745C.
- **Threshold / Floodwall:** the boundary between managed life and personal consequence. Sealed concrete, flood steps, tide board, wet asphalt, open car trunks. On the inland side, civilization's light: warm civic wall lamps (never sodium), the tide board, vehicle lights and the runners' own lights. Beyond the wall there is no powered light at all.
- **The Flats (abandonment):** tidal-brown mud, sea-glass pools and channels, old painted road, foundations, broken pilings, shell and weed, fog and returning water. Lit only by the sky, the fog, reflected water, the distant inhabited coastline and the runners' own lights.
- **The District (abandonment):** fixed physical abandoned offshore geography, beautiful even when completely empty and never welcoming by design. Abyssal black #101D20, petroleum teal #19383B, oceanic green #315354, estuary gray #526B69, sea glass #78958E, moonlit silver #B5C6C4, fog white #D3DCD6, algae green #536648, tidal brown #594D3C; reclaimed materials in oxidized iron #874A2D, burnt copper #A76C42, weathered ochre #A28B4D, institutional green #59766A, faded industrial blue #456479, salt-stained ivory #BCB9A4, wet concrete #48504D, old brick red #784C42.
- **The color people bring:** rescue orange #F16B32, marigold #E3AF35, vermilion #C84936, cobalt blue #346DB8, aquamarine #36B3AF, acid yellow #CBDB48, berry red #A93E59, electric violet #815DA6, battery white #E2F0F1, portable amber #F2BD70. More saturated than the surroundings, used with restraint: distribution, hierarchy and recognizable individual choices.
- **The original District:** sun-faded coral #D28A75, butter yellow #E2C879, powder blue #91B6C6, mint green #94BBA3, terracotta #B87556, cream #E5DAC0, dusty lavender #A99EB6, weathered turquoise #69A39D, coastal white #E8E8DD, sun-bleached wood #B7A486. Glimpsed only through night, moisture and distance until the Issue 7 daylight.

Light: there is no power in the District or on the Flats. No sodium light anywhere. No lit fixtures, signs or screens beyond the floodwall, and no vehicle lights beyond it. District light comes from moonlight, cloud cover, atmospheric scattering, reflected light from water, twilight, distant light from the inhabited coastline, and daylight entering through damaged or unfinished structures. Everything else is carried in by people: headlamps, handheld and battery lights, rechargeable string lights, portable work lights, camping lights and phone screens. Headlamps and portable lights are battery white #E2F0F1; temporary social light is portable amber #F2BD70. Moonlight is diffuse; use relatively few dramatic shafts of light, and let moisture fill the space between objects.

References are made per story state, not per location label. The state list and look briefs are the `S_lt_*__*` state settings in `data/shows/low-tide/settings.json`.

No lanterns. No supernatural effects. No generic cyberpunk neon. No apocalypse-brown filler. No superhero posing.

## Interior page-language rule

Normal story pages are prestige indie sequential comic pages, not infographics, dossiers, promotional cards, title pages, or labeled character sheets unless the exact RexPrompt recipe explicitly calls for one. The `EDITOR_OPEN`, `EDITOR_NEXT`, and `EDITOR_CLOSE` recipes are the explicit editorial-framing exception: they are art-directed environment-led pages whose scripted display text and editor copy are intentional issue content.

Do not add:

- page headers
- scene labels
- character-name labels
- issue/chapter labels
- production metadata
- decorative cover trade dress

Letter only the captions, dialogue, signs, interface text, and SFX required by the assembled recipe.

## Reference hygiene

Do not use rejected generations, repeated failed attempts, superseded designs, promotional labels, development diagrams, preview-cover figures, or unapproved concept art as continuity authority.

For every generation, use the mandatory production gate:

1. exact assembled RexPrompt recipe
2. relevant approved character/environment references
3. approved current-production continuity when it exists
4. immediate prior successful page only for state that genuinely carries forward

The previous generated page is never the sole visual authority.

## Durable production state

Approved sequential pages belong in `production/drafts/manifest.json` under their exact `<seriesId>::<issueId>::<recipeId>` key. Failed or merely generated attempts do not advance production.

Do not store a cursor. The production frontier is always derived from released canon + approved current-production drafts + ordered RexPrompt recipes.

## Cover production

Low Tide now has dedicated chef-facing cover recipes in `data/shows/low-tide/covers.json`:

- `LT_C01_COVER` — The Flats
- `LT_C02_COVER` — The Dead Mall
- `LT_C03_COVER` — No Signal
- `LT_C04_COVER` — Between Runs
- `LT_C05_COVER` — Return Tide
- `LT_C06_COVER` — After the Water
- `LT_C07_COVER` — The Last Low Tide

Each is registered as a separate cover production unit in `data/shows.json`. The existing assembler is unchanged; the cover recipes use assembler-visible summary, setting/region, character, panel-plan, dialogue and direction fields.

### Cover trade-dress pixel authority

For every Low Tide cover, retrieve and inspect the actual pixels of the published Issue 1 preview cover:

- repository: `starsplitterrecords/StarSplitterVisions`
- branch: `main`
- path: `sites/visions/public/images/covers/low-tide-issue-01-cover.png`

This asset is now authoritative **only** for cover masthead/logotype, title hierarchy, issue/chapter label behavior, recurring brand marks and cover-line trade dress.

It remains explicitly **non-authoritative** for recurring-character identity, interior page layout, interior lettering, story geography, or issue-specific cover composition. The active `LT_CNN_COVER` recipe controls the selling image for that chapter. Preview-cover figures must never be substituted for approved character identity references.

The full cover authority and generation gate is recorded in `production/references/low-tide/cover-production-normalization.json`.

