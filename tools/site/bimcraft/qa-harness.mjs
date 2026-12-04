import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {externalSnapshot,runReviewedExternalEdit} from './jp-external-rectangles.mjs';
const sha=b=>createHash('sha256').update(b).digest('hex');
export async function jpActualEditMode({APP,WebIFC,IfcModel,quiet}){
 const source=fs.readFileSync(process.env.JP_ACTUAL_IFC),out=process.env.JP_EVIDENCE;
 const {IfcEditor}=await import(path.join(APP,'ifc-edit.js'));const {ModelWriter}=await import(path.join(APP,'model-write.js'));const {ids}=await import(path.join(APP,'ifc-util.js'));
 const loadEditor=async b=>{const e=await quiet(IfcModel.create)(WebIFC,null);await quiet(v=>e.load(v))(new Uint8Array(b));return new IfcEditor(WebIFC,e);};
 const makeWriter=e=>new ModelWriter(e.W,e.api,e.mid);
 const run=request=>runReviewedExternalEdit({source,request,loadEditor,makeWriter,ids});
 const emit=(dir,x)=>{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'actual-source.ifc'),source,{flag:'wx'});for(const [k,v] of [['actual-edited.ifc',x.edited],['actual-undone.ifc',x.undone],['actual-redone.ifc',x.redone]])fs.writeFileSync(path.join(dir,k),v,{flag:'wx'});fs.writeFileSync(path.join(dir,'receipt.json'),JSON.stringify(x.receipt,null,2),{flag:'wx'});};
 if(process.env.JP_REVIEWED_REQUEST){emit(path.join(out,'reviewed-candidate'),await run(JSON.parse(fs.readFileSync(process.env.JP_REVIEWED_REQUEST,'utf8'))));return 0;}
 assert.equal(sha(source),'e643708a7ba9bb399f0d7adde46eefb7580214bf3d06c7ea7c06f6321af948d0');
 const s=externalSnapshot(makeWriter(await loadEditor(source)),ids);assert.equal(s.levels.length,3);assert.equal(s.walls.length,68);assert.equal(s.openings.length,43);
 const base={schema:'jp.external-ifc-edit/1',sourceSha256:sha(source),project:'narayani-parajuli',baseEdition:'conceptual-3storey-ifc4',evidence:'isolated QA only',operation:'resize-hosted-opening-center-fixed'};
 const first={...base,targetGuid:'3BgcnfWmWczEvhbb0baAYb',hostGuid:'39DqXLO$D6aiAU5WXSNjBz',voidGuid:'245DGhCPHcLhse7CgLouH9',oldWidthMm:1450,newWidthMm:1550};
 emit(path.join(out,'case-1'),await run(first));
 let second=null;
 for(const o of s.openings.filter(x=>x.guid!==first.targetGuid&&x.width>.1)){
  try{second=await run({...base,targetGuid:o.guid,hostGuid:o.hostGuid,voidGuid:o.void.guid,oldWidthMm:o.width*1000,newWidthMm:o.width*1000-50});break;}catch(e){console.log('SECOND_CANDIDATE_REJECTED',o.guid,e.message);}
 }
 assert.ok(second);emit(path.join(out,'case-2'),second);
 for(const bad of [{...first,sourceSha256:'0'.repeat(64)},{...first,oldWidthMm:1451},{...first,hostGuid:first.voidGuid},{...first,newWidthMm:100000},{...first,operation:'publish'},{...first,extra:'unexpected'}])await assert.rejects(()=>run(bad));
 console.log('JP_REUSABLE_EXTERNAL_EDIT_TWO_CASES_AND_SIX_REJECTIONS_PASS');return 0;
}
