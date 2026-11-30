import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
export async function jpActualMode({APP,WebIFC,IfcModel,quiet}){
 const input=fs.readFileSync(process.env.JP_ACTUAL_IFC);
 const sourceSha=sha(input);
 assert.equal(sourceSha,'e643708a7ba9bb399f0d7adde46eefb7580214bf3d06c7ea7c06f6321af948d0');
 const {IfcEditor}=await import(path.join(APP,'ifc-edit.js'));
 const engine=await quiet(IfcModel.create)(WebIFC,null);
 await quiet(b=>engine.load(b))(new Uint8Array(input));
 const editor=new IfcEditor(WebIFC,engine);
 // Deliberately no modelChange or other edit. Trial export only.
 const output=editor.save();
 assert.ok(output?.byteLength>1000);
 const second=await quiet(IfcModel.create)(WebIFC,null);
 await quiet(b=>second.load(b))(output);
 assert.equal(sha(input),sourceSha,'source buffer changed');
 fs.writeFileSync(path.join(process.env.JP_EVIDENCE,'actual-roundtrip.ifc'),output);
 fs.writeFileSync(path.join(process.env.JP_EVIDENCE,'actual-native-receipt.json'),JSON.stringify({scope:'actual public Narayani conceptual IFC, no edits, no approval',sourceSha,exportSha:sha(output),sourceBytes:input.length,outputBytes:output.byteLength,nativeReopen:true},null,2));
 console.log('JP_ACTUAL_NATIVE_SAVE_REOPEN_PASS',sourceSha,sha(output));
 return 0;
}
