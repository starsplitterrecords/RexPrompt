#!/usr/bin/env node
'use strict';
// Issue readiness: an issue is READY only when every book unit has an approved
// draft, no unit has an open supersession, and nothing awaits disposition.
// "Fully covered" (every unit has an approved draft) is not enough: publisher
// decisions after approval (dialogue passes, regenerate rulings, repair lists)
// and returns that were never dispositioned leave approved drafts that are not
// final.
//
// Open items live in production/drafts/superseded.json. Each one records the
// Git blob SHA of the approved draft it supersedes, so storing a replacement
// draft resolves it without anyone editing the file by hand (`prune`, which
// approved_bytes_lock.cjs runs on `update` and `accept`).
//
//   node tools/issue_readiness.cjs check
//   node tools/issue_readiness.cjs report [--issue SERIES::ISSUE]... [--drift] [--json] [--all]
//        (also prints each issue's first missing unit in reading order, the approved
//        units after that gap, and byte-identical approved drafts)
//   node tools/issue_readiness.cjs add KEY --kind KIND --reason TEXT [--decision REF]
//        [--ledger OPS-0000] [--coverage TEXT] [--by ROLE]
//   node tools/issue_readiness.cjs resolve KEY [--kind KIND] --note TEXT [--by ROLE]
//   node tools/issue_readiness.cjs prune
//   node tools/issue_readiness.cjs drift [--issue SERIES::ISSUE]... [--json]
//   node tools/issue_readiness.cjs review KEY --note TEXT [--by ROLE]
//
// KEY is a draft-manifest key (series::issue::UNIT), or series::issue for an
// issue-level item that has no unit (a missing credits page, a title decision).
//
// check   Fails only on malformed data (unknown keys, kinds, ledger ids, bad
//         SHAs). NOT READY is a report, never a failure.
// drift   Automatic "possibly stale" signal: assembles each approved unit's
//         recipe at the last commit before its approval (updatedAt) and at
//         HEAD, and compares the [DIALOGUE] blocks. Needs full Git history;
//         approvals older than about 2026-11-29 predate a loadable assembler
//         and are reported as unavailable.
// review  Records that a drift hit was checked by eye and the art matches the
//         current lettering (for example a write-back). The review lapses when
//         the draft bytes or the current dialogue change.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const DATA_PATH = 'production/drafts/superseded.json';
const KINDS = Object.freeze({
  're-letter': 'open', redraw: 'open', repair: 'open', new: 'open',
  decision: 'awaiting', 'awaiting-disposition': 'awaiting'
});
const CLOSED_LEDGER = new Set(['done', 'cancelled']);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const BLOB = /^[0-9a-f]{40}$/;
const SHA256 = /^[0-9a-f]{64}$/;
const UNIT_ID = /\b[A-Z][A-Z0-9]{1,5}_[A-Z0-9]+(?:_[A-Z0-9]+)*\b/g;

const blobSha = data => crypto.createHash('sha1').update(`blob ${data.length}\0`).update(data).digest('hex');
// fs.rmSync is slow on large extracted trees here; rm -rf is not.
const rmTree = dir => execFileSync('rm', ['-rf', dir]);
const sha256 = text => crypto.createHash('sha256').update(text).digest('hex');
const today = () => new Date().toISOString().slice(0, 10);
const issueOf = key => key.split('::').slice(0, 2).join('::');
const unitOf = key => key.split('::')[2] || null;
const empty = () => ({ schemaVersion: 1, description: '', open: [], driftReviewed: [], resolved: [] });

function context(root) {
  const read = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
  const drafts = read('production/drafts/manifest.json').drafts;
  const books = read('production/book-manifests.json').issues;
  const ledger = fs.existsSync(path.join(root, 'operations/assignments.json')) ? read('operations/assignments.json').assignments : [];
  const shaCache = new Map();
  const currentSha = key => {
    if (shaCache.has(key)) return shaCache.get(key);
    const d = drafts[key];
    const file = d?.image ? path.join(root, d.image) : null;
    const sha = file && fs.existsSync(file) ? blobSha(fs.readFileSync(file)) : null;
    shaCache.set(key, sha);
    return sha;
  };
  return { root, drafts, books, ledger, currentSha };
}

function load(root) {
  const file = path.join(root, DATA_PATH);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
}

function sorted(data) {
  const by = (a, b) => a.key.localeCompare(b.key) || String(a.kind || '').localeCompare(String(b.kind || ''));
  return { ...data, open: [...data.open].sort(by), driftReviewed: [...(data.driftReviewed || [])].sort(by), resolved: data.resolved || [] };
}

function save(root, data) {
  fs.writeFileSync(path.join(root, DATA_PATH), JSON.stringify(sorted(data), null, 2) + '\n');
}

// Issues a key may name: every complete-book issue, plus issues known only
// from the draft manifest (Forces of Darkness strip volumes have no book).
function knownKey(key, ctx) {
  const parts = key.split('::');
  if (parts.length < 2 || parts.length > 3 || parts.some(p => !p)) return 'malformed key';
  const issue = issueOf(key), book = ctx.books[issue];
  const draftIssue = Object.keys(ctx.drafts).some(k => issueOf(k) === issue);
  if (!book && !draftIssue) return 'unknown issue ' + issue;
  if (parts.length === 3 && book && !book.units.includes(parts[2]) && !ctx.drafts[key]) return 'unit not in the book manifest';
  return null;
}

function validate(data, ctx) {
  const errors = [], warnings = [];
  if (!data || typeof data !== 'object') return { errors: ['readiness data is not an object'], warnings };
  if (data.schemaVersion !== 1) errors.push('schemaVersion must be 1');
  for (const field of ['open', 'driftReviewed', 'resolved']) if (!Array.isArray(data[field])) errors.push(field + ' must be an array');
  if (errors.length) return { errors, warnings };
  const ledger = new Map(ctx.ledger.map(a => [a.id, a]));
  const seen = new Set();
  data.open.forEach((e, i) => {
    const at = `open[${i}] ${e?.key}`;
    if (!e || typeof e.key !== 'string') { errors.push(`open[${i}]: key is required`); return; }
    const bad = knownKey(e.key, ctx); if (bad) errors.push(`${at}: ${bad}`);
    if (!KINDS[e.kind]) errors.push(`${at}: kind must be one of ${Object.keys(KINDS).join(', ')}`);
    if (typeof e.reason !== 'string' || !e.reason.trim()) errors.push(`${at}: reason is required`);
    if (!DATE.test(e.recordedAt || '')) errors.push(`${at}: recordedAt must be YYYY-MM-DD`);
    for (const f of ['decision', 'coverage', 'recordedBy']) if (e[f] !== undefined && e[f] !== null && typeof e[f] !== 'string') errors.push(`${at}: ${f} must be text or null`);
    if (e.draftBlobSha !== null && !BLOB.test(e.draftBlobSha || '')) errors.push(`${at}: draftBlobSha must be a 40-hex Git blob SHA or null`);
    if (e.key.split('::').length === 2 && e.draftBlobSha !== null) errors.push(`${at}: an issue-level item has no draft (draftBlobSha null)`);
    if (e.ledger !== null && e.ledger !== undefined) {
      if (!/^OPS-\d{4}$/.test(e.ledger)) errors.push(`${at}: ledger must be an OPS-0000 id or null`);
      else if (!ledger.has(e.ledger)) errors.push(`${at}: ledger ${e.ledger} is not in operations/assignments.json`);
      else if (CLOSED_LEDGER.has(ledger.get(e.ledger).status)) warnings.push(`${at}: ledger ${e.ledger} is ${ledger.get(e.ledger).status}; confirm the item is still open`);
    }
    const id = e.key + '|' + e.kind;
    if (seen.has(id)) errors.push(`${at}: duplicate ${e.kind} entry`);
    seen.add(id);
  });
  data.driftReviewed.forEach((r, i) => {
    const at = `driftReviewed[${i}] ${r?.key}`;
    if (!r || typeof r.key !== 'string' || r.key.split('::').length !== 3) { errors.push(`driftReviewed[${i}]: unit key is required`); return; }
    const bad = knownKey(r.key, ctx); if (bad) errors.push(`${at}: ${bad}`);
    if (!SHA256.test(r.dialogueSha256 || '')) errors.push(`${at}: dialogueSha256 must be 64-hex`);
    if (!BLOB.test(r.draftBlobSha || '')) errors.push(`${at}: draftBlobSha must be a 40-hex Git blob SHA`);
    if (typeof r.note !== 'string' || !r.note.trim()) errors.push(`${at}: note is required`);
    if (!DATE.test(r.reviewedAt || '')) errors.push(`${at}: reviewedAt must be YYYY-MM-DD`);
  });
  data.resolved.forEach((r, i) => {
    if (!r || typeof r.key !== 'string' || !DATE.test(r.resolvedAt || '') || typeof r.resolution !== 'string') errors.push(`resolved[${i}]: key, resolvedAt and resolution are required`);
  });
  return { errors, warnings };
}

// An entry stays open until a different approved draft is stored for its unit.
// Without any draft (never generated, or cleared) it stays open.
function isActive(entry, ctx) {
  if (entry.key.split('::').length === 2) return true;
  const current = ctx.currentSha(entry.key);
  return current === null || current === entry.draftBlobSha;
}

function ledgerNamedUnits(ctx) {
  const named = new Map();
  for (const a of ctx.ledger) {
    if (CLOSED_LEDGER.has(a.status)) continue;
    const text = [a.title, ...(a.acceptance || [])].join(' ');
    for (const id of new Set(text.match(UNIT_ID) || [])) {
      if (!named.has(id)) named.set(id, []);
      named.get(id).push(a.id);
    }
  }
  return named;
}

// approvedOf(key) -> boolean. drift: Map key -> {state, dialogueSha256} or null.
function issueReadiness(issueKey, units, { ctx, data, approvedOf, drift = null, named = ledgerNamedUnits(ctx) }) {
  const active = data.open.filter(e => issueOf(e.key) === issueKey && isActive(e, ctx));
  const kindsByUnit = new Map();
  for (const e of active) {
    const u = unitOf(e.key) || '(issue)';
    if (!kindsByUnit.has(u)) kindsByUnit.set(u, []);
    kindsByUnit.get(u).push(e);
  }
  const missing = units.filter(u => !approvedOf(issueKey + '::' + u));
  // The production frontier: first unit without an approved draft in reading order, and
  // approved units after it (work done out of order). Byte-identical approved drafts in the
  // issue are reported too (RF I3 P08/P10 sat duplicated for 10 days). Reports, never blocks.
  const firstMissing = missing[0] || null;
  const approvedAfterGap = firstMissing ? units.slice(units.indexOf(firstMissing) + 1).filter(u => !missing.includes(u)) : [];
  const bySha = new Map();
  for (const u of units) {
    const sha = missing.includes(u) || !ctx.currentSha ? null : ctx.currentSha(issueKey + '::' + u);
    if (sha) bySha.set(sha, [...(bySha.get(sha) || []), u]);
  }
  const duplicates = [...bySha.values()].filter(us => us.length > 1);
  const open = [...kindsByUnit].filter(([, es]) => es.some(e => KINDS[e.kind] === 'open')).map(([u]) => u);
  const awaiting = [...kindsByUnit].filter(([, es]) => es.some(e => KINDS[e.kind] === 'awaiting')).map(([u]) => u);
  let possiblyStale = null, driftUnavailable = null;
  if (drift) {
    possiblyStale = []; driftUnavailable = [];
    for (const u of units) {
      const key = issueKey + '::' + u, d = drift.get(key);
      if (!d || kindsByUnit.has(u)) continue;
      if (d.state === 'unavailable') driftUnavailable.push(u);
      if (d.state !== 'changed') continue;
      const reviewed = (data.driftReviewed || []).some(r => r.key === key && r.dialogueSha256 === d.dialogueSha256 && r.draftBlobSha === ctx.currentSha(key));
      if (!reviewed) possiblyStale.push(u);
    }
  }
  const blocking = new Set([...missing, ...open, ...awaiting, ...(possiblyStale || [])]);
  const issueItems = active.filter(e => !unitOf(e.key)).length;
  return {
    issue: issueKey,
    verdict: blocking.size ? 'NOT READY' : 'READY',
    units: units.length,
    approved: units.length - missing.length,
    notReadyUnits: [...blocking].filter(u => u !== '(issue)').length,
    issueItems,
    missing, firstMissing, approvedAfterGap, duplicates, open, awaitingDisposition: awaiting,
    possiblyStale, driftChecked: !!drift, driftUnavailable,
    ledgerNamed: units.filter(u => named.has(u)).map(u => ({ unit: u, ledger: named.get(u) })),
    items: active.map(e => ({ unit: unitOf(e.key) || '(issue)', kind: e.kind, reason: e.reason, decision: e.decision || null, ledger: e.ledger || null, coverage: e.coverage || null }))
  };
}

// Moves entries whose unit now holds a different approved draft to `resolved`,
// and drops drift reviews whose draft bytes changed. Returns what moved.
function prune(data, ctx, at = today()) {
  const moved = [];
  data.open = data.open.filter(e => {
    if (isActive(e, ctx)) return true;
    const sha = ctx.currentSha(e.key);
    moved.push(e);
    data.resolved.push({ ...e, resolvedAt: at, resolution: `replacement draft stored (blob ${sha.slice(0, 10)})` });
    return false;
  });
  const before = data.driftReviewed.length;
  data.driftReviewed = data.driftReviewed.filter(r => ctx.currentSha(r.key) === r.draftBlobSha);
  return { moved, lapsedReviews: before - data.driftReviewed.length };
}

// Used by approved_bytes_lock.cjs after `update` and `accept`. Never throws:
// the lock must not fail because of readiness bookkeeping.
function pruneFile(root, at = today()) {
  try {
    const data = load(root);
    if (!data) return null;
    const result = prune(data, context(root), at);
    if (result.moved.length || result.lapsedReviews) save(root, data);
    return result;
  } catch (e) {
    console.error('READINESS prune skipped: ' + e.message);
    return null;
  }
}

function dialogue(text) {
  const m = String(text).match(/\[DIALOGUE\]([\s\S]*?)(?=\n\[[A-Z][A-Z /&-]+\]|$)/);
  return m ? m[1].trim() : '';
}

function assemble(treeRoot, assembler, request, tmp) {
  const rq = path.join(tmp, 'request.json'), out = path.join(tmp, 'assembled.json');
  fs.writeFileSync(rq, JSON.stringify({ issues: request }));
  fs.mkdirSync(path.join(treeRoot, 'tools'), { recursive: true });
  const script = path.join(treeRoot, 'tools/assemble_recipes.cjs');
  if (path.resolve(script) !== path.resolve(assembler)) fs.copyFileSync(assembler, script);
  execFileSync(process.execPath, [script, rq, out], { stdio: ['ignore', 'ignore', 'pipe'], maxBuffer: 1 << 26 });
  return JSON.parse(fs.readFileSync(out, 'utf8')).issues;
}

// Returns Map key -> {state: same|changed|unavailable, approvedAt, commit, dialogueSha256, detail}.
function drift(ctx, issueKeys, { rev = 'HEAD', log = () => {} } = {}) {
  const git = (...a) => execFileSync('git', a, { cwd: ctx.root, encoding: 'utf8', maxBuffer: 1 << 26 }).trim();
  if (git('rev-parse', '--is-shallow-repository') === 'true') throw Error('drift needs full Git history (this clone is shallow)');
  const wanted = new Set(issueKeys);
  const units = Object.entries(ctx.drafts).filter(([k, d]) => wanted.has(issueOf(k)) && d.status === 'approved-production-draft');
  const result = new Map(), byCommit = new Map(), request = {};
  for (const [k, d] of units) {
    const issue = issueOf(k);
    (request[issue] = request[issue] || []).push(d.recipeId);
    let commit = '';
    try { commit = git('rev-list', '-1', '--before=' + d.updatedAt, rev); } catch { /* no commit */ }
    if (!commit) { result.set(k, { state: 'unavailable', approvedAt: d.updatedAt, detail: 'no commit before approval' }); continue; }
    if (!byCommit.has(commit)) byCommit.set(commit, {});
    const req = byCommit.get(commit);
    (req[issue] = req[issue] || []).push(d.recipeId);
    result.set(k, { approvedAt: d.updatedAt, commit });
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'readiness-drift-'));
  const assembler = path.join(ctx.root, 'tools/assemble_recipes.cjs');
  try {
    const head = path.join(tmp, 'head');
    fs.mkdirSync(head);
    execFileSync('sh', ['-c', `git archive ${rev} index.html data | tar -x -C "${head}"`], { cwd: ctx.root });
    const current = assemble(head, assembler, request, tmp);
    rmTree(head);
    let n = 0;
    for (const [commit, req] of byCommit) {
      log(`drift: ${++n}/${byCommit.size} ${commit.slice(0, 10)}`);
      const dir = path.join(tmp, commit.slice(0, 12));
      fs.mkdirSync(dir);
      let old = null, failure = null;
      try {
        execFileSync('sh', ['-c', `git archive ${commit} index.html data | tar -x -C "${dir}"`], { cwd: ctx.root, stdio: ['ignore', 'ignore', 'pipe'] });
        old = assemble(dir, assembler, req, tmp);
      } catch (e) { failure = 'assembler at ' + commit.slice(0, 10) + ' did not load'; }
      rmTree(dir);
      for (const [issue, ids] of Object.entries(req)) for (const id of ids) {
        const key = issue + '::' + id, entry = result.get(key);
        const o = old?.[issue]?.units?.[id], c = current?.[issue]?.units?.[id];
        if (failure || !o?.text || !c?.text) {
          Object.assign(entry, { state: 'unavailable', detail: failure || o?.error || c?.error || old?.[issue]?.error || 'not assembled' });
          continue;
        }
        const now = dialogue(c.text);
        Object.assign(entry, { state: dialogue(o.text) === now ? 'same' : 'changed', dialogueSha256: sha256(now) });
      }
    }
  } finally {
    rmTree(tmp);
  }
  return result;
}

// Current [DIALOGUE] hash of one unit, for `review`.
function currentDialogueSha(ctx, key) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'readiness-review-'));
  try {
    const out = assemble(ctx.root, path.join(ctx.root, 'tools/assemble_recipes.cjs'), { [issueOf(key)]: [unitOf(key)] }, tmp);
    const u = out?.[issueOf(key)]?.units?.[unitOf(key)];
    if (!u?.text) throw Error(`${key}: cannot assemble (${u?.error || out?.[issueOf(key)]?.error || 'unknown'})`);
    return sha256(dialogue(u.text));
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function simpleApproved(ctx) {
  return key => {
    const d = ctx.drafts[key];
    return !!(d && d.status === 'approved-production-draft' && d.image && fs.existsSync(path.join(ctx.root, d.image)));
  };
}

function formatRow(r) {
  const unitsOnly = a => a.filter(u => u !== '(issue)').length;
  const parts = [];
  if (r.missing.length) parts.push(`missing ${r.missing.length}`);
  if (unitsOnly(r.open)) parts.push(`superseded/open ${unitsOnly(r.open)}`);
  if (unitsOnly(r.awaitingDisposition)) parts.push(`awaiting disposition ${unitsOnly(r.awaitingDisposition)}`);
  if (r.possiblyStale?.length) parts.push(`possibly stale ${r.possiblyStale.length}`);
  let line = `${r.verdict.padEnd(9)} ${r.issue}: ${r.approved}/${r.units} approved; ${r.notReadyUnits} units not ready`;
  if (parts.length) line += ` (${parts.join(', ')})`;
  if (r.issueItems) line += `; ${r.issueItems} issue-level item${r.issueItems > 1 ? 's' : ''}`;
  if (!r.driftChecked) line += '; lettering drift not checked';
  return line;
}

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) { out._.push(a); continue; }
    const key = a.slice(2), val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
    out[key] = key in out ? [].concat(out[key], val) : val;
  }
  return out;
}

function main(root = path.resolve(__dirname, '..')) {
  const args = parseArgs(process.argv.slice(2));
  const [cmd, key] = args._;
  const fail = msg => { console.error(msg); process.exitCode = 1; };
  const ctx = context(root);
  const data = load(root) || empty();
  const by = typeof args.by === 'string' ? args.by : 'cos';
  const issues = args.issue ? [].concat(args.issue) : null;

  if (!cmd || cmd === 'check') {
    const { errors, warnings } = validate(data, ctx);
    warnings.forEach(w => console.log('WARN ' + w));
    errors.forEach(e => console.error('ERROR ' + e));
    const active = data.open.filter(e => isActive(e, ctx)).length;
    console.log(`READINESS DATA: ${data.open.length} open items (${active} active, ${data.open.length - active} resolved by a stored replacement; run prune), ${data.driftReviewed.length} drift reviews, ${errors.length} errors`);
    if (errors.length) process.exitCode = 1;
    return;
  }

  if (cmd === 'report' || cmd === 'drift') {
    const { errors } = validate(data, ctx);
    if (errors.length) { errors.forEach(e => console.error('ERROR ' + e)); return fail('Readiness data is malformed; fix it before reporting.'); }
    const approvedOf = simpleApproved(ctx);
    let keys = issues || Object.keys(ctx.books);
    // By default report only issues with at least one approved draft.
    if (!issues && !args.all) keys = keys.filter(k => ctx.books[k].units.some(u => approvedOf(k + '::' + u)));
    const unknown = keys.filter(k => !ctx.books[k]);
    if (unknown.length) return fail('No complete-book inventory for ' + unknown.join(', '));
    const driftMap = (cmd === 'drift' || args.drift) ? drift(ctx, keys, { log: m => process.stderr.write(m + '\n') }) : null;
    if (cmd === 'drift') {
      const rows = [...driftMap].map(([k, v]) => ({ key: k, ...v }));
      if (args.json) { console.log(JSON.stringify(rows, null, 2)); return; }
      for (const r of rows) if (r.state !== 'same') console.log(`${r.state.toUpperCase().padEnd(11)} ${r.key} approved ${String(r.approvedAt).slice(0, 10)}${r.detail ? ' (' + r.detail + ')' : ''}`);
      const count = s => rows.filter(r => r.state === s).length;
      console.log(`DRIFT: ${rows.length} approved units, ${count('changed')} dialogue changed since approval, ${count('same')} unchanged, ${count('unavailable')} unavailable`);
      return;
    }
    const named = ledgerNamedUnits(ctx);
    const rows = keys.map(k => issueReadiness(k, ctx.books[k].units, { ctx, data, approvedOf, drift: driftMap, named }));
    const outside = issues ? [] : data.open.filter(e => !ctx.books[issueOf(e.key)] && isActive(e, ctx));
    if (args.json) { console.log(JSON.stringify({ issues: rows, outsideBookInventories: outside }, null, 2)); return; }
    for (const r of rows) {
      console.log(formatRow(r));
      if (r.missing.length) console.log('    missing: ' + r.missing.join(' '));
      if (r.firstMissing) console.log(`    first missing: ${r.firstMissing}; ${r.approvedAfterGap.length} approved after the gap${r.approvedAfterGap.length ? ', from ' + r.approvedAfterGap[0] : ''}`);
      for (const d of r.duplicates) console.log('    byte-identical approved drafts: ' + d.join(' = '));
      const byKind = {};
      for (const it of r.items) (byKind[it.kind] = byKind[it.kind] || []).push(it.unit);
      for (const [kind, us] of Object.entries(byKind)) console.log(`    ${kind}: ${[...new Set(us)].join(' ')}`);
      if (r.possiblyStale?.length) console.log('    possibly stale - verify: ' + r.possiblyStale.join(' '));
    }
    for (const e of outside) console.log(`NOT READY (no book inventory) ${e.key}: ${e.kind}: ${e.reason}`);
    const ready = rows.filter(r => r.verdict === 'READY').length;
    console.log(`READINESS: ${ready} READY, ${rows.length - ready} NOT READY of ${rows.length} issues${driftMap ? '' : ' (lettering drift not checked; add --drift)'}`);
    return;
  }

  if (cmd === 'add') {
    if (!key || !args.kind || typeof args.reason !== 'string') return fail('add needs KEY, --kind and --reason');
    const entry = {
      key, kind: args.kind, reason: args.reason,
      decision: typeof args.decision === 'string' ? args.decision : null,
      ledger: typeof args.ledger === 'string' ? args.ledger : null,
      coverage: typeof args.coverage === 'string' ? args.coverage : null,
      recordedAt: today(), recordedBy: by,
      draftBlobSha: key.split('::').length === 3 ? ctx.currentSha(key) : null
    };
    data.open.push(entry);
  } else if (cmd === 'resolve') {
    if (!key || typeof args.note !== 'string') return fail('resolve needs KEY and --note');
    const hit = data.open.filter(e => e.key === key && (!args.kind || e.kind === args.kind));
    if (!hit.length) return fail(`No open item for ${key}${args.kind ? ' (' + args.kind + ')' : ''}`);
    data.open = data.open.filter(e => !hit.includes(e));
    data.resolved.push(...hit.map(e => ({ ...e, resolvedAt: today(), resolution: `${by}: ${args.note}` })));
  } else if (cmd === 'prune') {
    const { moved, lapsedReviews } = prune(data, ctx);
    console.log(`Pruned ${moved.length} items resolved by a stored replacement; ${lapsedReviews} drift reviews lapsed.`);
  } else if (cmd === 'review') {
    if (!key || typeof args.note !== 'string') return fail('review needs KEY and --note');
    const draft = ctx.currentSha(key);
    if (!draft) return fail(`${key} has no approved draft`);
    data.driftReviewed = data.driftReviewed.filter(r => r.key !== key);
    data.driftReviewed.push({ key, dialogueSha256: currentDialogueSha(ctx, key), draftBlobSha: draft, note: args.note, reviewedAt: today(), reviewedBy: by });
  } else {
    return fail(`Unknown command ${cmd}`);
  }
  const { errors } = validate(data, ctx);
  if (errors.length) { errors.forEach(e => console.error('ERROR ' + e)); return fail('Readiness data not saved.'); }
  save(root, data);
  if (cmd !== 'prune') console.log(`Saved ${cmd} ${key}.`);
}

module.exports = { DATA_PATH, KINDS, blobSha, context, load, save, validate, isActive, issueReadiness, ledgerNamedUnits, prune, pruneFile, drift, dialogue, formatRow };

if (require.main === module) main();
