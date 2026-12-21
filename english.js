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
 const current=++run;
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
