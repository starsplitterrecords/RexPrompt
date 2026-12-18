#!/usr/bin/env node
'use strict';
// OPS-0045: each approval records recipeSha256, the SHA-256 of the assembled
// recipe it was approved from. The browser hash must equal a plain SHA-256 of
// the text tools/assemble_recipes.cjs produces, so offline tools can compare.
//   node tools/test_recipe_hash.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const guard = require('../approved-draft-guard.js');

const root = path.resolve(__dirname, '..');
const sha256 = t => crypto.createHash('sha256').update(t, 'utf8').digest('hex');

(async () => {
  assert.equal(await guard.recipeSha256(''), null);
  assert.equal(await guard.recipeSha256(undefined), null);
  assert.equal(await guard.recipeSha256('abc'), 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  assert.equal(await guard.recipeSha256('“Où?” — ✦'), sha256('“Où?” — ✦'), 'non-ASCII text hashes as UTF-8');

  const base = { seriesId: 's', issueId: 'i', recipeId: 'A', image: 'production/drafts/s/i/a.png', mimeType: 'image/png', updatedAt: '2026-12-18T00:00:00.000Z' };
  assert.deepEqual(guard.approvalEntry(base), { ...base, status: 'approved-production-draft' }, 'no hash: field omitted, entry unchanged');
  const h = 'a'.repeat(64);
  assert.deepEqual(guard.approvalEntry({ ...base, recipeSha256: h }), { ...base, status: 'approved-production-draft', recipeSha256: h });

  // The browser exposes the same assembly the offline tools use (no manual notes).
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /recipeText:\(\)=>assembleScene\(s,st,n,\{includeManual:false\}\)/, 'index.html build() exposes recipeText with includeManual:false');

  // A real approved unit: hash of the assembled recipe equals plain SHA-256.
  const drafts = JSON.parse(fs.readFileSync(path.join(root, 'production/drafts/manifest.json'), 'utf8')).drafts;
  const d = drafts['low-tide::low-tide-c01::LT_C01_P01'] || Object.values(drafts)[0];
  const issue = d.seriesId + '::' + d.issueId;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'recipe-hash-'));
  try {
    const rq = path.join(tmp, 'rq.json'), out = path.join(tmp, 'out.json');
    fs.writeFileSync(rq, JSON.stringify({ issues: { [issue]: [d.recipeId] } }));
    execFileSync(process.execPath, [path.join(root, 'tools/assemble_recipes.cjs'), rq, out]);
    const text = JSON.parse(fs.readFileSync(out, 'utf8')).issues[issue].units[d.recipeId].text;
    assert(text && text.length > 100, 'assembled recipe text for ' + d.recipeId);
    const got = await guard.recipeSha256(text);
    assert.match(got, /^[0-9a-f]{64}$/);
    assert.equal(got, sha256(text));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  console.log('recipe hash: ok');
})().catch(e => { console.error(e); process.exit(1); });
