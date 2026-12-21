(()=>{
const labels=new Map(Object.entries({
 "नवीन भरती": "New vacancies",
 "प्रवेश परीक्षा": "Entrance exams",
 "पात्रतेनुसार सरकारी नोकऱ्या": "Jobs by qualification",
 "मोफत प्रशिक्षण देणाऱ्या शासकीय संस्था": "Free training",
 "शिष्यवृत्ती, कर्ज आणि इंटर्नशिप": "Scholarships, loans and internships",
 "दाखले व प्रमाणपत्रे": "Documents and certificates",
 "अभ्यासाची तयारी": "Study resources",
 "कौशल्य कोर्सेस आणि खासगी नोकऱ्या": "Skills and private jobs",
 "करिअर निवड": "Careers",
 "उद्योग आणि स्टार्टअप": "Business and startups",
 "मदत आणि सुरक्षा": "Help and safety",
 "महाराष्ट्र पोलीस भरती: शून्यापासून खाकी वर्दीपर्यंत": "Police recruitment",
 "महत्त्वाच्या परीक्षांचा अभ्यासक्रम": "Syllabus",
 "मागील प्रश्नपत्रिका": "Past papers",
 "आजची सराव चाचणी": "Daily practice",
 "पूर्ण सराव परीक्षा व विषयवार सराव": "Mock exams",
 "चालू घडामोडी टेस्ट: दैनिक, साप्ताहिक, मासिक व वार्षिक": "Current affairs tests",
 "🏆 साप्ताहिक लीडरबोर्ड": "Weekly rankings",
 "माझी प्रगती": "My progress",
 "परीक्षा कॅलेंडर व उलटी गणना": "Exam calendar",
 "माझे चुकलेले प्रश्न": "Review mistakes",
 "उत्तरलेखन सराव": "Writing practice",
 "माझी उजळणी": "Revision",
 "दैनंदिन चालू घडामोडी": "Daily news",
 "चालू घडामोडी 2026: भारत व महाराष्ट्र": "Current affairs 2026",
 "माझा जिल्हा": "Districts",
 "रोजचा 10 मिनिटांचा डोस": "Daily 10-minute challenge",
 "माझा अभ्यास आराखडा": "Study plan",
 "मागील प्रश्नपत्रिका विश्लेषण": "Past paper analysis",
 "AI शंका-समाधान": "Ask AI",
 "वय व पात्रता तपासणी: माझ्यासाठी नोकऱ्या": "Job matches",
 "माझे लक्ष्य": "My goal",
 "माहितीचा अधिकार 2005 व महाराष्ट्र लोकसेवा हक्क 2015": "Information and service rights",
 "भारतीय राज्यघटना": "Constitution of India",
 "महाराष्ट्र विशेष सामान्य ज्ञान": "Maharashtra GK",
 "तलाठी, ग्रामसेवक व जिल्हा परिषद भरती": "Local recruitment",
 "अग्निवीर व सैन्य भरती": "Agniveer and defence",
 "व्याकरण सराव: रोज 10 प्रश्न": "Grammar practice",
 "अभ्यास टायमर": "Focus timer",
 "योजना कोश": "Government schemes",
 "चालू घडामोडी 2026: वार्षिक संकलन": "Yearbook 2026",
 "वेबसाइट धोरणे": "Website policies",
 "प्रश्न विचारा / चूक कळवा": "Feedback",
 "माझी अभ्यासिका": "My workspace",
 "🏠 मुख्यपृष्ठ": "Home",
 "🎯 माझे लक्ष्य": "My goal",
 "⏱️ रोजचा 10 मिनिटांचा डोस": "Daily 10-minute challenge",
 "📖 अभ्यास व लेक्चर्स": "Study resources",
 "⏲️ अभ्यास टायमर": "Focus timer",
 "📈 माझी प्रगती": "My progress",
 "🔁 माझी उजळणी": "Revision",
 "💡 सामान्य ज्ञान": "General knowledge",
 "📢 नवीन भरती": "Recruitment",
 "✅ पात्रतेनुसार नोकऱ्या": "Jobs by qualification",
 "🧮 वय व पात्रता तपासणी": "Job matches",
 "📅 परीक्षा कॅलेंडर": "Exam calendar",
 "📋 अभ्यासक्रम": "Syllabus",
 "👮 पोलीस भरती": "Police recruitment",
 "🏡 तलाठी व ग्रामसेवक": "Local recruitment",
 "🎖️ अग्निवीर व सैन्य भरती": "Agniveer and defence",
 "📄 मागील प्रश्नपत्रिका": "Past papers",
 "🚪 प्रवेश परीक्षा": "Admissions",
 "✍️ सराव चाचणी": "Practice",
 "📝 पूर्ण सराव परीक्षा": "Mock exams",
 "🔤 व्याकरण सराव (रोज 10)": "Grammar practice",
 "🖊️ उत्तरलेखन सराव": "Writing practice",
 "❌ चुकलेले प्रश्न": "Review mistakes",
 "🗞️ दैनंदिन चालू घडामोडी": "Daily news",
 "🎯 चालू घडामोडी टेस्ट": "Current affairs tests",
 "📆 चालू घडामोडी 2026": "Current affairs 2026",
 "📚 2026 वार्षिक संकलन": "Yearbook 2026",
 "🧭 करिअर निवड": "Careers",
 "🛠️ कौशल्य व नोकरी": "Skills and private jobs",
 "🚀 उद्योग व स्टार्टअप": "Business and startups",
 "🎓 शिष्यवृत्ती व इंटर्नशिप": "Scholarships, loans and internships",
 "🏫 मोफत प्रशिक्षण": "Free training",
 "📑 दाखले व प्रमाणपत्रे": "Documents and certificates",
 "🗂️ योजना कोश": "Government schemes",
 "🆘 मदत व सुरक्षा": "Help and safety",
 "💬 प्रश्न / अभिप्राय": "Feedback",
 "📜 वेबसाइट धोरणे": "Website policies",
 "📖 आजचा अभ्यास": "Study",
 "🎯 परीक्षा तयारी": "Exam prep",
 "📢 भरती": "Jobs",
 "🧭 करिअर": "Careers",
 "📰 चालू घडामोडी": "News",
 "🛟 दाखले व मदत": "Help",
 "माझ्या अर्जांत जोडा": "Track application",
 "महत्त्वाचे विभाग": "Explore topics",
 "अर्ज बंद": "Closed",
 "शेवटची तारीख": "Closing date",
 "माहितीचा स्रोत": "Source",
 "मुख्यपृष्ठ": "Home",
 "भरती": "Jobs",
 "सराव": "Practice",
 "प्रवेश": "Admissions",
 "सर्व": "All",
 "पुढे": "Next",
 "मागे": "Back",
 "तारीख": "Date",
 "शिक्षण": "Education",
 "जिल्हा": "District",
 "शोधा": "Search",
 "शिवमित्र उघडा": "Open Shivmitra",
 "चाचणीची तारीख निवडा": "Select test date",
 "सामान्य ज्ञान चाचणी": "General knowledge",
 "इंग्रजी चाचणी": "English",
 "मराठी व्याकरण चाचणी": "Marathi grammar",
 "चालू घडामोडी चाचणी": "Current affairs",
 "पोलीस भरती चाचणी": "Police recruitment",
 "अंकगणित व बुद्धिमत्ता एकत्रित चाचणी": "Arithmetic and reasoning",
 "आज / सुरू": "Today or in progress",
 "झाली": "Completed",
 "शेवटच्या तारखेची आठवण": "Deadline reminder",
 "अभ्यास घड्याळ": "Study timer",
 "अर्ज": "Apply",
 "नमुना": "Example"
}));
for(const [k,v] of Object.entries({
 "अखिल भारत": "All India",
 "माझी अभ्यासिका": "My workspace",
 "गणिताचा सराव": "Maths practice",
 "अर्जापूर्वी अधिकृत पात्रता आणि मुदत तपासा.": "Check eligibility and deadlines before applying.",
 "सामान्य निकष. सवलती, पद व वैद्यकीय अटींसाठी चालू अधिकृत जाहिरात तपासा.": "General criteria. Check the current notice for relaxations and medical requirements.",
 "शिक्षण कर्ज": "Education loans",
 "वसतिगृह व परदेशी शिक्षण": "Hostels and overseas study",
 "निकाली": "Resolve",
 "चाचण्या": "Tests",
 "जिल्हे": "Districts",
 "पडताळणी बाकी": "Pending review",
 "जाहिरात तपासणी": "Notice review",
 "संमती दिलेल्या विद्यार्थ्यांचा सराव": "Opted-in practice activity",
 "मुदत संपली": "Expired",
 "तारीख तपासा": "Check date",
 "स्रोत": "Source",
 "नोंद झाली": "Submitted",
 "पुन्हा प्रयत्न करा": "Retry",
 "अंतर (m)": "Distance (m)",
 "वेळ (s)": "Time (s)",
 "गोळाफेक · 15": "Shot put · 15",
 "उंची / Height (cm)": "Height (cm)",
 "शिवदिशा पोर्टल": "Shivdisha portal",
 "उदा. टक्केवारी कशी काढतात?": "How do I calculate percentages?",
 "आज काय शिकलात?": "What did you learn today?",
 "प्रश्न, विभाग व दुरुस्तीचा स्रोत लिहा. वैयक्तिक माहिती टाळा.": "Include the question, section and source. Do not include personal information.",
 "जळगाव": "Jalgaon",
 "दहा वर्षांचे पेपर": "Ten years of papers",
 "पोलीस निकाल व कटऑफ": "Police results and cutoffs",
 "UPSC · २०१७–२०२६ प्रश्नपत्रिका": "UPSC · 2017–2026 papers",
 "शिवदिशा": "Shivdisha",
 "नोकऱ्या": "Jobs",
 "करिअर": "Careers",
 "शिष्यवृत्ती": "Scholarships",
 "मुंबई शहर": "Mumbai City",
 "मुंबई उपनगर": "Mumbai Suburban",
 "ठाणे": "Thane",
 "पालघर": "Palghar",
 "रायगड": "Raigad",
 "रत्नागिरी": "Ratnagiri",
 "सिंधुदुर्ग": "Sindhudurg",
 "पुणे": "Pune",
 "सातारा": "Satara",
 "सांगली": "Sangli",
 "सोलापूर": "Solapur",
 "कोल्हापूर": "Kolhapur",
 "नाशिक": "Nashik",
 "धुळे": "Dhule",
 "नंदुरबार": "Nandurbar",
 "अहिल्यानगर": "Ahilyanagar",
 "छत्रपती संभाजीनगर": "Chhatrapati Sambhajinagar",
 "जालना": "Jalna",
 "बीड": "Beed",
 "धाराशिव": "Dharashiv",
 "लातूर": "Latur",
 "नांदेड": "Nanded",
 "परभणी": "Parbhani",
 "हिंगोली": "Hingoli",
 "अमरावती": "Amravati",
 "अकोला": "Akola",
 "वाशिम": "Washim",
 "यवतमाळ": "Yavatmal",
 "बुलढाणा": "Buldhana",
 "नागपूर": "Nagpur",
 "वर्धा": "Wardha",
 "भंडारा": "Bhandara",
 "गोंदिया": "Gondia",
 "चंद्रपूर": "Chandrapur",
 "गडचिरोली": "Gadchiroli",
 "बँक ऑफ महाराष्ट्र": "Bank of Maharashtra",
 "जनरलिस्ट ऑफिसर (स्केल II)": "Generalist Officer (Scale II)",
 "कोणत्याही शाखेची पदवी किंवा CA; शिवाय बँकेत अधिकारी पदावर किमान 3 वर्षांचा अनुभव": "Degree in any discipline or CA, plus at least three years as a bank officer.",
 "मूळ वेतन ₹६४,८२०–९३,९६० दरमहा, भत्ते वेगळे": "Monthly basic pay ₹64,820–93,960 plus allowances",
 "UPSC": "UPSC",
 "असिस्टंट लेजिस्लेटिव्ह कौन्सेल (भारतीय विधी सेवा, ग्रेड IV), जाहिरात क्र. 15/2026": "Assistant Legislative Counsel (Grade IV, Indian Legal Service) · 15/2026",
 "कायद्याची पदवी व जाहिरातीत दिलेला अनुभव": "Law degree and experience specified in the notice.",
 "सातवा वेतन आयोग · स्तर ११": "7th CPC · Pay Level 11",
 "कर्मचारी राज्य विमा महामंडळ (ESIC)": "ESIC",
 "विमा वैद्यकीय अधिकारी (IMO) ग्रेड II": "Insurance Medical Officer Grade II",
 "MBBS; UPSC CMSE-2025 च्या प्रतिभा सेतू यादीत नाव आवश्यक": "MBBS and inclusion in the UPSC CMSE 2025 Pratibha Setu list.",
 "स्तर १० · ₹५६,१००–१,७७,५०० दरमहा व लागू NPA": "Level 10 · ₹56,100–1,77,500 per month plus applicable NPA",
 "NABARD": "NABARD",
 "असिस्टंट मॅनेजर (ग्रेड A): RDBS, राजभाषा, प्रोटोकॉल व सुरक्षा": "Assistant Manager Grade A · RDBS, Rajbhasha, Protocol and Security",
 "RDBS: किमान 60% गुणांसह पदवी (SC/ST/दिव्यांग 55%) किंवा 55% सह पदव्युत्तर/MBA/PGDM, किंवा CA/CS/ICWA; इतर शाखांसाठी अधिसूचनेनुसार": "RDBS • Degree with 60% (55% for SC, ST or PwD), postgraduate degree, MBA or PGDM with 55%, or CA, CS or ICWA. Check the notice for other streams.",
 "चालू भरतीचे वेतन अधिकृत सूचनेत तपासा.": "Check the Grade A notice for the current pay scale.",
 "NDA & NA (I) आणि CDS (I) 2027": "NDA & NA (I) and CDS (I) 2027",
 "NDA: 12 वी; CDS: पदवी": "NDA • Class 12. CDS • Degree. Check service-specific requirements.",
 "NDA/NA · अधिकारी प्रशिक्षणातील निश्चित विद्यावेतन ₹५६,१०० दरमहा. CDS साठी स्वतंत्र जाहिरात तपासा.": "NDA/NA officer training stipend ₹56,100 per month. Check the separate CDS notice.",
 "नागरी सेवा (CSE) व IFS पूर्व परीक्षा 2027": "Civil Services and Indian Forest Service prelims 2027",
 "पदवी": "Degree. Check service-specific requirements.",
 "सेवा व पदानुसार वेतन बदलते.": "Pay depends on service and post."
}))labels.set(k,v);
const attrs=new WeakMap();
function updateAttributes(){
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){
  const old=attrs.get(el)||{};
  for(const attr of ['placeholder','aria-label','title']){
   const v=el.getAttribute(attr);
   if(!v)continue;
   if(!active&&old[attr]&&labels.get(old[attr])===v)el.setAttribute(attr,old[attr]);
   else if(active&&labels.has(v)){old[attr]=v;el.setAttribute(attr,labels.get(v))}
  }
  attrs.set(el,old);
 }
}
// Translate visible text in place on the device. Never post student data to a translation service.
const originals=new WeakMap(),translated=new Map();
let active=false,engine,run=0,timer;
const banner=document.createElement('div');
banner.id='language-status';banner.className='wrap';banner.hidden=true;
document.querySelector('main').prepend(banner);
function replace(node,from,to){
 if(!active||!node.isConnected||node.data!==from||!to||from===to)return;
 originals.set(node,{from,to});node.data=to;
}
async function refresh(){
 const current=++run;updateAttributes();
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const pending=[];
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  const el=n.parentElement,raw=n.data,key=raw.trim(),old=originals.get(n);
  if(!el||el.closest('script,style,textarea,code,[contenteditable],#language-status,[translate=no]'))continue;
  if(old?.to===raw){if(!active){originals.delete(n);n.data=old.from}continue}
  if(!active||!/[ऀ-ॿ]/.test(key))continue;
  const value=labels.get(key)||translated.get(key);
  if(value)replace(n,raw,raw.replace(key,()=>value));
  else if(!el.closest('[hidden]')&&el.getClientRects().length)pending.push([n,raw,key]);
 }
 if(!active||!engine)return;
 for(const [node,raw,key] of pending){
  if(run!==current||!active)return;
  try{
   const answer=translated.get(key)||await engine.translate(key);
   if(!active||run!==current)return;
   if(translated.size>5000)translated.clear();
   translated.set(key,answer);replace(node,raw,raw.replace(key,()=>answer));
  }catch{banner.textContent='Some passages could not be translated. Check the original Marathi.';return}
 }
}
function schedule(){clearTimeout(timer);timer=setTimeout(refresh,140)}
new MutationObserver(changes=>{
 if(active&&changes.some(c=>c.type!=='characterData'||originals.get(c.target)?.to!==c.target.data))schedule();
}).observe(document.body,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden']});
window.sdLanguage=async(enabled,gesture=false)=>{
 active=enabled;document.documentElement.lang=enabled?'en':'mr';banner.hidden=!enabled;
 if(!enabled){refresh();return}
 banner.textContent='English navigation. For untranslated text, use your browser’s Translate option.';
 refresh();
 if(!window.Translator)return;
 const options={sourceLanguage:'mr',targetLanguage:'en'};
 try{
  if(!engine){
   if(!gesture&&await Translator.availability(options)!=='available')return;
   engine=await Translator.create(options);
  }
  if(active){banner.textContent='On-device English translation. Check official notices in the original language.';schedule()}
 }catch{}
};
try{window.sdLanguage(JSON.parse(localStorage.getItem('sd-en'))===true)}catch{}
})();
