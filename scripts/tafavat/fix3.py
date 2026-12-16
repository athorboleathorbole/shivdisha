# Ajit supplied resolutions 2026-11-22 for Sindhudurg, Blue Flag, SRPF Nagpur
import json
D='/mnt/project-files/student-portal/data/'
b=json.load(open(D+'bharti_ol.json')); p=json.load(open(D+'police_ol.json'))
def rep(it,k,old,new): assert it[k].count(old)==1,(it,old); it[k]=it[k].replace(old,new)
rep(b['items'][135],'t','जिल्ह्यात एकूण १३ पोलीस स्टेशन असून','जिल्ह्यात १३ नियमित पोलीस ठाणी व १ सायबर पोलीस ठाणे अशी एकूण १४ पोलीस ठाणी असून')
rep(b['items'][97],'t',"प्रमाणपत्र मिळाले आहे.","प्रमाणपत्र मिळाल्याचे ऑक्टोबर २०२५ मध्ये जाहीर झाले होते; मात्र २०२६–२७ च्या अंतिम आंतरराष्ट्रीय यादीत (FEE, डेन्मार्क) महाराष्ट्रातील गुहागर, लाडघर (रत्नागिरी) व श्रीवर्धन (रायगड) हे ३ किनारेच आहेत.")
rep(b['items'][508],'t','गट क्रमांक ४, नागपूरची स्थापना १९४७ मध्ये झाली (१ मे १९५९ ला स्वतंत्र गट).','गट क्रमांक ४ चे मुख्यालय नागपूर येथे आहे; SRPF ची स्थापना ६ मार्च १९४८ रोजी झाली.')
c=next(c for c in p['categories'] if c['id']=='sp'); it=c['items'][15]; assert it[1]=='14 ठाणी'; it[1]='14 ठाणी (13 नियमित + 1 सायबर पोलीस ठाणे)'
json.dump(b,open(D+'bharti_ol.json','w'),ensure_ascii=False)
json.dump(p,open(D+'police_ol.json','w'),ensure_ascii=False,indent=1)
print('ok')
