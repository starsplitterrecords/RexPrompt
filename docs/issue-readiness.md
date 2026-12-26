# Issue readiness

Approved by the publisher on 2026-12-14 ("build the ready check").

An issue is **READY** only when all three are true:

1. Every unit in its book manifest (`production/book-manifests.json`) has an approved draft.
2. No unit has an open superseded or open item in `production/drafts/superseded.json`.
3. Nothing awaits a decision or a return disposition.

"Fully covered" (`complete-draft-export-supported` in the portfolio audit) means only the first condition. Approved drafts are often superseded by later publisher decisions: dialogue passes compiled but never re-lettered, regenerate rulings and repair lists. Returns can also go unaccounted. So a fully covered issue is not ready unless the readiness check says so.

## Where it shows

- `node tools/audit_portfolio_books.cjs` prints `readiness` on each `AUDIT_ISSUE` line, an `AUDIT_READINESS` line for each issue that has any approved drafts, and a `READINESS_SUMMARY`. The summary includes `fullyCoveredButNotReady`.
- `node tools/issue_readiness.cjs report` prints each issue as READY or NOT READY, with its counts and unit lists. Use `--issue SERIES::ISSUE` to limit it, `--json` for JSON output, and `--all` to include issues with no approved drafts.
- `production/CONTROL_BOARD.md` takes its "ready" wording from these outputs. `node tools/audit_all_series_production.cjs --board production/CONTROL_BOARD.md --visions <StarSplitterVisions checkout>` writes the file. The weekly audit must not present "Fully covered" as ready. Instead, it lists READY and NOT READY issues from the report.

## The data file

`production/drafts/superseded.json` has three arrays:

- `open` holds items that keep an issue from being ready. Each item has:
  - `key`: `series::issue::UNIT`, or `series::issue` for an item about the whole issue, such as a missing credits page or a title decision.
  - `kind`: what the item needs.
  - `reason`
  - `decision`: the decision or PR it comes from.
  - `ledger`: the OPS id that carries the work.
  - `coverage`: the IMG package that covers it, if any.
  - `recordedAt` and `recordedBy`.
  - `draftBlobSha`: the Git blob SHA of the approved draft that the item supersedes.
- `driftReviewed` records drift hits that were checked by eye and match the current lettering. See "Possibly stale" below.
- `resolved` is the history of items that have been closed.

| Kind | Meaning |
|---|---|
| `re-letter` | The approved art stands, but its text or tails must change. |
| `redraw` | Regenerate the page. |
| `repair` | A local art fix. |
| `new` | There is no usable art: the unit was never generated, or its file holds another scene. |
| `decision` | Waiting on a publisher call: accept or redo, an optional change, or an issue-level choice. |
| `awaiting-disposition` | A return or QA result has no recorded outcome. |

The first four kinds count as superseded/open. `decision` and `awaiting-disposition` count as awaiting disposition. Mastering-only issues (size, profile) and accepted variances are not recorded here.

The file was seeded on 2026-12-14 from QA's manual readiness audit. Items still open from that audit were brought up to date with main at a7054619: BR I1 and I2 EDITOR_OPEN were withdrawn, and FoD V02 S11 was accepted.

## Keeping it current (COS and PROD)

- **When a publisher decision supersedes approved pages**, record each affected unit in the same change that routes the work. Examples are a dialogue pass compiled, a regenerate ruling or a repair list.

  ```bash
  node tools/issue_readiness.cjs add vikings-2026::vikings-2026-s1-e03::VIK_S1E03_P12 \
    --kind re-letter --reason "#661 entry 24 not re-lettered" --decision "#661" --ledger OPS-0126 --by prod
  ```

  `add` stores the current draft's blob SHA. Run it once per unit and kind.
- **When a package goes out or is held**, there is no separate step: put the package name in `--coverage` when you add the item. If an existing item needs a different coverage note, resolve it and add it again.
- **When a replacement is stored**, nothing needs to be done by hand. `approved_bytes_lock.cjs update` runs on `main` in the dashboard refresh and commits `superseded.json` with the lock. `accept` runs after an authorized replacement. Both move every item whose unit now holds different approved bytes to `resolved`. A unit with no draft (never generated, or cleared) stays open until a draft is stored. You can also run `node tools/issue_readiness.cjs prune` yourself.
- **When the publisher decides, accepts a return as delivered, or a disposition is recorded**, close the item with:

  ```bash
  node tools/issue_readiness.cjs resolve KEY [--kind KIND] --note "Publisher 12-14 accepted as delivered (OPS-0200)" --by cos
  ```

- `node tools/issue_readiness.cjs check` fails only on malformed data, such as unknown keys, kinds or ledger ids, or bad dates or SHAs. It warns when an item points at a ledger assignment that is done or cancelled, so the item can be confirmed or resolved. CI runs it in the "Approved images" workflow.

## Possibly stale (automatic signal)

```bash
node tools/issue_readiness.cjs drift [--issue SERIES::ISSUE]
node tools/issue_readiness.cjs report --drift
node tools/audit_portfolio_books.cjs --drift
```

For each approved unit, the drift check does three things:

1. It assembles the recipe with `tools/assemble_recipes.cjs` at the last commit before the draft's `updatedAt`, then again at `HEAD`.
2. It compares the two `[DIALOGUE]` blocks.
3. It flags a unit as **possibly stale – verify** when the dialogue changed and the unit has no open item.

Possibly stale units make an issue NOT READY. The check needs full Git history. A full portfolio run takes about five minutes. Approvals older than about 2026-11-29 predate an assembler that can be loaded, so the check reports them as unavailable. For those, rely on recorded decisions.

A drift hit is not always a defect. Write-backs, where the recipe was changed to match the art, show up as drift too. After checking a hit by eye, do one of two things:

- If the art is wrong, `add` an item for it.
- If the art matches the current lettering, record the review:

  ```bash
  node tools/issue_readiness.cjs review KEY --note "Write-back: recipe matches the art (seen by eye)" --by qa
  ```

A review lapses when the draft bytes or the unit's current dialogue change.

## Boundary

The readiness check reads only the manifests, the ledger and Git. It does not inspect pixels, judge lettering, or confer creative approval, mastering or release. READY means no open decision, ledger item, QA finding or recipe change after approval is recorded. It does not mean the pages have had a fresh visual pass.
