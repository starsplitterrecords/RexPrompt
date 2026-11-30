#!/usr/bin/env node
'use strict';
// OPS-0056: duplicate refusal and publisher clear for approved drafts.
// Runs the shared guard functions and a scripted `approved_bytes_lock.cjs
// clear` against a scratch manifest in a temporary directory.
//   node tools/test_approved_draft_guard.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const guard = require('../approved-draft-guard.js');

const blobSha = data => crypto.createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex');
const entry = (recipeId, image) => ({ seriesId: 's', issueId: 'i', recipeId, status: 'approved-production-draft', image });

// Duplicate detection
{
  const drafts = { 's::i::A': entry('A', 'production/drafts/s/i/a.png'), 's::i::B': entry('B', 'production/drafts/s/i/b.png') };
  const shas = { 'production/drafts/s/i/a.png': 'aaa', 'production/drafts/s/i/b.png': 'bbb' };
  assert.equal(guard.findDuplicate(drafts, shas, 's::i::C', 'ccc'), null, 'new bytes are accepted');
  assert.equal(guard.findDuplicate(drafts, shas, 's::i::A', 'aaa'), null, 're-uploading the same unit is not a duplicate');
  const dup = guard.findDuplicate(drafts, shas, 's::i::C', 'bbb');
  assert.equal(dup.key, 's::i::B', 'bytes of another unit are refused');
  const msg = guard.duplicateMessage('C', dup);
  assert.match(msg, /already the approved draft for B/);
  assert.match(msg, /cast page/);
}

// Clear in memory
{
  const manifest = { drafts: { 's::i::A': entry('A', 'production/drafts/s/i/a.png') } };
  const lock = { records: { 's::i::A': { image: 'production/drafts/s/i/a.png', gitBlobSha: 'aaa', lockedAt: '2026-01-01' } } };
  assert.throws(() => guard.clearDraft(manifest, lock, 's::i::A', { reason: ' ' }), /reason/);
  assert.throws(() => guard.clearDraft(manifest, lock, 's::i::X', { reason: 'r' }), /no approved draft/);
  const out = guard.clearDraft(manifest, lock, 's::i::A', { reason: 'wrong image', at: '2026-11-30' });
  assert.equal(out.image, 'production/drafts/s/i/a.png');
  assert.deepEqual(manifest.drafts, {});
  assert.deepEqual(lock.records, {});
  assert.deepEqual(lock.cleared, [{ key: 's::i::A', image: 'production/drafts/s/i/a.png', gitBlobSha: 'aaa', clearedAt: '2026-11-30', by: 'publisher', reason: 'wrong image' }]);
}

// Scripted CLI run against a scratch repo layout
{
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'approved-guard-'));
  try {
    fs.mkdirSync(path.join(root, 'tools/fixtures'), { recursive: true });
    fs.mkdirSync(path.join(root, 'production/drafts/s/i'), { recursive: true });
    fs.copyFileSync(path.join(__dirname, 'approved_bytes_lock.cjs'), path.join(root, 'tools/approved_bytes_lock.cjs'));
    fs.copyFileSync(path.join(__dirname, '../approved-draft-guard.js'), path.join(root, 'approved-draft-guard.js'));
    const same = Buffer.from('same-bytes');
    fs.writeFileSync(path.join(root, 'production/drafts/s/i/a.png'), same);
    fs.writeFileSync(path.join(root, 'production/drafts/s/i/b.png'), same);
    const manifestPath = path.join(root, 'production/drafts/manifest.json');
    const lockPath = path.join(root, 'tools/fixtures/approved-draft-blob-locks.json');
    fs.writeFileSync(manifestPath, JSON.stringify({ schemaVersion: 1, drafts: { 's::i::A': entry('A', 'production/drafts/s/i/a.png'), 's::i::B': entry('B', 'production/drafts/s/i/b.png') } }));
    fs.writeFileSync(lockPath, JSON.stringify({ schemaVersion: 1, records: {} }));
    const run = (...args) => execFileSync(process.execPath, [path.join(root, 'tools/approved_bytes_lock.cjs'), ...args], { encoding: 'utf8', stdio: 'pipe' });

    run('update');
    run('check');
    // Removing an approval without the clear command still fails the lock.
    const saved = fs.readFileSync(manifestPath);
    const m = JSON.parse(saved); delete m.drafts['s::i::B']; fs.writeFileSync(manifestPath, JSON.stringify(m));
    assert.throws(() => run('check'), /approved draft removed/);
    fs.writeFileSync(manifestPath, saved);

    assert.throws(() => run('clear', 's::i::B'), /--reason/);
    run('clear', 's::i::B', '--reason', 'duplicate of A');
    assert.ok(!fs.existsSync(path.join(root, 'production/drafts/s/i/b.png')), 'image file removed');
    assert.ok(fs.existsSync(path.join(root, 'production/drafts/s/i/a.png')), 'other unit untouched');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.deepEqual(Object.keys(manifest.drafts), ['s::i::A']);
    const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
    assert.deepEqual(Object.keys(lock.records), ['s::i::A']);
    assert.equal(lock.cleared[0].key, 's::i::B');
    assert.equal(lock.cleared[0].gitBlobSha, blobSha(same));
    assert.equal(lock.cleared[0].reason, 'duplicate of A');
    run('check'); // a recorded clear passes the lock
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

console.log('approved-draft guard: all tests passed');
