# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 4 (`sunforge-outlaw::sunforge-outlaw-s1-e04`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit of the issue with no approved draft and a multi-entry panelPlan (24 units; none has an approved draft). Dialogue order is never changed, so each panel holds a contiguous run of lines.

Totals: CLEAR 49, JUDGMENT 86 across 24 units.

## SUN_S1E04_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 12; CLEAR 0, JUDGMENT 12

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "By now, coincidence has developed timing." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "A town heard one thing. A camp expected another. Somewhere between them, a preacher began arriving before Brandon did." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "That changes the problem." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "Rumors wander." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "Appointments don’t." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "There is a relay settlement near the edge of the Sunfields where roads cross and grudges wait in the shade." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "Someone there has chosen a chair." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "Someone has chosen a day." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "And someone is very sure Brandon Mack is late." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L10 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L11 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P01

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide public relay beneath an old tower: patched shade, message boards, communal tables, sleeping travelers, worn equipment housings and people moving through without ceremony. | (none) |
| 2 | Eva scans coats and faces for the preacher Isabella described. | L0 Eva: "If Samuel came through here, somebody will remember him." [CLEAR: P2 is Eva searching for the preacher.] |
| 3 | Jessie heads toward a parts counter. Brandon follows the smell of food. | L1 Jessie: "Find him after we find fuel and a belt that isn't held together by wire." [CLEAR: P3 has Jessie heading for the parts counter (fuel, belt).]<br>L2 Brandon: "I'm adding lunch to the list." [CLEAR: P3 has Brandon following the smell of food (lunch).] |
| 4 | A conspicuously refined man at a prepared table notices Brandon before Brandon notices him. | (none) |

Flags:

- Ray (the 'refined man' of P4) is not in the page's characters list, so the generator gets no Ray reference for P4. Not a mapping issue; noted for the image chat.
- P1, P4 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P02

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 0, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray rises from a shaded table with two cups, a sealed letter and an old brass token arranged with deliberate precision. | L0 Ray: "You finally came." [JUDGMENT: Ray's greeting as he rises in P1; P1 is the only Ray beat before Brandon turns to him.] |
| 2 | His ornate weathered coat, red neckcloth and refined sidearm distinguish him sharply from Brandon. | (none) |
| 3 | Eva and Jessie exchange a look that says this is happening again. | (none) |
| 4 | Brandon notices their look first, then turns toward Ray. | L1 Brandon: "I'm not your Surveyor." [JUDGMENT: Brandon's denial lands as he turns toward Ray in P4; nothing in P2-P3 is his.]<br>L2 Ray: "You brought a child." [JUDGMENT: Ray's reply continues the P4 exchange.]<br>L3 Eva: "Nobody brought me." [JUDGMENT: Eva is named only in P3 (the look); her retort follows Ray's P4 line, so order keeps it in P4.]<br>L4 Brandon: "We can establish that part later." [JUDGMENT: Brandon's close continues the P4 exchange.] |

Flags:

- P2, P3 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P03

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray gestures to the second chair. Brandon initially remains standing while travelers navigate around the tableau. | L0 Ray: "You came all this way to stand?" [CLEAR: P1 has Ray gesturing to the chair while Brandon stays standing.]<br>L1 Brandon: "I came because the road comes through here." [JUDGMENT: Brandon's reply to the P1 invitation; he does not sit until P4.] |
| 2 | Ray notes that he has waited since morning because he was told the Surveyor would arrive today. | L2 Ray: "The preacher said you would arrive today." [CLEAR: P2 is Ray saying he was told the Surveyor would arrive today.] |
| 3 | Eva stays within earshot rather than pretending this is private. | L3 Eva: "Did he give you a name?" [CLEAR: P3 is Eva within earshot; her question.]<br>L4 Ray: "Samuel Hayes." [JUDGMENT: Ray answers Eva's P3 question; P4 is Brandon sitting (silent beat).] |
| 4 | Brandon finally sits, keeping his hands away from Ray's letter and sidearm. | (none) |

Flags:

- P4 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P04

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray rotates the brass token between two fingers while describing a convoy route through a narrow cut years earlier. | L0 Ray: "Six wagons went through Kestrel Cut. Two came out." [CLEAR: P1 is Ray describing the convoy route through a narrow cut.] |
| 2 | He does not perform grief broadly; the specificity of names, cargo and distances makes the grievance personal. | L1 Ray: "Only three people had the revised route. One of them was the Surveyor." [JUDGMENT: P2 is the specificity of names and cargo; the three-people detail fits it.] |
| 3 | Brandon asks what evidence connects the Surveyor to the betrayal besides the route being compromised. | L2 Brandon: "And you know which of the three sold it?" [CLEAR: P3 is Brandon asking about evidence.] |
| 4 | Ray produces the sealed letter Samuel gave him rather than answering from memory. | L3 Ray: "I know which one vanished with money afterward." [JUDGMENT: Ray's answer; P4 is Ray's next beat (but see flag).]<br>L4 Brandon: "Then you have a grievance with that man. Not with me." [JUDGMENT: Brandon's close follows Ray's P4 answer.] |

Flags:

- P4 says Ray 'produces the sealed letter Samuel gave him rather than answering from memory', but L3 is Ray answering aloud ('I know which one vanished with money afterward.'). Mild action/dialogue tension; the letter is read on P5.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P05

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray opens the letter enough for Brandon and Eva to see the handwriting is not his. | (none) |
| 2 | The description includes dark coat, black shoulder-length hair, lean build and a tendency to choose seats with sight of the door. | L0 Ray: "He described you before I ever saw you." [JUDGMENT: P2 is the letter's description of Brandon; P1 only shows the letter opened.] |
| 3 | Brandon looks at the crowded relay and points out how many travelers share several of those features. | L1 Brandon: "He described a dark-haired man in a coat." [CLEAR: P3 is Brandon pointing out how common the features are.] |
| 4 | Eva isolates the behavioral detail as harder to explain by appearance alone. | L2 Eva: "He also said you'd sit where you could see the door." [CLEAR: P4 is Eva isolating the behavioral detail (the door).]<br>L3 Brandon: "So would anybody who has eaten in enough crowded rooms." [JUDGMENT: Brandon's rebuttal to Eva's P4 point.]<br>L4 Ray: "You have an answer ready for everything except my dead." [JUDGMENT: Ray's close continues the P4 exchange.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P06

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks Ray to repeat Samuel's words as closely as he can rather than summarize them. | L0 Eva: "What did Samuel tell you to ask?" [CLEAR: P1 is Eva asking Ray to repeat Samuel's words.] |
| 2 | Ray dislikes the interrogation but answers because he wants Brandon to hear the promise. | L1 Ray: "Kestrel Cut. The revised route. The fourth marker." [JUDGMENT: P2 is Ray answering despite disliking it; the content (Kestrel Cut) also echoes P3.] |
| 3 | Samuel told Ray the man might deny the title and urged him to ask about Kestrel Cut directly. | L2 Brandon: "I don't know any of those." [JUDGMENT: Brandon's denial is the denial Samuel predicted in P3.]<br>L3 Ray: "He said you might say that." [CLEAR: P3 is Samuel's prediction that the man might deny it.] |
| 4 | Brandon realizes the encounter was designed to provoke knowledge, not merely recognition. | L4 Eva: "He built the denial into the test again." [JUDGMENT: P4 is the realization the encounter was designed; Eva voices it, though the action gives it to Brandon.] |

Flags:

- P4 gives the realization ('designed to provoke knowledge') to Brandon; the line that states it (L4) is Eva's.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P07

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray places the brass token over a rough route sketch and marks the fourth survey point. | (none) |
| 2 | He asks Brandon what stood there before the route was revised. Brandon studies the map honestly and cannot answer. | L0 Ray: "What stood at the fourth marker?" [CLEAR: P2 is Ray asking what stood at the marker.]<br>L1 Brandon: "I don't know." [CLEAR: P2 is Brandon unable to answer.] |
| 3 | Eva watches for recognition and sees none she can distinguish from concentration. | L2 Ray: "You surveyed it for six weeks." [JUDGMENT: Ray presses during Eva's P3 watch; P2 is the single question and answer.]<br>L3 Brandon: "The Surveyor did." [JUDGMENT: Brandon's distinction continues the P3 exchange.] |
| 4 | Ray's composure slips for the first time because the test produces nothing. | L4 Ray: "Stop separating yourself from the man in front of me." [CLEAR: P4 is Ray's composure slipping.]<br>L5 Brandon: "That's the only useful distinction I have." [JUDGMENT: Brandon's reply to Ray's P4 outburst.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P08

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray's hand settles near his refined sidearm, not drawing but making the possibility explicit. | L0 Ray: "I was promised a confession." [CLEAR: P1 is Ray's hand near the sidearm; the demand for a confession goes with it.] |
| 2 | Brandon remains seated and does not mirror the gesture. | L1 Brandon: "Then somebody promised you something that wasn't theirs to give." [CLEAR: P2 is Brandon staying seated and not mirroring; his reply.] |
| 3 | Jessie returns from the parts counter, takes in the room and places herself where Ray has to see a second person affected by any shot. | (none) |
| 4 | She tells Ray Samuel delivered Brandon to his grievance, not the truth about it. | L2 Jessie: "Samuel arranged a meeting. He didn't prove who was sitting in the chair." [CLEAR: P4 is Jessie telling Ray Samuel delivered Brandon to his grievance.]<br>L3 Ray: "You expect me to let him walk away?" [JUDGMENT: Ray's challenge answers Jessie's P4 line.]<br>L4 Jessie: "I expect you to decide whether killing the wrong man would improve your day." [JUDGMENT: Jessie's close continues the P4 exchange.] |

Flags:

- P3 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P09

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks relay workers about a weathered preacher in a faded coat. Several remember him because he helped with an argument in a side room. | L0 Worker: "Preacher's still here. Side room by the tower stairs." [JUDGMENT: P1 is Eva asking relay workers; the worker's answer belongs to that exchange (its content is P2's, see flag).]<br>L1 Eva: "How long has he been here?" [CLEAR: P1 is Eva questioning workers.]<br>L2 Worker: "Two days." [JUDGMENT: The worker's reply continues the P1 exchange.] |
| 2 | Jessie learns he has not left the settlement; he is still tending to a family after a child was hurt. | (none) |
| 3 | Ray insists on coming. Jessie tells him he can stay where Brandon can see him. | L3 Jessie: "Ray, stay with the table." [CLEAR: P3 is Jessie telling Ray where to stay.]<br>L4 Ray: "You think I need supervision." [CLEAR: P3 is Ray insisting/resisting.]<br>L5 Jessie: "I think everyone in this room does right now." [CLEAR: P3 is Jessie's answer to Ray.] |
| 4 | Eva heads toward the side rooms alone while Jessie keeps the public-room situation stable. | (none) |

Flags:

- P2 says Jessie learns the preacher 'is still tending to a family after a child was hurt'. No such line exists: the 'still here' information is the worker's L0, said in Eva's P1 exchange, and nothing mentions the hurt child. P2 receives no dialogue.
- P3 says 'Jessie tells him he can stay where Brandon can see him'; L3 is 'Ray, stay with the table.' Same intent, different wording.
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Worker (L0, L2).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P10

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 0, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva follows the description into a side room and finds Samuel crouched at a bench wrapping a boy's palm. | (none) |
| 2 | Two adults argue about whose negligence caused the fall. Samuel keeps attention on the boy rather than adjudicating blame. | (none) |
| 3 | Eva recognizes the sun-faded coat Isabella described. | L0 Eva: "Isabella Torres remembers you." [JUDGMENT: Eva speaks on recognizing the coat Isabella described (P3).] |
| 4 | Samuel notices Eva watching but finishes tying the bandage before addressing her. | L1 Samuel: "Give me until the bandage is done." [JUDGMENT: P4 is Samuel finishing the bandage before addressing her; his line asks for that time (see flag).]<br>L2 Boy: "Who is Isabella?" [JUDGMENT: The boy's question follows Samuel's P4 line.]<br>L3 Samuel: "Someone I owe a better conversation." [JUDGMENT: Samuel's reply continues the P4 exchange.]<br>L4 Eva: "You owe several." [JUDGMENT: Eva's close continues the P4 exchange.] |

Flags:

- P4 says Samuel 'finishes tying the bandage before addressing her', but L1 ('Give me until the bandage is done.') addresses Eva mid-bandage. Mild contradiction.
- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P11

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Samuel has the boy flex his fingers and checks circulation before releasing the hand. | (none) |
| 2 | He redirects the adults from blaming each other toward fixing the loose stair board that caused the fall. | L0 Samuel: "The board is still loose. Fix that before deciding whose fault it was." [CLEAR: P2 is Samuel redirecting the adults to the loose board.] |
| 3 | Jessie arrives, sees the situation and waits against the wall rather than interrupting. | (none) |
| 4 | Once the family leaves, Samuel washes blood and dust from his hands and turns to them. | L1 Jessie: "You make it difficult to decide what kind of man you are." [JUDGMENT: Jessie waits 'rather than interrupting' in P3, so her line goes to P4 after the family leaves.]<br>L2 Samuel: "Most people do, up close." [JUDGMENT: Samuel's reply, as he turns to them in P4.]<br>L3 Eva: "Tell us why you sent Ray after Brandon." [JUDGMENT: Eva's question once the family has gone (P4).] |

Flags:

- Speakers not named in any panel action: Eva (L3).
- P1, P3 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P12

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva delivers Isabella's exact message: she remembers Samuel's face and does not want him using hers again. | L0 Eva: "Isabella said not to use her again." [CLEAR: P1 is Eva delivering Isabella's message.] |
| 2 | Samuel accepts the rebuke without pretending he merely repeated gossip. | L1 Samuel: "She's right." [CLEAR: P2 is Samuel accepting the rebuke.] |
| 3 | He says Merritt was already a story at the Mirage before he arrived; he learned it from a traveler, then deliberately amplified it. | L2 Jessie: "Did you start the Merritt story?" [JUDGMENT: Jessie's question about the Merritt story opens the P3 explanation.]<br>L3 Samuel: "No. I found it and pushed it." [CLEAR: P3 is Samuel saying he found the story and pushed it.] |
| 4 | Jessie asks why he would do that to a woman carrying an old grievance. | L4 Eva: "Why?" [JUDGMENT: P4 is the 'why' question; the action gives it to Jessie, the line is Eva's (see flag).]<br>L5 Samuel: "Because Raina needed to know whether any name would make Brandon reveal something he shouldn't know." [JUDGMENT: Samuel's answer to the P4 question.] |

Flags:

- P4 says Jessie asks why Samuel would do it; the 'Why?' is Eva's (L4). P3 says he 'learned it from a traveler'; no line says so.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P13

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Outside the side room, Samuel opens a route notebook containing dates, names, settlement notes and marks beside places he visited. | (none) |
| 2 | Entries include Brannock, General Diaz, Merritt and the Surveyor, but the marks beside them differ. | L0 Samuel: "Raina collected identities with unfinished business and routes Brandon might cross." [JUDGMENT: P2 shows the names in the notebook; Samuel's line on Raina collecting them comes first in the dialogue (see flag).] |
| 3 | Eva sees that the operation is mundane: roads, conversations, dates and human wounds rather than hidden technology. | L1 Eva: "Then you arrived first and made people expect him." [CLEAR: P3 is Eva seeing the mundane operation (arriving first, making people expect him).]<br>L2 Samuel: "When I could." [JUDGMENT: Samuel's reply continues the P3 exchange.] |
| 4 | Jessie asks who selected the names. Samuel says Raina did. | L3 Jessie: "You turned communities into traps." [JUDGMENT: P4 is Jessie's turn to speak; her line is a charge, not the action's question (see flag).]<br>L4 Samuel: "Tests. That word does not make it kinder." [JUDGMENT: Samuel's reply continues the P4 exchange.] |

Flags:

- P4 describes Jessie asking who selected the names and Samuel answering 'Raina did'. Neither line exists as described: Samuel volunteers Raina's role first (L0), and Jessie's line (L3) is a charge ('You turned communities into traps.'), not a question. This looks like the earlier-draft pattern.
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P14

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva points to Brannock first. Samuel's note shows a later date than the Last Drop incident. | L0 Eva: "Brannock?" [CLEAR: P1 is Eva pointing to Brannock.] |
| 2 | Samuel explains that Raina heard the Brannock story after it had already spread beyond the settlement. | L1 Samuel: "Not ours. Raina found Brandon because of that story." [CLEAR: P2 is Samuel explaining Raina heard the Brannock story.] |
| 3 | The Diaz note is different: Samuel visited Cinder Basin first, learned the unresolved succession problem and predicted Diaz's return. | L2 Jessie: "Diaz?" [JUDGMENT: Jessie (not named in P3) opens the Diaz entry.]<br>L3 Samuel: "That one was deliberate." [CLEAR: P3 is the deliberate Diaz note.] |
| 4 | Eva realizes Cinder Basin was an experiment built in response to the accidental Last Drop case. | L4 Eva: "You built Cinder Basin after the accident gave you the idea." [CLEAR: P4 is Eva realizing Cinder Basin was built after the accident.]<br>L5 Samuel: "Raina had the idea. I knew how to place it." [JUDGMENT: Samuel's reply to Eva's P4 realization.] |

Flags:

- Speakers not named in any panel action: Jessie (L2).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P15

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Samuel points to the Surveyor entry and admits he gave Ray Brandon's description and expected arrival window. | L0 Jessie: "The Surveyor was yours." [JUDGMENT: P1 is Samuel admitting the Surveyor entry; Jessie (not named in P1) states it.]<br>L1 Samuel: "Mine and Raina's." [CLEAR: P1 is Samuel's admission.] |
| 2 | The Merritt entry includes a source note predating Samuel's visit: a traveler from the Mirage who mentioned a man on the road resembling the missing Merritt. | L2 Eva: "Merritt?" [JUDGMENT: P2 is the Merritt entry; Eva's one-word question introduces it.] |
| 3 | Samuel explains that he went to Isabella because the resemblance story already existed and seemed useful to Raina's theory. | L3 Samuel: "Already a story before I got there." [JUDGMENT: P3 is Samuel explaining the resemblance story already existed.] |
| 4 | Jessie closes the notebook halfway when she understands what that means. | L4 Jessie: "Then your operation didn't create the pattern." [CLEAR: P4 is Jessie understanding what that means.]<br>L5 Samuel: "It created some of the encounters. That is not the same thing." [JUDGMENT: Samuel's reply continues P4.] |

Flags:

- Speakers not named in any panel action: Eva (L2).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P16

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva asks why the tests needed real grievances rather than harmless recognition. | L0 Eva: "You could have tested him with a harmless name." [CLEAR: P1 is Eva asking why real grievances.] |
| 2 | Samuel explains that a liar can deny a name; it is harder to fake ignorance when confronted with specific people, places and consequences. | L1 Samuel: "A harmless name only tests whether he recognizes a word." [CLEAR: P2 is Samuel's reasoning about harmless names.] |
| 3 | Jessie points out that the method required hurting people who had not consented to be part of it. | L2 Jessie: "So you chose wounds on purpose." [CLEAR: P3 is Jessie pointing out the method hurt people.] |
| 4 | Samuel does not defend the ethics, only the reasoning. | L3 Samuel: "I did." [CLEAR: P4 is Samuel not defending the ethics.]<br>L4 Jessie: "Then you knew exactly what you were spending." [JUDGMENT: Jessie's close follows Samuel's P4 admission.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P17

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina enters the public room from the opposite door carrying dust and road fatigue, not dramatic menace. | (none) |
| 2 | She sees Samuel's notebook open in Eva's hands and knows the conversation has already happened. | L0 Raina: "I thought one of the names would catch." [JUDGMENT: P2 is Raina seeing the conversation has happened; her opening confession sits there.]<br>L1 Brandon: "Catch what?" [JUDGMENT: Brandon is named only in P4, but his question must precede Ray's P3 line.]<br>L2 Raina: "Something you knew. A place, a person, a lie you'd practiced." [JUDGMENT: Raina's answer continues the P2 exchange.] |
| 3 | Ray remains at the table, furious to learn his grievance was selected as leverage. | L3 Ray: "You used me to test him." [CLEAR: P3 is Ray furious at being used.]<br>L4 Raina: "I did." [JUDGMENT: Raina's admission answers Ray in P3.] |
| 4 | Brandon looks from Samuel to Raina and finally has a human explanation for at least part of the road behind him. | (none) |

Flags:

- Brandon is named only in P4, but his line (L1) must come before Ray's P3 line, so it sits in P2 and P4 carries no dialogue.
- P1, P4 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P18

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina lays her own earlier notebook beside Samuel's route notes. | (none) |
| 2 | Her first Brandon entry is dated after the Last Drop and records the Brannock story as a rumor she initially believed was evidence of an alias. | L0 Raina: "Brannock looked like the first crack in a false name." [CLEAR: P2 is the Brannock entry read as an alias.]<br>L1 Brandon: "It was somebody mishearing Jessie." [JUDGMENT: Brandon's correction answers the P2 Brannock entry.]<br>L2 Raina: "I learned that later." [JUDGMENT: Raina's reply continues P2.] |
| 3 | She then gathered unresolved names with superficial or reported resemblance and sent Samuel ahead to create controlled confrontations. | L3 Eva: "And instead of stopping, you built better tests." [CLEAR: P3 is Raina building further tests.]<br>L4 Raina: "I thought the mistake had pointed at a real lie by accident." [JUDGMENT: Raina's reply to Eva's P3 line.] |
| 4 | Brandon asks why failure did not end the experiment sooner. | L5 Brandon: "How many failures did you need before Brandon became possible?" [CLEAR: P4 is Brandon asking why failure did not end it.] |

Flags:

- Speakers not named in any panel action: Eva (L3).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P19

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Ray takes his sealed letter back from the table and folds the route sketch away. | (none) |
| 2 | He tells Raina that learning Brandon is probably not the Surveyor does not make the manipulation harmless. | L0 Ray: "My dead were not evidence for your theory." [CLEAR: P2 is Ray telling Raina the manipulation is not harmless.] |
| 3 | Raina apologizes without claiming necessity or success. | L1 Raina: "I don't have a good excuse." [CLEAR: P3 is Raina apologizing without excuse.]<br>L2 Ray: "Then don't give me one." [JUDGMENT: Ray's reply to Raina's P3 apology.] |
| 4 | Ray tells Brandon he no longer has grounds to keep him at the table, but does not offer friendship or absolution. | L3 Brandon: "Are we finished?" [JUDGMENT: Brandon's question sets up Ray's P4 dismissal.]<br>L4 Ray: "You and I are. The Surveyor and I are not." [CLEAR: P4 is Ray ending things with Brandon without absolution.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P20

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | The immediate conflict has cooled. The five stand around the abandoned prepared table while ordinary relay traffic resumes around them. | (none) |
| 2 | Brandon asks Raina whether any test produced knowledge only the assigned man should have. | L0 Brandon: "Did you learn anything?" [CLEAR: P2 is Brandon asking whether any test produced knowledge.] |
| 3 | Raina reviews the names and cannot identify one. | L1 Raina: "None of the other names held up." [CLEAR: P3 is Raina reviewing the names and finding none.] |
| 4 | She states the narrow conclusion she can defend: Brandon is the only name that has survived contact with the facts. | L2 Brandon: "Do you believe me now?" [JUDGMENT: Brandon's question sets up Raina's P4 conclusion.]<br>L3 Raina: "I believe Brandon is the only name that held up." [CLEAR: P4 is Raina's narrow conclusion.]<br>L4 Jessie: "You could have started there." [JUDGMENT: Jessie (named in no panel) answers Raina's P4 conclusion.]<br>L5 Raina: "I know that now." [JUDGMENT: Raina's reply continues P4.] |

Flags:

- Speakers not named in any panel action: Jessie (L4).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva lays the two notebooks side by side and walks through the names in order rather than treating them as one category. | (none) |
| 2 | Brannock: accidental Last Drop mishearing before Raina. Diaz: planted. Surveyor: planted. Merritt: preexisting resemblance story amplified by Samuel. | L0 Eva: "Brannock happened before you knew him." [JUDGMENT: P2 lists Brannock as accidental; P1 is the same walk-through.]<br>L1 Raina: "Correct." [JUDGMENT: Raina confirms the P2 Brannock entry.]<br>L2 Eva: "Diaz and the Surveyor were yours." [JUDGMENT: P2 lists Diaz and the Surveyor as planted.] |
| 3 | Samuel confirms the distinctions without minimizing his role. | L3 Samuel: "They were." [CLEAR: P3 is Samuel confirming without minimizing.]<br>L4 Eva: "Merritt was already there before Samuel arrived." [JUDGMENT: The Merritt line is P2 content but follows Samuel's P3 line in the dialogue.] |
| 4 | Raina sees that her conspiracy explains appointments but not the two events that motivated it. | L5 Raina: "Which means our explanation starts after the pattern does." [CLEAR: P4 is Raina seeing the explanation starts after the pattern.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 0, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon, Eva and Jessie walk toward the rig while Ray stays inside the relay with his own unfinished business. | (none) |
| 2 | Raina and Samuel remain beneath the tower, separated from the trio by ordinary distance and consequence. | (none) |
| 3 | Eva closes the notebook on the human conspiracy without crossing out Brannock or Merritt. | L0 Eva: "We found the people arranging some of it." [JUDGMENT: P3 is Eva closing the notebook on the human conspiracy ('some of it').]<br>L1 Jessie: "Some is doing a lot of work." [JUDGMENT: Jessie's reply continues the P3 exchange.] |
| 4 | Final wide panel: the rig heads into late Sunfields light. A distant physical Sunforge remnant catches light beside the road; nobody treats it as an answer. | L2 Brandon: "Then we still don't know who started it." [JUDGMENT: The open question goes with the P4 closing wide.]<br>L3 Eva: "Or whether anyone did." [JUDGMENT: Eva's close goes with the P4 closing wide.] |

Flags:

- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E04_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e04.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 9; CLEAR 0, JUDGMENT 9

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "Raina rigged some of the encounters." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "Samuel planted the expectation." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "Mystery solved." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "Except Brannock happened without them." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "So did Merritt." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "They found the hand on the scale." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "They still don’t know what put the scale there." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "And one last planted name is already waiting at a wake." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "NEXT: THE USEFUL LIE" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository and set promptPanelMode "clean" on all 72 units of E4-E6, including the editorial and teaser units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line appears verbatim in the [DIALOGUE] block with its 'Panel N —' prefix and the proposed panel number, and every panel action appears verbatim as 'Panel N: <action>'. Compared with the current original-mode output, the only lines removed are the unnumbered panel-action lines and unprefixed dialogue lines, each of which reappears with its prefix; nothing else changed.
