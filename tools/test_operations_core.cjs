#!/usr/bin/env node
'use strict';
// Operations dashboard views: finished items are hidden unless asked for, the
// view chips filter open items, Next up orders publisher → priority → oldest
// update, and the next step is the latest "NEXT: " checkpoint note.
//   node tools/test_operations_core.cjs
const assert = require('node:assert/strict');
const O = require('../operations-core.js');

const roles = { roles: ['publisher', 'cos', 'eng', 'img'].map(id => ({ id, code: id.toUpperCase() })) };
const cp = (note, at = '2026-12-01T00:00:00Z') => ({ at, by: 'cos', status: 'queued', note });
const a = (id, role, status, priority, updatedAt, extra = {}) => ({
  id, role, status, priority, updatedAt, title: 'Title ' + id,
  executor: { platform: role === 'publisher' ? 'human' : role === 'img' ? 'image-system' : 'claude-code' },
  checkpoints: [cp('Created')], ...extra
});
const ledger = { assignments: [
  a('OPS-0001', 'eng', 'queued', 'P2', '2026-12-01T00:00:00Z'),
  a('OPS-0002', 'eng', 'queued', 'P1', '2026-12-05T00:00:00Z', { checkpoints: [cp('NEXT: old step'), cp('Started'), cp('NEXT: write the tool'), cp('Progress note')] }),
  a('OPS-0003', 'publisher', 'queued', 'P3', '2026-12-10T00:00:00Z'),
  a('OPS-0004', 'cos', 'blocked', 'P2', '2026-12-02T00:00:00Z', { blockedBy: { on: 'publisher', kind: 'publisher-decision', detail: 'Pick one' } }),
  a('OPS-0005', 'img', 'queued', 'P1', '2026-12-03T00:00:00Z'),
  a('OPS-0006', 'eng', 'queued', 'P1', '2026-12-01T00:00:00Z', { dependsOn: ['OPS-0005'] }),
  a('OPS-0007', 'eng', 'done', 'P1', '2026-12-01T00:00:00Z'),
  a('OPS-0008', 'cos', 'cancelled', 'P1', '2026-12-01T00:00:00Z')
] };
const items = O.resolve(ledger, roles);
const ids = list => list.map(x => x.id);

// Finished items are hidden by default and shown, within the view, when asked.
assert.deepEqual(ids(O.filterItems(items, 'open', false)), ['OPS-0001', 'OPS-0002', 'OPS-0003', 'OPS-0004', 'OPS-0005', 'OPS-0006']);
assert.deepEqual(ids(O.filterItems(items, 'open', true)), ids(items));
assert.deepEqual(ids(O.filterItems(items, 'agents', true)), ['OPS-0001', 'OPS-0002', 'OPS-0004', 'OPS-0006', 'OPS-0007', 'OPS-0008']);
assert.deepEqual(ids(O.filterItems(items, 'publisher', true)), ['OPS-0003', 'OPS-0004']);
assert.ok(O.nextUp(items).every(x => !O.isFinished(x)));

// View chips.
assert.deepEqual(ids(O.filterItems(items, 'publisher', false)), ['OPS-0003', 'OPS-0004']);
assert.deepEqual(ids(O.filterItems(items, 'agents', false)), ['OPS-0001', 'OPS-0002', 'OPS-0004', 'OPS-0006']);
assert.deepEqual(ids(O.filterItems(items, 'stuck', false)), ['OPS-0004', 'OPS-0005', 'OPS-0006']);

// Next up: publisher items first, then priority, then least recently updated.
assert.deepEqual(ids(O.nextUp(items)), ['OPS-0004', 'OPS-0003', 'OPS-0006', 'OPS-0005', 'OPS-0002', 'OPS-0001']);
assert.deepEqual(ids(O.nextUp(items, 'agents')), ['OPS-0004', 'OPS-0006', 'OPS-0002', 'OPS-0001']);

// NEXT extraction: the latest note with the exact prefix wins; none gives null.
assert.equal(O.nextStep(ledger.assignments[1]), 'write the tool');
assert.equal(O.nextStep(ledger.assignments[0]), null);
assert.equal(O.nextStep({ checkpoints: [cp('next: lower case'), cp('NEXT:no space')] }), null);
assert.equal(O.nextStep({}), null);

// Copied lines and age.
assert.equal(O.cosLine(items[1]), 'OPS-0002: write the tool — go');
assert.equal(O.cosLine(items[0]), 'OPS-0001: Title OPS-0001 — go');
assert.equal(O.ageDays('2026-12-01T00:00:00Z', Date.parse('2026-12-08T00:00:00Z')), 7);
assert.equal(O.ageDays('2026-12-01T00:00:00Z', Date.parse('2026-12-07T23:59:59Z')), 6);

// The committed ledger still resolves and every view is a subset of All open.
const live = O.resolve(require('../operations/assignments.json'), require('../operations/roles.json'));
const open = new Set(ids(O.filterItems(live, 'open', false)));
for (const v of O.VIEWS) assert.ok(O.filterItems(live, v, false).every(x => open.has(x.id)), v);
assert.equal(O.nextUp(live).length, open.size);

console.log('operations-core views: ok');
