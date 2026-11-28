# Approved production draft byte locks

Every approved production draft in `production/drafts/manifest.json` is locked to its exact bytes in `tools/fixtures/approved-draft-blob-locks.json`. Each lock stores the image path and its Git blob SHA-1, the same value `git hash-object` reports. This detects accidental replacement of a valid image at the same path, not only broken headers.

Since 2026-11-28 (OPS-0026) the lock maintains itself:

- **New approvals are locked automatically.** The "Refresh production dashboard inventories" workflow runs `node tools/approved_bytes_lock.cjs update` whenever drafts change on `main`, and commits the updated lock with the refreshed inventories. No manual baseline step remains.
- **Only real changes fail.** The "Approved-bytes lock" workflow runs `node tools/approved_bytes_lock.cjs check`. It fails if an already-locked image changed, moved, disappeared, or was removed from the manifest. New, not-yet-locked approvals are reported, not failed.
- **Authorized replacements are recorded.** When an approved image is intentionally replaced, for example by recovering a complete original, run:

  ```bash
  node tools/approved_bytes_lock.cjs accept <manifestKey> --reason "Recovered complete original from the image system (OPS-0025)"
  ```

  The previous hash, path, date and reason are kept in the record's `replaced` history.

The lock does not judge composition, likeness or lettering, and it confers no creative approval. Released images in StarSplitterVisions are outside its scope.
