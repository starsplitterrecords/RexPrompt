# Panel-to-dialogue mapping proposal: Rex Fleet Issue 8 (`rex-fleet::rex-fleet-i08`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit of the issue has no approved draft and a multi-entry panelPlan, so all 17 units are mapped. Recommend clean mode on the 12 story pages; not on the cover, editorial, cast and teaser units.

Totals: CLEAR 54, JUDGMENT 33 across 17 units.

## RF_I08_COVER

- File: `data/shows/rex-fleet-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | ONE DOMINANT COVER IDEA: two people inside a circle, an entire political order waiting on what happens between them. | (none) |
| 2 | CAMERA / FRAMING: low 32–35mm-equivalent view from just outside the arena boundary, camera roughly knee-to-waist height. Tess stands left-middle and Pike right-middle, separated by a large charged area of empty floor. Their full silhouettes must remain readable. | (none) |
| 3 | CIRCLE GEOMETRY: the arena boundary should curve strongly through the lower frame and wrap behind them, visually trapping the confrontation. The watching captains occupy a dark ring beyond, not a cheering crowd. | (none) |
| 4 | TESS PERFORMANCE: balanced stance, shoulders quiet, blade low or ready but not brandished. Her body says she will fight if required but refuses to perform rage for the audience. | (none) |
| 5 | PIKE PERFORMANCE: weight forward, more open blade presentation, attention fixed on Tess. He wants the ritual to become spectacle without becoming a cartoon berserker. | (none) |
| 6 | WEAPONS: practical Shard blades with established materials. No oversized fantasy swords, sparks, crossed blades, blood or impact moment. | (none) |
| 7 | LIGHTING: hard overhead white industrial light on the circle; bright-red Shard markings at boundary/control points; surrounding chamber falls into forge-adjacent darkness. Keep skin tones natural. | (none) |
| 8 | TRADE-DRESS COMPOSITION: upper arena architecture should form a quiet dark header field. Keep both heads below the tagline and do not let a blade intrude through the masthead. | L0 DISPLAY: "STAR SPLITTER VISIONS" [JUDGMENT: Trade-dress text; P8 governs the masthead/trade-dress field.]<br>L1 DISPLAY: "REX FLEET" [CLEAR]<br>L2 DISPLAY: "THREE POWERS. ONE FRONTIER." [CLEAR]<br>L3 DISPLAY: "ISSUE #8" [JUDGMENT: Issue marker treated as part of the trade dress P8 governs.] |
| 9 | THUMBNAIL TEST: two distinct people, one circular boundary, two small blades, one watching ring. If the crowd reads first, darken/simplify it. | (none) |
| 10 | SPOILER CEILING: do not show Tess winning, Pike down, Tess refusing the kill, or captains changing sides. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. The unit is the issue cover; P1 says 'ONE DOMINANT COVER IDEA'.
- Clean mode also drops every line's authored subtext (index.html prints subtext only when clean mode is off). On this cover that removes the four DISPLAY trade-dress placement notes (masthead, tagline, issue marker), as the scratch assembly showed. This is a second reason not to convert.

## RF_I08_EDITOR_OPEN

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 6; CLEAR 6, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-page image: the convoy emerges from the Calm Corridor in deliberately unsynchronized vectors, with real civilian hulls safely clear of the collapsing duplicates. | (none) |
| 2 | Do not explain the anomaly with magic, diagrams or invented interface text. Leave a restrained area for six scripted captions. | L0 CAPTION: "REX FLEET #8" [CLEAR]<br>L1 CAPTION: "PREVIOUSLY IN REX FLEET..." [CLEAR]<br>L2 CAPTION: "In the Calm Corridor, copies followed the convoy's movements." [CLEAR]<br>L3 CAPTION: "Jia traced the echoes to synchronized commands." [CLEAR]<br>L4 CAPTION: "Naomi broke formation. The civilian ships came through." [CLEAR]<br>L5 CAPTION: "The Triarch's warnings no longer kept those witnesses quiet." [CLEAR] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-page image'.
- P2 reserves an area for 'six scripted captions'; the page has exactly six (L0-L5).

## RF_I08_CAST

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 13; CLEAR 10, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Design one finished editorial cast page made entirely of distinct head-and-shoulders portrait tiles, grouped under faction headings. No sequential action panels, speeches, biographies, full-body figures, decorative slogans, ship images, or repeated portraits. | (none) |
| 2 | Present exactly 6 individual recognizable headshots. Use the canonical Rex Fleet character face, age, hair, and established faction wardrobe for every person. Assign one name label directly below each headshot; do not add any unscripted lettering. | L0 DISPLAY: "REX FLEET" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').]<br>L1 DISPLAY: "ISSUE 8" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').]<br>L2 DISPLAY: "THE CAST" [JUDGMENT: Title/issue identifier; P2 governs lettering ('do not add any unscripted lettering').] |
| 3 | FLEET: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Commodore Ella Venn. Match the canonical navy/gold/white visual language, without changing established identity. | L3 DISPLAY: "FLEET" [CLEAR]<br>L4 DISPLAY: "Commodore Ella Venn" [CLEAR] |
| 4 | VERGE: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Captain Naomi Sol. Match the canonical tan/green visual language, without changing established identity. | L5 DISPLAY: "VERGE" [CLEAR]<br>L6 DISPLAY: "Captain Naomi Sol" [CLEAR] |
| 5 | SHARDS: place exactly 3 distinct portrait(s) in a clearly bounded faction section, in this order: Abby Saville; Tessa Banks; Oren Pike. Match the canonical pale gray/red visual language, without changing established identity. | L7 DISPLAY: "SHARDS" [CLEAR]<br>L8 DISPLAY: "Abby Saville" [CLEAR]<br>L9 DISPLAY: "Tessa Banks" [CLEAR]<br>L10 DISPLAY: "Oren Pike" [CLEAR] |
| 6 | INDEPENDENTS: place exactly 1 distinct portrait(s) in a clearly bounded faction section, in this order: Jex Marrin. Match the canonical practical independent frontier visual language, without changing established identity. | L11 DISPLAY: "INDEPENDENTS" [CLEAR]<br>L12 DISPLAY: "Jex Marrin" [CLEAR] |
| 7 | Use a carefully aligned compact contemporary portrait grid with disciplined gutters, precise labels, and balanced section proportions; adjust tile size for the number of subjects while preserving readable faces and names. A consistent cool-white / muted blue-gray editorial base is preferable to yellow or muddy beige. | (none) |
| 8 | Use approved Rex Fleet interior story art as the style authority, and actual individual character references for all portrayed recurring characters. The three Triarch masks, when included, remain different identifiable political authorities, never supernatural figures. Only the supplied title, issue identifier, faction headings and portrait-name labels may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'one finished editorial cast page' with 'No sequential action panels'.
- Title lines L0-L2 have no panel of their own; placed in P2 (lettering rule).

## RF_I08_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike faces the Raid Mask, Abby, Tess and assembled Shard captains. Veterans from Broken Oath stand with him, having helped pull a civilian tug clear during the earlier evacuation. Several crews are still waiting for routine repair allocations. | L0 Pike: "I pulled that tug out. My crew's still waiting on repair stock." [CLEAR] |
| 2 | Pike invokes the Shard captains' witnessed challenge. The established rule is specific: the captain who yields loses standing to address the Shardfall captains until reinstated; the outcome does not transfer ship ownership or reverse the seven captains' previous defection. | L1 Pike: "Captain's challenge. Banks and me. Before witnesses." [CLEAR] |
| 3 | Abby does not speak for Tess. She reminds Pike the seven chose independently. Tess accepts despite seeing the uncommitted captains watching. | L2 Abby Saville: "The seven gave you their answer at the Gate. You won't win them back through her." [CLEAR]<br>L3 Raid Mask: "Whoever yields loses the floor at Shardfall." [JUDGMENT: Raid states the yield rule; order puts it between Abby's P3 line and Tess's P3 acceptance, so it cannot reach P4.]<br>L4 Tessa Banks: "I'll fight." [CLEAR] |
| 4 | Raid recognizes the contest. Captains on both sides remain visibly unconvinced; the Triarch wants the public division, not a guaranteed winner. | (none) |

Flags:

- Action/dialogue order mismatch: P4 has Raid recognize the contest, but Raid's only line (L3) comes before Tess accepts (L4, the P3 beat). With order preserved, L3 lands in P3 and P4 receives no dialogue.

## RF_I08_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Queues form beside shelves that are genuinely understocked. A quiet duel feed attracts some attention, but workers continue counting supplies; no riot or fire yet. | (none) |
| 2 | Naomi counts twelve pallets unloaded against the eighteen expected. A tired market worker shows an otherwise pictorial cargo trace to Jex. | L0 Captain Naomi Sol: "There should be eighteen pallets." [CLEAR]<br>L1 Jex Marrin: "Twelve came off the ship." [JUDGMENT: P2 has Naomi counting the twelve pallets; Jex says 'Twelve came off the ship'. Jex is in P2 with the cargo trace.] |
| 3 | Jex follows the diversion of six pallets to a purchaser he cannot yet identify; this is a suspicious transaction, not proof of the later assassination financing. | L2 Captain Naomi Sol: "Lost en route?" [JUDGMENT: Naomi's 'Lost en route?' sets up the P3 diversion trace.]<br>L3 Jex Marrin: "Bought off the manifest before it docked. I don't know by whom." [CLEAR] |
| 4 | The ration queue continues behind them while Jex privately keeps the records and Naomi returns to the people waiting for food. | (none) |

Flags:

- P1 and P4 receive no dialogue.

## RF_I08_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | The duel appears as a small live image beside the command station's dominant civilian-lane display. Thunderbreak's old, maintained bridge remains spatially coherent. | (none) |
| 2 | A Fleet tactical officer reports two pickets requesting permission to close the lane during the Shard challenge. | L0 Officer: "Pickets want the civilian lane closed until the Shard captains settle this." [CLEAR] |
| 3 | Venn tracks freighters already committed to the crossing rather than turning to the duel feed. | L1 Commodore Ella Venn: "Freighters are already in it." [CLEAR]<br>L2 Officer: "First freighter's almost on our line." [JUDGMENT: The officer's freighter update continues the P3 tracking; could open P4.] |
| 4 | The two Fleet pickets remain in position and the freighters continue. Venn neither endorses the duel nor intervenes in Shard politics. | L3 Commodore Ella Venn: "Hold the pickets. Keep the crossing open." [CLEAR] |

Flags:

- P1 receives no dialogue.

## RF_I08_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 3, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike enters the duel circle with two exhausted veteran crew members among the witnesses. Nothing in the scene requires altering the established hull geometry or damage state of Broken Oath. | (none) |
| 2 | Pike names his crew's delayed repair stock after the earlier civilian-tug rescue. Tess does not deny his service or the shortage. | L0 Oren Pike: "Broken Oath pulled that tug clear. My crew went back to work on a ship still leaking coolant." [CLEAR] |
| 3 | Tess openly owns signing the transfer of those same scarce plates to Auric's failing shelter pressure wall. Pike and several captains have reason to be angry even if they oppose his proposed remedy. | L1 Tessa Banks: "I signed the repair plates over to Auric. Their shelter pressure wall was failing." [CLEAR]<br>L2 Oren Pike: "You saw my requisition?" [JUDGMENT: Pike's requisition question continues the P3 confrontation over the plates.]<br>L3 Tessa Banks: "I did." [CLEAR]<br>L4 Oren Pike: "You could have called me. My mechanic found out when she tried to draw the stock." [JUDGMENT: Pike's 'You could have called me' is the anger P3 describes.]<br>L5 Tessa Banks: "I thought you'd stop the transfer." [JUDGMENT: Tess's admission continues the P3 exchange.] |
| 4 | Both draw their established practical blades. Neither has won the argument, and the contest begins without a triumphant verbal put-down. | L6 Oren Pike: "I might have. You didn't even let me argue for my own crew." [JUDGMENT: P4 says 'Neither has won the argument' as blades are drawn; the last exchange is placed as the contest begins (could stay in P3).]<br>L7 Tessa Banks: "No. I made that choice without you." [JUDGMENT: Tess's final admission closes the argument as the contest begins; not a put-down, consistent with P4.] |

Flags:

- P1 receives no dialogue. Eight lines over four panels; P3 holds four.

## RF_I08_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Crowds press around a stalled distribution door. Someone on the floor is helped upright; workers protect a parent carrying supplies. There is no widespread riot or market fire. | (none) |
| 2 | Halev shows Naomi that Door Four is blocked and Door Six jammed. Door Five can open but has no staff to hold a safe lane. | L0 Governor Chris Halev: "Four's blocked. Six won't move." [CLEAR] |
| 3 | Naomi pulls half her escort crew away from unloading to manage a clear passage with Halev's workers. The unloading slows as a direct visible cost. | L1 Captain Naomi Sol: "Put my escort crew on Five." [CLEAR]<br>L2 Governor Chris Halev: "Then who's unloading?" [CLEAR]<br>L3 Captain Naomi Sol: "Half of them. Half here. Move the crowd first." [CLEAR] |
| 4 | The crush eases. Civilians can pass, but the food line is still long and the shortage unresolved. | (none) |

Flags:

- P1 and P4 receive no dialogue.

## RF_I08_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 1; CLEAR 0, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike uses his showman's command of the crowd to hide a well-practiced short-blade feint; his actual footwork and timing are effective. | (none) |
| 2 | Tess's compact defense is disrupted. Pike catches her left forearm with a shallow slash; blood stays restrained and the injury is legible. | (none) |
| 3 | Tess shifts her grip and stance to protect the injured arm. The watching captains cannot assume she will win. | L0 Oren Pike: "That arm won't last." [JUDGMENT: Pike's taunt follows the P2 slash; placed with Tess protecting the injured arm in P3 (could be P2 or P4).] |
| 4 | Pike controls the center while Tess examines the distance and looks for a way inside his reach. | (none) |

Flags:

- One line over four panels.

## RF_I08_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | A junior Fleet officer follows the Shard duel on a small display while a Fleet picket angles toward a Shard repair tug near the civilian corridor. | (none) |
| 2 | The officer wants to turn the unregistered tug away; Venn notices it has no active weapons and is heading for inspection access. | L0 Officer: "Shard tug crossing our exclusion arc. No clearance." [JUDGMENT: The tug report could open in P1 where the picket angles toward it; placed with the officer's objection in P2.]<br>L1 Commodore Ella Venn: "Weapons?" [CLEAR]<br>L2 Officer: "None active." [CLEAR] |
| 3 | Venn orders a controlled inspection instead of forcing the vessel back into a dangerous bottleneck. | L3 Commodore Ella Venn: "Inspect it. Don't send it back into that blockade." [CLEAR] |
| 4 | The picket stands clear as the tug enters an inspection approach; the duel continues unseen at the edge of the image. | (none) |

Flags:

- P1 and P4 receive no dialogue.

## RF_I08_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike overcommits to protect a visible winning angle. Tess slips inside, takes his weapon and drops him, protecting her cut left forearm. | (none) |
| 2 | Close, decisive blade position. Tess's injured arm trembles. Pike urges the fatal finish because he would rather die inside his chosen legend than yield. | L0 Oren Pike: "Finish it." [CLEAR] |
| 3 | Tess refuses to strike and maintains a painful but controlled pin. She demands the outcome recognized by the captains' rule. | L1 Tessa Banks: "Yield." [CLEAR] |
| 4 | Pike searches the faces around him, finds no rescue, and audibly yields. This—not silent capitulation, implied death or an unexplained hand gesture—ends the challenge. | L2 Oren Pike: "I yield." [CLEAR] |
| 5 | Tess withdraws and steps back; Pike gets to his feet without taking an offered hand. Some undecided captains move toward Abby's part of the chamber, while other captains remain with Raid. | (none) |

Flags:

- P1 and P5 receive no dialogue.

## RF_I08_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | The duel feed shows Tess alive and Pike yielded. A handful of people pause; most continue moving food and helping those caught in the crush. | (none) |
| 2 | A small working crew reopens the second distribution lane Naomi and Halev established. A tired civilian receives a ration bag. | (none) |
| 3 | Beyond the active line, the remaining shelves stay nearly bare. A worker makes a purely pictorial Gravefire route mark beside useful wayfinding, with no new legible words. | (none) |

Flags:

- No dialogue on this page; every panel gets empty dialogueIndices. Clean mode only renumbers the actions.

## RF_I08_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 1, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Tess returns with her injured left forearm protected. Abby faces Raid rather than celebrating. The original seven defectors remain separately identified as the earlier bloc. | (none) |
| 2 | Two captains who did not join Abby's Gate defection declare themselves absent from Raid's next muster. Their crews and families are visible at the chamber edge. | L0 Emissary: "Two more captains refused muster. Neither was among Saville's seven." [JUDGMENT: The emissary is named in no action; the report is the P2 refusal of muster.] |
| 3 | Raid answers by freezing those two ships' berth access and fuel transfers. The political decision now has a material cost. | L1 Raid Mask: "Freeze their berths and fuel." [CLEAR]<br>L2 Abby Saville: "They've got crews and families aboard." [JUDGMENT: Abby's objection answers the P3 freeze; could open P4.] |
| 4 | Abby turns to arrange a place for the displaced crews on her own limited ships. Tess watches the new responsibility land rather than giving a speech. | L3 Raid Mask: "Then you had better make room for them." [JUDGMENT: Raid is not named in P4; 'make room for them' prompts Abby's P4 arrangement.] |

Flags:

- Emissary (L0) is named in no panel action (in charactersInline).
- P1 receives no dialogue.

## RF_I08_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | On Thunderbreak, Selene checks two new captain declarations against the earlier seven Gate refusals using physical records and telemetry, not a ceremonial archive. | L0 Archivist Selene Stormwell: "Two new refusals. The seven from the Gate are unchanged." [CLEAR] |
| 2 | A Fleet officer proposes inviting the endangered ships into a Fleet-controlled anchorage; tactically convenient, politically dangerous. | L1 Officer: "We could bring them under Fleet escort." [CLEAR] |
| 3 | Venn refuses to claim the two captains or use the duel to extend Fleet jurisdiction. She keeps her ships from blocking a civilian departure lane. | L2 Commodore Ella Venn: "They haven't asked us. Clear the departure lane." [CLEAR] |
| 4 | The Shard captains remain politically independent on the display as Thunderbreak's pickets hold position. | L3 Archivist Selene Stormwell: "I'll keep both declarations with the original records." [JUDGMENT: Selene is not named in P4; her records line closes the page with the held pickets (its subject is P1's records check).] |

## RF_I08_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i08.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | A small arrival glimpse establishes that Gravefire has returned to Tal Corvus after the Shardfall duel; no instantaneous walk between distant locations. | (none) |
| 2 | In the inhabited warrens, a child makes a crude pictorial Gravefire mark and route arrows near a changed clinic access. The child's adult family member is receiving care, not threatened or injured in this scene. | L0 Child: "My mother's at the lower clinic. People keep going upstairs." [CLEAR] |
| 3 | Tess, with the same left forearm bandaged, sees that an older arrow would send people to the wrong door. The child is focused on getting others to the family member, not building Tess a monument. | L1 Tessa Banks: "That old arrow still points toward the closed entrance." [CLEAR]<br>L2 Child: "I told two people. They wouldn't believe me." [JUDGMENT: The child's reply continues the P3 wrong-arrow beat.] |
| 4 | Tess crouches to hold the chalk and a small supply bundle while the child corrects the route. A nearby adult thanks the child with a glance; Tess's exhaustion remains visible. End on that shared ordinary task. | L3 Tessa Banks: "Show me where it needs to go." [JUDGMENT: Tess's 'Show me where' leads into the P4 correction; could close P3.]<br>L4 Child: "Here. Can you hold my chalk and this bundle?" [CLEAR]<br>L5 Tessa Banks: "Both. You turn the arrow. I'll tell the next people where to walk." [CLEAR] |

Flags:

- P1 receives no dialogue (arrival glimpse).

## RF_I08_EDITOR_ENDMATTER

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 6, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | A genuine end-matter editorial page, distinct from the existing full-page next-issue teaser. Keep the approved STAR SPLITTER VISIONS / REX FLEET masthead treatment consistent with the other issue pages; identify this as ISSUE 8. | (none) |
| 2 | Build the main editorial around the people named in the letter, with a restrained, story-specific painted vignette: recognizable protagonists in a lived-in frontier location, expressing the issue's central choice through gaze, distance, and action. Avoid a generic head collage or a scene copied from the next issue's cover. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial heading; P2 is the main editorial block.]<br>L1 CAPTION: "THE PRICE OF STANDING" [JUDGMENT: Editorial headline; P2.]<br>L2 CAPTION: "Tess wins the challenge, but victory does not heal her arm or feed Veil Market. Pike is a capable opponent, and the witnesses see both her skill and the cost of the fight. Two captains choose to leave Raid’s muster; Raid answers by freezing their berths." [JUDGMENT: Editorial body copy; P2 (P3 governs its typography).]<br>L3 CAPTION: "While the duel holds the crowd’s attention, Naomi opens a safer second line at the ration door. Venn keeps Fleet power from turning Shard politics into an excuse for intervention. Abby accepts that each captain has to choose for themselves. What does a public victory change when the people waiting for food still have to get through the day?" [JUDGMENT: Editorial body copy; P2.] |
| 3 | Use a clean editorial grid on cool white and pale blue-gray, dark navy serif body text, clear sans-serif section heads, generous line spacing, and restrained gold, green, or red accents. Preserve clear reading order and leave no empty panel-shaped spaces. | (none) |
| 4 | Add a compact WORLD NOTE box that makes the setting human and concrete. In a lower rail, feature NEXT REX FLEET with the approved Issue 9 cover artwork from RF_I09_COVER as a small inset, reproduced faithfully; label it ISSUE 9 and COMING SOON. Do not invent cover art, extra slogans, or plot beyond the supplied copy. | L4 CAPTION: "A NOTE FROM THE FRONTIER" [CLEAR]<br>L5 CAPTION: "A Shard captains’ challenge is witnessed because standing belongs to a community, not a single commander. Winning can change who listens; it cannot erase repair debts, hunger, or the choice each captain makes afterward." [CLEAR]<br>L6 CAPTION: "NEXT REX FLEET" [CLEAR]<br>L7 DISPLAY: "ISSUE 9" [CLEAR]<br>L8 CAPTION: "The Veil Market is hungry, Jex’s reserves are exposed, and someone has decided he should not live to open them." [CLEAR]<br>L9 CAPTION: "COMING SOON" [CLEAR] |
| 5 | Keep the page composed for a 5:8 portrait page. Do not duplicate the character-head strip, use a yellow cast, or turn the editorial into a story splash. Only scripted masthead, issue identifiers, headings and copy may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it.
- P1 asks for the STAR SPLITTER VISIONS / REX FLEET masthead and 'ISSUE 8', but no dialogue line carries that text. This is a pre-existing gap, not caused by the mapping.

## RF_I08_EDITOR_CLOSE

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 7; CLEAR 0, JUDGMENT 7

| Panel | Action | Lines |
|---|---|---|
| 1 | Full-page Veil Market teaser at night: scarce stock, functioning workers, Jex passing through layered civilian trade corridors. | (none) |
| 2 | A possible watcher is distant and ambiguous, without weapon or attack; neither the payer nor the assassin is identified. | (none) |
| 3 | Reserve one shadow area for the exact scripted teaser, without extra signs. | L0 CAPTION: "NEXT ISSUE" [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.]<br>L1 CAPTION: "Veil Market is still hungry." [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.]<br>L2 CAPTION: "Six ration pallets were diverted before docking." [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.]<br>L3 CAPTION: "Jex has the records. He doesn't have the buyer." [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.]<br>L4 CAPTION: "Someone knows he's looking." [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.]<br>L5 CAPTION: "NEXT: REX FLEET #9" [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.]<br>L6 CAPTION: "THEY'RE COMING FOR JEX." [JUDGMENT: Teaser copy placed in the shadow area P3 reserves for the scripted teaser.] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Full-page Veil Market teaser'.
- All 7 lines map to P3; P1-P2 carry none.

## Verification

Verification (2026-11-30): I applied each proposed panelPlan to a scratch copy of origin/main fd0effe outside the repository (index.html, tools/assemble_recipes.cjs and data/), re-encoding the gzip+base64 page files for Issues 6-8. I set promptPanelMode "clean" on every listed unit, including the units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler, on that copy and on an unmodified copy. Every unit assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix and its proposed panel number. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines, plus the cover DISPLAY subtext lines, which clean mode does not print (see the cover flags). No story page carries non-panel subtext, so no story-page text is lost.
