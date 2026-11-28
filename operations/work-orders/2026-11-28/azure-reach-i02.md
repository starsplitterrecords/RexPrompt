# Image-system work orders — Azure Reach — Issue 2

Prepared 2026-11-28 by PROD (Lane D). Sources: RexPrompt `main` at `231283a` and StarSplitterVisions `main` at `16c6770` (released canon, read only).

**These orders give no creative approval.** A generated image becomes production state only after the publisher approves it and it is registered in `production/drafts/manifest.json`. Work through the units in the listed order. Do not start a unit until the one before it is approved, because an approved later page does not move the frontier past an earlier gap.

## Output specification

- **Master size:** produce **2400×3840 px, 5:8 portrait, sRGB PNG**, whatever size earlier drafts were. Most earlier approved drafts in this series are below master size (`node tools/master_status.cjs`).
- Covers and editorial or teaser pages also use 2400×3840 for now. The publisher has not yet set their own standard (OPS-0028).

## Reference set for every unit in this file

**Keeper references** (`production/references/reference-keeper-manifest.json`). Inspect each one and use it wherever its subject appears:
- setting: Azure Reach Six Marine Park Concepts — `production/references/azure-reach/keeper/setting/azure-reach-six-marine-park-concepts.png`
- setting: Park entrance — `production/references/azure-reach/keeper/setting/park-entrance.png`

**Released canon** (StarSplitterVisions `sites/visions/public`, paths shown relative to `public`):
- `/images/pages/azure-reach/issue-01/page-001.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-002.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-003.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-004.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-005.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-006.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-007.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-008.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-009.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-010.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-011.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-012.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-013.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-014.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-015.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-016.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-017.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-018.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-019.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-020.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-021.jpg` (released I1 reader page)
- `/images/pages/azure-reach/issue-01/page-022.jpg` (released I1 reader page)
- `/images/covers/azure-reach-issue-01-cover.jpg` (released I1 cover; trade dress only)

- Cover contract `production/references/azure-reach/cover-production-normalization.json`: before generating AZR_S1E02_COVER, retrieve and pixel-read `production/references/azure-reach/covers/issue-01-cover.jpg`, a byte-identical copy of the released cover. Use it for masthead and trade dress only, never for composition.

**Character reference tags** (`@handle`) in each recipe name registered characters. For each tag, every unit below lists the most recent approved draft that shows that character, which gives the current story state. Released canon still controls established identity.

## Units in production order

| # | Unit | Position in issue | Assembled | Latest approved unit before it | Blockers and open items |
|---|---|---|---|---|---|
| 1 | `AZR_S1E02_COVER` | 1 of 25 (Issue 2) | yes | none in this issue | size standard open (OPS-0028); trade-dress pixel-read required |
| 2 | `AZR_S1E02_EDITOR_INTRO` | 2 of 25 (Issue 2) | yes | none in this issue | size standard open (OPS-0028) |
| 3 | `AZR_S1E02_P12` | 14 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 4 | `AZR_S1E02_P13` | 15 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 5 | `AZR_S1E02_P14` | 16 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 6 | `AZR_S1E02_P15` | 17 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 7 | `AZR_S1E02_P16` | 18 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 8 | `AZR_S1E02_P17` | 19 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 9 | `AZR_S1E02_P18` | 20 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 10 | `AZR_S1E02_P19` | 21 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 11 | `AZR_S1E02_P20` | 22 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 12 | `AZR_S1E02_P21` | 23 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 13 | `AZR_S1E02_P22` | 24 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | none |
| 14 | `AZR_S1E02_EDITOR_TEASER` | 25 of 25 (Issue 2) | yes | `AZR_S1E02_P11` | size standard open (OPS-0028) |

---

## 1. `AZR_S1E02_COVER`

- **Issue / position:** Issue 2, unit 1 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** none. This unit is the current frontier: every unit before it is approved.
- **Latest approved unit before this one:** none in this issue.
- **Following approved unit (the art must lead into it):** `AZR_S1E02_P01` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p01.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Julian` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
  - `@azr.Pip` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E01_EDITOR_TEASER` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_editor_teaser.png`
- **Same unit type (COVER) in earlier issues, approved:**
  - `AZR_S1E01_COVER` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_cover.png`
- **Blockers and open items:** Size standard for covers not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size. Mandatory pixel-read of `production/references/azure-reach/covers/issue-01-cover.jpg` before generating.

### Assembled recipe

~~~~text
@azr.Julian
@azr.Pip

=== PAGE: AZR_S1E02_COVER ===
Sell the issue by making the dolphin impossible to look away from, then letting one tiny returned phone create the human story. The animal and the luminous Dolphin Gallery are the primary attraction; the misunderstanding is the second read. Julian and Pip may register the public reaction, but no human figure should compete with the dolphin. Do not reveal the later controlled demonstration, training-object explanation, souvenir solution or retail handoff.
One finished full-color portrait comic cover for Azure Reach. This is cover art, not an interior story page. WONDER IS THE FIRST READ: sell the selected issue first through irresistible marine life, habitat scale, color, light, discovery or the beauty of Azure Reach itself; then reveal the issue-specific human contradiction as the second read. The living attraction must not become background decoration for a camera, screen, metric, queue, campaign object or workplace mechanism. Use one dominant spoiler-safe visual idea with immediate thumbnail readability, strong focal hierarchy, luminous premium marine-park rendering, natural character acting and exact integrated trade dress from the supplied DISPLAY lettering. Animals remain safe, natural and never the joke. No recap collage, no generic ensemble lineup unless explicitly required, no fake action unrelated to the issue, no unscripted promotional text, no environmental text unless explicitly supplied, no muddy aquarium darkness, and no cover elements borrowed from later unrevealed payoffs. Preserve exact supplied lettering.

[SETTING]
Dolphin Gallery at the public glass: luminous blue habitat, dry-side keeper return ledge, elegant barrier and a cluster of guests close enough to feel personally chosen without crossing any boundary.

[SETTING CONTINUITY]
DOLPHIN GALLERY — One of Azure Reach's signature public rooms: sweeping floor-to-ceiling cobalt glass, long shafts of clean blue light, deep water with enough scale for dolphins to disappear and then pass suddenly close, elegant stone-and-glass guest edges, controlled keeper return points and premium sightlines. When dolphins are visible, their size, speed, musculature and effortless movement should dominate the visual experience; human signage and operations stay secondary.

[REGION]
AZURE REACH MARINE PARK — A large, glossy, popular, well-funded modern marine park built for public wonder, conservation messaging, sponsors, livestreams, and curated spectacle. Glass, water, bright architecture, professional signage, large crowds, and beautiful animal habitats. Public magic is immaculate; backstage spaces are clean, competent, and functional, never grimy or dystopian.

[PANEL PLAN]
SINGLE FULL-BLEED PORTRAIT COVER. FIRST READ: a magnificent dolphin sweeping close through luminous cobalt water, large enough to dominate the lower two-thirds of the illustration. The animal's body, movement, reflected light and scale must be beautiful enough to sell Azure Reach even if the reader notices nothing else.
SECOND READ: at the dry-side keeper return point near the glass, an intact smartphone has just been nudged or deposited into the return area. It is a small but unmistakable anomaly inside the beautiful image—not the largest object on the page.
A few guests beyond the glass are transfixed. One looks from the returned phone to an object in their own hand. Their reaction should make the contagious interpretation understandable without depicting anyone actually dropping another object.
Julian and Pip may appear as secondary public-side figures noticing the same shift. Keep them small enough that the dolphin remains the cover star.
Composition hierarchy: DOLPHIN -> LUMINOUS HABITAT -> RETURNED PHONE -> HUMAN REACTION. Do not invert that order.
The dolphin is natural, powerful and behaviorally credible. No smile, wink, presenting gesture or sentimental eye contact that assigns human intention.
Reserve the upper 27–30% for the established AZURE REACH masthead/trade dress, using clean deep-blue water and light shafts as the negative-space field.
Thumbnail test: at small size the cover must first read as a spectacular dolphin image; on a second glance the phone and human reaction must still be discoverable.
Spoiler ceiling: no blue training tokens, formal Retrieval Window demonstration, branded souvenir, behavior card, completion-point retail, later public correction or final solution.

[DIALOGUE]
DISPLAY: "STAR SPLITTER VISIONS"
DISPLAY: "AZURE REACH"
DISPLAY: "SPECTACULAR ABOVE. INDISPENSABLE BELOW."
DISPLAY: "ISSUE #2"

[DIRECTION]
COVER PURPOSE — Wonder is the sale; the misunderstanding is the hook. The reader should want to be at the Dolphin Gallery before wondering whether the dolphin 'gave' the phone back.
PIXEL-READ TRADE DRESS — Before generation, retrieve and inspect the actual released Issue 1 cover pixels. Match masthead geometry, publisher-mark position, issue-number architecture and premium finish only; do not copy its ensemble-poster composition or promotional blurbs.
ANIMAL RULE — The dolphin is never the joke and never performs a human emotion for the cover. Human interpretation creates the comedy.
NO EXTRA TEXT — No social-media comments, environmental slogans, fake headlines, labels or additional promotional copy.
~~~~

---

## 2. `AZR_S1E02_EDITOR_INTRO`

- **Issue / position:** Issue 2, unit 2 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_COVER` is approved. Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_COVER` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** none in this issue.
- **Following approved unit (the art must lead into it):** `AZR_S1E02_P01` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p01.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E01_EDITOR_TEASER` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_editor_teaser.png`
- **Same unit type (EDITOR_INTRO) in earlier issues, approved:**
  - `AZR_S1E01_EDITOR_INTRO` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_editor_intro.png`
- **Blockers and open items:** Size standard for editorial pages not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size.

### Assembled recipe

~~~~text
CAPTION

=== PAGE: AZR_S1E02_EDITOR_INTRO ===
The dolphin gallery is pure public magic, close and intimate enough that a guest can mistake attention for intention.
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY — One of Azure Reach's signature public rooms: sweeping floor-to-ceiling cobalt glass, long shafts of clean blue light, deep water with enough scale for dolphins to disappear and then pass suddenly close, elegant stone-and-glass guest edges, controlled keeper return points and premium sightlines. When dolphins are visible, their size, speed, musculature and effortless movement should dominate the visual experience; human signage and operations stay secondary.

[REGION]
AZURE REACH MARINE PARK — A large, glossy, popular, well-funded modern marine park built for public wonder, conservation messaging, sponsors, livestreams, and curated spectacle. Glass, water, bright architecture, professional signage, large crowds, and beautiful animal habitats. Public magic is immaculate; backstage spaces are clean, competent, and functional, never grimy or dystopian.

[PANEL PLAN]
FULL-PAGE EDITORIAL FRONTISPIECE: Sell the Dolphin Gallery as breathtaking public wonder. A dolphin passes close to the glass in clean blue light while a few guests—especially one awed child or family—feel personally seen. Keep barriers and habitat design credible. Do NOT show the phone-return incident, any object in the habitat, or the later misunderstanding. The page should invite the question 'did it notice me?' without answering it. Leave elegant negative space for the editorial text.

[DIALOGUE]
CAPTION: "Azure Reach has learned that a perfect day can become a story before the staff have finished cleaning up."
CAPTION: "This time, forget the schedule."
CAPTION: "Watch the water."
CAPTION: "Dolphins are very good at making ordinary things look intentional."
CAPTION: "Humans are even better at deciding what that intention means."
CAPTION: "Somewhere between those two facts is a story everyone is going to want to believe."
CAPTION: "Welcome back to Azure Reach."
CAPTION: "—The Editor"

[DIRECTION]
AZURE REACH PRODUCTION CORE — Bright, glossy, well-funded contemporary marine park with luminous public spaces, polished glass-and-stone architecture, clean professional backstage areas and credible working habitats. Animals remain calm and behaviorally credible. Released Azure Reach Issue 1 is strict visual canon for established faces, apparent ages, body proportions, department color coding, facility design and overall rendering language; do not redesign established people or make backstage areas grimy, improvised or industrially degraded. WONDER-FIRST VISUAL HIERARCHY: when a page contains a living habitat, animal encounter, underwater vista, garden, or other guest-facing Azure Reach experience, the comic reader must be allowed to see why it is beautiful, desirable or fascinating before the institutional complication takes over. Plot machinery may intrude on the experience, but it must not accidentally become more visually important than the thing the characters are trying to protect, sell, interpret, measure, film or organize. In-world cameras, phones, dashboards, counters, signs, queues and screens are story props, not default reader framing; when a diegetic camera misses an animal or a metric misses the point, the comic composition may and often should give the reader the better view. Guest-facing frames should make Azure Reach genuinely desirable and spectacular through scale, animal beauty, discovery, quiet, color and specific human wonder. When a page is built around awe, give the habitat or animal real page area and let reaction carry the beat instead of filling the page with institutional explanation. Backstage and procedural pages should remain visually connected to the living park whenever geography permits so the work never seems more important than what the work serves.
LETTERING — Use clean professional integrated comic lettering. Preserve exact dialogue, captions, and scripted signage; keep balloon order and speaker attribution unambiguous; never invent, duplicate, omit, or corrupt text. Compose art with intentional room for lettering.
EDITORIAL SPLASH — Full-page atmospheric editorial frontispiece or teaser. Use one dominant cinematic image with generous intentional negative space for exact integrated caption copy. The art should sell wonder, tension, and forward motion without depicting plot resolution. No speech balloons, no visible editor, no infographic or dossier layout. Preserve Azure Reach’s released bright aquatic palette, glossy high-end architecture, natural animal behavior, and prestige comic rendering. Typography should feel like finished editorial comic design rather than pasted-on marketing copy.
EDITORIAL PAGE DESIGN — Single dominant cinematic image, no panel grid. Preserve generous intentional negative space for the exact text. Treat typography as part of the finished comic page, never as a pasted-on card or UI.
~~~~

---

## 3. `AZR_S1E02_P12`

- **Issue / position:** Issue 2, unit 14 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_EDITOR_INTRO` is approved, along with the 1 earlier unapproved unit in this issue (`AZR_S1E02_COVER`). Those units come earlier in this file.
- **Latest approved unit before this one (the immediately preceding unit):** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Pip` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Fleur` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
  - `@azr.Beatrice` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Elliot` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Maya
@azr.Pip
@azr.Fleur
@azr.Beatrice
@azr.Elliot

=== PAGE: AZR_S1E02_P12 ===
At the retail edge, Beatrice catches that a souvenir resembling training gear would recreate the original problem. Pip and Fleur separate the keepsake from the habitat experience before any merchandise is placed.
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
TROPICAL REEF ARCADE — Sequence of jewel-box reef windows with different tropical fish communities, coral forms, water depths and lighting moods.

[PAGE COMPOSITION]
Architecture: asymmetric.
Visual priority: The visual separation between souvenir route and animal-care equipment is the decision.
Reading flow: Read the obstructing display first, then the corrected two-route relationship.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, large. wide retail-edge geography
Panel 2: supporting, medium. right stop-the-setup response
Panel 3: detail, small. small equipment comparison
Panel 4: supporting, medium. lower angled relocated path
Panel 5: quiet, medium. calm closing family movement
Lettering approach: Do not let product text or balloons obscure distinct souvenir and habitat routes.

[PANEL PLAN]
1. A display mockup puts souvenir tokens too close to the route back toward the dolphin gallery.
2. Beatrice stops the setup before staff finish it and points out how easily a guest could mistake the object for something to bring to the habitat.
3. Elliot confirms it also cannot resemble active training equipment.
4. Pip moves the handoff point to after the demonstration; Fleur changes the display language and shape.
5. Maya watches a family leave the habitat empty-handed before reaching the new souvenir position.

[DIALOGUE]
Beatrice says "Not here. If it looks like something guests bring to the dolphin, we're right back where we started."
  (Panel 2)
Elliot says "It also can't resemble the training gear."
  (Panel 3)
Pip says "Hand it over after the demo."
  (Panel 4)
Fleur says "Different shape. Different display. Nothing that points back to the water."
  (Panel 4)

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
CORPORATE VISUAL — Pale blue / slate tailored executive wear, structured silhouettes, minimal accessories, polished and expensive rather than flashy.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
~~~~

---

## 4. `AZR_S1E02_P13`

- **Issue / position:** Issue 2, unit 15 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P12` is approved, along with the 2 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P12` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Sal` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Fleur` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
  - `@azr.Nia` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `AZR_S1E02_P06` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p06.png`
  - `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Maya
@azr.Sal
@azr.Fleur
@azr.Nia

=== PAGE: AZR_S1E02_P13 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY — One of Azure Reach's signature public rooms: sweeping floor-to-ceiling cobalt glass, long shafts of clean blue light, deep water with enough scale for dolphins to disappear and then pass suddenly close, elegant stone-and-glass guest edges, controlled keeper return points and premium sightlines. When dolphins are visible, their size, speed, musculature and effortless movement should dominate the visual experience; human signage and operations stay secondary.

[PAGE COMPOSITION]
Architecture: vertical.
Visual priority: The protected low rail and generous clean sightline—not Fleur's tablet—are the page's achievement.
Reading flow: Follow physical approach from the screen to the rail and emerge in the open public view.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 3.
Panel hierarchy:
Panel 1: supporting, medium. short transitional upper band
Panel 2: detail, small. small tablet graphic inset-shaped separate panel
Panel 3: dominant, large. tall low-angle rail sightline
Panel 4: supporting, medium. child-height accessibility check
Panel 5: quiet, medium. wide calm completed-view footer
Negative space:
- quiet areas established by the composition around the prominent habitat or large field; reserve for clear lettering without covering the central visual event.
Lettering approach: Reserve upper wall and quiet footer for speech; the rail must read clearly.

[PANEL PLAN]
TRANSITION — Carry the retail-edge discussion back toward the Dolphin Gallery as part of the same working pass; the public habitat re-enters view before the new layout discussion begins. 1. WIDE ESTABLISHER across the public dolphin gallery: Fleur stands just off-center with the luminous habitat filling the background, studying actual crowd lanes, reflections and staff access rather than posing. Leave clean upper-left negative space for her first balloon.
2. MEDIUM OVER-SHOULDER on Fleur's tablet as she strips hearts, hands and sentimental gifting graphics from the proposed signage and resolves it into a restrained blue RETRIEVAL WINDOW identity; the real habitat remains visible beyond the screen so design and operation read as one system.
3. LOW WIDE along the rail: Sal installs the low-profile boundary while Fleur watches sightlines instead of supervising him; keep the barrier elegant, permanent-looking and clearly compatible with staff movement.
4. TWO-SHOT at child height: Nia crouches to test the lower rail and turn radius with her tablet while a stroller/wheelchair-scale circulation path remains visibly open. Her corrections should read as professional accessibility work, not fussiness.
5. QUIET WIDE PANEL: Maya enters the finished public view and sees the crowd naturally standing farther back while the habitat remains beautiful. Fleur is foreground edge, Maya midground, dolphin water beyond; the image proves the boundary reduced pressure before Maya says so.

[DIALOGUE]
Fleur says "No hearts, no hands, and no suggestion that a visitor was chosen."
  (Panel 2)
Sal says "I can build the sign from simple panels."
  (Panel 3)
Nia says "Lower the rail here and keep the turn clear."
  (Panel 4)
Maya says "Visitors can still see the habitat from there."
  (Panel 5)
Fleur says "Then keep the center aisle open for staff."
  (Panel 5)

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
the new calm-blue Retrieval Window framing the dolphin habitat.
~~~~

---

## 5. `AZR_S1E02_P14`

- **Issue / position:** Issue 2, unit 16 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P13` is approved, along with the 3 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P13` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Raf` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `@azr.Sal` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Julian` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Beatrice` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
- **Same setting (`AZR_FoodCourt`), latest approved:**
  - `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `AZR_S1E02_P05` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p05.png`
  - `AZR_S1E02_P04` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p04.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Raf
@azr.Sal
@azr.Julian
@azr.Beatrice

=== PAGE: AZR_S1E02_P14 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
AZURE REACH FOOD COURT

[PAGE COMPOSITION]
Architecture: grid.
Visual priority: The unlabeled tray should read immediately; the joke escalates through small, precise faces.
Reading flow: Let the tray motivate a crisp alternating reaction sequence and the final offhand exit.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5 -> 6.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, medium. upper tray-and-Raf pair
Panel 2: supporting, medium. side Sal deadpan response
Panel 3: detail, small. tight Julian discovery
Panel 4: supporting, medium. Beatrice's restrained acceptance
Panel 5: quiet, small. small Raf anxiety beat
Panel 6: supporting, medium. elongated bottom departure and call after
Lettering approach: Six short beats; leave air around each speaker and the tray.

[PANEL PLAN]
1. Raf finds an unlabeled tray of souvenir samples at the food-service edge and assumes they are cookies.
2. Sal, carrying practical equipment, casually identifies them as retrieval souvenirs without slowing down.
3. Julian, passing through, hears the name and looks toward the gallery; he has found the solution to a naming problem he did not intend to have.
4. Beatrice considers the name and gives a small approving nod, not a corporate naming speech.
5. Raf looks back at the unlabeled tray and imagines what would happen if he treated its contents as food.
6. Julian heads toward Fleur, pleased, while Sal continues his work and Raf calls after them about the tray.

[DIALOGUE]
Rafael “Raf” Morales says "Are these retrieval cookies?"
  (Panel 1)
Salvatore “Sal” Delgado says "Souvenirs. Retrieval souvenirs."
  (Panel 2)
Julian Heatherington says "Fleur needs a name for the exit display. I'm taking that."
  (Panel 3)
Rafael “Raf” Morales says "Then label the tray before I start frosting them."
  (Panel 6)

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
CORPORATE VISUAL — Pale blue / slate tailored executive wear, structured silhouettes, minimal accessories, polished and expensive rather than flashy.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
~~~~

---

## 6. `AZR_S1E02_P15`

- **Issue / position:** Issue 2, unit 17 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P14` is approved, along with the 4 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P14` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Julian` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Fleur` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
  - `@azr.Pip` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Dora` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Kyler` → `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `AZR_S1E02_P06` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p06.png`
  - `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Maya
@azr.Julian
@azr.Fleur
@azr.Pip
@azr.Dora
@azr.Kyler

=== PAGE: AZR_S1E02_P15 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY

[PAGE COMPOSITION]
Architecture: asymmetric.
Visual priority: Julian blocking the dolphin is the visual error; the corrected sightline is the payoff.
Reading flow: Contrast the cramped wrong camera image with the more spacious corrected closing frame.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5 -> 6.
Primary focal panel: 2.
Panel hierarchy:
Panel 1: supporting, medium. upper rehearsal establishing strip
Panel 2: dominant, large. large camera-framed obstructed animal view
Panel 3: supporting, medium. narrow Pip correction
Panel 4: supporting, medium. open habitat after Julian moves
Panel 5: detail, small. small Fleur adjustment
Panel 6: quiet, large. unobstructed full-width final rehearsal
Lettering approach: Protect the dolphin silhouette from balloon coverage in the last two panels.

[PANEL PLAN]
1. WIDE REHEARSAL beside the CLOSED Retrieval Window: Julian stands on a camera mark, Kyler filming and Fleur composing. Maya, Dora and Pip are nearby but need not all speak.
2. THROUGH KYLER'S CAMERA: Julian steps into a perfect publicity close-up that blocks the dolphin and trainer beyond the glass.
3. PIP AND JULIAN TWO-SHOT: Pip points out the obstruction without lecturing, and Julian has a small, genuine moment of self-awareness.
4. Julian steps sideways; the dolphin and trainer become the natural focus, with the beautiful gallery allowed to breathe.
5. Fleur adjusts the angle, and Julian delivers a short inviting line while the animal remains dominant in frame.
6. WIDE FINAL REHEARSAL: Fleur gives Julian only a sliver of the camera frame. He accepts it with a rueful smile; Maya and Dora look on, amused without commenting. The gallery is ready.

[DIALOGUE]
Julian says "I can make this look enormous."
  (Panel 1)
Pip says "You're blocking the enormous part."
  (Panel 3)
Fleur says "Better. Keep the dolphin and the trainer in frame."
  (Panel 5)
Julian says "Do I still get a close-up?"
  (Panel 5)
Fleur says "If there's space."
  (Panel 5)
Julian says "Watch the far window."
  (Panel 6)

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
Julian delivering one honest line in a perfectly framed empty gallery.
~~~~

---

## 7. `AZR_S1E02_P16`

- **Issue / position:** Issue 2, unit 18 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P15` is approved, along with the 5 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P15` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Julian` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Dora` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Child` → `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `AZR_S1E02_P06` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p06.png`
  - `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Julian
@azr.Dora
@azr.Child
@azr.Maya

=== PAGE: AZR_S1E02_P16 ===
The controlled Retrieval Window opens, and a child becomes genuinely absorbed in the dolphin's movement instead of the invented gifting story.
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY — One of Azure Reach's signature public rooms: sweeping floor-to-ceiling cobalt glass, long shafts of clean blue light, deep water with enough scale for dolphins to disappear and then pass suddenly close, elegant stone-and-glass guest edges, controlled keeper return points and premium sightlines. When dolphins are visible, their size, speed, musculature and effortless movement should dominate the visual experience; human signage and operations stay secondary.

[PAGE COMPOSITION]
Architecture: splash with insets.
Visual priority: The dolphin's real trainer-led movement deserves the page's largest share; reactions only support it.
Reading flow: First take in the trained movement, then child and carer reactions, then Julian's changed attention.
Preserve authored story order: 1 -> 2 -> 3 -> 4.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, splash. luminous upper dolphin-and-trainer field
Panel 2: inset, small, inset over panel 1. small child reaction laid over dry spectator edge
Panel 3: inset, small, inset over panel 1. small Dora watchfulness inset away from animal
Panel 4: supporting, medium. quiet open lower-band Julian/Maya reflection
Negative space:
- quiet areas established by the composition around the prominent habitat or large field; reserve for clear lettering without covering the central visual event.
Lettering approach: Leave clear blue water around the dolphin; place five lines against safe edges.

[PANEL PLAN]
1. HALF-PAGE BEAUTY REVEAL: a dolphin completes a familiar approved blue-token return with its trainer, framed in dimensional luminous water. This is remarkable to watch without an explanatory caption.
2. A child presses closer to the viewing glass, delighted by the quick change of direction the dolphin makes after the return. The child stays safely behind the barrier.
3. Dora watches the reaction with quiet amusement while the trainer and dolphin reset naturally beyond glass; no teaching diagram or classroom exchange.
4. Julian glances from the absorbed child back toward the water. Maya sees guests watching the animals rather than their phones. Leave room for the habitat to carry the close.

[DIALOGUE]
Julian Heatherington says "Watch the far window."
  (Panel 1)
Child says "She turned so fast!"
  (Panel 2)
Dr. Dorothea “Dora” Kwon says "You caught the good part."
  (Panel 3)
Child says "I was trying not to blink."
  (Panel 3)
Julian Heatherington says "So was I."
  (Panel 4)

[CONTINUITY]
Continue directly from AZR_S1E02_P15; preserve established positions, props, damage, eyelines, and emotional state.

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
~~~~

---

## 8. `AZR_S1E02_P17`

- **Issue / position:** Issue 2, unit 19 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P16` is approved, along with the 6 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P16` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Pip` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Julian` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Child` → `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
  - `@azr.Guest2` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `@azr.Comments` → `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `AZR_S1E02_P06` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p06.png`
  - `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Pip
@azr.Julian
@azr.Child
@azr.Guest2
@azr.Comments

=== PAGE: AZR_S1E02_P17 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY

[PAGE COMPOSITION]
Architecture: asymmetric.
Visual priority: The normal trained dolphin behavior must visibly outweigh the offered bracelet.
Reading flow: Move the eye away from the bracelet to the underwater movement and finish with its effect on the crowd.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5 -> 6.
Primary focal panel: 4.
Panel hierarchy:
Panel 1: detail, small. small foreground bracelet detail
Panel 2: supporting, medium. medium Pip intercept
Panel 3: supporting, medium. tight respectful guest discussion
Panel 4: dominant, large. wide bright habitat counterweight
Panel 5: detail, small. small child-height discovery
Panel 6: quiet, large. open-bottom crowd looking at water
Lettering approach: Eight lines need generous dry-side speech space; do not hide the animal.

[PANEL PLAN]
1. MEDIUM WITH FOREGROUND HAND: a guest raises a handmade friendship bracelet on the public side of the Retrieval Window. Pip notices; the dolphin is safely behind glass and does not approach any guest object.
2. Pip uses an open hand and friendly proximity to stop the gesture before it crosses the guest rail. No grabbing, shaming, or animal danger.
3. Pip and the guest speak while the bracelet remains entirely outside the habitat. The guest is embarrassed but sincere, and Pip treats the handmade object with respect.
4. WIDE HABITAT: the dolphin completes its normal approved blue-token routine with its trainer, wholly independent of the guest gesture.
5. CHILD-HEIGHT: the child from the previous page spots another turn in the water, interrupting the human preoccupation without delivering a lesson to the adult.
6. FINAL CROWD WIDE: the bracelet lowers as the guest joins everyone watching the dolphin. Julian directs attention to the far window; livestream comments react to the actual animal behavior, not an improvised rulebook.

[DIALOGUE]
Guest 2 says "I made this for her."
  (Panel 1)
Pip says "Keep it. You can wear it while you watch."
  (Panel 2)
Guest 2 says "I thought she'd like something personal."
  (Panel 3)
Pip says "It's a nice bracelet. She has her trainer and her token."
  (Panel 3)
Child says "Look! She's coming back!"
  (Panel 5)
Julian says "Over by the far window."
  (Panel 6)
Live Comment Bubbles says "THERE SHE GOES"
  (Panel 6)
Live Comment Bubbles says "LOOK AT THAT TURN"
  (Panel 6)

[CONTINUITY]
Continue directly from AZR_S1E02_P16; preserve established positions, props, damage, eyelines, and emotional state.

[DIRECTION]
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
the bracelet safely held on the public side while the dolphin completes the correct behavior.
~~~~

---

## 9. `AZR_S1E02_P18`

- **Issue / position:** Issue 2, unit 20 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P17` is approved, along with the 7 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`, `AZR_S1E02_P16`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P17` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Julian` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Fleur` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
  - `@azr.Kyler` → `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `@azr.Dora` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Beatrice` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `AZR_S1E02_P06` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p06.png`
  - `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Maya
@azr.Julian
@azr.Fleur
@azr.Kyler
@azr.Dora
@azr.Beatrice

=== PAGE: AZR_S1E02_P18 ===
The real dolphin demonstration is compelling. As attention rises, Dora ends the animal session and Julian closes immediately without prompting or fanfare; Maya notices.
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY

[PAGE COMPOSITION]
Architecture: open.
Visual priority: The trained dolphin holds the audience, and the prompt end of the session matters more than rising numbers.
Reading flow: See why visitors are absorbed, then watch the boundary be honored and the dolphin continue.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, large. broad dolphin-and-trainer opening field
Panel 2: detail, small. small secondary analytics
Panel 3: supporting, medium. Dora's unambiguous end cue
Panel 4: supporting, medium. Julian's short ending response
Panel 5: quiet, large. unhurried returning-to-natural-behavior footer
Negative space:
- quiet areas established by the composition around the prominent habitat or large field; reserve for clear lettering without covering the central visual event.
Lettering approach: Keep final animal footage visually quiet, with text in restrained spectator-edge margins.

[PANEL PLAN]
1. The dolphin and trainer dominate an elegant public frame; Julian presents only what is actually visible. The beautiful behavior, not a lecture about it, is the draw.
2. Kyler sees the audience holding steady and quietly shows Beatrice; Fleur keeps the actual animal and trainer in view. Do not claim the honest clip beat the viral clip by a metric.
3. Beatrice is still watching the rising interest when Dora signals the normal end of the animal session. A silent interrupted gesture is enough; no invented crisis.
4. Julian sees Dora's signal and ends the live segment immediately. He does not ask Maya for permission, bargain for more time, or narrate his virtue.
5. As the trainer exits, the dolphin continues natural behavior. Maya sees Julian put the microphone away. They share no congratulatory dialogue.

[DIALOGUE]
Julian says "Stay with the water."
  (Panel 1)
Fleur says "Widen. Keep the trainer in frame."
  (Panel 2)
Kyler says "They're staying for this."
  (Panel 2)
Dora says "That's her session."
  (Panel 3)
Julian says "And that's our time. Enjoy the rest of Azure Reach."
  (Panel 4)

[CONTINUITY]
Continue directly from AZR_S1E02_P17; preserve established positions, props, damage, eyelines, and emotional state.

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
CORPORATE VISUAL — Pale blue / slate tailored executive wear, structured silhouettes, minimal accessories, polished and expensive rather than flashy.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
The final panel is a quiet behavioral beat between Maya and Julian; do not turn it into congratulation or a spoken lesson.
~~~~

---

## 10. `AZR_S1E02_P19`

- **Issue / position:** Issue 2, unit 21 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P18` is approved, along with the 8 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`, `AZR_S1E02_P16`, `AZR_S1E02_P17`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P18` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Pip` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Nia` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `@azr.Beatrice` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Elliot` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `@azr.Guest1` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
- **Same setting (`AZR_DolphinGallery`), latest approved:**
  - `AZR_S1E02_P07` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p07.png`
  - `AZR_S1E02_P06` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p06.png`
  - `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Pip
@azr.Nia
@azr.Beatrice
@azr.Elliot
@azr.Guest1

=== PAGE: AZR_S1E02_P19 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
DOLPHIN GALLERY

[PAGE COMPOSITION]
Architecture: grid.
Visual priority: Separate souvenir handoff and habitat should read as a normal, modest guest transaction.
Reading flow: Read like a quick human retail coda rather than a new dolphin spectacle.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5 -> 6.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, medium. open post-show retail flow top
Panel 2: supporting, medium. paired guest/Nia interaction
Panel 3: detail, small. small card-and-keepsake detail
Panel 4: supporting, medium. warm family joke
Panel 5: quiet, small. small observing executive corner
Panel 6: quiet, medium. bottom exhausted Pip/Nia two-shot
Lettering approach: Six panels with restrained lettering over plain retail backgrounds.

[PANEL PLAN]
1. WIDE POST-DEMONSTRATION EXIT: Pip and Nia manage a pleasant keepsake station with souvenir objects visibly distinct from all training equipment; the dolphin habitat remains well behind them.
2. Guest 1 asks about buying an extra souvenir for a sibling. Nia recognizes the family dynamic immediately rather than providing another dolphin-ownership correction.
3. Pip hands over the second keepsake and the short accompanying card. Focus on friendly service and character acting rather than reading the entire card aloud.
4. The guest laughs at the prospect of explaining the purchase at home; children nearby enjoy their souvenirs.
5. Beatrice and Elliot quietly observe the tasteful exit display, pleased for different personal reasons. Avoid a metrics or disclaimer progress report.
6. Nia and Pip exchange an exhausted, affectionate look while the next family approaches. The habitat remains beautiful in the distance.

[DIALOGUE]
Guest 1 says "My sister missed it. Can I get one for her?"
  (Panel 2)
Nia says "You're brave. My sister would make me buy two."
  (Panel 2)
Guest 1 says "She's already asked for two."
  (Panel 2)
Pip says "Then you're in exactly the right line."
  (Panel 3)
Beatrice says "The exit display looks good."
  (Panel 5)

[CONTINUITY]
Continue directly from AZR_S1E02_P18; preserve established positions, props, damage, eyelines, and emotional state.

[DIRECTION]
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
CORPORATE VISUAL — Pale blue / slate tailored executive wear, structured silhouettes, minimal accessories, polished and expensive rather than flashy.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
ISSUE 2 VISUAL CONTINUITY — Dolphin scenes use the established luminous public gallery and clean care-backstage language, approved trainer objects and controlled keeper return points where scripted. Guests remain behind public barriers; no guest handling, throwing, backstage access or altered animal behavior. Dolphins remain calm and behaviorally credible.
the clearly stylized souvenir, concise behavior card and delighted family.
~~~~

---

## 11. `AZR_S1E02_P20`

- **Issue / position:** Issue 2, unit 22 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P19` is approved, along with the 9 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`, `AZR_S1E02_P16`, `AZR_S1E02_P17`, `AZR_S1E02_P18`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P19` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Raf` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `@azr.Elliot` → `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `@azr.Beatrice` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Fleur` → `AZR_S1E01_P22` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_p22.png`
  - `@azr.Child` → `AZR_S1E02_P03` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p03.png`
- **Same setting (`AZR_FoodCourt`), latest approved:**
  - `AZR_S1E02_P09` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p09.png`
  - `AZR_S1E02_P05` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p05.png`
  - `AZR_S1E02_P04` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p04.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Raf
@azr.Elliot
@azr.Beatrice
@azr.Fleur
@azr.Child

=== PAGE: AZR_S1E02_P20 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
AZURE REACH FOOD COURT — Bright, polished family dining area with digital menus, playful marine-themed food presentation, clean service counters, and sightlines toward public exhibits.

[PAGE COMPOSITION]
Architecture: asymmetric.
Visual priority: A correctly labeled food court and happy children dissolve the absurd myth.
Reading flow: Resolve menu confusion through actual ordinary eating and finish on Raf returning to work.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5 -> 6.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, large. large bright corrected-menu establishing top
Panel 2: supporting, medium. broad family table beside it
Panel 3: supporting, medium. counter conversation
Panel 4: detail, small. single nugget shape close-up
Panel 5: supporting, medium. small staff observation
Panel 6: quiet, medium. bottom calm Raf-at-work finish
Lettering approach: Preserve exact menu lettering and keep bubbles away from the food-shape detail.

[PANEL PLAN]
1. LARGE BRIGHT FOOD-COURT VIEW: the live menu STILL reads DOLPHIN-SHAPED CHICKEN NUGGETS, exactly as corrected on Page 5. Fleur has made its visual design warmer and clearer, with CHICKEN prominent and appealing nugget photography. Do not imply the wording has just been changed again.
2. WIDE FAMILY TABLE: children happily eat the dolphin-shaped chicken nuggets; a distant screen shows the beautiful public gallery with no new text.
3. AT THE COUNTER: a child asks for another dolphin-shaped snack in ordinary kid shorthand. Raf hears it without alarm.
4. Raf goes right back to serving food, with the shaped nugget plainly visible and the actual habitat far away.
5. Elliot, Beatrice, and Fleur stand in the lively food court; their reactions are distinct and do not become a review meeting.
6. FINAL ON RAF: the kitchen hums normally, orders move, and he enjoys having actual work to do instead of fielding semantic questions. The accurate, cheerful menu remains visible.

[DIALOGUE]
Child says "Another dolphin, please."
  (Panel 3)
Raf says "Chicken nuggets coming up."
  (Panel 4)
Fleur says "I made the board a little more inviting."
  (Panel 5)
Raf says "Now people are ordering instead of interviewing me."
  (Panel 5)
Beatrice says "And the customers look happy."
  (Panel 5)
Raf says "I missed the sound of the fryer."
  (Panel 6)

[DIRECTION]
CORPORATE VISUAL — Pale blue / slate tailored executive wear, structured silhouettes, minimal accessories, polished and expensive rather than flashy.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
the corrected cheerful menu above children confidently eating chicken.
~~~~

---

## 12. `AZR_S1E02_P21`

- **Issue / position:** Issue 2, unit 23 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P20` is approved, along with the 10 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`, `AZR_S1E02_P16`, `AZR_S1E02_P17`, `AZR_S1E02_P18`, `AZR_S1E02_P19`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P20` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Julian` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Pip` → `AZR_S1E02_P10` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p10.png`
  - `@azr.Sal` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Maya
@azr.Julian
@azr.Pip
@azr.Sal

=== PAGE: AZR_S1E02_P21 ===
Walking the kelp gallery after the event, Julian, Pip, Maya and Sal fall into familiar teasing rather than conducting a departmental victory report.
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
KELP FOREST WALK — Tall cool-blue gallery beside a towering kelp habitat, with shark silhouettes, schooling fish, swaying kelp, public benches and clean staff access.

[PAGE COMPOSITION]
Architecture: quiet.
Visual priority: The kelp-forest walk and understated teasing outrank any departmental victory image.
Reading flow: Let the conversation float through one continuous space rather than five isolated portraits.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 1.
Panel hierarchy:
Panel 1: dominant, large. wide luminous moving kelp-walk opening
Panel 2: supporting, medium. informal Julian and Pip beat
Panel 3: supporting, medium. small Maya response
Panel 4: detail, small. subordinate check-in message
Panel 5: quiet, medium. quiet last Sal observation with kelp still visible
Lettering approach: Four lines across open movement; avoid gratuitous screen enlargement.

[PANEL PLAN]
1. The four walk beside the glowing kelp forest as satisfied visitors pass with their keepsakes; everything looks effortless again.
2. Julian indulges in a little self-congratulation, and Pip notices the detail he would prefer to gloss over.
3. Julian defends his camera presence with surprising sincerity; Maya watches the exchange without issuing another correction.
4. Maya looks at a brief message from Dora confirming the dolphins are fine and pockets the phone without announcing a performance metric. She notices Julian still enjoying the guests' reactions.
5. Sal catches one more vanity from Julian with a quiet practical observation. The public side remains calm and lovely.

[DIALOGUE]
Julian Heatherington says "I gave the dolphin plenty of screen time."
  (Panel 2)
Pip O'Mally says "You were in the corner of every shot."
  (Panel 2)
Julian Heatherington says "A tasteful corner."
  (Panel 3)
Salvatore “Sal” Delgado says "You still managed to wave goodbye twice."
  (Panel 5)

[DIRECTION]
BRINE SQUAD VISUAL — Dark navy / black-blue technical workwear with cyan functional accents, radios and practical gear; sturdy, work-ready silhouettes; no hot pink.
GUEST RELATIONS VISUAL — Lighter blue / teal hospitality wear; tablet, badge, headset or small radio where appropriate; neat, approachable, mobile, socially open; no Finfluencer glamour.
CORPORATE VISUAL — Pale blue / slate tailored executive wear, structured silhouettes, minimal accessories, polished and expensive rather than flashy.
FINFLUENCER VISUAL — Camera-ready azure uniforms with hot-pink status accents, polished branded silhouettes and content gear. Julian and Fleur read as public-facing stars; Kyler reads as media support.
MAYA / PIP SEPARATION — Maya is dark-navy Brine Squad: practical dark hair, technical radio/utility gear, guarded posture. Pip is lighter blue/teal Guest Relations: tablet/headset/badge, warmer expression, animated posture. Do not merge their face, hair, silhouette, palette, props, or body language.
~~~~

---

## 13. `AZR_S1E02_P22`

- **Issue / position:** Issue 2, unit 24 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P21` is approved, along with the 11 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`, `AZR_S1E02_P16`, `AZR_S1E02_P17`, `AZR_S1E02_P18`, `AZR_S1E02_P19`, `AZR_S1E02_P20`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P21` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Character references (latest approved depiction before this unit):**
  - `@azr.Maya` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
  - `@azr.Sal` → `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@azr.Maya
@azr.Sal

=== PAGE: AZR_S1E02_P22 ===
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
QUIET SERVICE DOCK — Clean end-of-day working edge beside the dolphin habitat, with dimming stadium lights, water reflecting sunset, soft pump ambience, and distant public spectacle.

[PAGE COMPOSITION]
Architecture: open.
Visual priority: The sunset park and a distant dolphin are the last word, not a lesson or a dashboard.
Reading flow: Move from two colleagues' private reflection outward into the life of the park.
Preserve authored story order: 1 -> 2 -> 3 -> 4.
Primary focal panel: 4.
Panel hierarchy:
Panel 1: supporting, medium. gentle staff-overlook opening
Panel 2: supporting, medium. small exiting guest view
Panel 3: quiet, medium. restrained Maya/Sal two-shot
Panel 4: dominant, large. large quiet sunset with distant dolphin and tiny human silhouettes
Negative space:
- quiet areas established by the composition around the prominent habitat or large field; reserve for clear lettering without covering the central visual event.
Lettering approach: Reserve sky/water negative space and keep final animal frame calm.

[PANEL PLAN]
1. WIDE SUNSET SERVICE-DOCK VIEW: Maya and Sal sit in clean workwear with the glowing public marine park beyond. There is no emergency and no crowd of colleagues.
2. Maya watches guests departing happily with their own belongings; Sal notices that the service area is finally quiet.
3. Maya casually mentions that Julian stopped when Dora cued the end. Sal catches the uncharacteristic appreciation but says nothing; his expression carries it.
4. A dolphin surfaces distantly in its normal habitat, completely independent of the human conversation. The park remains beautiful. Maya takes in the view without another explanation.

[DIALOGUE]
Maya says "The crowd went home happy."
  (Panel 2)
Sal says "And with their belongings."
  (Panel 2)
Maya says "Julian stopped when Dora gave the cue."
  (Panel 3)
Maya says "Not a bad day."
  (Panel 4)
~~~~

---

## 14. `AZR_S1E02_EDITOR_TEASER`

- **Issue / position:** Issue 2, unit 25 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `AZR_S1E02_P22` is approved, along with the 12 earlier unapproved units in this issue (`AZR_S1E02_COVER`, `AZR_S1E02_EDITOR_INTRO`, `AZR_S1E02_P12`, `AZR_S1E02_P13`, `AZR_S1E02_P14`, `AZR_S1E02_P15`, `AZR_S1E02_P16`, `AZR_S1E02_P17`, `AZR_S1E02_P18`, `AZR_S1E02_P19`, `AZR_S1E02_P20`, `AZR_S1E02_P21`). Those units come earlier in this file.
- **Immediately preceding unit:** `AZR_S1E02_P22` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `AZR_S1E02_P11` — `production/drafts/azure-reach/azure-reach-s1-e02/azr_s1e02_p11.png`
- **Same unit type (EDITOR_TEASER) in earlier issues, approved:**
  - `AZR_S1E01_EDITOR_TEASER` — `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_editor_teaser.png`
- **Blockers and open items:** Size standard for editorial pages not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size.

### Assembled recipe

~~~~text
CAPTION

=== PAGE: AZR_S1E02_EDITOR_TEASER ===
The next attraction gleams like a jewel: a tidepool experience promising intimacy, expertise, and just enough exclusivity to become complicated.
Finished full-color portrait interior story comic page for Azure Reach. Bright, polished, extremely high-end contemporary marine-park visual language with luminous water, elegant glass-and-stone architecture, credible animal habitats, natural character acting, cinematic sequential composition, and clean professional integrated lettering. WONDER FIRST: whenever the scripted page contains a habitat, animal, underwater vista, garden, or guest-facing experience, make the living attraction visually compelling in its own right before or alongside the institutional problem; give the reader a better view than an in-world camera, phone, dashboard, sign, queue, or metric when the story mechanism itself is failing to capture the wonder. Plot machinery is never allowed to make Azure Reach look visually dull unless the exact page specifically requires deprivation. Use released Azure Reach Issue 1 as strict visual canon for established character identity and rendering language. Preserve scripted panel count, panel order, setting, physical geography, animal behavior, continuity, and exact lettering. Interior story page only; no cover, promotional, dossier, or infographic framing unless explicitly scripted. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
TIDEPOOL GALLERY — Jewel-bright public tidepool world at intimate human scale: shallow clear water, rippling cyan reflections, richly textured rock, anemones, sea stars, urchins, tiny crabs and other credible invertebrate life. Polished stone and stainless detailing, open general viewing, staff-supervised wet-edge stations, discreet program boundaries and clear service paths. The habitat should reward close looking; premium apparatus must never visually overwhelm the living detail.

[REGION]
AZURE REACH MARINE PARK — A large, glossy, popular, well-funded modern marine park built for public wonder, conservation messaging, sponsors, livestreams, and curated spectacle. Glass, water, bright architecture, professional signage, large crowds, and beautiful animal habitats. Public magic is immaculate; backstage spaces are clean, competent, and functional, never grimy or dystopian.

[PANEL PLAN]
FULL-PAGE NEXT-ISSUE TEASER: Jewel-bright Tidepool Gallery prepared for an elegant premium experience. Shallow living water, anemones and invertebrates dominate; restrained hospitality cues and a small guest-list/premium touch sit at the edge of frame. Do NOT show the forty-minute-versus-twelve-minute conflict, backstage access debate, removed rope, or any solution. Make the image feel exclusive, beautiful, and slightly overpromised. Reserve clean space for teaser typography.

[DIALOGUE]
CAPTION: "Azure Reach has spent two issues learning a difficult lesson:"
CAPTION: "You cannot make wonder belong to one person."
CAPTION: "So naturally, somebody has sold the premium version."
CAPTION: "There will be a tidepool."
CAPTION: "There will be a guest list."
CAPTION: "There will be a promise."
CAPTION: "Only one of those things is under contract."
CAPTION: "VIP TIDEPOOL EXPERIENCE"
CAPTION: "ISSUE 3"

[DIRECTION]
AZURE REACH PRODUCTION CORE — Bright, glossy, well-funded contemporary marine park with luminous public spaces, polished glass-and-stone architecture, clean professional backstage areas and credible working habitats. Animals remain calm and behaviorally credible. Released Azure Reach Issue 1 is strict visual canon for established faces, apparent ages, body proportions, department color coding, facility design and overall rendering language; do not redesign established people or make backstage areas grimy, improvised or industrially degraded. WONDER-FIRST VISUAL HIERARCHY: when a page contains a living habitat, animal encounter, underwater vista, garden, or other guest-facing Azure Reach experience, the comic reader must be allowed to see why it is beautiful, desirable or fascinating before the institutional complication takes over. Plot machinery may intrude on the experience, but it must not accidentally become more visually important than the thing the characters are trying to protect, sell, interpret, measure, film or organize. In-world cameras, phones, dashboards, counters, signs, queues and screens are story props, not default reader framing; when a diegetic camera misses an animal or a metric misses the point, the comic composition may and often should give the reader the better view. Guest-facing frames should make Azure Reach genuinely desirable and spectacular through scale, animal beauty, discovery, quiet, color and specific human wonder. When a page is built around awe, give the habitat or animal real page area and let reaction carry the beat instead of filling the page with institutional explanation. Backstage and procedural pages should remain visually connected to the living park whenever geography permits so the work never seems more important than what the work serves.
LETTERING — Use clean professional integrated comic lettering. Preserve exact dialogue, captions, and scripted signage; keep balloon order and speaker attribution unambiguous; never invent, duplicate, omit, or corrupt text. Compose art with intentional room for lettering.
EDITORIAL SPLASH — Full-page atmospheric editorial frontispiece or teaser. Use one dominant cinematic image with generous intentional negative space for exact integrated caption copy. The art should sell wonder, tension, and forward motion without depicting plot resolution. No speech balloons, no visible editor, no infographic or dossier layout. Preserve Azure Reach’s released bright aquatic palette, glossy high-end architecture, natural animal behavior, and prestige comic rendering. Typography should feel like finished editorial comic design rather than pasted-on marketing copy.
EDITORIAL PAGE DESIGN — Single dominant cinematic image, no panel grid. Preserve generous intentional negative space for the exact text. Treat typography as part of the finished comic page, never as a pasted-on card or UI.
~~~~

