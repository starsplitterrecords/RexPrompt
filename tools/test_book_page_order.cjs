#!/usr/bin/env node
'use strict';
// Tests story-page reading order used by tools/audit_portfolio_books.cjs.
//   node tools/test_book_page_order.cjs
const assert=require('node:assert/strict');
const {orderByPage,storyPageErrors}=require('./book_page_order.cjs');

// Build records from [id, page, continuityFrom] rows; source order is the row order.
const issue=rows=>{
 const records=new Map(rows.map(([id,page,from])=>[id,{id,...(page==null?{}:{page}),...(from?{continuityFrom:from}:{})}]));
 return {units:rows.map(r=>r[0]),records};
};
const run=rows=>{const {units,records}=issue(rows),ordered=orderByPage(units,records);return {ordered,errs:storyPageErrors(ordered,records)};};

// A compile that adds a page keeps unit IDs and renumbers `page` (Vikings I10, PR #731).
{
 const {ordered,errs}=run([['X_COVER'],['X_P02',2,'PREV_P26'],['X_P03',3,'X_P02'],['X_P23',5,'X_P25'],['X_P25',4,'X_P03'],['X_TEASER']]);
 assert.deepEqual(ordered,['X_COVER','X_P02','X_P03','X_P25','X_P23','X_TEASER'],'story pages read in page order; other units keep their slots');
 assert.deepEqual(errs,[],'gaps and order changes in unit IDs do not matter');
}
// A merge that cuts unit IDs leaves an ID gap, but page numbers stay consecutive.
assert.deepEqual(run([['X_P01',1],['X_P07',2,'X_P01'],['X_P10',3,'X_P07']]).errs,[]);
// Page numbers with a gap or a duplicate are still uncurated.
assert.deepEqual(run([['X_P01',1],['X_P02',3]]).errs,['nonconsecutive-story-pages']);
assert.deepEqual(run([['X_P01',1],['X_P02',2],['X_P03',2]]).errs,['nonconsecutive-story-pages']);
// A continuityFrom naming a unit of the same issue must name the unit read just before it.
assert.deepEqual(run([['X_P01',1],['X_P02',2,'X_P01'],['X_P03',3,'X_P01']]).errs,['broken-continuity-link']);
assert.deepEqual(run([['X_P01',1,'X_P02'],['X_P02',2]]).errs,['broken-continuity-link']);
// A link to another issue is not checked here.
assert.deepEqual(run([['X_P01',1,'OTHER_P30'],['X_P02',2,'X_P01']]).errs,[]);
// Sources without any `page` field keep the unit-ID rule.
assert.deepEqual(run([['X_P01'],['X_P02'],['X_P03']]).errs,[]);
assert.deepEqual(run([['X_P01'],['X_P03']]).errs,['nonconsecutive-story-pages']);
{
 const {ordered,errs}=run([['X_COVER'],['X_P02'],['X_P01'],['X_P03']]);
 assert.deepEqual(ordered,['X_COVER','X_P02','X_P01','X_P03'],'without page, source order is not sorted');
 assert.deepEqual(errs,['nonconsecutive-story-pages']);
}
// Some story pages with `page` and some without cannot be ordered.
{
 const {ordered,errs}=run([['X_P02',2],['X_P01']]);
 assert.deepEqual(ordered,['X_P02','X_P01'],'mixed sources keep source order');
 assert.deepEqual(errs,['story-page-number-missing']);
}
console.log('test_book_page_order: PASS');
