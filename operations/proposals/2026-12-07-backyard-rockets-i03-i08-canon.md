# Backyard Rockets Issues 3–8: continuity with released Issues 1–2 (WR proposal)

- **Status:** proposal for publisher approval. Nothing here is compiled as approved. The draft PR that carries this file applies the recommended edits. **Merging that PR approves this proposal.** To pick a different option on any question, comment on the PR instead of merging it.
- **Decision being carried out:** publisher, 2026-12-07, option (a): Issues 3–8 follow released canon (Issues 1–2), not the later R2 rebuild.
- **Released canon used:** the released pages as now written back into `BR_S1E01_R2_P01`–`P20` (RexPrompt #610) and `BR_S1E02_R2_P01`–`P24` (#611); records in `operations/writeback/2026-12-07/backyard-rockets-i01.md` and `-i02.md`. Checked against the released PDFs in StarSplitterVisions (`sites/visions/public/issues/backyard-rockets/`). The editorial pages are not part of the released edition.
- **Rebuild facts used for comparison:** the R2 recipes as they stood before #610 (`3c47147b~1`).
- **Read:** all 118 story and documentary pages of Issues 3–8 (summary, settingText, dialogue, panelPlan, pageLayout), the twelve Issue 3–8 editorial pages, the six Issue 3–8 cover recipes, and every shelf file (`characters.json`, `settings.json`, `factions.json`, `regions.json` and the empty legacy shelves).

## Summary

Issues 3–8 depend on the rebuild far less than feared. The rebuild of Issues 1–2 (commit `44258d31`, 2026-08-23, "preserve later-season continuity") was written after Issues 4–8 and shaped to lead into them. Issues 3–8 do not call back to any event that exists only in the rebuild, with one exception.

The three conflicts named in OPS-0117 do not appear anywhere in the Issue 3–8 recipes, editorials, covers or shelves:

| Named conflict | Rebuild (R2) fact | Released canon | Issues 3–8 |
|---|---|---|---|
| Coyote Wells operator | A gloved, faceless Coyote Wells operator speaks four lines in I2 (P07, P08, P22). | Coyote Wells is a community that "won't share its maintenance key" and gets a node that is "Read-only, like they asked" (I2 P07, P22). There is no operator character. | Coyote Wells is never mentioned. No operator from I2 returns. Rhonda (first seen in I4) is never tied to Coyote Wells. **No conflict.** |
| Alignment jig | Arvin leaves the precision alignment jig he built on the pad (I2 P21). | "Leave the drills; Lucia has the route." The crew packs blueprints and circuit boards (I2 P21). | The jig is never mentioned. **No conflict.** I3 A01_SC03 is anchored to the drills (fix I3-2, optional). |
| Northern relay held by Tethergrid | Cyrus orders custody of the northern ridge relay, and the crew withdraws (I2 P14–P15, P23). | Tethergrid technicians open the ridge relay and lift out its module; the NORTHERN PATH ends at a red X and traffic moves south (I2 P23). | The northern relay is never mentioned. I6's seized cabinet is a later, separate seizure. **No conflict.** Released canon also shows Tethergrid taking the ridge relay. |

I found one real dependency, a panel direction in I3 that assumes a rebuild-only launch handover. I also found one optional anchor, two watch items and one adjacent problem outside Issues 3–8. **No dialogue line in Issues 3–8 changes.** The story arc and every ending stay as written.

## Issue 3 — Public Sky

### I3-1 (required). `BR_S1E03_PS_A03_SC02`, panel 3: "the abort was his gift"

- **Conflict:** the panel has Milo remind Arvin "that the abort was his gift". That assumes the rebuild's Issue 1, where Arvin hands Milo the launch call ("Then we go when Milo says.", R2 P16) and Milo calls the abort ("Cut it.", R2 P12).
- **Released canon:** Arvin keeps the launch. He grips the ignition lever in I1 P16 and pulls it in I2 P20. No abort is handed to Milo. Milo is brought forward only in words: "The person nearest the failure. Today that is Milo." (I2 P21).
- **Also:** the panel describes an exchange that has no lettered lines. The page's only lines are Milo's checklist and Lucia's "Regret it later. Route opens in forty."
- **Fix (direction only; dialogue unchanged):**
  - panelPlan[2], before: `Small panel, CLOSE: Milo gives Arvin green and Arvin jokes about the authority, one eyebrow up; Milo reminds him that the abort was his gift, deadpan.`
  - panelPlan[2], after: `Small panel, CLOSE: Milo gives Arvin green; Arvin raises one eyebrow at taking the call from him, and Milo holds the look, deadpan.`
  - pageLayout.panels[2].placement, before: `Middle-right inset, close on the joke and the reply.`
  - pageLayout.panels[2].placement, after: `Middle-right inset, close on the raised eyebrow and Milo's deadpan look.`
- The summary already fits released canon ("visibly different from earlier launches") and is unchanged.

### I3-2 (recommended, optional). `BR_S1E03_PS_A01_SC03`, panel 4: what the crew abandoned

- **Not a conflict.** Cyrus studies hardware recovered from the crew's last site, beside "a heap of heavier metal they abandoned". Under the rebuild, a reader would have taken that heap to be the alignment jig.
- **Released canon:** the crew left the drills (I2 P21).
- **Fix (direction only):**
  - panelPlan[3], before: `EXTREME CLOSE: a gloved finger lifts the one expensive connector Launch-Shop preserved, clean and capped, beside a heap of heavier metal they abandoned. Cyrus notices it; the crew's next scarcity is right there.`
  - panelPlan[3], after: `EXTREME CLOSE: a gloved finger lifts the one expensive connector Launch-Shop preserved, clean and capped, beside the heavy drills they abandoned at the launch site. Cyrus notices it; the crew's next scarcity is right there.`

### Checked, no change

- **A01_SC05 and A02_SC02 (the Glass Basin invitation routed through a Tethergrid backbone node)** pay off a thread that exists only in released Issue 2: "That I think this route is being offered to us." (P03) and "Someone wants us to accept an easy answer." (P01). They fit released canon better than they fit the rebuild.
- **The consent thread** (A02_SC06, A03_SC01) rests on released I2, where communities set their own terms (P07, P22: "Read-only, like they asked.").
- **Cyrus** holds fire until debris clears Glass Basin (A02_SC03, A03_SC03). That matches released I1 P11 and I2 P14 ("Do not authorize a strike until we have the civilian radius.").
- **"New allocation rules"** (A01_SC05) follows the released I2 ending, "So tomorrow we need rules."
- **Watch item:** see Q1 for the Issue 2 orbital bridge.

## Issue 4 — The Trip Point

No conflicts. No changes.

- **Rhonda** is introduced here as a community water-systems operator. She is not the rebuild's Coyote Wells operator: no recipe links them, and the rebuild operator never had a name or face. Keep them separate. Tying Rhonda to Coyote Wells would break this issue's plot, because I4's damaged pump depends on a maintenance override that could defeat a shared limit, and released canon makes Coyote Wells read-only.
- **Arvin's master-access token** (A01_SC02) and the shared-limit and override problem contradict the rebuild ("No private keys, no master credential.", R2 I2 P18). They are consistent with released canon, which never makes that claim.
- **Cyrus** (A03_SC04: "Stop putting Arvin at the center of every model.") pays off released I2 P16, "For us to become legible." / "To himself."

## Issue 5 — Reserve Margin

No conflicts. No changes. Nothing in this issue refers to an Issue 1–2 event. The "unauthorized satellite icons" (DOC_TG05) and the closed relay corridor (A03_SC05) work with the released orbital bridge and with the I3/I4 launches.

## Issue 6 — Ground Loop

No conflicts. No changes.

- **Mechanical state flag** (A02_SC03): under the rebuild, Milo had already invented it at the Coyote Wells cabinet (R2 I2 P08), so I6 repeated it. Released canon has no flag, so I6 now introduces it properly.
- **Seized relay cabinet** (A03_SC05; editorial E06 close "Take a relay cabinet."): this is the second time Tethergrid takes a relay. The first is released I2 P23. It works as an escalation of Cyrus's released order "Remove one support and see who comes to rebuild it." (I2 P09). No change is needed.
- **Launch-Shop master-override module** (A03_SC04): same note as I4. It contradicts the rebuild but not released canon.

## Issue 7 — Ablative Armor

No conflicts. No changes. The "long-gap relay bridge payload" (A03_SC06) explains itself. The rebuild's ninety-three-kilometer gap is never cited.

## Issue 8 — The Sky-Piercer

No conflicts. No changes.

- **Bridge** (A01_SC05, A03_SC04, A03_SC05): Sky-Piercer is "the new bridge". That fits the released "ORBITAL BRIDGE" in I2 P22. A01_SC05 states the new bridge's purpose without relying on the rebuild's gap.
- **"Weapon" classification** (A01_SC04): Cyrus refuses the word. That matches released I2 P17: "without turning the payload into a weapon."
- **Account lockouts** (A02_SC05–A03_SC07): see Q2.

## Editorials and covers, Issues 3–8

No conflicts. No changes. E03 close "The satellite is gone." is covered by Q1.

## Adjacent finding outside Issues 3–8 (not in this PR)

The unreleased editorial pages of Issues 1–2, which are listed in the I1 and I2 book manifests, still carry rebuild-only facts:

- `BR_S1E02_EDITOR_OPEN`: "The relay that saved Esperanza can reach one more town before its orbit becomes useless." This conflicts with released I2 P10: "The homemade relay over Esperanza lasted eleven minutes." Also "One impossible night became seven requests before breakfast." That count comes from R2 I2 P01; released I2 P01 does not give one.
- `BR_S1E01_EDITOR_CLOSE`: "Launch-Shop has one surviving relay." and "By sunrise, seven communities have asked for help." Neither appears in released canon. The first is at odds with I2 P10.

See Q3.

## Publisher questions

**Q1. What became of the Issue 2 orbital bridge?** Released I2 ends with the bridge working (P22–P23). Issue 3 builds and loses its own Glass Basin payload ("Satellite's gone.", A03_SC05; "The satellite is gone.", E03 close) and never says what became of the bridge. A reader could take the lost satellite to be the bridge. This was equally true under the rebuild; it is not a rebuild dependency.
- (a) Leave it as written. Issue 3 shows the new payload being weighed, built and launched, so "the satellite" reads as that payload.
- (b) Add one direction-only clause to `BR_S1E03_PS_A03_SC05` panel 2, after "the orbital icon disappears from Milo's display": ", while the older bridge icon from the Esperanza handoff stays lit beside it". This commits the bridge to staying up until Cyrus closes the corridor in I5, which is consistent with I5 DOC_TG05, I5 A03_SC05 and I6 DOC_DL07.
- **Recommendation: (a).** It is the smallest change, and the draft PR does not apply (b).

**Q2. Cyrus and account lockouts.** In released I1 P06, Cyrus personally switches the Velez Community Well from AUTHORIZED to SUSPENDED after missed payments. In I8 he refuses a board order for "remote lockout of every nonpaying Tetherwell community" and signs "SEPARATE AUTHORITY REQUIRED FOR ACCOUNT LOCKOUTS" (A02_SC05, A02_SC06, A03_SC07). This is not a contradiction. It makes his I8 turn a reversal of something the reader saw him do.
- (a) Leave it as written; the turn reads on its own.
- (b) Add a direction-only callback to `BR_S1E08_A03_SC07` panel 2: among the account-status items he drags into the separate branch is the old VELEZ COMMUNITY WELL suspension record.
- **Recommendation: (a).** This is new writing rather than a continuity fix, and the draft PR does not apply (b).

**Q3. Issue 1–2 editorial pages.** Should WR draft a separate proposal that brings `BR_S1E01_EDITOR_CLOSE` and `BR_S1E02_EDITOR_OPEN` into line with released canon? Those captions are exact authored text, so any change needs your approval line by line.
- (a) Yes, as a separate proposal.
- (b) Leave them; they are unreleased and outside this decision.
- **Recommendation: (a).**

## What merging the draft PR does

It applies I3-1 and I3-2 to `data/shows/backyard-rockets-s1/encoded/scenes_e03_public_sky.json.gzb64`. That is three strings: two panelPlan entries and one pageLayout placement. No dialogue, summary, cast, setting or shelf changes. Q1 and Q2 stay at option (a), meaning no change. Q3 is answered (a), and WR follows up separately.

## Verification

- Assembled every Issue 3 unit (22: cover, editorials and 19 pages) before and after the edit with `tools/assemble_recipes.cjs`. Only `BR_S1E03_PS_A01_SC03` and `BR_S1E03_PS_A03_SC02` change, and only in the lines above. All other assembled text is byte-identical, so no source material was lost.
- `node tools/test_prompt_assembly.cjs`: PASS.
- `node tools/validate_canonical_source_integrity.cjs`: PASS.
- Encoding: base64 of gzip (mtime 0) of compact JSON (separators `,` and `:`, `ensure_ascii=False`), checked by decoding it again.
