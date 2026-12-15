#!/usr/bin/env node
'use strict';
// Approved-bytes lock (OPS-0026). Protects approved production drafts from
// silent change. New approvals are locked automatically; only a change to or
// removal of an already-locked approved image fails.
//
//   node tools/approved_bytes_lock.cjs check
//   node tools/approved_bytes_lock.cjs update
//   node tools/approved_bytes_lock.cjs accept <manifestKey> --reason "..."
//   node tools/approved_bytes_lock.cjs clear <manifestKey> --reason "..."
//
// check   Fails if a locked image is missing, moved or has different bytes,
//         or a locked approval was removed from the manifest. Unlocked new
//         approvals are reported, not failed.
// update  Locks every approved draft that is not yet locked. Never alters an
//         existing lock.
// accept  Re-locks one key whose bytes were intentionally replaced (for
//         example, recovering a complete original). Records the reason.
// clear   Publisher-initiated removal of one approved draft (OPS-0056): drops
//         the manifest entry, the image file and its lock record, and records
//         the clear under `cleared` in the lock file. The RexPrompt uploader's
//         "Clear Approved Draft" button makes the same change in one commit.
//
// update and accept also prune production/drafts/superseded.json: readiness
// items whose unit now holds a different approved draft move to `resolved`
// (tools/issue_readiness.cjs). Pruning never fails the lock.
//
// The lock uses Git's blob SHA-1, so it matches `git hash-object`.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const guard = require('../approved-draft-guard.js');

const root = path.resolve(__dirname, '..');
const LOCK = path.join(root, 'tools/fixtures/approved-draft-blob-locks.json');
const MANIFEST = path.join(root, 'production/drafts/manifest.json');

const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const blobSha = data => crypto.createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex');
const today = () => new Date().toISOString().slice(0, 10);

function hashOf(image) {
  const file = path.join(root, image);
  return fs.existsSync(file) ? blobSha(fs.readFileSync(file)) : null;
}

function check(lock, drafts) {
  const problems = [];
  for (const [key, rec] of Object.entries(lock.records)) {
    const draft = drafts[key];
    if (!draft) { problems.push(`${key}: approved draft removed from the manifest`); continue; }
    if (draft.image !== rec.image) { problems.push(`${key}: image moved from ${rec.image} to ${draft.image}`); continue; }
    const actual = hashOf(rec.image);
    if (actual === null) problems.push(`${key}: image file missing (${rec.image})`);
    else if (actual !== rec.gitBlobSha) problems.push(`${key}: approved image bytes changed (${rec.image})`);
  }
  const unlocked = Object.keys(drafts).filter(k => !lock.records[k]);
  return { problems, unlocked };
}

function save(lock) {
  fs.writeFileSync(LOCK, JSON.stringify(guard.sortedLock(lock), null, 2) + '\n');
}

function pruneReadiness() {
  if (!fs.existsSync(path.join(__dirname, 'issue_readiness.cjs'))) return;
  const result = require('./issue_readiness.cjs').pruneFile(root);
  if (result && (result.moved.length || result.lapsedReviews)) {
    console.log(`Readiness: ${result.moved.length} superseded items resolved by a stored replacement (${result.moved.map(e => e.key.split('::')[2] + ' ' + e.kind).join(', ')}); ${result.lapsedReviews} drift reviews lapsed.`);
  }
}

function main() {
  const [cmd, key] = process.argv.slice(2);
  const lock = readJson(LOCK);
  const drafts = readJson(MANIFEST).drafts;

  if (!cmd || cmd === 'check') {
    const { problems, unlocked } = check(lock, drafts);
    console.log(`APPROVED-BYTES LOCK: ${Object.keys(lock.records).length} locked, ${unlocked.length} new approvals not yet locked, ${problems.length} problems`);
    problems.forEach(p => console.error('CHANGED ' + p));
    if (problems.length) {
      console.error('An approved image changed or disappeared. If the change is an authorized replacement, run: node tools/approved_bytes_lock.cjs accept <key> --reason "..."');
      process.exitCode = 1;
    }
    return;
  }

  if (cmd === 'update') {
    let added = 0;
    for (const [k, draft] of Object.entries(drafts)) {
      if (lock.records[k]) continue;
      const sha = hashOf(draft.image);
      if (sha === null) { console.error(`SKIP ${k}: image file missing (${draft.image})`); continue; }
      lock.records[k] = { image: draft.image, gitBlobSha: sha, lockedAt: today() };
      added++;
    }
    if (added) save(lock);
    console.log(`Locked ${added} new approved drafts.`);
    pruneReadiness();
    return;
  }

  if (cmd === 'accept') {
    const i = process.argv.indexOf('--reason');
    const reason = i > 0 ? process.argv[i + 1] : '';
    if (!key || !reason) { console.error('accept needs <manifestKey> and --reason'); process.exitCode = 1; return; }
    const draft = drafts[key];
    if (!draft) { console.error(`${key} is not in the manifest`); process.exitCode = 1; return; }
    const sha = hashOf(draft.image);
    if (sha === null) { console.error(`${key}: image file missing`); process.exitCode = 1; return; }
    const prior = lock.records[key];
    lock.records[key] = {
      image: draft.image, gitBlobSha: sha, lockedAt: today(),
      replaced: [...(prior?.replaced || []), ...(prior ? [{ gitBlobSha: prior.gitBlobSha, image: prior.image, replacedAt: today(), reason }] : [])]
    };
    save(lock);
    console.log(`Re-locked ${key}: ${reason}`);
    pruneReadiness();
    return;
  }

  if (cmd === 'clear') {
    const i = process.argv.indexOf('--reason');
    const reason = i > 0 ? process.argv[i + 1] : '';
    if (!key || !reason) { console.error('clear needs <manifestKey> and --reason'); process.exitCode = 1; return; }
    const manifest = readJson(MANIFEST);
    if (!manifest.drafts[key]) { console.error(`${key} is not in the manifest`); process.exitCode = 1; return; }
    const { image } = guard.clearDraft(manifest, lock, key, { reason, at: today(), gitBlobSha: hashOf(manifest.drafts[key].image) });
    fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
    save(lock);
    if (image && fs.existsSync(path.join(root, image))) fs.unlinkSync(path.join(root, image));
    console.log(`Cleared ${key}: ${reason}`);
    return;
  }

  console.error(`Unknown command ${cmd}`);
  process.exitCode = 1;
}

main();
