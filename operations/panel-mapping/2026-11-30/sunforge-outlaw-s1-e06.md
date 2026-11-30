# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 6 (`sunforge-outlaw::sunforge-outlaw-s1-e06`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit of the issue with no approved draft and a multi-entry panelPlan (24 units; none has an approved draft). Dialogue order is never changed, so each panel holds a contiguous run of lines.

Totals: CLEAR 52, JUDGMENT 71 across 24 units.

## SUN_S1E06_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 13; CLEAR 0, JUDGMENT 13

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "If you want to know whether a story can grow without anyone feeding it, go back to where it started." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "The Last Drop should be simple." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "A half-heard name. A familiar face. A bad day turned into a better story after the witnesses had time to improve it." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "No preacher." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "No investigator." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "No experiment." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "Just people." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "Brandon left the Last Drop behind." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "Brannock did not." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L10 CAPTION: "Now they’re going back to see what stayed." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L11 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L12 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P01

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The rig travels against its recent direction, making the return feel intentional rather than incidental. | (none) |
| 2 | Eva reviews the competing explanations: ordinary rumor growth, later Samuel contamination, or some other source. | L0 Eva: "If Samuel never touched the first Brannock story, this is our cleanest case." [CLEAR: P2 is Eva reviewing the explanations.] |
| 3 | Jessie points out that the Last Drop is useful precisely because they know how the first mistake happened. | L1 Jessie: "Cleanest is generous. We know where the first mistake came from." [CLEAR: P3 is Jessie on why the Last Drop is useful.] |
| 4 | Brandon is less interested in theory than whether Tomas survived and whether Marcus still controls the town. | L2 Brandon: "I want to know whether Tomas is still alive." [CLEAR: P4 is Brandon asking about Tomas.]<br>L3 Eva: "That is also useful information." [JUDGMENT: Eva's reply continues P4.]<br>L4 Brandon: "It is useful to Tomas." [JUDGMENT: Brandon's close continues P4.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P02

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 1, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The Last Drop comes into view. More people occupy the porch than before, and Marcus's former enforcers no longer control the entrance. | (none) |
| 2 | On the exterior wall is a rough hand-painted figure in a dark coat cutting a hanging rope, larger and broader than Brandon. | (none) |
| 3 | Eva stops talking mid-thought because the image answers a question she had not thought to ask. | L0 Eva: "They painted him." [JUDGMENT: P3 is Eva reacting to the mural; the action says she stops talking mid-thought.]<br>L1 Jessie: "They painted somebody." [JUDGMENT: Jessie (named in no panel) answers Eva in P3.] |
| 4 | Brandon studies the mural without amusement. | L2 Brandon: "That is not an improvement." [CLEAR: P4 is Brandon studying the mural without amusement.] |

Flags:

- Speakers not named in any panel action: Jessie (L1).
- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P03

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | The trio crosses the same porch where Marcus's people once owned the best shade. Now workers, older locals and children occupy it casually. | (none) |
| 2 | A former enforcer carries a sack through the side door without receiving special attention. | (none) |
| 3 | Jessie notices the change before anyone explains it. | L0 Jessie: "Marcus lost the porch." [CLEAR: P3 is Jessie noticing the change.]<br>L1 Eva: "That sounds small." [JUDGMENT: Eva's reply continues P3.]<br>L2 Jessie: "It isn't if everybody used to ask his permission to sit there." [JUDGMENT: Jessie's explanation continues P3.] |
| 4 | Several people recognize Brandon, but reactions vary: curiosity, gratitude, confusion and one cheerful toast to Brannock. | L3 Local: "Brannock came back." [CLEAR: P4 is the cheerful toast to Brannock.]<br>L4 Brandon: "Brandon did." [JUDGMENT: Brandon's correction answers the P4 toast.] |

Flags:

- Speakers not named in any panel action: Eva (L1).
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L3).
- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P04

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Inside the saloon, Tomas carries a tray with some stiffness; rope scars remain visible above his collar. | (none) |
| 2 | He sees Brandon and smiles with uncomplicated recognition. | (none) |
| 3 | He calls him Brandon Mack loudly enough for nearby tables to hear. | L0 Tomas: "Brandon Mack. You came back." [CLEAR: P3 is Tomas calling him Brandon Mack.] |
| 4 | Brandon's relief at seeing Tomas alive briefly overrides his discomfort with the room. | L1 Brandon: "You look better standing." [CLEAR: P4 is Brandon's relief at seeing Tomas alive.]<br>L2 Tomas: "It feels better too." [JUDGMENT: Tomas's reply continues P4.]<br>L3 Eva: "You remember his real name." [JUDGMENT: Eva (named in no panel) speaks in P4.]<br>L4 Tomas: "He told us twice." [JUDGMENT: Tomas's reply continues P4.] |

Flags:

- Speakers not named in any panel action: Eva (L3).
- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P05

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | At a side table, Tomas describes the days after Brandon left. | L0 Brandon: "What happened to Marcus?" [JUDGMENT: Brandon's question opens Tomas's P1 account.]<br>L1 Tomas: "He stayed three days." [CLEAR: P1 is Tomas describing the days after Brandon left.] |
| 2 | Workers ignored one of Marcus's demands. A shopkeeper refused credit to his men. Two families moved their chairs onto the porch. | (none) |
| 3 | Marcus threatened consequences, but the audience no longer behaved like his threat was inevitable. | L2 Tomas: "Then he realized people were waiting to see what he would do instead of doing what he said." [CLEAR: P3 is the audience no longer treating Marcus's threat as inevitable.]<br>L3 Jessie: "Attention shifted." [JUDGMENT: Jessie (named in no panel) sums up the P3 beat.] |
| 4 | He packed and left before anyone had to fight him. | L4 Tomas: "So did the town." [JUDGMENT: Tomas's line goes with Marcus leaving (P4).] |

Flags:

- Speakers not named in any panel action: Jessie (L3).
- P2 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P06

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | At one table, a local retells the back-lot confrontation to visitors who were not there. | L0 Local: "Brannock walked around back because he heard Marcus was hanging a man." [CLEAR: P1 is the local retelling the confrontation.] |
| 2 | The story gives Brandon a deliberate entrance, a speech he never made and a clean political motive. | (none) |
| 3 | Eva quietly compares the retelling to what she witnessed. | L1 Eva: "He went around because he heard noise." [JUDGMENT: P3 is Eva comparing the retelling with what she saw; she says it aloud (see flag).] |
| 4 | Brandon refuses to correct every sentence because doing so would keep him at the center of the room all day. | L2 Local: "Then he cut Tomas down in front of everybody." [JUDGMENT: The local's retelling continues into Brandon's P4 beat.]<br>L3 Brandon: "That part happened." [CLEAR: P4 is Brandon choosing what to correct.]<br>L4 Local: "And told Marcus the town was finished with him." [JUDGMENT: The local's invented speech (P2 content) follows in the dialogue.]<br>L5 Brandon: "That part did not." [CLEAR: P4 is Brandon correcting only this.] |

Flags:

- P3 says Eva 'quietly compares' the retelling; in the dialogue she corrects the local aloud (L1). The local's invented speech (L4) is P2 content but follows Brandon's P4 line, so P2 receives no dialogue.
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L0, L2, L4).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P07

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva draws a simple sequence in her notebook while Tomas names who told whom. | L0 Tomas: "The scarred man told the bartender before you were out of sight." [CLEAR: P1 is Tomas naming who told whom.]<br>L1 Eva: "Then the bartender told the mill crew." [CLEAR: P1 is Eva drawing the sequence.] |
| 2 | The first retellings occurred before anyone from outside arrived. | (none) |
| 3 | Each step added interpretation: why Brandon intervened, whether he threatened Marcus and what Brannock supposedly wanted. | L2 Tomas: "The mill crew improved it." [CLEAR: P3 is each step adding interpretation ('improved it').] |
| 4 | Jessie points out that no single reteller invented the final legend. | L3 Jessie: "And everybody remembers the version they received, not the version that started it." [CLEAR: P4 is Jessie pointing out no single reteller invented it.]<br>L4 Eva: "Nobody needed a Samuel." [JUDGMENT: Eva's conclusion follows Jessie's P4 line.] |

Flags:

- P2 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P08

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva moves between tables asking people what they know about Brannock without confirming Brandon's identity. | (none) |
| 2 | One person says Brannock returned because Marcus killed his brother. Another says Marcus killed two brothers. A third says the brothers died somewhere else entirely. | L0 Local: "Marcus killed Brannock's brother years ago." [CLEAR: P2 is the first person's account of a brother.]<br>L1 Second Local: "Brothers. There were two." [CLEAR: P2 is the second person's two brothers.] |
| 3 | Tomas watches the contradictions with dry amusement. | L2 Tomas: "By supper the first day, he had one. By morning he had two." [CLEAR: P3 is Tomas's dry amusement.] |
| 4 | Brandon asks Eva to stop before somebody gives him a wife and children. | L3 Brandon: "Please stop collecting relatives for me." [CLEAR: P4 is Brandon asking Eva to stop.]<br>L4 Eva: "I am documenting the damage." [JUDGMENT: Eva's reply to Brandon's P4 line.] |

Flags:

- P2 lists a third account (the brothers died somewhere else); no line carries it. Mild.
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L0), Second Local (L1).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P09

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina and Samuel enter the saloon without trying to disguise why they came. | (none) |
| 2 | Eva puts Tomas's timeline beside Raina's earliest Brannock note. | L0 Eva: "Did either of you touch this before Brandon arrived?" [JUDGMENT: Eva asks as she sets the timeline beside Raina's note (P2).] |
| 3 | Raina's date is clearly later than the original incident and early local retellings. | (none) |
| 4 | Samuel says he had never heard of the Last Drop before Raina brought him the story. | L1 Samuel: "I had never been here." [CLEAR: P4 is Samuel saying he had never heard of the Last Drop.]<br>L2 Raina: "Brannock is why I started looking for Brandon." [JUDGMENT: Raina's line is the P3 date beat, but it follows Samuel's P4 line in the dialogue.]<br>L3 Jessie: "Then the control case is actually clean." [JUDGMENT: Jessie (named in no panel) draws the conclusion in P4.]<br>L4 Raina: "Clean enough to ruin my first explanation." [JUDGMENT: Raina's close continues P4.] |

Flags:

- P3 is Raina's date beat, but in the dialogue Samuel's P4 line (L1) comes before Raina's (L2), so P3 receives no dialogue and P4 carries four lines.
- Speakers not named in any panel action: Jessie (L3).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P10

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Outside, the mural fills most of the wall: broad-shouldered black-coated Brannock cutting a rope under an exaggerated red sun. | (none) |
| 2 | Eva compares details: hair too short, coat too dramatic, knife too large, posture more heroic than Brandon's actual intervention. | L0 Eva: "The coat is wrong." [CLEAR: P2 is Eva comparing details (the coat).] |
| 3 | Jessie watches Brandon's face and notices he is not merely embarrassed. | L1 Brandon: "Several things are wrong." [JUDGMENT: Brandon's line goes with Jessie watching his face (P3).] |
| 4 | Tomas joins them and explains local painters worked from several people's memories. | L2 Tomas: "It isn't meant to be you exactly." [CLEAR: P4 is Tomas explaining the painters worked from memories.]<br>L3 Brandon: "That part is successful." [JUDGMENT: Brandon's reply continues P4.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P11

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks whether Brandon would dislike the mural less if Brannock were depicted as a villain. | L0 Eva: "Does it bother you more because people admire him?" [CLEAR: P1 is Eva asking whether admiration bothers him more.] |
| 2 | Brandon says the moral direction is secondary to the ownership problem. | L1 Brandon: "They made up somebody else and put my face on him." [CLEAR: P2 is Brandon on ownership.] |
| 3 | Jessie understands that praise can erase him as effectively as accusation when both depend on an imposed identity. | L2 Jessie: "Then people can ask Brannock to approve things Brandon never agreed to." [CLEAR: P3 is Jessie seeing praise can erase him.]<br>L3 Brandon: "Exactly." [JUDGMENT: Brandon's agreement continues P3; P4 is the silent passerby beat.] |
| 4 | A passerby touches the painted rope-cutting hand for luck, unintentionally proving the point. | (none) |

Flags:

- P4 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P12

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Tomas stands beside the mural rather than defending its likeness. | (none) |
| 2 | He points toward the porch and back lot, explaining that people use the image to remember their own change in behavior. | L0 Tomas: "It is the day Marcus lost the porch." [CLEAR: P2 is Tomas pointing to the porch.] |
| 3 | Brandon suggests painting the porch instead. Tomas says people remember people more easily than furniture. | L1 Brandon: "Then paint the porch." [CLEAR: P3 is Brandon suggesting the porch be painted.]<br>L2 Tomas: "People don't remember porches." [CLEAR: P3 is Tomas saying people remember people.]<br>L3 Brandon: "They remember Brannock." [JUDGMENT: Brandon's reply continues P3.] |
| 4 | Eva sees that the false identity now serves a community purpose independent of Brandon. | L4 Tomas: "They remember what they did after he left." [JUDGMENT: Tomas states the community purpose that P4 gives to Eva's realization.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P13

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Inside the saloon, three locals bring Brandon a handwritten agreement defining rotating responsibilities for security, disputes and common stores. | (none) |
| 2 | The agreement itself is practical and locally authored. | L0 Local: "We wrote the rules ourselves." [CLEAR: P2 is the agreement being locally authored.] |
| 3 | At the bottom, they have left a prominent space for BRANNOCK'S endorsement. | L1 Brandon: "Then why is there a space for me?" [CLEAR: P3 is the space left for Brannock's endorsement.] |
| 4 | Eva sees why they think the signature would protect the committee if Marcus returns. | L2 Local: "If Marcus comes back, we show him Brannock backs us." [CLEAR: P4 is why the signature would protect them if Marcus returns.]<br>L3 Eva: "It would probably help." [CLEAR: P4 is Eva seeing why it would help.] |

Flags:

- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L0, L2).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P14

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | A local offers Brandon the pen and points to the blank endorsement line. | L0 Local: "Sign it Brannock." [JUDGMENT: P1 is the local offering the pen; the name comes here rather than in P3 (see flag).] |
| 2 | Brandon asks what name they expect him to use. | (none) |
| 3 | They answer Brannock because Brandon Mack carries no local reputation. | (none) |
| 4 | Brandon puts the pen down without touching the paper. | L1 Brandon: "Then I'm not signing it." [JUDGMENT: Brandon's refusal goes with putting the pen down (P4).]<br>L2 Local: "Marcus will laugh at our names." [JUDGMENT: The local's reply continues P4.]<br>L3 Brandon: "Maybe. At least he'll know who is actually standing there." [CLEAR: P4 is Brandon not touching the paper; his reason.] |

Flags:

- P2 says Brandon asks what name they expect him to use, and P3 says they answer Brannock 'because Brandon Mack carries no local reputation'. Neither line exists: the local opens with 'Sign it Brannock.' unprompted (L0), and the reason given is 'Marcus will laugh at our names.' P2 and P3 receive no dialogue. This looks like the earlier-draft pattern.
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L0, L2).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P15

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon asks what happens if another traveler arrives claiming to carry Brannock's orders. | L0 Brandon: "What happens when somebody else's Brannock signs the opposite order?" [CLEAR: P1 is Brandon asking about another false Brannock.] |
| 2 | Eva points out that the town already believed one false Brannock from appearance and story momentum. | L1 Eva: "You already know how easy the first mistake was." [CLEAR: P2 is Eva on how easy the first mistake was.] |
| 3 | Jessie adds that Marcus could manufacture his own Brannock story just as easily once the name has official force. | L2 Jessie: "A legend is a poor lock. Anybody with the story can try the key." [CLEAR: P3 is Jessie on anyone using the story.] |
| 4 | The committee members begin looking at the blank endorsement line differently. | L3 Local: "Then what are we supposed to show Marcus?" [CLEAR: P4 is the committee rethinking the endorsement line.]<br>L4 Brandon: "Each other." [JUDGMENT: Brandon's answer to the P4 question.] |

Flags:

- Speakers not named in any panel action: Local (L3).
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L3).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P16

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The committee assumes Brandon's refusal means he is leaving the conversation. | L0 Brandon: "I won't sign as Brannock. I can still hear what you wrote." [JUDGMENT: Brandon's line answers the P1 assumption that he is leaving.] |
| 2 | Instead, he asks them to explain how rotating watch duty works and who can remove someone abusing it. | L1 Local: "You think the rotation is wrong?" [JUDGMENT: P2 is Brandon engaging with the rotation; the line is the committee's question (see flag).] |
| 3 | Tomas joins and points out a weakness: the storekeeper and watch leader should not be the same person. | L2 Brandon: "I think Tomas has a point about putting the keys and the watch in one hand." [CLEAR: P3 is Tomas's point about storekeeper and watch leader.]<br>L3 Tomas: "I have several points now that nobody is hanging me." [CLEAR: P3 is Tomas joining.] |
| 4 | Eva realizes Brandon is willing to discuss the substance as Brandon, not bless it as Brannock. | (none) |

Flags:

- P2 says Brandon asks how rotating watch duty works and who can remove someone abusing it; no such line exists. The P2 line is the local's question (L1).
- Speakers not named in any panel action: Local (L1).
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L1).
- P4 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P17

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | A local strikes through the blank Brannock line. | (none) |
| 2 | One by one, residents sign their own names beneath the agreement. | (none) |
| 3 | Some sign confidently; others hesitate because public ownership feels riskier than mythical backing. | L0 Local: "He may laugh at us." [JUDGMENT: P3 is residents hesitating over public ownership; the local's worry.] |
| 4 | Tomas signs slowly, still recovering strength in one hand. | L1 Tomas: "Marcus laughed before. We still stopped listening." [CLEAR: P4 is Tomas signing.]<br>L2 Jessie: "That part matters more than the paper." [JUDGMENT: Jessie (named in no panel) comments on the P4 signing.]<br>L3 Eva: "The paper helps you remember who agreed." [JUDGMENT: Eva (named in no panel) closes on the P4 signing.] |

Flags:

- Speakers not named in any panel action: Jessie (L2), Eva (L3).
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Local (L0).
- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P18

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | A younger resident asks what happens if Marcus returns with armed help. | L0 Young Local: "What if Marcus comes back with men?" [CLEAR: P1 is the younger resident's question.] |
| 2 | The committee's first instinct is to look at Brandon; he deliberately looks at Tomas instead. | (none) |
| 3 | Tomas says they call everyone to the porch and decide together whether Marcus enters. | L1 Tomas: "Then he finds more people on the porch than he left." [CLEAR: P3 is Tomas's porch answer.] |
| 4 | Brandon nods without turning that nod into endorsement. | L2 Brandon: "That answer belongs to you." [CLEAR: P4 is Brandon declining to endorse.]<br>L3 Eva: "No Brannock required." [JUDGMENT: Eva (named in no panel) closes P4.] |

Flags:

- Speakers not named in any panel action: Eva (L3).
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Young Local (L0).
- P2 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P19

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | The trio prepares to leave. Raina and Samuel stand nearby but do not turn the moment into analysis. | (none) |
| 2 | Tomas calls Brandon back by his full name. | L0 Tomas: "Brandon Mack, I never thanked you properly." [CLEAR: P2 is Tomas calling Brandon by his full name.] |
| 3 | He thanks him specifically for cutting the rope and staying long enough to make sure he was breathing. | L1 Brandon: "You survived. That was enough." [JUDGMENT: Brandon's reply to Tomas's P3 thanks.]<br>L2 Tomas: "It is enough for you. I still wanted to say it." [JUDGMENT: Tomas's thanks (P3); the action's specific thanks are not spoken (see flag).] |
| 4 | Nearby patrons hear the real name without correcting Tomas. | L3 Brandon: "Then I heard you." [JUDGMENT: Brandon's close goes with patrons hearing the real name (P4).] |

Flags:

- P3 says Tomas thanks Brandon 'specifically for cutting the rope and staying long enough to make sure he was breathing'; the spoken thanks are general ('I never thanked you properly.'). Eva and Jessie ('the trio') are not in the characters list.
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P20

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | One patron raises a cup to Brannock while another asks Brandon whether the road south is passable. | (none) |
| 2 | Tomas answers a newcomer who asks whether Brandon is Brannock by saying Brandon is Brandon and the mural is Brannock. | L0 Newcomer: "So he isn't Brannock?" [CLEAR: P2 is the newcomer asking whether Brandon is Brannock.]<br>L1 Tomas: "He is Brandon. Brannock is what people call the story." [CLEAR: P2 is Tomas's answer.] |
| 3 | Raina sees that correcting the factual identity has not erased the social identity. | L2 Raina: "They know your name and kept the other one." [CLEAR: P3 is Raina seeing the social identity survive.] |
| 4 | Brandon accepts a wrapped meal from the bartender under his own name. | L3 Brandon: "Tomas didn't." [JUDGMENT: Brandon's reply as he accepts the meal under his own name (P4).]<br>L4 Tomas: "Some of us don't need Brannock anymore." [JUDGMENT: Tomas's close continues P4.] |

Flags:

- Unnamed speakers with no characters-list entry (no reference image; generic extras): Newcomer (L0).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | The five travel the same road for a short stretch, Raina and Samuel alongside rather than ahead. | (none) |
| 2 | Raina summarizes only what the Last Drop actually proved: initial mishearing, resemblance, old local legend and uncontrolled retelling. | L0 Raina: "Brannock does not require a hidden organizer." [CLEAR: P2 is Raina summarizing what the Last Drop proved.]<br>L1 Eva: "It requires people, time and a story they want." [JUDGMENT: Eva's addition continues the P2 summary.]<br>L2 Samuel: "That is enough more often than investigators like to admit." [JUDGMENT: Samuel's line continues the P2 summary.] |
| 3 | Eva points out that this does not explain Merritt or the blue-room phrase. | L3 Jessie: "It still doesn't explain everything." [JUDGMENT: P3 is the point that it does not explain everything; the action gives it to Eva, the line is Jessie's (see flag).] |
| 4 | Raina agrees by leaving those items uncrossed in her notes. | L4 Raina: "No. It explains one case properly instead of all cases badly." [JUDGMENT: Raina agrees by leaving items uncrossed (P4).] |

Flags:

- P3 says Eva points out this does not explain Merritt or the blue-room phrase; the line is Jessie's ('It still doesn't explain everything.', L3) and names neither.
- Speakers not named in any panel action: Jessie (L3).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina and Samuel peel off toward another nearby route, leaving the trio alone in the rig again. | (none) |
| 2 | Eva asks whether the coexistence of Brandon and Brannock makes the mural easier to tolerate. | L0 Eva: "Does it still bother you?" [CLEAR: P2 is Eva asking whether it still bothers him.]<br>L1 Brandon: "It does." [JUDGMENT: Brandon's reply continues P2.] |
| 3 | Brandon says the town knowing better matters more than the paint. | L2 Jessie: "Less than before?" [JUDGMENT: Jessie (named in no panel) follows up before Brandon's P3 answer.]<br>L3 Brandon: "Tomas knows who thanked him. That helps." [CLEAR: P3 is Brandon saying the town knowing better matters.] |
| 4 | Final wide panel: the road ahead opens toward greener patches around Rowan Hold. | L4 Eva: "Maybe the next place won't call you anything interesting." [JUDGMENT: Eva's line goes with the P4 road ahead.]<br>L5 Brandon: "I would consider that a gift." [JUDGMENT: Brandon's close goes with the P4 road ahead.] |

Flags:

- Raina and Samuel are in P1 but not in the characters list (they have no lines).
- Speakers not named in any panel action: Jessie (L2).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E06_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e06.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 8; CLEAR 0, JUDGMENT 8

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "The first story grew without help." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "The town knows Brandon’s real name and keeps Brannock anyway." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "So the road offers a new experiment:" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "a place with no old name waiting," [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "no planted story," [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "no one demanding Brandon become somebody else." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "What happens when nothing happens?" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "NEXT: NO NAMES TODAY" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository and set promptPanelMode "clean" on all 72 units of E4-E6, including the editorial and teaser units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line appears verbatim in the [DIALOGUE] block with its 'Panel N —' prefix and the proposed panel number, and every panel action appears verbatim as 'Panel N: <action>'. Compared with the current original-mode output, the only lines removed are the unnumbered panel-action lines and unprefixed dialogue lines, each of which reappears with its prefix; nothing else changed.
