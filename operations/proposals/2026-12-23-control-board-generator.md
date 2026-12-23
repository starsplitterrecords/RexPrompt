# Proposal: write the control board with a script

Ledger item OPS-0229. Proposal only; nothing here is built.

## The problem

`production/CONTROL_BOARD.md` says it is regenerated and never edited by hand, but no tool writes it. The last one is from 2026-12-12. The 12-19 audit left it alone because rebuilding it by hand takes too long.

## What to build

One new flag on an existing tool, not a new tool:

```
node tools/audit_all_series_production.cjs --board production/CONTROL_BOARD.md --visions <path to a StarSplitterVisions checkout>
```

It writes the whole file from data the repositories already hold.

| Board section | Where it comes from |
|---|---|
| Snapshot date, commits | `git rev-parse HEAD` in both checkouts |
| Authority, state terms, frontier rule | Fixed text kept in the script |
| Portfolio totals | The audit itself, `production/drafts/manifest.json`, the Keeper and released-link records, `node tools/master_status.cjs --json` |
| Byte duplicates | SHA-256 of the approved files (already in the readiness report) |
| Series board: approved counts and first missing page | `production/drafts/manifest.json` against `production/book-manifests.json` reading order |
| Series board: released | Visions `src/content/series/*.json` and `content/fod-release-schedule.json` |
| Fully covered, one page short, issues with gaps | Worked out from the same counts |
| READY issues | `node tools/issue_readiness.cjs report --json` |

## What changes on the board

- "Immediate work queue" goes. It was written by hand and repeats the ledger; the board links to the operations dashboard instead.
- Comments such as "up from 442" go. The weekly audit report already lists what changed.
- Everything else keeps its present headings and columns.

## Limits

- No new validator and no CI workflow. The weekly audit runs the command and commits the result.
- Without `--visions`, the released column says "not checked" instead of guessing.
- It reads files only. It never judges artwork, mastering or release.

## Done when

- One command writes the board, and running it twice on the same commits gives the same file.
- The counts match the audit's own output for that commit.
- The weekly audit instructions name the command.

It is a code change, so it needs the publisher's merge.
