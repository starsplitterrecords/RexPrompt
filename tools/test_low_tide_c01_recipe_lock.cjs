#!/usr/bin/env node
'use strict';
// Guard: Low Tide Issue 1 (low-tide::low-tide-c01) is fully approved (OPS-0210). Its assembled
// recipe text must stay byte-identical to tools/fixtures/low-tide-c01-assembled-recipes.json,
// so a shared settings, regions, characters or generation-line edit for later issues cannot
// change Issue 1 by accident. The text comes from the real assembler (tools/assemble_recipes.cjs).
//
//   node tools/test_low_tide_c01_recipe_lock.cjs           check
//   node tools/test_low_tide_c01_recipe_lock.cjs --write   rewrite the fixture (only for a change
//                                                          to Issue 1 the publisher approved)
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const KEY = 'low-tide::low-tide-c01';
const FIXTURE = path.join(root, 'tools/fixtures/low-tide-c01-assembled-recipes.json');
const EXPECTED_UNITS = 27;

function assemble(req) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lt-c01-lock-'));
  try {
    fs.writeFileSync(path.join(dir, 'req.json'), JSON.stringify(req));
    execFileSync('node', [path.join(root, 'tools/assemble_recipes.cjs'), path.join(dir, 'req.json'), path.join(dir, 'out.json')], { cwd: root, stdio: 'inherit' });
    return JSON.parse(fs.readFileSync(path.join(dir, 'out.json'), 'utf8'));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

const order = assemble({ seriesCharacters: ['low-tide'] }).characters['low-tide'][KEY].order;
const issue = assemble({ issues: { [KEY]: order } }).issues[KEY];
const units = {};
for (const id of order) {
  const u = issue.units[id];
  assert(u && typeof u.text === 'string' && !u.error, `${id}: did not assemble (${u && u.error})`);
  units[id] = u.text;
}

if (process.argv.includes('--write')) {
  fs.writeFileSync(FIXTURE, JSON.stringify({ issue: KEY, order, units }, null, 1) + '\n');
  console.log(`Wrote ${path.relative(root, FIXTURE)}: ${order.length} units`);
  process.exit(0);
}

// Every unit is approved or taken down by the publisher, and every recipe is locked.
const drafts = JSON.parse(fs.readFileSync(path.join(root, 'production/drafts/manifest.json'), 'utf8')).drafts;
const approved = new Set(Object.values(drafts)
  .filter(d => d.seriesId === 'low-tide' && d.issueId === 'low-tide-c01' && d.status === 'approved-production-draft')
  .map(d => d.recipeId));
assert.equal(order.length, EXPECTED_UNITS, `Issue 1 should have ${EXPECTED_UNITS} units, has ${order.length}`);
// A page the publisher took down on purpose is recorded under `cleared` in the approved-bytes lock.
// Its slot may be empty until the redraw is approved; its recipe stays locked below.
const cleared = new Set(JSON.parse(fs.readFileSync(path.join(root, 'tools/fixtures/approved-draft-blob-locks.json'), 'utf8')).cleared
  .filter(c => c.key.startsWith(KEY + '::') && c.by === 'publisher' && c.reason)
  .map(c => c.key.split('::')[2]));
for (const id of order) assert(approved.has(id) || cleared.has(id), `${id} is not an approved production draft`);

const fixture = JSON.parse(fs.readFileSync(FIXTURE, 'utf8'));
assert.equal(fixture.issue, KEY);
assert.deepEqual(order, fixture.order, 'Issue 1 unit order changed');
const changed = order.filter(id => units[id] !== fixture.units[id]);
assert.deepEqual(changed, [], 'Low Tide Issue 1 assembled recipe text changed for: ' + changed.join(', ') +
  '. Issue 1 is approved; move the edit to a C02+ entry instead (see operations/art-direction/brief.md).');
console.log(`Low Tide Issue 1 recipe lock: ${order.length} units byte-identical to the fixture.`);
