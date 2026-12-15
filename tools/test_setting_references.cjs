#!/usr/bin/env node
'use strict';
// Keeper settings[] (setting references by setting ID) and the setting IDs that
// tools/assemble_recipes.cjs reports per unit. The package side is tested in
// tools/test_build_work_order_package.py.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const K = require('../reference-keeper-contract.js');

const root = path.resolve(__dirname, '..');
const load = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const shows = load('data/shows.json');
const manifest = load('production/references/reference-keeper-manifest.json');

// Setting IDs per series, from every settings.json the series' shows load (index.html seriesId rule).
function settingIdsBySeries() {
  const out = {};
  for (const show of shows) {
    const name = String(show.seriesName || show.name || show.id || '').split(' — ')[0].trim();
    const sid = show.seriesId || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const f = path.join(root, show.basePath || 'data', 'settings.json');
    out[sid] = out[sid] || [];
    if (fs.existsSync(f)) out[sid].push(...Object.keys(JSON.parse(fs.readFileSync(f, 'utf8'))));
  }
  return out;
}
const settingIds = settingIdsBySeries();

// 1. The real manifest passes, including every settings[] ID existing in its series.
const real = K.checkManifest(manifest, shows, settingIds);
assert.deepEqual(real.errors, [], real.errors.join('\n'));
const linked = Object.values(manifest.references).filter(r => r.settings);
assert(linked.length >= 3, 'Low Tide setting sheets should carry settings[]');
for (const id of ['S_lt_harbor_phase', 'S_lt_harbor_phase_transit', 'S_lt_municipal_control_room'])
  assert(linked.some(r => r.seriesId === 'low-tide' && r.settings.includes(id)), 'No Keeper reference for ' + id);

// 2. The per-series keeper record carries the same settings[] as the manifest.
const record = load('production/references/low-tide/keeper/characters-from-released.json').entries;
for (const r of linked.filter(r => r.seriesId === 'low-tide')) {
  const e = record.find(x => x.id === r.id);
  assert(e, r.id + ' missing from the Low Tide keeper record');
  assert.deepEqual(e.settings, r.settings, r.id + ': settings[] differs between manifest and keeper record');
}

// 3. Shape and reference checks on synthetic entries.
const base = manifest.references['low-tide::setting::lt-harbor-phase'];
const check = (settings, ids) => {
  const r = { ...base };
  if (settings === undefined) delete r.settings; else r.settings = settings;
  return K.checkManifest({ schemaVersion: 1, references: { [r.id]: r } }, shows, ids).errors;
};
assert.deepEqual(check(undefined, settingIds), [], 'settings[] is optional');
assert.deepEqual(check([], settingIds), [], 'an empty settings[] is allowed');
assert.deepEqual(check(['S_lt_harbor_phase'], settingIds), []);
assert.match(check('S_lt_harbor_phase', settingIds).join(), /settings must be an array/);
assert.match(check([''], settingIds).join(), /settings must be an array/);
assert.match(check([3], settingIds).join(), /settings must be an array/);
assert.match(check(['S lt'], settingIds).join(), /settings must be an array/);
assert.match(check(['S_lt_flats', 'S_lt_flats'], settingIds).join(), /duplicate setting ID/);
assert.match(check(['S_lt_nowhere'], settingIds).join(), /S_lt_nowhere not in the series settings.json/);
assert.match(check(['S_lt_nowhere'], { 'other-series': ['S_lt_nowhere'] }).join(), /not in the series settings.json/);
assert.deepEqual(check(['S_lt_nowhere']), [], 'without settingIds (browser), only the shape is checked');

// 4. assemble_recipes.cjs reports each unit's setting IDs; text and cast are unaffected.
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'setting-refs-'));
try {
  const req = path.join(dir, 'req.json'), out = path.join(dir, 'out.json');
  fs.writeFileSync(req, JSON.stringify({ issues: { 'low-tide::low-tide-c04': ['LT_C04_P18', 'LT_C04_P12'], 'shattering::shattering-i01': ['SHAT_I01_P01'] } }));
  execFileSync('node', [path.join(root, 'tools/assemble_recipes.cjs'), req, out], { cwd: root, stdio: 'inherit' });
  const res = JSON.parse(fs.readFileSync(out, 'utf8')).issues;
  const lt = res['low-tide::low-tide-c04'].units;
  assert.deepEqual(lt.LT_C04_P18.settings, ['S_lt_municipal_control_room']);
  assert.deepEqual(lt.LT_C04_P12.settings, ['S_lt_glass_rail__gr2_crowded_night']);
  assert(lt.LT_C04_P18.text.includes('=== PAGE: LT_C04_P18 ==='));
  assert(Array.isArray(lt.LT_C04_P18.characters));
  assert.deepEqual(res['shattering::shattering-i01'].units.SHAT_I01_P01.settings, [], 'a unit with no setting reports none');
} finally { fs.rmSync(dir, { recursive: true, force: true }); }

console.log('Setting references: manifest settings[] valid, records in sync, assembler reports setting IDs.');
