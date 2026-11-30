# Panel-to-dialogue mapping proposal: Rex Fleet Issue 11 (`rex-fleet::rex-fleet-i11`)

Status: PROPOSAL for publisher approval (Option B). Nothing has been written to `data/`. Action text and dialogue are unchanged; this adds only the line-to-panel link that `promptPanelMode: "clean"` requires.

Confidence: CLEAR = the panel action names the speaker/beat (or the line carries authored `Panel N` subtext); JUDGMENT = reasoned placement (reason given).

Scope: every unit in the issue with no approved draft, a multi-entry panelPlan and no promptPanelMode (all story pages, cover and editorial pages).

Totals: CLEAR 77, JUDGMENT 44 across 27 units.

Recommendation: set clean on 20 units; 2 units are blocked until the publisher approves correcting their authored `Panel N` subtext (it names panels the page does not have); 5 cover/editorial units should stay as they are.

## RF_I11_COVER

- File: `data/shows/rex-fleet-s1/covers.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 4; CLEAR 2, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | ONE DOMINANT COVER IDEA: two armed formations have perfect reasons to fire, and a materially real ship that should not exist has appeared exactly in the shared target space. | (none) |
| 2 | CAMERA / FRAMING: long-lens exterior portrait view compressed along the confrontation axis. Fleet ships enter from the left/lower-left, Shard ships from the right/lower-right, leaving a narrow central vertical void beneath Auric Gate geometry. | (none) |
| 3 | CENTRAL IMPOSSIBILITY: place one ship in the contested center and an impossible duplicate of that same exact hull partly displaced through the same target space. The two must share distinctive silhouette and markings so the duplication is unmistakable. | (none) |
| 4 | TARGET READINESS: gun orientation, opening weapons ports, restrained targeting lights and formation posture establish that both sides are ready. Do not show fired beams, muzzle flashes, missiles in flight or impact. | (none) |
| 5 | DUPLICATE MATERIALITY: both copies are fully opaque, physically lit and equally plausible. Their contradiction is position, not ghost effect. One may occlude a pylon or ship in a way that makes the depth impossible. | (none) |
| 6 | AURIC GATE: retain recognizable pylon and crossing-lane geography behind the standoff so this is the same civic infrastructure previously used for movement, now turned into a battlefield. | (none) |
| 7 | ANOMALY COLOR: Ion White / restrained violet spatial stress around the duplicated geometry only; no giant portal. Fleet blue/gold and Shard red remain clearly separate. | (none) |
| 8 | TRADE-DRESS COMPOSITION: upper Warp Black field remains quiet for masthead. Do not put the brightest anomaly flare behind the title. The central duplicated hull should start below the tagline. | L0 DISPLAY: "STAR SPLITTER VISIONS" [JUDGMENT: Trade dress sits in the upper field P8 reserves for the masthead.]<br>L1 DISPLAY: "REX FLEET" [CLEAR]<br>L2 DISPLAY: "THREE POWERS. ONE FRONTIER." [CLEAR]<br>L3 DISPLAY: "ISSUE #11" [JUDGMENT: Issue marker treated as part of the P8 trade dress.] |
| 9 | THUMBNAIL TEST: blue/gold armed mass left, red armed mass right, one impossible repeated ship between them. If the duplication is not obvious small, simplify the fleet count. | (none) |
| 10 | SPOILER CEILING: do not show weapons being lowered, the Mirror Star collapsing, Billie stopping Pike, or the battle's final de-escalation. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'ONE DOMINANT COVER IDEA'.
- Each DISPLAY line carries non-panel placement subtext (e.g. 'Cover masthead — exact text, typography/scale/placement governed by the canonical Issue 1 cover pixel reference.'). Rex Fleet does not use compactDialogue, so clean mode drops that subtext from the prompt. A further reason not to convert.

## RF_I11_EDITOR_OPEN

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 14; CLEAR 13, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-page opening splash with Auric Gate filling with armed ships from multiple factions while a small transmitted image or data motif from Shatterforge circulates among them. | (none) |
| 2 | Abby's absence should be visualized through an empty docking position, missing transponder marker or Tess watching the gate—not through a ghostly image. | (none) |
| 3 | Keep the factions visually distinct and the standoff understandable. The page should feel like everyone has evidence and no shared interpretation. | (none) |
| 4 | Reserve a strong dark field above the Gate for recap text. | L0 CAPTION: "REX FLEET #11" [JUDGMENT: Issue label; placed in the P4 recap field.]<br>L1 CAPTION: "PREVIOUSLY IN REX FLEET..." [CLEAR]<br>L2 CAPTION: "Shatterforge was supposed to look like an accident." [CLEAR]<br>L3 CAPTION: "It wasn’t." [CLEAR]<br>L4 CAPTION: "The vents had been locked." [CLEAR]<br>L5 CAPTION: "Workers were trapped inside." [CLEAR]<br>L6 CAPTION: "And Abby Saville found the proof." [CLEAR]<br>L7 CAPTION: "She made sure it would survive even if she didn’t." [CLEAR]<br>L8 CAPTION: "Her last order to Tess was simple:" [CLEAR]<br>L9 CAPTION: "“Dock them.”" [CLEAR]<br>L10 CAPTION: "Then Abby disappeared into Shatterforge." [CLEAR]<br>L11 CAPTION: "The evidence got out." [CLEAR]<br>L12 CAPTION: "The ships did too." [CLEAR]<br>L13 CAPTION: "And now everybody knows somebody did this on purpose." [CLEAR] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-page opening splash'.
- All 14 lines map to P4; P1-P3 carry none.

## RF_I11_CAST

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 14; CLEAR 11, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Design one finished editorial cast page made entirely of distinct head-and-shoulders portrait tiles, grouped under faction headings. No sequential action panels, speeches, biographies, full-body figures, decorative slogans, ship images, or repeated portraits. | L0 DISPLAY: "REX FLEET" [JUDGMENT: Page title; P1 designs the cast page and order forbids P7.]<br>L1 DISPLAY: "ISSUE 11" [JUDGMENT: Page title; P1 designs the cast page and order forbids P7.]<br>L2 DISPLAY: "THE CAST" [JUDGMENT: Page title; P1 designs the cast page and order forbids P7.] |
| 2 | Present exactly 8 individual recognizable headshots. Use the canonical Rex Fleet character face, age, hair, and established faction wardrobe for every person. Assign one name label directly below each headshot; do not add any unscripted lettering. | (none) |
| 3 | FLEET: place exactly 2 distinct portrait(s) in a clearly bounded faction section, in this order: Commodore Ella Venn; Jia Morgan. Match the canonical navy/gold/white visual language, without changing established identity. | L3 DISPLAY: "FLEET" [CLEAR]<br>L4 DISPLAY: "Commodore Ella Venn" [CLEAR]<br>L5 DISPLAY: "Jia Morgan" [CLEAR] |
| 4 | VERGE: place exactly 2 distinct portrait(s) in a clearly bounded faction section, in this order: Captain Naomi Sol; Governor Chris Halev. Match the canonical tan/green visual language, without changing established identity. | L6 DISPLAY: "VERGE" [CLEAR]<br>L7 DISPLAY: "Captain Naomi Sol" [CLEAR]<br>L8 DISPLAY: "Governor Chris Halev" [CLEAR] |
| 5 | SHARDS: place exactly 4 distinct portrait(s) in a clearly bounded faction section, in this order: Abby Saville; Tessa Banks; Billie Rusk; Oren Pike. Match the canonical pale gray/red visual language, without changing established identity. | L9 DISPLAY: "SHARDS" [CLEAR]<br>L10 DISPLAY: "Abby Saville" [CLEAR]<br>L11 DISPLAY: "Tessa Banks" [CLEAR]<br>L12 DISPLAY: "Billie Rusk" [CLEAR]<br>L13 DISPLAY: "Oren Pike" [CLEAR] |
| 6 | Use a carefully aligned compact contemporary portrait grid with disciplined gutters, precise labels, and balanced section proportions; adjust tile size for the number of subjects while preserving readable faces and names. A consistent cool-white / muted blue-gray editorial base is preferable to yellow or muddy beige. | (none) |
| 7 | Use approved Rex Fleet interior story art as the style authority, and actual individual character references for all portrayed recurring characters. The three Triarch masks, when included, remain different identifiable political authorities, never supernatural figures. Only the supplied title, issue identifier, faction headings and portrait-name labels may be readable. | (none) |

Flags:

- panelPlan entries are layout directives for one portrait grid (P1: 'No sequential action panels'), not sequential panels. Clean mode would label them 'Panel 1..7', which tells the image model there are 7 panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it.

## RF_I11_P01

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Wide dawn approach: pylons, commuters, cargo traffic, and incoming Shard warships occupy the same geography. | (none) |
| 2 | A closer view singles out Skiff Four's patched cargo fairing and adult pilot amid routine convoy movement. | (none) |
| 3 | The space between warships and commuting civilians begins closing; the Gate remains open. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P02

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 4; CLEAR 4, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Thunderbreak's threat board fills with incoming Shard signatures. | L0 Tactical: "Shard massing. Broken Oath. Ashfang. Triarch hulls behind them." [CLEAR: Differs from authored subtext 'Panel 2'.] |
| 2 | Venn asks for the civilian count before giving a battle order. | L1 Venn: "Civilian count?" [CLEAR] |
| 3 | Tactical overlays twenty-three civilian hulls already committed to the approach; Venn keeps the lane active and rotates shields outward. | L2 Tactical: "Twenty-three in the approach." [CLEAR]<br>L3 Venn: "Keep them moving." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel (2, 2, 3, 4 against a 3-panel page).

## RF_I11_P03

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: NO (not yet; blocked on an authored-subtext correction, see flags)
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike brings Broken Oath forward with replacement banners and camera drones hastily mounted after Shatterforge. | L0 Pike: "Open every channel." [JUDGMENT: Pike is named in P1; his order precedes the officer's P2 hesitation. Differs from authored subtext 'Panel 2'.] |
| 2 | His officer hesitates over the civilian bands. | L1 Officer: "Even civilian?" [CLEAR] |
| 3 | Pike deliberately opens them too and broadcasts his approach before any shot is fired. | L2 Pike: "Especially civilian." [CLEAR]<br>L3 Pike: "If we're taking the Gate, I want witnesses." [CLEAR: Differs from authored subtext 'Panel 4'.] |

Flags:

- Authored subtext names a nonexistent panel (L3 'Panel 4'); the page has only 3 panels. The assembler rejects clean mode while any line's 'Panel N' subtext disagrees with its mapped panel, and original mode currently tells the image model to letter those lines in a panel that does not exist. The proposal maps by the panel actions instead; every line whose proposed panel differs from its authored subtext is marked in its reason. Needs a publisher-approved subtext edit before conversion.
- Authored subtext is offset by one panel (2, 2, 3, 4 against a 3-panel page).

## RF_I11_P04

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 7; CLEAR 4, JUDGMENT 3

| Panel | Action | Lines |
|---|---|---|
| 1 | Ashfang's received targeting returns overlap military and civilian hulls. | L0 Billie: "Crown hulls only." [JUDGMENT: 'Crown hulls only' anticipates P2, but it precedes the officer's P1 overlap line, so it opens P1.]<br>L1 Officer: "Pike's painting the whole lane." [CLEAR] |
| 2 | Billie personally strips civilian reticles from the board and retains Crown targets. | L2 Billie: "Clear every civilian mark." [CLEAR]<br>L3 Officer: "Our gunners say we're giving Fleet safe passage." [JUDGMENT: Officer's objection to the P2 stripping; not named in actions.]<br>L4 Billie: "Fleet can defend itself. That skiff can't." [JUDGMENT: Billie's answer continues the P2 exchange.] |
| 3 | The Triarch's order arrives; Billie's crew watches her refuse to pass a Gate-destruction solution to the guns. | L5 Officer: "Triarch says burn the Gate." [CLEAR]<br>L6 Billie: "Then don't relay that order to my guns." [CLEAR] |

Flags:

- Officer (L1, L3, L5; handle OFFICER) is neither named in any panel action nor in charactersInline. Generic role, so no canonical reference is missing.

## RF_I11_P05

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Establish Fleet ships arranged around—but not across—the Gate's civilian road. | (none) |
| 2 | Show Skiff Four entering a gap that cannot be closed without trapping its convoy. | (none) |
| 3 | Shard fire tests that same gap; Fleet vessels absorb the tactical disadvantage. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P06

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Intercut Halev watching civilian queue density from Gate control and Naomi strapped into Sunlash. | L0 Halev: "If the Gate closes, where do these convoys go?" [CLEAR] |
| 2 | Naomi shows the absence of an immediately workable alternative route, not an abstract strategic diagram. | L1 Naomi: "No other route takes this volume. Not today." [CLEAR] |
| 3 | The Verge escorts remain with their convoys while enemy ships move into combat outside. | L2 Halev: "Then stay with them. Don't chase the fight." [CLEAR] |

Flags:


## RF_I11_P07

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Broken Oath charges across the approach, camera drones tracking its attack. | (none) |
| 2 | Its turn constricts the civilian lane; Sunlash and Fleet escorts maneuver to avoid crossing traffic. | (none) |
| 3 | Skiff Four is pushed beyond its lane marker into Gravefire's sector, creating the problem Tess must solve. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P08

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 4; CLEAR 3, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Ashfang's approach is visible from the threatened Thunderbreak. | L0 Tactical: "Ashfang closing. Impact vector." [CLEAR]<br>L1 Venn: "Prow shields." [JUDGMENT: Venn's immediate defensive order; P3 shows the shielding, but order requires P1 or P2.] |
| 2 | Tactical presents a direct targeting line; the same image reveals civilian skiffs beyond. | L2 Tactical: "Clear line to Ashfang." [CLEAR] |
| 3 | Venn shields Thunderbreak instead of firing; the incoming pressure visibly bites into the cruiser. | L3 Venn: "Not beyond her. Civilian skiffs downrange." [CLEAR] |

Flags:


## RF_I11_P09

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 3, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Skiff Four drifts outside the marked corridor; its adult pilot loses the lane. | L0 Tess: "Skiff Four, you're outside me." [JUDGMENT: Tess is not named in P1, but her line describes the P1 drift.]<br>L1 Skiff Four pilot: "Pike drove us off the mark. I can't see the lane." [CLEAR] |
| 2 | On Gravefire's bridge Tess identifies a real visual reference: her ship's stern lights. | L2 Tess: "Find Gravefire's stern lights." [CLEAR]<br>L3 Skiff Four pilot: "I've got your stern." [JUDGMENT: Pilot's acknowledgement of the P2 visual reference; could open P3.] |
| 3 | External tracking view: the skiff falls one ship-length behind Gravefire and matches its turn toward Fleet shadow. | L4 Tess: "One ship-length back. Match my turn." [CLEAR] |

Flags:


## RF_I11_P10

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Broken Oath fires past the civilian lane at a Fleet escort while camera drones frame the attack. | (none) |
| 2 | Broken boundary hardware throws fragments into Skiff Four, striking one aft steering jet. | (none) |
| 3 | Skiff Four slews sideways with a damaged jet while Gravefire corrects to stay ahead; Pike's cameras record the civilian danger. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P11

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 3, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Raid Mask studies the occupied Gate and gives the destruction order. | L0 Raid Mask: "Burn the Gate." [CLEAR] |
| 2 | The emissary points to civilians still inside the approach. | L1 Emissary: "Civilian traffic is still inside." [CLEAR] |
| 3 | Raid knowingly maintains the order as Triarch hulls align their weapons in the outer approach. | L2 Raid Mask: "Then our ships will find them there." [CLEAR] |

Flags:


## RF_I11_P12

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A massed volley coincides with the Gate's timed stabilization cycle. | (none) |
| 2 | Targets begin showing offset repeated returns in recent positions; real ships stay physically coherent. | (none) |
| 3 | A Triarch formation holds and recalculates amid multiplying false targets while civilian traffic moves below the affected geometry. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P13

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 6; CLEAR 4, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Jia compares repeated returns with synchronized volley timing and spots a changeable physical input. | L0 Jia: "Venn, break the synchronized volleys." [CLEAR]<br>L1 Venn: "What happens if we don't?" [JUDGMENT: Venn's question inside the P1 Jia exchange.]<br>L2 Jia: "Each pulse locks another return to the Gate. Your firing clock is feeding it." [CLEAR] |
| 2 | Venn cancels volley synchronization but explicitly preserves local defensive fire. | L3 Venn: "Break the volley clock. Defensive fire by local solution only." [CLEAR] |
| 3 | A subsequent Gate pulse produces fewer false returns, not a miraculous cure. | (none) |
| 4 | Naomi in Sunlash redirects escorts to manual lane vectors and keeps civilian traffic moving. | L4 Venn: "Naomi, get the traffic off common targeting time." [JUDGMENT: Venn's order to Naomi is carried out in P4; P3 (the pulse result) stays silent.]<br>L5 Naomi: "Sunlash will mark the lane by hand. Follow my turns." [CLEAR] |

Flags:

- P3 (the subsequent Gate pulse) receives no dialogue; it is a visual result beat.

## RF_I11_P14

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A battered, visually familiar Scythe of Saville limps into the outer battlefield at twilight. | (none) |
| 2 | Damaged Shard captains follow at different distances, some uncertain. | (none) |
| 3 | The Scythe's path crosses the approach the Triarch guns are setting up to fire through. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P15

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Inside the scarred Scythe, Abby commits her own vessel first. | L0 Abby: "If you're still with me, shields on the convoys." [CLEAR] |
| 2 | One Shard captain follows while another holds back beneath the looming Triarch weapons. | L1 Shard captain: "Triarch guns are tracking our broadside." [CLEAR] |
| 3 | Scythe's battered shield expands over vulnerable skiffs; the hesitant captain finally joins, putting their own hull in the line of fire. | L2 Abby: "Stay behind Scythe. I'll take the first strike." [JUDGMENT: Scythe's shield expands over the skiffs (P3); could close P2.] |

Flags:

- Shard captain (L1) is not in charactersInline; generic role named in P2's action.

## RF_I11_P16

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 3, JUDGMENT 5

| Panel | Action | Lines |
|---|---|---|
| 1 | Tess flies near Skiff Four, whose starboard aft steering jet is visibly destroyed. | L0 Tess: "Pike's fire has Skiff Four pinned. She's down a steering jet." [CLEAR] |
| 2 | On Ashfang Billie sees the only open gap blocked by Broken Oath's tracking weapon mast. | L1 Billie: "How much room do you need?" [JUDGMENT: Billie, named in P2, asks about the gap she sees.]<br>L2 Tess: "A ship's width. His guns own it." [JUDGMENT: Tess describes the blocked gap (P2).]<br>L3 Billie: "You could have called Abby." [JUDGMENT: Continues the P2 exchange.]<br>L4 Tess: "I'm calling the ship that can see Pike's mast." [CLEAR] |
| 3 | Tess gives the needed clearance; Billie silently calculates her own attack line to the mast. | L5 Billie: "You still trust me to fire past that skiff?" [JUDGMENT: Billie's question sets up Tess's P3 clearance.]<br>L6 Tess: "No. I trust you not to let Pike hit it again." [CLEAR]<br>L7 Billie: "Keep your pilot ready." [JUDGMENT: Billie's last line; P3 says she calculates 'silently' (see flags).] |

Flags:

- P3 action says Billie 'silently calculates her own attack line', but Billie speaks L5 and L7 after Tess's clearance. Either the action or those lines need the publisher's call; the mapping keeps them in P3 because no later panel exists.
- 8 lines on 3 panels; P2 carries 4.

## RF_I11_P17

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 5; CLEAR 4, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Sunlash escorts withdraw offensive target boxes first, retaining their manual convoy vector. | L0 Naomi: "Verge escorts are off target lock. Skiff Four is still inside the lane." [CLEAR] |
| 2 | Venn sees Pike's active weapon mast and orders Thunderbreak's complete offensive lock break, diverting reserve power into the shield. | L1 Tactical: "Broken Oath's guns are live." [CLEAR]<br>L2 Venn: "Thunderbreak, break offensive lock. Put weapon reserve into the civilian shield." [CLEAR] |
| 3 | Thunderbreak visibly exposes its prow; other Fleet ships take the same risk. | L3 Tactical: "That puts our prow under his mast." [CLEAR]<br>L4 Venn: "Then keep the skiffs behind our prow." [JUDGMENT: Venn's answer to the P3 prow risk.] |
| 4 | Saville's captains drop offensive locks afterward while continuing to interpose against the Triarch, who remain armed. | (none) |

Flags:

- Naomi (@starsplit.naomi.sol) speaks L0 but is not in charactersInline and is not named in any panel action (P1 says only 'Sunlash escorts'). With promptVisibleCastOnly the generator gets no Naomi reference. Separate issue from mapping, but it affects this page.
- P4 (Saville's captains drop locks) receives no dialogue.

## RF_I11_P18

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 3; CLEAR 2, JUDGMENT 1

| Panel | Action | Lines |
|---|---|---|
| 1 | Pike fires again across the civilian exit while the other factions are no longer aiming offensively. | L0 Pike: "They've dropped lock. Fire!" [CLEAR] |
| 2 | Billie orders him off the skiff; his mast stays trained on the trapped craft. | L1 Billie: "Break off the skiff." [CLEAR]<br>L2 Pike: "I'm taking the Gate." [JUDGMENT: Pike's refusal while his mast stays trained (P2), before Ashfang's P3 strike.] |
| 3 | Ashfang makes one precise strike: Broken Oath's weapon mast fails, hull and engines intact. | (none) |
| 4 | Gravefire leads damaged Skiff Four behind Thunderbreak's reinforced prow; the civilian escape becomes physical. | (none) |
| 5 | Triarch guns hold at the outer approach as multiple independent shields and unreliable echo returns deny a safe penetrating salvo; they remain pointed at the Gate. | (none) |

Flags:

- P3-P5 receive no dialogue (strike, escape and Triarch hold are visual beats).

## RF_I11_P19

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 8; CLEAR 6, JUDGMENT 2

| Panel | Action | Lines |
|---|---|---|
| 1 | Dominion begins from the Fleet's real loss and its claim to have held the Gate; Selene brings up the full corroborated Verge-first, Fleet-second, Saville-third break-lock order. | L0 Dominion: "Fleet held the Gate." [CLEAR]<br>L1 Selene: "Sol's escorts broke targeting lock first. Thunderbreak followed. Then Saville's captains." [CLEAR] |
| 2 | He does not dispute the telemetry. He worries aloud about keeping the confidence of Fleet captains asked to follow his future orders after relying on an outsider. | L2 Dominion: "I know who moved when." [CLEAR]<br>L3 Selene: "Then why do you want only Fleet named?" [JUDGMENT: Selene's question draws Dominion's P2 worry.]<br>L4 Dominion: "Because I have to send my captains out again under my orders. They watched us need a Verge pilot to lead." [CLEAR] |
| 3 | Selene adds Pike's final shot and Ashfang's mast strike without turning the conversation into a lesson or a credit ceremony. | L5 Selene: "They saw who held the civilian lane, too. Pike fired until Ashfang took his mast." [CLEAR] |
| 4 | The live feed ends on armed Triarch ships outside the approach. No claim that a battle victory ended the threat. | L6 Dominion: "And the Triarch?" [JUDGMENT: Dominion's question leads into the P4 armed-Triarch close; could end P3.]<br>L7 Selene: "Still armed outside the approach." [CLEAR] |

Flags:


## RF_I11_P20

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Dawn traffic passes scarred Gate pylons while wary warships maintain a temporary separation. | (none) |
| 2 | Skiff Four limps through under escort with the same visibly destroyed steering jet and damaged fairing. | (none) |
| 3 | Broken Oath pulls slowly away with engines live but weapon mast disabled; Ashfang and distant Triarch hulls remain distinct and threatening. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P21

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | Tess watches Skiff Four's damaged approach and final safe berth from Gravefire. | (none) |
| 2 | Only when the craft is secured does Tess set her headset down and rub the mark behind her ear. | (none) |
| 3 | Around her the bridge crew resumes damage checks; she has no line and no victory pose. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_P22

- File: `data/shows/rex-fleet-s1/encoded/pages_i11.json.gzb64` (gzip-base64)
- Set `promptPanelMode: "clean"` on scene: YES
- Lines: 0; CLEAR 0, JUDGMENT 0

| Panel | Action | Lines |
|---|---|---|
| 1 | A wide orientation of the Gate shows damaged pylons and ordinary transit still underway. | (none) |
| 2 | Distinct surviving factions hold separate uneasy positions, with Triarch guns still beyond the approach. | (none) |
| 3 | Final visual focus returns to the civilian route passing through the scarred but functioning Gate. | (none) |

Flags:

- No dialogue on this page; clean mode only numbers the existing panel actions.

## RF_I11_EDITOR_ENDMATTER

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 10; CLEAR 6, JUDGMENT 4

| Panel | Action | Lines |
|---|---|---|
| 1 | A genuine end-matter editorial page, distinct from the existing full-page next-issue teaser. Keep the approved STAR SPLITTER VISIONS / REX FLEET masthead treatment consistent with the other issue pages; identify this as ISSUE 11. | (none) |
| 2 | Build the main editorial around the people named in the letter, with a restrained, story-specific painted vignette: recognizable protagonists in a lived-in frontier location, expressing the issue's central choice through gaze, distance, and action. Avoid a generic head collage or a scene copied from the next issue's cover. | L0 CAPTION: "FROM THE EDITOR" [JUDGMENT: Editorial heading; P2 is the main editorial block.]<br>L1 CAPTION: "THE ROAD THROUGH THE BATTLE" [JUDGMENT: Editorial headline; P2.]<br>L2 CAPTION: "Auric Gate is full of people before the battle begins. Venn keeps a lane open even when it weakens her formation. Naomi and Halev commit the Verge to keeping the crossing usable. Tess guides civilians through with Gravefire itself when the markers fail." [JUDGMENT: Editorial body copy; P2 (P3 governs its typography).]<br>L3 CAPTION: "Abby returns with survivors and turns her bloc toward the civilian route. Billie draws a line she once could not hold. Pike chooses spectacle over safety until the cost becomes impossible to ignore. When synchronized fire feeds the Gate’s strange echoes, the answer comes from restraint shared across factions. No one wins cleanly. The road stays open—and people get through." [JUDGMENT: Editorial body copy; P2.] |
| 3 | Use a clean editorial grid on cool white and pale blue-gray, dark navy serif body text, clear sans-serif section heads, generous line spacing, and restrained gold, green, or red accents. Preserve clear reading order and leave no empty panel-shaped spaces. | (none) |
| 4 | Add a compact WORLD NOTE box that makes the setting human and concrete. In a lower rail, feature NEXT REX FLEET with the approved Issue 12 cover artwork from RF_I12_COVER as a small inset, reproduced faithfully; label it ISSUE 12 and COMING SOON. Do not invent cover art, extra slogans, or plot beyond the supplied copy. | L4 CAPTION: "A NOTE FROM THE FRONTIER" [CLEAR]<br>L5 CAPTION: "The Gate carries more than ships. It carries schedules, food, families, and the trust that each side will leave a lane clear. When the road becomes a weapon, keeping it usable is its own kind of victory." [CLEAR]<br>L6 CAPTION: "NEXT REX FLEET" [CLEAR]<br>L7 DISPLAY: "ISSUE 12" [CLEAR]<br>L8 CAPTION: "Now the ceasefire has to become rules. Billie brings the question the negotiators have avoided: who gets to decide when civilians move?" [CLEAR]<br>L9 CAPTION: "COMING SOON" [CLEAR] |
| 5 | Keep the page composed for a 5:8 portrait page. Do not duplicate the character-head strip, use a yellow cast, or turn the editorial into a story splash. Only scripted masthead, issue identifiers, headings and copy may be readable. | (none) |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it.
- P1 asks for the STAR SPLITTER VISIONS / REX FLEET masthead and 'ISSUE 11', but no dialogue line carries that text. This is a pre-existing gap, not caused by the mapping.

## RF_I11_EDITOR_CLOSE

- File: `data/shows/rex-fleet-s1/editorial_pages.json`
- Set `promptPanelMode: "clean"` on scene: NO (recommend against; see flags)
- Lines: 16; CLEAR 1, JUDGMENT 15

| Panel | Action | Lines |
|---|---|---|
| 1 | Single full-page teaser splash built around a real working negotiation space rather than a ceremonial summit: Fleet, Verge and Shard representatives occupy one table while Auric Gate and approaching convoy lights remain visible through a window or tactical glass. | (none) |
| 2 | Billie Rusk should be present but not centered as a villain. Visual tension comes from incompatible uniforms, documents and security posture sharing one room. | (none) |
| 3 | Do not show signatures, final terms or the Accord's outcome. The approaching convoy should make delay visibly impossible. | (none) |
| 4 | Reserve a clean caption column and let THE SHATTERED ACCORD land beside the unsigned document or empty signature field. | L0 CAPTION: "NEXT ISSUE" [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L1 CAPTION: "Yesterday, they were shooting at each other." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L2 CAPTION: "Tomorrow, another convoy needs to cross Auric Gate." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L3 CAPTION: "So today—" [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L4 CAPTION: "they have to write the rules." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L5 CAPTION: "Fleet." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L6 CAPTION: "Verge." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L7 CAPTION: "Shard captains." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L8 CAPTION: "Billie Rusk." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L9 CAPTION: "Nobody agrees on who should be in charge." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L10 CAPTION: "Nobody agrees on what happened at the Gate." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L11 CAPTION: "And nobody intends to give the other side control of the next crossing." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L12 CAPTION: "But somebody has to sign something." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L13 CAPTION: "Because the ships are already coming." [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L14 CAPTION: "NEXT: REX FLEET #12" [JUDGMENT: Teaser typography sits in the caption column P4 reserves.]<br>L15 CAPTION: "THE SHATTERED ACCORD." [CLEAR] |

Flags:

- panelPlan entries are layout/art-direction directives for a single splash, not sequential panels. Clean mode would label them 'Panel 1..N', which tells the image model there are N panels. Recommend NOT setting promptPanelMode 'clean' on this unit; mapping is provided only so it is available if the publisher wants it. P1 says 'Single full-page teaser splash'.
- All 16 lines map to P4; P1-P3 carry none.
## Verification

Verification (2026-11-30): I applied every proposed panelPlan to a scratch copy of origin/main fd0effeb outside the repository, re-encoding the gzip+base64 page files. I set promptPanelMode "clean" on every unit in the five proposals (116 units), including units recommended NOT to switch, so that every mapping was tested. I then ran tools/assemble_recipes.cjs, the real index.html assembler. With source data otherwise unchanged, 100 units assembled and the 16 subtext-blocked units (RF_I10_P04, P05, P06, P08, P10, P11, P13, P16, P18, P20; RF_I11_P02, P03; RF_I12_P04, P08, P11, P12) failed with "Dialogue panel mapping conflicts with authored subtext", as expected. With the 'Panel N' subtext removed from those 16 pages, in the scratch copy only, all 116 units assembled without error. Every dialogue line and every panel action appears verbatim in the assembled text, each line with its 'Panel N —' prefix. Compared with the current original-mode output, the only lines removed are the reformatted panel and dialogue lines and the '(Panel N)' subtext lines, which the prefix replaces. The one exception is RF_I11_COVER, which loses its four DISPLAY placement-subtext lines; it is recommended NOT to switch.
