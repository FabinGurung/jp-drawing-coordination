"""Independent IFC geometry oracle for the synthetic JP/BIMcraft adapter only."""
import json, pathlib, sys, math
import ifcopenshell
import ifcopenshell.geom
import ifcopenshell.util.shape

root = pathlib.Path(sys.argv[1])
receipt = json.loads((root / 'bimcraft-jp-receipt.json').read_text())
before = ifcopenshell.open(str(root / 'jp-synthetic.ifc'))
after = ifcopenshell.open(str(root / 'jp-window-widened.ifc'))
moved = ifcopenshell.open(str(root / 'jp-connected-node.ifc'))
wall_id = receipt['wallIds']['WALL-GF-003']
win_id = receipt['openingIds']['OPEN-GF-WINDOW-001']
settings = ifcopenshell.geom.settings()
def wall_volume(model):
    wall = model.by_guid(wall_id)
    shape = ifcopenshell.geom.create_shape(settings, wall)
    return abs(ifcopenshell.util.shape.get_volume(shape.geometry))
def host_check(model):
    wall, win = model.by_guid(wall_id), model.by_guid(win_id)
    assert any(fill.RelatedBuildingElement.GlobalId == win.GlobalId
               for rel in wall.HasOpenings
               for fill in rel.RelatedOpeningElement.HasFillings)
for model in (before, after, moved):
    host_check(model)
    for guid in receipt['wallIds'].values():
        assert model.by_guid(guid).is_a('IfcWall')
    for guid in receipt['openingIds'].values():
        assert model.by_guid(guid).is_a() in ('IfcDoor','IfcWindow')
v0, v1 = wall_volume(before), wall_volume(after)
delta = v0 - v1
expected = .1 * 1.2 * .23  # fixed joined wall, only window width increases by 100mm
assert math.isclose(delta, expected, abs_tol=1e-4, rel_tol=1e-3), (v0,v1,delta,expected)
result = {'scope':'synthetic fixture; fixed joined wall window-volume delta, host identities and connected IFC reopen',
          'before_m3':v0,'after_m3':v1,'delta_m3':delta,'expected_delta_m3':expected,'passed':True}
(root/'jp-independent-ifc-oracle.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result))
