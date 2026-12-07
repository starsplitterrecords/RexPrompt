# QA: Rex Fleet I1 style audit (for OPS-0125)

Read-only QA against origin/main f96c7ac9. The disk was full, so no worktree could be made; I read the clean main checkout at the same commit. All 22 I1 units were viewed from pixels at about 900 px tall, with full-resolution face crops on P07, P08 and P16. I2: 8 sampled (COVER, P01, P03, P05, P08, P11, P14, P18). I3: 8 sampled (COVER, P01, P04, P08, P12, P17, P22, P28). I4: all 14 replacements from 89fdd121, plus COVER and P02. Recipes were assembled with tools/assemble_recipes.cjs (I1 P01-P05, P07-P09, P14, P15). Released site pages match the drafts one for one (page-004 = P01).

Limitations: I2-I4 were judged from contact sheets of about 470 px per page. Lettering was not checked against the recipe, and no mastering gates were applied. Style families are QA's visual classification; no metadata was used.

## Style families

- **A, clean line with bright paint.** Crisp black contours, flat-to-soft painted color, daylight or bright ceremonial light, thin-outline white balloons.
- **B, glossy semi-photoreal digital paint.** Photographic skin and micro-detail, HDR contrast and an amber/teal grade. Balloons often have a heavy black outline.
- **C, inked crosshatch with muted color.** Visible hatching, desaturated olive and gray, a drawn comic look.
- **D, line-and-paint illustration.** Visible drawn line under soft painted rendering, warm practical light from visible sources, not HDR. Sits between A and B.

| Unit | Family | Note |
|---|---|---|
| COVER | B | Trade-dress authority for every later cover (D_rex_fleet_cover_trade_dress) |
| EDITOR_OPEN | B | |
| CAST | B | Medallion portraits |
| P01 | A | Bright daylight; source page for the mother and boy keepers |
| P02 | B | Heavy HDR and blue grade; heavy balloon outlines |
| P03 | C | |
| P04 | B | Heavy white balloon outline (publisher example) |
| P05 | C | Publisher example; mother and boy recast |
| P06 | D | Only page that shows freighter, Thunderbreak and cutters together, on model |
| P07 | D | |
| P08 | B | Restrained B |
| P09 | B | Strongly photographic; heavy balloons |
| P10 | B | |
| P11 | B | |
| P12 | B | Most photographic page in the issue |
| P13 | C/D | Muted inked paint, light hatching |
| P14 | B | |
| P15 | D | Softer, painterly |
| P16 | A | Polished, bright ceremonial |
| P17 | A | Same as P16 |
| P18 | B | |
| EDITOR_CLOSE | B | Hero art |

Count: A 3, B 13, C 2 (plus P13 as C/D), D 3. Every family appears inside a single scene: Kaldr runs C, B and D across P03-P06; the Auric bazaar runs D, B and B across P07-P09.

**I2-I4 samples.** I2: COVER B, P01 B (darker, inked), P03 B with heavy inks, P05 B, P08 D, P11 B with heavy inks, P14 B, P18 B. I3: all 8 are B, warm and cinematic, and consistent with each other. I4: all 16 viewed are B moving toward D (painterly semi-photoreal, warm-muted, not HDR), and consistent with each other. Lettering changes between issues: I1-I3 use an upright sans, while the I4 replacements use an italic bold comic font with larger balloons.

## Character and ship drift in I1

| Subject | Keeper / on-model | Drift |
|---|---|---|
| Luminara Mother | P01: dark hair in a bun, mid-30s, green scarf, tan jacket (= keeper and CAST) | P05 is a different woman: lighter brown hair, older, rounder face, no scarf. P07 has gray-streaked hair and reads as a Venn-type face. P08 gives her a braid and the Verge wheat patch, so she is a double of Naomi (the same identity error QA flagged in I4 on 2026-12-06). |
| Luminara Boy | P01: dark curly hair, tan jacket | P05 has lighter brown hair under the helmet. P07-P08 swap him into a navy jacket. |
| Naomi Sol | P02: braid, brow scar, wheat patch (keeper) | P15 has loose curls in a bun and no braid. The COVER, CAST and EDITOR_CLOSE show her without a braid. |
| Ella Venn | P16-P17 (keeper) | P04 wears a star/compass rank badge; P06-P07 wear a crown. |
| Halev / Jex Marrin | P08 Halev (keeper) | P09 draws Jex with Halev's face, hair and brown coat, and the CAST medallions repeat this. They read as one man. |
| Silent Triarch | P13 (keepers: spiked black, white-gold, black hood) | CAST draws three identical white masks with a red stripe. CAST is the outlier. |
| Tessa Banks | Blonde throughout I1 | Her sheet now says silver-gray curls (noted in I4). I2 P03 draws her silver. |
| Grain freighter | Long tan and muted-green segmented hull, blue engines; wheat sprig on P06-P09 | P03 draws a different ship, a white/orange/gray container stack. EDITOR_OPEN carries a large green chevron instead of the wheat. P01 and P02 have no emblem. |
| Thunderbreak | P06-P07: dark charcoal and gold, wedge bow, crown (matches factions.json "crown insignias") | P02 and P04 are navy and white with lighter panels. EDITOR_OPEN is navy and white with a chevron. |
| Shard cutters | Gray-white hull with red markings (P02, P04, P06, P18) | P03 is a dark hull with a red star. P18 has pink exhaust. |

## Why the recipes allow it

1. **No rendering sentence.** The I1 generationLine describes story and genre only ("prestige political space opera..."). It lacks even "not photorealistic", which Vikings already had before #577. The I2-I12 lines add "Use released Rex Fleet Issue 1 as strict visual canon", which only points back to this mixed issue. #577 gave every Vikings line an explicit house-style block (medium, palette, light source, the no-HDR/photographic/glossy-skin/grade bans, balloon and caption spec, cover trade dress). Rex Fleet has nothing equivalent.
2. **The negatives are never printed.** data/shows/rex-fleet-s1/negatives.json, lighting.json and mood.json exist, but no tool reads them. Assembled pages have no negative block; the only "Negative" in the output is the layout "Negative space". Even if printed, negatives.json has no style bans (HDR, photoreal, crosshatch, heavy balloon outline, italic lettering).
3. **No lettering spec.** Nothing fixes balloon outline weight, font, case or caption style. I1 mixes thin and heavy outlines.
4. **The reference pack points at three families.** In visual-reference-pack.json, pageLanguageReferenceOrder lists page-002 (EDITOR_OPEN, which the same file excludes), page-004 (P01, A), page-007 (P04, B), page-010 (P07, D), page-014 (P11, B) and page-018 (P15, D). Its rule that "story pages 2-19 control palette, lettering and page language" names every family as authority.
5. **The cast carries no visual description.** The I1 recipes print only @handles. The characters.json visualAnchor for the mother is vague ("practical hair tied back") and overlaps Naomi (dark hair, tan-green). The boy has no hair or age description. There is no costume lock like #580's medallion and mantle note.
6. **No ship anchors.** The keeper folder has no ship images. The ship text is only "tan-and-muted-green" (settings) and faction symbols, with no hull shape, emblem or Thunderbreak livery.

## Recommended house style

Pin a D-family sentence block in every Rex Fleet generationLine (I1-I12), as #577 did. Suggested content:
- **Medium:** hand-painted comic illustration with visible drawn line and painted color.
- **Light and palette:** warm practical light only from visible sources; Fleet navy and gold, Verge tan and muted green, Shard gray-white and red.
- **Bans:** never HDR, photographic micro-detail, glossy skin, crosshatching, orange-teal grade or an overall amber cast.
- **Lettering:** pure white balloons with a thin black outline and plain tails; upright black mixed-case comic lettering at an even size; narration in a plain rectangular caption box.
- **Covers:** Issue 1 trade dress unchanged.

Also wire negatives.json into assembly (or fold the bans into the line), and fix pageLanguageReferenceOrder to the chosen anchor.

**Anchor candidates (copied to rf-anchors/):**
1. **RF_I01_P07 with RF_I01_P06 (recommended).** These are the only I1 pages that are neither HDR nor hatched. They have readable drawn faces, light from visible sources, and thin-outline upright balloons. They are the closest I1 pages to the publisher-approved I4 replacements and to I3, so a later I2-I4 alignment costs least. P06 also carries all three ship designs on model, with the crown on Thunderbreak per factions.json. The glossy cover sits comfortably beside them, since trade dress governs branding only. Caveat: P07's mother is off-model, so use it for style only.
2. **RF_I01_P08.** Restrained B and the closest match to I2/I3 as stored. Risk: this family produces P09/P12 photographic HDR, the exact look the Vikings lock banned.
3. **RF_I01_P16.** Clean A comic look with the best lettering. It is the furthest from I2-I4 and would set I1 apart from every later issue.

**Identity anchors (keeper):**
- Mother and boy: luminara-mother.png, luminara-boy.png (P01).
- Naomi: naomi-sol.png (P02).
- Fleet: ella-venn.png, cael-dominion.png, colin-rhyne.png (P17).
- Verge leaders: chris-halev.png, brent-wallace.png (P08).
- Jex: jex-marrin-acting-and-pose-study.png, with text that sets him apart from Halev.
- Shards: abby-saville.png, billie-rusk.png, tessa-banks.png, silent-triarch-{raid,trade,fear}.png.
- Settings: thunderbreak-bridge.png.

Keeper crops come from B pages (Naomi, Billie, Tessa), so mark keepers "identity only, not rendering". auric-bazaar.png is a daylight open market, unlike the I1 indoor evening bazaar; confirm it before using. a8939324-...png is an unlabeled bridge plate.

**Ship anchors to add (none exist):**
- Freighter: P06 panel 1 or P01 panel 5.
- Thunderbreak: P06 panel 6.
- Shard cutter: P06 panel 1.
- Emblem lock: wheat sprig on the freighter, crown on Thunderbreak.

## Scope

- **I1:** all 22 units. P06 is the only page already in the recommended style and on model; it could be kept, but the page-design pass will change its layout, so regenerate it with the rest. The COVER is the byte-for-byte trade-dress source for every later cover; regenerating it needs the trade-dress asset kept as is (see question 3).
- **I2-I4:** they are internally consistent B (I4 is close to D), so they do not need the same treatment now. Pinning the style block across I1-I12 protects I5 onward. After I1 is regenerated, run a side-by-side check. I3 and I4 will probably pass as acceptable variance; I2's heavy-ink pages (P03, P11) and the I4 italic lettering are the likely exceptions.

## Assignments

- WR / recipe compilation (OPS-0125): add the house-style block to the Rex Fleet I1-I12 generationLines. Wire or fold in the negatives. Fix pageLanguageReferenceOrder. Add mother and boy visualAnchor detail (bun, no braid, no Verge patch, scarf, age; boy's curly dark hair and tan jacket). Separate Jex from Halev. Lock ship livery and emblems.
- Image system: build ship keeper crops from P06 and P01.

## Publisher questions

1. Style anchor: (a) P07 with P06, line-and-paint; (b) P08, restrained glossy; (c) P16, clean line. Recommend (a).
2. I2-I4: (a) pin the style for I5 onward now and check I2-I4 against the anchor after the I1 redo; (b) queue I2-I4 for regeneration now; (c) leave them as stored. Recommend (a).
3. I1 cover: (a) keep the released cover (it stays the trade-dress authority) and regenerate the other 21; (b) regenerate the cover too, keeping the trade-dress asset file unchanged. Recommend (a).
4. Lettering: (a) the upright sans used in I1-I3; (b) the I4 italic comic font. Recommend (a).
