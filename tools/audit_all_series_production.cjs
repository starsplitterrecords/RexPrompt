#!/usr/bin/env node
'use strict';
// All-series production inventory from current RexPrompt configuration.
// Read-only. "Missing approved draft" is NOT proof artwork never existed in IMG,
// StarSplitterVisions, or other source-of-truth storage.
//   --out FILE      write the full inventory as JSON
//   --board FILE    write the production control board (production/CONTROL_BOARD.md)
//   --visions DIR   StarSplitterVisions checkout, for the board's "Released" column;
//                   without it that column says "not checked"
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const json=p=>JSON.parse(read(p));
const exists=p=>fs.existsSync(path.join(root,p));
const shows=json('data/shows.json');
const drafts=json('production/drafts/manifest.json').drafts;
const refs=json('production/references/reference-keeper-manifest.json').references;
const books=json('production/book-manifests.json').issues;
const released=json('production/released-links.json').links;
const visualSources=json('production/visual-sources.json').series;
const errors=[],warnings=[],rows=[],series=new Map();
assert(Array.isArray(shows),'data/shows.json must contain the registered show list');
function seriesId(show){
 if(show.seriesId)return show.seriesId;
 const base=path.basename(show.basePath||'');
 return base.replace(/-s1$/,'')||String(show.id).replace(/-(?:e\d\d|i\d\d|covers?)$/,'');
}
function normalizeScenes(value){
 if(Array.isArray(value))return value;
 return Object.entries(value||{}).map(([id,v])=>({id,...v}));
}
function normalizeOverlay(value){
 if(Array.isArray(value))return value;
 if(Array.isArray(value?.pages))return value.pages;
 return normalizeScenes(value);
}
function decode(base,filename,encoding){
 const p=path.posix.join(base,filename);
 if(!exists(p))throw Error('Missing recipe source '+p);
 if(encoding==='gzip-base64')return JSON.parse(zlib.gunzipSync(Buffer.from(read(p).trim(),'base64')).toString('utf8'));
 if(encoding&&encoding!=='json')throw Error('Unsupported source encoding '+encoding+' '+p);
 return json(p);
}
function sceneEpisode(s){
 if(s?.episode)return s.episode;
 const m=String(s?.id||'').match(/^RF_(S1E\d{2})_/);
 return m?m[1]:null;
}
function mergeById(scenes,incoming,overlay,showId){
 const updates=new Map(incoming.filter(x=>x?.id).map(x=>[x.id,x]));
 const seen=new Set();
 const merged=scenes.map(scene=>{const patch=updates.get(scene.id);
  if(!patch)return scene;
  seen.add(scene.id);
  return {...scene,...patch};
 });
 for(const p of incoming){
  if(!p?.id||seen.has(p.id)||scenes.some(s=>s.id===p.id))continue;
  if(overlay.strict)errors.push(showId+': strict overlay '+overlay.file+' has orphan recipe '+p.id);
  merged.push(p);
 }
 return merged;
}
function overlayScenes(scenes,incoming,overlay,showId){
 if(overlay.mergeById)return mergeById(scenes,incoming,overlay,showId);
 const targets=overlay.replaceEpisodes?.length?overlay.replaceEpisodes:(overlay.replaceEpisode?[overlay.replaceEpisode]:[]);
 if(targets.length){
  const set=new Set(targets),first=scenes.findIndex(s=>set.has(sceneEpisode(s)));
  if(first>=0){
   const at=scenes.slice(0,first).filter(s=>!set.has(sceneEpisode(s))).length;
   const kept=scenes.filter(s=>!set.has(sceneEpisode(s)));
   return kept.slice(0,at).concat(incoming,kept.slice(at));
  }
 }
 if(overlay.afterId){
  const index=scenes.findIndex(s=>s.id===overlay.afterId),at=index>=0?index+1:scenes.length;
  return scenes.slice(0,at).concat(incoming,scenes.slice(at));
 }
 return scenes.concat(incoming);
}
function loadShow(show){
 const base=show.basePath||'data';
 const packageFile=path.posix.join(base,show.packageConfigFile||'assembler.json');
 const pkg=exists(packageFile)?json(packageFile):{};
 const conf={...pkg,...show};
 const files=Array.isArray(conf.scenesFiles)?conf.scenesFiles:[conf.scenesFile||'scenes.json'];
 let scenes=files.flatMap(f=>normalizeScenes(decode(base,f)));
 if(conf.excludeSceneIds?.length){
  const exclude=new Set(conf.excludeSceneIds);
  scenes=scenes.filter(s=>!exclude.has(s.id));
 }
 for(const o of conf.sceneOverlays||[]){
  let incoming=normalizeOverlay(decode(base,o.file,o.encoding));
  if(o.includeIds?.length){const ids=new Set(o.includeIds);incoming=incoming.filter(s=>ids.has(s.id))}
  if(o.excludeIds?.length){const ids=new Set(o.excludeIds);incoming=incoming.filter(s=>!ids.has(s.id))}
  scenes=overlayScenes(scenes,incoming,o,show.id);
 }
 for(const o of conf.dialogueOverlays||[]){
  const patches=normalizeOverlay(decode(base,o.file,o.encoding));
  const byId=new Map(patches.filter(x=>x?.id).map(x=>[x.id,x]));
  scenes=scenes.map(s=>{const p=byId.get(s.id);if(!p)return s;
   const dialogue=p.dialogueInline||p.sceneDialogue;
   if(!Array.isArray(dialogue))return s;
   return {...s,dialogueInline:dialogue,dialogueSource:p.dialogueSource||'scene-dialogue overlay'};
  });
 }
 if(conf.includeIdPattern){
  const re=new RegExp(conf.includeIdPattern);
  scenes=scenes.filter(s=>re.test(String(s?.id||'')));
 }
 return scenes;
}
const approvalByIssue=new Map();
for(const [key,d] of Object.entries(drafts)){
 const issue=d.seriesId+'::'+d.issueId;
 if(!approvalByIssue.has(issue))approvalByIssue.set(issue,new Map());
 const m=approvalByIssue.get(issue);
 if(m.has(d.recipeId))errors.push('Duplicate approved recipe identity '+key);
 m.set(d.recipeId,d);
}
const keeperCounts={};
for(const r of Object.values(refs)){
 const s=r.seriesId||'(unknown)';
 if(!keeperCounts[s])keeperCounts[s]={total:0,character:0,setting:0,vehicle:0,item:0};
 keeperCounts[s].total++;
 if(keeperCounts[s][r.type]!==undefined)keeperCounts[s][r.type]++;
}
const releasedCounts={};
for(const k of Object.keys(released)){
 const sid=k.split('::')[0];
 releasedCounts[sid]=(releasedCounts[sid]||0)+1;
}
let aggregateUnits=0,aggregateCovered=0;
const sceneOwners=new Map();
// Expand nested issue definitions the same way the assembler does (expandIssues in index.html).
const configurations=shows.flatMap(show=>Array.isArray(show.issues)&&show.issues.length
 ?show.issues.map(spec=>({...show,issueId:spec.id,issueLabel:spec.label||show.name,
   scenesFile:undefined,scenesFiles:spec.scenesFiles,includeIdPattern:spec.includeIdPattern,sceneOverlays:[],dialogueOverlays:[]}))
 :[show]);
for(const show of configurations){
 let scenes;
 try{scenes=loadShow(show)}
 catch(e){errors.push(show.id+': cannot load registered recipes: '+e.message);continue}
 const sid=seriesId(show),issueId=show.issueId||show.id,issueKey=sid+'::'+issueId;
 const keys=new Set(),blank=[];
 for(const s of scenes){
  if(!s?.id||typeof s.id!=='string'){blank.push(s);continue}
  if(keys.has(s.id))errors.push(show.id+': duplicate recipe '+s.id);
  keys.add(s.id);
  const globalId=sid+'::'+s.id;
  const owner=sceneOwners.get(globalId);
  if(owner&&owner!==issueId)warnings.push('Recipe '+globalId+' appears in '+owner+' and '+issueId);
  else sceneOwners.set(globalId,issueId);
 }
 if(blank.length)errors.push(show.id+': '+blank.length+' scenes lack recipe IDs');
 if(!scenes.length)warnings.push(show.id+': registered configuration assembles zero recipes');
 const approved=approvalByIssue.get(issueKey)||new Map();
 let covered=0;
 for(const id of keys){if(approved.has(id))covered++}
 const extra=[...approved.keys()].filter(k=>!keys.has(k));
 if(extra.length)warnings.push(show.id+': '+extra.length+' approved draft IDs not in its assembled recipe list: '+extra.slice(0,5).join(', '));
 const row={showId:show.id,seriesId:sid,issueId,issueLabel:show.issueLabel||show.name||null,unitLabel:show.unitLabel||null,
  registeredUnits:keys.size,approvedUnits:covered,notInApprovedDraftManifest:Math.max(0,keys.size-covered),
  canonicalSource:'RexPrompt registered recipe',draftAuthority:'RexPrompt approved-draft manifest',
  recipeIds:[...keys], approvedRecipeIds:[...keys].filter(k=>approved.has(k)),
  unmatchedApprovedIds:extra, sourceFiles:(show.scenesFiles||[show.scenesFile||'scenes.json']).map(p=>(show.basePath||'data')+'/'+p),
  sourceOverlays:(show.sceneOverlays||[]).map(x=>({file:(show.basePath||'data')+'/'+x.file,mode:x.mergeById?'merge':'append-or-replace',encoding:x.encoding||'json'})),
  examplesMissing:[...keys].filter(k=>!approved.has(k)).slice(0,8)};
 rows.push(row);
 aggregateUnits+=keys.size;aggregateCovered+=covered;
 if(!series.has(sid))series.set(sid,{seriesId:sid,registeredConfigurations:0,registeredUnits:0,approvedUnits:0,
  keeperReferences:keeperCounts[sid]?.total||0,releaseLinkRecords:releasedCounts[sid]||0,
  hasVisualSource:!!visualSources[sid],configurations:[]});
 const value=series.get(sid);value.registeredConfigurations++;value.registeredUnits+=row.registeredUnits;value.approvedUnits+=covered;
 value.configurations.push({showId:show.id,registeredUnits:row.registeredUnits,approvedUnits:covered});
}
const booksReport=[];
for(const [id,book] of Object.entries(books)){
 const units=book.units||[];
 const recorded=approvalByIssue.get(id)||new Map();
 const missing=units.filter(u=>!recorded.has(u));
 booksReport.push({key:id,expectedUnits:units.length,approvedUnits:units.length-missing.length,missingUnits:missing});
}
const report={
 generatedFrom:'RexPrompt manifests and loaded recipe sources; no image-pixel or IMG chat inspection',
 counts:{registeredConfigurations:shows.length,loadedConfigurations:rows.length,
  distinctSeries:series.size,registeredRecipeUnitsAcrossConfigurations:aggregateUnits,
  matchedApprovedUnitsAcrossConfigurations:aggregateCovered,
  approvedDraftRecords:Object.keys(drafts).length,keeperReferenceRecords:Object.keys(refs).length,
  releasedLinkRecords:Object.keys(released).length,completeBookInventories:Object.keys(books).length},
 series:[...series.values()].sort((a,b)=>a.seriesId.localeCompare(b.seriesId)),
 configurations:rows,books:booksReport,errors,warnings
};
const reportPath=process.argv.includes('--out')?process.argv[process.argv.indexOf('--out')+1]:null;
if(reportPath){
 fs.mkdirSync(path.dirname(reportPath),{recursive:true});
 fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');
}
// The production control board. It uses the counts above and tools/issue_readiness.cjs, and
// dates itself by commit, so the same two commits always give the same file.
const SITE_SLUG={shattering:'shattering-of-the-corridors','echoes-forgotten-war':'echoes-of-a-forgotten-war'};
const plural=(n,word)=>n+' '+word+(n===1?'':'s');
const issueNo=id=>Number((String(id).match(/-(?:e|i|c|v)(\d+)$/)||[])[1]||1);
const issueTag=id=>(/-v\d+$/.test(id)?'V':/-c\d+$/.test(id)?'C':'I')+issueNo(id);
function gitAt(dir,format){
 return require('node:child_process').execFileSync('git',['-C',dir,'log','-1','--format='+format],{encoding:'utf8'}).trim();
}
function siteReleases(dir){
 const site=path.join(dir,'sites/visions'),out={};
 const load=p=>JSON.parse(fs.readFileSync(path.join(site,p),'utf8'));
 for(const file of fs.readdirSync(path.join(site,'src/content/series')).filter(f=>f.endsWith('.json')).sort()){
  const d=load('src/content/series/'+file),lines=[],issues=new Set();
  const releases=(d.releases||[]).filter(r=>r.issueNumber&&r.releaseType!=='Preview').sort((a,b)=>a.issueNumber-b.issueNumber);
  for(const r of releases){
   issues.add(r.issueNumber);
   const pages=path.join(site,'public/images/pages',d.slug,'issue-'+String(r.issueNumber).padStart(2,'0'));
   const count=fs.existsSync(pages)?fs.readdirSync(pages).filter(f=>/^page-\d+\.\w+$/.test(f)).length:0;
   lines.push(r.title+' ('+plural(count,'reader page')+(r.externalLink?' + PDF':'')+')');
  }
  if(d.slug==='forces-of-darkness-llc'){
   const strips=(d.dailyPages||[]).map(p=>p.pageNumber),plan=load('content/fod-release-schedule.json').strips.at(-1);
   if(strips.length)lines.push('Strips '+Math.min(...strips)+'–'+Math.max(...strips)+'. Scheduled through strip '+plan.number+' ('+plan.releaseDate+')');
  }
  out[d.slug]={issues,text:lines.length?lines.join('. ')+'.':d.status==='coming-soon'?'Coming-soon entry only.':'Nothing released.'};
 }
 return out;
}
function controlBoard(visions){
 const readiness=require('./issue_readiness.cjs'),ctx=readiness.context(root),data=readiness.load(root)||{open:[],driftReviewed:[],resolved:[]};
 const bad=readiness.validate(data,ctx).errors;
 if(bad.length)throw Error('Readiness data is malformed: '+bad.join('; '));
 const approvedOf=k=>{const d=drafts[k];return !!(d&&d.status==='approved-production-draft'&&d.image&&exists(d.image))};
 const named=readiness.ledgerNamedUnits(ctx),site=visions?siteReleases(visions):null;
 const nameOf={},issuesOf=new Map(),seen=new Set();
 for(const show of shows)if(!nameOf[seriesId(show)])nameOf[seriesId(show)]=String(show.name).split(/ — (?:Draft )?(?:Issue|Season|Chapter)\b/)[0];
 for(const row of rows){
  const key=row.seriesId+'::'+row.issueId;
  // A whole-season entry is not an issue; its issues are registered separately.
  if(seen.has(key)||(!books[key]&&!row.approvedUnits))continue;
  seen.add(key);
  const r=readiness.issueReadiness(key,books[key]?.units||row.recipeIds,{ctx,data,approvedOf,named});
  if(!issuesOf.has(row.seriesId))issuesOf.set(row.seriesId,[]);
  issuesOf.get(row.seriesId).push({...r,sid:row.seriesId,no:issueNo(row.issueId),tag:issueTag(row.issueId),
   ready:r.verdict==='READY'&&!r.issueItems,released:!!site?.[SITE_SLUG[row.seriesId]||row.seriesId]?.issues.has(issueNo(row.issueId))});
 }
 const all=[...issuesOf.values()].flat(),started=all.filter(i=>i.approved),full=started.filter(i=>!i.missing.length);
 const label=i=>nameOf[i.sid]+' '+i.tag;
 const list=a=>a.length?a.map(label).join(', ')+'.':'None.';
 const board=[],quiet=[];
 for(const sid of [...series.keys()].sort((a,b)=>nameOf[a].replace(/^The /,'').localeCompare(nameOf[b].replace(/^The /,'')))){
  const issues=(issuesOf.get(sid)||[]).sort((a,b)=>a.no-b.no),live=issues.filter(i=>i.approved),slug=SITE_SLUG[sid]||sid;
  if(!live.length&&!site?.[slug]){quiet.push(nameOf[sid]);continue}
  const gaps=live.filter(i=>i.missing.length).map(i=>i.tag+': `'+i.firstMissing+'`, '+i.missing.length+' missing'+(i.approvedAfterGap.length?', '+i.approvedAfterGap.length+' approved after it':'')+'.');
  const next=issues.find(i=>!i.approved);
  if(next)gaps.push('Next to start: '+next.tag+'.');
  board.push('| **'+nameOf[sid]+'** | '+(site?site[slug]?.text||'Not on Visions.':'Not checked.')+' | '+(live.map(i=>i.tag+': '+i.approved+'/'+i.units+'.').join(' ')||'None.')+' | '+(gaps.join(' ')||'None.')+' |');
 }
 const bySha=new Map();
 for(const k of Object.keys(drafts).sort()){const sha=ctx.currentSha(k);if(sha)bySha.set(sha,[...(bySha.get(sha)||[]),k.split('::')[2]])}
 const twins=[...bySha.values()].filter(u=>u.length>1),missingFiles=Object.values(drafts).filter(d=>!d.image||!exists(d.image)).length;
 const masters=Object.keys(json('production/masters/manifest.json').masters).length,c=report.counts;
 const numbered=a=>a.map((x,i)=>(i+1)+'. '+x);
 return ['# Visions Production Control Board','',
  'Snapshot: '+gitAt(root,'%cs'),'',
  'This file is an operational snapshot, not a new creative authority. The weekly production audit writes it with `node tools/audit_all_series_production.cjs --board production/CONTROL_BOARD.md --visions <StarSplitterVisions checkout>`. Do not edit it by hand. Live state is on the production dashboard, and current work is in `operations/assignments.json`.','',
  '**Generated from:** RexPrompt `'+gitAt(root,'%H').slice(0,8)+'`'+(site?' and StarSplitterVisions `'+gitAt(visions,'%H').slice(0,8)+'`':'. StarSplitterVisions was not checked')+'.','',
  '**Boundary:** Approved-draft counts come from the manifest only. They are not a measure of IMG artwork that exists elsewhere, visual continuity, lettering quality, mastering or print readiness. The file bytes are compared only to find duplicates.','',
  '## Authority','',
  '- **Released canon:** `starsplitterrecords/StarSplitterVisions` `main`',
  '- **Current production recipes and writing packages:** `starsplitterrecords/RexPrompt` `main`',
  '- **Approved unpublished production images:** `production/drafts/manifest.json`',
  '- **Curated visual references:** `production/references/` and `production/visual-sources.json`','',
  'State terms:','',
  '- **Released** means canonical material exists in StarSplitterVisions.',
  '- **Compiled** means RexPrompt can load the material as a current production package.',
  '- **Approved draft** means an unpublished image is durably registered in `production/drafts/manifest.json`.',
  '- **Fully covered** means every unit in the issue has an approved draft. It does not mean ready, mastered or released.',
  '- **Ready** means fully covered with no open fix, redraw or decision in `production/drafts/superseded.json`. Lettering changed after approval is not checked here; `node tools/issue_readiness.cjs report --drift` checks it.',
  '- **Mastered** means recorded in `production/masters/manifest.json`.','',
  '## Portfolio totals','',
  '- **Approved-draft records:** '+c.approvedDraftRecords+'. '+(missingFiles?plural(missingFiles,'referenced file')+' missing.':'Every referenced file exists.'),
  '- **Byte duplicates:** '+(twins.length?twins.map(u=>u.map(x=>'`'+x+'`').join(' = ')).join('; ')+'.':'none.'),
  '- **Registered:** '+c.registeredConfigurations+' show entries across '+c.distinctSeries+' series, '+c.registeredRecipeUnitsAcrossConfigurations+' recipe units.',
  '- **Keeper references:** '+plural(c.keeperReferenceRecords,'record')+'.',
  '- **Released-link records:** '+c.releasedLinkRecords+'.',
  '- **Audit errors:** '+(errors.length?errors.join('; '):'none')+'. **Warnings:** '+warnings.length+'.',
  '- **Mastered:** '+masters+'.','',
  '## Series board','',
  '| Series | Released on Visions `main` | Approved drafts | First missing page / gaps |','|---|---|---|---|',
  ...board,...(quiet.length?['','No approved drafts and not on Visions ('+quiet.length+'): '+quiet.join('; ')+'.']:[]),'',
  '## Cross-project findings','',
  ...numbered([
   '**Ready ('+full.filter(i=>i.ready).length+'):** '+list(full.filter(i=>i.ready)),
   '**Fully covered but not ready ('+full.filter(i=>!i.ready).length+'):** '+(full.filter(i=>!i.ready).map(i=>label(i)+' ('+[i.notReadyUnits&&plural(i.notReadyUnits,'page'),i.issueItems&&plural(i.issueItems,'issue-level item')].filter(Boolean).join(', ')+')').join(', ')||'None')+'.',
   ...(site?['**Fully covered and unreleased ('+full.filter(i=>i.sid!=='forces-of-darkness-llc'&&!i.released).length+'):** '+list(full.filter(i=>i.sid!=='forces-of-darkness-llc'&&!i.released))]:[]),
   '**One unit short ('+started.filter(i=>i.missing.length===1).length+'):** '+(started.filter(i=>i.missing.length===1).map(i=>label(i)+' (`'+i.firstMissing+'`)').join(', ')||'None')+'.',
   '**Approved pages after a gap ('+started.filter(i=>i.approvedAfterGap.length).length+'):** '+list(started.filter(i=>i.approvedAfterGap.length))+' An approved later page does not move the frontier past an earlier gap.'
  ]),'',
  '## Production-frontier rule','',
  'Do not infer progress from old chats or generated images alone.','',
  'For each series, production should advance from:','',
  '**released Visions canon + approved RexPrompt drafts + current compiled recipe order**','',
  'A generated image that is not released or registered as an approved draft does not advance the durable production checkpoint.',''].join('\n');
}
const option=name=>process.argv.includes(name)?process.argv[process.argv.indexOf(name)+1]:null;
if(option('--board'))fs.writeFileSync(option('--board'),controlBoard(option('--visions')));
if(process.argv.includes('--emit-base64')){
 const raw=Buffer.from(JSON.stringify(report)).toString('base64');
 for(let i=0;i<raw.length;i+=4096)console.log('PORTFOLIO_JSON_CHUNK:'+String(i/4096).padStart(4,'0')+':'+raw.slice(i,i+4096));
 console.log('PORTFOLIO_JSON_COMPLETE:'+Math.ceil(raw.length/4096));
}
console.log('ALL-SERIES PRODUCTION INVENTORY: '+JSON.stringify(report.counts));
for(const x of report.series)console.log('SERIES '+x.seriesId+': '+x.registeredConfigurations+' registered configs / '+x.registeredUnits+' recipe units / '+x.approvedUnits+' matching draft records / '+x.keeperReferences+' Keeper assets / '+x.releaseLinkRecords+' RexPrompt release links');
for(const x of booksReport)console.log('BOOK '+x.key+': '+x.approvedUnits+'/'+x.expectedUnits+' approved; missing '+JSON.stringify(x.missingUnits));
for(const e of errors)console.error('ERROR '+e);
for(const e of warnings)console.log('WARN '+e);
console.log('BOUNDARY: approved draft count is NOT an estimate of created IMG artwork, released canon, visual continuity, lettering quality, or print-ready mastering.');
if(errors.length)process.exitCode=1;
