import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8');
const p=JSON.parse(read('public/data/projects.json')).projects;
const h=read('public/projects/index.html');
const cards=[...h.matchAll(/class="primary" href="\.\/([a-z0-9-]+)\/">Open project/g)].map(x=>x[1]);
assert.equal(p.length,8);assert.equal(p.filter(x=>x.project_id==='PRJ-000034'&&x.slug==='tara-bahadur-thapa').length,1);assert.equal(new Set(cards).size,cards.length);assert.deepEqual(cards.sort(),p.map(x=>x.slug).sort());
assert.ok(h.includes('>'+p.length+' listed'));
for(const x of p)assert.ok(fs.existsSync('public/'+x.href+'index.html'));
const workflow=read('.github/workflows/amrit-drive-svg-review.yml');
assert.match(workflow,/^  workflow_dispatch:/m);
assert.doesNotMatch(workflow,/^  schedule:/m);
assert.match(workflow,/No public URL\/token fallback is permitted\./);
const setup=workflow.match(/id: setup\n        run: \|\n([\s\S]*?)(?=      - uses:)/)?.[1];
assert.ok(setup,'Missing optional importer credential gate');
const subsequent=workflow.slice(workflow.indexOf('      - uses: actions/checkout'));
assert.equal([...subsequent.matchAll(/^      - (?:uses|name):/gm)].length,[...subsequent.matchAll(/^        if: steps\.setup\.outputs\.ready == 'yes'$/gm)].length,'Every importer step must be gated');
const dir=fs.mkdtempSync(join(tmpdir(),'jp-import-gate-')),out=join(dir,'output');
try{
 for(const [values,expected] of [[['','',''],'no'],[['test','','test'],'no'],[['test','test','test'],'yes']]){
  fs.writeFileSync(out,'');
  execFileSync('bash',['-c',setup],{env:{...process.env,GITHUB_OUTPUT:out,CAD_PLOT150_GOOGLE_DOC_ID:values[0],CAD_PLOT150_THREEJS_DOC_ID:values[1],CAD_GOOGLE_SERVICE_ACCOUNT_JSON:values[2]}});
  assert.equal(fs.readFileSync(out,'utf8').trim(),'ready='+expected);
 }
}finally{fs.rmSync(dir,{recursive:true,force:true});}
console.log('CAD_DRIVE_FIRST_REGISTRY_AND_FAIL_CLOSED_PASS');
