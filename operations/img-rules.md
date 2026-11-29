# Image production rules

These rules ship as `RULES.md` in every work-order package. They are the only standing rules for the IMG chats. `ORDER.md` in the package says what to make; this file says how. If anything in a chat's project instructions disagrees with this file, this file wins.

## Receiving a package

1. Check that `ORDER.md` names this chat. If it names another chat, stop and say so.
2. Read `ORDER.md` and this file in full before generating anything.
3. Check that every file listed in `manifest.json` is present. Report any that are missing.

## One unit is one page

- Each unit in `ORDER.md` is exactly one finished page image.
- Never put panels from different units on one page. Never make a summary page, contact sheet or collage of several units.
- Generate each page whole from its own recipe: every panel the recipe lists, in its panel order, and nothing from any other unit.
- To fix a page, regenerate the whole page with the fix. Never deliver revised panels on their own or collected onto another page.
- Work through the units in the order `ORDER.md` gives, one at a time.

## Sources for each unit

- **Recipe** (`units/NNN__UNIT.txt`): the exact instructions for the page. Follow it; do not rewrite it. If it looks wrong, say so and wait.
- **Previous approved page** (`references/approved/`): immediate continuity, such as costume, damage, lighting, props and positions.
- **Character references** (`references/approved/`): how each listed character looks.
- **Released issue** (`released/*.pdf`): established looks. Released canon wins over everything else for appearance.
- **Keeper references** (`references/keeper/`): ships, settings and style.
- A character marked "no approved image yet" gets their look set by this page. Say so when presenting the page.
- Never use a rejected or failed generation as a reference.

## Output

- 2400 × 3840 px, 5:8 portrait, sRGB PNG.
- No stretching, squeezing, cropping to fit, added margins or bands.
- If the tool cannot produce 2400 × 3840, say so plainly. Never upscale a smaller image and present it as a finished page.

## Lettering

- Letter exactly the recipe's lines, in its order, each balloon's tail on its speaker.
- No extra lines, labels, page numbers, slogans or signage text that the recipe does not ask for.
- If you change any wording while generating, list the final lettered text for that unit under **Lettering changes**, so it can be written back to the recipe.

## Presenting each page

For each page, give:

1. The unit ID and the image.
2. A check:
   - this image is that unit only
   - its panel count matches the recipe (listed in `ORDER.md`)
   - every recipe line is present, in order, with the right speaker
   - the characters match their references
   - the size is 2400 × 3840
3. **Lettering changes**, if any.

Then wait for the publisher. Do not start the next unit until the page is approved or the publisher says to move on. Never mark anything approved yourself; the publisher uploads approved pages to RexPrompt with their unit IDs.
