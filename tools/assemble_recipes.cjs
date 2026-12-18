#!/usr/bin/env node
'use strict';
// Assemble exact recipe text with RexPrompt's real assembler (index.html), in Node.
//
//   node tools/assemble_recipes.cjs REQUEST.json OUT.json
//
// REQUEST: {"issues": {"<series>::<issue>": ["UNIT", ...]}, "seriesCharacters": ["<series>", ...]}
// OUT:     {"issues": {key: {issueLabel, seriesName, order, units: {UNIT: {text, characters, settings} | {error}}}},
//           "characters": {series: {"<series>::<issue>": {order: [...], units: {UNIT: [handles]}, settings: {UNIT: [setting IDs]}}}}}
// Runs the same code the browser runs (SHOW_MANIFEST .. safeFilePart), reading files from disk.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const start = html.indexOf('const SHOW_MANIFEST=');
const end = html.indexOf('function safeFilePart(', start);
if (start < 0 || end <= start) throw Error('Assembler block not found in index.html');

function fetchShim(p) {
  const f = path.join(root, String(p).split('?')[0]);
  if (!fs.existsSync(f)) return Promise.resolve({ ok: false, status: 404, json: async () => { throw Error('404 ' + p); }, text: async () => '' });
  const t = fs.readFileSync(f, 'utf8');
  return Promise.resolve({ ok: true, status: 200, json: async () => JSON.parse(t), text: async () => t });
}
const ctx = vm.createContext({ fetch: fetchShim, console, atob: s => Buffer.from(s, 'base64').toString('binary'), Blob, Response, DecompressionStream, Uint8Array, document: { querySelectorAll: () => [] } });
vm.runInContext(html.slice(start, end) + ';globalThis.__api={loadShow,assembleScene,expandIssues,canonicalIssueList,loadJson,SHOW_MANIFEST};', ctx);
const api = ctx.__api;

// Characters a unit shows, from the recipe's explicit cast fields; a text scan is
// only a fallback for records with no cast field.
function handles(scene) {
  const out = new Set();
  const add = v => { if (typeof v === 'string' && v.trim()) out.add(v.trim()); };
  const visible = scene.promptVisibleCharacters;
  const fields = Array.isArray(visible) && visible.length ? [visible] : [scene.charactersInline, scene.characters];
  for (const v of fields) if (Array.isArray(v)) v.forEach(x => add(typeof x === 'string' ? x : x && (x.handle || x.id)));
  if (!out.size) for (const m of JSON.stringify(scene).matchAll(/@[a-z0-9]+(?:\.[a-z0-9_-]+)+/gi)) out.add(m[0]);
  return [...out];
}

// Setting IDs a unit is set in: its `setting` field (a settings.json key), as an array.
function settingIds(scene) {
  const v = scene.setting;
  return typeof v === 'string' && v.trim() ? [v.trim()] : [];
}

(async () => {
  const [reqPath, outPath] = process.argv.slice(2);
  if (!reqPath || !outPath) throw Error('usage: assemble_recipes.cjs REQUEST.json OUT.json');
  const req = JSON.parse(fs.readFileSync(reqPath, 'utf8'));
  const shows = await api.loadJson(api.SHOW_MANIFEST);
  const issues = api.canonicalIssueList(shows.flatMap(api.expandIssues));
  const out = { issues: {}, characters: {} };

  for (const [key, ids] of Object.entries(req.issues || {})) {
    const [sid, iid] = key.split('::');
    const issue = issues.find(i => i.seriesId === sid && i.issueId === iid);
    if (!issue) { out.issues[key] = { error: 'issue not found' }; continue; }
    const store = await api.loadShow(issue);
    const scenes = store.__scenes;
    const res = { issueLabel: issue.issueLabel, seriesName: issue.seriesName, order: scenes.map(s => s.id), units: {} };
    for (const id of ids) {
      const i = scenes.findIndex(s => s.id === id);
      if (i < 0) { res.units[id] = { error: 'no recipe with this id' }; continue; }
      try { res.units[id] = { text: api.assembleScene(scenes[i], store, i, { includeManual: false }), characters: handles(scenes[i]), settings: settingIds(scenes[i]) }; }
      catch (e) { res.units[id] = { error: 'assembleScene failed: ' + e.message }; }
    }
    out.issues[key] = res;
  }

  for (const sid of req.seriesCharacters || []) {
    out.characters[sid] = {};
    for (const issue of issues.filter(i => i.seriesId === sid)) {
      try {
        const store = await api.loadShow(issue);
        const units = {}, settings = {};
        for (const s of store.__scenes) { units[s.id] = handles(s); settings[s.id] = settingIds(s); }
        out.characters[sid][`${sid}::${issue.issueId}`] = { order: store.__scenes.map(s => s.id), units, settings };
      } catch (e) { out.characters[sid][`${sid}::${issue.issueId}`] = { error: e.message }; }
    }
  }
  fs.writeFileSync(outPath, JSON.stringify(out, null, 1));
})().catch(e => { console.error('ERROR ' + e.message); process.exit(1); });
