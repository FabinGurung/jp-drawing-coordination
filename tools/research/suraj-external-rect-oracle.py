"""Independent fail-closed oracle for one trial widening on an actual conceptual IFC copy."""
import hashlib,json,math,pathlib,sys
import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.util.shape
root=pathlib.Path(sys.argv[1])
source=root/'actual-source.ifc'
assert hashlib.sha256(source.read_bytes()).hexdigest()=='2eb943157a07abcb971085ee2604af1403e7861f3cc760dee3cff21f981097ed'
TARGET='1Og$ojXY$ClcUrvCnDBXPI'
HOST='2_FhtNUYaQ$QUIjEQbv06M'
VOID='3FlRKdDC1u16adtcwjrAgk'
def roots(m):
    items=m.by_type('IfcRoot')
    result={x.GlobalId:x for x in items}
    assert len(result)==len(items),'duplicate root GUID'
    return result
def simple(v):
    if isinstance(v,ifcopenshell.entity_instance):
        return (v.is_a(),v.GlobalId) if v.is_a('IfcRoot') else (v.is_a(),)
    if isinstance(v,(tuple,list)): return sorted((simple(x) for x in v),key=repr)
    return v
def rel(x):
    return {k:simple(v) for k,v in x.get_info().items() if k not in ('id','OwnerHistory')}
settings=ifcopenshell.geom.settings()
settings.set(settings.USE_WORLD_COORDS,True)
def geom(x):
    if not x.is_a('IfcProduct') or not x.Representation:return None
    shape=ifcopenshell.geom.create_shape(settings,x)
    v=shape.geometry.verts
    assert v and len(v)%3==0 and all(math.isfinite(a) for a in v)
    points=sorted(set(tuple(round(float(a),6) for a in v[i:i+3]) for i in range(0,len(v),3)))
    return points,abs(ifcopenshell.util.shape.get_volume(shape.geometry))
def near(a,b,tol=1e-6):
    assert math.isclose(a,b,abs_tol=tol,rel_tol=0),(a,b)
def bounds(g,axis):
    v=[p[axis] for p in g[0]]
    return min(v),max(v)
def width(g):
    lo,hi=bounds(g,0);return hi-lo
def same(a,b):
    assert (a is None)==(b is None),'representation changed'
    if a is not None:
        assert a[0]==b[0],'world geometry changed'
        near(a[1],b[1],1e-7)
baseline=ifcopenshell.open(str(source)); ra=roots(baseline)
assert len(ra)==146
assert ra[TARGET].is_a('IfcWindow') and ra[HOST].is_a('IfcWall') and ra[VOID].is_a('IfcOpeningElement')
assert any(x.RelatingBuildingElement.GlobalId==HOST and x.RelatedOpeningElement.GlobalId==VOID for x in baseline.by_type('IfcRelVoidsElement'))
assert any(x.RelatingOpeningElement.GlobalId==VOID and x.RelatedBuildingElement.GlobalId==TARGET for x in baseline.by_type('IfcRelFillsElement'))
ga={g:geom(x) for g,x in ra.items() if x.is_a('IfcProduct')}
assert sum(v is not None for v in ga.values())==124
near(float(ra[TARGET].OverallWidth),1.829);near(width(ga[TARGET]),1.829);near(width(ga[VOID]),1.844)
receipt={}
for name,delta in [('actual-edited.ifc',.1),('actual-undone.ifc',0),('actual-redone.ifc',.1)]:
    m=ifcopenshell.open(str(root/name)); rb=roots(m)
    assert baseline.schema==m.schema
    assert ra.keys()==rb.keys(),('root identity changed',name,sorted(ra.keys()-rb.keys()),sorted(rb.keys()-ra.keys()))
    assert all(x.is_a()==rb[g].is_a() for g,x in ra.items())
    assert all(rel(x)==rel(rb[g]) for g,x in ra.items() if x.is_a('IfcRelationship')),'relationship identity or endpoint changed'
    gb={g:geom(rb[g]) for g in ga}
    for g in ga:
        if delta==0 or g not in (TARGET,HOST,VOID):
            try:same(ga[g],gb[g])
            except AssertionError as e:raise AssertionError((name,g,str(e))) from e
    near(float(rb[TARGET].OverallWidth),1.829+delta)
    near(float(rb[TARGET].OverallHeight),1.37)
    near(width(gb[TARGET]),1.829+delta)
    near(width(gb[VOID]),1.844+delta)
    for g in (TARGET,VOID):
        for axis in (1,2):
            for a,b in zip(bounds(ga[g],axis),bounds(gb[g],axis)):near(a,b)
    # The original void has height 1.385 m and crosses the original 0.23 m wall.
    # Changing its width by 0.1 m should remove 0.031855 m³ of wall, not change anything else.
    near(ga[HOST][1]-gb[HOST][1],delta*1.385*.23,1e-6)
    receipt[name]={'sha256':hashlib.sha256((root/name).read_bytes()).hexdigest(),'unchanged_other_products':True,'root_and_relation_identity':True,'host_volume_delta_m3':ga[HOST][1]-gb[HOST][1],'window_width_m':float(rb[TARGET].OverallWidth)}
(root/'actual-edit-independent-oracle.json').write_text(json.dumps({'scope':'trial on disposable conceptual IFC copy only','passed':True,'results':receipt},indent=2)+'\n')
print('JP_ACTUAL_INDEPENDENT_EDIT_ORACLE_PASS',json.dumps(receipt))
