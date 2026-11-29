# Panel-to-dialogue mapping proposal: Rex Fleet Issue 3 (`rex-fleet::rex-fleet-i03`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Totals: CLEAR 25, JUDGMENT 31 across 5 units.

## RF_I03_P28

- File: `data/shows/rex-fleet-s1/pages_i03.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 9; CLEAR 5, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Incompatible ships hold amid debris. | (none) |
| 2 | Locals and refugees carry wounded together. | (none) |
| 3 | Dain and Halev reopen shared shelter. | L0 Sera: "The damaged ring is holding pressure. We've got people sealing the smaller breaches." [JUDGMENT: Sera's ring-pressure report visually fits P1 (ships/debris), but Sera is named only in P3 and L0-L2 are one Sera/Halev shelter exchange; kept together in P3.]<br>L1 Halev: "How many families can stay in the heated sections tonight?" [CLEAR]<br>L2 Sera: "Enough to keep moving people out of the exposed rooms. We'll need more space tomorrow." [CLEAR] |
| 4 | Abby watches Tess remain at the clinic. | L3 Naomi: "The transports got through because Abby's ships took the first hits." [JUDGMENT: Naomi is named in no panel; her line credits Abby's ships, so it sits with Abby in P4 (could also be P3). Order forbids P1/P2.]<br>L4 Abby: "Tess, can you leave the clinic now?" [CLEAR]<br>L5 Tess: "Not while we've still got patients coming in." [CLEAR] |
| 5 | Venn hears the guilty finding as testimony spreads behind her. | L6 Richard: "The Tal Corvus records have been copied beyond Auric. They can't quietly erase them now." [JUDGMENT: Richard is named in no panel; 'records copied beyond Auric' is the 'testimony spreads behind her' beat of P5.]<br>L7 Kerr: "The tribunal's finding is removal from command. The order is effective immediately." [JUDGMENT: Kerr delivers the guilty finding Venn hears in P5, but Kerr is not named in the action.]<br>L8 Venn: "Then the Admiralty can put my reasons beside its decision." [CLEAR] |

Flags:

- Speakers not named in any panel action: Naomi (L3), Richard (L6), Kerr (L7).
- Kerr (@starsplit.soren.kerr) speaks L7 but is not in charactersInline; with promptVisibleCastOnly the generator gets no Kerr reference. Separate issue from mapping, but it affects this page.
- P1 and P2 receive no dialogue (silent establishing panels).

## RF_I03_P29

- File: `data/shows/rex-fleet-s1/pages_i03.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 10; CLEAR 4, JUDGMENT 6

| Panel | Action | Lines |
|---|---|---|
| 1 | A mixed public chamber reconvenes. | (none) |
| 2 | Dain enters the shelter guarantee. | L0 Sera: "Shelter can't stop at tonight. People need permission to live here, not just wait for another departure." [CLEAR] |
| 3 | Halev strikes permanent Fleet authority. | L1 Halev: "We'll offer residency to the Tal Corvus families who want it. Auric will have to fund the housing and repairs." [JUDGMENT: Halev is named in P3; his residency line also answers Sera's P2 shelter line and could sit in P2.]<br>L2 Naomi: "Our defense agreement can't give Fleet permanent authority over Auric. We just saw what their orders cost us." [JUDGMENT: Naomi is named in no panel, but her line is the P3 action (no permanent Fleet authority).] |
| 4 | The principals assent to mutual civilian defense. | L3 Abby: "And no Shard captain can claim a family because they once lived under our protection." [JUDGMENT: Abby's limit on Shard captains is one of the terms the principals assent to in P4 (it also continues Naomi's P3 line).]<br>L4 Richard: "Witnesses who came here seeking safety stay under Auric's protection. No forced return." [JUDGMENT: Richard (not named in any action) states a compact term; placed with the principals' assent.]<br>L5 Tess: "What do we do when another attack comes?" [JUDGMENT: Tess's question sets up Naomi's mutual-defense answer in P4.]<br>L6 Naomi: "Auric calls the escorts and the captains who agreed to defend civilians. We respond together, with Auric in charge of its own station." [CLEAR] |
| 5 | Jex receives TALI STATUS UNKNOWN. | L7 Jex: "Tali's safehouse is empty. The channel is still dead." [CLEAR]<br>L8 Halev: "Do you know if she got out?" [JUDGMENT: Halev is not named in P5; his question is part of the Jex/Tali exchange.]<br>L9 Jex: "No. And I won't call her dead because a signal went missing." [CLEAR] |

Flags:

- P3 action contradicts dialogue: action says 'Halev strikes permanent Fleet authority', but Naomi says that line (L2); Halev's own line (L1) is about residency and housing funding.
- Speakers not named in any panel action: Naomi (L2, L6), Abby (L3), Richard (L4), Tess (L5) (P4 says only 'the principals').
- P1 receives no dialogue (silent establishing panel).

## RF_I03_P30

- File: `data/shows/rex-fleet-s1/pages_i03.json`
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 12; CLEAR 8, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | Venn sits in a spare detention-transit compartment without insignia; Naomi stands near Auric observation glass. | (none) |
| 2 | Their permitted call begins with the still-precarious residency vote, not a triumphal report. | L0 Naomi: "Auric approved residency. Some of those families may still be sleeping in the freight hall next month." [CLEAR]<br>L1 Venn: "Halev told me he couldn't offer them permanent rooms." [CLEAR]<br>L2 Naomi: "He can't. But they voted to stop treating the families as temporary cargo." [CLEAR]<br>L3 Venn: "And Fleet jurisdiction?" [JUDGMENT: Fleet jurisdiction is still about the agreement; P3 begins only when 'the subject turns from the agreement'.]<br>L4 Naomi: "None permanently. Abby's captains can help, but Auric decides when." [JUDGMENT: Same: still the agreement.]<br>L5 Venn: "The Admiralty will have questions about the compact." [JUDGMENT: Same: Admiralty questions about the compact are still the agreement.] |
| 3 | The subject turns from the agreement to Naomi's anger at Venn's absence and Venn's guilty relief at being sent away; hold faces rather than inserting more screens. | L6 Naomi: "I know. I was angry when you left. I was angrier when I started wondering if you were glad to go." [CLEAR]<br>L7 Venn: "Some mornings I was relieved to get one clear order. That didn't make your problems go away." [CLEAR]<br>L8 Naomi: "You could have told me that." [JUDGMENT: Naomi's reply to Venn's admission belongs to the P3 exchange; could open P4.] |
| 4 | Venn can promise neither command nor immediate return. Their last lines acknowledge the unresolved distance. | L9 Venn: "I should have. I'm being sent away without Thunderbreak, but I'll keep looking for a way back." [CLEAR]<br>L10 Naomi: "Then come back with something Auric can actually use." [CLEAR]<br>L11 Venn: "I'll try. I won't promise more than that." [CLEAR] |
| 5 | End on their two separate views of incompatible ships guarding the same shelter lights. | (none) |

Flags:

- P2 holds 6 lines; P1 and P5 have none (P1 is setup, P5 the closing image).
- P1 places Naomi 'near Auric observation glass' and Venn in a detention compartment; the call is remote, so each panel may need split-screen or cross-cut staging. Not a mapping problem; noted for the image chat.

## RF_I03_EDITOR_ENDMATTER

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 6, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | A genuine end-matter editorial page, distinct from the existing full-page next-issue teaser. Keep the approved STAR SPLITTER VISIONS / REX FLEET masthead treatment consistent with the other issue pages; identify this as ISSUE 3. | (none) |
| 2 | Build the main editorial around the people named in the letter, with a restrained, story-specific painted vignette: recognizable protagonists in a lived-in frontier location, expressing the issue's central choice through gaze, distance, and action. Avoid a generic head collage or a scene copied from the next issue's cover. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial heading; P2 is the main editorial block.]<br>L1 CAPTION: "A HOME IS NOT A BERTH" [JUDGMENT: Editorial headline; P2.]<br>L2 CAPTION: "Auric’s crisis has no clean villain and no easy room to spare. A returning family wants its apartment back; refugees need warmth tonight. Halev has to govern people whose claims are real, while Naomi insists that a temporary berth cannot become a permanent answer." [JUDGMENT: Editorial body copy; P2 (P3 governs its typography).]<br>L3 CAPTION: "Richard and Paul put names and testimony to the choices that left Tal Corvus families without heat or medicine. Abby risks her standing to protect civilians; Billie and Tess discover how far fear can carry a trusted friend. And as Venn faces judgment, the people she rescued are still living with the consequences. When does a rescue become a promise—and who gets to keep it?" [JUDGMENT: Editorial body copy; P2.] |
| 3 | Use a clean editorial grid on cool white and pale blue-gray, dark navy serif body text, clear sans-serif section heads, generous line spacing, and restrained gold, green, or red accents. Preserve clear reading order and leave no empty panel-shaped spaces. | (none) |
| 4 | Add a compact WORLD NOTE box that makes the setting human and concrete. In a lower rail, feature NEXT REX FLEET with the approved Issue 4 cover artwork from RF_I04_COVER as a small inset, reproduced faithfully; label it ISSUE 4 and COMING SOON. Do not invent cover art, extra slogans, or plot beyond the supplied copy. | L4 CAPTION: "A NOTE FROM THE FRONTIER" [CLEAR]<br>L5 CAPTION: "The fast Green Corridor brings more than ships. It accelerates migration, trade, and pressure on housing, so Auric’s old shortage becomes a frontier-wide argument about who belongs." [CLEAR]<br>L6 CAPTION: "NEXT REX FLEET" [CLEAR]<br>L7 DISPLAY: "ISSUE 4" [CLEAR]<br>L8 CAPTION: "The next evacuation window is open. Families are ready to run, but every escort has a different idea of what protection should cost." [CLEAR]<br>L9 CAPTION: "COMING SOON" [CLEAR] |
| 5 | Keep the page composed for a 5:8 portrait page. Do not duplicate the character-head strip, use a yellow cast, or turn the editorial into a story splash. Only scripted masthead, issue identifiers, headings and copy may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it.
- P1 asks for the STAR SPLITTER VISIONS / REX FLEET masthead and 'ISSUE 3', but no dialogue line carries that text. This is a pre-existing gap, not caused by the mapping.

## RF_I03_EDITOR_CLOSE

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 15; CLEAR 2, JUDGMENT 13

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-page teaser splash. Families move in a thin line through jagged Tal Corvus terrain toward distant boarding lights under violet pre-dawn haze. | (none) |
| 2 | Far above or beyond the route, restrained Fleet and Shard silhouettes make clear that multiple armed parties can see the same corridor. Thunderbreak may appear only as a distant recognizable silhouette approaching, not yet intervening. | (none) |
| 3 | Keep the civilians visually dominant. Their exposed movement through a known route is the danger. | (none) |
| 4 | Leave the upper sky open for the teaser typography; the last two hook lines should land over the exposed route. | L0 CAPTION: "NEXT ISSUE" [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L1 CAPTION: "Before dawn on Tal Corvus, families start moving." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L2 CAPTION: "They have one route out." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L3 CAPTION: "One narrow window." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L4 CAPTION: "And this time, it isn’t a secret." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L5 CAPTION: "The Fleet knows where they’re going." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L6 CAPTION: "The Verge knows." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L7 CAPTION: "The Shards know." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L8 CAPTION: "So does everybody who would rather they stayed trapped." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L9 CAPTION: "Thunderbreak's crew has defied the Admiralty." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L10 CAPTION: "Ella Venn has been removed from command." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L11 CAPTION: "And the civilians have already started boarding." [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L12 CAPTION: "NEXT: REX FLEET #4" [JUDGMENT: Teaser typography sits in the upper sky that P4 reserves.]<br>L13 CAPTION: "THE ROAD IS OPEN." [CLEAR]<br>L14 CAPTION: "SO IS THE FIRING LINE." [CLEAR] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-page teaser splash'.
- All 15 lines map to P4; P1-P3 carry none.
## Verification

Verification (2026-11-29): I applied each proposed panelPlan to a scratch copy of origin/main bfd2733 outside the repository, re-encoding the gzip+base64 files for Azure Reach. I set promptPanelMode "clean" on every listed unit, including the units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. Every unit assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and Azure's '(Panel N)' subtext lines, which the prefix replaces.
