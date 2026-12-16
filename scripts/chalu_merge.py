import json,difflib,sys
sys.path.insert(0,'.')
from chalu_add import A
p='/mnt/project-files/student-portal/data/chalu2026.json'
d=json.load(open(p))
cats={c['id']:c for c in d['categories']}
allq=[(c['id'],q,a) for c in d['categories'] for q,a in c['items']]
drop={"कंटेनर उत्पादन प्रोत्साहन योजना","प्रधानमंत्री विकसित ग्राम स्वराज योजना तरतूद","फिजी","फिफा विश्वचषक 2026 यजमान","भारताचे नौदल प्रमुख","मूडीजचा भारताचा चालू आर्थिक वर्ष विकासदर अंदाज (नोव्हें. 2026)"}
added=0
for cid,q,a in A:
    if q in drop: continue
    best=max(allq,key=lambda x:difflib.SequenceMatcher(None,x[1],q).ratio())
    r=difflib.SequenceMatcher(None,best[1],q).ratio()
    if r>0.75: print('SIM %.2f'%r,q,'||',best[1],'=',best[2])
    if '--dry' in sys.argv: continue
    if q=="100 वे अखिल भारतीय मराठी साहित्य संमेलन – स्थळ व तारीख":
        for it in cats['mh']['items']:
            if it[0]=="100 वे अखिल भारतीय मराठी साहित्य संमेलन": it[1]=a
        continue
    cats[cid]['items'].insert(0,[q,a]); added+=1
if '--dry' not in sys.argv:
    for it in cats['who']['items']+cats['appt']['items']+cats['def']['items']:
        if it[0]=='भारताचे नवे नौदल प्रमुख': it[1]='ॲडमिरल कृष्णा स्वामीनाथन'; print('navy fixed')
    d['asOf']='2026-11-22'
    if 'दैनंदिन चालू घडामोडी" मधून' not in d['note']:
        d['note']=d['note'].rstrip()+' जून ते नोव्हेंबर 2026 मधील नव्या नोंदी "दैनंदिन चालू घडामोडी" मधून घेतल्या आहेत.'
    json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
    print('added',added,'total',sum(len(c['items']) for c in d['categories']))
