# Rex Fleet Issue 2: lettering write-back proposal

- **Book:** `rex-fleet::rex-fleet-i02`, 24 units
- **Role:** WR, under the publisher's Option B. This is a proposal only. Nothing has been compiled into recipes and no data, image or ledger files were edited.
- **Inputs:**
  - Recipes were assembled with `index.html`'s assembler against RexPrompt `origin/main` `4b087b0`. The output is byte-identical to the QA lane A recipes (built at `231283a`).
  - The approved images come from `production/drafts/manifest.json`. I read every unit from pixels in 992-px-wide halves, which is 1:1 for the 992×1586 pages and a downscaled copy for the larger units. I also took 1:1 crops of the disputed balloons.
  - QA report: `operations/qa/2026-11-28-rex-fleet-i02-evaluation.md`.
- **Machine-readable list:** `operations/writeback/2026-11-28/rex-fleet-i02.json`

## Key finding: the recipe was improved after the art, not the other way round

The publisher asked me to test whether the lettering carries improvements made at image-generation time. For this issue it does not. I fetched the recipe history through the GitHub API, since the local clones are shallow. Every text difference between the art and the recipe is one of two kinds:

1. **The art matches an older recipe, and the recipe was later revised on purpose.** The images were approved on 2026-10-11 between 17:41 and 19:06 UTC. The recipe in force then was `374a0e8` for pages and `9ebe495` for editorial. Three units were revised after approval:
   - **P14:** `763a8a7` (2026-10-11 23:44), "Align Rex Fleet Issue 2 command relief with Lieutenant Deka". This commit also renamed P18's "Relief Officer" to Deka.
   - **P03:** `3a2ce91` (2026-10-14), "Align Issue 2 Shard captain autonomy … Clear lingering command-hierarchy … contradictions".
   - **EDITOR_OPEN:** `3a2ce91` again, "Correct cross-issue recaps and fast-corridor context".

   In each case the old lettering contradicts the stated intent of the current recipe, so I classify all three as FIX-ART, not ADOPT.
2. **Lettering errors made at image time:** a corrupted word, a typo, a missing line, swapped order and wrong tails. None of these is a plausible writing improvement.

The only image-time departures that could be deliberate are both on the end-matter page. They copy the released Issue 1 end-page template, and I've left them as ASK because they are series trade-dress decisions.

## Summary counts

| Class | Count |
|---|---|
| ADOPT | 0 |
| FIX-ART | 38 |
| ASK | 2 |
| **Total** | **40** |

FIX-ART by type:

| Type | Count |
|---|---|
| Text | 8: EDITOR_OPEN ×2, P03 ×3, P05 ×1, P14 ×1, P18 ×1 |
| Wrong-issue cast page | 12 |
| Speaker or tail | 11 |
| Order | 5: P03, P04, P15 ×3 |
| Missing line | 1: P05 |
| Fabricated Issue 3 cover inset | 1 |

These units have no lettering differences:
- COVER, P01, P07, P08, P11, P12, P13, P16, P17, P19 and EDITOR_CLOSE: every line is exact, in order, with correct tails.
- P01 has character-model problems, and P11 and P12 have art problems (see QA), but none of them involves lettering.

**Not counted as differences:**
- The end matter typesets "ISSUE 3" and "COMING SOON" on one line as "ISSUE 3 · COMING SOON". Both recipe lines are there verbatim and in order.
- The end-matter masthead block ("STAR SPLITTER VISIONS", "REX FLEET", "THREE POWERS. ONE FRONTIER.", "ISSUE #2") is asked for in `panelPlan[0]`.

**Additions to the QA report:**
- **P05:** Naomi's line "Verge shuttle first. Fleet medics follow me, rifles down." is **missing** from the art. Only 10 of the 11 lines are lettered, though QA reported 11 in order.
- **P03:** Billie's "The cargo's still ours once Thunderbreak turns." is read **before** Abby's "Change course" when it should come after. It is also set in a different, bold sans typeface from every other balloon, which looks like a pasted patch.

## Per-unit tables

### RF_I02_EDITOR_OPEN

| # | Panel | Recipe (speaker: text) | Lettered (speaker: text) | Class | Reason |
|---|---|---|---|---|---|
| 1 | recap caption 3 | CAPTION: The reblazed Green Corridor made distant settlements close again. | CAPTION: The green corridor was supposed to be a humanitarian lane. | FIX-ART | Stale text from before `3a2ce91`. The recap was rewritten to match revised Issue 1. |
| 2 | recap caption 5 | CAPTION: Halev negotiated Verge control. Fleet agreed to patrol. | CAPTION: Halev opened it because every alternative was worse. | FIX-ART | Stale text. It drops the negotiated Verge control and Fleet patrol agreement that Issue 1 ends on. |

### RF_I02_CAST: wrong-issue page (the released Issue 1 cast page)

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 3 | header | DISPLAY: ISSUE 2 | ISSUE ONE · THE CAST | FIX-ART | Wrong-issue content. |
| 4 | section heads | FLEET / VERGE / SHARDS / INDEPENDENTS | THE FLEET / THE VERGE / THE SHARDS / INDEPENDENT | FIX-ART | These come with the Issue 1 page and are not an Issue 2 choice. |
| 5 | labels | Commodore Ella Venn; Admiral Cael Dominion; Captain Naomi Sol; Governor Chris Halev | ELLA VENN; CAEL DOMINION; NAOMI SOL; CHRIS HALEV | FIX-ART | The Issue 1 labels drop the required titles. |
| 6–9 | portraits | Admiral Janet Keating; Lieutenant Erin Deka; Dr. Richard Secundo; Paul Secundo | (absent) | FIX-ART | Missing Issue 2 cast. |
| 10–13 | portraits | (none) | COLIN RHYNE; RAID MASK; TRADE MASK; FEAR MASK | FIX-ART | Issue 1 cast with no Issue 2 counterpart. |
| 14 | Shards row | Abby, Tessa, Billie, Richard, Paul | ABBY, BILLIE, TESSA | FIX-ART | Issue 1 order. |

### RF_I02_P02

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 15 | row 1 | Richard: You're still short of air. | same text, tail to Shard Caregiver | FIX-ART | Wrong tail. |
| 16 | row 2 left | Richard: Bridge cameras clear? | same text, tail to Caregiver | FIX-ART | Wrong tail. |
| 17 | row 3 left | Paul: Every compartment. Nobody up there. | same text, in Richard's panel with tail to Richard | FIX-ART | Wrong owner. |
| 18 | row 3 right | Richard: Keep the ones you can use. | same text, in Paul's panel with tail to Paul | FIX-ART | Wrong owner. |

### RF_I02_P03

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 19 | row 1 | Abby: We agreed on cargo. The freighter and its passengers are off limits. | Abby: Cargo only. The freighter and its passengers are off limits. | FIX-ART | Pre-`3a2ce91` text. The revision recast Abby as a fellow captain. |
| 20 | row 3 right | Abby: Change course, Billie. That's not what we agreed. | Abby: Change course. This is not the raid I authorized. | FIX-ART | Gives Abby command authority, which the current [DIRECTION] rules out. P11's voluntary split depends on that. |
| 21 | row 4 inset | Abby: Billie, stop. I'm asking you. | Abby: Billie, stand down. | FIX-ART | An order, which contradicts "Abby cannot issue binding orders to Billie". |
| 22 | row 3 | Billie: The cargo's still ours once Thunderbreak turns. (after Abby's line) | Same text, read before Abby's line, in a different typeface | FIX-ART | Order reversed and font inconsistent. Fix in the same re-letter as #19–21. |

### RF_I02_P04

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 23 | row 1 | Dominion "Your assignment is the supply convoy…", then Venn "The freighter's transmitting…" | Venn's line is top left and read first | FIX-ART | Venn answers an order that has not yet been given. |

### RF_I02_P05

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 24 | row 4 | Venn: Officer, Sol leads passenger contact. You handle engineering support. | Venn: Officer, **go** leads passenger contact. … | FIX-ART | Corrupted word. The page's decision (who leads) is lost. |
| 25 | row 3 (expected) | Naomi: Verge shuttle first. Fleet medics follow me, rifles down. | (absent) | FIX-ART | Missing line, not in the QA report. It sets up the rifles-down boarding in the final panel. |
| 26 | row 2 right | Venn: Then give me a way in before the hold loses pressure. | same text, in Naomi's panel with tail to Naomi | FIX-ART | Wrong owner. |
| 27 | row 4 | Naomi: Your officer has never met the people behind that door. | same text, tail to the Fleet officer | FIX-ART | Naomi is on comms, so it needs an off-panel or radio tail. |

### RF_I02_P06

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 28 | row 2 right | Junior Rescuer: Then you're staying aboard. | same text, tail toward Naomi | FIX-ART | Wrong tail. |

### RF_I02_P09

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 29 | row 1 | Halev: That spine still has a chance. You know a way through. | same text, tail to Jex | FIX-ART | Wrong tail. |

### RF_I02_P10

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 30 | row 4 | Naomi: Then go around. | same text, tail to Venn | FIX-ART | Venn appears to answer herself. |
| 31 | row 5 | Naomi: You'll tear Gravefire apart. | same text, tail to Tess | FIX-ART | Wrong tail. |

### RF_I02_P14

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 32 | final panel | Dominion: Lieutenant Erin Deka will assume command of Thunderbreak once you're safely berthed. Until then, the ship remains your responsibility. | Dominion: Your replacement will be sent. You retain responsibility for your ship until relieved. | FIX-ART | This was the recipe at approval. `763a8a7` changed it deliberately about 6 hours later to set up Deka on P18. |
| 33 | row 1 | Dominion: Hold any Shard evacuees… | same text, two tails (Venn and Dominion) | FIX-ART | Keep only Dominion's tail. |

### RF_I02_P15

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 34 | rows 1–2 | Paul "These sensors still respond…", then Richard "The other plan separates care groups…" | Richard's line is read first | FIX-ART | Order. Paul's engineering answer belongs straight after Halev's question. |
| 35 | row 2 | Paul: We need a second watch on the crack and a clear route out. (8th, after "Record every room…") | Same text, 5th, tail to the ring engineer | FIX-ART | Moved ahead of Halev's decision, with the wrong tail. |
| 36 | row 3 | Halev "Then we use the inner rooms only.", then Wallace "The traders hold the leases…" | Wallace's line is read first | FIX-ART | Halev's "Then" now reads as giving in to the traders. |

### RF_I02_P18

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 37 | row 4 right | Abby: I'll tell my captains. Each one has to agree. | Abby: … Each one has to **agrere**. | FIX-ART | Typo, confirmed in a 1:1 crop. |

P18 also has a non-lettering note. Its art (approved 2026-10-11 18:37) was drawn when the speaker was "Relief Officer". `763a8a7` later renamed the speaker to Deka. The text is unchanged, but the publisher may want to confirm the drawn officer is acceptable as Deka.

### RF_I02_EDITOR_ENDMATTER

| # | Panel | Recipe | Lettered | Class | Reason |
|---|---|---|---|---|---|
| 38 | heading | CAPTION: FROM THE EDITOR | CAPTION: EDITOR'S LETTER | ASK | Matches the released Issue 1 end page (`RF_I01_EDITOR_CLOSE` uses "EDITOR'S LETTER"). The recipes for Issues 2–11 all use "FROM THE EDITOR". |
| 39 | next-issue rail | (none) | CAPTION: THREE POWERS. ONE FRONTIER. | ASK | The Issue 1 end page has this tagline in the same rail, but the Issue 2 `panelPlan[3]` forbids "extra slogans". |
| 40 | cover inset | Approved RF_I03_COVER reproduced faithfully | Fabricated Issue 3 cover with its own "REX FLEET" / "#3" lettering | FIX-ART | The recipe says "Never fabricate or redraw its cover". The approved asset is `production/drafts/rex-fleet/rex-fleet-i03/rf_i03_cover.png`. |

## Recipe edits for ADOPT items

**None.** No lettering difference in this issue qualifies as a deliberate image-time improvement. All recipe text is still correct.

For each FIX-ART text item, the JSON gives the recipe location (file, record ID, field) so the letterer can copy the exact recipe string. None of these fields should change. All Issue 2 data files involved are plain JSON, not gzip+base64:
- `data/shows/rex-fleet-s1/pages_i02.json`
- `data/shows/rex-fleet-s1/editorial_pages.json`

The two ASK items need a recipe edit only if the publisher chooses the art version.

**ASK 1, heading.** Edit `data/shows/rex-fleet-s1/editorial_pages.json`, record `RF_I02_EDITOR_ENDMATTER`, field `dialogueInline[0].text`: change `FROM THE EDITOR` to `EDITOR'S LETTER`. The publisher should also decide whether `RF_I03`–`RF_I11_EDITOR_ENDMATTER` `dialogueInline[0]` follow.

**ASK 2, tagline.** In the same record, `RF_I02_EDITOR_ENDMATTER`:
1. Insert `{"speaker":"CAPTION","text":"THREE POWERS. ONE FRONTIER."}` after `dialogueInline[8]` (the teaser line), before `COMING SOON`.
2. Amend `panelPlan[3]` so "Do not invent cover art, extra slogans…" allows the series tagline in the rail.

## ASK questions for the publisher

1. **End-matter heading.** Should Issue 2's editorial heading be "FROM THE EDITOR" (the recipe and the convention for Issues 2–11) or "EDITOR'S LETTER" (as lettered, matching the released Issue 1 end page)?
   - If "EDITOR'S LETTER", should Issues 3–11 change too, for consistency?
   - If "FROM THE EDITOR", the heading needs a lettering fix on the art.
2. **Tagline in the next-issue rail.** Should "THREE POWERS. ONE FRONTIER." stay under the Issue 3 teaser?
   - Issue 1's end page does this.
   - The Issue 2 recipe forbids extra slogans. Keeping it means a recipe change; dropping it means an art fix.

## Repair notes for the art system

These do not change any recipe. All re-lettering should use the recipe strings verbatim.

- **Lettering-only repairs:**
  - EDITOR_OPEN: #1–2
  - P02: #15–18
  - P03: #19–22, in one pass
  - P04: #23
  - P05: #24–27, including restoring the missing Naomi line
  - P06: #28
  - P09: #29
  - P10: #30–31
  - P14: #32–33
  - P15: #34–36, in one pass
  - P18: #37
- **Image-system work:** a new Issue 2 cast page (#3–14) and the approved Issue 3 cover inset (#40).
- **Checks after repair:**
  - **P14:** the new final line is longer, so check that it fits the existing balloon space.
  - **P03:** match all re-lettered balloons to the page's main lettering face.

## Limitations

- **Pixel reading:** I read the 2400×3840 units (P03, P09, P10, P11, end matter) from 992-px downscales, plus a 1:1 crop of P03 row 3. I relied on the QA report's 1:1 check of the end-matter body copy, which my downscaled read agrees with.
- **Tails:** I judged tails by eye. For P02, P06 and P14 row 1 my read agrees with QA's.
- **Recipe history:** history came from GitHub commit metadata and file contents at `374a0e8`, `763a8a7`, `3a2ce91`, `9b181d6` (pages) and `fc04b48`, `9f4e59d`, `9ebe495`, `3a2ce91`, `e0cf808` (editorial). The publisher approval behind the post-approval revisions is inferred from the commit messages and should be confirmed.
- **Ledger:** as instructed for this parallel lane, I made no ledger entries.
