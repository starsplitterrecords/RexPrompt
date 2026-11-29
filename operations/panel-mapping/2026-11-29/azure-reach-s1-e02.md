# Panel-to-dialogue mapping proposal: Azure Reach S1 Episode 2 (`azure-reach::azure-reach-s1-e02`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 58, JUDGMENT 2 across 12 units.

## AZR_S1E02_COVER

- File: `data/shows/azure-reach-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | SINGLE FULL-BLEED PORTRAIT COVER. FIRST READ: a magnificent dolphin sweeping close through luminous cobalt water, large enough to dominate the lower two-thirds of the illustration. The animal's body, movement, reflected light and scale must be beautiful enough to sell Azure Reach even if the reader notices nothing else. | (none) |
| 2 | SECOND READ: at the dry-side keeper return point near the glass, an intact smartphone has just been nudged or deposited into the return area. It is a small but unmistakable anomaly inside the beautiful image—not the largest object on the page. | (none) |
| 3 | A few guests beyond the glass are transfixed. One looks from the returned phone to an object in their own hand. Their reaction should make the contagious interpretation understandable without depicting anyone actually dropping another object. | (none) |
| 4 | Julian and Pip may appear as secondary public-side figures noticing the same shift. Keep them small enough that the dolphin remains the cover star. | (none) |
| 5 | Composition hierarchy: DOLPHIN -> LUMINOUS HABITAT -> RETURNED PHONE -> HUMAN REACTION. Do not invert that order. | (none) |
| 6 | The dolphin is natural, powerful and behaviorally credible. No smile, wink, presenting gesture or sentimental eye contact that assigns human intention. | (none) |
| 7 | Reserve the upper 27–30% for the established AZURE REACH masthead/trade dress, using clean deep-blue water and light shafts as the negative-space field. | L0 DISPLAY: "STAR SPLITTER VISIONS" [CLEAR]<br>L1 DISPLAY: "AZURE REACH" [CLEAR]<br>L2 DISPLAY: "SPECTACULAR ABOVE. INDISPENSABLE BELOW." [JUDGMENT: Tagline treated as part of the established trade dress that P7 reserves.]<br>L3 DISPLAY: "ISSUE #2" [JUDGMENT: Issue number treated as part of the trade dress.] |
| 8 | Thumbnail test: at small size the cover must first read as a spectacular dolphin image; on a second glance the phone and human reaction must still be discoverable. | (none) |
| 9 | Spoiler ceiling: no blue training tokens, formal Retrieval Window demonstration, branded souvenir, behavior card, completion-point retail, later public correction or final solution. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'SINGLE FULL-BLEED PORTRAIT COVER'.

## AZR_S1E02_P12

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p07_p12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. A display mockup puts souvenir tokens too close to the route back toward the dolphin gallery. | (none) |
| 2 | 2. Beatrice stops the setup before staff finish it and points out how easily a guest could mistake the object for something to bring to the habitat. | L0 Beatrice: "Not here. If it looks like something guests bring to the dolphin, we're right back where we started." [CLEAR] |
| 3 | 3. Elliot confirms it also cannot resemble active training equipment. | L1 Elliot: "It also can't resemble the training gear." [CLEAR] |
| 4 | 4. Pip moves the handoff point to after the demonstration; Fleur changes the display language and shape. | L2 Pip: "Hand it over after the demo." [CLEAR]<br>L3 Fleur: "Different shape. Different display. Nothing that points back to the water." [CLEAR] |
| 5 | 5. Maya watches a family leave the habitat empty-handed before reaching the new souvenir position. | (none) |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P13

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p13_p18.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | TRANSITION — Carry the retail-edge discussion back toward the Dolphin Gallery as part of the same working pass; the public habitat re-enters view before the new layout discussion begins. 1. WIDE ESTABLISHER across the public dolphin gallery: Fleur stands just off-center with the luminous habitat filling the background, studying actual crowd lanes, reflections and staff access rather than posing. Leave clean upper-left negative space for her first balloon. | (none) |
| 2 | 2. MEDIUM OVER-SHOULDER on Fleur's tablet as she strips hearts, hands and sentimental gifting graphics from the proposed signage and resolves it into a restrained blue RETRIEVAL WINDOW identity; the real habitat remains visible beyond the screen so design and operation read as one system. | L0 Fleur: "No hearts, no hands, and no suggestion that a visitor was chosen." [CLEAR] |
| 3 | 3. LOW WIDE along the rail: Sal installs the low-profile boundary while Fleur watches sightlines instead of supervising him; keep the barrier elegant, permanent-looking and clearly compatible with staff movement. | L1 Sal: "I can build the sign from simple panels." [CLEAR] |
| 4 | 4. TWO-SHOT at child height: Nia crouches to test the lower rail and turn radius with her tablet while a stroller/wheelchair-scale circulation path remains visibly open. Her corrections should read as professional accessibility work, not fussiness. | L2 Nia: "Lower the rail here and keep the turn clear." [CLEAR] |
| 5 | 5. QUIET WIDE PANEL: Maya enters the finished public view and sees the crowd naturally standing farther back while the habitat remains beautiful. Fleur is foreground edge, Maya midground, dolphin water beyond; the image proves the boundary reduced pressure before Maya says so. | L3 Maya: "Visitors can still see the habitat from there." [CLEAR]<br>L4 Fleur: "Then keep the center aisle open for staff." [CLEAR] |

Flags:

- P1 action says 'Leave clean upper-left negative space for her first balloon', but Fleur's first line is authored as Panel 2, so P1 has no dialogue. The action and the subtext conflict.
- Panel actions start with their own number ('1. ...', and P1 'TRANSITION — ... 1. WIDE'), so clean mode renders 'Panel 1: TRANSITION — ... 1. WIDE ...'. The numbering is doubled but nothing is lost; the action text is kept exactly as written.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## AZR_S1E02_P14

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p13_p18.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. Raf finds an unlabeled tray of souvenir samples at the food-service edge and assumes they are cookies. | L0 Rafael “Raf” Morales: "Are these retrieval cookies?" [CLEAR] |
| 2 | 2. Sal, carrying practical equipment, casually identifies them as retrieval souvenirs without slowing down. | L1 Salvatore “Sal” Delgado: "Souvenirs. Retrieval souvenirs." [CLEAR] |
| 3 | 3. Julian, passing through, hears the name and looks toward the gallery; he has found the solution to a naming problem he did not intend to have. | L2 Julian Heatherington: "Fleur needs a name for the exit display. I'm taking that." [CLEAR] |
| 4 | 4. Beatrice considers the name and gives a small approving nod, not a corporate naming speech. | (none) |
| 5 | 5. Raf looks back at the unlabeled tray and imagines what would happen if he treated its contents as food. | (none) |
| 6 | 6. Julian heads toward Fleur, pleased, while Sal continues his work and Raf calls after them about the tray. | L3 Rafael “Raf” Morales: "Then label the tray before I start frosting them." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P15

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p13_p18.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. WIDE REHEARSAL beside the CLOSED Retrieval Window: Julian stands on a camera mark, Kyler filming and Fleur composing. Maya, Dora and Pip are nearby but need not all speak. | L0 Julian: "I can make this look enormous." [CLEAR] |
| 2 | 2. THROUGH KYLER'S CAMERA: Julian steps into a perfect publicity close-up that blocks the dolphin and trainer beyond the glass. | (none) |
| 3 | 3. PIP AND JULIAN TWO-SHOT: Pip points out the obstruction without lecturing, and Julian has a small, genuine moment of self-awareness. | L1 Pip: "You're blocking the enormous part." [CLEAR] |
| 4 | 4. Julian steps sideways; the dolphin and trainer become the natural focus, with the beautiful gallery allowed to breathe. | (none) |
| 5 | 5. Fleur adjusts the angle, and Julian delivers a short inviting line while the animal remains dominant in frame. | L2 Fleur: "Better. Keep the dolphin and the trainer in frame." [CLEAR]<br>L3 Julian: "Do I still get a close-up?" [CLEAR]<br>L4 Fleur: "If there's space." [CLEAR] |
| 6 | 6. WIDE FINAL REHEARSAL: Fleur gives Julian only a sliver of the camera frame. He accepts it with a rueful smile; Maya and Dora look on, amused without commenting. The gallery is ready. | L5 Julian: "Watch the far window." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P16

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p13_p18.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. HALF-PAGE BEAUTY REVEAL: a dolphin completes a familiar approved blue-token return with its trainer, framed in dimensional luminous water. This is remarkable to watch without an explanatory caption. | L0 Julian Heatherington: "Watch the far window." [CLEAR] |
| 2 | 2. A child presses closer to the viewing glass, delighted by the quick change of direction the dolphin makes after the return. The child stays safely behind the barrier. | L1 Child: "She turned so fast!" [CLEAR] |
| 3 | 3. Dora watches the reaction with quiet amusement while the trainer and dolphin reset naturally beyond glass; no teaching diagram or classroom exchange. | L2 Dr. Dorothea “Dora” Kwon: "You caught the good part." [CLEAR]<br>L3 Child: "I was trying not to blink." [CLEAR] |
| 4 | 4. Julian glances from the absorbed child back toward the water. Maya sees guests watching the animals rather than their phones. Leave room for the habitat to carry the close. | L4 Julian Heatherington: "So was I." [CLEAR] |

Flags:

- L0 Julian ('Watch the far window.') is authored for Panel 1, but the P1 action does not name Julian and says the reveal works 'without an explanatory caption'. Julian is off-panel or unplaced.
- L3 Child is authored for Panel 3, but the P3 action names only Dora (the child is in P2). Child is not named in P3.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P17

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p13_p18.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 8, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. MEDIUM WITH FOREGROUND HAND: a guest raises a handmade friendship bracelet on the public side of the Retrieval Window. Pip notices; the dolphin is safely behind glass and does not approach any guest object. | L0 Guest 2: "I made this for her." [CLEAR] |
| 2 | 2. Pip uses an open hand and friendly proximity to stop the gesture before it crosses the guest rail. No grabbing, shaming, or animal danger. | L1 Pip: "Keep it. You can wear it while you watch." [CLEAR] |
| 3 | 3. Pip and the guest speak while the bracelet remains entirely outside the habitat. The guest is embarrassed but sincere, and Pip treats the handmade object with respect. | L2 Guest 2: "I thought she'd like something personal." [CLEAR]<br>L3 Pip: "It's a nice bracelet. She has her trainer and her token." [CLEAR] |
| 4 | 4. WIDE HABITAT: the dolphin completes its normal approved blue-token routine with its trainer, wholly independent of the guest gesture. | (none) |
| 5 | 5. CHILD-HEIGHT: the child from the previous page spots another turn in the water, interrupting the human preoccupation without delivering a lesson to the adult. | L4 Child: "Look! She's coming back!" [CLEAR] |
| 6 | 6. FINAL CROWD WIDE: the bracelet lowers as the guest joins everyone watching the dolphin. Julian directs attention to the far window; livestream comments react to the actual animal behavior, not an improvised rulebook. | L5 Julian: "Over by the far window." [CLEAR]<br>L6 Live Comment Bubbles: "THERE SHE GOES" [CLEAR]<br>L7 Live Comment Bubbles: "LOOK AT THAT TURN" [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P18

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p13_p18.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. The dolphin and trainer dominate an elegant public frame; Julian presents only what is actually visible. The beautiful behavior, not a lecture about it, is the draw. | L0 Julian: "Stay with the water." [CLEAR] |
| 2 | 2. Kyler sees the audience holding steady and quietly shows Beatrice; Fleur keeps the actual animal and trainer in view. Do not claim the honest clip beat the viral clip by a metric. | L1 Fleur: "Widen. Keep the trainer in frame." [CLEAR]<br>L2 Kyler: "They're staying for this." [CLEAR] |
| 3 | 3. Beatrice is still watching the rising interest when Dora signals the normal end of the animal session. A silent interrupted gesture is enough; no invented crisis. | L3 Dora: "That's her session." [CLEAR] |
| 4 | 4. Julian sees Dora's signal and ends the live segment immediately. He does not ask Maya for permission, bargain for more time, or narrate his virtue. | L4 Julian: "And that's our time. Enjoy the rest of Azure Reach." [CLEAR] |
| 5 | 5. As the trainer exits, the dolphin continues natural behavior. Maya sees Julian put the microphone away. They share no congratulatory dialogue. | (none) |

Flags:

- P3 action says 'A silent interrupted gesture is enough', but Dora speaks L3 ('That's her session.') in Panel 3. The action and the dialogue conflict mildly.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P19

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p19_p22.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. WIDE POST-DEMONSTRATION EXIT: Pip and Nia manage a pleasant keepsake station with souvenir objects visibly distinct from all training equipment; the dolphin habitat remains well behind them. | (none) |
| 2 | 2. Guest 1 asks about buying an extra souvenir for a sibling. Nia recognizes the family dynamic immediately rather than providing another dolphin-ownership correction. | L0 Guest 1: "My sister missed it. Can I get one for her?" [CLEAR]<br>L1 Nia: "You're brave. My sister would make me buy two." [CLEAR]<br>L2 Guest 1: "She's already asked for two." [CLEAR] |
| 3 | 3. Pip hands over the second keepsake and the short accompanying card. Focus on friendly service and character acting rather than reading the entire card aloud. | L3 Pip: "Then you're in exactly the right line." [CLEAR] |
| 4 | 4. The guest laughs at the prospect of explaining the purchase at home; children nearby enjoy their souvenirs. | (none) |
| 5 | 5. Beatrice and Elliot quietly observe the tasteful exit display, pleased for different personal reasons. Avoid a metrics or disclaimer progress report. | L4 Beatrice: "The exit display looks good." [CLEAR] |
| 6 | 6. Nia and Pip exchange an exhausted, affectionate look while the next family approaches. The habitat remains beautiful in the distance. | (none) |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P20

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p19_p22.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. LARGE BRIGHT FOOD-COURT VIEW: the live menu STILL reads DOLPHIN-SHAPED CHICKEN NUGGETS, exactly as corrected on Page 5. Fleur has made its visual design warmer and clearer, with CHICKEN prominent and appealing nugget photography. Do not imply the wording has just been changed again. | (none) |
| 2 | 2. WIDE FAMILY TABLE: children happily eat the dolphin-shaped chicken nuggets; a distant screen shows the beautiful public gallery with no new text. | (none) |
| 3 | 3. AT THE COUNTER: a child asks for another dolphin-shaped snack in ordinary kid shorthand. Raf hears it without alarm. | L0 Child: "Another dolphin, please." [CLEAR] |
| 4 | 4. Raf goes right back to serving food, with the shaped nugget plainly visible and the actual habitat far away. | L1 Raf: "Chicken nuggets coming up." [CLEAR] |
| 5 | 5. Elliot, Beatrice, and Fleur stand in the lively food court; their reactions are distinct and do not become a review meeting. | L2 Fleur: "I made the board a little more inviting." [CLEAR]<br>L3 Raf: "Now people are ordering instead of interviewing me." [CLEAR]<br>L4 Beatrice: "And the customers look happy." [CLEAR] |
| 6 | 6. FINAL ON RAF: the kitchen hums normally, orders move, and he enjoys having actual work to do instead of fielding semantic questions. The accurate, cheerful menu remains visible. | L5 Raf: "I missed the sound of the fryer." [CLEAR] |

Flags:

- L3 Raf is authored for Panel 5, but the P5 action names only Elliot, Beatrice and Fleur. Raf is not named in P5.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P21

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p19_p22.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. The four walk beside the glowing kelp forest as satisfied visitors pass with their keepsakes; everything looks effortless again. | (none) |
| 2 | 2. Julian indulges in a little self-congratulation, and Pip notices the detail he would prefer to gloss over. | L0 Julian Heatherington: "I gave the dolphin plenty of screen time." [CLEAR]<br>L1 Pip O'Mally: "You were in the corner of every shot." [CLEAR] |
| 3 | 3. Julian defends his camera presence with surprising sincerity; Maya watches the exchange without issuing another correction. | L2 Julian Heatherington: "A tasteful corner." [CLEAR] |
| 4 | 4. Maya looks at a brief message from Dora confirming the dolphins are fine and pockets the phone without announcing a performance metric. She notices Julian still enjoying the guests' reactions. | (none) |
| 5 | 5. Sal catches one more vanity from Julian with a quiet practical observation. The public side remains calm and lovely. | L3 Salvatore “Sal” Delgado: "You still managed to wave goodbye twice." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.

## AZR_S1E02_P22

- File: `data/shows/azure-reach-s1/encoded/pages_e02_p19_p22.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | 1. WIDE SUNSET SERVICE-DOCK VIEW: Maya and Sal sit in clean workwear with the glowing public marine park beyond. There is no emergency and no crowd of colleagues. | (none) |
| 2 | 2. Maya watches guests departing happily with their own belongings; Sal notices that the service area is finally quiet. | L0 Maya: "The crowd went home happy." [CLEAR]<br>L1 Sal: "And with their belongings." [CLEAR] |
| 3 | 3. Maya casually mentions that Julian stopped when Dora cued the end. Sal catches the uncharacteristic appreciation but says nothing; his expression carries it. | L2 Maya: "Julian stopped when Dora gave the cue." [CLEAR] |
| 4 | 4. A dolphin surfaces distantly in its normal habitat, completely independent of the human conversation. The park remains beautiful. Maya takes in the view without another explanation. | L3 Maya: "Not a bad day." [CLEAR] |

Flags:

- L3 Maya ('Not a bad day.') is authored for Panel 4, whose action says Maya 'takes in the view without another explanation'. This is a minor tension, not a contradiction.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- Panel actions begin with their own number ('1. ...'), so clean mode renders 'Panel 1: 1. ...'. The numbering is doubled; the action text is kept exactly as written.
## Verification

Verification (2026-11-29): I applied each proposed panelPlan to a scratch copy of origin/main bfd2733 outside the repository, re-encoding the gzip+base64 files for Azure Reach. I set promptPanelMode "clean" on every listed unit, including the units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and Azure's '(Panel N)' subtext lines, which the prefix replaces.
