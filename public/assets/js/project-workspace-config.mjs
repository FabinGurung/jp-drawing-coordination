// Shared navigation contract. Design editions, source revisions and work phases
// are separate concepts. No private records or engineering dimensions live here.
const level=(id,name,note='')=>({id,name,note});
const archive={title:'Earlier interface record',href:'record.html',note:'Retained navigation, explanations and source links. Interface history is not a new design edition.'};
export const PROJECTS={
  "anita-karki":{
  "name": "Anita Karki Residence",
  "clientTheme": "monochrome",
  "company": "Pokhara · Concept design",
  "status": "R000002 · Ten alternatives · Architectural review only",
  "workspaceEngineVersion": "1.4.0",
  "defaultLevel": "gf",
  "editions": [
    {
      "id": "a01-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": "a01-r000001",
      "sourceRef": "data/projects/anita-karki/a01-r000002.json",
      "manifest": "data/projects/anita-karki/a01-r000002.json",
      "name": "A01 - Balanced family",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a01-r000002.pdf"
    },
    {
      "id": "a02-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": "a02-r000001",
      "sourceRef": "data/projects/anita-karki/a02-r000002.json",
      "manifest": "data/projects/anita-karki/a02-r000002.json",
      "name": "A02 - NE living and privacy",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a02-r000002.pdf"
    },
    {
      "id": "a03-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": "a03-r000001",
      "sourceRef": "data/projects/anita-karki/a03-r000002.json",
      "manifest": "data/projects/anita-karki/a03-r000002.json",
      "name": "A03 - Open-plan family",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a03-r000002.pdf"
    },
    {
      "id": "a04-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": "a04-r000001",
      "sourceRef": "data/projects/anita-karki/a04-r000002.json",
      "manifest": "data/projects/anita-karki/a04-r000002.json",
      "name": "A04 - Independent rental floor",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a04-r000002.pdf"
    },
    {
      "id": "a05-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": "a05-r000001",
      "sourceRef": "data/projects/anita-karki/a05-r000002.json",
      "manifest": "data/projects/anita-karki/a05-r000002.json",
      "name": "A05 - Elders and extended family",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a05-r000002.pdf"
    },
    {
      "id": "a06-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a06-r000002.json",
      "manifest": "data/projects/anita-karki/a06-r000002.json",
      "name": "A06 - Large kitchen and dining",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a06-r000002.pdf"
    },
    {
      "id": "a07-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a07-r000002.json",
      "manifest": "data/projects/anita-karki/a07-r000002.json",
      "name": "A07 - Four-bedroom family",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a07-r000002.pdf"
    },
    {
      "id": "a08-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a08-r000002.json",
      "manifest": "data/projects/anita-karki/a08-r000002.json",
      "name": "A08 - Larger central light court",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a08-r000002.pdf"
    },
    {
      "id": "a09-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a09-r000002.json",
      "manifest": "data/projects/anita-karki/a09-r000002.json",
      "name": "A09 - Two independent households",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a09-r000002.pdf"
    },
    {
      "id": "a10-r000002",
      "kind": "design-option",
      "lifecycle": "RELEASED_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a10-r000002.json",
      "manifest": "data/projects/anita-karki/a10-r000002.json",
      "name": "A10 - Work from home and guest suite",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a10-r000002.pdf"
    },
    {
      "id": "a01-r000001",
      "kind": "design-option",
      "lifecycle": "FROZEN_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a01-r000001.json",
      "manifest": "data/projects/anita-karki/a01-r000001.json",
      "name": "A01 - Balanced family (R000001 archive)",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a01-r000001.pdf"
    },
    {
      "id": "a02-r000001",
      "kind": "design-option",
      "lifecycle": "FROZEN_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a02-r000001.json",
      "manifest": "data/projects/anita-karki/a02-r000001.json",
      "name": "A02 - NE living and privacy (R000001 archive)",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a02-r000001.pdf"
    },
    {
      "id": "a03-r000001",
      "kind": "design-option",
      "lifecycle": "FROZEN_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a03-r000001.json",
      "manifest": "data/projects/anita-karki/a03-r000001.json",
      "name": "A03 - Open-plan family (R000001 archive)",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a03-r000001.pdf"
    },
    {
      "id": "a04-r000001",
      "kind": "design-option",
      "lifecycle": "FROZEN_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a04-r000001.json",
      "manifest": "data/projects/anita-karki/a04-r000001.json",
      "name": "A04 - Independent rental floor (R000001 archive)",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a04-r000001.pdf"
    },
    {
      "id": "a05-r000001",
      "kind": "design-option",
      "lifecycle": "FROZEN_REVIEW",
      "snapshotPolicy": "PROJECT_CONTROLLED_SOURCE",
      "predecessorId": null,
      "sourceRef": "data/projects/anita-karki/a05-r000001.json",
      "manifest": "data/projects/anita-karki/a05-r000001.json",
      "name": "A05 - Elders and extended family (R000001 archive)",
      "basis": "Owner brief, site/parking envelope, verified nominal partitions; not for construction. Municipal/structural approvals pending.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Concept only"
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Concept only"
        },
        {
          "id": "hf",
          "name": "Half floor / terrace",
          "note": "Concept only"
        }
      ],
      "pdf": "projects/anita-karki/pdf/anita-karki-a05-r000001.pdf"
    }
  ],
  "quantities": "Nominal architectural zone areas only. No approved quantities or structural design.",
  "programme": "No verified construction programme.",
  "sourceGroups": [
    {
      "title": "R000002 vector drawing sheets — ten alternatives",
      "links": [
        {
          "title": "A01 · Balanced family · 4-page vector PDF",
          "href": "pdf/anita-karki-a01-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A02 · NE living and privacy · 4-page vector PDF",
          "href": "pdf/anita-karki-a02-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A03 · Open-plan family · 4-page vector PDF",
          "href": "pdf/anita-karki-a03-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A04 · Independent rental floor · 4-page vector PDF",
          "href": "pdf/anita-karki-a04-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A05 · Elders and extended family · 4-page vector PDF",
          "href": "pdf/anita-karki-a05-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A06 · Large kitchen and dining · 4-page vector PDF",
          "href": "pdf/anita-karki-a06-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A07 · Four-bedroom family · 4-page vector PDF",
          "href": "pdf/anita-karki-a07-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A08 · Larger central light court · 4-page vector PDF",
          "href": "pdf/anita-karki-a08-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A09 · Two independent households · 4-page vector PDF",
          "href": "pdf/anita-karki-a09-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        },
        {
          "title": "A10 · Work from home and guest suite · 4-page vector PDF",
          "href": "pdf/anita-karki-a10-r000002.pdf",
          "note": "Concept only. Site, ground, first and half floor."
        }
      ]
    }
  ]
},
  "suraj-giri":{
  "name": "18 Suraj Giri",
  "clientTheme": "monochrome",
  "company": "Fishtail Builders · Ward 18, Pokhara",
  "status": "R000001 · Source review · Engineering HOLD",
  "workspaceEngineVersion": "1.4.0",
  "defaultLevel": "gf",
  "editions": [
    {
      "id": "r000001",
      "kind": "source-family",
      "lifecycle": "SOURCE_REVIEW",
      "snapshotPolicy": "SOURCE_POINTER",
      "predecessorId": null,
      "sourceRef": "data/projects/suraj-giri/aad-building-r000001.json",
      "manifest": "data/projects/suraj-giri/aad-building-r000001.json",
      "name": "R000001 · Source review",
      "basis": "A3/A4 reference outlines, selected partitions and five W1 openings; S1/S3 printed local grid. Site registration, survey, other openings, stairs and slab voids require verification. Not for construction.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "PDF-derived reference graph; engineering review pending."
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "PDF-derived reference graph; engineering review pending."
        },
        {
          "id": "sf",
          "name": "Second floor",
          "note": "PDF-derived reference graph; engineering review pending."
        }
      ]
    }
  ],
  "quantities": "Reference envelopes only; not approved quantities or procurement.",
  "programme": "No verified programme.",
  "sourceGroups": [
    {
      "title": "Source review and provenance",
      "links": [
        {
          "title": "Source dimensions and discrepancy register",
          "href": "../../data/projects/suraj-giri/source-review.json",
          "note": "Review only; not approved construction geometry."
        }
      ]
    }
  ]
},
 '14-amrit-hardware-1':{
  name:'14_Amrit_Hardware_1 · Plot 150',clientTheme:'monochrome',company:'Rohini Engineering and Builders · Pokhara Ward 14',
  status:'Ground floor · 2 bedrooms · Black and white · Feet only',workspaceEngineVersion:'1.4.0',defaultLevel:'site',
  editions:[
   {id:'owner-concept-v5',kind:'design-option',lifecycle:'SOURCE_REVIEW',snapshotPolicy:'SOURCE_POINTER',predecessorId:'owner-concept-v4',
    sourceRef:'data/projects/14-amrit-hardware-1/plot-150-working.json',engine:'plot-boundary',
    name:'Current · Black & white floor plan',basis:'21 November 2026. Approved previous floor-plan geometry preserved exactly. Rooms, doors, and 3D walls match the same source SVG. Black ink on white background; hatch-only zones. All visible lengths are in feet and inches; areas are in square feet. Municipal and structural approvals remain pending.',
    levels:[level('site','Ground floor · Two bedrooms','Monochrome SVG and real Three.js floor and walls; front setback drawing only')]},
   {id:'owner-concept-v4',kind:'design-option',lifecycle:'SOURCE_REVIEW',snapshotPolicy:'PROJECT_CONTROLLED_SOURCE',predecessorId:'owner-concept-v3',
    sourceRef:'data/projects/14-amrit-hardware-1/plot-150-owner-concept-v4.json',engine:'plot-boundary',
    name:'Previous approved layout · Archive',basis:'Previously approved two-bedroom ground-floor geometry; frozen and preserved as historical source evidence.',
    levels:[level('site','Previous two-bedroom option','Archived predecessor, unchanged')]},
   {id:'owner-concept-v3',kind:'design-option',lifecycle:'SOURCE_REVIEW',snapshotPolicy:'PROJECT_CONTROLLED_SOURCE',predecessorId:'owner-concept-v2',
    sourceRef:'data/projects/14-amrit-hardware-1/plot-150-owner-concept-v3.json',engine:'plot-boundary',
    name:'Earlier house and water-tank option',basis:'Older conceptual layout. Underground reservations in this archived edition are no longer displayed in the current plan.',
    levels:[level('site','Earlier option','Archived source material')]},
   {id:'owner-concept-v2',kind:'design-option',lifecycle:'SOURCE_REVIEW',snapshotPolicy:'PROJECT_CONTROLLED_SOURCE',predecessorId:'pdf-trace-v1',
    sourceRef:'data/projects/14-amrit-hardware-1/plot-150-owner-concept-v2.json',engine:'plot-boundary',
    name:'Initial owner house option',basis:'Historical concept, preserved in the archive.',
    levels:[level('site','Initial concept','Archived source material')]},
   {id:'pdf-trace-v1',kind:'source-family',lifecycle:'SOURCE_REVIEW',snapshotPolicy:'SOURCE_POINTER',predecessorId:null,
    sourceRef:'data/projects/14-amrit-hardware-1/plot-150-pdf-trace-v1.json',engine:'plot-boundary',
    name:'Original dimensioned plot outline',basis:'Original PDF-based plot boundary. Four printed sides in feet/inches; land survey and statutory setback not certified.',
    levels:[level('site','Original plot','Unchanged original boundary')]}],
  quantities:'Drawing-derived plot about 1,353 sq ft; rectangular ground-floor footprint about 685 sq ft. Unverified, not certified construction quantities.',
  programme:'Construction scheduling belongs to the separate Scheduling Desk.',
  sourceGroups:[{title:'Plot 150 · Current floor plan',links:[
   {title:'Ground-floor drawing (SVG)',href:'../../data/projects/14-amrit-hardware-1/plot-150-working.svg',note:'Pure black and white with hatch patterns and feet/inches.'},
   {title:'Interactive 2D and 3D drawing',href:'plot/',note:'Click a room in the 2D drawing or orbit the Three.js view.'},
   {title:'Original dimensioned site boundary',href:'../../data/projects/14-amrit-hardware-1/plot-150-pdf-trace-v1.svg',note:'Original plot outline, not a surveyed or approved cadastral map.'}
  ]}]
 },
 'ashok-adhikari':{
  name:'Ashok Adhikari',company:'Rohini Engineering and Builders',status:'v3.7 · Final architectural drawings',workspaceEngineVersion:'1.4.0',defaultLevel:'gf',
  editions:[{id:'v3-7',kind:"architectural-design",lifecycle:"ARCHITECTURAL_FINAL",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3-6",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-7-architectural-final.json",name:'v3.7 · Final architectural drawings',basis:'17 November 2026 final architectural version. Preserves the v3.6 corrected GF/FF plans, walls, windows, stairs, grid and roof. Ground-floor common bath serves as shared WC. Separate external WC and soak-pit symbols are absent in this version. Sealed septic outer plan envelope 2400 × 1100 mm under GF front-right car porch: plot X6362–8762 and Y3676–4776 mm, derived from nominal source coordinates. Structural, sanitary pipe and municipal design are different disciplines and are not part of this architectural sheet.',manifest:'data/projects/ashok-adhikari/aad-building-v3-7-architectural-final.json',levels:[level('gf','Ground floor','Completed v3.7 architectural plan and under-porch septic footprint'),level('ff','First floor','Completed v3.7 first-floor plan; inherited from v3.6'),level('roof','Roof','Roof geometry inherited unchanged from v3.6')]},{id:'v3-6',kind:"architectural-design",lifecycle:"FROZEN_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3-5",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-6-review.json",name:'v3.6 · Corrected cascading grid and front setback',basis:'17 November 2026 owner correction: v3.5 wrongly stretched interior rooms. In corrected v3.6 grid rows 1,2,3,4 move together exactly 762mm toward row 5; row 5 does not move. Front-edge building walls, roof, stairs, door/window host locations, room furnishings, provisional column display markers and source presentation levels follow. Rooms 4–3,3–2,2–1 preserve nominal depth; rear 5–4 shrinks 762mm. Building front recedes 762mm in unchanged 30x60ft plot so front setback is 3126mm; rear 1524mm, right 127mm. Ground and first floor held right windows remain aligned. Provisional survey, column/beam, fire/municipal, MEP and stair reviews remain HOLD. AutoCAD R2007 DXF source exchange uses exact model geometry in mm; architectural review only.',manifest:'data/projects/ashok-adhikari/aad-building-v3-6-review.json',levels:[level('gf','Ground floor','Row 4 Z4238, row3 Z8038, row2 Z11438, row1 Z13488; inner rooms no longer stretched'),level('ff','First floor','FF row4 partition at Z4038; forward rooms translated without stretching; right window GF/FF retained'),level('roof','Roof access','Stairs/roof translated with the new front facade envelope; services and structure need engineering review')]},{id:'v3-5',kind:"architectural-design",lifecycle:"FROZEN_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3-4",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-5-review.json",name:'v3.5 · Grid 4, right-side windows and setback',basis:'16 November 2026 owner-directed changes: move grid 4 exactly 2 ft 6 in toward rear (Z5000→4238 mm), including connected GF/FF partitions, review-only column markers, affected floor finishes and bedroom wardrobe; move the matching first-floor right lounge window centre to updated C4–C2 axis midpoint and place an identical 2100×1500 mm ground-floor window beneath it, both on municipal/fire/privacy/structural HOLD; move unchanged building 127 mm LEFT within nominal 30×60 ft plot for 127 mm right clearance. Ground+first models carry explicit new files, all earlier editions remain immutable. Structural design, survey, service reroutes and IFC remain HOLD.',manifest:'data/projects/ashok-adhikari/aad-building-v3-5-review.json',levels:[level('gf','Ground floor','Grid 4 Z4238, re-zoned rooms, aligned new 2.1m right-side lounge window, 127mm side clearance HOLD'),level('ff','First floor','Grid 4 Z4238, connected FF partition Z4038; FF-W009 aligned over GF new window, fire/municipal HOLD'),level('roof','Roof access','Roof, stair and outer envelope unchanged; independent structural approval HOLD')]},{id:'v3-4',kind:"architectural-design",lifecycle:"FROZEN_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3-3",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-4-review.json",name:'v3.4 · Rear setback at 5 ft',basis:'16 November 2026 owner instruction: move unchanged 7,200 x 14,400 mm building footprint 364 mm toward the rear within the unchanged 30 x 60 ft nominal plot. Rear setback 1,524 mm / 5 ft exactly; front 2,364 mm. Ground and first floor walls, openings, stairs, roof, material selections, 100 mm grid and proposed column axes remain inherited from v3.3. Site survey, municipal setback, WC rear clearance and parking-fit approval remain HOLD. Architectural review only.',manifest:'data/projects/ashok-adhikari/aad-building-v3-4-review.json',levels:[level('gf','Ground floor','Building-local geometry inherited unchanged from v3.3; building site offset shifted rear 364 mm'),level('ff','First floor','Floor geometry from v3.3 unchanged; only building-to-plot relationship changed'),level('roof','Roof access','Preserved v3.3 stair and roof geometry; same engineering HOLD')]},{id:'v3-3',kind:"architectural-design",lifecycle:"RELEASED_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3-2",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-3-review.json",releaseTag:'ashok-v3.3.0-window-visibility-review.1',name:'v3.3 · First-floor design',basis:'12 November 2026 owner-directed first-floor large window between C4–C2, main bedroom door near B4 and B1–B5 presentation markers at X3600 on GF/FF. Window setback/fire approval, B1/stair interference, load path and all engineering issue gates on HOLD. Review-only candidate.',manifest:'data/projects/ashok-adhikari/aad-building-v3-3-review.json',levels:[level('gf','Ground floor','No new wall layout; proposed B1–B5 display markers X3600, stair alignment review HOLD'),level('ff','First floor','Proposed C4–C2 large right window, B4-adjacent bedroom door and B-axis X3600; zero-setback glazing and stair HOLD'),level('roof','Roof access','Existing stair/roof geometry preserved pending independent engineered review')]},{id:'v3-2',kind:"architectural-design",lifecycle:"FROZEN_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3-grid",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-2-review.json",name:'v3.2 · Ground/first-floor coordination',basis:'8 November 2026 shared 100 mm building-local grid, first-floor X3600 partition proposal, door/window station checks. Stair, load path, accessibility, glazing and municipal approval on HOLD. Architectural review only.',manifest:'data/projects/ashok-adhikari/aad-building-v3-2-review.json',levels:[level('gf','Ground floor','Preserved v3.1 GF · X3600 and accessibility/stair HOLD'),level('ff','First floor','Proposed v3.2 X3600 · host door/windows and structural HOLD'),level('roof','Roof access','Unchanged roof/stair geometry · structural HOLD')]},{id:'v3-grid',kind:"architectural-design",lifecycle:"FROZEN_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v3",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-grid-review.json",name:'v3.1 · 100 mm grid and wall alignment',basis:'7 November 2026 grid-datum review: 100 mm building-local coordinate cells; ground-floor Bedroom1/Kitchen, bathroom/lounge and Bed2/lounge partition centrelines align at X=3600 mm (BX036). Stair/porch wall remains 575 mm off this centreline pending stair/landing clearance QA. No construction approval.',manifest:'data/projects/ashok-adhikari/aad-building-v3-grid-review.json',levels:[level('gf','Ground floor','X=3600 mm wall datum · Bath/Bed2/Lounge revised · stair offset HOLD'),level('ff','First floor','Existing v3 first-floor model retained; grid readout shared · stair safety HOLD'),level('roof','Roof access','Previous roof geometry retained; structural coordination review pending')]},{id:'v3',kind:"architectural-design",lifecycle:"FROZEN_REVIEW",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v2",sourceRef:"data/projects/ashok-adhikari/aad-building-v3-review.json",name:'v3 · Owner revisions',basis:'6 November 2026 owner-directed GF/FF layout and opening revisions. Parametric architectural review only; zero-right setback, elderly access and stair glazing under HOLD. Earlier v2 remains selectable.',manifest:'data/projects/ashok-adhikari/aad-building-v3-review.json',levels:[level('gf','Ground floor','Enlarged bathroom and revised hosted doors; accessibility QA pending'),level('ff','First floor','Large aluminum windows and slider; stair separation review pending'),level('roof','Roof access','Existing v2 roof and service proposal retained; coordination only')]},{id:'v2',kind:"architectural-design",lifecycle:"FROZEN_BASELINE",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:"v1",sourceRef:"data/projects/ashok-adhikari/aad-building-qa02.json",name:'v2 · Coordination',basis:'Current architectural and MEP coordination edition.',manifest:'data/projects/ashok-adhikari/aad-building-qa02.json',levels:[level('gf','Ground floor'),level('ff','First floor'),level('roof','Roof access','Roof-access geometry; engineering clearances remain under review.')]},{id:'v1',kind:"architectural-design",lifecycle:"FROZEN_BASELINE",snapshotPolicy:"IMMUTABLE_MODEL_PATH",predecessorId:null,sourceRef:"data/projects/ashok-adhikari/editions/v1/aad-building-qa02.json",name:'v1 · Architecture',basis:'Frozen architectural baseline, from repository commit 49a2647. Later MEP additions are absent.',manifest:'data/projects/ashok-adhikari/editions/v1/aad-building-qa02.json',levels:[level('gf','Ground floor'),level('ff','First floor'),level('roof','Roof access')]}],
  quantities:'Modeled components and geometric quantities. Architectural coordination columns are not designed structural members. No accepted concrete mix, BBS or priced BOQ is supplied.',
  programme:'No accepted activity network, durations or start date is published for this edition. The Gantt chapter remains available for an admitted schedule; no dates are invented.',
  sourceGroups:[{title:'5.10 · Corrected cascade, AutoCAD exchange · 17 Nov 2026',links:[{title:'v3.7 final architectural drawing sheet',href:'../../projects/ashok-adhikari/architectural-v3-7/',note:'Final architectural site, ground-floor and first-floor drawings; separate discipline documents remain independent.'},{title:'v3.6 under-footprint sanitation proposal (R000002)',href:'../../projects/ashok-adhikari/service-study/#under-footprint-review',note:'Owner proposal differentiated into sealed septic, soil-absorbing soak and integrated WC. No code waiver, approved tank coordinates, footing clearance or construction authorization.'},{title:'v3.6 septic, soak pit and exterior WC siting feasibility (R000001)',href:'../../projects/ashok-adhikari/service-study/',note:'Source-anchored comparison of candidate locations, parking interference, capacity arithmetic and survey/foundation/percolation HOLDs; no physical relocation or construction approval.'},{title:'v3.6 engineering QA, services clashes and AutoCAD acceptance',href:'../../projects/ashok-adhikari/engineering-review/',note:'Independent current-edition QA register: model-derived setbacks, septic/soak collision flags, stale metadata corrections, approved-vs-held review and real-AutoCAD checklist. Source snapshots are preserved; engineering approvals remain HOLD.'},{title:'v3.6 correction — abstract, full sources and scope holds',href:'../../data/projects/ashok-adhikari/v3-6-cascade-correction-README.md',note:'Explains the v3.5 stretch mistake, cascade design constraints, current setbacks, DWG/DXF scope and archival policy.'},{title:'AutoCAD 2007 DXF — current v3.6 editable site/GF/FF file (Google Drive)',href:'https://drive.google.com/file/d/1vTx5rjpel05iCLebBEi-0q6TbOm8ADcp/view',note:'Review-only R2007 AC1021 interoperable CAD; source model controls building geometry. Drive may require authorized access; no DWG is claimed.'},{title:'v3.6 latest architectural review manifest (current)',href:'../../data/projects/ashok-adhikari/aad-building-v3-6-review.json',note:'Replaces v3.5 as current. Room spans 4–3, 3–2 and 2–1 unchanged; front setback increases.'},{title:'v3.6 ground-floor connected walls and windows',href:'../../data/projects/ashok-adhikari/aad-gf-model-v3-6-review.json',note:'All upstream grid partitions move together; maintained window C4–C2 right-side 127mm HOLD.'},{title:'v3.6 first-floor connected walls and windows',href:'../../data/projects/ashok-adhikari/aad-ff-model-v3-6-review.json',note:'FF partition 4 038mm; four-grid translation and window matched to ground.'},{title:'v3.6 plot offset and proof of front setback',href:'../../data/projects/ashok-adhikari/coordinate-grid-v3-6-review.json',note:'Nominal front 3126 mm, rear 1524 mm, left 1817 mm, right 127 mm; not surveyed.'}]},{title:'5.9 · Row 4 / right-side windows / left plot move · 16 Nov 2026',links:[{title:'v3.5 complete model and architectural review holds',href:'../../data/projects/ashok-adhikari/aad-building-v3-5-review.json',note:'New source-owned v3.5 manifest; v3.4 frozen. Grid row4 moves 762 mm; right-side windows aligned; building shifted 127 mm left on fixed plot.'},{title:'v3.5 ground floor layout with new C4-C2 window',href:'../../data/projects/ashok-adhikari/aad-gf-model-v3-5-review.json',note:'Includes connected walls, 4-4 move and held 2100×1500 mm right exterior window.'},{title:'v3.5 first floor with coordinated row4 and held window',href:'../../data/projects/ashok-adhikari/aad-ff-model-v3-5-review.json',note:'Interior room boundaries follow row 4, FF existing right window shifted 381 mm to new axis-span midpoint.'},{title:'v3.5 site-coordinate grid / setbacks',href:'../../data/projects/ashok-adhikari/coordinate-grid-v3-5-review.json',note:'Left 1817 mm, right 127 mm, front 2364 mm, rear 1524 mm. Nominal survey-unverified context.'}]},{title:'5.8 · Site-position adjustment · 16 Nov 2026',links:[{title:'v3.4 full source manifest · review only',href:'../../data/projects/ashok-adhikari/aad-building-v3-4-review.json',note:'Exactly 1,524 mm rear setback / 5 feet; front 2,364 mm; source indoor building model unmodified.'},{title:'v3.4 site coordinate grid and plot offsets',href:'../../data/projects/ashok-adhikari/coordinate-grid-v3-4-site-review.json',note:'Plot X/Y origin, rear and front setbacks, building origin; not survey-registered.'}]},{title:'5.7 · Owner revision proposal · 12 Nov 2026',links:[{title:'v3.3 owner request and engineering HOLD ledger',href:'../../data/projects/ashok-adhikari/coordination-20261112.json',note:'Separate architectural candidate with explicit unapproved window / door / display-only column marker changes.'},{title:'v3.3 first-floor editable plan',href:'../../data/projects/ashok-adhikari/aad-ff-model-v3-3-review.json',note:'Source-indexed review geometry; not construction drawings.'},{title:'v3.3 window color and visibility audit',href:'../../data/projects/ashok-adhikari/window-visibility-review-20261112.json',note:'View-only sapphire 2D/3D window colors and category-by-category accessibility decisions.'},{title:'Window visibility milestone · immutable GitHub review prerelease',href:'https://github.com/FabinGurung/jp-drawing-coordination/releases/tag/ashok-v3.3.0-window-visibility-review.1',note:'Published only after same-commit staging, Pages deployment and independent live readback.'},{title:'Staircase · v3.3 dimension recalculation',href:'../../data/projects/ashok-adhikari/staircase-dimension-audit-20261112.json',note:'Drawn 18-riser U-stair geometry, 11-inch option and unchanged landing/headroom evidence.'},{title:'Drawing interface debt & structural handoff',href:'../../data/projects/ashok-adhikari/drawing-debt-register-20261112.json',note:'Coordinate pane relocation, clean floor captions and deferred non-drawing checks.'}]},{title:'5.1 · Original plans',links:[{title:'Ground-floor source plan',href:'../../data/projects/ashok-adhikari/gf.svg',image:true},{title:'First-floor source plan',href:'../../data/projects/ashok-adhikari/ff.svg',image:true},{title:'Site source plan',href:'../../data/projects/ashok-adhikari/site.svg',image:true}]},{title:'5.2 · Visual references',links:[{title:'Ground floor · c016',href:'../../data/projects/ashok-adhikari/gf-c016.png',image:true},{title:'First floor · c012',href:'../../data/projects/ashok-adhikari/ff-c012.png',image:true}]},{title:'5.3 · Decisions, records and exports',links:[{title:'Source and coordination manifest',href:'../../data/projects/ashok-adhikari/source-manifest.public.json'},archive,{title:'Coordination workbook and QA notes',href:'record.html#qa-workbook',note:'The workbook does not publish geometry edits. Existing local QA notes remain available.'},{title:'v1 snapshot provenance',href:'../../data/projects/ashok-adhikari/editions/v1/provenance.json'}]},{title:'5.4 · Owner changes · 6 Nov 2026',links:[{title:'v3 owner architectural change and chapter impacts',href:'../../data/projects/ashok-adhikari/owner-revision-20261106.json',note:'Owner markup transcription and mathematical draft. Window sizes, accessible bath and stair glazing remain engineering holds; source images not republished.'}]},{title:'5.5 · Coordinate grid and wall alignment · 7 Nov 2026',links:[{title:'100 mm coordinate grid, A3 transforms and model datum',href:'../../data/projects/ashok-adhikari/coordinate-grid-v1.json',note:'Building-local XY coordinates (not surveyed GIS) and 575 mm stair offset HOLD.'},{title:'X3600 wall alignment change impact and unresolved stair',href:'../../data/projects/ashok-adhikari/grid-alignment-20261107.json',note:'Updated internal GF walls and derived quantity delta; all earlier editions preserved.'}]},{title:'5.6 · v3.2 Ground/First Floor coordination · 8 Nov 2026',links:[{title:'Shared-grid GF / prior FF / proposed FF comparison',href:'v3-2-compare/',note:'Synchronized 2D comparison and links to linked 2D/3D floor reviewer.'},{title:'v3.2 measurements, openings and engineering hold ledger',href:'../../data/projects/ashok-adhikari/coordination-20261108.json',note:'Nominal area and stair geometry; not a BOQ, seismic approval or construction issue.'}]}]
 },
 'narayani-parajuli':{
  name:'Narayani Parajuli',company:'Fishtail Builders · PRJ-000007',status:'Source review · engineering HOLD',workspaceEngineVersion:'1.4.0',defaultLevel:'gf',
  editions:[{id:'source-current',kind:"source-family",lifecycle:"SOURCE_REVIEW",snapshotPolicy:"SOURCE_POINTER",predecessorId:null,sourceRef:"data/projects/narayani-parajuli/aad-building-v1.json",name:'Current · Source model',basis:'Source-based current AAD model. M-series checkpoints and V02/V03 work packages are records, not alternate architectural editions.',manifest:'data/projects/narayani-parajuli/aad-building-v1.json',structure:'source-review',levels:[level('substructure','Through plinth beam','GF source columns, footing outlines and plinth beams. Heights, thicknesses and registration remain under review.'),level('gf','Ground floor','Source-preferred GF structure; architecture/structure registration remains provisional.'),level('ff','First floor','Architectural model only. Upper-storey structural members are not verified.'),level('sf','Second floor','Architectural model only. Upper-storey structural members are not verified.')]}],
  quantities:'Component quantities follow the current source interpretation. Footing thicknesses and vertical datums are schematic; do not treat geometric volumes as an approved material order.',
  programme:'Frozen work packages preserve their own sequencing evidence. An accepted consolidated programme and current start date are not admitted to this workspace.',
  sourceGroups:[{title:'5.1 · Source model and engineering decisions',links:[{title:'Current source-review record',href:'aad/'},{title:'Current engineering evidence register',href:'../../data/projects/narayani-parajuli/aad-engineering-current-register.json'},{title:'Source / assumption ledger',href:'../../data/projects/narayani-parajuli/MODEL_QA_MANIFEST_v2.json'}]},{title:'5.2 · Earlier interface',links:[archive]}]
 },
 'harisharan-adhikari':{
  name:'Harisharan Adhikari',company:'Fishtail Builders · Pokhara 12',status:'Source interpretation · review open',workspaceEngineVersion:'1.4.0',defaultLevel:'ground',
  editions:[{id:'without-basement',kind:"design-option",lifecycle:"SOURCE_REVIEW",snapshotPolicy:"PROJECT_CONTROLLED_SOURCE",predecessorId:null,sourceRef:"data/projects/harisharan-adhikari/building.json",name:'Without basement',basis:'September drawing/report source set. Workspace release numbers track presentation, not new design editions.',engine:'harisharan',levels:[level('substructure','Through plinth beam','Footings, straps, substructure columns and plinth beams.'),level('ground','Ground floor'),level('first','First floor'),level('second','Second floor'),level('third','Third floor'),level('fourth','Fourth floor / roof')]}],
  quantities:'Each floor phase includes its columns, main beams, stairs and overhead slab. Basic rebar excludes unquantified ties, support extras, laps and chairs; gross slab voids and secondary members remain incomplete.',
  programme:'Quantity-based editable planning scenario. Dates, rates and holds are assumptions; schedule ownership and engineering approval remain separate.',
  sourceGroups:[{title:'5.1 · Original floor-plan vectors',harisharanSources:true,links:[]},{title:'5.2 · Source evidence and assumptions',links:[{title:'Source fingerprints and conflicts',action:'evidence'},{title:'Change model / material assumptions',action:'scenarios'}]}]
 },
 'js-buddha-jewelers':{
  name:'JS Buddhal Jewelers',company:'Fishtail Builders · Ward 11 (municipality unverified)',status:'Project identity OWNER CONFIRMED · old copied CAD title block requires corrected source revision',workspaceEngineVersion:'1.4.0',defaultLevel:'gf',
  editions:[{id:'received-20261117',kind:'source-family',lifecycle:'SOURCE_REVIEW',snapshotPolicy:'SOURCE_POINTER',predecessorId:null,sourceRef:'data/projects/js-buddha-jewelers/source-intake.v2.json',name:'Received CAD source · 17 Nov 2026 (owner identity confirmed)',basis:'Fishtail Builders JS Buddhal Jewelers Ward 11 identity confirmed by owner on 17 Nov 2026. Received DWG/DXF retains reused old drawing title block; separate controlled source revision needed. Ten A3 layouts, millimetre source and GF/FF/top floor labels are archived; no admitted engineering model.',levels:[level('gf','Ground floor','Source label detected; drawing title block still requires controlled correction'),level('ff','First floor','Source label detected; geometry admission on HOLD'),level('top','Top floor','Source label detected; geometry admission on HOLD')]}],
  quantities:'Owner-confirmed project name is not an accepted drawing takeoff. Room, construction, material and BOQ quantities remain unknown pending source drawing revision and geometry review.',
  programme:'No verified project schedule, activities, dates or dependencies registered. Peer Scheduling ownership applies.',
  sourceGroups:[{title:'5.1 · Confirmed project identity / original file history',links:[{title:'Current identity-confirmed source intake · v2',href:'../../data/projects/js-buddha-jewelers/source-intake.v2.json',note:'Fishtail Builders; JS Buddhal Jewelers, Ward 11 owner-confirmed. Old copied title block must still be corrected in a new source revision.'},{title:'Previous as-received source intake · v1 (history)',href:'../../data/projects/js-buddha-jewelers/source-intake.v1.json',note:'Immutable intake snapshot before owner clarification. Source filenames and legacy public route are retained for traceability.'},{title:'Source review / title-block correction gate',href:'source-review/',note:'Owner name and Ward 11 are resolved; native CAD title block and municipality must still be reviewed before issuing drawings.'},{title:'A4 print and close-up method',href:'print/',note:'Native AutoCAD A4 plot settings, original A3 page setup and changed physical scale disclaimer.'},{title:'Unadmitted structural axis register',href:'../../data/projects/js-buddha-jewelers/source-axis-register.v1.json',note:'No invented column axes or member positions.'},{title:'CAD project Memory Wall',href:'memory-wall/',note:'Shared engineering review and 16-step normalization checklists.'}]}]
 },
 'basanti-poudel-baral':{
  "name": "Basanti Poudel Baral",
  "clientTheme": "monochrome",
  "company": "Rohini Engineering and Builders · Ward 14, Pokhara",
  "status": "R000002 · Historical reference · R000005 review pending publication · Engineering HOLD",
  "workspaceEngineVersion": "1.4.0",
  "defaultLevel": "gf",
  "editions": [
    {
      "id": "r000002",
      "kind": "architectural-design",
      "lifecycle": "SOURCE_REVIEW",
      "snapshotPolicy": "IMMUTABLE_MODEL_PATH",
      "predecessorId": "rev02",
      "sourceRef": "data/projects/basanti-poudel-baral/aad-building-r000002.json",
      "manifest": "data/projects/basanti-poudel-baral/aad-building-r000002.json",
      "name": "R000002 · Architectural draft",
      "basis": "AI-authored visual reference trace of original PDF p2–4 and p7. Printed grids and levels retained; approximate walls, selected windows, no structural model, construction approval or surveyed positions.",
      "levels": [
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Draft architectural reference; area differs from printed municipal area."
        },
        {
          "id": "ff",
          "name": "First floor",
          "note": "Draft architectural reference; area differs from printed municipal area."
        },
        {
          "id": "sf",
          "name": "Second floor",
          "note": "Draft architectural reference; area differs from printed municipal area."
        }
      ]
    },
    {
      "id": "rev02",
      "kind": "source-family",
      "lifecycle": "SOURCE_PENDING",
      "snapshotPolicy": "SOURCE_POINTER",
      "predecessorId": null,
      "sourceRef": null,
      "name": "REV02 · CAD source",
      "basis": "Original drawing evidence retained. Prior source family, no model.",
      "levels": [
        {
          "id": "substructure",
          "name": "Through plinth beam",
          "note": "Source evidence only"
        },
        {
          "id": "gf",
          "name": "Ground floor",
          "note": "Source evidence only"
        },
        {
          "id": "roof",
          "name": "Roof",
          "note": "Source evidence only"
        }
      ]
    }
  ],
  "quantities": "Reference geometry only; no approved structural quantities, procurement or BBS.",
  "programme": "No verified programme.",
  "sourceGroups": [
    {
      "title": "Drawings and guidance",
      "links": [
        {
          "title": "Source dimensions and draft assumptions",
          "href": "../../data/projects/basanti-poudel-baral/source-review-r000002.json",
          "note": "Not for construction; cites original PDF and code review references."
        },
        {
          "title": "Drawing viewing guide",
          "href": "../../guide/",
          "note": "Shared client drawing interface."
        }
      ]
    }
  ]
}
};
export const CHAPTERS=[['views','01','Drawings'],['boq','02','Measurements'],['packages','04','Project details'],['sources','05','Documents'],['more','⋯','Help']];

/**
 * This is a deliberately EMPTY, FICTIONAL sample. It must never appear in
 * public project registries, finance metrics or approved engineering counts.
 * The ordinary site workspace shell is used so future uploads can follow
 * the same chapter, phase and package semantics.
 */
export const EMPTY_DUMMY_PROJECT={
 name:'Empty Template Project — FICTIONAL',company:'DEMONSTRATION ONLY · NO CLIENT / NO SITE',
 status:'TEMPLATE ONLY · NO DRAWINGS OR ENGINEERING',workspaceEngineVersion:'1.4.0',defaultLevel:'gf',synthetic:true,
 editions:[{id:'template-empty',kind:"template",lifecycle:"TEMPLATE_ONLY",snapshotPolicy:"NO_REAL_DESIGN",predecessorId:null,sourceRef:null,name:'Template · Empty',basis:'No real project, source drawings or adopted revisions. This is a zero-data template, not a zero-quantity estimate.',
 levels:[level('gf','Unpopulated phase','No level dimensions, building geometry or engineering evidence are present.')]}],
 quantities:'No measurements, unit rates, takeoff, material schedule, BBS or BOQ have been admitted. Every quantity is unknown, never assumed zero.',
 programme:'No programme, activities, dependencies, dates or resource allocation exist for this fictional starter.',
 sourceGroups:[{title:'5.1 · Starter guides and memory posters',links:[{title:'Empty dummy project memory wall',href:'memory-wall/',note:'Guardrail instructions only; contains no real source file or person.'},
 {title:'CAD-wide publication memory wall',href:'../../memory-wall/pages/',note:'Actions, Pages, source safety and release checks; no dummy project data.'}]}]
};
export const ALL_WORKSPACE_PROJECTS={...PROJECTS,'example-empty':EMPTY_DUMMY_PROJECT};