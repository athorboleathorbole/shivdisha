(()=>{
'use strict';
const $=id=>document.getElementById(id), root=$('campus');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{alert('ब्राउझरमध्ये जागा नाही. बदल जतन झाले नाहीत.');return false}};
const iso=(n=0)=>new Date(Date.now()+19800000+n*86400000).toISOString().slice(0,10);
const day=()=>Math.floor((Date.now()+19800000)/86400000);
const link=(url,t)=>/^(https:\/\/|#|\/api\/student\/login$)/.test(url)?'<a class="sd-link" href="'+esc(url)+'">'+esc(t)+'</a>':'';
const btn=(id,t)=>'<button type="button" id="'+id+'">'+esc(t)+'</button>';
const box=(title,content)=>'<div class="sd-box"><h3>'+esc(title)+'</h3>'+content+'</div>';
const row=html=>'<div class="sd-row">'+html+'</div>';
const grid=html=>'<div class="sd-grid">'+html+'</div>';
const field=(id,label,type='text',value='',extra='')=>'<label>'+label+'<input id="'+id+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
const select=(id,t,items,val)=>'<label>'+t+'<select id="'+id+'">'+items.map((s,i)=>'<option value="'+i+'" '+(i==val?'selected':'')+'>'+esc(s)+'</option>').join('')+'</select></label>';
const call=async(op,data)=>{
 const res=await fetch('/api/student/'+op,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{});
 if(!res.ok){if(res.status===401){me.signed=false;me.admin=false;draw()}throw Error(res.status)}
 return res.json();
};
const files={};
async function read(name){
 if(!files[name])files[name]=fetch('/data/'+name+'.json').then(r=>{if(!r.ok)throw Error();return r.json()}).catch(e=>{delete files[name];throw e});
 return files[name];
}
let en=get('sd-en',false),me={},tab=0,poll=0,view=0;
const t=(a,b)=>en?b:a;
function theme(){
 for(const k of ['dark','lite'])document.documentElement.classList.toggle('sd-'+k,get('sd-'+k,false));
}
theme();
function hero(){
 $('welcome').innerHTML='<div class="sd-hero"><small>शिवदिशा  /  '+new Date().toLocaleDateString(en?'en-IN':'mr-IN',{dateStyle:'long',timeZone:'Asia/Kolkata'})+'</small><h2>'+t('आज काय शिकणार?','What will you learn today?')+'</h2><p>'+t('तुमचा अभ्यास आराखडा, भरतीचे अर्ज आणि सरावाचे गुण एकाच ठिकाणी.','Your study plan, applications and practice scores in one place.')+'</p>'+row(link('#campus',t('माझी अभ्यासिका →','My dashboard →'))+link('#sarav',t('आजची चाचणी','Daily quiz'))+link('#majhyanokrya',t('माझ्यासाठी नोकऱ्या','Job matches'))+btn('sd-lang',en?'मराठी':'English'))+'</div>';
 $('sd-lang').onclick=()=>{en=!en;save('sd-en',en);hero();draw();account();window.sdLanguage(en,true)};
}
hero();
function draw(){
 clearTimeout(poll);view++;
 const names=en?['Overview','Jobs','Library','Shivmitra','Live quiz','Physical test','Scholarships','Report']:['माझी प्रगती','भरती','अभ्यासिका','शिवमित्र','लाइव्ह क्विझ','मैदानी चाचणी','शिष्यवृत्ती','चूक कळवा'];
 names.push(t("मागील कटऑफ","Past cutoffs"));
 names.push(t('१० वर्षांचे पेपर','10 years of papers'),t('पोलीस निकाल','Police results'),t('डेटा सिंक','Data transfer'));
 if(me.admin)names.push('Admin');
 if(!names[tab])tab=0;
 root.innerHTML='<div class="sd-hero"><small>शिवदिशा / STUDY</small><h2>'+names[tab]+'</h2>'+row(btn('sd-en',en?'मराठी':'English')+btn('sd-dark',t('रंग बदला','Theme'))+btn('sd-lite',get('sd-lite',false)?'Full mode':'Lite mode')+(me.signed?btn('sd-out',t('बाहेर पडा','Sign out')):me.ready?link('/api/student/login','Google Login'):''))+'</div><div class="sd-nav">'+names.map((n,i)=>'<button data-sd="'+i+'" aria-pressed="'+(i===tab)+'">'+n+'</button>').join('')+'</div><div id="sd-page" aria-live="polite">…</div>';
 root.querySelectorAll('[data-sd]').forEach(b=>b.onclick=()=>{tab=+b.dataset.sd;if(location.hash.startsWith('#campus/'))history.replaceState(null,'','#campus');draw()});
 $('sd-en').onclick=$('sd-lang').onclick;
 for(const k of ['dark','lite'])$('sd-'+k).onclick=()=>{save('sd-'+k,!get('sd-'+k,false));theme();draw()};
 if($('sd-out'))$('sd-out').onclick=async()=>{try{await call('logout',{});location.replace('/')}catch{alert('Sign out failed')}};
 const page=$('sd-page');
 Promise.resolve().then(()=>[dashboard,jobs,library,assistant,live,fitness,aid,report,references,papers,policeResults,transfer,admin][tab](page)).catch(()=>{
  page.innerHTML=box(t('माहिती लोड झाली नाही','Unable to load'),btn('sd-retry',t('पुन्हा प्रयत्न करा','Retry')));
  page.querySelector('button').onclick=draw;
 });
}
const records=()=>get('sd-results',[]);
const progress=()=>get('vd-study',{});
const tracked=()=>get('sd-tracked',[]);
function dashboard(p){
 const study=progress(),history=records(),goal=get('sd-goal',45),minutes=study[day()]||0;
 const days=Object.keys(study).filter(i=>i<=day()&&i>day()-30);
 const month=days.reduce((s,i)=>s+study[i],0),attempts=history.filter(h=>h.date>=iso(-29));
 const streak=get('vd-streak',{}),n=streak.last>=day()-1?streak.n:0;
 const total=attempts.reduce((s,x)=>s+x.total,0),correct=attempts.reduce((s,x)=>s+x.right,0);
 const stat=(n,l)=>box(l,'<span class="sd-stat">'+n+'</span>');
 const badges=[minutes>=goal?'🎯 '+t('दैनिक लक्ष्य','Daily goal'):'',n>=7?'🔥 7 '+t('दिवस','days'):'',total>=100?'🏅 100 '+t('प्रश्न','questions'):''].filter(Boolean);
 p.innerHTML='<p>'+t('अभ्यास व अर्ज या ब्राउझरमध्ये राहतात. डेटा सिंक विभागातून प्रत जतन करा.','Records are local unless you save a copy under Data transfer.')+'</p>'+
 grid(stat(minutes+' / '+goal,t('आजची मिनिटे','Minutes today'))+stat(n,t('सलग दिवस','Daily streak'))+stat(tracked().length,t('माझे अर्ज','Applications')))+
 box(t('आजचा अभ्यास','Today’s study'),'<progress max="'+goal+'" value="'+minutes+'"></progress>'+field('sd-target',t('दैनिक मिनिटे','Daily minutes'),'number',goal,'min="1" max="1440"')+row(btn('sd-save',t('जतन करा','Save'))+link('#timer','Focus timer')+link('#yojana',t('वेळापत्रक','Study plan'))+link('#dose',t('आजचे लक्ष्य','Daily challenge'))+link('#lakshya',t('परीक्षा निवडा','Select exam'))))+
 box(t('मागील ३० दिवस','Last 30 days'),'<div id="sd-print"><h3>शिवदिशा · '+iso(-29)+' — '+iso()+'</h3>'+month+t(' मिनिटे · ',' min · ')+attempts.length+t(' सराव चाचण्या · ',' practice tests · ')+correct+'/'+total+'<p>'+badges.join(' · ')+'</p>'+attempts.slice(0,12).map(x=>esc(x.date+' · '+x.name+' · '+x.right+'/'+x.total)).join('<br>')+'</div>'+btn('sd-summary',t('अहवाल PDF','Print report'))+(total>=20?btn('sd-cert',t('सराव सहभाग प्रमाणपत्र','Participation certificate')):''))+
 box(t('सराव आणि उजळणी','Practice and review'),row([['pariksha','Mock tests'],['chuk',t('चुकलेले प्रश्न','Retry mistakes')],['ujalni','Flashcards'],['pragati',t('विषयनिहाय प्रगती','Analysis')],['leaderboard',t('साप्ताहिक रँकिंग','Weekly rankings')],['prashnapatrika',t('जुन्या प्रश्नपत्रिका','Past papers')]].map(([a,b])=>link('#'+a,b)).join('')))+
 box(t('माझे प्रोफाइल','My profile'),row(link('#majhyanokrya',t('शिक्षण, वय, जिल्हा व सूचना','Education, age, district & alerts'))+link('#career',t('करिअर मार्गदर्शन','Careers')))+'<p>'+t('संमती दिल्यास प्रवेशानंतर चाचणीचे नाव व जिल्हा एकत्रित अहवालासाठी पाठवले जातील.','Opt in to share test name and district for aggregate counts when signed in.')+'</p>'+btn('sd-stat',get('sd-share',false)?'Sharing ON · बंद करा':'Sharing OFF · सुरू करा'));
 $('sd-save').onclick=()=>{const x=+$('sd-target').value;if(Number.isInteger(x)&&x>=1&&x<=1440){save('sd-goal',x);draw()}else $('sd-target').reportValidity()};
 $('sd-stat').onclick=()=>{save('sd-share',!get('sd-share',false));draw()};
 $('sd-summary').onclick=printBox;
 if($('sd-cert'))$('sd-cert').onclick=()=>{
 const name=prompt(t('प्रमाणपत्रावरील नाव','Name'));if(!name)return;
 const el=$('sd-print'),old=el.innerHTML;
 el.innerHTML='<h2>शिवदिशा · सराव सहभाग प्रमाणपत्र</h2><h3>'+esc(name)+'</h3><p>'+iso(-29)+' ते '+iso()+' या कालावधीत '+total+' प्रश्नांचा सराव पूर्ण केला.</p><p>या उपकरणावरील नोंदींवर आधारित स्वयंमूल्यांकन. शासकीय प्रमाणपत्र नाही.</p>';printBox();el.innerHTML=old;
 };
}
function printBox(){document.body.classList.add('sd-print');window.print();document.body.classList.remove('sd-print')}
window.addEventListener('practice-result',({detail})=>{
 save('sd-results',[{...detail,date:iso()},...records()].slice(0,500));
 if(me.signed&&get('sd-share',false))call('activity',{exam:detail.name,district:$('mj-dist')?.selectedOptions[0]?.textContent||''}).catch(()=>{});
});
function track(j){
 const a=tracked(),key=j.org+' · '+j.post+' · '+(j.last||'');
 if(!a.some(x=>x.key===key))save('sd-tracked',[{key,status:0},...a]);
 tab=1;location.hash='campus';draw();
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-track]');if(!b)return;
 try{track((await read('portal')).jobs[+b.dataset.track])}catch{alert('भरती लोड झाली नाही.')}
});
async function jobs(p){
 const data=await read('portal');if(!p.isConnected)return;
 const items=tracked(),states=en?['Saved','Applied','Admit card','Exam taken','Result']:['जतन केला','अर्ज केला','प्रवेशपत्र मिळाले','परीक्षा दिली','निकाल आला'];
 p.innerHTML=box(t('अर्ज नोंदवही','Application tracker'),items.map((x,i)=>select('stage'+i,esc(x.key),states,x.status)+btn('remove'+i,t('काढा','Remove'))).join('')||t('भरतीमधून अर्ज जतन करा.','Save a job below.'))+
 box(t('भरती शोध','Job search'),row(link('#majhyanokrya',t('वयोमर्यादा व सूचना','Age calculator & alerts'))+link('#patrata',t('पात्रता','Eligibility'))+link('#calendar',t('दिनदर्शिका','Calendar')))+
 field('sd-query',t('संस्था, जिल्हा किंवा पद','Organisation, district or role'))+select('sd-level',t('शिक्षण','Qualification'),['सर्व / All','10th','12th','ITI','Diploma','Graduate'],0)+field('sd-pay',t('किमान मासिक वेतन ₹','Minimum monthly pay ₹'),'number','','min="0"')+'<div id="sd-jobs"></div>')+
 box(t('अधिकृत प्रवेशपत्र, निकाल व शुद्धिपत्रके','Official exam notices and results'),row(link('https://mpsc.gov.in/','MPSC')+link('https://upsc.gov.in/','UPSC')+link('https://ssc.gov.in/','SSC')+link('#dakhle',t('कागदपत्रे','Documents'))));
 items.forEach((x,i)=>{
 $('stage'+i).onchange=e=>{x.status=+e.target.value;save('sd-tracked',items)};
 $('remove'+i).onclick=()=>{items.splice(i,1);save('sd-tracked',items);draw()};
 });
 function show(){
 const level=+$('sd-level').value,pay=+$('sd-pay').value,q=$('sd-query').value.trim().toLowerCase();
 const live=data.jobs.filter(j=>!j.last||j.last>=iso());
 const result=live.filter(j=>[true,j.level==='10th',j.level==='12th',/ITI|आयटीआय/i.test(j.qual),/diploma|पदविका|डिप्लोमा/i.test(j.qual),j.level==='graduate'][level]&&(!pay||j.salaryMin>=pay)&&[j.post,j.org,j.region,j.qual,j.postEn,j.orgEn,j.qualEn,'All India'].join(' ').toLowerCase().includes(q));
 $('sd-jobs').innerHTML=(pay?'<p>'+t('फक्त नमूद वेतन असलेल्या नोंदी.','Only listings with stated pay.')+'</p>':'')+(result.map((j,i)=>box(en&&j.postEn?j.orgEn+' · '+j.postEn:j.org+' · '+j.post,esc(en&&j.qualEn?j.qualEn:j.qual)+'<p>'+esc((en?j.payEnglish:j.payMarathi)||t('वेतन पडताळणी बाकी','Pay not verified'))+'</p>'+ (j.notice?link(j.notice,t('अधिकृत जाहिरात','Official notice')):'')+'<p>'+esc(j.last||j.lastText)+' · '+esc(en&&j.region==='अखिल भारत'?'All India':j.region)+'</p>'+row(link(j.apply||j.official,t('अधिकृत संकेतस्थळ','Official portal'))+btn('add'+i,t('जतन करा','Save'))))).join('')||t('जुळणारी भरती नाही.','No matching vacancies.'));
 result.forEach((j,i)=>$('add'+i).onclick=()=>track(j));
 }
 for(const id of ['sd-level','sd-query','sd-pay'])$(id).oninput=show;show();
}
function library(p){
 p.innerHTML=box(t('माझ्या नोट्स','My notes'),'<div id="sd-print"><textarea id="sd-text" rows="7" placeholder="आज काय शिकलात?">'+esc(get('sd-note',''))+'</textarea><div id="sd-copy" hidden></div></div>'+row(btn('sd-say',t('ऐका','Read aloud'))+btn('sd-stop',t('थांबा','Stop'))+btn('sd-pdf','PDF'))+'<output id="sd-saved"></output>')+
 box(t('अभ्यास साहित्य','Study resources'),row(link('#abhyas',t('पुस्तके आणि लेक्चर्स','Books & lectures'))+link('#prashnapatrika',t('प्रश्नपत्रिका','Past papers'))+link('#ujalni','Flashcards')+link('https://books.ebalbharati.in/','eBalbharati')+link('https://ncert.nic.in/textbook.php','NCERT')+link('#timer',t('अभ्यास घड्याळ','Focus timer'))))+
 box(t('चालू घडामोडी','Current affairs'),row(link('#dainik',t('आजच्या बातम्या','Daily news'))+link('#catest',t('दैनिक व साप्ताहिक सराव','Daily & weekly tests'))+link('#chalu',t('वार्षिक संच','Yearbook'))+link('https://www.pib.gov.in/','PIB'))+field('sd-month',t('मासिक संच','Monthly digest'),'month',iso().slice(0,7))+btn('sd-monthly','PDF')+'<output id="sd-news"></output>');
 const note=$('sd-text');
 note.oninput=()=>{if(save('sd-note',note.value))$('sd-saved').textContent=t('या उपकरणावर जतन झाले','Saved locally')};
 $('sd-say').onclick=()=>{if(!window.speechSynthesis)return alert('Audio unavailable');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(note.value);u.lang=en?'en-IN':'mr-IN';speechSynthesis.speak(u)};
 $('sd-stop').onclick=()=>window.speechSynthesis?.cancel();
 const pdf=text=>{const c=$('sd-copy');c.style.whiteSpace='pre-wrap';c.textContent=text;c.hidden=false;note.hidden=true;printBox();note.hidden=false;c.hidden=true};
 $('sd-pdf').onclick=()=>pdf(note.value);
 $('sd-monthly').onclick=async()=>{try{
 const d=await read('dainik_quiz'),month=$('sd-month').value;
 const rows=d.days.filter(x=>x.date.startsWith(month)).map(x=>x.date+'\n'+x.qs.map(q=>q.q+' — '+q.o[q.a]).join('\n'));
 if(!rows.length)throw Error();
 pdf('शिवदिशा · चालू घडामोडी · प्रश्नोत्तरे\n\n'+rows.join('\n\n'));
 }catch{$('sd-news').textContent=t('या महिन्याचा संच उपलब्ध नाही','No data for this month')}};
}
function assistant(p){
 const ready=me.ai&&me.signed;
 p.innerHTML=box(t('शिवमित्र · अभ्यास सहाय्यक','Shivmitra · Study assistant'),'<p>'+t('गणित, अभ्यासाचा आराखडा किंवा करिअरबद्दल प्रश्न विचारा. वैयक्तिक माहिती लिहू नका.','Ask about maths, study plans or careers. Do not include personal information.')+'</p><textarea rows="4" maxlength="750" id="sd-question" placeholder="उदा. टक्केवारी कशी काढतात?"></textarea>'+row(btn('sd-voice',t('बोलून लिहा','Dictate'))+btn('sd-ask',ready?t('AI ला विचारा','Ask AI'):t('विषय शोधा','Find topic')))+'<output id="sd-answer"></output><small>'+(ready?t('AI उत्तर चुकू शकते. प्रश्न Cloudflare कडे पाठवला जातो.','Cloudflare processes the question. Verify AI answers.'):t('AI साठी Google प्रवेश व सेवा जोडणी आवश्यक. आता स्थानिक विषय शोध उपलब्ध आहे.','AI needs sign-in and configuration. Local guidance is available.'))+'</small>')+
 box(t('अभ्यासाचे मार्ग','Study paths'),row(link('#yojana',t('माझा अभ्यास आराखडा','My plan'))+link('#career',t('करिअर','Careers'))+link('#chuk',t('माझ्या चुका','Mistakes'))));
 const q=$('sd-question'),out=$('sd-answer');
 $('sd-voice').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){out.textContent=t('कीबोर्डवरील माइक वापरा.','Use keyboard dictation.');return}const rec=new SR();rec.lang=en?'en-IN':'mr-IN';rec.onresult=e=>q.value=e.results[0][0].transcript;rec.onerror=()=>out.textContent=t('आवाज मिळाला नाही.','Could not hear audio.');rec.start()};
 $('sd-ask').onclick=async e=>{
 const question=q.value.trim();if(!question)return;
 if(!ready){
 const hits=[[/गणित|टक्के|math|percent/i,'sarav','गणिताचा सराव'],[/नोकरी|भरती|job/i,'majhyanokrya','नोकऱ्या'],[/करिअर|career/i,'career','करिअर'],[/शिष्य|scholar/i,'shishyavrutti','शिष्यवृत्ती'],[/परीक्षा|वेळ|exam/i,'calendar','वेळापत्रक'],[/पोलीस|police/i,'policebharti','पोलीस भरती']].filter(x=>x[0].test(question));
 out.innerHTML=hits.map(x=>link('#'+x[1],x[2])).join(' ')||link('#home',t('संपूर्ण पोर्टल शोधा','Search all topics'));return;
 }
 const b=e.currentTarget;b.disabled=true;out.textContent='…';
 try{out.textContent=(await call('ask',{question,language:en?'en':'mr'})).answer||'—'}catch{out.textContent=t('उत्तर मिळाले नाही. नंतर पुन्हा प्रयत्न करा.','Please retry later.')}finally{b.disabled=false}
 };
}
function live(p){
 const current=view;
 p.innerHTML=box(t('मित्रांसोबत लाइव्ह क्विझ','Play with friends'),'<p>'+t('१० प्रश्न · प्रत्येकाला २० सेकंद · २० खेळाडूंपर्यंत. मित्रांना खोलीचा कोड पाठवा.','10 questions · 20 seconds each · up to 20 players. Share the room code.')+'</p>'+field('sd-nick',t('टोपणनाव','Nickname'),'text','','maxlength="22"')+field('sd-code',t('मित्राचा कोड','Room code'),'text','','maxlength="8"')+row(btn('sd-create',t('खोली तयार करा','Create room'))+btn('sd-join',t('सामील व्हा','Join')))+'<div id="sd-game"></div>')+
 box(t('साप्ताहिक स्पर्धा','Weekly competition'),row(link('#leaderboard',t('जिल्हा व राज्य रँकिंग','Rankings'))+link('#catest',t('सराव','Practice'))));
 const el=$('sd-game');
 if(!me.signed){$('sd-create').disabled=$('sd-join').disabled=true;el.textContent=t('लाइव्ह खेळण्यासाठी Google प्रवेश आवश्यक.','Sign in with Google to play.');return}
 let code='',seq=0;
 async function sync(data={}){
  clearTimeout(poll);const request=++seq;
  try{
   const r=await call('room',{nick:$('sd-nick').value,code,...data});
   if(current!==view||request!==seq)return;
   code=r.code;
   el.innerHTML='<h3>'+esc(code)+'</h3>'+(r.done?t('अंतिम गुण','Final scores'):r.question?'<p>'+ (r.index+1)+'/10 · '+r.seconds+'s</p>'+esc(r.question.q)+(r.answered?' ✓':row(r.question.o.map((o,i)=>btn('choice'+i,o)).join(''))):r.host?btn('sd-start',t('सुरू करा','Start')):t('खेळ सुरू होण्याची प्रतीक्षा','Waiting for host'))+'<ol>'+r.players.map(x=>'<li>'+esc(x.nick)+' · '+x.score+'</li>').join('')+'</ol>';
   if($('sd-start'))$('sd-start').onclick=()=>sync({start:true});
   if(r.question&&!r.answered)r.question.o.forEach((_,i)=>$('choice'+i).onclick=()=>sync({index:r.index,choice:i}));
   if(!r.done)poll=setTimeout(sync,2000);
  }catch{el.textContent=t('खोली उपलब्ध नाही. कोड आणि प्रवेश तपासा.','Check room code and sign-in.')}
 }
 $('sd-create').onclick=()=>sync({create:true});
 $('sd-join').onclick=()=>{code=$('sd-code').value.trim();sync()};
}
function fitness(p){
 const runs=get('sd-run',[]);
 p.innerHTML=box(t('पोलीस शिपाई · प्राथमिक उंची तपासणी','Police constable · height check'),select('sex',t('गट','Group'),['पुरुष / Male','महिला / Female'],0)+field('heightcm','उंची / Height (cm)','number','','min="1"')+btn('checkH',t('तपासा','Check'))+'<output id="ht"></output><small>सामान्य निकष. सवलती, पद व वैद्यकीय अटींसाठी चालू अधिकृत जाहिरात तपासा.</small>')+
 box(t('मैदानी गुण · ५० पैकी','Field score · out of 50'),grid(field('longrun','1600 / 800 m · 20','number',0,'min="0" max="20"')+field('sprint','100 m · 15','number',0,'min="0" max="15"')+field('shot','गोळाफेक · 15','number',0,'min="0" max="15"'))+btn('sum',t('गुण मोजा','Calculate'))+'<output id="points"></output>')+
 box(t('धावण्याची नोंद','Run log'),grid(field('meters','अंतर (m)','number',1600,'min="1"')+field('seconds','वेळ (s)','number','','min="1"'))+btn('sd-run',t('नोंद करा','Log run'))+'<p>'+runs.slice(0,8).map(x=>esc(x)).join('<br>')+'</p>')+
 box(t('प्रशिक्षण व जाहिराती','Training & notices'),row(link('#policebharti',t('आहार, व्यायाम, पात्रता','Diet & eligibility'))+link('#agniveer','Agniveer')+link('https://www.mahapolice.gov.in/','Maharashtra Police')+link('https://joinindianarmy.nic.in/','Indian Army')));
 $('checkH').onclick=()=>{const min=+$('sex').value?155:165;$('ht').textContent='किमान '+min+' cm · '+(+$('heightcm').value>=min?'उंचीचा प्राथमिक निकष पूर्ण':'निकषापेक्षा कमी')};
 $('sum').onclick=()=>{const a=['longrun','sprint','shot'].map($);if(a.every(x=>x.value&&x.reportValidity()))$('points').textContent=a.reduce((s,x)=>s+Number(x.value),0)+' / 50'};
 $('sd-run').onclick=()=>{if(['meters','seconds'].every(id=>$(id).value&&$(id).reportValidity())){save('sd-run',[iso()+' · '+$('meters').value+' m · '+$('seconds').value+' s',...runs].slice(0,180));draw()}};
}
async function aid(p){
 const g=await read('guide');if(!p.isConnected)return;
 p.innerHTML=box(t('शिष्यवृत्ती आणि प्रशिक्षण','Scholarships and training'),field('sd-filter',t('प्रवर्ग, योजना किंवा संस्था','Category or institution'))+row(link('#shishyavrutti','शिष्यवृत्ती')+link('#prashikshan','मोफत प्रशिक्षण')+link('https://pmvidyalaxmi.co.in/','शिक्षण कर्ज')+link('https://socialjustice.gov.in/','वसतिगृह व परदेशी शिक्षण'))+'<p>अर्जापूर्वी अधिकृत पात्रता आणि मुदत तपासा.</p>')+'<div id="matches"></div>';
 const show=()=>{$('matches').innerHTML=grid([...g.scholarships,...g.institutes].filter(x=>JSON.stringify(x).toLowerCase().includes($('sd-filter').value.trim().toLowerCase())).map(x=>box(x.name,'<p>'+esc(x.what||[x.for,...(x.offers||[])].join(' · '))+'</p>'+link(x.url,t('अधिकृत पान','Official page')))).join(''))||'—'};
 $('sd-filter').oninput=show;show();
}
async function references(p){
 const {cutoffs,categories,facts}=await import('./history.js');
 if(!p.isConnected)return;
 const labels=en?['Category','Prelims','Main','Final']:['प्रवर्ग','पूर्व','मुख्य','अंतिम'];
 p.innerHTML='<p>'+t('पूर्व परीक्षेचे गुण GS-I चे आहेत. GS-II साठी किमान ३३% आवश्यक. हे मागील निकाल आहेत.','Prelims cutoffs use GS-I. GS-II requires 33%. These are historical results.')+'</p>'+cutoffs.map(x=>box('UPSC Civil Services · '+x.year,'<div class="tablebox"><table class="cal"><thead><tr>'+labels.map(l=>'<th>'+l+'</th>').join('')+'</tr></thead><tbody>'+categories.map((c,i)=>'<tr><td>'+c+'</td>'+x.scores.map((s,k)=>'<td>'+s[i].toFixed(k?0:2)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'+link(x.source,t('अधिकृत PDF','Official PDF')))).join('')+box(t('पडताळलेल्या नोंदी','Checked facts'),facts.map(f=>'<p>'+f[en?1:0]+' '+link(f[3],f[2])+'</p>').join(''));
}

async function papers(p){
 const all=await read('upsc-papers');if(!p.isConnected)return;
 const years=[...new Set(all.map(r=>r[0]))].sort().reverse();
 p.innerHTML=box(t('UPSC · २०१७–२०२६','UPSC · 2017–2026'),grid(select('paper-year',t('वर्ष','Year'),years,0)+field('paper-query',t('परीक्षा किंवा विषय (English)','Exam or subject')))+row(link('https://upsc.gov.in/examinations/previous-question-papers','UPSC')+link('https://upsc.gov.in/examinations/previous-question-papers/archives','UPSC Archive')+link('https://mpsc.gov.in/previous_question_papers/18','MPSC')+link('#prashnapatrika',t('इतर प्रश्नपत्रिका','More papers'))))+'<div id="paper-list"></div>';
 function show(){
  const y=years[+$('paper-year').value],q=$('paper-query').value.toLowerCase().trim();
  const results=all.filter(r=>r[0]===y).map(([,exam,docs])=>[exam,docs.filter(([name])=>(exam+' '+name).toLowerCase().includes(q))]).filter(([,docs])=>docs.length);
  $('paper-list').innerHTML='<p>'+results.reduce((n,r)=>n+r[1].length,0)+' PDF · '+y+'</p>'+results.map(([exam,docs])=>'<details class="sd-box"><summary>'+esc(exam)+' ('+docs.length+')</summary>'+docs.map(([name,url])=>'<p>'+link(url,name+' ↗')+'</p>').join('')+'</details>').join('');
 }
 $('paper-query').oninput=show;$('paper-year').onchange=show;show();
}
async function policeResults(p){
 const rows=await read('police-results');if(!p.isConnected)return;
 const districts=[...new Set(rows.flatMap(x=>x[0]).concat('जळगाव'))].sort();
 const cols=['SC','ST','DT-A','NT-B','NT-C','NT-D','SBC','OBC','SEBC','EWS','OPEN'];
 const groups=[
 {ids:['जळगाव'],name:t('वरणगाव · SRPF गट २०','Varangaon · SRPF 20'),file:'33133df0cf75af45e5540f28eeb498c4.pdf#page=2',scores:[[95,95,95,95,95,95,95,95,95,93,97],[91,91,null,null,95,null,null,95,93,93,97],[93,95,null,null,95,null,null,95,95,95,97],[89,null,null,null,null,null,null,91,93,87,95],[62,null,75,86,77,50,81,58,63,87,95],[null,null,null,null,null,null,null,null,null,null,75],[84,79,null,null,null,null,null,87,71,74,93],[93,91,null,null,95,null,null,95,95,88,97]]},
 {ids:['गोंदिया','चंद्रपूर'],name:t('चंद्रपूर · SRPF गट १७, IRB ४ (गोंदिया)','Chandrapur · SRPF 17, IRB 4 (Gondiya)'),file:'6ad65f73a68b176575d51a04b72451d5.pdf',scores:[[53,91,62,88,74,null,93,91,81,72,95],[],[],[],[null,null,null,null,null,null,null,null,null,null,91]]}
 ];
 const kinds=en?['General','Sports','Project affected','Earthquake affected','Ex-servicemen','Part-time graduates','Police children','Home Guard']:['सर्वसाधारण','खेळाडू','प्रकल्पग्रस्त','भूकंपग्रस्त','माजी सैनिक','अंशकालीन पदवीधर','पोलीस पाल्य','होमगार्ड'];
 p.innerHTML=box(t('पोलीस भरती · २०२४–२५','Police recruitment · 2024–25'),grid(select('unit',t('जिल्हा','District'),[t('सर्व','All'),...districts],0)+select('quota',t('समांतर आरक्षण','Horizontal category'),kinds,0))+'<p>'+t('लेखी परीक्षेसाठी पात्रतेचे गुण. अंतिम निवडीचे गुण वेगळे असू शकतात. — म्हणजे नोंद उपलब्ध नाही.','Written exam qualifying cutoffs. Final selection may differ. A dash indicates no value listed.')+'</p>'+link('https://www.mahapolice.gov.in/police-recruitment/',t('महाराष्ट्र पोलीस','Maharashtra Police')))+'<div id="unit-results"></div>';
 function show(){
  const district=districts[+$('unit').value-1],i=+$('quota').value;
  const tables=groups.filter(g=>!district||g.ids.includes(district)).map(g=>box(g.name,'<table class="cal"><tbody>'+cols.map((c,k)=>'<tr><th>'+c+'</th><td>'+(g.scores[i]?.[k]??'—')+'</td></tr>').join('')+'</tbody></table>'+(g===groups[0]?'<p>'+t('अनाथ','Orphan')+' A · 71 / B · 95</p>':'')+link('https://www.mahapolice.gov.in/uploads/police_recruitment/'+g.file,'PDF ↗'))).join('');
  const notices=rows.filter(([ds])=>!district||ds.includes(district));
  $('unit-results').innerHTML=grid(tables||t('या जिल्ह्याचे कटऑफ पडताळलेले नाहीत.','No verified cutoff for this district.'))+box(t('अधिकृत जिल्हानिहाय सूचना','Official district notices')+' · '+notices.length,notices.map(([,title,date,url])=>'<details><summary>'+esc(title)+'</summary>'+esc(date)+' '+link(url,'PDF')+'</details>').join(''));
 }
 $('unit').onchange=show;$('quota').onchange=show;show();
}
async function transfer(p){
 const {validStudyData}=await import('./study-data.js');if(!p.isConnected)return;
 const keys=['sd-note','sd-goal','sd-results','sd-tracked','sd-run','vd-study','vd-streak'];
 const snapshot=()=>Object.fromEntries(keys.filter(k=>localStorage.getItem(k)!=null).map(k=>[k,get(k,null)]));
 p.innerHTML=box(t('अभ्यास डेटा · दोन उपकरणे','Study data · transfer between devices'),'<p>'+t('नोट्स, लक्ष्य, सरावाचे निकाल, अर्ज, धावण्याची नोंद, मिनिटे आणि सातत्य. फाइल खाजगी ठेवा.','Notes, goal, practice scores, applications, runs, minutes and streak. Keep your file private.')+'</p>'+row(btn('export-data',t('फाइल जतन करा','Save file'))+field('import-data',t('फाइलमधून घ्या','Restore file'),'file','','accept=".json"'))+'<p>'+t('Google प्रवेशानंतर एका उपकरणावरून प्रत ठेवा आणि दुसऱ्यावर ती घ्या. सर्व्हरवर एकच प्रत राहते.','Sign in, save a snapshot on one device and restore it on another. Only the latest cloud copy is kept.')+'</p>'+row(btn('cloud-put',t('खात्यात प्रत ठेवा','Save to account'))+btn('cloud-get',t('खात्यातून घ्या','Restore from account'))+btn('cloud-del',t('खात्यातील प्रत हटवा','Delete cloud copy')))+'<output id="sync-info"></output>');
 const out=$('sync-info');
 const restore=data=>{
  if(!data||!Object.keys(data).length||!validStudyData(data))throw Error();
  if(!confirm(t('निवडलेल्या प्रतीतील नोंदी या उपकरणावरील संबंधित नोंदी बदलतील. सुरू ठेवायचे?','Replace the matching local records with this copy?')))return;
  const before=snapshot();
  try{for(const k of Object.keys(data))localStorage.setItem(k,JSON.stringify(data[k]))}
  catch(e){for(const k of Object.keys(data)){if(k in before)localStorage.setItem(k,JSON.stringify(before[k]));else localStorage.removeItem(k)}throw e}
  location.reload();
 };
 const fail=()=>out.textContent=t('प्रत वापरता आली नाही. लॉगिन, फाइल व उपलब्ध जागा तपासा.','Unable to transfer. Check sign-in, file and storage.');
 $('export-data').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(snapshot())],{type:'application/json'}));a.download='Shivdisha-'+iso()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
 $('import-data').onchange=async e=>{try{const f=e.target.files[0];if(!f||f.size>524288)throw Error();restore(JSON.parse(await f.text()))}catch{fail()}e.target.value=''};
 for(const id of ['cloud-put','cloud-get','cloud-del'])$(id).disabled=true;
 if(!me.signed){out.textContent=t('फाइल वापरून प्रवेशाशिवायही डेटा हलवता येतो.','File transfer works without signing in.');return}
 let version;
 try{
 const copy=await call('copy',{action:'read'});version=copy.version;
 out.textContent=version?new Date(copy.updated).toLocaleString():t('खात्यात प्रत नाही.','No saved copy.');
 for(const id of ['cloud-put','cloud-get','cloud-del']){
  const b=p.querySelector('#'+id);b.disabled=id!=='cloud-put'&&!version;
  b.onclick=async()=>{
   if(id==='cloud-get')return restore(copy.data);
   if(!confirm(id==='cloud-del'?t('खात्यातील प्रत कायमची हटवायची?','Delete cloud copy?'):t('या उपकरणातील नोंदी खात्यात जतन करायच्या? जुनी प्रत बदलली जाईल.','Upload this device’s records and replace the previous copy?')))return;
   try{const r=await call('copy',{action:id==='cloud-put'?'put':'delete',version,data:id==='cloud-put'?snapshot():undefined});if(!r.ok)throw Error();draw()}catch{out.textContent=t('प्रत जतन झाली नाही. दुसऱ्या उपकरणावरील बदल तपासण्यासाठी हा विभाग पुन्हा उघडा.','Not saved. Reopen this tab to check for changes on other devices.')}
  };
 }
 }catch{fail()}
}

function report(p){
 p.innerHTML=box(t('चुकीचा प्रश्न किंवा माहिती कळवा','Report a question or listing'),'<textarea id="sd-issue" rows="5" maxlength="500" placeholder="प्रश्न, विभाग व दुरुस्तीचा स्रोत लिहा. वैयक्तिक माहिती टाळा."></textarea>'+btn('sendIssue',t('पाठवा','Submit'))+'<output id="sd-result"></output>'+link('#abhipray',t('इतर अभिप्राय','Feedback')));
 if(!me.signed){$('sendIssue').disabled=true;$('sd-result').textContent=t('Google प्रवेश आवश्यक','Google sign-in required')}
 $('sendIssue').onclick=async()=>{const note=$('sd-issue').value.trim();if(!note)return;try{await call('report',{note});$('sd-result').textContent='नोंद झाली';$('sd-issue').value=''}catch{$('sd-result').textContent='पुन्हा प्रयत्न करा'}};
}
async function admin(p){
 const [a,d]=await Promise.all([call('admin',{}),read('portal')]);if(!p.isConnected)return;
 const counts=(list,key)=>list.map(x=>esc(x[key])+' · '+x.n).join('<br>');
 p.innerHTML=box('संमती दिलेल्या विद्यार्थ्यांचा सराव','३० दिवस · '+a.stats.users+' विद्यार्थी · आज '+a.stats.active+' सक्रिय · '+(a.stats.tests||0)+' चाचण्या')+grid(box('जिल्हे',counts(a.districts,'district'))+box('चाचण्या',counts(a.exams,'exam')))+box('पडताळणी बाकी',a.issues.map(x=>'<p>'+esc(x.note)+'</p>'+btn('resolve'+x.id,'निकाली')).join('')||'—')+box('जाहिरात तपासणी',d.jobs.map(j=>'<p>'+esc(j.post)+' · '+(j.last?j.last<iso()?'मुदत संपली':esc(j.last):'तारीख तपासा')+' '+link(j.official,'स्रोत')+'</p>').join(''));
 a.issues.forEach(x=>$('resolve'+x.id).onclick=async()=>{await call('admin',{close:x.id});draw()});
}
function route(){clearTimeout(poll);view++;const target={shivmitra:3,papers:9,police:10,sync:11,cutoffs:8,jobs:1}[location.hash.split('/')[1]];if(Number.isInteger(target)&&location.hash.startsWith('#campus/'))tab=target;if(!root.hidden)draw()}
window.addEventListener('hashchange',route);
function account(){
 call('me').then(x=>{me=x}).catch(()=>{me={}}).finally(()=>{
  const alert=$('sd-auth');if(alert)alert.remove();
  const bar=document.createElement('div');bar.id='sd-auth';bar.className='sd-row';
  const failed=new URLSearchParams(location.search).get('signin')==='failed';
  bar.innerHTML=(failed?t('Google प्रवेश अयशस्वी. पुन्हा प्रयत्न करा.','Google login failed. Try again.'):'')+(me.signed?t('Google प्रवेश झाला','Signed in with Google'):me.ready?link('/api/student/login','Google Login'):t('स्थानिक अभ्यास · Google प्रवेश उपलब्ध नाही','Local study · Google login unavailable'));
  $('welcome').querySelector('.sd-hero').append(bar);
  route();
 });
}
account();
window.addEventListener('pageshow',e=>{if(e.persisted)account()});
$('sk-na').innerHTML=link('#campus/shivmitra',t('शिवमित्र उघडा','Open Shivmitra'));
})();
