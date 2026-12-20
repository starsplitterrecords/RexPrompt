# Low Tide, Chapter 1 cover: recipe change to match the Chapter 2 cover (proposal)

**Status:** Proposal only. Nothing is compiled, and no file in RexPrompt is changed. DIR compiles after the publisher approves.
**Prepared by:** WR, 2026-12-20, from RexPrompt at 9453e778.
**Publisher:** "we definitely need to redo the issue one low tide cover. the second one was good. so the first can match." (12-20). Also 12-18, on this cover: "no sodium" (OPS-0108).
**Files:** `data/shows/low-tide/covers.json` (entry `LT_C01_COVER`) and `data/shows.json` (issue entry `low-tide-c01`, field `coverGenerationLine`).

## What is wrong now, and why the recipe has to change

The approved C01 cover (`production/drafts/low-tide/low-tide-c01/lt_c01_cover.png`) is a different kind of image from the accepted C02 cover:

- **Trade dress.** It has no LOW TIDE masthead, no chapter line, no Star Splitter Visions mark and no corner block. It also has black bands top and bottom.
- **Look.** Seven figures in a frontal lineup (there are six friends), older faces that are off model, and the offshore district fully revealed. The recipe forbids all three.
- **Light.** The C01 recipe still asks for "restrained sodium amber" in two places, and you ruled that out on 12-18.

The C02 recipe does not name the corner block or the Star Splitter Visions line. It gets them from the pixel read of the published Issue 1 preview cover. According to OPS-0108, that preview still shows the old LOW TIDE SIGNAL title and the old cast. That is a likely reason C01 failed. The fix below makes the accepted C02 cover the match anchor and states its trade dress in words.

C01 keeps its own story image: the six at the floodwall steps, about to step onto the seabed, with only a hint of the district in the fog. That is also the Production Guide's "Cover and turn" for Chapter 1: "A functioning city behind six small figures. A line on the flats makes the reader want to step over the boundary with them." The title and display text are unchanged.

## The changes (old → new)

### 1. `covers.json` › `LT_C01_COVER` › `region`

- **Old:** `"R_lt_threshold"`
- **New:** `"R_lt_threshold_v2"`

The v2 region is the floodwall from Issue 2 on: warm civic wall lamps (never sodium) and no powered light past the wall. It is the light you asked for on 12-18. C02 also uses a v2 region.

### 2. `covers.json` › `LT_C01_COVER` › `panelPlan`: insert a new line after line 2 (composition)

- **Old:** *(no line)*
- **New:**
  > The six are the definitive Low Tide cast, on model from the approved character sheets and recognizable by silhouette and gear even from behind: Ryan hooded at the front edge of the last step, Justin the largest with rope and rescue vest, Matt squared with contractor bag and tide monitor, Chris with cables and recorder, Kevin with his tide device and weather sensor, Nicole compact with gloves and pack. Natural adult acting, small against the wall; no lineup facing the camera.

This gives the cast the same footing C02's plan gives Nicole and Ryan. The gear list matches `characters.json`, and Ryan "first" matches P16.

### 3. `covers.json` › `LT_C01_COVER` › `panelPlan` line 6 (masthead space)

- **Old:**
  > Reserve clean atmospheric negative space in the upper quarter and upper-left/upper-center for the established Low Tide masthead/trade dress. Keep the strongest architecture out of the masthead zone.
- **New:**
  > Reserve a clean upper band of fog and dark sky for the masthead, the cover line and the boxed corner block at upper left; keep the strongest architecture, the floodwall lamps and every face out of it.

The new line has the same shape as C02's ("Reserve a clean upper band … do not let signage or faces compete with it") and names the corner block.

### 4. `covers.json` › `LT_C01_COVER` › `panelPlan` line 7 (palette)

- **Old:**
  > Palette: rain gray, deep cyan fog, black mud/water, restrained sodium amber and contractor white. No beige wash, no neon, no supernatural glow.
- **New:**
  > Palette: the inland side's light on the steps and wall (warm civic floodwall lamps in soft amber, never sodium, and the tide board's white), battery white headlamps on the six, deep cyan fog, black mud and water. Beyond the wall there is no powered light at all; the offshore hints are lit only by sky, fog and reflected water. No beige wash, no neon, no supernatural glow.

### 5. `covers.json` › `LT_C01_COVER` › `directionInline`: insert a new line after line 1

- **Old:** *(no line)*
- **New:**
  > Match the approved Chapter 2 cover (production/drafts/low-tide/low-tide-c02/lt_c02_cover.png): pixel-read it before generation and use it for trade dress and finish only. Trade dress: a tall dark boxed block at upper left with a thin light border holding the compass-star Star Splitter Visions mark, the stacked STAR SPLITTER VISIONS wordmark, a thin rule, CHAPTER and a large 1; the small spaced STAR SPLITTER VISIONS™ line between thin rules at top center; the huge distressed off-white condensed LOW TIDE masthead across the top; the spaced-capitals chapter line centered under it. Full bleed to every edge, with no black bands. Finish: the same painted cinematic realism, wet reflective surfaces, fog and natural adult faces. Where the Issue 1 preview cover and the Chapter 2 cover differ, follow the Chapter 2 cover. The Chapter 1 composition, cast staging, environment and selling hook come from this recipe.

The trade dress is described from the C02 pixels. The existing preview-cover line stays, as it does in C02, and this line ranks above it. The corner block and the Star Splitter Visions line go here and not in `dialogueInline`, because C02 handles them the same way.

### 6. `shows.json` › issue `low-tide-c01` › `coverGenerationLine`

- **Old (the part that differs):**
  > … practical headlamps/contractor lights, muted teal/cyan/gray with restrained sodium amber, natural adult acting, and strong thumbnail readability. …
- **New:** the `low-tide-c02` `coverGenerationLine`, word for word, which differs only there:
  > … practical headlamps/contractor lights, the Low Tide palettes (civilization, abandonment, the color people bring, and the original District, held back until Issue 7); no sodium light, and no powered light beyond the floodwall, natural adult acting, and strong thumbnail readability. …

Everything else in both files stays the same, including `summary`, `setting`, `characters`, the spoiler ceiling, the thumbnail read, `dialogueInline` ("LOW TIDE", "CHAPTER 1 — THE FLATS") and the other direction lines.

## Option B (your call): a face the size of C02's

C02 sells with Nicole large at the rail, her face in three-quarter view. C01's plan keeps all six small and seen from behind. If you want C01 to match that too, replace panelPlan line 2:

- **Old:**
  > Primary composition: low, slightly behind the six friends at the floodwall steps as they prepare to leave wet concrete and step onto black exposed seabed. Their headlamps and practical gear form a small human cluster against the floodwall mass and open fog.
- **New:**
  > Primary composition: low, slightly behind the six friends at the floodwall steps as they prepare to leave wet concrete and step onto black exposed seabed. Nicole is nearest the camera on the top step, in three-quarter profile, one gloved hand on the rail, drawn toward the fog; the other five are a small human cluster of headlamps and practical gear below her against the floodwall mass and open fog.

Nicole works here because the Guide says "Let her hand find the rail," and on C02 she is the one drawn in. Matt (who is about to be needed) or Ryan (who is already looking at the water) would also work. If you choose Option B, the thumbnail line stays as it is.

## Checked

- I applied changes 1–6 to a scratch copy of `data/` and `tools/` and ran `tools/assemble_recipes.cjs` on all 27 Chapter 1 units. **Only `LT_C01_COVER` changes.** All 26 other units are byte-identical to `tools/fixtures/low-tide-c01-assembled-recipes.json`, so `coverGenerationLine` reaches only the cover. The assembled cover text came out as intended: the v2 region text, "sodium" now appears only where it is ruled out, the cast line and the C02 anchor line.

## Notes for DIR (after approval)

1. `tools/test_low_tide_c01_recipe_lock.cjs` will fail on `LT_C01_COVER`. Refresh the fixture with `--write` in the same PR and cite this approval.
2. When IMG returns the new image and you approve it, the old cover's entries in `production/drafts/manifest.json` and `tools/fixtures/approved-draft-blob-locks.json` need replacing. This is OPS-0108 (IMG), and its acceptance also covers replacing the website cover images.
3. The Chapter 1 interior recipes do not change.

## What the publisher must decide

1. Approve changes 1–6.
2. Option B, yes or no, and if yes, whose face (Nicole recommended).

**Approve with:** "Approve LT C01 cover recipe," or "Approve LT C01 cover recipe with Option B (Nicole)."
