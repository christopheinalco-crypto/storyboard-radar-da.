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
