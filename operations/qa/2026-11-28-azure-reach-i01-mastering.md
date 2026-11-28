# Azure Reach Issue 1 — mastering checks for first approved masters (QA)

- Book: `azure-reach::azure-reach-s1` ("Sea Turtle Thursdays"), 25 units, order from `production/book-manifests.json`.
- Master candidates in scope: the 22 interior pages `AZR_S1E01_P01`–`P22` (`node tools/master_status.cjs`: 22 master candidates; 3 cover/editorial units out of scope). `AZR_S1E01_COVER`, `_EDITOR_INTRO` and `_EDITOR_TEASER` follow their own standard (not yet defined) and were not assessed as masters.
- Source revision: `origin/main` at `7858fe8`. Drafts: `production/drafts/azure-reach/azure-reach-s1/azr_s1e01_pNN.png`.
- Recipes: assembled with the browser assembler in `index.html` (the `SHOW_MANIFEST` … `safeFilePart(` slice), run in Node with a file-backed `fetch` shim. `loadShow` was used for the `azure-reach-s1` entry in `data/shows.json`, including its six gzip-base64 scene overlays and `includeIdPattern ^AZR_S1E01_`. `assembleScene(scene, store, i, {includeManual:false})` was then called for each unit, the same call `buildIssueBundle` makes. All 25 units assembled. `tools/test_prompt_assembly.cjs` passes on this revision.
- Released canon compared: StarSplitterVisions `sites/visions/public/images/pages/azure-reach/issue-01/page-001…022.jpg` and the released PDF `sites/visions/public/issues/azure-reach/issue-01/azure-reach-issue-01-sea-turtle-thursdays.pdf` (23 pages). Visions checkout at `16c6770`; files were read only.
- Standards: `docs/standards/source/comic-issue-production-mastering.md` (eight gates), `docs/standards/source/comic-page-master-standard.md`, `docs/standards/source/comic-production-continuity.md` (Post-Generation Audit, Defect Classification), `production/approval-policy.json` → `masterPolicy`, `docs/issue-mastering-production.md`.
- QA recommends only. The publisher approves masters. No production data, images, master manifest or ledger entries were changed. COS's run instructions excluded ledger edits, so the `ops_ledger` start/review entries were not made.

## 1. Summary

**Recommended as approved masters: 0 of 22.** No candidate can truthfully carry technique `native`, and three pages also have story or lettering blockers.

1. **None of the 22 drafts is a native 2400 × 3840 render.** Each is a plain resampled enlargement, about 2.34× to 2.42×, of a roughly 1000 px-wide generator output. That output is the same art that was released on Visions. The evidence is in §3.5. `masterPolicy.techniqueRules`: "enhanced-derivative: enlarged or super-resolved; never labelled native." The mastering standard (§4) names this exact case: "If the image generator outputs only 992x1586 … it did not create a native 2400x3840 artwork master. Never rename, relabel, or conceal that limitation." Being on the master-candidate list only shows the pixel size is right. It does not show the page meets the master standard.
2. **P01–P10 have artificial letterbox bands.** The art area is 2400 × 3600 (2:3). Solid dark-navy bands about 130 px tall, RGB ≈ (25, 32, 45), were added above and below to reach 3840. The master standard says "Do not add artificial … margins", and the page was not normalized by genuine extension or recomposition.
3. **Blockers independent of technique:**
   - P11 is a truncated PNG (OPS-0025).
   - P18 repeats the P15 live-segment page instead of its scripted aftermath beat. This defect is in released canon as well.
   - P21 has speaker names printed inside every balloon, and one line carries the wrong speaker label.
4. **Lettering authority conflict.** The current assembled recipes no longer match the released lettering on most pages. Lines were rewritten, removed or added. Only P01, P06 and P12 match the current recipe word for word. The art is pixel-derived from the released pages (§3.6), so it matches released canon exactly. The publisher has to decide which text governs a master of an already-released issue (§4).

| Creative grade (art + story + lettering, independent of technique) | Count | Units |
|---|---|---|
| Blocker | 3 | P11, P18, P21 |
| Local defect | 13 | P02, P04, P05, P07, P08, P09, P10, P12, P13, P14, P16, P17, P19 |
| Acceptable variance | 5 | P01, P15, P20, P22, P03 (only if released lettering governs; blocker against the current recipe) |
| Pass | 1 | P06 |

Technical grade for all 22: **fails master standard as `native`.** All 22 are enlargements. P01–P10 also have artificial margins. P11 does not decode.

## 2. The eight gates for the issue

| Gate | Result | What was checked | Not checked / limitations |
|---|---|---|---|
| INVENTORY | Pass, with notes | All 25 manifest units exist in `production/drafts/manifest.json` as `approved-production-draft` and on disk, in book-manifest order. The 22 interior units map one to one to released `page-001…022.jpg`, confirmed by pixel correlation (§3.6). The released PDF has 23 pages: cover plus P01–P22. EDITOR_INTRO and EDITOR_TEASER are in the production book but not in the released PDF. | Out-of-scope units (cover, editorial) were not evaluated. |
| CONTINUITY | Fail | Every candidate was read at 1000 × 1600 against the assembled recipe, adjacent pages and released pages. See §3.3 and §5. | Keeper reference sheets were not consulted. Character identity was judged within the issue and against released canon only. |
| LETTERING | Fail | Every balloon on the 21 decodable pages was read against the assembled `[DIALOGUE]`, with 1:1 crops where text was in doubt (P09 badge, P10 balloon and carpet, P21 balloons). | There is no OCR in this environment, so reading was manual. P11 was checked only for the 44% that decodes. Correctness depends on which text governs (§4). |
| ARTWORK | Fail | Composition, panel geometry, edge safety, palette and fine detail at 1:1. Letterbox bands, enlargement softness and the style break between P10 and P11 were found. | Phone or calibrated-display proofing and print proofing were not done. |
| TECHNICAL | Fail for master | `tools/qa_technical_checks.py` decode, size, aspect, profile and SHA-256. A resampling residual test with a control, uniform-band detection and gutter-geometry comparison against released pages. | The embedded profile is `sRGB built-in` (588 bytes, two byte-variants). The sources were untagged JPEG/PNG-era generator output, so the sRGB tag is an assignment, not a documented conversion. Without source evidence this cannot be confirmed. |
| ASSEMBLY | Not performed | There are no approved masters to assemble. The released PDF was opened, its page boxes were listed (mixed 1200×1600, 1024×1536, 997×1577, 998×1576, 992×1586 pt) and it was rendered to a contact sheet. | No master PDF was built. |
| PROVENANCE | Partial | Draft SHA-256, dimensions and profile were recorded for every candidate (proposed-masters JSON). The released page each draft derives from was identified, with that page's SHA-256 prefix. | The tool and method that enlarged the drafts are not recorded anywhere in this repository. This QA shallow worktree has no draft history, and other checkouts were deliberately left alone. |
| PERSISTENCE | Not applicable | Nothing was registered. This report and the proposal JSON are committed on branch `qa/azure-i01-mastering-20261128`. | — |

## 3. Method and evidence

### 3.1 Technical checks
`python3 tools/qa_technical_checks.py azure-reach::azure-reach-s1 --json …/tech.json`:
- 24/25 decode; P11 fails with "image file is truncated".
- 21 decodable interior pages are 2400 × 3840, RGB, 5:8, embedded `sRGB built-in`, DPI tag 300.
- P11's header declares 2400 × 3840, but the file is 5,178,728 bytes. SHA-256 `d35b958d…889e4d`.

### 3.2 Recipe assembly
All 25 units were assembled (see header). The `[PANEL PLAN]`, `[DIALOGUE]` and `PAGE CONTINUITY` sections were used for fidelity checks.

### 3.3 Reading
- Each draft was downscaled to 1000 × 1600 and read in order, without the recipe first, then against the recipe.
- Adjacent pages and released pages were compared side by side (600 × 960 pairs).
- 1:1 crops were taken from the 2400 × 3840 originals for lettering and signage in doubt.

### 3.4 Letterbox detection
Rows and columns with per-row standard deviation below 3 were counted from each edge:
- P01–P10: 129–136 px uniform rows at top and bottom, RGB ≈ (21–30, 29–38, 42–50).
- P11–P22: a 7–53 px near-black outer frame on all sides. This frame is also in the released pages, so it is part of the original art design, not a mastering margin.

### 3.5 Native-detail test (resampling residual with control)
Each image was downscaled by factor f with Lanczos, scaled back up, and the RMS luma residual was measured over the central 80% × 90%.

| Measured | P01–P10 | P11–P22 |
|---|---|---|
| Draft residual at f = 2400 / released width (2.34–2.42) | 1.88–2.50 | 1.22–1.72 |
| Draft residual at f = 1.2 | 0.62–0.71 | 0.48–0.62 |
| Released JPG (genuine pixels) at f = 1.2 | 5.46–7.43 | 3.00–5.04 |
| Released JPG at f = 2.34 | 15.9–20.8 | 10.4–16.6 |
| **Control:** released page Lanczos-enlarged to 2400 px, same test | P01: 2.21 / 0.70 | P15: 1.46 / 0.55 |

The drafts match the plain-enlargement control almost exactly. They hold no image detail beyond what a ~1000 px-wide source contains. Visual confirmation is the P01 1:1 crop, which shows enlargement softness on lettering and architecture.

Conclusion: every candidate is an enlarged derivative. Under masterPolicy the truthful technique is `enhanced-derivative`, not `native`.

### 3.6 Derivation from released pages

| Pages | Released size | Correlation with draft | Geometry |
|---|---|---|---|
| P01–P10 | 1024 × 1536 | ≈ 0.88 when aligned | Released art = draft art area (full width, offset ≈ 130 px top). The art is the same; the difference is the added bands and enlargement. |
| P15, P16, P18, P20, P21, P22 | 992 × 1586 | 0.999 (mean absolute difference ≤ 1.1/255) | Uniform 2.419× enlargement. Same art. |
| P11–P14, P17, P19 | 997 × 1577 (P17: 998 × 1576) | 0.87–0.90 | Same art, identical tone (mean RGB within 1 level). Gutter positions show a non-uniform vertical scale of about 2.42–2.46 against 2.408 horizontal, roughly 0.5–1% anisotropy. This is a slight vertical stretch to reach 3840. It is not visible at reading size, but technically conflicts with "never stretch or squeeze". |

Conclusion: **every released Visions page was made from this draft's art.** The differences are enlargement, the letterbox bands (P01–P10) and slight vertical stretch (P11–P14, P17, P19). Lettering is identical to released.

## 4. Lettering authority conflict (publisher decision needed)

For most pages, the current assembled recipe (`data/shows/azure-reach-s1/encoded/pages_e01_*.json.gzb64`) is not the script the released lettering came from. Neither the RexPrompt nor the Visions repository holds the earlier script. The rendered lines (for example "That sentence is wearing a scarf indoors.", "Sea thurtle thurs--") appear nowhere in either repository.

Counts of current-recipe lines found exactly on the page:
- P01 10/10
- P02 11/11, +1 invented
- **P03 0/5** (whole page from a different script)
- P04 11/13
- P05 8/10 (1 missing, 1 rewritten), +3
- P06 13/13
- P07 16/16, +2
- P08 10/11, +6
- P09 15/15, +2
- P10 11/13 (one of the two is a typo)
- P11 5/7 in the decodable part
- P12 10/10
- P13 3/5, +8
- P14 2/4, +10
- P15 4/4, +5
- P16 8/9, +1
- P17 6/7, +5
- **P18 0/10** (wrong page)
- P19 8/10, +5
- P20 4/4, +4
- P21 6/9 text-exact, all with leaked labels
- P22 10/10, +4

The publisher must decide which text governs a master of an already-released issue:
- (a) Released lettering governs. A master must preserve what readers saw; the recipe is revised for future use. In that case P03 and the rewritten lines are acceptable, and only intrinsic lettering defects remain: the P10 typo, P21 labels, the P18 duplicate and garbled signage.
- (b) The current recipe governs. Most pages need lettering correction before mastering.

QA has graded intrinsic defects separately from divergences so either ruling can be applied.

## 5. Issue-level continuity notes

- **A. Fleur has two designs.**
  - P03–P09: long dark hair in a high ponytail, hoop earrings, blue tank-bodysuit with pink trim.
  - P10: the same face, but a crop top and dark jeans.
  - P11–P22 (and the P01 monitor insert): long loose wavy hair, zip-front blue and magenta bodysuit marked "EVENTS".
  - The first causal drift is P10 (costume), then P11 (hair and costume). Released canon contains both designs.
- **B. Pip's hair and polo vary.**
  - P01, P06, P09, P10: brown-auburn curls in a high ponytail with a blue scrunchie, light-blue polo, badge "PIP / GUEST RELATIONS".
  - P05: long loose bright-copper hair (outlier).
  - P11–P22: copper curls, teal polo (P19 polo reads "HOSPITALITY").
  - Recipe: "Pip is lighter blue/teal Guest Relations." Acceptable variance except P05.
- **C. Style break between P10 and P11.** P01–P10 use white gutters inside a navy page, with brighter and more saturated lighting. P11–P22 use black gutters and darker, more uniform blue rendering (luma standard deviation 65–74 against 44–59). Readers will notice it at the page turn. This is released canon; QA flags it for the publisher's grade intent and does not recommend a global normalization.
- **D. Stable across the issue:** Maya (dark curly updo, navy Brine Squad, badge "MAYA SERRANO / LIFE SUPPORT ENGINEER"), Sal, Julian, Kyler, Beatrice and the turtle-helmet kid (P12, P15, P17).

## 6. Per-candidate grades and notes

Severity: **B** = blocker, **L** = local defect, **V** = acceptable variance. "Tech" is the master technical gate.

Shared technical note: all 22 candidates are enlargements. P01–P10 also have letterbox bands. P11–P14, P17 and P19 have the slight vertical stretch from §3.6.

### P01 — V (Tech: fail — enlargement, letterbox)
- Reader test: clear arrival, banner gag, Pip working the crowd, radio exchange.
- Recipe: all 5 beats present.
- Lettering: 10/10 exact.
- **V**: the caption is set as `MAYA: "OUT FRONT, AZURE REACH LOOKS EFFORTLESS."` with a speaker label and quotes, where the recipe has caption attribution only.
- **V**: the banner reads "PRESENTED BY PELAGIC PURE WATER." with a trailing period.
- **V**: Fleur's monitor insert uses the P11+ Fleur design.

### P02 — L (Tech: fail)
- Reader test: clear. Ops room, schedule insert, Sal's entrance, turtles calm.
- **L — invented line**: Sal's "YES." after "Quiet window is real." (panel 3).
- **L — order and ownership**: "The turtles are fine." / "Turtles have boundaries." / "Humans remain the weak link." sit in the habitat-cam panel (panel 5) with tails toward unnamed seated operators, and the "Plush drop?" exchange follows in panel 6. The recipe order puts the plush exchange first.

### P03 — B against the current recipe / V if released lettering governs (Tech: fail)
- Reader test: clear. Julian stumbles on "Thursdays", Maya offers "Sea Turtle Tuesdays", the team adopts it.
- The core beat matches the recipe summary (Maya proposes Tuesday, the group sees the fit).
- None of the 5 recipe lines is present.
- Recipe panel plan items missing: the schedule-review opening, the title change and the team updating the schedule.
- Intrinsic lettering: "SEA THURTLE THURS--", "SEA TURTLE THURTHDAYS" and "THE WORDS ARE SUING YOU" read as deliberate gags. They cannot be verified without the source script.

### P04 — L (Tech: fail)
- Reader test: clear corridor debate.
- **L (divergence)**: Julian "We amplify the meaning, not the animals." replaces "We make the guest takeaway bigger without adding animal contact."
- **L (divergence)**: Sal "That sentence is wearing a scarf indoors." replaces "Whatever that means, keep people off the care path."
- The other 11 lines are exact.

### P05 — L (Tech: fail)
- Reader test: clear.
- **L — Pip design drift**: long loose copper hair (note B).
- Lettering:
  - Maya's "How early?" is missing.
  - "I cannot put 'less public, less moment' in front of the sponsor." is rendered as "That is not a sentence I can put on a sponsor placard."
  - "No." / "Also no later." / "Later." are not in the dialogue list but match the panel plan ("Maya kills it, and Beatrice says later").

### P06 — Pass (Tech: fail)
- Reader test: strong.
- All 6 beats present.
- Lettering 13/13 exact, with radio balloons distinguished.
- The certificate signage is legible and on-script.

### P07 — L (Tech: fail)
- Reader test: clear walk-and-talk.
- **L — invented lines**: two "YES." balloons from Sal (panel 1).
- The other 16 lines are exact. "They think we hate fun." is moved from panel 5 into panel 4, which is harmless.

### P08 — L (Tech: fail)
- Reader test: clear stage-move beat, with a "6 FEET" diagram.
- **L (divergence)**: Julian's opener is rendered as "Sea Turtle Thursdays is not just a program. It is a weekly invitation to slow down—".
- 6 additional lines: "Still hate it.", "Commit to the consonants.", "It blocks the door.", "Both statements are visually true.", "Good.", "See? One of us." / "Stop saying that."

### P09 — L (Tech: fail)
- Reader test: clear.
- Lettering 15/15 exact. "Yes." from off-panel matches the plan. "Love that." is additional.
- **L — signage**: Maya's badge in panel 6 is garbled, reading approximately "MULAN / LIFE SUPPORT SIGNEEER" (1:1 crop). Elsewhere it reads "MAYA".

### P10 — L (Tech: fail)
- Reader test: clear, with a good ensemble resolution.
- **L — lettering typo**: Julian's counteroffer reads "FLEUR **REFAAMES** THE SPACE" (1:1 crop). It should be "reframes".
- **L — duplicate character**: panel 2 shows Fleur twice, speaking in front and again behind between Beatrice and Kyler.
- **L — costume**: Fleur in crop top and jeans (note A).
- **L — signage**: the carpet reads "GZURE REACH".
- Divergence: Beatrice "Yes. Exactly. Choreography of care." replaces "The team protects care through choreography." "Yes." and "That's lovely." are additional.

### P11 — B (Tech: fail — truncated)
- Only about 44% of rows decode (panels 1–2). The rest is missing (OPS-0025).
- It cannot become a master. Recovery of the complete file, or a decision on a rebuild from the released 997 × 1577 page, is required. Recovering the file belongs to the image system or production lead, not QA.
- From the decodable part:
  - In-art unscripted header text "ISSUE 1 • PAGE 11".
  - Maya's and Pip's first lines diverge from the recipe.

### P12 — L (Tech: fail)
- Reader test: strong reset scene.
- Lettering 10/10 exact.
- **L — unscripted cast**: a Beatrice-model figure (platinum curls, blue suit) stands among the queue guests in panels 2 and 4. The recipe cast is Pip, Guest, Kid and VIP. In panel 4 the VIP line is tailed to the man at left, so it reads correctly, but Beatrice's presence in the public queue is unexplained.

### P13 — L (Tech: fail)
- Reader test: clear signage-reframe beat.
- 3/5 recipe lines.
  - "Move the sign off the staff door." is rendered as "It blocks the door."
  - "The staff door is clear." is absent.
  - 8 additional lines, for example "Respectful viewing. Quiet window sounds like a daycare ghost story."
- The staffer (glasses, light-blue polo) is a one-off. Fleur is the P11+ design.

### P14 — L (Tech: fail)
- Reader test: clear.
- **L — duplicate character**: Maya appears twice in the final panel (far left and far right).
- Divergence: 2/4 recipe lines. Pip "That sentence was grown in a lab." replaces the skincare line. "Sponsors understand it." is missing. About 10 additional lines.

### P15 — V (Tech: fail)
- Reader test: strong live segment.
- 4/4 recipe lines exact.
- 5 additional Maya/Sal asides.
- A silent Beatrice filming cameo is not in the recipe cast.

### P16 — L (Tech: fail)
- Reader test: the quiet window slows down as required.
- 8/9 lines.
- **L (divergence)**: Pip "That line is there because we respect you and also because bodies continue forward when excited." replaces "Please stay behind the rope; the walkway needs to stay clear."
- "Good." is additional.

### P17 — L (Tech: fail)
- Reader test: clear.
- 6/7 lines.
- Julian's "I'll ask the parent before sharing anything." is replaced by a "Clip that." / "Julian." / "With parent permission." / "And no weird caption." / "Define weird." / "JULIAN." run. The intent (parent permission) survives.

### P18 — B (Tech: fail)
- **B — wrong page**: the art is a near-duplicate of P15. It shows the same live segment with the same 9 balloons. Only panel 4b differs, with a blonde guest instead of Beatrice.
- The scripted aftermath is entirely absent: comment bubbles, the Father and Pip exchange, the VIP line, Beatrice, Julian, "The turtles did nothing.", "Do not discover animals resting."
- Released `page-018.jpg` and PDF page 19 have the same defect. It needs a page rebuild from the recipe; that is an image-system assignment.

### P19 — L (Tech: fail)
- Reader test: clear cupcake debrief.
- 8/10 lines.
- Sal's "It's a cupcake, Pip." is replaced by "No hesitation." / "Respect is not delay."
- Julian's "Care, not contact. Keep the door clear." is split into "Care, not contact." / "And?" / "Do not block the door." / "Good enough."
- "The name helped.", "Say 'our name.'" and "No." are additional.

### P20 — V (Tech: fail)
- Reader test: clear.
- 4/4 lines exact. The whisper balloon is correctly dotted.
- 4 additional lines ("The shift clarifies…", "That is usable.", "One of us.", "Never.").

### P21 — B (Tech: fail)
- **B — corrupted lettering**: every balloon carries a printed speaker label ("BEATRICE / CORPORATE SAW THE RECAP.", "SAL / WE HAD ONE DAY.", "SAL / I'M RESIGNING SPIRITUALLY.").
- **B — wrong speaker**: "THAT IS HOW MODELS BEGIN." is labelled and tailed BEATRICE. The recipe gives it to Maya.
- **L — duplicate character**: Beatrice appears twice in panel 2 and twice in panel 3b.
- Divergence:
  - "What are they proposing?" is rendered as "Expansion of what?"
  - "A recurring conservation-day program." is rendered as "The recurring conservation-day model."
  - The Saturday line is reworded.
  - Pip "What did they name the next one?" and Beatrice "I am only the messenger." are additional.
- This is a lettering repair, then a duplicate-figure local repair.

### P22 — V (Tech: fail)
- Reader test: strong sunset close.
- 10/10 lines exact, including the closing caption.
- "She absolutely could." and three "One of us." balloons are additional.
- Maya's badge text in panel 5 is soft and garbled at 1:1, which is incidental.

## 7. What would make masters possible (assignments for COS to route)

1. **Publisher decisions**:
   - (i) Accept `enhanced-derivative` masters for this issue under GENERATIVE_SR or plain enlargement, or require native re-renders.
   - (ii) Released lettering or the current recipe as lettering authority (§4).
   - (iii) Grade intent for the P10/P11 style break.
2. **Policy (COS or publisher)**: masterPolicy says an enhanced master "is a new file under production/masters/" and the draft is never overwritten. These drafts are already the enlarged files. Registering them in place as `enhanced-derivative` needs an explicit ruling.
3. **Image system**:
   - P01–P10: replace the letterbox bands with genuine extension or recomposition to 5:8.
   - P18: rebuild from the recipe.
   - P21: lettering repair, then duplicate-figure repair.
   - P10: "refaames" typo and duplicate Fleur.
   - P14: duplicate Maya.
   - P02, P07: invented lines (if the recipe governs).
   - P11: recover the full file or rebuild (OPS-0025).
4. **Recipe compilation**: if released lettering governs, back-port the released dialogue into the recipes so recipe and canon agree again.

## 8. Limitations

- Lettering was read by eye; no OCR was available. Small incidental signage was spot-checked, not read exhaustively.
- Fidelity was judged against the recipe as assembled at `7858fe8`. The script behind the released lettering is not in either repository.
- Character identity was judged within the issue and against released pages. Keeper reference images were not opened.
- The enlargement finding rests on the resampling-residual test with a control, the 2:3 art area and the released-page geometry. No original pre-enlargement files were located.
- The ICC tag is `sRGB built-in`, likely assigned by Pillow. Source colour space was not independently documented.
- No phone, calibrated-display or print proofing was done. No master PDF was assembled.
- P11 was evaluated only on its decodable top 44%.
