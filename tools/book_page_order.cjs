'use strict';
/**
 * Story-page reading order for complete-book manifests.
 * Reading order comes from each story unit's `page` field, not from its unit ID:
 * compiles keep unit IDs when they cut, merge or add pages and renumber `page`.
 * A source with no `page` field on any story unit keeps source order and the unit-ID check.
 * Used by tools/audit_portfolio_books.cjs; tested by tools/test_book_page_order.cjs.
 */
const isStory=id=>/_P\d+$/.test(id);
const pageField=record=>Number.isInteger(record?.page)?record.page:null;

// Position of each story unit: all from `page`, all from the unit ID, or null when mixed.
function storyPositions(story,records){
 const pages=story.map(id=>pageField(records.get(id)));
 if(pages.every(p=>p!==null))return pages;
 if(pages.every(p=>p===null))return story.map(id=>Number(id.match(/_P(\d+)$/)[1]));
 return null;
}

// Fill the story-page slots of `units` with the story units in page order.
// Non-story units (covers, editorials, teasers) keep their positions.
// Without `page` on every story unit, source order is kept unchanged.
function orderByPage(units,records){
 const story=units.filter(isStory);
 if(!story.every(id=>pageField(records.get(id))!==null))return units.slice();
 const pos=story.map(id=>pageField(records.get(id)));
 const sorted=story.map((id,i)=>({id,i,pos:pos[i]})).sort((a,b)=>a.pos-b.pos||a.i-b.i).map(x=>x.id);
 let k=0;
 return units.map(id=>isStory(id)?sorted[k++]:id);
}

// Errors for the story pages of a unit list already ordered by orderByPage.
function storyPageErrors(units,records){
 const errs=[],story=units.filter(isStory);
 if(story.length<2)return errs;
 const pos=storyPositions(story,records);
 if(!pos)return ['story-page-number-missing'];
 for(let i=1;i<pos.length;i++)if(pos[i]!==pos[i-1]+1){errs.push('nonconsecutive-story-pages');break;}
 // A continuityFrom naming another unit of this issue must name the unit read
 // immediately before it. Links to other issues are not checked here.
 const inIssue=new Set(units);
 for(let i=0;i<units.length;i++){
  const from=records.get(units[i])?.continuityFrom;
  if(typeof from==='string'&&inIssue.has(from)&&units[i-1]!==from){errs.push('broken-continuity-link');break;}
 }
 return errs;
}
module.exports={isStory,orderByPage,storyPageErrors};
