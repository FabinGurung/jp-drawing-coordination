# JP Drawing Coordination

[Client drawing website](https://fabingurung.github.io/jp-drawing-coordination/) | [Projects](https://fabingurung.github.io/jp-drawing-coordination/projects/) | [Memory Wall](https://fabingurung.github.io/jp-drawing-coordination/memory-wall/) | [Guide](https://fabingurung.github.io/jp-drawing-coordination/guide/)

## Source authority and publication

Google Drive is the editable source authority: project Drawing Control Docs, Source Register Sheets, original files, project-specific programming Docs and shared engine Code Docs. The human-approved AI-mediated workflow reads those sources, performs calculations and generates reviewed derivatives. GitHub versions the executable and static publication derivatives; Actions validates and builds them; Pages presents the accepted drawings. Private Drive identifiers and credentials do not belong in public output. Unattended authenticated importing is optional and is not required to publish.

Every current and future project uses the same monochrome client interface. Missing or unverified geometry must remain explicitly pending. Client visualization does not confer survey, structural, municipal or construction approval.

## Engine capabilities

Three.js, shared AAD geometry and SVG rendering support the shared client workspace. web-ifc, IfcOpenShell, OpenCascade and ezdxf support the exchange and geometry workflows. BIMcraft has verified isolated native write-back, connected-node movement, undo/redo, IFC reopening and independent opening-volume verification on a synthetic fixture. Production integration is not yet accepted.

## Build and review

```bash
npm ci
npm run dev
npm run build
python -m pip install -r backend/requirements.txt
python -m unittest discover -s backend/tests -v
```

Use staging QA before merging, then verify exact-commit Pages deployment and live readback. Historical engineering models and immutable editions remain subject to dependency-aware retention. Earlier documentation, obsolete release automation and retired page sources are preserved in controlled archives; existing release tags are immutable.

M01 remains open. No new milestone tag or release is authorized until the remaining acceptance gates are reviewed with the owner.
