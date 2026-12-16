import json
D='/mnt/project-files/student-portal/data/'
out=[]
def gkstyle(f,tag):
    d=json.load(open(D+f))
    for c in d['categories']:
        for i,it in enumerate(c['items']):
            q,a=it[0],it[1]
            out.append(dict(id=f"{tag}:{c['id']}:{i}",src=tag,cat=c.get('name',''),text=(q+' — '+a) if a else q))
gkstyle('dainik.json','dainik'); gkstyle('chalu2026.json','chalu'); gkstyle('gk.json','gk')
gkstyle('police_pyq.json','ppol'); gkstyle('police_ol.json','pol')
for f,tag in [('bharti_ol.json','pbol'),('rajya_ol.json','prol')]:
    d=json.load(open(D+f))
    for i,it in enumerate(d['items']):
        out.append(dict(id=f"{tag}:{i}",src=tag,cat=it['j'],text=it['t']+' ['+it.get('e','')+']'))
json.dump(out,open('all.json','w'),ensure_ascii=False)
with open('all.txt','w') as fh:
    for o in out: fh.write(o['id']+'\t'+o['text'].replace('\n',' ')+'\n')
from collections import Counter; print(Counter(o['src'] for o in out), len(out))
