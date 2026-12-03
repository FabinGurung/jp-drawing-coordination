"""Independent geometry acceptance for reviewed external IFC width edits; never grants engineering approval."""
import hashlib,json,math,pathlib,sys
import ifcopenshell,ifcopenshell.geom,ifcopenshell.util.shape,ifcopenshell.util.placement,ifcopenshell.util.unit
root=pathlib.Path(sys.argv[1]);r=json.loads((root/'receipt.json').read_text());q=r['request'];T,H,V=(q[k] for k in ('targetGuid','hostGuid','voidGuid'))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
src=root/'actual-source.ifc';assert sha(src)==q['sourceSha256']==r['sourceSha']
a=ifcopenshell.open(str(src));assert ifcopenshell.util.unit.calculate_unit_scale(a)==1.0
def roots(m):
    rows=m.by_type('IfcRoot');d={x.GlobalId:x for x in rows};assert len(rows)==len(d);return d
def simple(v):
    if isinstance(v,ifcopenshell.entity_instance):return (v.is_a(),v.GlobalId) if v.is_a('IfcRoot') else (v.is_a(),)
    if isinstance(v,(list,tuple)):return sorted((simple(x) for x in v),key=repr)
    return v
def rel(x):return {k:simple(v) for k,v in x.get_info().items() if k not in ('id','OwnerHistory')}
ra=roots(a);assert ra[T].is_a() in ('IfcWindow','IfcDoor') and ra[H].is_a('IfcWall') and ra[V].is_a('IfcOpeningElement')
assert any(x.RelatingBuildingElement.GlobalId==H and x.RelatedOpeningElement.GlobalId==V for x in a.by_type('IfcRelVoidsElement'))
assert any(x.RelatingOpeningElement.GlobalId==V and x.RelatedBuildingElement.GlobalId==T for x in a.by_type('IfcRelFillsElement'))
settings=ifcopenshell.geom.settings();settings.set(settings.USE_WORLD_COORDS,True)
def geom(x):
    if not x.is_a('IfcProduct') or not x.Representation:return None
    shape=ifcopenshell.geom.create_shape(settings,x);v=shape.geometry.verts
    assert v and len(v)%3==0 and all(math.isfinite(k) for k in v)
    return sorted(set(tuple(round(float(k),6) for k in v[i:i+3]) for i in range(0,len(v),3))),abs(ifcopenshell.util.shape.get_volume(shape.geometry))
def near(x,y,tol=2e-6):assert math.isclose(x,y,abs_tol=tol,rel_tol=0),(x,y)
def basis(x):return ifcopenshell.util.placement.get_local_placement(x.ObjectPlacement)
def bounds(g,m,k):
    v=[sum((p[j]-m[j,3])*m[j,k] for j in range(3)) for p in g[0]];return min(v),max(v)
def span(g,m,k):lo,hi=bounds(g,m,k);return hi-lo
def same(x,y):
    assert (x is None)==(y is None)
    if x is not None:assert x[0]==y[0];near(x[1],y[1],1e-7)
ga={k:geom(x) for k,x in ra.items() if x.is_a('IfcProduct')}
mt,mv,mh=(basis(ra[k]) for k in (T,V,H));old=q['oldWidthMm']/1000;new=q['newWidthMm']/1000;delta=new-old
near(float(ra[T].OverallWidth),old);near(span(ga[T],mt,0),old)
vh=span(ga[V],mv,2);ht=span(ga[H],mh,1);near(r['expectedHostVolumeDeltaM3'],delta*vh*ht)
result={}
for file,digest,d in [('actual-edited.ifc','editSha',delta),('actual-undone.ifc','undoSha',0),('actual-redone.ifc','redoSha',delta)]:
    p=root/file;assert sha(p)==r[digest]
    b=ifcopenshell.open(str(p));rb=roots(b);assert a.schema==b.schema and ra.keys()==rb.keys()
    assert all(x.is_a()==rb[k].is_a() for k,x in ra.items())
    assert all(rel(x)==rel(rb[k]) for k,x in ra.items() if x.is_a('IfcRelationship'))
    gb={k:geom(rb[k]) for k in ga}
    for k in ga:
        if d==0 or k not in (T,H,V):same(ga[k],gb[k])
    for k,m in [(T,mt),(V,mv),(H,mh)]:
        bm=basis(rb[k]);assert all(abs(m[i,j]-bm[i,j])<1e-8 for i in range(4) for j in range(4))
    near(float(rb[T].OverallWidth),old+d);near(float(rb[T].OverallHeight),float(ra[T].OverallHeight))
    for k,m in [(T,mt),(V,mv)]:
        lo,hi=bounds(ga[k],m,0);lo2,hi2=bounds(gb[k],m,0);near(lo2,lo-d/2);near(hi2,hi+d/2)
        for axis in (1,2):
            for x,y in zip(bounds(ga[k],m,axis),bounds(gb[k],m,axis)):near(x,y)
    near(ga[H][1]-gb[H][1],d*vh*ht)
    result[file]={'sha256':sha(p),'root_and_relation_identity':True,'unrelated_geometry_unchanged':True,'host_volume_delta_m3':ga[H][1]-gb[H][1]}
assert r['editSha']==r['redoSha']
(root/'independent-oracle.json').write_text(json.dumps({'passed':True,'scope':'geometry only, review required','results':result},indent=2)+'\n')
print('JP_REUSABLE_EXTERNAL_IFC_ORACLE_PASS',json.dumps(result))
