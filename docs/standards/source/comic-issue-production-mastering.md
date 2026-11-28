> **Source document.** Supplied by the publisher on 2026-11-28 and stored verbatim. Its original bundled resources were not recovered. A 2026 reconstruction of `audit_issue.py` and `assemble_issue.py` exists outside this repository; it was not adopted because RexPrompt's mastering tools already cover audit, proofs and approval verification. RexPrompt's own mastering tools are `tools/issue_mastering_session.py`, `tools/render_mastering_grade_proof.py` and `tools/verify_mastering_approval.py`. Not yet adapted to the current organization; see `operations/standards-adaptation-2026-11-28.md`.

---
name: comic-issue-production-mastering
version: 1.0.0
description: Audit, repair, master, quality-check, assemble, and durably deliver a complete illustrated comic issue or graphic-novel issue for any series. Use when a user supplies page PNGs, an issue ZIP, PDF, or a production repository and requests resolution correction, faithful regeneration, continuity/lettering fixes, color consistency, print/export preparation, or a final publication package.
---

# Comic Issue Production Mastering

**Purpose:** Convert a series' approved page artwork and exact story instructions into a complete, technically consistent, independently verified publication package. Applicable to any series. Never assume the last generated image was approved, or that a correctly sized file contains genuine high-resolution detail.

## 1. Authority and configuration

Before processing, resolve and record these in `series-config.json`: series/issue ID, canonical page order, page-type rules, master dimensions, output format/profile, print trim and vendor requirements, canonical visual references, approved recipes/dialogue, and approved continuity state. Use `examples/series-config.json` as a template; its 2400 x 3840, 5:8, RGB/sRGB values are defaults, not universal requirements.

Source priority for what happens on a page: (1) current user direction, (2) exact current assembled page recipe, (3) explicitly approved corrections, (4) approved released/working continuity, (5) draft artwork. Source priority for appearance: approved character/ship/faction/setting/style images, current approved continuity, then draft. An exported PDF is an assembly sample, not the authority for missing pages or script fidelity. Never import images or lore from another series merely because they share a directory or producer.

For a new series, do not apply any other series' names, faces, ships, factions, palette, lettering rules, locations, or page numbers. If a mandatory reference or recipe is missing, log the page as `BLOCKED_REFERENCE` and do not fabricate a canonical character, vehicle, ship, signature location, or dialogue.

## 2. Intake and immutable inventory (do this before rendering)

- Identify all supplied ZIPs, folders, PDFs, masters, recipes, cast sheets, covers, end matter, and sequencing metadata. Preserve original bytes in an immutable source area; record file names, hashes, image pixel sizes, color modes, and ICC profiles.
- Determine canonical order by explicit issue manifest/recipe order. File-system sort and PDF sequence are fallback evidence only, not authoritative if contradictory.
- Assign a stable issue unit ID to every item: front cover, recap, cast, page 1...N, editorial, next-issue teaser, back cover, etc. Do not assume the number of image files equals the number of story pages.
- Compare the expected inventory against (a) source images, (b) exported PDF pages, (c) approved pages, and (d) output masters. Record duplicates, omissions, bad ordering, empty/corrupt images, and inconsistent versions.
- Run `scripts/audit_issue.py`. Generate a machine-readable audit and contact sheet. Flag, don't silently fix, pixel size, aspect ratio, orientation, mode, ICC, and PDF page-box discrepancies.

**Stop/go gate:** The final PDF cannot be labeled complete while an expected unit is missing or its placement is unresolved. If a source PDF and ZIP disagree, explain the difference and use the explicit order manifest to resolve it.

## 3. Page-by-page visual and technical audit

For each unit, inspect the actual image, not only its metadata. Review at whole-page size and crops at near-print viewing scale. Log:

- narrative action, panel sequence, reading order, dialogue ownership, emotional beat, character identities, anatomy/acting, factions, locations, equipment, ships and damage;
- panel borders, gutters, crops, inconsistent margins, accidental distortion, invented/omitted artwork, missing end matter, repeated content;
- lettering text against exact scripted copy, including punctuation, tails, captions, SFX, unobstructed faces/actions, legibility and no unscripted writing;
- series visual cohesion: line weight, rendering detail, local contrast, saturation, black density, white point, lighting, neutral balance and faction palette;
- technical source size, visible pixel artifacts, blur, compression, ICC, clipping, and printer-specific safe zones.

Use objective comparisons plus editorial judgment. Not every stylistic variation is a defect; intentional lighting, faction colors, atmospheric depth and emotional tone must not be flattened for uniformity. Preserve skin tones and distinct faction identities.

## 4. Repair routing — smallest safe change

Categorize each unit explicitly:

| Classification | Action | Truthful status |
|---|---|---|
| `PASS_NATIVE` | Preserve approved full-detail master | Native approved master |
| `METADATA_ONLY` | Tag ICC/metadata if color values are known; verify visually | Metadata repair |
| `LETTERING_ONLY` | Repair typeset text/balloon/tail in an editable layer, matching script | Lettering correction |
| `COLOR_GRADE` | Apply controlled artwork grade using approved reference anchors; leave editable text untouched | Grade correction |
| `LOCAL_REPAIR` | Regenerate or retouch one faulty panel/prop/region with full references | Local reconstruction |
| `PAGE_REGEN` | Recompose/re-render the page from the exact recipe and full reference set at production-capable resolution | Native regeneration only if verified |
| `GENERATIVE_SR` | Use model-based super-resolution when native re-render is impossible and the user approves this alternative | Enhanced/upscaled derivative, not native re-render |
| `BLOCKED_REFERENCE` / `BLOCKED_TOOL` | Preserve work, document blocker, do not certify | Incomplete |

Critical distinctions:

- 2400x3840 pixel metadata does not establish that the image was natively drawn/rendered at that resolution. Setting a DPI tag does not create pixels. Scaling up an image does not restore unknown original detail. Model-based super-resolution hallucinates plausible details and cannot prove exact original detail.
- If the image generator outputs only 992x1586 despite an instructed 2400x3840 canvas, it did not create a native 2400x3840 artwork master. Never rename, relabel, or conceal that limitation. Either use a genuinely production-capable pipeline, select an explicitly approved enhanced derivative, or mark the page blocked.
- Do not stretch or squeeze to hit the requested aspect ratio. Use a recomposition/new render or a reviewed extension/crop with essential content, dialogue, and panel topology protected.
- Diffusion-based page generation often alters text and faces. Render/repair art using exact visual references, and preserve final lettering as editable/vector text, placed from script when feasible. Audit every balloon after regeneration; never treat prompt wording as proof of lettering correctness.
- Preserve original approved pages and never overwrite them when making new candidates. Record the source and method of every replacement.

## 5. Character/style/continuity reference gate

For every new generation, supply: (a) approved page-style example, (b) actual reference pixels for each recurring visible character, (c) material factions, (d) every visible named established ship/vehicle, (e) recurring settings, (f) immediately preceding approved page when physical state continues, and (g) exact assembled page recipe. Re-supply references on every generation call; never presume a tool retains an earlier call's images.

Check physical geography and left/right orientation, sizes, costume and equipment state, damage/repairs, who caused the current action, who knows what, and the final beat. Unknown technology stays consistent with the series' established rules. Use local/region edits when possible, then retest adjacent affected pages to prevent cascading continuity errors.

## 6. Technical master and color policy

Produce one authoritative, lossless, approved image master per unit, adhering to that unit's series-config page-type standard. Interior defaults: portrait 5:8, 2400x3840 px, 8-bit RGB, embedded sRGB, PNG, no bleed or artificial margins. Covers and foldouts may have separate specified geometry. Do not conflate image masters with print derivatives.

- Convert source profiles into the declared working/output profile with actual color management when appropriate, not by merely labeling unknown color values as sRGB. If untagged, establish source assumptions and log the uncertainty.
- Choose multiple approved color anchors for different environments. Match overall print intent (black floor, highlight headroom, midtone density, chroma, saturation, skin-tone integrity), not every page to the same histogram.
- Keep lettering/linework protected from color grading wherever layer separation exists. Check shadows on phones and neutral proof displays, then check print proofs under the selected output profile if printing.
- Check at actual print scale: 2400 px across 5 inches is 480 nominal pixels per inch; it says nothing about whether original texture was genuinely resolved at 480 ppi.
- Log transformation provenance: true natively rerendered, inpainted, color-corrected, or AI-enhanced. A standardized canvas is not equivalent to a quality pass.

## 7. Assembly and publication derivatives

Construct the collected edition only from approved ordered masters, not low-resolution originals or previews. Require the expected-unit manifest and compare it to page count, image count, PDF count, and sequence. `scripts/assemble_issue.py` can build a uniform-trim digital/proof PDF and a checksum-linked ZIP from masters that pass the declared gates.

- Digital/proof PDF trim dimensions must be explicit and uniform where required. Never mistake inconsistent input PDF page boxes for a proper print specification.
- Print-ready export requires a separately documented vendor's requirements: bleed (if needed), safe area, trim/crop marks, ICC/CMYK policy, spine, wraparound cover, binding, embedded fonts, single/page spreads, PDF/X flavor, etc. Do not label a trim-size proof as press-ready.
- The master image must remain lossless; publication-specific size/color/bleed changes belong in separate derivatives.
- After assembly, render every PDF page back to images and inspect the full sequence, including first/last and unusual aspect-ratio pages. Verify no missing pages, blank pages, cut balloons, clipping, stretching, incorrect rotation, or illegible typography.

## 8. Independent quality gates

Issue passes only if:

- **INVENTORY:** every expected item is present exactly once, in authoritative order; all source conflicts resolved;
- **CONTINUITY:** identities, factions, named ships, settings, state, actions, causal ownership and story beats visually pass;
- **LETTERING:** human-verified word-for-word against assembled scripts, correct speaker, bubbles, tails and order, no invented writing;
- **ARTWORK:** composition, tonal consistency, panel geometry, important edge safety and actual visual quality pass;
- **TECHNICAL:** image mode, dimensions, aspect, embedded output ICC, decode, and any stated printer rules pass;
- **ASSEMBLY:** page order/count/PDF dimensions and rendered output pass;
- **PROVENANCE:** source hash, method, review and approval status recorded for each master;
- **PERSISTENCE:** complete deliverables saved to approved durable destination, independently re-opened and checksum-verified.

A script may certify TECHNICAL and portions of INVENTORY/ASSEMBLY. Automated checks do not certify original detail, visual continuity, color taste, lettering accuracy, or editorial approval. A final file must have its human/editorial review status stated honestly.

## 9. Durable delivery protocol (mandatory)

- Make outputs in staging; use atomic writes and validate each PNG can be fully decoded (not just its header).
- Complete and verify the PDF and archive. Write `release-manifest.json`: filenames, unit IDs, status, technique, dimensions/profile, source/master SHA-256, approval, and PDF/archive SHA-256.
- Persist to an approved durable user-accessible location, not only temporary scratch. Verify remote upload completed; read back metadata/checksum or download/reopen when supported.
- Do not delete/overwrite a different file to make space unless the user explicitly authorizes that deletion/replacement. Storage-full errors mean `PERSISTENCE_FAILED`, not success.
- Show a verified contact sheet plus links/attachments only to paths confirmed to exist in the current session. Never invent old sandbox links. If attachment/UI limits prevent showing every page, provide the verified PDF and archive instead of falsely claiming images were displayed.
- State clearly what is native re-render, enhanced derivative, unchanged approved, and blocked; what has and has not received a human visual/lettering audit; and whether print vendor certification was performed.
- Only call the job complete after all requested outputs are verifiably accessible to the user.

## 10. Recovery after interruption

Work per page with a resumable manifest: source → in_progress → generated → decoded → editorial_pass → approved → persisted → assembled → released. On restart, discover persisted work from hashes, not prior conversation assurances. Reprocess only incomplete/failed units. Never assume a previous response's scratch directory exists; confirm each path and remote destination anew.

## Command reference

```bash
pip install -r requirements.txt
python scripts/audit_issue.py --source /path/issue.zip --pdf /path/issue.pdf \
  --config examples/series-config.json --out /path/audit
python scripts/assemble_issue.py --manifest /path/approved-manifest.json \
  --config examples/series-config.json --out /path/delivery --release
```

`--release` requires declared approval gates; otherwise build a clearly marked proof (`--proof`). See README for schema and use. Neither helper can regenerate art. Generative image production remains an explicit, audited creative step between audit and assembly.
