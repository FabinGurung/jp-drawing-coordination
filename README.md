# JP Drawing Coordination

[Client drawing website](https://fabingurung.github.io/jp-drawing-coordination/) | [Projects](https://fabingurung.github.io/jp-drawing-coordination/projects/) | [Memory Wall](https://fabingurung.github.io/jp-drawing-coordination/memory-wall/) | [Guide](https://fabingurung.github.io/jp-drawing-coordination/guide/)

## Source authority and publication

Google Drive is the editable source authority: project Drawing Control Docs, Source Register Sheets, original files, project-specific programming Docs and shared engine Code Docs. The human-approved AI-mediated workflow reads those sources, performs calculations and generates reviewed derivatives. GitHub versions the executable and static publication derivatives; Actions validates and builds them; Pages presents the accepted drawings. Private Drive identifiers and credentials do not belong in public output. Unattended authenticated importing is optional and is not required to publish.

Every current and future project uses the same monochrome client interface. Missing or unverified geometry must remain explicitly pending. Client visualization does not confer survey, structural, municipal or construction approval.

## Domain ownership

This CAD repository owns the drawing engine and its AAD template, `governance/aad/aad-domain-template.v0.1.json`. A7 is the read-only federated catalogue for CAD tasks; its records are not modified as a side effect of drawing development. Specialist repositories retain their own domain authority.

## Engine capabilities

Three.js, shared AAD geometry and SVG rendering support the shared client workspace. web-ifc, IfcOpenShell, OpenCascade and ezdxf support the exchange and geometry workflows. BIMcraft has verified bounded IFC opening-width write-back and undo/redo on actual-model fixtures; general parametric editing and automatic joining are not accepted. The shared Python plan-clipping kernel handles rectangular members and column footprint subtraction; source-feature validation and deterministic rendering are review-only shared kernels. These are geometric references, not certified quantities.

## Build and review

```bash
npm ci
npm run dev
npm run build
python -m pip install -r backend/requirements.txt
python -m unittest discover -s backend/tests -v
```

Use staging QA before merging, then verify exact-commit Pages deployment and live readback. Historical engineering models and immutable editions remain subject to dependency-aware retention. Earlier documentation, obsolete release automation and retired page sources are preserved in controlled archives; the final client projection removes restricted provider links and unreferenced historical review snapshots without changing engineering geometry. Existing release tags are immutable.

The AAD30 bounded M01 software deployment is accepted at commit `cf0bb17080e949ca99a6277b0015e8fda51b34b2`. Project-specific engineering and historical-source exceptions remain restricted; the comprehensive M01 engineering seal is not granted. A separately versioned software pre-release is authorized by the owner; a tag or release is not claimed until GitHub confirms it.
