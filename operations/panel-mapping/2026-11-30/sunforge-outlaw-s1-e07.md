# Panel-to-dialogue mapping proposal: Sunforge Outlaw S1 Episode 7 (`sunforge-outlaw::sunforge-outlaw-s1-e07`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 52, JUDGMENT 62 across 25 units.

## SUN_S1E07_COVER

- File: `data/shows/sunforge-outlaw-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-bleed portrait comic cover. No interior panel grid, no recap montage, no generic cast-lineup poster, and no process or infographic framing. | (none) |
| 2 | PRIMARY SELLING IDEA: Nessa is competent enough that her family has chosen a permanent responsibility for her—while she has already packed to leave. | (none) |
| 3 | CAMERA / COMPOSITION: Medium-wide human-centered composition. Nessa dominates foreground with travel bag and forward-facing posture. Ada stands in the active family space behind/alongside her with ledger keys or responsibility objects, not villainously but firmly. Jessie is a strong secondary presence reading Nessa's situation with personal recognition. Brandon is clearly visible in deep background doing ordinary communal work, receiving no special attention; Eva notices this normality. | (none) |
| 4 | HUMAN FOCAL HIERARCHY: Nessa's mix of capability, affection and refusal is the first read. Ada must look reasonable and loving enough that the dilemma is real. Jessie should visually recognize the trap without hijacking it. Brandon's de-centering is intentional. | (none) |
| 5 | COMMUNITY / WORLD RICHNESS: Rowan Hold should be one of the richest lived-community covers: family members preparing food, carrying laundry, maintaining gear, talking across worktables, children/elders if appropriate, goat on or near the inert rib if it fits naturally. Avoid posed ensemble symmetry. | (none) |
| 6 | LIGHT / PALETTE / MATERIALS: Warm open shade with bright Sunfields edges, varied cloth colors, sun-browned wood, paper/ink, food and practical domestic materials. The black rib is inert and almost mundane. | (none) |
| 7 | SYMBOLIC SUPPORT: Packed bag versus ledger/keys is secondary to Nessa and Ada's relationship. The objects clarify the choice; they are not the cover. | (none) |
| 8 | THUMBNAIL READ: At small size, Nessa is unmistakable foreground focal figure, with Ada/community mass behind and an open road gap beyond. | (none) |
| 9 | TRADE-DRESS ZONE: Preserve the established Issue 1 masthead and cover-brand architecture. Keep the upper masthead area readable and uncluttered; do not place a key face, hand, or central story object where the logo must cover it. | (none) |
| 10 | SPOILER CEILING: Do not show the family vote, Brandon's consent argument, redistribution of duties, or Nessa's final departure state. | (none) |
| 11 | MUST INCLUDE: Nessa as focal character; Ada as credible loving pressure; Jessie as meaningful secondary figure; busy Rowan Hold family life; Brandon de-centered and ordinary. | (none) |
| 12 | MUST AVOID: Brandon hero composition; empty-chair metaphor; family as villains; mystery silhouettes; generic farmstead; departure victory pose. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-bleed portrait comic cover'.

## SUN_S1E07_EDITOR

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 0, JUDGMENT 10

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "After weeks of wrong names, planted stories, borrowed histories, and people insisting Brandon belongs to them, the road offers something almost suspicious." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "A town that does not care." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "Rowan Hold has work to do, supper to make, arguments to finish, and absolutely no interest in turning Brandon Mack into anybody else." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "For Eva, this is inconvenient." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "For Brandon, it may be paradise." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "For Jessie, it means there is finally room to notice somebody else’s problem." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "No names today." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "— Jeff Hines" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "Star Splitter Visions" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-PAGE ART-DIRECTED SPLASH'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P01

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Rowan Hold sits around shade trees, low stone houses, garden plots and a communal work yard. A black structural rib crosses the yard and supports laundry at one end; a goat stands on the lower curve. | (none) |
| 2 | Brandon, Eva and Jessie enter with the reflexive expectation of being noticed. | (none) |
| 3 | People glance at the strangers, then return to a loud family dispute near a ledger table. | L0 Eva: "Nobody is looking at him." [JUDGMENT: P3 is the glance-then-return beat ('People glance at the strangers, then return'); Eva's watch is P4, but her line opens the Eva/Jessie exchange.]<br>L1 Jessie: "They're looking. They just don't care." [CLEAR] |
| 4 | Eva watches three separate locals ignore Brandon after learning his name. | L2 Brandon: "I could get used to this." [JUDGMENT: Brandon's reaction to being ignored follows the P4 beat (locals ignore Brandon).]<br>L3 Nessa: "I'm leaving tomorrow." [JUDGMENT: Nessa is named in no panel; her line belongs to the P3 family dispute but follows L2, so it closes P4.] |

Flags:

- Nessa (L3) is named in no panel action. Her line belongs to the P3 family dispute, but it follows Brandon's L2, so in reading order it can only sit in P4 (Eva watching locals ignore Brandon).
- Speakers not named in any panel action: Nessa (L3).
- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P02

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Ada Rowan argues with her daughter Nessa beside a table of ledgers while relatives try to continue chores around them. | L0 Ada Rowan: "They chose you after you made that plan." [CLEAR]<br>L1 Nessa: "They chose me because they thought it would stop the plan." [CLEAR] |
| 2 | Nessa has a packed travel bag at her feet, making the argument concrete. | (none) |
| 3 | Jessie notices the bag before she understands the job. | L2 Jessie: "What did they choose you for?" [CLEAR]<br>L3 Nessa: "A life I didn't apply for." [JUDGMENT: Nessa's answer to Jessie's P3 question; P4 is Brandon's silent bean-basket beat.] |
| 4 | Brandon is handed a basket of beans by a child and accidentally becomes useful background to somebody else's story. | (none) |

Flags:

- P2, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P03

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 0, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Nessa shows Eva and Jessie a cool interior record room lined with practical handwritten ledgers, boxes and tied bundles. | (none) |
| 2 | Ada explains that Mira remembered not just facts but context: who was angry, which debt was forgiven and which promise had conditions. | L0 Ada Rowan: "Mira trusted her with every name we have." [JUDGMENT: Ada speaks in P2 (Ada explains what Mira remembered); her line is about Mira's trust, not the context details the action names.] |
| 3 | Nessa demonstrates that she knows the filing system because she helped Mira during busy seasons. | L1 Nessa: "She trusted me to help. She did not appoint me from the grave." [JUDGMENT: Nessa's 'She trusted me to help' matches P3 (she knows the system because she helped Mira).]<br>L2 Eva: "How long did Mira do it?" [JUDGMENT: Eva's question continues the P3 exchange about Mira's work.]<br>L3 Ada Rowan: "Twenty-two years." [JUDGMENT: Ada's answer to Eva; same exchange.] |
| 4 | Jessie recognizes competence being used as evidence of consent. | L4 Jessie: "That number would worry me too." [JUDGMENT: Jessie's reaction is the P4 beat (Jessie recognizes competence used as consent); her wording is about the number of years.] |

Flags:

- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P04

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Nessa stacks the ledgers she would be expected to manage and shows how work arrives every day from multiple households. | (none) |
| 2 | She says one uncle offered a year, Ada said until a replacement was trained and another relative simply assumed she would settle into it. | L0 Eva: "Could you do it for one year and leave after?" [JUDGMENT: Eva's 'one year' suggestion is the P3 beat, but it precedes Nessa's P2 line (uncle/mother), so it must sit in P2 or earlier.]<br>L1 Nessa: "My uncle said a year. My mother said until someone is trained." [CLEAR] |
| 3 | Eva initially suggests a year might be manageable. | (none) |
| 4 | Nessa asks Eva to name the replacement who will be ready in a year. | L2 Nessa: "Nobody has chosen someone to train." [JUDGMENT: Nessa's 'Nobody has chosen someone to train' is the substance of P4 (name the replacement), but as a statement, not the question the action describes.]<br>L3 Jessie: "Temporary work without an exit usually stops being temporary." [JUDGMENT: Jessie is named in no panel; her summary closes the exchange.] |

Flags:

- Action order and dialogue order disagree: P3 ('Eva initially suggests a year might be manageable') answers what Nessa says in P2, but Eva's suggestion (L0) comes first in the dialogue. With dialogue order kept, P3 receives no line.
- P4 says Nessa 'asks Eva to name the replacement'; the dialogue has a statement ('Nobody has chosen someone to train.') rather than a question. P2's 'another relative simply assumed she would settle into it' has no line.
- Speakers not named in any panel action: Jessie (L3).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P05

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Ada takes Jessie to a shaded table where two cousins are already arguing over an old boundary agreement. | (none) |
| 2 | A ledger entry resolves whether an irrigation ditch was loaned seasonally or transferred permanently. | (none) |
| 3 | Ada shows several other current disputes waiting for review. | L0 Ada Rowan: "Without the records, every old promise becomes whoever remembers loudest." [JUDGMENT: Ada's 'every old promise becomes whoever remembers loudest' fits P3 (other disputes waiting); P2's ditch entry is the resolved case.] |
| 4 | Jessie acknowledges the work is necessary without agreeing Nessa must perform it. | L1 Jessie: "Then the work matters." [CLEAR]<br>L2 Ada Rowan: "Nessa is the only person ready." [JUDGMENT: Ada's rejoinder inside the P4 exchange.]<br>L3 Jessie: "Those are different facts." [CLEAR] |

Flags:

- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P06

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 0, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Nessa helps an elderly relative find an old debt entry with obvious affection and patience. | (none) |
| 2 | A child runs in to ask Nessa where a birth record is stored; she answers from memory. | L0 Nessa: "I love these people." [JUDGMENT: Nessa's 'I love these people' sits with her affectionate work in P1/P2; placed in P2 so P3 carries Eva's reaction.] |
| 3 | Eva sees why the family believes Nessa is perfect for the role. | L1 Eva: "They can tell." [JUDGMENT: Eva's 'They can tell' is the P3 beat (Eva sees why the family believes Nessa is perfect).] |
| 4 | Nessa says being able to do the work does not make wanting another life disloyal. | L2 Nessa: "That is why everybody thinks loving them should answer the question." [JUDGMENT: Nessa's last statement is the P4 beat, though the action's wording ('does not make wanting another life disloyal') is not her line.]<br>L3 Jessie: "It doesn't." [JUDGMENT: Jessie is named in no panel; her reply closes P4.] |

Flags:

- P4 describes Nessa saying 'being able to do the work does not make wanting another life disloyal'; her actual line (L2) is 'That is why everybody thinks loving them should answer the question.' P2's child asking where a birth record is stored has no line.
- Speakers not named in any panel action: Jessie (L3).
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P07

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon shells beans with two children and is unexpectedly slow at it. | L0 Child: "You are bad at this." [CLEAR]<br>L1 Brandon: "I am learning that." [CLEAR] |
| 2 | He helps lift a shade frame using the black rib as an anchor point without commenting on the material. | (none) |
| 3 | A local asks his actual name only to know whose cup is whose at supper. | (none) |
| 4 | Eva watches him laugh at losing a bean-shelling race and catches herself waiting for a wrong name that never comes. | L2 Eva: "Nobody here thinks you're somebody else." [CLEAR]<br>L3 Brandon: "Please don't announce it. We might ruin the day." [JUDGMENT: Brandon's reply to Eva continues P4.] |

Flags:

- P3 ('A local asks his actual name only to know whose cup is whose') has no line; P2 and P3 receive no dialogue.
- Speakers not in the scene's `characters` cast list (Sunforge pages have no charactersInline), so the cast block carries no reference for them: Child (L0). Unnamed extras; low impact unless the publisher wants a fixed look.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P08

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Nessa opens her packed bag on a bench for Jessie after asking whether the load is realistic. | (none) |
| 2 | Jessie removes three heavy books, a decorative kettle and a second blanket while adding spare socks and repair cord. | L0 Jessie: "Three books and one spare pair of socks is a philosophy, not a packing plan." [CLEAR]<br>L1 Nessa: "The books matter." [JUDGMENT: Nessa defends the books during the P2 repack.]<br>L2 Jessie: "Then choose one and keep your feet." [JUDGMENT: Jessie's reply about the books; still the P2 repack.] |
| 3 | Eva watches Jessie become unexpectedly patient and specific. | L3 Eva: "You've inspected the entire bag." [CLEAR]<br>L4 Jessie: "Someone should before the road does." [JUDGMENT: Jessie's reply to Eva; P3.] |
| 4 | Nessa asks how Jessie learned to pack. | (none) |

Flags:

- P4 says 'Nessa asks how Jessie learned to pack', but no such line exists on this page; the next page opens with Eva asking it ('Did somebody do this for you?'). P1's 'after asking whether the load is realistic' also has no line. P1 and P4 receive no dialogue.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P09

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Jessie repacks Nessa's gear while Eva asks who taught her. | L0 Eva: "Did somebody do this for you?" [CLEAR] |
| 2 | Jessie says nobody did; she learned by carrying the wrong things until she stopped. | L1 Jessie: "No. That is how I learned about the socks." [CLEAR] |
| 3 | Nessa asks what Jessie overpacked. | L2 Nessa: "What did you carry too much of?" [CLEAR] |
| 4 | Jessie describes hauling duplicate tools because she trusted equipment more than people she might ask for help. | L3 Jessie: "Tools. I packed like every broken machine was personally waiting for me." [CLEAR]<br>L4 Eva: "That sounds more like you than the books." [JUDGMENT: Eva's reaction to the P4 answer.] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P10

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | The three sit in late shade beside the repacked bag. | (none) |
| 2 | Nessa asks whether Jessie left because of a fight, danger or a job. | L0 Nessa: "Why did you leave?" [CLEAR] |
| 3 | Jessie says she left because she wanted to see what happened if she did. | L1 Jessie: "Because I wanted to." [CLEAR]<br>L2 Nessa: "That was enough?" [JUDGMENT: Nessa's follow-up continues the P3 answer.]<br>L3 Jessie: "It was enough to get me out the door." [JUDGMENT: Jessie's reply; same exchange.] |
| 4 | Eva recognizes that the lack of a dramatic reason is precisely what gives the choice weight. | L4 Eva: "The rest came afterward." [CLEAR] |

Flags:

- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P11

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Relatives gather in the common yard after supper and propose a formal vote so no one person can be accused of forcing Nessa. | (none) |
| 2 | Ada presents the procedure as fairness: every adult household gets a voice. | L0 Ada Rowan: "Nobody wants to force you. We can vote." [CLEAR]<br>L1 Nessa: "On who carries the records?" [JUDGMENT: Nessa's question inside Ada's P2 presentation.]<br>L2 Ada Rowan: "On who the family trusts with the work." [CLEAR] |
| 3 | Nessa asks what happens if the majority chooses her and she still leaves. | L3 Nessa: "What happens if the answer is me and I still leave?" [CLEAR] |
| 4 | The family has no prepared answer because the vote was designed to produce consent rather than encounter refusal. | (none) |

Flags:

- P1, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P12

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | One relative votes for Nessa because she knows Mira's system. Another because she has the patience to mediate arguments. Another because she is unmarried and presumed more available. | L0 Relative: "Nessa already knows the books." [CLEAR]<br>L1 Second Relative: "She is good with people who are angry." [CLEAR]<br>L2 Third Relative: "She has fewer obligations than most of us." [JUDGMENT: P1's third reason, but the action says 'unmarried and presumed more available'; the line says 'fewer obligations'.] |
| 2 | Nessa stands beside the circle rather than within it, arms folded, listening to people describe why her life is convenient for them. | L3 Nessa: "You are describing why my time is useful to you." [CLEAR] |
| 3 | Jessie grows visibly irritated at the unmarried argument. | (none) |
| 4 | Brandon watches the physical arrangement before he says anything. | (none) |

Flags:

- P1 and P3 name the third argument as Nessa being 'unmarried' ('Jessie grows visibly irritated at the unmarried argument'); the dialogue (L2) says only 'She has fewer obligations than most of us.' The word 'unmarried' is not spoken.
- Speakers not in the scene's `characters` cast list (Sunforge pages have no charactersInline), so the cast block carries no reference for them: Relative (L0), Second Relative (L1), Third Relative (L2). Unnamed extras; low impact unless the publisher wants a fixed look.
- P3, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P13

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | A wide panel makes the geometry unmistakable: family members seated in a rough circle, Nessa standing just beyond them beside her packed bag. | (none) |
| 2 | Someone asks Brandon whether travelers have a custom for choosing a keeper of records. | L0 Relative: "How do travelers choose who keeps records?" [CLEAR] |
| 3 | Brandon says he has no useful custom, then asks whether Nessa gets a vote. | L1 Brandon: "Poorly, in my experience." [CLEAR]<br>L2 Brandon: "Does the person carrying the work get a vote?" [CLEAR] |
| 4 | Ada says Nessa is part of the family and therefore represented by the process. | L3 Ada Rowan: "She is family. This vote includes her." [CLEAR]<br>L4 Brandon: "She is standing outside the circle." [JUDGMENT: Brandon's reply to Ada; it restates P1's geometry but must follow L3.] |

Flags:

- Speakers not named in any panel action: Relative (L0).
- Speakers not in the scene's `characters` cast list (Sunforge pages have no charactersInline), so the cast block carries no reference for them: Relative (L0). Unnamed extras; low impact unless the publisher wants a fixed look.
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P14

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Ada tells Brandon the matter belongs to family. | L0 Ada Rowan: "You are not family." [CLEAR] |
| 2 | Brandon immediately agrees and starts to step away, refusing the role of outsider-savior. | L1 Brandon: "No, ma'am. This is yours to solve." [CLEAR] |
| 3 | Before leaving, he distinguishes deciding how records will be kept from deciding that Nessa must keep them. | L2 Brandon: "But choosing that the records must be kept is not the same as choosing Nessa to keep them." [CLEAR] |
| 4 | Jessie backs the distinction without turning the argument into travelers versus locals. | L3 Jessie: "You can divide work. You cannot vote somebody into wanting it." [CLEAR] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P15

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Nessa steps into the circle for the first time, not to vote but to speak. | L0 Nessa: "I love you. I am leaving anyway." [JUDGMENT: P1: Nessa steps into the circle to speak; her opening line.] |
| 2 | She thanks relatives who trusted her and says she will spend tonight explaining Mira's system as far as she can. | L1 Nessa: "I will spend tonight teaching anyone who wants to learn the books." [CLEAR] |
| 3 | She refuses to let that help become evidence that she has changed her mind. | L2 Nessa: "That is help. It is not an application." [CLEAR] |
| 4 | Ada realizes the family now has to solve the record problem under the assumption Nessa will truly be gone tomorrow. | L3 Ada Rowan: "Then we have one night." [CLEAR] |

Flags:

- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P16

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The record room fills with several relatives, each taking a different stack rather than one person inheriting the entire room. | (none) |
| 2 | One cousin takes births and marriages, another property agreements, Ada agrees to mediate disputes until a rotation is established. | L0 Ada Rowan: "I can take disputes through winter." [CLEAR]<br>L1 Relative: "I can keep births and marriages if somebody checks my handwriting." [CLEAR] |
| 3 | Nessa explains indexing and where Mira hid corrections to older entries. | L2 Nessa: "Mira's correction book is under the third shelf. She distrusted her own first drafts." [CLEAR] |
| 4 | The central chair remains empty because no single replacement has been crowned. | L3 Eva: "The job got smaller when you stopped making one person hold all of it." [JUDGMENT: Eva is named in no panel; her line is the P4 point (no single replacement).] |

Flags:

- Speakers not named in any panel action: Eva (L3).
- Speakers not in the scene's `characters` cast list (Sunforge pages have no charactersInline), so the cast block carries no reference for them: Relative (L1). Unnamed extras; low impact unless the publisher wants a fixed look.
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P17

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | In Nessa's room, Ada silently folds clothing while Nessa secures the lighter bag Jessie helped arrange. | (none) |
| 2 | Ada removes one family ledger Nessa had packed and replaces it with a small recipe book that belongs to her personally. | (none) |
| 3 | Nessa asks whether Ada wants her to stay. Ada says wanting is not the same as deciding. | L0 Nessa: "You still want me to stay." [CLEAR]<br>L1 Ada Rowan: "Very much." [CLEAR]<br>L2 Nessa: "That is different from choosing for me." [JUDGMENT: In P3 the action gives the 'wanting is not deciding' point to Ada; in the dialogue Nessa says it.] |
| 4 | They finish packing without a dramatic embrace, but the bag is no longer a battlefield. | L3 Ada Rowan: "I am learning the difference late." [JUDGMENT: Ada's concession fits P4 (the bag is no longer a battlefield).] |

Flags:

- P3 says 'Ada says wanting is not the same as deciding', but in the dialogue Nessa makes that point (L2 'That is different from choosing for me.'), and Ada answers 'I am learning the difference late.' The speaker is swapped.
- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P18

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 2, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | At dawn, Jessie checks Nessa's straps and water capacity one last time. | (none) |
| 2 | Nessa says Jessie makes the road sound miserable. | L0 Nessa: "You make the road sound miserable." [CLEAR] |
| 3 | Jessie lists practical failures without trying to frighten her back into staying. | L1 Jessie: "Some days it is." [JUDGMENT: Jessie's reply opens P3, though the action says she 'lists practical failures' and no list is spoken.]<br>L2 Nessa: "Then why stay out there?" [JUDGMENT: Nessa's question continues P3.]<br>L3 Jessie: "Because if I wake up wanting to leave, I can." [JUDGMENT: Jessie's answer about choice; P3/P4 boundary.] |
| 4 | Eva realizes Jessie is defending choice, not travel as a superior way of life. | L4 Eva: "The choice matters more than the direction." [CLEAR]<br>L5 Jessie: "That is closer." [JUDGMENT: Jessie's reply to Eva closes P4.] |

Flags:

- P3 says Jessie 'lists practical failures', but the dialogue has no list (L1 'Some days it is.').
- P1 receives no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P19

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | A small trade caravan waits at the far edge of Rowan Hold. | (none) |
| 2 | Nessa shoulders the lighter bag and says goodbye to Ada first. | L0 Ada Rowan: "Write when you know where letters can find you." [CLEAR]<br>L1 Nessa: "I will." [CLEAR] |
| 3 | Several relatives wave. One uncle turns back to the record room without waving. The mixed reactions remain visible. | (none) |
| 4 | Nessa leaves with the caravan while the trio stays another day rather than making her departure about joining them. | L2 Jessie: "Check your water before the north cut." [JUDGMENT: Jessie is named in no panel; her water advice belongs to the departure in P4.]<br>L3 Nessa: "I kept the socks." [JUDGMENT: Nessa's last line as she leaves with the caravan in P4.] |

Flags:

- Speakers not named in any panel action: Jessie (L2).
- P1, P3 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P20

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Brandon spends a second morning helping repair a shade frame and trading labor for food. | (none) |
| 2 | Eva checks with three residents whether any traveler recently asked about Brandon or another identity; nobody did. | L0 Eva: "No preacher. No wrong name. No person waiting." [CLEAR] |
| 3 | The goat again occupies the black rib, indifferent to Eva's notebook. | L1 Jessie: "Then write that down and stop trying to improve it." [JUDGMENT: Jessie's 'write that down and stop trying to improve it' is the P4 beat, but L2-L3 (the goat) belong to P3 and follow it, so it is placed in P3.]<br>L2 Eva: "The goat spent most of yesterday on the Sunforge." [CLEAR]<br>L3 Jessie: "The goat is not helping your case." [CLEAR] |
| 4 | Jessie tells Eva that nothing happening is allowed to be the result. | (none) |

Flags:

- Action order and dialogue order disagree: L1 (Jessie, the P4 'nothing happening is allowed to be the result' beat) comes before the goat exchange L2-L3 (P3). With dialogue order kept, L1 sits in P3 and P4 receives no line. Alternatively L1-L3 could all go in P4, leaving P3 silent.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P21

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | A child returns Brandon's knife after using it for supper preparation, addressing him correctly without ceremony. | (none) |
| 2 | Ada thanks Jessie for helping Nessa pack, still with mixed feelings. | (none) |
| 3 | Eva closes a notebook page containing mostly crossed-out expectations. | L0 Eva: "Two days and you were Brandon the entire time." [JUDGMENT: Eva closing her notebook (P3) is where her summary fits.] |
| 4 | Brandon receives a wrapped piece of bread from a local who never asked about his past. | L1 Brandon: "It was an excellent two days." [CLEAR]<br>L2 Jessie: "You also lost to a child at bean shelling." [JUDGMENT: Jessie's tease continues P4.]<br>L3 Brandon: "I had an excellent supper afterward." [CLEAR] |

Flags:

- P2 says 'Ada thanks Jessie for helping Nessa pack', but Ada has no line on the page and is not in the scene's `characters` cast list, so the cast block carries no Ada reference for a panel that shows her.
- P1, P2 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_P22

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The rig pulls away while Rowan Hold returns to ordinary work. | (none) |
| 2 | Eva looks back at the black rib and closes the theory page rather than forcing a connection. | L0 Eva: "The Sunforge was there. Brandon was there. Nothing happened." [CLEAR] |
| 3 | Jessie says the place does not disprove every correlation, but it prevents them from treating one as automatic. | L1 Jessie: "That belongs in the notebook too." [CLEAR]<br>L2 Brandon: "Please make 'nothing happened' our new specialty." [JUDGMENT: Brandon is named in no panel; his reply stays in P3 so P4 remains the quiet road-ahead image.] |
| 4 | Far ahead, the road begins opening toward the broad pale terrain of the Long Mile. | (none) |

Flags:

- Speakers not named in any panel action: Brandon (L2).
- P1, P4 receive no dialogue (silent beats).
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## SUN_S1E07_TEASER

- File: `data/shows/sunforge-outlaw-s1/pages_e07.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 0, JUDGMENT 10

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-PAGE ART-DIRECTED SPLASH. Use one cinematic illustration rather than sequential panels. Reserve a large, deliberately quiet field for the supplied editorial body copy. The illustration supports the text without depicting the next issue's reveal literally. | (none) |
| 2 | LETTERING LAYOUT. Treat the supplied CAPTION lines as designed editorial typography, not speech balloons: strong heading, readable body copy, generous leading and margins, and a prominent final hook line. Do not invent any additional text, logos, signage, credits or slogans. | L0 CAPTION: "Two whole days." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L1 CAPTION: "No wrong name." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L2 CAPTION: "No waiting enemy." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L3 CAPTION: "No conspiracy." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L4 CAPTION: "No mystery." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L5 CAPTION: "Then the road opens onto the Long Mile." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L6 CAPTION: "There is someone on the ridge." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L7 CAPTION: "Far enough away to ignore." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L8 CAPTION: "Close enough to keep seeing." [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.]<br>L9 CAPTION: "NEXT: THE FARTHER RIDER" [JUDGMENT: Editorial CAPTION typography; P2 is the lettering-layout directive.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-PAGE ART-DIRECTED SPLASH'.
- panelPlan entries are {text} objects; clean mode needs {panel, action, dialogueIndices}, so 'text' becomes 'action' with the wording unchanged.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository and set promptPanelMode "clean" on every listed unit, including the covers, editorials and teasers recommended NOT to switch, so that every mapping was tested (75 units: 25 per issue). I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line appears exactly once in the assembled text, verbatim and in its original order, with its 'Panel N —' prefix matching the proposed panel, and every panel action appears verbatim as 'Panel N: <action>'. Compared with the current original-mode output from the same commit, the only lines removed are the reformatted panel and dialogue lines, and no other lines were added.
