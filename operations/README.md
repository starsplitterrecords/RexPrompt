# Visions operations

This folder is the orchestrator's record of the Visions organization: who owns what, what each role is working on, and whose activity is blocked on whom.

| File | Purpose |
|---|---|
| `roles.json` | The adopted role registry: authority, reporting line, owned work, limits and skills. |
| `assignments.json` | The assignment ledger. Edit it only through `tools/ops_ledger.cjs`. |
| `../operations-dashboard.html` | The agent operations dashboard, served with the rest of RexPrompt on GitHub Pages. |
| `../.claude/agents/` | Claude Code agent definitions, one per Claude Code role. |
| `branch-prune/` | Records of pruned branches and their tips, so any branch can be restored. |

## Organization

```
Publisher: creative development, creative decisions, approvals, release authority
└── COS: Chief of Staff, orchestrator and automation
    ├── PROD: production state, frontiers and handoffs
    │   ├── WR: creative writer and editor (drafts and edits writing for approval)
    │   ├── DIR: direction and recipe hygiene (compiles approved writing; keeps recipes consistent)
    │   ├── IMG: image production (external image system)
    │   └── REF: Reference Keeper (external image system)
    ├── CAN: production data cleanup
    ├── QA: assisted creative evaluation and technical acceptance
    ├── WEB: Visions publishing and website
    ├── ENG: production-system cleanup, automation and tooling
    └── MKT: marketing and distribution (charter in draft)
```

Division of labour:

- **The publisher** does creative development and makes every creative decision.
- **Claude Code agents** handle organization, automation, cleanup of production-system errors, and assisted creative evaluation. They have agent definitions in `../.claude/agents/`.
- **Image production and reference curation** run in a separate image system. They appear in the ledger with executor `image-system` and have no Claude Code agents.
- **Linear** is deprecated and is not used.
- **Notion** holds foundational creative documents and is walled off. Agents consult a Notion document only when the publisher supplies it.

PROD tracks series as a field on each assignment instead of separate pod roles. No role gains creative, canon-change or publication authority from this structure.

## Automation before validation

Recurring operational work should run on its own: scheduled audits, regenerated inventories and branch cleanup. New validators or CI workflows are added only to prevent a failure that has actually happened. The ledger checks itself when it is changed through `tools/ops_ledger.cjs`; it has no separate CI workflow.

## Assignment protocol

Every assignment records:

- **role:** the owning role, from `roles.json`.
- **executor:** where the work actually runs: `claude-code`, `image-system`, `chatgpt`, `codex` or `human`, with the named working context.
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
  --executor image-system --context "Image production system" \
  --accept "Existing teaser found and registered, or confirmed absent" --series division-threshold
node tools/ops_ledger.cjs start OPS-0005 --by img
node tools/ops_ledger.cjs block OPS-0005 --by img --on publisher --kind information --detail "Which chat holds the teaser?"
node tools/ops_ledger.cjs unblock OPS-0005 --by img --note "Publisher named the chat"
node tools/ops_ledger.cjs review OPS-0005 --by img --evidence "manifest entry DT_E001_TEASER at <commit>"
node tools/ops_ledger.cjs done OPS-0005 --by cos --evidence "Verified manifest entry and file at <commit>"
node tools/ops_ledger.cjs validate
```

Each command validates the whole ledger before saving and refuses an invalid change.

The dashboard's "Next up" list shows each open assignment's next step: its latest checkpoint note that starts with `NEXT: `. Set it with `node tools/ops_ledger.cjs note OPS-0005 --by img --note "NEXT: ask the IMG chat for the teaser file"`. The dashboard is read-only: its buttons copy a line to paste to COS, who changes the ledger. `node tools/test_operations_core.cjs` tests the dashboard's filtering and next-step logic.

### Rules for every agent

1. Start from durable evidence: the live repositories, the manifest and the ledger. Do not rely on recollection.
2. Record the assignment as started before working, and as blocked as soon as you cannot continue. Name exactly who must act.
3. Put results in the repository, not only in conversation.
4. Submit for `review` with evidence. COS marks `done` only after checking that evidence.
5. Every decision asked of the publisher is recorded in the ledger as a `publisher` assignment (or a block on `publisher`) in the same change that asks it, so the dashboard's publisher queue is the complete list. Chat is never the only record of an open question.
6. Never mark creative approval, mastering or release in the ledger.
7. American English everywhere, in every series and issue: spelling, idiom and punctuation (publisher, 2026-11-30). Released art keeps its lettering; recipe changes for approved pages go on that issue's repair list. Those are recorded where the skills require: the approved-draft manifest, the quality-evidence register and StarSplitterVisions `main`.

## Work-order packages for the image system

Each work order goes to the image system as one zip per issue, addressed to one image chat:

```bash
python3 tools/build_work_order_package.py --issue rex-fleet::rex-fleet-i03 --out /tmp/packages
```

The package contains `ORDER.md` (which chat gets it, the units in reading order, and each unit's sources and panel count), `RULES.md` (a copy of `img-rules.md`, the single source of the standing image rules), each unit's assembled recipe, the previous approved page for each unit, the latest approved image of each character the unit shows, the series' Keeper references, the series' latest released issue as a PDF, and a manifest with SHA-256 for every file. Without `--units` it covers every unit of the issue that has no approved draft. The chat for each series comes from `operations/img-chats.json`; chats are named `IMG <Series name>`. Recipes are assembled with `tools/assemble_recipes.cjs`, which runs the assembler from `index.html`. Each IMG project's instructions only point at `RULES.md`; the text to paste is in `img-project-instructions.md`. Change the rules in `img-rules.md` and every new package carries the change.

Setting references and the previous page (OPS-0210):

- A Keeper entry with a `settings` array (setting IDs from the series' `settings.json`) goes only to the units whose recipe `setting` is one of those IDs, listed on the unit as "Setting reference". An entry without `settings` goes in every package and is listed under "Series references", as before. To give one place several states, register one reference per state-variant setting ID.
- Each unit normally gets the previous approved page, which carries its light forward. Where the setting state changes (time, tide or light differs from the page before), withhold it with `--skip-previous-page UNIT ...`, or `--skip-previous-page all` for every unit in the package. Character references are unaffected. Without the flag, packages are built as before.

## Merge rule

Approved by the publisher on 2026-11-28. COS may merge its own pull requests without asking when every changed file is one of:

- anything under `operations/` (ledger, roles, audit and QA reports, prune records)
- operating documents: Markdown files under `docs/`

Everything else needs the publisher's approval before merging: code, tools, workflows, production data (`production/`, `data/`), approved images, and anything in StarSplitterVisions.

## Executors outside Claude Code

The image system, other chats, Codex tasks and the publisher appear in the ledger as executors. Claude Code agents cannot see inside those systems; COS records their state from durable evidence in the repositories, or from what the publisher reports, and says which in the checkpoint note.
