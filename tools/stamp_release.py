#!/usr/bin/env python3
"""Stamp a real release, not the visitor's current date. Run before packaging.
Usage: python tools/stamp_release.py --version 2.7.76 [--date YYYY-MM-DD]
Default date is the release day in America/Chicago. --check is non-mutating.
"""
import argparse, datetime as dt, html, json, pathlib, re
from zoneinfo import ZoneInfo
ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ('index.html','404.html','site-content/data.json','site-content/secret.html','site-content/secret-data.js','site-content/secret.js')
MONTHS = 'January February March April May June July August September October November December'.split()
def label(day): return f'Updated on {MONTHS[day.month-1]} {day.day}, {day.year}'
def tag(day):
    text=label(day)
    chars=''.join(c if c==' ' else f'<span aria-hidden="true" style="--step:{i}">{html.escape(c)}</span>' for i,c in enumerate(text.upper()))
    return f'<time class="konami-caption update-date" datetime="{day.isoformat()}" aria-label="{text}">{chars}</time>'
def check():
    meta=json.loads((ROOT/'site-content/data.json').read_text())
    day=dt.date.fromisoformat(meta['updatedOn']); version=meta['version']
    page=(ROOT/'index.html').read_text()
    assert tag(day) in page, 'Visible update date differs from release metadata'
    assert f'id="versionLabel">{version}</span>' in page, 'Release version mismatch'
    print(f'PASS: {version} — {label(day)}')
def stamp(version,day):
    data_path=ROOT/'site-content/data.json'; old=json.loads(data_path.read_text())['version']
    assert re.fullmatch(r'\d+\.\d+\.\d+',version), 'Expected version X.Y.Z'
    for name in FILES:
        path=ROOT/name; text=path.read_text(); text=text.replace(old,version)
        if name=='site-content/data.json':
            data=json.loads(text);data['updatedOn']=day.isoformat();text=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
        elif name=='index.html':
            text,n=re.subn(r'<time class="konami-caption update-date"[^>]*>.*?</time>',lambda _:tag(day),text,flags=re.S);assert n==1
            def embed(m):
                data=json.loads(m[2]);data['updatedOn']=day.isoformat();return m[1]+json.dumps(data,ensure_ascii=False,separators=(',',':'))+m[3]
            text,n=re.subn(r'(<script\b[^>]*id="embeddedData"[^>]*>)(.*?)(</script>)',embed,text,flags=re.S);assert n==1
        path.write_text(text)
    check()
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--version');parser.add_argument('--date',type=dt.date.fromisoformat);parser.add_argument('--check',action='store_true');args=parser.parse_args()
    if args.check: check()
    elif args.version: stamp(args.version,args.date or dt.datetime.now(ZoneInfo('America/Chicago')).date())
    else: parser.error('provide --version or --check')
