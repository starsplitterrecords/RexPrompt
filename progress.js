// Publisher progress page. Reads the same live JSON as production-dashboard.js and
// operations-dashboard.js, and reuses their cores (RexProductionDashboard.build,
// VisionsOperations.resolve) instead of re-deriving counts.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const x = document.createElement(tag); if (text !== undefined && text !== null) x.textContent = String(text); if (cls) x.className = cls; return x; };
const get = async p => { const r = await fetch(p, { cache: 'no-store' }); if (!r.ok) throw Error(p + ': HTTP ' + r.status); return r.json(); };
const DAY = 864e5, RECENT = 30 * DAY, NEEDS_SHOWN = 5, PROD_SHOWN = 6;
const OPEN = new Set(['queued', 'in_progress', 'blocked', 'review']);

function bar(done, total, label, cls) {
  const pct = total ? Math.round(done / total * 100) : 0;
  const b = el('div', null, 'bar' + (cls ? ' ' + cls : ''));
  b.setAttribute('role', 'progressbar');
  b.setAttribute('aria-valuemin', '0'); b.setAttribute('aria-valuemax', String(total)); b.setAttribute('aria-valuenow', String(done));
  b.setAttribute('aria-label', label);
  const fill = el('span'); fill.style.width = pct + '%'; b.append(fill);
  return b;
}

// "Released" = the issue has a collected edition (publicationType "E") with the same issue
// number in the Star Splitter Visions series metadata (StarSplitterVisions
// sites/visions/src/content/series/<visionsSlug>.json, slugs from production/visual-sources.json).
// This is the publisher's live site content and the same source production-dashboard.js uses
// for "collected-edition-recorded" (row.releases from RexProductionDashboard.build).
// production/released-links.json only maps individual page images and covers one issue.
// A fetch that 404s is always logged by the browser, even when caught. To avoid that for
// slugs with no file on Visions yet (Echoes of a Forgotten War today), list the directory
// once and fetch only files that exist. If the listing fails, try every slug.
const LISTING = 'https://api.github.com/repos/starsplitterrecords/StarSplitterVisions/contents/sites/visions/src/content/series';
async function visionsMetadata(visuals) {
  const base = visuals.visionsSeriesRawBase || 'https://raw.githubusercontent.com/starsplitterrecords/StarSplitterVisions/main/sites/visions/src/content/series';
  let present = null;
  try { present = new Set((await get(LISTING)).map(f => f.name)); } catch (e) { present = null; }
  const out = {};
  await Promise.all(Object.entries(visuals.series || {}).map(async ([sid, v]) => {
    if (!v.visionsSlug) return;
    if (present && !present.has(v.visionsSlug + '.json')) return;
    try { out[sid] = await get(base + '/' + encodeURIComponent(v.visionsSlug) + '.json'); }
    catch (e) { /* unavailable: treated as no recorded release */ }
  }));
  return out;
}

function issueLabel(r) {
  if (/\s/.test(r.issueLabel || '')) return r.issueLabel;
  if (r.issueNumber != null) return (/-v\d+$/.test(r.issueId) ? 'Volume ' : 'Issue ') + r.issueNumber;
  return r.issueLabel || r.issueId;
}

// One row per issue: the production model can list the same issue twice (a curated book and
// an episode slice of a season configuration, or a drafts-only row). Prefer the curated book.
function dedupe(rows) {
  const rank = r => r.denominatorSource === 'curated-book' ? 0 : r.denominatorSource === 'assembled-recipes' ? 1 : 2;
  const best = new Map();
  for (const r of rows) {
    if (r.denominator == null || !r.denominator) continue;
    const k = r.seriesId + '::' + (r.issueNumber ?? r.issueId);
    const cur = best.get(k);
    if (!cur || rank(r) < rank(cur)) best.set(k, r);
  }
  return [...best.values()];
}

const issueInTitle = t => { const m = String(t || '').match(/\b(?:Issue\s*|I)0*(\d{1,2})\b/); return m ? Number(m[1]) : null; };

// Number shown in "Issues 3, 5–12": the parsed issue number, else the number in the label
// (Low Tide Signal chapters have no issue number in the model).
const numberOf = r => r.issueNumber ?? (Number((String(r.issueLabel).match(/\b(?:Issue|Chapter|Volume)\s*(\d+)/i) || [])[1]) || null);
const nounOf = r => /^Chapter\b/i.test(issueLabel(r)) ? 'Chapter' : /^Volume\b/i.test(issueLabel(r)) ? 'Volume' : 'Issue';

function notStartedLine(rows) {
  const nums = rows.map(numberOf).filter(n => n != null).sort((a, b) => a - b);
  const other = rows.filter(r => numberOf(r) == null).map(issueLabel);
  const parts = [];
  for (let i = 0; i < nums.length; i++) {
    let j = i; while (j + 1 < nums.length && nums[j + 1] === nums[j] + 1) j++;
    parts.push(j > i ? `${nums[i]}–${nums[j]}` : String(nums[i])); i = j;
  }
  const noun = nounOf(rows[0]), plural = rows.length > 1 ? noun + 's' : noun;
  return [parts.length ? `${plural} ${parts.join(', ')}` : '', ...other].filter(Boolean).join(', ') + ' not started';
}

function needsYou(items) {
  const needs = items.filter(a => OPEN.has(a.status) && (a.role === 'publisher' || a.rootWaitingOn.includes('publisher')))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const list = $('needs'); list.replaceChildren();
  if (!needs.length) list.append(el('li', 'Nothing is waiting on you.', 'muted'));
  needs.forEach(a => list.append(el('li', a.title)));
  collapse(list, $('needsMore'), NEEDS_SHOWN);
}

// Show the first `n` list items and a "Show all" toggle for the rest.
function collapse(list, more, n) {
  const lis = [...list.children], total = lis.length;
  lis.forEach((li, i) => li.classList.toggle('hidden', i >= n));
  more.replaceChildren();
  if (total <= n) return;
  const b = el('button', `Show all ${total}`, 'more'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
  b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') === 'true';
    lis.forEach((li, i) => li.classList.toggle('hidden', open && i >= n));
    b.setAttribute('aria-expanded', String(!open)); b.textContent = open ? `Show all ${total}` : 'Show fewer';
  });
  more.append(b);
}

function render({ model, shows, drafts, items }) {
  const now = Date.now();
  needsYou(items);

  const names = new Map(shows.map(s => [s.seriesId, s.seriesName]));
  const lastApproval = new Map();
  const bump = (k, t) => { if (t > (lastApproval.get(k) || '')) lastApproval.set(k, t); };
  for (const d of Object.values(drafts)) if (d.status === 'approved-production-draft' && d.updatedAt) { bump(d.seriesId, d.updatedAt); bump(d.seriesId + '::' + d.issueId, d.updatedAt); }
  const issueApprovedAt = r => [lastApproval.get(r.seriesId + '::' + r.issueId), lastApproval.get(r.seriesId + '::' + r.configurationId)].filter(Boolean).sort().at(-1) || '';
  const lastLedger = new Map();
  for (const a of items) if (a.series && a.updatedAt > (lastLedger.get(a.series) || '')) lastLedger.set(a.series, a.updatedAt);
  const blocked = items.filter(a => OPEN.has(a.status) && a.effectiveStatus === 'blocked' && a.series);

  // Per issue: status, display numbers and at most one hint (pages left is shown in the
  // "In production now" strip, so cards only carry the blocked hint).
  const view = r => {
    const label = issueLabel(r), total = r.denominator, released = r.releases.length > 0;
    // A released issue reads as complete even if its pages were never tracked here.
    const done = released ? total : r.approvedIndexed;
    const status = released ? 'Released' : done >= total ? 'Ready' : done > 0 ? 'In production' : 'Not started';
    const block = r.issueNumber != null && blocked.find(a => a.series === r.seriesId && issueInTitle(a.title) === r.issueNumber);
    let hint = null;
    if (block) hint = [block.rootWaitingOn.includes('publisher') ? 'Waiting on you — see Needs you' : 'Blocked — see operations dashboard', 'warn'];
    const count = released && r.approvedIndexed < total ? '' : `${done} of ${total} pages`;
    return { r, label, total, done, status, cls: { Released: 'released', Ready: 'ready', 'In production': 'prod' }[status] || '', hint, count, approvedAt: issueApprovedAt(r) };
  };

  const groups = new Map();
  for (const r of dedupe(model.rows)) { if (!groups.has(r.seriesId)) groups.set(r.seriesId, []); groups.get(r.seriesId).push(view(r)); }
  const series = [...groups].map(([id, issues]) => {
    issues.sort((a, b) => (numberOf(a.r) ?? 999) - (numberOf(b.r) ?? 999) || a.r.issueId.localeCompare(b.r.issueId));
    const done = issues.reduce((n, v) => n + v.done, 0), total = issues.reduce((n, v) => n + v.total, 0);
    const latest = [lastApproval.get(id), lastLedger.get(id)].filter(Boolean).sort().at(-1);
    const recent = latest && now - Date.parse(latest) < RECENT;
    return { id, name: names.get(id) || id, issues, done, total, approvedAt: lastApproval.get(id) || '', latest: latest || '', started: done > 0 || recent };
  });
  const active = series.filter(s => s.started).sort((a, b) => b.approvedAt.localeCompare(a.approvedAt) || b.latest.localeCompare(a.latest) || a.name.localeCompare(b.name));
  const idle = series.filter(s => !s.started).sort((a, b) => a.name.localeCompare(b.name));

  // In production now: the daily view.
  const now_ = series.flatMap(s => s.issues.filter(v => v.status === 'In production').map(v => ({ ...v, series: s.name })))
    .sort((a, b) => b.approvedAt.localeCompare(a.approvedAt));
  const strip = $('inProd'); strip.replaceChildren();
  if (!now_.length) strip.append(el('li', 'Nothing in production right now.', 'muted'));
  for (const v of now_) {
    const li = el('li', null, 'issue');
    const top = el('div', null, 'top'); const nm = el('span', `${v.series} · ${v.label}`, 'name'); nm.title = nm.textContent; top.append(nm); li.append(top);
    const row = el('div', null, 'row');
    row.append(bar(v.done, v.total, `${v.series} ${v.label}: ${v.done} of ${v.total} pages approved`, 'prod'), el('span', `${v.total - v.done} ${v.total - v.done === 1 ? 'page' : 'pages'} left`, 'count'));
    li.append(row); strip.append(li);
  }
  collapse(strip, $('prodMore'), PROD_SHOWN);

  const box = $('series'); box.replaceChildren();
  for (const s of active) {
    const card = el('article', null, 'series');
    card.append(el('h3', s.name));
    const ov = el('div', null, 'overall');
    ov.append(bar(s.done, s.total, `${s.name}: ${s.done} of ${s.total} pages`), el('span', `${s.done} of ${s.total} pages`, 'val'));
    card.append(ov);
    const ul = el('ul', null, 'issues');
    for (const v of s.issues.filter(v => v.status !== 'Not started')) {
      const li = el('li', null, 'issue');
      const top = el('div', null, 'top'); const nm = el('span', v.label, 'name'); nm.title = v.label; top.append(nm, el('span', v.status, 'status ' + v.cls)); li.append(top);
      const row = el('div', null, 'row');
      row.append(bar(v.done, v.total, `${v.label}: ${v.count || 'released'}`, v.cls), el('span', v.count, 'count'));
      li.append(row);
      if (v.hint) li.append(el('div', v.hint[0], 'hint ' + v.hint[1]));
      ul.append(li);
    }
    const rest = s.issues.filter(v => v.status === 'Not started');
    if (rest.length) {
      const li = el('li', notStartedLine(rest.map(v => v.r)), 'issue rest');
      const hints = rest.filter(v => v.hint).map(v => `${v.label}: ${v.hint[0]}`);
      if (hints.length) li.append(el('div', hints.join(' · '), 'hint warn'));
      ul.append(li);
    }
    card.append(ul);
    box.append(card);
  }
  $('notStartedBox').hidden = !idle.length;
  $('notStarted').textContent = idle.map(s => s.name).join(' · ');
}

async function init() {
  try {
    const [shows, inventory, draftManifest, referenceManifest, books, releasedLinks, qualityEvidence, visuals, sourceQuality, roles, ledger] = await Promise.all([
      get('data/shows.json'), get('production/portfolio-recipe-inventory.json'), get('production/drafts/manifest.json'),
      get('production/references/reference-keeper-manifest.json'), get('production/book-manifests.json'), get('production/released-links.json'),
      get('production/portfolio-quality-evidence.json'), get('production/visual-sources.json'), get('production/portfolio-source-quality.json'),
      get('operations/roles.json'), get('operations/assignments.json')]);
    const vm = await visionsMetadata(visuals);
    const model = window.RexProductionDashboard.build({ shows, inventory, draftManifest, referenceManifest, books, releasedLinks, qualityEvidence, sourceQuality, visionsMetadata: vm });
    const items = window.VisionsOperations.resolve(ledger, roles);
    render({ model, shows, drafts: draftManifest.drafts || {}, items });
    $('stamp').textContent = 'Live data, loaded ' + new Date().toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  } catch (e) {
    $('stamp').textContent = 'Could not load progress: ' + e.message;
    $('stamp').className = 'error';
  }
}
init();
})();
