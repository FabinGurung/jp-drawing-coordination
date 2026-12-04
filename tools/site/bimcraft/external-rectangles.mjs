/* CAD-BIMCRAFT-ADAPTER — reusable guarded worker; no browser or automatic publication. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
const near=(a,b,t=1e-7)=>assert.ok(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,`${a} != ${b}`);
const ref=h=>{assert.ok(Number.isInteger(h?.value)&&h.value>0,'invalid IFC reference');return h.value;};
const val=h=>h?.value;
export function externalSnapshot(w,ids){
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

const normalize=x=>{const {id,profileId,solidId,...rest}=x;return {...rest,width:Math.round(rest.width*1e9)/1e9,...(x.void?{void:normalize(x.void)}:{})};};
const sorted=x=>x.map(normalize).sort((a,b)=>a.guid.localeCompare(b.guid));
function validate(r,source){
 const keys=['schema','sourceSha256','project','baseEdition','evidence','operation','targetGuid','hostGuid','voidGuid','oldWidthMm','newWidthMm'];
 assert.ok(r&&typeof r==='object'&&!Array.isArray(r));
 assert.deepEqual(Object.keys(r).sort(),keys.sort());
 assert.equal(r.schema,'jp.external-ifc-edit/1');assert.equal(r.operation,'resize-hosted-opening-center-fixed');
 assert.match(r.sourceSha256,/^[0-9a-f]{64}$/);assert.equal(sha(source),r.sourceSha256,'source hash mismatch');
 for(const k of ['project','baseEdition','evidence'])assert.ok(typeof r[k]==='string'&&r[k].trim().length&&r[k].length<=1024,k+' required');
 for(const k of ['targetGuid','hostGuid','voidGuid'])assert.match(r[k],/^[0-3][A-Za-z0-9_$]{21}$/);
 assert.equal(new Set([r.targetGuid,r.hostGuid,r.voidGuid]).size,3);
 for(const k of ['oldWidthMm','newWidthMm'])assert.ok(Number.isFinite(r[k])&&r[k]>0,k+' invalid');
 assert.notEqual(r.oldWidthMm,r.newWidthMm);
}
function projection(o,h){
 const [ux,uy]=h.d,dx=o.c[0]-h.c[0],dy=o.c[1]-h.c[1];
 near(ux*o.d[1]-uy*o.d[0],0);near(-uy*dx+ux*dy,0);
 return {x:ux*dx+uy*dy,z:o.c[2]-h.c[2]};
}
function guard(s,r){
 const t=s.openings.find(o=>o.guid===r.targetGuid),h=s.walls.find(o=>o.guid===r.hostGuid);
 assert.ok(t&&h&&t.hostGuid===h.guid&&t.void.guid===r.voidGuid,'host/fill identity mismatch');
 near(t.width,r.oldWidthMm/1000);
 const delta=(r.newWidthMm-r.oldWidthMm)/1000,next=t.width+delta,voidWidth=t.void.width+delta;
 assert.ok(next>0&&voidWidth>=next&&t.void.height>=t.height&&t.void.thickness+1e-7>=h.thickness);
 const a=projection(t,h),b=projection(t.void,h);near(a.x,b.x);
 for(const [o,width,p] of [[t,next,a],[t.void,voidWidth,b]]){
  assert.ok(Math.abs(p.x)+width/2<=h.width/2+1e-7,'host length exceeded');
  assert.ok(p.z>=-1e-7&&p.z+o.height<=h.height+1e-7,'host height exceeded');
 }
 for(const o of s.openings.filter(x=>x.hostGuid===h.guid&&x.guid!==t.guid)){
  const p=projection(o.void,h),z=Math.min(b.z+t.void.height,p.z+o.void.height)-Math.max(b.z,p.z);
  for(const width of [t.void.width,voidWidth]){
   const x=Math.min(b.x+width/2,p.x+o.void.width/2)-Math.max(b.x-width/2,p.x-o.void.width/2);
   assert.ok(x<=1e-7||z<=1e-7,'overlapping voids refused');
  }
 }
 assert.equal(s.profileUse.get(t.profileId),1);assert.equal(s.profileUse.get(t.void.profileId),1);
 return {t,h,delta,next,voidWidth};
}
export async function runReviewedExternalEdit({source,request,loadEditor,makeWriter,ids}){
 const input=Buffer.from(source);validate(request,input);const r=Object.freeze({...request});
 const ed=await loadEditor(input),snapshot=e=>externalSnapshot(makeWriter(e),ids),before=snapshot(ed),g=guard(before,r);
 const verify=(e,delta)=>{
  const s=snapshot(e);assert.deepEqual([...s.levels].sort(),[...before.levels].sort());assert.deepEqual(sorted(s.walls),sorted(before.walls));
  const expected=before.openings.map(o=>o.guid===r.targetGuid?{...o,width:o.width+delta,void:{...o.void,width:o.void.width+delta}}:o);
  assert.deepEqual(sorted(s.openings),sorted(expected));
 };
 const mutate=e=>makeWriter(e).run(j=>{
  const {t,next,voidWidth}=guard(externalSnapshot(j,ids),r);
  for(const [id,width] of [[t.profileId,next],[t.void.profileId,voidWidth]]){const p=j.touch(id);p.XDim=j.T('IFCPOSITIVELENGTHMEASURE',width);j.write(p);}
  const l=j.touch(t.id);l.OverallWidth=j.T('IFCPOSITIVELENGTHMEASURE',next);j.write(l);return {id:t.id,ids:[t.id]};
 });
 ed.modelChange(mutate,{label:'Reviewed external IFC opening resize'});verify(ed,g.delta);
 const edited=ed.save();verify(await loadEditor(edited),g.delta);
 ed.undo();verify(ed,0);const undone=ed.save();verify(await loadEditor(undone),0);
 ed.redo();verify(ed,g.delta);const redone=ed.save();verify(await loadEditor(redone),g.delta);
 assert.equal(sha(edited),sha(redone));assert.equal(sha(input),r.sourceSha256);
 return {edited,undone,redone,receipt:{schema:'jp.external-ifc-edit-receipt/1',status:'CANDIDATE_REQUIRES_INDEPENDENT_ORACLE_AND_REVIEW',request:r,sourceSha:r.sourceSha256,editSha:sha(edited),undoSha:sha(undone),redoSha:sha(redone),storeys:before.levels.length,walls:before.walls.length,hostedOpenings:before.openings.length,expectedHostVolumeDeltaM3:g.delta*g.t.void.height*g.h.thickness}};
}
