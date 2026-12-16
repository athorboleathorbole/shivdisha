import json,glob,re
A={a['id']:a for a in json.load(open('all.json'))}
SRC={"dainik":"दैनंदिन चालू घडामोडी","chalu":"चालू घडामोडी 2026","gk":"सामान्य ज्ञान","ppol":"मागील प्रश्नपत्रिका → पोलीस प्रशासन","pbol":"मागील प्रश्नपत्रिका → पोलीस भरती (जिल्हानिहाय)","prol":"मागील प्रश्नपत्रिका → राज्यसेवा/सरळसेवा (जिल्हानिहाय)","pol":"पोलीस भरती → पोलीस प्रशासन (वन-लायनर)"}
items=[];bad=0;seen=set()
for f in sorted(glob.glob('out_*.jsonl')):
    for line in open(f):
        line=line.strip()
        if not line: continue
        o=json.loads(line); ents=[]
        for e in o['entries']:
            a=A.get(e['id'])
            if not a: bad+=1; continue
            t=a['text']
            ents.append(dict(src=a['src'],sec=a['cat'],text=t,says=e.get('says','')))
        ids=set(e['id'] for e in o['entries'] if e['id'] in A)
        if len(ents)<2: continue
        hit=next((x for x in items if x['_ids']&ids and x['_f']!=f),None)
        if hit:
            for i,e in zip([e['id'] for e in o['entries'] if e['id'] in A],ents):
                if i not in hit['_ids']: hit['entries'].append(e); hit['_ids'].add(i)
            if not hit['correct'] and o.get('correct'): hit['correct']=o['correct']; hit['basis']=o.get('basis','')
            continue
        items.append(dict(topic=o['topic'],entries=ents,correct=o.get('correct',''),basis=o.get('basis',''),_ids=ids,_f=f,_ap=o.get('applied','')))
for x in items:
    x.pop('_ids'); x.pop('_f'); ap=x.pop('_ap')
    if ap: x['fixed']=ap
out=dict(asOf="2026-11-22",note="पोर्टलमधील दैनंदिन चालू घडामोडी, चालू घडामोडी 2026, सामान्य ज्ञान, मागील प्रश्नपत्रिका आणि पोलीस प्रशासन वन-लायनर यांत एकाच गोष्टीबद्दल वेगवेगळी माहिती आढळलेल्या नोंदी. हिरव्या रंगात अधिकृत स्रोतातून तपासलेली योग्य माहिती दिली आहे. ‘सर्व विभागांत दुरुस्त केले’ असे लिहिलेल्या नोंदींतील जुनी माहिती फक्त संदर्भासाठी आहे. जिथे योग्य माहिती निश्चित नाही त्या नोंदी तशाच ठेवल्या आहेत.",sources=SRC,items=items)
json.dump(out,open('/mnt/project-files/student-portal/data/tafavat.json','w'),ensure_ascii=False,indent=0)
print(len(items),'items; bad ids',bad, 'with correct', sum(1 for x in items if x['correct']))
