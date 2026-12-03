// Project-bound acceptance fixture of existing R000003 research adapter; source identity and dimensions only changed. Not a new engine.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const SOURCE='2eb943157a07abcb971085ee2604af1403e7861f3cc760dee3cff21f981097ed';
const TARGET='1Og$ojXY$ClcUrvCnDBXPI',HOST='2_FhtNUYaQ$QUIjEQbv06M',VOID='3FlRKdDC1u16adtcwjrAgk';
const sha=b=>createHash('sha256').update(b).digest('hex');
const near=(a,b,t=1e-7)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,`${a} != ${b}`);
const ref=h=>{assert.ok(Number.isInteger(h?.value)&&h.value>0,'invalid IFC reference');return h.value;};
const val=h=>h?.value;
function externalSnapshot(w,ids){
 assert.equal(w.unitMm,1000,'metre-based source required');
 const get=id=>{const l=w.api.GetLine(w.mid,id,false);assert.ok(l,'missing line '+id);return l;};
 const list=cls=>ids(w.api,w.mid,cls).map(get);
 const cls=(line,name)=>assert.equal(line.type,w.api.GetTypeCodeFromName(name),'unsupported representation: '+name);
 const num=(h)=>{const n=Number(val(h));assert.ok(Number.isFinite(n));return n;};
 const single=a=>{assert.equal(a.length,1);return a[0];};
 const owner=new Map();
 for(const r of list('IFCRELCONTAINEDINSPATIALSTRUCTURE'))for(const h of r.RelatedElements){assert.ok(!owner.has(ref(h)));owner.set(ref(h),ref(r.RelatingStructure));}
 const storeys=list('IFCBUILDINGSTOREY');
 const stores=new Map(storeys.map(l=>[l.expressID,l]));
 const rect=(l,storey)=>{
   const rep=get(ref(l.Representation));cls(rep,'IFCPRODUCTDEFINITIONSHAPE');
   const body=get(ref(single(rep.Representations)));cls(body,'IFCSHAPEREPRESENTATION');assert.equal(val(body.RepresentationIdentifier),'Body');assert.equal(val(body.RepresentationType),'SweptSolid');
   const solid=get(ref(single(body.Items)));cls(solid,'IFCEXTRUDEDAREASOLID');
   const profile=get(ref(solid.SweptArea));cls(profile,'IFCRECTANGLEPROFILEDEF');
   const profilePosition=get(ref(profile.Position));cls(profilePosition,'IFCAXIS2PLACEMENT2D');
   const point=get(ref(profilePosition.Location));assert.deepEqual(point.Coordinates.map(num),[0,0]);
   const pdir=get(ref(profilePosition.RefDirection));assert.deepEqual(pdir.DirectionRatios.map(num),[1,0]);
   const spos=get(ref(solid.Position));cls(spos,'IFCAXIS2PLACEMENT3D');
   assert.deepEqual(get(ref(spos.Location)).Coordinates.map(num),[0,0,0]);
   assert.deepEqual(get(ref(spos.Axis)).DirectionRatios.map(num),[0,0,1]);
   assert.deepEqual(get(ref(spos.RefDirection)).DirectionRatios.map(num),[1,0,0]);
   assert.deepEqual(get(ref(solid.ExtrudedDirection)).DirectionRatios.map(num),[0,0,1]);
   const placement=get(ref(l.ObjectPlacement));cls(placement,'IFCLOCALPLACEMENT');
   assert.ok(stores.has(storey),'not in a supported storey');
   assert.equal(ref(placement.PlacementRelTo),ref(stores.get(storey).ObjectPlacement),'non-direct placement not admitted');
   const axis=get(ref(placement.RelativePlacement));cls(axis,'IFCAXIS2PLACEMENT3D');
   const c=get(ref(axis.Location)).Coordinates.map(num),d=get(ref(axis.RefDirection)).DirectionRatios.map(num);
   assert.deepEqual(get(ref(axis.Axis)).DirectionRatios.map(num),[0,0,1]);
   near(d[2],0);near(Math.hypot(d[0],d[1]),1,1e-5);
   const width=num(profile.XDim),thickness=num(profile.YDim),height=num(solid.Depth);
   assert.ok(width>0&&thickness>0&&height>0);
   return {id:l.expressID,guid:val(l.GlobalId),storey,profileId:profile.expressID,solidId:solid.expressID,c,d,width,thickness,height};
 };
 const walls=list('IFCWALL').map(l=>rect(l,owner.get(l.expressID)));
 const wb=new Map(walls.map(x=>[x.id,x]));
 const voids=list('IFCRELVOIDSELEMENT'),fills=list('IFCRELFILLSELEMENT');
 const hostByVoid=new Map(),voidByFill=new Map();
 for(const r of voids){const v=ref(r.RelatedOpeningElement),h=ref(r.RelatingBuildingElement);assert.ok(!hostByVoid.has(v)&&wb.has(h));hostByVoid.set(v,h);}
 for(const r of fills){const f=ref(r.RelatedBuildingElement),v=ref(r.RelatingOpeningElement);assert.ok(!voidByFill.has(f)&&hostByVoid.has(v));voidByFill.set(f,v);}
 const openings=[...list('IFCWINDOW'),...list('IFCDOOR')].map(l=>{
   const x=rect(l,owner.get(l.expressID)),vid=voidByFill.get(x.id),host=wb.get(hostByVoid.get(vid));assert.ok(host&&host.storey===x.storey);
   const opening=get(vid);cls(opening,'IFCOPENINGELEMENT');const v=rect(opening,x.storey);
   near(num(l.OverallWidth),x.width);near(num(l.OverallHeight),x.height);
   return {...x,hostGuid:host.guid,void:v};
 });
 assert.equal(openings.length,voids.length);assert.equal(openings.length,fills.length);
 assert.equal(new Set(openings.map(o=>o.void.id)).size,openings.length);
 // A profile shared by any extrusion cannot be edited in place.
 const profileUse=new Map();for(const l of list('IFCEXTRUDEDAREASOLID')){const id=ref(l.SweptArea);profileUse.set(id,(profileUse.get(id)||0)+1);}
 return {levels:storeys.map(x=>val(x.GlobalId)),walls,openings,profileUse};
}
export async function jpActualEditMode({APP,WebIFC,IfcModel,quiet}){
 const source=fs.readFileSync(process.env.JP_ACTUAL_IFC),out=process.env.JP_EVIDENCE;
 assert.equal(sha(source),SOURCE);
 const {IfcEditor}=await import(path.join(APP,'ifc-edit.js'));
 const {ModelWriter}=await import(path.join(APP,'model-write.js'));
 const {ids}=await import(path.join(APP,'ifc-util.js'));
 const load=async b=>{const e=await quiet(IfcModel.create)(WebIFC,null);await quiet(v=>e.load(v))(new Uint8Array(b));return new IfcEditor(WebIFC,e);};
 const writer=e=>new ModelWriter(e.W,e.api,e.mid);
 const snapshot=e=>externalSnapshot(writer(e),ids);
 const ed=await load(source),before=snapshot(ed);
 assert.equal(before.levels.length,3);assert.equal(before.walls.length,34);assert.equal(before.openings.length,5);
 fs.writeFileSync(path.join(out,'external-admission.json'),JSON.stringify({scope:'rectangular extrusion geometry only; no inferred approval',levels:before.levels,walls:before.walls,openings:before.openings},null,2));
 const t=before.openings.find(x=>x.guid===TARGET),h=before.walls.find(x=>x.guid===HOST);
 assert.ok(t&&h&&t.hostGuid===HOST&&t.void.guid===VOID);
 near(t.width,1.829);near(t.height,1.37);near(t.void.width,1.844);near(h.thickness,.23);
 const fit=(o,w,delta)=>{
   const u=w.d,dx=o.c[0]-w.c[0],dy=o.c[1]-w.c[1];
   near(u[0]*o.d[1]-u[1]*o.d[0],0);near(-u[1]*dx+u[0]*dy,0);
   assert.ok(Math.abs(u[0]*dx+u[1]*dy)+(o.width+delta)/2<=w.width/2+1e-7);
   assert.ok(o.c[2]>=w.c[2]-1e-7&&o.c[2]+o.height<=w.c[2]+w.height+1e-7);
 };
 fit(t,h,.1);fit(t.void,h,.1);
 const mutate=e=>{
   const w=writer(e);return w.run(j=>{
     const s=externalSnapshot(j,ids),o=s.openings.find(x=>x.guid===TARGET);assert.ok(o&&o.hostGuid===HOST&&o.void.guid===VOID);
     near(o.width,1.829);near(o.void.width,1.844);
     assert.equal(s.profileUse.get(o.profileId),1);assert.equal(s.profileUse.get(o.void.profileId),1);
     for(const [id,width] of [[o.profileId,1.929],[o.void.profileId,1.944]]){
       const p=j.touch(id);p.XDim=j.T('IFCPOSITIVELENGTHMEASURE',width);j.write(p);
     }
     const line=j.touch(o.id);line.OverallWidth=j.T('IFCPOSITIVELENGTHMEASURE',1.929);j.write(line);
     return {id:o.id,ids:[o.id]};
   });
 };
 const normalize=x=>{const {id,profileId,solidId,...rest}=x;return {...rest,width:Math.round(rest.width*1e9)/1e9, ...(x.void?{void:normalize(x.void)}:{})};};
 const verify=(e,delta)=>{
   const s=snapshot(e);assert.deepEqual(s.levels,before.levels);
   assert.deepEqual(s.walls.map(normalize),before.walls.map(normalize));
   const expected=before.openings.map(o=>o.guid===TARGET?{...o,width:o.width+delta,void:{...o.void,width:o.void.width+delta}}:o);
   assert.deepEqual(s.openings.map(normalize),expected.map(normalize));
 };
 ed.modelChange(mutate,{label:'JP external rectangle trial width'});verify(ed,.1);
 const changed=ed.save();verify(await load(changed),.1);fs.writeFileSync(path.join(out,'actual-edited.ifc'),changed);
 ed.undo();verify(ed,0);const undone=ed.save();verify(await load(undone),0);fs.writeFileSync(path.join(out,'actual-undone.ifc'),undone);
 ed.redo();verify(ed,.1);const redone=ed.save();verify(await load(redone),.1);fs.writeFileSync(path.join(out,'actual-redone.ifc'),redone);
 assert.equal(sha(source),SOURCE);
 fs.writeFileSync(path.join(out,'external-native-receipt.json'),JSON.stringify({scope:'BIMcraft journaled external rectangular IFC trial, not built-in parametric editor or approved design',walls:34,hostedOpenings:5,storeys:3,centerFixed:true,sourceSha:SOURCE,editSha:sha(changed),undoSha:sha(undone),redoSha:sha(redone)},null,2));
 console.log('JP_EXTERNAL_RECT_EDIT_UNDO_REDO_REOPEN_PASS');
 return 0;
}
