# Image-system work orders — Sunforge Outlaw — Issue 1 (Dust on the Lens)

Prepared 2026-11-28 by PROD (Lane D). Sources: RexPrompt `main` at `231283a` and StarSplitterVisions `main` at `16c6770` (released canon, read only).

**These orders give no creative approval.** A generated image becomes production state only after the publisher approves it and it is registered in `production/drafts/manifest.json`. Work through the units in the listed order. Do not start a unit until the one before it is approved, because an approved later page does not move the frontier past an earlier gap.

## Output specification

- **Master size:** produce **2400×3840 px, 5:8 portrait, sRGB PNG**, whatever size earlier drafts were. Most earlier approved drafts in this series are below master size (`node tools/master_status.cjs`).
- Covers and editorial or teaser pages also use 2400×3840 for now. The publisher has not yet set their own standard (OPS-0028).

## Reference set for every unit in this file

**Keeper references** (`production/references/reference-keeper-manifest.json`). Inspect each one and use it wherever its subject appears:
- character: SF Character Eva — `production/references/sunforge-outlaw/keeper/character/sf-character-eva.png`
- character: SF Character Brandon — `production/references/sunforge-outlaw/keeper/character/sf-character-brandon.png`
- character: SF Character LosLagartos — `production/references/sunforge-outlaw/keeper/character/sf-character-loslagartos.png`
- character: SF Character Jessa — `production/references/sunforge-outlaw/keeper/character/sf-character-jessa.png`
- setting: Frontier World Environment Concept Sheet — `production/references/sunforge-outlaw/keeper/setting/frontier-world-environment-concept-sheet.png`
- setting: Sunforge Worldbuilding Setting Guide — `production/references/sunforge-outlaw/keeper/setting/sunforge-worldbuilding-setting-guide.png`

**Released canon** (StarSplitterVisions `sites/visions/public`, paths shown relative to `public`):
- `/images/covers/sunforge-outlaw-issue-01.png` (public preview cover; trade-dress authority for covers only, not for interior or editorial layout)

- Sunforge Outlaw has no released interior pages on Visions (coming-soon entry only). The approved I1 drafts and the Keeper character and setting sheets are the visual authority.

**Character reference tags** (`@handle`) in each recipe name registered characters. For each tag, every unit below lists the most recent approved draft that shows that character, which gives the current story state. Released canon still controls established identity.

## Units in production order

| # | Unit | Position in issue | Assembled | Latest approved unit before it | Blockers and open items |
|---|---|---|---|---|---|
| 1 | `SUN_S1E01_EDITOR` | 2 of 25 (Issue 1 — Dust on the Lens) | yes | `SUN_S1E01_COVER` | size standard open (OPS-0028) |
| 2 | `SUN_S1E01_P21` | 23 of 25 (Issue 1 — Dust on the Lens) | yes | `SUN_S1E01_P20` | none |
| 3 | `SUN_S1E01_P22` | 24 of 25 (Issue 1 — Dust on the Lens) | yes | `SUN_S1E01_P20` | none |
| 4 | `SUN_S1E01_TEASER` | 25 of 25 (Issue 1 — Dust on the Lens) | yes | `SUN_S1E01_P20` | size standard open (OPS-0028) |

---

## 1. `SUN_S1E01_EDITOR`

- **Issue / position:** Issue 1 — Dust on the Lens, unit 2 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** none. This unit is the current frontier: every unit before it is approved.
- **Latest approved unit before this one (the immediately preceding unit):** `SUN_S1E01_COVER` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_cover.png`
- **Following approved unit (the art must lead into it):** `SUN_S1E01_P01` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p01.png`
- **Blockers and open items:** Size standard for editorial pages not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size.

### Assembled recipe

~~~~text
=== PAGE: SUN_S1E01_EDITOR ===
Art-directed opening editorial splash for Sunforge Outlaw Issue 1. Entice the reader, establish the live pressure and world feeling, and preserve the story page-one reveal.
Finished full-color portrait comic publication page for Sunforge Outlaw. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested interior story page. Grounded weird-western frontier science fiction under hard Sunfields light: tactile dust, worn leather, oxidized metal, lived-in frontier spaces, natural human acting, dry humor, strong silhouettes, varied sequential composition, and professional integrated lettering. Preserve scripted panel order and exact dialogueInline. For non-cover pages, no promotional, dossier, infographic, generic cyberpunk, or process-diagram framing. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
A vast hard-white Sunfields sky dominates the page. A thin road cuts through ochre dust; Jessie's battered rig is tiny in the lower distance, with black Sunforge ribs half-buried far from the road. The Last Drop is only a suggestion on the horizon. Spectacular scale, no spoiler imagery, no readable environmental signage.

[REGION]
A harsh sunlit frontier of long routes, hard pale ground, glassed patches, dry washes, low ridges, exposed dark structural remnants and sparse settlements. Buildings, vehicles, clothing and tools are improvised, repaired and route-worn. Sunforge remnants may be incorporated into shade, walls, seating or other ordinary structures.

[PANEL PLAN]
SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally.
LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans.

[DIALOGUE]
CAPTION: "FROM THE EDITOR"
CAPTION: "There are places where the sun does not simply shine."
CAPTION: "It rules."
CAPTION: "Across the Sunfields, roads disappear under dust. Settlements cling to water, trade, old promises, and machines nobody entirely agrees how to name. A day’s ride can take you somewhere the laws are different, the stories are different, and the past has been waiting longer than you have."
CAPTION: "Out here, news travels badly."
CAPTION: "Rumors travel beautifully."
CAPTION: "And sometimes a name gets somewhere before the person carrying it."
CAPTION: "SUNFORGE OUTLAW is a frontier story about the enormous distance between who a person is and who the world has decided they must be."
CAPTION: "There will be gunfighters."
CAPTION: "There will be strange towns beneath impossible skies."
CAPTION: "There will be old grudges, bad bargains, long roads, dangerous people, and things standing on the horizon that might be perfectly ordinary if you could ever get close enough to see them."
CAPTION: "At the center of it all is a man named Brandon Mack."
CAPTION: "He is heading west."
CAPTION: "For now, that is all you need to know."
CAPTION: "The Last Drop is up ahead."
CAPTION: "And somebody there is about to look up."
CAPTION: "— Jeff Hines"
CAPTION: "Star Splitter Visions"

[DIRECTION]
Stage each page as grounded human behavior inside a lived frontier community. Keep acting natural and conversational: Brandon is calm and practical rather than posed as a hunted fugitive, Eva is active and curious rather than a solemn detective, and Jessie remains task-focused even when amused or concerned. Background people continue working, watching, eating, arguing or helping instead of freezing around the principals. Strange events remain visually ordinary unless the panel plan explicitly calls for the Rider's spatial anomaly; never add visible probability, fate, prophecy or supernatural effects. Caption narration is dry and factual about ordinary things and does not explain the larger mystery.
This is an interior editorial/interstitial comic page, not a cover or dossier. Preserve the grounded Sunforge Outlaw visual world: hard Sunfields light, tactile dust, worn materials, ordinary frontier life, strong silhouettes and no generic cyberpunk.
The supplied lettering is exact production text. If a generation pass cannot render long body copy reliably, preserve the successful artwork with a clean reserved text field and correct the lettering separately rather than changing or shortening the copy.
No spoilers beyond what the supplied editorial text itself implies. Do not visually reveal the next issue's identity mistake, confrontation, culprit, resolution or other first-page surprise.
~~~~

---

## 2. `SUN_S1E01_P21`

- **Issue / position:** Issue 1 — Dust on the Lens, unit 23 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `SUN_S1E01_EDITOR` is approved. Those units come earlier in this file.
- **Latest approved unit before this one (the immediately preceding unit):** `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
- **Character references (latest approved depiction before this unit):**
  - `@sun.brandon` → `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
  - `@sun.thekid` → `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
  - `@sun.thepilot` → `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
- **Same setting (`sunfields`), latest approved:**
  - `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
  - `SUN_S1E01_P01` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p01.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@sun.brandon
@sun.thekid
@sun.thepilot

=== PAGE: SUN_S1E01_P21 ===
Finished full-color portrait comic publication page for Sunforge Outlaw. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested interior story page. Grounded weird-western frontier science fiction under hard Sunfields light: tactile dust, worn leather, oxidized metal, lived-in frontier spaces, natural human acting, dry humor, strong silhouettes, varied sequential composition, and professional integrated lettering. Preserve scripted panel order and exact dialogueInline. For non-cover pages, no promotional, dossier, infographic, generic cyberpunk, or process-diagram framing. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
The Sunfields

[PAGE COMPOSITION]
Architecture: quiet.
Visual priority: The women assess Brandon as a person while he's plainly in the same vehicle; the intimacy lies in ordinary conversation.
Reading flow: Stay within rig with subtle shifting character proximity; bring Brandon into dominant foreground for the final response.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 5.
Panel hierarchy:
Panel 1: supporting, medium. Dashboard three-shot; all three have grounded vehicle positions.
Panel 2: supporting, medium. Eva and Jessie talking, Brandon remains at frame edge.
Panel 3: detail, medium. Eva's question, close but with space for Jessie's short answer.
Panel 4: supporting, medium. Jessie keeps eyes on road as she defines trust.
Panel 5: dominant, large. Layered depth: Brandon foreground, two women behind; final question about where they are going.
Negative space:
- uncluttered windshield and dashboard surfaces; reserve for room for ten dialogue items.
Lettering approach: Keep the women in believable driving positions; no fictitious separate conversation chamber.

[PANEL PLAN]
Panel 1 — MOVING THREE-SHOT from the dashboard area. Jessie says, 'That's the part I don't like.' Eva turns toward her as if hearing agreement; Jessie immediately narrows what she means.
Panel 2 — MEDIUM on Eva and Jessie, Brandon still present at frame edge. Eva points out that Jessie had Brandon's bag ready before the situation escalated. Jessie answers with the three men already outside waiting to 'remember' him.
Panel 3 — TIGHT on Eva refusing the dodge: 'That's not what I asked.' Jessie answers, 'I know.' The argument turns from Brannock to what Jessie thinks of Brandon.
Panel 4 — REVERSE on Jessie, eyes still on the road. Eva says Jessie trusts Brandon. Jessie gives the exact limit of that trust: what she has seen him do. Eva calls the answer careful; Jessie says she does not know him well enough to be careless.
Panel 5 — DEPTH COMPOSITION with Brandon foreground profile and the two women behind him. Brandon finally says he can still hear them. Eva uses that fact instead of apologizing: 'Good. Where are we going?' End on the question.

[DIALOGUE]
Jessie says "It got big fast."
Eva says "Because they wanted it to."
Jessie says "Because they already knew the story."
Eva says "And Brandon fit it."
Jessie says "Close enough was enough for them."
Eva says "You had his bag before Marcus even showed up."
Jessie says "Three men outside were asking if Brannock was armed."
Eva says "You never asked Brandon if he was."
Jessie says "I'd already watched him not draw on a man throwing bottles."
Eva says "Where are we going?"

[DIRECTION]
Stage each page as grounded human behavior inside a lived frontier community. Keep acting natural and conversational: Brandon is calm and practical rather than posed as a hunted fugitive, Eva is active and curious rather than a solemn detective, and Jessie remains task-focused even when amused or concerned. Background people continue working, watching, eating, arguing or helping instead of freezing around the principals. Strange events remain visually ordinary unless the panel plan explicitly calls for the Rider's spatial anomaly; never add visible probability, fate, prophecy or supernatural effects. Caption narration is dry and factual about ordinary things and does not explain the larger mystery.
~~~~

---

## 3. `SUN_S1E01_P22`

- **Issue / position:** Issue 1 — Dust on the Lens, unit 24 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `SUN_S1E01_P21` is approved, along with the 1 earlier unapproved unit in this issue (`SUN_S1E01_EDITOR`). Those units come earlier in this file.
- **Immediately preceding unit:** `SUN_S1E01_P21` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
- **Character references (latest approved depiction before this unit):**
  - `@sun.brandon` → `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
  - `@sun.thekid` → `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
  - `@sun.thepilot` → `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
- **Same setting (`sunfields`), latest approved:**
  - `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
  - `SUN_S1E01_P01` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p01.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@sun.brandon
@sun.thekid
@sun.thepilot

=== PAGE: SUN_S1E01_P22 ===
The accidental trio continues into the Sunfields. Brandon remains himself; the Brannock mistake remains behind them but has already acquired a social life of its own, establishing both the group and the series engine without requiring a conspiracy.
Finished full-color portrait comic publication page for Sunforge Outlaw. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested interior story page. Grounded weird-western frontier science fiction under hard Sunfields light: tactile dust, worn leather, oxidized metal, lived-in frontier spaces, natural human acting, dry humor, strong silhouettes, varied sequential composition, and professional integrated lettering. Preserve scripted panel order and exact dialogueInline. For non-cover pages, no promotional, dossier, infographic, generic cyberpunk, or process-diagram framing. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
The Sunfields

[PAGE COMPOSITION]
Architecture: open.
Visual priority: The new trio is tiny within the Sunfields; the social myth keeps traveling without them.
Reading flow: From physical roadside Sunforge, to notebook and shared interior ease, to a long quiet travel tableau; reveal the small Last Drop retelling only inside the final scripted panel.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 5.
Panel hierarchy:
Panel 1: supporting, large. Ordinary workers use a black Sunforge rib as practical shade; the rig passes by.
Panel 2: detail, medium. Eva writes the two names in cheap notebook, showing her human method of inquiry.
Panel 3: supporting, medium. Trio's mild shared banter inside rig.
Panel 4: quiet, medium. Held unremarkable silence, with two closing captions.
Panel 5: dominant, large. Full-width final distant rig in immense white Sunfields with a SMALL INTERNAL INSET for Last Drop gossip as the existing fifth scripted beat specifies; do not add another panel.
Negative space:
- huge pale end-page sky; reserve for closing captions and inset kept apart.
Lettering approach: The final caption belongs to the little gossip inset. Do not misattribute it to Brandon or make the Sunforge glow.

[PANEL PLAN]
Panel 1 — WIDE SUNFIELDS PANEL. The rig passes a half-buried black Sunforge form being used by two workers to hold up shade cloth. Jessie says, 'Away.' Brandon replies that 'away' is not a place.
Panel 2 — MEDIUM inside the rig. Jessie says, 'It is from back there.' Eva opens a cheap notebook and writes BRANNOCK, then BRANDON MACK beneath it. No physical clue from the Last Drop is present.
Panel 3 — THREE-SHOT. Eva says away is good enough for her. Brandon's 'I was afraid you'd say that' is mild resignation, not rejection; the argument has become ordinary travel conversation.
Panel 4 — QUIET INTERIOR BEAT. The three ride in ordinary shared silence. The first two closing captions sit over the interior beat.
Panel 5 — FINAL WIDE with a SMALL INSET. Main image: the rig is tiny against the Sunfields, three figures traveling together. Inset: back at the Last Drop, two locals retell the hanging to somebody who was not there. The final Brannock caption belongs over the inset.

[DIALOGUE]
Jessie says "Away."
Brandon says "That's not a place."
Jessie says "It is from back there."
CAPTION: "By sundown, Brandon Mack is still a drifter."
CAPTION: "He just isn't traveling alone."
CAPTION: "Back at the Last Drop, Brannock has already started traveling too."

[DIRECTION]
Stage each page as grounded human behavior inside a lived frontier community. Keep acting natural and conversational: Brandon is calm and practical rather than posed as a hunted fugitive, Eva is active and curious rather than a solemn detective, and Jessie remains task-focused even when amused or concerned. Background people continue working, watching, eating, arguing or helping instead of freezing around the principals. Strange events remain visually ordinary unless the panel plan explicitly calls for the Rider's spatial anomaly; never add visible probability, fate, prophecy or supernatural effects. Caption narration is dry and factual about ordinary things and does not explain the larger mystery.
~~~~

---

## 4. `SUN_S1E01_TEASER`

- **Issue / position:** Issue 1 — Dust on the Lens, unit 25 of 25 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `SUN_S1E01_P22` is approved, along with the 2 earlier unapproved units in this issue (`SUN_S1E01_EDITOR`, `SUN_S1E01_P21`). Those units come earlier in this file.
- **Immediately preceding unit:** `SUN_S1E01_P22` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `SUN_S1E01_P20` — `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_p20.png`
- **Blockers and open items:** Size standard for editorial pages not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size.

### Assembled recipe

~~~~text
=== PAGE: SUN_S1E01_TEASER ===
Art-directed closing teaser splash for Sunforge Outlaw Issue 1. Point directly at the next loaded pressure without revealing its resolution.
Finished full-color portrait comic publication page for Sunforge Outlaw. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested interior story page. Grounded weird-western frontier science fiction under hard Sunfields light: tactile dust, worn leather, oxidized metal, lived-in frontier spaces, natural human acting, dry humor, strong silhouettes, varied sequential composition, and professional integrated lettering. Preserve scripted panel order and exact dialogueInline. For non-cover pages, no promotional, dossier, infographic, generic cyberpunk, or process-diagram framing. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
Cinder Basin at sunset from very far away: patchwork camp lights under black half-buried ribs, one empty chair at the edge of a communal table, and the approaching road entering frame. No identifiable characters.

[REGION]
A harsh sunlit frontier of long routes, hard pale ground, glassed patches, dry washes, low ridges, exposed dark structural remnants and sparse settlements. Buildings, vehicles, clothing and tools are improvised, repaired and route-worn. Sunforge remnants may be incorporated into shade, walls, seating or other ordinary structures.

[PANEL PLAN]
SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally.
LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans.

[DIALOGUE]
CAPTION: "One wrong name can be an accident."
CAPTION: "The Last Drop is behind them."
CAPTION: "The road bends south into Cinder Basin."
CAPTION: "A camp there has been waiting a long time for somebody."
CAPTION: "Brandon Mack has never met them."
CAPTION: "They are going to be very glad to see him."
CAPTION: "NEXT: DEAD WEIGHT IN THE BASIN"

[DIRECTION]
Stage each page as grounded human behavior inside a lived frontier community. Keep acting natural and conversational: Brandon is calm and practical rather than posed as a hunted fugitive, Eva is active and curious rather than a solemn detective, and Jessie remains task-focused even when amused or concerned. Background people continue working, watching, eating, arguing or helping instead of freezing around the principals. Strange events remain visually ordinary unless the panel plan explicitly calls for the Rider's spatial anomaly; never add visible probability, fate, prophecy or supernatural effects. Caption narration is dry and factual about ordinary things and does not explain the larger mystery.
This is an interior editorial/interstitial comic page, not a cover or dossier. Preserve the grounded Sunforge Outlaw visual world: hard Sunfields light, tactile dust, worn materials, ordinary frontier life, strong silhouettes and no generic cyberpunk.
The supplied lettering is exact production text. If a generation pass cannot render long body copy reliably, preserve the successful artwork with a clean reserved text field and correct the lettering separately rather than changing or shortening the copy.
No spoilers beyond what the supplied editorial text itself implies. Do not visually reveal the next issue's identity mistake, confrontation, culprit, resolution or other first-page surprise.
~~~~

