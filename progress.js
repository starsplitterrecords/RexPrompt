// Publisher progress page. Reads the same live JSON as production-dashboard.js and
// operations-dashboard.js, and reuses their cores (RexProductionDashboard.build,
// VisionsOperations.resolve) instead of re-deriving counts.
(() => {
'use strict';
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const x = document.createElement(tag); if (text !== undefined && text !== null) x.textContent = String(text); if (cls) x.className = cls; return x; };
const get = async p => { const r = await fetch(p, { cache: 'no-store' }); if (!r.ok) throw Error(p + ': HTTP ' + r.status); return r.json(); };
const DAY = 864e5, RECENT = 30 * DAY, NEEDS_SHOWN = 8;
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
async function visionsMetadata(visuals) {
  const base = visuals.visionsSeriesRawBase || 'https://raw.githubusercontent.com/starsplitterrecords/StarSplitterVisions/main/sites/visions/src/content/series';
  const out = {};
  await Promise.all(Object.entries(visuals.series || {}).map(async ([sid, v]) => {
    if (!v.visionsSlug) return;
    try { out[sid] = await get(base + '/' + encodeURIComponent(v.visionsSlug) + '.json'); }
    catch (e) { out[sid] = { error: String(e) }; }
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

function render({ model, shows, drafts, items }) {
  const now = Date.now();
  // Needs you: open items owned by the publisher or ultimately waiting on the publisher.
  const needs = items.filter(a => OPEN.has(a.status) && (a.role === 'publisher' || a.rootWaitingOn.includes('publisher')))
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  const list = $('needs'); list.replaceChildren();
  if (!needs.length) list.append(el('li', 'Nothing is waiting on you.', 'muted'));
  needs.forEach((a, i) => list.append(el('li', a.title, i >= NEEDS_SHOWN ? 'hidden' : '')));
  $('needsMore').replaceChildren();
  if (needs.length > NEEDS_SHOWN) {
    const b = el('button', `Show all ${needs.length}`, 'more'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      list.querySelectorAll('li').forEach((li, i) => li.classList.toggle('hidden', !open ? false : i >= NEEDS_SHOWN));
      b.setAttribute('aria-expanded', String(!open)); b.textContent = open ? `Show all ${needs.length}` : 'Show fewer';
    });
    $('needsMore').append(b);
  }

  const names = new Map(shows.map(s => [s.seriesId, s.seriesName]));
  const lastApproval = new Map();
  for (const d of Object.values(drafts)) if (d.status === 'approved-production-draft' && d.updatedAt > (lastApproval.get(d.seriesId) || '')) lastApproval.set(d.seriesId, d.updatedAt);
  const lastLedger = new Map();
  for (const a of items) if (a.series && a.updatedAt > (lastLedger.get(a.series) || '')) lastLedger.set(a.series, a.updatedAt);
  const blocked = items.filter(a => OPEN.has(a.status) && a.effectiveStatus === 'blocked' && a.series);

  const groups = new Map();
  for (const r of dedupe(model.rows)) { if (!groups.has(r.seriesId)) groups.set(r.seriesId, []); groups.get(r.seriesId).push(r); }
  const series = [...groups].map(([id, rows]) => {
    rows.sort((a, b) => (a.issueNumber ?? 999) - (b.issueNumber ?? 999) || a.issueId.localeCompare(b.issueId));
    const approved = rows.reduce((n, r) => n + r.approvedIndexed, 0), total = rows.reduce((n, r) => n + r.denominator, 0);
    const released = rows.some(r => r.releases.length);
    const latest = [lastApproval.get(id), lastLedger.get(id)].filter(Boolean).sort().at(-1);
    const recent = latest && now - Date.parse(latest) < RECENT;
    return { id, name: names.get(id) || id, rows, approved, total, released, approvedAt: lastApproval.get(id) || '', latest: latest || '', started: approved > 0 || released || recent };
  });
  const active = series.filter(s => s.started).sort((a, b) => b.approvedAt.localeCompare(a.approvedAt) || b.latest.localeCompare(a.latest) || a.name.localeCompare(b.name));
  const idle = series.filter(s => !s.started).sort((a, b) => a.name.localeCompare(b.name));

  const box = $('series'); box.replaceChildren();
  for (const s of active) {
    const card = el('article', null, 'series');
    card.append(el('h3', s.name));
    const ov = el('div', null, 'overall');
    ov.append(bar(s.approved, s.total, `${s.name}: ${s.approved} of ${s.total} pages approved`), el('span', `${s.approved} of ${s.total} pages`, 'val'));
    card.append(ov);
    const ul = el('ul', null, 'issues');
    for (const r of s.rows) {
      const label = issueLabel(r), done = r.approvedIndexed, total = r.denominator;
      const status = r.releases.length ? ['Released', 'released'] : done >= total ? ['Ready', 'ready'] : done > 0 ? ['In production', 'prod'] : ['Not started', ''];
      const li = el('li', null, 'issue');
      const top = el('div', null, 'top'); top.append(el('span', label, 'name'), el('span', status[0], 'status ' + status[1])); li.append(top);
      const row = el('div', null, 'row');
      row.append(bar(done, total, `${label}: ${done} of ${total} pages approved`, status[1]), el('span', `${done} of ${total} pages`, 'count'));
      li.append(row);
      // At most one short hint: a blocked ledger item for this issue wins, then pages left.
      const block = r.issueNumber != null && blocked.find(a => a.series === s.id && issueInTitle(a.title) === r.issueNumber);
      let hint = null;
      if (block) hint = [block.rootWaitingOn.includes('publisher') ? 'Waiting on you — see Needs you' : 'Blocked — see operations dashboard', 'warn'];
      else if (status[0] === 'In production') hint = [`${total - done} ${total - done === 1 ? 'page' : 'pages'} left`, ''];
      if (hint) li.append(el('div', hint[0], 'hint ' + hint[1]));
      ul.append(li);
    }
    card.append(ul);
    box.append(card);
  }
  $('notStartedBox').hidden = !idle.length;
  $('notStarted').replaceChildren(...idle.map(s => el('li', `${s.name} · ${s.rows.length} ${s.rows.length === 1 ? 'issue' : 'issues'}`)));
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
