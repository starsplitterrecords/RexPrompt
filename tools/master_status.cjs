#!/usr/bin/env node
'use strict';
// Report draft versus master state for every approved production unit.
//   node tools/master_status.cjs            portfolio and per-issue summary
//   node tools/master_status.cjs --json     full per-unit states
// Read-only. Rules: production/approval-policy.json → masterPolicy.
const fs = require('node:fs');
const path = require('node:path');
const { STATES, summarize, classifyDrafts } = require('../production-master-core.js');

const root = path.resolve(__dirname, '..');
const json = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const drafts = json('production/drafts/manifest.json').drafts;
const states = classifyDrafts({
  drafts,
  sourceQuality: json('production/portfolio-source-quality.json'),
  issueStructure: json('production/issue-structure.json'),
  shows: json('data/shows.json'),
  masters: json('production/masters/manifest.json')
});

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(states, null, 2));
  process.exit(0);
}

const fmt = c => Object.entries(c).filter(([k, n]) => n && k !== 'no-draft').map(([k, n]) => `${n} ${STATES[k].toLowerCase()}`).join('; ');
console.log('PORTFOLIO: ' + fmt(summarize(Object.values(states))));
const byIssue = new Map();
for (const [key, s] of Object.entries(states)) {
  const d = drafts[key], k = `${d.seriesId}::${d.issueId}`;
  if (!byIssue.has(k)) byIssue.set(k, []);
  byIssue.get(k).push(s);
}
for (const [k, list] of [...byIssue].sort()) console.log(`  ${k}: ${fmt(summarize(list))}`);
