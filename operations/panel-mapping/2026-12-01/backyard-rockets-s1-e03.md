# Panel-to-dialogue mapping proposal: Backyard Rockets — Issue 3 — Public Sky (`backyard-rockets::backyard-rockets-s1-e03`)

1. **Scope:** all 19 story pages (PS_A01–A03 scenes plus DOC_TG03 and DOC_DL03); none has an approved draft. All recommended for `promptPanelMode: "clean"`. CLEAR 50, JUDGMENT 19.
2. **Action changes (10 pages):** A01_SC01, A01_SC03, A01_SC04, A02_SC03, A02_SC04, A02_SC05, A03_SC01, A03_SC02, A03_SC04, A03_SC06. Most remove actions that describe lines the page does not have (a personal question, 'And?', a joke about authority, a needle about twelve hours) or that call a spoken beat silent.
3. **Cast:** no shelf-character gaps. The speaking TECHNICIAN (A02_SC03, A03_SC03), the subordinate and the agronomist are generic extras with no shelf entry.
4. **Released-canon check (Issue 2 as released, pages 24–47):** no contradiction that matters. One watch item: Issue 3 does not say what became of Issue 2's orbital bridge, so 'The satellite is gone' could be misread.
5. **Verified:** applied to a scratch copy of origin/main 355fb52a; `tools/assemble_recipes.cjs` assembled all 22 units without error, every converted page lists each line as `Panel N —`.

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Dialogue is unchanged and governs; action wording is kept except where it contradicts the dialogue, and then it is minimally fixed so it is drawable and names who is present or speaking (the approach approved for Sunforge).

Confidence: CLEAR = the panel action names the speaker/beat (no line carries authored `Panel N` subtext in this issue); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 50, JUDGMENT 19 across 19 units.

Every source panelPlan entry is a string; clean mode needs `{panel, action, dialogueIndices}`, so each string becomes `action` with the wording unchanged except where listed.

Machine-readable: `backyard-rockets-s1-e03.json` (full proposed panelPlan, per-line panel and confidence, cast additions, old/new actions).

## Continuity against released Issue 2

Checked against the released 47-page combined edition on StarSplitterVisions (`sites/visions/public/issues/backyard-rockets/issue-02`; Issue 2 is pages 24–47). The released Issue 2 lettering differs from the rebuilt `BR_S1E02_R2_*` recipes on most pages, so Issue 3 was compared to what the pages actually show.

No contradiction that matters was found. Points checked:

- Handoff: released Issue 2 ends with the orbital bridge online (Esperanza → ridge → bridge → Red Mesa; Coyote Wells read-only), the ridge node taken and traffic moving south without the crew, then "Same town, different priorities." / "So tomorrow we need rules." / "Before another rocket." The Issue 3 opener and its request, limit and consent problem follow on directly.
- Cyrus: in the release he already holds fire until the civilian radius is mapped ("Do not authorize a strike until we have the civilian radius.") and reads Arvin as "the architect". Issue 3's Cyrus, who moves the intercept off Glass Basin and profiles Arvin ("He'll take certainty over distance."), is consistent with that.
- Launch roles: in the release Arvin pulls the launch lever, and Milo is pulled forward ("The person nearest the failure. Today that is Milo."). Issue 3 A03_SC02 deliberately puts Milo at the center checklist position "visibly different from earlier launches", which agrees.
- Rebuilt-only facts: Issue 3 references none of the facts found only in the R2 recipes (the abandoned alignment jig, the interceptor sleeve, the ninety-three-kilometer gap). In the release the crew leaves the drills, not the jig. Nothing in Issue 3 depends on the difference.
- Watch item (not a contradiction): Issue 3 never says what became of Issue 2's orbital bridge. "Satellite's gone" (A03_SC05) and "The satellite is gone." (EDITOR_CLOSE) mean Issue 3's own Public Sky payload, but a reader who has just seen the bridge working may take them to mean the bridge. This is for the publisher to decide; the mapping does not depend on it.

## BR_S1E03_PS_A01_SC01

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1
- Why the action changes: P2 had Arvin adding to the ledger 'silently', but his line ('And then you need more tank...') is spoken there. P4 had Milo ask an unrelated personal question and Arvin answer; the page has no such lines.

- P2 old: Milo adds a fuel-canister symbol to the ledger; Arvin silently adds the structure and tankage that the extra mass would also require.
- P2 new: Milo adds a fuel-canister symbol to the ledger; Arvin adds the structure and tankage that the extra mass would also require.
- P4 old: Quiet beat while they file and fit the new cradle; Milo asks an unrelated personal question and Arvin answers without stopping work.
- P4 new: Quiet beat while Arvin and Milo file and fit the new cradle together, working without talk.

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide pre-dawn work deck: improvised scale, payload crate, upper-stage hardware and handwritten mass ledger spread around Arvin and Milo. | (none) |
| 2 | Milo adds a fuel-canister symbol to the ledger; Arvin adds the structure and tankage that the extra mass would also require. | L0 Milo: "I keep coming back to more fuel." [CLEAR]<br>L1 Arvin: "And then you need more tank to hold it. More structure to hold the tank. It eats itself." [CLEAR] |
| 3 | They remove an overbuilt steel payload cradle and compare it with a lighter trussed replacement assembled from known stock. | L2 Milo: "We take weight out somewhere that isn't helping us." [JUDGMENT: Milo's turn toward taking weight out; P3 is the cradle swap that answers it.] |
| 4 | Quiet beat while Arvin and Milo file and fit the new cradle together, working without talk. | (none) |
| 5 | Final panel: Milo carries the removed bracket toward the scrap pile while the rocket section settles into its narrow payload margin behind him. | (none) |

Flags:

- P1, P4, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A01_SC02

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Establish the Launch-Shop exterior work deck in hard morning sun: maintained tanker/flatbed structure, organized field hardware, a compact antenna frame under assembly, and three transparent route overlays spread across a basin map. | (none) |
| 2 | Lucia stacks the transparencies so the aggressive routes visibly reach more locked communities; her hand traces the added reach while Milo fastens the antenna frame beside the map. | L0 Lucia: "Every minute we sit on this is another minute somebody's waiting on gear that's ready to go." [JUDGMENT: Lucia's case for moving fast; P2 is her tracing the added reach (P4 is the later moral-cost push).] |
| 3 | Arvin flips one overlay back to expose shared wells and draw limits beneath the routes; shared wells and draw limits remain visible beneath the launch routes. | L1 Arvin: "And if we get the draw wrong, we drain a well that's already doing its job." [CLEAR] |
| 4 | Three-shot around the map as Lucia pushes the moral cost of delay and Milo names the need to count both harms; Lucia, Arvin and Milo keep handling the route sheets and antenna hardware throughout the exchange. | L2 Lucia: "Waiting does damage too." [CLEAR]<br>L3 Milo: "Then put both on the sheet." [CLEAR]<br>L4 Arvin: "Waiting time next to draw risk." [JUDGMENT: Arvin's answer; he is in the P4 three-shot.] |
| 5 | Final panel: Lucia moves one route card down the queue herself, then circles the communities that will wait longer because of it. | (none) |

Flags:

- P1, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A01_SC03

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1
- Why the action changes: P3 had a technician 'propose' a drone sweep, but the technician has no line; the proposal is now shown, not spoken.

- P3 old: A technician proposes another broad drone sweep; Cyrus dismisses it and circles three supply locations.
- P3 new: A technician holds up another broad drone-sweep plan; Cyrus dismisses it and circles three supply locations.

| Panel | Action | Lines |
|---|---|---|
| 1 | Cyrus kneels beside a recovered stage ring and scorched telemetry harness laid on a clean field tarp. | (none) |
| 2 | He rotates a damaged bearing and compares its dimensions to a supply map of aircraft yards, irrigation depots and old aerospace facilities. | (none) |
| 3 | A technician holds up another broad drone-sweep plan; Cyrus dismisses it and circles three supply locations. | L0 Cyrus: "Stop looking for them. What can't they make?" [CLEAR] |
| 4 | Cyrus notices Launch-Shop preserved an expensive connector while abandoning heavier metal, revealing the crew's next scarcity. | L1 Cyrus: "That frame? They can replace it. The bearing, no. That connector, no." [CLEAR]<br>L2 Cyrus: "He'll take certainty over distance. Give him three decent sources and watch all three." [JUDGMENT: Cyrus's order to watch three sources; P3 already has him circling three locations, but the line comes last, so it stays with him in P4.] |
| 5 | Final panel: one of the circled salvage locations is already being watched as the sun rises. | (none) |

Flags:

- Action order and dialogue order differ: P3 has Cyrus circling three supply locations, but his 'three decent sources' line (L2) is the last line, after the P4 connector beat. L2 is mapped to P4; P5 (the watched yard) receives no dialogue.
- P1, P2, P5 receive no dialogue (silent beats).

## BR_S1E03_DOC_TG03

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 1; CLEAR 1, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Polished opening frame from a Tethergrid partnership film: geometric rows of drought-resistant crops under golden-hour light, immaculate drip lines and an agronomist in clean workwear smiling beside a Tetherwell controller. | (none) |
| 2 | Closer on the controller and soil sensors as restrained corporate graphics show liters-per-kilogram improving; the visual should be genuinely persuasive, not sinister caricature. | (none) |
| 3 | Aerial panel of the efficient farm grid stretching across the basin while the narrator's claim about protecting regional supply plays over the image. | L0 Tetherwell Narrator: "Our high-efficiency agricultural partners grow more food with less water—helping protect regional supply through another record drought." [CLEAR] |
| 4 | Final corporate-statistics card integrated into the landscape: yield rises, allocated liters fall. Leave the frame clean and confident so the later Dryline page can challenge the allocation, not the efficiency itself. | (none) |

Flags:

- P1, P2, P4 receive no dialogue (silent beats).

## BR_S1E03_PS_A01_SC04

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3
- Why the action changes: P4 had Lucia ask where Arvin learned to hate contamination; her line is the statement 'You've had to make that call before.'

- P4 old: During the slow cleaning, Lucia asks Arvin where he learned to hate contamination this much; his answer touches his old professional life without stopping the task.
- P4 new: During the slow cleaning, Lucia tells Arvin he has had to make this call before; his answer touches his old professional life without stopping the task.

| Panel | Action | Lines |
|---|---|---|
| 1 | Arvin catches Milo reaching toward the clean-water container, then points to the crew's drinking allotment beside it. | L0 Milo: "In a real shop, we'd wash this until there wasn't a grain of desert left on it." [JUDGMENT: Milo's wash argument goes with P1, where he reaches for the clean water.]<br>L1 Arvin: "In a real shop, washing a fitting doesn't come out of tomorrow's drinking water." [CLEAR] |
| 2 | Macro view of grit in a connector and on a machined sealing face; the defect is tiny but mission-critical. | (none) |
| 3 | Lucia holds inspection light and clean cloths while Milo uses dry air and brushes; Arvin rejects the first attempt. | (none) |
| 4 | During the slow cleaning, Lucia tells Arvin he has had to make this call before; his answer touches his old professional life without stopping the task. | L2 Lucia: "You've had to make that call before." [CLEAR]<br>L3 Arvin: "Not this one. I've worked places with water running all day while people got treated like cheaper parts." [CLEAR] |
| 5 | They cap the cleaned hardware immediately and mark the water container untouched. | L4 Milo: "Dry clean, inspect, cap it." [JUDGMENT: Milo's 'Dry clean, inspect, cap it' comes last in the dialogue; mapped to P5, where they cap the hardware.]<br>L5 Arvin: "Do it." [JUDGMENT: Arvin's go-ahead; P5.] |

Flags:

- Action order and dialogue order differ: the cleaning is already under way in P3, but Milo's 'Dry clean, inspect, cap it.' / Arvin's 'Do it.' (L4-L5) close the dialogue. They are mapped to P5 (capping), where they read as the call to finish.
- P2, P3 receive no dialogue (silent beats).

## BR_S1E03_PS_A01_SC05

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Open inside the immaculate Tethergrid mobile interception platform: graphite hardware, brushed alloy and restrained cyan/amber displays framing Cyrus against the Mojave terrain outside. | (none) |
| 2 | Cyrus scrolls through the public request traffic until a genuine Glass Basin suspension appears: municipal purifier, reserve under a day, service status suspended. Make the emergency visibly real and sourced from Tetherwell's own records. | (none) |
| 3 | He overlays the settlement with an unusually clean interception corridor; the geometry makes clear why this particular genuine need is useful to him. | (none) |
| 4 | A subordinate waits for instructions. Cyrus rejects fabrication and instead routes the real emergency into the public network where Launch-Shop will see it. | L0 Cyrus: "Don't invent anything. The board gave us a real one." [CLEAR] |
| 5 | Final close on Cyrus beside the Glass Basin map: the crisis remains red, the corridor is now highlighted, and his test is explicit—he will see whether they keep their own limits during a real emergency. | L1 Cyrus: "If they mean what they wrote, they'll hold their own limit." [CLEAR]<br>L2 Cyrus: "If they don't, Glass Basin tells me." [CLEAR] |

Flags:

- P1, P2, P3 receive no dialogue (silent beats).

## BR_S1E03_PS_A02_SC01

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | A small frost pattern appears where it should not during the check; Arvin sees it before anyone else. | (none) |
| 2 | Arvin calls the abort and everyone backs away in practiced order; no heroics around the live system. | L0 Arvin: "Abort. That's enough." [CLEAR] |
| 3 | After the system is safe, Milo flexes the removed seal and finds it hardened and cracked. | L1 Milo: "It was fine yesterday." [JUDGMENT: Milo's protest while he flexes the removed seal (P3).] |
| 4 | Arvin marks the failed part and its unknown provenance on the bench rather than throwing it away. | L2 Arvin: "It looked fine. We don't know what it's been through." [CLEAR] |
| 5 | Lucia unfolds the route map: the nearest plausible replacement source is already close to a Cyrus search corridor. | L3 Lucia: "Replacement is forty miles toward Cyrus." [CLEAR]<br>L4 Arvin: "Then I guess we're driving toward Cyrus." [JUDGMENT: Arvin's reply over Lucia's route map; P5.] |

Flags:

- P1 receives no dialogue (silent beats).

## BR_S1E03_PS_A02_SC02

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Open on Milo tracing the Glass Basin packet across three unlike sources in the control cabin: an old municipal relay, public maintenance archive and clean Tetherwell service record, each represented on the mismatched Launch-Shop displays. | (none) |
| 2 | Arvin works the rugged radio stack while Lucia keeps the route transparency aligned to the launch clock; the investigation is happening under real time pressure. | (none) |
| 3 | Milo confirms the purifier failure and suspension as genuine by matching equipment identifiers across the public and Tetherwell records. | (none) |
| 4 | He then isolates the packet's wrapper path and points to a Tethergrid backbone node where the emergency entered the public network; Lucia names the distinction between real need and chosen arrival route. | L0 Milo: "The emergency came from Glass Basin. The invitation didn't." [CLEAR]<br>L1 Lucia: "So somebody needs us there, and somebody else picked the road." [CLEAR] |
| 5 | Final panel: the screen shows two truths at once—GLASS BASIN EMERGENCY: VERIFIED and ORIGIN ROUTE: TETHERGRID BACKBONE. The crew now knows they are entering a trap without dismissing the people inside it. | (none) |

Flags:

- P1, P2, P3, P5 receive no dialogue (silent beats).

## BR_S1E03_DOC_DL03

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 1; CLEAR 1, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Split-screen opening: retain the polished Tethergrid farm footage on the left while leaked pumping logs appear on the right in the Dryline Report's restrained evidence-first graphics. | (none) |
| 2 | The farm remains green and efficient; beside it, a simple allocation graph shows its premium draw continuing uninterrupted during the emergency. | (none) |
| 3 | Three neighboring residential zones change from RESTRICTED to SUSPENDED one by one while the farm allocation bar remains steady; keep the comparison legible enough to understand without narration. | (none) |
| 4 | Final evidence card: the farm's parent company is connected to a Tethergrid board seat. The Dryline line lands over documents and measured allocations, not conspiratorial imagery. | L0 Dryline Reporter: "That farm used more water during the emergency than all three locked communities combined. Its parent company has a seat on Tethergrid's board." [CLEAR] |

Flags:

- P1, P2, P3 receive no dialogue (silent beats).

## BR_S1E03_PS_A02_SC03

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1
- Why the action changes: P4 had Cyrus forbid any action until the rocket clears the civilian footprint; his line is only 'Move it.' (The no-action-until-clear order stays in the summary and is carried by BR_S1E03_PS_A03_SC03.)

- P4 old: The technician points out the added time; Cyrus leaves the safer geometry in place and forbids action until the rocket clears the civilian footprint.
- P4 new: The technician points out the added time; Cyrus repeats the order and leaves the safer geometry in place.

| Panel | Action | Lines |
|---|---|---|
| 1 | Establish Cyrus over a physical/volumetric terrain model inside the Tethergrid command platform; Glass Basin's municipal boundary and the projected ascent corridor are both visible. | (none) |
| 2 | A technician moves the proposed intercept marker close to the settlement to maximize capture margin; Cyrus studies the civilian footprint rather than the satellite track. | (none) |
| 3 | Cyrus orders the intercept south. The marker slides away from houses and water infrastructure, visibly increasing Launch-Shop's available flight time. | L0 Cyrus: "Move it south." [CLEAR]<br>L1 Cyrus: "The board wants the satellite. Glass Basin isn't part of the target." [JUDGMENT: Cyrus's reason for the move; P3.] |
| 4 | The technician points out the added time; Cyrus repeats the order and leaves the safer geometry in place. | L2 TECHNICIAN: "That gives them more time." [CLEAR]<br>L3 Cyrus: "Move it." [CLEAR] |
| 5 | Final panel: the technician walks away from the terrain model to update the field team while Cyrus remains looking at the empty desert south of Glass Basin. | (none) |

Flags:

- P1, P2, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A02_SC04

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0
- Why the action changes: P4 had Arvin identify the remaining condition; in the dialogue Arvin asks and Milo answers ('Seat, yes. Mount, no.').

- P4 old: Arvin ends the test before the ideal data set is complete, then identifies the one remaining condition that still requires verification later.
- P4 new: Arvin ends the test before the ideal data set is complete and asks what they must know before flight; Milo names the one remaining condition that still requires verification.

| Panel | Action | Lines |
|---|---|---|
| 1 | Half the workshop is already packed while a small instrument panel records a cautious component check. | (none) |
| 2 | The needle rises; Milo listens to the fitting and calls a subtle chatter. | L0 Milo: "One more run and I can tell you if that chatter is the seat or the mount." [CLEAR] |
| 3 | Lucia loads cases into the tanker while watching the ridgeline clock and their departure window. | L1 Lucia: "One more run and Cyrus gets one more chance to hear us." [CLEAR] |
| 4 | Arvin ends the test before the ideal data set is complete and asks what they must know before flight; Milo names the one remaining condition that still requires verification. | L2 Arvin: "Do we need to know which one before we fly?" [CLEAR]<br>L3 Milo: "Seat, yes. Mount, no." [CLEAR] |
| 5 | They label the component with what is known and unknown and load it last for easy access. | L4 Arvin: "Then mark both and pack it." [CLEAR] |

Flags:

- P1 receives no dialogue (silent beats).

## BR_S1E03_PS_A02_SC05

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0
- Why the action changes: P3 had Lucia admit she hates the trade, and P4 had Arvin ask only 'And?'; neither line exists. Arvin's line is 'Keep the safer route.'

- P3 old: Milo circles the two lost opportunities rather than letting them disappear from the plan. Lucia admits she hates the trade instead of selling it as clean.
- P3 new: Milo circles the two lost opportunities rather than letting them disappear from the plan.
- P4 old: Arvin asks only 'And?' while Lucia looks from the route to the settlement below and states the consent principle back in operational terms.
- P4 new: Arvin tells her to keep the safer route while Lucia looks from the route to the settlement below and states the consent principle back in operational terms.

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide establishing panel on the pale Mojave limestone ridge: Lucia kneels over route transparencies with the launch corridor visible far below; Arvin and Milo stand in hard sun beside her. | (none) |
| 2 | Lucia draws the safer route away from Glass Basin and marks the Tethergrid intercept geometry; the route protects civilians but visibly bends away from two other reachable community windows. | L0 Lucia: "This keeps us clear of Glass Basin. Costs us two windows." [CLEAR] |
| 3 | Milo circles the two lost opportunities rather than letting them disappear from the plan. | L1 Milo: "I'll mark the two lost windows." [CLEAR] |
| 4 | Arvin tells her to keep the safer route while Lucia looks from the route to the settlement below and states the consent principle back in operational terms. | L2 Arvin: "Keep the safer route." [CLEAR]<br>L3 Lucia: "We're not putting debris over somebody's house to save our schedule. Safer route." [CLEAR] |
| 5 | Final panel: Lucia folds the crossed-out route beneath the chosen one and hands the map back to Milo; the two lost windows remain visible through the paper. | (none) |

Flags:

- P1, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A02_SC06

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Open in the control cabin minutes before launch: a plain-language Glass Basin disclosure fills one display while the launch countdown runs on another. The packet visibly lists the suspected trap, draw cap, retaliation risk and ACCEPT / DEFER / REQUEST ANOTHER ROUTE choices. | (none) |
| 2 | Arvin transmits; the reply channel breaks into deliberate interference. Milo watches the authorization field stay empty while the countdown crosses a major hold point. | (none) |
| 3 | Close on Milo at the ignition station as he argues that they know the need and can predict the answer; his hand is near—but not on—the launch control. | L0 Milo: "They need it. Come on, we know what they’ll decide." [CLEAR] |
| 4 | Arvin rejects the inferred answer and keeps his hand away from the controls. Lucia reaches over and moves the route card to HOLD rather than touching the ignition. | L1 Arvin: "We know what we think they’ll decide. That’s not the same thing." [CLEAR]<br>L2 Lucia: "Let it go." [CLEAR]<br>L3 Milo: "That's twelve hours." [JUDGMENT: Milo's 'That's twelve hours.' kept in P4 because P5 is authored as a 'silent-width panel'.]<br>L4 Lucia: "It sucks. It's still their call." [JUDGMENT: Lucia's answer; P4, keeping P5 silent.] |
| 5 | Final silent-width panel: the launch clock passes the last viable moment and nobody moves. The ready rocket remains outside under hard light while the crew deliberately loses the window. | (none) |

Flags:

- P1, P2, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A03_SC01

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0
- Why the action changes: P4 had Milo needle Arvin about having had twelve hours to edit the line; Milo has no such line.

- P4 old: Arvin reframes the difference between access and rescue; Milo needles him for having had twelve hours to edit the line, releasing the day's tension without dissolving it.
- P4 new: Arvin reframes the difference between access and rescue.

| Panel | Action | Lines |
|---|---|---|
| 1 | After dark in the control cabin, open on a rough independent Dryline relay finally resolving into a signed Glass Basin packet; three separate local maintenance keys appear one at a time. | (none) |
| 2 | Milo verifies each key physically/digitally while reading the community's terms: six hours, purifier only, no agricultural draw. Arvin and Lucia lean in over the same screen rather than receiving a summary later. | L0 Milo: "Three signatures. Six hours. Purifier only. No farm draw." [CLEAR] |
| 3 | Lucia notices the community chose less access than Launch-Shop could technically provide; the restraint is visible in the disabled wider pump options. | L1 Lucia: "They asked for less than we offered." [CLEAR] |
| 4 | Arvin reframes the difference between access and rescue. | L2 Arvin: "Then less is what they get." [CLEAR] |
| 5 | Final panel: Milo tears the old wider-access note off the board and clips the community's smaller six-hour authorization in its place. | (none) |

Flags:

- P1, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A03_SC02

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0
- Why the action changes: P3 had Arvin joke about the authority and Milo remind him the abort was his gift; neither line exists. Milo's 'Arv, you're green.' closes his P2 checklist line, so P3 becomes Arvin's silent reaction, which Lucia's 'Regret it later.' then answers.

- P3 old: Milo gives Arvin green and Arvin jokes about the authority; Milo reminds him that the abort was his gift.
- P3 new: Arvin acts on Milo's green with a wry look at the new authority.

| Panel | Action | Lines |
|---|---|---|
| 1 | Establish the Mojave field launch site under pre-dawn/early light: maintained hand-built rocket, compact support gear and broad open sky. Milo now stands in the center checklist position between Arvin at feed pressure and Lucia at route control. | (none) |
| 2 | Milo calls community keys, draw cap and pressure status in sequence while Arvin answers to him on propulsion; show the changed hierarchy through blocking, not exposition. | L0 Milo: "Pressure's steady. Keys are good. Cap is loaded. Arv, you're green." [CLEAR] |
| 3 | Arvin acts on Milo's green with a wry look at the new authority. | (none) |
| 4 | Lucia cuts through the exchange with the route clock, waiting for Milo's clearance before committing instead of taking the lead herself. | L1 Lucia: "Regret it later. Route opens in forty." [CLEAR] |
| 5 | Final panel: Milo gives the launch clearance and both older specialists act on it. The rocket remains held for one beat, Milo remains centered in the foreground before ignition. | (none) |

Flags:

- P1, P3, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A03_SC03

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Inside the Tethergrid command platform, signed community keys appear in the incoming launch telemetry at the same moment a clean board directive authorizes seizure of the satellite. | (none) |
| 2 | Cyrus enlarges the quorum, published cap and local rollback fields. The design is visibly more distributed than the centralized Tetherwell control logic around it. | L0 Cyrus: "Community keys." [CLEAR] |
| 3 | A technician highlights the board's seizure order; Cyrus does not dispute it but changes the intercept geometry again to move debris away from Glass Basin. | L1 TECHNICIAN: "Board order still says seize the satellite." [CLEAR]<br>L2 Cyrus: "Then seize it after they're clear." [CLEAR] |
| 4 | The technician locks INTERCEPT AFTER CIVILIAN CLEAR into the field order while Cyrus studies the community-key structure. | (none) |
| 5 | Final panel: the field order transmits; Cyrus closes the board directive and turns to the live intercept feed. | (none) |

Flags:

- P1, P4, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A03_SC04

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2
- Why the action changes: P3 had Lucia 'call the shrinking launch window'; her line asks whether they can fly without knowing which.

- P3 old: Lucia calls the shrinking launch window while continuing to secure the mobile shop for departure.
- P3 new: Lucia presses them to decide while continuing to secure the mobile shop for departure.

| Panel | Action | Lines |
|---|---|---|
| 1 | The frame vibrates under test while one telemetry trace breaks into noise and the others remain coherent. | (none) |
| 2 | Milo physically checks the suspect sensor mount; Arvin compares independent readings instead of trusting a single screen. | L0 Milo: "That channel's lying to us." [JUDGMENT: Milo's call on the bad channel goes with P2, where he checks the sensor mount (P1 is the trace itself).]<br>L1 Arvin: "Maybe. Or the mount's shaking it. Everything else says the vehicle is fine." [CLEAR] |
| 3 | Lucia presses them to decide while continuing to secure the mobile shop for departure. | L2 Lucia: "Can we fly without knowing which?" [CLEAR] |
| 4 | They isolate the bad channel from the go/no-go decision but mark it as a known blind spot. | L3 Arvin: "We can. I hate it." [JUDGMENT: Arvin's answer as they isolate the bad channel; P4.] |
| 5 | Quiet final panel: Arvin and Milo exchange a look over a machine that is good enough to fly but not perfectly knowable. | (none) |

Flags:

- P1, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A03_SC05

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide desert panel: Tethergrid disables the small satellite over empty ground, a brief distant event with no settlement beneath it; avoid heroic explosion spectacle. | (none) |
| 2 | Cut immediately to the Launch-Shop cabin where the orbital icon disappears from Milo's display. His first reaction is loss, not celebration. | L0 Milo: "Satellite's gone." [CLEAR] |
| 3 | Lucia asks for Glass Basin status. Milo pulls up the local controller: purifier green, six-hour token cached locally, draw cap holding despite the missing spacecraft. | L1 Lucia: "Glass Basin?" [CLEAR]<br>L2 Milo: "Purifier's still up. Local token. Cap's holding." [CLEAR]<br>L3 Arvin: "Don't touch it." [JUDGMENT: Arvin's direct reply to Milo's status; P3 (Arvin is not named until P4).] |
| 4 | Arvin crosses to the physical request board and quietly marks the satellite lost instead of the mission failed; the dead orbital icon and live local purifier share the page. | L4 Milo: "So we lost the satellite and they kept the water." [JUDGMENT: Milo's summary; P4 is where 'the dead orbital icon and live local purifier share the page'.]<br>L5 Lucia: "The water stayed local. That's the win." [JUDGMENT: Lucia's answer; P4.] |
| 5 | Final panel: Milo looks once at the dead orbital icon, then closes that window and returns to the still-running local purifier feed. | (none) |

Flags:

- Speaker not named in the panel action: Arvin (L3) in P3; Milo and Lucia (L4-L5) in P4.
- P1, P5 receive no dialogue (silent beats).

## BR_S1E03_PS_A03_SC06

- File: `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2
- Why the action changes: P2 said everyone moves 'without debate', but Milo argues for the steel and Lucia answers him.

- P2 old: Arvin names the few components worth the minutes needed to remove them; everyone moves without debate.
- P2 new: Arvin names the few components worth the minutes needed to remove them; everyone moves.

| Panel | Action | Lines |
|---|---|---|
| 1 | Distant pursuit lights appear while the crew is still reading post-test data. | (none) |
| 2 | Arvin names the few components worth the minutes needed to remove them; everyone moves. | L0 Arvin: "Sensors, computer, bearings, clean fittings. Leave the steel." [CLEAR] |
| 3 | Milo looks back at useful steel and tooling they have to abandon. | L1 Milo: "I can use that steel." [CLEAR] |
| 4 | Lucia physically pulls the last case into the tanker as Cyrus's search aircraft cross the far ridge. | L2 Lucia: "Not if you're in a cell." [JUDGMENT: Lucia's rebuttal as she pulls the last case in; P4.]<br>L3 Arvin: "Move." [JUDGMENT: Arvin's last word; P4.] |
| 5 | The convoy leaves; abandoned heavy hardware remains behind at the abandoned site, but the irreplaceable parts are gone. | (none) |

Flags:

- P1, P5 receive no dialogue (silent beats).

## Not in scope (left as is)

- BR_S1E03_COVER: cover, left as is.
- BR_S1E03_EDITOR_OPEN: editorial opener, left as is.
- BR_S1E03_EDITOR_CLOSE: editorial closer, left as is.
- No Issue 3 unit has an approved draft.

## Verification

Verification (2026-12-01): applied every proposed panelPlan, promptPanelMode "clean" and cast addition to a scratch data copy of origin/main 355fb52a (repository files symlinked, only the two show directories copied) and ran tools/assemble_recipes.cjs, the real index.html assembler, on every unit of the issue. All 19 converted story pages assembled without error; every dialogue line appears verbatim with its 'Panel N —' prefix matching the proposed panel, and every action appears as 'Panel N: <action>'. Outside the panel plan, the dialogue prefixes and the added cast entries, the assembled text is identical to the current output; units not in scope assemble unchanged.
