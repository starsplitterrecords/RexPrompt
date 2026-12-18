(()=>{
'use strict';

const CONFIG={
  owner:'starsplitterrecords',
  repo:'RexPrompt',
  branch:'main',
  draftManifestPath:'production/drafts/manifest.json',
  releasedLinksPath:'production/released-links.json',
  visualSourcesPath:'production/visual-sources.json',
  apiBase:'https://api.github.com',
  maxUploadBytes:50*1024*1024,
  acceptedTypes:new Set(['image/jpeg','image/png','image/webp'])
};

const state={draftManifest:{schemaVersion:1,drafts:{}},releasedLinks:{schemaVersion:1,links:{}},sources:null,visionsCache:new Map(),masterComplianceCache:new Map(),ui:null,refreshNonce:0,pendingUpload:false,pendingFile:null,sourceQuality:{images:{}},pendingSourceAudit:new Set()};

function injectStyles(){
  const style=document.createElement('style');
  style.textContent=`
  .visual-workspace{margin:8px 0 22px;padding:16px;border:1px solid var(--border);border-radius:8px;background:var(--surface-soft)}
  .visual-workspace-title{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:0 0 12px}
  .visual-workspace-title h4{margin:0;font-size:1.05rem}.visual-workspace-title span{color:var(--muted);font-size:.82rem}
  .visual-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(260px,.85fr);gap:16px;align-items:start}
  .visual-card{border:1px solid var(--border);border-radius:7px;background:var(--bg);padding:12px;min-width:0}
  .visual-card.draft-card{border-width:2px}.visual-card h5{margin:0 0 8px;font-size:.92rem;letter-spacing:.02em}
  .visual-badge{display:inline-block;border:1px solid var(--border);border-radius:999px;padding:3px 8px;font-size:.72rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;margin-bottom:8px}
  .visual-badge.draft{border-style:dashed}.visual-badge.canon{border-style:solid}
  .visual-empty{color:var(--muted);font-size:.9rem;padding:18px 4px}
  .visual-image-wrap{position:relative;background:var(--surface);border:1px solid var(--border);border-radius:5px;overflow:hidden}
  .visual-image-wrap img{display:block;width:100%;height:auto;max-height:68vh;object-fit:contain;background:var(--surface)}
  .visual-watermark{position:absolute;left:10px;bottom:10px;padding:5px 8px;border-radius:4px;background:rgba(0,0,0,.72);color:#fff;font-weight:800;font-size:.72rem;letter-spacing:.08em;pointer-events:none}
  .visual-meta{margin-top:8px;color:var(--muted);font-size:.8rem;overflow-wrap:anywhere}
  .visual-master-status{margin-top:6px;font-size:.8rem;font-weight:800;letter-spacing:.02em}.visual-master-status.pass{color:#1f8f4d}.visual-master-status.fail{color:#b23a3a}.visual-master-status.checking{color:var(--muted);font-weight:650}
  .visual-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.visual-actions button{font-size:.88rem;padding:9px 12px;margin:0}
  .visual-actions .secondary{background:var(--surface-soft)}
  .visual-upload-status{margin-top:8px;font-size:.82rem;color:var(--muted)}
  .visual-remember{display:flex!important;align-items:center;gap:7px;font-size:.83rem;color:var(--fg)!important;margin:8px 0}.visual-remember input{margin:0;width:auto;flex:none}.visual-remember-hint{font-size:.75rem;color:var(--muted);line-height:1.35;margin:4px 0 8px}.visual-token-panel{margin-top:10px;padding:10px;border:1px solid var(--border);border-radius:5px;background:var(--surface-soft)}.visual-token-panel label{display:block;font-size:.8rem;color:var(--muted);margin-bottom:6px}.visual-token-row{display:flex;gap:8px;flex-wrap:wrap}.visual-token-row input{flex:1 1 260px;min-width:0;padding:9px;background:var(--control-bg);color:var(--control-fg);border:1px solid var(--border);border-radius:4px}.visual-token-row button{font-size:.82rem;padding:8px 10px;margin:0}
  .visual-canon-list{display:grid;gap:10px}.visual-canon-item .visual-meta{margin-top:5px}
  .visual-state-note{margin-top:10px;font-size:.82rem;color:var(--muted)}
  .issue-image-coverage{margin-left:8px;font-size:.72rem;font-weight:700;white-space:normal;color:var(--fg)}
  .issue-quality-panel{margin-top:10px;padding:10px 12px;border:1px solid var(--border);border-radius:7px;background:var(--surface-soft);font-size:.83rem;line-height:1.5}
  .issue-quality-panel strong{font-weight:750}.issue-quality-panel .qc-good{color:#1f8f4d}.issue-quality-panel .qc-attention{color:#b9781e}
  .issue-quality-panel .qc-details{margin-top:6px}.issue-quality-panel summary{cursor:pointer;font-weight:650}
  .issue-quality-panel ul{margin:7px 0 0;padding-left:20px;max-height:240px;overflow:auto}
  .issue-quality-panel li{margin:4px 0;overflow-wrap:anywhere}
  .issue-quality-panel small{display:block;color:var(--muted);margin-top:4px}
  @media(max-width:850px){.visual-grid{grid-template-columns:1fr}.visual-image-wrap img{max-height:none}}
  `;
  document.head.appendChild(style);
}

function normalizeJson(value,fallback){return value&&typeof value==='object'?value:fallback}
async function loadOptionalJson(path,fallback){
  try{
    const sep=path.includes('?')?'&':'?';
    const r=await fetch(path+sep+'v='+Date.now(),{cache:'no-store'});
    if(r.status===404)return fallback;
    if(!r.ok)throw new Error('HTTP '+r.status);
    return normalizeJson(await r.json(),fallback);
  }catch(err){
    console.warn('RexPrompt visuals: unable to load '+path,err);
    return fallback;
  }
}

function safePart(value){return String(value||'item').toLowerCase().replace(/[^a-z0-9._-]+/g,'-').replace(/^-+|-+$/g,'')||'item'}
function currentSelection(){
  const showSel=document.getElementById('showSel'),issueSel=document.getElementById('issueSel'),sceneSel=document.getElementById('sceneSel'),status=document.getElementById('status');
  if(!showSel||!issueSel||!sceneSel)return null;
  const option=sceneSel.options[sceneSel.selectedIndex];
  if(!option)return null;
  const baseLabel=option.dataset.visualBaseLabel||option.textContent||'';
  const recipeId=(option.dataset.recipeId||baseLabel.split(' - ')[0]).trim();
  const index=Number(option.value);
  return {
    seriesId:showSel.value,
    seriesName:showSel.options[showSel.selectedIndex]?.textContent||showSel.value,
    issueId:issueSel.value,
    issueLabel:issueSel.options[issueSel.selectedIndex]?.textContent||issueSel.value,
    recipeId,
    assetKind:option.dataset.assetKind||'interior',
    recipeIndex:Number.isFinite(index)?index:null,
    unitIsPage:/\bpages?\b/i.test(status?.textContent||''),
    recipeCount:sceneSel.options.length
  };
}
function visualKey(sel){return [sel.seriesId,sel.issueId,sel.recipeId].join('::')}
function parseIssueNumber(label){const m=String(label||'').match(/\bIssue\s*0*(\d+)\b/i);return m?Number(m[1]):null}
function withCacheBust(path,stamp){const sep=path.includes('?')?'&':'?';return path+sep+'v='+encodeURIComponent(stamp||Date.now())}
function draftImageUrl(entry){if(entry.commitSha)return 'https://raw.githubusercontent.com/'+CONFIG.owner+'/'+CONFIG.repo+'/'+entry.commitSha+'/'+entry.image;return withCacheBust(entry.image,entry.updatedAt)}

function masterStandard(sel){
  return window.RexProductionCoverage.masterStandard(sel.seriesId,sel.assetKind);
}
function inspectMasterPng(bytes,standard){
  const reasons=[];
  const signature=[137,80,78,71,13,10,26,10];
  if(bytes.length<33||signature.some((value,i)=>bytes[i]!==value))return {ok:false,reasons:['file is not a PNG master']};
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  let offset=8,width=null,height=null,bitDepth=null,colorType=null,hasSrgb=false,hasSrgbIcc=false;
  while(offset+12<=bytes.length){
    const length=view.getUint32(offset),end=offset+12+length;if(end>bytes.length)break;
    const type=String.fromCharCode(bytes[offset+4],bytes[offset+5],bytes[offset+6],bytes[offset+7]);
    if(type==='IHDR'&&length>=13){width=view.getUint32(offset+8);height=view.getUint32(offset+12);bitDepth=bytes[offset+16];colorType=bytes[offset+17]}
    else if(type==='sRGB')hasSrgb=true;
    else if(type==='iCCP'){
      const data=bytes.subarray(offset+8,offset+8+length),zero=data.indexOf(0);
      if(zero>0){const profileName=new TextDecoder().decode(data.subarray(0,zero));if(/sRGB/i.test(profileName))hasSrgbIcc=true}
    }
    offset=end;if(type==='IEND')break;
  }
  if(width!==standard.width||height!==standard.height)reasons.push('must be exactly '+standard.width+'×'+standard.height+' px for '+standard.kind);
  if(bitDepth!==8)reasons.push('must be 8-bit');
  if(colorType!==2)reasons.push('must be RGB without indexed, grayscale, or alpha color type');
  // Missing sRGB metadata is informational, not a master failure.
  return {ok:reasons.length===0,reasons,width,height,bitDepth,colorType,hasSrgb:hasSrgb||hasSrgbIcc};
}
async function masterCompliance(entry,src,standard){
  if(entry?.mimeType&&entry.mimeType!=='image/png')return {ok:false,reasons:['master must be a lossless PNG']};
  const key=String(entry?.image||src)+'|'+String(entry?.updatedAt||'')+'|'+standard.width+'x'+standard.height;
  if(!state.masterComplianceCache.has(key)){
    state.masterComplianceCache.set(key,(async()=>{
      const response=await fetch(src,{cache:'no-store'});if(!response.ok)throw new Error('image HTTP '+response.status);
      return inspectMasterPng(new Uint8Array(await response.arrayBuffer()),standard);
    })());
  }
  return state.masterComplianceCache.get(key);
}
function appendMasterStatus(entry,src,host,sel){
  const standard=masterStandard(sel);
  const status=document.createElement('div');status.className='visual-master-status checking';status.textContent='Checking master compliance…';host.appendChild(status);
  void masterCompliance(entry,src,standard).then(result=>{
    if(!status.isConnected)return;
    status.className='visual-master-status '+(result.ok?'pass':'fail');
    status.textContent=result.ok?'✓ MASTER COMPLIANT':'✕ NOT MASTER COMPLIANT YET';
    status.title=result.ok?standard.width+'×'+standard.height+' · '+standard.ratio+' portrait · 8-bit RGB · lossless PNG · '+standard.note+' · '+(result.hasSrgb?'sRGB tagged':'color profile unspecified (informational)'):result.reasons.join(' · ');
  }).catch(error=>{
    if(!status.isConnected)return;
    status.className='visual-master-status fail';status.textContent='✕ MASTER COMPLIANCE NOT CONFIRMED';status.title=error instanceof Error?error.message:String(error);
  });
}

function createUi(){
  const anchor=document.getElementById('status');
  if(!anchor)return null;
  const section=document.createElement('section');
  section.id='visualWorkspace';section.className='visual-workspace';
  section.innerHTML=`
    <div class="visual-workspace-title"><h4>Production visuals</h4><span>RexPrompt drafts are mutable production data. Visions is released canon.</span></div>
    <div class="visual-grid">
      <div class="visual-card draft-card">
        <div class="visual-badge draft">Approved production draft · not released</div>
        <div id="draftBody" class="visual-empty">No approved production draft stored for this unit.</div>
        <div class="visual-actions">
          <button id="uploadDraftBtn" type="button" title="Upload an approved production draft for this page, or paste an image with Ctrl+V / Cmd+V">Upload Image</button>
          <button id="clearDraftBtn" type="button" class="secondary" title="Remove this unit's approved draft so it needs a new draft again" hidden>Clear Approved Draft</button>
          <button id="forgetGithubTokenBtn" type="button" class="secondary" hidden>Forget GitHub Token</button>
          <input id="draftFileInput" type="file" accept="image/jpeg,image/png,image/webp" hidden>
        </div>
        <div id="githubTokenPanel" class="visual-token-panel" hidden>
          <label for="githubTokenInput">GitHub fine-grained token · Contents: Read and write</label>
          <label class="visual-remember" style="display:none!important"><input id="rememberGithubToken" type="checkbox" disabled> Persistent token storage disabled</label>
          <div class="visual-remember-hint">For security, tokens are available only to the current browser tab. Use a fine-grained token limited to the repositories and permissions required.</div>
          <div class="visual-token-row"><input id="githubTokenInput" type="password" autocomplete="off" spellcheck="false" placeholder="github_pat_…"><button id="saveGithubTokenBtn" type="button">Use Token</button><button id="cancelGithubTokenBtn" type="button" class="secondary">Cancel</button></div>
        </div>
        <div id="draftUploadStatus" class="visual-upload-status"></div>
      </div>
      <div class="visual-card canon-card">
        <div class="visual-badge canon">Released canon · StarSplitterVisions</div>
        <div id="canonBody" class="visual-empty">No released canon image mapped for this unit.</div>
      </div>
    </div>
    <div id="visualStateNote" class="visual-state-note"></div>`;
  const previewMount=document.getElementById('visualPreviewMount');
  if(previewMount)previewMount.appendChild(section);
  else anchor.insertAdjacentElement('afterend',section);
  const ui={
    section,
    draftBody:section.querySelector('#draftBody'),canonBody:section.querySelector('#canonBody'),uploadBtn:section.querySelector('#uploadDraftBtn'),clearBtn:section.querySelector('#clearDraftBtn'),fileInput:section.querySelector('#draftFileInput'),uploadStatus:section.querySelector('#draftUploadStatus'),rememberToggle:section.querySelector('#rememberGithubToken'),forgetTokenBtn:section.querySelector('#forgetGithubTokenBtn'),tokenPanel:section.querySelector('#githubTokenPanel'),tokenInput:section.querySelector('#githubTokenInput'),saveTokenBtn:section.querySelector('#saveGithubTokenBtn'),cancelTokenBtn:section.querySelector('#cancelGithubTokenBtn'),stateNote:section.querySelector('#visualStateNote')
  };
  ui.uploadBtn.addEventListener('click',()=>{if(!window.RexPromptGithubAuth.getToken()){state.pendingUpload=true;state.pendingFile=null;showTokenPanel();return}ui.fileInput.click()});
  ui.clearBtn.addEventListener('click',()=>void clearApprovedDraft());
  ui.fileInput.addEventListener('change',()=>{const file=ui.fileInput.files?.[0];ui.fileInput.value='';if(file)void uploadApprovedDraft(file)});
  document.addEventListener('paste',event=>{if(!document.getElementById('referenceKeeperMode')?.hidden)return;const item=Array.from(event.clipboardData?.items||[]).find(x=>x.kind==='file'&&String(x.type||'').startsWith('image/'));if(!item)return;const file=item.getAsFile();if(!file)return;event.preventDefault();if(!window.RexPromptGithubAuth.getToken()){state.pendingUpload=true;state.pendingFile=file;showTokenPanel();return}void uploadApprovedDraft(file)});
  ui.saveTokenBtn.addEventListener('click',()=>saveTokenFromPanel());
  ui.tokenInput.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();saveTokenFromPanel()}});
  ui.cancelTokenBtn.addEventListener('click',()=>{state.pendingUpload=false;state.pendingFile=null;hideTokenPanel();ui.uploadStatus.textContent='Upload cancelled.'});
  ui.forgetTokenBtn.addEventListener('click',()=>{window.RexPromptGithubAuth.forgetToken();syncTokenButton();ui.uploadStatus.textContent='GitHub token forgotten on this device and in this tab.'});
  // The single existing upload control lives in the sticky production toolbar.
  // Move its original DOM nodes rather than duplicating upload handlers.
  const uploadSlot=document.getElementById('productionUploadSlot');
  if(uploadSlot){
    uploadSlot.append(section.querySelector('.visual-actions'),ui.tokenPanel,ui.uploadStatus);
    const utilities=document.getElementById('productionUtilities');
    if(utilities){
      const rememberRow=document.createElement('label');
      rememberRow.className='visual-remember';
      rememberRow.innerHTML='<input type="checkbox" id="rememberGithubTokenUtility" disabled> Persistent token storage disabled';rememberRow.style.setProperty('display','none','important');
      utilities.append(rememberRow,ui.forgetTokenBtn);
      const hint=document.createElement('div');hint.className='visual-remember-hint';
      hint.textContent='Optional. Persistent tokens are readable by scripts on this site. Avoid on shared devices.';
      utilities.appendChild(hint);
      ui.rememberUtility=rememberRow.querySelector('input');
    }
  }
  const onRemember=event=>{
    try{
      window.RexPromptGithubAuth.setRemember(event.target.checked);
      ui.uploadStatus.textContent=event.target.checked?'GitHub token will be remembered on this device.':'GitHub token is now session-only.';
    }catch(error){ui.uploadStatus.textContent=error.message}
    syncRememberControls();
  };
  ui.rememberToggle.addEventListener('change',onRemember);
  ui.rememberUtility?.addEventListener('change',onRemember);
  window.addEventListener('rexprompt:github-auth-change',()=>{syncTokenButton();syncRememberControls()});
  state.ui=ui;syncTokenButton();syncRememberControls();return ui;
}
function syncTokenButton(){if(state.ui)state.ui.forgetTokenBtn.hidden=!window.RexPromptGithubAuth.getToken()}
function syncRememberControls(){const u=state.ui;if(!u)return;const remembered=window.RexPromptGithubAuth.isRemembered();u.rememberToggle.checked=remembered;if(u.rememberUtility)u.rememberUtility.checked=remembered}
function showTokenPanel(){const ui=state.ui;if(!ui)return;ui.tokenPanel.hidden=false;ui.uploadStatus.textContent='GitHub authorization is required only to store an approved draft.';setTimeout(()=>ui.tokenInput.focus(),0)}
function hideTokenPanel(){const ui=state.ui;if(!ui)return;ui.tokenInput.value='';ui.tokenPanel.hidden=true}
function saveTokenFromPanel(){const ui=state.ui;if(!ui)return;const token=ui.tokenInput.value.trim();if(!token){ui.uploadStatus.textContent='Enter a GitHub token or cancel.';return}try{window.RexPromptGithubAuth.setToken(token)}catch(error){ui.uploadStatus.textContent=error.message;return}hideTokenPanel();syncTokenButton();ui.uploadStatus.textContent=window.RexPromptGithubAuth.isRemembered()?'GitHub token saved on this device.':'GitHub token is available for this browser tab only.';if(state.pendingUpload){const file=state.pendingFile;state.pendingUpload=false;state.pendingFile=null;setTimeout(()=>{if(file)void uploadApprovedDraft(file);else ui.fileInput.click()},0)}}

function setDraftBody(sel,entry){
  const ui=state.ui;if(!ui)return;
  if(!entry){
    ui.draftBody.className='visual-empty';ui.draftBody.textContent='No approved production draft stored for this unit.';ui.uploadBtn.textContent='Upload Image';return;
  }
  const src=draftImageUrl(entry);
  ui.draftBody.className='';ui.draftBody.innerHTML='';
  const wrap=document.createElement('div');wrap.className='visual-image-wrap';
  const img=document.createElement('img');img.src=src;img.alt='Approved production draft for '+sel.recipeId;img.loading='eager';
  const watermark=document.createElement('div');watermark.className='visual-watermark';watermark.textContent='DRAFT · NOT RELEASED';
  wrap.append(img,watermark);ui.draftBody.appendChild(wrap);
  const meta=document.createElement('div');meta.className='visual-meta';meta.textContent=sel.recipeId+' · '+(entry.updatedAt?'stored '+new Date(entry.updatedAt).toLocaleString():'approved production draft');ui.draftBody.appendChild(meta);
  appendMasterStatus(entry,src,ui.draftBody,sel);
  ui.uploadBtn.textContent='Replace Image';
}
function renderCanonItems(sel,items){
  const ui=state.ui;if(!ui)return;
  if(!items.length){ui.canonBody.className='visual-empty';ui.canonBody.textContent='No released canon image mapped for this unit.';return}
  ui.canonBody.className='visual-canon-list';ui.canonBody.innerHTML='';
  items.forEach((item,i)=>{
    const box=document.createElement('div');box.className='visual-canon-item';
    const wrap=document.createElement('div');wrap.className='visual-image-wrap';
    const img=document.createElement('img');img.src=item.url;img.alt='Released canon reference '+(i+1)+' for '+sel.recipeId;img.loading='lazy';wrap.appendChild(img);box.appendChild(wrap);
    const meta=document.createElement('div');meta.className='visual-meta';meta.textContent=item.label||'Released canon';box.appendChild(meta);ui.canonBody.appendChild(box);
  });
}

async function loadVisionsSeries(sel){
  const source=state.sources?.series?.[sel.seriesId];
  if(!source?.visionsSlug)return null;
  if(state.visionsCache.has(source.visionsSlug))return state.visionsCache.get(source.visionsSlug);
  const base=state.sources.visionsSeriesRawBase?.replace(/\/$/,'');
  if(!base)return null;
  const promise=fetch(base+'/'+encodeURIComponent(source.visionsSlug)+'.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('Visions metadata HTTP '+r.status);return r.json()}).catch(err=>{console.warn('RexPrompt visuals: Visions metadata unavailable',err);return null});
  state.visionsCache.set(source.visionsSlug,promise);return promise;
}
function explicitCanon(sel){
  const raw=state.releasedLinks?.links?.[visualKey(sel)];
  if(!raw)return [];
  const items=Array.isArray(raw)?raw:(Array.isArray(raw.images)?raw.images:[raw]);
  const siteBase=(state.sources?.visionsSiteBase||'').replace(/\/$/,'');
  return items.map(item=>{
    const path=typeof item==='string'?item:item.path||item.image||item.url;
    if(!path)return null;
    const url=/^https?:\/\//i.test(path)?path:siteBase+('/'+String(path).replace(/^\//,''));
    return {url,label:typeof item==='string'?'Released canon':item.label||'Released canon'};
  }).filter(Boolean);
}
async function automaticPageSet(sel){
  if(!sel.unitIsPage)return null;
  const data=await loadVisionsSeries(sel);if(!data)return null;
  const issueNo=parseIssueNumber(sel.issueLabel);if(!issueNo)return null;
  const issueToken='/issue-'+String(issueNo).padStart(2,'0')+'/';
  const pages=(data.dailyPages||[]).filter(p=>String(p.image||'').includes(issueToken));
  if(pages.length!==sel.recipeCount)return null;
  return {pages,siteBase:(state.sources?.visionsSiteBase||'').replace(/\/$/,'')};
}
function automaticPageCanon(sel,pageSet){
  if(!pageSet||sel.recipeIndex===null)return [];
  const page=pageSet.pages.find(p=>Number(p.pageNumber)===sel.recipeIndex+1)||pageSet.pages[sel.recipeIndex];if(!page?.image)return [];
  return [{url:pageSet.siteBase+page.image,label:'Released canon · '+sel.issueLabel+' · Page '+page.pageNumber+(page.releaseDate?' · '+page.releaseDate:'')}];
}

function optionRecipeId(option){
  const base=option.dataset.recipeId||option.dataset.visualBaseLabel||option.textContent||'';
  return base.split(' - ')[0].replace(/\\s+\\[(?:DRAFT|CANON|SIZE OFF|SIZE \\?)\\]/g,'').trim();
}
function issueProductionAudit(sel,pageSet){
  const options=[...document.getElementById('sceneSel').options];
  const facts={...(state.sourceQuality?.images||{})};
  // An upload can update the binary before the repository's read-only raster snapshot refreshes.
  for(const key of state.pendingSourceAudit)delete facts[key];
  return window.RexProductionCoverage.audit({
    seriesId:sel.seriesId,issueId:sel.issueId,
    units:options.map(option=>{
      const recipeId=optionRecipeId(option);
      return {recipeId,assetKind:option.dataset.assetKind||undefined,
        released:explicitCanon({...sel,recipeId}).length>0};
    }),
    drafts:state.draftManifest?.drafts||{},facts,
    publishedAll:Boolean(pageSet&&pageSet.pages?.length===options.length)
  });
}
function decorateSceneOptions(sel,canonMode=false,audit=null){
  const sceneSel=document.getElementById('sceneSel');if(!sceneSel)return;
  const issueNo=parseIssueNumber(sel.issueLabel),autoCanon=canonMode&&sel.unitIsPage&&issueNo;
  const byId=new Map((audit?.findings||[]).map(item=>[item.recipeId,item]));
  for(const option of sceneSel.options){
    if(!option.dataset.visualBaseLabel)option.dataset.visualBaseLabel=option.textContent||'';
    const recipeId=optionRecipeId(option);option.dataset.recipeId=recipeId;
    const probe={...sel,recipeId};const key=visualKey(probe);
    const hasDraft=Boolean(state.draftManifest?.drafts?.[key]?.status==='approved-production-draft');
    const hasExplicit=Boolean(state.releasedLinks?.links?.[key]);
    const tags=[];if(hasDraft)tags.push('[DRAFT]');if(hasExplicit||autoCanon)tags.push('[CANON]');
    const item=byId.get(recipeId);
    if(item?.sizeState==='wrong')tags.push('[SIZE OFF]');
    else if(item?.sizeState==='unverified'&&hasDraft)tags.push('[SIZE ?]');
    else if(item?.sizeState==='missing')tags.push('[NO IMAGE]');
    option.textContent=option.dataset.visualBaseLabel+(tags.length?' '+tags.join(' '):'');
  }
}
// Phones: the coverage panel sits below the page image so the image is on the first screen.
const PHONE_LAYOUT=window.matchMedia('(max-width:640px)');
function placeQualityPanel(panel){
  const dock=document.getElementById('productionDock'),mount=document.getElementById('visualPreviewMount');
  if(PHONE_LAYOUT.matches&&mount){mount.insertAdjacentElement('afterend',panel);return}
  const actions=dock?.querySelector('.production-actions');
  if(actions)actions.insertAdjacentElement('afterend',panel);else dock?.appendChild(panel);
}
// Phones: after Next Page, bring the page image up under the sticky controls if it is out of view.
function keepPreviewInView(){
  if(!PHONE_LAYOUT.matches)return;
  const dock=document.getElementById('productionDock'),mount=document.getElementById('visualPreviewMount');
  if(!dock||!mount)return;
  const dockBottom=Math.max(0,dock.getBoundingClientRect().bottom),top=mount.getBoundingClientRect().top;
  if(top<dockBottom||top>window.innerHeight*0.6)window.scrollBy({top:top-dockBottom-8,behavior:'smooth'});
}
function updateIssueImageCoverage(sel,audit){
  const heading=document.querySelector('label[for="issueSel"] > span');
  const dock=document.getElementById('productionDock');
  if(!heading||!dock||!audit.total)return;
  let indicator=document.getElementById('issueImageCoverage');
  if(!indicator){
    indicator=document.createElement('span');indicator.id='issueImageCoverage';
    indicator.className='issue-image-coverage';heading.appendChild(indicator);
  }
  indicator.textContent='Images '+audit.covered+'/'+audit.total+' · Sizes '+audit.sizeCorrect+'/'+audit.covered;
  indicator.title='Size checks use original indexed image dimensions against RexPrompt\'s existing master geometry. Missing or unverified images do not pass.';
  indicator.style.display='inline';
  let panel=document.getElementById('issueQualityPanel');
  if(!panel){
    panel=document.createElement('section');panel.id='issueQualityPanel';
    panel.className='issue-quality-panel';panel.setAttribute('aria-label','Issue production quality');
    placeQualityPanel(panel);
    PHONE_LAYOUT.addEventListener?.('change',()=>placeQualityPanel(panel));
  }
  const coverage=document.createElement('div');
  coverage.appendChild(document.createTextNode('Image coverage: '));
  const imageCount=document.createElement('strong');imageCount.className=audit.allImages?'qc-good':'qc-attention';
  imageCount.textContent=audit.covered+' / '+audit.total+(audit.allImages?' complete':' indexed or released');
  coverage.appendChild(imageCount);
  coverage.appendChild(document.createTextNode(' · Required dimensions: '));
  const sizeCount=document.createElement('strong');sizeCount.className=audit.allSizesCorrect?'qc-good':'qc-attention';
  sizeCount.textContent=audit.sizeCorrect+' / '+audit.total+(audit.allSizesCorrect?' correct':' verified correct');
  coverage.appendChild(sizeCount);
  const counts=document.createElement('div');
  counts.textContent=audit.missing+' not indexed · '+audit.sizeWrong+' wrong size · '+audit.sizeUnverified+' size unverified';
  const details=document.createElement('details');details.className='qc-details';
  const gaps=audit.findings.filter(item=>item.sizeState!=='correct');
  const summary=document.createElement('summary');summary.textContent=gaps.length?'Inspect '+gaps.length+' production gap(s)':'All indexed image dimensions match the required size';
  details.appendChild(summary);
  if(gaps.length){
    const list=document.createElement('ul');
    for(const item of gaps){
      const li=document.createElement('li');
      const required=item.required.width+'×'+item.required.height+' px';
      li.textContent=item.recipeId+' — '+(item.sizeState==='missing'?'No approved draft or mapped release indexed':item.sizeState==='unverified'?'Size unverified (required '+required+')':'Wrong size: '+item.actual.width+'×'+item.actual.height+' px; required '+required);
      list.appendChild(li);
    }
    details.appendChild(list);
  }
  const note=document.createElement('small');
  note.textContent='An unindexed image may exist elsewhere. Size uses original raster observations, not print-DPI, lettering, artistic review, or mastering approval. Released canon without source-size evidence remains unverified.';
  panel.replaceChildren(coverage,counts,details,note);
}

async function refreshVisuals(preserveUploadStatus=false){
  const ui=state.ui,sel=currentSelection();if(!ui||!sel)return;
  const nonce=++state.refreshNonce;if(!preserveUploadStatus)ui.uploadStatus.textContent='Paste an image with Ctrl+V / Cmd+V, or use Upload Image.';
  const entry=state.draftManifest?.drafts?.[visualKey(sel)]||null;setDraftBody(sel,entry);ui.clearBtn.hidden=!entry;
  const explicit=explicitCanon(sel),pageSet=await automaticPageSet(sel),canon=explicit.length?explicit:automaticPageCanon(sel,pageSet);if(nonce!==state.refreshNonce)return;renderCanonItems(sel,canon);
  const audit=issueProductionAudit(sel,pageSet);
  decorateSceneOptions(sel,Boolean(pageSet),audit);
  updateIssueImageCoverage(sel,audit);
  const bits=[];if(entry)bits.push('approved draft stored');if(canon.length)bits.push('released canon available');ui.stateNote.textContent=bits.length?('Production state: '+bits.join(' · ')):'Production state: no approved draft or mapped released canon for this unit.';
}

async function gh(token,path,{method='GET',body=null,allow404=false}={}){
  const fresh=method==='GET'&&path.includes('/git/ref/heads/');
  const url=CONFIG.apiBase+(fresh?window.RexPromptGithubWrites.freshPath(path):path);
  const r=await fetch(url,{method,cache:method==='GET'?'no-store':'default',headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+token,'X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined});
  if(allow404&&r.status===404)return null;
  let payload=null;try{payload=await r.json()}catch{}
  if(!r.ok)throw new Error(((payload&&payload.message)||'GitHub API error')+' (HTTP '+r.status+')');return payload;
}
function bytesToBase64(bytes){let out='',chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk)out+=String.fromCharCode(...bytes.subarray(i,Math.min(i+chunk,bytes.length)));return btoa(out)}
function decodeBase64Utf8(value){const binary=atob(String(value||'').replace(/\s+/g,'')),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));return new TextDecoder().decode(bytes)}
function extensionFor(file){if(file.type==='image/jpeg')return 'jpg';if(file.type==='image/png')return 'png';if(file.type==='image/webp')return 'webp';return ''}
async function latestDraftManifest(token,commitSha){
  const path='/repos/'+CONFIG.owner+'/'+CONFIG.repo+'/contents/'+CONFIG.draftManifestPath+'?ref='+encodeURIComponent(commitSha||CONFIG.branch),payload=await gh(token,path,{allow404:true});
  if(!payload)return {schemaVersion:1,drafts:{}};
  const parsed=JSON.parse(decodeBase64Utf8(payload.content));if(!parsed.drafts||typeof parsed.drafts!=='object')parsed.drafts={};return parsed;
}
// Git blob SHA of every file under production/drafts at one commit tree.
async function draftBlobShas(token,prefix,treeSha){
  let sha=treeSha;
  for(const part of ['production','drafts']){
    const tree=await gh(token,prefix+'/git/trees/'+sha);
    const item=(tree.tree||[]).find(x=>x.path===part&&x.type==='tree');
    if(!item)return {};
    sha=item.sha;
  }
  const tree=await gh(token,prefix+'/git/trees/'+sha+'?recursive=1');
  if(tree.truncated)throw new Error('GitHub truncated the production/drafts listing; duplicate check could not run');
  const out={};
  for(const x of tree.tree||[])if(x.type==='blob')out['production/drafts/'+x.path]=x.sha;
  return out;
}
async function latestLock(token,commitSha){
  const payload=await gh(token,'/repos/'+CONFIG.owner+'/'+CONFIG.repo+'/contents/'+window.RexPromptApprovedDraftGuard.LOCK_PATH+'?ref='+encodeURIComponent(commitSha));
  return JSON.parse(decodeBase64Utf8(payload.content));
}
async function clearApprovedDraft(){
  const ui=state.ui,sel=currentSelection();if(!ui||!sel)return;
  const key=visualKey(sel);
  if(!state.draftManifest?.drafts?.[key]){ui.uploadStatus.textContent='No approved draft stored for '+sel.recipeId+'.';return}
  const typed=window.prompt('Clear the approved production draft for '+sel.recipeId+'?\n\nThis removes its manifest entry, its image file and its approved-bytes lock in one Git commit (history keeps the image). The unit will need a new draft and return to work orders.\n\nType '+sel.recipeId+' to confirm.');
  if(typed===null)return;
  if(typed.trim()!==sel.recipeId){ui.uploadStatus.textContent='Clear cancelled: confirmation did not match '+sel.recipeId+'.';return}
  const reason=(window.prompt('Reason for clearing '+sel.recipeId+' (recorded in the lock file and commit):','Wrong image: duplicate of another unit')||'').trim();
  if(!reason){ui.uploadStatus.textContent='Clear cancelled: a reason is required.';return}
  const token=window.RexPromptGithubAuth.getToken();
  if(!token){showTokenPanel();ui.uploadStatus.textContent='Enter a GitHub token, then press Clear Approved Draft again.';return}
  ui.clearBtn.disabled=true;ui.uploadBtn.disabled=true;
  ui.uploadStatus.textContent='Clearing approved draft for '+sel.recipeId+'…';
  try{
    const prefix='/repos/'+CONFIG.owner+'/'+CONFIG.repo;
    const guard=window.RexPromptApprovedDraftGuard;
    const result=await window.RexPromptGithubWrites.run(()=>
      window.RexPromptGithubWrites.retryConflicts(async()=>{
        const ref=await gh(token,prefix+'/git/ref/heads/'+encodeURIComponent(CONFIG.branch));
        const headSha=ref.object.sha;
        const [commit,manifest,lock]=await Promise.all([gh(token,prefix+'/git/commits/'+headSha),latestDraftManifest(token,headSha),latestLock(token,headSha)]);
        const blobs=await draftBlobShas(token,prefix,commit.tree.sha);
        const current=manifest.drafts[key];
        if(!current)throw new Error(sel.recipeId+' has no approved draft at HEAD');
        const {image}=guard.clearDraft(manifest,lock,key,{reason,by:'publisher (RexPrompt UI)',gitBlobSha:blobs[current.image]||null});
        const [manifestBlob,lockBlob]=await Promise.all([
          gh(token,prefix+'/git/blobs',{method:'POST',body:{content:JSON.stringify(manifest,null,2)+'\n',encoding:'utf-8'}}),
          gh(token,prefix+'/git/blobs',{method:'POST',body:{content:JSON.stringify(guard.sortedLock(lock),null,2)+'\n',encoding:'utf-8'}})
        ]);
        const tree=[
          {path:CONFIG.draftManifestPath,mode:'100644',type:'blob',sha:manifestBlob.sha},
          {path:guard.LOCK_PATH,mode:'100644',type:'blob',sha:lockBlob.sha}
        ];
        if(image&&blobs[image])tree.push({path:image,mode:'100644',type:'blob',sha:null});
        const newTree=await gh(token,prefix+'/git/trees',{method:'POST',body:{base_tree:commit.tree.sha,tree}});
        const newCommit=await gh(token,prefix+'/git/commits',{method:'POST',body:{message:'Clear approved production draft '+sel.recipeId+'\n\nPublisher clear from RexPrompt: '+reason,tree:newTree.sha,parents:[headSha]}});
        await gh(token,prefix+'/git/refs/heads/'+encodeURIComponent(CONFIG.branch),{method:'PATCH',body:{sha:newCommit.sha,force:false}});
        return {sha:newCommit.sha,manifest};
      },attempt=>{ui.uploadStatus.textContent='GitHub HEAD moved; refreshing and retrying clear ('+attempt+'/3)…'})
    );
    state.draftManifest=result.manifest;
    ui.uploadStatus.textContent='Approved draft for '+sel.recipeId+' cleared. Git commit '+result.sha.slice(0,7)+'.';
    await refreshVisuals(true);
  }catch(err){
    ui.uploadStatus.textContent='Clear failed: '+(err instanceof Error?err.message:String(err));
  }finally{
    ui.clearBtn.disabled=false;ui.uploadBtn.disabled=false;
    syncTokenButton();
  }
}
// OPS-0045: hash of the recipe on screen, only when it is the selected unit.
async function activeRecipeSha256(sel){
  const a=window.__rexPromptActiveAssembly;
  if(!a||typeof a.recipeText!=='function'||a.scene?.id!==sel.recipeId||a.seriesId!==sel.seriesId||a.issueId!==sel.issueId)return null;
  try{return await window.RexPromptApprovedDraftGuard.recipeSha256(a.recipeText())}catch{return null}
}
async function uploadApprovedDraft(file){
  const ui=state.ui,sel=currentSelection();if(!ui||!sel)return;
  if(!CONFIG.acceptedTypes.has(file.type)){ui.uploadStatus.textContent='Upload failed: use JPEG, PNG, or WebP.';return}
  if(file.size>CONFIG.maxUploadBytes){ui.uploadStatus.textContent='Upload failed: image is larger than 50 MB.';return}
  const verb=state.draftManifest?.drafts?.[visualKey(sel)]?'replace':'store';
  if(!window.confirm('Explicitly '+verb+' the approved production draft for '+sel.recipeId+' in RexPrompt? This does not publish anything to Visions.'))return;
  const token=window.RexPromptGithubAuth.getToken();
  if(!token){state.pendingUpload=true;showTokenPanel();return}
  ui.uploadBtn.disabled=true;
  ui.uploadStatus.textContent='Preparing approved draft for GitHub…';
  try{
    const prefix='/repos/'+CONFIG.owner+'/'+CONFIG.repo;
    const key=visualKey(sel);
    const ext=extensionFor(file);
    const imagePath='production/drafts/'+safePart(sel.seriesId)+'/'+safePart(sel.issueId)+'/'+safePart(sel.recipeId)+'.'+ext;
    // Uploading the immutable blob before taking the write lock keeps the
    // exclusive commit window short. Retrying never re-encodes the image.
    const bytes=new Uint8Array(await file.arrayBuffer());
    const recipeSha256=await activeRecipeSha256(sel);
    const imageBlob=await gh(token,prefix+'/git/blobs',{method:'POST',body:{content:bytesToBase64(bytes),encoding:'base64'}});
    const result=await window.RexPromptGithubWrites.run(()=>
      window.RexPromptGithubWrites.retryConflicts(async()=>{
        const ref=await gh(token,prefix+'/git/ref/heads/'+encodeURIComponent(CONFIG.branch));
        const headSha=ref.object.sha;
        // Both the tree and manifest must describe exactly the same commit.
        const [commit,manifest]=await Promise.all([
          gh(token,prefix+'/git/commits/'+headSha),
          latestDraftManifest(token,headSha)
        ]);
        const old=manifest.drafts[key]||null;
        // OPS-0056: refuse bytes that are already another unit's approved draft.
        const dup=window.RexPromptApprovedDraftGuard.findDuplicate(manifest.drafts,await draftBlobShas(token,prefix,commit.tree.sha),key,imageBlob.sha);
        if(dup)throw new Error(window.RexPromptApprovedDraftGuard.duplicateMessage(sel.recipeId,dup));
        manifest.schemaVersion=1;
        manifest.drafts[key]=window.RexPromptApprovedDraftGuard.approvalEntry({
          seriesId:sel.seriesId,issueId:sel.issueId,recipeId:sel.recipeId,
          image:imagePath,mimeType:file.type,updatedAt:new Date().toISOString(),recipeSha256
        });
        const manifestBlob=await gh(token,prefix+'/git/blobs',{method:'POST',body:{content:JSON.stringify(manifest,null,2)+'\n',encoding:'utf-8'}});
        const tree=[
          {path:imagePath,mode:'100644',type:'blob',sha:imageBlob.sha},
          {path:CONFIG.draftManifestPath,mode:'100644',type:'blob',sha:manifestBlob.sha}
        ];
        if(old?.image&&old.image!==imagePath)tree.push({path:old.image,mode:'100644',type:'blob',sha:null});
        const newTree=await gh(token,prefix+'/git/trees',{method:'POST',body:{base_tree:commit.tree.sha,tree}});
        const newCommit=await gh(token,prefix+'/git/commits',{method:'POST',body:{message:'Store approved production draft '+sel.recipeId,tree:newTree.sha,parents:[headSha]}});
        await gh(token,prefix+'/git/refs/heads/'+encodeURIComponent(CONFIG.branch),{method:'PATCH',body:{sha:newCommit.sha,force:false}});
        manifest.drafts[key].commitSha=newCommit.sha;
        return {sha:newCommit.sha,manifest};
      },attempt=>{
        ui.uploadStatus.textContent='GitHub HEAD moved; refreshing and retrying upload ('+attempt+'/3)…';
      })
    );
    state.draftManifest=result.manifest;
    state.pendingSourceAudit.add(key);
    ui.uploadStatus.textContent='Approved draft stored. Git commit '+result.sha.slice(0,7)+'.'+(recipeSha256?'':' Recipe hash not recorded (recipe not assembled on screen).');
    await refreshVisuals(true);
  }catch(err){
    ui.uploadStatus.textContent='Upload failed: '+(err instanceof Error?err.message:String(err));
  }finally{
    ui.uploadBtn.disabled=false;
    syncTokenButton();
  }
}

async function loadState(){
  const [drafts,released,sources,sourceQuality]=await Promise.all([
    loadOptionalJson(CONFIG.draftManifestPath,{schemaVersion:1,drafts:{}}),
    loadOptionalJson(CONFIG.releasedLinksPath,{schemaVersion:1,links:{}}),
    loadOptionalJson(CONFIG.visualSourcesPath,{schemaVersion:1,series:{}}),
    loadOptionalJson('production/portfolio-source-quality.json',{images:{}})
  ]);
  state.draftManifest={schemaVersion:1,drafts:{},...drafts,drafts:drafts.drafts||{}};
  state.releasedLinks={schemaVersion:1,links:{},...released,links:released.links||{}};
  state.sources=sources||{schemaVersion:1,series:{}};
  state.sourceQuality=sourceQuality||{images:{}};
}
function bindRefreshEvents(){
  ['showSel','issueSel'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>{const indicator=document.getElementById('issueImageCoverage');if(indicator)indicator.style.display='none'}));
  ['showSel','issueSel','sceneSel'].forEach(id=>document.getElementById(id)?.addEventListener('change',()=>setTimeout(()=>void refreshVisuals(),0)));
  const sceneSel=document.getElementById('sceneSel');if(sceneSel)new MutationObserver(()=>setTimeout(()=>void refreshVisuals(),0)).observe(sceneSel,{childList:true});
  document.getElementById('commitBtn')?.addEventListener('click',()=>setTimeout(()=>{keepPreviewInView();void refreshVisuals()},0));
}

async function start(){injectStyles();createUi();bindRefreshEvents();await loadState();await refreshVisuals()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>void start());else void start();
})();
