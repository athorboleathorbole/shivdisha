# Ajit approved 2026-11-22 ("ho"): apply 6 source-verified तफावत corrections, remove wrong 17 June dainik item
import json
D='/mnt/project-files/student-portal/data/'
F={'pbol':'bharti_ol.json','pol':'police_ol.json','chalu':'chalu2026.json','dainik':'dainik.json'}
FIX=[
('chalu:intl:9','जून 2026 मध्ये पूर्ण','27 जानेवारी 2026 रोजी पूर्ण (नवी दिल्लीतील भारत-EU शिखर परिषदेत घोषणा)'),
('dainik:m202610:33','41 मराठी चित्रपट','33 मराठी चित्रपट'),
('dainik:m202606:82','देशातील 551 केंद्रांवर आणि परदेशातील 14 शहरांमध्ये','देशातील 551 शहरांमध्ये आणि परदेशातील 14 शहरांमध्ये'),
('dainik:m202606:41','परदेशातील १४ केंद्रांवर','परदेशातील १४ शहरांमध्ये'),
('chalu:nat:37','परदेशातील 14 केंद्रे','परदेशातील 14 शहरे'),
('chalu:env:4','सुमारे 254 GW (जगात चौथा)','सुमारे 254 GW (2025 मध्ये जगात चौथा; IRENA 2026 नुसार आता तिसरा)'),
('pbol:270','महाराष्ट्रातील सर्वात कमी तालुक्यांची','मुंबई शहर व मुंबई उपनगर वगळता महाराष्ट्रातील सर्वात कमी तालुक्यांची'),
('pbol:12','एकूण १३ पोलीस परिमंडळे (Zones) आहेत','पूर्वी १३ पोलीस परिमंडळे (Zones) होती; १२ डिसेंबर २०२५ च्या शासन निर्णयानुसार आता ५ प्रादेशिक विभाग व १५ परिमंडळे आहेत'),
('pol:cp:2','13 परिमंडळे + 2 नवीन परिमंडळे','15 परिमंडळे (पूर्वीची 13 + 2 नवीन; शासन निर्णय 12 डिसेंबर 2025)'),
('pol:cp:88','13 + 2 नवीन','15 (पूर्वीची 13 + 2 नवीन; शासन निर्णय 12 डिसेंबर 2025)'),
]
DEL=('dainik:m202606:52','भारत-युरोपियन युनियन मुक्त व्यापार करारासाठीच्या वाटाघाटी पूर्ण झाल्या')
data={k:json.load(open(D+v)) for k,v in F.items()}
def get(id_):
    p=id_.split(':'); d=data[p[0]]
    if p[0]=='pbol': return d['items'][int(p[1])],'t'
    c=next(c for c in d['categories'] if c['id']==p[1]); return c['items'][int(p[2])],None
for id_,old,new in FIX:
    it,k=get(id_)
    if k: assert it[k].count(old)==1,(id_,it[k]); it[k]=it[k].replace(old,new)
    else:
        j=0 if old in it[0] else 1; assert it[j].count(old)==1,(id_,it); it[j]=it[j].replace(old,new)
    print('fixed',id_)
p=DEL[0].split(':'); c=next(c for c in data['dainik']['categories'] if c['id']==p[1])
assert DEL[1] in c['items'][int(p[2])][0]; c['items'].pop(int(p[2])); print('removed',DEL[0])
for k,v in F.items():
    d=data[k]; d['asOf']='2026-11-22'
    json.dump(d,open(D+v,'w'),ensure_ascii=False,indent=None if k=='pbol' else (1 if k in('pol','chalu') else 0))
