---
name: visions-release
description: Publish publisher-approved Star Splitter comic assets to StarSplitterVisions unchanged, update release metadata, and verify the release.
skillVersion: 2.0.0
---

> Adapted on 2026-11-28 from `docs/standards/source/visions-release.md` per the publisher's decisions recorded in `operations/standards-adaptation-2026-11-28.md`. The source document is the reference; this version governs the agents.

# Star Splitter Visions Release

Use this skill when approved Star Splitter comic assets are ready for release.

## Source of truth

Work from a current clone of:

`starsplitterrecords/StarSplitterVisions`

Inspect the current repository before publishing. Do not infer file paths, page numbering, or release state from memory.

`main` is the canonical released state.

## Publish approved work only

When the user approves pages, covers, or an issue:

- Publish the approved assets without changing them.
- Do not substitute drafts or alternate generations.
- Do not redraw or rewrite approved material unless asked.
- Treat the published version as canon for future continuity.

## Use the existing structure

Keep Visions assets under:

`sites/visions/`

Typical locations:

```text
sites/visions/public/images/pages/<series>/<issue>/page-###.jpg
sites/visions/public/images/covers/<cover>.jpg
sites/visions/public/issues/<series>/<issue>/<issue>.pdf
```

Runtime paths must use:

```text
/images/...
/issues/...
```

Do not use `/public/...` or `/intake/...` in runtime references.

Follow the repository's existing naming and folder conventions.

## Update release metadata

Update the relevant series file:

`sites/visions/src/content/series/<series-slug>.json`

Keep these synchronized where applicable:

- page numbers and image paths
- release order
- cover
- current release
- release date
- collected issue PDF
- homepage/current-release references

Use the existing schema. Do not restructure unrelated data.

## Release process

1. Identify exactly what the user approved.
2. Inspect current `main`.
3. Add the approved assets to their canonical locations.
4. Update the relevant series JSON.
5. Add or replace the collected issue PDF when applicable.
6. Update the published-asset manifest when the existing workflow calls for one.
7. Run the repository's existing validation/build checks.
8. Review the diff and remove unrelated changes.
9. Merge the approved release into `main` once the publisher's authorization is recorded in the operations ledger.
10. Verify the release with the build output and the deep release audit. This cloud environment cannot reach the public site, so ask the publisher to confirm the live release at http://star-splitter-visions.vercel.app.

## Verification

Before calling the release complete, verify:

- all intended pages appear
- page order is correct
- the correct cover is shown
- image and PDF links work
- the public site matches the approved material
- no unrelated content changed

If a released page is replaced, update the canonical asset and rebuild any collected issue that contains it.

## Canon rule

Once approved work is merged to `main` and verified on the public Visions site, it is the official released canon and should be used as the visual reference for future work.
