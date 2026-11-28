#!/usr/bin/env node
'use strict';
// Visions operations ledger: the orchestrator's record of who is doing what,
// and whose activity is blocked on whom.
//
//   node tools/ops_ledger.cjs validate
//   node tools/ops_ledger.cjs summary [--json]
//   node tools/ops_ledger.cjs add --role ROLE --title TEXT [--priority P1] [--series ID]
//        [--executor claude-code|chatgpt|codex|human] [--context TEXT] [--accept TEXT]...
//        [--depends OPS-0001]... [--boundary TEXT]
//   node tools/ops_ledger.cjs start ID [--note TEXT]
//   node tools/ops_ledger.cjs block ID --on WHO --kind KIND --detail TEXT
//   node tools/ops_ledger.cjs unblock ID [--note TEXT]
//   node tools/ops_ledger.cjs review ID --evidence TEXT
//   node tools/ops_ledger.cjs done ID --evidence TEXT [--by ROLE]
//   node tools/ops_ledger.cjs cancel ID --note TEXT
//   node tools/ops_ledger.cjs note ID --note TEXT
//
// WHO is a role id from operations/roles.json (including "publisher") or an
// assignment id. Every change appends a dated checkpoint; nothing is deleted.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const LEDGER = path.join(root, 'operations/assignments.json');
const ROLES = path.join(root, 'operations/roles.json');

const { STATUSES, OPEN, now, validate, summary } = require('../operations-core.js');

const readJson = p => JSON.parse(fs.readFileSync(p, 'utf8'));

function load() {
  return { ledger: readJson(LEDGER), roles: readJson(ROLES) };
}

function save(ledger) {
  ledger.updatedAt = now();
  fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + '\n');
}

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    const key = a.slice(2);
    const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
    if (key in out) out[key] = [].concat(out[key], val);
    else out[key] = val;
  }
  return out;
}

const list = v => (v === undefined ? [] : [].concat(v));

function find(ledger, id) {
  const a = ledger.assignments.find(x => x.id === id);
  if (!a) throw Error(`No assignment ${id}`);
  return a;
}

function checkpoint(a, by, note, status) {
  a.checkpoints.push({ at: now(), by, status: status || a.status, note });
  a.updatedAt = now();
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const [cmd, id] = args._;
  const { ledger, roles } = load();
  const by = args.by || 'cos';
  const fail = msg => { console.error(msg); process.exitCode = 1; };

  if (!cmd || cmd === 'validate') {
    const errors = validate(ledger, roles);
    if (errors.length) { errors.forEach(e => console.error('ERROR ' + e)); process.exitCode = 1; return; }
    const s = summary(ledger, roles);
    console.log(`OPERATIONS LEDGER VALID: ${s.counts.total} assignments, ${s.counts.open} open, ${s.counts.blocked} blocked, ${s.counts.awaitingPublisher} awaiting publisher`);
    return;
  }
  if (cmd === 'summary') {
    const s = summary(ledger, roles);
    if (args.json) { console.log(JSON.stringify(s, null, 2)); return; }
    console.log(`Open ${s.counts.open} · Blocked ${s.counts.blocked} · Awaiting publisher ${s.counts.awaitingPublisher} · In review ${s.counts.inReview} · Done ${s.counts.done}`);
    for (const [who, ids] of Object.entries(s.waitingOn)) console.log(`  waiting on ${who}: ${ids.join(', ')}`);
    for (const [who, ids] of Object.entries(s.rootWaitingOn)) console.log(`  ultimately waiting on ${who}: ${ids.join(', ')}`);
    return;
  }

  if (cmd === 'add') {
    if (!args.role || !args.title) return fail('add needs --role and --title');
    const next = 1 + Math.max(0, ...ledger.assignments.map(a => Number(a.id.slice(4))));
    const a = {
      id: 'OPS-' + String(next).padStart(4, '0'),
      title: args.title,
      role: args.role,
      series: args.series || null,
      priority: args.priority || 'P2',
      status: 'queued',
      executor: { platform: args.executor || 'claude-code', context: args.context || null },
      assignedBy: by,
      sourceRevision: args.revision || null,
      acceptance: list(args.accept),
      approvalBoundary: args.boundary || 'Within the role charter; no creative approval or publication.',
      dependsOn: list(args.depends),
      evidence: [],
      createdAt: now(),
      updatedAt: now(),
      checkpoints: []
    };
    checkpoint(a, by, 'Assigned');
    ledger.assignments.push(a);
  } else {
    if (!id) return fail(`${cmd} needs an assignment id`);
    const a = find(ledger, id);
    const note = args.note === true ? '' : args.note;
    switch (cmd) {
      case 'start': a.status = 'in_progress'; delete a.blockedBy; checkpoint(a, by, note || 'Started'); break;
      case 'block':
        if (!args.on || !args.kind || !args.detail) return fail('block needs --on, --kind and --detail');
        a.status = 'blocked';
        a.blockedBy = { on: args.on, kind: args.kind, detail: args.detail, since: now() };
        checkpoint(a, by, `Blocked on ${args.on}: ${args.detail}`);
        break;
      case 'unblock': a.status = 'in_progress'; delete a.blockedBy; checkpoint(a, by, note || 'Unblocked'); break;
      case 'review':
      case 'done':
        if (!args.evidence) return fail(`${cmd} needs --evidence`);
        a.evidence.push(...list(args.evidence));
        a.status = cmd; delete a.blockedBy;
        checkpoint(a, by, note || (cmd === 'done' ? 'Verified complete' : 'Submitted for review'));
        break;
      case 'cancel': a.status = 'cancelled'; delete a.blockedBy; checkpoint(a, by, note || 'Cancelled'); break;
      case 'note': checkpoint(a, by, note); break;
      default: return fail(`Unknown command ${cmd}`);
    }
  }
  const errors = validate(ledger, roles);
  if (errors.length) { errors.forEach(e => console.error('ERROR ' + e)); return fail('Ledger not saved.'); }
  save(ledger);
  console.log(`Saved ${cmd}${id ? ' ' + id : ''}.`);
}

main();
