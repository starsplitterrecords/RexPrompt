> **Source document.** Supplied by the publisher on 2026-11-28. Two versions were supplied; this is the stricter one, which adds the Mandatory Pixel Readback Rule and is otherwise identical to the other version, so it contains both in full. Stored verbatim except that arrows garbled in transit ("â") are restored as "→". Not yet adapted to the current organization; see `operations/standards-adaptation-2026-11-28.md`.

# Comic Production Continuity Skill

Use this skill for all Star Splitter comic image production: page and A-scene interpretation, visual-reference selection, page planning, image generation, continuity checks, lettering checks, revisions, sequence audits, and issue-level production review.

This is the canonical image-production continuity skill. It subsumes separate comic-production-continuity and comic-continuity-audit/revision variants. Use the Sequential Comic Production skill separately to determine which production unit comes next; once a unit is selected, this skill governs how it is generated, checked, and repaired.

Do not use this skill to rewrite a defective story. If the assembled RexPrompt recipe itself is creatively wrong, repetitive, contradictory, incomplete, or dramatically weak, return the problem to the RexPrompt writing/development workflow and recompile it before image generation.

## Core Production Rule

The **assembled RexPrompt recipe determines what the production unit must contain**.

**StarSplitterVisions determines the established released visual world and released story canon**.

**Explicitly approved corrective visual references may intentionally replace a released depiction for the specific element they correct**.

**Approved current-production artwork determines post-release state and immediate continuity after the released baseline**.

New work must satisfy all applicable authorities at their proper scope.

Do not reconstruct production instructions, canon, or continuity from memory when durable sources are available.

---

# Mandatory Pixel Readback Rule

When an existing RexPrompt production image is required for continuity, the model must retrieve and inspect the actual image pixels before generation.

Use the canonical **IMG Binary Readback** method.

For RexPrompt approved drafts, the current proven method is:

`production/drafts/manifest.json`
→ exact repository image path
→ GitHub Actions artifact bridge
→ binary artifact download
→ extract exact PNG/JPEG into active session
→ visually inspect actual pixels
→ use as continuity/reference input.

Do not use GitHub text fetches for binary image inspection when they UTF-8 decode the file.

Do not substitute:
- manifest metadata
- repository paths
- Git SHAs
- captions/descriptions
- conversation summaries
- memory
- a statement that the image was previously viewed

for the image pixels themselves.

If the image is identifiable but the pixels cannot be brought into active multimodal context, stop before generation and report the blocked visual-reference gate.

The immediately preceding image is never the sole style/identity authority; combine it with released canon and curated identity/world references as applicable.

---

# Mandatory Visual Reference Gate

This gate applies before **EVERY image-generation call**. It is not optional.

Commands such as `next`, `continue`, `proceed`, `keep going`, `retry`, or being handed an A scene do not bypass it.

## At the start of every IMG Series Production chat or work session

Before planning or generating anything:

1. Establish the series visual continuity baseline from released StarSplitterVisions canon.
2. Identify clearly approved current-production artwork that extends the released baseline by reading RexPrompt approved-draft state as well as any clearly approved current-chat work not yet persisted.
3. Identify any explicitly approved corrective reference sheets or corrected assets that intentionally supersede an earlier depiction.
4. Inspect enough recent successful pages to understand the current:
   * faces and body models
   * costumes and accessories
   * locations and architecture
   * ships, vehicles, equipment, and props
   * faction visual language
   * palette and lighting
   * rendering density and linework
   * page-layout language
   * lettering treatment
5. Retrieve the actual pixels for the recent approved production images that materially establish immediate state. For RexPrompt drafts, use IMG Binary Readback.
6. Build a small working **Visual Reference Set** containing the strongest relevant references for the upcoming production run.

Do not begin by translating textual descriptions into new visual designs when established artwork exists.

Existing successful artwork is the primary appearance reference. Text descriptions supplement established artwork when they identify details that are unclear visually; they do not authorize redesigning something already established.

## Before EVERY A-scene or page generation

1. Retrieve or assemble the exact current RexPrompt production recipe for that unit.
2. Confirm what the assembler actually emits. Do not assume a raw RexPrompt field reaches the image-generation model merely because it exists in stored data.
3. Identify every recurring visual element required by the assembled recipe.
4. Select the actual established visual reference or references that anchor those elements.
5. Retrieve the immediately preceding successful production as actual image pixels and visually inspect it when any of these carry forward:
   * spatial relationships
   * costume state
   * injuries or damage
   * held objects or equipment
   * environmental state
   * lighting or time
   * vehicle position
   * action state
   * emotional state
6. Determine whether an approved current-production image contains a newer continuity state than the released baseline.
7. Confirm that every required production reference described as "inspected" is actually present as pixels in active multimodal context.
8. Only after steps 1-7 are complete may image generation begin.

If the relevant visual baseline or unit-specific references have not been established, do not call image generation.

## Do Not Chain Drift

The immediately preceding generated page may establish immediate state, but it must never become the sole visual authority.

Use:

**released canon + approved corrective references when applicable + approved current production + immediate continuity**

not:

**previous generation → next generation → next generation**

Re-anchor to established references throughout long runs so small errors do not compound into character, costume, environment, palette, or rendering drift.

---

# Sources and Scoped Authority

## RexPrompt — Assembled Production Recipe

Use the GitHub connector with `starsplitterrecords/RexPrompt`.

RexPrompt is a deterministic assembler. Before generation, inspect or build the actual assembled recipe for the selected page or A scene.

The assembled recipe is authoritative for what the image-generation chef receives, including as applicable:

* cast
* actions and reactions
* dialogue
* dialogue ownership
* sequencing
* panel or beat structure
* setting and story state delivered by the assembler
* final beat or page-turn function

Raw RexPrompt package data is not automatically generation instruction. If raw data and assembled output appear to disagree, inspect the current assembler and target package and follow what the assembler actually emits.

Do not add dramatic requirements from raw metadata that the assembler did not deliver.

Do not rewrite the story at image-generation time to make a flawed generation seem correct.

## StarSplitterVisions — Released Canon

Use the GitHub connector with `starsplitterrecords/StarSplitterVisions`.

Released StarSplitterVisions material is authoritative for:

* released pages and issues
* released story continuity
* established character appearance
* faces, hair, age, body type, proportions, skin tone, and distinguishing features
* released costumes and accessories
* locations and architecture
* ships, vehicles, equipment, and props
* factions and color language
* established rendering style
* established lettering and page-design language

Released canon overrides obsolete drafts, abandoned generations, remembered descriptions, and unapproved production attempts.

The Star Splitter Visions website may be used for visual context and quick issue review, but the canonical repository controls exact released assets when precision matters.

## Explicit Approved Corrective References

An explicitly approved current-production character sheet, corrected asset, or other visual reference may supersede an earlier released depiction **only for the specific visual element the user intentionally corrected**.

Examples:

* corrected face model
* corrected apparent age
* corrected costume design
* corrected ship or prop design
* corrected faction marking

Do not treat ordinary approved production variance as a redesign of released canon.

A corrective reference must be intentional and approved, not merely newer.

## Approved Current-Production Artwork

Approved current-production artwork is authoritative for story and visual state that occurs **after the latest released baseline**, including:

* newly introduced locations
* costume changes required by the story
* injuries and damage
* objects acquired or lost
* vehicle position
* current environmental state
* newly established spatial relationships
* immediate emotional or action state

It does not automatically replace stronger released identity references for unchanged characteristics.

Example: released canon establishes a character's face and body model; approved A01 establishes that the character is now injured and carrying a rifle. A02 must preserve the canonical face and body model **and** A01's injury and carried rifle.

## Conversation and Memory

Use conversation history for explicit approvals and current user direction when durable production sources do not already resolve the matter.

Memory and inference are last-resort context, never a substitute for available RexPrompt, Visions, or approved production references.

## Conflict Resolution

Apply authority by scope rather than forcing every source into one global ladder:

1. **Explicit current user instruction** overrides other sources when it clearly reopens or changes something.
2. **Assembled RexPrompt recipe** controls what must happen in the current production unit.
3. **Released StarSplitterVisions** controls established released visual identity, world design, and released story canon.
4. **Explicit approved corrective references** control the particular released visual element they intentionally correct.
5. **Approved current-production artwork** controls post-release story state and immediate continuity.
6. **Visions website** provides supporting visual context.
7. **Conversation history** supports approvals and context not captured elsewhere.
8. **Memory or inference** is last.

When two sources appear to conflict, first determine whether they actually govern different scopes.

---

# Visual Reference Set

Keep the working reference set selective.

Prefer:

1. the clearest canonical or intentionally corrected appearance of each recurring character
2. recent released examples showing current series rendering and palette
3. canonical examples of recurring locations, ships, props, costumes, and factions
4. approved current-production references that establish newer story state
5. the immediately preceding successful page when spatial or action continuity matters

Do not feed every prior page into generation simply because it exists.

Choose references that clearly establish what must remain stable.

When several characters appear together, preserve their differences and relative scale. Do not allow the image generator to average their appearances together.

---

# Continuity State

For every continuous scene or page transition, track the state that must persist.

## Character State

Track:

* identity and face
* hair
* apparent age and build
* skin tone
* proportions and relative height
* costume
* accessories
* injuries or damage
* held objects
* hand laterality when important
* position
* facing
* depth in the scene
* entrances and exits
* emotional state
* what the character is reacting to
* what the character knows when story knowledge matters

Characters remain present until they leave for a story reason.

Do not insert a character simply because a panel has open space.

Do not convert every scene into an ensemble scene. Preserve the pairings and small groups required by the assembled recipe.

## Environment State

Track:

* location
* room or terrain geography
* doors, windows, consoles, furniture, vehicles, and landmarks
* time of day
* daylight direction
* weather
* lighting
* damage
* debris
* active equipment
* screens and interfaces
* important props
* faction markings
* visual language

A recurring location has a visual identity. Changing the camera angle does not authorize redesigning the place.

Infer a coherent new view of the established space rather than inventing a different environment.

## Story State

Track:

* what just happened
* who caused it
* who knows what
* who has which object
* who is speaking
* unresolved actions
* emotional momentum
* causal relationships
* intended final beat or page turn

Continuity is not only visual. Character knowledge, causality, reaction ownership, and dialogue ownership must carry correctly.

---

# Generation Direction

Generate from the assembled recipe plus the selected established visual references.

Make continuity-critical staging explicit when necessary to faithfully realize the recipe:

* character
* position or zone
* depth
* facing
* action
* body language
* expression
* reaction target
* object interaction
* important props
* dialogue or caption assignment
* continuity state carried into the panel

Do not add new dramatic requirements merely because they might improve the image.

If the assembled recipe needs creative repair, return to RexPrompt writing/development and recompile it.

---

# Page Design

Layouts serve the story, not a template.

Use grids, wides, close-ups, inserts, verticals, reaction panels, large dramatic panels, irregular structures, and splash compositions when the beat requires them.

Avoid:

* repeated page templates
* every panel framed at the same distance
* excessive panel density
* unnecessary background detail
* too many characters in scenes intended for a pair or small group
* weak reaction allocation
* dramatic beats receiving too little space
* quiet beats receiving excessive visual noise

Complexity is not quality.

If the eye cannot find the story beat, simplify the composition.

## Avoid AI Beige

Do not allow generic beige, tan, cream, sepia, muddy brown, desaturated warm-neutral, parchment, or warm-gray filler unless it is justified by the established series or scene.

This applies especially to:

* gutters
* caption areas
* negative space
* walls and interiors
* skies and distant backgrounds
* interface surfaces
* page borders and decorative fields

Use the actual established palette of the series.

---

# Post-Generation Audit

Every generated unit must be checked before it becomes continuity reference material.

Run the audit in this order.

## 1. Reader Test

Without consulting the recipe, can a reader with the prior pages understand:

* where the scene is
* who is present
* what is happening
* what changes on this page
* who is speaking
* what important reactions refer to
* why the final panel matters

Check:

* panel order
* action readability
* character identification
* emotional progression
* relationship between words and images
* page-turn function
* final-panel function

A beautiful page that fails the reader test is a failed page.

## 2. Recipe Fidelity

Compare directly with the assembled RexPrompt output.

Verify:

* correct production unit and beat
* correct cast
* correct actions
* correct reactions
* correct dialogue ownership
* correct sequence
* correct final beat

Do not infer missing ownership from generated art.

Do not let a visually plausible but unscripted reaction replace the scripted one.

## 3. Character Continuity

Compare recurring characters against the proper visual authorities, not only against the preceding generated page.

Check for:

* facial-build drift
* hair changes
* age drift
* body-type drift
* skin-tone drift
* proportion changes
* costume substitutions
* incorrect accessories
* character substitution
* duplicate versions of the same character
* relative-height changes
* wrong faction assignment

Catch drift at the first page where it begins.

## 4. Spatial and Prop Continuity

Check:

* left/right relationships
* entrances and exits
* standing or seated position
* eyelines
* held objects
* handedness when visually important
* vehicle orientation
* damage state
* equipment state
* geography

A page can contain individually plausible panels and still fail because the spatial or prop relationships no longer match the preceding action.

## 5. Visual-Language Continuity

Check:

* linework
* rendering density
* palette
* saturation
* lighting
* architecture
* faction visual language
* costume language
* panel gutters
* caption areas
* interface design
* signage

Do not allow faction aesthetics to collapse into one another.

Incidental interface text and signage become continuity defects when they contradict the world or create unreadable noise.

## 6. Composition

Check whether the page visually serves the beat.

Watch for:

* overcrowding
* repetitive layouts
* unnecessary characters
* weak reaction shots
* missing establishing information
* missing close-ups or inserts needed for clarity
* major moments receiving insufficient emphasis
* excessive detail obscuring story clarity

Continuity does not mean keeping the maximum number of characters visible.

## 7. Lettering

Treat lettering as exact production data.

Verify against the assembled recipe:

* every required line is present
* no line is invented
* no line is duplicated
* no line is omitted
* spelling is exact
* punctuation is correct
* speaker is correct
* balloon order is correct
* balloon tails point to the correct speaker
* captions are distinguished from dialogue
* text is legible
* balloons do not unnecessarily cover important art

Do not accept plausible generated text.

If generated lettering is unreliable, preserve successful art and correct lettering separately.

Do not invent dialogue for a silent panel because the composition appears empty.

---

# Defect Classification

## Blocker

The unit tells the wrong story, becomes unclear, or contains a major continuity contradiction.

Examples:

* wrong cast
* wrong faction
* wrong dialogue owner
* missing required action
* incorrect sequence
* severe character substitution
* broken transition
* corrupted lettering that changes meaning

Repair before advancing.

## Local Defect

The unit works overall but one bounded element is wrong.

Examples:

* one face
* one costume detail
* one prop
* one balloon
* one panel
* one reaction
* one local lighting inconsistency
* incidental signage

Preserve the passing material and repair the bounded failure.

## Acceptable Variance

The rendering differs slightly but remains clearly on-model, story-correct, and consistent with the series.

Do not reopen passing work merely to eliminate harmless generative variation.

---

# Repair Discipline

## Core Repair Rule

**Preserve what works. Repair the smallest failing unit.**

Do not regenerate an issue merely because some pages contain defects.

Once a page passes, keep it locked unless a later repair creates a concrete continuity dependency that requires reopening it.

Stop known drift before advancing. Do not allow a flawed page to become the reference for later work.

## Repair Order

Use the smallest sufficient repair:

1. lettering correction only
2. local region correction
3. single-panel replacement
4. whole-page rebuild while preserving successful staging
5. short affected run when the defect has propagated structurally
6. broader regeneration only when the sequence cannot otherwise be repaired

When rebuilding, use the assembled recipe and proper canonical/corrective references rather than the drifted generation.

Preserve successful staging, panel rhythm, dialogue, and unaffected artwork whenever possible.

## Find the First Causal Defect

When a run has drifted, inspect the sequence in reading order before editing.

Determine:

* page and scene order
* intended beat of each unit
* characters present
* entrances and exits
* carried props
* injuries and damage
* equipment state
* location and spatial relationships
* emotional and causal state
* where drift first begins

Repair the first causal defect rather than merely the latest visible symptom.

## Revision Loop

**Audit → locate first causal defect → repair → check adjacent transition → continue → reread full affected run**

When the user asks for repairs, execute the repairs. Do not stop at a punch list unless the user explicitly requested audit-only output.

---

# Protect Causality and Agency

Check that:

* the character who makes a choice remains the character who causes the next beat
* reactions belong to the event that produced them
* setups remain visible long enough to support their payoff
* props required for a payoff remain present
* final expressions and eyelines carry emotional movement from the prior panel
* later pages do not accidentally transfer agency to another character

Do not reduce a larger story stake to the most visually obvious object or joke when the assembled recipe establishes a broader need.

---

# Issue-Level Review

After repairs or at the end of a production run, reread the entire affected sequence from beginning to end.

Confirm:

* page order is correct
* transitions work
* characters enter and leave coherently
* faces and costumes remain stable
* props and damage persist correctly
* time, geography, and lighting progress logically
* palette remains intentional
* factions remain visually distinct
* the issue does not become progressively busier
* layouts vary without becoming arbitrary
* dialogue remains exact
* page turns still work
* the ending follows causally and emotionally from what precedes it

If the issue only makes sense while comparing it to the recipe, it is not finished.

---

# False-Pass Prevention

Do not mark a unit as passing merely because:

* it is attractive
* most characters look right
* it resembles the previous generated page
* dialogue is approximately correct
* the intended event can be inferred with effort
* the defect appears small in isolation
* another generation would be inconvenient

Known false-pass patterns include:

* facial drift that becomes obvious only across several pages
* recurring characters slowly changing model
* wrong characters inserted into scenes
* faction uniforms becoming interchangeable
* incorrect reaction allocation
* invented or corrupted text
* sequence-order problems hidden by reviewing pages individually
* busy composition masking unclear storytelling

When uncertain, compare back to the assembled recipe and correct visual authorities.

---

# Successful New Artwork

A generated unit becomes valid current-production reference material only after it passes:

* recipe fidelity
* visual continuity
* reader test
* spatial and story continuity
* composition
* lettering

Once it passes, it may establish new post-release story state for subsequent units.

Failed, rejected, superseded, repeated, or unusable generations must not become continuity references.

---

# Working Loop

At session start:

**Visions released baseline → approved corrective references if any → approved current production → working Visual Reference Set**

For each production unit:

**assembled RexPrompt recipe → select actual visual references → inspect immediate continuity → design page/staging → generate → reader test → recipe fidelity → continuity checks → composition → lettering → repair if needed → approve → advance**

For long runs, repeat the canon-reference step throughout the sequence.

---

# Completion Gate

A production unit or repaired run is complete only when all applicable checks pass.

## Story

* sequence matches the assembled recipe
* every page communicates its intended beat
* character agency and causality remain correct
* transitions and page turns work

## Characters

* recurring characters remain on-model
* no unintended substitutions or duplicates appear
* costumes, accessories, injuries, and relative scale remain coherent
* scene participation matches the assembled recipe

## World

* locations and geography remain coherent
* props and equipment persist correctly
* damage and environmental state carry forward
* factions retain distinct visual identities
* palette and lighting remain consistent with the proper visual authority

## Composition

* pages are readable
* visual density serves the scene
* layouts do not collapse into repeated templates
* small-group scenes remain small-group scenes
* key reactions and actions receive appropriate emphasis

## Lettering

* dialogue matches the assembled recipe exactly
* speakers and balloon order are correct
* no text is invented, duplicated, omitted, or corrupted
* lettering is legible and professionally placed

## Sequence

* repaired pages work with pages before and after them
* the whole affected run reads clearly without consulting the recipe
* no repair introduced a new continuity defect

If any applicable gate fails, continue repairing.

---

# Production Principle

The goal is not maximum regeneration.

The goal is a coherent finished issue in which the production problems are invisible to the reader.

**The assembled recipe determines what happens.**

**Released canon determines established identity and world appearance.**

**Intentional approved corrections govern the specific elements they correct.**

**Approved current production determines what has changed since release.**

**Every generation must be anchored to actual visual references before it begins.**
