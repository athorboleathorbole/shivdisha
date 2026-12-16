# writes data/dainik_recent.json = last 21 days of data/dainik.json (fast first load); run after any dainik change
import json,datetime
D='/mnt/project-files/student-portal/data/'
g=json.load(open(D+'dainik.json'))
ds=[i[2] for c in g['categories'] for i in c['items'] if len(i)>2 and i[2]]
cut=(datetime.date.fromisoformat(max(ds))-datetime.timedelta(days=21)).isoformat()
cats=[]
for c in g['categories']:
    it=[i for i in c['items'] if len(i)>2 and i[2]>=cut]
    if it: cats.append({'id':c['id'],'name':c['name'],'items':it})
r={'asOf':g['asOf'],'note':g['note'],'recentFrom':cut,'total':sum(len(c['items']) for c in g['categories']),'categories':cats}
json.dump(r,open(D+'dainik_recent.json','w'),ensure_ascii=False,separators=(',',':'))
print('recent',sum(len(c['items']) for c in cats),'from',cut)
