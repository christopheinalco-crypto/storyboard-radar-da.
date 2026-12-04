const assert=require('node:assert/strict');
const {validateImageRepair}=require('./resolve-public-render-base.cjs');
const source={updated_at:'2026-12-04T07:23:00Z',items:[{project_id:'new',url:'https://example.com/new',title:'Original',image:'https://example.com/photo.jpg?format=auto&width=800'},{project_id:'old',image:'https://example.com/old.jpg?format=auto'}]};
const correct=()=>{const v=structuredClone(source);v.items[0].image='https://example.com/photo.jpg?format=jpg&width=800';return v;};
assert.deepEqual(validateImageRepair(source,correct(),['new']),['new']);
for(const mutate of [v=>v.items[0].title='Rewritten',v=>v.updated_at='2026-12-04T11:00:00Z',v=>v.items[0].project_id='duplicate',v=>v.items.reverse(),v=>v.items.push({}),v=>v.items[0].image='https://example.com/other.jpg?format=jpg&width=800',v=>v.items[0].image='https://example.com/photo.jpg?format=jpg&width=100',v=>v.items[1].image='https://example.com/old.jpg?format=jpg']) {
 const v=correct();mutate(v);assert.throws(()=>validateImageRepair(source,v,['new']));
}
assert.throws(()=>validateImageRepair(source,source,['new']));
console.log('Réparation de format acceptée ; 9 altérations ou faux contrôles rejetés.');
const {validateCoverRepair}=require('./resolve-public-render-base.cjs');
const replacement=correct();replacement.items[0].image='https://press.example.com/photo.png';replacement.items[0].image_source_url='https://press.example.com/article';replacement.items[0].image_credit='Photographer';replacement.items[0].image_alt='Real production photo';replacement.items[0].image_kind='project';
const review={original_image:source.items[0].image,image_url:replacement.items[0].image,source_url:replacement.items[0].image_source_url,sha256:'a'.repeat(64),checked_at:new Date().toISOString(),authentic:true,visual_review:{method:'Original photo inspected'},image_source_url:replacement.items[0].image_source_url,image_credit:replacement.items[0].image_credit,image_alt:replacement.items[0].image_alt,image_kind:'project'};
const readings={'https://example.com/new':{publication_review:{sources:[{url:review.source_url}]}}};
assert.deepEqual(validateCoverRepair(source,replacement,['new'],{new:review},readings),['new']);
assert.throws(()=>validateCoverRepair(source,replacement,['new'],{},readings));
assert.throws(()=>validateCoverRepair(source,replacement,['old'],{new:review},readings));
for(const change of [r=>delete r.sha256,r=>r.authentic=false,r=>r.checked_at='2999-01-01',r=>r.source_url='https://unknown.example',r=>r.image_url='https://wrong.example/photo.png',r=>r.image_credit='Unreviewed']) {
 const r=structuredClone(review);change(r);assert.throws(()=>validateCoverRepair(source,replacement,['new'],{new:r},readings));
}
const bad=structuredClone(replacement);bad.items[0].title='Changed';assert.throws(()=>validateCoverRepair(source,bad,['new'],{new:review},readings));
console.log('Couverture authentique relue acceptée ; 9 remplacements non justifiés ou altérations rejetés.');
