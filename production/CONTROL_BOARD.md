# Visions Production Control Board

Snapshot: 2027-01-02

This file is an operational snapshot, not a new creative authority. The weekly production audit writes it with `node tools/audit_all_series_production.cjs --board production/CONTROL_BOARD.md --visions <StarSplitterVisions checkout>`. Do not edit it by hand. Live state is on the production dashboard, and current work is in `operations/assignments.json`.

**Generated from:** RexPrompt `d3127353` and StarSplitterVisions `6628ab47`.

**Boundary:** Approved-draft counts come from the manifest only. They are not a measure of IMG artwork that exists elsewhere, visual continuity, lettering quality, mastering or print readiness. The file bytes are compared only to find duplicates.

## Authority

- **Released canon:** `starsplitterrecords/StarSplitterVisions` `main`
- **Current production recipes and writing packages:** `starsplitterrecords/RexPrompt` `main`
- **Approved unpublished production images:** `production/drafts/manifest.json`
- **Curated visual references:** `production/references/` and `production/visual-sources.json`

State terms:

- **Released** means canonical material exists in StarSplitterVisions.
- **Compiled** means RexPrompt can load the material as a current production package.
- **Approved draft** means an unpublished image is durably registered in `production/drafts/manifest.json`.
- **Fully covered** means every unit in the issue has an approved draft. It does not mean ready, mastered or released.
- **Ready** means fully covered with no open fix, redraw or decision in `production/drafts/superseded.json`. Lettering changed after approval is not checked here; `node tools/issue_readiness.cjs report --drift` checks it.
- **Mastered** means recorded in `production/masters/manifest.json`.

## Portfolio totals

- **Approved-draft records:** 949. Every referenced file exists.
- **Byte duplicates:** none.
- **Registered:** 118 show entries across 26 series, 3513 recipe units.
- **Keeper references:** 469 records.
- **Released-link records:** 153.
- **Audit errors:** none. **Warnings:** 327.
- **Mastered:** 0.

## Series board

| Series | Released on Visions `main` | Approved drafts | First missing page / gaps |
|---|---|---|---|
| **Azure Reach** | Coming-soon entry only. | I1: 25/25. I2: 25/25. | Next to start: I3. |
| **Backyard Rockets** | Issue 01: The Oxidizer Gap (20 reader pages + PDF). Issues 01–02: Combined Edition (47 reader pages + PDF). | I1: 23/23. I2: 27/27. I3: 7/22. | I3: `BR_S1E03_COVER`, 15 missing, 7 approved after it. Next to start: I4. |
| **Division Threshold** | Coming-soon entry only. | I1: 29/29. I2: 29/29. I3: 29/29. I4: 29/29. I5: 29/29. I6: 29/29. I7: 29/29. I8: 29/29. | None. |
| **Echoes of a Forgotten War** | Coming-soon entry only. | I1: 24/24. I2: 17/21. I3: 1/18. I4: 1/19. I5: 1/19. I6: 1/18. I7: 1/19. I8: 1/21. | I2: `EFW_S1E02_S07`, 4 missing, 7 approved after it. I3: `EFW_S1E03_EDITOR_OPEN`, 17 missing. I4: `EFW_S1E04_EDITOR_OPEN`, 18 missing. I5: `EFW_S1E05_EDITOR_OPEN`, 18 missing. I6: `EFW_S1E06_EDITOR_OPEN`, 17 missing. I7: `EFW_S1E07_EDITOR_OPEN`, 18 missing. I8: `EFW_S1E08_EDITOR_OPEN`, 20 missing. |
| **The Forces of Darkness, LLC.** | Strips 1–33. Scheduled through strip 100 (2027-03-10). | V1: 25/25. V2: 25/25. V3: 25/25. V4: 25/25. | None. |
| **Low Tide** | Coming-soon entry only. | C1: 27/27. C2: 29/29. | Next to start: C3. |
| **Rex Fleet** | Issue 01: Green Corridor (22 reader pages + PDF). | I1: 22/22. I2: 24/24. I3: 12/35. I4: 36/36. I5: 26/26. I6: 10/21. | I3: `RF_I03_CAST`, 23 missing, 10 approved after it. I6: `RF_I06_CAST`, 11 missing, 8 approved after it. Next to start: I7. |
| **Rex Fleet — Full Performance** | Not on Visions. | I1: 22/54. | I1: `RFFP_I01_COVER`, 32 missing, 22 approved after it. Next to start: I2. |
| **Shattering** | Coming-soon entry only. | I1: 25/25. | Next to start: I2. |
| **Stardust Station** | Issue 01: Mandatory Proximity (24 reader pages + PDF). | I1: 25/25. I2: 25/25. I3: 25/25. | Next to start: I4. |
| **Sunforge Outlaw** | Coming-soon entry only. | I1: 18/25. I2: 16/23. | I1: `SUN_S1E01_P09`, 7 missing, 8 approved after it. I2: `SUN_S1E02_COVER`, 7 missing, 16 approved after it. Next to start: I3. |
| **Vikings 2026** | Issue 01 (18 reader pages + PDF). | I1: 18/18. I2: 24/24. I3: 20/20. I4: 27/27. I5: 17/23. I6: 4/31. I7: 10/26. | I5: `VIK_S1E05_P17`, 6 missing, 1 approved after it. I6: `VIK_S1E06_P01`, 27 missing, 4 approved after it. I7: `VIK_S1E07_P03`, 16 missing, 8 approved after it. Next to start: I8. |

No approved drafts and not on Visions (14): Rex Fleet Academy: Anomalies of Broken Space; Rex Fleet Academy: Between the Beacons; Rex Fleet Academy: Doctrine of Many Crowns; Rex Fleet Academy: Navigating the Mirrorfold; Rex Fleet Academy: Physics of the Lattice; Rex Fleet Academy: Reach and Resolve; Rex Fleet Academy: The Core Worlds; Rex Fleet: Aegis Vigil; Rex Fleet: Crimson Warden; Rex Fleet: Ghostwind Arrow; Rex Fleet: Glass Horizon; Rex Fleet: Slip Knife; Rex Fleet: Stormwell Archive; Sun Comes Through — The Musical.

## Cross-project findings

1. **Ready (29):** The Forces of Darkness, LLC. V1, The Forces of Darkness, LLC. V2, The Forces of Darkness, LLC. V3, The Forces of Darkness, LLC. V4, Shattering I1, Rex Fleet I1, Rex Fleet I2, Rex Fleet I5, Azure Reach I1, Azure Reach I2, Stardust Station I1, Stardust Station I2, Stardust Station I3, Vikings 2026 I2, Vikings 2026 I3, Vikings 2026 I4, Low Tide C1, Low Tide C2, Division Threshold I1, Division Threshold I2, Division Threshold I3, Division Threshold I4, Division Threshold I5, Division Threshold I6, Division Threshold I7, Division Threshold I8, Echoes of a Forgotten War I1, Backyard Rockets I1, Backyard Rockets I2.
2. **Fully covered but not ready (2):** Rex Fleet I4 (1 page), Vikings 2026 I1 (1 page).
3. **Fully covered and unreleased (22):** Shattering I1, Rex Fleet I2, Rex Fleet I4, Rex Fleet I5, Azure Reach I1, Azure Reach I2, Stardust Station I2, Stardust Station I3, Vikings 2026 I2, Vikings 2026 I3, Vikings 2026 I4, Low Tide C1, Low Tide C2, Division Threshold I1, Division Threshold I2, Division Threshold I3, Division Threshold I4, Division Threshold I5, Division Threshold I6, Division Threshold I7, Division Threshold I8, Echoes of a Forgotten War I1.
4. **One unit short (0):** None.
5. **Approved pages after a gap (10):** Rex Fleet I3, Rex Fleet I6, Vikings 2026 I5, Vikings 2026 I6, Vikings 2026 I7, Sunforge Outlaw I1, Sunforge Outlaw I2, Rex Fleet — Full Performance I1, Echoes of a Forgotten War I2, Backyard Rockets I3. An approved later page does not move the frontier past an earlier gap.

## Production-frontier rule

Do not infer progress from old chats or generated images alone.

For each series, production should advance from:

**released Visions canon + approved RexPrompt drafts + current compiled recipe order**

A generated image that is not released or registered as an approved draft does not advance the durable production checkpoint.
