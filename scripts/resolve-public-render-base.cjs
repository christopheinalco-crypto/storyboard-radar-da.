const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const validatePublication = require('./validate-publication.cjs');
const git = args => execFileSync('git', args, {encoding:'utf8', maxBuffer:64*1024*1024}).trim();
const read = (ref,name) => JSON.parse(git(['show',ref+':data/'+name+'.json']));
function validateImageRepair(original, repaired, newIds) {
  const allowed = new Set(newIds);
  assert.equal(allowed.size,newIds.length,'Identités originales non uniques');
  const normalized = structuredClone(repaired);
  assert.equal(normalized.items.length,original.items.length,'Une réparation ne crée ni ne retire de fiche');
  const changed=[];
  for(let i=0;i<original.items.length;i++) {
    const before=original.items[i],after=normalized.items[i];
    if(before.image===after.image) continue;
    assert(allowed.has(before.project_id),'Réparation hors de la vague originale');
    const a=new URL(before.image),b=new URL(after.image);
    assert.equal(b.protocol,'https:');
    assert.equal(a.origin+a.pathname,b.origin+b.pathname,'Conserver la photographie originale');
    assert(['jpg','jpeg','png','webp'].includes(b.searchParams.get('format')),'Format explicite décodable requis');
    const qa=new URLSearchParams(a.search),qb=new URLSearchParams(b.search);
    qa.delete('format');qb.delete('format');qa.sort();qb.sort();
    assert.equal(qa.toString(),qb.toString(),'Seul le paramètre de format peut changer');
    after.image=before.image;changed.push(before.project_id);
  }
  assert(changed.length>0,'Aucun format d’image corrigé');
  assert.deepEqual(normalized,original,'Une réparation de format ne réécrit ni texte, ni date, ni identité');
  return changed;
}
function resolveBase(base,head) {
  const message=git(['show','-s','--format=%B',head]);
  const markers=[...message.matchAll(/^Radar-Image-Repair-Of: ([0-9a-f]{40})$/gm)];
  if(!markers.length) {
    if(!base || /^0+$/.test(base)) return '';
    assert.deepEqual(validatePublication(base,head),[]);
    return base;
  }
  assert.equal(markers.length,1,'Une seule publication originale par réparation');
  const original=markers[0][1];
  git(['merge-base','--is-ancestor',original,head]);
  const originalBase=git(['rev-parse',original+'^']);
  assert.deepEqual(validatePublication(originalBase,original),[],'Vague originale non conforme');
  assert.deepEqual(validatePublication(original,head),[],'Réparation non conforme');
  const files=git(['diff-tree','--no-commit-id','--name-only','-r',head]).split(/\r?\n/);
  assert.deepEqual(files,['data/feed.json'],'Commit de correction limité au format du flux');
  const old=read(originalBase,'feed'),published=read(original,'feed'),current=read(head,'feed');
  const previous=new Set(old.items.map(x=>x.url));
  const ids=published.items.filter(x=>!previous.has(x.url)).map(x=>x.project_id);
  assert(ids.length>=3&&ids.length<=7);
  assert.deepEqual(read(original,'analyses'),read(head,'analyses'),'Analyses originales conservées');
  assert.deepEqual(read(original,'published-projects'),read(head,'published-projects'),'Registre original conservé');
  const changes=validateImageRepair(published,current,ids);
  process.stderr.write('Reprise du rendu de '+original+' : '+ids.length+' identités originales, format corrigé pour '+changes.join(', ')+'.\n');
  return originalBase;
}
module.exports={validateImageRepair,resolveBase};
if(require.main===module) {
  try {process.stdout.write(resolveBase(process.argv[2],process.argv[3])+'\n');}
  catch(error) {console.error(error);process.exitCode=1;}
}
