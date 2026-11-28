// Draft versus master state for approved production units
// (production/approval-policy.json → masterPolicy). Shared by the production
// dashboard and tools/master_status.cjs.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.RexMasterStatus = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const MASTER = { width: 2400, height: 3840, mimeType: 'image/png' };
  const PROFILED = new Set(['ICC embedded', 'sRGB chunk']);

  const STATES = {
    'approved-master': 'Approved master',
    'master-candidate': 'Master candidate',
    'needs-color-profile': 'Master size, colour space undocumented',
    'draft-size': 'Approved draft, below master size',
    'own-standard-pending': 'Cover, editorial or strip: own standard not yet defined',
    'no-draft': 'No approved draft'
  };

  // facts: production/portfolio-source-quality.json image record
  // role: issue-structure special-unit role (cover, opening-editorial, ...) or null
  // unitLabel: the series' unit label from data/shows.json (PAGE, STRIP, SCENE)
  // master: production/masters/manifest.json record or undefined
  function classify({ hasDraft, facts, role, unitLabel, master }) {
    if (master) return 'approved-master';
    if (!hasDraft) return 'no-draft';
    if (role || unitLabel === 'STRIP') return 'own-standard-pending';
    if (!facts) return 'draft-size';
    const masterSize = facts.width === MASTER.width && facts.height === MASTER.height && facts.mimeType === MASTER.mimeType;
    if (!masterSize) return 'draft-size';
    return PROFILED.has(facts.colorProfile) ? 'master-candidate' : 'needs-color-profile';
  }

  function summarize(states) {
    const counts = Object.fromEntries(Object.keys(STATES).map(k => [k, 0]));
    for (const s of states) counts[s] = (counts[s] || 0) + 1;
    return counts;
  }

  // Index helpers so callers can classify by manifest key.
  function specialRoles(issueStructure) {
    const roles = new Map();
    for (const issue of Object.values(issueStructure?.issues || {})) {
      for (const u of issue.specialUnits || []) roles.set(`${issue.seriesId}::${u.unitId}`, u.role);
    }
    return roles;
  }

  function unitLabels(shows) {
    const labels = new Map();
    for (const s of shows || []) if (s.seriesId && !labels.has(s.seriesId)) labels.set(s.seriesId, s.unitLabel || null);
    return labels;
  }

  function classifyDrafts({ drafts, sourceQuality, issueStructure, shows, masters }) {
    const roles = specialRoles(issueStructure), labels = unitLabels(shows);
    const facts = sourceQuality?.images || {}, recorded = masters?.masters || {};
    const out = {};
    for (const [key, d] of Object.entries(drafts || {})) {
      out[key] = classify({
        hasDraft: true,
        facts: facts[key],
        role: roles.get(`${d.seriesId}::${d.recipeId}`) || null,
        unitLabel: labels.get(d.seriesId),
        master: recorded[key]
      });
    }
    return out;
  }

  return { MASTER, STATES, classify, summarize, classifyDrafts };
});
