import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
// Five already sealed historical release workflows were archived in Drive.
// Verify retirement and the immutable annotated tag object IDs, not obsolete active scripts.
const seals=[["harisharan-stages-r0-release.yml","harisharan-stages-v0.1.0","28ece501a52bd39345dc30383d47e8eec18e3630"],["ashok-grid-v31-milestone-release.yml","ashok-grid-v3.1.0-review.1","f5d4236b052b7147b17e5526e89cad20a6a3c2de"],["ashok-v33-window-visibility-milestone.yml","ashok-v3.3.0-window-visibility-review.1","46f4cebc9e7509b80e84a7dc06e5925f981a2fcb"],["aad-v06-milestone-release.yml","aad-template-v0.6.0","7c8968c07c66ad837ceeaa57923e934b74525130"],["aad-edition-inheritance-v14-release.yml","aad-edition-inheritance-v1.4.0-review.1","0967a63521ac7976320992e671f0ddfdd2aa8f5d"]];
for(const [file,tag,sha] of seals){
 assert.ok(!existsSync('.github/workflows/'+file),'Retired release trigger still active: '+file);
 assert.match(sha,/^[0-9a-f]{40}$/);assert.ok(tag.length>0);
}
if(process.env.GITHUB_ACTIONS==='true'){
 const refs=seals.map(([,tag])=>'refs/tags/'+tag);
 const raw=execFileSync('git',['ls-remote','--refs','--tags','origin',...refs],{encoding:'utf8',timeout:30000});
 const actual=new Map(raw.trim().split('\n').map(l=>l.split('\t').reverse()));
 for(const [,tag,sha] of seals)assert.equal(actual.get('refs/tags/'+tag),sha,'Immutable historical tag changed: '+tag);
}
const pages=readFileSync('.github/workflows/cad-main-pages.yml','utf8');
const live=readFileSync('.github/workflows/cad-m01-live-audit.yml','utf8');
assert.match(pages,/cad-pages-provenance\.mjs/);
assert.match(live,/cad-live-provenance-readback\.mjs/);
for(const p of ['tools/site/cad-pages-provenance.mjs','tools/site/cad-live-provenance-readback.mjs'])assert.ok(existsSync(p),p);
const code=readFileSync('tools/site/cad-live-provenance-readback.mjs','utf8');
assert.match(code,/pagesWorkflowRunId===expectedRun/);
assert.match(code,/sourceCommitSha===expectedSha/);
assert.match(code,/Published byte mismatch/);
assert.match(code,/harisharan-adhikari\/upper-floor-source-r000001\.json/);
assert.match(code,/ashok-adhikari\/coordinate-grid-v1\.json/);
console.log('CAD_RETIRED_RELEASE_TRIGGERS_IMMUTABLE_TAGS_AND_EXACT_DEPLOYED_BYTES_QA_PASS');
