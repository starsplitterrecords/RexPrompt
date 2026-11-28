# Visions operations

This folder is the orchestrator's record of the Visions organization: who owns what, what each role is working on, and whose activity is blocked on whom.

| File | Purpose |
|---|---|
| `roles.json` | The adopted role registry: authority, reporting line, owned work, limits and skills. |
| `assignments.json` | The assignment ledger. Edit it only through `tools/ops_ledger.cjs`. |
| `../operations-dashboard.html` | The agent operations dashboard, served with the rest of RexPrompt on GitHub Pages. |
| `../.claude/agents/` | Claude Code agent definitions, one per role. |

## Organization

```
Publisher (creative, approval and release authority)
└── COS: Chief of Staff and orchestrator
    ├── PROD: production management
    │   ├── DEV: early development
    │   ├── WR: writing and RexPrompt compilation
    │   ├── IMG: image production
    │   └── REF: Reference Keeper
    ├── CAN: canon and identity
    ├── QA: independent quality acceptance
    ├── WEB: Visions publishing and website
    ├── ENG: engineering
    └── MKT: marketing and distribution (charter in draft)
```

A series pod is the DEV, WR, IMG and REF work for one series. PROD coordinates the pods; assignments carry a `series` field instead of separate pod roles.

No role gains creative, canon-change or publication authority from this structure. The publisher approves; COS coordinates; specialists execute within their charter.

## Assignment protocol

Every assignment records:

- **role:** the owning role, from `roles.json`.
- **executor:** where the work actually runs: `claude-code`, `chatgpt` (with the named working context), `codex` or `human`.
- **sourceRevision:** the repository versions the work starts from.
- **acceptance:** the criteria that make it done.
- **approvalBoundary:** what the executor may not decide alone.
- **dependsOn:** other assignments that must finish first.
- **evidence:** what proves review or completion.
- **checkpoints:** a dated, append-only history of every change.

Statuses are `queued`, `in_progress`, `blocked`, `review`, `done` and `cancelled`.

### Blocks

A blocked assignment names who it is waiting on (`blockedBy.on`: a role, `publisher`, or an assignment id), the kind of block, and the detail:

| Kind | Use when |
|---|---|
| `publisher-decision` | A creative, approval or release decision only the publisher can make. |
| `dependency` | Another assignment has to finish first. |
| `access` | Credentials, permissions or repository access are missing. |
| `quality-gate` | A mandatory gate cannot be passed, e.g. reference pixels cannot be retrieved. |
| `external` | A third-party service or system is unavailable. |
| `information` | A fact or source is missing and cannot be recovered from durable evidence. |

An open assignment is also treated as blocked while any of its dependencies is unfinished. The ledger follows the chain to the role that actually has to act and reports it as `rootWaitingOn`. The dashboard's "waiting on" board is built from that.

### Commands

```bash
node tools/ops_ledger.cjs summary
node tools/ops_ledger.cjs add --role img --title "Locate DT_E001_TEASER" --priority P1 \
  --executor chatgpt --context "Division Threshold Image Generation" \
  --accept "Existing teaser found and registered, or confirmed absent" --series division-threshold
node tools/ops_ledger.cjs start OPS-0005 --by img
node tools/ops_ledger.cjs block OPS-0005 --by img --on publisher --kind information --detail "Which chat holds the teaser?"
node tools/ops_ledger.cjs unblock OPS-0005 --by img --note "Publisher named the chat"
node tools/ops_ledger.cjs review OPS-0005 --by img --evidence "manifest entry DT_E001_TEASER at <commit>"
node tools/ops_ledger.cjs done OPS-0005 --by cos --evidence "Verified manifest entry and file at <commit>"
node tools/ops_ledger.cjs validate
```

Each command validates the whole ledger before saving and refuses an invalid change.

### Rules for every agent

1. Start from durable evidence: the live repositories, the manifest and the ledger. Do not rely on recollection.
2. Record the assignment as started before working, and as blocked as soon as you cannot continue. Name exactly who must act.
3. Put results in the repository, not only in conversation.
4. Submit for `review` with evidence. COS marks `done` only after checking that evidence.
5. Never mark creative approval, mastering or release in the ledger. Those are recorded where the skills require: the approved-draft manifest, the quality-evidence register and StarSplitterVisions `main`.

## Executors outside Claude Code

ChatGPT working contexts, Codex tasks and the publisher appear in the ledger as executors. Claude Code agents cannot see those contexts; COS records their state from durable evidence or from what the publisher reports, and marks it as such in the checkpoint note.
