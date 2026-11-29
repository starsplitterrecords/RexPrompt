# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 1 (`sunforge-outlaw::sunforge-outlaw-s1-e01`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 9, JUDGMENT 32 across 4 units.

## SUN_S1E01_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e01.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 18; CLEAR 0, JUDGMENT 18

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "There are places where the sun does not simply shine." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "It rules." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "Across the Sunfields, roads disappear under dust. Settlements cling to water, trade, old promises, and machines nobody entirely agrees how to name. A day’s ride can take you somewhere the laws are different, the stories are different, and the past has been waiting longer than you have." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "Out here, news travels badly." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "Rumors travel beautifully." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "And sometimes a name gets somewhere before the person carrying it." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "SUNFORGE OUTLAW is a frontier story about the enormous distance between who a person is and who the world has decided they must be." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "There will be gunfighters." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "There will be strange towns beneath impossible skies." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L10 CAPTION: "There will be old grudges, bad bargains, long roads, dangerous people, and things standing on the horizon that might be perfectly ordinary if you could ever get close enough to see them." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L11 CAPTION: "At the center of it all is a man named Brandon Mack." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L12 CAPTION: "He is heading west." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L13 CAPTION: "For now, that is all you need to know." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L14 CAPTION: "The Last Drop is up ahead." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L15 CAPTION: "And somebody there is about to look up." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L16 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L17 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E01_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e01.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 10; CLEAR 3, JUDGMENT 7

| Panel | Action | Lines |
|---|---|---|
| 1 | Panel 1 — MOVING THREE-SHOT from the dashboard area. Jessie says, 'That's the part I don't like.' Eva turns toward her as if hearing agreement; Jessie immediately narrows what she means. | L0 Jessie: "It got big fast." [JUDGMENT: No panel quotes this line. P1 is the Jessie-speaks / Eva-agrees opening, so the L0-L4 run is placed there.]<br>L1 Eva: "Because they wanted it to." [JUDGMENT: Eva 'turns toward her as if hearing agreement'. P1.]<br>L2 Jessie: "Because they already knew the story." [JUDGMENT: Jessie 'immediately narrows what she means'. P1.]<br>L3 Eva: "And Brandon fit it." [JUDGMENT: Continues the P1 exchange; no other panel fits before P2's bag beat.]<br>L4 Jessie: "Close enough was enough for them." [JUDGMENT: Continues the P1 exchange.] |
| 2 | Panel 2 — MEDIUM on Eva and Jessie, Brandon still present at frame edge. Eva points out that Jessie had Brandon's bag ready before the situation escalated. Jessie answers with the three men already outside waiting to 'remember' him. | L5 Eva: "You had his bag before Marcus even showed up." [CLEAR]<br>L6 Jessie: "Three men outside were asking if Brannock was armed." [CLEAR] |
| 3 | Panel 3 — TIGHT on Eva refusing the dodge: 'That's not what I asked.' Jessie answers, 'I know.' The argument turns from Brannock to what Jessie thinks of Brandon. | L7 Eva: "You never asked Brandon if he was." [JUDGMENT: Eva refusing Jessie's dodge and turning to what Jessie thinks of Brandon is the P3 beat; the authored P3 quotes ('That's not what I asked.' / 'I know.') are absent.] |
| 4 | Panel 4 — REVERSE on Jessie, eyes still on the road. Eva says Jessie trusts Brandon. Jessie gives the exact limit of that trust: what she has seen him do. Eva calls the answer careful; Jessie says she does not know him well enough to be careless. | L8 Jessie: "I'd already watched him not draw on a man throwing bottles." [JUDGMENT: Jessie gives 'the exact limit of that trust: what she has seen him do'. This matches the P4 beat, but Eva's P4 lines in the action are absent.] |
| 5 | Panel 5 — DEPTH COMPOSITION with Brandon foreground profile and the two women behind him. Brandon finally says he can still hear them. Eva uses that fact instead of apologizing: 'Good. Where are we going?' End on the question. | L9 Eva: "Where are we going?" [CLEAR] |

Flags:

- Panel actions contradict the dialogue (the actions read like an earlier draft of the exchange):
- P1 quotes Jessie: 'That's the part I don't like.' No such line exists; L0-L4 ('It got big fast.' ... 'Close enough was enough for them.') fit no panel and are placed in P1 by judgment.
- P3 quotes 'That's not what I asked.' / 'I know.', which are absent from the dialogue.
- P4 describes Eva saying Jessie trusts Brandon, calling the answer careful, and Jessie saying she does not know him well enough to be careless. None of these lines exist.
- P5: 'Brandon finally says he can still hear them' and Eva's 'Good.' are absent. Brandon has no line on the page, and Eva's line is only 'Where are we going?'.
- The image chat would receive panel actions that quote lines missing from the dialogue. The publisher should decide whether the actions or the dialogue are authoritative before clean mode is set.
- panelPlan entries are {text} objects that begin 'Panel N — ...'; converting them to action gives 'Panel 1: Panel 1 — ...'. The numbering is doubled; the wording is unchanged.

## SUN_S1E01_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e01.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Panel 1 — WIDE SUNFIELDS PANEL. The rig passes a half-buried black Sunforge form being used by two workers to hold up shade cloth. Jessie says, 'Away.' Brandon replies that 'away' is not a place. | L0 Jessie: "Away." [CLEAR]<br>L1 Brandon: "That's not a place." [CLEAR] |
| 2 | Panel 2 — MEDIUM inside the rig. Jessie says, 'It is from back there.' Eva opens a cheap notebook and writes BRANNOCK, then BRANDON MACK beneath it. No physical clue from the Last Drop is present. | L2 Jessie: "It is from back there." [CLEAR] |
| 3 | Panel 3 — THREE-SHOT. Eva says away is good enough for her. Brandon's 'I was afraid you'd say that' is mild resignation, not rejection; the argument has become ordinary travel conversation. | (none) |
| 4 | Panel 4 — QUIET INTERIOR BEAT. The three ride in ordinary shared silence. The first two closing captions sit over the interior beat. | L3 CAPTION: "By sundown, Brandon Mack is still a drifter." [CLEAR]<br>L4 CAPTION: "He just isn't traveling alone." [CLEAR] |
| 5 | Panel 5 — FINAL WIDE with a SMALL INSET. Main image: the rig is tiny against the Sunfields, three figures traveling together. Inset: back at the Last Drop, two locals retell the hanging to somebody who was not there. The final Brannock caption belongs over the inset. | L5 CAPTION: "Back at the Last Drop, Brannock has already started traveling too." [CLEAR] |

Flags:

- P3 action contradicts the dialogue: it describes Eva saying 'away is good enough for her' and Brandon saying 'I was afraid you'd say that', but neither line exists, so P3 receives no dialogue.
- panelPlan entries are {text} objects that begin 'Panel N — ...'; converting them to action gives 'Panel 1: Panel 1 — ...'. The numbering is doubled; the wording is unchanged.

## SUN_S1E01_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e01.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 7; CLEAR 0, JUDGMENT 7

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "One wrong name can be an accident." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "The Last Drop is behind them." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "The road bends south into Cinder Basin." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "A camp there has been waiting a long time for somebody." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "Brandon Mack has never met them." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "They are going to be very glad to see him." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "NEXT: DEAD WEIGHT IN THE BASIN" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.
## Verification

Verification (2026-11-29): I applied each proposed panelPlan to a scratch copy of origin/main bfd2733 outside the repository, re-encoding the gzip+base64 files for Azure Reach. I set promptPanelMode "clean" on every listed unit, including the units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and Azure's '(Panel N)' subtext lines, which the prefix replaces.
