# Image-system work orders — 2026-11-28

Prepared by PROD (Lane D of the publisher-approved parallel run). These orders list the next production units for each active series, in reading order. Each order has the assembled recipe, the approved drafts to use for continuity and the reference images to inspect. The image system can work from the orders without first working out what comes next.

**Sources:** RexPrompt `main` at `231283a`: `production/book-manifests.json`, `production/drafts/manifest.json`, `data/shows.json`, Keeper and reference packs. StarSplitterVisions `main` at `16c6770` is the released canon (read only). Frontiers come from `node tools/audit_all_series_production.cjs`. The frontier of an issue is the first unit in its reading order with no approved draft. An approved later page does not move the frontier past an earlier gap.

**Boundary:** these orders give no creative approval and do not change any recipe, production data, image or ledger entry. A generated image counts as production state only after the publisher approves it and it is registered in `production/drafts/manifest.json`.

## How the recipes were assembled

Every recipe in these files was produced by RexPrompt's own assembler. The block of `index.html` from `const SHOW_MANIFEST=` to `function safeFilePart(` (the same block `tools/test_prompt_assembly.cjs` uses) was run in Node with a file-backed `fetch`. Each issue was loaded with the real `loadShow` and the issue list was built with `expandIssues` and `canonicalIssueList`. Each unit was rendered with `assembleScene(scene, store, index, {includeManual:false})`, the same call the browser's issue export makes. `tools/test_prompt_assembly.cjs` passes on this tree. For every issue below, the compiled recipe order matches `production/book-manifests.json`. Forces of Darkness volumes have no book manifest, so the compiled strip order sets their sequence.

**Result:** 70 units ordered, 70 assembled. Every unit assembled without error.

## Output standard for the image system

- **Story pages, covers and editorial pages:** produce **2400×3840 px, 5:8 portrait, sRGB PNG** masters. Earlier drafts were often smaller, so do not match their size. The publisher has not yet set separate standards for covers and editorial pages (OPS-0028), so use the page master for now.
- **Forces of Darkness strips:** each strip recipe fixes its own geometry at **3600×1800 px (2:1)**, with a 300 px masthead and three 1200×1500 panels. Follow the recipe. The 5:8 page master does not apply. The strip standard is also part of OPS-0028.

## Index

| Series / issue | File | Units | Production order | Issue frontier now |
|---|---|---|---|---|
| Rex Fleet — Issue 3 | [rex-fleet-i03.md](rex-fleet-i03.md) | 5 | P28 → P29 → P30 → EDITOR_ENDMATTER → EDITOR_CLOSE | `RF_I03_P28` |
| Vikings 2026 — Issue 3 (Territory) | [vikings-2026-i03.md](vikings-2026-i03.md) | 19 | P02 → P04 → P05 → P06 → P07 → P08 → P09 → P10 → P11 → P12 → P13 → P14 → P15 → P16 → P17 → P18 → P19 → P20 → P21 | `VIK_S1E03_P02` |
| Azure Reach — Issue 2 | [azure-reach-i02.md](azure-reach-i02.md) | 14 | COVER → EDITOR_INTRO → P12 → P13 → P14 → P15 → P16 → P17 → P18 → P19 → P20 → P21 → P22 → EDITOR_TEASER | `AZR_S1E02_COVER` (see note 1) |
| Sunforge Outlaw — Issue 1 (Dust on the Lens) | [sunforge-outlaw-i01.md](sunforge-outlaw-i01.md) | 4 | EDITOR → P21 → P22 → TEASER | `SUN_S1E01_EDITOR` (see note 1) |
| The Forces of Darkness, LLC. — Volumes 1 and 2 | [forces-of-darkness-llc-v01-v02.md](forces-of-darkness-llc-v01-v02.md) | 28 | V01_S02 → V01_S03 → V01_S04 → V01_S05 → V01_S06 → V01_S07 → V01_S10 → V01_S11 → V01_S13 → V01_S19 → V01_S24 → V01_S25 → V02_S10 → V02_S11 → V02_S12 → V02_S13 → V02_S14 → V02_S15 → V02_S16 → V02_S17 → V02_S18 → V02_S19 → V02_S20 → V02_S21 → V02_S22 → V02_S23 → V02_S24 → V02_S25 | V01 `FOD_V01_S02`; V02 `FOD_V02_S10` |

Within each issue, work strictly in the order shown. Forces of Darkness V01 and V02 are separate issues with separate frontiers, so the two volumes can be worked in parallel.

## Blockers and open items

No unit is blocked by a missing recipe. Every unit assembled. The open items are:

1. **Frontier definition differs from the control board (for COS).** Under the board's own rule (first unit in reading order with no approved draft), the frontier of Azure Reach I2 is `AZR_S1E02_COVER` (unit 1), not P12. The frontier of Sunforge Outlaw I1 is `SUN_S1E01_EDITOR` (unit 2), not P21. The same applies to Rex Fleet — Full Performance I1 (`RFFP_I01_COVER`, not P016), Stardust Station I2 (`SDS_S1E02_COVER`, not P01) and Shattering I1 (`SHAT_I01_COVER`). These orders keep strict reading order: cover and editorial pages come first. COS or the publisher should confirm whether covers and editorial pages gate a frontier. If they do not, the story pages in these files can start without waiting for the cover and editorial pages.
2. **Size standards for covers, editorial pages and strips are not set (OPS-0028, publisher).** This does not block generation. Until the publisher decides, those units can only become approved drafts.
3. **First depictions with no approved reference.** Each of these units will set a character's identity, so the publisher should review it specifically: `@vik.Silas` (`VIK_S1E03_P04`, then P05, P10, P13, P14, P18), `@fod.lady.raindew` (`FOD_V01_S11`) and `@fod.fodder` (`FOD_V02_S11`). Vikings 2026 has no Keeper character sheets at all.
4. **`FOD_V01_S24`** was revised on 2026-11-16 and has never had an approved draft. Generate it only from the recipe in these orders.
5. **Cover trade-dress gate:** before generating `AZR_S1E02_COVER`, the image system must pixel-read `production/references/azure-reach/covers/issue-01-cover.jpg` (see `production/references/azure-reach/cover-production-normalization.json`).
6. **Forces of Darkness publication hold (OPS-0011)** remains in place. Generated strips are for internal production only.
7. **Keeper record `rex-fleet::character::a8939324-…`** had no name. Removed on 2026-12-23 (OPS-0216): the image was a byte-identical copy of `rex-fleet::setting::thunderbreak-bridge`, so use that record.

Suggested routing (not entered in the ledger; that is for COS): the board question in item 1 goes to COS, item 3 to the publisher for identity review once the drafts exist, and the work orders themselves to the image system as `img` assignments.

## Other series with a clear frontier (no full orders yet)

| Series / issue | Approved | Frontier (strict reading order) | Note |
|---|---|---|---|
| Division Threshold I1 | 28/29 | `DT_E001_TEASER` (last unit) | Publisher to decide whether the teaser is required for release. |
| Shattering I1 | 24/25 | `SHAT_I01_COVER` (unit 1) | No Keeper references are registered. The approved I1 pages are the only visual authority. |
| Rex Fleet I4 | 0/36 | `RF_I04_COVER` | Opens once Rex Fleet I3 is complete. |
| Rex Fleet — Full Performance I1 | 22/54 | `RFFP_I01_COVER` (unit 1); story frontier `RFFP_I01_P016` | P016–P044, cast page and closing editorial still missing. |
| Stardust Station I2 | 4/25 | `SDS_S1E02_COVER` (unit 1); story frontier `SDS_S1E02_P01` | P02–P04 and P06 are approved; P01 and P05 are gaps. |
| Sunforge Outlaw I2 | 1/23 | `SUN_S1E02_COVER` (unit 1); story frontier `SUN_S1E02_P01` | Only P02 is approved. |
| Low Tide C1 | 4/27 | `LT_C01_P01` (unit 3) | No Keeper references exist, so the core-cast reference gate still applies. |
| Echoes of a Forgotten War I1 | 2/24 | `EFW_S1E01_S01` | No story page is approved in any issue. The I4 cover is not approved. |
| Backyard Rockets | 0 drafts | `BR_S1E03_PS_A01_SC01` | Issues 1–2 are released on Visions and released canon counts toward the frontier, so it sits at Issue 3. The book manifests still report 0/23 for I1, because released pages are not registered as drafts. |
| Rex Fleet Academy and spinoff titles (13) | 0 | each `*_I01_COVER` | No approved drafts. |

Release candidates are not image work, so they are not ordered here: Rex Fleet I2 and Vikings 2026 I2 are complete and unreleased (OPS-0008).
