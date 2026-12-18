(() => {
'use strict';
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const x = document.createElement(tag); if (text !== undefined && text !== null) x.textContent = String(text); if (cls) x.className = cls; return x; };
const get = async p => { const r = await fetch(p, { cache: 'no-store' }); if (!r.ok) throw Error(p + ': HTTP ' + r.status); return r.json(); };
const LABEL = { queued: 'Queued', in_progress: 'In progress', blocked: 'Blocked', review: 'In review', done: 'Done', cancelled: 'Cancelled' };
const chip = (text, cls) => el('span', text, 'chip ' + (cls || ''));
const fmt = iso => iso ? new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '';

let roles, byRole, items, selectedRole = '', view = 'open', nextAll = false;
const VIEW_LABEL = { open: 'All open', publisher: 'Needs publisher', agents: 'Agents', stuck: 'Blocked or waiting on IMG' };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* no storage: state lasts for this visit */ } }
};
let showFinished = store.get('opsShowFinished') === '1';

function roleName(id) {
  const r = byRole.get(id);
  return r ? `${r.code} · ${r.title}` : id;
}
const roleCode = id => byRole.get(id)?.code || id;

function metrics(s) {
  const box = $('metrics'); box.replaceChildren();
  [['Open', s.counts.open, ''], ['Blocked', s.counts.blocked, s.counts.blocked ? 'bad' : ''], ['Awaiting publisher', s.counts.awaitingPublisher, s.counts.awaitingPublisher ? 'warn' : ''],
   ['In review', s.counts.inReview, ''], ['Done', s.counts.done, '']].forEach(([k, v, c]) => {
    const m = el('div', null, 'metric ' + c); m.append(el('strong', v), el('span', k)); box.append(m);
  });
}

function decisions() {
  const box = $('decisions'); box.replaceChildren();
  const direct = items.filter(a => a.effectiveStatus === 'blocked' && a.blockedBy && a.blockedBy.on === 'publisher');
  if (!direct.length) { box.append(el('p', 'Nothing is waiting on you.', 'muted')); return; }
  for (const a of direct) {
    const d = el('div', null, 'decision');
    const h = el('h3'); h.append(chip(a.priority, 'p-' + a.priority), document.createTextNode(` ${a.id} · ${a.title}`));
    d.append(h, el('p', a.blockedBy.detail));
    const downstream = items.filter(x => x.id !== a.id && x.waitingOn.some(w => w.via === a.id));
    const meta = `Owner ${roleCode(a.role)} · blocked since ${fmt(a.blockedBy.since)}` + (downstream.length ? ` · also holding ${downstream.map(x => x.id).join(', ')}` : '');
    d.append(el('p', meta, 'muted'));
    box.append(d);
  }
}

function board() {
  const box = $('board'); box.replaceChildren();
  const lanes = new Map();
  for (const a of items.filter(x => x.effectiveStatus === 'blocked')) {
    for (const w of a.waitingOn) {
      const who = byRole.has(w.who) ? w.who : (items.find(x => x.id === w.who)?.role || w.who);
      if (!lanes.has(who)) lanes.set(who, []);
      lanes.get(who).push({ a, w });
    }
  }
  if (!lanes.size) { box.append(el('p', 'No blocked assignments.', 'muted')); return; }
  const order = [...lanes.keys()].sort((x, y) => (x === 'publisher' ? -1 : y === 'publisher' ? 1 : lanes.get(y).length - lanes.get(x).length));
  for (const who of order) {
    const lane = el('div', null, 'lane');
    const h = el('h3', roleName(who) + ' '); h.append(el('span', `· ${lanes.get(who).length} waiting`)); lane.append(h);
    for (const { a, w } of lanes.get(who)) {
      const it = el('div', null, 'item');
      const t = el('div'); t.append(chip(a.priority, 'p-' + a.priority), document.createTextNode(` ${a.id} ${a.title}`)); it.append(t);
      it.append(el('div', `${roleCode(a.role)} waits: ${w.kind}. ${w.detail}`, 'chain'));
      if (a.rootWaitingOn.length && !a.rootWaitingOn.includes(who)) it.append(el('div', 'Ultimately waiting on ' + a.rootWaitingOn.map(roleCode).join(', '), 'chain'));
      lane.append(it);
    }
    box.append(lane);
  }
}

function roleButton(r) {
  const b = el('button', null, 'role ' + r.kind);
  b.type = 'button';
  b.setAttribute('aria-pressed', String(selectedRole === r.id));
  const mine = items.filter(a => a.role === r.id);
  const n = s => mine.filter(a => a.effectiveStatus === s).length;
  b.append(el('b', `${r.code} · ${r.title}`));
  const c = el('div', null, 'counts');
  c.append(chip(n('in_progress'), 's-in_progress'), chip(n('blocked'), 's-blocked'), chip(n('queued')), chip(n('review'), 's-review'));
  b.append(c);
  if (r.kind === 'external') b.append(el('small', 'Runs in the image production system'));
  if (r.charterStatus) b.append(el('small', r.charterStatus));
  b.addEventListener('click', () => { selectedRole = selectedRole === r.id ? '' : r.id; $('fRole').value = selectedRole; render(); });
  return b;
}

function org() {
  const box = $('org'); box.replaceChildren();
  const children = id => roles.roles.filter(r => r.reportsTo === id);
  const level = (parentId, container) => {
    const kids = children(parentId);
    if (!kids.length) return;
    const row = el('div', null, 'org-row');
    kids.forEach(k => row.append(roleButton(k)));
    container.append(row);
    for (const k of kids) {
      if (children(k.id).length) {
        const sub = el('div', null, 'indent');
        sub.append(el('small', `Reports to ${k.code}`));
        level(k.id, sub);
        container.append(sub);
      }
    }
  };
  const top = roles.roles.filter(r => !r.reportsTo);
  const row = el('div', null, 'org-row'); top.forEach(r => row.append(roleButton(r))); box.append(row);
  for (const t of top) { const sub = el('div', null, 'indent'); level(t.id, sub); box.append(sub); }
}

function fillSelect(id, values, label) {
  const s = $(id); const keep = s.value; s.replaceChildren(el('option', 'All'));
  s.firstChild.value = '';
  for (const [v, t] of values) { const o = el('option', t); o.value = v; s.append(o); }
  s.value = keep;
  s.setAttribute('aria-label', label);
}

function table() {
  const role = $('fRole').value, status = $('fStatus').value, series = $('fSeries').value, q = $('fQuery').value.trim().toLowerCase();
  const base = VisionsOperations.filterItems(items, view, showFinished || VisionsOperations.isFinished({ status }));
  const rows = base.filter(a =>
    (!role || a.role === role) && (!status || a.effectiveStatus === status) && (!series || a.series === series) &&
    (!q || [a.id, a.title, a.series, a.executor.context, ...(a.acceptance || [])].join(' ').toLowerCase().includes(q)));
  const body = $('rows'); body.replaceChildren();
  for (const a of rows) {
    const tr = el('tr');
    const td = (x, cls) => { const c = el('td', null, cls); if (x instanceof Node) c.append(x); else c.textContent = x ?? ''; tr.append(c); return c; };
    td(a.id, 'id');
    const t = el('div'); t.append(el('div', a.title)); if (a.series) t.append(el('small', a.series)); td(t);
    td(roleCode(a.role));
    td(chip(LABEL[a.effectiveStatus], 's-' + a.effectiveStatus));
    td(chip(a.priority, 'p-' + a.priority));
    const ex = el('div'); ex.append(el('div', a.executor.platform)); if (a.executor.context) ex.append(el('small', a.executor.context)); td(ex);
    td(a.waitingOn.length ? a.waitingOn.map(w => roleCode(byRole.has(w.who) ? w.who : w.who)).join(', ') : '—');
    const d = el('details'); d.append(el('summary', 'Show'));
    const section = (title, arr) => { if (!arr || !arr.length) return; d.append(el('strong', title)); const ul = el('ul'); arr.forEach(x => ul.append(el('li', x))); d.append(ul); };
    section('Acceptance', a.acceptance);
    section('Approval boundary', [a.approvalBoundary]);
    section('Depends on', a.dependsOn);
    section('Evidence', a.evidence);
    section('Checkpoints', a.checkpoints.map(c => `${fmt(c.at)} · ${roleCode(c.by)} · ${c.note}`));
    td(d);
    body.append(tr);
  }
  $('count').textContent = `${rows.length} of ${items.length} assignments` + (showFinished || status ? '' : ` · ${items.filter(VisionsOperations.isFinished).length} finished hidden`);
}

async function copy(text, button) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const t = el('textarea', text); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    t.remove();
  }
  const label = button.textContent;
  button.textContent = ok ? 'Copied' : 'Copy failed: ' + text;
  setTimeout(() => { button.textContent = label; }, ok ? 1500 : 6000);
}

function copyButton(label, text) {
  const b = el('button', label); b.type = 'button'; b.title = text;
  b.addEventListener('click', () => copy(text, b));
  return b;
}

function views() {
  const box = $('views'); box.replaceChildren();
  for (const v of VisionsOperations.VIEWS) {
    const b = el('button', `${VIEW_LABEL[v]} (${items.filter(a => VisionsOperations.inView(a, v)).length})`);
    b.type = 'button'; b.setAttribute('aria-pressed', String(view === v));
    b.addEventListener('click', () => { view = v; nextAll = false; render(); });
    box.append(b);
  }
  const finished = items.filter(VisionsOperations.isFinished).length;
  $('showFinished').checked = showFinished;
  $('showFinishedLabel').textContent = `Show finished (${finished})`;
}

function nextUp() {
  const box = $('next'); box.replaceChildren();
  const list = VisionsOperations.nextUp(items, view);
  const LIMIT = 8;
  for (const a of nextAll ? list : list.slice(0, LIMIT)) {
    const pub = VisionsOperations.needsPublisher(a);
    const c = el('div', null, 'card' + (pub ? ' pub' : ''));
    const h = el('h3'); h.append(chip(a.priority, 'p-' + a.priority), document.createTextNode(` ${a.id} · ${a.title}`)); c.append(h);
    const step = VisionsOperations.nextStep(a);
    c.append(el('p', step ? 'Next: ' + step : 'Next step not set.', step ? '' : 'muted'));
    const days = VisionsOperations.ageDays(a.updatedAt);
    const meta = el('p', null, 'muted');
    meta.append(chip(roleCode(a.role)), chip(LABEL[a.effectiveStatus], 's-' + a.effectiveStatus));
    if (days >= 7) meta.append(chip('stale', 'stale'));
    meta.append(document.createTextNode(` updated ${days === 0 ? 'today' : days === 1 ? '1 day ago' : days + ' days ago'}`));
    c.append(meta);
    const act = el('div', null, 'actions');
    act.append(copyButton('Copy to COS', VisionsOperations.cosLine(a)));
    if (pub) act.append(copyButton('Approve', `${a.id}: approve`), copyButton('Change…', `${a.id}: change: `));
    c.append(act);
    box.append(c);
  }
  if (!list.length) box.append(el('p', 'Nothing open in this view.', 'muted'));
  const more = $('nextMore');
  more.hidden = list.length <= LIMIT;
  more.textContent = nextAll ? 'Show fewer' : `Show all ${list.length}`;
}

function render() { views(); nextUp(); org(); table(); }

async function init() {
  try {
    const [r, ledger] = await Promise.all([get('operations/roles.json'), get('operations/assignments.json')]);
    roles = r; byRole = new Map(r.roles.map(x => [x.id, x]));
    const errors = VisionsOperations.validate(ledger, roles);
    items = VisionsOperations.resolve(ledger, roles).sort((a, b) => a.priority.localeCompare(b.priority) || a.id.localeCompare(b.id));
    const s = VisionsOperations.summary(ledger, roles);
    $('stamp').textContent = `Ledger updated ${fmt(ledger.updatedAt)} · ${items.length} assignments` + (errors.length ? ` · ${errors.length} validation errors` : '');
    if (errors.length) $('stamp').className = 'error';
    metrics(s); decisions(); board();
    fillSelect('fRole', roles.roles.map(x => [x.id, `${x.code} · ${x.title}`]), 'Role');
    fillSelect('fStatus', VisionsOperations.STATUSES.map(x => [x, LABEL[x]]), 'Status');
    fillSelect('fSeries', [...new Set(items.map(a => a.series).filter(Boolean))].sort().map(x => [x, x]), 'Series');
    ['fRole', 'fStatus', 'fSeries'].forEach(id => $(id).addEventListener('change', () => { if (id === 'fRole') selectedRole = $(id).value; render(); }));
    $('fQuery').addEventListener('input', table);
    $('showFinished').addEventListener('change', e => { showFinished = e.target.checked; store.set('opsShowFinished', showFinished ? '1' : '0'); render(); });
    $('nextMore').addEventListener('click', () => { nextAll = !nextAll; nextUp(); });
    render();
  } catch (e) {
    $('stamp').textContent = 'Could not load the operations ledger: ' + e.message;
    $('stamp').className = 'error';
  }
}
init();
})();
