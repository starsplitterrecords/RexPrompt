# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 5 (`sunforge-outlaw::sunforge-outlaw-s1-e05`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit of the issue with no approved draft and a multi-entry panelPlan (24 units; none has an approved draft). Dialogue order is never changed, so each panel holds a contiguous run of lines.

Totals: CLEAR 49, JUDGMENT 87 across 24 units.

## SUN_S1E05_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 12; CLEAR 0, JUDGMENT 12

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "They found the people behind the trick." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "That should have made everything simpler." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "Raina James had a theory. Samuel Hayes helped test it. Real names, real grievances, carefully placed expectations. Put Brandon in front of the right wound and see what he knows." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "Some of the road can now be explained." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "Unfortunately, not the beginning." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "And not everything after it." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "There is one more story Samuel set in motion before the truth caught up with him." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "It is waiting at Bellweather." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "So is a family burying one of its own." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L10 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L11 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P01

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina lays Samuel's route notes on a blanket beside the fire. Most entries are crossed through. One remains circled: NATHAN BELL — BELLWEATHER. | L0 Raina: "There is one setup still ahead of us." [CLEAR: P1 is the one circled entry still ahead.]<br>L1 Samuel: "Bellweather. Nathan Bell." [JUDGMENT: Samuel names the circled entry shown in P1; his explanation proper is P2.] |
| 2 | Samuel explains he visited Bellweather before the relay confrontation and told one cousin Nathan might return. | L2 Brandon: "What did you tell them?" [JUDGMENT: Brandon's question opens the P2 explanation.]<br>L3 Samuel: "That a man matching Nathan might come home." [CLEAR: P2 is Samuel saying he told a cousin Nathan might return.] |
| 3 | Brandon asks whether anyone there is likely to mistake his arrival for good news. | (none) |
| 4 | Samuel says Nathan's mother has just died and the wake is underway. | L4 Brandon: "And now his mother is dead." [JUDGMENT: P4 is the mother's death; the line is Brandon's, not Samuel's (see flag).]<br>L5 Samuel: "The wake started yesterday." [CLEAR: P4 is Samuel saying the wake is underway.] |

Flags:

- P3 describes Brandon asking 'whether anyone there is likely to mistake his arrival for good news'; no such line exists. P4 says Samuel tells them Nathan's mother has just died, but in the dialogue Brandon states it first ('And now his mother is dead.', L4) before anyone has said so, and Samuel's line only adds that the wake started yesterday. Either the action or the dialogue reflects a different draft; the publisher should decide which is authoritative.
- P3 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P02

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 1, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Jessie points out a clean detour on the route map that would take them nowhere near Bellweather. | L0 Jessie: "We can go around." [CLEAR: P1 is Jessie pointing out the detour.] |
| 2 | Eva expects Brandon to take it because he has spent weeks refusing other people's identities. | L1 Brandon: "They are already waiting for a man who looks like me." [JUDGMENT: P2 is Eva expecting Brandon to take the detour; his reply comes first.]<br>L2 Eva: "You want to walk into it on purpose." [JUDGMENT: Eva's reaction to Brandon's choice (P2 beat).] |
| 3 | Brandon folds the Bellweather note and gives it back to Samuel. | L3 Brandon: "I want them to stop waiting for me on purpose." [JUDGMENT: Brandon's reason as he folds the note and gives it back (P3).]<br>L4 Samuel: "I can go first and undo it." [JUDGMENT: Samuel, receiving the note in P3, offers to go first.] |
| 4 | He asks the distance rather than the detour. | L5 Jessie: "You are done going first." [JUDGMENT: Jessie (named only in P1) closes; P4's question about distance is absent (see flag).] |

Flags:

- P4 says Brandon 'asks the distance rather than the detour'. No such line exists; the page ends on Jessie's 'You are done going first.' P2 says Eva expects Brandon to take the detour; her line (L2) reacts to his choosing not to.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P03

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Bellweather appears through light rain: close family houses around covered courtyards, long tables and practical workspaces. | (none) |
| 2 | Mourning cloth and food trays make the wake visible as ordinary communal labor rather than spectacle. | (none) |
| 3 | Raina and Samuel stop the rig at the settlement edge and remain outside the family courtyard by prior agreement. | L0 Raina: "We'll stay outside unless somebody asks for us." [CLEAR: P3 is Raina and Samuel staying outside by agreement.]<br>L1 Brandon: "That would be a useful change." [JUDGMENT: Brandon's reply to Raina in P3.]<br>L2 Samuel: "I earned that." [CLEAR: P3 is Samuel accepting the arrangement.] |
| 4 | Brandon, Eva and Jessie walk in through wet dust together. | L3 Jessie: "Then earn the next hour too." [JUDGMENT: Jessie's line as the trio walks in (P4).] |

Flags:

- Raina and Samuel speak (L0, L2) and are named in P3, but they are not in the page's characters list, so the generator gets no reference for either. P1/P2 receive no dialogue (establishing panels).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P04

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Mary crosses the courtyard carrying a serving bowl, sees Brandon and stops so abruptly another relative nearly walks into her. | L0 Mary Bell: "Nathan?" [CLEAR: P1 is Mary seeing Brandon and stopping.] |
| 2 | Owen rises from a covered table more slowly, studying Brandon rather than embracing the recognition. | (none) |
| 3 | Brandon removes his hat out of respect for the wake. | (none) |
| 4 | He states his name before Mary can reach him. | L1 Brandon: "I'm Brandon Mack. I'm sorry someone told you otherwise." [CLEAR: P4 is Brandon stating his name.]<br>L2 Owen Bell: "He said you'd deny it." [JUDGMENT: Owen rises in P2, but his line must follow Brandon's P4 line.]<br>L3 Mary Bell: "You look exactly like him." [JUDGMENT: Mary's reply continues P4.]<br>L4 Brandon: "I'm sorry for that too." [JUDGMENT: Brandon's close continues P4.] |

Flags:

- Owen rises in P2 but his line (L2) must follow Brandon's P4 line, so P2 and P3 carry no dialogue and P4 carries four lines.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P05

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | At the long covered table, one seat near the end has clearly been kept open while every other place is in use. | L0 Mary Bell: "She kept that place for him every year." [CLEAR: P1 is the open seat kept for Nathan.] |
| 2 | Mary explains Nathan left years ago after a fight with Owen and never returned. | (none) |
| 3 | Owen says their mother kept expecting Nathan until she died. | L1 Owen Bell: "Then the preacher came and told us Nathan was finally on the road." [JUDGMENT: P3 is Owen on their mother waiting for Nathan; his line is about the preacher's news.]<br>L2 Brandon: "He should not have done that." [JUDGMENT: Brandon's response to Owen's P3 line.] |
| 4 | Brandon refuses the empty chair and takes an ordinary place at the side of the table. | L3 Mary Bell: "You came anyway." [JUDGMENT: Mary's line sets up Brandon's P4 refusal of the chair.]<br>L4 Brandon: "Because he did it." [CLEAR: P4 is Brandon refusing the empty chair.] |

Flags:

- P2 says Mary explains Nathan left after a fight with Owen; no line says so. P3 says Owen says their mother kept expecting Nathan until she died; Owen's line (L1) is about the preacher's news instead. P2 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P06

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The conversation shifts when a tenant family crosses the courtyard carrying covered dishes. Owen watches them go. | (none) |
| 2 | Mary explains their mother promised that family permanent use of two houses on Bell land. | L0 Mary Bell: "Mom promised those two houses would stay with the Calder family." [CLEAR: P2 is Mary explaining the promise to the Calder family.] |
| 3 | Owen says no written record exists and the houses are needed by younger Bell relatives. | L1 Owen Bell: "Mary remembers a promise. I remember a conversation about helping them through winter." [CLEAR: P3 is Owen disputing the promise.] |
| 4 | Both remember Nathan being present during the original conversation, but disagree on what he heard. | L2 Eva: "Nathan was there?" [JUDGMENT: Eva (not named in any panel) asks about Nathan's presence, the P4 beat.]<br>L3 Mary Bell: "He was standing beside her." [CLEAR: P4 is the siblings remembering Nathan there.]<br>L4 Owen Bell: "Which is why we needed him to come home and say what she actually said." [CLEAR: P4 is the disagreement about what Nathan heard.] |

Flags:

- Speakers not named in any panel action: Eva (L2).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P07

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Mary walks the trio past the two modest houses. Children move between them and a shared work yard; the Calder family is clearly embedded in Bellweather life. | (none) |
| 2 | Owen points out two Bell households sharing cramped rooms nearby after marriages and births. | L0 Owen Bell: "Nobody is throwing them into the road. We need the houses too." [CLEAR: P2 is Owen pointing out Bell households need the houses.]<br>L1 Mary Bell: "They built half the roofs in this courtyard." [JUDGMENT: Mary's counter belongs to the P2 exchange (P1 is her walk past the houses, but order keeps it after Owen).] |
| 3 | Jessie recognizes that both sides are arguing from actual need, not greed versus virtue. | L2 Jessie: "Both things can be true." [CLEAR: P3 is Jessie recognizing both needs are real.] |
| 4 | Brandon asks why the family waited for Nathan instead of deciding after their mother died. | L3 Brandon: "Then why does one absent man get to settle it?" [CLEAR: P4 is Brandon asking why they waited for Nathan.]<br>L4 Mary Bell: "Because he heard her promise." [JUDGMENT: Mary's answer to Brandon's P4 question.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P08

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Owen finds Brandon repairing a loose porch rail because standing idle at the wake makes Brandon uncomfortable. | L0 Owen Bell: "Nathan would probably take Mary's side. He usually did when Mom was involved." [JUDGMENT: Owen's opening as he finds Brandon at the rail (P1).] |
| 2 | He admits he does not actually trust Nathan's judgment; he trusts the idea that Nathan heard the exact words. | L1 Brandon: "Then why are you waiting for him?" [JUDGMENT: Brandon's question leads into Owen's P2 admission.]<br>L2 Owen Bell: "Because he was there. I want the words, not his opinion." [CLEAR: P2 is Owen trusting the words, not Nathan's judgment.] |
| 3 | Owen says Mary has turned their mother's kindness into a permanent legal promise after the death. | (none) |
| 4 | Eva listens from the steps, realizing the missing brother has become a tool for both siblings. | L3 Eva: "Unless the words still need somebody to interpret them." [CLEAR: P4 is Eva listening and seeing the brother used as a tool.]<br>L4 Owen Bell: "That is exactly what I am tired of doing." [JUDGMENT: Owen's reply to Eva's P4 line.] |

Flags:

- P3 (Owen saying Mary turned their mother's kindness into a permanent legal promise) has no corresponding line and receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P09

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Mary and Jessie stack dishes under the awning while rain strengthens briefly. | (none) |
| 2 | Mary says her mother spent years making sure nobody in Bellweather was left without shelter. | L0 Mary Bell: "I know what she meant." [JUDGMENT: P2 is Mary on her mother's intentions.] |
| 3 | Brandon joins with another tray and asks whether Mary knows what her mother wanted or needs Nathan to make Owen accept it. | L1 Brandon: "Do you need Nathan because you doubt it, or because Owen does?" [CLEAR: P3 is Brandon asking whether Mary needs Nathan for herself or for Owen.] |
| 4 | Mary admits the distinction is uncomfortable. | L2 Mary Bell: "I need one thing not to become an argument the moment she's gone." [CLEAR: P4 is Mary admitting the distinction is uncomfortable.]<br>L3 Jessie: "That may not be something Nathan could give you." [JUDGMENT: Jessie's reply follows Mary's P4 admission.] |

Flags:

- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P10

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | At the wake table, Owen places a small family token near Brandon and asks him to repeat what Nathan supposedly heard. | L0 Owen Bell: "Tell us what Mom said about the houses." [CLEAR: P1 is Owen asking Brandon to repeat what Nathan heard.]<br>L1 Brandon: "I didn't hear her." [JUDGMENT: Brandon's immediate answer to Owen's P1 request.] |
| 2 | Mary does not stop Owen because she wants the same answer for different reasons. | L2 Mary Bell: "If you would only say she promised—" [CLEAR: P2 is Mary wanting the same answer.] |
| 3 | Brandon leaves the token untouched. | L3 Brandon: "Then you would have a witness you know is false." [JUDGMENT: Brandon's refusal goes with leaving the token untouched (P3).] |
| 4 | The Calder family remains within earshot, making the cost of any invented answer immediate. | L4 Owen Bell: "You expect us to believe you forgot your own mother?" [JUDGMENT: Owen's challenge with the Calders in earshot (P4).]<br>L5 Brandon: "I expect you to believe I'm not your brother." [JUDGMENT: Brandon's close continues P4.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P11

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Behind the Bell house near water jars, Eva catches Brandon and Jessie out of earshot of the wake. | L0 Eva: "You could help them with one sentence." [JUDGMENT: Eva's opening as she catches them out of earshot (P1).]<br>L1 Brandon: "By lying." [JUDGMENT: Brandon's reply continues the P1 exchange.] |
| 2 | She argues that nobody is asking Brandon to steal money or hurt anyone; they want confirmation of a promise that Mary plausibly remembers. | L2 Eva: "Once. For people who already believe the promise was real." [CLEAR: P2 is Eva saying nobody is asking him to steal or hurt anyone.] |
| 3 | Brandon listens rather than dismissing her. | (none) |
| 4 | Eva makes the strongest version of her case: if the lie protects a vulnerable family and ends grief-driven fighting, why privilege factual purity over the result. | L3 Eva: "If the lie keeps a family in their home, what exactly gets worse?" [CLEAR: P4 is Eva's strongest version of the case.] |

Flags:

- P3 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P12

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon asks Eva what he should say when Owen asks about Nathan's fight with him, their mother's last year, or where Nathan has been. | L0 Brandon: "What happens when Owen asks why his brother stayed away?" [CLEAR: P1 is Brandon asking what to say when Owen asks about Nathan.] |
| 2 | Eva proposes refusing those questions. Jessie points out that refusal itself becomes part of the false performance. | L1 Eva: "You say you don't remember." [CLEAR: P2 is Eva proposing he refuse the questions.]<br>L2 Jessie: "Then you need a second lie to protect the first one." [CLEAR: P2 is Jessie pointing out refusal becomes part of the lie.] |
| 3 | The three can hear the wake continuing through the wall, keeping the debate tied to people rather than abstraction. | L3 Brandon: "And a third when Mary asks whether I came back to stay." [JUDGMENT: Brandon extends the chain during the P3 wall beat.] |
| 4 | Eva sees that the lie would create obligations beyond the houses. | L4 Eva: "I was trying to solve the houses." [CLEAR: P4 is Eva seeing the lie creates obligations beyond the houses.]<br>L5 Jessie: "The family does not stop existing after the houses are settled." [JUDGMENT: Jessie's reply to Eva's P4 line.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P13

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Eva argues that leaving the dispute open also has consequences. | L0 Eva: "Doing nothing has consequences too." [CLEAR: P1 is Eva on the cost of leaving it open.] |
| 2 | Jessie agrees, but says a neat ending for travelers can become a mess for residents after the rig is gone. | L1 Jessie: "Of course it does." [CLEAR: P2 is Jessie agreeing.]<br>L2 Jessie: "But you want the argument finished before we leave. That is not the same thing as helping them live with the answer." [CLEAR: P2 is Jessie on travelers' neat endings.] |
| 3 | Brandon says the lie is especially dangerous because it would probably work. | L3 Brandon: "The lie is dangerous because they would believe it." [CLEAR: P3 is Brandon on the lie being dangerous because it would work.] |
| 4 | Eva absorbs the point without instantly agreeing with every implication. | L4 Eva: "I still don't like leaving them with the fight." [JUDGMENT: P4 is Eva absorbing the point without full agreement.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P14

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Family members tell stories about the dead mother over supper. Mary and Owen laugh at the same embarrassing memory despite themselves. | L0 Relative: "She once locked Owen out because he called her soup thin." [CLEAR: P1 is family stories about the mother.]<br>L1 Owen Bell: "It was thin." [CLEAR: P1 is Mary and Owen laughing at the same memory.]<br>L2 Mary Bell: "You slept in the tool shed for defending that opinion." [JUDGMENT: Mary's line continues the P1 memory.] |
| 2 | Brandon helps serve food and is treated increasingly as a guest rather than Nathan by people who heard his correction. | L3 Brandon: "I am learning a great deal about this family without becoming part of it." [CLEAR: P2 is Brandon treated as a guest, not Nathan.] |
| 3 | Eva notices the Calder family contributing stories about the dead woman too, confirming they belong to the community's memory. | (none) |
| 4 | Owen quietly brings one of the Calder children a dry blanket when rain blows under the awning. | (none) |

Flags:

- Unnamed speakers with no characters-list entry (no reference image; generic extras): Relative (L0).
- P3, P4 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P15

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 1, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Mary overhears Eva mention Samuel and realizes the preacher is nearby. | (none) |
| 2 | She sends a younger relative to fetch him rather than allowing the travelers to manage the confrontation for her. | (none) |
| 3 | Samuel enters the covered courtyard with Raina behind him and recognizes Mary immediately. | (none) |
| 4 | Mary sets down the dish in her hands before speaking, controlling her anger enough not to turn the wake into spectacle. | L0 Mary Bell: "You told us my brother was coming home." [CLEAR: P4 is Mary speaking after setting down the dish.]<br>L1 Samuel: "I did." [JUDGMENT: Samuel's reply in the P4 exchange (P4 says Mary speaks only after the dish is set down).]<br>L2 Mary Bell: "You described this man." [JUDGMENT: Mary continues P4.]<br>L3 Samuel: "I did that too." [JUDGMENT: Samuel continues P4.]<br>L4 Mary Bell: "Then you can explain why you thought my grief was a useful place to put him." [JUDGMENT: Mary continues P4.]<br>L5 Samuel: "I can explain it. I cannot make it decent." [JUDGMENT: Samuel's close continues P4.] |

Flags:

- All six lines map to P4: the action says Mary sets down the dish 'before speaking', so no line can sit earlier. P1-P3 carry none.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P16

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Mary tells Samuel there is one part of his visit she has replayed since the relay story broke. | (none) |
| 2 | She quotes the phrase 'the blue room stays open,' explaining it was a family phrase connected to the disputed houses. | L0 Mary Bell: "You looked at me and said, 'the blue room stays open.'" [CLEAR: P2 is Mary quoting 'the blue room stays open.'] |
| 3 | Samuel's face loses its practiced social ease. He asks her to repeat when he supposedly said it. | L1 Samuel: "I never said that." [JUDGMENT: P3 is Samuel losing his ease; his denial (see flag).]<br>L2 Mary Bell: "I remember where you were standing." [JUDGMENT: Mary's reply continues P3.]<br>L3 Samuel: "I believe you remember hearing it. I did not know that phrase." [JUDGMENT: Samuel's reply continues P3.] |
| 4 | Raina opens Samuel's old route notebook before anyone asks her to. | L4 Raina: "Let me see the page from that visit." [CLEAR: P4 is Raina opening the notebook.] |

Flags:

- P1 (Mary says there is one part of his visit she has replayed) and P3 (Samuel 'asks her to repeat when he supposedly said it') describe lines that do not exist; Samuel's actual line is a flat denial ('I never said that.').
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P17

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina reads Samuel's dated Bellweather notes line by line at the table. | (none) |
| 2 | The notes contain Nathan's description, Mary's concern, Owen's skepticism and the fact that houses are disputed, but no private phrase. | L0 Raina: "You wrote down the houses. You wrote down Nathan's scar. You did not write down a blue room." [CLEAR: P2 is the notes having no private phrase.] |
| 3 | Samuel explains he intentionally wrote down unusual phrases when he heard them because such details were useful to the tests. | L1 Samuel: "If I had heard that phrase, I would have kept it." [CLEAR: P3 is Samuel saying he wrote down unusual phrases.]<br>L2 Eva: "Because it would have made the setup stronger." [JUDGMENT: Eva's inference continues P3.]<br>L3 Samuel: "Exactly." [JUDGMENT: Samuel's confirmation continues P3.] |
| 4 | Raina asks who else could have spoken to Mary before or after Samuel's visit. | L4 Jessie: "Then start with ordinary explanations before we invent another one." [JUDGMENT: P4 asks who else could have spoken to Mary; the line is Jessie's, not Raina's (see flag).] |

Flags:

- P4 says Raina asks who else could have spoken to Mary; no such line on this page. The closing line is Jessie's (L4); Raina's 'Who knew the phrase?' opens P18.
- Speakers not named in any panel action: Eva (L2), Jessie (L4).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P18

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 1, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina asks Mary who knew she was waiting for Nathan after Samuel's visit. The answer is family and the Calders. | L0 Raina: "Who knew the phrase?" [JUDGMENT: P1 is Raina's question, though the action's question differs (see flag).] |
| 2 | Owen says the phrase 'blue room' was their mother's shorthand for keeping one of the houses available to the Calders, but he never discussed it with Samuel. | L1 Owen Bell: "Family. The Calders. Anybody around when Mom used it." [JUDGMENT: P2 is Owen on the phrase being their mother's shorthand.] |
| 3 | Several relatives remember the phrase existing; none remembers telling the preacher. | L2 Mary Bell: "Nobody knew Samuel and I had discussed Nathan until after he left." [JUDGMENT: P3 is whether anyone told the preacher; Mary's line on who knew of Samuel's visit.] |
| 4 | The inquiry remains messy enough that ordinary leakage cannot be ruled out. | L3 Jessie: "That still leaves a lot of people who could have repeated the words." [CLEAR: P4 is ordinary leakage not being ruled out.]<br>L4 Eva: "But not why Mary remembers them coming from Samuel." [JUDGMENT: Eva's counterpoint keeps the P4 inquiry messy.] |

Flags:

- P1 says Raina asks who knew Mary was waiting for Nathan and 'the answer is family and the Calders'. The dialogue asks a different question ('Who knew the phrase?'); Owen's 'Family. The Calders.' answers the phrase question; and Mary says nobody knew she had discussed Nathan with Samuel (L2), which contradicts the P1 answer. P2 says Owen never discussed the phrase with Samuel; no line says so.
- Speakers not named in any panel action: Jessie (L3), Eva (L4).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P19

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | During the blue-room inquiry, an elderly Bell aunt interrupts because the phrase has reminded her of the original conversation. | (none) |
| 2 | She says she was in the adjoining room and heard parts of the promise, though not the full terms Mary claims. | L0 Aunt: "I heard your mother say the Calders would not be moved while she was alive." [CLEAR: P2 is the aunt hearing parts of the promise.] |
| 3 | Owen questions her memory without accusing her of lying. Mary accepts that the recollection is incomplete. | L1 Owen Bell: "That still isn't permanent." [CLEAR: P3 is Owen questioning her memory.]<br>L2 Aunt: "I also heard her tell Nathan to keep the blue room open after she was gone." [JUDGMENT: The aunt's second memory answers Owen in P3.]<br>L3 Mary Bell: "Why didn't you say this before?" [JUDGMENT: Mary's reaction in the P3 exchange.] |
| 4 | Brandon remains silent because the family finally has evidence that belongs to its own history. | L4 Aunt: "Nobody asked me. Everybody was waiting for Nathan." [JUDGMENT: The aunt's last line goes with P4 (the family's own evidence).] |

Flags:

- P3 says Mary accepts the recollection is incomplete; her line (L3) is 'Why didn't you say this before?'. Mild.
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Aunt (L0, L2, L4).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P20

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | The siblings speak with the Calder family directly instead of discussing them at another table. | (none) |
| 2 | Owen admits the evidence does not prove every detail Mary remembers, but it proves enough that eviction would violate what their mother was trying to protect. | L0 Owen Bell: "I still don't know that Mom meant forever." [CLEAR: P2 is Owen admitting the evidence does not prove every detail.]<br>L1 Mary Bell: "Neither do I anymore." [JUDGMENT: Mary's reply sits between Owen's two P2 lines.]<br>L2 Owen Bell: "I know she meant you were not supposed to lose your home because she died." [CLEAR: P2 is Owen saying eviction would violate the mother's intent.] |
| 3 | Mary agrees the family must solve its crowding rather than make the Calders absorb it. | L3 Calder: "That is enough for tonight." [JUDGMENT: The Calder reply follows Owen's P2 lines; P3 is the family settling it.] |
| 4 | Brandon carries chairs back under the awning while the decision happens without him. | L4 Jessie: "Tomorrow can have its own argument." [JUDGMENT: Jessie (named in no panel) closes as the decision happens (P4).] |

Flags:

- P3 (Mary agrees the family must solve its crowding) has no corresponding line; the Calder reply (L3) is placed there by order.
- Speakers not named in any panel action: Jessie (L4).
- Unnamed speakers with no characters-list entry (no reference image; generic extras): Calder (L3).
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 1, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Outside after the rain, Eva sits on the rig step while Brandon washes a borrowed plate. | (none) |
| 2 | She admits his refusal forced the family to keep looking, which is not the outcome she expected. | L0 Eva: "Your lie would have worked faster." [JUDGMENT: P2 is Eva's admission about his refusal; her line is about the lie being faster.]<br>L1 Brandon: "That was the problem." [JUDGMENT: Brandon's reply continues P2.] |
| 3 | Brandon says he could have stopped the argument but could not make the invented answer true. | L2 Eva: "You could have stopped the fighting." [JUDGMENT: Eva's line sets up Brandon's P3 answer.]<br>L3 Brandon: "I could have stopped the argument. I couldn't make tomorrow depend on something true." [CLEAR: P3 is Brandon saying he could stop the argument, not make it true.] |
| 4 | Jessie listens while securing gear, allowing the conversation to belong primarily to Brandon and Eva. | L4 Eva: "You worry a lot about what happens after we leave." [JUDGMENT: P4 is Brandon and Eva's conversation while Jessie listens.]<br>L5 Brandon: "Somebody should. We keep leaving." [JUDGMENT: Brandon's close continues P4.] |

Flags:

- P2 says Eva admits his refusal forced the family to keep looking; her line is 'Your lie would have worked faster.' Mild.
- P1 receives no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Raina and Samuel sit with Mary under the awning, building a list of everyone who might have carried the phrase to her. | (none) |
| 2 | Samuel is no longer treating the family as a test; he is answering Mary's questions about exactly what he did and did not say. | (none) |
| 3 | Eva looks back from the rig but does not return to investigate immediately. | L0 Eva: "Do you think Samuel said it and forgot?" [CLEAR: P3 is Eva looking back at the question she leaves open.]<br>L1 Jessie: "Possible." [JUDGMENT: Jessie's reply continues P3.]<br>L2 Eva: "Do you think Mary attached it to the wrong memory?" [JUDGMENT: Eva's second question continues P3.] |
| 4 | Brandon and Jessie face forward as Bellweather recedes in clear post-rain light. | L3 Jessie: "Also possible." [JUDGMENT: Jessie's reply; P4 names Jessie facing forward.]<br>L4 Brandon: "Then leave both possibilities alive until you know more." [CLEAR: P4 is Brandon facing forward; his advice.]<br>L5 Eva: "I am getting better at that." [JUDGMENT: Eva's close continues P4.] |

Flags:

- P1, P2 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E05_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e05.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 11; CLEAR 0, JUDGMENT 11

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "Samuel planted the story." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "Then Bellweather gave it a detail he never knew." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "That leaves one clean place to test the theory:" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "the first mistake." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "No preacher." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "No Raina." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "No setup." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "The Last Drop." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "Brandon left." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "Brannock stayed." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L10 CAPTION: "NEXT: BRANNOCK STAYED" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Use one cinematic illustration rather than sequential panels'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository and set promptPanelMode "clean" on all 72 units of E4-E6, including the editorial and teaser units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line appears verbatim in the [DIALOGUE] block with its 'Panel N —' prefix and the proposed panel number, and every panel action appears verbatim as 'Panel N: <action>'. Compared with the current original-mode output, the only lines removed are the unnumbered panel-action lines and unprefixed dialogue lines, each of which reappears with its prefix; nothing else changed.
