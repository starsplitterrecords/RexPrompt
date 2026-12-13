# Sunforge Outlaw: the Sand Rider across the season

- **Date:** 2026-12-02. **Role:** WR. **Status:** proposal only (Option B). Nothing in `data/` or the ledger is changed.
- **Source:** RexPrompt `origin/main` at `228109d7`.
- **Publisher's direction (2026-12-02):** the Sand Rider is a mysterious presence who follows behind the heroes. They travel in a vehicle (Jessie's rig); he rides a horse, face covered, almost spectral. The closer they get to him, the farther away he seems. They meet him eventually, in an issue not yet decided. He is not one of Los Lagartos and does not take part in their scenes. He appears in the background or at the end of issues, seen in the distance as they drive away.
- **Update (publisher, 2026-12-02):** he does not need to appear in Issue 1. His first appearance is a distant sighting in Issue 2, away from the Los Lagartos scenes. **No Issue 1 page is touched.**
- **Concrete edits:** `operations/sunforge/sand-rider-arc.json` (60 edits; record id, file, field, old, new). A dry run applied every edit to a scratch copy and every `old` value matched.

## 1. The finding: the recipes have two figures

The recipes split the publisher's Sand Rider into two characters:

| Id | Name / handle | What the recipes say |
|---|---|---|
| `C_sun_sandrider` | Sand Rider, `@sun.sandrider` | "ordinary Cinder Basin scout and member of the Los Lagartos community; **not the later distant Rider mystery**". Look: "lean weathered ordinary human scout in layered canvas, wrapped face protection, sun goggles and wind-worn travel gear; visually distinct from the later distant Rider". Used only in Issue 2 and on the I2 cover. |
| `C_sun_rider` | The Rider, `@sun.rider` | "later-stage distant figure whose repeated spatial behavior becomes the first element the group cannot comfortably reduce to social manipulation, coincidence or ordinary pursuit". "No confirmed dialogue in early appearances." Look: "single distant mounted or rider-like silhouette ... no visible glow or spectral anatomy". |

`series.json` repeats the split: `characterTrajectories.Rider` is "a later-stage distant figure, separate from the ordinary Sand Rider". The publisher's direction describes `C_sun_rider` and gives him the Sand Rider's name. The goggled Lagartos scout is the part that contradicts the direction.

## 2. Trace

Searched: all Sunforge shelf files (`pages_e01`–`e12`, `covers`, `characters`, `series`, `direction` and the rest); `operations/` (QA, assignments, panel mapping, repairs); the Keeper manifest. There is no separate season plan, issue map or full-script source in the repository. `series.json` (`arcArchitecture`, `mysteryPrinciples`, `characterTrajectories`) is the season plan.

**Issue 1: no reference** to either figure. Per the update, nothing is proposed for I1.

| Issue / unit | What he does now | Fits the direction? |
|---|---|---|
| I2 cover (approved 2026-11-30) | `C_sun_sandrider` in the cast. "Sand Rider occupies a strong secondary silhouette in travel gear"; "Third read: Sand Rider"; "MUST INCLUDE ... Sand Rider as a distinctive secondary figure". The approved art shows him in the middle of the camp: goggles, wrapped face, canvas, horse beside him. | **No.** He is drawn inside the Los Lagartos crowd. |
| I2 P01–P06, P08–P10 (approved) | Not shown. The shared `directionInline` sentence reads "Sand Rider is an ordinary human scout in canvas and goggles, not the later Rider." The art has no goggled scout (contact sheet checked). | Art fits. The note contradicts the direction. |
| I2 P07 (approved; write-back #497) | Replaced by a one-off old vaquero in charro dress who leads a packed horse. The note says "not the Sand Rider; the Sand Rider does not appear on this page." | **Yes.** |
| I2 P11 p4 | "Sand Rider secures his mount just outside firelight." | **No.** He is at the camp. |
| I2 P12 p5 (cast) | "Sand Rider and Brandon both notice the hand near the holster." | **No.** |
| I2 P13 p1 (cast) | "Sand Rider just behind Nico with a coiled bridle." | **No.** |
| I2 P14 (cast) | Summary: "Sand Rider's position" makes the intervention credible. p2: he stands behind Nico with the bridle. p3: "Sand Rider shifts forward". | **No.** |
| I2 P15 (cast) | Summary: he "secures the pistol". p2: he seizes Nico's forearm and says **"Let go."** p3: Nico releases the pistol "into Sand Rider's waiting hand". | **No.** He takes part and speaks. |
| I2 P16 (cast) | p2: he holds the pistol and says **"Gladly."** | **No.** He speaks. |
| I2 P17 (cast) | In the cast list only, with no panel action. | **No.** |
| I2 P18 (cast) | p3: he "keeps pistol beyond Nico's reach among scout's own gear". | **No.** |
| I2 P19, P20, teaser | Not present. P20 p4 is the closing "very wide rearward panel" of the rig leaving, with Raina watching. | This is where the first sighting belongs. |
| I3–I6 | No reference. | Room for distant sightings. |
| I7 teaser (editorial splash, no cast) | "one tiny rider silhouette" on a Long Mile ridge. "There is someone on the ridge. Far enough away to ignore. Close enough to keep seeing." | **Yes.** |
| **I8 "The Farther Rider"** (P03–P22; cover) | The whole issue is his. Eva spots him on a ridge (P03). Walking toward him leaves him "nearly unchanged" (P05–P06). They reach his ridge: no tracks, and he is on a farther ridge (P08–P10). Ordinary explanations are listed (P11). Brandon stops the pursuit (P12). At camp he appears **closer** once nobody pursues (P14). Raina's Red Wash account: she rode toward him for hours and he grew farther away, before the identity operation existed (P15–P17). Do not approach (P18). Night watch (P19). At dawn he stands on the road **behind them**, closer still (P21). Unsolved; coffee (P22). The I8 cover shows one tiny Rider on a ridge. He never speaks. | **Yes.** This is the direction's "the closer they get, the farther away he seems". |
| I9 P18, P20 | Absence is noted: "No Rider either." | Yes. |
| I10 P22 | Raina keeps "the Rider" in her open notebook. | Yes. |
| I12 P22 (final panel) | "far on a remote ridge, an unreadable rider silhouette may or may not be the same Rider seen before". Not in the cast list. | Yes. |
| `series.json` | The rule for the Rider (`mysteryPrinciples`): "attempts to approach increase apparent distance; abandoning pursuit can make the Rider appear nearer". The I5–I8 arc: "backtracking exposes the first appearances of the distant Rider". | Fits. Only the "separate from the ordinary Sand Rider" clause conflicts. |
| Operations | OPS-0076: P07 speaker "is not the Sand Rider" (done, #497). OPS-0078 (queued): "where does the Sand Rider first appear?"; P11 is too soon; P11 p4 and P12–P13 still stage him. QA 2026-11-30: the I2 cover shows the Sand Rider, and the publisher ordered a cover regeneration for trade dress (OPS-0069). | This proposal answers OPS-0078. |
| Keeper | At the time of this proposal, Sunforge Keeper sheets covered Eva, Brandon, Los Lagartos and Jessa only, with no sheet for either rider. (Update 2026-12-13: 28 character sheets ingested in 6ab2764c, including the Rider; the promo-poster sheets are retired.) | His look comes from `characters.json` alone. |

## 3. Where his story is told, and the arc as written

- **The story is told in Issue 8.** I7's teaser sets it up, and I9, I10 and I12 carry it forward.
- **Arc as written:** no sighting in I1–I7 story pages. The I7 teaser shows him on a ridge. In I8 the group learns the rule: pursuit pushes him away, and stopping lets him come nearer. Raina's Red Wash sighting shows he predates the manipulation campaign. In I9 he is absent. In I10 he stays open in Raina's notebook. I12 ends on a possible distant sighting.
- **The meeting is not in Issues 1–12.** `series.json` leaves Issues 13–16 as development territory (OPS-0019, publisher). The I8 rule already points to how a meeting can happen: when the group stops pursuing him. I12's closing panel is the handoff. **Proposal:** place the meeting in the I13–I16 development. The publisher decides the issue. Nothing is drafted for it here.

**Contradictions with the direction:**
1. He is a Lagartos scout in I2 (P11–P18 and the cover), staged inside their scene.
2. He speaks before the meeting ("Let go." and "Gladly.").
3. He is physically present and close: he holds a bridle and takes a pistol.
4. His look (goggles, scout gear) is the opposite of spectral, and the cover makes him a featured Lagartos figure.
5. The direction has him follow them all season, but the recipes show no sighting before the I7 teaser.

## 4. Proposed changes (smallest set)

### A. Merge the two figures (required)
Option **M2** (recommended, fewest edits) keeps record id `C_sun_rider`, which I8 already uses on 15 pages and its cover:
- `name` "The Rider" → "Sand Rider"; `handle` `@sun.rider` → `@sun.sandrider`.
- New `role`, `voice` ("Does not speak before the meeting.") and `visual` (wording in section 5).
- Delete `C_sun_sandrider`. Once B–E are applied, nothing references it.
- Rewrite `series.json` `characterTrajectories.Rider` without the "separate from the ordinary Sand Rider" clause.

Option M1 is the reverse: keep `C_sun_sandrider`, rewrite it, and swap the id on 16 I8 records. Same result, more edits.

In-story wording stays as it is. The characters call him "the Rider" or "a rider". Nobody uses the name "Sand Rider" in dialogue before the meeting.

### B–C. Remove him from the Los Lagartos scenes (I2 P11–P18, unapproved)
The camp's own old vaquero from approved P07 takes over the Sand Rider's staging. He already leads a packed horse (which explains the coiled bridle) and already "reads Nico's temper", so taking Nico's pistol pays that off. **No dialogue is added or rewritten.** "Let go." (P15) and "Gladly." (P16) keep their exact wording; only the speaker changes to "Old Vaquero", the label P07 already uses.
- P11 p4: "Sand Rider secures his mount just outside firelight" → "The old vaquero unsaddles his weary horse just outside firelight, watching Nico too."
- P12 p5, P13 p1, P14 summary and p2–p3, P15 summary and p2–p3, P16 p2, P18 p3: replace the Sand Rider with the old vaquero (exact text in the JSON).
- P12–P18 cast lists: drop `C_sun_sandrider`. The vaquero falls under `C_sun_lagartos`.
- `directionInline` sentence on P11–P18: replace with a vaquero continuity note (his look from P07) plus "The Sand Rider does not appear in the camp." P19 gets "The Sand Rider does not appear on this page."
- Alternative if the publisher prefers: Mateo takes the pistol instead. He already reaches for Nico's elbow (P14) and pulls him back (P15). The vaquero is recommended because he is set up on P07.

### D. First appearance: I2 P20, closing panel (unapproved)
Panel 4, the very wide rearward panel as the rig leaves with Raina watching, gets one sentence: "Far beyond Raina and well outside the camp, on the open basin rim, the Sand Rider sits his horse: tiny, still, face covered, half lost in heat haze. Nobody in the rig or the camp looks at him." Also: add `C_sun_rider` to the cast so his look reaches the prompt, add a layout note that he stays tiny, and change the direction note. There is no dialogue and no caption.
- Alternative: put him in panel 1 (the rig moving down the road), where the camp is out of frame, if the publisher wants him in no frame that contains the camp.

### E. I2 cover (recipe)
Drop `C_sun_sandrider` from the cast. Delete the "secondary silhouette" sentence, change the third read to "the competing community factions", and drop him from MUST INCLUDE. The cover keeps its Los Lagartos selling idea. A distant cameo on the cover is not proposed, because a cover reads as association.

### F–G. Later sightings (all unapproved and unproduced)
These are short additions to existing closing panels, plus the cast id. The characters do not notice him, so the I8 discovery stays intact. I8 P03, where Eva is "the first to notice", still reads correctly.
- **Recommended:** I4 P22 p4 (he stands on the road behind the rig as it leaves the relay). I6 P22 p4 (a lone horseman follows far back along the road from the Last Drop). This honors the I5–I8 arc's "backtracking exposes the first appearances".
- **Optional:** I5 P22 p4 (a tiny horseman on a wet rise beyond Bellweather).
- **Not proposed:** I3 P20, whose closing panel already carries the glass-reflection coincidence and should not be diluted. I7, where the teaser already carries him. I9, where his absence is the point.
- **Consistency:** add `C_sun_rider` to I12 P22's cast; its final panel already shows him. I7 teaser and I8 need no edits under M2.

The resulting cadence: I2 end → I4 end → (I5 end) → I6 end → I7 teaser → I8 his issue → I9 absent → I12 end → meeting in I13–I16.

## 5. Look: current vs. direction, and the proposed wording

The current look has goggles, a wrapped face, layered canvas and an "ordinary scout" read. The goggles and scout gear make him read as human and practical. The direction calls for a face that is never visible and an almost spectral quality. The series rules still forbid glow or supernatural anatomy (`direction.json`, `mysteryPrinciples`). Proposed `visual` for the merged entry. The assembler reads `visualAnchor || visual`, and Sunforge entries use `visual`, so the field name stays the same:

> lone horseman on a pale dust-colored horse, always seen at a distance; face fully covered by a dust-colored wrap under a low hat brim, long layered canvas duster; heat haze and blowing dust soften his edges so he reads almost spectral, yet he stays a physical rider with no glow, transparency or supernatural anatomy, and his face is never visible

The proposal drops the goggles. If the publisher wants to keep them, add "dark goggles" after "low hat brim".

## 6. Production impact

| Unit | Status | Art change? |
|---|---|---|
| I1, all 25 units | approved | **None.** Out of scope per the update. |
| I2 P01–P10 | approved | **None.** No sighting is placed on an approved page. Optional (group B0): replace the stale scout sentence in their `directionInline` with "The Sand Rider does not appear on this page." This is text only; the art already matches. |
| I2 P07 | approved | None. It already has the vaquero. |
| I2 cover | approved 2026-11-30 | **Conflicts:** the art shows the goggled scout inside the camp. The publisher already ordered a regeneration (OPS-0069, trade dress), so there is no extra cost **if group E is applied before that regeneration.** |
| I2 P11–P20 | not yet produced (IMG sweep: SUN I2 12/23 produced = cover, editor, P01–P10) | Recipe changes only, before first production. |
| I4, I5, I6, I12 pages | not produced | Recipe changes only. |

There is no option that changes approved pages, because the update removes the I1 sightings and the I2 sighting sits on unapproved P20.

## 7. Publisher decisions
1. Merge the two figures as one Sand Rider (M2 recommended).
2. The pistol beat goes to the old vaquero (recommended) or to Mateo.
3. I2 sighting in P20 panel 4 (recommended) or panel 1.
4. Later sightings: I4 and I6 (recommended), I5 (optional).
5. Look: the section 5 wording, with or without goggles.
6. The meeting: which issue in I13–I16 (OPS-0019).
7. Apply the text-only note change to approved I2 P01–P10: yes or no.

Once approved, WR compiles the selected groups from the JSON, reassembles I2, I4–I6 and I12 plus the I2 cover, and confirms no source material was lost.
