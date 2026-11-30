# Panel-to-dialogue mapping proposal: Rex Fleet Issue 12 (`rex-fleet::rex-fleet-i12`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every story page in the issue with no approved draft, a multi-entry panelPlan and no promptPanelMode. Cover and editorial pages were not reviewed (out of scope for this assignment).

Totals: CLEAR 79, JUDGMENT 15 across 21 units.

Recommendation: set clean on 17 units; 4 units are blocked until the publisher approves correcting their authored `Panel N` subtext (it names panels the page does not have); 0 cover/editorial units should stay as they are.

## RF_I12_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The Relic Court opens with the ceasefire clock visible on the wall and the Auric Gate traffic feed still running beside it. | (none) |
| 2 | Dominion is not giving a closing speech; he states the deadline. | L1 Halev: "My people won't stop using the Gate because that clock runs down." [CLEAR]<br>L4 Halev: "I'd prefer they knew before another freighter arrived." [CLEAR] |
| 3 | Halev checks the clock. | L2 Venn: "And the first ship caught between orders will belong to neither side." [CLEAR]<br>L5 Venn: "Then put an extension on the table. We can fight over who controls it afterward." [CLEAR] |
| 4 | Venn makes him say what the meeting is actually for. | L0 Dominion: "The ceasefire expires at 0600." [CLEAR]<br>L3 Dominion: "My officers need to know whether to hold fire at dawn." [CLEAR] |

Flags:

- Authored subtext is keyed by speaker (Dominion 4, Halev 2, Venn 3) and out of reading order (4, 2, 3, 4, 2, 3). It contradicts the actions: P2 says Dominion 'states the deadline' but his deadline line (L0) is Panel 4; P3 is Halev checking the clock but Halev's lines are Panel 2; P4 is Venn pressing him but Venn's lines are Panel 3. Clean mode must follow the subtext; the publisher may want it corrected first.
- P1 receives no dialogue.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I12_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Jex arrives late enough to interrupt the formal opening and slides physical ledger copies down the court table. | (none) |
| 2 | He opens Dominion's copy to page fourteen himself. | L0 Jex: "Before anybody decides anything—page fourteen." [CLEAR]<br>L1 Dominion: "What am I looking at?" [CLEAR] |
| 3 | The transaction tree is visible beside the sabotage packet from Abby. | L2 Jex: "Same account tree. Reserve buys, the man who stabbed me, Shatterforge vent relays." [CLEAR]<br>L3 Halev: "Copies?" [CLEAR] |
| 4 | Halev asks the practical preservation question while Jex is still distributing copies. | L4 Jex: "Enough that killing me would waste everyone's morning." [CLEAR] |

Flags:

- P4 action says Halev asks the practical preservation question, but 'Copies?' (L3) is authored Panel 3.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I12_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 7, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Dominion highlights the mixed-escort clause on the draft. | (none) |
| 2 | Abby answers by pulling up the Gate replay showing her ships physically inside Fleet shield geometry. | (none) |
| 3 | Dominion distinguishes emergency from policy; Abby refuses to romanticize the emergency. | L0 Dominion: "You want Shard ships inside Fleet beacon control." [CLEAR]<br>L1 Abby: "My ships were inside your shields at the Gate." [CLEAR]<br>L2 Dominion: "During a battle. I could see where your guns were pointed." [CLEAR]<br>L3 Abby: "You were watching me. I was watching Pike. We both knew what could happen." [CLEAR]<br>L4 Dominion: "And when your seven captains disagree with you?" [CLEAR]<br>L6 Abby: "They can refuse me too. I'm not asking you to pretend otherwise." [CLEAR] |
| 4 | Tess contributes only the observable result. | L5 Tess: "They made their own choice at the Gate. Abby didn't make them cross." [CLEAR] |

Flags:

- Authored subtext puts six of seven lines in P3 and is out of reading order (L6 returns to Panel 3 after Tess's Panel 4 line). P1 (Dominion highlights the mixed-escort clause) and P2 (Abby's replay) get none of the lines that describe them.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1, P2 receive no dialogue.

## RF_I12_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Halev is negotiating the closure clause with Venn when Billie walks in uninvited, takes a draft from an aide, and immediately finds the timing language. | L0 Halev: "If Verge crews fly the route, Verge gets a say before somebody closes it." [CLEAR: Differs from authored subtext 'Panel 2'.]<br>L1 Venn: "They do. I'm not asking Auric to hand its doors to Fleet." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | She interrupts because the text contradicts the verbal agreement happening in front of her. | L2 Billie: "Then who's reading the timing marks?" [CLEAR: Differs from authored subtext 'Panel 3'.]<br>L3 Halev: "What are you seeing?" [JUDGMENT: Halev's question answers the P2 interruption; could open P3. Differs from authored subtext 'Panel 3'.] |
| 3 | Everyone's attention moves from Billie to the actual line on page three. | L4 Billie: "Page three. 'Fleet timing authority.' You left that for your officers to interpret." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L4 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel (2, 2, 3, 3, 4 against a 3-panel page).

## RF_I12_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 9; CLEAR 9, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Billie identifies the Fleet-controlled timing, beacon and lateness clauses. | L0 Billie: "Fleet clock. Fleet beacons. Fleet decides who's late." [CLEAR] |
| 2 | Abby agrees with the clause objection; Tess names Mercy of Dawn so the agreement cannot be mistaken for absolution. | L1 Abby: "My captains could follow every mark and still have Fleet call us late." [CLEAR]<br>L2 Tess: "Mercy of Dawn happened without it." [CLEAR] |
| 3 | Billie does not defend herself. She accepts that the atrocity remains part of the record. | L3 Billie: "Never said it didn't." [CLEAR] |
| 4 | Venn points to the need for one Gate clock. Naomi answers that one clock does not require one owner. | L4 Venn: "The Gate still needs one clock." [CLEAR]<br>L5 Naomi: "One clock. Not one owner." [CLEAR] |
| 5 | Halev orders shared timing into the draft; Dominion makes Naomi define the two-party publication mechanism. | L6 Halev: "Then write shared timing." [CLEAR]<br>L7 Dominion: "How?" [CLEAR]<br>L8 Naomi: "Two parties publish the mark. Same for a closure." [CLEAR] |

Flags:


## RF_I12_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Billie drops a Shard coin on the draft to hold down page three while the clerk makes the change. | (none) |
| 2 | She does not sit. | (none) |
| 3 | The coin remains on the page through the next round of edits, a practical marker of the objection she forced into the room. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I12_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 10; CLEAR 6, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | The Accord is written in real time on a shared projected draft; the room is working, not ceremonial. | (none) |
| 2 | Venn reads a weapons clause; Naomi catches dangerous ambiguity and edits it. | L0 Venn: "Published windows. Mixed escorts. Weapons cold inside the civilian perimeter." [CLEAR]<br>L1 Naomi: "'Unless fired on' comes out." [CLEAR]<br>L2 Venn: "Agreed. No first fire." [JUDGMENT: Venn's agreement closes the P2 edit.] |
| 3 | Halev adds civilian cargo priority. | L3 Sera: "Civilian cargo moves before military repositioning." [JUDGMENT: P3's beat is civilian cargo priority, but the action gives it to Halev and Sera speaks it (see flags).] |
| 4 | Dominion tests emergency closure while the draft shows the measured Gate-failure exception separately from political discretion. | L4 Dominion: "Who closes the Gate?" [CLEAR]<br>L5 Halev: "Two parties." [JUDGMENT: Halev is not named in P4; his answer is part of the closure exchange.]<br>L6 Naomi: "Unless the Gate itself is failing." [CLEAR] |
| 5 | Selene adds a shared-log clause: all parties receive the same raw transit timestamps, incident telemetry and amendments even when their narrative reports disagree. | L7 Selene: "And everyone gets the same raw logs. Keep your own interpretation." [CLEAR] |
| 6 | Dominion limits the trial by physically entering '30 DAYS / AURIC GATE ONLY.' | L8 Dominion: "Thirty days. Auric Gate." [CLEAR]<br>L9 Abby: "Long enough to find out if this works." [JUDGMENT: Abby is named in no panel; her reply to the thirty-day limit sits with P6.] |

Flags:

- P3 action contradicts dialogue: action says 'Halev adds civilian cargo priority', but Sera speaks that line (L3); Halev's only line (L5) answers the closure question in P4.
- Speakers not named in any panel action: Sera (L3), Abby (L9).
- P1 receives no dialogue (establishing the working room).

## RF_I12_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 8; CLEAR 1, JUDGMENT 7

| Panel | Action | Lines |
|---|---|---|
| 1 | After the larger room breaks into clerks and signatures, Venn and Abby meet at the edge of the table over the final thirty-day line. | L0 Venn: "Thirty days." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 2 | Neither offers reconciliation. | L1 Abby: "I thought you'd refuse to put my captains on the same schedule as yours." [JUDGMENT: Start of the no-reconciliation exchange (P2). Differs from authored subtext 'Panel 4'.]<br>L2 Venn: "I thought you'd demand a permanent place at the Gate." [JUDGMENT: P2 exchange. Differs from authored subtext 'Panel 3'.]<br>L3 Abby: "Neither of us got what we came in asking for." [JUDGMENT: P2 exchange. Differs from authored subtext 'Panel 4'.]<br>L4 Venn: "I still don't know whether I can trust all seven of them." [JUDGMENT: P2 exchange (trust of the seven). Differs from authored subtext 'Panel 3'.]<br>L5 Abby: "Neither do I. I know which seven held their places when it mattered." [JUDGMENT: P2 exchange. Differs from authored subtext 'Panel 4'.] |
| 3 | They confirm the time they have bought and separate to their own people. | L6 Venn: "If one of them breaks the agreement, I won't have time to call you before I act." [JUDGMENT: Working terms as they separate (P3).]<br>L7 Abby: "Then don't. Just make sure you know which ship you're aiming at." [JUDGMENT: Last line before they separate (P3). Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L1 'Panel 4', L3 'Panel 4', L5 'Panel 4', L7 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext alternates by speaker (Venn 'Panel 3', Abby 'Panel 4') on a 3-panel page; it is not a panel sequence.
- 8 lines on 3 panels; P2 carries 5. Placement of L1-L7 between P2 and P3 is judgment; the actions give no line-level beats.

## RF_I12_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Dusk at Auric Gate. | (none) |
| 2 | New shared-timing markers replace the old Fleet-only labels on the control displays. | (none) |
| 3 | Verge, Fleet and Abby-aligned Shard crews are all physically present at the launch board, awkwardly sharing the same countdown. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I12_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The first Accord convoy waits at Auric Gate while three independent instrument sets watch the same anchor alignment and reciprocal-gap window. | (none) |
| 2 | Venn calls the countdown from Thunderbreak; Naomi and Abby each confirm the same physical mark from their own ships before anyone moves. | L0 Venn: "Green One, shared mark in ten." [CLEAR]<br>L1 Naomi: "Verge confirms." [CLEAR] |
| 3 | The displays need not look identical, but their measured window agrees. | L2 Abby: "Shard escort confirms." [CLEAR] |
| 4 | The convoy crosses only after all three confirmations are visible, making cooperation operational rather than symbolic. | L3 Venn: "Mark." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I12_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | On Sunlash, one Verge escort drifts too close to a Shard partner while everyone is hyper-aware of the new mixed formation. | (none) |
| 2 | Naomi corrects the spacing and punctures the pilot's nervous attempt at friendliness. | L0 Naomi: "Blue Two, don't bunch up just because we have company." [CLEAR]<br>L1 Pilot: "Trying to be friendly." [CLEAR: Differs from authored subtext 'Panel 3'.]<br>L2 Naomi: "Try flying." [CLEAR: Differs from authored subtext 'Panel 4'.] |
| 3 | The ships settle into a workable distance. | (none) |

Flags:

- Authored subtext names a nonexistent panel (L2 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel (2, 3, 4 against a 3-panel page). P2's action names all three lines, so P1 and P3 stay silent.
- P1, P3 receive no dialogue.

## RF_I12_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | On Gravefire, Tess watches a Shard escort misread the shared clock and blame the Fleet. | L0 Tess: "Same mark. Keep your own spacing." [JUDGMENT: Tess is named in P1; her mark call precedes the pilot's P1 misreading. Differs from authored subtext 'Panel 2'.]<br>L1 Shard Pilot: "Fleet's early." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 2 | She checks the mark, corrects the pilot, and keeps the formation moving. | L2 Tess: "No. You're late." [CLEAR: Differs from authored subtext 'Panel 4'.] |
| 3 | Cooperation looks like mundane correction, not harmony. | (none) |

Flags:

- Authored subtext names a nonexistent panel (L2 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel (2, 3, 4 against a 3-panel page).
- P3 receives no dialogue.

## RF_I12_P13

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The First Accord Convoy passes through the measured Gate window under genuinely mixed escort. | (none) |
| 2 | Civilian cargo is visibly ahead of military repositioning ships waiting their turn. | (none) |
| 3 | The formation is heterogeneous because different ship institutions and regional practices are cooperating rather than being standardized into a Fleet tableau. | (none) |
| 4 | The route works without implying the political differences are solved. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I12_P14

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The mostly empty Arena Vault makes the Triarch's loss of public authority visible without implying they have lost their military or commercial power. | (none) |
| 2 | Trade studies how every remaining cargo contract must pass through a single working Gate. Fear watches the thirty-day trial and the uncertainty surrounding future crossings. | L0 Trade Mask: "One Gate. Every shipment still needs someone to book passage." [CLEAR]<br>L1 Fear Mask: "Thirty days. One bad crossing and people will start doubting their captains again." [CLEAR] |
| 3 | An emissary asks whether they should stop Saville's escorts now. Trade refuses to lose remaining paying customers merely to attack this first convoy. | L2 Emissary: "Saville's ships are escorting freighters right now. We could stop them." [CLEAR]<br>L3 Trade Mask: "And lose the customers we still have? Not yet." [CLEAR] |
| 4 | Raid orders their ships held beyond the approach. The masks have different calculations, and choosing not to strike today is an active political decision. | L4 Raid Mask: "Hold our ships outside the approach. Let them try to keep it open." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I12_P15

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Billie watches the shared convoy from Ashfang outside the Accord formation. | (none) |
| 2 | An officer notes that her objection actually changed the document and asks the obvious follow-up. | (none) |
| 3 | Billie refuses for the most personal reason possible. | (none) |
| 4 | She stays outside without attacking the lane. | L0 Officer: "They changed the timing clause." [CLEAR]<br>L1 Billie: "Fleet doesn't own the clock anymore. Abby got that much." [CLEAR]<br>L2 Officer: "So why aren't we joining the escort?" [CLEAR]<br>L3 Billie: "I took these ships out to fight Fleet. My crews didn't sign up to escort it home." [CLEAR]<br>L4 Officer: "Some of them watched you save that skiff." [CLEAR]<br>L5 Billie: "They can ask me about it when we're alone. Keep us outside the formation." [CLEAR] |

Flags:

- All 6 lines are authored Panel 4, but P2 (officer notes the change and asks the follow-up) and P3 (Billie refuses) describe them; P1-P3 receive no dialogue.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I12_P16

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 1, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Selene works alone at an ordinary analysis desk with Fleet, Verge and Shard after-action files open side by side. | L0 Selene: "Three accounts. One crossing." [JUDGMENT: Selene with three files side by side (P1); could sit in P2.] |
| 2 | Their annotations disagree about who led, who yielded and why the crossing worked, but raw Gate-exit timestamps and ship tracks align. | L1 DISPLAY: "GATE EXIT — 04:18:22 / FLEET · VERGE · SHARD" [CLEAR] |
| 3 | She tags the disagreements instead of rewriting them into one account. | L2 Selene: "Keep the disagreements. Lock the telemetry." [JUDGMENT: She tags the disagreements (P3); the same line names P4's telemetry lock.] |
| 4 | A display locks the shared telemetry while leaving each source report attached to its provenance. | (none) |
| 5 | Selene closes the working file with unresolved questions still visible. | (none) |

Flags:

- L1 is DISPLAY lettering (GATE EXIT timestamp). P4 also describes 'a display' locking telemetry; the timestamp could belong to P4 instead of P2 if the publisher reads it as the lock display.
- P4, P5 receive no dialogue.

## RF_I12_P17

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Jex helps unload newly arrived crates because his staff are overwhelmed; he still talks business with Naomi. | (none) |
| 2 | His plan to publish hazard corrections freely does not mean he has abandoned paid bookings. | (none) |
| 3 | Naomi suggests he rest, but his answer returns to Tali's unanswered route token, still open on his separate slate. | (none) |
| 4 | Naomi takes the heavier crate. Jex keeps the lighter one and his route receiver; they resume unloading without discussing what might have happened to Tali. | L0 Jex: "I'm putting the hazard corrections on the open band. Bookings still cost money." [CLEAR]<br>L1 Naomi: "You're still charging." [CLEAR]<br>L2 Jex: "I lost my stores, not my arithmetic." [CLEAR]<br>L3 Naomi: "You could afford to put those crates down for one day." [CLEAR]<br>L4 Jex: "With Tali's channel still dead? I'd spend the day staring at that slate." [CLEAR]<br>L5 Naomi: "Then take the lighter crate. I'll carry the other one." [CLEAR] |

Flags:

- All 6 lines are authored Panel 4, but P1 (business talk) and P3 (Naomi suggests rest; Tali) describe them; P1-P3 receive no dialogue.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I12_P18

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Tess rests at Gravefire's quiet berth, the ship's continuing radiator repairs visible without becoming a new emergency. | (none) |
| 2 | A child from the convoy waits near the gangway while their mother completes arrival paperwork at a visible intake desk across the dock. | (none) |
| 3 | The child asks about their parent. Tess checks the actual desk and makes room beside her on the service bench, moving a small toolbox. | L0 Kid: "Captain?" [CLEAR]<br>L2 Kid: "My mother said to wait here. She's been at that desk forever." [CLEAR]<br>L4 Kid: "Can I sit with you until she's done?" [CLEAR] |
| 4 | They wait together with the working dock in view. Do not turn their exchange into a slogan, a moral, or a triumphant summary of the battle. | L1 Tess: "What's wrong?" [CLEAR]<br>L3 Tess: "I can see her. She's still filling out papers." [CLEAR]<br>L5 Tess: "Move that toolbox. There's room." [CLEAR] |

Flags:

- Authored subtext is keyed by speaker (Kid Panel 3, Tess Panel 4) and out of reading order (3, 4, 3, 4, 3, 4). The page alternates panels line by line; the publisher may want it corrected first.
- Cast lists both 'Kid' (no handle) and 'Child' (@starsplit.child); the speaker is Kid with @starsplit.child.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1, P2 receive no dialogue.

## RF_I12_P19

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | At dawn, the second Accord convoy forms with less hesitation than the first. | (none) |
| 2 | Crews still check one another's clocks, but nobody needs to explain the shared procedure. | (none) |
| 3 | Civilian freighters take the front positions while military ships wait behind. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I12_P20

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 8, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Thunderbreak command at the scheduled shared mark. The working Gate board already carries Verge and Shard confirmations. | (none) |
| 2 | Naomi appears on Venn's communications tile. Their first exchange concerns Venn's absence and unanswered messages, not a celebration of an Accord. | (none) |
| 3 | Venn admits that silence was easier for her than uncertainty would have been for Naomi. Let the pauses and reactions carry the unresolved hurt. | (none) |
| 4 | Naomi's Verge timing confirmation is already in. She asks Venn not to leave her carrying another crossing alone; Venn apologizes without pretending the past is repaired. | L0 Naomi: "You came back." [CLEAR]<br>L2 Naomi: "I stopped asking when you stopped answering." [CLEAR]<br>L4 Naomi: "Safer for you." [CLEAR]<br>L6 Naomi: "My mark's sent. Don't leave me with the whole crossing again." [CLEAR] |
| 5 | Venn turns back to the actual working bridge and opens the next transit window. End on shared labor, not an abstract reconciliation. | L1 Venn: "You kept asking whether I would." [CLEAR]<br>L3 Venn: "The tribunal made silence feel safer than another promise." [CLEAR]<br>L5 Venn: "Yes. I'm sorry." [CLEAR]<br>L7 Venn: "I won't. Open the next window." [CLEAR] |

Flags:

- Authored subtext is keyed by speaker (Naomi Panel 4, Venn Panel 5) and out of reading order (4, 5, 4, 5, 4, 5, 4, 5). P2 (absence, unanswered messages) and P3 (Venn's admission) receive none of the lines they describe. Clean mode must follow the subtext; the publisher may want it corrected first.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I12_P21

- File: `data/shows/rex-fleet-s1/encoded/pages_i12.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide orbit. | (none) |
| 2 | The second convoy threads the lane while unrelated traffic waits, turns and resumes around it. | (none) |
| 3 | The system is functioning, provisionally, because people are using it. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.
## Verification

Verification (2026-11-30): I applied every proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository, re-encoding the gzip+base64 page files. I set promptPanelMode "clean" on every unit in the five proposals (116 units), including units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. With source data otherwise unchanged, 100 units assembled and the 16 subtext-blocked units (RF_I10_P04, P05, P06, P08, P10, P11, P13, P16, P18, P20; RF_I11_P02, P03; RF_I12_P04, P08, P11, P12) failed with "Dialogue panel mapping conflicts with authored subtext", as expected. With the 'Panel N' subtext removed from those 16 pages, in the scratch copy only, all 116 units assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and the '(Panel N)' subtext lines, which the prefix replaces. The one exception is RF_I11_COVER, which loses its four DISPLAY placement-subtext lines; it is recommended NOT to switch.
