> **Source document.** Supplied by the publisher on 2026-11-28 and stored verbatim. Its original bundled resources were not recovered. A new implementation reconstructed from this procedure is `tools/series_color.py`, applied in RexPrompt through `tools/grade_issue_masters.py` (see `docs/issue-mastering-production.md`). Not yet adapted to the current organization; see `operations/standards-adaptation-2026-11-28.md`.

---
name: grade-image-series
description: Color-finish and visually master a set of raster images so they read as one coherent issue, book, campaign, collection, or series while preserving intentional scene lighting and content. Use for color grading, color matching, saturation balancing, contrast and black-level normalization, white-point consistency, skin-tone consistency, issue-wide image mastering, series look development, print soft-proof preparation, or diagnosing why finished images look as if they came from different sources. Supports PNG, JPEG, TIFF, and WebP sequences; does not redesign, regenerate, re-letter, resize, crop, or alter image content unless separately requested.
---

# Grade Image Series

Create a coherent visual finish across an image sequence without flattening meaningful scene differences. Treat the operation like mastering an album: preserve each image's intent while aligning the collection's technical and aesthetic behavior.

## Non-negotiable rules

- Preserve pixels that define content: composition, faces, lettering, linework, logos, panels, captions, and dialogue.
- Never use a generative image model for color grading. Use deterministic, color-managed pixel transforms.
- Never overwrite source files. Write graded masters to a new directory.
- Keep source geometry, alpha, page order, and filenames unless the user separately requests structural changes.
- Do not apply one blanket filter to every image without a page-by-page visual review.
- Preserve motivated lighting. A night scene, emergency-red scene, warm interior, and daylight exterior should remain distinct.
- Separate creative grading from publication conversion. Do not guess a printer profile, bleed, or CMYK destination.
- Embed sRGB in archival RGB masters unless an explicit destination profile governs the job.

## Workflow

### 1. Establish the scope

1. Resolve the exact ordered image set and reject unrelated assets.
2. Read any supplied art direction, image standards, character references, brand palette, and printer specification.
3. Identify the authoritative sources and desired deliverables.
4. Record source format, dimensions, color profile, bit depth, alpha, and order.

If source identity, ordering, or output intent is ambiguous, stop before changing pixels.

### 2. Audit before grading

Run the bundled analyzer:

```bash
python scripts/series_color.py analyze INPUT_DIR \
  --output-dir WORK_DIR/audit \
  --contact-sheet WORK_DIR/audit/contact-sheet.jpg
```

Inspect both the statistics and actual pixels. Metrics reveal inconsistency but do not decide artistic intent.

Audit at least:

- black point, highlight ceiling, contrast, and clipping;
- overall and hue-specific saturation;
- white balance and neutral whites;
- skin-tone continuity for recurring people;
- repeated costume, product, vehicle, or faction colors;
- panel-border, gutter, caption, and speech-balloon whites;
- sharpness/noise differences that masquerade as color differences;
- embedded profiles and accidental mixed color spaces.

### 3. Build a visual hierarchy

Choose three kinds of references:

1. **Series anchor:** best expression of the overall visual identity.
2. **Scene-family anchors:** best examples of recurring lighting families, such as daylight, night, warm interior, cool technology, emergency red, or monochrome flashback.
3. **Identity anchors:** reliable skin tones, wardrobe colors, brand colors, recurring locations, and neutral whites.

Do not force every scene toward the series anchor. Match each image primarily to its scene family and secondarily to shared series behavior.

### 4. Define the grade

Create a grade plan from `references/grade-plan.md`. Use restrained corrections first:

- exposure and luminance placement;
- contrast and black density;
- highlight rolloff;
- overall saturation;
- temperature and tint;
- selective saturation for colors that exceed the series palette;
- protection of neutral whites and, when reliable, skin tones.

Prefer several small corrections over one large transform. Use per-file overrides for outliers.

### 5. Preview before mastering

Apply the plan to a preview directory:

```bash
python scripts/series_color.py apply INPUT_DIR GRADE_PLAN.json PREVIEW_DIR \
  --preview-max 1600
```

Create a contact sheet and compare:

- the sequence at thumbnail size for rhythm and consistency;
- adjacent pages/images at reading size;
- recurring faces and identity colors at 100%;
- darkest shadows and brightest highlights for clipping;
- lettering and neutral whites for contamination.

Revise the plan until outliers disappear without erasing scene differences.

### 6. Render archival masters

Render at native dimensions:

```bash
python scripts/series_color.py apply INPUT_DIR GRADE_PLAN.json OUTPUT_DIR
```

For lossy sources, default to PNG masters unless the user requires another format. Preserve alpha where present. Embed sRGB.

### 7. Validate

Run:

```bash
python scripts/series_color.py validate OUTPUT_DIR \
  --source-dir INPUT_DIR \
  --report WORK_DIR/validation.json
```

Then visually inspect a contact sheet rendered from the final masters. Validation must confirm:

- every expected image exists and decodes fully;
- dimensions and alpha match the corresponding source;
- filenames and ordering are intact;
- sRGB is embedded;
- no severe shadow or highlight clipping was introduced;
- text, logos, borders, and fine linework remain unchanged in shape;
- recurring people and identity colors remain credible;
- no image looks graded merely to make the metrics agree.

## Decision boundaries

- If images differ because of rendering style, line density, depth of field, or anatomy rather than color, report that separately. Color grading cannot repair structural inconsistency.
- If text or critical art is already damaged, do not hide it with grading. Escalate it as source repair.
- If any source is 16-bit, HDR, CMYK without a trustworthy ICC profile, or contains spot colors, do not use the bundled 8-bit sRGB renderer. Use a color-managed 16-bit finishing application and retain the same workflow and review gates.
- If the user requests print output, obtain the printer's ICC profile and specification before CMYK conversion or proofing.
- If the requested match would require changing content, distinguish color finishing from image editing and obtain explicit direction.

## Deliverables

Provide:

- graded archival masters in original order;
- before/after contact sheets;
- grade plan JSON;
- audit and validation JSON;
- a short finishing report naming the anchors, scene families, major corrections, unresolved source problems, and any printer-dependent work.

Do not present previews as final masters. Verify deliverables exist and are durable before claiming completion.

## Bundled resources

- `scripts/series_color.py`: analyze, preview, apply, and validate deterministic color transforms.
- `references/grade-plan.md`: grade-plan schema, parameter ranges, and example.
- `references/visual-review.md`: visual review criteria for sequence, identity, lettering, and print preparation.
