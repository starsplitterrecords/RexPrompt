# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 9 (`sunforge-outlaw::sunforge-outlaw-s1-e09`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 45, JUDGMENT 68 across 25 units.

## SUN_S1E09_COVER

- File: `data/shows/sunforge-outlaw-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-bleed portrait comic cover. No interior panel grid, no recap montage, no generic cast-lineup poster, and no process or infographic framing. | (none) |
| 2 | PRIMARY SELLING IDEA: An astonishing structure hangs over a community where the most important thing happening is an old man, his unfinished relationship, and four ordinary days. | (none) |
| 3 | CAMERA / COMPOSITION: Layered portrait composition. The huge dark structure arcs across the upper third/half, but the human foreground is active and readable. Samuel sits or walks with frail Alec as the strongest emotional pair. Nearby, Brandon is losing at cards or engaged in another ordinary activity; Kayla works through daily hosting. Eva and Raina are present at the edge of this normality, searching for a pattern that refuses to perform. | (none) |
| 4 | HUMAN FOCAL HIERARCHY: Samuel and Alec give the cover heart. Brandon should look ordinary and mildly losing, not mysterious. Kayla grounds the community. Eva/Raina carry observational tension. Avoid making everybody stare at the structure. | (none) |
| 5 | COMMUNITY / WORLD RICHNESS: Populate Saint Oren with people cooking, repairing, moving water, working in shade, talking at tables, children or elders crossing the frame if appropriate. The structure should feel incorporated into daily geography rather than worshipped. | (none) |
| 6 | LIGHT / PALETTE / MATERIALS: Broad cool shade under the dark structure with hot bright edges beyond. Skin, food, cards, wood, cloth and ordinary work should hold warm lived color. Structure stays inert, matte and unexplained. | (none) |
| 7 | SYMBOLIC SUPPORT: The visual irony is scale: the giant apparent clue is background architecture while human life remains foreground. | (none) |
| 8 | THUMBNAIL READ: At small size, read huge black arc over a warm populated human band, with Samuel/Alec and Brandon's ordinary life still distinct. | (none) |
| 9 | TRADE-DRESS ZONE: Preserve the established Issue 1 masthead and cover-brand architecture. Keep the upper masthead area readable and uncluttered; do not place a key face, hand, or central story object where the logo must cover it. | (none) |
| 10 | SPOILER CEILING: Do not depict Alec's final conversation with his daughter, death imagery, Raina's explicit conclusion, or the departure summary. | (none) |
| 11 | MUST INCLUDE: Samuel and Alec as meaningful human pair; Saint Oren community life; Brandon doing something ordinary; Eva/Raina observing; massive inert structure. | (none) |
| 12 | MUST AVOID: empty card table as sole hook; structure activation; cult imagery; ominous crowd; deathbed tableau; glow. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-bleed portrait comic cover'.

## SUN_S1E09_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 8; CLEAR 0, JUDGMENT 8

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "There are theories that survive because every answer can be made to fit them." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "The Sunfields are full of strange structures. Brandon is followed by strange coincidences. Put those together long enough and eventually the world begins to look arranged." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "Saint Oren’s is built in the shade of the largest thing they have seen yet." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "If the pattern means what Eva and Raina think it might, this should be an interesting stop." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "The people of Saint Oren’s have other plans for their week." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-PAGE ART-DIRECTED SPLASH'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P01

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | A huge ribbed black structure arches over Saint Oren's, casting broad shade over homes, tables, workshops and a children's play boundary. | (none) |
| 2 | People hang cloth from anchor points, lean tools against the base and route foot traffic around it as ordinary geography. | (none) |
| 3 | Eva and Raina both look up. Brandon looks toward the meal line. | (none) |
| 4 | Kayla Simmons intercepts the travelers with a basin for washing hands and a practical welcome. | L0 Kayla Simmons: "If you're eating, wash first." [CLEAR]<br>L1 Eva: "That thing is enormous." [JUDGMENT: Eva looking up is the P3 beat, but her line follows Kayla's P4 greeting.]<br>L2 Kayla Simmons: "It is excellent shade. The water is over there." [CLEAR]<br>L3 Brandon: "I already like this place." [JUDGMENT: Brandon's reply (P3 has him looking toward the meal line).] |

Flags:

- Action order and dialogue order disagree: Eva's 'That thing is enormous.' (L1) and Brandon's 'I already like this place.' (L3) fit P3 (Eva looks up, Brandon looks to the meal line), but they come after Kayla's P4 greeting. All four lines sit in P4; P1-P3 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P02

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 7, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla holds a small meal board and charcoal beside the communal kitchen. | L0 Kayla Simmons: "Names if you're eating." [CLEAR] |
| 2 | Each traveler gives a name. Nobody flinches at Brandon Mack or offers a replacement. | L1 Brandon: "Brandon Mack." [CLEAR]<br>L2 Eva: "Eva O'Learly." [CLEAR]<br>L3 Jessie: "Jessie Petrescu." [CLEAR]<br>L4 Raina: "Raina James." [CLEAR]<br>L5 Samuel: "Samuel Hayes." [CLEAR] |
| 3 | Eva waits after Brandon's introduction as though expecting a second beat that never comes. | (none) |
| 4 | Kayla points them toward chores and food rather than asking about their pasts. | L6 Kayla Simmons: "Wash your hands. Supper is in twenty minutes." [CLEAR] |

Flags:

- Speakers not named in any panel action: Jessie (L3), Raina (L4), Samuel (L5).
- P3 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P03

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla walks them through the settlement while assigning sleeping space. | (none) |
| 2 | One family calls a vertical section 'the wall,' children call a low curve 'the black slide,' and a workshop uses another segment as a heat-resistant backing surface. | (none) |
| 3 | Raina asks whether locals call the entire structure a Sunforge. Kayla says travelers do more often than residents. | L0 Raina: "Do you call all of this a Sunforge?" [CLEAR]<br>L1 Kayla Simmons: "Some people do. Mostly visitors." [CLEAR] |
| 4 | Eva writes that down before asking why. | L2 Eva: "What do you call it?" [JUDGMENT: P4 'Eva writes that down before asking why'; her question is 'What', not 'why'.]<br>L3 Kayla Simmons: "Depends which part I am talking about." [JUDGMENT: Kayla's answer; P4.]<br>L4 Jessie: "That answer is going to annoy the notebook." [JUDGMENT: Jessie is named in no panel; her line closes P4.] |

Flags:

- Speakers not named in any panel action: Jessie (L4).
- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P04

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Samuel helps carry a meal tray into a bright back room where Alec rests near an open window. | (none) |
| 2 | Family members move in and out with laundry, food and ordinary conversation. | (none) |
| 3 | Alec is tired, sharp and irritated by how carefully everyone is speaking around him. | L0 Alec Damon: "If everybody lowers their voice again, I am going outside to die louder." [CLEAR]<br>L1 Samuel: "I can arrange a chair before you make it a threat." [JUDGMENT: Samuel's reply; P3.]<br>L2 Alec Damon: "You are the preacher." [JUDGMENT: Alec's reply; P3.]<br>L3 Samuel: "Today I am mostly carrying water." [JUDGMENT: Samuel's reply; kept in P3 since P4 is Brandon's water entrance.] |
| 4 | Brandon arrives with extra water and is introduced correctly, then leaves the focus on Alec. | (none) |

Flags:

- P1, P2, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P05

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla tells Samuel that Alec's daughter has been sleeping with cousins at the settlement edge and will not cross his doorway. | (none) |
| 2 | Samuel finds Jessie checking the rig rather than treating the stop as automatically indefinite. | (none) |
| 3 | He asks for time and states why. | L0 Samuel: "I need a few days here. I am asking before I decide for everybody." [CLEAR]<br>L1 Jessie: "For what?" [JUDGMENT: Jessie's question; P3.]<br>L2 Samuel: "Alec's daughter will not come inside. He may not have many days left." [CLEAR] |
| 4 | Eva notices that Samuel now asks before turning a community's problem into the group's route decision. | L3 Eva: "You want to fix it?" [JUDGMENT: Eva's question as she notices Samuel's change (P4).]<br>L4 Samuel: "I want to see whether they will speak." [JUDGMENT: Samuel's reply; P4.]<br>L5 Jessie: "Stay as long as the conversation needs. The rig can wait." [JUDGMENT: Jessie's decision closes P4.] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P06

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla briefs Samuel while they carry chairs under the structure's shade. | L0 Kayla Simmons: "He sold the orchard without asking her." [JUDGMENT: P1: Kayla briefs Samuel.] |
| 2 | Alec sold a small orchard parcel during a bad season to cover community debts, believing necessity gave him the right to decide alone. | L1 Samuel: "Why?" [JUDGMENT: Samuel's question leads into the P2 sale.]<br>L2 Kayla Simmons: "The settlement owed grain and medicine after the bad season." [CLEAR] |
| 3 | His daughter believed the land belonged to a shared family future and heard his decision as proof her plans never mattered. | (none) |
| 4 | Samuel refuses to reduce the conflict to pride and asks whether both facts can be true. | L3 Samuel: "Necessary does not always mean harmless." [CLEAR]<br>L4 Kayla Simmons: "Try telling Alec that before breakfast." [JUDGMENT: Kayla's reply; P4.] |

Flags:

- P3 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P07

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | At a shaded card table, Brandon loses a small pile of coins to three Saint Oren's regulars. | (none) |
| 2 | He studies the cards as though they personally betrayed him. | (none) |
| 3 | Eva watches from nearby, delighted by a weakness that has nothing to do with false identities. | L0 Eva: "I thought you'd be good at cards." [CLEAR]<br>L1 Brandon: "Why?" [JUDGMENT: Brandon's reply; P3.]<br>L2 Eva: "You watch everybody." [JUDGMENT: Eva's reply; P3.] |
| 4 | Jessie joins specifically to watch him lose another hand. | L3 Jessie: "Apparently not the cards." [CLEAR]<br>L4 Brandon: "The cards are poorly designed." [JUDGMENT: Brandon's reply; P4.] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P08

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon and Samuel carry Alec's chair outside carefully, following Alec's impatient instructions. | (none) |
| 2 | Alec settles beneath the broad shade and watches people work. | (none) |
| 3 | He admits he still thinks selling the orchard was necessary and regrets telling his daughter her anger proved she was selfish. | L0 Alec Damon: "I would sell it again." [CLEAR] |
| 4 | Brandon says necessity and cruelty can occupy the same decision. | L1 Brandon: "Then apologize for the part you would not repeat." [JUDGMENT: P4: Brandon's answer; the action phrases it as 'necessity and cruelty can occupy the same decision'.]<br>L2 Alec Damon: "You make that sound easy." [JUDGMENT: Alec's reply; P4.]<br>L3 Brandon: "I did not say easy." [JUDGMENT: Brandon's reply; P4.] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P09

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva notes another full day without recognition while watching Brandon laugh at a terrible joke from a card opponent. | (none) |
| 2 | Jessie asks what theory Brandon's bad temper over cards supports. | L0 Jessie: "You're waiting for something strange and missing how bad he is at losing." [JUDGMENT: Jessie's line is the P2 beat, but as a statement, not the question the action describes.]<br>L1 Eva: "He is a terrible loser." [JUDGMENT: Eva's reply; P2.] |
| 3 | Eva admits she has been watching for strangeness so intently that ordinary behavior feels like wasted observation. | L2 Jessie: "Useful data." [JUDGMENT: Jessie's 'Useful data'; part of the exchange that becomes Eva's P3 admission.]<br>L3 Eva: "Not for the mystery." [JUDGMENT: Eva's 'Not for the mystery' is the nearest line to her P3 admission.] |
| 4 | Jessie tells her ordinary behavior is exactly how they learn who Brandon is when nobody else defines him. | L4 Jessie: "Maybe for the person." [CLEAR] |

Flags:

- P2 says 'Jessie asks what theory Brandon's bad temper over cards supports'; the dialogue (L0) is a statement ('You're waiting for something strange...'). P3's admission (ordinary behavior feels like wasted observation) is only implied by L3.
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P10

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla brings Raina two practical guest books used for meal counts and bed assignments. | (none) |
| 2 | Raina scans names, brief origin notes and dates, looking for Brannock, Diaz, Merritt, Surveyor and descriptions matching Brandon. | (none) |
| 3 | Eva helps without turning every dark-haired traveler into evidence. | (none) |
| 4 | The books contain ordinary repetitions of common names and no convincing precursor. | L0 Raina: "Nothing in four years of guest books." [CLEAR]<br>L1 Eva: "That feels statistically useful." [JUDGMENT: Eva's reaction; P4.]<br>L2 Kayla Simmons: "It feels like bookkeeping to me." [JUDGMENT: Kayla's reply; P4.]<br>L3 Raina: "Bookkeeping is often more useful than stories." [JUDGMENT: Raina's reply; P4.] |

Flags:

- The dialogue is all result (P4); P1-P3 (Kayla brings books, Raina scans, Eva helps) receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P11

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina spreads maps beneath the immense structure, marking prior communities and nearby dark remnants. | (none) |
| 2 | She circles Saint Oren's as the largest exposed structure they have encountered. | L0 Raina: "If the structure matters, this should be the loudest place we've seen." [CLEAR] |
| 3 | Eva offers possible modifiers: wrong kind, wrong orientation, wrong time. | L1 Eva: "Maybe it is the wrong kind." [CLEAR] |
| 4 | Jessie warns that a theory that survives every non-event by adding a new exception is becoming hard to test. | L2 Jessie: "How many kinds do you get before the theory stops meaning anything?" [CLEAR]<br>L3 Raina: "Fewer than I am tempted to invent." [JUDGMENT: Raina's reply; P4.] |

Flags:

- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P12

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla overhears the theory discussion while carrying a basket and asks what exactly they mean by 'the structure.' | L0 Kayla Simmons: "You keep saying Sunforge like it is one thing." [CLEAR] |
| 2 | She identifies sections incorporated at different times and a detached piece hauled from another location generations ago. | (none) |
| 3 | Raina says the material and ribbed forms appear related. | L1 Raina: "Same material. Similar structural forms." [CLEAR] |
| 4 | Kayla says related does not mean identical in history, use or cause. | L2 Kayla Simmons: "That tells me what your eyes group together." [JUDGMENT: P4: Kayla's answer, worded differently from the action ('related does not mean identical...').]<br>L3 Jessie: "Travelers understand breadth. People here understand depth." [JUDGMENT: Jessie is named in no panel; P4.]<br>L4 Eva: "We may be flattening the categories before we even test them." [JUDGMENT: Eva is named in no panel; P4.] |

Flags:

- P2 (Kayla identifies sections incorporated at different times) has no line.
- Speakers not named in any panel action: Jessie (L3), Eva (L4).
- P2 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P13

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Morning: Jessie helps repair a pump bracket. | L0 Eva: "Day three. Still nothing about Brandon." [JUDGMENT: Eva is named in no panel; her day-three line opens the montage.] |
| 2 | Midday: Brandon loses another card hand and pays without grace. | L1 Brandon: "I object to the word nothing." [JUDGMENT: Brandon objects in his own P2 card-loss beat.]<br>L2 Jessie: "He lost money again." [CLEAR] |
| 3 | Afternoon: Samuel sits with Alec while his daughter remains visible across the courtyard but does not enter. | (none) |
| 4 | Evening: Raina crosses out a line on her map rather than drawing a new one. | L3 Raina: "That recurrence is stronger than my Sunforge correlation." [CLEAR] |

Flags:

- P3 shows Samuel sitting with Alec, with Alec's daughter visible, but Alec is not in the scene's `characters` cast list (and the daughter has no character entry), so the cast block carries no Alec reference.
- Speakers not named in any panel action: Eva (L0).
- P3 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P14

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Late afternoon: Alec's daughter stands outside the open doorway while Alec sits inside where he can see her. | (none) |
| 2 | Samuel is positioned between them at first, then deliberately moves his chair aside. | (none) |
| 3 | Alec asks Samuel to explain why he sold the orchard. Samuel tells him to explain it himself. | L0 Alec Damon: "Tell her why I did it." [CLEAR]<br>L1 Samuel: "She came to hear you, not me." [CLEAR] |
| 4 | The daughter enters one step, enough to make direct speech possible. | L2 Daughter: "I know why you sold it. I came because you never cared what it cost me." [JUDGMENT: The daughter's reply opens P4 (she steps in, making direct speech possible).]<br>L3 Alec Damon: "Then come inside and tell me the rest." [JUDGMENT: Alec's invitation; P4.] |

Flags:

- 'Daughter' speaks (L2) but has no character entry and is not in the scene's `characters` cast list; she appears in P1 and P4.
- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P15

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Samuel sits farther back while father and daughter face each other. | (none) |
| 2 | The daughter distinguishes losing the orchard from being told her future did not count. | L0 Daughter: "You sold the land and then told me caring about it made me selfish." [CLEAR] |
| 3 | Alec admits he called her selfish because he was afraid the community debt would destroy people he felt responsible for. | L1 Alec Damon: "I was trying to keep people fed." [CLEAR]<br>L2 Daughter: "You were also deciding that my plans were expendable." [JUDGMENT: The daughter's 'plans were expendable' is the P2 distinction, but it follows Alec's P3 line.] |
| 4 | Neither retracts the underlying disagreement. | L3 Alec Damon: "I did that part badly." [JUDGMENT: Alec's partial admission fits P4 (neither retracts the underlying disagreement).] |

Flags:

- 'Daughter' speaks (L0, L2) but has no character entry and is not in the scene's `characters` cast list (cast is Samuel and Alec only).
- P3 says Alec 'admits he called her selfish because he was afraid...'; the dialogue has no such admission (L1 'I was trying to keep people fed.', L3 'I did that part badly.').
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P16

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The daughter moves her chair closer but not beside Alec's. | (none) |
| 2 | Samuel quietly leaves the room once they no longer need him to keep speech moving. | (none) |
| 3 | Kayla asks in the hallway whether they made peace. | L0 Kayla Simmons: "Did they make peace?" [CLEAR]<br>L1 Samuel: "They finally said what they were angry about." [JUDGMENT: Samuel's answer; P3.]<br>L2 Kayla Simmons: "Did it help?" [JUDGMENT: Kayla's follow-up; P3.] |
| 4 | Samuel answers with the narrower result. | L3 Samuel: "A little. That is what they had time for." [CLEAR] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P17

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Outside the house, Brandon, Eva, Jessie and Kayla eat late stew at a small table. | (none) |
| 2 | Through the open doorway, Alec's family is visible as ordinary silhouettes talking and sitting together; no private dialogue is supplied. | (none) |
| 3 | Samuel joins the outside table and discovers the stew is cold because he missed supper. | L0 Kayla Simmons: "You missed the stew while it was edible." [CLEAR]<br>L1 Samuel: "I was occupied." [CLEAR] |
| 4 | The group talks about food and tomorrow's weather rather than turning death into a mystery cue. | L2 Brandon: "It was not much better earlier." [JUDGMENT: P4: food talk; Brandon's reply.]<br>L3 Jessie: "He is angry because he lost at cards before supper." [JUDGMENT: Jessie's tease; P4.] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P18

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Night beneath the huge black structure; most of Saint Oren's is dark except for the Damon house. | (none) |
| 2 | Samuel walks from the house to the travelers' sleeping area. | (none) |
| 3 | The others wake enough to understand his expression. | L0 Samuel: "Alec died after midnight." [CLEAR]<br>L1 Brandon: "Was his daughter with him?" [JUDGMENT: Brandon is named in no panel; his question; P3.]<br>L2 Samuel: "She stayed." [JUDGMENT: Samuel's answer; P3.]<br>L3 Jessie: "Then we help in the morning." [JUDGMENT: Jessie is named in no panel; kept in P3 so P4 stays Raina's silent beat.] |
| 4 | Raina closes the notebook in her lap without writing anything. | (none) |

Flags:

- Speakers not named in any panel action: Brandon (L1), Jessie (L3).
- P1, P2, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P19

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Morning burial at a modest grave area beyond the largest shade. | (none) |
| 2 | Family and community members do most of the speaking and physical work. | (none) |
| 3 | Samuel offers a brief closing only after Kayla gestures for him to do so. | L0 Kayla Simmons: "Say something short. He disliked long funerals." [CLEAR]<br>L1 Samuel: "Alec was difficult to love quietly. You loved him anyway. Carry the parts worth carrying." [CLEAR] |
| 4 | Brandon helps fill earth afterward; Eva carries water to older mourners; Jessie repairs a loose cart wheel nearby because life continues. | (none) |

Flags:

- P1, P2, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P20

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina sits beneath the black rib reviewing four days of notes. | (none) |
| 2 | She has recorded ordinary observations, names and local categories but no event matching her emerging correlation. | L0 Raina: "Largest structure. Four days. No identity event." [CLEAR] |
| 3 | Eva asks whether an empty result counts. | L1 Eva: "No Rider either." [JUDGMENT: P3 is Eva's question, but her line is a statement ('No Rider either').]<br>L2 Jessie: "Then the structure is not sufficient by itself." [JUDGMENT: Jessie is named in no panel; her conclusion continues P3.] |
| 4 | Brandon passes with a tray and tells them not to turn his bad card record into a control variable. | L3 Brandon: "I was hoping the conclusion would be that I can stay somewhere four days without becoming evidence." [JUDGMENT: P4: Brandon passes with a tray; his line does not match the action's wording.] |

Flags:

- P4 says Brandon 'tells them not to turn his bad card record into a control variable'; his line (L3) is 'I was hoping the conclusion would be that I can stay somewhere four days without becoming evidence.' P3's 'Eva asks whether an empty result counts' is not spoken (L1 is 'No Rider either.'). These look like an earlier draft of the dialogue.
- Speakers not named in any panel action: Jessie (L2).
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Kayla returns each traveler to the meal board long enough to settle what they owe in chores and supplies. | (none) |
| 2 | Jessie jokes about Brandon's coffee and card habits. | L0 Jessie: "We learned Brandon hates sweet coffee, does not cheat and is awful at cards." [CLEAR]<br>L1 Brandon: "The cards were awful." [JUDGMENT: Brandon's reply; P2.] |
| 3 | Raina calls the Brandon pattern quiet here. | L2 Raina: "The Brandon pattern stayed quiet here." [CLEAR] |
| 4 | Samuel distinguishes an uneventful mystery from an uneventful community. | L3 Samuel: "Alec died. Saint Oren's was not quiet." [CLEAR]<br>L4 Eva: "Brandon got four ordinary days." [JUDGMENT: Eva is named in no panel; P4.]<br>L5 Brandon: "I recommend it." [JUDGMENT: Brandon's reply; P4.] |

Flags:

- Speakers not named in any panel action: Eva (L4).
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The five travelers move out together, with Raina and Samuel now fully on the same road rather than staged ahead or behind. | (none) |
| 2 | Eva looks back at the immense structure and closes her notebook rather than adding a speculative qualifier. | L0 Eva: "The biggest one gave us nothing." [CLEAR] |
| 3 | Raina leaves Saint Oren's marked as a negative case on the map. | L1 Raina: "It gave us a limit on the theory." [CLEAR]<br>L2 Jessie: "Limits are useful." [JUDGMENT: Jessie is named in no panel; P3.]<br>L3 Brandon: "So was supper." [JUDGMENT: Brandon is named in no panel; kept in P3 so P4 stays the road-ahead image.] |
| 4 | Ahead, multiple roads begin converging toward the Rookery. | (none) |

Flags:

- Speakers not named in any panel action: Jessie (L2), Brandon (L3).
- P1, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E09_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e09.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 7; CLEAR 0, JUDGMENT 7

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "The biggest Sunforge yet gave them four days of absolutely nothing." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "That is data too." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "Unfortunately, the next stop is the Rookery." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "Roads cross there." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "Travelers collect there." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "And depending on how badly you want a pattern, almost anybody can start looking like evidence." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "NEXT: THE ROOKERY" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-PAGE ART-DIRECTED SPLASH'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository and set promptPanelMode "clean" on every listed unit, including the covers, editorials and teasers recommended NOT to switch, so that every mapping was tested (75 units: 25 per issue). I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line appears exactly once in the assembled text, verbatim and in its original order, with its 'Panel N —' prefix matching the proposed panel, and every panel action appears verbatim as 'Panel N: <action>'. Compared with the current original-mode output from the same commit, the only lines removed are the reformatted panel and dialogue lines, and no other lines were added.
