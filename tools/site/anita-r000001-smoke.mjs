import assert from 'node:assert/strict';
import fs from 'node:fs';
import {assembleBuilding,verifyAssembly} from '../../public/assets/js/aad-building-core.mjs';
import {compileAnita} from './anita-project-adapter.mjs';
const dir='public/data/projects/anita-karki/';const review=JSON.parse(fs.readFileSync(dir+'source-review-r000001.json','utf8'));const {site,options,rooms}=review.source;const out=compileAnita(site,options,rooms,'R000001');assert.equal(out.results.length,5);for(const c of out.configs){const manifest=JSON.parse(fs.readFileSync('public/'+c.manifest,'utf8'));const models=Object.fromEntries(manifest.levels.map(l=>[l.id,JSON.parse(fs.readFileSync(dir+l.model,'utf8'))]));assert.ok(verifyAssembly(assembleBuilding(manifest,models)).valid);assert.equal(manifest.restrictions.issueForConstruction,false);}for(const [path,body] of Object.entries(out.files))assert.equal(fs.readFileSync(path,'utf8'),body,path);console.log('ANITA_R000001_5_EDITION_SOURCE_PARITY_PASS');
