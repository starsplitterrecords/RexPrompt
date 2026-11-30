# Panel-to-dialogue mapping proposal: Rex Fleet Issue 7 (`rex-fleet::rex-fleet-i07`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit of the issue has no approved draft and a multi-entry panelPlan, so all 24 units are mapped. Recommend clean mode on the 19 story pages; not on the cover, editorial, cast and teaser units.

Totals: CLEAR 54, JUDGMENT 40 across 24 units.

## RF_I07_COVER

- File: `data/shows/rex-fleet-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | ONE DOMINANT COVER IDEA: a convoy sees an exact second version of itself occupying impossible space. | (none) |
| 2 | CAMERA / FRAMING: exterior long-lens portrait composition with the convoy traveling diagonally from lower-left toward upper-right beneath the masthead. A second materially identical convoy occupies a displaced parallel path where no second route exists. | (none) |
| 3 | FALSE MIRROR LOGIC: do not use a literal center mirror line. Instead, make one featured ship and its duplicate unmistakably identical in hull orientation, running lights and damage marks, while background stars and beacon positions fail to agree between the two spatial readings. | (none) |
| 4 | SPATIAL WRONGNESS: the duplicate should be too close / too coincident for the apparent depth. One ship can partially occlude geometry that says it should be behind something else. The contradiction must be geometric, not spectral. | (none) |
| 5 | MATERIALITY: both versions are fully solid and equally illuminated. No transparency, glow-ghost effect, motion blur apparition, fog silhouette or magical reflection. | (none) |
| 6 | CORRIDOR STATE: calm, verified green beacons and clean low-tension geometry make the impossible duplication more disturbing. Do not pre-signal danger with a red corridor. | (none) |
| 7 | ANOMALY COLOR: Warp Black depth, Ion White and subtle Plasma Violet refraction only where geometry misregisters. Fleet blue/gold/white and Verge/convoy colors stay normal. | (none) |
| 8 | TRADE-DRESS COMPOSITION: keep the masthead on clean dark space; allow only sparse stars behind it. The paired convoy silhouettes should begin below the tagline so the identical pattern survives at thumbnail size. | L0 DISPLAY: "STAR SPLITTER VISIONS" [JUDGMENT: Trade-dress text; P8 governs the masthead/trade-dress field.]<br>L1 DISPLAY: "REX FLEET" [CLEAR]<br>L2 DISPLAY: "THREE POWERS. ONE FRONTIER." [CLEAR]<br>L3 DISPLAY: "ISSUE #7" [JUDGMENT: Issue marker treated as part of the trade dress P8 governs.] |
| 9 | THUMBNAIL TEST: two clearly identical formations. The wrongness must be visible before any fine anomaly detail. | (none) |
| 10 | SPOILER CEILING: do not reveal that breaking formation helps, do not show manual-control escape vectors, and do not depict the convoy already clear of the anomaly. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. The unit is the issue cover; P1 says 'ONE DOMINANT COVER IDEA'.
- Clean mode also drops every line's authored subtext (index.html prints subtext only when clean mode is off). On this cover that removes the four DISPLAY trade-dress placement notes (masthead, tagline, issue marker), as the scratch assembly showed. This is a second reason not to convert.

## RF_I07_EDITOR_OPEN

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 8; CLEAR 0, JUDGMENT 8

| Panel | Action | Lines |
|---|---|---|
| 1 | One-page title/recap splash: from the recently reopened Gate, small recognizably Shard ships that refused the blockade share space with civilian hulls passing into a physically ordinary Calm Corridor. | (none) |
| 2 | The reciprocal corridor is clean, navigable space, not a glowing portal. An almost unnoticed delayed double-reflection lies at the far end, outside the reach of political action. | (none) |
| 3 | Reserve a readable caption field. No invented labels, symbols with writing, or diagrams that appear to name the anomaly. | L0 CAPTION: "REX FLEET #7" [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L1 CAPTION: "PREVIOUSLY IN REX FLEET..." [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L2 CAPTION: "The Triarch ordered the civilian routes closed." [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L3 CAPTION: "Abby Saville refused." [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L4 CAPTION: "Seven Shard captains opened the lane without firing." [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L5 CAPTION: "Civilian ships crossed. The blockade failed." [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L6 CAPTION: "Beyond the Gate, the Calm Corridor still measured safe." [JUDGMENT: Recap copy placed in the caption field P3 reserves.]<br>L7 CAPTION: "Then the reflections began." [JUDGMENT: Recap copy placed in the caption field P3 reserves.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'One-page title/recap splash'.

## RF_I07_CAST

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 15; CLEAR 12, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Design one finished editorial cast page made entirely of distinct head-and-shoulders portrait tiles, grouped under faction headings. No sequential action panels, speeches, biographies, full-body figures, decorative slogans, ship images, or repeated portraits. | (none) |
| 2 | Present exactly 7 individual recognizable headshots. Use the canonical Rex Fleet character face, age, hair, and established faction wardrobe for every person. Assign one name label directly below each headshot; do not add any unscripted lettering. | L0 DISPLAY: "REX FLEET" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').]<br>L1 DISPLAY: "ISSUE 7" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').]<br>L2 DISPLAY: "THE CAST" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').] |
| 3 | FLEET: place exactly 2 distinct portrait(s) in a clearly bounded faction section, in this order: Commodore Ella Venn; Jia Morgan. Match the canonical navy/gold/white visual language, without changing established identity. | L3 DISPLAY: "FLEET" [CLEAR]<br>L4 DISPLAY: "Commodore Ella Venn" [CLEAR]<br>L5 DISPLAY: "Jia Morgan" [CLEAR] |
| 4 | VERGE: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Captain Naomi Sol. Match the canonical tan/green visual language, without changing established identity. | L6 DISPLAY: "VERGE" [CLEAR]<br>L7 DISPLAY: "Captain Naomi Sol" [CLEAR] |
| 5 | SHARDS: place exactly 2 distinct portrait(s) in a clearly bounded faction section, in this order: Tessa Banks; Billie Rusk. Match the canonical pale gray/red visual language, without changing established identity. | L8 DISPLAY: "SHARDS" [CLEAR]<br>L9 DISPLAY: "Tessa Banks" [CLEAR]<br>L10 DISPLAY: "Billie Rusk" [CLEAR] |
| 6 | TRIARCH: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Silent Triarch — Fear. Match the canonical three distinguishable political masks visual language, without changing established identity. | L11 DISPLAY: "TRIARCH" [CLEAR]<br>L12 DISPLAY: "Silent Triarch — Fear" [CLEAR] |
| 7 | INDEPENDENTS: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Jex Marrin. Match the canonical practical independent frontier visual language, without changing established identity. | L13 DISPLAY: "INDEPENDENTS" [CLEAR]<br>L14 DISPLAY: "Jex Marrin" [CLEAR] |
| 8 | Use a carefully aligned compact contemporary portrait grid with disciplined gutters, precise labels, and balanced section proportions; adjust tile size for the number of subjects while preserving readable faces and names. A consistent cool-white / muted blue-gray editorial base is preferable to yellow or muddy beige. | (none) |
| 9 | Use approved Rex Fleet interior story art as the style authority, and actual individual character references for all portrayed recurring characters. The three Triarch masks, when included, remain different identifiable political authorities, never supernatural figures. Only the supplied title, issue identifier, faction headings and portrait-name labels may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'one finished editorial cast page' with 'No sequential action panels'.
- Title lines L0-L2 have no panel of their own; placed in P2 (lettering rule).

## RF_I07_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Open wide on recognizable, restrained Calm Corridor geometry with survey hulls transiting in ordinary formation; anchor beacons and simple vector graphics remain nominal. | (none) |
| 2 | Convey calm through unhurried real spacecraft and consistent measurable lanes rather than abstract spectacle. | (none) |
| 3 | A small reflected glint trails a survey vessel's corrected heading an instant too late; no one has yet inferred a cause. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I07_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | An ordinary survey bridge with nominal graphical instruments and an uninterrupted real transit track. | L0 Captain: "Reciprocal gap steady. Maintain the survey run." [JUDGMENT: The captain is named only in P4; 'gap steady, maintain the survey run' is the nominal transit of P1.] |
| 2 | In an instrument reflection the technician's previous reach finishes visibly later than the real reach; the reader can compare poses within one panel. | L1 Technician: "My reflection finished moving after I stopped." [CLEAR] |
| 3 | On the recorded external feed, a second real survey hull begins an unnecessary correction toward that false contact and barely keeps clearance. | (none) |
| 4 | The captain holds steady and orders the crew to capture the raw returns rather than declare a cause. | L2 Captain: "Keep your hands where they are. Record the return." [CLEAR] |

Flags:

- P3 receives no dialogue (recorded external feed).

## RF_I07_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 3, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Jex works a practical route board with three live windows and awaiting medical shipments; the survey footage runs alongside them without invented labels. | L0 Jex: "Those three windows brought in the last medical freight." [CLEAR] |
| 2 | Naomi isolates a verified real hull and a late apparent return; their disagreement is grounded in medicine waiting for passage. | L1 Naomi: "The survey recorded a contact nobody could verify." [CLEAR]<br>L2 Jex: "If I cancel them, the next clinic shipment stays where it is." [JUDGMENT: Jex's reply is part of the P2 disagreement over medicine waiting.]<br>L3 Naomi: "And if you call them safe, my pilots will trust you instead of their own eyes." [JUDGMENT: Naomi's pilots line continues the P2 disagreement.]<br>L4 Jex: "If I show every buyer that recording, I'll lose the bookings even on the clean approaches." [JUDGMENT: Jex's bookings objection continues the P2 disagreement; could open P3.] |
| 3 | Jex reluctantly sends the complete survey recording with the window advisories and leaves the booking positions live. Neither has won the argument. | L5 Naomi: "Then let them decide after they see it. Don't make their choice for them." [JUDGMENT: Naomi's 'let them decide' leads directly to Jex sending the recording in P3; could close P2.]<br>L6 Jex: "All right. Put the full survey on each window. I'm leaving the times live." [CLEAR] |

## RF_I07_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | On Thunderbreak command, compare an ordinary Academy operating envelope to nominal gap/shear from the live recording. | L0 Jia: "Gap and shear are normal." [CLEAR] |
| 2 | Show real survey hull turning after a manually ordered burn, then apparent return trailing the old line. | L1 Jia: "Manual burn. The real hull changes vector. The return follows one-point-seven seconds later." [JUDGMENT: L1 narrates P2's manual burn and trailing return, but quotes the one-point-seven-second lag that P3 says Jia isolates; could sit in P3.] |
| 3 | Jia isolates the one-point-seven-second lag. Venn studies the physical ship track; Selene separately retains unmodified measurements, none of them claiming a mechanism. | L2 Venn: "A bad inversion?" [CLEAR]<br>L3 Jia: "The ship's field never left tolerance. The delay is in what we're seeing." [CLEAR] |

## RF_I07_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Adult evacuees from the already-cleared passage move toward a transfer lift and practical refugee boarding ramp. | L0 Tess: "Keep the transfer ramp clear." [JUDGMENT: Tess is named only in P3; 'Keep the transfer ramp clear' fits the evacuees moving to the ramp in P1.] |
| 2 | One adult's hand withdraws, but its image persists briefly on the panel; another adult assists an older passenger with belongings. | L1 Evacuee: "The reflection didn't move when I did." [CLEAR] |
| 3 | Tess gets the last person through before examining the intact reflective panel. No supernatural material shatters under her glove. | L2 Tess: "Stay clear of that panel. Get aboard." [CLEAR] |

## RF_I07_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | On recognizable Ashfang command, Billie studies two simultaneous feeds: a real weapon firing on a test range and a false contact that provides no confirmed physical impact. | L0 Billie: "What did the impact scopes record?" [CLEAR] |
| 2 | The officer shows an unchanged measured field plot after the shot; the result is disappointing but specific. | L1 Officer: "Clean discharge. No confirmed strike, debris, or field change." [CLEAR] |
| 3 | Billie cancels further firing and requests the untouched trial data. Her expression is frustrated, not stupid or heroic. | L2 Billie: "Then we're firing at a picture. Stop the tests. Send me the raw run." [CLEAR] |

## RF_I07_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The full uncut survey recording shows many normal moments and one actual close approach caused by unreliable apparent contacts. | L0 Emissary: "Most of the survey run was uneventful." [JUDGMENT: The emissary is named only in P2; 'most of the run was uneventful' is the P1 uncut recording of normal moments.] |
| 2 | The emissary keeps the benign and recovery segments visible while Fear selects only the alarming seconds; keep the act of selective editing physically clear. | L1 Fear Mask: "The near miss was real." [CLEAR]<br>L2 Emissary: "The recovery was real too." [CLEAR] |
| 3 | The chosen clip propagates on graphical public feeds, accompanied by no invented headlines. A Shard clearance emblem on a control console ties it to authority rather than theatrical villainy. | L3 Fear Mask: "Broadcast the near miss. Demand clearance before the next Shard departure." [CLEAR] |

## RF_I07_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A clear wide establishes the actual escort geometry: Sunlash, Gravefire, and separate refugee skiffs, with medicine among the visible civilian cargo. | (none) |
| 2 | A small inset shows a real skiff carrying ordinary passengers and medical cases, giving a human reason for entering this imperfectly understood route. | (none) |
| 3 | The escorts and skiffs correct together. Similar delayed apparent returns begin sharing their timing, with normal reciprocal transit continuing beneath the phenomenon. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I07_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Naomi watches restrained mirrored lights beyond Sunlash; her expression briefly registers wonder. | (none) |
| 2 | A practical pilot points out a real refugee skiff shifting toward a displayed but unverified contact. | L0 Pilot: "Skiff Three is correcting toward an unconfirmed return." [CLEAR] |
| 3 | Naomi marks Sunlash's confirmed hull vector for the skiff and remains in command. | L1 Naomi: "Give them our real position. Keep them clear of that contact." [CLEAR] |

Flags:

- P1 receives no dialogue (Naomi's silent wonder beat).

## RF_I07_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 1, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Inside Gravefire command, distinct Shard red-marked flight equipment frames a verified real vector plot. | (none) |
| 2 | A second apparent Gravefire remains on an obsolete trajectory after the cutter corrects; the timing difference is visually legible. | L0 Crew: "The second Gravefire kept our old heading." [JUDGMENT: No crew member is named in any action; the line reports the P2 duplicate on the obsolete trajectory.] |
| 3 | Tess checks the civilian skiffs rather than chasing the visually seductive duplicate. | L1 Tess: "Then it's not our position. Stay on the skiffs." [CLEAR] |

Flags:

- Crew (L0) is named in no panel action (charactersInline lists 'Crew member').
- P1 receives no dialogue.

## RF_I07_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Jia shows separate unambiguous verified hull positions and duplicated apparent contacts as the convoy executes simultaneous control inputs. | L0 Jia: "The late returns tighten whenever the convoy burns together. Guidance is treating them as hulls." [CLEAR] |
| 2 | A paired physical-space exterior inset makes the two real skiffs' decreasing separation visible despite a deceptively clear formation plot. | L1 Venn: "Actual separation?" [JUDGMENT: Venn is named only in P3; her 'Actual separation?' introduces the P2 physical-separation inset.]<br>L2 Jia: "Two real skiffs are converging. The formation plot still calls it clear." [CLEAR] |
| 3 | Venn opens a live channel to Naomi. Naomi, framed explicitly on Sunlash's communications display, agrees to separate timings while retaining local ship controls. | L3 Venn: "Naomi, can you split their timing?" [CLEAR]<br>L4 Naomi: "I can. Keep each ship's navigation live; take them off formation sync." [CLEAR] |

## RF_I07_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Use a wide established geometry from P08: civilian hulls are nearly converging under the false formation solution. | (none) |
| 2 | A staggered series of tight inserts show different real engines and human pilots executing different timings; their vectors become visually distinguishable. | (none) |
| 3 | A large exterior panel shows confirmed real hulls separating as delayed apparent returns continue on obsolete headings. Keep the uncertainty visible rather than portraying the anomaly as defeated. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I07_P13

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Naomi uses tactile Sunlash flight controls and a real-time convoy channel, not a holographic command spectacle. | L0 Naomi: "Blue Two, hold the burn. Skiff Three, coast." [CLEAR] |
| 2 | An inset of Gravefire's separate bridge shows Tess confirming her actual burn timing over comms. | L1 Tess: "Gravefire's off your count. The real skiffs are separating." [CLEAR] |
| 3 | Return to a real-skiff separation readout recovering clarity, with the reported physical positions agreeing with exterior geometry. | L2 Naomi: "Keep them on separate clocks until we're clear." [JUDGMENT: Naomi is not named in P3; 'separate clocks until we're clear' goes with the P3 separation readout.] |

## RF_I07_P14

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 1; CLEAR 1, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Within a real refugee skiff, adults crowd a viewport as false reflections distort their sense of distance. | (none) |
| 2 | An adult cabin lead secures people and fragile medical cases while a passenger reluctantly takes a seat; Tess's practical instruction comes over a modest working speaker. | L0 Tess: "Cabin crews, get everyone seated. Use the passenger channel; pilots keep the flight frequency." [CLEAR] |
| 3 | Return to Gravefire: the flight frequency is clear for the pilots still making staggered, risky corrections. | (none) |

Flags:

- P1 and P3 receive no dialogue. Setting says GRAVEFIRE — BRIDGE but P1-P2 are inside a refugee skiff; not a mapping problem, noted for the image chat.

## RF_I07_P15

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide: unmistakably real Sunlash, Gravefire, and refugee hulls move apart on independent vectors toward the receiving berths. | (none) |
| 2 | A small insert contrasts the last confirmed real skiff with one late apparent return following the obsolete common line. | (none) |
| 3 | Hold on the last real skiff safely clearing; relief is visible in human pilots as much as on instruments. No cosmic explosion or triumphant defeat effect. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I07_P16

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 3, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Jex receives confirmed arrival pictures but can still see unverified route returns in the raw run. | (none) |
| 2 | He cancels his three windows and authorizes actual customer credits, with visible cargo reservations becoming unusable through purely graphical slate changes. | L0 Jex: "Close all three Calm Corridor listings." [CLEAR]<br>L1 Scribe: "That includes every paid booking." [JUDGMENT: The scribe is named only in P3; the paid-bookings line belongs to the P2 cancellation and credits.]<br>L2 Jex: "Refund them. Send the crews' original recordings with the cancellation." [CLEAR] |
| 3 | The scribe shows awaiting orders and medical freight that cannot now move. Jex does not erase those losses with a joke. | L3 Scribe: "The medical shipments behind them have no other route. People are already packed to travel." [CLEAR]<br>L4 Jex: "I watched that run hoping I'd find one opening I could trust." [JUDGMENT: Jex's 'I watched that run' recalls the P1 raw-run beat, but order puts it after the P3 medical-freight line.]<br>L5 Scribe: "Would you fly through any of them yourself?" [JUDGMENT: The scribe's question continues the P3 exchange.]<br>L6 Jex: "Not one I'd put passengers in. Give the clinics the same footage and tell them I'll call when I have a route." [JUDGMENT: Jex's closing line is the P3 'does not erase those losses' beat.] |

Flags:

- P1 receives no dialogue; L4 restates P1's beat (Jex watching the raw run) but is placed in P3 by order.

## RF_I07_P17

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The uncut crossing evidence now includes a genuine successful arrival alongside earlier near-collision telemetry. | L0 Emissary: "The convoy made it. Their captains are circulating the telemetry." [CLEAR]<br>L1 Fear Mask: "One crossing is not a safe operating standard." [JUDGMENT: Fear is named only in P3; 'One crossing is not a safe operating standard' answers the P1 arrival evidence (could open P2).] |
| 2 | The emissary shows a graphical map of Shard captain clearances: seven captains remain aligned with Abby. No invented words or banners. | L2 Emissary: "Saville's seven captains won't surrender their departure clearances." [CLEAR] |
| 3 | Fear chooses a challenge to their authority, seen in the human response of the emissary rather than a theatrical villain pose. | L3 Fear Mask: "Then challenge who has the right to issue them." [CLEAR] |

## RF_I07_P18

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide berth arrival: Sunlash, Gravefire and each real skiff approach in visibly imperfect spacing with correct established hull silhouettes. | (none) |
| 2 | Medium civilian-scale panels: adults help one another disembark and move medical cases into waiting workers' hands. | (none) |
| 3 | A survivor glances back toward apparently ordinary open space. Their apprehension persists even after reaching safe flooring. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I07_P19

- File: `data/shows/rex-fleet-s1/encoded/pages_i07.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | From Gravefire, Tess checks the last actual docking indicator before approaching the receiving gangway. | (none) |
| 2 | The previously seen adult evacuee, carrying familiar modest luggage, speaks to Tess while other survivors unload cases nearby. | L0 Evacuee: "There are three more skiffs waiting at Tal Corvus." [CLEAR] |
| 3 | A close two-shot holds on Tess asking for the number still waiting. End on an unresolved human responsibility rather than a triumph pose. | L1 Tess: "How many people?" [CLEAR] |

Flags:

- P1 receives no dialogue.

## RF_I07_EDITOR_ENDMATTER

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 6, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | A genuine end-matter editorial page, distinct from the existing full-page next-issue teaser. Keep the approved STAR SPLITTER VISIONS / REX FLEET masthead treatment consistent with the other issue pages; identify this as ISSUE 7. | (none) |
| 2 | Build the main editorial around the people named in the letter, with a restrained, story-specific painted vignette: recognizable protagonists in a lived-in frontier location, expressing the issue's central choice through gaze, distance, and action. Avoid a generic head collage or a scene copied from the next issue's cover. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial heading; P2 is the main editorial block.]<br>L1 CAPTION: "THE SHAPE OF AN ECHO" [JUDGMENT: Editorial headline; P2.]<br>L2 CAPTION: "The Calm Corridor gives the survey crew a problem no one can shoot away. A ship appears where it should not, readings remain ordinary, and every synchronized correction seems to teach the echo what the convoy will do next." [JUDGMENT: Editorial body copy; P2 (P3 governs its typography).]<br>L3 CAPTION: "Jia keeps measuring. Naomi trusts an untidy manual course. Tess puts the civilians ahead of the mystery, even when the mirrored Gravefire is impossible to ignore. The convoy survives by breaking formation rather than forcing perfect order. Then the Fear Mask turns one frightening image into a story of certainty. How do you keep people safe when the danger is real, but the explanation is still out of reach?" [JUDGMENT: Editorial body copy; P2.] |
| 3 | Use a clean editorial grid on cool white and pale blue-gray, dark navy serif body text, clear sans-serif section heads, generous line spacing, and restrained gold, green, or red accents. Preserve clear reading order and leave no empty panel-shaped spaces. | (none) |
| 4 | Add a compact WORLD NOTE box that makes the setting human and concrete. In a lower rail, feature NEXT REX FLEET with the approved Issue 8 cover artwork from RF_I08_COVER as a small inset, reproduced faithfully; label it ISSUE 8 and COMING SOON. Do not invent cover art, extra slogans, or plot beyond the supplied copy. | L4 CAPTION: "A NOTE FROM THE FRONTIER" [CLEAR]<br>L5 CAPTION: "Reciprocal-field corridors depend on stable timing. In the Calm Corridor, synchronized ships create a pattern the echoes can follow; changing course becomes a human decision as much as a technical one." [CLEAR]<br>L6 CAPTION: "NEXT REX FLEET" [CLEAR]<br>L7 DISPLAY: "ISSUE 8" [CLEAR]<br>L8 CAPTION: "At Shardfall, Tess faces Oren Pike in a witnessed captains’ challenge. The market is hungry, and the result will not fill a single ration bin." [CLEAR]<br>L9 CAPTION: "COMING SOON" [CLEAR] |
| 5 | Keep the page composed for a 5:8 portrait page. Do not duplicate the character-head strip, use a yellow cast, or turn the editorial into a story splash. Only scripted masthead, issue identifiers, headings and copy may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it.
- P1 asks for the STAR SPLITTER VISIONS / REX FLEET masthead and 'ISSUE 7', but no dialogue line carries that text. This is a pre-existing gap, not caused by the mapping.

## RF_I07_EDITOR_CLOSE

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 7; CLEAR 0, JUDGMENT 7

| Panel | Action | Lines |
|---|---|---|
| 1 | Single teaser splash at an industrial Shard challenge circle before any weapons are drawn, with Tess and Oren Pike opposite one another and divided adult captains as witnesses. | (none) |
| 2 | Preserve distinct Shard equipment, real arena geography, and the political character of the contest. The image must not depict the fight, an injury, its winner, or a fantasy gladiator setting. | (none) |
| 3 | Reserve disciplined empty space for the shorter scripted captions, with no extra environmental writing. | L0 CAPTION: "NEXT ISSUE" [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.]<br>L1 CAPTION: "The convoy crossed. The corridor is still unexplained." [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.]<br>L2 CAPTION: "Seven captains followed Abby Saville instead of the Triarch." [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.]<br>L3 CAPTION: "Now Shard command itself is being challenged." [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.]<br>L4 CAPTION: "Oren Pike wants Tess Banks in the circle." [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.]<br>L5 CAPTION: "NEXT: REX FLEET #8" [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.]<br>L6 CAPTION: "KNIVES OUT." [JUDGMENT: Teaser copy placed in the empty space P3 reserves for the scripted captions.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single teaser splash'.
- All 7 lines map to P3; P1-P2 carry none.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effe outside the repository (index.html, tools/assemble_recipes.cjs and data/), re-encoding the gzip+base64 page files for Issues 6-8. I set promptPanelMode "clean" on every listed unit, including the units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler, on that copy and on an unmodified copy. Every unit assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix and its proposed panel number. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines, plus the cover DISPLAY subtext lines, which clean mode does not print (see the cover flags). No story page carries non-panel subtext, so no story-page text is lost.
