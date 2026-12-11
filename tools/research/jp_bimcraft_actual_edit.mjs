import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const TARGET='3BgcnfWmWczEvhbb0baAYb', HOST='39DqXLO$D6aiAU5WXSNjBz';
const SOURCE_SHA='e643708a7ba9bb399f0d7adde46eefb7580214bf3d06c7ea7c06f6321af948d0';
const sha=b=>createHash('sha256').update(b).digest('hex');
const near=(a,b)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=.01,`${a} != ${b}`);
const ids=x=>x.map(e=>e.guid).sort();
const by=(x,g)=>x.find(e=>e.guid===g);
export async function jpActualEditMode({APP,WebIFC,IfcModel,quiet}){
 const source=fs.readFileSync(process.env.JP_ACTUAL_IFC), out=process.env.JP_EVIDENCE;
 assert.equal(sha(source),SOURCE_SHA);
 const {IfcEditor}=await import(path.join(APP,'ifc-edit.js'));
 const OPS=await import(path.join(APP,'model-ops.js'));
 const load=async b=>{const e=await quiet(IfcModel.create)(WebIFC,null);await quiet(v=>e.load(v))(new Uint8Array(b));return new IfcEditor(WebIFC,e);};
 const ed=await load(source);
 const before=OPS.snapshotModel(ed);
 fs.writeFileSync(path.join(out,'actual-edit-before-snapshot.json'),JSON.stringify(before,null,2));
 assert.equal(before.levels.length,3,'native levels');
 assert.equal(before.walls.length,68,'native wall admission incomplete');
 assert.equal(before.openings.length,43,'native hosted opening admission incomplete');
 const target=by(before.openings,TARGET),host=by(before.walls,HOST);
 assert.ok(target&&host,'pinned existing opening and host must be natively admitted');
 assert.equal(target.wallGuid,HOST); assert.equal(target.kind,'window');
 near(target.width,1450);near(target.height,1250);
 const width=target.width+100;
 // Keep the near-edge offset fixed; no source publication or real design instruction.
 assert.ok(target.offset>=0&&target.offset+width<=host.len,'proposed opening does not fit host');
 const check=(editor,delta)=>{
  const after=OPS.snapshotModel(editor);
  assert.deepEqual(ids(after.levels),ids(before.levels));
  assert.deepEqual(ids(after.walls),ids(before.walls));
  assert.deepEqual(ids(after.openings),ids(before.openings));
  for(const w of before.walls){const a=by(after.walls,w.guid);near(a.t,w.t);near(a.height,w.height);a.a.forEach((v,i)=>near(v,w.a[i]));a.b.forEach((v,i)=>near(v,w.b[i]));}
  for(const o of before.openings){const a=by(after.openings,o.guid);assert.equal(a.wallGuid,o.wallGuid);assert.equal(a.kind,o.kind);near(a.width,o.width+(o.guid===TARGET?delta:0));near(a.height,o.height);near(a.sill,o.sill);near(a.offset,o.offset);}
 };
 // Native editor transaction; validate before exporting the disposable copy.
 ed.modelChange(OPS.changeOpening(TARGET,{width}));check(ed,100);
 const edited=ed.save();check(await load(edited),100);fs.writeFileSync(path.join(out,'actual-edited.ifc'),edited);
 ed.undo();check(ed,0);const undone=ed.save();check(await load(undone),0);fs.writeFileSync(path.join(out,'actual-undone.ifc'),undone);
 ed.redo();check(ed,100);const redone=ed.save();check(await load(redone),100);fs.writeFileSync(path.join(out,'actual-redone.ifc'),redone);
 assert.equal(sha(source),SOURCE_SHA);
 fs.writeFileSync(path.join(out,'actual-edit-native-receipt.json'),JSON.stringify({scope:'isolated conceptual IFC copy only; no design change or approval',sourceSha:SOURCE_SHA,target:TARGET,host:HOST,widthBeforeMm:1450,widthAfterMm:1550,editedSha:sha(edited),undoneSha:sha(undone),redoneSha:sha(redone),nativeEditUndoRedoAndReopen:true},null,2));
 console.log('JP_ACTUAL_NATIVE_EDIT_UNDO_REDO_REOPEN_PASS');
 return 0;
}
