#!/usr/bin/env node
'use strict';
// Page layout check: every story page with three or more panels must say how the
// page is laid out (pageLayout, docs/page-layout-contract.md). Without one the
// image model stacks the panels as full-width strips.
//
//   node tools/page_layout_check.cjs check            no new gaps (CI)
//   node tools/page_layout_check.cjs report [SERIES::ISSUE ...]
//   node tools/page_layout_check.cjs strict SERIES::ISSUE [...] [--units ID,ID]
//        run before packaging: any gap in these issues or pages fails
//   node tools/page_layout_check.cjs update           drop fixed gaps from the list
//
// A gap is one of:
//   no-layout     the page has no pageLayout
//   no-placement  a panel doesn't say where on the page it goes
//   strips        three or more panels are placed as full-width rows
// Gaps that existed when this check was added are listed in
// tools/fixtures/page-layout-known-gaps.json. The list may only shrink.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const DEFAULT_ROOT = path.join(__dirname, '..');
const LIST = 'tools/fixtures/page-layout-known-gaps.json';
const FULL = /\b(full[- ]width|full width of the page|across the (?:full|whole|entire) (?:page|width)|spans? the (?:full|whole|entire) (?:page|width))\b/i;
const PLACE = /\b(upper|lower|top|bottom|left|right|middle|center|centre|central|corner|edge|column|row|tier|band|strip|beside|beneath|below|above|under|across|width|height|half|third|quarter|full[- ]page|whole page|fills|bleed(?:s|ing)?|inset|quadrant)\b/i;
const NOT_STORY = /(COVER|INTRO|TEASER|EDITOR|CAST|TITLE|CREDITS|ENDMATTER|_ED\d|_DOC_|_CR\d)/;

function gapsOf(scene) {
  if (NOT_STORY.test(scene.id || '')) return [];
  if (!Array.isArray(scene.panelPlan) || scene.panelPlan.length < 3) return [];
  if (!scene.pageLayout) return ['no-layout'];
  const panels = scene.pageLayout.panels || [], out = [];
  if (panels.length < scene.panelPlan.length || panels.some(p => !PLACE.test(p.placement || ''))) out.push('no-placement');
  const placed = new Map(panels.map(p => [p.panel, p]));
  // A full-page picture with insets is one image, not a stack.
  const full = panels.filter(p => p.role !== 'inset' && !placed.has(p.insetOf) && p.scale !== 'splash' && FULL.test(p.placement || ''));
  if (full.length > 2) out.push('strips');
  return out;
}

function loader(root) {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const start = html.indexOf('const SHOW_MANIFEST='), end = html.indexOf('function safeFilePart(', start);
  if (start < 0 || end <= start) throw Error('Assembler block not found in index.html');
  const fetchShim = async p => {
    const f = path.join(root, String(p).split('?')[0]);
    if (!fs.existsSync(f)) return { ok: false, status: 404, json: async () => { throw Error('404 ' + p); }, text: async () => '' };
    const t = fs.readFileSync(f, 'utf8');
    return { ok: true, status: 200, json: async () => JSON.parse(t), text: async () => t };
  };
  const ctx = vm.createContext({ fetch: fetchShim, console, atob: s => Buffer.from(s, 'base64').toString('binary'), Blob, Response, DecompressionStream, Uint8Array, document: { querySelectorAll: () => [] } });
  vm.runInContext(html.slice(start, end) + ';globalThis.__api={loadShow,expandIssues,canonicalIssueList,loadJson,SHOW_MANIFEST};', ctx);
  return ctx.__api;
}

async function scan(root, only) {
  const api = loader(root);
  const shows = await api.loadJson(api.SHOW_MANIFEST);
  const out = {}, seen = new Set();
  for (const issue of api.canonicalIssueList(shows.flatMap(api.expandIssues))) {
    const key = issue.seriesId + '::' + issue.issueId;
    if (only && !only.includes(key)) continue;
    seen.add(key);
    const store = await api.loadShow(issue);
    for (const s of store.__scenes) {
      const g = gapsOf(s);
      if (g.length) out[key + '::' + s.id] = g;
    }
  }
  const missing = (only || []).filter(k => !seen.has(k));
  if (missing.length) throw Error('Unknown issue: ' + missing.join(', '));
  return out;
}

const newGaps = (found, known) => Object.entries(found).flatMap(([k, g]) => g.filter(x => !(known[k] || []).includes(x)).map(x => `${k}: ${x}`));

async function main(argv, root = DEFAULT_ROOT) {
  const [cmd, ...rest] = argv;
  const file = path.join(root, LIST);
  const known = () => JSON.parse(fs.readFileSync(file, 'utf8')).gaps;
  if (cmd === 'report' || cmd === 'strict') {
    const at = rest.indexOf('--units');
    const units = at < 0 ? null : (rest[at + 1] || '').split(',').filter(Boolean);
    const keys = at < 0 ? rest : rest.slice(0, at);
    if (cmd === 'strict' && !keys.length) throw Error('strict needs at least one SERIES::ISSUE');
    let rows = Object.entries(await scan(root, keys.length ? keys : null));
    if (units) rows = rows.filter(([k]) => units.includes(k.split('::')[2]));
    rows.forEach(([k, g]) => console.log(`${k}: ${g.join(', ')}`));
    console.log(`${rows.length} page(s) with a layout gap.`);
    return cmd === 'strict' && rows.length ? 1 : 0;
  }
  const found = await scan(root);
  if (cmd === 'update') {
    const old = fs.existsSync(file) ? known() : null, gaps = {};
    for (const [k, g] of Object.entries(found)) {
      const keep = old ? g.filter(x => (old[k] || []).includes(x)) : g;
      if (keep.length) gaps[k] = keep;
    }
    fs.writeFileSync(file, JSON.stringify({ note: 'Pages that had a layout gap when this check was added. This list may only shrink.', gaps }, null, 1) + '\n');
    console.log(`${Object.keys(gaps).length} known gap page(s) listed.`);
    return 0;
  }
  if (cmd !== 'check') throw Error('usage: page_layout_check.cjs check | report | strict | update');
  const bad = newGaps(found, known());
  bad.forEach(x => console.error('NEW LAYOUT GAP ' + x));
  console.log(`${Object.keys(found).length} page(s) with a known gap, ${bad.length} new.`);
  return bad.length ? 1 : 0;
}

module.exports = { gapsOf, newGaps, scan };
if (require.main === module) main(process.argv.slice(2)).then(c => { process.exitCode = c; }, e => { console.error(e.message); process.exitCode = 1; });
