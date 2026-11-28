# Image-system work orders — Rex Fleet — Issue 3

Prepared 2026-11-28 by PROD (Lane D). Sources: RexPrompt `main` at `231283a` and StarSplitterVisions `main` at `16c6770` (released canon, read only).

**These orders give no creative approval.** A generated image becomes production state only after the publisher approves it and it is registered in `production/drafts/manifest.json`. Work through the units in the listed order. Do not start a unit until the one before it is approved, because an approved later page does not move the frontier past an earlier gap.

## Output specification

- **Master size:** produce **2400×3840 px, 5:8 portrait, sRGB PNG**, whatever size earlier drafts were. Most earlier approved drafts in this series are below master size (`node tools/master_status.cjs`).
- Covers and editorial or teaser pages also use 2400×3840 for now. The publisher has not yet set their own standard (OPS-0028).

## Reference set for every unit in this file

**Keeper references** (`production/references/reference-keeper-manifest.json`). Inspect each one and use it wherever its subject appears:
- character: unnamed character sheet (the Keeper record gives no name; inspect it to see who it shows) — `production/references/rex-fleet/keeper/character/a8939324-00ab-48a6-9671-b087fe026b23.png`
- setting: Thunderbreak bridge — `production/references/rex-fleet/keeper/setting/thunderbreak-bridge.png`
- setting: Auric bazaar — `production/references/rex-fleet/keeper/setting/auric-bazaar.png`
- character: Jex Marrin — Acting and Pose Study — `production/references/rex-fleet/keeper/character/jex-marrin-acting-and-pose-study.png`

**Released canon** (StarSplitterVisions `sites/visions/public`, paths shown relative to `public`):
- `/images/pages/rex-fleet/issue-01/page-002.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-003.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-004.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-005.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-006.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-007.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-008.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-009.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-010.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-011.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-012.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-013.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-014.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-015.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-016.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-017.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-018.jpg` (released I1 story page; identity, faction/world design, page language)
- `/images/pages/rex-fleet/issue-01/page-019.jpg` (released I1 story page; identity, faction/world design, page language)

- Reference pack `production/references/rex-fleet/visual-reference-pack.json`: released I1 story pages 2–19 control identity, world design, palette and page language. Page-language order: page-002, page-004, page-007, page-010, page-014, page-018.

- Not style authority: `/images/pages/rex-fleet/issue-01/page-001.jpg`, all covers, editorial and credits pages, promotional and character-label graphics.

- For each recurring released character, inspect and pick the released I1 page that clearly shows them. Do not map characters to pages from IDs.

**Character reference tags** (`@handle`) in each recipe name registered characters. For each tag, every unit below lists the most recent approved draft that shows that character, which gives the current story state. Released canon still controls established identity.

## Units in production order

| # | Unit | Position in issue | Assembled | Latest approved unit before it | Blockers and open items |
|---|---|---|---|---|---|
| 1 | `RF_I03_P28` | 31 of 35 (Issue 3) | yes | `RF_I03_P27` | none |
| 2 | `RF_I03_P29` | 32 of 35 (Issue 3) | yes | `RF_I03_P27` | none |
| 3 | `RF_I03_P30` | 33 of 35 (Issue 3) | yes | `RF_I03_P27` | none |
| 4 | `RF_I03_EDITOR_ENDMATTER` | 34 of 35 (Issue 3) | yes | `RF_I03_P27` | size standard open (OPS-0028) |
| 5 | `RF_I03_EDITOR_CLOSE` | 35 of 35 (Issue 3) | yes | `RF_I03_P27` | size standard open (OPS-0028) |

---

## 1. `RF_I03_P28`

- **Issue / position:** Issue 3, unit 31 of 35 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** none. This unit is the current frontier: every unit before it is approved.
- **Latest approved unit before this one (the immediately preceding unit):** `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
- **Character references (latest approved depiction before this unit):**
  - `@starsplit.naomi.sol` → `RF_I03_P24` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p24.png`
  - `@starsplit.abby.saville` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.tessa.banks` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.richard.secundo` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.halev` → `RF_I03_P23` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p23.png`
  - `@starsplit.sera.dain` → `RF_I03_P19` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p19.png`
  - `@starsplit.ella.venn` → `RF_I03_P25` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p25.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@starsplit.naomi.sol
@starsplit.abby.saville
@starsplit.tessa.banks
@starsplit.richard.secundo
@starsplit.halev
@starsplit.sera.dain
@starsplit.ella.venn

=== PAGE: RF_I03_P28 ===
Auric survives with ongoing housing, warmth, ship-repair and medical shortages; Shard civilian defenders have helped, while Fleet tribunal formally removes Venn.
Finished full-color portrait comic publication page for Rex Fleet. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, Rex Fleet cover pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested editorial or interior story page. Prestige political space opera with lived-in human-scale acting, clear sequential storytelling, varied page composition, and professional integrated lettering. Use released Rex Fleet Issue 1 as strict visual canon and approved prior-issue production as current continuity where it extends released canon. Preserve established character identity, faction design, ships, locations, causal action, and exact scripted dialogue. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
INT./EXT. AURIC BAZAAR — AFTERMATH

[PAGE COMPOSITION]
Architecture: grid.
Visual priority: Use balanced, clear procedural images to show the actual choices and results: Auric survives with ongoing housing, warmth, ship-repair and medical shortages; Shard civilian defenders have helped, while Fleet tribunal formally removes Venn.
Reading flow: Follow the clear numbered steps, with geography and cause-and-effect taking priority over spectacle.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Panel hierarchy:
Panel 1: supporting, medium. upper-left clean procedural beat
Panel 2: supporting, medium. upper-right clean procedural beat
Panel 3: supporting, medium. middle-left clean procedural beat
Panel 4: supporting, medium. middle-right clean procedural beat
Panel 5: supporting, medium. lower-left clean procedural beat
Lettering approach: Keep generous balloon headroom through the whole page; do not trim any scripted line or squeeze words into thin action slices.
Lettering reserve: Top edges of dialogue-bearing panels, especially above the focal action

[PANEL PLAN]
Incompatible ships hold amid debris.
Locals and refugees carry wounded together.
Dain and Halev reopen shared shelter.
Abby watches Tess remain at the clinic.
Venn hears the guilty finding as testimony spreads behind her.

[DIALOGUE]
Sera says "The damaged ring is holding pressure. We've got people sealing the smaller breaches."
Halev says "How many families can stay in the heated sections tonight?"
Sera says "Enough to keep moving people out of the exposed rooms. We'll need more space tomorrow."
Naomi says "The transports got through because Abby's ships took the first hits."
Abby says "Tess, can you leave the clinic now?"
Tess says "Not while we've still got patients coming in."
Richard says "The Tal Corvus records have been copied beyond Auric. They can't quietly erase them now."
Kerr says "The tribunal's finding is removal from command. The order is effective immediately."
Venn says "Then the Admiralty can put my reasons beside its decision."

[DIRECTION]
Do not stage the aftermath as a victory tableau. Each faction has lost something: Venn command, Abby unity, Tess family certainty, Auric infrastructure. The meaningful success is that civilians and evidence survived.
Do not present the coalition as a clean military victory or make the ring perfectly repaired. The tribunal finding is formally distinct from Venn's earlier temporary suspension. The survivors still lack enough heated space.
Partial relief is real but not a cure. Maintain ring damage, crowding and dwindling heating capacity rather than resetting Auric to pristine luxury.
~~~~

---

## 2. `RF_I03_P29`

- **Issue / position:** Issue 3, unit 32 of 35 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `RF_I03_P28` is approved. Those units come earlier in this file.
- **Immediately preceding unit:** `RF_I03_P28` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
- **Character references (latest approved depiction before this unit):**
  - `@starsplit.naomi.sol` → `RF_I03_P24` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p24.png`
  - `@starsplit.halev` → `RF_I03_P23` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p23.png`
  - `@starsplit.sera.dain` → `RF_I03_P19` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p19.png`
  - `@starsplit.abby.saville` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.tessa.banks` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.richard.secundo` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.jex.marrin` → `RF_I03_P21` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p21.png`
- **Same setting (`RF_Auric_Civic_Core`), latest approved:**
  - `RF_I03_P23` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p23.png`
  - `RF_I03_P18` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p18.png`
  - `RF_I03_P14` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p14.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@starsplit.naomi.sol
@starsplit.halev
@starsplit.sera.dain
@starsplit.abby.saville
@starsplit.tessa.banks
@starsplit.richard.secundo
@starsplit.jex.marrin

=== PAGE: RF_I03_P29 ===
Halev and Auric adopt voluntary civilian residency and defense with independently consenting Shard captains, without ceding permanent control to Fleet. Jex faces Tali's unknown fate and future responsibility for the raiding-and-protection cycle.
Finished full-color portrait comic publication page for Rex Fleet. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, Rex Fleet cover pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested editorial or interior story page. Prestige political space opera with lived-in human-scale acting, clear sequential storytelling, varied page composition, and professional integrated lettering. Use released Rex Fleet Issue 1 as strict visual canon and approved prior-issue production as current continuity where it extends released canon. Preserve established character identity, faction design, ships, locations, causal action, and exact scripted dialogue. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
INT. AURIC CIVIC CHAMBER / JEX'S OFFICE

[PAGE COMPOSITION]
Architecture: asymmetric.
Visual priority: Panel 4 carries the major visual beat — The principals assent to mutual civilian defense — while the remaining panels keep their individual causal functions.
Reading flow: Panels 1–3 lead into the large turn at 4; panels 5–5 register its result without changing story order.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 4.
Panel hierarchy:
Panel 1: supporting, medium. upper-left lead-in, remaining ahead of the focal beat in reader order
Panel 2: supporting, medium. upper-right continuation, remaining ahead of the focal beat in reader order
Panel 3: detail, small. left-center short frame, remaining ahead of the focal beat in reader order
Panel 4: dominant, large. large right-center anchor; preserve depth and the causal focus
Panel 5: quiet, medium. lower-right reaction, after the focal beat in reader order
Negative space:
- quiet area at upper edge of main panel; reserve for legible existing scripted lettering without masking faces, props, or essential geometry.
Lettering approach: Keep generous balloon headroom through the whole page; do not trim any scripted line or squeeze words into thin action slices.
Lettering reserve: Top edges of dialogue-bearing panels, especially above the focal action

[PANEL PLAN]
A mixed public chamber reconvenes.
Dain enters the shelter guarantee.
Halev strikes permanent Fleet authority.
The principals assent to mutual civilian defense.
Jex receives TALI STATUS UNKNOWN.

[DIALOGUE]
Sera says "Shelter can't stop at tonight. People need permission to live here, not just wait for another departure."
Halev says "We'll offer residency to the Tal Corvus families who want it. Auric will have to fund the housing and repairs."
Naomi says "Our defense agreement can't give Fleet permanent authority over Auric. We just saw what their orders cost us."
Abby says "And no Shard captain can claim a family because they once lived under our protection."
Richard says "Witnesses who came here seeking safety stay under Auric's protection. No forced return."
Tess says "What do we do when another attack comes?"
Naomi says "Auric calls the escorts and the captains who agreed to defend civilians. We respond together, with Auric in charge of its own station."
Jex says "Tali's safehouse is empty. The channel is still dead."
Halev says "Do you know if she got out?"
Jex says "No. And I won't call her dead because a signal went missing."

[DIRECTION]
The compact should emerge as a list of limits and obligations rather than a triumphant constitution. Jex's Tali alert should intrude at the end, making the new public order coexist with a private unresolved cost.
This is the FIRST creation of the civilian-defense compact in Issue 3, not a pact already established before P01. Make terms specific, non-magical and voluntary. No premature certainty about Tali.
Do not resolve the deeper cycle: Shard scarcity motivates raids, raids increase Verge demand for Fleet protection, Fleet patrols can deepen Shard exclusion. Stolen supplies feed Shard families as well as harming their original recipients; Jex may eventually reveal the full accounting.
Halev leads Auric and chairs the wider Verge council; the compact does not automatically bind all Verge communities or all independent Shard captains.
~~~~

---

## 3. `RF_I03_P30`

- **Issue / position:** Issue 3, unit 33 of 35 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `RF_I03_P29` is approved, along with the 1 earlier unapproved unit in this issue (`RF_I03_P28`). Those units come earlier in this file.
- **Immediately preceding unit:** `RF_I03_P29` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
- **Character references (latest approved depiction before this unit):**
  - `@starsplit.ella.venn` → `RF_I03_P25` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p25.png`
  - `@starsplit.naomi.sol` → `RF_I03_P24` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p24.png`
- **Blockers and open items:** none

### Assembled recipe

~~~~text
@starsplit.ella.venn
@starsplit.naomi.sol

=== PAGE: RF_I03_P30 ===
Venn leaves under Fleet disciplinary orders while Naomi reports Auric's fragile self-governing compact. Venn remains a believer shaped by the BHA, proto-Fleet and Core service traditions, even as she confronts their unseen human costs.
Finished full-color portrait comic publication page for Rex Fleet. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, Rex Fleet cover pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested editorial or interior story page. Prestige political space opera with lived-in human-scale acting, clear sequential storytelling, varied page composition, and professional integrated lettering. Use released Rex Fleet Issue 1 as strict visual canon and approved prior-issue production as current continuity where it extends released canon. Preserve established character identity, faction design, ships, locations, causal action, and exact scripted dialogue. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
INT. FLEET DETENTION TRANSIT / AURIC OBSERVATION GLASS

[REGION]
The Core

[PAGE COMPOSITION]
Architecture: open.
Visual priority: Two incompatible but protective ship views give the story its final emotional separation.
Reading flow: Panels 1–4 build toward a wide final panel 5; leave its payoff until the foot of the page.
Preserve authored story order: 1 -> 2 -> 3 -> 4 -> 5.
Primary focal panel: 5.
Panel hierarchy:
Panel 1: supporting, medium. upper-left lead-in, remaining ahead of the focal beat in reader order
Panel 2: supporting, medium. upper-right continuation, remaining ahead of the focal beat in reader order
Panel 3: supporting, medium. left-center short frame, remaining ahead of the focal beat in reader order
Panel 4: detail, small. right-center turning step, remaining ahead of the focal beat in reader order
Panel 5: dominant, large. open-gutter broad bottom landscape; preserve depth and the causal focus
Negative space:
- clear upper margin immediately above final main panel; reserve for legible existing scripted lettering without masking faces, props, or essential geometry.
Lettering approach: Keep generous balloon headroom through the whole page; do not trim any scripted line or squeeze words into thin action slices.
Lettering reserve: Top edges of dialogue-bearing panels, especially above the focal action

[PANEL PLAN]
Venn sits in a spare detention-transit compartment without insignia; Naomi stands near Auric observation glass.
Their permitted call begins with the still-precarious residency vote, not a triumphal report.
The subject turns from the agreement to Naomi's anger at Venn's absence and Venn's guilty relief at being sent away; hold faces rather than inserting more screens.
Venn can promise neither command nor immediate return. Their last lines acknowledge the unresolved distance.
End on their two separate views of incompatible ships guarding the same shelter lights.

[DIALOGUE]
Naomi says "Auric approved residency. Some of those families may still be sleeping in the freight hall next month."
Venn says "Halev told me he couldn't offer them permanent rooms."
Naomi says "He can't. But they voted to stop treating the families as temporary cargo."
Venn says "And Fleet jurisdiction?"
Naomi says "None permanently. Abby's captains can help, but Auric decides when."
Venn says "The Admiralty will have questions about the compact."
Naomi says "I know. I was angry when you left. I was angrier when I started wondering if you were glad to go."
Venn says "Some mornings I was relieved to get one clear order. That didn't make your problems go away."
Naomi says "You could have told me that."
Venn says "I should have. I'm being sent away without Thunderbreak, but I'll keep looking for a way back."
Naomi says "Then come back with something Auric can actually use."
Venn says "I'll try. I won't promise more than that."

[DIRECTION]
Keep Venn's detention visible throughout the call: no insignia, restricted compartment, permitted connection. Naomi's invitation is affectionate but not absolution; the final image of incompatible ships guarding the same shelter should carry the larger promise.
No smug epigrams about unofficial things, no implied restoration of Venn's authority, and no instant resolution of their personal disagreement. The closing emotional beat is a concrete intention to try returning under changed circumstances.
Venn must not become an anti-Fleet ideological hero. Both she and Dominion are sincere, yet both habitually count Verge/Fleet victims without equally registering Shard families receiving redirected supplies.
~~~~

---

## 4. `RF_I03_EDITOR_ENDMATTER`

- **Issue / position:** Issue 3, unit 34 of 35 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `RF_I03_P30` is approved, along with the 2 earlier unapproved units in this issue (`RF_I03_P28`, `RF_I03_P29`). Those units come earlier in this file.
- **Immediately preceding unit:** `RF_I03_P30` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
- **Character references (latest approved depiction before this unit):**
  - `@starsplit.halev` → `RF_I03_P23` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p23.png`
  - `@starsplit.richard.secundo` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.paul.secundo` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.naomi.sol` → `RF_I03_P24` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p24.png`
  - `@starsplit.abby.saville` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.tessa.banks` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.billie.rusk` → `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
  - `@starsplit.ella.venn` → `RF_I03_P25` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p25.png`
  - `@starsplit.jex.marrin` → `RF_I03_P21` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p21.png`
- **Same unit type (EDITOR_ENDMATTER) in earlier issues, approved:**
  - `RF_I02_EDITOR_ENDMATTER` — `production/drafts/rex-fleet/rex-fleet-i02/rf_i02_editor_endmatter.png`
- **Blockers and open items:** Size standard for editorial pages not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size.

### Assembled recipe

~~~~text
=== PAGE: RF_I03_EDITOR_ENDMATTER ===
Issue 3 end matter reflects on the issue's character-led conflict and frontier consequences, adds a brief world note, and points readers to Rex Fleet #4.
Finished full-color portrait comic publication page for Rex Fleet. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, Rex Fleet cover pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested editorial or interior story page. Prestige political space opera with lived-in human-scale acting, clear sequential storytelling, varied page composition, and professional integrated lettering. Use released Rex Fleet Issue 1 as strict visual canon and approved prior-issue production as current continuity where it extends released canon. Preserve established character identity, faction design, ships, locations, causal action, and exact scripted dialogue. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
STAR SPLITTER VISIONS EDITORIAL PAGE — REX FLEET ISSUE 3

[REGION]
Editorial / non-diegetic

[CHARACTERS]
Governor Chris Halev — @starsplit.halev — Identity: Middle-aged man with short dark hair, a lean tired face, and work-worn hands. — Wardrobe: Practical tan-brown Verge long coat over muted-green utility layers suited to a civil administrator who works on the docks. — Performance: Exercises authority in practical proximity to workers, cargo, manifests, and failing infrastructure.
Dr. Richard Secundo — @starsplit.richard.secundo — Identity: Adult man from Tal Corvus with the composed, attentive presence of an experienced civilian physician. — Wardrobe: Worn pale Tal Corvus field coat repaired with dark-red utility stitching, a portable diagnostic wrap, and a smoke-marked medical satchel. — Performance: Tired hands remain precise under pressure; his medical work is physical, attentive, and centered on the patient. — Relationship: Richard is Paul Secundo's father.
Paul Secundo — @starsplit.paul.secundo — Identity: 19-year-old adult man and refugee, with an observant, weathered young face and a healing injury supported by a practical brace. — Wardrobe: Repaired practical engineering layers in Shard civilian colors, tool loops and a battered repair slate; adult proportions, no childlike styling. — Performance: Bright and observant beneath visible fear; handles the repair slate as a working apprentice rather than an officer. — Relationship: Paul Secundo is Richard's 19-year-old son.
Captain Naomi Sol — @starsplit.naomi.sol — Identity: Lean woman with dark hair pulled into a functional braid, a visible brow scar, and an intent, weathered face. — Wardrobe: Patched tan-and-muted-green Verge escort gear with clear faction markings. — Performance: Alert, blunt, and physically at home in the cramped, lived-in cockpit of her smaller working ship. — Continuity: Veteran Verge pilot whose damaged-corridor knowledge comes from repeated real crossings; empirical technique can complement formal Core physics without overriding measured physical law.
Abby Saville — @starsplit.abby.saville — Identity: Tall, athletic Black woman with dark brown skin, long tight braids pulled back cleanly, and a focused, watchful face. — Wardrobe: Structured Shard command coat built from weathered pale gray-white industrial layers, with narrow bright-red seams and insignia over dark fitted armor. — Performance: Commands through stillness, economical movement, and direct eye contact. — Relationship: Tessa Banks is Abby's sister. Their loyalty carries affection, frustration, shared history, and mutual accountability.
Tessa Banks — @starsplit.tessa.banks — Identity: Compact adult white woman with short-to-medium silver-gray curls and an alert, intelligent face. — Wardrobe: Pale Shard flight coat maintained through visible repairs and careful stitching, layered over compact functional armor with narrow red markings. — Performance: Observes before speaking; dry judgment lands through small expressions and economical movement. — Relationship: Abby Saville is Tessa's sister. Their conflict carries affection, frustration, shared history, and mutual accountability.
Billie Rusk — @starsplit.billie.rusk — Identity: Lean adult white woman with vivid red hair worn loose and rough, a sharp expressive face, and restless physical energy. — Wardrobe: Asymmetrical battered pale-gray Shard raider coat with broad bright-red panels over close-fitting industrial black flight layers. — Performance: Quick expressions, fearless proximity, and restless movement make every exchange feel like a challenge.
Commodore Ella Venn — @starsplit.ella.venn — Identity: Late-middle-aged woman with an angular, composed face and dark hair strongly streaked with silver, secured in a low command bun. — Wardrobe: Tailored deep-navy Fleet dress uniform with a high collar, restrained gold piping, star insignia, and small service ribbons. — Performance: Steady posture, small hand tension, and tired attentive eyes convey restrained authority. — Continuity: Fleet Academy-trained in standard reciprocal-field navigation; she understands operational inversion limits but defers to specialists on unexplained phenomena.; Reach and Resolve is practical command doctrine about maintaining viable communities and reconnecting separated ones, not memorial ritual.
Jex Marrin — @starsplit.jex.marrin — Identity: Older white-haired Verge broker with a short rough beard, a creased face, and the relaxed stance of someone always pricing the room. — Wardrobe: Practical weathered Verge travel cloak with stitched pockets and route seals. Anomaly-glass beads sewn into the cloak create subtle optical distortion. A fresh bandage wraps one rib beneath the layers. — Performance: Operational and quick-handed; his sardonic wit lands while he works routes, manifests, and arbitration slates. — Continuity: Route knowledge is practical: timing windows, shear markers, anchor behavior, traffic intelligence, and local observations. Avoid mystical navigation or secret-knowledge ritual.

[PANEL PLAN]
A genuine end-matter editorial page, distinct from the existing full-page next-issue teaser. Keep the approved STAR SPLITTER VISIONS / REX FLEET masthead treatment consistent with the other issue pages; identify this as ISSUE 3.
Build the main editorial around the people named in the letter, with a restrained, story-specific painted vignette: recognizable protagonists in a lived-in frontier location, expressing the issue's central choice through gaze, distance, and action. Avoid a generic head collage or a scene copied from the next issue's cover.
Use a clean editorial grid on cool white and pale blue-gray, dark navy serif body text, clear sans-serif section heads, generous line spacing, and restrained gold, green, or red accents. Preserve clear reading order and leave no empty panel-shaped spaces.
Add a compact WORLD NOTE box that makes the setting human and concrete. In a lower rail, feature NEXT REX FLEET with the approved Issue 4 cover artwork from RF_I04_COVER as a small inset, reproduced faithfully; label it ISSUE 4 and COMING SOON. Do not invent cover art, extra slogans, or plot beyond the supplied copy.
Keep the page composed for a 5:8 portrait page. Do not duplicate the character-head strip, use a yellow cast, or turn the editorial into a story splash. Only scripted masthead, issue identifiers, headings and copy may be readable.

[DIALOGUE]
CAPTION: "FROM THE EDITOR"
CAPTION: "A HOME IS NOT A BERTH"
CAPTION: "Auric’s crisis has no clean villain and no easy room to spare. A returning family wants its apartment back; refugees need warmth tonight. Halev has to govern people whose claims are real, while Naomi insists that a temporary berth cannot become a permanent answer."
CAPTION: "Richard and Paul put names and testimony to the choices that left Tal Corvus families without heat or medicine. Abby risks her standing to protect civilians; Billie and Tess discover how far fear can carry a trusted friend. And as Venn faces judgment, the people she rescued are still living with the consequences. When does a rescue become a promise—and who gets to keep it?"
CAPTION: "A NOTE FROM THE FRONTIER"
CAPTION: "The fast Green Corridor brings more than ships. It accelerates migration, trade, and pressure on housing, so Auric’s old shortage becomes a frontier-wide argument about who belongs."
CAPTION: "NEXT REX FLEET"
DISPLAY: "ISSUE 4"
CAPTION: "The next evacuation window is open. Families are ready to run, but every escort has a different idea of what protection should cost."
CAPTION: "COMING SOON"

[DIRECTION]
This is a non-diegetic editorial end-matter page. Preserve every supplied line exactly and prioritize legibility over spectacle.
Use only the approved upcoming cover artwork RF_I04_COVER if that image asset is available in the project. Never fabricate or redraw its cover. Existing dedicated teaser pages remain unchanged.
~~~~

---

## 5. `RF_I03_EDITOR_CLOSE`

- **Issue / position:** Issue 3, unit 35 of 35 in the compiled recipe order, which matches `production/book-manifests.json`.
- **Sequence gate:** start only after `RF_I03_EDITOR_ENDMATTER` is approved, along with the 3 earlier unapproved units in this issue (`RF_I03_P28`, `RF_I03_P29`, `RF_I03_P30`). Those units come earlier in this file.
- **Immediately preceding unit:** `RF_I03_EDITOR_ENDMATTER` is not approved yet. Once its draft is approved and registered, inspect it as the main continuity reference.
- **Latest approved unit before this one:** `RF_I03_P27` — `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_p27.png`
- **Same unit type (EDITOR_CLOSE) in earlier issues, approved:**
  - `RF_I01_EDITOR_CLOSE` — `production/drafts/rex-fleet/rex-fleet-i01/rf_i01_editor_close.png`
  - `RF_I02_EDITOR_CLOSE` — `production/drafts/rex-fleet/rex-fleet-i02/rf_i02_editor_close.png`
- **Blockers and open items:** Size standard for editorial pages not yet defined (OPS-0028, publisher). Produce at the 2400×3840 master size.

### Assembled recipe

~~~~text
=== PAGE: RF_I03_EDITOR_CLOSE ===
Closing teaser propels the reader from Auric's fragile compact to a pre-dawn civilian evacuation on Tal Corvus where every faction knows the route.
Finished full-color portrait comic publication page for Rex Fleet. Follow the exact selected recipe. If the selected unit is the issue cover, render a finished comic-book cover using its cover-production directions, Rex Fleet cover pixel-reference gate, and exact DISPLAY lettering. Otherwise render the requested editorial or interior story page. Prestige political space opera with lived-in human-scale acting, clear sequential storytelling, varied page composition, and professional integrated lettering. Use released Rex Fleet Issue 1 as strict visual canon and approved prior-issue production as current continuity where it extends released canon. Preserve established character identity, faction design, ships, locations, causal action, and exact scripted dialogue. Fictional production. Use creative modern panel layouts that highlight the important scene details.

[SETTING]
TAL CORVUS — PRE-DAWN EVACUATION ROUTE — VIOLET HAZE

[REGION]
The Shards / contested corridor

[PANEL PLAN]
Single full-page teaser splash. Families move in a thin line through jagged Tal Corvus terrain toward distant boarding lights under violet pre-dawn haze.
Far above or beyond the route, restrained Fleet and Shard silhouettes make clear that multiple armed parties can see the same corridor. Thunderbreak may appear only as a distant recognizable silhouette approaching, not yet intervening.
Keep the civilians visually dominant. Their exposed movement through a known route is the danger.
Leave the upper sky open for the teaser typography; the last two hook lines should land over the exposed route.

[DIALOGUE]
CAPTION: "NEXT ISSUE"
CAPTION: "Before dawn on Tal Corvus, families start moving."
CAPTION: "They have one route out."
CAPTION: "One narrow window."
CAPTION: "And this time, it isn’t a secret."
CAPTION: "The Fleet knows where they’re going."
CAPTION: "The Verge knows."
CAPTION: "The Shards know."
CAPTION: "So does everybody who would rather they stayed trapped."
CAPTION: "Thunderbreak's crew has defied the Admiralty."
CAPTION: "Ella Venn has been removed from command."
CAPTION: "And the civilians have already started boarding."
CAPTION: "NEXT: REX FLEET #4"
CAPTION: "THE ROAD IS OPEN."
CAPTION: "SO IS THE FIRING LINE."

[DIRECTION]
This is a non-diegetic closing teaser. Preserve exact wording. Show the exposed civilian movement and the fact that armed factions can see it; do not reveal how the evacuation unfolds or who helps whom.
Continuity guard: tribunal has removed Venn from command by RF_I03_P28 and Deka has crossed the Auric boundary under her own authority at RF_I03_P25. Do not present tribunal as still undecided or Venn as restored to command.
~~~~

