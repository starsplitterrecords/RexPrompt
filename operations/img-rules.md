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
- **Character references** (`references/approved/`): how each listed character looks. The publisher attaches them to the chat; match each character to their own reference.
- **Released issue** (`released/*.pdf`): established looks. Released canon wins over everything else for appearance.
- **Keeper references** (`references/keeper/`): ships, settings and style.
- A character marked "no approved image yet" gets their look set by this page. Say so when presenting the page.
- Never use a rejected or failed generation as a reference.

## Output

- **Size: as stated at the top of the package's `ORDER.md`.** New issues are native 5:8 portrait (e.g. 992 × 1586). An issue that is already mostly 2:3 is finished at 1024 × 1536. FoD strips are 1774 × 887. A page in the other shape is rejected.
- State the pixel size when you present each page.
- One page per image. No stretching, squeezing, cropping to fit, added margins or bands.

## Acting and props

- **Characters are actors, not portraits.** Use reference sheets and portraits for identity only (face, hair, build, costume). Never copy their pose or expression.
- Bodies are in motion, doing a physical task, with expressions specific to the moment. Vary the camera angle and shot size, with at most one head-and-shoulders talking panel per page. People handle props and each other, listeners react, and background people are busy with their own lives.
- **Keep these to a minimum** unless the recipe says the story needs one: hanging banners, holographic or glowing displays and screens, paper records and legal documents, and signs with readable text or symbols.

## Color and signs

- **No AI beige.** Never wash a page in beige, tan, cream, sepia, brown, gold or amber. Keep true, varied color on paint, clothes, goods and sky, and clean white gutters and caption boxes. Use the series' established palette, or a warm scene only where the recipe asks for one.
- **No environmental text.** Walls, doors, equipment, clothing, papers and screens carry no readable words, numbers or symbols unless the recipe quotes the exact text.
- If a reference image has a color cast, take the layout and design from it and the color from the recipe.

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
   - for each character: the reference image you matched them to, or "no reference"
   - each line sits in the panel the recipe assigns it to
3. **Lettering changes**, if any.

Then wait for the publisher. Do not start the next unit until the page is approved or the publisher says to move on. Never mark anything approved yourself; the publisher uploads approved pages to RexPrompt with their unit IDs.
