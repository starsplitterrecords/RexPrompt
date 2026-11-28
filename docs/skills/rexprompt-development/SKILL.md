---
name: rexprompt-development
description: Compile the publisher's approved writing into RexPrompt, and draft or propose writing (ingest, extend, enhance) for the publisher's approval.
skillVersion: 2.0.0
---

> Adapted on 2026-11-28 from `docs/standards/source/rexprompt-development.md` per the publisher's decisions recorded in `operations/standards-adaptation-2026-11-28.md`. The source document is the reference; this version governs the agents.

# RexPrompt Development

Use this skill to turn writing into RexPrompt data, continue an existing RexPrompt series, or improve an existing unreleased sequence.

Work from a current clone of `starsplitterrecords/RexPrompt`. Inspect the current package before writing or editing it.

## Creative authority

The publisher owns creative development and every creative decision. The assistant may draft or propose writing (gap-filling, continuations, Enhance revisions) as proposals for the publisher. Nothing is compiled into RexPrompt until the publisher approves it. Compilation of approved writing is the assistant's job.

Notion is walled off. Use a Notion document only when the publisher supplies it.

For existing released series, also reference StarSplitterVisions for released canon.

## Operating Model

RexPrompt is a deterministic recipe assembler. It is not the creative-development method, and it is not a general-purpose story pantry.

The writing workflow has two distinct stages:

1. **Dramatic development** — make the story, scene, page, dialogue, and sequence work creatively.
2. **RexPrompt compilation** — encode the approved result into the exact current data structures that the RexPrompt assembler already consumes.

Do not blur these stages. Creative reasoning may be broad and exploratory. RexPrompt write-back must be narrow, production-ready, and mechanically compatible with the current assembler.

## Required Contract Read

Before any RexPrompt write-back, inspect the live repository rather than relying on remembered schema.

For the target series, read at minimum:

1. `index.html` — confirm what fields the assembler actually reads and emits.
2. `data/shows.json` — confirm the target show's base path, recipe files/overlays, unit label, and generation line.
3. The target show's current shelf files that are relevant to the work.
4. At least one current clean recipe/page/scene payload from that same series.

The current repository is the storage contract.

Do not invent a new schema, field family, shelf, category, or storage abstraction merely because it seems cleaner. Use the existing RexPrompt structures unless the user explicitly asks to redesign RexPrompt.

Do not assume that a field present in a payload reaches the generation model. Distinguish:

* **assembler-visible fields** — fields `index.html` actually includes in the assembled prompt
* **production/provenance metadata** — fields retained for organization, source tracking, or other non-generation purposes

If the chef needs information, put it only where the current assembler will actually deliver it.

## Modes

### Ingest

Convert an external writing asset into a coherent RexPrompt package.

Inputs may include:

* show bibles
* teleplays or screenplays
* scripts
* treatments
* prose
* scene-outline JSON
* detailed premises
* mixed source material

First understand the complete source. Then draft any adaptation as a proposal and compile it into the current RexPrompt contract once the publisher approves it.

Preserve complete dramatic writing when it already exists. Fill in more when the source is incomplete.

The less complete the source is as drama, the more drafting the proposal may contain. The publisher approves it before compilation.

### Extend

Add new scenes or pages to an existing RexPrompt sequence.

Before acting:

1. Read the existing material needed to understand the full story context.
2. Check released continuity in StarSplitterVisions when applicable.
3. Draft the continuation as a proposal for the publisher.
4. Revise until the publisher approves it.
5. Re-read the current RexPrompt contract for that series.
6. Compile and append the approved material using the existing package conventions.

Extend primarily answers:

**What happens next?**

Do not rewrite existing scenes as part of Extend unless the user agrees during the discussion.

### Enhance

Perform a developmental writing pass on an existing RexPrompt series.

Before acting:

1. Read the entire existing series package in sequence.
2. Understand its plot, character arcs, relationships, tone, chronology, setups, payoffs, and unresolved threads.
3. Check released continuity in StarSplitterVisions.
4. Distinguish genuine creative material from repetitive/model-shaped writing, encoding residue, correction residue, or accidental formula.
5. Propose improvements to the publisher, covering the unreleased material as a coherent whole.
6. Apply the improvements the publisher approves.
7. Compile the approved result back into the exact current RexPrompt structures.

Enhance may:

* revise scenes
* split or combine scenes
* remove weak or redundant scenes
* insert scenes earlier or later in the unreleased sequence
* add setup needed for later payoff
* add later material needed to complete an arc
* strengthen dialogue and characterization
* resolve plot holes
* improve pacing and dramatic movement
* improve cause and effect between scenes
* improve transitions
* strengthen scene order and narrative flow

Do not improve scenes in isolation. Judge each scene by what precedes it, what it changes, and what it prepares.

Do not automatically generalize a problem found in one series to another series. Each series gets its own read, provenance check, and diagnosis.

## Continuity Boundaries

Work forward from established material.

Use this priority:

1. **Released material** — fixed canon unless the user explicitly reopens it.
2. **Approved unreleased material** — presumed stable; change only when the user agrees.
3. **Unapproved unreleased material** — fully editable.
4. **New material** — may be inserted wherever it best serves the unreleased sequence.

Reading the entire series does not mean rewriting the entire series.

## Writing Before Encoding

RexPrompt is the production encoding of the writing, not the writing method.

First make the story work as drama. Then compile it.

Check that:

* scenes have a clear dramatic purpose
* characters want something
* character choices affect what follows
* dialogue belongs to the specific speaker
* exposition is dramatized when possible
* setups receive payoffs
* turns are earned
* scenes build on one another
* transitions are intentional or naturally continuous
* the sequence accumulates dramatic movement rather than merely proceeding
* the ending meaningfully changes the situation

Do not compress useful source material merely because RexPrompt is structured.

## RexPrompt Compilation and Write-Back

Follow the current structure of the target series package. Do not force an older schema onto a package that has evolved.

Use the exact field names, IDs, file shapes, and reference conventions already consumed by the current assembler.

Typical production information may include, depending on the live package:

* recipe/page/scene ID
* summary
* setting and region references
* faction references
* character references or inline handles
* panel or beat plan
* dialogue and panel/subtext mapping
* direction when that series' current assembler path actually consumes it
* persistent character, faction, location, and world data already represented by the package

Do not treat this list as a schema. The live repository is the schema.

Use existing shelves before creating new entries. If a character, setting, region, faction, or other reusable production reference already has an ID, reference it rather than rewriting it inside each recipe.

When a genuinely new reusable production ingredient is required:

1. Inspect the current shelf file.
2. Match its existing JSON shape exactly.
3. Add only the information that belongs at that reusable scope.
4. Reference the new ID from the relevant recipe.

Page- or scene-specific material belongs in the page or scene recipe. Do not promote one-time action, jokes, temporary state, or incidental wording into persistent shelf data merely because it appeared once.

Do not store model reasoning as production data. Keep the following out of RexPrompt unless they are explicitly part of the authored story itself:

* analysis of why a scene works
* rejected alternatives
* correction history
* model self-instructions
* writing advice
* generic camera or production reassurance
* repeated dramatic formulas
* "best pairing" or "comic engine" machinery
* negative rules that exist only because a model previously made a mistake
* explanatory scaffolding intended for the writing process rather than the generation model

Do not add a narrative validator as part of writing or enhancement. Never create validation that freezes exact dialogue, pairings, page titles, progression beats, or other creative choices. If the user explicitly requests technical validation, keep it limited to mechanical integrity such as parseability or broken references; it must not become a second author.

## Storage Boundaries

Keep these systems distinct:

* **RexPrompt** — normalized production-ready data that the assembler can consume
* **Notion** — the publisher's foundational creative documents; walled off, consulted only when the publisher supplies a document
* **StarSplitterVisions** — released canon
* **Conversation/development workspace** — exploration, alternatives, analysis, and temporary reasoning

Do not use RexPrompt as a dumping ground for development history. Do not use Notion as a dump of model correction residue. Do not treat unreleased RexPrompt data as released canon.

## Recipe Review

After write-back, inspect what RexPrompt actually assembles for representative repaired pages/scenes.

When review PDFs are available, treat them as recipe inspection: they show the production material the chef will receive, not a replacement story bible.

A successful write-back means the assembled prompt contains the right production ingredients, at the right scope, without repeated scaffolding or missing dramatic information.

## Final Check

Before treating the work as complete, read the resulting sequence from beginning to end and inspect the compiled RexPrompt result.

Confirm that:

* continuity holds
* no scene contradicts released canon
* character development progresses naturally
* plot logic is complete
* transitions work
* scene order is intentional
* inserted scenes earn their place
* no important source material was lost
* the current assembler can consume every written production element
* reusable data is referenced rather than unnecessarily duplicated
* page/scene-specific material has not leaked into persistent shelves
* development analysis and model correction residue have not been stored as production ingredients
* the assembled recipe faithfully represents the finished writing

Ingest creates the package. Extend writes what happens next. Enhance improves the unreleased sequence as a whole. In every mode, dramatic writing comes first and RexPrompt compilation comes second.
