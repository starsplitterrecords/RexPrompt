# In-world credits and rights pages: proposal for every series

- **Requested by:** the publisher, 2026-12-02: "make one similar to Issue 1… we did that for Rex Fleet, I believe. I'd like to continue that in the other series as well."
- **Drafted by:** WR, 2026-12-02. This is a proposal (Option B). Nothing here is compiled. No `data/` or ledger edits are made on this branch.
- **Companion file:** `operations/credits-pages/vik-s1e02-cr02.json` holds the full Vikings Issue 2 recipe unit, ready to insert once the publisher approves it.

## 1. What already exists

### Vikings 2026 Issue 1 (the model)

`VIK_S1I01_P18` in `data/shows/vikings-2026-s1/pages_i01_reordered.json` (`pageKind: closing-editorial`, `layoutName: FULL_PAGE_DOCUMENT`). It is a lettered municipal form: "City of New York, Department of Temporal Integration, Case Record and Creative Disposition, form DTI-CR-26". It carries the creator credit, the AI-tools note, a FILED EVIDENCE / CLOSING SCENE inset (a page-15 story panel with Bjorn), a FINAL STATUS REVIEW checkbox block, the next-issue note, reader correspondence, a CASE CONTINUES stamp and the rights footer. It is the last page of the issue.

The two images differ only in the checkbox block:

- The old released page (StarSplitterVisions `sites/visions/public/images/pages/vikings-2026/issue-01/page-026.jpg`) lists TEMPORAL ARRIVALS ACCOUNTED FOR (checked), then PAPERWORK COMPLETE, PROPERTY DAMAGE RESOLVED and STORY CONCLUDED (unchecked).
- The approved draft (`production/drafts/vikings-2026/vikings-2026-s1-e01/vik_s1i01_p18.png`) and the recipe list TEMPORAL ARRIVALS ACCOUNTED FOR (checked), HOUSING PLACEMENT COMPLETED (unchecked), INTAKE ACKNOWLEDGEMENT RECORDED (checked) and STORY CONCLUDED (unchecked).

The required content in section 2 is identical in both images and in the recipe.

### Rex Fleet (the "we did that for Rex Fleet" precedent)

Rex Fleet has **no credits and rights page**. The precedent the publisher remembers is the Issue 1 end-matter page `RF_I01_EDITOR_CLOSE` (`data/shows/rex-fleet-s1/editorial_pages.json`, released as `rex-fleet/issue-01/page-022.jpg`). It is an editor's letter with a boxed "A NOTE FROM STAR SPLITTER VISIONS: Yes, it's AI. Why? Because it was fun to put together. …", a SEE NEXT block and a COMING SOON block. That page:

- has no creator credit (no J. HINES, no "ORIGINAL CONCEPTION…" line);
- does not use the Vikings AI-tools wording or HUMAN DIRECTED. AI ASSISTED.;
- has no rights or disclaimer footer and no reader-correspondence address.

Rex Fleet Issues 2–12 (`RF_I0n_EDITOR_ENDMATTER` and `RF_I0n_EDITOR_CLOSE`) have no AI note either. The Full Performance edition (`v8_editorial_carryforward.json`) carries the same editorial material, with the same gaps. So Rex Fleet needs a credits page too, starting with Issue 2, which is complete and is the next release candidate.

### All other series

A search of `data/shows/` finds no creator credit, AI-tools note, rights line or disclaimer in Azure Reach, Sunforge Outlaw, Forces of Darkness, Division Threshold, Stardust Station, Backyard Rockets or Low Tide Signal. The only near-credit is the Stardust Station Issue 1 editor letter, which is signed "— Jeff Hines / Star Splitter Visions". None of these series has an equivalent page.

## 2. Required content (copied verbatim from Vikings Issue 1)

Every credits page carries this block exactly as written: wording, capitals, punctuation and line breaks. Only the field headers, the frame, the status block and the stamp change to fit each series' voice.

```text
ORIGINAL CONCEPTION, WRITING, PLANNING,
LAYOUT, ART DIRECTION, LETTERING AND EXECUTION
J. HINES
STAR SPLITTER VISIONS
Various tools were used in the development of this work, including large language models and generative art, coordinated through in-house software developed by Star Splitter Visions.
HUMAN DIRECTED. AI ASSISTED.
MADE WITH INTENTION AND CARE.
```

```text
STARSPLITTERRECORDS@
OUTLOOK.COM
```

```text
ALL RIGHTS RESERVED (C) 2026 STAR SPLITTER VISIONS
THIS IS AN INDEPENDENT COMIC. ANY SIMILARITY TO REAL PERSONS, LIVING OR DEAD, OR TO ACTUAL EVENTS, IS PURELY COINCIDENTAL.
```

These are `VIK_S1I01_P18_L12`–`L16`, `L26` and `L28`. The Vikings Issue 2 unit was checked against them by script, line by line.

In each recipe, the series' own frame text goes in separate lines. Every page also carries a next-issue line ("LOOK FOR ISSUE #N." or the series' equivalent) and a short in-world status block written from that issue's actual story. That block is the joke that makes the page belong to the issue.

## 3. Vikings 2026 Issue 2: unit `VIK_S1E02_CR02` (full recipe)

Decisions already made by the publisher: an art page like Issue 1's, label CR-2 ("Case Record"), placed before the P23 teaser, checkboxes about Issue 2's story, inset panel chosen by the publisher.

**Placement:** `data/shows/vikings-2026-s1/pages_i02.json`, between `VIK_S1E02_P22` and `VIK_S1E02_P23`. The book order becomes P01 … P22, CR02, P23 (24 units).

**Why the ID is `VIK_S1E02_CR02` and not P23:** renumbering the teaser would change the ID of the approved `vik_s1e02_p23.png` and of the release-candidate page in StarSplitterVisions PR #165. The `_CR02` ID also makes "CR-2" the unit's actual label. The `_P\d+` consecutiveness check in `tools/audit_portfolio_books.cjs` ignores it, and `pageKind: closing-editorial` gives it the closing-editorial role, as Issue 1 has.

**Recipe text** (the exact unit is in `vik-s1e02-cr02.json`):

- `pageKind`: closing-editorial · `layoutName`: FULL_PAGE_DOCUMENT · `panelCount`: 1 · `status`: draft (set to production-ready when it is compiled after approval)
- `title`: Landfall Bushwick — Case Record
- `summary`: The placement case stays open after the household's first night in 5B: housing is now placed and the mark is witnessed, but the fire-escape follow-up is still pending; the closing record points to Issue 3.
- `settingText` / panel location: Flat cream closing municipal document page in the established DTI-CR-26 case-record design from Vikings 2026 Issue 1 (page CR-01): navy header block, pale blue form rules and field headers, monospaced/typewriter text and red stamp language. A bordered inset at upper right reproduces the PUBLISHER-SELECTED PANEL from Issue 2 and is labeled FILED EVIDENCE / CLOSING SCENE.
- Panel 1 action: Single-page case record. Header and case/disposition fields at top; creative record at upper left; FILED EVIDENCE / CLOSING SCENE inset at upper right reproducing the PUBLISHER-SELECTED PANEL from Issue 2 unchanged; final-status review checkboxes midpage with the first two items checked in red and the last two empty; administrative note and reader-correspondence boxes below; tilted red CASE CONTINUES stamp; rights/footer copy at bottom; DEPARTMENT COPY line bottom left and PAGE CR-02 bottom right.
- `charactersInline`: empty until the inset is chosen; then the visible cast of that panel.
- Direction: This is deliberate closing editorial collateral, not story-page visual language. Match the Issue 1 case-record page CR-01 family exactly: same header, field layout, typography, checkbox treatment and CASE CONTINUES stamp. Letter every supplied line exactly once, in its field, with the exact spelling, punctuation and line breaks; render the checkbox states exactly as supplied. The inset reproduces the PUBLISHER-SELECTED PANEL unchanged, including its own lettering; current character identity references control any figure if it is regenerated. No other story art, characters, logos or invented text.
- No `continuityFrom`. In this show, `compactContinuity` would print "Direct continuation from the previous page.", which is wrong for a document page.

Lettering, `speaker: SYSTEM`, Panel 1, fids `VIK_S1E02_CR02_L01`–`L30` (`*` = changed from Issue 1):

```text
L01 CITY OF NEW YORK
L02 DEPARTMENT OF TEMPORAL INTEGRATION
L03 CASE RECORD AND CREATIVE DISPOSITION
L04 CLOSING FILE / ISSUE TWO                         *
L05 FORM DTI-CR-26
L06 REV. 2026
L07 CASE / PUBLICATION
L08 VIKINGS 2026 - ISSUE #2                          *
L09 DISPOSITION
L10 TEMPORARILY CLOSED / CONTINUING
L11 CREATIVE RECORD
L12 ORIGINAL CONCEPTION, WRITING, PLANNING,
    LAYOUT, ART DIRECTION, LETTERING AND EXECUTION
L13 J. HINES
L14 STAR SPLITTER VISIONS
L15 Various tools were used in the development of this work, including large language models and generative art, coordinated through in-house software developed by Star Splitter Visions.
L16 HUMAN DIRECTED. AI ASSISTED.
    MADE WITH INTENTION AND CARE.
L17 FILED EVIDENCE / CLOSING SCENE
L18 FINAL STATUS REVIEW
L19 ☑ HOUSING PLACEMENT COMPLETED                    *
L20 ☑ PLACEMENT MARK WITNESSED                       *
L21 ☐ FIRE-ESCAPE FOLLOW-UP CLOSED                   *
L22 ☐ STORY CONCLUDED
L23 ADMINISTRATIVE NOTE
L24 LOOK FOR ISSUE #3.                               *
    THE FILE REMAINS ACTIVE.
L25 READER CORRESPONDENCE
L26 STARSPLITTERRECORDS@
    OUTLOOK.COM
L27 CASE CONTINUES
L28 ALL RIGHTS RESERVED (C) 2026 STAR SPLITTER VISIONS
    THIS IS AN INDEPENDENT COMIC. ANY SIMILARITY TO REAL PERSONS, LIVING OR DEAD, OR TO ACTUAL EVENTS, IS PURELY COINCIDENTAL.
L29 DEPARTMENT COPY / RETAIN WITH CASE FILE
L30 PAGE CR-02                                       *
```

How each checkbox comes from the story:

- HOUSING PLACEMENT COMPLETED is unchecked on Issue 1's recipe page. In Issue 2, DTI calls 5B "a successful placement" (P02), so it is now checked.
- PLACEMENT MARK WITNESSED: Bjorn's witnessed thumbprint on the housing terms (P12), which DTI accepts (P15).
- FIRE-ESCAPE FOLLOW-UP CLOSED: DTI requires a follow-up on the snare (P15), and the incident is still attached to the placement file at the end of the issue (P22). It stays open.
- STORY CONCLUDED stays unchecked, as on Issue 1. This is the running gag.

Alternates, if the publisher prefers a different joke in one slot: ☑ PIGEON RELEASED (P11) · ☐ ADDITIONAL KEYS ISSUED (P16, P18) · ☐ NORTH LOCATED (P22, P23).

**Assembled and checked:** in a scratch copy, the unit was inserted, the include pattern widened and the real assembler run (`tools/assemble_recipes.cjs`). It produces a clean prompt with all 30 lines in order. The issue order comes out as `… VIK_S1E02_P22, VIK_S1E02_CR02, VIK_S1E02_P23`. `audit_portfolio_books.cjs --write` then records CR02 as `closing-editorial` at position 23 and P23 as `teaser` at position 24. `test_prompt_assembly.cjs` and `validate_canonical_source_integrity.cjs` both pass.

**Structural changes when compiled (Vikings Issue 2):**

1. `data/shows/vikings-2026-s1/pages_i02.json`: insert the unit before P23.
2. `data/shows.json`, `vikings-2026-s1-e02`: `includeIdPattern` changes from `^VIK_S1E02_P\d+$` to `^VIK_S1E02_(?:P\d+|CR\d+)$`. Without this the unit is filtered out.
3. `production/book-manifests.json`, `vikings-2026::vikings-2026-s1-e02`: insert `VIK_S1E02_CR02` before `VIK_S1E02_P23`. Without this the audit fails with `existing-manifest-source-mismatch`.
4. Regenerate `production/issue-structure.json` with `node tools/audit_portfolio_books.cjs --write`. This makes `sourceUnitCount` 24 and adds the new special unit.
5. Downstream: IMG produces `vik_s1e02_cr02.png`; the publisher approves it; WEB adds it to PR #165 as reader page 24 (before the teaser) and rebuilds the PDF.

**Open questions for the publisher (Vikings Issue 2):**

1. The inset: which Issue 2 panel?
2. The checkboxes as drafted, or with an alternate?
3. The footer label: "PAGE CR-02" (zero-padded, as Issue 1's "PAGE CR-01") or "PAGE CR-2"? The draft uses CR-02 to match Issue 1.

### Vikings Issues 3–12

- **Same form, same unit shape.** The ID is `VIK_S1E0n_CRnn` (`VIK_S1E03_CR03` … `VIK_S1E12_CR12`). It sits immediately before that issue's final teaser page (`VIK_S1E03_P21`, `E04_P27`, `E05_P24`, `E06_P27`, `E07_P27`, `E08_P24`, `E09_P27`, `E10_P24`, `E11_P27`, `E12_P27`).
- **Per issue, change only** L04 (CLOSING FILE / ISSUE THREE …), L08 (ISSUE #n), L19–L21 (three status items written from that issue's story, checked or unchecked by what the story settled), L24 (LOOK FOR ISSUE #n+1.), L30 (PAGE CR-nn) and the publisher-selected inset. L22 ☐ STORY CONCLUDED stays unchecked through Issue 11.
- **Issue 12** (season end): the publisher decides whether L10 becomes something like CLOSED / SEASON ONE, whether L22 is finally checked, and what replaces L24. These are proposals for that issue only.
- **Each issue needs** the same four structural steps as Issue 2: its pattern becomes `^VIK_S1E0n_(?:P\d+|CR\d+)$`, plus the manifest insert and the structure regeneration.

## 4. The other series: one concept each

The same rules apply to every series:

- The required content in section 2 is carried verbatim.
- A short status block is written from each issue's actual story.
- The next-issue line names the next issue.
- The page sits immediately before the issue's final teaser or closing splash, as Vikings Issue 2 does.
- The ID is `<issue prefix>_CREDITS`.
- `pageKind` is `closing-editorial`. `roleOf()` already maps that to the closing-editorial role, so no tool change is required.

Pages that keep a story inset leave it as a publisher-selected panel, as Vikings does.

| Series | In-world concept | Where it goes | Structural change |
|---|---|---|---|
| **Rex Fleet** | **Corridor Transit Registry: Passage Record.** An Auric Gate transit clearance form ("who gets to move" is the series' question). The creative record is the "registered vessel of record". The status block is a passage log (for example, for Issue 2: ☑ MERCY OF DAWN DOCKED AT AURIC · ☐ SHELTER ALLOCATED · ☐ CORRIDOR CLOSED). The stamp reads ROUTE REMAINS OPEN. Inset: publisher-selected panel. | Before `RF_I0n_EDITOR_CLOSE` (after ENDMATTER), from Issue 2 onward. Issue 1 is released (see section 7). | Add the units to `rex-fleet-s1/editorial_pages.json`, plus a new `sceneOverlays` entry `{file: editorial_pages.json, includeIds: [RF_I0n_CREDITS]}` before the EDITOR_CLOSE entry in each `rex-fleet-i0n` show. Manifest insert. Full Performance (`RFFP_I0n_CREDITS`) is the same, in `v8_editorial_carryforward.json`. |
| **Azure Reach** | **Exit-gallery partner-recognition plaque.** A glossy etched-glass donor wall: "THIS EXPERIENCE WAS MADE POSSIBLE BY". The creative record is the lead partner. The status block reads as "TODAY AT AZURE REACH" program tiles (habitat checks, the issue's animal or keeper outcomes). Footer as small-print visitor terms. Inset: publisher-selected panel framed as an aquarium window. | Before `AZR_S1E0n_EDITOR_TEASER`. | The outro is in an encoded `.gzb64` overlay, so add one new plain shared file (for example `azure-reach-s1/editorial_credits.json`, filtered by the existing per-issue pattern) as an overlay before the outro in each `azure-reach-s1*` show. Manifest insert. |
| **Sunforge Outlaw** | **Last Drop freight waybill.** A dust-stained, rubber-stamped route bill for Jessie's rig. The creative record is the "carrier of record". The status block is cargo and route lines from the issue (delivered, held, owed). The stamp reads ROUTE CONTINUES. Weird-western woodtype header. | Before `SUN_S1E0n_TEASER`. | Insert into `sunforge-outlaw-s1/pages_e0n.json` (no include pattern, so no `shows.json` change). Manifest insert. |
| **Forces of Darkness, LLC.** | **"Mandatory Corporate Disclosures" strip.** One three-panel strip under the standard masthead, with no cast: (1) Articles of Incorporation, carrying the creative record; (2) Approved Vendor Disclosure, carrying the AI-tools note and HUMAN DIRECTED. AI ASSISTED.; (3) Terms and Conditions, carrying the rights footer and correspondence, sealed with the evil-eye sigil. Each panel's text stays inside its 4:5 crop. | The 26th unit of each 25-strip issue, after the last strip. | `includeIdPattern` changes from `^FOD_V0n_S` to `^FOD_V0n_(?:S|CREDITS$)`. The series and issue `formatNote` say "exactly 25". The books are `source-order-only` (no manifests yet). Alternatively, because strips release singly on the site, the publisher may prefer one site-level credits strip. |
| **Division Threshold** | **Stack Civic Registry: Provenance Attestation.** A registry form that records how the work was made, in the series' own classification language. Tone caution: the series treats classification as a political pressure, so the form is played straight and dry, never as an endorsement. The status block comes from the issue's incident file. The stamp reads FILE REMAINS OPEN. | Before `DT_E00n_TEASER`. | Insert into `pages_e0n_compiled.json`. The pattern `^DT_E00n_` already admits it. Manifest insert. |
| **Stardust Station** | **StarTrust Form 8C-CR: Production Credit Disclosure.** The newest notice on the over-signed break-room board (the Issue 1 teaser joke), with inspection-style MET / NOT MET results from the issue. Full sample in section 5. | Before `SDS_S1E0n_TEASER`. | Insert as the first entry of `stardust-station/editorial/pages_e0n_teaser.json`. The pattern already admits it, so no `shows.json` change. Manifest insert. |
| **Backyard Rockets** | **Launch-Shop flight card.** A clipped field mission card with a GO / NO-GO poll and a flight-log checklist drawn from the issue. Full sample in section 5. | Before `BR_S1E0n_EDITOR_CLOSE`. | Insert as the first entry of `backyard-rockets-s1/editorial_e0n_close.json`. The pattern already admits it. Manifest insert. |
| **Low Tide Signal** | **Harbor Authority tide card.** A laminated, rain-beaded tide table and runner's route card. The creative record is the "card issued by". The status block reads as tide and route notes from the chapter (route marked, edge reached, water returning). The next line reads NEXT LOW TIDE: CHAPTER n+1. | Before `LTS_C0n_EDITOR_NEXT` (and before `LTS_C07_EDITOR_CLOSE`). | Insert into the shared `low-tide-signal/pages_editorial_closers.json`, before each chapter's closer. The per-chapter patterns already admit it. Manifest insert. |

The two strongest concepts are Stardust Station and Backyard Rockets. Both turn an object the series already uses (the break-room notices with Form 8C; the authorization cards and go/no-go launch poll) into the page, in the same way that DTI paperwork works for Vikings. Division Threshold is the closest runner-up.

## 5. Full sample recipes

Both samples are written against each series' Issue 1 story, so the status items can be checked against scripts that exist. For later issues, change only the issue fields, the status block, the next-issue line and the page label. Both Issue 1s are released; whether to add pages to released issues is the publisher's call (section 7).

### 5a. Stardust Station: `SDS_S1E01_CREDITS`

- **File:** `data/shows/stardust-station/editorial/pages_e01_teaser.json`, as the first entry (before `SDS_S1E01_TEASER`).
- **Fields:** `unit` PAGE · `episode` S1E01 · `issue` 1 · `editorialRole` closing-editorial · `pageKind` closing-editorial · `setting` SDS_Break_Room · `region` SDS_Stardust_Station · `factions` [SDS_StarTrust] · `characters` [] · `status` draft
- **title:** Form 8C-CR — Production Credit Disclosure
- **summary:** Closing credits page as StarTrust paperwork: the newest notice on the over-signed break-room board discloses who made the issue and records the inspection outcome in corporate MET / NOT MET language.
- **settingText:** A single crisp StarTrust Extractives form pinned squarely to the shared break-room corkboard after a shift, filling nearly the whole page: polished blue-white corporate header band, clean ruled fields, small sans-serif labels and monospaced entries. Around its edges, slivers of older blank notices, tape and a pushpin or two show that the board was already full. Bright maintained workplace light; no characters.
- **panelPlan:**
  1. SINGLE FULL-PAGE DOCUMENT. The form is the page. Header block at top; publication and operating-status fields; CREDIT OF RECORD box at upper left; FILED INCIDENT PHOTO inset at upper right reproducing the PUBLISHER-SELECTED PANEL from Issue 1 unchanged; INSPECTION OUTCOME block midpage with checkbox marks exactly as supplied; NEXT REVIEW and EMPLOYEE FEEDBACK boxes below; a tilted blue POSTED stamp; rights footer as fine print at the bottom; form code bottom right.
  2. LETTERING LAYOUT. Every CAPTION line is exact form typography in its own field, not speech balloons. No other readable text, logos or signage.
- **dialogueInline** (`speaker: CAPTION`, in order):

```text
STARTRUST EXTRACTIVES
STARDUST STATION — BRANCH NOTICE
FORM 8C-CR: PRODUCTION CREDIT DISCLOSURE
POST IN A VISIBLE LOCATION
PUBLICATION
STARDUST STATION - ISSUE #1
OPERATING STATUS
ACTIVE
CREDIT OF RECORD
ORIGINAL CONCEPTION, WRITING, PLANNING,
LAYOUT, ART DIRECTION, LETTERING AND EXECUTION
J. HINES
STAR SPLITTER VISIONS
Various tools were used in the development of this work, including large language models and generative art, coordinated through in-house software developed by Star Splitter Visions.
HUMAN DIRECTED. AI ASSISTED.
MADE WITH INTENTION AND CARE.
FILED INCIDENT PHOTO
INSPECTION OUTCOME
☐ PRESENTATION READINESS: NOT MET
☑ ADAPTIVE RESPONSE: MET
☑ USEFUL-BYPRODUCT REPORTING: MET
☐ STORY CONCLUDED: NOT MET
NEXT REVIEW
LOOK FOR ISSUE #2.
THIS NOTICE REMAINS POSTED.
EMPLOYEE FEEDBACK
STARSPLITTERRECORDS@
OUTLOOK.COM
POSTED
ALL RIGHTS RESERVED (C) 2026 STAR SPLITTER VISIONS
THIS IS AN INDEPENDENT COMIC. ANY SIMILARITY TO REAL PERSONS, LIVING OR DEAD, OR TO ACTUAL EVENTS, IS PURELY COINCIDENTAL.
NOBODY REMEMBERS AUTHORIZING THIS NOTICE.
FORM 8C-CR / PAGE CR-01
```

- **directionInline:** (1) This is deliberate closing credits collateral rendered as a StarTrust document, an explicit exception to the series' "no dossier" editorial rule for this unit only. Keep Stardust Station's bright, polished workplace look and dry comedy; nothing damaged or menacing. (2) Letter every CAPTION line exactly once, in its field, with exact wording, punctuation and line breaks; render checkbox states exactly as supplied. If long copy cannot render reliably, keep the artwork and correct the lettering separately rather than shortening it. (3) The inset reproduces the PUBLISHER-SELECTED PANEL unchanged.
- **Story basis:** the inspector fails presentation readiness, passes adaptive response and useful-byproduct reporting, and leaves operating status active (P21). The form itself is Form 8C territory (P09). The final small line nods to the Issue 1 teaser ("Nobody remembers authorizing any of it.").

### 5b. Backyard Rockets: `BR_S1E01_CREDITS`

- **File:** `data/shows/backyard-rockets-s1/editorial_e01_close.json`, as the first entry (before `BR_S1E01_EDITOR_CLOSE`).
- **Fields:** `episode` S1E01 · `issue` 1 · `pageRole` editorial-credits · `pageKind` closing-editorial · `region` BR_Mojave · `setting` BR_Launch_Shop_Tanker_Workshop · `factions` [BR_Salvagers] · `status` draft
- **title:** Flight Card — The Oxidizer Gap
- **summary:** Closing credits page as a Launch-Shop flight card: the crew's clipped mission card records who made the issue, the go/no-go poll and what the one launch did and did not accomplish.
- **panelPlan** (string list, matching this series' editorial units):
  1. Full-page document composition with no panel grid. A single sun-faded Launch-Shop flight card on a clipboard, lying on the tanker workbench in hard morning light. Retro-aerospace card stock: stenciled header, ruled boxes, grease-pencil check marks, a punched corner tag. A torque wrench and a coil of copper sit just at the edges as scale. No crew faces.
  2. Layout: header across the top; MISSION and VEHICLE fields; CREW OF RECORD box at left; GO / NO-GO POLL beside it; FLIGHT LOG checklist midpage with marks exactly as supplied; NEXT WINDOW and GROUND COMMS boxes below; a tilted red stencil stamp; rights footer as fine print along the bottom edge; card number bottom right.
  3. Every CAPTION line is exact card lettering in its own field. No other readable text, serials, logos or interface gibberish.
- **dialogueInline** (`speaker: CAPTION`, in order):

```text
LAUNCH-SHOP
FLIGHT CARD
MISSION
BACKYARD ROCKETS - ISSUE #1
THE OXIDIZER GAP
CREW OF RECORD
ORIGINAL CONCEPTION, WRITING, PLANNING,
LAYOUT, ART DIRECTION, LETTERING AND EXECUTION
J. HINES
STAR SPLITTER VISIONS
Various tools were used in the development of this work, including large language models and generative art, coordinated through in-house software developed by Star Splitter Visions.
HUMAN DIRECTED. AI ASSISTED.
MADE WITH INTENTION AND CARE.
GO / NO-GO POLL
FEED: GO
GUIDANCE: GO
LOCAL KEY: GO
FLIGHT LOG
☑ PURIFIER AUTHENTICATED (11 MIN)
☑ PUMP CONTROL LEFT UNTOUCHED
☐ STATIC FIRE COMPLETED
☐ REQUEST QUEUE CLEARED
NEXT WINDOW
LOOK FOR ISSUE #2.
GROUND COMMS
STARSPLITTERRECORDS@
OUTLOOK.COM
RETRY AUTHORIZED
ALL RIGHTS RESERVED (C) 2026 STAR SPLITTER VISIONS
THIS IS AN INDEPENDENT COMIC. ANY SIMILARITY TO REAL PERSONS, LIVING OR DEAD, OR TO ACTUAL EVENTS, IS PURELY COINCIDENTAL.
CARD CR-01
```

- **directionInline:** This is a non-diegetic closing credits page rendered as an explicitly scripted flight-card document (the generation line's "unless explicitly scripted" exception). Preserve exact CAPTION wording, punctuation, line breaks and check marks. Keep released Issues 1–2 visual canon for Launch-Shop materials. Do not depict or name any Issue 2 solution.
- **Story basis:** Milo reads feed, guidance and the locally issued Esperanza key at the final go (P16). The relay authenticates the purifier for eleven minutes (P19). Esperanza withheld pump-control authority (P10). The static fire was aborted (P12) and the retry flew (P18). Requests are multiplying at the close (P20, EDITOR_CLOSE).

## 6. Structural changes, all series

1. **No assembler or schema change.** Every unit uses fields the assembler already reads.
2. **Include patterns** change only where the current pattern would drop the new ID: Vikings (`^VIK_S1E0n_(?:P\d+|CR\d+)$`) and Forces of Darkness (`^FOD_V0n_(?:S|CREDITS$)`). The Rex Fleet and Rex Fleet Full Performance shows need one new `includeIds` overlay entry per issue. Azure Reach needs one new overlay file and entry per show, because its outro is encoded.
3. **Book manifests:** every curated issue that gains a page needs its ID inserted in `production/book-manifests.json`, immediately before the teaser or closing splash. Then run `node tools/audit_portfolio_books.cjs --write` to regenerate `production/issue-structure.json`. The audit blocks any issue whose source and manifest disagree, so the two must land in the same change.
4. **Roles:** with `pageKind: closing-editorial`, the page gets the existing closing-editorial role. Optional, for DEV: a distinct `credits` role in `roleOf()` (for `_CREDITS$`, `_CR\d+$` or `pageKind: credits`). That would let dashboards and exports label the page and avoid two closing-editorial units in Rex Fleet issues. It is not required for books to build.
5. **Format notes:** Forces of Darkness "exactly 25" strip counts and any `formatNote` page counts would need wording updates.
6. **Downstream:** each page needs an IMG draft and publisher approval, and WEB adds it at its book position in each release.

## 7. Decisions needed from the publisher

1. Vikings Issue 2: the inset panel, the checkbox items, and CR-02 versus CR-2 (section 3).
2. Approve, revise or reject each series concept (section 4) and the two samples (section 5).
3. **Released issues:** should credits pages be added to already-released issues (Rex Fleet I1, Azure Reach I1, Stardust Station I1, Backyard Rockets I1–I2), or start with the next unreleased issue of each series? Adding a page to a released issue changes released canon and its PDF, so that is your call. The default in this proposal is the next unreleased issue onward: Rex Fleet I2, Vikings I2, and each series' first unreleased issue.
4. Forces of Darkness: a credits strip per 25-strip issue, or one site-level credits strip?

Route after approval: WR compiles the approved units and the structural changes in one change per series; IMG produces the pages; the publisher approves them; WEB places them in releases.
