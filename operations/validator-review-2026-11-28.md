# Validator review, 2026-11-28 (OPS-0022)

Proposal for publisher approval. Nothing has been removed yet.

## Evidence

- **RexPrompt:** 48 workflows. 18,933 recorded runs in total. In the last 500 runs (16–28 November), each approved-draft commit to `main` started about 16 workflows, roughly 30 runner-minutes per draft.
- **Eight RexPrompt workflows failed on every run on `main`.** A permanently red check is ignored, so it protects nothing. Why each failed:

| Workflow | Cause | Real defect? |
|---|---|---|
| refresh-production-dashboard | Cover-order assertion blocked the refresh (fixed in #393) | No |
| validate-img-readback | Two approved drafts are truncated PNGs | **Yes** (OPS-0025) |
| validate-production-dashboard | Asserts live production numbers, e.g. "Low Tide has no approved drafts" | No |
| validate-portfolio-regression | Every new approval needs a manual "byte-lock" baseline update that nobody runs | No (the idea is sound; the manual step is not) |
| validate-book-export | Cover assertion (passes since #393) | No |
| validate-low-tide-img-normalization | One-off guard; its ID pattern rejects legitimate cover and editorial approvals | No |
| validate-issue-mastering | Treats unfinished books (e.g. Azure Reach I2 without a cover) as errors | No |
| validate-prompt-assembly | One of 32 tests asserts a stale configuration count ("23"; now 15) | No |

Of the failing checks, only the image readback found a real problem. Header-only integrity scans had reported zero issues.

- **StarSplitterVisions:** 11 workflows. 300 runs over six weeks, 168 of them from the 15-minute Records publisher. No workflow fails persistently.

## Principle

Automation that produces something (refreshed inventories, PDFs, published records) stays. A check runs automatically only if it protects something that would otherwise break silently: approved image bytes, the assembler's output, site builds. Per-series rollout guards, live-number assertions and duplicated audits are retired. The weekly audit reports production state instead.

Tools stay in `tools/` and `scripts/`. Only the workflows that run them automatically are removed, so any audit can still be run by hand.

## RexPrompt: 48 → 8

### Keep, automatic (5)
- **refresh-production-dashboard:** regenerates the derived inventories.
- **build-review-pdfs:** builds review PDFs.
- **security-production-integrity:** browser JavaScript syntax and production data loading.
- **validate-img-readback:** decodes every approved image in full. It stays red until OPS-0025 recovers the two truncated drafts.
- **validate-prompt-assembly, slimmed** to the core assembler tests: `test_prompt_assembly.cjs` (no dropped dialogue or panel instructions), `validate_canonical_source_integrity.cjs` and the series loader check. The per-series layout, density and sanitation tests are dropped.

### Keep, manual only (3)
- **img-binary-readback:** the documented route to inspect approved image pixels (33 references in the skills).
- **img-issue-readback:** whole-issue readback. Its pull-request trigger is removed.
- **validate-issue-mastering-process:** produces mastering-session outputs for QA (OPS-0007). It becomes manual only.

### Rework (1, follows separately)
- **validate-portfolio-regression → approved-bytes lock.** New approvals are added to the baseline automatically. The check fails only if an already-approved file changes or disappears. Uses the SHA-256 baselines from `tools/qa_technical_checks.py`.

### Retire (39)
- **Dead:** they trigger only on pushes to branches that no longer exist. audit-recipe-ingredient-suppression, audit-recipe-storytelling-coverage, normalize-vikings-visual-recipes, run-sanitize-echoes.
- **One-off manual jobs:** img-readback-stardust-p04, img-vikings-continuity-package.
- **Always failing for non-defects:** validate-production-dashboard, validate-low-tide-img-normalization, validate-issue-mastering, verify-live-production-dashboard.
- **Per-series rollout guards** that pin page counts and layouts: validate-azure-reach, validate-backyard-rockets, validate-division-threshold, validate-echoes, validate-rex-fleet, validate-rex-fleet-academy-between-beacons, validate-shattering, validate-slip-knife, validate-stardust-station, validate-vikings-2026, validate-vikings-i02-dialogue, validate-reconciled-recipe-scopes.
- **Audits duplicated by the refresh or the weekly audit:** audit-all-series-production, audit-c3-canonical-sources, audit-c3-source-alignment, audit-chef-delivery-export, audit-git-branch-contributions, audit-production-assets, export-cross-series-quality-register, portfolio-book-audit, survey-assembler-readability, validate-asset-recovery, validate-book-export, validate-complete-book-builder, validate-mastering-workbench, validate-production-image-qc, validate-shared-skills.
- **Duplicate:** validate-visual-state runs the same script as a step in security-production-integrity.
- **Folded into the slimmed assembler workflow:** validate-series-loaders.

Expected effect: about 4 automatic runs per approved draft instead of about 16, roughly 75% less runner time, and no permanently red checks once OPS-0025 is resolved.

## StarSplitterVisions: 11 → 4

### Keep, automatic (3)
- **publish-scheduled-records:** publishes scheduled Records content every 15 minutes.
- **validate:** Visions lint, data and route checks, plus the build.
- **validate-records:** Records content check and build.

### Keep, manual (1)
- **deep-release-audit:** release audit and build. The published-JPEG decode and page-geometry audits move into it as steps.

### Retire (7)
- **Merged into deep-release-audit:** audit-published-jpegs, audit-published-page-geometry, audit-published-releases (deep-release-audit already runs it).
- **Covered by `npm run check`:** validate-spa-routes.
- **One-off reader recovery:** strict-reader-recovery-audit, prepare-reader-recovery-pr.
- **prune-merged-branches:** its one-time branch list is done. Future merges are handled by "Automatically delete head branches"; retire it once that setting is on in Visions.
