# Sunforge Outlaw Issue 1 — release-candidate evaluation (QA)

- **Book:** `sunforge-outlaw::sunforge-outlaw-s1-e01` ("Issue 1 — Dust on the Lens"), 25 units: cover, editor page, P01–P22, teaser. Order from `production/book-manifests.json`. This would be the series' first release.
- **Images:** `production/drafts/manifest.json` → `production/drafts/sunforge-outlaw/sunforge-outlaw-s1-e01/sun_s1e01_*.png`. All 25 are `approved-production-draft`. COVER and P01–P20 are dated 2026-11-09. EDITOR, P21, P22 and TEASER are dated 2026-11-30.
- **Recipes:** `node tools/assemble_recipes.cjs` (the real `index.html` assembler), with REQ `{"issues":{"sunforge-outlaw::sunforge-outlaw-s1-e01":[all 25 units]},"seriesCharacters":["sunforge-outlaw"]}`. All 25 assembled without error. `tools/test_prompt_assembly.cjs` passes on this revision.
- **Source revision:** `origin/main` at `fd0effeb`.
- **References:**
  - Keeper: `production/references/reference-keeper-manifest.json` has four Sunforge character sheets (Eva, Brandon, Jessa, Los Lagartos) and two setting sheets.
  - Character canon text: `data/shows/sunforge-outlaw-s1/characters.json`.
  - Cover authority named by the recipe: StarSplitterVisions `sites/visions/public/images/covers/sunforge-outlaw-issue-01.png`, read from the local checkouts at `16c6770` and `b35d7d8` (identical file, SHA-256 `151f6864…`).
- **Standards:**
  - `docs/standards/source/comic-production-continuity.md`: Post-Generation Audit, Defect Classification, Issue-Level Review, False-Pass Prevention.
  - `docs/standards/source/comic-issue-production-mastering.md`.
  - `production/approval-policy.json` → `masterPolicy`.
- **Role boundary:** QA gives notes only. The publisher makes every creative call. No production data, images or ledger entries were changed.
- **Machine-readable companion:** `operations/qa/2026-11-30-sunforge-outlaw-i01.json` (slot map, grades, technical measurements, write-back list).

## 1. Verdict

**Blocked.** Not release-ready.

Most of the art is strong and on-model, and the story reads well from P01 to P07 and from P11 to P15. The book still cannot ship as assembled, for three reasons:

1. **Six interior slots hold the wrong page.**
   - `P08` is a byte-identical copy of `P09` (same SHA-256 `eff80bd3…`).
   - `P16`–`P20` hold the art for the scenes two recipe slots later:

     | Slot | Scene it shows |
     |---|---|
     | P16 | P17 |
     | P17 | P18 |
     | P18 | P20 |
     | P19 | an earlier render of P21 |
     | P20 | an earlier render of P22 |

   - Three scripted scenes have no art at all:
     - P08: the rumour spreads, plus Jessie's doorway reveal.
     - P16: the town turns on Marcus ("This is my yard." / "I live here too.").
     - P19: the escape ("Why is Eva on the rig?").
   - A reader sees the P21 conversation and the P22 ending twice. The first ending is at sunset, then the second goes back to daylight.
2. **P01's first caption names the hero "KAEL MACK".** The recipe says "BRANDON MACK IS A DRIFTER." This is the line that introduces the protagonist. "Kael Mack" is the name printed on the Brandon Keeper sheet (see §4).
3. **On P10, Jessie is drawn as a different woman** in all six of her panels: long red braids, a cowboy hat and a red neckerchief. Everywhere else she has a black messy bun, goggles and a pale shirt. P09 also drifts, with no goggles and a dark leather jacket.

| Grade | Count | Units |
|---|---|---|
| Blocker | 8 | P01, P08, P10, P16, P17, P18, P19, P20 |
| Local defect | 10 | COVER (publisher decision), P02, P03, P04, P05, P07, P09, P11, P14, P21 |
| Acceptable variance | 4 | P06, P13, P15, P22 |
| Pass | 3 | EDITOR, P12, TEASER |

### Defect counts by kind

| Kind | Count | Where |
|---|---|---|
| Structural: wrong art in slot | 6 units | P08 (duplicate of P09), P16, P17, P18, P19, P20 (shifted) |
| Structural: scenes with no art | 3 | P08, P16, P19 |
| Structural: scenes shown twice | 3 | P09 (twice, identical file), P21 (P19 + P21), P22 (P20 + P22) |
| Character identity (blocker) | 1 | Jessie, P10 |
| Character drift (local) | 3 | Jessie costume P09; Brandon loses his hat from P11 to the end; Marcus swaps leather apron for plate armour in the P16/P17 files |
| Lettering art defects: wrong text that is not a write-back | 7 | P01 name; P04 duplicated "Brannock." + order; P05 word order; P11 split balloon order; P14 "burned"→"drove"; P21 panel 4 order; P18-file tail |
| Lettering: publisher spelling decision | 1 | P03 "O'LEARY" vs canon "O'Learly" |
| Lettering differences that are write-back candidates | 13 units, about 45 lines | §5 |
| Cover authority conflict | 1 | COVER (§2) |
| Technical | 5 kinds | No ICC on 25/25; P01–P20 enlarged about 2.34×; blurred bands on 19 pages and side pillars on P17; four page sizes; one duplicate hash (§6) |

### Systemic finding: the art follows the panel plan, not the dialogue

On nearly every page the approved art letters the lines quoted in `[PANEL PLAN]` ("Bah. Leave it alone…", "We?" / "Yes.", "No, sir.", "No. I just don't know you.", "Good enough for me."). The `[DIALOGUE]` block, which is shorter and reworded, is not what was lettered. The dialogue blocks look as if they were revised after the art was drawn, and the art was never relettered.

OPS-0050 (P21) is the clearest case, but the same pattern runs through P01, P02, P06, P07, P09, P10, P13, P14, P15, P22 and the shifted P17/P18/P20/P22 scenes. The publisher needs one decision for the issue: **does the lettered art govern, so the dialogue is written back, or does the dialogue govern, so pages are relettered?** In most places the art text is coherent and fits the panel plan, so a write-back is the cheaper path. §5 lists the candidates.

### First causal defects, in repair order

1. **Slot mapping, P08 and P16–P20** (inventory and persistence). Find out how the P17/P18/P20/P21/P22 art came to be stored under P16–P20, and whether real P08, P16 and P19 art exists anywhere. If it does not, those three scenes need new pages. Do not fix this by relabelling files without the publisher's decision on the two alternate renders now in P19 and P20.
2. **P01 caption name.** A lettering-only repair.
3. **P10 Jessie.** Redraw her in this page's six panels from the P02/P11 model. The rest of the page (Eva, Brandon, street) is sound.

## 2. Per-unit notes

Severity: **B** = blocker, **L** = local defect, **V** = acceptable variance. Panels are numbered in reading order. "Plan" means the recipe's `[PANEL PLAN]` and "dialogue" means its `[DIALOGUE]`.

### 1 — SUN_S1E01_COVER — Local defect (publisher decision)
- **Reader test:** strong. Brandon, in a dusty duster and hat, walks through a crowded frontier town. Jessie (goggles, bun) is at the rig, hooded Eva holds a book, and a Sunforge arch rises behind. It reads as an outlaw cover without showing him as a criminal.
- **Recipe conflict:** the cover recipe says the existing Visions cover `sunforge-outlaw-issue-01.png` is the mandatory trade-dress authority: "Do not regenerate, reinterpret, or replace it". The approved draft is a different image with different trade dress:
  - Visions cover: a gritty bar-fight scene, "ISSUE 01 / STAR SPLITTER / $4.99 US" sidebar, sepia "SUNFORGE / OUTLAW", tagline "NOT ALL POWER IS MEANT TO BE CONTROLLED." and "WAKE THE FORGE. CHANGE THE WORLD."
  - Approved draft: a blue-sky street scene, distressed white "SUNFORGE" with the sun in the O, orange "OUTLAW", a boxed "STARSPLITTER VISIONS" star mark and "#1".
- **Decision needed:** if the approved draft is the new line anchor, the cover recipe's authority line is a write-back candidate, and the public Visions preview would change at release.
- Lettering: "SUNFORGE", "OUTLAW", "#1" and "STARSPLITTER VISIONS" are clean, with no stray text. The recipe has no DISPLAY lines to check against.
- Characters match the interior and the Keeper sheets. This cover is a good secondary reference for the trio.

### 2 — SUN_S1E01_EDITOR — Pass
- All 18 captions are exact and in order, including the curly apostrophe in "day’s", "— Jeff Hines" and "Star Splitter Visions". The heading, body, bold hook lines and signature are typeset as editorial copy.
- The art supports the copy without spoilers: Sunforge arches, a distant settlement and the rig on the road.
- **V:** a double space in "horizon that  might" (body line 3 of that paragraph). It is invisible at reading size.

### 3 — SUN_S1E01_P01 — Blocker
- **Reader test:** clear. The rig crosses the Sunfields, there is a two-shot in the cab, the town comes into view and the road sign arrives. Panel 1 has the Sunforge rib with two travellers in its shade, as written.
- **B — panel 1 caption:** "KAEL MACK IS A DRIFTER." The recipe has "BRANDON MACK IS A DRIFTER." This is the first time the reader meets the protagonist's name. The Brandon Keeper sheet is labelled "KAEL MACK" and its source file is `SF_Character_Kael (1).png`, which is the likely leak.
- Other lines exact: "Not because anybody ran him out of anywhere. He just tends to keep moving.", "Last Drop.", "Looks promising.", "It has water."
- **Write-back candidate:** an added Brandon line in panel 4, "That's what I meant." The plan's panel 3 says "Brandon's reply can come from off-panel", but the dialogue has no such line. The tail runs off-panel toward the passenger side.
- Sign "LAST DROP / WATER / SHADE / ROOMS" is exact to the plan.

### 4 — SUN_S1E01_P02 — Local defect (write-back)
- **Reader test:** clear arrival at the Last Drop, the bag left behind, the ten-minute exchange and the walk to the saloon.
- Exact: both captions, "Food. Water. Ten minutes.", "You timing me?", "I'm timing the sun.", "I'll try not to offend it.", "Leave the bag.", "Why?", "Because then you'll come back for it.", "Ten minutes."
- **L / write-back:** "You're assuming a lot." is rendered as "That's a little presumptuous." The plan calls it "the presumptuous remark".
- **Write-back:** added Jessie "Brandon." and Brandon "What?" (plan panel 3 quotes 'What?'). These also set up P03, where the patron hears "Brandon".
- **V:** the page uses 11 panels against 6 in the plan, and the beat order is preserved.

### 5 — SUN_S1E01_P03 — Local defect (spelling decision)
- **Reader test:** clear. A bored Eva at the bar, the patron hears the name, Brandon in the doorway, Eva notices the patron.
- **L — caption 1:** "EVA O'LEARY IS SIXTEEN." The recipe and `characters.json` spell her name "O'LEARLY" / "O'Learly". The Keeper sheet is lettered "EVA O'LEARY". The publisher must say which spelling is canon. If it is "O'Leary", this is a data write-back, not an art defect.
- Exact: "She has spent most of the summer…", "If I wipe this spot again, I think it becomes a religious practice.", "Then charge admission.", "To this?", "People pay for worse." Tails are correct.
- **V:** added off-panel "Brandon." in panel 3, as the plan intends. There is invented humorous signage ("HONEST PRICES / MOST OF THE TIME", "GOOD PEOPLE / COLD DRINKS / A BRIGHTER TOMORROW / MAYBE"). The tone fits, but the panel plan did not ask for it.

### 6 — SUN_S1E01_P04 — Local defect
- **Reader test:** the misidentification lands. The captions do their work and Eva has stopped wiping.
- **L:** "You're Brannock." is rendered as "Brannock." (panel 1, which matches the plan's quote). It is then repeated as a second "Brannock." in panel 2. That second balloon is an art duplicate.
- **L — bottom row order:** "Don't smile at me." (patron, left) reads before "I'm sorry. You've got the wrong man." (Brandon, centre). That puts the reply ahead of the apology it answers. The recipe order is apology → "Don't smile at me." → "I wasn't."
- Exact: the four captions, "I wasn't.", and the two Brandon-Mack captions. Tails are correct.
- **V:** the plan's panel 3 (Brandon checking the empty doorway) has no line. The final captions sit on a Brandon close-up rather than on the room.

### 7 — SUN_S1E01_P05 — Local defect
- **L:** "I don't think you know me." is rendered as "I think you don't know me."
- Exact: "You think I don't remember you?", "Same damn face.", "That does seem to be the problem.", "Do you know him?", "I was hoping you did."
- **V:**
  - The impact inset is merged into panel 1. The patron still holds a bottle while the thrown one shatters.
  - The "fold him chest-down across a table" restraint reads as a shove.
  - Eva has not moved "several steps closer".

### 8 — SUN_S1E01_P06 — Acceptable variance (write-back)
- Exact: "Could I get some water, please?", "You buying anything with it?", "If you have food.", "Water or explanation?", "Water, please." Tails are correct.
- **Write-back:** "I don't have the explanation." is rendered as "Good, because I don't have the explanation.", and Brandon's "That worked out." is added. The plan says "Brandon's 'That worked out' closes the page".
- **V:** the plan has Brandon removing his gloves. He wears them throughout.

### 9 — SUN_S1E01_P07 — Local defect (write-back)
- **Reader test:** clear and funny. The lunch deflection works.
- Exact: "He knew your face.", "He knew a face. Mine happened to be standing there.", "You're not curious?", "Like what kind of problems?"
- **Write-back / L:**
  - "I've got enough problems I understand already. I don't need to go looking for new ones." is rendered as "I've got enough problems I already understand, I don't much care about ones I don't."
  - "I wanted lunch." is rendered as "I meant I wanted lunch."
  - Added lines: "Bah. Leave it alone. I didn't mean anything by that.", "You absolutely did.", "That's not what you meant.", "It's what I mean now." The plan quotes the first two and calls for "the final three lines".

### 10 — SUN_S1E01_P08 — Blocker
- **B:** the file is byte-identical to `sun_s1e01_p09.png` (SHA-256 `eff80bd3…`). It shows the P09 scene: Jessie at the door, "We?". None of P08's 10 lines appear: the gossip about grey hair, Rusk, "That's healthy", the back door, "committed to lunch".
- The issue's theme beat, a rumour forming in several versions at once, is missing. The reader then sees the P09 page twice in a row.

### 11 — SUN_S1E01_P09 — Local defect
- **Reader test:** clear. Jessie arrives with the bag, "We?", Eva volunteers.
- **L — Jessie drift:** no goggles, and a dark leather jacket over a dark top. On P01/P02 the same afternoon she wears a pale high-collared shirt with brass goggles. Her hair and face stay close to the model.
- Exact: "And me?", "I haven't decided whether you're helping.", "I am.", "You answered that awfully fast."
- **Write-back** (plan version):
  - "It's too hot here for you. I'm leaving. You can come with me." is split into "It's too hot here for you. We're leaving." and "Fine. I'm leaving. You can come with me."
  - "There doesn't have to be a we." is rendered as "There isn't a we."
  - Added: "We?", "Yes.", "That's different.", "Not from where I'm standing."

### 12 — SUN_S1E01_P10 — Blocker
- **B — Jessie identity:** in all six of her panels she is a different woman, with long auburn braids, a brown cowboy hat, a red neckerchief and a leather coat. A reader will take her for a new character. Eva and Brandon are on-model, and Brandon still has his hat.
- **Write-back** (plan version):
  - Added: "What happened to ten minutes?", "You used them.", "That's a careful answer.", "I can hear both of you.", "We know."
  - "I trust what I've seen. I don't know the rest of him yet." is rendered as "I believe what I've seen him do." and "I don't know him well enough for a careless one."
- Exact: "You had his bag before he agreed to go.", "There were three men outside deciding whether they remembered him.", "You believe him."
- Note for P21: this page already contains the "careful answer" / "can hear both of you" exchange (see §3).

### 13 — SUN_S1E01_P11 — Local defect
- Jessie is back on-model (bun, goggles, pale shirt). The page-turn image of the boots is strong.
- **L — Brandon's hat:** from this page on Brandon is bareheaded (P11–P22, and in the shifted files). He wore his hat on P01–P10 and never takes it off on the page.
- **L — lettering is a third version** that matches neither the dialogue nor the plan:
  - Dialogue: "What's back there?" / "I don't know yet. I want a closer look."
  - Plan: "No", "One minute.", "That phrase is losing value."
  - Art: "Come on now. There's no time for looking for trouble.", "I'm not.", "I just wonder what that…" / "…noise is.", "What is it?", "I don't know.", "Brandon.", "I'm just taking a look.", "That's how it starts."
  - The art version is coherent, so it is a write-back candidate if the publisher accepts it.
- **L — panel 3 order:** Eva's "What is it?" sits above Brandon's continuation "…noise is.", so it interrupts his split sentence before it finishes.
- SFX "KNOCK" and "CREAK" are fine.

### 14 — SUN_S1E01_P12 — Pass
- All 6 items exact: 2 captions and 4 lines. Tails are correct.
- Hanging, barrel and knife beats are all present. Marcus is introduced clearly: bald, heavy beard, leather vest and apron.
- **V:** "LAST DROP SALOON" painted on the back wall.

### 15 — SUN_S1E01_P13 — Acceptable variance
- Exact: "Still giving orders.", "I'm trying to get him down.", "Same as Brannock. Walk in and decide what's right.", "I don't know Brannock.", "Brandon—water.", "Here. Slow.", "Easy, Tomas. Don't talk yet.", "You really expect me to believe you don't remember me?"
- **Write-back:** added Marcus "No." (the plan quotes it). "Stay out of the way." is rendered as "Then stay out of the way."
- **V — panel 5:** Marcus's question sits top-right and slightly higher than Brandon's answer at left, so the order is ambiguous. Either reading works.

### 16 — SUN_S1E01_P14 — Local defect
- **L:** "You burned my brother out of this place." is rendered as "You drove my brother out of this place." That weakens the specific accusation.
- **L / write-back:** "I'm trying to keep Tomas breathing." is rendered as "I'm helping Tomas."
- **Write-back (recommended):** "I'm staying with Tomas." is rendered as "No, sir." The plan quotes 'No, sir.', and P15 opens with "You don't get to tell me no.", which only follows from "No, sir."
- Exact: "I'm talking to you.", "I heard you.", "I've never been here before.", "Look me in the face and say that.", "Get up."

### 17 — SUN_S1E01_P15 — Acceptable variance
- Strong action page. The local's hand near the holster is present, and the panels show Brandon choosing Tomas.
- **Write-back:** "I just don't know you." is rendered as "No. I just don't know you." (quoted in the plan). The other 7 lines are exact.

### 18 — SUN_S1E01_P16 — Blocker
- **B:** the art is the **P17** scene: the rig arrives, "Brandon." / "He's breathing.", "Good. Get in.", "Give me a minute." / "No. Now.", "He really likes that minute." / "I've noticed.", "Tomas, are you all right with them?" / "Yeah. Go.", "You're not walking out of here." None of P16's 10 lines appear. The local woman, the cloth, "This is my yard." and "I live here too." are missing.
- **L (inside this file):** Marcus wears plate shoulder armour, gauntlets and a studded harness, where P12–P15 show a leather apron. It is the same continuous scene.
- If this file is reassigned to P17, its lettering follows the P17 plan. The P17 dialogue would need a write-back ("Get in." → "Good. Get in.", "I need to make sure Tomas is covered." → "Give me a minute.", "Then ask him now." → "No. Now.", plus the "minute" exchange).

### 19 — SUN_S1E01_P17 — Blocker
- **B:** the art is the **P18** scene ("I am." / "Who the hell are you?" / "Brandon Mack."…). It is good against the P18 recipe: all 7 P18 lines are exact, plus the plan-quoted "Brandon." and "I'm coming.", with correct tails.
- **L:** Marcus is in armour, as in the P16 file. Dark side pillars about 103 px wide sit on both edges (§6).

### 20 — SUN_S1E01_P18 — Blocker
- **B:** the art is the **P20** scene: on the road, memory insets, "Not that fast." Its lettering follows the P20 plan, not the P20 dialogue:
  - "Brannock." / "Of course." / "I did." / "That explains the name." / "So he filled in the rest." / "Him first. Then everybody else." / "People have done worse with less." / "Not that fast."
  - The dialogue has "The first name was Brannock.", "So that's where the name came from.", "…and he did the rest.", "He filled in what he expected.", "Then everybody else helped.", "People have built worse stories out of less.", "Not in ten minutes."
- **L:** in panel 3, Eva's off-panel "He heard Brannock." is tailed toward Jessie in the memory image.

### 21 — SUN_S1E01_P19 — Blocker
- **B:** the art is an earlier render of the **P21** conversation, in the plan version: "That's the part I don't like.", "Thank you.", "I'm not agreeing with you. I'm agreeing that it was fast.", "You had his bag ready before it got that far.", "That's not what I asked." / "I know.", "You trust him." / "I trust what I've seen him do." / "That's careful." / "I don't know him well enough to be careless.", "I can still hear both of you.", "Good. Where are we going?"
- None of P19's lines appear ("Shut the door.", "Why is Eva on the rig?", "I packed.", "Could you stop the rig?"…).

### 22 — SUN_S1E01_P20 — Blocker
- **B:** the art is an earlier render of **P22** with the same lettering as the P22 file. Its final wide is at sunset, which suits "By sundown" better than the P22 file's daylight wide. The publisher may prefer this panel.
- None of P20's lines appear in this slot. P20's scene is in the P18 file.

### 23 — SUN_S1E01_P21 — Local defect (OPS-0050)
- **Which version the approved art follows: the panel actions (the earlier draft), not the dialogue.**
  - **Matches the plan:**
    - Panel 1: "That's the part I don't like." / "How fast they decided."
    - Panel 2: "You had his bag ready before it started." / "Three men were already outside waiting to remember him."
    - Panel 3: "That's not what I asked." / "I know."
    - Panel 4: "You trust him." / "I trust what I've seen him do." / "That's a careful answer." / "I don't know him well enough to be careless."
    - Panel 5: Brandon's "I can still hear you." / "Good. Where are we going?"
  - **Dialogue lines absent:** 9 of 10. "It got big fast.", "Because they wanted it to.", "Because they already knew the story.", "And Brandon fit it.", "Close enough was enough for them.", "You had his bag before Marcus even showed up.", "Three men outside were asking if Brannock was armed.", "You never asked Brandon if he was.", "I'd already watched him not draw on a man throwing bottles."
  - Only "Where are we going?" survives, inside "Good. Where are we going?". Brandon speaks on the page (plan: yes; dialogue: no).
- **Write-back text if the art governs**, in reading order:
  - Jessie "That's the part I don't like."
  - Jessie "How fast they decided."
  - Eva "You had his bag ready before it started."
  - Jessie "Three men were already outside waiting to remember him."
  - Eva "That's not what I asked."
  - Jessie "I know."
  - Eva "You trust him."
  - Jessie "I trust what I've seen him do."
  - Eva "That's a careful answer."
  - Jessie "I don't know him well enough to be careless."
  - Brandon "I can still hear you."
  - Eva "Good. Where are we going?"
- **L — panel 4 order:** Jessie's "I trust what I've seen him do." sits top-left, ahead of Eva's "You trust him.", so the answer reads before the question. The tails are correct.
- **Story caution for the publisher:** the art version repeats P10's exchange almost word for word ("That's a careful answer.", "…well enough for a careless one / to be careless", "I can hear both of you" / "I can still hear you"). The newer dialogue looks written to avoid that repeat, because it moves the talk to Marcus and the bottle-thrower. Writing the art text back makes the repeat canon. Relettering P21 to the dialogue is feasible, since the panels are generic cab three-shots, but Brandon's panel 5 line would have to go.
- Characters are on-model. This is a native 1024×1536 render.

### 24 — SUN_S1E01_P22 — Acceptable variance (write-back)
- Exact: "Away.", "That's not a place.", "It is from back there." and the three captions. The notebook reads "BRANNOCK ↓ BRANDON MACK", the shade-cloth workers use the black Sunforge form, and the inset shows two locals retelling the story.
- **Write-back:** added Eva "Good enough for me." and Brandon "I was afraid you'd say that." (the plan's panel 3).
- **V:** both panel-1 balloons are tailed to the rig, which is too distant to show who speaks.

### 25 — SUN_S1E01_TEASER — Pass
- All 7 captions are exact, including "NEXT: DEAD WEIGHT IN THE BASIN".
- The art shows a Sunforge-arch camp at sunset. It supports "a camp there has been waiting" without revealing it. No invented text.

## 3. Issue-level review

- **Inventory:** all 25 manifest units exist, are approved and decode. The book-manifest order matches the recipe order. **The art inside slots P08 and P16–P20 does not match the order** (§1). As assembled, the reader gets:

  P07 → (P09) → P09 → P10 → … → P15 → (P17) → (P18) → (P20) → (P21 alt) → (P22 alt) → P21 → P22 → teaser

  That means a repeated page, a missing rumour beat, a missing town turn, a missing escape, and the closing conversation and ending told twice.
- **Character consistency:**
  - Brandon's face, hair, duster and scarf hold across all 25 units. His hat disappears from P11 on.
  - Eva is consistent throughout: hood, brown hair, wrist wraps.
  - Jessie is consistent except P09 (costume) and P10 (a different person).
  - Scarred patron and bartender are consistent on P03–P06, and the patron again in the P18-file memory inset.
  - Marcus is consistent on P12–P15 and then armoured in the P16/P17 files.
  - Tomas is consistent.
- **Continuity:**
  - Signs: the Last Drop chalkboard text changes between P03 ("HONEST PRICES / MOST OF THE TIME"), P04 ("SAME TRAVELERS / DIFFERENT STORIES") and P05/P06 (plain). This is V.
  - Time of day: the P20-file ending is at sunset, then P21/P22 return to midday. This is caused by the duplication.
  - Props: the satchel carries correctly (left in the rig on P02, carried by Jessie on P09, slung on Brandon from P10). So do the cup, flask, rope and notebook.
- **Lettering overall:** about 45 balloons differ from `[DIALOGUE]`. Most match `[PANEL PLAN]` quotes and read well. Genuine art defects are few: the P01 name, the P04 duplicate and order, P05 word order, P11 order, P14 "drove", P21 order and the P18-file tail. The only wrong-speaker tail found is in the P18 file (panel 3); all other tails point at the right speaker.
- **Editorial pages:** the editor page and teaser are exact and well set. The cover conflicts with its own recipe's authority line (publisher decision). The issue has no credits, rights or fiction-notice page. If release needs one, it is outside these units.
- **Visual language:** P01–P20 share a painted, high-detail look. P11–P16 shift to a cleaner, brighter line. EDITOR, P21, P22 and TEASER (2026-11-30) are softer and more photographic, and Eva and Jessie read slightly younger there. This is acceptable, but a reader will notice the change between P20 and P21.

## 4. Candidate Keeper references (canon looks established by this issue)

Existing Keeper sheets for Brandon, Eva and Jessie match the issue's on-model pages well. Each sheet has a **pre-rename name printed in its pixels**: "KAEL MACK", "JESSA PETRESCU" and "EVA O'LEARY". The P01 "KAEL" caption, and probably the P03 "O'LEARY" spelling, came from that text. A name-clean crop, or a fresh sheet from the pages below, would remove the risk.

| Character | Best page (panel) | What it shows | Also good |
|---|---|---|---|
| Brandon Mack | P04 (panel 1 full figure in doorway; bottom-right close-up) | Hat, duster, scarf, stubble, long black hair | P03 last panel (face); P12 panel 2 (bareheaded close-up, if hatless becomes canon) |
| Jessie Petrescu | P02 (panels 2, 4, 6, 9) | Black messy bun, brass goggles, pale high-collared shirt, leather harness | P01 panel 2; P11 panel 4; P22 panel 2 |
| Eva O'Learly / O'Leary | P03 (panel 1, and close-up in the last row) | Charcoal hood, brown hair, freckles, wrist wraps | P06 panel 5; P21 panel 3 |
| Scarred patron | P04 (panel 2 close-up) | Scar on his left cheek, grey-flecked beard, heavy coat, hat | P03 bottom-middle |
| Bartender | P03 (panel 1) | Grey hair and beard, leather apron, rolled sleeves | P06 panel 4 |
| Marcus Kovacs | P15 (panel 1 full figure); P14 (panel 1) | Bald, heavy dark beard, leather vest and apron, bracers | not the P16/P17 armoured look |
| Tomas | P14 (panel 2) | Curly dark hair, beard, pale work shirt, rope-burned neck | P13 panel 5 |
| Jessie's rig | P01 (panel 1); P22 (panel 1) | Boxy armoured off-roader with roof rack | P18-file panel 1 |
| The Last Drop (exterior) | P02 (panel 1) | Saloon front, trough, shade cloth, arch on skyline | — |

Do not use P09 or P10 for Jessie, or the P16/P17 files for Marcus.

## 5. Write-back candidates (dialogue → match the art) vs art defects

**Write-back candidates.** The art text is coherent, usually quoted by the plan, and a lettering repair would be the costlier path. Publisher decides.

| Unit | Recipe dialogue | Approved art |
|---|---|---|
| P01 | (none) | + Brandon "That's what I meant." |
| P02 | "You're assuming a lot." | "That's a little presumptuous."; + "Brandon." / "What?" |
| P03 | "O'LEARLY" | "O'LEARY" (only if the publisher adopts that spelling) |
| P06 | "I don't have the explanation." | "Good, because I don't have the explanation."; + "That worked out." |
| P07 | long Brandon line; "I wanted lunch." | rewritten long line; "I meant I wanted lunch."; + "Bah. Leave it alone. I didn't mean anything by that.", "You absolutely did.", "That's not what you meant.", "It's what I mean now." |
| P09 | 2 lines | the 7 plan lines in §2/11 |
| P10 | "I trust what I've seen. I don't know the rest of him yet." | "I believe what I've seen him do." / "I don't know him well enough for a careless one."; + 5 plan lines |
| P11 | 2 lines | the 9-balloon art version (§2/13) |
| P13 | "Stay out of the way." | "Then stay out of the way."; + Marcus "No." |
| P14 | "I'm staying with Tomas." | "No, sir." (recommended: P15 depends on it); "I'm helping Tomas." |
| P15 | "I just don't know you." | "No. I just don't know you." |
| P21 | 10 lines (OPS-0050) | 12 lines (§2/23) |
| P22 | (none) | + "Good enough for me." / "I was afraid you'd say that." |
| P17, P18, P20 scenes (in the P16, P17, P18 files) | as recipe | plan versions (§2/18, 19, 20); P18 already matches apart from the two additions |
| COVER | Visions cover is authority | approved new cover (authority line) |

**Art defects** (lettering or image repair, not write-back):
- **P01:** "KAEL" → "BRANDON". Blocker.
- **P04:** remove the duplicate "Brannock."; reorder the bottom row.
- **P05:** "I don't think you know me."
- **P11:** fix the split-balloon order.
- **P14:** "burned".
- **P21:** swap the order of the panel 4 balloons.
- **P18-file panel 3:** fix the tail.
- **P10:** redraw Jessie.
- **P09:** Jessie's goggles and shirt.
- **P11 onward:** Brandon's hat. Publisher may instead accept him as hatless from P11.
- **P16/P17 files:** Marcus's costume.

## 6. Technical

Command: `python3 tools/qa_technical_checks.py sunforge-outlaw::sunforge-outlaw-s1-e01 --json …`, plus my own measurements:

- **Decode:** 25/25. No truncation. No near-blank pages.
- **Colour:** **no embedded ICC profile on any of the 25** (all untagged RGB PNG).
- **Sizes:**

  | Size | Units | Shape |
  |---|---|---|
  | 2400×3840 | P01–P20 | 5:8 |
  | 1024×1536 | EDITOR, P21, P22, TEASER | 2:3 |
  | 1800×2700 | COVER | 2:3 |

  The book mixes 5:8 and 2:3 pages, so the PDF needs a fit or trim rule.
- **Enlargement:** P01–P20 are plain enlargements of about 1024×1536 art (about 2.34×), not native renders. This uses the resampling-residual test from the Azure report. RMS luma residual at f = 2.34 is 1.72–2.11 and at f = 1.2 is 0.58–0.61. A control (P21, Lanczos-enlarged to 2400 wide) gives 1.63 and 0.63. Native P21 at f = 1.2 gives 4.78. Under `masterPolicy` these are `enhanced-derivative` at best, never `native`.
- **Artificial bands:**
  - P01–P16 and P18–P20 have **blurred smear bands** at the top and bottom. Measured as rows with mean horizontal gradient < 1.5: 120–280 px each. They are visible as soft out-of-focus strips above and below the page border, so a reader will see them.
  - P17 instead has **dark side pillars** about 103 px wide.
  - The master standard forbids added margins. For a draft-based release these are at least a visible local defect on 20 pages.
- **Duplicate:** P08 = P09, SHA-256 `eff80bd31fba…`.
- **Not done:** no PDF was built or checked, and there was no print or calibrated-display proof.

## 7. Limitations

- **Reader test not fully blind.** For P01–P04 I read the recipe before the image. For later pages I usually viewed the image first. An independent cold read is still worth doing once the slot problem is fixed.
- **Reading resolution:**
  - Every unit was read as a 600 px preview and as two half-page crops at 1100 px wide. For 1024 px units that is a slight enlargement.
  - P01 bands and caption were confirmed on full-resolution strips.
  - There is no OCR in this environment, so all lettering was read by eye. Tails were judged at half-page view.
  - The shifted P19 and P20 files were checked at preview size only.
- **History:** the clone is shallow, so I could not see when `pages_e01.json` dialogue diverged from the panel plans, or how the P17–P22 art came to be stored under P16–P20. My conclusion that the dialogue was revised after the art is inferred from the plan quotes matching the art.
- **Canon:** no released Sunforge interior pages exist to compare with. Character canon is this issue plus the Keeper sheets and `characters.json`. The Visions cover was read from local checkouts, not a fresh fetch.
- **Ledger:** no `ops_ledger` start or review was run, per instructions. COS owns the ledger and OPS-0050.
- **Repairs:** QA does not repair. Suggested owners:
  - Image system / persistence: the slot investigation and missing P08/P16/P19 art, P10 Jessie, the hat and Marcus decisions, bands and enlargement at mastering.
  - Lettering correction: the art defects in §5.
  - WR/CAN recipe write-back: the §5 candidates once the publisher picks which version governs, including the cover authority line and the Eva surname.
  - Keeper: name-clean reference sheets.
