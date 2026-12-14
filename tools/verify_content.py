#!/usr/bin/env python3
"""Fail closed on missing, altered, duplicated or misplaced protected content.
Run from any directory. --accept-additions allows only additive public changes.
Intentional edits/removals require a separately reviewed content-lock update.
"""
import argparse, collections, hashlib, json, pathlib, re, sys, zipfile
ROOT=pathlib.Path(__file__).resolve().parent.parent
LOCK=ROOT/'tools/content-lock.json'
def compact(x): return json.dumps(x,ensure_ascii=False,separators=(',',':'))
def sha(x): return hashlib.sha256(compact(x).encode('utf-8')).hexdigest()
def read(p): return (ROOT/p).read_text(encoding='utf-8')
def embedded(path,id):
    matches=re.findall(r'<script\b[^>]*\bid="'+re.escape(id)+r'"[^>]*>(.*?)</script>',read(path),re.S)
    if len(matches)!=1: raise ValueError(f'{path}: expected one {id} script, found {len(matches)}')
    return json.loads(matches[0])
def fingerprint(sheets):
    b=compact(sheets).encode('utf-16-le'); h=2166136261
    for i in range(0,len(b),2): h=((h^(b[i]+256*b[i+1]))*16777619)&0xffffffff
    return h
def inspect_public(data):
    sheets={}
    for s in data['sheets']:
        name=s['name']
        if name in sheets: raise ValueError('Duplicate public category: '+name)
        sheets[name]={'headers':s['headers'],'row_hashes':dict(sorted(collections.Counter(sha(r) for r in s['rows']).items())), 'row_order':[sha(r) for r in s['rows']]}
    return sheets

def verify(accept_additions=False):
    lock=json.loads(LOCK.read_text(encoding='utf-8')); issues=[]
    data=json.loads(read('site-content/data.json')); inline=embedded('index.html','embeddedData')
    if inline!=data: issues.append('Public index embedded data differs from data.json')
    if data.get('contentRows')!=sum(len(s['rows']) for s in data['sheets']): issues.append('Public contentRows metadata is inaccurate')
    backup=embedded('site-content/secret.html','secretArchiveBackup')
    js=read('site-content/secret-data.js')
    m=re.fullmatch(r'window\.UAF_SECRET_ARCHIVE\s*=\s*(\{.*\});\s*',js,re.S)
    if not m: raise ValueError('Invalid dedicated secret-data.js')
    archive=json.loads(m[1]); secret_html=read('site-content/secret.html'); renderer=read('site-content/secret.js')
    if 'id="embeddedData"' in secret_html: issues.append('Public embeddedData ID found on secret page')
    if archive!=backup: issues.append('Secret primary and backup copies differ')
    if archive.get('version')!=data.get('version') or f'const SECRET_RELEASE = "{data["version"]}";' not in renderer: issues.append('Public, secret and runtime release versions do not match')
    if archive.get('contentRows')!=sum(len(s['rows']) for s in archive['sheets']): issues.append('Secret contentRows metadata is inaccurate')
    for path in ('index.html','site-content/secret.html'):
        html=read(path)
        if not re.search(r'id="versionLabel">'+re.escape(data['version'])+r'</span>',html): issues.append(f'{path}: version label mismatch')
        for src in re.findall(r'<(?:script|link)\b[^>]*(?:src|href)="([^"]+)"',html):
            if re.match(r'^(?:https?:|//|#|data:)',src): continue
            local=src.split('?',1)[0].split('#',1)[0]
            if not (ROOT/path).parent.joinpath(local).is_file(): issues.append(f'{path}: missing local dependency {src}')
    for name,copy in [('primary',archive),('backup',backup)]:
        if copy.get('archiveKind')!='usefulaf-secret-v1' or sha(copy.get('sheets'))!=lock['secret_sheets_sha256']:
            issues.append(f'Secret {name} does not match protected archive')
        if {s['name']:len(s['rows']) for s in copy['sheets']}!=lock['secret_sheet_counts']:
            issues.append(f'Secret {name} category/row counts changed')
    if f'const SECRET_SHEETS_FINGERPRINT = {fingerprint(archive["sheets"])};' not in renderer: issues.append('Secret runtime fingerprint mismatch')
    if not re.search(r'<script src="secret-data\.js(?:\?[^\"]*)?"></script>\s*<script src="secret\.js(?:\?[^\"]*)?"></script>',secret_html): issues.append('Secret primary/renderer script order changed')
    current=inspect_public(data); protected=lock['public_sheets']
    if lock.get('schema')!=2: raise ValueError('Unsupported lock schema; reviewed migration required')
    for name,prev in protected.items():
        if name not in current: issues.append('Missing public category: '+name); continue
        now=current[name]
        if prev['headers']!=now['headers']: issues.append('Changed protected column headers: '+name)
        before=collections.Counter(prev['row_hashes']); after=collections.Counter(now['row_hashes'])
        missing=before-after
        if missing: issues.append(f'{name}: {sum(missing.values())} protected rows missing or altered')
        # Continuation rows belong to the preceding title; a reorder can silently
        # change their meaning even when every individual row is still present.
        cursor=iter(now['row_order'])
        if not all(any(item==expected for item in cursor) for expected in prev['row_order']):
            issues.append(f'{name}: protected row order changed')
        repeated=[k for k,v in after.items() if v>max(1,before[k])]
        # Repeated blank continuation rows can be intentional; flag them for review rather than silently accept.
        if repeated: issues.append(f'{name}: {len(repeated)} row signatures have newly increased duplicate counts')
    if current!=protected and not accept_additions: issues.append('Public content differs from lock; review additions, then run --accept-additions (no deletions permitted)')
    if issues: raise ValueError('\n'.join(issues))
    if accept_additions and current!=protected:
        lock['public_sheets']=current;lock['baseline_release']=data['version'];LOCK.write_text(json.dumps(lock,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    print(f'PASS: {len(current)} public categories, {sum(len(s["rows"]) for s in data["sheets"])} public rows; {len(archive["sheets"])} secret categories, {sum(len(s["rows"]) for s in archive["sheets"])} protected secret rows.')
    return data['version']

def main():
    p=argparse.ArgumentParser(description=__doc__); p.add_argument('--accept-additions',action='store_true'); p.add_argument('--package',type=pathlib.Path,help='Create new ZIP only after verification succeeds');args=p.parse_args()
    try:
        if args.package and args.accept_additions: raise ValueError('Run --accept-additions and --package separately for review')
        verify(args.accept_additions)
        if args.package:
            out=args.package.resolve()
            if out.exists(): raise ValueError('Refusing to overwrite existing release: '+str(out))
            if ROOT in out.parents: raise ValueError('Write release ZIP outside the website folder')
            with zipfile.ZipFile(out,'x',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
                for path in sorted(ROOT.rglob('*')):
                    if path.is_file() and not any(part in ('.git','__pycache__') for part in path.relative_to(ROOT).parts): z.write(path,path.relative_to(ROOT).as_posix())
            with zipfile.ZipFile(out) as z:
                if z.testzip(): raise ValueError('ZIP CRC failed')
            print('Verified package:',out)
    except Exception as exc:
        print('CONTENT CHECK FAILED — DO NOT RELEASE\n'+str(exc),file=sys.stderr);return 1
    return 0
if __name__=='__main__': sys.exit(main())
