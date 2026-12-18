// Shared operations-ledger logic for tools/ops_ledger.cjs and operations-dashboard.js.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VisionsOperations = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
'use strict';
const STATUSES = ['queued', 'in_progress', 'blocked', 'review', 'done', 'cancelled'];
const OPEN = new Set(['queued', 'in_progress', 'blocked', 'review']);
const PRIORITIES = ['P0', 'P1', 'P2', 'P3'];
const BLOCK_KINDS = ['publisher-decision', 'dependency', 'access', 'quality-gate', 'external', 'information'];
const EXECUTORS = ['claude-code', 'image-system', 'chatgpt', 'codex', 'human'];

const now = () => new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

// Resolve the effective state of every assignment, including blocks inherited
// from unfinished dependencies, and who each blocked item is waiting on.
function resolve(ledger, roles) {
  const byId = new Map(ledger.assignments.map(a => [a.id, a]));
  const roleIds = new Set(roles.roles.map(r => r.id));
  const first = ledger.assignments.map(a => {
    const waitingOn = [];
    if (a.status === 'blocked' && a.blockedBy) {
      waitingOn.push({ who: a.blockedBy.on, kind: a.blockedBy.kind, detail: a.blockedBy.detail, since: a.blockedBy.since });
    }
    if (OPEN.has(a.status) && a.status !== 'review') {
      for (const dep of a.dependsOn || []) {
        const d = byId.get(dep);
        if (d && d.status !== 'done') {
          waitingOn.push({ who: d.status === 'review' ? 'publisher' : d.role, kind: 'dependency', detail: `${d.id} ${d.title} (${d.status === 'review' ? 'in review: awaiting merge' : d.status})`, since: a.updatedAt, via: d.id });
        }
      }
    }
    const effective = OPEN.has(a.status) && waitingOn.length ? 'blocked' : a.status;
    const owners = waitingOn.map(w => (roleIds.has(w.who) ? w.who : byId.get(w.who)?.role || w.who));
    return { ...a, effectiveStatus: effective, waitingOn, waitingOnRoles: [...new Set(owners)] };
  });
  // Follow dependency chains to the role that actually has to act.
  const out = new Map(first.map(a => [a.id, a]));
  const memo = new Map();
  const roots = (a, seen = new Set()) => {
    if (memo.has(a.id)) return memo.get(a.id);
    if (seen.has(a.id)) return [];
    seen.add(a.id);
    const r = new Set();
    for (const w of a.waitingOn) {
      const dep = w.via && out.get(w.via);
      if (dep && dep.effectiveStatus === 'blocked') roots(dep, seen).forEach(x => r.add(x));
      else r.add(roleIds.has(w.who) ? w.who : out.get(w.who)?.role || w.who);
    }
    memo.set(a.id, [...r]);
    return memo.get(a.id);
  };
  return first.map(a => ({ ...a, rootWaitingOn: a.effectiveStatus === 'blocked' ? roots(a) : [] }));
}

function validate(ledger, roles) {
  const errors = [];
  const roleIds = new Set(roles.roles.map(r => r.id));
  const ids = new Set();
  if (ledger.schemaVersion !== 1) errors.push('schemaVersion must be 1');
  if (!Array.isArray(ledger.assignments)) return ['assignments must be an array'];
  for (const a of ledger.assignments) {
    const where = a.id || '(missing id)';
    if (!/^OPS-\d{4}$/.test(a.id || '')) errors.push(`${where}: id must look like OPS-0001`);
    if (ids.has(a.id)) errors.push(`${where}: duplicate id`);
    ids.add(a.id);
    if (!roleIds.has(a.role)) errors.push(`${where}: unknown role ${a.role}`);
    if (a.role === 'publisher' && a.executor?.platform !== 'human') errors.push(`${where}: publisher assignments must have a human executor`);
    if (!a.title) errors.push(`${where}: title required`);
    if (!STATUSES.includes(a.status)) errors.push(`${where}: invalid status ${a.status}`);
    if (!PRIORITIES.includes(a.priority)) errors.push(`${where}: invalid priority ${a.priority}`);
    if (!a.executor || !EXECUTORS.includes(a.executor.platform)) errors.push(`${where}: executor.platform must be one of ${EXECUTORS.join(', ')}`);
    if (!Array.isArray(a.acceptance) || !a.acceptance.length) errors.push(`${where}: at least one acceptance criterion required`);
    if (!a.approvalBoundary) errors.push(`${where}: approvalBoundary required`);
    if (a.status === 'blocked') {
      const b = a.blockedBy;
      if (!b) errors.push(`${where}: blocked assignments need blockedBy`);
      else {
        if (!roleIds.has(b.on) && !ledger.assignments.some(x => x.id === b.on)) errors.push(`${where}: blockedBy.on must be a role or assignment id`);
        if (!BLOCK_KINDS.includes(b.kind)) errors.push(`${where}: blockedBy.kind must be one of ${BLOCK_KINDS.join(', ')}`);
        if (!b.detail) errors.push(`${where}: blockedBy.detail required`);
      }
    } else if (a.blockedBy) errors.push(`${where}: blockedBy present but status is ${a.status}`);
    if ((a.status === 'done' || a.status === 'review') && !(a.evidence || []).length) errors.push(`${where}: ${a.status} requires evidence`);
    for (const d of a.dependsOn || []) if (!ledger.assignments.some(x => x.id === d)) errors.push(`${where}: unknown dependency ${d}`);
    if (!Array.isArray(a.checkpoints) || !a.checkpoints.length) errors.push(`${where}: checkpoints required`);
  }
  // Dependency cycles.
  const graph = new Map(ledger.assignments.map(a => [a.id, a.dependsOn || []]));
  const state = new Map();
  const visit = (id, trail) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) { errors.push(`dependency cycle: ${[...trail, id].join(' → ')}`); return; }
    state.set(id, 1);
    for (const d of graph.get(id) || []) visit(d, [...trail, id]);
    state.set(id, 2);
  };
  for (const id of graph.keys()) visit(id, []);
  return errors;
}

function summary(ledger, roles) {
  const resolved = resolve(ledger, roles);
  const open = resolved.filter(a => OPEN.has(a.status));
  const blocked = open.filter(a => a.effectiveStatus === 'blocked');
  const waiting = {};
  const rootWaiting = {};
  for (const a of blocked) {
    for (const r of a.waitingOnRoles) (waiting[r] ||= []).push(a.id);
    for (const r of a.rootWaitingOn) (rootWaiting[r] ||= []).push(a.id);
  }
  const perRole = {};
  for (const r of roles.roles) {
    const mine = resolved.filter(a => a.role === r.id);
    perRole[r.id] = Object.fromEntries(STATUSES.map(s => [s, mine.filter(a => a.effectiveStatus === s).length]));
  }
  return {
    generatedAt: now(),
    counts: {
      total: resolved.length,
      open: open.length,
      blocked: blocked.length,
      awaitingPublisher: (rootWaiting.publisher || []).length,
      inReview: open.filter(a => a.effectiveStatus === 'review').length,
      done: resolved.filter(a => a.status === 'done').length
    },
    waitingOn: waiting,
    rootWaitingOn: rootWaiting,
    perRole
  };
}

// Dashboard views. `items` are resolved assignments (see resolve()).
const VIEWS = ['open', 'publisher', 'agents', 'stuck'];
const isFinished = a => a.status === 'done' || a.status === 'cancelled';
const needsPublisher = a => !isFinished(a) && (a.role === 'publisher' || (a.rootWaitingOn || []).includes('publisher'));
// Whether an item belongs to a view, ignoring status; inView adds "is open".
function matchesView(a, view) {
  if (view === 'publisher') return a.role === 'publisher' || (a.rootWaitingOn || []).includes('publisher');
  if (view === 'agents') return a.role !== 'publisher' && a.executor?.platform !== 'image-system' && a.executor?.platform !== 'human';
  if (view === 'stuck') return a.effectiveStatus === 'blocked' || a.executor?.platform === 'image-system' || (a.rootWaitingOn || []).includes('img');
  return true;
}
const inView = (a, view) => !isFinished(a) && matchesView(a, view);
// The ledger table: finished items only when asked for.
const filterItems = (items, view, showFinished) => items.filter(a => (showFinished || !isFinished(a)) && matchesView(a, view));

// The latest checkpoint note that starts with "NEXT: ", without the prefix.
function nextStep(a) {
  for (let i = (a.checkpoints || []).length - 1; i >= 0; i--) {
    const m = /^NEXT: (.+)/s.exec(a.checkpoints[i].note || '');
    if (m) return m[1].trim();
  }
  return null;
}
const ageDays = (iso, at = Date.now()) => Math.max(0, Math.floor((at - Date.parse(iso)) / 86400000));
// Open items: publisher first, then priority, then least recently updated.
const nextUp = (items, view = 'open') => items.filter(a => inView(a, view)).sort((a, b) =>
  (needsPublisher(b) - needsPublisher(a)) || a.priority.localeCompare(b.priority) || Date.parse(a.updatedAt) - Date.parse(b.updatedAt) || a.id.localeCompare(b.id));
const cosLine = a => `${a.id}: ${nextStep(a) || a.title} — go`;

return { STATUSES, OPEN, PRIORITIES, BLOCK_KINDS, EXECUTORS, now, resolve, validate, summary, VIEWS, isFinished, needsPublisher, matchesView, inView, filterItems, nextStep, ageDays, nextUp, cosLine };
});
