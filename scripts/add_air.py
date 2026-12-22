# usage: python3 add_air.py items.txt   (lines: YYYY-MM-DD | statement); writes data/dainik.json, month-wise categories, newest first
import json,sys,re
SUF=re.compile(r'\s*\((आकाशवाणी[^)]*|PIB)\)')  # साइटवर स्रोताचा उल्लेख नको
f='/mnt/project-files/student-portal/data/dainik.json'
g=json.load(open(f))
MN=['जानेवारी','फेब्रुवारी','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टेंबर','ऑक्टोबर','नोव्हेंबर','डिसेंबर']
M=['जाने.','फेब्रु.','मार्च','एप्रिल','मे','जून','जुलै','ऑग.','सप्टें.','ऑक्टो.','नोव्हें.','डिसें.']
rows={}  # id -> list of (date, text)
for c in g['categories']:
    for i in c['items']: rows.setdefault((i[2][:7] if len(i)>2 and i[2] else c['id'][1:5]+'-'+c['id'][5:7]),[]).append((i[2] if len(i)>2 else '',i[0])+((i[3],) if len(i)>3 and i[3] else ()))
have={r[1] for v in rows.values() for r in v}; n=0
for ln in open(sys.argv[1]):
    if '|' not in ln: continue
    d,t=[x.strip() for x in ln.split('|',1)]; t=SUF.sub('',t); y,m,dd=d.split('-')
    s=f"({int(dd)} {M[int(m)-1]} {y}) {t}"
    if s in have: continue
    rows.setdefault(f"{y}-{m}",[]).append((d,s)); have.add(s); n+=1
cats=[]
for k in sorted(rows,reverse=True):
    y,m=k.split('-'); it=sorted(rows[k],key=lambda x:x[0],reverse=True)
    cats.append({'id':'m'+y+m,'name':f"{MN[int(m)-1]} {y}",'items':[[r[1],'',r[0]]+([r[2]] if len(r)>2 else []) for r in it]})
g['categories']=cats
ds=[r[0] for v in rows.values() for r in v if r[0]]
if ds: g['asOf']=max(ds)
json.dump(g,open(f,'w'),ensure_ascii=False,indent=0); print('added',n,'total',sum(len(c['items']) for c in cats))
import subprocess; subprocess.run(['python3','/mnt/project-files/student-portal/scripts/make_recent.py'])
