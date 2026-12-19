# Reference Keeper — portfolio-wide intake and retrieval

Keeper stores visual reference images in RexPrompt; it does not grant creative approval, assemble references into recipes, or publish anything to StarSplitterVisions.

## Inventory and authority

- Canonical series IDs follow RexPrompt index.html seriesId(show): use an explicit seriesId when present; for legacy shows without one, derive the ID from the normalized seriesName (not individual issue titles). All registered series can use Keeper, including those with no entries yet.
- The sole manifest is production/references/reference-keeper-manifest.json (schemaVersion 1). Each entry has a stable key, seriesId, seriesName, type, name, image, mimeType, sourceFilename and updatedAt.
- Categories: character, setting, vehicle, item.
- Optional links: `characters` lists the character IDs a reference shows; `settings` lists the setting IDs (keys of the series' `settings.json`) a setting or landmark reference serves. `tools/build_work_order_package.py` attaches an entry with `settings` only to the units set there; since #841 no entry goes to every package (see the builder's docstring for how other entries route). `checkManifest` checks the shape of `settings`, and checks that each ID exists when given the series' setting IDs (`tools/test_setting_references.cjs`). Keep `production/references/SERIES_ID/keeper/characters-from-released.json` in step with the manifest.
- Files: production/references/SERIES_ID/keeper/CATEGORY/REFERENCE_NAME.png (or .jpg/.webp).
- Existing valid identity corrections, approved references and released canon remain unchanged; historical keys may differ from current name slugs. Never register the known malformed Division Threshold Checkpoint 9 image.

## One safe intake contract for new recovery work

1. Establish the exact series, category, identity, original durable source and explicit approval. A discovered image is not automatically canonical.
2. Retrieve original binary bytes. Do not upload a thumbnail, URL, chat text, base64 text file, recompressed stand-in or resampled image.
3. Store a reference from the Keeper UI. Enter a nonempty name (maximum 120 characters), correct registered series and category, and select the JPEG, PNG or WebP. Image must be at most 50 MB. The actual magic/signature, MIME label and filename extension must match.
4. The shared reference-keeper-contract.js enforces ID construction, safe paths, duplicate identities, file destination collision checks, canonical series IDs and binary checks. Existing IDs are stable: use the card's Replace control to replace an already registered identity.
5. The UI reads fresh GitHub main and the current manifest inside the serialized write lane; validates the entire manifest, stores the original bytes as a Git blob, and commits the binary and manifest atomically. A concurrent non-fast-forward update retries from fresh main; it never silently recreates a missing manifest.
6. Refresh Library to verify the correct series and category, search by name/ID/source filename, and enlarge the original preview. A failed preview is explicitly reported instead of counted as a success.
7. Run `node tools/test_setting_references.cjs` before merging any chat-based import PR. Do not create a second manifest format or overwrite an unrelated stored image.

## Exact-byte retrieval

1. Resolve a record using its exact manifest key, series and category.
2. Read the original bytes from Git at the entry's `image` path on main, for example `git show origin/main:IMAGE_PATH > original.png`. Confirm the Git blob SHA (`git rev-parse origin/main:IMAGE_PATH`), byte count and MIME against the stored file. (The IMG Binary Readback workflow and tools/prepare_img_readback.cjs were retired on 2026-11-28, RexPrompt #409.)
3. Bring actual pixels into the IMG session before visual continuity work. GitHub text API output, metadata, remembered images or a URL alone are not image-pixel inspection.

## Validation and scope

Run:
- node tools/test_setting_references.cjs

It runs `checkManifest` from reference-keeper-contract.js over the whole manifest: keys and entry IDs, registered series, categories, names, source filenames, safe series/category image paths, MIME and file-extension agreement, reused image paths, duplicate normalized identities and `settings` shape and IDs. It also runs in the "Validate page assembly" workflow when the manifest, the contract or a keeper record changes. `tools/test_build_work_order_package.py` checks that page packages pick up the right Keeper sheets.

`checkManifest` does not open the image files. Image signatures are checked at intake by `planIntake` in the same contract. The earlier portfolio validators and tests (validate_reference_keeper.cjs, test_reference_keeper_series.cjs, test_keeper_curated_byte_identity.cjs, test_keeper_portfolio.cjs, test_keeper_render.cjs and audit_asset_recovery.cjs) were retired on 2026-11-28 (RexPrompt #409).

## Distinguish registered integrity from outstanding historical recovery

A passing audit means every *registered Keeper reference* resolves correctly. It does not prove that every historical original exists. Missing or unavailable source references, exploratory generations, and recovered images without explicit approval remain separately tracked under the portfolio recovery backlog (RexPrompt issue #315); never manufacture replacements or promote unclassified work.
