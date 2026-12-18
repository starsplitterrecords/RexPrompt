# OPS-0018: moving draft images out of plain git (plan only)

**Status:** This is a plan. Nothing has been moved. The current storage stays in use until the publisher approves a replacement and it is built.
**Prepared by:** ENG, 2026-12-18, from RexPrompt main `4385b2e2`.
**Scope:** The approved production drafts under `production/drafts/`. Reference Keeper images (`production/references/`) are stored the same way, so the chosen option can be applied to them afterwards.

## Requirements

Every option has to keep these working:

1. **Browser upload.** The assembler (`index.html` → `visuals-core.js` `uploadApprovedDraft`) stores an image and its manifest entry from the browser with the GitHub Git Data API, using the publisher's session token.
2. **Raw readback.** `issue-publishing.js` downloads each approved page from `raw.githubusercontent.com/.../RexPrompt/main/<image>` to build the draft PDF and ZIP. It already refuses files that turn out to be Git LFS pointers. The uploader previews a new upload at `raw.githubusercontent.com/.../<commitSha>/<image>`. IMG work-order packaging (`build_work_order_package.py`), the review PDFs, mastering and the lock read the same files from a local checkout.
3. **GitHub Pages.** The app is served at `starsplitterrecords.github.io/RexPrompt/`. Draft thumbnails load from relative Pages paths (`draftImageUrl`).
4. **approved_bytes_lock.** `tools/approved_bytes_lock.cjs` and the "Approved images" and "Refresh production dashboard" workflows compare each approved image's Git blob SHA-1 with `tools/fixtures/approved-draft-blob-locks.json`. Approved bytes must stay byte-identical.

## Current numbers (measured 2026-12-18)

| Measure | Value |
|---|---|
| RexPrompt size on GitHub (API `size`) | 3,596,995 KiB = **3.43 GiB (3.68 GB)** |
| Drafts at the tip (`production/drafts/`) | 583 files, **1.95 GiB (2.09 GB)**; 580 approved images, about 3.4 MiB each |
| Reference images at the tip (`production/references/`) | 1.06 GiB |
| Whole tip | 3.04 GiB |
| Draft blobs in history | 1,223 blobs, 2.41 GiB (replaced drafts stay in history) |
| Draft image adds or changes, last 30 days | 438 |
| Manifest commits, last 30 days | 122 |
| Workflow runs, last 30 days | Approved images (lock) 148 · Refresh dashboard (runs `lock update`, reads images) 329 · Review PDFs 325 · Pages builds 662 |
| Pages build time (latest) | about 8 minutes (18:52 to 19:00 UTC) |

**GitHub limits** (GitHub docs, read today from the `github/docs` source):
- Repositories: ideally under 1 GB, and under 5 GB is "strongly recommended". Git warns on files over 50 MiB and blocks files over 100 MiB.
- Pages: the source repository has a recommended limit of 1 GB. **A published site may be no larger than 1 GB.** Soft bandwidth limit of 100 GB/month.

**Where this is heading.** The publisher expects about 300 more pages. At about 3.4 MiB each, that adds about 1.0 GiB at the tip and pushes the GitHub size to about 4.5 GiB, close to the 5 GB line. Replacements add more. The published Pages site already contains drafts and references, about 3 GiB, which is three times the documented 1 GB limit. Deploys still succeed today, but GitHub can enforce that limit at any time. That is the more urgent risk.

---

## Option (a): separate image-store GitHub repositories

Images move to companion public repos (for example `starsplitterrecords/RexPrompt-drafts-01`, then `-02`). Each repo is kept small and holds images only. The manifest stays in RexPrompt and gains an `imageRepo` field; an entry without it still means RexPrompt.

- **Cost:** $0. Git storage and transfer on GitHub repos are not metered.
- **Quotas:** Each store repo should stay under the 1 to 5 GB guidance. Plan to roll over to a new repo at about 2 GB, which is roughly 600 pages, so the 1.95 GiB now plus about 300 new pages fits in two repos. Pages stays off on the store repos, so the 1 GB published-site limit doesn't apply. `raw.githubusercontent.com` rate-limits unauthenticated requests (GitHub publishes no exact number). Current use is low: about 30 fetches for one issue export.
- **Credentials:** None new. The publisher's token must also have Contents read/write on the store repos; a fine-grained PAT needs those repos added. CI needs no secret to read public repos.
- **How each requirement holds:**
  - *Browser upload:* the same Git Data API calls go to the store repo, followed by a second commit in RexPrompt for the manifest.
  - *Raw readback:* `raw.githubusercontent.com/starsplitterrecords/<store>/<sha>/<image>`. These URLs already send `access-control-allow-origin: *` (checked today on a current draft).
  - *Pages:* the app still runs from Pages. Images load from the raw URLs instead of relative paths, and the published site shrinks by about 2 GiB.
  - *Lock:* the bytes are identical, so the Git blob SHA-1s are identical. Every lock record keeps its value; only the path it resolves through changes.
- **Migration steps:**
  1. The publisher creates `RexPrompt-drafts-01` (public, like RexPrompt) and adds it to the upload token.
  2. ENG copies the tip images there with ordinary commits, one series per push. This keeps each push well under GitHub's 2 GB push limit; the largest series is `rex-fleet` at 376 MB. ENG then verifies every blob SHA against the lock file.
  3. ENG adds one shared resolver (`entry` → local path in the RexPrompt checkout or `.image-stores/<repo>/`, or a raw URL) and switches the readers to it: `visuals-core.js`, `issue-publishing.js`, `approved_bytes_lock.cjs`, `issue_readiness.cjs`, `check_approved_images.py`, `build_work_order_package.py`, `export_review_pdfs.py`, `build_complete_book.py`, `export_globalcomix.py`, `grade_issue_masters.py`, the mastering tools and `build_portfolio_source_quality.cjs`. Workflows that read images add `actions/checkout` steps for the store repos.
  4. The uploader writes the image commit to the current store repo first, then the manifest commit (`imageRepo`, `image`, `commitSha`) to RexPrompt.
  5. Backfill `imageRepo` on existing entries with a tool, and confirm that the lock check passes through the resolver.
  6. Delete `production/drafts/**` images from the RexPrompt tip in a normal commit. History is not rewritten.
- **What breaks or changes:**
  - Upload is two commits in two repos and is no longer atomic. If the second commit fails, an unreferenced image is left in the store repo. That is harmless, because the manifest stays the authority.
  - Offline tools need the store repos checked out next to RexPrompt.
  - The RexPrompt GitHub size stays at about 3.4 GiB because history is kept, but it stops growing by about 1 GiB per 300 pages. Shrinking it means a history rewrite and force-push. That would change every commit SHA and break existing clones, so it is a separate publisher decision and not part of this plan.

## Option (b): object storage (Cloudflare R2, or S3 and similar)

Images go into a bucket with content-addressed keys (`drafts/<series>/<issue>/<unit>-<blobsha>.png`), so a stored object is never overwritten. A public custom domain serves them for reading. The browser uploads through short-lived presigned PUT URLs from a small signing service, such as a Cloudflare Worker.

- **Cost, Cloudflare R2** (Cloudflare docs, read today): Standard storage costs $0.0185/GB-month for new subscriptions from 2027-01-01 (current subscribers keep $0.015 until 2027-03-15). Egress is free. Class A (writes) cost $4.50 per million and Class B (reads) $0.36 per million. The free tier covers 10 GB-month of storage, 1 million Class A and 10 million Class B requests per month. Today's 2.1 GB plus about 1 GB of new pages fits inside the free tier, so the cost is **$0/month**. At 20 GB it would be about $0.19/month.
- **Cost, AWS S3** (AWS list prices from memory; aws.amazon.com could not be reached from this session, so re-check before choosing): S3 Standard costs about $0.023/GB-month. Internet egress is about $0.09/GB beyond the first 100 GB a month. CI would pull about 2 GB on each of about 477 image-reading runs a month, roughly 950 GB/month, so egress makes S3 cost real money. R2 is the only object store here worth considering.
- **Quotas:** The `r2.dev` public URL is rate-limited and meant for development only, so production needs a custom domain on Cloudflare. Bucket and request limits are far above what this project uses.
- **Credentials:**
  - A Cloudflare account with billing.
  - A domain on Cloudflare DNS.
  - An R2 API token held only as a Worker secret.
  - The Worker must authenticate the publisher, for example by checking the GitHub token against the GitHub API for write access to RexPrompt before it signs an upload.
  - A CORS policy on the bucket.
  - CI reads the public domain and needs no secret.
- **How each requirement holds:**
  - *Browser upload:* a new path (get a signed URL, PUT the image, then commit the manifest through the Git Data API as today).
  - *Raw readback:* the custom-domain URLs replace raw URLs. This is no longer `raw.githubusercontent.com`.
  - *Pages:* the app still runs from Pages, and images load cross-origin.
  - *Lock:* CI downloads each image and computes the same Git blob SHA-1 (`blob <len>\0` + bytes), so the lock values carry over unchanged.
- **Migration steps:** Set up the account, domain, bucket and CORS; build and deploy the Worker; upload the tip images and verify their SHAs against the lock. Then the same resolver and reader changes as (a) step 3, with readers downloading over HTTPS or syncing to a local cache. Then switch the uploader, backfill an `imageUrl` or key field, and delete images from the tip.
- **What breaks or changes:**
  - A second vendor and a running service (the Worker) now have to be maintained, monitored and paid for.
  - Uploads stop when the Worker or its token breaks.
  - Every offline tool has to download images before it runs.
  - Approval history is no longer all in git: the bucket has no commit log, so deletions and overwrites must be prevented by key design and bucket policy.

## Option (c): Git LFS in RexPrompt

`production/drafts/**` images are tracked by LFS, and git stores small pointer files instead.

- **Cost and quotas** (GitHub docs, read today): the personal account (`starsplitterrecords` is a user account) gets **10 GiB of storage and 10 GiB of bandwidth a month** free. Bandwidth counts every download, including GitHub Actions checkouts with `lfs: true`. Overage is metered (about $0.07/GiB-month for storage and $0.0875/GiB for bandwidth per GitHub's pricing calculator; the calculator page couldn't be read from this session). With a $0 budget, LFS is blocked for the rest of the month once the quota runs out. The lock and dashboard workflows alone (477 runs over the last 30 days, about 2 GiB each) would need roughly **950 GiB/month**. That is about 95 times the free bandwidth, or about $80/month, unless CI stops checking every image.
- **Credentials:** None new for git. A browser upload path would need something new (see below).
- **How each requirement holds:**
  - *Browser upload:* **breaks.** The Git Data API creates ordinary git blobs, not LFS objects. Uploading to LFS goes through the LFS batch API on `github.com`, which a page on another origin can't call directly. Fixing that needs a proxy service or an Actions-based upload, so (c) also needs a hosted service like (b).
  - *Raw readback:* **breaks.** `raw.githubusercontent.com` returns the pointer file, not the image. `issue-publishing.js` already throws "is a Git LFS pointer" in that case. LFS content is served from a different host (`media.githubusercontent.com`), and every reader would have to switch to it.
  - *Pages:* **breaks.** GitHub's docs say "Git LFS cannot be used with GitHub Pages sites", so draft thumbnails would load pointer text.
  - *Lock:* **changes meaning.** The Git blob in the tree becomes the pointer, so blob SHAs no longer match the lock. The check would have to hash the downloaded content (the same formula over the real bytes) after `git lfs pull` in every run that needs it, which is where the bandwidth goes.
- **Migration steps:**
  - Add `.gitattributes` and re-add the tip images as LFS objects in a normal commit (no history rewrite, so the GitHub size stays at about 3.4 GiB).
  - Switch readers to `media.githubusercontent.com` or to `git lfs pull`, and build the upload proxy.
  - Change the lock to hash content.
  - Add `lfs: true` to the workflows that need images.
  - `git lfs migrate import --everything` would shrink history, but it is a full history rewrite and force-push.
- **What breaks or changes:** All four requirements need rework, and two of them (Pages and browser upload) can't be met with LFS alone. Cost scales with every CI run.

---

## Comparison

| | (a) Store repos | (b) R2 | (c) Git LFS |
|---|---|---|---|
| Monthly cost at current plus 300 pages | $0 | $0 (free tier) | about $80 in bandwidth at current CI use |
| Browser upload | Same API, second repo | New signed-upload service | Breaks; needs a proxy service |
| Raw readback | Same host (raw.githubusercontent) | New host (custom domain) | Breaks on raw; needs media host |
| GitHub Pages | Works; site shrinks by 2 GiB | Works; site shrinks by 2 GiB | Breaks for images |
| approved_bytes_lock | Same SHA values, new path | Same SHA values, download first | SHA meaning changes |
| New credentials | Add store repos to token | Cloudflare account, domain, Worker secret | Upload proxy credentials |
| New infrastructure | None | Worker and bucket | Proxy |
| Growth headroom | Add a repo every about 2 GB | Effectively unlimited | Bounded by LFS quota and budget |

## Recommendation

**Option (a), separate image-store repos.** It is the only option that keeps all four requirements on the same APIs and hosts used today. It costs nothing and needs no new vendor or running service. It carries the approved-bytes lock over with every SHA unchanged, because the bytes don't change. It also takes about 2 GiB of drafts out of the Pages site, which is already over GitHub's 1 GB published-site limit. Git LFS is ruled out because it breaks Pages, raw readback and browser upload. R2 is the fallback if the image library ever outgrows a handful of repos. The work can start with the publisher creating `RexPrompt-drafts-01` and adding it to the upload token; until then, storage stays as it is.
