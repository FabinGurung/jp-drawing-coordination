"""Retire explicitly archived internal HTML pages from the published artifact only.
Original HTML is preserved in Git and the verified Drive archive R000001.
Do not remove drawings, geometry assets, approval boundaries or model dependencies.
"""
from pathlib import Path
import argparse
import runpy
SLUGS = ("narayani-parajuli","ashok-adhikari","harisharan-adhikari","14-amrit-hardware-1","js-buddha-jewelers","basanti-poudel-baral","example-empty")
ROUTES = {p: "projects/index.html" for p in ("memory-wall/level-1/index.html","memory-wall/pages/index.html","releases/index.html","knowledge-centre/index.html","source/index.html")}
ROUTES.update({f"projects/{s}/memory-wall/index.html": f"projects/{s}/index.html" for s in SLUGS})
ROUTES.update({f"projects/{s}/record.html": f"projects/{s}/index.html" for s in ("narayani-parajuli","ashok-adhikari","basanti-poudel-baral")})
# The exact research, starter and template source is preserved in Drive.
ROUTES.update({p:"projects/index.html" for p in ("research/index.html","research/open-architecture-engine-v0.1/index.html","research/open-architecture-engine-v0.2/index.html","research/open-architecture-engine/index.html","research/open-architecture-engine/v0.2/index.html","templates/project-workspace/index.html","templates/project-workspace/control-tower/index.html","projects/example-empty/index.html")})
ARCHIVED_RESEARCH_ASSETS = tuple("research/open-architecture-engine-v0.2/"+p for p in ("dimensions.json","manifest.json","model.gltf","plan.dxf","plan.svg","rooms.json"))
def retire(root):
    for src,dest in ROUTES.items():
        if not (root/src).is_file() or not (root/dest).is_file():
            raise SystemExit(f"Missing expected archive route or canonical destination: {src} -> {dest}")
    for src,dest in ROUTES.items():
        p=root/src
        p.unlink()
        assert not p.exists()
    for asset in ARCHIVED_RESEARCH_ASSETS:
        p=root/asset
        if not p.is_file(): raise SystemExit(f"Missing archived research asset: {asset}")
        p.unlink()
    (root/"memory-wall/index.html").write_text(Path("governance/aad/client-memory-wall.html").read_text(encoding="utf-8"),encoding="utf-8")
    assert not (root/"projects/ramachandra-devkota").exists(), "Retired route must not exist"
    hygiene=runpy.run_path(str(Path(__file__).with_name("client-release-hygiene.py")))["project"](root)
    print("CAD_CLIENT_RELEASE_HYGIENE_PASS",hygiene)
    print(f"CAD_CLIENT_ARCHIVE_REMOVAL_PASS {len(ROUTES)} archived HTML routes removed; geometry unchanged")
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("root",type=Path);retire(p.parse_args().root)
