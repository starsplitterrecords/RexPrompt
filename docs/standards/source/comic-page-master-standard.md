> **Source document.** Supplied by the publisher on 2026-11-28 and stored verbatim. It is the full version of the summary in `docs/standards/comic-page-master-standard.md`. Not yet adapted to the current organization; see `operations/standards-adaptation-2026-11-28.md`.

# Star Splitter Visions — Comic Page Master Standard

This standard applies to all ordinary interior comic pages produced in this IMG project.

## Canonical Master

Every completed comic page must have the same master geometry:

* Orientation: Portrait
* Aspect ratio: 5:8
* Master dimensions: 2400 × 3840 pixels
* Color space: sRGB
* Color depth: 8-bit RGB
* Master file format: PNG
* Master quality: Lossless

The canonical finished asset is therefore:

**2400 × 3840 px, 5:8 portrait, sRGB PNG**

## Generation

Compose every page for a 5:8 portrait canvas from the beginning.

The generation tool may internally return a different pixel resolution. That is acceptable during generation, but the finished approved master must be normalized to 2400 × 3840 without distorting the artwork.

Never stretch or squeeze an image to force it into the correct dimensions.

If normalization is required, preserve the composition through appropriate cropping, extension, or high-quality resizing.

## Consistency

All ordinary pages in an issue must use identical:

* aspect ratio
* pixel dimensions
* orientation
* color space
* master file format

Do not allow page dimensions or aspect ratios to vary from one generated page to another.

## Edge Safety

Artwork may extend fully to the edge of the canvas.

However, important content should not depend on the extreme outer edge. Keep dialogue, captions, faces, critical actions, and other essential story information comfortably inside the page.

Do not add artificial white margins or print bleed to the master.

## Master Asset Rule

The PNG master is the authoritative visual asset.

Do not optimize, compress, resize, convert to JPEG, add print bleed, or otherwise prepare the image for a particular publishing platform inside the IMG production workflow.

Publication-specific derivatives are created separately from the approved master.

## Covers and Other Assets

This standard governs ordinary interior comic pages.

Covers, banners, thumbnails, promotional graphics, wraparound print covers, and other publication-specific assets may have different geometry and should follow their own production standards.

## Approval Gate

Before treating a page as an approved production asset or continuity reference, confirm:

* it is portrait;
* it is exactly 5:8;
* the master is 2400 × 3840 px;
* it is sRGB;
* the master is PNG;
* the artwork has not been distorted during normalization;
* essential content is not dangerously close to the outer edge.

**Core rule:** Every ordinary Star Splitter Visions interior page resolves to one identical 2400 × 3840, 5:8, sRGB PNG master. Publication derivatives are someone else's job.
