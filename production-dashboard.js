(()=>{
'use strict';
const $=id=>document.getElementById(id);
const get=async p=>{const r=await fetch(p,{cache:'no-store'});if(!r.ok)throw Error(p+': HTTP '+r.status);return r.json()};
const el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=String(text);if(cls)x.className=cls;return x};
function chip(label,type){const c=el('span',label,'chip '+(type||''));return c}
const td=(row,txt)=>{const c=el('td',txt);row.append(c);return c};
const tableRow=(values)=>{let r=el('tr');values.forEach(x=>td(r,x));return r};
function showLink(url,label){
 if(!url)return el('span',label||'Unknown','muted');
 const a=el('a',label||url);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function githubFile(p){return 'https://github.com/starsplitterrecords/RexPrompt/blob/main/'+p.split('/').map(encodeURIComponent).join('/')}
function draw(m,issueStructure){
 $('loadState').textContent='All '+m.totals.registeredConfigurations+' production configurations reconciled with assembled recipes, approved artwork and curated books. Released editions are independently verified; unknown does not mean missing.';
 const structures=Object.values(issueStructure.issues||{});
 const cards=[
 ['Production configurations',m.totals.registeredConfigurations],
 ['Curated books',structures.filter(x=>x.readingOrder==='curated-complete-book').length],
 ['Issue structures audited',structures.length],
 ['Distinct production recipe IDs',m.totals.distinctAssembledUnits],
 ['Approved artwork records',m.totals.approvedDraftManifestEntries],
 ['Keeper references',m.totals.keeperReferences],
 ['Source images audited',m.totals.sourceImagesAudited],
 ['Unindexed book units',m.totals.knownBookGaps],
 ['Recorded recovery leads',m.totals.unresolvedCandidates]
 ];
 $('metrics').replaceChildren(...cards.map(([t,v])=>{const box=el('div',undefined,'metric');box.append(el('strong',v),el('small',t));return box}));
 const seriesFilter=$('seriesFilter'),query=$('query'),qualityFilter=$('qualityFilter');
 seriesFilter.replaceChildren(el('option','All series'));
 seriesFilter.firstElementChild.value='';
 m.series.forEach(s=>{let option=el('option',s.id);option.value=s.id;seriesFilter.append(option)});
 const summary=$('seriesList'),issueRows=$('issueRows'),audit=$('audit');
 audit.textContent=m.evidence.auditErrors.length?'Assembler audit errors: '+m.evidence.auditErrors.join(' · '):
  'Assembler audit: no reported errors. '+m.evidence.auditWarnings.length+' informational warnings. Mastering and artwork quality require separate evidence.';
 function render(){
  const f=seriesFilter.value,q=query.value.trim().toLowerCase(),flag=qualityFilter.value;
  summary.replaceChildren();
  for(const s of m.series.filter(x=>!f||x.id===f)){
   const row=tableRow([s.id,s.configurationCount,s.distinctRecipeUnits,s.approvedDraftUnits,s.keeper.total,s.linkedUnits]);
   const release=el('td');
   release.append(chip(s.releaseMetadata==='available'?s.publishedEditions.length+' edition(s)':s.releaseMetadata==='unavailable'?'Metadata unavailable':'Not configured',s.releaseMetadata==='available'?'ok':'neutral'));
   row.append(release);summary.append(row);
  }
  issueRows.replaceChildren();
  const list=m.rows.filter(r=>(!f||r.seriesId===f)&&(!q||
   [r.seriesId,r.issueId,r.configurationId,...r.units.map(x=>x.recipeId)].some(x=>String(x||'').toLowerCase().includes(q)))&&(
    flag==='all'||(flag==='gaps'&&r.units.some(u=>u.draftState!=='approved-draft-indexed'))||
    (flag==='recovery'&&r.recoveryCandidates.length)||(flag==='published'&&r.releases.length)||(flag==='quality'&&r.quality.some(x=>x.classification!=='unknown'))));
  $('resultCount').textContent=list.length+' production issue/configuration rows. Configuration and assembled-recipe totals are not interchangeable.';
  for(const r of list){
   const tr=el('tr');
   td(tr,r.seriesId);let name=el('td');name.append(el('b',r.issueLabel),el('small',r.issueId,'muted'));tr.append(name);
   td(tr,r.assembledCount===null?'Unavailable':r.assembledCount);
   const den=el('td');den.append(el('b',r.denominator===null?'Unknown':r.denominator),el('small',r.denominatorSource==='curated-book'?'Complete book inventory':r.denominatorSource==='assembled-recipes'?'Assembled recipe inventory':'Unresolved source','muted'));tr.append(den);
   const ap=el('td');ap.append(chip(r.approvedIndexed+' indexed',r.approvedIndexed?'ok':'neutral'));tr.append(ap);
   td(tr,r.notIndexedCount===null?'Unknown':r.notIndexedCount+' unindexed');
   td(tr,r.keeperCoverage.total+' Keeper');
   const mastering=el('td');mastering.append(chip(r.mastering,r.mastering==='mastered'?'ok':'neutral'));
   if(r.masterSummary){const m=r.masterSummary;mastering.append(el('small',`${m['approved-master']} approved masters · ${m['master-candidate']} candidates · ${m['needs-color-profile']} need colour profile · ${m['draft-size']} draft size · ${m['own-standard-pending']} own standard pending`,'muted'))}
   tr.append(mastering);
   const exp=el('td');exp.append(chip(r.exporterReadiness,r.exporterReadiness==='inventory-complete-not-mastered'?'warn':'neutral'));tr.append(exp);
   const rel=el('td');rel.append(chip(r.published,r.releases.length?'ok':'neutral'));tr.append(rel);
   const detail=el('td');
   const structure=issueStructure.issues?.[[r.seriesId,r.issueId].join('::')];
   const roles=new Map((structure?.specialUnits||[]).map(x=>[x.unitId,x]));
   const d=el('details'),head=el('summary','Inspect exact IDs');
   d.append(head);
   const intro=el('p','Unindexed here is not evidence that the image was never generated or is absent from other storage. Approved draft records are not artistic, mastering, or export certification.','muted');
   d.append(intro);
   if(structure){
     const label=structure.readingOrder==='curated-complete-book'?'Curated complete-book order':'Source recipe order only (not a complete book)';
     const cover=structure.coverStatus==='ordered'?'cover ordered first':structure.coverStatus==='available-in-separate-shelf'?'cover exists on a separate shelf but is NOT book-ordered':'no cover established in ordered units';
     d.append(el('p','Issue structure: '+label+'; '+cover+'.','muted'));
     if(structure.specialUnits.length){const p=el('p');p.append(el('b','Editorial and supplement order: '));p.append(document.createTextNode(structure.specialUnits.map(x=>'#'+x.position+' '+x.role+' ('+x.unitId+')').join(' · ')));d.append(p)}
     if(structure.specialUnits.some(x=>x.role==='cast'))d.append(el('p','Cast pages remain in the complete-book order. Draft exports can omit them explicitly; release preparation always includes the full curated order.','muted'));
   }
   if(!r.sourceHealthy)d.append(el('p','Recipe inventory has source warnings or no assembled IDs; investigate before relying on its denominator.','warning'));
   if(r.sourceQualitySummary?.audited){d.append(el('p','Binary source facts: '+r.sourceQualitySummary.audited+' files examined; '+r.sourceQualitySummary.profileUnspecified+' with unspecified color profile; '+r.sourceQualitySummary.shortEdgeUnder2000+' with a native short edge below 2,000 pixels. These are observations, not a universal print standard.','muted'))}
   if(r.quality.length){const qblock=el('div');qblock.append(el('b','Source-quality findings: '));for(const item of r.quality)qblock.append(el('p',item.summary+' ('+item.source+')','muted'));d.append(qblock)}
   if(r.recoveryCandidates.length){d.append(el('b','Recovery candidates'));const ul=el('ul');r.recoveryCandidates.forEach(x=>ul.append(el('li',x.recipeId+' — '+x.status+': '+x.note)));d.append(ul)}
   if(r.releases.length){const pub=el('p');pub.append(el('b','Authoritative collected edition: '));r.releases.forEach(x=>{pub.append(showLink('https://star-splitter-visions.vercel.app'+x.externalLink,x.catalogId+' · '+x.title));pub.append(document.createTextNode(' '))});d.append(pub)}
   if(r.sourceFiles.length){const src=el('p');src.append(el('b','Sources: '));r.sourceFiles.forEach((p,i)=>{if(i)src.append(document.createTextNode(' · '));src.append(showLink(githubFile(p),p.split('/').at(-1))) });d.append(src)}
   const table=el('table',undefined,'units');const thead=el('thead'),hr=tableRow(['Exact recipe ID','Role','Assembly','Draft record','Recovery','Release link']);thead.append(hr);table.append(thead);
   const tb=el('tbody');
   r.units.forEach(u=>{const item=el('tr');td(item,u.recipeId);td(item,roles.get(u.recipeId)?.role||'Story / unclassified');td(item,u.inBook?'Book + '+(u.inRecipe?'recipe':'editorial/extra'):u.inRecipe?'Recipe':'Unresolved');
     const status=el('td');status.append(chip(u.draftState,u.draftState==='approved-draft-indexed'?'ok':u.recovery?'warn':'neutral'));
     if(u.imagePath){status.append(el('small',' ', 'muted'),showLink(githubFile(u.imagePath),'source image'))}
     item.append(status);if(u.sourceQualityObservation){const z=u.sourceQualityObservation;status.append(el('small',z.width+'×'+z.height+' · '+z.colorProfile+' · '+z.mimeType,'muted'))}td(item,u.recovery?u.recovery.status:'Not recorded');const link=el('td');if(u.releaseLinks?.length){u.releaseLinks.forEach(x=>{link.append(showLink('https://star-splitter-visions.vercel.app'+x.path,x.label||'Released image'));link.append(document.createTextNode(' '))})}else link.textContent='Not linked';item.append(link);tb.append(item)});
   table.append(tb);let wrap=el('div',undefined,'scroll');wrap.append(table);d.append(wrap);detail.append(d);tr.append(detail);issueRows.append(tr);
  }
 }
 seriesFilter.onchange=render;query.oninput=render;qualityFilter.onchange=render;render();
}
async function load(){
 const inputs=await Promise.all([get('data/shows.json'),get('production/portfolio-recipe-inventory.json'),get('production/drafts/manifest.json'),get('production/references/reference-keeper-manifest.json'),get('production/book-manifests.json'),get('production/released-links.json'),get('production/portfolio-quality-evidence.json'),get('production/visual-sources.json'),get('production/portfolio-source-quality.json'),get('production/issue-structure.json'),get('production/masters/manifest.json')]);
 const [shows,inventory,draftManifest,referenceManifest,books,releasedLinks,qualityEvidence,visuals,sourceQuality,issueStructure,masters]=inputs;
 const release={};
 await Promise.all(Object.entries(visuals.series||{}).map(async([sid,v])=>{
  if(!v.visionsSlug)return;
  const url='https://raw.githubusercontent.com/starsplitterrecords/StarSplitterVisions/main/sites/visions/src/content/series/'+encodeURIComponent(v.visionsSlug)+'.json';
  try{release[sid]=await (async()=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()})()}catch(e){release[sid]={error:String(e)}}
 }));
 const model=window.RexProductionDashboard.build({shows,inventory,draftManifest,referenceManifest,books,releasedLinks,qualityEvidence,sourceQuality,visionsMetadata:release});
 // Draft versus master state per issue (approval-policy masterPolicy).
 const M=window.RexMasterStatus,drafts=draftManifest.drafts||{};
 const states=M.classifyDrafts({drafts,sourceQuality,issueStructure,shows,masters});
 for(const r of model.rows){
  const list=Object.entries(states).filter(([k])=>drafts[k].seriesId===r.seriesId&&(drafts[k].issueId===r.issueId||drafts[k].issueId===r.configurationId)).map(([,s])=>s);
  r.masterSummary=M.summarize(list);
 }
 return {model,issueStructure};
}
load().then(({model,issueStructure})=>draw(model,issueStructure)).catch(e=>{$('loadState').textContent='Portfolio data could not be verified: '+e.message;$('loadState').className='error'});
})();