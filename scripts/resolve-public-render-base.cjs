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
function validateCoverRepair(original,repaired,newIds,reviews,analyses) {
  const allowed=new Set(newIds),normalized=structuredClone(repaired),changed=[];
  assert.equal(normalized.items.length,original.items.length);
  for(let i=0;i<original.items.length;i++) {
    const before=original.items[i],after=normalized.items[i];
    if(before.image===after.image) continue;
    assert(allowed.has(before.project_id),'Couverture hors vague originale');
    const review=reviews?.[before.project_id];
    assert(review,'Relecture de remplacement absente');
    assert.equal(review.original_image,before.image);
    assert.equal(review.image_url,after.image);
    assert.equal(review.source_url,after.image_source_url);
    assert.equal(new URL(after.image).protocol,'https:');
    assert(/^[0-9a-f]{64}$/.test(review.sha256),'Empreinte du visuel examiné obligatoire');
    assert(review.visual_review?.method?.trim() && review.authentic===true,'Examen authentique absent');
    assert(Date.parse(review.checked_at)<=Date.now() && Date.parse(review.checked_at)>=Date.now()-86400000,'Relecture récente obligatoire');
    assert(analyses[before.url].publication_review.sources.some(x=>x.url===review.source_url),'Source de remplacement non consultée lors de la publication');
    for(const field of ['image_source_url','image_credit','image_alt','image_kind']) {
      assert.equal(after[field],review[field],'Métadonnée non relue : '+field);
      if(Object.hasOwn(before,field)) after[field]=before[field];
      else delete after[field];
    }
    assert(['project','contextual'].includes(review.image_kind));
    assert(review.image_credit.trim() && review.image_alt.trim());
    after.image=before.image;changed.push(before.project_id);
  }
  assert(changed.length>0,'Aucune couverture corrigée');
  assert.deepEqual(normalized,original,'Texte, date ou identité modifié pendant une réparation');
  return changed;
}
function resolveBase(base,head) {
  const message=git(['show','-s','--format=%B',head]);
  const markers=[...message.matchAll(/^Radar-(Image|Cover)-Repair-Of: ([0-9a-f]{40})$/gm)];
  if(!markers.length) {
    if(!base || /^0+$/.test(base)) return '';
    assert.deepEqual(validatePublication(base,head),[]);
    return base;
  }
  assert.equal(markers.length,1,'Une seule publication originale par réparation');
  const original=markers[0][2],mode=markers[0][1];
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
  const changes=mode==='Image'?validateImageRepair(published,current,ids):validateCoverRepair(published,current,ids,read(head,'editorial_execution_state').image_repair_reviews,read(original,'analyses'));
  process.stderr.write('Reprise du rendu de '+original+' : '+ids.length+' identités originales, format corrigé pour '+changes.join(', ')+'.\n');
  return originalBase;
}
module.exports={validateImageRepair,validateCoverRepair,resolveBase};
if(require.main===module) {
  try {process.stdout.write(resolveBase(process.argv[2],process.argv[3])+'\n');}
  catch(error) {console.error(error);process.exitCode=1;}
}
