"""Post-build client projection hygiene. Original evidence lives in authorized archives.
Run after archive-route retirement and before provenance stamping. Never edit source geometry.
"""
from pathlib import Path
import argparse
import json
import re
import shutil

# Two publicly shared original DXFs; all other provider-specific links require a
# deliberate audience review before inclusion in the public projection.
PUBLIC_DXF_IDS = frozenset({
    '1owyqD67FUnBh5KbuvqidTZiJzi_BC1mv',
    '13k901-pejMY7lE_0VepomzxUZFiZyzox',
})
GOOGLE = re.compile(r'https?://(?:drive|docs)\.google\.com/(?:file/d/|drive/folders/|document/d/|spreadsheets/d/)([A-Za-z0-9_-]+)(?:/[A-Za-z0-9_./-]+)?(?:\?[^\s<>"\'`\\,;)]+)?')
ANCHOR = re.compile(r'<a\b(?P<attrs>[^>]*?\bhref\s*=\s*["\'](?P<url>https?://(?:drive|docs)\.google\.com/[^"\']+)["\'][^>]*?)>(?P<label>.*?)</a\s*>',re.I|re.S)
# Canonical routes replace links to the already-retired internal pages.
REPAIRS = {
 'cad/aad/index.html': ('../../knowledge-centre/','../../guide/'),
 'cad/index.html': ('../research/open-architecture-engine/','../guide/'),
 'projects/ashok-adhikari/engineering-review/index.html': ('../memory-wall/','../../../memory-wall/'),
 'projects/harisharan-adhikari/owner-review/index.html': ('../decisions/','../review/'),
 'projects/js-buddha-jewelers/source-review/index.html': ('../memory-wall/','../../../memory-wall/'),
}
LABELS = {
 'cad/aad/index.html': ('Knowledge Centre</a>','Drawing guide</a>'),
 'cad/index.html': ('Research milestones ↗','Drawing guide ↗'),
 'projects/harisharan-adhikari/owner-review/index.html': ('<a href="../review/">Illustrated source conflicts</a>',''),
}
TEXT_TYPES = {'.html','.json','.js','.mjs','.md','.txt','.css','.svg'}
ARCHIVE = 'data/projects/narayani-parajuli/archive'

# Only explicit Drive identifier fields in publication JSON; never project IDs or hashes.
DRIVE_ID_KEY = re.compile(r'(?:drive.*id|id.*drive)', re.I)
DRIVE_ID_VALUE = re.compile(r'[A-Za-z0-9_-]{25,}')

def private_ids(node, redact=False):
    count = 0
    if isinstance(node, dict):
        for key, value in node.items():
            if (DRIVE_ID_KEY.search(key) and isinstance(value, str)
                    and DRIVE_ID_VALUE.fullmatch(value) and value not in PUBLIC_DXF_IDS):
                count += 1
                if redact:
                    node[key] = 'REDACTED_PRIVATE_SOURCE'
            else:
                count += private_ids(value, redact)
    elif isinstance(node, list):
        for value in node:
            count += private_ids(value, redact)
    return count

def restricted(url):
    m=GOOGLE.fullmatch(url)
    return bool(m and m.group(1) not in PUBLIC_DXF_IDS)

def project(root):
    root=Path(root)
    repaired=0; redacted=0; files=0
    for rel,(old,new) in REPAIRS.items():
        p=root/rel
        if not p.is_file(): raise ValueError('Missing expected retained route: '+rel)
        s=p.read_text(encoding='utf-8')
        if ('href="'+old+'"') not in s: raise ValueError('Expected retired link missing: '+rel)
        s=s.replace('href="'+old+'"','href="'+new+'"')
        if rel in LABELS: s=s.replace(*LABELS[rel])
        if rel=='cad/aad/index.html': s=s.replace(' The older CAD editor and word-to-mass prototype remain under More as historical tools.','')
        p.write_text(s,encoding='utf-8');repaired+=1
    arc=root/ARCHIVE
    archived=0
    if arc.exists():
        # Preserve only the publication derivative removal. Never delete source repo data.
        members=[p.relative_to(root).as_posix() for p in arc.rglob('*') if p.is_file()]
        for p in root.rglob('*'):
            if not p.is_file() or arc in p.parents or p.suffix not in TEXT_TYPES:continue
            s=p.read_text(encoding='utf-8',errors='replace')
            if any(x in s or x.split('/archive/',1)[-1] in s for x in members):
                raise ValueError('Retained asset refers to historical archive: '+str(p.relative_to(root)))
        archived=len(members);shutil.rmtree(arc)
    for p in root.rglob('*'):
        if not p.is_file() or p.suffix not in TEXT_TYPES:continue
        s=p.read_text(encoding='utf-8',errors='strict');before=s
        if p.suffix=='.html':
            def anchor(m):
                nonlocal redacted
                if not restricted(m.group('url')):return m.group(0)
                redacted+=1
                return '<span class="private-source-reference">'+m.group('label')+' (authorized records)</span>'
            s=ANCHOR.sub(anchor,s)
        def redact(m):
            nonlocal redacted
            if m.group(1) in PUBLIC_DXF_IDS:return m.group(0)
            redacted+=1
            return ''
        s=GOOGLE.sub(redact,s)
        if s!=before:p.write_text(s,encoding='utf-8');files+=1
    raw_ids=0; metadata_files=0
    for p in root.rglob('*.json'):
        if not p.is_file(): continue
        obj=json.loads(p.read_text(encoding='utf-8'))
        count=private_ids(obj, redact=True)
        if count:
            raw_ids+=count; metadata_files+=1
            p.write_text(json.dumps(obj, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
        if private_ids(obj):
            raise ValueError('Restricted provider ID remains: '+str(p.relative_to(root)))
    # Strictly fail if any restricted provider URL survived the publication projection.
    for p in root.rglob('*'):
        if p.is_file() and p.suffix in TEXT_TYPES:
            if any(m.group(1) not in PUBLIC_DXF_IDS for m in GOOGLE.finditer(p.read_text(encoding='utf-8'))):
                raise ValueError('Restricted provider URL remains: '+str(p.relative_to(root)))
    return {'repaired_routes':repaired,'removed_archive_files':archived,'redacted_references':redacted,'redacted_files':files,'redacted_raw_ids':raw_ids,'metadata_files':metadata_files}

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('root',type=Path)
    print('CAD_CLIENT_RELEASE_HYGIENE_PASS',project(p.parse_args().root))
