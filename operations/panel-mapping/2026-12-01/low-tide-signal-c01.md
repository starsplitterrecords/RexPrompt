# Panel-to-dialogue mapping proposal: Low Tide Signal — Chapter 1 — The Flats (`low-tide-signal::low-tide-signal-c01`)

1. **Scope:** 19 story pages (P04–P10, P12–P23) with no approved draft and a multi-entry plan; all recommended for `promptPanelMode: "clean"`. CLEAR 63, JUDGMENT 24.
2. **Action changes:** none. No panel action contradicts its dialogue, and no line carries `Panel N` subtext.
3. **Cast gaps (5 pages):** P14 +Justin, P18 +Nicole, P19 +Justin +Kevin, P21 +Matt +Chris +Justin, P22 +Nicole. Each is drawn in an action but missing from `characters`, so its visual identity is not in the prompt.
4. **Handles:** not needed. References match by `C_lts_*` id. Flag: only Matt has an approved identity image; the other five match only the cover, which shows small figures from behind.
5. **Verified:** applied to a scratch copy of origin/main 355fb52a; `tools/assemble_recipes.cjs` assembled all 27 units without error, every converted page lists each line as `Panel N —`.

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Dialogue is unchanged and governs; action wording is kept except where it contradicts the dialogue, and then it is minimally fixed so it is drawable and names who is present or speaking (the approach approved for Sunforge).

Confidence: CLEAR = the panel action names the speaker/beat (no line carries authored `Panel N` subtext in this issue); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 63, JUDGMENT 24 across 19 units.

Every source panelPlan entry is a string; clean mode needs `{panel, action, dialogueIndices}`, so each string becomes `action` with the wording unchanged except where listed.

Machine-readable: `low-tide-signal-c01.json` (full proposed panelPlan, per-line panel and confidence, cast additions, old/new actions).

## Character handles and references

The six friends' shelf entries (`data/shows/low-tide-signal/characters.json`) have no `handle`. The recipes do not need handles for references to attach:

- `tools/assemble_recipes.cjs` reports each page's cast from its `characters` array, so the ids (`C_lts_*`) are the match keys, and `tools/build_work_order_package.py` matches approved pages by those same ids. A scratch work order for P04, P05 and P14 attached `LTS_C01_P03.png` for Matt and `LTS_C01_COVER.png` for Ryan, Chris, Kevin and Justin.
- The assembled prompts carry each friend as `Name — Visual: <shelf visual>` (`promptVisibleCastOnly`), so the text identity reaches the image model without a handle.
- Keeper: the manifest has no Low Tide Signal entries. Any character sheet added later must list the `C_lts_*` ids (not names or invented handles) in its `characters`, or it will not attach.

Flag (identity): apart from Matt (P02/P03), the only approved image any friend appears in is the cover, which by its recipe shows six small figures from low and behind at the floodwall. In practice P05 (Chris, Ryan, Kevin) and P06 (Justin, Nicole) will set those five faces. `production/references/low-tide-signal/README.md` asks for approved identity references before character-bearing pages; the publisher may want character sheets first.

## LTS_C01_P04 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Matt exits beneath a covered civic walkway into a dense evening crowd of commuters, parents, children and food-stall customers. | (none) |
| 2 | Medium panel: a public screen beside him displays the continuity-payment notice while two friends greet each other in the background. | L0 SCREEN: "Your Continuity Payment posts tomorrow." [CLEAR] |
| 3 | Wide street-level view follows Matt past warm storefronts, umbrellas and wet planted paving toward home; his phone buzzes, he checks the old group chat without stopping, and keeps walking. | L1 GROUP CHAT: "Booth?" [CLEAR]<br>L2 Matt Donnelly: "Ten." [JUDGMENT: Matt's reply to the chat; P3 has him checking it while walking.] |

Flags:

- P1 receives no dialogue (silent beats).

## LTS_C01_P05 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 5, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Three-panel horizontal montage: Chris at a cluttered desk reviews a client patch on one monitor while his cracked recorder and loose cables crowd the foreground. | L0 SCREEN: "Client patch verified. Human review requested." [CLEAR]<br>L1 Chris Barlow: "Proud of us." [CLEAR] |
| 2 | Ryan braces a marine assembly on a workbench, ignores the replacement prompt on a nearby display and turns the worn part in oily hands. | L2 DISPLAY: "Recommended replacement: Assembly Unit 4." [CLEAR]<br>L3 Ryan Kelleher: "Nope." [CLEAR] |
| 3 | Kevin at a risk workstation leans toward an anomalous tide graph, saves the chart and looks from the screen toward rain outside. | L4 SYSTEM: "Recreational hazard potential: moderate." [JUDGMENT: Readout on Kevin's workstation; P3 names the tide graph, not this text.]<br>L5 Kevin Marsh: "Moderate my ass." [CLEAR] |

## LTS_C01_P06 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Justin hangs from the final hold of a difficult indoor climbing wall while a digital board posts his 96th-percentile result. | L0 DISPLAY: "ROUTE COMPLETE / 96TH PERCENTILE" [CLEAR] |
| 2 | Justin drops to the mat, checks the score with a flat expression and reaches for his water bottle. | L1 Justin Rourke: "Cool." [CLEAR] |
| 3 | Across town, Nicole packs waterproof layers and gloves on a bed beside ordinary clothes and a half-finished mug. | (none) |
| 4 | Close on Nicole folding a worn harbor map at the printed SECTOR 14 label and sliding it into a compact bag. | L2 MAP: "HARBOR PHASE EXPANSION CORRIDOR — SECTOR 14" [CLEAR] |

Flags:

- P3 receives no dialogue (silent beats).

## LTS_C01_P07 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 8, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide warm bar booth crowded with Matt, Chris, Justin, Nicole and Kevin; plates, pints and overlapping gestures fill the table while other patrons pack the room behind them. | (none) |
| 2 | Medium group panel during the rescue-cert joke: Justin gestures broadly, Chris leans into the punch line and Kevin answers without looking up from his drink. | L0 Justin Rourke: "I’m just saying, physically, I could’ve passed the rescue cert." [CLEAR]<br>L1 Chris Barlow: "You failed the written." [CLEAR]<br>L2 Justin Rourke: "I objected to the written." [CLEAR]<br>L3 Kevin Marsh: "You spelled tourniquet three different ways." [CLEAR]<br>L4 Justin Rourke: "Hostile grading." [CLEAR] |
| 3 | Chris shifts back in the booth as the conversation turns to people leaving; Matt faces him across the table. | L5 Chris Barlow: "You ever notice nobody actually leaves anymore?" [CLEAR]<br>L6 Matt Donnelly: "People leave." [CLEAR] |
| 4 | Hold the full group in frame after Chris says “Not like that,” with bar traffic continuing normally around their brief pause. | L7 Chris Barlow: "Not like that." [CLEAR] |

Flags:

- P1 receives no dialogue (silent beats).

## LTS_C01_P08 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 5, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Three-shot of Chris, Justin and Matt at the same booth; Chris counts the old moves on his fingers while Justin watches with an amused squint. | L0 Chris Barlow: "My parents moved three states chasing work before they were thirty." [CLEAR]<br>L1 Justin Rourke: "Your parents were insane." [JUDGMENT: Justin's reply; P1 has him watching Chris count the moves.]<br>L2 Chris Barlow: "They had momentum." [JUDGMENT: Chris's answer; still the P1 counting beat.] |
| 2 | Matt leans forward on “Some of us like it here,” one hand around his glass; Chris meets his eyes. | L3 Matt Donnelly: "Some of us like it here." [CLEAR] |
| 3 | Chris answers “I like it here,” shoulders slightly raised, while Justin turns between them. | L4 Chris Barlow: "I like it here." [CLEAR] |
| 4 | End on Justin’s grin after “Strong argument,” with Chris rubbing his forehead before the final line. | L5 Justin Rourke: "Strong argument." [CLEAR]<br>L6 Chris Barlow: "Yeah, I know. That’s not helping me." [CLEAR] |

## LTS_C01_P09 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 9; CLEAR 4, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Close on several phones lighting the table with runner-channel posts asking whether Tide Town is open tonight. | L0 MESSAGE: "outer shelf maybe opening tonight" [CLEAR]<br>L1 MESSAGE: "Tide Town’s open tonight?" [CLEAR]<br>L2 GROUP CHAT: "You going tonight?" [JUDGMENT: Group-chat text on the phones; P1 is the phone close-up.] |
| 2 | Wide booth panel: all six are now present, leaning toward the screens from different angles while the bar continues behind them. | L3 Justin Rourke: "Oh hell yes." [JUDGMENT: Justin's reaction; P2 is the wide booth with all six.]<br>L4 Kevin Marsh: "That low is weird." [JUDGMENT: Kevin on the tide post; placed in the P2 wide so Ryan, who answers, is in frame.]<br>L5 Ryan Kelleher: "Weird how?" [JUDGMENT: Ryan is named in no panel; P2 is the only panel showing all six.]<br>L6 Kevin Marsh: "Lower than forecast. Faster drop." [JUDGMENT: Kevin's answer to Ryan; kept with the exchange in P2 (he is still studying the tide post in P3).] |
| 3 | Nicole pulls the folded harbor map partly from her bag and points to SECTOR 14 as Kevin studies the tide post. | L7 Nicole Hanley: "Sector 14? Wait. That’s on my old harbor map." [CLEAR] |
| 4 | Chris looks around the circle after “So we’re going”; Justin is already upright and reaching for his coat. | L8 Chris Barlow: "So we’re going." [CLEAR] |

Flags:

- Ryan (L5) is named in no panel action; his question sits in the P2 all-six wide.

## LTS_C01_P10 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 1; CLEAR 1, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Six narrow preparation panels: Matt tightens straps on a contractor bag beside his work jacket. | (none) |
| 2 | Ryan checks a tide table beside old marine boots and waterproof layers. | (none) |
| 3 | Chris plugs too many devices into one charger while his recorder remains nearly dead; looking at the overloaded charger, he says, “One of these has to be the right cable.” | L0 Chris Barlow: "One of these has to be the right cable." [CLEAR] |
| 4 | Justin coils rope beside climbing hardware and a rescue vest. | (none) |
| 5 | Nicole packs dry socks, gloves and the folded harbor map into compact waterproof gear. | (none) |
| 6 | Kevin downloads forecast charts to his tide device and clips a small weather sensor to his bag. | (none) |

Flags:

- P1, P2, P4, P5, P6 receive no dialogue (silent beats).

## LTS_C01_P12 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Matt stands at an open trunk holding Chris’s dead scanner while Chris searches a cable nest inside his bag. | (none) |
| 2 | Close two-shot for the charging joke; Matt holds the blank scanner screen toward Chris. | L0 Matt Donnelly: "You charge that thing?" [CLEAR]<br>L1 Chris Barlow: "I charged everything." [CLEAR]<br>L2 Matt Donnelly: "Not this." [CLEAR]<br>L3 Chris Barlow: "Okay, apparently I charged five cables and nothing they go to." [CLEAR] |
| 3 | Over Matt’s shoulder, Ryan is visible alone at the flood steps beyond the parked cars, hood up and body turned toward the dark flats. | L4 Matt Donnelly: "You see Ryan yet?" [JUDGMENT: Matt asks while Ryan is visible over his shoulder (P3); P4 is both of them turning to look. Chris answers 'There.' on P13.] |
| 4 | Matt and Chris both look toward Ryan as the scanner hangs forgotten between them. | (none) |

Flags:

- P1, P4 receive no dialogue (silent beats).

## LTS_C01_P13 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Ryan stands in profile at the floodwall edge watching shallow water drain from black mud below. From the lot behind him, Chris answers Matt's previous-page question with a simple, off-panel: 'There.' | L0 Chris Barlow: "There." [CLEAR] |
| 2 | Justin arrives carrying rope over one shoulder and delivers the casino rumor to Matt and Nicole. | L1 Justin Rourke: "Okay. I’m hearing there’s a casino out there." [CLEAR]<br>L2 Matt Donnelly: "There is not a casino out there." [JUDGMENT: Matt's rebuttal; P2 names Matt as one of Justin's listeners.]<br>L3 Justin Rourke: "You don’t know that." [JUDGMENT: Justin's comeback; kept in P2 so P3 is Nicole's dry answer.] |
| 3 | Nicole gives him a dry flat look; Chris appears beside her with an immediate grin. | L4 Nicole Hanley: "I know it with my whole heart." [CLEAR] |
| 4 | Group panel catches “Visionary” while Ryan remains in the background facing the water. | L5 Chris Barlow: "Visionary." [CLEAR] |

## LTS_C01_P14 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 3, JUDGMENT 5
- Characters: add `C_lts_justin_rourke` (Justin Rourke) — existing shelf entry

| Panel | Action | Lines |
|---|---|---|
| 1 | Ryan checks his watch and faces the group beside the flood steps. | L0 Ryan Kelleher: "We leave in ten." [CLEAR]<br>L1 Chris Barlow: "See? He’s already bossy." [JUDGMENT: Chris's jab at Ryan's 'We leave in ten'; P1.] |
| 2 | Low panel on boots and waders as Ryan visually inspects everyone’s footwear. | L2 Ryan Kelleher: "You bring waders?" [JUDGMENT: P2 is Ryan inspecting the footwear; P3 has Chris answering the waders question.] |
| 3 | Chris lifts one ordinary boot when asked about waders; Ryan stares down at it. | L3 Chris Barlow: "I brought boots." [CLEAR]<br>L4 Ryan Kelleher: "You’re an idiot." [JUDGMENT: Ryan's verdict while staring at the boot; P3.]<br>L5 Chris Barlow: "They’re waterproof-ish." [JUDGMENT: Chris's comeback; P3.] |
| 4 | Matt turns toward Chris at the word “trench,” already tightening his pack. | L6 Ryan Kelleher: "You tell him about the trench?" [JUDGMENT: Ryan's question about the trench; P4 is Matt turning at the word 'trench'. Ryan is not named in P4.] |
| 5 | Chris’s face fills the final panel on “What trench?” while Justin laughs behind him. | L7 Chris Barlow: "What trench?" [CLEAR] |

Flags:

- Speaker not named in the panel action: Ryan (L6) in P4.
- Cast gap: Justin is drawn in P5 ('Justin laughs behind him') but missing from the cast.

## LTS_C01_P15 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Ryan crouches over a damp route map on a car hood, finger tracing the shifted north crossing. | L0 Ryan Kelleher: "North crossing shifted after the storms." [CLEAR]<br>L1 Ryan Kelleher: "Shelf dropped about six feet." [JUDGMENT: Ryan's follow-on line over the map; P1.] |
| 2 | Kevin holds his tide device beside the map; its public model shows the older shelf line. | L2 Kevin Marsh: "That’s not in the public model." [CLEAR] |
| 3 | Ryan points beyond the floodwall toward a darker cut in the exposed seabed. | L3 Ryan Kelleher: "Public model doesn’t walk home." [JUDGMENT: Ryan's reply as he points to the real cut; P3.] |
| 4 | A low warning siren sounds; runners across the lot close trunks, switch on headlamps and start toward the steps. | L4 SFX: "BWWWWAAAAAAM" [CLEAR] |

## LTS_C01_P16 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 1; CLEAR 0, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Close on hands cinching shoulder straps and clipping small lights. | L0 CAPTION: "The beginning of the crossing never felt heroic." [JUDGMENT: Narration caption with no panel cue; placed on the opening panel.] |
| 2 | Low panel on six pairs of boots descending wet concrete flood steps. | (none) |
| 3 | Phone screens in gloved hands drop to NO SIGNAL as black mud fills the lower half of the frame. | (none) |
| 4 | Wide final panel: the six step off concrete onto exposed seabed, Ryan first and Harbor Phase lights high behind them. | (none) |

Flags:

- P2, P3, P4 receive no dialogue (silent beats).

## LTS_C01_P17 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Low close-up of a boot sinking into black mud with a wet SCHLK. | L0 SFX: "SCHLK" [CLEAR] |
| 2 | Another boot crushes shells and snagged fishing line at the edge of a shallow pool. | L1 SFX: "KRK KRK" [CLEAR] |
| 3 | Wide panel: the group stretches into single file through cold fog, shoulders hunched under packs. | (none) |
| 4 | Chris yanks one foot free and complains while Ryan keeps moving without turning. | L2 Chris Barlow: "This is always worse than I remember." [CLEAR] |
| 5 | Ryan glances back just enough to deliver the correction as Chris splashes after him. | L3 Ryan Kelleher: "That’s because you remember wrong." [CLEAR] |

Flags:

- P3 receives no dialogue (silent beats).

## LTS_C01_P18 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 5, JUDGMENT 1
- Characters: add `C_lts_nicole_hanley` (Nicole Hanley) — existing shelf entry

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide walking panel across open flats; Ryan leads, Matt near the front, the others staggered behind under separate headlamps. | (none) |
| 2 | Close on Matt’s tide monitor reading 03:41 REMAINING while his thumb wakes it again. | L0 MONITOR: "03:41 REMAINING" [CLEAR] |
| 3 | Chris looks sideways at the glowing monitor and needles him; Matt answers without slowing. | L1 Chris Barlow: "You know checking it again doesn’t make the tide slower." [CLEAR]<br>L2 Matt Donnelly: "Makes me feel better." [CLEAR]<br>L3 Chris Barlow: "Excellent use of municipal technology." [JUDGMENT: Chris's second needle; P3.] |
| 4 | Justin drifts toward another runner pair off-route, talking with his hands until Nicole steers back toward the group line. | (none) |
| 5 | Kevin and Ryan share the final dry exchange while Justin is visible farther ahead in fog. | L4 Kevin Marsh: "Justin’s gonna get himself swept one night." [CLEAR]<br>L5 Ryan Kelleher: "He’ll live. Then we’ll never hear the end of it." [CLEAR] |

Flags:

- P1, P4 receive no dialogue (silent beats).
- Cast gap: Nicole is drawn in P4 ('until Nicole steers back toward the group line') but missing from the cast.

## LTS_C01_P19 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1
- Characters: add `C_lts_justin_rourke` (Justin Rourke), `C_lts_kevin_marsh` (Kevin Marsh) — existing shelf entries

| Panel | Action | Lines |
|---|---|---|
| 1 | Low panel where black mud thins and a cracked white road stripe emerges beneath shallow water. | (none) |
| 2 | Wide view: old pavement continues ahead in two long lanes, disappearing under fog toward unseen offshore structures. | (none) |
| 3 | Nicole crouches briefly and points along the painted line while Chris stands over her making the detective joke. | L0 Chris Barlow: "Road markings. Incredible detective work." [CLEAR]<br>L1 Nicole Hanley: "They keep going." [CLEAR] |
| 4 | Matt looks down the road after her final line; the six figures occupy only a small strip of the broad abandoned pavement. | L2 Matt Donnelly: "So?" [CLEAR]<br>L3 Nicole Hanley: "So that’s a lot of road for “nothing out here.”" [JUDGMENT: Nicole's last line; P4 is Matt looking down the road 'after her final line', so the exchange lands over that panel.] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- Cast gap: P4 shows 'the six figures', but Justin and Kevin are missing from the cast.

## LTS_C01_P20 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Narrow vertical panel: a hard dark line rises behind fog beyond the road. | (none) |
| 2 | Second panel reveals a second edge and crossbeam, still too obscured to read as a building. | (none) |
| 3 | Wide panel: a massive geometric silhouette briefly resolves above the group, dwarfing their headlamps. | (none) |
| 4 | Fog closes across the structure again as Chris stops walking and delivers the two short lines. | L0 Chris Barlow: "Okay." [CLEAR]<br>L1 Chris Barlow: "Okay, fuck that." [CLEAR] |

Flags:

- P1, P2, P3 receive no dialogue (silent beats).

## LTS_C01_P21 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0
- Characters: add `C_lts_matt_donnelly` (Matt Donnelly), `C_lts_chris_barlow` (Chris Barlow), `C_lts_justin_rourke` (Justin Rourke) — existing shelf entries

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide ground-level view of concrete foundation stubs, broken transit supports and service pavement emerging from mud. | (none) |
| 2 | Close on a battered official sign reading SECTOR 14 / TRANSIT LOOP C / SERVICE ACCESS, streaked with salt and tide marks. | L0 SIGN: "SECTOR 14 / TRANSIT LOOP C / SERVICE ACCESS" [CLEAR] |
| 3 | Kevin stands beneath the sign looking past it toward more foundations disappearing into fog. | L1 Kevin Marsh: "They built way farther out than I pictured." [CLEAR] |
| 4 | Nicole steps onto the old road beside him; the group and repeating infrastructure recede behind her final line. | L2 Nicole Hanley: "Yeah." [CLEAR]<br>L3 Nicole Hanley: "That’s a city." [CLEAR] |

Flags:

- P1 receives no dialogue (silent beats).
- Cast gap: P4 shows 'the group' receding behind Nicole, but only Ryan, Kevin and Nicole are in the cast.

## LTS_C01_P22 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2
- Characters: add `C_lts_nicole_hanley` (Nicole Hanley) — existing shelf entry

| Panel | Action | Lines |
|---|---|---|
| 1 | Justin jogs back from a short scouting detour, breathing hard and grinning too wide under his headlamp. | (none) |
| 2 | He points into the fog behind him while the others stop and turn. | L0 Justin Rourke: "You guys seeing this?" [JUDGMENT: Justin calls out as he points into the fog (P2) rather than while still jogging in (P1).]<br>L1 Justin Rourke: "This is sick." [JUDGMENT: Justin's second line; kept with the pointing beat so P3's wide reveal stays clear.] |
| 3 | Wide panel opens the flats around them with more parallel pavement and distant vertical masses now visible. | (none) |
| 4 | Chris and Ryan occupy the foreground in profile for the final exchange while Justin keeps staring offshore. | L2 Chris Barlow: "We can still turn around, right?" [CLEAR]<br>L3 Ryan Kelleher: "Any time." [CLEAR]<br>L4 Chris Barlow: "Cool. Hate that answer." [CLEAR] |

Flags:

- P1, P3 receive no dialogue (silent beats).
- Cast gap: P2 has 'the others stop and turn' (all six have been walking together since P16), but Nicole is missing from the cast.

## LTS_C01_P23 — The Flats

- File: `data/shows/low-tide-signal/pages_ch01_ch03_compiled.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Tall panel reveals the lower half of one tower emerging through thinning fog. | (none) |
| 2 | Second panel adds a farther tower and an elevated connector crossing between structures. | (none) |
| 3 | Wide panel pulls back to expose several blocks of unfinished offshore mass beyond the road network. | (none) |
| 4 | The six stop together, tiny at bottom of frame, heads tilted upward under weak practical lights. | (none) |

Flags:

- No dialogue on this page; every panel maps to no lines. Clean mode only renumbers the panel plan.

## Not in scope (left as is)

- LTS_C01_COVER: cover; approved draft.
- LTS_C01_EDITOR_OPEN: editorial; approved draft, single-entry plan. Its approved draft is a duplicate of P02's image; the publisher will clear it.
- LTS_C01_P02, LTS_C01_P03: approved drafts.
- LTS_C01_P01, LTS_C01_P11, LTS_C01_P24: single-entry splash panelPlan; clean mode is not needed.
- LTS_C01_EDITOR_NEXT: editorial teaser, single-entry plan.

## Verification

Verification (2026-12-01): applied every proposed panelPlan, promptPanelMode "clean" and cast addition to a scratch data copy of origin/main 355fb52a (repository files symlinked, only the two show directories copied) and ran tools/assemble_recipes.cjs, the real index.html assembler, on every unit of the issue. All 19 converted story pages assembled without error; every dialogue line appears verbatim with its 'Panel N —' prefix matching the proposed panel, and every action appears as 'Panel N: <action>'. Outside the panel plan, the dialogue prefixes and the added cast entries, the assembled text is identical to the current output; units not in scope assemble unchanged.
