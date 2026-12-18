"""Independent conservative no-op IFC roundtrip gate for actual public Narayani source."""
import hashlib,json,math,pathlib,sys
import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.util.shape
root=pathlib.Path(sys.argv[1])
p0,p1=root/'actual-source.ifc',root/'actual-roundtrip.ifc'
assert hashlib.sha256(p0.read_bytes()).hexdigest()=='e643708a7ba9bb399f0d7adde46eefb7580214bf3d06c7ea7c06f6321af948d0'
a,b=ifcopenshell.open(str(p0)),ifcopenshell.open(str(p1))
assert a.schema==b.schema
def by_guid(m):
    items=m.by_type('IfcRoot')
    out={x.GlobalId:x for x in items}
    assert len(out)==len(items),'duplicate IFC root GUID'
    return out
def simple(v):
    if isinstance(v,ifcopenshell.entity_instance):
        if v.is_a('IfcRoot'): return (v.is_a(),v.GlobalId)
        return (v.is_a(),)
    if isinstance(v,(tuple,list)): return sorted((simple(x) for x in v),key=repr)
    return v
def relation(x):
    return {k:simple(v) for k,v in x.get_info().items() if k not in ('id','OwnerHistory')}
ra,rb=by_guid(a),by_guid(b)
assert ra.keys()==rb.keys(),{'lost':sorted(ra.keys()-rb.keys()),'added':sorted(rb.keys()-ra.keys())}
assert all(x.is_a()==rb[g].is_a() for g,x in ra.items()),'root class changed'
rels=[g for g,x in ra.items() if x.is_a('IfcRelationship')]
assert all(relation(ra[g])==relation(rb[g]) for g in rels),'IFC relationship or endpoint changed'
settings=ifcopenshell.geom.settings()
settings.set(settings.USE_WORLD_COORDS,True)
def geom(x):
    if not x.is_a('IfcProduct') or not x.Representation: return None
    shape=ifcopenshell.geom.create_shape(settings,x)
    verts=shape.geometry.verts
    assert verts and len(verts)%3==0 and all(math.isfinite(v) for v in verts)
    # Compare world coordinates to 0.001 mm, independent of mesh order.
    points=sorted(set(tuple(round(float(v),6) for v in verts[i:i+3]) for i in range(0,len(verts),3)))
    return points,abs(ifcopenshell.util.shape.get_volume(shape.geometry))
n=0
for g,x in ra.items():
    if not x.is_a('IfcProduct'):continue
    first,second=geom(x),geom(rb[g])
    assert (first is None)==(second is None),('missing geometry',g)
    if first is None:continue
    assert first[0]==second[0],('world geometry changed',g,x.is_a())
    assert math.isclose(first[1],second[1],abs_tol=1e-7,rel_tol=1e-7),('volume changed',g)
    n+=1
assert n>0
receipt={'scope':'actual Narayani conceptual IFC no-op trial; no authoring or construction approval','roots':len(ra),'relationships':len(rels),'represented_products':n,'root_classes_and_guids_equal':True,'relationship_endpoints_equal':True,'world_vertices_and_volume_equal':True,'passed':True}
(root/'actual-independent-oracle.json').write_text(json.dumps(receipt,indent=2)+'\n')
print('JP_ACTUAL_INDEPENDENT_ORACLE_PASS',json.dumps(receipt))
