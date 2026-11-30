# Panel-to-dialogue mapping proposal: Rex Fleet Issue 6 (`rex-fleet::rex-fleet-i06`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit of the issue has no approved draft and a multi-entry panelPlan, so all 21 units are mapped. Recommend clean mode on the 16 story pages; not on the cover, editorial, cast and teaser units.

Totals: CLEAR 69, JUDGMENT 50 across 21 units.

## RF_I06_COVER

- File: `data/shows/rex-fleet-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | ONE DOMINANT COVER IDEA: Abby has a clean order to stop civilian traffic, a clean firing solution, and enough time to decide whether she will obey. | (none) |
| 2 | CAMERA / FRAMING: close-medium 50mm-equivalent bridge portrait. Abby fills the lower-right third from chest up in sharp three-quarter profile. Her near hand rests on or just above a weapons / command control surface in the lower foreground. The crossing remains visible over her shoulder. | (none) |
| 3 | EYE LINE: Abby looks past the controls toward the convoy, not at the reader and not down at her hand. Her face should communicate calculation and ownership of the decision, not confusion. | (none) |
| 4 | BACKGROUND STORY: outside the bridge, small civilian craft enter the verified green Auric Gate lane. Their scale must make them visibly vulnerable. Red Shard weapon readiness or targeting geometry can frame the lane but must not become a literal red beacon state. | (none) |
| 5 | CONTROL SURFACE: readable as weapons/command hardware through shape and light only. No legible order text, no giant 'FIRE' button, no melodramatic finger hovering over a trigger. | (none) |
| 6 | LIGHTING: practical Shard bridge darkness with bright-red instrumentation accents; green lane reflections lightly touch the canopy or console, not a symbolic split-light across Abby's face. | (none) |
| 7 | TRADE-DRESS COMPOSITION: keep Abby's head and the civilian lane below the tagline. The top quarter stays structurally quiet and dark enough for the Issue 1 masthead system. | L0 DISPLAY: "STAR SPLITTER VISIONS" [JUDGMENT: Trade-dress text; P7 governs the masthead/trade-dress field.]<br>L1 DISPLAY: "REX FLEET" [CLEAR]<br>L2 DISPLAY: "THREE POWERS. ONE FRONTIER." [CLEAR]<br>L3 DISPLAY: "ISSUE #6" [JUDGMENT: Issue marker treated as part of the trade dress P7 governs.] |
| 8 | THUMBNAIL TEST: Abby profile + one hand at the control + one green civilian line under red threat. If the bridge background reads as generic cockpit clutter, remove it. | (none) |
| 9 | SPOILER CEILING: do not show Abby's refusal, captains siding with her, the crossing succeeding, or the Triarch losing control. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. The unit is the issue cover; P1 says 'ONE DOMINANT COVER IDEA'.
- Clean mode also drops every line's authored subtext (index.html prints subtext only when clean mode is off). On this cover that removes the four DISPLAY trade-dress placement notes (masthead, tagline, issue marker), as the scratch assembly showed. This is a second reason not to convert.

## RF_I06_EDITOR_OPEN

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 13; CLEAR 0, JUDGMENT 13

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-page opening splash combining an inhabited Auric route board in the foreground with civilian ships departing along a verified green corridor beyond the glass. | (none) |
| 2 | Hand-copied route information should look widespread and practical—chalk, slates, copied marks—not like a polished central-control map. Jex may be a small recognizable figure watching information he once sold become public. | (none) |
| 3 | Keep Tess or convoy-defense ships distant. The visual point is that movement no longer depends on one broker or one authority. | (none) |
| 4 | Reserve clean dark space around the corridor for recap text. | L0 CAPTION: "REX FLEET #6" [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L1 CAPTION: "PREVIOUSLY IN REX FLEET..." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L2 CAPTION: "Jex Marrin made his living knowing which roads were safe." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L3 CAPTION: "Then hungry people came looking for him." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L4 CAPTION: "Auric was rationing." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L5 CAPTION: "Convoys were getting hit." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L6 CAPTION: "So Jex did something deeply unnatural." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L7 CAPTION: "He gave the routes away." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L8 CAPTION: "The information spread faster than anyone could control it — ship to ship, wall to wall, chalk mark to chalk mark." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L9 CAPTION: "Tess Banks defended the convoys." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L10 CAPTION: "Erin Deka started trusting people by what they did instead of which flag they flew." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L11 CAPTION: "And civilians learned they didn’t need anybody’s permission to help each other." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.]<br>L12 CAPTION: "The Triarch noticed that last part." [JUDGMENT: Recap copy placed in the dark space P4 reserves for recap text.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-page opening splash'.

## RF_I06_CAST

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 14; CLEAR 11, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Design one finished editorial cast page made entirely of distinct head-and-shoulders portrait tiles, grouped under faction headings. No sequential action panels, speeches, biographies, full-body figures, decorative slogans, ship images, or repeated portraits. | (none) |
| 2 | Present exactly 7 individual recognizable headshots. Use the canonical Rex Fleet character face, age, hair, and established faction wardrobe for every person. Assign one name label directly below each headshot; do not add any unscripted lettering. | L0 DISPLAY: "REX FLEET" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').]<br>L1 DISPLAY: "ISSUE 6" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').]<br>L2 DISPLAY: "THE CAST" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').] |
| 3 | FLEET: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Lieutenant Erin Deka. Match the canonical navy/gold/white visual language, without changing established identity. | L3 DISPLAY: "FLEET" [CLEAR]<br>L4 DISPLAY: "Lieutenant Erin Deka" [CLEAR] |
| 4 | VERGE: place exactly 2 distinct portrait(s) in a clearly bounded faction section, in this order: Captain Naomi Sol; Governor Chris Halev. Match the canonical tan/green visual language, without changing established identity. | L5 DISPLAY: "VERGE" [CLEAR]<br>L6 DISPLAY: "Captain Naomi Sol" [CLEAR]<br>L7 DISPLAY: "Governor Chris Halev" [CLEAR] |
| 5 | SHARDS: place exactly 3 distinct portrait(s) in a clearly bounded faction section, in this order: Abby Saville; Tessa Banks; Billie Rusk. Match the canonical pale gray/red visual language, without changing established identity. | L8 DISPLAY: "SHARDS" [CLEAR]<br>L9 DISPLAY: "Abby Saville" [CLEAR]<br>L10 DISPLAY: "Tessa Banks" [CLEAR]<br>L11 DISPLAY: "Billie Rusk" [CLEAR] |
| 6 | INDEPENDENTS: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Jex Marrin. Match the canonical practical independent frontier visual language, without changing established identity. | L12 DISPLAY: "INDEPENDENTS" [CLEAR]<br>L13 DISPLAY: "Jex Marrin" [CLEAR] |
| 7 | Use a carefully aligned compact contemporary portrait grid with disciplined gutters, precise labels, and balanced section proportions; adjust tile size for the number of subjects while preserving readable faces and names. A consistent cool-white / muted blue-gray editorial base is preferable to yellow or muddy beige. | (none) |
| 8 | Use approved Rex Fleet interior story art as the style authority, and actual individual character references for all portrayed recurring characters. The three Triarch masks, when included, remain different identifiable political authorities, never supernatural figures. Only the supplied title, issue identifier, faction headings and portrait-name labels may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'one finished editorial cast page' with 'No sequential action panels'.
- Title lines L0-L2 have no panel of their own; placed in P2 (lettering rule).

## RF_I06_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 3, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide Arena Vault with working Shard captain and live Auric crowd feed. | L0 Captain: "Auric's ration line broke through another door. The freighters are loaded." [JUDGMENT: Captain is named in P1 with the live Auric crowd feed; the ration-line report fits the establishing panel.] |
| 2 | Trade Mask identifies the manifest and inspection demand beside blocked cargo positions. | L1 Trade Mask: "Halev releases the Gate manifests and accepts our inspections. Then the holds move." [CLEAR] |
| 3 | Captain looks at actual people pressing at the locked ration door; Trade refuses passage until Halev signs. | L2 Captain: "People are waiting for grain, not inspection rights. My crew has relatives at those doors." [JUDGMENT: Captain's line about the people waiting matches P3 ('looks at actual people'); could also answer Trade in P2.]<br>L3 Trade Mask: "Those relatives need a route that raiders can't use to move weapons tomorrow." [JUDGMENT: Trade's reply continues the P3 exchange; dialogue order forbids P2 after L2.]<br>L4 Captain: "And if Halev refuses?" [CLEAR]<br>L5 Trade Mask: "Then the holds stay sealed. You can tell your crew whose signature we're waiting for." [CLEAR] |

## RF_I06_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Halev's worn ration tally still shows the twenty-eight-crate shortage with residents nearby. | L0 Halev: "We're still twenty-eight crates short. Clinics are next." [CLEAR] |
| 2 | Jex displays two viable field alignments thirty minutes apart, each obstructed by Shard pickets. | L1 Jex: "Two reciprocal-field windows tonight. Thirty minutes apart. Pickets cover both." [CLEAR] |
| 3 | Naomi watches the food ships, medical cargo and waiting civilians, understanding what each delay costs. | L2 Naomi: "First carries food. What's in the second?" [CLEAR]<br>L3 Halev: "Medicine for Auric and Shard clinics. Civilian skiffs with it." [JUDGMENT: Halev is not named in P3, but his medicine line matches the medical cargo Naomi watches.]<br>L4 Jex: "The shear can close either gap before the freighters clear." [JUDGMENT: Jex is not named in P3; the line follows L3 and order forbids returning to P2.] |

## RF_I06_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Halev holds the deficit tally as his civil teams work at the supply counter. | L0 Halev: "The food ships go first. Those missing crates don't count until they arrive." [CLEAR] |
| 2 | Jex sends both route timings to civilian captains and independent escorts. | L1 Jex: "The medicine waits thirty minutes. That second route will be harder to keep." [CLEAR] |
| 3 | Naomi departs for Sunlash while medical cargo remains waiting behind her. | L2 Naomi: "Post both windows. I'll lead the food freighters." [CLEAR]<br>L3 Halev: "The clinics take the second. Send the times to every captain." [JUDGMENT: Halev is not named in P3; his order follows Naomi's line and order forbids returning to P2.] |

Flags:

- Action/dialogue order mismatch: P2 shows Jex already sending both route timings to the captains, but Halev's order 'Send the times to every captain' is the last line (L3), after Naomi's P3 departure line. With order preserved, L3 lands in P3.

## RF_I06_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Shard hulls keep their real positions while electronic identification beacons vanish from the Fleet tactical picture. | L0 Tactical: "Shard transponders are going dark. The hulls haven't moved." [CLEAR] |
| 2 | On Thunderbreak's established repaired command deck, Deka holds Fleet identification and authorized civilian-defense assignments rather than hiding the cruiser. | L1 Deka: "Keep ours identified. Civilian pilots need to know where we are." [CLEAR] |
| 3 | An exterior view shows independent Fleet and Gravefire coverage intersecting around the skiffs without physically joining ships or transferring authority. | L2 Tactical: "Gravefire wants yesterday's overlap." [JUDGMENT: Tactical's Gravefire-overlap line introduces the P3 Fleet/Gravefire coverage; could also sit in P2 on the command deck.]<br>L3 Deka: "Hold it open for the skiffs. Their captain keeps the lead." [CLEAR] |

Flags:

- Tactical (L0, L2) is named in no panel action (in charactersInline).

## RF_I06_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 6, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Abby brings a clinic manifest into the Arena Vault with Tess at her side. | L0 Abby: "Our clinics are on these manifests. Shard patients need that medicine too." [CLEAR] |
| 2 | Show identical medicine shipments on the clinic and embargo records. | L1 Trade Mask: "If captains can move uninspected medicine today, they can move weapons the same way tomorrow." [JUDGMENT: Trade's inspection argument is P3's action, but L2 (the records beat) follows it, so L1 sits with P2's manifest comparison.]<br>L2 Abby: "You knew our clinics were on the second convoy when you drew up the blockade." [CLEAR] |
| 3 | Trade Mask argues for inspection control while Tess watches the medical freighters remain blocked. | L3 Trade Mask: "I approved the manifest. I won't give up inspection control to save a single shipment." [CLEAR]<br>L4 Tess: "You know which patients are waiting for it. You can send a team aboard Gravefire and watch every crate." [CLEAR]<br>L5 Trade Mask: "And every captain will demand the same exception." [CLEAR]<br>L6 Tess: "Then tell them why you wouldn't trust your own inspection team." [CLEAR] |

## RF_I06_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Raid Mask directly orders Tess to stop the second convoy. | L0 Raid Mask: "Gravefire will interdict the second window." [CLEAR] |
| 2 | Tess refuses in front of her sister and the Triarch; Raid declares her command forfeit. | L1 Tess: "Gravefire won't fire on a medical convoy." [CLEAR]<br>L2 Raid Mask: "Then your command is forfeit." [CLEAR] |
| 3 | Courier delivers real fleet positions; Abby identifies seven inner-line captains. | L3 Abby: "How many of my captains still hold the Gate line?" [CLEAR]<br>L4 Courier: "Seven. Most of the inner line." [CLEAR] |
| 4 | Abby issues the no-replacement order and the Triarch recognize the break. | L5 Abby: "Keep their positions. No replacements before the crossing." [CLEAR] |

## RF_I06_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Both sisters at the Arena Vault threshold as guards move to isolate them. | L0 Abby: "They'll cut the official channel as soon as I transmit." [JUDGMENT: Abby's warning about the channel being cut opens the threshold scene in P1; no action names it.] |
| 2 | Tess identifies the Gravefire ship-net relay as Abby acknowledges the risk to seven captains. | L1 Tess: "Gravefire can relay to the captains' ship net." [CLEAR]<br>L2 Abby: "They risk their commands if they listen." [CLEAR] |
| 3 | Abby moves into the nearby communications bay; Tess heads toward Gravefire dock. | L3 Tess: "Then make sure they hear that too." [JUDGMENT: Tess's parting line closes the P2 exchange; placed in P3 as the sisters separate (could stay in P2).] |

## RF_I06_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Sunlash and two loaded food freighters await departure at Veil Market. | (none) |
| 2 | The field marker and drifting shear explain why the heavy freighters cannot make the tight line. | L0 Jex: "First gap's forming. Starboard shear is drifting across the marker." [CLEAR]<br>L1 Naomi: "Those freighters can't make that turn." [CLEAR] |
| 3 | Naomi launches via the wider, politically dangerous outer path. | L2 Jex: "Lead wide, and the pickets see you sooner." [JUDGMENT: Jex's 'Lead wide' sets up the wider outer path Naomi takes in P3.]<br>L3 Naomi: "Tell them to stay in my wake. I'll take the exposed edge." [CLEAR] |

Flags:

- Jex (L0, L2) is named in no panel action (in charactersInline).
- P1 receives no dialogue (silent establishing panel).

## RF_I06_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Gravefire lifts from Shard docking access with medical freight and independent civilian skiffs in its wake; the port radiator remains damaged. | (none) |
| 2 | Tess calls Thunderbreak from Gravefire's own working bridge. Deka acknowledges from the Fleet cruiser's command deck without lending Tess its controls or authority. | L0 Tess: "Thunderbreak, Gravefire. Medical holds and skiffs in my wake. Request the overlap." [CLEAR]<br>L1 Deka: "Extending sixty klicks on your side. The Gate lane is yours." [CLEAR] |
| 3 | A coherent exterior view shows limited defensive shield overlap around separate civilian hulls before they enter reciprocal-field transit. | L2 Tess: "I'll keep the skiffs inside it." [JUDGMENT: Tess's line about keeping the skiffs inside the overlap matches the P3 exterior shield-overlap view.] |

Flags:

- P1 receives no dialogue; L0 ('Medical holds and skiffs in my wake') also describes P1, but P2 is the call.

## RF_I06_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Large external establishes stable star geometry and physical Gate markers. | (none) |
| 2 | Sunlash leads two freighters on an exposed wide turn as pickets rotate to track them. | (none) |
| 3 | Rear freighter clips a fixed guide marker; the navigation mast visibly folds. | (none) |
| 4 | Naomi supplies a visual alignment for the damaged freighter before shear closes the window. | (none) |
| 5 | Both freighters reach the Auric side carrying the damage. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I06_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The first food convoy appears through real Auric tracking while the medical convoy approaches. | L0 Emissary: "Two food freighters through. The second convoy is approaching." [CLEAR] |
| 2 | Trade orders relief of the seven captains. | L1 Trade Mask: "Relieve Saville's captains. Put loyalists across the inner line." [CLEAR] |
| 3 | The emissary demonstrates the physical time-to-position problem. | L2 Emissary: "All seven hold the useful positions. Replacements can't reach them before this window." [CLEAR] |
| 4 | Trade sends available outer loyalists to close the second approach. | L3 Trade Mask: "Then use the ships we still command. Close the approach." [CLEAR] |

Flags:

- The Emissary (L0, L2) is named only in P3; L0 is the P1 convoy report.

## RF_I06_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 2, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Abby operates a plain practical Shard communications station with guards approaching outside. | L0 Abby: "Gate captains. Civilian hulls pass. Weapons cold." [JUDGMENT: Abby's broadcast opens at the station in P1; no action names the transmission itself.] |
| 2 | A remote Shard captain warns that the Triarch's interdiction order remains in force. | L1 Shard Captain: "Triarch order says interdict." [CLEAR]<br>L2 Abby: "Mine says passage. Decide which order you'll carry." [JUDGMENT: Abby's reply answers the P2 warning; could open P3.] |
| 3 | Abby commits her name and the broadcast remains active while the seven captains must choose. | L3 Shard Captain: "They'll strip our commands." [JUDGMENT: The captain's fear for their commands is the 'captains must choose' beat of P3.]<br>L4 Abby: "They may. I'll put my name first." [CLEAR] |

Flags:

- Shard Captain (L1, L3, handle CAPTAIN) is not in charactersInline (generic unnamed speaker; P2 names 'A remote Shard captain').

## RF_I06_P13

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Establish seven distinct inner-line Shard ships and the medical freighter approaching beyond them. | (none) |
| 2 | A first Shard captain turns weapons away as the next captain hesitates. | (none) |
| 3 | Successive Shard ships move one at a time; linger on the last captain deciding. | (none) |
| 4 | Wide view: all seven open the inner line while the outer loyalist hulls begin closing in. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I06_P14

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 2; CLEAR 2, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Inside Ashfang, an officer identifies a loyalist firing line through the civilian screen. | L0 Officer: "Loyalist has a firing line through Gravefire's skiffs." [CLEAR] |
| 2 | Billie orders interception with weapons cold. | L1 Billie: "Cross its bow. Keep our guns cold." [CLEAR] |
| 3 | Wide exterior: Ashfang crosses the loyalist's bow without firing and Gravefire holds the skiffs' protection. | (none) |
| 4 | The loyalist checks its advance as medical and civilian ships pass through the second real window. | (none) |

Flags:

- P3 and P4 receive no dialogue (silent exterior panels).

## RF_I06_P15

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The two convoys approach Auric separately, keeping the food freighter's bent navigation mast and the independent medical-freight geometry visible. | L0 Tactical: "Both crossings clear. The food freighter needs a hull team. No weapons fire." [JUDGMENT: Tactical is named only in P2; the crossings-clear and hull-team report fits the P1 convoy approach with the bent mast.] |
| 2 | On Thunderbreak's working bridge Tactical reviews seven Shard hull tracks beside an exaggerated Fleet report. Deka recognizes the difference between protection and the Shards' independent act. | L1 Deka: "Identify the seven Shard ships that moved." [CLEAR]<br>L2 Tactical: "The public Fleet report says our escort broke the line." [CLEAR] |
| 3 | Deka corrects the operational record without claiming command over Shard captains or changing their faction status. | L3 Deka: "Our shields held. Their captains opened it." [CLEAR] |
| 4 | Auric dock workers begin unloading medicine and food amid the continuing shortages, not a victory parade. | (none) |

Flags:

- P4 receives no dialogue (silent closing panel).

## RF_I06_P16

- File: `data/shows/rex-fleet-s1/encoded/pages_i06.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 5, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Market courier and identifiable civilians detour from a physically closed lower route. | L0 Market courier: "They sealed the lower route. The chalk sent us through here." [CLEAR] |
| 2 | Tess keeps space for a slower resident while directing people along a working rail. | L1 Tess: "Keep right. Leave room for the ones behind you." [CLEAR] |
| 3 | The courier notices violet seep advancing along a steel seam; Tess admits uncertainty. | L2 Market courier: "What's happening to that seam?" [CLEAR]<br>L3 Tess: "I don't know. Keep your hands off it." [CLEAR] |
| 4 | People exit safely while the unexplained physical effect persists. | (none) |
| 5 | Separate final cutaway to the Fear Mask viewing raw footage and ordering it retained. | L4 Fear Mask: "Keep the whole recording." [CLEAR] |

Flags:

- P4 receives no dialogue (silent panel).

## RF_I06_EDITOR_ENDMATTER

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 6, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | A genuine end-matter editorial page, distinct from the existing full-page next-issue teaser. Keep the approved STAR SPLITTER VISIONS / REX FLEET masthead treatment consistent with the other issue pages; identify this as ISSUE 6. | (none) |
| 2 | Build the main editorial around the people named in the letter, with a restrained, story-specific painted vignette: recognizable protagonists in a lived-in frontier location, expressing the issue's central choice through gaze, distance, and action. Avoid a generic head collage or a scene copied from the next issue's cover. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial heading; P2 is the main editorial block.]<br>L1 CAPTION: "SEVEN CAPTAINS CHOOSE" [JUDGMENT: Editorial headline; P2.]<br>L2 CAPTION: "Auric’s missing food is still missing. The first convoy reaches the other side with a damaged mast, and the medical ships are not yet home. But at the Gate, seven Shard captains turn their weapons away one by one. No speech can make that choice for them; each accepts the risk to their own command." [JUDGMENT: Editorial body copy; P2 (P3 governs its typography).]<br>L3 CAPTION: "Abby and Tess split the work instead of making a show of loyalty. Naomi flies the exposed route. Deka refuses to take credit for the Shard captains’ decision. Billie makes her own choice to shield Gravefire without joining the rebellion. The blockade opens without a battle, but Tal Corvus holds a new mystery in its walls. What changes when cooperation becomes an act of courage—and what waits in the corridor?" [JUDGMENT: Editorial body copy; P2.] |
| 3 | Use a clean editorial grid on cool white and pale blue-gray, dark navy serif body text, clear sans-serif section heads, generous line spacing, and restrained gold, green, or red accents. Preserve clear reading order and leave no empty panel-shaped spaces. | (none) |
| 4 | Add a compact WORLD NOTE box that makes the setting human and concrete. In a lower rail, feature NEXT REX FLEET with the approved Issue 7 cover artwork from RF_I07_COVER as a small inset, reproduced faithfully; label it ISSUE 7 and COMING SOON. Do not invent cover art, extra slogans, or plot beyond the supplied copy. | L4 CAPTION: "A NOTE FROM THE FRONTIER" [CLEAR]<br>L5 CAPTION: "The Gate is a crossing, a chokepoint, and a place where communities negotiate who gets through. A safe window needs more than a clear reading: it needs people willing to hold their fire." [CLEAR]<br>L6 CAPTION: "NEXT REX FLEET" [CLEAR]<br>L7 DISPLAY: "ISSUE 7" [CLEAR]<br>L8 CAPTION: "The corridor looks safe on every instrument. Then the survey crew sees a second ship where no ship can be." [CLEAR]<br>L9 CAPTION: "COMING SOON" [CLEAR] |
| 5 | Keep the page composed for a 5:8 portrait page. Do not duplicate the character-head strip, use a yellow cast, or turn the editorial into a story splash. Only scripted masthead, issue identifiers, headings and copy may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it.
- P1 asks for the STAR SPLITTER VISIONS / REX FLEET masthead and 'ISSUE 6', but no dialogue line carries that text. This is a pre-existing gap, not caused by the mapping.

## RF_I06_EDITOR_CLOSE

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 15; CLEAR 3, JUDGMENT 12

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-page teaser splash. A survey ship enters an uncannily clean, low-tension corridor with disciplined green beacon geometry and a calm starfield. | (none) |
| 2 | Beside it, a second almost-identical silhouette is only beginning to resolve—clear enough to be impossible, incomplete enough to preserve uncertainty. Farther ahead, subtle stellar duplication may begin but should not dominate. | (none) |
| 3 | Do not depict a whole fleet of copies or any explanation. The visual promise is that the crew's basic trust in what they see is about to fail. | (none) |
| 4 | Use the emptiest part of the corridor for the question and final hook. | L0 CAPTION: "NEXT ISSUE" [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L1 CAPTION: "The new corridor looks perfect." [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L2 CAPTION: "Then a survey ship sees itself." [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L3 CAPTION: "Same hull, crew, and course." [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L4 CAPTION: "A reflection?" [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L5 CAPTION: "An echo?" [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L6 CAPTION: "A time loop?" [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L7 CAPTION: "Something from somewhere else?" [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L8 CAPTION: "Nobody knows." [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L9 CAPTION: "And they don’t get to stop and figure it out." [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L10 CAPTION: "The convoy is coming through." [JUDGMENT: Teaser copy sits in the empty corridor space P4 reserves.]<br>L11 CAPTION: "How do you maneuver—" [CLEAR]<br>L12 CAPTION: "when you can’t trust what you’re seeing?" [CLEAR]<br>L13 CAPTION: "NEXT: REX FLEET #7" [JUDGMENT: Issue line sits with the hook in P4.]<br>L14 CAPTION: "THINGS ARE ABOUT TO GET STRANGE." [CLEAR] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-page teaser splash'.
- All 15 lines map to P4; P1-P3 carry none. L11-L12 (the question) and L14 (the final hook) are the lines P4 names.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effe outside the repository (index.html, tools/assemble_recipes.cjs and data/), re-encoding the gzip+base64 page files for Issues 6-8. I set promptPanelMode "clean" on every listed unit, including the units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler, on that copy and on an unmodified copy. Every unit assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix and its proposed panel number. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines, plus the cover DISPLAY subtext lines, which clean mode does not print (see the cover flags). No story page carries non-panel subtext, so no story-page text is lost.
