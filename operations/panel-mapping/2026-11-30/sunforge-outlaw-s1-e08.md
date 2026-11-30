# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 8 (`sunforge-outlaw::sunforge-outlaw-s1-e08`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 40, JUDGMENT 79 across 25 units.

## SUN_S1E08_COVER

- File: `data/shows/sunforge-outlaw-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-bleed portrait comic cover. No interior panel grid, no recap montage, no generic cast-lineup poster, and no process or infographic framing. | (none) |
| 2 | PRIMARY SELLING IDEA: The entire uneasy traveling group is together now—and one tiny figure on a distant white ridge refuses to behave like ordinary distance. | (none) |
| 3 | CAMERA / COMPOSITION: Very wide vertical landscape composition with enormous sky, but stage the five travelers as a readable compact foreground/midground cluster rather than anonymous dots. Use different silhouettes: Brandon's dark duster, Eva's small hooded form, Jessie's goggles/utility shape, Raina's polished tracker gear, Samuel's worn preacher layers. Their shared eyeline leads to one tiny Rider high on the ridge. | (none) |
| 4 | HUMAN FOCAL HIERARCHY: The group should show a new, uneasy social arrangement: Raina and Samuel are physically with Brandon/Eva/Jessie, not operating ahead. Their distinct silhouettes and reactions make the reader want to know this strange traveling company. The Rider remains unreadable. | (none) |
| 5 | COMMUNITY / WORLD RICHNESS: There is intentionally no local community here; the richness comes from the traveling ensemble itself. Preserve the accumulated differences in costume, age, scale and body language rather than reducing them to generic desert silhouettes. | (none) |
| 6 | LIGHT / PALETTE / MATERIALS: Bleached high light, pale terrain, dark human silhouettes with controlled material detail. No supernatural color cast. Atmospheric perspective must be physically believable. | (none) |
| 7 | SYMBOLIC SUPPORT: Distance is the concept, but the people measuring it with their eyes make the concept emotionally legible. | (none) |
| 8 | THUMBNAIL READ: At small size, read as a distinct five-person traveler cluster on the road and one tiny Rider separated by a huge clean field of distance. | (none) |
| 9 | TRADE-DRESS ZONE: Preserve the established Issue 1 masthead and cover-brand architecture. Keep the upper masthead area readable and uncluttered; do not place a key face, hand, or central story object where the logo must cover it. | (none) |
| 10 | SPOILER CEILING: Do not show multiple Rider positions, failed approach geometry, the closer evening appearance, or the morning Rider behind them. | (none) |
| 11 | MUST INCLUDE: readable five-person traveling group; one tiny Rider only; credible layered ridge distances; Raina and Samuel visibly traveling with the others. | (none) |
| 12 | MUST AVOID: anonymous foreground dots; multiple Riders; glow; portal effects; warped horizon; spectral anatomy; generic posse pose. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-bleed portrait comic cover'.

## SUN_S1E08_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 12; CLEAR 0, JUDGMENT 12

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "Distance is supposed to be one of the honest things." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "A mile is a mile." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "A ridge is where you left it." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "Walk toward something and, eventually, it gets closer." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "The Sunfields have been strange in ways people can explain: bad memory, good gossip, grief, manipulation, coincidence." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "Those explanations have carried the story a long way." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "On the Long Mile, there is a rider on a white ridge." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "Nobody knows who he is." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "For now, that is not the unsettling part." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L10 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L11 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-PAGE ART-DIRECTED SPLASH'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P01

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 0, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide Long Mile: the rig moves through pale open terrain while two figures approach from a rear trail. | (none) |
| 2 | Raina and Samuel catch up on foot and mount, dusty enough to look like travelers rather than pursuers. | L0 Raina: "I want to stop working ahead of you." [JUDGMENT: P2: Raina and Samuel catch up; Raina's opening request.] |
| 3 | Their bedrolls remain separate from the rig while they talk, visually preserving the provisional relationship. | L1 Jessie: "You already stopped being allowed to." [JUDGMENT: P3: they talk with bedrolls separate; Jessie's reply.]<br>L2 Samuel: "Then let us travel where you can see us." [JUDGMENT: Samuel's proposal continues P3.] |
| 4 | Brandon lets Jessie decide because it is her vehicle and her fuel. | L3 Brandon: "That would simplify several conversations." [JUDGMENT: Brandon speaks in P4, but his line does not defer to Jessie as the action says.] |

Flags:

- P4 says 'Brandon lets Jessie decide because it is her vehicle and her fuel', but Jessie has already answered in L1, and Brandon's line ('That would simplify several conversations.') gives no deferral.
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P02

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The group walks beside the rig while Jessie lists conditions without stopping the day's travel. | L0 Jessie: "No going ahead. No notes left for towns. No helpful strangers prepared for us." [CLEAR] |
| 2 | Raina closes the notebook she once used to plan encounters and puts it away. | L1 Raina: "I won't go ahead." [CLEAR] |
| 3 | Samuel agrees not to initiate conversations about Brandon with communities they have not yet reached. | L2 Samuel: "I won't plant another identity." [CLEAR] |
| 4 | Eva points out that ordinary conversation will still spread their presence once people see them. | L3 Eva: "People can still gossip after we arrive." [CLEAR]<br>L4 Jessie: "People are allowed to be people. You two are done engineering them." [JUDGMENT: Jessie's reply to Eva closes P4.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P03

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 3, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | The conversation continues while a tiny rider silhouette becomes visible high on a white ridge far to the south. | (none) |
| 2 | Eva is the first to notice because she is scanning the horizon while others watch one another. | L0 Eva: "There's a rider on the south ridge." [CLEAR]<br>L1 Jessie: "How far?" [JUDGMENT: Jessie is named in no panel; her question continues P2.]<br>L2 Eva: "About a mile." [JUDGMENT: Eva's estimate; P2.] |
| 3 | Raina uses brass optics but cannot resolve face, clothing detail or mount beyond an ordinary rider-like shape. | L3 Raina: "Less than that." [CLEAR] |
| 4 | Brandon looks once and returns attention to the road. | L4 Brandon: "Coming toward us?" [JUDGMENT: Brandon's question; P4 is Brandon's look.]<br>L5 Eva: "They're holding position." [JUDGMENT: Eva's answer inside the P4 exchange.]<br>L6 Brandon: "Then let them have the ridge." [CLEAR] |

Flags:

- Speakers not named in any panel action: Jessie (L1).
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P04

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 0, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina identifies a split white stone below the ridge and a dark notch beyond it as fixed reference points. | (none) |
| 2 | Eva estimates the ridge at one mile; Raina estimates closer to three quarters. | (none) |
| 3 | They mark their current position with a cairn at the road edge. | L0 Eva: "We don't have to chase them. The road is already taking us closer." [JUDGMENT: Eva's 'the road is already taking us closer' is the P4 idea, but the cairn in P3 is the test the pair agree on; placed in P3 to spread the exchange.]<br>L1 Raina: "Then we can test the distance without changing course." [JUDGMENT: Raina's 'test the distance without changing course' matches the P3 cairn marker.] |
| 4 | The group continues on its normal route, which angles naturally toward the southern terrain for the next stretch. | L2 Eva: "You made that sound less exciting than it is." [JUDGMENT: Eva's aside as the group continues (P4).]<br>L3 Raina: "That is intentional." [JUDGMENT: Raina's reply; P4.] |

Flags:

- P2 says 'Eva estimates the ridge at one mile; Raina estimates closer to three quarters', but those estimates are not on this page (they are spoken on P03, L2-L3). P1 and P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P05

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva and Raina descend into a shallow dry wash while Jessie and Samuel guide the rig through the easier crossing. | (none) |
| 2 | The ridge disappears briefly behind the wash wall. | (none) |
| 3 | When they climb out, the same silhouette appears against the same notch with nearly the same apparent scale. | L0 Eva: "We should be closer by now." [CLEAR]<br>L1 Raina: "Close enough that I shouldn't still be estimating the same distance." [JUDGMENT: Raina's reply on climbing out; P3.] |
| 4 | Eva looks back at the distant cairn and realizes how much ground they actually covered. | L2 Jessie: "Heat can lie to your eyes." [JUDGMENT: Jessie's heat explanation as Eva looks back (P4).]<br>L3 Raina: "It can. Keep that explanation alive." [JUDGMENT: Raina's reply; P4.] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P06

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon joins Eva and Raina near a distinctive split stone visible from the earlier marker. | (none) |
| 2 | They compare the stone's changed angle and the ridge notch's larger scale, confirming real forward movement. | (none) |
| 3 | The Rider remains a small silhouette farther up the same visual line. | (none) |
| 4 | Brandon suggests the figure may have moved while hidden by terrain. | L0 Brandon: "We lost sight of them in the wash." [CLEAR]<br>L1 Eva: "Long enough to move backward?" [JUDGMENT: Eva's question continues the P4 hypothesis.]<br>L2 Brandon: "Long enough to move somewhere." [CLEAR]<br>L3 Raina: "That is still better than assuming distance changed." [JUDGMENT: Raina's line answers the P4 hypothesis.] |

Flags:

- All four lines are the P4 hypothesis; P1-P3 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P07

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | The road divides around a low rise. Jessie identifies a southern cut that rejoins the main route later and passes near the ridge. | (none) |
| 2 | Eva argues they can investigate without sacrificing the day's destination. | L0 Eva: "The south cut reaches that ridge and joins the road again." [JUDGMENT: Eva describes the south cut; in P1 the action gives that identification to Jessie, while P2 is Eva's argument.]<br>L1 Jessie: "It costs an hour if the ground is decent." [JUDGMENT: Jessie's cost estimate continues the P2 argument.] |
| 3 | Samuel prefers the main road but does not try to overrule the group. | (none) |
| 4 | Brandon agrees to the southern cut only because it is still a legitimate route, not a chase across open ground. | L2 Brandon: "One ridge. Then we go back to traveling somewhere." [CLEAR]<br>L3 Samuel: "I would prefer somewhere." [JUDGMENT: Samuel's preference is the P3 beat, but it follows Brandon's P4 line.] |

Flags:

- P1 says 'Jessie identifies a southern cut that rejoins the main route', but in the dialogue Eva says it (L0). Jessie's only line is the hour's cost.
- Action order and dialogue order disagree: Samuel's P3 beat (he prefers the main road) is spoken last (L3), after Brandon's P4 agreement. With dialogue order kept, P3 receives no line.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P08

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 1, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Jessie points out the split stone now at arm's reach and the exact notch overhead. | L0 Jessie: "This is the ridge." [CLEAR] |
| 2 | Brandon scratches a small temporary mark in loose dust beside the stone rather than on the rock itself. | (none) |
| 3 | The crest ahead is empty. | L1 Eva: "Then they moved." [JUDGMENT: P3 'The crest ahead is empty'; Eva's inference.] |
| 4 | Eva climbs the last few yards expecting tracks or a rider beyond the top. | L2 Raina: "Let's see whether the ground agrees." [JUDGMENT: Raina is named in no panel; her line leads Eva's climb in P4.] |

Flags:

- Speakers not named in any panel action: Raina (L2).
- P2 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P09

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina kneels at the crest, examining hard pale ground broken by stone and wind-scoured patches. | (none) |
| 2 | Eva looks for a line of prints down either side and finds none. | L0 Eva: "Nothing came down this side." [CLEAR] |
| 3 | Brandon points out several places where even their own footsteps barely register. | (none) |
| 4 | Raina records 'no visible tracks' rather than 'no tracks.' | L1 Raina: "Nothing left a mark we can see." [CLEAR]<br>L2 Brandon: "Those are not the same claim." [JUDGMENT: Brandon's P3 beat (footsteps barely register) is not spoken; his line answers Raina's P4 distinction.]<br>L3 Eva: "I know. I dislike the careful version." [JUDGMENT: Eva's reply closes P4.] |

Flags:

- P3 (Brandon points out that their own footsteps barely register) has no matching line; Brandon's line (L2) answers Raina's L1, so it sits in P4. P1 and P3 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P10

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 0, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva reaches the crest and looks across the next shallow basin. | (none) |
| 2 | On a farther ridge, another unreadable rider silhouette stands against the sky. | (none) |
| 3 | The whole group gathers without rushing forward. | L0 Samuel: "Could be another rider." [JUDGMENT: P3: the whole group gathers; Samuel's line opens the exchange.]<br>L1 Raina: "Could be." [JUDGMENT: Raina's reply; P3.]<br>L2 Brandon: "Two people can own the same kind of hat." [JUDGMENT: Brandon's reply; P3.]<br>L3 Eva: "You don't sound convinced." [JUDGMENT: Eva's reply; P3.]<br>L4 Brandon: "I don't sound decided." [JUDGMENT: Brandon's reply; P3.] |
| 4 | Composition must preserve the possibility of a second ordinary rider; no visual duplication effect or supernatural cue. | (none) |

Flags:

- P4 ('Composition must preserve the possibility of a second ordinary rider; no visual duplication effect or supernatural cue.') is an art-direction note, not a panel beat. Clean mode will label it 'Panel 4', and the image model may draw an empty fourth panel. The publisher may prefer it merged into P2 or P3 by the author.
- Speakers not named in any panel action: Samuel (L0), Raina (L1), Brandon (L2, L4).
- P1, P2, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P11

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | They shelter briefly in the lee of the ridge while the distant silhouette remains visible. | (none) |
| 2 | Eva lists possibilities. Raina rejects only claims that contradict observed facts, not possibilities she finds unlikely. | L0 Eva: "Mirage. Second rider. Hidden trail. We judged the distance badly." [CLEAR] |
| 3 | Jessie notes that heat shimmer can distort size and position without making geography impossible. | L1 Jessie: "Heat can move an image without moving the person." [CLEAR]<br>L2 Raina: "None of those explanations fits every observation yet." [JUDGMENT: Raina's rejection is described in P2, but it follows Jessie's P3 line.] |
| 4 | Brandon eats while they theorize, refusing to elevate the stranger above the rest of the day. | L3 Brandon: "Then don't marry one." [JUDGMENT: Brandon eats while they theorize (P4); his line.] |

Flags:

- Action order and dialogue order disagree slightly: Raina's response (P2 in the action) is spoken after Jessie's P3 heat line; it is placed in P3.
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P12

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The southern cut descends back toward the main road while the farther ridge remains in view. | (none) |
| 2 | Eva argues that one more approach could distinguish a second rider from impossible distance. | L0 Eva: "One more ridge would tell us more." [CLEAR] |
| 3 | Brandon points out that curiosity is not automatically permission to pursue somebody across open country. | L1 Brandon: "It might tell us the stranger wanted to be left alone." [CLEAR]<br>L2 Eva: "We finally have something that does not fit." [JUDGMENT: Eva's reply in the P3 argument.]<br>L3 Brandon: "That does not make the person ours." [JUDGMENT: Brandon's 'does not make the person ours' completes the P3 point.] |
| 4 | Samuel unexpectedly agrees with Brandon, having recently learned what investigation can do to people treated as material. | L4 Samuel: "He is right about that part." [CLEAR] |

Flags:

- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P13

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Late light over a small roadside camp: bedrolls, cooking pot, rig checks and tired bodies. | (none) |
| 2 | Brandon repairs a strap. Jessie checks a wheel hub. Samuel cooks something unambitious. | (none) |
| 3 | Eva and Raina compare their notes but do not leave camp to investigate. | L0 Eva: "I still think we should have tried another approach." [CLEAR]<br>L1 Raina: "Tomorrow's position may tell us more than chasing tonight would." [CLEAR]<br>L2 Brandon: "That sounds like patience." [JUDGMENT: Brandon's comment from camp; kept in P3 so P4 stays a quiet ridge image.]<br>L3 Raina: "Do not make it ceremonial." [JUDGMENT: Raina's reply; P3.] |
| 4 | The southern ridge line is behind them and partly obscured by terrain. | (none) |

Flags:

- P1, P2, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P14

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Jessie looks past Brandon while reaching for a tool and stops. | L0 Jessie: "Don't turn around quickly." [CLEAR]<br>L1 Brandon: "You know that makes everybody turn around." [JUDGMENT: P1: Brandon is the man Jessie looks past; his reply.] |
| 2 | On a low rise north of the southern ridges, a rider silhouette stands much closer than the earlier figure. | (none) |
| 3 | The group does not draw weapons or surround the camp; the figure has made no threatening move. | (none) |
| 4 | Eva turns slowly to confirm what Jessie saw. | L2 Eva: "That is a lot closer." [CLEAR]<br>L3 Raina: "It is." [JUDGMENT: Raina is named in no panel; her confirmation closes P4.] |

Flags:

- Speakers not named in any panel action: Raina (L3).
- P2, P3 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P15

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 0, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina stares at the closer figure with none of her usual eagerness to measure or approach. | (none) |
| 2 | Samuel watches Raina rather than the Rider and remembers a cryptic entry from her old notes. | L0 Samuel: "This is what happened at Red Wash." [JUDGMENT: P2: Samuel remembers the entry from Raina's notes; he states it.] |
| 3 | He asks about Red Wash, a place Eva and Jessie have never heard mentioned. | L1 Eva: "What happened at Red Wash?" [JUDGMENT: P3 is the Red Wash question; in the dialogue Eva asks it, not Samuel.]<br>L2 Raina: "I saw a rider I could not get closer to." [JUDGMENT: Raina's answer to the P3 question.] |
| 4 | Raina closes her optics instead of lifting them again. | L3 Jessie: "When?" [JUDGMENT: Jessie's question as Raina closes her optics (P4).]<br>L4 Raina: "Months before I met Samuel." [JUDGMENT: Raina's answer; P4.] |

Flags:

- P3 says Samuel 'asks about Red Wash, a place Eva and Jessie have never heard mentioned'. In the dialogue Samuel states it ('This is what happened at Red Wash.') and Eva asks ('What happened at Red Wash?').
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P16

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | The current Rider remains visible on the low rise while Raina speaks, making the account feel observational rather than a flashback spectacle. | L0 Raina: "I rode toward it until my horse was lathered." [JUDGMENT: P1 'while Raina speaks'; the lathered horse is the P4 beat but is spoken first.]<br>L1 Eva: "And the rider?" [JUDGMENT: Eva's question; P1.]<br>L2 Raina: "Farther away than when I started." [JUDGMENT: Raina's answer; P1.] |
| 2 | Raina says she first assumed a navigation error, then a mirage, then deliberate evasion. | (none) |
| 3 | She changed angles twice and used fixed rocks for bearings, but never reached the figure. | L3 Brandon: "You never reached the ridge?" [JUDGMENT: Brandon's ridge question leads into the P3 bearings.]<br>L4 Raina: "I reached every ridge I marked. The rider did not stay on them." [CLEAR] |
| 4 | She stopped because her horse was exhausted, not because she found an answer. | (none) |

Flags:

- Action order and dialogue order disagree: P4 ('She stopped because her horse was exhausted') is spoken first (L0). P2's sequence of explanations (navigation error, mirage, evasion) has no line. P2 and P4 receive no dialogue.
- Speakers not named in any panel action: Eva (L1), Brandon (L3).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P17

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks Raina to pin the date against the Brannock timeline. | L0 Eva: "This was before the Last Drop?" [CLEAR] |
| 2 | Raina uses her notebook to show Red Wash predates her first Brandon entry. | L1 Raina: "Before I knew Brandon's name." [CLEAR] |
| 3 | Samuel confirms he had not yet met Raina at that time. | L2 Samuel: "Before I knew Raina." [CLEAR] |
| 4 | Brandon notes that the earlier event may therefore have nothing to do with him at all. | L3 Brandon: "Then maybe the Rider has nothing to do with me." [CLEAR]<br>L4 Raina: "That possibility matters." [JUDGMENT: Raina's reply to Brandon; P4.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P18

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The Rider remains on the rise as dusk deepens; no glow, impossible silhouette effect or visible motion. | (none) |
| 2 | Eva proposes taking optics closer from a shallow gully. Raina says not to. | L0 Eva: "We could get closer without riding at them." [CLEAR]<br>L1 Raina: "Do not pursue it tonight." [CLEAR]<br>L2 Eva: "You are the one telling me to stop?" [JUDGMENT: Eva's reply in the P2 exchange.]<br>L3 Raina: "I already ran that experiment with a horse under me." [JUDGMENT: Raina's answer; P2.] |
| 3 | Brandon points out the stranger has had ample opportunity to approach and has chosen not to. | L4 Brandon: "Let the stranger decide whether there is a conversation." [CLEAR] |
| 4 | Jessie assigns ordinary watches for safety without making the Rider the sole reason for them. | (none) |

Flags:

- P1, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P19

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Blue-black night settles over the camp; the Rider's low rise becomes harder to separate from surrounding ground. | (none) |
| 2 | During Eva's watch, she can no longer tell whether the silhouette is present once the sky behind it darkens. | L0 Eva: "I can't tell whether they're still there." [CLEAR] |
| 3 | Brandon replaces her on watch and tells her to sleep rather than keep manufacturing certainty out of darkness. | L1 Brandon: "Then you don't know." [CLEAR]<br>L2 Eva: "That is becoming your favorite answer." [JUDGMENT: Eva's reply; P3.]<br>L3 Brandon: "It is useful when it is true." [JUDGMENT: Brandon's reply; P3.] |
| 4 | The night passes without attack, sound, hoofbeats or unexplained light. | (none) |

Flags:

- P1, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P20

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Dawn reveals the low rise clearly: no rider visible. | (none) |
| 2 | Eva uses optics and finds only rock and dry grass. | L0 Eva: "The rise is empty." [CLEAR] |
| 3 | Brandon pours coffee while Raina checks the ground around camp for any sign of a night approach and finds none. | L1 Brandon: "Then we can pack." [JUDGMENT: P3: Brandon pours coffee; his 'Then we can pack'.] |
| 4 | Jessie looks back along the road they traveled the previous day and stops packing. | L2 Jessie: "Look behind us." [CLEAR] |

Flags:

- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide view back along the road: a mounted silhouette stands several hundred yards away where the road rises. | (none) |
| 2 | No tracks leading into camp are implied; the figure is simply present on the road. | (none) |
| 3 | Samuel compares the apparent distance to the previous evening's rise. | L0 Samuel: "That is closer than last night." [CLEAR] |
| 4 | Raina has no explanation she trusts and does not pretend otherwise. | L1 Eva: "Do you have an explanation?" [JUDGMENT: Eva's question sets up Raina's P4 beat.]<br>L2 Raina: "Nothing I trust." [CLEAR]<br>L3 Jessie: "Do you have one you don't trust?" [JUDGMENT: Jessie's follow-up; P4.]<br>L4 Raina: "Several. None improve with saying them aloud." [CLEAR] |

Flags:

- Speakers not named in any panel action: Eva (L1), Jessie (L3).
- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva, Jessie, Raina and Samuel remain focused on the Rider while Brandon pours coffee into dented cups. | L0 Eva: "You want coffee now?" [CLEAR] |
| 2 | He sets one cup in front of Eva without looking back at the road. | L1 Brandon: "Especially now." [JUDGMENT: P2: he sets a cup in front of Eva; his reply.] |
| 3 | Jessie starts the rig. Nobody approaches the Rider and the Rider does not visibly approach them. | L2 Jessie: "Saint Oren's before noon if the road behaves." [CLEAR]<br>L3 Raina: "I am no longer using that phrase casually." [JUDGMENT: Raina's reply to Jessie; P3.]<br>L4 Brandon: "Then drink before the language gets worse." [JUDGMENT: Brandon's reply; kept in P3 so P4 stays the final travel image.] |
| 4 | Final panel: the group resumes travel toward Saint Oren's while the unreadable silhouette remains behind at an honest distance with no supernatural effect. | (none) |

Flags:

- P4 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E08_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e08.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 9; CLEAR 0, JUDGMENT 9

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "They walked toward the Rider." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "Distance did not behave." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "They stopped chasing." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "The Rider got closer." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "For the first time, Raina has no useful explanation." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "Ahead, Saint Oren’s sits beneath an enormous Sunforge." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "Eva has theories." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "The town has its own business." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "NEXT: FOUR QUIET DAYS" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-PAGE ART-DIRECTED SPLASH'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository and set promptPanelMode "clean" on every listed unit, including the covers, editorials and teasers recommended NOT to switch, so that every mapping was tested (75 units: 25 per issue). I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line appears exactly once in the assembled text, verbatim and in its original order, with its 'Panel N —' prefix matching the proposed panel, and every panel action appears verbatim as 'Panel N: <action>'. Compared with the current original-mode output from the same commit, the only lines removed are the reformatted panel and dialogue lines, and no other lines were added.
