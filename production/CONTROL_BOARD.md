# Visions Production Control Board

Snapshot: 2026-11-28

This file is an operational snapshot, not a new creative authority.

**Generated from:** `production/drafts/manifest.json` and `data/shows.json` at RexPrompt `e16c703`, via `node tools/audit_all_series_production.cjs` (which now expands nested issues). Released state was read from StarSplitterVisions `main` at `b35d7d8`, from the page folders under `sites/visions/public/images/pages/`, the PDFs under `public/issues/` and `src/content/series/*.json`.

**Boundary:** Approved-draft counts come from the manifest only. They are not a measure of IMG artwork that exists elsewhere, visual continuity, lettering quality, mastering or print readiness. No pixels were inspected for this snapshot.

## Authority

- **Released canon:** `starsplitterrecords/StarSplitterVisions` `main`
- **Current production recipes and writing packages:** `starsplitterrecords/RexPrompt` `main`
- **Approved unpublished production images:** `production/drafts/manifest.json`
- **Curated visual references:** `production/references/` and `production/visual-sources.json`

State terms:

- **Released** means canonical material exists in StarSplitterVisions.
- **Compiled** means RexPrompt can load the material as a current production package.
- **Scripted** means developed writing exists but still requires production review and/or RexPrompt compilation.
- **Approved draft** means an unpublished image is durably registered in `production/drafts/manifest.json`.

## Portfolio totals

- **Approved-draft records:** 289, all with status `approved-production-draft`. Every referenced image file exists in the repository.
- **Matched to recipes:** 289 of 289, including the 22 Forces of Darkness, LLC. strips registered as nested issues.
- **Registered:** 118 show entries (125 issue configurations once nested issues are expanded) across 26 series, 3,534 recipe units in total. Some units are counted twice where a season configuration and its per-issue configurations overlap; Backyard Rockets is the main case.
- **Keeper references:** 44 reference records.

## Series board

The approved-draft column is counted against each issue's complete-book manifest (`production/book-manifests.json`), which includes covers and editorial pages. The frontier is the first unit in the issue's reading order with no approved draft.

| Series | Released on Visions `main` | Registered in RexPrompt | Approved drafts | Production frontier / gaps |
|---|---|---|---|---|
| **Azure Reach** | Issue 1: 22 reader pages + PDF. | 6 issues, 150 units. | I1: 25/25. I2: 11/25 (P01–P11). | I1 is complete and released. I2 frontier: `AZR_S1E02_P12`. Missing from I2: P12–P22, cover, intro editorial, teaser. |
| **Backyard Rockets** | Issues 1–2: 21 and 47 reader pages + PDFs (the 48-page combined edition). | Season config plus Issues 1–8. | None. | Frontier `BR_S1E03_PS_A01_SC01`; this was not changed by the manifest. |
| **Division Threshold** | Coming-soon entry only. | 8 issues, 232 units. | I1: 28/29 (cover, four prologue pages, intro, P01–P22). | I1 is missing only `DT_E001_TEASER`. Next: decide whether the teaser is required, then prepare the I1 release. |
| **Echoes of a Forgotten War** | Not on Visions. | 8 issues, 306 units (12-page story runs plus covers and editorial). | Covers for I1–I3 and I5–I8; I1 opening editorial. | Story frontier: `EFW_S1E01_S01`. No I4 cover is approved yet. No story page is approved in any issue. |
| **Forces of Darkness, LLC.** | Not on Visions. | 8 volumes, 200 strips (25 each). | V01: 13/25. V02: 9/25 (S01–S09). | V01 has gaps: S02–S07, S10–S11, S13, S19, S24–S25 are not approved, so V01 is noncontiguous. V02 frontier: `FOD_V02_S10`. S24 was revised on 2026-11-16 and has no approved draft. |
| **Low Tide Signal** | Coming-soon entry only. | 7 chapters, 199 units. | C1: 4/27 (cover, opening editorial, P02, P03). | Frontier: `LTS_C01_P01`, which comes before the approved P02–P03. No Keeper references exist for this series, so the earlier core-cast reference gate still applies. |
| **Rex Fleet** | Issue 1: 22 reader pages + PDF. | 12 issues, 314 units. | I1: 22/22. I2: 24/24. I3: 30/35. | I2 is complete and unreleased, so it is the next release candidate. I3 frontier: `RF_I03_P28`. Missing from I3: P28–P30 and two closing editorial pages. |
| **Rex Fleet — Full Performance** | Not on Visions. | 12 issues, 437 units. | I1: 22/54. | Frontier: `RFFP_I01_P016`. Missing from I1: P016–P044, cover, cast page, closing editorial. |
| **Shattering** | Not on Visions. | 6 issues, 150 units. | I1: 24/25. | I1 is missing only `SHAT_I01_COVER`. No Keeper references are registered, even though I1 pages are approved. |
| **Stardust Station** | Issue 1: 22 reader pages + PDF. | 10 issues, 249 units. | I2: 4/25 (P02–P04, P06). | Frontier: `SDS_S1E02_P01`, which comes before the approved pages. I2 is also missing P05 and P07–P22, the cover, editorial and teaser. |
| **Sunforge Outlaw** | Coming-soon entry only. | 12 issues, 296 units. | I1: 21/25. I2: 1/23 (P02). | I1 frontier: `SUN_S1E01_P21`. Missing from I1: P21–P22, editorial, teaser. I2 has only P02 approved. |
| **Vikings 2026** | Issue 1: 26 reader pages + PDF. | 12 issues, 296 units. | I1: 18/18. I2: 23/23. I3: 2/21 (P01, P03). | I2 is complete and unreleased, so it is a release candidate. I3 frontier: `VIK_S1E03_P02`. |
| **Sun Comes Through — The Musical** | Not on Visions. | 16 scene units across 8 movements. | None. | Still in development; not a page-compiled comic package. |
| **Rex Fleet Academy and spinoff titles** (Anomalies, Between Beacons, Core Worlds, Doctrine of Many Crowns, Navigating Mirrorfold, Physics Lattice, Reach & Resolve, Aegis Vigil, Crimson Warden, Ghostwind Arrow, Glass Horizon, Slip Knife, Stormwell Archive) | Not on Visions. | One issue each, 23–29 units. | None. | No approved drafts. |

## Cross-project findings

1. **Approved production now covers 11 series, up from Azure Reach Issue 2 alone in the 2026-09-18 snapshot.** Five issues are complete against their book manifests: Azure Reach I1, Rex Fleet I1 and I2, and Vikings I1 and I2.
2. **Two complete issues are approved but unreleased:** Rex Fleet I2 and Vikings I2. Division Threshold I1 and Shattering I1 are each one unit short. Release state lags production state.
3. **Several issues are noncontiguous:** Forces of Darkness V01, Low Tide C1 (P01 missing), Stardust I2 (P01 and P05 missing), Sunforge I2 (only P02) and Vikings I3 (P02 missing). An approved later page does not move the frontier past an earlier gap.
4. **Derived inventories were frozen from 2026-11-09 to 2026-11-28.** Every run of the refresh workflow failed on a cover-order check that Forces of Darkness, LLC. (a strip series without issue covers) could not pass. The refresh now regenerates without blocking on checks, and the audit tool counts nested-issue series.
5. **The audit tool flags 327 duplicate-registration warnings,** mostly Backyard Rockets recipes that appear in both the season configuration and a per-issue configuration. These are warnings, not errors.
6. **Shattering and Low Tide Signal have no registered Keeper references.** Shattering already has approved pages that could serve as references; Low Tide still lacks durable core-cast references.

## Immediate work queue

1. **Releases:** Prepare Rex Fleet I2 and Vikings I2 for publication, subject to mastering and the release skill's verification gates.
2. **Division Threshold I1 and Shattering I1:** Each needs one unit (`DT_E001_TEASER`, `SHAT_I01_COVER`). Decide whether it is required for release.
3. **Gaps:** Reconcile the noncontiguous issues listed in finding 3, either by recovering approved images or by producing the missing units in order.
4. **Validators:** Classify every workflow and test as keep, merge or retire, for publisher approval (OPS-0022).
5. **Carried forward from the 2026-09-18 board, not re-verified here:** Sunforge Outlaw Issues 13–16 and the final causal answer remain in development. Sun Comes Through stays in dramatic development.

## Production-frontier rule

Do not infer progress from old chats or generated images alone.

For each series, production should advance from:

**released Visions canon + approved RexPrompt drafts + current compiled recipe order**

A generated image that is not released or registered as an approved draft does not advance the durable production checkpoint.
