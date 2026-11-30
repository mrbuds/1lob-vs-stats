#!/usr/bin/env python3
"""Validate and merge weekly VS CSV files into the static dashboard dataset."""
import argparse, csv, datetime as dt, glob, json, os, re, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'docs/data/history.js'
PREFIX = 'window.VS_DATA = '
DAYS = ('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday')

def number(value, field):
    value = value.strip()
    if not value: return None
    if not re.fullmatch(r'[0-9]+', value): raise ValueError(f'Invalid integer in {field}: {value!r}')
    n = int(value)
    if n > 2**53-1: raise ValueError(f'Integer exceeds JavaScript safe range in {field}')
    return n

def read_csv(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f, delimiter=';')
        cols = reader.fieldnames or []
        if len(cols)!=10 or cols[:3]!=['Rank','Player UID','Player name'] or cols[-1]!='Weekly (game)':
            raise ValueError(f'{path.name}: unexpected CSV header')
        start = dt.date.fromisoformat(cols[3].removeprefix('Monday '))
        if start.weekday()!=0 or cols[3:9]!=[f'{day} {start+dt.timedelta(days=i)}' for i,day in enumerate(DAYS)]:
            raise ValueError(f'{path.name}: invalid week dates')
        seen=set(); rows=[]
        for line,r in enumerate(reader,2):
            if None in r or any(v is None for v in r.values()): raise ValueError(f'{path.name}:{line}: malformed row')
            uid=r['Player UID'].strip(); name=r['Player name']
            if not re.fullmatch(r'[0-9]+',uid) or uid in seen or not name.strip(): raise ValueError(f'{path.name}:{line}: invalid or duplicate player UID/name')
            seen.add(uid)
            rank=number(r['Rank'],'Rank'); weekly=number(r[cols[-1]],cols[-1]); daily=[number(r[c],c) for c in cols[3:9]]
            if rank is not None and rank<1: raise ValueError(f'{path.name}:{line}: invalid rank')
            rows.append({'id':uid,'name':name,'rank':rank,'weekly':weekly,'daily':daily})
        if not rows: raise ValueError(f'{path.name}: empty week')
    return {'start':start.isoformat(),'rows':rows}

def load(dest):
    if not dest.exists(): return {'schema':1,'weeks':[]}
    raw=dest.read_text(encoding='utf-8')
    if not raw.startswith(PREFIX) or not raw.rstrip().endswith(';'): raise ValueError('Invalid existing history')
    result=json.loads(raw[len(PREFIX):].rstrip()[:-1])
    if result.get('schema')!=1: raise ValueError('Unsupported data schema')
    return result

def main():
    p=argparse.ArgumentParser(description=__doc__); p.add_argument('csv',nargs='+'); p.add_argument('--output',type=Path,default=DEST); p.add_argument('--replace',action='store_true',help='Explicitly allow replacing a week with changed data'); args=p.parse_args()
    paths=[]
    for pat in args.csv:
        matches=glob.glob(pat)
        if not matches: raise ValueError(f'No files match {pat}')
        paths.extend(Path(x) for x in sorted(matches))
    history=load(args.output); weeks={w['start']:w for w in history['weeks']}; batch={}
    for path in paths:
        week=read_csv(path); key=week['start']
        if key in batch and batch[key]!=week: raise ValueError(f'Conflicting inputs for {key}')
        batch[key]=week
        if key in weeks and weeks[key]!=week and not args.replace: raise ValueError(f'{key} already exists with different data; use --replace to confirm')
        weeks[key]=week
        print(f'{key}: {len(week["rows"])} rows, {sum(r["weekly"] is not None for r in week["rows"])} weekly scores')
    result={'schema':1,'weeks':[weeks[k] for k in sorted(weeks)]}
    args.output.parent.mkdir(parents=True,exist_ok=True)
    # External JS works both locally (file://) and on static hosting. Escape JS line separators.
    content=PREFIX+json.dumps(result,ensure_ascii=True,separators=(',',':'))+';\n'
    fd,temp=tempfile.mkstemp(dir=args.output.parent,prefix='.history-',text=True)
    try:
        with os.fdopen(fd,'w',encoding='utf-8',newline='\n') as f:f.write(content)
        os.replace(temp,args.output)
    finally:
        if os.path.exists(temp):os.unlink(temp)
    print(f'{len(weeks)} weeks, {len({r["id"] for w in weeks.values() for r in w["rows"]})} unique players')
if __name__=='__main__':
    try:main()
    except (ValueError,OSError) as exc:print(f'Error: {exc}',file=sys.stderr);sys.exit(1)
