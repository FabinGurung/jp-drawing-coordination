# Memory Palace source and projection

The private native Google Doc titled **Memory Palace — jp-drawing-coordination — LIVE V000001** lives in the existing CAD owning Drive folder. This is the editable reference for the registered Memory Palace text and publication-input blocks only. Existing individual project Drawing Control Docs, source registers, engineering records, model sources, immutable design editions and release gates keep their existing authority and IDs.

The preserved source blocks were read back exactly from native Google Docs and reconstructed to 16/16 original Git blobs. The public repository contains reviewed generated projection files and executable import/validation code, not the private Doc URL or any new access grant.

Authorized transfer:

1. Read the existing native document, reconcile its revision and archive where required by CAD document control.
2. Export it as private UTF-8 text and review the public-safe blocks; never commit the export.
3. Run `python scripts/memory_palace_projection.py checksum /private/export.txt` and then `python scripts/memory_palace_projection.py import /private/export.txt --approved-sha256 HASH`.
4. Run `python scripts/memory_palace_projection.py verify` and all applicable CAD owner smoke tests; inspect the diff and use the normal staged PR, exact commit, and served Pages verification.
5. The projection remains at the last reviewed revision if access or review is unavailable. No automatic credentialed Google read is claimed.

The source mapping and exact content fingerprints are in `docs/MEMORY_PALACE_PROJECTION.json`. This change does not admit engineering geometry or results.
