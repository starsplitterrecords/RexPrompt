(function(root,factory){
  'use strict';
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.RexPromptApprovedDraftGuard=api;
})(typeof self!=='undefined'?self:this,function(){
'use strict';
// Shared by the browser approved-draft uploader (visuals-core.js) and
// tools/approved_bytes_lock.cjs (OPS-0056). Pure functions only.

const LOCK_PATH='tools/fixtures/approved-draft-blob-locks.json';

// Returns the other approved unit whose stored image has exactly the uploaded
// bytes (Git blob SHA), or null. blobShaByImage maps repo path -> blob SHA.
function findDuplicate(drafts,blobShaByImage,key,uploadSha){
  for(const [otherKey,entry] of Object.entries(drafts||{})){
    if(otherKey===key||!entry?.image)continue;
    if(blobShaByImage[entry.image]===uploadSha)return {key:otherKey,entry};
  }
  return null;
}

function duplicateMessage(recipeId,dup){
  const other=dup.entry.recipeId||dup.key;
  return 'Refused: these image bytes are already the approved draft for '+other+' ('+dup.key+'). '+
    'Two units holding the same image usually means one was uploaded to the wrong page. '+
    'Check '+recipeId+' and '+other+'; if '+other+' holds the wrong image, clear it first. '+
    'A page genuinely reused across units (for example a cast page shared by two issues) can still be legitimate, '+
    'but the uploader has no override: ask ENG to record the reuse.';
}

// Removes one unit's approved draft from the manifest and the approved-bytes
// lock, recording the clear in lock.cleared. Returns the image path to delete
// (null if another manifest entry still references the same path).
function clearDraft(manifest,lock,key,{reason,by='publisher',at,gitBlobSha=null}={}){
  const entry=manifest?.drafts?.[key];
  if(!entry)throw new Error(key+' has no approved draft to clear');
  if(!String(reason||'').trim())throw new Error('A reason is required to clear an approved draft');
  const prior=lock.records?.[key]||null;
  delete manifest.drafts[key];
  if(prior)delete lock.records[key];
  lock.cleared=[...(lock.cleared||[]),{
    key,image:entry.image,gitBlobSha:prior?.gitBlobSha||gitBlobSha,
    clearedAt:at||new Date().toISOString().slice(0,10),by,reason:String(reason).trim()
  }];
  const stillUsed=Object.values(manifest.drafts).some(other=>other?.image===entry.image);
  return {entry,image:stillUsed?null:entry.image};
}

// OPS-0045: SHA-256 (lowercase hex) of the assembled recipe a draft was approved
// from: assembleScene(scene, store, i, {includeManual:false}) as UTF-8, the same
// text tools/assemble_recipes.cjs produces. Async because the browser only has
// crypto.subtle. Returns null when there is no recipe text.
async function recipeSha256(text){
  if(typeof text!=='string'||!text)return null;
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
}

// The manifest entry written when a draft is approved. recipeSha256 is
// omitted (not null) when the uploader could not assemble the recipe.
function approvalEntry({seriesId,issueId,recipeId,image,mimeType,updatedAt,recipeSha256:hash=null}){
  const entry={seriesId,issueId,recipeId,status:'approved-production-draft',image,mimeType,updatedAt};
  if(hash)entry.recipeSha256=hash;
  return entry;
}

function sortedLock(lock){
  const records=Object.fromEntries(Object.entries(lock.records||{}).sort(([a],[b])=>a.localeCompare(b)));
  return {...lock,records};
}

return Object.freeze({LOCK_PATH,findDuplicate,duplicateMessage,clearDraft,sortedLock,recipeSha256,approvalEntry});
});
