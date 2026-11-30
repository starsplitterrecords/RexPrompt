# Panel-to-dialogue mapping proposal: Rex Fleet Issue 10 (`rex-fleet::rex-fleet-i10`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every story page in the issue with no approved draft, a multi-entry panelPlan and no promptPanelMode. Cover and editorial pages were not reviewed (out of scope for this assignment).

Totals: CLEAR 66, JUDGMENT 14 across 30 units.

Recommendation: set clean on 20 units; 10 units are blocked until the publisher approves correcting their authored `Panel N` subtext (it names panels the page does not have); 0 cover/editorial units should stay as they are.

## RF_I10_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide Shatterforge with individual workers and families. | (none) |
| 2 | The lower-run vents feed a manually releasable crown outlet. | (none) |
| 3 | A wide empty canyon lies beyond that outlet; inhabited evacuation terraces lie beneath it. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Orderly but increasingly crowded independent skiff departures. | (none) |
| 2 | An attendant tries to split a family toward a Triarch lift. | (none) |
| 3 | Amber warning: the service vents are still open and functioning. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Abby sees occupied terraces below the Triarch vent station. | (none) |
| 2 | The Fear-mask emissary gives the order; technician hesitates then executes. | L0 Emissary: "Seal the service vents." [CLEAR]<br>L1 Technician: "The furnaces are still running." [CLEAR] |
| 3 | Hot shutters lock throughout inhabited levels. | L2 Emissary: "The families will use our lifts." [CLEAR]<br>L3 Abby: "They have independent skiffs." [CLEAR] |
| 4 | Abby challenges the emissary as people are trapped. | L4 Emissary: "Then they'll change their plans." [CLEAR]<br>L5 Abby: "Open those vents." [CLEAR] |

Flags:

- Technician (L1) is not in charactersInline; generic role named in P2's action.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I10_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Military contacts crowd the board but civilian skiffs are already loading. | L0 Tactical: "Pike's across the mouth. Ashfang's near the bays. Scythe's over the forges." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | Venn tracks the occupied exits, not the broadcast vessel. | L1 Venn: "Are the civilian skiffs loading?" [CLEAR]<br>L2 Tactical: "First wave is in the bays." [JUDGMENT: Tactical's answer to Venn's loading question; P1 shows skiffs loading but order requires P2 or later. Differs from authored subtext 'Panel 3'.] |
| 3 | Thunderbreak protects the evacuation mouth. | L3 Venn: "Keep our shields on their exit." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.

## RF_I10_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 7; CLEAR 5, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Halev studies crowded receiving berths with Naomi. | L0 Halev: "If Tal Corvus empties all at once, Auric won't have the berths." [CLEAR: Differs from authored subtext 'Panel 3'.]<br>L1 Naomi: "They can't stay inside a furnace." [CLEAR: Differs from authored subtext 'Panel 2'.]<br>L2 Halev: "My people are already sleeping in the freight aisles. Where do I tell them to move?" [CLEAR: Differs from authored subtext 'Panel 3'.]<br>L3 Naomi: "I can't ask the skiff pilots to wait until you've made rooms out of corridors." [JUDGMENT: Naomi's last berth line closes the P1 exchange before Jex's recognition in P2. Differs from authored subtext 'Panel 2'.] |
| 2 | Jex recognizes the account in the vent-relay purchase; his injury visibly slows him. | L4 Jex: "The account that paid my attacker bought Shatterforge vent relays." [CLEAR: Differs from authored subtext 'Panel 4'.] |
| 3 | He turns the ledger toward them. | L5 Halev: "When?" [JUDGMENT: Halev's question follows Jex's recognition; placed with P3 where Jex turns the ledger toward them.]<br>L6 Jex: "Three days ago. Whoever paid for them knew these families might have to run." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L4 'Panel 4', L6 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is keyed by speaker (Halev 3, Naomi 2, Jex 4), not by the panel actions: P1 'Halev studies crowded receiving berths with Naomi' would otherwise carry none of their lines.

## RF_I10_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Naomi advances outbound skiff traffic. | L0 Naomi: "Bring the first skiffs forward." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | Halev opens overflow space as staff move practical supplies. | L1 Halev: "East concourse takes the overflow. Clear room for them." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 3 | Jex sends the suspicious payment trail to Venn. | L2 Jex: "Venn gets the purchase trail. We still need the lock record." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L2 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel throughout (2, 3, 4 against panels 1, 2, 3); the action-based mapping is the same lines shifted down one panel.

## RF_I10_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Broken Oath crosses the evacuation mouth with the Spire behind it. | (none) |
| 2 | Two crowded civilian skiffs must hold position. | (none) |
| 3 | Bay workers motion for the ship and camera drones to clear their exit. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike adjusts the broadcast shot. | L0 Pike: "Keep the Spire behind us." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | Officer shows blocked skiffs and changing heat direction. | L1 Officer: "Two skiffs are waiting on our hull." [CLEAR] |
| 3 | Drones move aside, but Broken Oath remains across the approach. | L2 Pike: "Move the drones. Hold our position." [CLEAR]<br>L3 Officer: "The furnace plume is shifting." [JUDGMENT: Heat shift is named in P2, but the line follows Pike's P3 order and order cannot go back.]<br>L4 Pike: "We'll clear after the first pass." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L4 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.

## RF_I10_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Ashfang sweeps beside occupied bay doors. | (none) |
| 2 | A worker stumbles while a skiff nearly strikes the support. | (none) |
| 3 | A frightened civilian pilot catches the skiff before impact. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Billie sees the skiff struggle in Ashfang's wake. | L0 Officer: "Bay Three has forty-two people aboard." [JUDGMENT: Officer is not named; the loaded skiff is what Billie sees struggling in P1. Differs from authored subtext 'Panel 2'.] |
| 2 | She orders the ship off the occupied doors. | L1 Billie: "Back us off the door." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 3 | Ashfang retreats enough for loading to resume. | L2 Officer: "I thought you wanted them running." [JUDGMENT: Officer's challenge accompanies the retreat in P3. Differs from authored subtext 'Panel 4'.]<br>L3 Billie: "I do. Not cooked." [JUDGMENT: Billie's answer accompanies the retreat in P3. Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L2 'Panel 4', L3 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.

## RF_I10_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Tess and workers force the door. | L0 Tess: "Skiffs first. Bags later." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | A woman names missing Arun and the search crew goes back for him. | L1 Civilian: "My husband Arun is in Lower Run." [CLEAR]<br>L2 Tess: "Search crew, south stair. Bring him to Bay Two." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 3 | Tess opens passage for the skiffs and calls Venn. | L3 Tess: "Thunderbreak, I need your shield at the mouth." [CLEAR: Differs from authored subtext 'Panel 4'.]<br>L4 Venn: "You've got it." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4', L4 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Civilian (L1) is not in charactersInline; P2's 'A woman names missing Arun' identifies her, so no reference is missing beyond a generic civilian.

## RF_I10_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Recognizable Scythe reaches the existing crown exhaust outlet. | (none) |
| 2 | Manual relief can open but sends heat toward occupied bays. | (none) |
| 3 | Its broad shield aligns to divert exhaust into the empty canyon. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P13

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Abby sees the locked powered shutters and manual relief route. | L0 Helm: "Triarch code has the shutters. Manual relief still works." [CLEAR] |
| 2 | Helm shows that unshielded relief would burn the evacuation bays. | L1 Abby: "If Tess opens it?" [JUDGMENT: Abby's question prompts Helm's P2 burn warning.]<br>L2 Helm: "It burns the loading bays unless our shield takes the exhaust." [CLEAR] |
| 3 | Scythe crews attach industrial tether to existing hardpoints; Abby commits despite the crew and drive risk. | L3 Abby: "How long?" [JUDGMENT: Abby's question leads into the P3 risk and commitment.]<br>L4 Helm: "Maybe a minute. We could lose the drives." [CLEAR]<br>L5 Abby: "Put us across it. Give Tess the outlet position." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L5 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.

## RF_I10_P14

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Scythe descends beside the existing vent lip. | (none) |
| 2 | Industrial tethers connect to the established service hardpoints. | (none) |
| 3 | Shield arcs cover the occupied terraces; Tess's crew approaches the manual release. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P15

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Camera drones turn toward Scythe's rescue. | (none) |
| 2 | Pike sees civilian craft still waiting behind his ship. | L0 Pike: "What's Scythe doing?" [CLEAR] |
| 3 | Broken Oath begins a delayed turn as the plume nears. | L1 Officer: "Shielding the manual relief. We're still across the skiffs." [CLEAR]<br>L2 Pike: "Get us clear." [CLEAR] |

Flags:

- Officer (L1) is neither named in any panel action nor in charactersInline (generic role).
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I10_P16

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Billie sees proof of the deliberate Triarch authorization. | L0 Officer: "Fear-mask code. Abby's record is authentic." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | Officer repeats the order to hold independent departures. | L1 Billie: "And we're ordered to hold the bays?" [JUDGMENT: Billie's question draws the officer's P2 repeat of the order.]<br>L2 Officer: "Independent departures, yes." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 3 | Ashfang moves to clear the obstructed evacuation lane. | L3 Billie: "Clear the lane. Push those drones out." [CLEAR: Differs from authored subtext 'Panel 4'.]<br>L4 Officer: "That breaks the order." [JUDGMENT: Officer's objection as Ashfang moves (P3). Differs from authored subtext 'Panel 4'.]<br>L5 Billie: "Send them our heading." [JUDGMENT: Billie's follow-up order as Ashfang moves (P3). Differs from authored subtext 'Panel 5'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4', L4 'Panel 4', L5 'Panel 5'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.

## RF_I10_P17

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Search crew returns with Arun helping another worker. | (none) |
| 2 | Tess and technicians wrench the manual relief open. | (none) |
| 3 | Scythe diverts the escaping plume away from the terraces. | (none) |
| 4 | Pressure falls, trapped doors open, and Arun boards with his wife. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P18

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Fractures spread through the working shield lattice. | L0 Engineer: "About a minute before the dorsal lattice fails." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | Abby checks the three skiffs still inside the mouth. | L1 Abby: "Skiffs?" [CLEAR]<br>L2 Engineer: "Three still in." [CLEAR: Differs from authored subtext 'Panel 3'.] |
| 3 | Scythe stays over the outlet, crew actively protecting its overheating systems. | L3 Abby: "Then we stay for three." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel throughout; the action-based mapping shifts every line down one panel.

## RF_I10_P19

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Gravefire tows two late skiffs out. | (none) |
| 2 | The damaged final skiff is still caught at the mouth. | (none) |
| 3 | Thunderbreak catches the leading skiffs within shield cover; Scythe continues to burn. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P20

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Damaged skiff emerges under risk; Scythe burns outside the shield overlap. | (none) |
| 2 | Tactical gives the either-or choice. | L0 Tactical: "We can reach Scythe or that skiff. Not both." [CLEAR] |
| 3 | Thunderbreak's shield catches the skiff and cannot reach Scythe. | L1 Venn: "Cover the skiff." [JUDGMENT: Venn's decision produces P3 (shield catches the skiff); could sit in P2.]<br>L2 Tactical: "Scythe's losing her lattice." [CLEAR]<br>L3 Venn: "Abby knows what we're covering." [JUDGMENT: Venn's closing line on the P3 outcome. Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Venn speaks L1 and L3 but is named in no panel action (Thunderbreak's shield stands in for her).
- P1 receives no dialogue.

## RF_I10_P21

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Broken Oath turns across the shifting plume. | (none) |
| 2 | Broadcast cameras and banners tear away in heat. | (none) |
| 3 | The scorched ship begins to retreat while civilian skiffs continue past. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P22

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Destroyed broadcast image and bridge equipment. | (none) |
| 2 | Pike sees the last skiff pass the position he obstructed. | L0 Officer: "Cameras are gone. Drives still answer." [CLEAR] |
| 3 | Broken Oath withdraws. | L1 Pike: "Out of the mouth. Now." [CLEAR] |

Flags:

- Officer (L0) is neither named in any panel action nor in charactersInline (generic role).
- 'Cameras are gone' (L0) is authored Panel 2, but P1 is the destroyed-broadcast beat.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I10_P23

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 7, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Abby sends the Fear-mask authorization and Venn confirms the record is safe. | L1 Venn: "Intact. I'll keep the original with Thunderbreak." [CLEAR] |
| 2 | The last skiff crosses under Thunderbreak coverage beside Gravefire. | (none) |
| 3 | Tess confirms the passengers are clear. | L3 Tess: "Across. We've got them. Your drives still responding?" [CLEAR]<br>L5 Tess: "I can come back through the mouth." [CLEAR] |
| 4 | Abby tells her to dock them; the transmission fails. | L0 Abby: "Venn. You have the Fear-mask lock record." [CLEAR]<br>L2 Abby: "Tess. Last skiff?" [CLEAR]<br>L4 Abby: "Enough." [CLEAR]<br>L6 Abby: "You've got passengers aboard. Dock them." [CLEAR] |

Flags:

- Authored subtext is keyed by speaker (Abby always Panel 4, Tess Panel 3) and out of reading order (4, 1, 4, 3, 4, 3, 4). P1 says 'Abby sends the Fear-mask authorization and Venn confirms', but Abby's L0 is authored Panel 4 while Venn's reply L1 is Panel 1. Clean mode must follow the subtext; the publisher may want it corrected first.
- P2 receives no dialogue.
- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I10_P24

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Tether tears free as Scythe's shield collapses. | (none) |
| 2 | Scythe pivots toward the possible outer-Rift exit and a drive flickers. | (none) |
| 3 | The furnace plume swallows the ship and its transponder disappears. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P25

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Civilian skiffs reach shelter under Fleet shields. | (none) |
| 2 | Two Shard escorts depart from the Triarch formation toward the smoky outer-Rift vector. | (none) |
| 3 | Broken Oath limps off scorched while Ashfang holds position. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I10_P26

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Helm watches the blank Scythe sector. | (none) |
| 2 | Tess looks toward it while the damaged skiff needs docking. | L0 Helm: "We could still sweep the outer vector." [CLEAR] |
| 3 | Gravefire turns toward the receiving dock. | L1 Tess: "After the civilians are docked." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I10_P27

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The last skiff clears beneath Thunderbreak's shield. | (none) |
| 2 | Scythe's return position remains empty. | L0 Tactical: "Last skiff safe. Nothing from Scythe." [CLEAR] |
| 3 | Venn marks Scythe unaccounted for and preserves the authorization record. | L1 Venn: "Unaccounted for. Keep the outer vector under watch." [CLEAR]<br>L2 Venn: "Attach Abby's record to the incident." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P1 receives no dialogue.

## RF_I10_P28

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Sera opens shelter and retains family groups without faction sorting. | L0 Sera: "East concourse is open. Families stay together." [CLEAR] |
| 2 | Halev and Naomi help arriving survivors. | L1 Halev: "Is the authorization certain?" [CLEAR] |
| 3 | Jex combines Abby's signed control log with his own account tree. | L2 Jex: "Abby's copy carries the Fear-mask code. My books trace the relays." [CLEAR]<br>L3 Naomi: "Keep the docks moving while you send it." [CLEAR] |
| 4 | The evidence goes to independent route offices as shelter intake continues. | L4 Jex: "Every independent route office gets both records. Mine included." [CLEAR] |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.

## RF_I10_P29

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The Raid Mask sees the public evidence and lost captains. | L0 Emissary: "Abby's records are out. Two captains broke formation." [CLEAR] |
| 2 | Emissary warns that independent convoys and civilians are already committed to Auric Gate. | L1 Raid Mask: "They can only leave while the Gate is open." [CLEAR] |
| 3 | Raid orders the road closed. | L2 Emissary: "Civilian ships are already in the approach." [CLEAR]<br>L3 Raid Mask: "Close it before more follow." [CLEAR] |
| 4 | Separate Ashfang inset: Billie leaves the incoming order unanswered. | (none) |

Flags:

- Every line carries authored 'Panel N' subtext, so the mapping is fixed by the source. Clean mode replaces the '(Panel N)' subtext with a 'Panel N —' prefix, so no information is lost.
- P4 receives no dialogue.

## RF_I10_P30

- File: `data/shows/rex-fleet-s1/encoded/pages_i10.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Individual Shatterforge families shelter while crews stabilize burnt galleries. | (none) |
| 2 | A scarred industrial city continues to function. | (none) |
| 3 | One unidentified engine flicker appears deep in the outer-Rift haze, then disappears. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.
## Verification

Verification (2026-11-30): I applied every proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository, re-encoding the gzip+base64 page files. I set promptPanelMode "clean" on every unit in the five proposals (116 units), including units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. With source data otherwise unchanged, 100 units assembled and the 16 subtext-blocked units (RF_I10_P04, P05, P06, P08, P10, P11, P13, P16, P18, P20; RF_I11_P02, P03; RF_I12_P04, P08, P11, P12) failed with "Dialogue panel mapping conflicts with authored subtext", as expected. With the 'Panel N' subtext removed from those 16 pages, in the scratch copy only, all 116 units assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and the '(Panel N)' subtext lines, which the prefix replaces. The one exception is RF_I11_COVER, which loses its four DISPLAY placement-subtext lines; it is recommended NOT to switch.
