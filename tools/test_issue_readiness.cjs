#!/usr/bin/env node
'use strict';
// Issue readiness: an issue with every unit approved is NOT READY while a unit
// is superseded or awaits disposition; storing a replacement resolves the item;
// malformed data fails `check`, NOT READY does not. Also checks the committed
// readiness data. Runs against a scratch repo layout in a temporary directory.
//   node tools/test_issue_readiness.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const R = require('./issue_readiness.cjs');

const entry = (recipeId, image) => ({ seriesId: 's', issueId: 'i', recipeId, status: 'approved-production-draft', image, mimeType: 'image/png', updatedAt: '2026-12-01T00:00:00Z' });

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'issue-readiness-'));
try {
  for (const d of ['tools/fixtures', 'production/drafts/s/i', 'operations']) fs.mkdirSync(path.join(root, d), { recursive: true });
  for (const f of ['issue_readiness.cjs', 'approved_bytes_lock.cjs']) fs.copyFileSync(path.join(__dirname, f), path.join(root, 'tools', f));
  fs.copyFileSync(path.join(__dirname, '../approved-draft-guard.js'), path.join(root, 'approved-draft-guard.js'));
  const write = (p, v) => fs.writeFileSync(path.join(root, p), typeof v === 'string' || Buffer.isBuffer(v) ? v : JSON.stringify(v, null, 2));
  write('production/drafts/s/i/a.png', 'bytes-a');
  write('production/drafts/s/i/b.png', 'bytes-b');
  write('production/drafts/manifest.json', { schemaVersion: 1, drafts: { 's::i::A': entry('A', 'production/drafts/s/i/a.png'), 's::i::B': entry('B', 'production/drafts/s/i/b.png') } });
  write('production/book-manifests.json', { issues: { 's::i': { seriesId: 's', issueId: 'i', units: ['A', 'B'] } } });
  write('tools/fixtures/approved-draft-blob-locks.json', { schemaVersion: 1, records: {} });
  write('operations/assignments.json', { assignments: [
    { id: 'OPS-0001', title: 'Re-letter A', status: 'queued', acceptance: [] },
    { id: 'OPS-0002', title: 'Old work', status: 'done', acceptance: [] }
  ] });
  const run = (tool, ...args) => execFileSync(process.execPath, [path.join(root, 'tools', tool), ...args], { encoding: 'utf8', stdio: 'pipe' });
  const readData = () => JSON.parse(fs.readFileSync(path.join(root, R.DATA_PATH), 'utf8'));
  run('approved_bytes_lock.cjs', 'update');

  // Fully covered, nothing recorded: READY.
  assert.match(run('issue_readiness.cjs', 'report'), /^READY +s::i: 2\/2 approved; 0 units not ready/m);

  // A superseded approved draft makes a fully covered issue NOT READY.
  run('issue_readiness.cjs', 'add', 's::i::A', '--kind', 're-letter', '--reason', 'Dialogue pass #1 not re-lettered', '--decision', '#1', '--ledger', 'OPS-0001', '--by', 'prod');
  const added = readData().open[0];
  assert.equal(added.draftBlobSha, R.blobSha(Buffer.from('bytes-a')), 'records the superseded draft bytes');
  assert.equal(added.recordedBy, 'prod');
  let report = run('issue_readiness.cjs', 'report');
  assert.match(report, /^NOT READY s::i: 2\/2 approved; 1 units not ready \(superseded\/open 1\)/m);
  assert.match(report, /re-letter: A/);

  // Awaiting disposition and issue-level decisions also block.
  run('issue_readiness.cjs', 'add', 's::i::B', '--kind', 'awaiting-disposition', '--reason', 'Return not recorded');
  run('issue_readiness.cjs', 'add', 's::i', '--kind', 'decision', '--reason', 'Credits page');
  report = run('issue_readiness.cjs', 'report', '--json');
  const row = JSON.parse(report).issues[0];
  assert.equal(row.verdict, 'NOT READY');
  assert.deepEqual(row.open, ['A']);
  assert.deepEqual(row.awaitingDisposition.sort(), ['(issue)', 'B']);
  assert.equal(row.issueItems, 1);
  assert.deepEqual(row.ledgerNamed, [], 'ledger signal only names units with full IDs');

  // The production audit reports the same verdict.
  {
    const ctx = R.context(root), data = readData();
    const x = R.issueReadiness('s::i', ['A', 'B'], { ctx, data, approvedOf: k => !!ctx.drafts[k] });
    assert.equal(x.verdict, 'NOT READY');
    // Drift: a changed dialogue flags an otherwise clear unit as possibly stale, until reviewed.
    const clear = { ...data, open: [] };
    const drift = new Map([['s::i::B', { state: 'changed', dialogueSha256: 'f'.repeat(64) }]]);
    const flagged = R.issueReadiness('s::i', ['A', 'B'], { ctx, data: clear, approvedOf: () => true, drift });
    assert.deepEqual(flagged.possiblyStale, ['B']);
    assert.equal(flagged.verdict, 'NOT READY');
    const reviewed = { ...clear, driftReviewed: [{ key: 's::i::B', dialogueSha256: 'f'.repeat(64), draftBlobSha: ctx.currentSha('s::i::B'), note: 'write-back', reviewedAt: '2026-12-14' }] };
    assert.equal(R.issueReadiness('s::i', ['A', 'B'], { ctx, data: reviewed, approvedOf: () => true, drift }).verdict, 'READY');
    const redialogued = new Map([['s::i::B', { state: 'changed', dialogueSha256: 'e'.repeat(64) }]]);
    assert.equal(R.issueReadiness('s::i', ['A', 'B'], { ctx, data: reviewed, approvedOf: () => true, drift: redialogued }).verdict, 'NOT READY', 'a later dialogue change lapses the review');
    // Frontier and byte duplicates: first missing unit in reading order, approved units after it,
    // and approved drafts with identical bytes.
    const frontier = R.issueReadiness('s::i', ['X', 'A', 'B'], { ctx, data: clear, approvedOf: k => !!ctx.drafts[k] });
    assert.equal(frontier.firstMissing, 'X');
    assert.deepEqual(frontier.approvedAfterGap, ['A', 'B']);
    assert.deepEqual(frontier.duplicates, []);
    const dupCtx = { ...ctx, currentSha: k => 'same' };
    assert.deepEqual(R.issueReadiness('s::i', ['A', 'B'], { ctx: dupCtx, data: clear, approvedOf: () => true }).duplicates, [['A', 'B']]);
    assert.equal(R.issueReadiness('s::i', ['A', 'B'], { ctx, data: clear, approvedOf: () => true }).firstMissing, null);
    assert.equal(R.dialogue('[SETTING]\nx\n[DIALOGUE]\nPanel 1 — A: "Hi."\n[CONTINUITY]\ny'), 'Panel 1 — A: "Hi."');
  }

  // Storing a replacement draft resolves the item through the lock's accept path.
  write('production/drafts/s/i/a.png', 'bytes-a-relettered');
  run('approved_bytes_lock.cjs', 'accept', 's::i::A', '--reason', 'Re-lettered per #1');
  let data = readData();
  assert.deepEqual(data.open.map(e => e.key).sort(), ['s::i', 's::i::B']);
  assert.equal(data.resolved.length, 1);
  assert.match(data.resolved[0].resolution, /replacement draft stored/);

  // A cleared draft keeps its item open until a new draft is stored.
  run('issue_readiness.cjs', 'add', 's::i::A', '--kind', 'redraw', '--reason', 'Regenerate');
  run('approved_bytes_lock.cjs', 'clear', 's::i::A', '--reason', 'publisher: regenerate');
  run('issue_readiness.cjs', 'prune');
  assert.ok(readData().open.some(e => e.key === 's::i::A' && e.kind === 'redraw'), 'no draft: still open');

  // Manual resolution for decisions and dispositions.
  assert.throws(() => run('issue_readiness.cjs', 'resolve', 's::i::B'), /--note/);
  run('issue_readiness.cjs', 'resolve', 's::i::B', '--note', 'publisher accepted the return', '--by', 'cos');
  data = readData();
  assert.ok(!data.open.some(e => e.key === 's::i::B'));
  assert.match(data.resolved.at(-1).resolution, /^cos: publisher accepted the return$/);

  // check: NOT READY passes; malformed data fails.
  run('issue_readiness.cjs', 'check');
  const good = fs.readFileSync(path.join(root, R.DATA_PATH));
  const bad = readData();
  bad.open.push({ key: 's::i::NOPE', kind: 'repaint', reason: '', ledger: 'OPS-9999', recordedAt: 'today', draftBlobSha: 'x' });
  write(R.DATA_PATH, bad);
  const err = (() => { try { run('issue_readiness.cjs', 'check'); } catch (e) { return e.stderr; } return ''; })();
  for (const m of ['unit not in the book manifest', 'kind must be one of', 'reason is required', 'OPS-9999 is not in', 'recordedAt', 'draftBlobSha']) assert.match(err, new RegExp(m));
  write(R.DATA_PATH, good);
  // A closed ledger item is a warning, not an error.
  run('issue_readiness.cjs', 'add', 's::i::B', '--kind', 'repair', '--reason', 'x', '--ledger', 'OPS-0002');
  assert.match(run('issue_readiness.cjs', 'check'), /WARN .*OPS-0002 is done/);
  // add refuses an unknown key without saving.
  assert.throws(() => run('issue_readiness.cjs', 'add', 'x::y::Z', '--kind', 'new', '--reason', 'x'), /unknown issue/);
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}

// The committed readiness data is well formed.
{
  const repo = path.resolve(__dirname, '..');
  const { errors } = R.validate(R.load(repo), R.context(repo));
  assert.deepEqual(errors, []);
}

console.log('issue readiness: all tests passed');
