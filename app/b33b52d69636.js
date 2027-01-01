(function () {

  /* ---------- v127: द्विभाषिक शोध (मराठी + English) ---------- */
  const BIL = (() => {
    const EN = {"police":["पोलीस","पोलिस"],"constable":["शिपाई","कॉन्स्टेबल"],"inspector":["निरीक्षक"],"commissioner":["आयुक्त"],"collector":["जिल्हाधिकारी"],"tehsildar":["तहसीलदार"],"talathi":["तलाठी"],"gramsevak":["ग्रामसेवक"],"sarpanch":["सरपंच"],"village":["गाव","ग्राम"],"city":["शहर"],"state":["राज्य"],"country":["देश"],"nation":["राष्ट्र"],"national":["राष्ट्रीय"],"international":["आंतरराष्ट्रीय"],"world":["जग","जागतिक"],"global":["जागतिक"],"india":["भारत"],"indian":["भारतीय"],"maharashtra":["महाराष्ट्र"],"district":["जिल्ह"],"taluka":["तालुक"],"tahsil":["तहसील"],"division":["विभाग"],"region":["प्रदेश","विभाग"],"capital":["राजधानी"],"river":["नदी","नद्या"],"dam":["धरण"],"lake":["तलाव","सरोवर"],"sea":["समुद्र","सागर"],"ocean":["महासागर"],"coast":["किनार"],"mountain":["पर्वत","डोंगर"],"hill":["टेकडी","डोंगर"],"peak":["शिखर"],"ghat":["घाट"],"fort":["किल्ल","दुर्ग","गड"],"cave":["गुहा","लेणी"],"forest":["जंगल","वन"],"tiger":["वाघ","व्याघ्र"],"elephant":["हत्ती"],"bird":["पक्षी"],"snake":["साप","सर्प"],"sanctuary":["अभयारण्य"],"park":["उद्यान"],"wildlife":["वन्यजीव"],"temple":["मंदिर"],"festival":["महोत्सव","उत्सव","सण"],"culture":["संस्कृती"],"heritage":["वारसा"],"saint":["संत"],"poet":["कवी"],"author":["लेखक"],"book":["पुस्तक","ग्रंथ"],"language":["भाषा"],"marathi":["मराठी"],"english":["इंग्रजी"],"hindi":["हिंदी"],"literature":["साहित्य"],"film":["चित्रपट"],"cinema":["चित्रपट"],"music":["संगीत"],"dance":["नृत्य"],"art":["कला"],"constitution":["राज्यघटना","संविधान"],"article":["कलम","अनुच्छेद"],"amendment":["दुरुस्ती","घटनादुरुस्ती"],"schedule":["अनुसूची"],"preamble":["उद्देशिका","प्रास्ताविका"],"right":["हक्क","अधिकार"],"fundamental":["मूलभूत"],"duty":["कर्तव्य"],"parliament":["संसद"],"assembly":["विधानसभा"],"council":["परिषद"],"court":["न्यायालय"],"supreme":["सर्वोच्च"],"high":["उच्च"],"judge":["न्यायाधीश","न्यायमूर्ती"],"law":["कायदा","विधी"],"act":["कायदा","अधिनियम"],"bill":["विधेयक"],"election":["निवडणूक"],"vote":["मतदान","मत"],"governor":["राज्यपाल"],"president":["राष्ट्रपती","अध्यक्ष"],"vicepresident":["उपराष्ट्रपती"],"pm":["पंतप्रधान","प्रधानमंत्री"],"primeminister":["पंतप्रधान"],"cm":["मुख्यमंत्री"],"chiefminister":["मुख्यमंत्री"],"minister":["मंत्री"],"ministry":["मंत्रालय"],"government":["सरकार","शासन"],"panchayat":["पंचायत"],"municipal":["महापालिका","नगरपालिका"],"corporation":["महामंडळ","महानगरपालिका"],"mayor":["महापौर"],"economy":["अर्थव्यवस्था","आर्थिक"],"budget":["अर्थसंकल्प"],"tax":["कर"],"gst":["जीएसटी","वस्तू व सेवा कर"],"inflation":["महागाई","चलनवाढ"],"bank":["बँक"],"rbi":["आरबीआय","रिझर्व्ह बँक"],"repo":["रेपो"],"loan":["कर्ज"],"interest":["व्याज"],"export":["निर्यात"],"import":["आयात"],"trade":["व्यापार"],"industry":["उद्योग"],"company":["कंपनी"],"startup":["स्टार्टअप"],"msme":["सूक्ष्म","लघु","एमएसएमई"],"agriculture":["कृषी","शेती"],"farmer":["शेतकरी"],"farm":["शेत"],"crop":["पीक","पिक"],"rice":["तांदूळ","भात"],"wheat":["गहू"],"sugar":["साखर"],"sugarcane":["ऊस"],"cotton":["कापूस"],"milk":["दूध"],"dairy":["दुग्ध","दूध"],"fish":["मत्स्य","मासे"],"water":["पाणी","जल"],"irrigation":["सिंचन"],"rain":["पाऊस","पर्जन्य"],"drought":["दुष्काळ"],"flood":["पूर"],"weather":["हवामान"],"climate":["हवामान"],"environment":["पर्यावरण"],"pollution":["प्रदूषण"],"energy":["ऊर्जा"],"electricity":["वीज"],"power":["वीज","ऊर्जा"],"solar":["सौर"],"coal":["कोळसा"],"oil":["तेल"],"gas":["वायू"],"scheme":["योजना"],"yojana":["योजना"],"mission":["मिशन","अभियान"],"campaign":["अभियान","मोहीम"],"policy":["धोरण"],"plan":["योजना","आराखडा"],"project":["प्रकल्प"],"fund":["निधी"],"grant":["अनुदान"],"subsidy":["अनुदान"],"scholarship":["शिष्यवृत्ती"],"internship":["इंटर्नशिप"],"women":["महिला","स्त्री"],"woman":["महिला"],"child":["बाल","मुल"],"children":["बाल","मुले"],"student":["विद्यार्थी"],"youth":["युवा","तरुण"],"education":["शिक्षण"],"school":["शाळा"],"college":["महाविद्यालय"],"university":["विद्यापीठ"],"teacher":["शिक्षक"],"health":["आरोग्य"],"hospital":["रुग्णालय"],"doctor":["डॉक्टर"],"disease":["रोग","आजार"],"medicine":["औषध"],"vaccine":["लस"],"cancer":["कर्करोग"],"award":["पुरस्कार"],"prize":["पुरस्कार","बक्षीस"],"medal":["पदक"],"gold":["सुवर्ण"],"silver":["रौप्य"],"bronze":["कांस्य"],"winner":["विजेता","जिंक"],"won":["जिंक"],"champion":["विजेता","अजिंक्य"],"championship":["अजिंक्यपद","चॅम्पियनशिप"],"cup":["चषक","करंडक"],"trophy":["करंडक","चषक"],"tournament":["स्पर्धा"],"sport":["क्रीडा","खेळ"],"sports":["क्रीडा","खेळ"],"game":["खेळ"],"player":["खेळाडू"],"cricket":["क्रिकेट"],"hockey":["हॉकी"],"football":["फुटबॉल"],"chess":["बुद्धिबळ"],"kabaddi":["कबड्डी"],"wrestling":["कुस्ती"],"badminton":["बॅडमिंटन"],"tennis":["टेनिस"],"athletics":["ॲथलेटिक्स","अ‍ॅथलेटिक्स"],"shooting":["नेमबाजी"],"boxing":["बॉक्सिंग","मुष्टियुद्ध"],"olympic":["ऑलिम्पिक","ऑलिंपिक"],"olympics":["ऑलिम्पिक"],"record":["विक्रम"],"ranking":["क्रमवारी"],"rank":["क्रमांक","क्रमवारी"],"first":["पहिल","प्रथम"],"appointment":["नियुक्ती"],"appointed":["नियुक्त"],"chairman":["अध्यक्ष"],"director":["संचालक"],"secretary":["सचिव"],"chief":["प्रमुख","मुख्य"],"head":["प्रमुख"],"ambassador":["राजदूत"],"death":["निधन"],"died":["निधन"],"birth":["जन्म"],"anniversary":["जयंती","पुण्यतिथी","वर्धापन"],"day":["दिन","दिवस"],"week":["सप्ताह"],"month":["महिना"],"year":["वर्ष"],"theme":["संकल्पना","थीम"],"army":["लष्कर","सैन्य","सेना"],"navy":["नौदल"],"airforce":["हवाई दल","वायुसेना","वायुदल"],"defence":["संरक्षण"],"defense":["संरक्षण"],"exercise":["सराव"],"missile":["क्षेपणास्त्र"],"ship":["जहाज","नौका"],"submarine":["पाणबुडी"],"aircraft":["विमान"],"helicopter":["हेलिकॉप्टर"],"soldier":["सैनिक","जवान"],"border":["सीमा"],"security":["सुरक्षा"],"terror":["दहशत"],"cyber":["सायबर"],"science":["विज्ञान"],"scientist":["शास्त्रज्ञ","वैज्ञानिक"],"research":["संशोधन"],"technology":["तंत्रज्ञान"],"space":["अवकाश","अंतराळ"],"satellite":["उपग्रह"],"rocket":["रॉकेट","प्रक्षेपक"],"moon":["चंद्र"],"sun":["सूर्य"],"planet":["ग्रह"],"earth":["पृथ्वी"],"isro":["इस्रो"],"nasa":["नासा"],"drdo":["डीआरडीओ"],"ai":["कृत्रिम बुद्धिमत्ता","एआय"],"computer":["संगणक"],"internet":["इंटरनेट"],"digital":["डिजिटल"],"mobile":["मोबाइल","मोबाईल"],"species":["प्रजाती"],"plant":["वनस्पती"],"animal":["प्राणी"],"railway":["रेल्वे"],"train":["रेल्वे","रेल"],"metro":["मेट्रो"],"airport":["विमानतळ"],"port":["बंदर"],"road":["रस्ता","रस्ते","महामार्ग"],"highway":["महामार्ग"],"bridge":["पूल"],"tunnel":["बोगदा"],"bus":["बस"],"history":["इतिहास"],"king":["राजा"],"queen":["राणी"],"war":["युद्ध"],"battle":["लढाई","युद्ध"],"freedom":["स्वातंत्र्य"],"independence":["स्वातंत्र्य"],"movement":["चळवळ","आंदोलन"],"revolt":["उठाव","बंड"],"british":["ब्रिटिश","इंग्रज"],"mughal":["मुघल","मोगल"],"maratha":["मराठा"],"peshwa":["पेशवा","पेशवे"],"shivaji":["शिवाजी","शिवराय"],"ambedkar":["आंबेडकर"],"gandhi":["गांधी"],"nehru":["नेहरू"],"tilak":["टिळक"],"phule":["फुले"],"population":["लोकसंख्या"],"census":["जनगणना"],"literacy":["साक्षरता"],"density":["घनता"],"sex ratio":["लिंग गुणोत्तर"],"area":["क्षेत्रफळ","क्षेत्र"],"largest":["सर्वात मोठ","सर्वाधिक"],"smallest":["सर्वात लहान"],"highest":["सर्वोच्च","सर्वाधिक"],"longest":["सर्वात लांब"],"job":["नोकरी","भरती"],"jobs":["नोकरी","भरती"],"recruitment":["भरती"],"vacancy":["जागा","पदे"],"post":["पद"],"exam":["परीक्षा"],"syllabus":["अभ्यासक्रम"],"question":["प्रश्न"],"paper":["प्रश्नपत्रिका","पेपर"],"answer":["उत्तर"],"eligibility":["पात्रता"],"age":["वय"],"qualification":["पात्रता","शिक्षण"],"salary":["वेतन","पगार"],"certificate":["दाखला","प्रमाणपत्र"],"document":["कागदपत्र"],"grammar":["व्याकरण"],"synonym":["समानार्थी"],"antonym":["विरुद्धार्थी"],"idiom":["वाक्प्रचार","म्हण"],"proverb":["म्हण"],"maths":["गणित"],"math":["गणित"],"reasoning":["बुद्धिमत्ता"],"percentage":["टक्के","टक्केवारी"],"mumbai":["मुंबई"],"pune":["पुणे","पुण्"],"nagpur":["नागपूर","नागपुर"],"nashik":["नाशिक"],"thane":["ठाणे"],"aurangabad":["छत्रपती संभाजीनगर","छत्रपती संभाजीनगर"],"kolhapur":["कोल्हापूर"],"satara":["सातारा"],"sangli":["सांगली"],"solapur":["सोलापूर"],"ratnagiri":["रत्नागिरी"],"sindhudurg":["सिंधुदुर्ग"],"raigad":["रायगड"],"konkan":["कोकण"],"vidarbha":["विदर्भ"],"marathwada":["मराठवाडा"],"khandesh":["खानदेश"],"delhi":["दिल्ली"],"goa":["गोवा"],"gujarat":["गुजरात"],"karnataka":["कर्नाटक"],"srpf":["एसआरपीएफ","राज्य राखीव"],"cid":["सीआयडी"],"ats":["एटीएस"],"upsc":["यूपीएससी"],"mpsc":["एमपीएससी"],"ssc":["एसएससी"],"neet":["नीट"],"jee":["जेईई"],"sebi":["सेबी"],"nabard":["नाबार्ड"],"gdp":["जीडीपी"],"cpi":["ग्राहक किंमत"],"un":["संयुक्त राष्ट्र"],"who":["जागतिक आरोग्य संघटना"],"imf":["आंतरराष्ट्रीय नाणेनिधी"],"reserve":["राखीव","प्रकल्प"],"tiger reserve":["व्याघ्र प्रकल्प","व्याघ्र राखीव"],"national park":["राष्ट्रीय उद्यान"],"repo rate":["रेपो दर"],"supreme court":["सर्वोच्च न्यायालय"],"high court":["उच्च न्यायालय"],"world cup":["विश्वचषक"],"gold medal":["सुवर्णपदक","सुवर्ण पदक"],"silver medal":["रौप्यपदक","रौप्य पदक"],"bronze medal":["कांस्यपदक","कांस्य पदक"],"prime minister":["पंतप्रधान"],"chief minister":["मुख्यमंत्री"],"vice president":["उपराष्ट्रपती"],"rate":["दर"],"nobel":["नोबेल"],"oscar":["ऑस्कर"],"bharat ratna":["भारतरत्न"],"padma":["पद्म"]};
    const N = (x) => String(x ?? "").toLowerCase().replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c)).replace(/[,‌‍]/g, "");
    const DEV = { "क":"K","ख":"K","ग":"G","घ":"G","ङ":"N","च":"C","छ":"C","ज":"J","झ":"J","ञ":"N","ट":"T","ठ":"T","ड":"D","ढ":"D","ण":"N","त":"T","थ":"T","द":"D","ध":"D","न":"N","प":"P","फ":"P","ब":"B","भ":"B","म":"M","य":"Y","र":"R","ऱ":"R","ल":"L","ळ":"L","व":"V","श":"S","ष":"S","स":"S","ह":"H","ं":"N","ँ":"N","ऋ":"R","ृ":"R","क़":"K","ख़":"K","ग़":"G","ज़":"J","फ़":"P","ड़":"D","ढ़":"D" };
    const VS = { "ा":"A","ि":"I","ी":"I","ु":"U","ू":"U","े":"E","ै":"E","ो":"O","ौ":"O","ॉ":"O","ॅ":"E","अ":"A","आ":"A","इ":"I","ई":"I","उ":"U","ऊ":"U","ए":"E","ऐ":"E","ओ":"O","औ":"O","ऑ":"O","ॲ":"E","ऋ":"RI","ृ":"RI" };
    /* उच्चार-किल्ली: [सुरुवातीचा स्वर] + पहिले व्यंजन + त्यानंतरचा पहिला स्वर + उरलेली व्यंजने (उदा. कोयना / koyna → KOYN) */
    const devKey = (w) => { const a = [...w]; let lead = "", c = "", v = "", wait = false;
      for (let i = 0; i < a.length; i++) { const ch = a[i], k = DEV[ch], vs = VS[ch];
        if (vs && !c && !lead && vs !== "RI") { lead = vs; continue; }
        if (vs === "RI") { if (c[c.length - 1] !== "R") c += "R"; if (c && !v) v = "I"; if (!c) c = "R"; wait = false; continue; }
        if (vs) { if (wait) { v = vs; wait = false; } continue; }
        if (ch === "्") continue;
        if (k) { if (wait && k !== "N") { v = "A"; wait = false; } if (c[c.length - 1] !== k) c += k; if (c.length === 1 && !v && k !== "N") wait = true; else if (wait && k === "N" && "ंँ".includes(ch)) { v = "A"; wait = false; } }
      }
      if (wait) v = "A";
      return lead + (c ? c[0] + v + c.slice(1) : ""); };
    const latKey = (w) => {
      let x = w.toLowerCase().replace(/[^a-z]/g, "");
      x = x.replace(/ksh|x/g, "ks").replace(/chh|ch/g, "C").replace(/sh/g, "s").replace(/([kgjtdpb])h/g, "$1").replace(/ph/g, "p")
        .replace(/m(?=[bp])/g, "n").replace(/z/g, "j").replace(/q/g, "k").replace(/c/g, "k").replace(/w/g, "v").replace(/f/g, "p")
        .replace(/aa/g, "a").replace(/ee/g, "i").replace(/oo/g, "u").replace(/ai/g, "e").replace(/au/g, "o");
      const V1 = { a: "A", e: "E", i: "I", o: "O", u: "U" }; let lead = "", c = "", v = "";
      for (const ch of x) { if (V1[ch]) { if (!c && !lead) lead = V1[ch]; else if (c && !v) v = V1[ch]; continue; } const k = ch.toUpperCase(); if (c[c.length - 1] !== k) c += k; }
      return lead + (c ? c[0] + v + c.slice(1) : "");
    };
    const isLat = (w) => /^[a-z0-9]+$/.test(w) && /[a-z]/.test(w);
    const KC = new Map();
    const keysOf = (t) => { let k = KC.get(t); if (k) return k; k = [];
      String(t).split(/[\s\-–—:;,.()\[\]'"“”‘’!?/]+/).forEach((w) => { if (!w) return; const z = /[ऀ-ॿ]/.test(w) ? devKey(w) : latKey(w); if (z.length > 1) k.push(z); });
      if (KC.size > 60000) KC.clear(); KC.set(t, k); return k; };
    const plural = (w) => w.length > 4 && w.endsWith("s") && EN[w.slice(0, -1)] ? w.slice(0, -1) : w;
    /* q → { words:[{w, alts, key}], used:[[en, mr]] } */
    const parse = (q) => {
      let raw = N(q).replace(/[?.,!:;()"'“”‘’।]/g, " ").trim();
      const words = [], used = [];
      Object.keys(EN).filter((k) => k.includes(" ")).forEach((k) => { if ((" " + raw + " ").includes(" " + k + " ")) { words.push({ w: k, alts: EN[k].map(N), key: "", sub: k.split(" ").map((x) => [x, ...(EN[x] || []).map(N)]) }); used.push([k, EN[k][0]]); raw = (" " + raw + " ").replace(" " + k + " ", " ").trim(); } });
      raw.split(/\s+/).filter(Boolean).forEach((w0) => {
        const w = plural(w0), d = EN[w];
        const alts = [w0, ...(d || []).map(N)];
        if (d) used.push([w0, d[0]]);
        const key = isLat(w0) ? latKey(w0) : "";
        const nc = key.replace(/[AEIOU]/g, "").length;
        words.push({ w: w0, alts, key: (nc >= 3 || (nc >= 2 && w0.length >= 5)) && w0.length >= 4 ? key : "" });
      });
      return { words, used };
    };
    /* 2 = थेट/शब्दकोश जुळणी, 1 = उच्चारानुसार जुळणी, 0 = नाही */
    const hit = (P, text, nText) => { const n = nText ?? N(text); let ks = null, sc = 2;
      for (const p of P.words) { if (p.alts.some((a) => n.includes(a)) || (p.sub && p.sub.every((al) => al.some((a) => n.includes(a))))) continue;
        if (p.key && (ks || (ks = keysOf(text))).some((k) => k.startsWith(p.key))) { sc = 1; continue; } return 0; }
      return sc; };
    const make = (q) => { const P = parse(q); return P.words.length ? (text, nText) => hit(P, text, nText) : () => true; };
    const note = (used) => used.length ? " (इंग्रजी शब्द: " + used.slice(0, 4).map(([e, m]) => e + " → " + m).join(", ") + ")" : "";
    return { N, parse, hit, make, note, latKey, devKey };
  })();
  window.BIL = BIL;

  const DAY = 86400000;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const fmt = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short", year: "numeric" });
  const fmtShort = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
  const num = new Intl.NumberFormat("mr-IN");
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /* वन-लायनरमधील महत्त्वाचे शब्द: शीर्षक, आकडे/वर्ष/एकके, अवतरणातील नावे, कंसातील इंग्रजी संज्ञा → ठळक निळे */
  const KW_RE = /(\((?:इ\.|Std)[^)]*\))|(['‘“][^'’”\n]{1,40}['’”])|(\((?=[^)]*[A-Za-z])[A-Za-z0-9][A-Za-z0-9 .,&\-\/+²³₁₂]{0,38}\))|((?:इ\.स\.पू\.\s?|इ\.स\.\s?)?[0-9०-९]+(?:[,.:\/][0-9०-९]+)*(?:\s?(?:%|‰|°C|°F|°|'|′|km\/s|m\/s|km|kg|Hz|dB|mm|mb|J|W|V|A|N|cal|kcal|किमी|मीटर|मी\.|वर्षे|तास|मिनिटे|सेकंद|लाख|कोटी)(?![A-Za-z\u0900-\u097F]))?)/g;
  function kw(t, head = true) {
    t = String(t ?? ""); let out = "", rest = t;
    if (t.includes("**")) { const m2 = /\s*\((इ\. [^)]+)\)$/.exec(t), body = m2 ? t.slice(0, m2.index) : t; return body.split("**").map((x, i) => i % 2 ? `<span class="kw">${esc(x)}</span>` : esc(x)).join("") + (m2 ? ` <small class="bbsrc">(${esc(m2[1])})</small>` : ""); }
    const m = head && /^([^:：\n]{2,70}):\s/.exec(t);
    if (m && !/^https?$/.test(m[1])) { out = `<span class="kw">${esc(m[1])}:</span> `; rest = t.slice(m[0].length); }
    let last = 0; rest.replace(KW_RE, (all, cls, q, en, numv, off) => {
      out += esc(rest.slice(last, off)); last = off + all.length;
      out += cls ? esc(all) : `<span class="kw">${esc(all)}</span>`; return all;
    });
    return out + esc(rest.slice(last));
  }
  /* ---------- notes: hierarchical numbering (भाग १ → १.१ → १.१.१) ---------- */
  const DV = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);
  function nnSet(el, pre) {
    if (!el || el.querySelector(":scope > .nn")) return;
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t;
    while ((t = w.nextNode()) && !t.nodeValue.trim()) {}
    if (t) t.nodeValue = t.nodeValue.replace(/^\s*[0-9०-९]{1,3}\s*[.)]\s*/, "");
    const s = document.createElement("span"); s.className = "nn"; s.textContent = pre + " "; el.prepend(s);
  }
  function nnHeads(top, pre) {
    const st = [], c = [];
    [...top.querySelectorAll("h3,h4,h5,h6")].filter((h) => h.closest("details") === top && GKX.seen(h)).forEach((h) => {
      const r = +h.tagName[1]; while (st.length && st[st.length - 1] >= r) st.pop(); st.push(r);
      c.length = st.length; c[st.length - 1] = (c[st.length - 1] || 0) + 1;
      nnSet(h, pre + "." + c.map((x) => DV(x || 1)).join("."));
    });
  }
  function numNotes(root) {
    if (!root || root.dataset.nnd) return; root.dataset.nnd = "1";
    const up = (e) => { const d = e.parentElement && e.parentElement.closest("details"); return d && root.contains(d) ? d : null; };
    let p = 0, g = 0, k = 0, c = 0;
    [...root.querySelectorAll("details, h3")].filter((e) => !up(e) && GKX.seen(e)).forEach((e) => {
      if (e.tagName === "H3") { g++; k = 0; nnSet(e, DV(g) + "."); return; }
      const sm = e.querySelector(":scope > summary"); if (!sm) return;
      if (/^\s*(भाग|विभाग)\s*[0-9०-९]+/.test(sm.textContent)) {
        p++; let t = 0;
        [...e.querySelectorAll("details")].filter((d) => up(d) === e && GKX.seen(d)).forEach((d) => { const pre = DV(p) + "." + DV(++t); nnSet(d.querySelector(":scope > summary"), pre); nnHeads(d, pre); });
        nnHeads(e, DV(p));
      } else if (g) { const pre = DV(g) + "." + DV(++k); nnSet(sm, pre); nnHeads(e, pre); }
      else { const pre = DV(++c); nnSet(sm, pre + "."); nnHeads(e, pre); }
    });
  }
  function kwNodes(root) {
    root.querySelectorAll("li").forEach((li) => {
      [...li.childNodes].forEach((n) => { if (n.nodeType === 3 && n.textContent.trim()) { const sp = document.createElement("span"); sp.innerHTML = kw(n.textContent, false); n.replaceWith(...sp.childNodes); } });
    });
  }
  const d = (s) => { if (!s) return null; const x = new Date(s + "T00:00:00"); return isNaN(x) ? null : x; };
  const daysTo = (x) => Math.round((x - today) / DAY);
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
  /* recency key (YYYYMMDD) from an item's own date or dates/years mentioned in its text; future dates ignored */
  const MON = [["जाने", 1], ["फेब्रु", 2], ["मार्च", 3], ["एप्रि", 4], ["जून", 6], ["जुलै", 7], ["ऑग", 8], ["सप्टे", 9], ["सप्टें", 9], ["ऑक्टो", 10], ["नोव्हे", 11], ["नोव्हें", 11], ["डिसे", 12], ["डिसें", 12]];
  const TODAYK = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  function recency(t, dt) {
    if (dt && /^\d{4}-\d\d-\d\d$/.test(dt)) return +dt.replace(/-/g, "");
    const s = String(t ?? "").replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c));
    let best = 0, m;
    const re = /(?:(\d{1,2})\s+)?([\u0900-\u097F]+)\.?\s+(20[1-3]\d)(?!\d)/g;
    while ((m = re.exec(s))) { const w = m[2]; const mo = w === "मे" ? 5 : (MON.find(([p]) => w.startsWith(p)) || [])[1]; if (mo) { const k = +m[3] * 10000 + mo * 100 + (+m[1] || 0); if (k <= TODAYK) best = Math.max(best, k); } }
    const yr = /(?<!\d)(20[1-3]\d)(?!\d)/g;
    while ((m = yr.exec(s))) { const k = +m[1] * 10000; if (k <= TODAYK) best = Math.max(best, k); }
    return best;
  }
  const byRecent = (arr, txt, dt) => { arr.forEach((x, i) => { x._k = recency(txt(x), dt ? dt(x) : ""); x._i = i; }); return arr.sort((a, b) => b._k - a._k || a._i - b._i); };
  const link = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t || host(u))}</a>` : "";

  /* ---------- merged tabs (guest section shown as a chip inside host) ---------- */
  const MERGE = [
    { h: "prashnapatrika", g: "pyqan", gl: "PYQ विश्लेषण", bar: "pp-tabs", attr: "ppt", hide: 1 },
    { h: "abhyas", g: "yojana", hl: "अभ्यास मार्गदर्शन व लेक्चर्स", gl: "माझा अभ्यास आराखडा" },
    /*navin*/
    { id: "tet", t: "MAHA TET", ex: "tet", re: /\bTET\b|शिक्षक पात्रता/ },
    { id: "tait", t: "TAIT", ex: "tait", re: /TAIT|शिक्षक अभियोग्यता|शिक्षक भरती/ },
    { id: "ctet", t: "CTET", ex: "ctet", re: /CTET/ },
    { id: "arogya", t: "आरोग्य विभाग भरती", ex: "arogya", re: /आरोग्य (सेवक|सेविका|विभाग)|परिचारिका|औषध निर्माता/ },
    { id: "zp", t: "जिल्हा परिषद भरती", ex: "zp", re: /जिल्हा परिषद|ग्रामपंचायत अधिकारी/ },
    { id: "nagar", t: "नगरपरिषद भरती", ex: "nagar", re: /नगर ?परिषद|नगर ?पंचायत/ },
    { id: "sscgd", t: "SSC GD Constable", ex: "sscgd", re: /SSC GD|GD (कॉन्स्टेबल|Constable)/ },
    { id: "chsl", t: "SSC CHSL", ex: "chsl", re: /CHSL/ },
    { id: "mts", t: "SSC MTS", ex: "mts", re: /\bMTS\b|मल्टी टास्किंग/ },
    { id: "nda", t: "NDA", ex: "nda", re: /\bNDA\b|राष्ट्रीय संरक्षण प्रबोधिनी/ },
    { id: "van", t: "वनरक्षक भरती", ex: "van", re: /वनरक्षक|वन विभाग/ }
    /*/navin*/
  ];
  const ALIAS = {};
  MERGE.forEach((m) => {
    const host = $(m.h), guest = $(m.g); if (!host || !guest) return;
    const gp = document.createElement("div"); gp.className = "gpanel"; gp.id = "gp-" + m.g;
    [...guest.childNodes].forEach((n) => { if (!(n.tagName === "H2")) gp.appendChild(n); });
    guest.remove();
    let bar, attr;
    if (m.bar) { bar = $(m.bar); attr = m.attr; bar.insertAdjacentHTML("beforeend", `<button class="chip" type="button" data-${attr}="${m.g}" aria-pressed="false"${m.hide ? ' style="display:none"' : ""}>${m.gl}</button>`); }
    else { attr = "mt"; bar = document.createElement("div"); bar.className = "filters"; bar.innerHTML = `<button class="chip" type="button" data-mt="" aria-pressed="true">${m.hl}</button><button class="chip" type="button" data-mt="${m.g}" aria-pressed="false">${m.gl}</button>`; host.querySelector("h2").after(bar); }
    bar.classList.add("mtabs"); host.appendChild(gp);
    bar.addEventListener("click", (e) => { const b = e.target.closest("[data-" + attr + "]"); if (!b) return; if (!m.bar) bar.querySelectorAll("[data-mt]").forEach((x) => x.setAttribute("aria-pressed", x === b)); host.classList.toggle("gon", b.dataset[attr] === m.g); });
    ALIAS[m.g] = () => { const b = bar.querySelector(`[data-${attr}="${m.g}"]`); if (b) b.click(); };
    document.querySelectorAll(`#nav a[href="#${m.g}"]`).forEach((a) => a.remove());
    document.querySelectorAll(`a[href="#${m.g}"]`).forEach((a) => a.setAttribute("href", "#" + m.h + "/" + m.g));
  });

  /* ---------- views (hash routing) ---------- */
  const VIEWS = Array.from(document.querySelectorAll("main > section")).map((s) => s.id);
  const HUB = {"pragati": "dashboard", "protsahan": "dashboard", "smartbharti": "bharti", "patrata": "bharti", "majhyanokrya": "bharti", "shishyavrutti": "yojanakosh", "pariksha": "sarav", "ujalni": "chuk", "vishleshan": "chuk", "varshik": "chalu"}, BB = {"dashboard": "dashboard", "pragati": "dashboard", "protsahan": "dashboard", "home": "home", "topic": "topic", "dose": "topic", "abhyas": "topic", "abhyasika": "topic", "timer": "topic"}, BBG = { home: "topic", exam: "sarav", ca: "dainik", help: "dashboard" };
  const bbOf = (v, g) => BB[v] || BBG[g] || v;
  function route() {
    let want = location.hash.slice(1), sub = "";
    if (want.includes("/")) [want, sub] = want.split("/");
    else if (ALIAS[want]) { sub = want; want = MERGE.find((m) => m.g === sub).h; }
    const v = VIEWS.includes(want) ? want : "home";
    if (sub && ALIAS[sub]) ALIAS[sub]();
    VIEWS.forEach((id) => { $(id).hidden = id !== v; });
    const cur = document.querySelector(`#nav a[href="#${v}"]`); const g = cur ? cur.dataset.g : "home";
    document.querySelectorAll("#nav a").forEach((a) => { a.hidden = a.dataset.g !== g; });
    $("nav").hidden = document.querySelectorAll("#nav a:not([hidden])").length < 2;
    document.body.dataset.g = g;
    document.querySelectorAll("#groups a").forEach((a) => { if (a.dataset.grp === g) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    document.querySelectorAll("#nav a").forEach((a) => a.removeAttribute("aria-current"));
    document.querySelectorAll("#bbar a").forEach((a) => { if (a.dataset.bb === bbOf(v, g)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const vNav = ["ghatna", "adhikar", "mahagk", "jilha"].includes(v) ? "gk" : HUB[v] || v;
    document.querySelectorAll("#nav a").forEach((a) => { if (a.getAttribute("href") === "#" + vNav) { a.setAttribute("aria-current", "page"); a.scrollIntoView({ block: "nearest", inline: "nearest" }); } });
    if (want && VIEWS.includes(want)) { const jump = () => { const nv = document.querySelector("nav.sections"), y = $(v).getBoundingClientRect().top + window.scrollY - nv.offsetHeight; window.scrollTo({ top: Math.max(0, y), behavior: "instant" }); }; jump(); setTimeout(jump, 60); }
  }
  const setNavH = () => { const nv = document.querySelector("nav.sections"); if (nv) document.documentElement.style.setProperty("--navh", nv.offsetHeight + "px"); };
  setNavH(); window.addEventListener("resize", setNavH); try { new ResizeObserver(setNavH).observe(document.querySelector("nav.sections")); } catch (e) {}
  window.addEventListener("hashchange", route);
  route();

  /* ---------- shared renderers ---------- */
  function table(id, head, rows, linkIdx) {
    $(id).innerHTML = `<thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>` +
      rows.map((r) => `<tr>${r.map((c, i) => `<td>${Array.isArray(c) ? (c.map((x) => `<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join("<br>") || "–") : i === linkIdx ? link(c) : esc(c)}</td>`).join("")}</tr>`).join("") + "</tbody>";
  }
  const bullets = (id, items) => { $(id).innerHTML = items.map((x) => `<li>${esc(x)}</li>`).join(""); };

  function status(job) {
    const open = d(job.open), last = d(job.last);
    if (last && daysTo(last) < 0) return { cls: "closed", text: "अर्ज बंद", rank: 3 };
    if (open && daysTo(open) > 0) return { cls: "soon", text: "अर्ज " + fmtShort.format(open) + " पासून", rank: 1 };
    if (last) {
      const n = daysTo(last);
      if (n === 0) return { cls: "warn", text: "आज शेवटचा दिवस", rank: 0, n };
      return { cls: n <= 5 ? "warn" : "ok", text: num.format(n) + " दिवस बाकी", rank: 0, n };
    }
    return { cls: "soon", text: "लवकरच", rank: 2 };
  }

  let JOBS = [], level = "all", hideClosed = true;
  /* भरती: अधिकृत जाहिरात + थेट अर्ज लिंक (खासगी संकेतस्थळांचे दुवे दाखवत नाही) */
  function jobBtns(j, small) {
    const a = (u, t, c) => u ? `<a class="${small ? "dl" : "jb " + c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : "";
    return a(j.apply, "✍️ थेट अर्ज करा", "jb-apply") + a(j.notice, "📄 अधिकृत जाहिरात", "jb-notice") + a(j.notice2, "📄 " + esc(j.notice2Text || "अधिकृत जाहिरात (२)"), "jb-notice") +
      a(j.official, small ? "अधिकृत संकेतस्थळ →" : "🏛 अधिकृत संकेतस्थळ (" + esc(host(j.official)) + ")", "jb-site") +
      (!j.apply && j.applyText ? `<span class="jb-note">${esc(j.applyText)}</span>` : "");
  }

  /* ---------- alerts: share + calendar ---------- */
  const PORTAL_URL = location.protocol.startsWith("http") && !/claude\.ai|claudeusercontent/.test(location.host) ? location.href.split("#")[0] : "";
  function jobText(j, s) {
    const last = d(j.last);
    return `📢 ${j.org}: ${j.post}` + (j.posts ? ` (${num.format(j.posts)} जागा)` : "") +
      `\nपात्रता: ${j.qual}` + (last ? `\nशेवटची तारीख: ${fmt.format(last)} (${s.text})` : "") +
      (j.apply ? `\nथेट अर्ज: ${j.apply}` : "") + (j.notice ? `\nअधिकृत जाहिरात: ${j.notice}` : "") + `\nअधिकृत संकेतस्थळ: ${j.official}` + (PORTAL_URL ? `\nअधिक माहिती: ${PORTAL_URL}` : "");
  }
  const waLink = (t) => "https://wa.me/?text=" + encodeURIComponent(t);
  const tgLink = (t, u) => "https://t.me/share/url?url=" + encodeURIComponent(u || PORTAL_URL || "https://mahadbt.maharashtra.gov.in") + "&text=" + encodeURIComponent(t);
  function shareRow(text, url, idx) {
    return `<div class="share"><a class="btn wa" href="${esc(waLink(text))}" target="_blank" rel="noopener">WhatsApp वर पाठवा</a><a class="btn tg" href="${esc(tgLink(text, url))}" target="_blank" rel="noopener">Telegram वर पाठवा</a>${idx >= 0 && d(JOBS[idx].last) ? `<button class="btn" type="button" data-ics="${idx}">📅 शेवटच्या तारखेची आठवण</button>` : ""}</div>`;
  }
  /* आठवणी: 2 दिवस आधी, 1 दिवस आधी व शेवटच्या दिवशी सकाळी 9 वाजता; जी वेळ आधीच उलटली ती वगळून. एकही उरली नाही तर 10 मिनिटांनी लगेच आठवण. */
  function alarmsFor(last, post, clean) {
    const at = (days, h) => { const x = new Date(last); x.setDate(x.getDate() - days); x.setHours(h, 0, 0, 0); return x; };
    const utc = (x) => x.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const L = [[2, "2 दिवसांत अर्जाची मुदत संपते: "], [1, "उद्या अर्जाची शेवटची तारीख: "], [0, "आज अर्जाची शेवटची तारीख: "]]
      .map(([n, t]) => [at(n, 9), t]).filter(([x]) => x - Date.now() > 5 * 60000);
    if (!L.length) L.push([new Date(Date.now() + 10 * 60000), "अर्जाची मुदत लवकरच संपते: "]);
    return L.flatMap(([x, t]) => ["BEGIN:VALARM", "TRIGGER;VALUE=DATE-TIME:" + utc(x), "ACTION:DISPLAY", "DESCRIPTION:" + clean(t + post), "END:VALARM"]);
  }
  function icsFor(j) {
    const last = d(j.last), ymd = (x) => x.getFullYear() + String(x.getMonth() + 1).padStart(2, "0") + String(x.getDate()).padStart(2, "0");
    const next = new Date(last); next.setDate(next.getDate() + 1);
    const clean = (t) => String(t).replace(/[,;\\]/g, " ").replace(/\n/g, " ");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Shivdisha//MR", "BEGIN:VEVENT",
      "UID:" + ymd(last) + "-" + encodeURIComponent(j.post).slice(0, 40) + "@shivdisha.in",
      "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
      "DTSTART;VALUE=DATE:" + ymd(last), "DTEND;VALUE=DATE:" + ymd(next),
      "SUMMARY:" + clean("अर्जाची शेवटची तारीख: " + j.org + " " + j.post),
      "DESCRIPTION:" + clean("अधिकृत संकेतस्थळ " + j.official), "URL:" + (j.apply || j.notice || j.official),
      ...alarmsFor(last, j.post, clean),
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  }
  async function saveFile(filename, text, type) {
    try {
      const dl = window.claude && await window.claude.use("downloads");
      if (dl) { await dl.save({ filename, data: new Blob([text], { type }) }); return; }
    } catch (e) { if (e && e.code && e.code !== "unavailable") return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = filename;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ics]"); if (!b) return;
    const j = JOBS[+b.dataset.ics]; saveFile("bharti-" + j.last + ".ics", icsFor(j), "text/calendar");
  });
  function renderAlerts() {
    const soon = JOBS.map((j) => ({ j, s: status(j) })).filter(({ s }) => s.n != null && s.n <= 7).sort((a, b) => a.s.n - b.s.n);
    const box = $("alerts"); if (!soon.length) { box.hidden = true; return; }
    const lines = soon.map(({ j, s }) => `• ${j.org}: ${j.post} (${s.text})`);
    const text = "⏰ या आठवड्यात अर्जाची मुदत संपणाऱ्या भरती:\n" + lines.join("\n") + (PORTAL_URL ? "\n\nसर्व माहिती: " + PORTAL_URL : "\n\nअर्ज करण्यापूर्वी अधिकृत जाहिरात पाहा.");
    box.innerHTML = `<h3>⏰ या आठवड्यात अर्जाची मुदत संपणाऱ्या भरती</h3><ul>${soon.map(({ j, s }) => `<li><b>${esc(j.post)}</b> (${esc(j.org)}) · ${esc(s.text)}</li>`).join("")}</ul>
      <div class="row"><a class="btn wa" href="${esc(waLink(text))}" target="_blank" rel="noopener">मित्रांना WhatsApp वर कळवा</a><a class="btn tg" href="${esc(tgLink(text))}" target="_blank" rel="noopener">Telegram वर कळवा</a></div>
      <p>प्रत्येक भरतीखालील “📅 आठवण” बटणाने फोनच्या कॅलेंडरमध्ये शेवटच्या तारखेच्या 2 दिवस आधी, 1 दिवस आधी व शेवटच्या दिवशी सकाळी 9 वाजता सूचना लागते (मुदत जवळ असल्यास उरलेल्या वेळेनुसार).</p>`;
    box.hidden = false;
  }

  function renderJobs() {
    const q = $("q").value.trim().toLowerCase(), qm = BIL.make(q);
    const rows = JOBS.map((j) => ({ j, s: status(j) }))
      .filter(({ j, s }) => (level === "all" || j.level === level) && (!hideClosed || s.cls !== "closed"))
      .filter(({ j }) => !q || qm(j.org + " " + j.post + " " + j.qual + " " + (j.region || "") + " " + (j.note || "")))
      .sort((a, b) => a.s.rank - b.s.rank || (a.s.n ?? 999) - (b.s.n ?? 999));
    $("jobs").innerHTML = rows.length ? rows.map(({ j, s }) => {
      const last = d(j.last), exam = d(j.exam);
      const facts = [
        j.posts ? `जागा <b>${j.postsApprox ? "सुमारे " : ""}${num.format(j.posts)}</b>` : "",
        `पात्रता <b>${esc(j.qual)}</b>`,
        j.age ? `वय <b>${esc(j.age)}</b>` : "",
        j.pay ? `वेतन <b>${esc(j.pay)}</b>` : "",
        `शेवटची तारीख <b>${last ? fmt.format(last) : esc(j.lastText || "जाहीर व्हायची")}</b>`,
        exam ? `परीक्षा <b>${fmt.format(exam)}</b>` : "",
        j.note ? `<b>${esc(j.note)}</b>` : ""
      ].filter(Boolean).map((f) => `<span>${f}</span>`).join("");
      return `<article class="job ${s.cls === "closed" ? "closed" : ""}">
        <div style="min-width:0"><div class="org">${esc(j.org)} · ${esc(j.region)}</div><h3>${esc(j.post)}</h3></div>
        <span class="badge ${s.cls}">${s.text}</span>
        <div class="facts">${facts}</div>
        <div class="links jlinks">${jobBtns(j)}</div>
        ${s.cls !== "closed" ? shareRow(jobText(j, s), j.notice || j.official, JOBS.indexOf(j)) : ""}
      </article>`;
    }).join("") : `<p class="empty">या निवडीनुसार भरती सापडली नाही.</p>`;
  }

  function renderAdmissions(list) {
    const rows = list.map((a) => ({ a, s: status(a) })).filter(({ s }) => s.cls !== "closed").sort((x, y) => x.s.rank - y.s.rank || (x.s.n ?? 999) - (y.s.n ?? 999));
    $("admissions").innerHTML = rows.map(({ a, s }) => {
      const last = d(a.last), exam = d(a.exam);
      return `<article class="job"><div style="min-width:0"><div class="org">${esc(a.who)}</div><h3>${esc(a.name)}</h3></div>
        <span class="badge ${s.cls}">${s.text}</span>
        <div class="facts"><span>शेवटची तारीख <b>${last ? fmt.format(last) : "जाहीर व्हायची"}</b></span>${exam ? `<span>परीक्षा <b>${esc(a.examText || fmt.format(exam))}</b></span>` : ""}</div>
        <div class="links">${link(a.url, "अधिकृत संकेतस्थळ (" + host(a.url) + ")")}</div></article>`;
    }).join("") || `<p class="empty">सध्या कोणताही प्रवेश अर्ज सुरू नाही.</p>`;
  }

  function renderToday(data, guide) {
    const all = data.jobs.map((j) => ({ name: j.post, last: j.last, s: status(j) }))
      .concat((guide ? guide.openAdmissions : []).map((a) => ({ name: a.name, last: a.last, s: status(a) })));
    const open = all.filter((x) => x.s.rank === 0);
    $("t-open").textContent = num.format(open.length);
    const near = open.sort((a, b) => a.s.n - b.s.n)[0];
    if (near) { $("t-near").textContent = fmtShort.format(d(near.last)); $("t-near-l").textContent = near.name.split("(")[0].trim() + " · " + near.s.text; }
    const next = data.calendar.map((c) => ({ ...c, dt: d(c.date), et: d(c.end) || d(c.date) })).filter((c) => c.dt && daysTo(c.et) >= 0).sort((a, b) => a.dt - b.dt)[0];
    if (next) { const n = daysTo(next.dt); $("t-exam").textContent = fmtShort.format(next.dt); $("t-exam-l").textContent = next.exam + " · " + (n > 0 ? num.format(n) + " दिवस" : n === 0 ? "आज" : "सुरू आहे"); }
  }

  function renderCal(rows) {
    $("cal").innerHTML = rows.map((c) => {
      const dt = d(c.date), et = d(c.end) || dt, n = daysTo(dt), ne = daysTo(et);
      return `<tr><td class="d">${fmt.format(dt)}${c.end ? " – " + fmt.format(et) : ""}</td><td>${esc(c.exam)}</td><td class="left">${n > 0 ? num.format(n) + " दिवस" : n === 0 ? "आज" : ne >= 0 ? "सुरू आहे" : "झाली"}</td></tr>`;
    }).join("");
  }

  function renderList(id, items) {
    $(id).innerHTML = items.map((x) => {
      const last = d(x.last);
      let extra = x.tag ? `<em>${esc(x.tag)}</em>` : "";
      if (last) { const n = daysTo(last); extra += `<em> · ${n < 0 ? "मुदत संपली" : n === 0 ? "आज शेवटचा दिवस" : num.format(n) + " दिवस बाकी"}</em>`; }
      return `<a class="item" href="${esc(x.url)}" target="_blank" rel="noopener">${extra}<strong>${esc(x.name)}</strong><span>${esc(x.what)}</span></a>`;
    }).join("");
  }

  function renderPaths(paths) {
    $("paths").innerHTML = paths.map((p) => `<div class="path"><h3>${esc(p.stage)}</h3><ul>${p.paths.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
  }

  function chipTabs(boxId, attr, onPick) {
    $(boxId).addEventListener("click", (e) => {
      const b = e.target.closest("[data-" + attr + "]"); if (!b) return;
      $(boxId).querySelectorAll("[data-" + attr + "]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      onPick(b.dataset[attr]);
    });
  }

  function renderGuide(g) {
    renderAdmissions(g.openAdmissions);
    bullets("mpsc-updates", g.mpscUpdates);

    const ent = (k) => table("entrance", ["परीक्षा", "पात्रता", "अभ्यासक्रम", "अर्ज / परीक्षा कालावधी", "संकेतस्थळ", "NDLI सराव साहित्य"], g.entrance[k], 4);
    ent("12th"); chipTabs("entrance-tabs", "ent", ent);

    const qual = (k) => table("byqual", ["भरती", "किमान पात्रता", "वय", "जाहिरात साधारण", "संकेतस्थळ"], g.govtByQual[k], 4);
    qual("10th"); chipTabs("qual-tabs", "q", qual);

    const p = g.police;
    $("police").innerHTML = `<div><ul class="bullets"><li><b>पदे:</b> ${esc(p.posts)}</li><li><b>पात्रता:</b> ${esc(p.qual)}</li><li><b>वय:</b> ${esc(p.age)}</li><li><b>लेखी परीक्षा:</b> ${esc(p.written)}</li><li>${esc(p.note)} ${link(p.url, "mahapolice.gov.in")}</li></ul></div>
      <div><div class="tablebox"><table class="dtable"><thead><tr><th>शारीरिक निकष</th><th></th></tr></thead><tbody>${p.height.concat(p.physical.map((r) => ["मैदानी चाचणी: " + r[0], r[1]])).map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div></div>`;
    table("defence", ["मार्ग", "माहिती", "संकेतस्थळ"], g.defence, 2);

    $("institutes").innerHTML = g.institutes.map((i) => `<article><h3>${esc(i.name)}</h3><div class="full">${esc(i.full)} · ${esc(i.hq)}</div>
      <span class="for">${esc(i.for)}</span><ul>${i.offers.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
      <div class="contact">${link(i.url)}<span class="phone">${esc(i.phone)}</span></div></article>`).join("");

    renderList("scholarships", g.scholarships);
    bullets("sch-mistakes", g.scholarshipMistakes);
    table("documents", ["कागदपत्र", "कोठून मिळते", "कधी लागते"], g.documents);
    renderList("internships", g.internships);

    bullets("prep-steps", g.prep.steps);
    bullets("prep-reading", g.prep.reading);

    table("skills", ["कोर्स", "कालावधी", "पात्रता", "नोकरी / व्यवसाय"], g.skills);
    table("corporate", ["पद", "किमान पात्रता", "अंदाजे पगार (महिना)"], g.corporate);

    table("interests", ["मी कसा / कशी आहे?", "काय आवडते", "जुळणारी क्षेत्रे"], g.interests);
    table("emerging", ["क्षेत्र", "आवश्यक शिक्षण", "भूमिका"], g.emerging);
    bullets("ai-skills", g.aiSkills);

    table("mudra", ["गट", "कर्ज मर्यादा", "कोणासाठी"], g.mudra);
    bullets("biz-q", g.bizQuestions);
    table("corporations", ["महामंडळ", "लाभार्थी", "संकेतस्थळ"], g.corporations, 2);

    bullets("fraud-signs", g.fraud.signs);
    bullets("fraud-do", g.fraud.do);
    table("helplines", ["सेवा", "क्रमांक / संकेतस्थळ"], g.helplines);
    bullets("wellbeing", g.wellbeing);
    bullets("resume", g.resume);
    bullets("parents", g.parents);
    Object.entries(g.updates || {}).forEach(([sec, items]) => {
      const el = $(sec); if (!el || !items.length) return;
      const box = document.createElement("div"); box.className = "updates";
      box.innerHTML = `<h3>ताजी अपडेट (इंटरनेटवरील स्रोतांमधून)</h3><ul>${items.slice().sort((a, b) => b.date.localeCompare(a.date)).map((u) => `<li><time>${fmtShort.format(d(u.date))}</time>${esc(u.text)} ${link(u.url, "स्रोत: " + u.src)}</li>`).join("")}</ul>`;
      el.querySelector(".sub").after(box);
    });
    if (g.certificates) {
      const c = g.certificates;
      $("cert-caveat").innerHTML = esc(c.caveat) + " " + link(c.portal, "aaplesarkar.mahaonline.gov.in");
      if (c.verify) $("cert-caveat").innerHTML += `<br><br><b>तपासणी (${esc(fmt.format(d(c.verify.checked)))}):</b> ${esc(c.verify.summary)}<ol style="margin:6px 0 0">${c.verify.how.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
      $("certs").innerHTML = c.items.map((i) => `<article><h3>${esc(i.name)}</h3><div class="full">${esc(i.use)}</div>
        <span class="for">${esc(i.authority)}${i.days ? " · " + i.days + " दिवसांत" : ""}</span>
        <ul>${i.docs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${i.note ? `<p class="full" style="margin:0 0 8px">${esc(i.note)}</p>` : ""}
        <div class="contact">${i.official ? link(i.official, "अधिकृत माहिती") : link(c.portal, "आपले सरकार पोर्टल")}${i.src.map((u, n) => link(u, "संदर्भ " + (n + 1))).join("")}</div></article>`).join("");
      bullets("cert-steps", c.steps);
      $("cert-offline").textContent = c.offline;
      $("cert-appeal").textContent = c.appeal;
    }
  }

  function renderFeeds(feeds) {
    const cats = Object.entries(feeds.categories || {});
    let current = cats[0] && cats[0][0];
    function show() {
      if (!$("feed")) return;
      $("feedtabs").innerHTML = cats.map(([k, c]) => `<button class="chip" data-cat="${k}" aria-pressed="${k === current}">${esc(c.label)}</button>`).join("");
      const items = (feeds.categories[current] || {}).items || [];
      $("feed").innerHTML = items.length ? items.map((it) => {
        const dt = it.date ? new Date(it.date) : null;
        return `<li><a href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.title)}</a><small>${esc(it.source)}${dt ? " · " + fmtShort.format(dt) : ""}</small></li>`;
      }).join("") : `<li class="empty">या विभागात आज नवीन बातमी नाही.</li>`;
    }
    if ($("feedtabs")) $("feedtabs").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { current = b.dataset.cat; show(); } });
    show();
    if (feeds.updated) $("stamp").textContent = "माहिती शेवटच्या अपडेट: " + new Intl.DateTimeFormat("mr-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(feeds.updated)) + " (भारतीय वेळ)";
  }

  document.querySelectorAll("[data-level]").forEach((b) => b.addEventListener("click", () => {
    level = b.dataset.level;
    document.querySelectorAll("[data-level]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    renderJobs();
  }));
  $("hide-closed").addEventListener("click", (e) => { hideClosed = !hideClosed; e.currentTarget.setAttribute("aria-pressed", hideClosed); renderJobs(); });
  $("q").addEventListener("input", renderJobs);

  /* ---------- extra per-tab info ---------- */

  /* विभागातील माहितीचा क्रम व उप-टॅब */
  const ORG = {
    bharti: { order: ["अर्ज भरण्यापूर्वी तपासणी", "भरती अर्जासाठी कागदपत्रे", "भरतीची अधिकृत माहिती", "MPSC मधील नवीन बदल", "परीक्षा वेळापत्रक"] },
    shishyavrutti: { order: ["आणखी शिष्यवृत्त्या", "प्रवेशापूर्वी तयार ठेवायची", "अर्ज करताना टाळायच्या चुका", "शिष्यवृत्ती मिळवण्यासाठी", "इंटर्नशिप व शिकाऊ"] },
    kaushalya: { order: ["कौशल्य व शिकाऊ उमेदवारीसाठी", "कॉर्पोरेट क्षेत्रातील"] },
    dakhle: { order: ["कोणत्या कामासाठी", "ऑनलाइन अर्ज कसा", "इंटरनेट नसल्यास", "दाखल्यांबाबत", "विवाहित स्त्रियांचे", "विवाह नोंदणी", "राजपत्रात नावबदल", "परीक्षेच्या दिवशी", "नावबदल व विवाह"] },
    madat: { order: ["महत्त्वाचे हेल्पलाईन", "नोकरीच्या फसवणुकीची", "काय करावे", "ऑनलाइन सुरक्षितता", "परीक्षेचा ताण", "रिझ्युमे व मुलाखत", "पालकांसाठी"] },
    abhyas: { tabs: [
      ["start", "🧭 सुरुवात व अभ्यास पद्धत", ["स्पर्धा परीक्षा अभ्यास मार्गदर्शन", "2. ", "3. ", "4. ", "5. ", "अभ्यासाची योग्य पद्धत"]],
      ["plan", "📅 नियोजन व वेळापत्रक", ["रोजच्या अभ्यासाचे नमुना", "राज्यसेवा पूर्व परीक्षा", "रोजचे वाचन"]],
      ["lect", "🎓 लेक्चर्स व अभ्यास साहित्य", ["अभ्यासक्रम आणि अधिकृत", "लेक्चर्स आणि ऑनलाइन", "अभ्यास साहित्य", "आणखी मोफत अभ्यास"]],
      ["vichar", "💡 यशाचे मार्गदर्शन (विचारधन)", ["करिअर विचारधन"]]] },
    career: { tabs: [
      ["self", "🔍 स्वतःची ओळख", ["करिअर निवडताना स्वतःला", "आवडीचे सहा प्रकार", "करिअर विचारधन: विद्यार्थ्यांसाठी 10"]],
      ["path", "🛤️ शिक्षणानंतरचे पर्याय", ["शिक्षणाच्या टप्प्यानुसार", "करिअर विचारधन: करिअर निवड", "महाविद्यालय निवडण्यासाठी"]],
      ["future", "🤖 AI व भविष्यातील क्षेत्रे", ["भविष्यातील उदयोन्मुख", "AI युगात टिकणारी", "करिअर विचारधन: तंत्रज्ञान"]],
      ["help", "🤝 मोफत करिअर मार्गदर्शन", ["मोफत करिअर मार्गदर्शन"]]] },
    udyog: { tabs: [
      ["start", "🚀 व्यवसायाची सुरुवात", ["पारंपरिक व्यवसाय की", "व्यवसाय सुरू करण्यापूर्वीचे", "मोकळी जागा", "स्टार्टअप उभारणीचा", "व्यवसाय सुरू करण्याचे कायदेशीर"]],
      ["loan", "💰 कर्ज, अनुदान व योजना", ["इनक्युबेशन, अनुदान व संस्था", "प्रधानमंत्री मुद्रा", "लघुउद्योग व व्यवसायासाठी", "विकास महामंडळे", "कर सवलत"]],
      ["reg", "📝 स्टार्टअप नोंदणी (DPIIT)", ["Startup India", "NSWS पोर्टलवर", "अर्ज करताना टाळायच्या 5", "स्टार्टअपसाठी अधिकृत", "स्रोत"]],
      ["vichar", "💡 उद्योजकांचे विचारधन", ["करिअर विचारधन"]]], pull: [["industry-list", "इनक्युबेशन, अनुदान व संस्था"]] },
    ghatna: { tabs: [
      ["nirmiti", "📜 निर्मिती व सरनामा", ["राज्यघटनेची निर्मिती", "सरनामा", "घटनेचे स्रोत"]],
      ["hakk", "⚖️ हक्क, तत्त्वे व कर्तव्ये", ["मूलभूत हक्क", "मार्गदर्शक तत्त्वे", "मूलभूत कर्तव्ये"]],
      ["kalam", "📑 कलमे, दुरुस्त्या व परिशिष्टे", ["महत्त्वाची कलमे", "महत्त्वाच्या घटनादुरुस्त्या", "राज्यघटनेची 12 परिशिष्टे"]],
      ["kayde", "⚖️ नवीन फौजदारी कायदे", ["नवीन फौजदारी कायदे", "जुनी व नवी कलमे", "फौजदारी प्रक्रियेतील"]],
      ["pad", "🏛️ घटनात्मक पदे", ["घटनात्मक पदे"]],
      ["sarav", "📝 सराव प्रश्न", ["सराव प्रश्न"]]] },
    mahagk: { tabs: [
      ["olakh", "🗺️ ओळख व प्रशासन", ["महाराष्ट्राची ओळख", "महाराष्ट्राचे 6 प्रशासकीय", "राज्याची प्रतीके", "शेजारी राज्ये", "विधिमंडळ"]],
      ["bhugol", "⛰️ भूगोल", ["नद्या व उगम", "महत्त्वाची धरणे", "प्राकृतिक रचना", "थंड हवेची ठिकाणे"]],
      ["van", "🐅 वने व वन्यजीव", ["व्याघ्र प्रकल्प", "राष्ट्रीय उद्याने"]],
      ["varsa", "🏰 वारसा स्थळे व किल्ले", ["युनेस्को", "मराठा लष्करी"]],
      ["sant", "🙏 संत व समाजसुधारक", ["संत परंपरा", "समाजसुधारक"]],
      ["quiz", "📝 सराव प्रश्न व जिल्हा क्विझ", ["सराव प्रश्न", "जिल्हा ओळखा"]]] },
    adhikar: { tabs: [
      ["rti", "📘 माहिती अधिकार 2005", ["माहितीचा अधिकार अधिनियम 2005", "माहिती अधिकार: महत्त्वाची", "कलम 8(1)"]],
      ["arj", "📝 अर्ज, शुल्क व अपील", ["माहिती अधिकार: अर्जापासून", "महाराष्ट्रातील शुल्क", "चालू घडामोडी", "RTI अर्ज कसा", "ऑनलाइन RTI"]],
      ["rts", "🏛️ लोकसेवा हक्क 2015", ["महाराष्ट्र लोकसेवा हक्क", "लोकसेवा हक्क: महत्त्वाची", "लोकसेवा हक्क: अर्जापासून", "राज्य सेवा हक्क आयोग", "लोकसेवा हक्क: दाखला"]],
      ["vapar", "⚖️ तुलना व प्रत्यक्ष वापर", ["दोन्ही कायद्यांची तुलना", "विद्यार्थ्यांसाठी"]],
      ["sarav", "✍️ सराव प्रश्न", ["सराव प्रश्न"]]] },
    talathi: { tabs: [
      ["pariksha", "📋 परीक्षा व नियोजन", ["तलाठी भरती", "ग्रामसेवक", "अभ्यासाचे नियोजन"]],
      ["mahsul", "🌾 महसूल व 7/12", ["महसूल प्रशासनाची", "गाव नमुने"]],
      ["panchayat", "🏡 पंचायत राज", ["पंचायत राज", "ग्रामपंचायत"]],
      ["sarav", "📝 सराव प्रश्न", ["सराव प्रश्न"]]] },
    agniveer: { tabs: [
      ["yojana", "🎖️ अग्निपथ योजना", ["अग्निपथ योजना", "अग्निवीरांचे मासिक"]],
      ["patrata", "✅ पात्रता व निवड", ["पात्रता", "निवड प्रक्रिया"]],
      ["sharirik", "🏃 शारीरिक चाचणी व तयारी", ["शारीरिक क्षमता", "तयारी कशी"]],
      ["sarav", "📝 सराव प्रश्न", ["सराव प्रश्न"]]] },
  };
  function organize() {
    Object.entries(ORG).forEach(([id, cfg]) => {
      const sec = $(id); if (!sec || sec.dataset.org) return; sec.dataset.org = 1;
      (cfg.pull || []).forEach(([eid, t]) => { const e = $(eid); if (e) { const h = document.createElement("h3"); h.className = "sec"; h.textContent = t; e.before(h); } });
      const STOP = (n) => n.matches && (n.matches("h3.sec, .two, .extras, .yt, nav, .org-wrap"));
      const units = [], seen = new Set();
      sec.querySelectorAll("h3.sec").forEach((h) => {
        if (h.closest(".yt, .qcard, .toc-g")) return;
        let nodes;
        if (h.parentElement.parentElement && h.parentElement.parentElement.classList.contains("two")) nodes = [h.parentElement];
        else { nodes = [h]; let n = h.nextElementSibling; while (n && !STOP(n)) { nodes.push(n); n = n.nextElementSibling; } }
        if (seen.has(nodes[0])) return; seen.add(nodes[0]);
        units.push({ t: h.textContent.trim(), nodes });
      });
      if (!units.length) return;
      const wrap = document.createElement("div"); wrap.className = "org-wrap";
      units[0].nodes[0].before(wrap);
      const idx = (u, keys) => keys.findIndex((k) => u.t.startsWith(k));
      if (cfg.order) {
        const sorted = units.slice().sort((a, b) => { const x = idx(a, cfg.order), y = idx(b, cfg.order); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
        sorted.forEach((u) => u.nodes.forEach((n) => wrap.appendChild(n)));
      } else {
        const bar = document.createElement("div"); bar.className = "filters org-tabs"; bar.id = id + "-otabs";
        bar.innerHTML = cfg.tabs.map(([k, label], i) => `<button class="chip" type="button" data-ot="${k}" aria-pressed="${i === 0}">${esc(label)}</button>`).join("");
        wrap.appendChild(bar);
        const panes = cfg.tabs.map(([k], i) => { const d = document.createElement("div"); d.className = "org-pane"; d.dataset.k = k; d.hidden = i > 0; wrap.appendChild(d); return d; });
        const place = (u) => { for (let i = 0; i < cfg.tabs.length; i++) { const j = idx(u, cfg.tabs[i][2]); if (j >= 0) return [i, j]; } return [cfg.tabs.length - 1, 99]; };
        units.map((u) => ({ u, p: place(u) })).sort((a, b) => a.p[0] - b.p[0] || a.p[1] - b.p[1]).forEach(({ u, p }) => u.nodes.forEach((n) => panes[p[0]].appendChild(n)));
        chipTabs(bar.id, "ot", (k) => { panes.forEach((d) => (d.hidden = d.dataset.k !== k)); if (bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ block: "start" }); });
      }
      sec.querySelectorAll(".two, .extras").forEach((d) => { if (!d.children.length) d.remove(); });
    });
  }
  document.addEventListener("click", (e) => { if (e.target.closest("#sarav-sutre")) { const h = document.querySelector("#sarav .extras h3.sec"); if (h) h.scrollIntoView({ behavior: "smooth", block: "start" }); } });
  function renderExtras(x) {
    let n = 0;
    Object.entries(x.tabs).forEach(([sec, blocks]) => {
      const el = $(sec); if (!el) return;
      const box = document.createElement("div"); box.className = "extras";
      box.innerHTML = blocks.map((b) => {
        const body = xbody(b); return b.grp ? `<div class="xg" data-xg="${esc(b.grp)}"${b.cat ? ` data-xc="${esc(b.cat)}"` : ""} style="display:none">${body}</div>` : body;
      }).join("");
      function xbody(b) {
        const h = `<h3 class="sec">${esc(b.title)}</h3>`;
        if (b.type === "mcq") {
          let lastSec = "";
          return h + `<p class="sub">${esc(b.note)}</p><div class="quiz mcq">${b.qs.map((q, i) => {
            const head = q.sec && q.sec !== lastSec ? `<h4 style="margin:10px 0 0;color:var(--accent)">${esc(q.sec)}</h4>` : ""; lastSec = q.sec || lastSec;
            return head + `<div class="qcard" data-a="${q.a}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div><details class="reveal"><summary>उत्तर व स्पष्टीकरण पहा</summary><p class="exp"><b>उत्तर: ${esc(q.o[q.a])}</b><br>${esc(q.e)}</p></details></div>`;
          }).join("")}</div>`;
        }
        if (b.type === "html") return h + `<div class="article${/बालभारती|सूत्रे|नियम|ट्रिक्स|वन-लायनर|सखोल/.test(b.title || "") ? " kwbox" : ""}${/नोट्स/.test(b.title || "") ? " nn-notes" : ""}">${b.html}</div>`;
        if (b.type === "quote") return `<p class="callout" style="margin-top:1.25rem;font-weight:500">${esc(b.text)}</p>`;
        if (b.type === "bullets") return h + `<ul class="bullets kwl">${b.items.map((i) => `<li>${kw(i)}</li>`).join("")}</ul>`;
        if (b.type === "table") return h + `<div class="tablebox"><table class="dtable"><thead><tr>${b.head.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${b.note ? `<p class="sub" style="margin-top:6px">${esc(b.note)}</p>` : ""}`;
        const id = "ex-" + sec + "-" + (n++);
        return h + `<div class="list" id="${id}"></div>`;
      }
      const yt = el.querySelector(".yt"), gl = sec === "gk" && $("gk-count"); gl ? gl.before(box) : yt ? el.insertBefore(box, yt) : el.appendChild(box);
      if (sec === "gk") { GKX.set({ num: numNotes }); GKX.notes(); } else box.querySelectorAll(".nn-notes").forEach(numNotes); box.querySelectorAll(".kwbox").forEach(kwNodes);
      let k = 0; blocks.forEach((b) => { if (b.type === "links") { renderList(box.querySelectorAll(".list")[k++].id, b.items); } });
    });
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".mcq .opt"); if (!b || b.disabled) return;
    const card = b.closest(".qcard"), ans = +card.dataset.a;
    card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === ans) x.classList.add("right"); });
    if (+b.dataset.k !== ans) { b.classList.add("wrong"); try { const o = [...card.querySelectorAll(".opt")].map((x) => x.textContent); const h = card.querySelector("h3").cloneNode(true); h.querySelector("b")?.remove(); const ex = card.querySelector(".exp"); srsWrong({ q: h.textContent.trim(), o, a: ans, e: ex && ex.lastChild ? ex.lastChild.textContent.trim() : "" }); } catch (e) {} }
    card.querySelector("details").open = true;
  });

  /* ---------- syllabus + papers ---------- */
  // Ajit (2026-12-26): ज्या परीक्षेची एकही प्रश्नपत्रिका पोर्टलवर नाही तिथे तसे लिहायचे; पेपर जोडल्यावर इथून id काढा
  const NOPP = { nagar: "🏙️ नगरपरिषद व नगरपंचायत" }, NOPPT = '<p class="empty">प्रश्नपत्रिका नाही.</p>';
  const PKIND = { official: "अधिकृत", private: "खाजगी", search: "शोध" };
  function renderExams(ex) {
    $("exam-note").textContent = ex.note;
    const ENT = ["mhtcet", "neet", "jee"];
    const mk = (tabs, list, key, arr) => {
    $(tabs).innerHTML = `<button class="chip" data-${key}="all" aria-pressed="true">सर्व</button>` + arr.map((e) => `<button class="chip" data-${key}="${e.id}" aria-pressed="false">${esc(e.name.split(" (")[0])}</button>`).join("");
    const show = (id) => {
      $(list).innerHTML = arr.filter((e) => id === "all" || e.id === id).map((e) => `<article class="exam" data-ex="${e.id}"><h3>${esc(e.name)}</h3><p class="by">${esc(e.body)} · पात्रता: ${esc(e.level)} · ${link(e.official, "अधिकृत संकेतस्थळ")} · ${NOPP[e.id] ? "प्रश्नपत्रिका नाही" : `<a href="#prashnapatrika" data-pp="${e.id}">मागील प्रश्नपत्रिका</a>`}</p>
        <div class="tablebox"><table class="dtable"><thead><tr><th>टप्पा / विषय</th><th>प्रश्न</th><th>गुण</th><th>वेळ</th></tr></thead><tbody>${e.pattern.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
        <h4 style="margin:6px 0 4px">अभ्यासक्रम</h4><ul class="bullets">${e.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><p class="note">${esc(e.notes)}</p></article>`).join("");
    };
    show("all"); chipTabs(tabs, key, show); };
    mk("exam-tabs", "exam-list", "exam", ex.exams.filter((e) => !ENT.includes(e.id)));
    if ($("ent-exam-list")) mk("ent-exam-tabs", "ent-exam-list", "entx", ex.exams.filter((e) => ENT.includes(e.id)));
    $("paper-list").innerHTML = ex.exams.map((e) => `<div class="ppr" id="pp-${e.id}"><h3>${esc(e.name)}</h3>${NOPP[e.id] ? NOPPT : ""}${e.papers.length || NOPP[e.id] ? "" : `<p class="sub">मागील प्रश्नांसाठी वरचा ‘पोलीस प्रशासन’ टॅब आणि <a href="#policebharti">पोलीस भरती → जिल्हानिहाय सराव परीक्षा</a> पाहा.</p>`}<div class="list">${e.papers.map((p) => `<a class="item" href="${esc(p.url)}" target="_blank" rel="noopener"><em class="k-${p.kind}">${PKIND[p.kind]}${p.years ? " · " + esc(p.years) : ""}</em><strong>${esc(p.name)}</strong><span>${esc(p.what)}</span></a>`).join("")}</div></div>`).join("");
    document.addEventListener("click", (ev) => { const a = ev.target.closest("[data-pp]"); if (!a) return; setTimeout(() => { const t = $("pp-" + a.dataset.pp); if (t) t.scrollIntoView({ block: "start" }); }, 50); });
  }

  /* ---------- daily quiz ---------- */
  function renderQuiz([qz, dq]) {
    const today = new Date(); const dayNo = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 864e5);
    $("quiz-note").textContent = `${fmt.format(today)} ची चाचणी. ` + qz.note;
    const days = dq && dq.days && dq.days.length ? dq.days : null;
    const QG = [["gk", "सामान्य ज्ञान चाचणी", ["mpsc", "vidnyan", "bb-ib", "talathi"]], ["police", "पोलीस भरती चाचणी", ["police"]], ["marathi", "मराठी व्याकरण चाचणी", ["marathi"]], ["en", "इंग्रजी चाचणी", ["bb-en"]], ["gb", "अंकगणित व बुद्धिमत्ता एकत्रित चाचणी", ["ganit", "buddhi"]]]
      .map(([id, name, src]) => ({ id, name, src: src.map((k) => qz.sets.find((x) => x.id === k)).filter(Boolean) })).filter((g) => g.src.length);
    const sets = (days ? [{ id: "dca", name: "चालू घडामोडी चाचणी" }] : []).concat(QG);
    $("quiz-tabs").innerHTML = sets.map((x, i) => `<button class="chip" data-qset="${x.id}" aria-pressed="${i === 0}">${esc(x.name)}</button>`).join("");
    if (days) { $("quiz-date").innerHTML = days.map((d0, i) => `<option value="${i}">${esc(fmt.format(new Date(d0.date + "T12:00:00")))} (${num.format(d0.qs.length)} प्रश्न)</option>`).join(""); $("quiz-date").onchange = () => show("dca"); }
    const rs = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const SET = (k) => (qz.sets.find((x) => x.id === k) || { qs: [] }).qs;
    const rot = (arr, n, salt = 0) => { if (!arr.length) return []; n = Math.min(n, arr.length); const st = ((dayNo + salt) * n) % arr.length; return Array.from({ length: n }, (_, k) => arr[(st + k) % arr.length]); };
    const caN = (n, off) => (days && days[off] ? days[off].qs.slice(0, n) : []); /* फक्त निवडलेल्या दिवसाचे प्रश्न; इतर तारखांचे मिसळत नाहीत */
    const DIG = /[0-9०-९]/;
    function gkMcq(c, salt) {
      const items = c.items.filter((x) => x[1] && x[1].length < 60), ans = [...new Set(items.map((x) => x[1]))], r = rs(dayNo * 31 + salt);
      for (const [q, a] of rot(items, 6, salt)) {
        const d = DIG.test(a), N = (v) => v.replace(/\s+/g, " ").trim(), pool = [...new Set(ans.map(N))].filter((x) => x !== N(a) && DIG.test(x) === d && x.length <= a.length * 2.2 + 4 && x.length >= a.length * 0.4 && !q.includes(x)), ds = [];
        while (ds.length < 3 && pool.length) { const v = pool.splice(Math.floor(r() * pool.length), 1)[0]; if (!a.includes(v) && !v.includes(N(a))) ds.push(v); }
        if (ds.length < 3) continue;
        const o = ds.concat([a]); for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
        return { q: /[?？]$/.test(q) ? q : q + " ?", o, a: o.indexOf(a), e: q + ": " + a };
      }
      return null;
    }
    const GKC = ["current", "india-history", "mh-history", "bg-b2", "bg-m1", "polity", "as-k13", "science", "firsts-awards", "world", "marathi", "computer"];
    function build(id) {
      if (id === "dca") { const i = +$("quiz-date").value || 0; return [{ name: "चालू घडामोडी (" + fmt.format(new Date(days[i].date + "T12:00:00")) + ")" }, caN(20, i)]; }
      const set = QG.find((x) => x.id === id);
      if (id === "marathi") return [set, rot(SET("marathi"), 20)];
      if (id === "en") return [set, rot(SET("bb-en"), 20)];
      if (id === "gb") return [set, rot(SET("ganit"), 10).concat(rot(SET("buddhi"), 10))];
      if (id === "gk") return get("data/gk.json").then((g) => {
        const qs = []; GKC.forEach((cid, i) => { const c = g.categories.find((x) => x.id === cid); const m = c && gkMcq(c, i + 1); if (m) qs.push(m); });
        ["mpsc", "vidnyan", "bb-ib", "talathi", "police"].forEach((k, i) => qs.push(...rot(SET(k), 1, i)));
        let k = 0; const extra = ["mpsc", "vidnyan", "bb-ib", "talathi", "police"]; while (qs.length < 20 && k < 20) { const q = rot(SET(extra[k % 5]), 2, 7 + k)[1]; if (q && !qs.includes(q)) qs.push(q); k++; }
        return [set, qs.slice(0, 20)];
      });
      if (id === "police") return get("data/pjt/index.json").then((ix) => {
        const L = ix.d.length, ds = [0, 1, 2, 3, 4].map((k) => ix.d[(dayNo * 3 + k * 7) % L]);
        return Promise.all(ds.map((d) => get("data/pjt/" + d.s + ".json")).concat(get("data/pjt/_police.json"))).then((A) => {
          const P = A.pop(), dq = A.map((D, i) => { const q = rot(D.qs, 1, 13 + i)[0]; return q && (q.w || q.q.includes(D.district) ? q : Object.assign({}, q, { q: `(${D.district} जिल्हा) ` + q.q })); }).filter(Boolean);
          const qs = [].concat(rot(SET("marathi"), 3, 1), rot(SET("ganit"), 2, 2), rot(SET("buddhi"), 3, 3), dq, days ? rot(days[0].qs, 2, 5) : [], rot(SET("police"), 3, 6), rot(P.qs, 2 + (days ? 0 : 2) + (5 - dq.length), 7));
          return [{ name: set.name, sub: `जिल्हा माहितीचे प्रश्न: ${ds.map((d) => d.n).join(", ")} (प्रत्येक जिल्ह्यावर एक प्रश्न)` }, qs.slice(0, 20)];
        });
      });
      return [set, []];
    }
    let tok = 0;
    const show = (id) => {
      $("quiz-dwrap").hidden = id !== "dca"; const my = ++tok;
      $("quiz").innerHTML = `<p class="sub">प्रश्न तयार होत आहेत…</p>`; $("quiz-score").textContent = ""; $("quiz-share").innerHTML = "";
      Promise.resolve(build(id)).then(([set, qs]) => { if (my === tok) draw(set, qs); }).catch(() => { if (my === tok) $("quiz").innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत.</p>`; });
    };
    const draw = (set, qs) => {
      let done = 0, right = 0;
      $("quiz-score").textContent = ""; $("quiz-share").innerHTML = "";
      $("quiz").innerHTML = (set.sub ? `<p class="sub">${esc(set.sub)}</p>` : "") + qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("");
      $("quiz").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); srsWrong(q); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर. " : "✘ चूक. "}${esc(q.e)}</p>`);
        if (++done === qs.length) {
          $("quiz-score").textContent = `तुमचे गुण: ${num.format(right)} / ${num.format(qs.length)}. उद्या नवीन प्रश्न येतील.`;
          const t = `मी आज शिवदिशा पोर्टलवरील ${set.name} सराव चाचणीत ${right}/${qs.length} गुण मिळवले! तुम्हीही सोडवा.` + (PORTAL_URL ? " " + PORTAL_URL + "#sarav" : "");
          $("quiz-share").innerHTML = `<a class="btn wa" href="${esc(waLink(t))}" target="_blank" rel="noopener">गुण WhatsApp वर शेअर करा</a>`;
        }
      };
    };
    show(sets[0].id); chipTabs("quiz-tabs", "qset", show);
  }

  /* ---------- माझी उजळणी: bookmarks + flashcards ---------- */
  const REG = new Map(), DECKS = {};
  const DECKN = { bm: "माझे बुकमार्क", dn: "दैनंदिन चालू घडामोडी", ca: "चालू घडामोडी 2026", gk: "सामान्य ज्ञान", pl: "पोलीस प्रशासन", po: "पोलीस भरती PYQ", bo: "जिल्हानिहाय (पोलीस भरती)", ro: "जिल्हानिहाय (राज्यसेवा)" };
  const hsh = (t) => { let h = 5381; for (const c of t) h = ((h << 5) + h + c.codePointAt(0)) | 0; return (h >>> 0).toString(36); };
  let BM = {}; try { BM = JSON.parse(localStorage.getItem("vd-bm") || "{}") || {}; } catch (e) { BM = {}; }
  const saveBM = () => { try { localStorage.setItem("vd-bm", JSON.stringify(BM)); } catch (e) {} };
  function bmReg(p, q, a, c) { const id = p + ":" + hsh(q + "|" + (a || "")); if (!REG.has(id)) { REG.set(id, { id, s: p, q, a: a || "", c: c || "" }); (DECKS[p] = DECKS[p] || []).push(id); } return id; }
  const LS = { get(k, f) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? f : v; } catch (e) { return f; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const dayN = (dt = new Date()) => Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 864e5);
  const fromDayN = (n) => { const x = new Date(n * 864e5); return new Date(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()); };
  DECKN.qz = "सराव चाचणीत चुकलेले प्रश्न";
  const IV = [1, 3, 7, 30];
  let SRS = LS.get("vd-srs", {}); if (typeof SRS !== "object" || Array.isArray(SRS)) SRS = {};
  const saveSRS = () => LS.set("vd-srs", SRS);
  function srsAdd(id, x, due) { if (SRS[id]) return; SRS[id] = { s: x.s, q: x.q, a: x.a || "", c: x.c || "", b: 0, due: due == null ? dayN() + 1 : due }; saveSRS(); }
  function wrongAdd(q) { try { if (!q || !q.o || q.a == null) return; const W = LS.get("vd-wrong", {}), id = hsh(q.q); if (W[id]) { W[id].n = (W[id].n || 1) + 1; W[id].t = Date.now(); } else W[id] = { q: q.q, o: q.o.slice(0, 4), a: q.a, e: q.e || "", t: Date.now(), n: 1 }; const ks = Object.keys(W); if (ks.length > 400) ks.sort((a, b) => W[a].t - W[b].t).slice(0, ks.length - 400).forEach((k) => delete W[k]); LS.set("vd-wrong", W); } catch (e) {} }
  function srsWrong(q) { if (RZ.rp) return; wrongAdd(q); const id = "qz:" + hsh(q.q); if (SRS[id]) { SRS[id].b = 0; SRS[id].due = dayN() + 1; saveSRS(); } else srsAdd(id, { s: "qz", q: q.q, a: q.o[q.a], c: q.e }); }
  Object.keys(BM).forEach((id) => srsAdd(id, BM[id], dayN()));
  const star = (id) => `<button class="bm" type="button" data-bm="${id}" aria-pressed="${!!BM[id]}" title="उजळणीसाठी जतन करा" aria-label="उजळणीसाठी जतन करा">${BM[id] ? "★" : "☆"}</button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".bm"); if (!b) return; e.stopPropagation();
    const id = b.dataset.bm; if (BM[id]) delete BM[id]; else { const r = REG.get(id); if (r) BM[id] = { s: r.s, q: r.q, a: r.a, c: r.c, t: Date.now() }; }
    saveBM(); document.querySelectorAll(`.bm[data-bm="${id}"]`).forEach((x) => { x.textContent = BM[id] ? "★" : "☆"; x.setAttribute("aria-pressed", !!BM[id]); });
    drawUj();
  });
  let ujSrc = "bm", deck = [], pos = 0, known = 0, shown = false;
  const deckOf = (s) => s === "bm" ? Object.keys(BM).map((id) => ({ id, ...BM[id] })) : (DECKS[s] || []).map((id) => REG.get(id));
  function newDeck() { deck = deckOf(ujSrc).slice(); for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; } pos = 0; known = 0; shown = false; drawCard(); }
  function drawCard() {
    const el = $("uj-card"); if (!el) return;
    if (!deck.length) { el.innerHTML = `<p class="sub">${ujSrc === "bm" ? "अजून काहीही जतन केलेले नाही. कोणत्याही वन-लायनरसमोरील ☆ दाबा." : "हा संच लोड होत आहे…"}</p>`; return; }
    if (pos >= deck.length) { el.innerHTML = `<div class="fc"><p class="fq">संच पूर्ण! ${num.format(deck.length)} पैकी ${num.format(known)} माहीत होते.</p><div class="fbtn"><button class="btn" type="button" data-fc="again">पुन्हा सुरू करा</button></div></div>`; return; }
    const x = deck[pos];
    el.innerHTML = `<div class="fc"><span class="k">${esc(DECKN[x.s] || "")} · ${num.format(pos + 1)} / ${num.format(deck.length)} · माहीत: ${num.format(known)}</span><p class="fq">${MQ(x.q, esc)}</p>` +
      (x.a ? (shown ? `<p class="fa">${esc(x.a)}</p>` : "") : "") + (x.c ? `<span class="c">${esc(x.c)}</span>` : "") +
      `<div class="fbtn">${x.a && !shown ? `<button class="btn" type="button" data-fc="show">उत्तर पाहा</button>` : `<button class="btn" type="button" data-fc="know">✔ माहीत आहे</button><button class="btn ghost" type="button" data-fc="again1">↻ पुन्हा विचारा</button>`}${star(x.id)}</div></div>`;
  }
  function drawUj() {
    if (!$("uj-tabs")) return;
    const n = Object.keys(BM).length;
    $("uj-tabs").innerHTML = Object.keys(DECKN).filter((k) => k === "bm" || (DECKS[k] || []).length).map((k) => `<button class="chip" type="button" data-ujs="${k}" aria-pressed="${k === ujSrc}">${esc(DECKN[k])} (${num.format(k === "bm" ? n : DECKS[k].length)})</button>`).join("");
    const L = Object.keys(BM).map((id) => ({ id, ...BM[id] })).sort((a, b) => (b.t || 0) - (a.t || 0));
    $("uj-lh").textContent = `माझे जतन केलेले वन-लायनर (${num.format(n)})`;
    $("uj-list").innerHTML = L.length ? L.map((x, i) => `<li><b>${num.format(i + 1)}.</b><span>${esc(x.q)}${x.a ? ` – <span class="a">${esc(x.a)}</span>` : ""}<span class="c">${esc(DECKN[x.s] || "")}${x.c ? " · " + esc(x.c) : ""}</span></span>${star(x.id)}</li>`).join("") : `<li>अजून काहीही जतन केलेले नाही.</li>`;
    if (ujSrc === "bm" && deck.length !== n && pos === 0) newDeck();
  }
  if ($("uj-tabs")) {
    $("uj-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-ujs]"); if (!b) return; ujSrc = b.dataset.ujs; drawUj(); newDeck(); });
    $("uj-card").addEventListener("click", (e) => {
      const b = e.target.closest("[data-fc]"); if (!b) return; const a = b.dataset.fc;
      if (a === "show") shown = true; else if (a === "know") { known++; pos++; shown = false; } else if (a === "again1") { deck.push(deck[pos]); pos++; shown = false; } else if (a === "again") newDeck();
      drawCard();
    });
    window.addEventListener("hashchange", () => { if (location.hash === "#ujalni") { drawUj(); if (!deck.length || ujSrc !== "bm") newDeck(); } });
    setTimeout(() => { drawUj(); newDeck(); }, 0);
  }

  /* ---------- स्मार्ट उजळणी (1-3-7-30) ---------- */
  document.addEventListener("click", (e) => { const b = e.target.closest(".bm"); if (!b) return; const id = b.dataset.bm; if (BM[id]) srsAdd(id, BM[id], dayN() + 1); });
  let sq = [], sp = 0, sshow = false;
  function srsStart() { const t = dayN(); sq = Object.keys(SRS).filter((id) => SRS[id].due <= t).map((id) => ({ id, ...SRS[id] })); sp = 0; sshow = false; srsDraw(); }
  function srsDraw() {
    const el = $("uj-srs"); if (!el) return;
    const tot = Object.keys(SRS).length, left = Math.max(sq.length - sp, 0);
    $("srs-h").textContent = `आज उजळणीसाठी (${num.format(left)})`;
    if (left === 0) {
      const nx = Object.values(SRS).map((x) => x.due).filter((x) => x > dayN()).sort((a, b) => a - b)[0];
      el.innerHTML = `<div class="fc"><p class="fq">${tot ? "आजची उजळणी पूर्ण! ✔" : "अजून उजळणीसाठी काहीही नाही."}</p><span class="c">${tot ? `एकूण ${num.format(tot)} मुद्दे उजळणी चक्रात आहेत.` + (nx ? ` पुढची उजळणी: ${fmt.format(fromDayN(nx))}.` : "") : "सराव चाचणी सोडवा किंवा कोणत्याही वन-लायनरसमोरील ☆ दाबा."}</span></div>`;
      return;
    }
    const x = sq[sp];
    el.innerHTML = `<div class="fc"><span class="k">${esc(DECKN[x.s] || "")} · टप्पा ${num.format(Math.min(x.b + 1, 4))}/४ · ${num.format(sp + 1)} / ${num.format(sq.length)}</span><p class="fq">${MQ(x.q, esc)}</p>` +
      (x.a && sshow ? `<p class="fa">${esc(x.a)}</p>` : "") + (x.c && (sshow || !x.a) ? `<span class="c">${esc(x.c)}</span>` : "") +
      `<div class="fbtn">${x.a && !sshow ? `<button class="btn" type="button" data-sr="show">उत्तर पाहा</button>` : `<button class="btn" type="button" data-sr="ok">✔ आठवले</button><button class="btn ghost" type="button" data-sr="no">✘ आठवले नाही</button>`}</div></div>`;
  }
  if ($("uj-srs")) {
    $("uj-srs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-sr]"); if (!b) return; const a = b.dataset.sr, x = sq[sp];
      if (a === "show") { sshow = true; srsDraw(); return; }
      const r = SRS[x.id];
      if (r) { if (a === "ok") { if (r.b >= IV.length - 1) delete SRS[x.id]; else { r.due = dayN() + IV[r.b]; r.b++; } } else { r.b = 0; r.due = dayN() + 1; } saveSRS(); }
      sp++; sshow = false; srsDraw();
    });
    window.addEventListener("hashchange", () => { if (location.hash === "#ujalni") srsStart(); });
    setTimeout(srsStart, 0);
  }

  /* ---------- GK one-liners ---------- */
  function renderTaf(g) {
    $("tf-note").textContent = g.note + " (अद्ययावत: " + fmt.format(new Date(g.asOf)) + ")";
    const S = g.sources; let src = "";
    const used = Object.keys(S).filter((k) => g.items.some((x) => x.entries.some((e) => e.src === k)));
    $("tf-tabs").innerHTML = `<button class="chip" data-tfs="" aria-pressed="true">सर्व (${num.format(g.items.length)})</button>` +
      used.map((k) => `<button class="chip" data-tfs="${k}" aria-pressed="false">${esc(S[k])} (${num.format(g.items.filter((x) => x.entries.some((e) => e.src === k)).length)})</button>`).join("");
    const draw = () => {
      const t = $("tf-q").value.trim().toLowerCase(), tm = BIL.make(t);
      const list = g.items.filter((x) => (!src || x.entries.some((e) => e.src === src)) && (!t || tm(JSON.stringify(x))));
      $("tf-count").textContent = `${num.format(list.length)} तफावती दिसत आहेत.`;
      $("tf-list").innerHTML = list.length ? list.map((x, i) => `<article class="tf"><h3>${num.format(i + 1)}. ${esc(x.topic)}</h3><ul>` +
        x.entries.map((e) => `<li><span class="tfs">${esc(S[e.src] || e.src)}${e.sec ? " → " + esc(e.sec) : ""}</span> ${esc(e.text)}${e.says ? ` <b class="tfv">(${esc(e.says)})</b>` : ""}</li>`).join("") +
        `</ul>` + (x.correct ? `<p class="tfc">✔ योग्य माहिती: <b>${esc(x.correct)}</b>${x.fixed ? " <span class=\"tfd\">(सर्व विभागांत दुरुस्त केले)</span>" : ""}${x.basis ? ` <small>${esc(x.basis)}</small>` : ""}</p>` : `<p class="tfc tfu">? कोणती माहिती योग्य हे अद्याप निश्चित नाही; अधिकृत स्रोतातून तपासा.</p>`) + `</article>`).join("") : `<p>काहीही सापडले नाही.</p>`;
    };
    chipTabs("tf-tabs", "tfs", (id) => { src = id; draw(); });
    $("tf-q").addEventListener("input", draw);
    draw();
  }

  function renderGK(g, p = "gk") {
    if ($(p + "-note")) $(p + "-note").textContent = g.note + " (अद्ययावत: " + fmt.format(new Date(g.asOf)) + ")";
    const all = []; g.categories.forEach((c) => c.items.forEach(([q, a, dt, dd, src]) => all.push({ c: c.id, cn: c.name, q, a, dt, dd: Array.isArray(dd) ? dd : null, src })));
    byRecent(all, (x) => x.q + " " + x.a, (x) => x.dt);
    all.forEach((x, i) => { x.n = i + 1; x.id = bmReg(p, x.q, x.a); });
    let cat = "", grpSet = null, tSet = null;
    let gCur = "";
    const HID = new Set();
    const byIdAll = Object.fromEntries(g.categories.map((c) => [c.id, c]));
    const xg = () => { if (p === "gk") document.querySelectorAll("#gk [data-xg]").forEach((e) => { e.style.display = e.dataset.xg === gCur && (!cat || !e.dataset.xc || e.dataset.xc === cat) ? "" : "none"; }); };
    const GKG = p === "gk" ? [
      ["इतिहास", "🏛️", [], [], "notes"],
      ["भूगोल व पर्यावरण", "🌍", [], [], "notes"],
      ["राज्यघटना व राज्यशास्त्र", "⚖️", ["polity", "polity-gc"], [["ghatna", "📜 भारतीय राज्यघटना"], ["adhikar", "⚖️ माहिती अधिकार व सेवा हक्क"]], "notes"],
      ["अर्थव्यवस्था", "💰", [], [], "notes"],
      ["भारतीय आर्थिक सर्वेक्षण", "📊", [], [], "notes"],
      ["महाराष्ट्र विशेष", "🚩", ["es-fin", "es-def", "es-mh", "es-pop", "es-eco", "es-agri", "es-ind", "es-infra", "es-soc", "es-dist", "es-hist"], [["mahagk", "🚩 महाराष्ट्र विशेष"], ["jilha", "📍 माझा जिल्हा"]]],
      ["विज्ञान व तंत्रज्ञान", "🔬", ["science", "sci-phy", "sci-chem", "sci-bio", "sci-misc", "computer"], [], "notes"],
      ["मराठी साहित्य व संस्कृती", "📚", ["marathi"]],
      ["प्रकीर्ण व चालू", "🗞️", ["current", "firsts-awards", "world"]],
      ["पोलीस प्रशासन", "👮", [], [], "notes"],
      ["मराठी", "🔤", [], [], "gk-mr"],
      ["इंग्रजी", "🅰️", [], [], "gk-en"],
      ["अंकगणित", "➗", [], [], "gk-ga"],
      ["बुद्धिमत्ता", "🧩", [], [], "gk-bu"]] : null;
    if (GKG) {
      g.categories.filter((c) => c.grp2).forEach((c) => { const x = GKG.find((y) => y[0] === (c.grp || "भूगोल व पर्यावरण")) || GKG[1]; x[2].push(c.id); });
      const known = new Set(GKG.flatMap((x) => x[2])), rest = g.categories.filter((c) => !known.has(c.id)).map((c) => c.id);
      if (rest.length) GKG.find((x) => x[0] === "प्रकीर्ण व चालू")[2].push(...rest);
      const byId = Object.fromEntries(g.categories.map((c) => [c.id, c]));
      GKG.forEach((x) => { x[2] = x[2].filter((id) => byId[id]); x.n = x[2].reduce((s, id) => s + byId[id].items.length, 0); });
      GKG.forEach((x) => { if (x[4] === "notes") x[2].forEach((id) => HID.add(id)); });
      $(p + "-tabs").outerHTML = `<div class="filters gk-grp" id="${p}-grp"><button class="chip" data-gkg="" aria-pressed="true">सर्व (${num.format(all.filter((x) => !HID.has(x.c) && GKX.cat(x.c)).length)})</button>${GKG.map((x, i) => `<button class="chip" data-gkg="${i}" aria-pressed="false">${x[1]} ${esc(x[0])}${x[4] ? "" : ` (${num.format(x.n)})`}</button>`).join("")}</div><div class="filters gk-sub" id="${p}-tabs" hidden></div><div class="filters gk-sub gk-sub2" id="${p}-tabs2" hidden></div>`;
      chipTabs(p + "-grp", "gkg", (gi) => {
        gCur = gi === "" ? "" : GKG[+gi][0];
        const box = $(p + "-tabs"), xb = GKG[+gi] && gi !== "" ? GKG[+gi][4] : null;
        tSet = null; if ($(p + "-tabs2")) { $(p + "-tabs2").hidden = true; $(p + "-tabs2").innerHTML = ""; }
        ["gk-mr", "gk-en", "gk-ga", "gk-bu"].forEach((id) => { if ($(id)) $(id).hidden = id !== xb; });
        ["gk-q", "gk-count", "gk-list"].forEach((id) => { const e = $(id); if (e) (id === "gk-q" ? e.parentElement : e).style.display = xb ? "none" : ""; });
        if (xb) { grpSet = new Set(); cat = ""; box.innerHTML = (GKG[+gi][3] || []).map(([h, t]) => `<a class="chip gk-link" href="#${h}">${t} →</a>`).join(""); box.hidden = !box.innerHTML; xg(); return; }
        if (gi === "") { grpSet = null; cat = ""; box.hidden = true; box.innerHTML = ""; draw(); return; }
        const x = GKG[+gi].slice(); x[2] = x[2].filter(GKX.cat); x.n = x[2].reduce((s, id) => s + byId[id].items.length, 0); grpSet = new Set(x[2]); cat = "";
        box.innerHTML = `<button class="chip" data-${p}c="" aria-pressed="true">सर्व ${esc(x[0])} (${num.format(x.n)})</button>` +
          x[2].filter((id) => !byId[id].grp2).map((id) => `<button class="chip" data-${p}c="${id}" aria-pressed="false">${esc(byId[id].name)} (${num.format(byId[id].items.length)})</button>`).join("") +
          [...new Set(x[2].filter((id) => byId[id].grp2).map((id) => byId[id].grp2))].map((t) => `<button class="chip gk-t" data-${p}c="t:${esc(t)}" aria-pressed="false">📂 ${esc(t)} (${num.format(x[2].filter((id) => byId[id].grp2 === t).reduce((s, id) => s + byId[id].items.length, 0))})</button>`).join("") +
          (x[3] || []).map(([h, t]) => `<a class="chip gk-link" href="#${h}">${t} →</a>`).join("");
        box.hidden = false; draw();
      });
    } else $(p + "-tabs").innerHTML = `<button class="chip" data-${p}c="" aria-pressed="true">सर्व (${num.format(all.length)})</button>` +
      g.categories.map((c) => `<button class="chip" data-${p}c="${c.id}" aria-pressed="false">${esc(c.name)} (${num.format(c.items.length)})</button>`).join("");
    const draw = () => {
      xg();
      const t = $(p + "-q").value.trim().toLowerCase(), tm = BIL.make(t);
      const list = all.filter((x) => !HID.has(x.c) && (p !== "gk" || GKX.cat(x.c)) && (cat ? x.c === cat : tSet ? tSet.has(x.c) : !grpSet || grpSet.has(x.c)) && (!t || tm(x.q + " " + x.a + " " + x.cn)));
      $(p + "-count").textContent = `एकूण ${num.format(list.length)} वन-लायनर.` + (t ? BIL.note(BIL.parse(t).used) : "");
      const li = (x) => `<li><b>${num.format(x.n)}.</b><span>${kw(x.q)}${x.a ? ` – <span class="a">${esc(x.a)}</span>` : ""}${cat || p === "dn" ? "" : `<span class="c">${esc(x.cn)}</span>`}${x.dd ? `<details class="cad"><summary>सविस्तर माहिती</summary><ul>${x.dd.map((y) => `<li>${esc(y)}</li>`).join("")}</ul></details>` : ""}${typeof x.src === "string" && /^https:\/\//.test(x.src) ? `<small> <a href="${esc(x.src)}" target="_blank" rel="noopener noreferrer">अधिकृत स्रोत</a></small>` : ""}</span>${star(x.id)}</li>`;
      if (p === "dn" && list.length) {
        const G = new Map(); list.forEach((x) => { const k = x.dt || ""; if (!G.has(k)) G.set(k, []); G.get(k).push(x); });
        const fD = new Intl.DateTimeFormat("mr-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        $(p + "-list").innerHTML = [...G.keys()].sort().reverse().map((k, i) => `<details class="art-sec dday"${i === 0 || t ? " open" : ""}><summary>${k ? esc(fD.format(new Date(k + "T00:00:00"))) : "इतर"} (${num.format(G.get(k).length)})</summary><ol class="gk">${G.get(k).map(li).join("")}</ol></details>`).join("");
      } else if (list.length) RZ.more($(p + "-list"), list, li); else $(p + "-list").innerHTML = (p === "dn" ? `<p class="sub">काहीही सापडले नाही.</p>` : `<li>काहीही सापडले नाही.</li>`);
    };
    chipTabs(p + "-tabs", p + "c", (id) => {
      const b2 = $(p + "-tabs2");
      if (id.startsWith("t:")) {
        const t = id.slice(2); tSet = new Set(g.categories.filter((c) => c.grp2 === t).map((c) => c.id)); cat = "";
        if (b2) { b2.innerHTML = `<button class="chip" data-${p}c2="" aria-pressed="true">सर्व ${esc(t)}</button>` + [...tSet].map((cid) => `<button class="chip" data-${p}c2="${cid}" aria-pressed="false">${esc(byIdAll[cid].name)} (${num.format(byIdAll[cid].items.length)})</button>`).join(""); b2.hidden = false; }
      } else { tSet = null; cat = id; if (b2) { b2.hidden = true; b2.innerHTML = ""; } }
      draw();
    });
    if ($(p + "-tabs2")) chipTabs(p + "-tabs2", p + "c2", (id) => { cat = id; draw(); });
    $(p + "-q").addEventListener("input", draw);
    $(p + "-hide").onclick = (e) => { const on = e.currentTarget.getAttribute("aria-pressed") !== "true"; e.currentTarget.setAttribute("aria-pressed", on); $(p + "-list").classList.toggle("hide", on); };
    $(p + "-list").onclick = (e) => { const a = e.target.closest(".a"); if (a) a.classList.toggle("show"); };
    draw();
    if (GKG) { const bn = (b, n) => { if (!n) b.classList.add("gx"); else if (b.dataset.gkg === "") b.classList.remove("gx"); b.textContent = b.textContent.replace(/\([^)]*\)\s*$/, `(${num.format(n)})`); }; GKX.set({ labels: () => document.querySelectorAll("#gk-grp [data-gkg]").forEach((b) => { const i = b.dataset.gkg; if (i === "") bn(b, all.filter((x) => !HID.has(x.c) && GKX.cat(x.c)).length); else if (!GKG[+i][4]) bn(b, all.filter((x) => GKG[+i][2].includes(x.c) && GKX.cat(x.c)).length); }) }); GKX.apply(); }
  }

  /* ---------- district ---------- */
  function renderDistricts(dd, guide) {
    const opts = dd.districts.map((x, i) => `<option value="${i}">${esc(x.mr)}</option>`).join("");
    $("dist").insertAdjacentHTML("beforeend", opts); $("fb-dist").insertAdjacentHTML("beforeend", dd.districts.map((x) => `<option>${esc(x.mr)}</option>`).join(""));
    $("dist-note").textContent = dd.note;
    const gn = (q) => "https://news.google.com/search?q=" + encodeURIComponent(q + " when:30d") + "&hl=mr&gl=IN&ceid=IN:mr";
    const gm = (q) => "https://www.google.com/maps/search/" + encodeURIComponent(q);
    const yt = (q) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q) + "&sp=CAI%253D";
    const show = (i) => {
      try { localStorage.setItem("dist", i); } catch (e) {}
      if (i === "") { $("dist-out").innerHTML = ""; $("dist-div").textContent = ""; return; }
      const x = dd.districts[+i]; $("dist-div").textContent = x.division + " विभाग";
      const card = (name, what, url, tag) => ({ name, what, url, tag });
      const isNic = /igod\.gov\.in/.test(x.site);
      const official = [
        card(x.mr + " जिल्हा प्रशासन", isNic ? "NIC शासकीय संकेतस्थळ निर्देशिकेतील जिल्ह्याची नोंद" : "जिल्हाधिकारी कार्यालयाचे अधिकृत संकेतस्थळ: स्थानिक भरती, सूचना, जाहिराती", x.site, "अधिकृत"),
        card("महास्वयम रोजगार मेळावे", "जिल्ह्यातील रोजगार मेळावे व नोकऱ्यांसाठी नोंदणी (जिल्हा निवडून शोधा)", "https://rojgar.mahaswayam.gov.in", "अधिकृत"),
        card("आपले सरकार पोर्टल", "दाखल्यांचे ऑनलाइन अर्ज; जवळच्या केंद्राची माहिती", "https://aaplesarkar.mahaonline.gov.in", "अधिकृत")
      ];
      const jobs = [
        card(x.mr + " भरती बातम्या", "गेल्या 30 दिवसांतील जिल्ह्यातील भरतीच्या बातम्या", gn(x.mr + " भरती"), "बातम्या"),
        card(x.mr + " जिल्हा परिषद भरती", "जिल्हा परिषद, आरोग्य विभाग, ग्रामसेवक इ.", gn(x.mr + " जिल्हा परिषद भरती"), "बातम्या"),
        card(x.mr + " पोलीस भरती", "जिल्हा पोलीस भरती, पोलीस पाटील भरती", gn(x.mr + " पोलीस भरती"), "बातम्या"),
        card(x.mr + " रोजगार मेळावा", "जिल्ह्यातील रोजगार मेळाव्यांची घोषणा", gn(x.mr + " रोजगार मेळावा"), "बातम्या"),
        card(x.mr + " भरती व्हिडिओ", "YouTube वरील नवीन व्हिडिओ", yt(x.mr + " भरती 2026"), "YouTube")
      ];
      const centres = [
        card("आपले सरकार सेवा केंद्रे / सेतू", x.mr + " मधील केंद्रांचे पत्ते नकाशावर", gm("आपले सरकार सेवा केंद्र " + x.en), "नकाशा"),
        card("शासकीय ITI", x.mr + " जिल्ह्यातील औद्योगिक प्रशिक्षण संस्था", gm("Government ITI " + x.en + " Maharashtra"), "नकाशा"),
        card("जिल्हा कौशल्य विकास, रोजगार व उद्योजकता मार्गदर्शन केंद्र", "रोजगार नोंदणी, करिअर मार्गदर्शन, कौशल्य प्रशिक्षण", gm("District Skill Development Employment and Entrepreneurship Guidance Centre " + x.en), "नकाशा"),
        card("अभ्यासिका व स्पर्धा परीक्षा ग्रंथालये", x.mr + " मधील अभ्यासिका", gm("अभ्यासिका " + x.en), "नकाशा")
      ];
      const inst = guide ? guide.institutes.map((t) => card(t.name, t.for + " · मुख्यालय " + t.hq + " · " + t.phone, t.url, "राज्यस्तरीय")) : [];
      const n2 = (v) => v == null ? "—" : num.format(v);
      const prof = `<div class="dprof"><h3>${esc(x.mr)} जिल्हा</h3>
        <div class="dstats"><div><b>${esc(x.hq)}</b><span>मुख्यालय</span></div><div><b>${x.talukas ? n2(x.talukas) : "—"}</b><span>तालुके</span></div><div><b>${n2(x.area)} चौ.किमी</b><span>क्षेत्रफळ</span></div><div><b>${n2(Math.round(x.pop2011 / 1e3) / 100)} लाख</b><span>लोकसंख्या (2011)</span></div><div><b>${x.literacy == null ? "—" : n2(x.literacy) + "%"}</b><span>साक्षरता (2011)</span></div><div><b>${n2(x.sexRatio)}</b><span>स्त्रिया / 1000 पुरुष</span></div></div>
        <div class="dfacts"><div><h4>भौगोलिक</h4><p>${esc(x.geo)}</p></div><div><h4>ऐतिहासिक</h4><p>${esc(x.history)}</p></div><div><h4>सांस्कृतिक</h4><p>${esc(x.culture)}</p></div><div><h4>वैशिष्ट्ये व उद्योग</h4><ul>${x.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div><div><h4>विद्यापीठ</h4><p>${esc(x.university)}</p></div></div>
        <div id="d-ofc"></div>
        </div>`;
      const sec = (title, id, items) => `<h3 class="sec">${title}</h3><div class="list" id="${id}"></div>`;
      $("dist-out").innerHTML = prof + `<h3 class="sec">${esc(x.mr)} जिल्हा: उपविषयवार नोट्स</h3><div id="dl-box"></div>` + sec("अधिकृत संकेतस्थळे", "d-off") + sec("जिल्ह्यातील भरती", "d-jobs") + sec("प्रशिक्षण केंद्रे व सेतू केंद्रे", "d-cen") + sec("मोफत प्रशिक्षण संस्था (संपूर्ण राज्यासाठी)", "d-inst") +
        `<h3 class="sec">राज्यभर लागू असलेल्या सुरू भरती</h3><div class="jobs" id="d-state"></div>`;
      const MON = ["जानेवारी","फेब्रुवारी","मार्च","एप्रिल","मे","जून","जुलै","ऑगस्ट","सप्टेंबर","ऑक्टोबर","नोव्हेंबर","डिसेंबर"];
      const fd = (d) => { if (!d) return ""; const p = d.split("-"); if (p.length < 2) return p[0]; return (p[2] ? (+p[2]) + " " : "") + MON[+p[1] - 1] + " " + p[0]; };
      get("data/adhikari.json").then((A) => {
        if ($("dist").value !== String(i) || !$("d-ofc")) return;
        const o = A.districts[x.en]; if (!o) return;
        const tr = (e) => `<tr><th>${esc(e.k)}</th><td>${e.n ? `<b>${esc(e.n)}</b>` : "—"}${e.v === 1 ? "" : ` <span class="ofc-chk">तपासणे बाकी</span>`}</td><td class="ofc-src">${e.d ? esc(fd(e.d)) : ""}${e.s ? " " + link(e.s, "स्रोत") : ""}</td></tr>`;
        $("d-ofc").innerHTML = `<h4>प्रमुख अधिकारी व पदाधिकारी</h4><div class="ofc-wrap"><table class="ofc"><thead><tr><th>पद</th><th>नाव</th><th>माहितीचा दिनांक</th></tr></thead><tbody>${o.rows.map(tr).join("")}</tbody></table></div><p class="src">${esc(A.note)} संकलन: ${esc(fd(A.asOf))}.</p>`;
      }).catch(() => {});
      renderList("d-off", official); renderList("d-jobs", jobs); renderList("d-cen", centres); renderList("d-inst", inst);
      const slug = x.en.toLowerCase().replace(/[^a-z]+/g, "-");
      $("dl-box").innerHTML = `<p class="sub">माहिती लोड होत आहे…</p>`;
      get("data/jilha_notes/" + slug + ".json").then((g) => {
        if ($("dist").value !== String(i)) return;
        $("dl-box").innerHTML = `<p class="sub">स्थान, इतिहास, भूगोल व नद्या, हवामान, कृषी, उद्योग, पर्यटन व किल्ले, व्यक्तिमत्त्वे, प्रशासन, तालुके… उपविषयावर क्लिक करून नोट्स उघडा. शेवटी 📌 परीक्षेसाठी मुद्दे व झटपट उजळणी आहे.</p><div class="dnotes">${g.html}</div>`; numNotes($("dl-box").querySelector(".dnotes"));
      }).catch(() => { $("dl-box").innerHTML = `<p class="empty">या जिल्ह्याच्या नोट्स लवकरच जोडल्या जातील.</p>`; });
      const st = JOBS.map((j) => ({ j, s: status(j) })).filter(({ j, s }) => j.region === "महाराष्ट्र" && s.cls !== "closed");
      $("d-state").innerHTML = st.map(({ j, s }) => `<article class="job"><div style="min-width:0"><div class="org">${esc(j.org)}</div><h3>${esc(j.post)}</h3></div><span class="badge ${s.cls}">${s.text}</span><div class="links jlinks">${jobBtns(j)}</div></article>`).join("") || `<p class="empty">सध्या राज्यस्तरीय भरती सुरू नाही.</p>`;
    };
    $("dist").addEventListener("change", (e) => { show(e.target.value); window.__distNews && window.__distNews(e.target.value); });
    let saved = ""; try { saved = localStorage.getItem("dist") || ""; } catch (e) {}
    if (saved !== "" && dd.districts[+saved]) { $("dist").value = saved; show(saved); setTimeout(() => window.__distNews && window.__distNews(saved), 0); }
  }

  /* ---------- feedback ---------- */
  function setupFeedback(feedbackUrl) {
    $("fb-tab").innerHTML = Array.from(document.querySelectorAll("#nav a")).map((a) => `<option>${esc(a.textContent)}</option>`).join("");
    const msg = (t, cls) => { $("fb-msg").textContent = t; $("fb-msg").className = "msg " + (cls || ""); };
    let db = null, user = null, uid = null, ready = false;
    const offline = () => {
      $("fb-send").disabled = true;
      $("fb-msg").innerHTML = feedbackUrl ? `संदेश पाठवण्यासाठी ${link(feedbackUrl, "हा फॉर्म उघडा")}.` : "हा फॉर्म ऑनलाइन प्रिव्ह्यूमध्ये चालतो. पोर्टल स्वतःच्या संकेतस्थळावर टाकल्यास data/portal.json मध्ये feedback_url (उदा. Google Form) भरा.";
    };
    (async () => {
      try {
        if (!window.claude) { offline(); return; }
        [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
        if (!db || !user) { offline(); return; }
        uid = await user.id();
        if (!uid) { offline(); return; }
        ready = true;
        if (await user.canEdit()) loadInbox();
      } catch (e) { offline(); }
    })();
    setTimeout(() => { if (!ready && !$("fb-send").disabled) offline(); }, 10000);
    $("fb").addEventListener("submit", async (e) => {
      e.preventDefault();
      const text = $("fb-text").value.trim(); if (!text) return;
      if (!ready) { msg("कृपया थोडा वेळ थांबा आणि पुन्हा प्रयत्न करा.", "err"); return; }
      $("fb-send").disabled = true; msg("पाठवत आहे...");
      try {
        const ref = db.doc("feedback/" + uid);
        const snap = await ref.get();
        const items = (snap.exists ? (snap.data().items || []) : []).slice(-19);
        items.push({ type: $("fb-type").value, tab: $("fb-tab").value, dist: $("fb-dist").value, text, at: new Date().toISOString() });
        await ref.set({ items, updated: new Date().toISOString() });
        $("fb-text").value = ""; msg("धन्यवाद! तुमचा संदेश मिळाला. माहिती तपासून पोर्टलमध्ये बदल केला जाईल.", "ok");
      } catch (err) {
        msg(err && err.code === "invalid_argument" ? "तुम्हाला या पोर्टलवर संदेश पाठवण्याची परवानगी नाही. पोर्टल चालवणाऱ्यांशी संपर्क साधा." : "संदेश पाठवता आला नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.", "err");
      }
      $("fb-send").disabled = false;
    });
    function loadInbox() {
      $("inbox-wrap").hidden = false;
      db.collection("feedback").onSnapshot(async (snap) => {
        const docs = snap.docs || [];
        const all = []; docs.forEach((d0) => (d0.data().items || []).forEach((it) => all.push({ ...it, who: d0.id })));
        all.sort((a, b) => b.at.localeCompare(a.at));
        let names = {}; try { names = await user.profiles([...new Set(all.map((x) => x.who))]); } catch (e) {}
        $("inbox").innerHTML = all.length ? all.map((x) => `<article><div class="meta">${esc(new Intl.DateTimeFormat("mr-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date(x.at)))} · ${esc(x.type)} · ${esc(x.tab)}${x.dist ? " · " + esc(x.dist) : ""} · <span data-who></span></div><div></div></article>`).join("") : `<p class="empty">अजून संदेश आलेले नाहीत.</p>`;
        $("inbox").querySelectorAll("article").forEach((el, i) => { el.lastElementChild.textContent = all[i].text; el.querySelector("[data-who]").textContent = (names[all[i].who] && names[all[i].who].name) || "विद्यार्थी"; });
      }, () => { $("inbox-wrap").hidden = true; });
    }
  }

  const YT_KIND = { official: "शासकीय / अधिकृत", coaching: "खाजगी कोचिंग", fresh: "ताजे व्हिडिओ" };
  function renderYoutube(y) {
    Object.entries(y.tabs).forEach(([sec, items]) => {
      const el = $(sec); if (!el || !items.length) return;
      const box = document.createElement("div"); box.className = "yt";
      const order = { official: 0, fresh: 1, coaching: 2 };
      box.innerHTML = `<h3 class="sec">▶ YouTube वर पाहा</h3><p class="note">${esc(y.note)}</p><div class="list">${items.slice().sort((a, b) => order[a.kind] - order[b.kind]).map((x) => {
        const url = x.url || "https://www.youtube.com/results?search_query=" + encodeURIComponent(x.q) + "&sp=CAI%253D";
        return `<a class="item" href="${esc(url)}" target="_blank" rel="noopener"><em class="k-${x.kind}">${YT_KIND[x.kind]}</em><strong>${esc(x.name)}</strong><span>${esc(x.what)}</span></a>`;
      }).join("")}</div>`;
      el.appendChild(box);
    });
  }

  /* ---------- डेटा लोड न झाल्यास स्पष्ट सूचना ---------- */
  function loadErr() {
    if (document.getElementById("load-err")) return;
    const b = document.createElement("div"); b.id = "load-err"; b.setAttribute("role", "alert");
    b.innerHTML = `<span>⚠️ काही विभागांची माहिती लोड झाली नाही. इंटरनेट कनेक्शन तपासा.</span><button type="button" class="btn" onclick="location.reload()">🔄 पुन्हा लोड करा</button><button type="button" class="x" aria-label="बंद करा" onclick="this.parentNode.remove()">✕</button>`;
    document.body.appendChild(b);
  }
  /* ---------- वेग (deploy/veg): मोठ्या फाईल्स फक्त गरज पडल्यावर ----------
     NV: फाईल → ती कोणत्या विभागांत लागते. पान उघडताना त्या विभागात नसल्यास डाउनलोड थांबते; विभाग उघडला किंवा दुसऱ्या कामासाठी मागितली की सुरू होते. */
  const GETC = new Map(), WAIT = new Map(); let BOOT = true;
  const NV = [
    [/^data\/ex\/core\.json$/, /^(?!(home|dashboard)$)/],
    [/^data\/youtube\.json$/, /^(?!(home|dashboard)$)/],
    [/^data\/gk1\.json$/, /^(gk|ujalni)$/],
    [/^data\/gk\.json$/, /^(ujalni|dose)$/],
    [/^data\/chalu2026\.json$/, /^(chalu|ujalni|catest|varshik)$/],
    [/^data\/quiz\.json$/, /^(sarav|dose|pariksha|livequiz|abhyasika|catest)$/],
    [/^data\/dainik_quiz\.json$/, /^(sarav|dose|pariksha|livequiz|abhyasika|catest)$/],
    [/^data\/(bharti_ol|rajya_ol)\.json$/, /^(prashnapatrika|pyqan|ujalni)$/],
    [/^data\/vishay_pyq\.json$/, /^(prashnapatrika|pyqan|ujalni)$/],
    [/^data\/police_pyq\.json$/, /^(prashnapatrika|ujalni|abhyasika)$/],
    [/^data\/police_ol\.json$/, /^(policebharti|ujalni)$/],
    [/^data\/yojana\.json$/, /^(yojanakosh|shishyavrutti)$/],
    [/^data\/vishesh\.json$/, /^(policebharti|vishesh|vyakaran|mahagk)$/],
    [/^data\/uttar\.json$/, /^uttar$/],
    [/^data\/sandesh\.json$/, /^dainik$/],
    [/^data\/(rs|pb|gc|gb|mx|upsc|cds|capf|epfo|nv|ank|bud|tpc|bk|ssc|rrb)pyq\/index\.json$|^data\/csatutr\/index\.json$/, /^(prashnapatrika|pyqan|\w+pyq|csatutr)$/],
    [/^data\/(pbdaily|pjt)\/index\.json$/, /^(policebharti|sarav)$/]
  ];
  const curV = () => location.hash.slice(1).split("/")[0] || "home";
  const need = (u, v) => { const r = NV.find((x) => x[0].test(u)); return !r || r[1].test(v); };
  const fetchJSON = (u, k) => fetch(u).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { GETC.delete(k); if (String(e && e.message) !== "404") loadErr(); throw e; });
  let lzN = 0;
  const lzBar = (n) => { lzN += n; clearTimeout(lzBar.t); lzBar.t = setTimeout(() => { let b = $("lz-bar"); if (lzN > 0 && !b) { b = document.createElement("div"); b.id = "lz-bar"; b.setAttribute("role", "status"); b.textContent = "⏳ माहिती लोड होत आहे…"; document.body.appendChild(b); } else if (lzN <= 0 && b) b.remove(); }, lzN > 0 ? 350 : 0); };
  const startU = (u) => { const w = WAIT.get(u); if (!w) return null; WAIT.delete(u); lzBar(1); const p = fetchJSON(u, w.k); w.ok(p); const end = () => { lzBar(-1); if (curV() === "ujalni") setTimeout(() => { drawUj(); if (!deck.length) newDeck(); }, 0); }; p.then(end, end); return w.p; };
  const get = (u) => {
    if (WAIT.has(u)) return BOOT ? WAIT.get(u).p : startU(u);
    const k = u + "?v=" + Math.floor(Date.now() / 18e5); if (GETC.has(k)) return GETC.get(k);
    let p; if (BOOT && !need(u, curV())) { let ok; p = new Promise((r) => { ok = r; }); WAIT.set(u, { p, ok, k }); } else p = fetchJSON(u, k);
    GETC.set(k, p); return p;
  };
  window.__get = get;
  const startV = () => { const v = curV(); [...WAIT.keys()].forEach((u) => { if (need(u, v)) startU(u); }); };
  window.addEventListener("hashchange", startV);

  /* नोट्सचा प्रत्येक टॉपिक (data/ex/<hash>.json) उघडल्यावरच येतो. शीर्षके व पातळीच्या खुणा core.json मध्ये आधीच असतात. */
  let exrOk; const EXR = new Promise((r) => { exrOk = r; });
  const LZ = {
    html: (d) => fetch("data/ex/" + d.dataset.ex + ".json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => j.h),
    load(d) {
      if (!d.dataset.ex) return Promise.resolve(); if (d.__lz) return d.__lz;
      const box = d.querySelector(":scope > .lz, :scope > div > .lz"), msg = box && box.querySelector(".lz-m"); if (msg) msg.textContent = "लोड होत आहे…";
      return (d.__lz = LZ.html(d).then((h) => {
        const t = document.createElement("template"); t.innerHTML = h; const root = d.closest(".nn-notes, .kwbox");
        if (root && root.classList.contains("kwbox")) kwNodes(t.content);
        d.removeAttribute("data-ex"); box.replaceWith(t.content);
        if (!root || !root.classList.contains("nn-notes")) return;
        if (root.closest("#gk")) GKX.notes(root); else { root.querySelectorAll(".nn").forEach((x) => x.remove()); delete root.dataset.nnd; numNotes(root); }
      }).catch((e) => { d.__lz = null; if (msg) msg.innerHTML = `लोड झाले नाही. इंटरनेट तपासा. <button type="button" class="chip" data-lzre>🔄 पुन्हा प्रयत्न करा</button>`; throw e; }));
    },
    /* शोध व शिवमित्र: न उघडलेल्या टॉपिकचा मजकूर DOM मध्ये न घालता वाचणे. cb(el, ref); ref = न उघडलेल्या टॉपिकमधील जागा */
    async walk(roots, SEL, cb) {
      const L = []; roots.forEach((r) => r.querySelectorAll(SEL).forEach((el) => { if (!el.closest(".lz")) L.push(el); }));
      const T = [...new Set(L.map((el) => el.parentElement).filter((p) => p.dataset && p.dataset.ex && p.tagName === "DETAILS"))], H = new Map(), q = T.slice();
      await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (q.length) { const d = q.shift(); try { H.set(d, await LZ.html(d)); } catch (e) {} } }));
      let t0 = performance.now();
      for (const el of L) {
        cb(el, null); const d = el.parentElement; if (el.tagName !== "SUMMARY" || !H.has(d)) continue;
        const doc = new DOMParser().parseFromString(H.get(d), "text/html"); H.delete(d);
        doc.body.querySelectorAll(SEL).forEach((x, i) => { const g = x.closest(".gs"), l = x.closest("li[data-l]"); cb(x, { lz: d, i, sel: SEL, l: Math.max(g ? +g.dataset.l || 1 : 1, l ? +l.dataset.l || 1 : 1), x: g ? g.dataset.x : "" }); });
        if (performance.now() - t0 > 40) { await new Promise((r) => setTimeout(r, 0)); t0 = performance.now(); }
      }
      return T.length === 0 || !q.length;
    },
    ok: (r) => !r.lz ? VG.elOk(r) : VG.elOk(r.lz) && GKX.okL(r.l) && GKX.okX(r.x),
    el: (r) => !r.lz ? Promise.resolve(r) : LZ.load(r.lz).then(() => [...r.lz.querySelectorAll(r.sel)].filter((e) => !(e.tagName === "SUMMARY" && e.parentElement === r.lz))[r.i] || r.lz.querySelector("summary"))
  };
  document.addEventListener("toggle", (e) => { const d = e.target; if (d instanceof HTMLDetailsElement && d.open && d.dataset.ex) LZ.load(d).catch(() => {}); }, true);
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-lzre]"); if (b) LZ.load(b.closest("details[data-ex]")).catch(() => {}); });
  /* जुन्या आवृत्तीतील नोट्सच्या फाईल्स फोनमधून काढणे */
  EXR.then((x) => { if (!x || !x.files || !("caches" in window) || /claude/.test(location.host)) return; const F = new Set(x.files); setTimeout(() => caches.open("shivdisha-data").then((c) => c.keys().then((K) => K.forEach((r) => { const m = r.url.match(/\/data\/ex\/([0-9a-f]{12})\.json/); if ((m && !F.has(m[1])) || /\/data\/extras\.json/.test(r.url)) c.delete(r); }))).catch(() => {}), 8000); });
  /* मुख्य शोध: उरलेल्या सर्व फाईल्स */
  const allData = () => { [...WAIT.keys()].forEach((u) => { if (!/^data\/(\w+pyq|csatutr|pbdaily|pjt)\//.test(u)) startU(u); }); return EXR; };
  Promise.all([get("data/portal.json"), get("data/guide.json").catch(() => null)]).then(([data, guide]) => {
    JOBS = data.jobs;
    renderJobs(); renderAlerts(); renderToday(data, guide); renderCal(data.calendar);
    renderList("syllabus-list", data.syllabus);
    renderList("lecture-list", data.lectures);
    renderList("material-list", data.material);
    renderPaths(data.career);
    renderList("career-list", (guide ? guide.guidance : []).concat(data.careerLinks.filter((c) => !/mahacareerportal/.test(c.url))));
    renderList("industry-list", data.industry);
    $("verified").textContent = "भरती व वेळापत्रक शेवटचे तपासले: " + fmt.format(d(data.verified_on)) + ".";
    if (guide) renderGuide(guide);
    get("data/districts.json").then((dd) => renderDistricts(dd, guide)).catch(() => {});
    setupFeedback(data.feedback_url);
  }).catch(() => { $("jobs").innerHTML = `<p class="empty">भरतीची माहिती लोड झाली नाही. इंटरनेट कनेक्शन तपासा आणि <button class="btn" type="button" onclick="location.reload()">🔄 पुन्हा लोड करा</button></p>`; });
  ((f) => f())(() => get("data/youtube.json").then(renderYoutube).catch(() => {}));
  ((f) => f())(() => get("data/ex/core.json").then(async (x) => {
    for (const u of ["portal", "guide", "exams", "districts", "youtube"]) await get(`data/${u}.json`).catch(() => {});
    renderExtras(x); setTimeout(() => exrOk(x), 0);
    document.querySelectorAll("#policebharti .pb-pane").forEach((p) => {
      const hs = [...p.querySelectorAll(":scope > .extras > h3.sec")]; if (hs.length < 4) return;
      const nav = document.createElement("nav"); nav.className = "pb-toc"; nav.setAttribute("aria-label", "या भागातील विषय");
      nav.innerHTML = "<b>या भागात:</b>" + hs.map((h, i) => `<button type="button" data-toc="${i}">${esc(h.textContent.split(":")[0].split("(")[0].trim())}</button>`).join("");
      nav.onclick = (e) => { const b = e.target.closest("[data-toc]"); if (b) hs[+b.dataset.toc].scrollIntoView({ behavior: "smooth", block: "start" }); };
      p.prepend(nav);
    });
    organize();
  }).catch(() => {}));
  chipTabs("pp-tabs", "ppt", (id) => { $("pp-bol").hidden = id !== "bol"; $("pp-rol").hidden = id !== "rol"; $("pp-pol").hidden = id !== "pol"; $("pp-vg").hidden = id !== "vg"; $("pp-rs").hidden = id !== "rs"; $("pp-pb").hidden = id !== "pb"; $("pp-gc").hidden = id !== "gc"; $("pp-gb").hidden = id !== "gb"; $("pp-mx").hidden = id !== "mx"; $("pp-up").hidden = id !== "up"; $("pp-cd").hidden = id !== "cd"; $("pp-cf").hidden = id !== "cf"; $("pp-ep").hidden = id !== "ep"; $("pp-nv").hidden = id !== "nv"; $("pp-bk").hidden = id !== "bk"; $("pp-cu").hidden = id !== "cu"; $("pp-bu").hidden = id !== "bu"; $("pp-tc").hidden = id !== "tc"; $("pp-ag").hidden = id !== "ag"; $("pp-sc").hidden = id !== "sc"; $("pp-rr").hidden = id !== "rr"; $("pp-papers").hidden = id !== "papers"; });
  const distOL = (file, p) => get(file).then((g) => {
    $(`${p}-note`).textContent = g.note;
    const dists = [...new Set(g.items.map((x) => x.j))];
    byRecent(g.items, (x) => x.t + " " + (x.e || ""));
    g.items.forEach((x) => { x.id = bmReg(p, x.t, "", x.j + " · " + (x.e || "")); });
    $(`${p}-tabs`).innerHTML = `<button class="chip" type="button" data-${p}c="" aria-pressed="true">सर्व विभाग (${num.format(g.items.length)})</button>` + g.divs.map((d, i) => `<button class="chip" type="button" data-${p}c="${i}" aria-pressed="false">${esc(d)} (${num.format(g.items.filter((x) => x.d === i).length)})</button>`).join("");
    let dv = "";
    const fillDist = () => { $(`${p}-dist`).innerHTML = `<option value="">सर्व जिल्हे</option>` + dists.filter((j) => dv === "" || g.items.some((x) => x.j === j && String(x.d) === dv)).map((j) => `<option>${esc(j)}</option>`).join(""); };
    const draw = () => {
      const t = $(`${p}-q`).value.trim().toLowerCase(), j = $(`${p}-dist`).value, tm = BIL.make(t);
      const list = g.items.filter((x) => (dv === "" || String(x.d) === dv) && (!j || x.j === j) && (!t || tm(x.t + " " + x.e + " " + x.j)));
      $(`${p}-count`).textContent = `एकूण ${num.format(list.length)} वन-लायनर.`;
      $(`${p}-list`).innerHTML = list.length ? list.map((x, i) => `<li><b>${num.format(i + 1)}.</b><span>${kw(x.t)}<span class="c">${esc(x.j)} · ${esc(x.e)}</span></span>${star(x.id)}</li>`).join("") : `<li>काहीही सापडले नाही.</li>`;
    };
    chipTabs(`${p}-tabs`, `${p}c`, (id) => { dv = id; fillDist(); draw(); });
    $(`${p}-dist`).addEventListener("change", draw); $(`${p}-q`).addEventListener("input", draw);
    fillDist(); draw();
  }).catch(() => { $(`${p}-list`).innerHTML = `<li>वन-लायनर लोड झाले नाहीत.</li>`; });
  distOL("data/bharti_ol.json", "bo");
  distOL("data/rajya_ol.json", "ro");
  get("data/gk.json").then((g) => { if (curV() === "ujalni") g.categories.forEach((c) => c.items.forEach(([q, a]) => bmReg("gk", q, a))); }).catch(() => {});
  get("data/exams.json").then(renderExams).catch(() => { $("exam-list").innerHTML = `<p class="empty">अभ्यासक्रम लोड झाला नाही.</p>`; });
  ((f) => f())(() => get("data/gk1.json").then((g) => renderGK(g)).catch(() => { $("gk-list").innerHTML = `<li>सामान्य ज्ञान लोड झाले नाही.</li>`; }));
  (function dnLoad() {
    let full = false;
    const more = document.createElement("p"); more.id = "dn-more"; more.style.textAlign = "center";
    const loadFull = () => {
      if (full) return; full = true; more.innerHTML = `<span class="sub">जुन्या नोंदी लोड होत आहेत…</span>`;
      get("data/dainik.json").then((g) => {
        ["dn-q", "dn-tabs"].forEach((id) => { const o = $(id), n = o.cloneNode(true); if (o.value != null) n.value = o.value; o.replaceWith(n); });
        renderGK(g, "dn"); more.remove();
      }).catch(() => { full = false; more.innerHTML = `<button class="chip" type="button">पुन्हा प्रयत्न करा</button>`; more.firstChild.onclick = loadFull; });
    };
    const fallback = () => get("data/dainik.json").then((g) => { full = true; renderGK(g, "dn"); });
    get("data/dainik_recent.json").then((g) => {
      renderGK(g, "dn");
      const fD = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "long", year: "numeric" });
      $("dn-note").textContent += ` · वेगासाठी ${fD.format(new Date(g.recentFrom + "T00:00:00"))} पासूनच्या नोंदी दाखवल्या आहेत. शोध घेताच सर्व नोंदी आपोआप येतात.`;
      more.innerHTML = `<button class="chip" type="button">जुन्या सर्व नोंदी पाहा (एकूण ${num.format(g.total)})</button>`;
      more.firstChild.onclick = loadFull; $("dn-list").after(more);
      $("dn-q").addEventListener("input", loadFull, { once: true });
    }).catch(fallback).catch(() => { $("dn-list").innerHTML = `<p class="sub">दैनंदिन चालू घडामोडी लोड झाल्या नाहीत.</p>`; });
  })();
  /* ---------- home: tiles + whole-portal search ---------- */
  let SEARCHLOAD = null, SEARCHN = (s) => String(s || "").toLowerCase();
  (function home() {
    const T = [["dashboard","माझी प्रगती","माझी माहिती, अर्ज, प्रगती व बॅज"],["calendar","परीक्षा कॅलेंडर","परीक्षा व शेवटच्या तारखांची उलटी गणना"],["dose","रोजचा 10 मिनिटांचा डोस","10 घडामोडी, 5 प्रश्न, 1 संकल्पना"],["chuk","चुकलेले प्रश्न","सर्व चाचण्यांतील चुकांचा संग्रह"],["uttar","उत्तरलेखन सराव","रोज एक वर्णनात्मक प्रश्न"],["yojana","माझा अभ्यास आराखडा","परीक्षेनुसार रोजचे वेळापत्रक"],["pyqan","PYQ विश्लेषण","कोणत्या विषयावर जास्त प्रश्न"],["shivmitra","शिवमित्र","प्रश्न, गणित, करिअर, वेळापत्रक"],["bharti","भरती","नवीन जाहिराती, स्मार्ट शोध व पात्रता तपासणी"],["policebharti","पोलीस भरती","मार्गदर्शन व पोलीस प्रशासन नोट्स"],["dainik","दैनंदिन चालू घडामोडी","तारीखनिहाय वन-लायनर"],["chalu","चालू घडामोडी 2026","विषयवार प्रश्नोत्तरे"],["gk","सामान्य ज्ञान","500+ वन-लायनर"],["prashnapatrika","मागील प्रश्नपत्रिका","PYQ व जिल्हानिहाय वन-लायनर"],["pariksha","पूर्ण सराव परीक्षा","100 प्रश्न, वेळ, गुण व कमकुवत विषय"],["livequiz","मित्रांसोबत Live Quiz","कोड पाठवा, एकाच वेळी सोडवा"],["vishleshan","कमकुवत विषय विश्लेषण","सर्व परीक्षांतील विषयवार अचूकता"],["abhyasika","डिजिटल अभ्यासिका","नोट्स, ई-पुस्तके, ऑडिओ, Flashcards, माझ्या नोट्स"],["sarav","सराव चाचणी","रोजची चालू घडामोडी, सामान्य ज्ञान, पोलीस, व्याकरण, गणित व बुद्धिमत्ता चाचणी"],["abhyaskram","अभ्यासक्रम","परीक्षानिहाय अभ्यासक्रम"],["jilha","माझा जिल्हा","जिल्ह्याच्या उपविषयवार नोट्स व भरती"],["ujalni","माझी उजळणी","बुकमार्क व फ्लॅशकार्ड"],["dakhle","दाखले व प्रमाणपत्रे","लागणारी कागदपत्रे"],["lakshya","माझे लक्ष्य","परीक्षा निवडा; रोजचा क्रम व भरती"],["ghatna","भारतीय राज्यघटना","कलमे, दुरुस्त्या, नवीन फौजदारी कायदे (BNS) व प्रश्न"],["adhikar","माहिती अधिकार व सेवा हक्क","RTI 2005, लोकसेवा हक्क 2015: कलमे, अपील व प्रश्न"],["mahagk","महाराष्ट्र विशेष","भूगोल, वारसा, संत व जिल्हा क्विझ"],["vyakaran","व्याकरण सराव","रोज 10 प्रश्न: मराठी व इंग्रजी"],["timer","अभ्यास टायमर","25 मिनिटे अभ्यास, 5 मिनिटे विश्रांती"],["talathi","तलाठी व ग्रामसेवक","महसूल, गाव नमुने, पंचायत राज"],["agniveer","अग्निवीर भरती","पात्रता, शारीरिक चाचणी व प्रश्न"],["yojanakosh","शिष्यवृत्ती व योजना","पात्रतेनुसार शिष्यवृत्ती, वसतिगृह, कर्ज व इंटर्नशिप"],["varshik","2026 वार्षिक संकलन","विषयवार PDF व 200 प्रश्नांची टेस्ट"]];
    $("tiles").innerHTML = T.map(([h, t, d]) => `<a class="tile${h === "shanka" ? " need-ai" : ""}" href="#${h}"><b>${esc(t)}</b><small>${esc(d)}</small></a>`).join("");
    const N = (s) => String(s ?? "").toLowerCase().replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c)).replace(/,/g, "");
    const SRC = [
      { f: "data/dainik.json", n: "दैनंदिन चालू घडामोडी", h: "dainik", p: "dn", t: "gk" },
      { f: "data/chalu2027.json", n: "चालू घडामोडी 2027", h: "chalu", p: "ca", t: "gk" },
      { f: "data/chalu2026.json", n: "चालू घडामोडी 2026", h: "chalu", p: "ca", t: "gk" },
      { f: "data/gk.json", n: "सामान्य ज्ञान", h: "gk", p: "gk", t: "gk" },
      { f: "data/police_ol.json", n: "पोलीस भरती → पोलीस प्रशासन नोट्स", h: "policebharti", p: "pl", t: "gk", chip: '[data-pbt="admin"]' }
    ];
    const SKIP = new Set(["smartbharti", "lakshya", "timer", "catest", "home", "dainik", "chalu", "gk", "tafavat", "ujalni", "dose", "yojana", "pyqan", "shanka", "shivmitra", "majhyanokrya", "pariksha"]);
    const SYNG = [["repo", "रेपो"], ["rbi", "आरबीआय", "रिझर्व्ह बँक", "रिझर्व्ह"], ["gdp", "जीडीपी"], ["gst", "जीएसटी"], ["cpi", "महागाई"], ["inflation", "महागाई", "चलनवाढ"], ["bank", "बँक"], ["police", "पोलीस"], ["srpf", "एसआरपीएफ", "राज्य राखीव"], ["cid", "सीआयडी"], ["ats", "एटीएस"], ["army", "लष्कर", "सैन्य"], ["navy", "नौदल"], ["airforce", "हवाईदल", "वायुदल"], ["isro", "इस्रो"], ["nasa", "नासा"], ["drdo", "डीआरडीओ"], ["sebi", "सेबी"], ["nabard", "नाबार्ड"], ["upsc", "यूपीएससी"], ["mpsc", "एमपीएससी"], ["neet", "नीट"], ["jee", "जेईई"], ["ssc", "एसएससी"], ["award", "पुरस्कार"], ["scheme", "योजना"], ["yojana", "योजना"], ["river", "नदी"], ["dam", "धरण"], ["fort", "किल्ला", "किल्ले", "दुर्ग"], ["district", "जिल्हा", "जिल्ह्या"], ["taluka", "तालुका", "तालुके"], ["census", "जनगणना"], ["budget", "अर्थसंकल्प"], ["election", "निवडणूक"], ["cricket", "क्रिकेट"], ["hockey", "हॉकी"], ["chess", "बुद्धिबळ"], ["kabaddi", "कबड्डी"], ["wrestling", "कुस्ती"], ["olympic", "ऑलिम्पिक", "ऑलिंपिक"], ["scholarship", "शिष्यवृत्ती"], ["exam", "परीक्षा"], ["syllabus", "अभ्यासक्रम"], ["job", "नोकरी", "भरती"], ["bharti", "भरती"], ["constitution", "राज्यघटना", "संविधान"], ["article", "कलम", "अनुच्छेद"], ["section", "कलम"], ["governor", "राज्यपाल"], ["cm", "मुख्यमंत्री"], ["pm", "प्रधानमंत्री", "पंतप्रधान"], ["president", "राष्ट्रपती"], ["satellite", "उपग्रह"], ["missile", "क्षेपणास्त्र"], ["un", "संयुक्त राष्ट्र"], ["who", "जागतिक आरोग्य संघटना"], ["population", "लोकसंख्या"], ["density", "घनता"], ["rate", "दर"], ["festival", "महोत्सव"], ["temple", "मंदिर"], ["sanctuary", "अभयारण्य"], ["metro", "मेट्रो"], ["railway", "रेल्वे"], ["airport", "विमानतळ"], ["covid", "कोविड"], ["ipl", "आयपीएल"], ["fifa", "फिफा"], ["commissioner", "आयुक्त", "आयुक्तालय"], ["range", "परिक्षेत्र"], ["zone", "परिमंडळ"], ["mumbai", "मुंबई"], ["pune", "पुणे"], ["nagpur", "नागपूर"], ["nashik", "नाशिक"], ["maharashtra", "महाराष्ट्र"], ["india", "भारत"]];
    const SYN = new Map(); SYNG.forEach((g) => { const ng = g.map(N); ng.forEach((w) => SYN.set(w, [...new Set([...(SYN.get(w) || []), ...ng])])); });
    const alts = (w) => SYN.get(w) || [w];
    let idx = null;
    const load = () => idx || (idx = Promise.all(SRC.map((s) => get(s.f).then((g) => {
      const rows = s.t === "gk" ? byRecent(g.categories.flatMap((c) => c.items.map(([q, a, dt]) => ({ t: (a ? q + " – " + a : q).replace(/\*\*/g, ""), dt }))), (x) => x.t, (x) => x.dt).map((x) => x.t)
        : s.t === "ol" ? byRecent(g.items.map((x) => ({ t: x.t + (x.e ? " [" + x.e + "]" : "") })), (x) => x.t).map((x) => x.t)
        : g.items.map((x) => x.topic + " – योग्य माहिती: " + (x.correct || "तपासणे बाकी"));
      return { ...s, rows: rows.map((r) => [r, N(r)]) };
    }).catch(() => ({ ...s, rows: [] })))));
    SEARCHLOAD = load; SEARCHN = N;
    const domRows = () => VIEWS.filter((v) => !SKIP.has(v)).map((v) => {
      const sec = $(v); const a = document.querySelector(`#nav a[href="#${v}"]`);
      const seen = new Set(); const rows = [];
      sec.querySelectorAll("li, tr, .job, .card, article, dd").forEach((el) => {
        if (el.closest("#pp-bol, #pp-rol, #pp-pol, #pb-admin") || el.querySelector("li, tr, .job, .card, article")) return;
        if (el.closest(".lz")) return;
        const t = el.textContent.replace(/\s+/g, " ").trim(); if (t.length < 4 || seen.has(t)) return; seen.add(t); rows.push([t, N(t), el]);
      });
      (MOREROWS[v] || []).forEach((r) => { if (!seen.has(r[0])) { seen.add(r[0]); rows.push(r); } });
      byRecent(rows, (r) => r[0]);
      return { n: a ? a.textContent : v, h: v, rows, dom: true };
    });
    const NSEL = "h3, h4, summary, li, p, td:first-child"; let NOTES = null, FULL = null; const MOREROWS = {};
    const noteRows = () => NOTES || [];
    const full = () => FULL || (FULL = allData().then(async () => {
      const sec = $("gk"), rows = [], seen = new Set(); let head = "";
      const all = await LZ.walk([...sec.querySelectorAll(".extras")], NSEL, (el, ref) => {
        if (/^(H3|H4|SUMMARY)$/.test(el.tagName)) { head = el.textContent.replace(/\s+/g, " ").trim(); return; }
        if (el.querySelector("li, p")) return;
        const tr = el.tagName === "TD" ? el.parentElement : null;
        const t = (tr ? [...tr.children].map((c) => c.textContent.trim()).join(" – ") : el.textContent).replace(/\s+/g, " ").trim();
        if (t.length < 8 || t.length > 600 || seen.has(t)) return; seen.add(t); rows.push([t, N(t + " " + head), ref || el]);
      });
      const DSEL = "summary, li, tr, dd";   // #gk शिवाय इतर विभागांतील न उघडलेले टॉपिक (उदा. व्याकरण)
      for (const v of VIEWS) {
        if (SKIP.has(v) || !$(v).querySelector(".extras details[data-ex]")) continue; const R = (MOREROWS[v] = []);
        await LZ.walk([...$(v).querySelectorAll(".extras")], DSEL, (el, ref) => { if (!ref || el.tagName === "SUMMARY" || el.querySelector("li, tr") || ref.lz.closest("#pb-admin")) return; const t = el.textContent.replace(/\s+/g, " ").trim(); if (t.length >= 4) R.push([t, N(t), ref]); });
      }
      NOTES = [{ n: "📚 " + ((document.querySelector('#nav a[href="#gk"]') || {}).textContent || "gk").replace(/^[^\u0900-\u097FA-Za-z0-9]+/, "") + " → नोट्स", h: "gk", rows, dom: true }];
      return all;
    }).catch(() => { NOTES = NOTES || []; }));
    const hl = (t, ws) => { let h = esc(t); ws.forEach((w) => { if (!/^[0-9]+$/.test(w) && w.length > 1) { const r = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[\\u0900-\\u0903\\u093a-\\u094f\\u0962\\u0963]*", "gi"); h = h.replace(r, (m) => `<mark>${m}</mark>`); } }); return h; };
    let tm;
    const run = () => {
      const raw = $("hs-q").value.trim(); const ws = N(raw).split(/\s+/).filter(Boolean);
      $("home-tiles").hidden = !!raw;
      if (raw.length < 2) { $("hs-out").innerHTML = ""; $("hs-count").textContent = ""; return; }
      $("hs-count").textContent = "शोधत आहे…";
      load().then((data) => {
        if ($("hs-q").value.trim() !== raw) return;
        const BP = BIL.parse(raw); BP.words.forEach((p) => { p.alts = [...new Set([...p.alts, ...alts(N(p.w))])]; });
        const A = BP.words.map((p) => p.alts);
        const groups = data.concat(domRows(), noteRows()).filter((s) => VG.secOk(s.h, s.chip)).map((s) => ({ s, hits: s.rows.filter((r) => !r[2] || LZ.ok(r[2])).map((r) => [r, BIL.hit(BP, r[0], r[1])]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).map((x) => x[0]) })).filter((g) => g.hits.length);
        const tot = groups.reduce((x, g) => x + g.hits.length, 0);
        $("hs-count").textContent = (tot ? `${num.format(tot)} निकाल, ${num.format(groups.length)} विभागांत.` : NOTES ? "काहीही सापडले नाही. वेगळा शब्द वापरून पाहा." : "") + BIL.note(BP.used) + (NOTES ? "" : " ⏳ नोट्समध्ये शोधत आहे…");
        if (!NOTES) full().then(() => { if ($("hs-q").value.trim() === raw) run(); });
        $("hs-out").innerHTML = groups.map((g, i) => `<div class="srg"><h3><span>${esc(g.s.n)} (${num.format(g.hits.length)})</span><button type="button" data-go="${i}">सर्व पाहा →</button></h3><ul>` +
          g.hits.slice(0, 5).map(([t, , el], k) => `<li${el ? ` class="hs-jump" data-j="${i}:${k}" tabindex="0"` : ""}>${hl(t.length > 300 ? t.slice(0, 300) + "…" : t, A.flat())}</li>`).join("") + `</ul></div>`).join("");
        $("hs-out").onclick = (e) => {
          const jl = e.target.closest("[data-j]");
          if (jl) {
            const [gi, k] = jl.dataset.j.split(":").map(Number), ref = groups[gi].hits[k][2]; location.hash = groups[gi].s.h;
            setTimeout(async () => {
              let el; try { el = await LZ.el(ref); } catch (e) { el = ref.lz; }
              const xg = el.closest("[data-xg]");
              if (xg) {
                const gb = [...document.querySelectorAll("#gk-grp [data-gkg]")].find((b) => b.textContent.includes(xg.dataset.xg)); if (gb && gb.getAttribute("aria-pressed") !== "true") gb.click();
                if (xg.dataset.xc) { const cb = document.querySelector(`[data-gkc="${xg.dataset.xc}"]`); if (cb) cb.click(); }
              }
              setTimeout(() => {
                for (let d = el.parentElement; d; d = d.parentElement) if (d.tagName === "DETAILS") d.open = true;
                el.scrollIntoView({ block: "center" }); el.classList.add("hs-flash"); setTimeout(() => el.classList.remove("hs-flash"), 2500);
              }, 80);
            }, 120);
            return;
          }
          const b = e.target.closest("[data-go]"); if (!b) return; const G = groups[+b.dataset.go], s = G.s; const fill = A.length === 1 ? (A[0].find((w) => G.hits[0][1].includes(w)) || raw) : raw;
          location.hash = s.h;
          setTimeout(() => {
            if (s.chip) { const c = document.querySelector(s.chip); if (c) c.click(); }
            if (s.p) {
              const tabs = $(s.p + "-tabs"); const all = tabs && tabs.querySelector("button"); if (all && all.getAttribute("aria-pressed") !== "true") all.click();
              const d = $(s.p + "-dist"); if (d && d.value) { d.value = ""; d.dispatchEvent(new Event("change")); }
              const q = $(s.p + "-q"); if (q) { q.value = fill; q.dispatchEvent(new Event("input")); q.scrollIntoView({ block: "center" }); }
            }
          }, 60);
        };
      });
    };
    $("hs-q").addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(run, 250); });
    $("hs-q").addEventListener("focus", load, { once: true });
    get("data/dainik_recent.json").catch(() => get("data/dainik.json")).then((g) => {
      const all = g.categories.flatMap((c) => c.items).filter((x) => x[2]);
      const top = all.map((x) => x[2]).sort().pop(); const items = all.filter((x) => x[2] === top);
      $("home-news-h").textContent = "आजच्या चालू घडामोडी (" + fmt.format(new Date(top)) + ")";
      $("home-news").innerHTML = items.slice(0, 9).map((x) => `<div class="hcard"><span class="k">${esc(fmt.format(new Date(top)))}</span><p>${esc(x[0].replace(/^\([^)]*\)\s*/, ""))}</p></div>`).join("") || `<p class="sub">माहिती उपलब्ध नाही.</p>`;
    }).catch(() => { $("home-news").innerHTML = `<p class="sub">चालू घडामोडी लोड झाल्या नाहीत.</p>`; });
    get("data/portal.json").then((p) => {
      const rows = p.jobs.map((j) => ({ j, s: status(j) })).filter(({ s }) => s.cls !== "closed")
        .sort((a, b) => a.s.rank - b.s.rank || (a.s.n ?? 999) - (b.s.n ?? 999)).slice(0, 6);
      $("home-jobs").innerHTML = rows.map(({ j, s }) => { const last = d(j.last); return `<div class="hcard job2"><span class="k">${esc(j.org)} · ${esc(j.region || "")}</span><h4>${esc(j.post)}</h4><p>${j.posts ? "जागा: <b>" + num.format(j.posts) + "</b> · " : ""}पात्रता: ${esc(j.qual)}</p><p>शेवटची तारीख: <b>${last ? fmt.format(last) : esc(j.lastText || "जाहीर व्हायची")}</b> <span class="badge ${s.cls}">${s.text}</span></p>${jobBtns(j, 1)}</div>`; }).join("") || `<p class="sub">सध्या अर्ज सुरू असलेली जाहिरात नाही.</p>`;
    }).catch(() => { $("home-jobs").innerHTML = `<p class="sub">जाहिराती लोड झाल्या नाहीत.</p>`; });
  })();

  ((f) => f())(() => get("data/police_pyq.json").then((g) => renderGK(g, "po")).catch(() => { $("po-list").innerHTML = `<li>प्रश्न लोड झाले नाहीत.</li>`; }));
  ((f) => f())(() => get("data/vishay_pyq.json").then((g) => renderGK(g, "vg")).catch(() => { $("vg-list").innerHTML = `<li>लायनर लोड झाले नाहीत.</li>`; }));
  ((f) => f())(() => get("data/police_ol.json").then((g) => renderGK(g, "pl")).catch(() => { $("pl-list").innerHTML = `<li>वन-लायनर लोड झाले नाहीत.</li>`; }));
  chipTabs("pb-tabs", "pbt", (id) => {
    document.querySelectorAll("#policebharti .pb-pane").forEach((e) => (e.hidden = e.id !== "pb-" + id));
    const t = $("pb-tabs"); if (t.getBoundingClientRect().top < 0) t.scrollIntoView({ block: "start" });
  });
  Promise.all([get("data/chalu2026.json"),get("data/chalu2027.json").catch(() => ({categories:[],asOf:"2026-12-31"}))]).then(([old,now]) => renderGK({...old,asOf:now.asOf,note:"२०२७ मधील नवीन घडामोडी व २०२६ चा विषयवार संग्रह.",categories:[...now.categories,...old.categories.map(c => ({...c,name:"2026 · "+c.name}))]}, "ca")).catch(() => { $("ca-list").innerHTML = `<li>चालू घडामोडी लोड झाल्या नाहीत.</li>`; });
  Promise.all([get("data/quiz.json"), get("data/dainik_quiz.json").catch(() => null)]).then(renderQuiz).catch(() => { $("quiz").innerHTML = `<p class="empty">सराव चाचणी लोड झाली नाही.</p>`; });
  /* ---------- सुधारणा: प्रगती, कॅलेंडर, चुकलेले प्रश्न, नवीन खूण, अक्षर आकार, विषय-यादी, उत्तरलेखन, जिल्हा ---------- */
  (function upgrades() {
    const T0 = () => dayN();
    const isoOf = (n) => { const d = fromDayN(n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
    const nOf = (iso) => dayN(new Date(iso + "T12:00:00"));
    const fDM = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
    const fMY = new Intl.DateTimeFormat("mr-IN", { month: "long", year: "numeric" });
    const navName = (id) => { const a = document.querySelector(`#nav a[href="#${id}"]`); return a ? a.textContent.replace(/नवीन$/, "").replace(/^[^\u0900-\u097FA-Za-z0-9]+/, "").trim() : id; };
    /* 5. अक्षरांचा आकार */
    const FS = ["93.75%", "100%", "112.5%", "125%"]; let fs = 1; /* अक्षर-आकार बटणे काढली (अजित, 16 डिसें 2026) */
    const applyFs = () => { document.documentElement.style.fontSize = fs === 1 ? "" : FS[fs]; document.querySelectorAll(".fsz [data-fs]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.fs === fs))); };
    document.querySelector(".fsz")?.addEventListener("click", (e) => { const b = e.target.closest("[data-fs]"); if (!b) return; fs = +b.dataset.fs; LS.set("vd-fs", fs); applyFs(); });
    applyFs();
    /* उत्तरांची नोंद (प्रगतीसाठी) */
    let ANS = LS.get("vd-ans", { d: {}, s: {} }); if (!ANS || typeof ANS !== "object" || !ANS.d) ANS = { d: {}, s: {} };
    document.addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (b) b.dataset.pre = b.disabled ? "1" : "0"; }, true);
    document.addEventListener("click", (e) => {
      const b = e.target.closest(".opt"); if (!b || b.dataset.pre !== "0" || !b.disabled) return;
      const ok = !b.classList.contains("wrong"), t = T0(), sec = (b.closest("main > section") || {}).id || "?";
      const d = (ANS.d[t] = ANS.d[t] || { r: 0, w: 0 }), s = (ANS.s[sec] = ANS.s[sec] || { r: 0, w: 0 }); ok ? (d.r++, s.r++) : (d.w++, s.w++);
      Object.keys(ANS.d).forEach((k) => { if (+k < t - 60) delete ANS.d[k]; }); LS.set("vd-ans", ANS);
    });
    /* 3. चुकलेले प्रश्न */
    const WR = () => LS.get("vd-wrong", {});
    function drawChuk() {
      const box = $("ck-box"); if (!box) return; const W = WR(), L = Object.entries(W).map(([id, x]) => ({ id, ...x })).sort((a, b) => b.t - a.t);
      if (!L.length) { box.innerHTML = `<p class="callout">अजून एकही चुकलेला प्रश्न नाही. <a href="#sarav">सराव चाचणी</a> किंवा <a href="#pariksha">पूर्ण सराव परीक्षा</a> सोडवा.</p>`; return; }
      box.innerHTML = `<div class="pg-grid"><div class="pg-c"><b>${num.format(L.length)}</b><span>संग्रहातील प्रश्न</span></div><div class="pg-c"><b>${num.format(L.filter((x) => (x.n || 1) > 1).length)}</b><span>एकापेक्षा जास्त वेळा चुकलेले</span></div></div>
        <p class="mk-row"><button class="btn primary" type="button" id="ck-go">🔁 ${num.format(Math.min(20, L.length))} प्रश्न पुन्हा सोडवा</button></p><div class="quiz" id="ck-quiz"></div>
        <details class="art-sec" style="margin-top:12px"><summary>सर्व चुकलेले प्रश्न व उत्तरे पाहा (${num.format(L.length)})</summary><ol class="gk" style="margin-top:8px">${L.map((x) => `<li><span>${esc(x.q)} – <span class="a">${esc(x.o[x.a])}</span>${x.e ? `<span class="c">${esc(x.e)}</span>` : ""}</span><a class="sm-src" href="#shivmitra/chuk/${esc(x.id)}" style="white-space:nowrap"><i class="sm-lg" aria-hidden="true"></i> समजावा</a><button class="bm" type="button" data-ckdel="${esc(x.id)}" title="काढा" aria-label="संग्रहातून काढा">✕</button></li>`).join("")}</ol></details>`;
      $("ck-go").onclick = () => {
        const qs = L.slice().sort((a, b) => (b.n || 1) - (a.n || 1) || a.t - b.t).slice(0, 20); let done = 0, right = 0;
        $("ck-quiz").innerHTML = qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("") + `<p class="score" id="ck-score"></p>`;
        $("ck-quiz").onclick = (e) => {
          const b = e.target.closest(".opt"); if (!b || b.disabled) return; const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
          card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
          const W2 = WR(); if (k === q.a) { right++; delete W2[q.id]; } else { b.classList.add("wrong"); if (W2[q.id]) { W2[q.id].n = (W2[q.id].n || 1) + 1; W2[q.id].t = Date.now(); } }
          LS.set("vd-wrong", W2);
          card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर! संग्रहातून काढला. " : "✘ पुन्हा चूक; संग्रहात कायम. "}${esc(q.e || "")}</p>`);
          if (++done === qs.length) $("ck-score").innerHTML = `गुण: ${num.format(right)} / ${num.format(qs.length)} <button class="btn" type="button" onclick="location.hash='#chuk';">पुढे</button>`;
        };
        $("ck-quiz").scrollIntoView({ block: "start" });
      };
      box.querySelector("ol").onclick = (e) => { const b = e.target.closest("[data-ckdel]"); if (!b) return; const W2 = WR(); delete W2[b.dataset.ckdel]; LS.set("vd-wrong", W2); drawChuk(); };
    }
    /* 2. कॅलेंडर */
    let EV = [];
    const myEx = () => { const m = LS.get("vd-myexam", null); if (m && m.d && nOf(m.e || m.d) >= T0()) return m; const P = LS.get("vd-plan", {}); return P && P.date && P.exam && nOf(P.date) >= T0() ? { k: "plan", n: P.exam, d: P.date } : null; };
    const left = (iso) => { const n = nOf(iso) - T0(); return n < 0 ? "सुरू आहे" : n === 0 ? "आज" : n === 1 ? "उद्या" : num.format(n) + " दिवस बाकी"; };
    function drawHomeCd() {
      const el = $("home-cd"); if (!el) return; const m = myEx();
      el.innerHTML = m ? `<a class="cd-bar" href="#calendar"><b class="n">${nOf(m.d) - T0() <= 1 ? "🔔" : num.format(nOf(m.d) - T0())}</b><span><b>${esc(m.n)}</b><br><small>${nOf(m.d) - T0() <= 1 ? left(m.d) : "दिवस बाकी"} · ${esc(fDM.format(new Date(m.d + "T12:00:00")))}</small></span></a>`
        : `<a class="cd-bar" href="#calendar"><b class="n">🎯</b><span><b>तुमची परीक्षा निवडा</b><br><small>परीक्षेपर्यंत किती दिवस बाकी ते इथे रोज दिसेल</small></span></a>`;
    }
    let calT = "all";
    function drawCal() {
      if (!$("cal-list")) return; const m = myEx(), t = T0();
      $("cal-my").innerHTML = m ? `<a class="cd-bar" href="#calendar" onclick="return false"><b class="n">${nOf(m.d) - t > 0 ? num.format(nOf(m.d) - t) : "🔔"}</b><span><b>🎯 ${esc(m.n)}</b><br><small>${nOf(m.d) - t > 0 ? "दिवस बाकी" : left(m.d)} · ${esc(fDM.format(new Date(m.d + "T12:00:00")))}</small></span></a>` : "";
      const L = EV.filter((x) => nOf(x.e || x.d) >= t && VG.calOk(x.n + " " + (x.o || "")) && (calT === "all" || x.k === calT)).sort((a, b) => (a.d < b.d ? -1 : 1));
      let lastM = "";
      $("cal-list").innerHTML = L.length ? L.map((x) => { const mo = x.d.slice(0, 7), h = mo !== lastM ? `<p class="cal-m">${esc(fMY.format(new Date(x.d + "T12:00:00")))}</p>` : ""; lastM = mo; const dt = new Date(x.d + "T12:00:00"); const on = m && m.k === x.id;
        return h + `<div class="cal-row"><div class="cal-d"><b>${num.format(dt.getDate())}</b><span>${esc(new Intl.DateTimeFormat("mr-IN", { month: "short" }).format(dt))}</span></div><div class="cal-t"><b>${esc(x.n)}</b><small><span class="cal-k${x.k === "last" ? " l" : ""}">${x.k === "last" ? "अर्जाची शेवटची तारीख" : "परीक्षा"}</span>${esc(x.o || "")}</small></div><span class="cal-left">${nOf(x.d) < t ? "सुरू आहे" : left(x.d)}${x.e ? `<br><small>${esc(fDM.format(new Date(x.e + "T12:00:00")))} पर्यंत</small>` : ""}</span>${x.k === "exam" ? `<button class="cal-my-b" type="button" data-my="${esc(x.id)}" aria-pressed="${!!on}" title="माझी परीक्षा म्हणून निवडा" aria-label="माझी परीक्षा म्हणून निवडा">🎯</button>` : ""}</div>`; }).join("") : `<p class="empty">या प्रकारात आगामी तारीख नाही.</p>`;
    }
    $("cal-tabs") && chipTabs("cal-tabs", "calt", (id) => { calT = id; drawCal(); });
    $("cal-list")?.addEventListener("click", (e) => { const b = e.target.closest("[data-my]"); if (!b) return; const x = EV.find((v) => v.id === b.dataset.my); const cur = LS.get("vd-myexam", null);
      if (cur && cur.k === x.id) LS.set("vd-myexam", null); else LS.set("vd-myexam", { k: x.id, n: x.n, d: x.d, e: x.e || "" }); drawCal(); drawHomeCd(); });
    $("cal-add") && ($("cal-add").onclick = () => { const n = $("cal-cn").value.trim(), d = $("cal-cd").value; if (!n || !d || nOf(d) < T0()) { $("cal-cn").focus(); return; }
      LS.set("vd-myexam", { k: "own", n, d }); $("cal-cn").value = ""; drawCal(); drawHomeCd(); $("cal-my").scrollIntoView({ block: "center" }); });
    get("data/portal.json").then((p) => {
      EV = (p.calendar || []).filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.date)).map((c, i) => ({ id: "c" + c.date + i, k: "exam", n: c.exam, o: c.org, d: c.date, e: /^\d{4}-\d{2}-\d{2}$/.test(c.end || "") ? c.end : "" }));
      (p.jobs || []).forEach((j, i) => {
        if (/^\d{4}-\d{2}-\d{2}$/.test(j.exam || "")) EV.push({ id: "je" + i + j.exam, k: "exam", n: j.org + ": " + j.post, o: "", d: j.exam });
        if (/^\d{4}-\d{2}-\d{2}$/.test(j.last || "")) EV.push({ id: "jl" + i + j.last, k: "last", n: j.org + ": " + j.post, o: "", d: j.last });
      });
      const seen = new Set(); EV = EV.filter((x) => { const k = x.k + x.d + x.n; if (seen.has(k)) return false; seen.add(k); return true; });
      drawCal(); drawHomeCd(); badges();
    }).catch(() => { drawHomeCd(); });
    /* 1. माझी प्रगती */
    function drawPg() {
      const box = $("pg-box"); if (!box) return; const t = T0();
      const st = LS.get("vd-streak", { last: 0, n: 0, best: 0 }), sn = st.last >= t - 1 ? st.n : 0;
      const d7 = [...Array(7)].map((_, i) => ANS.d[t - i] || { r: 0, w: 0 }), r7 = d7.reduce((a, x) => a + x.r, 0), w7 = d7.reduce((a, x) => a + x.w, 0);
      const td = ANS.d[t] || { r: 0, w: 0 };
      const H = LS.get("vd-mk-hist", []), srsDue = Object.values(SRS).filter((x) => x.due <= t).length, nW = Object.keys(WR()).length;
      const best = H.length ? Math.max(...H.map((h) => Math.round((h.sc / h.t) * 100))) : null;
      const trk = LS.get("vd-pb-trk", null), trkDays = trk && trk.days ? Object.keys(trk.days) : [];
      const dose = LS.get("vd-dose", {}), doseDone = dose && dose.day === t && dose.n && dose.q && dose.c;
      const weakC = {}; H.slice(0, 5).forEach((h) => (h.w || "").split(", ").filter(Boolean).forEach((w) => (weakC[w] = (weakC[w] || 0) + 1)));
      const weak = Object.entries(weakC).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
      const m = myEx();
      const todo = [];
      if (!doseDone) todo.push(["#dose", "⏱ आजचा 10 मिनिटांचा डोस पूर्ण करा"]);
      if (srsDue) todo.push(["#ujalni", `🔁 आज ${num.format(srsDue)} मुद्द्यांची उजळणी बाकी आहे`]);
      if (nW) todo.push(["#chuk", `✘ चुकलेले ${num.format(nW)} प्रश्न पुन्हा सोडवा`]);
      if (weak.length) todo.push(["#pariksha", `📉 कमकुवत विषयाचा सराव करा: ${weak.slice(0, 2).join(", ")}`]);
      else if (!H.length) todo.push(["#pariksha", "📝 पहिली पूर्ण सराव परीक्षा द्या; त्यानंतर तुमचे कमकुवत विषय इथे दिसतील"]);
      if (trkDays.length && !trk.days[isoOf(t)]) todo.push(["#policebharti", "🏃 आजचा मैदानी सराव व आहार ट्रॅकरमध्ये नोंदवा"]);
      todo.push(["#uttar", "✍️ आजचा उत्तरलेखन प्रश्न सोडवा"]);
      if (!m) todo.push(["#calendar", "🎯 तुमची परीक्षा निवडा, म्हणजे उलटी गणना दिसेल"]);
      const days14 = [...Array(14)].map((_, i) => t - 13 + i), v14 = days14.map((d) => { const x = ANS.d[d]; return x ? x.r + x.w : 0; }), mx = Math.max(1, ...v14);
      const secs = Object.entries(ANS.s).map(([k, v]) => ({ k, n: v.r + v.w, p: Math.round((v.r * 100) / Math.max(1, v.r + v.w)) })).filter((x) => x.n >= 3).sort((a, b) => b.n - a.n);
      const c = (v, l) => `<div class="pg-c"><b>${v}</b><span>${l}</span></div>`;
      box.innerHTML = (m ? `<a class="cd-bar" href="#calendar"><b class="n">${nOf(m.d) - t > 0 ? num.format(nOf(m.d) - t) : "🔔"}</b><span><b>🎯 ${esc(m.n)}</b><br><small>${nOf(m.d) - t > 0 ? "दिवस बाकी" : left(m.d)}</small></span></a>` : "") +
        `<h3 class="sec">आज काय करावे?</h3><ul class="pg-todo">${todo.map(([h, x]) => `<li><a href="${h}">${esc(x)} →</a></li>`).join("")}</ul>
        <h3 class="sec">एका नजरेत</h3><div class="pg-grid">${c(num.format(sn) + " दिवस", "सलग अभ्यास (सर्वोत्तम " + num.format(st.best || 0) + ")")}${c(num.format(td.r + td.w), "आज सोडवलेले प्रश्न")}${c(num.format(r7 + w7), "7 दिवसांत सोडवलेले प्रश्न")}${c(r7 + w7 ? num.format(Math.round((r7 * 100) / (r7 + w7))) + "%" : "–", "7 दिवसांतील अचूकता")}${c(num.format(H.length), "दिलेल्या सराव परीक्षा")}${c(best != null ? num.format(best) + "%" : "–", "सराव परीक्षेतील सर्वोत्तम गुण")}${c(num.format(srsDue), "आज उजळणी बाकी")}${c(num.format(nW), "चुकलेल्या प्रश्नांचा संग्रह")}${trkDays.length ? c(num.format(trkDays.filter((k) => nOf(k) > t - 7).length) + " / 7", "पोलीस ट्रॅकर: या आठवड्यातील नोंदी") : ""}</div>
        <h3 class="sec">मागील 14 दिवसांत सोडवलेले प्रश्न</h3><div class="pg-bars" aria-hidden="true">${v14.map((v, i) => `<div class="${v ? "" : "z"}" style="height:${Math.max(2, Math.round((v / mx) * 100))}%" title="${esc(fDM.format(fromDayN(days14[i])))}: ${num.format(v)}"></div>`).join("")}</div><div class="trk-bl">${days14.map((d, i) => `<span>${i % 2 ? "" : num.format(fromDayN(d).getDate())}</span>`).join("")}</div>
        ${secs.length ? `<h3 class="sec">विभागानुसार अचूकता</h3><div class="tablebox"><table class="dtable"><thead><tr><th>विभाग</th><th>प्रश्न</th><th>अचूकता</th></tr></thead><tbody>${secs.map((x) => `<tr><td><a href="#${esc(x.k)}">${esc(navName(x.k))}</a></td><td>${num.format(x.n)}</td><td>${num.format(x.p)}%${x.p < 60 ? " ⚠" : ""}</td></tr>`).join("")}</tbody></table></div>` : ""}
        ${H.length ? `<h3 class="sec">सराव परीक्षांचा इतिहास</h3><div class="tablebox"><table class="dtable"><thead><tr><th>दिनांक</th><th>प्रकार</th><th>गुण</th><th>कमकुवत विषय</th></tr></thead><tbody>${H.slice(0, 10).map((h) => `<tr><td>${esc(fDM.format(new Date(h.d + "T12:00:00")))}</td><td>${esc(h.m)}</td><td>${num.format(h.sc)} / ${num.format(h.t)}</td><td>${esc(h.w || "–")}</td></tr>`).join("")}</tbody></table></div>` : ""}
        <p class="sub" style="margin-top:12px">ही आकडेवारी आजपासून नोंदवली जात आहे; जितका जास्त सराव कराल तितकी ती अचूक होईल.</p>`;
    }
    /* 7. उत्तरलेखन */
    let UT = null, utI = 0, utTimer = null;
    function drawUt() {
      const box = $("ut-box"); if (!box || !UT) return; clearInterval(utTimer);
      const q = UT.qs[utI], saved = LS.get("vd-ut", {}), my = saved[q.id] || {}, mins = q.w <= 150 ? 8 : 12;
      const topics = [...new Set(UT.qs.map((x) => x.t))];
      box.innerHTML = `<div class="filters" id="ut-tp">${topics.map((t) => `<button class="chip" type="button" data-utt="${esc(t)}" aria-pressed="${t === q.t}">${esc(t)}</button>`).join("")}</div>
        <div class="ut-q"><span class="cal-k">${esc(q.t)} · ${num.format(q.w)} शब्द · ${num.format(mins)} मिनिटे</span>${utI === UT.qs.length ? "" : ""}<h3>प्रश्न ${num.format(q.id)}: ${esc(q.q)}</h3></div>
        <div class="mk-row" style="margin-bottom:8px"><button class="btn" type="button" id="ut-prev">← मागील</button><button class="btn" type="button" id="ut-next">पुढील →</button><button class="btn primary" type="button" id="ut-start">⏱ ${num.format(mins)} मिनिटांचा टायमर सुरू करा</button></div>
        <textarea id="ut-ans" placeholder="इथे तुमचे उत्तर लिहा (किंवा वहीत लिहून फक्त मुद्दे तपासा)…">${esc(my.a || "")}</textarea>
        <div class="ut-meta"><span id="ut-wc"></span><span id="ut-tm"></span></div><p><button class="btn primary" type="button" id="ut-ai">AI मूल्यमापन (१० गुण)</button></p><p class="sub">बटण दाबल्यावरच तुमचे उत्तर AI सेवेकडे पाठवले जाईल. वैयक्तिक किंवा गोपनीय माहिती लिहू नका. गुण हे सरावासाठी सूचक आहेत; अधिकृत परीक्षकांचे गुण नाहीत.</p><div id="ut-ai-out" class="art-sec" style="white-space:pre-wrap" role="status" aria-live="polite" hidden></div>
        <details class="art-sec" id="ut-pts"><summary>✔ आदर्श उत्तराचे मुद्दे पाहा</summary><ol style="margin:8px 0 0;padding-left:22px">${q.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ol></details>
        <div class="art-sec"><b>स्वतः तपासा</b><div class="ut-chk">${["प्रस्तावना 1–2 ओळींत, प्रश्नाला थेट भिडणारी", "मुख्य मुद्दे वेगवेगळ्या परिच्छेदांत / उपशीर्षकांसह", "किमान एक उदाहरण, कलम, आकडा किंवा योजना दिली", "निष्कर्ष सकारात्मक व पुढचा मार्ग सांगणारा", "शब्दमर्यादा व वेळेत उत्तर पूर्ण केले"].map((x, k) => `<label><input type="checkbox" data-uc="${k}" ${(my.c || []).includes(k) ? "checked" : ""}> ${esc(x)}</label>`).join("")}</div><p class="sub" id="ut-sc" style="margin:4px 0 0"></p></div>
        <p class="sub">${esc(UT.note)} आतापर्यंत ${num.format(Object.keys(saved).length)} / ${num.format(UT.qs.length)} प्रश्नांचा सराव केला.</p>`;
      const ta = $("ut-ans"), wc = () => { const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; $("ut-wc").textContent = `शब्द: ${num.format(n)} / ${num.format(q.w)}`; };
      const sv = () => { const s = LS.get("vd-ut", {}); s[q.id] = { a: ta.value.slice(0, 5000), c: [...box.querySelectorAll("[data-uc]:checked")].map((x) => +x.dataset.uc), t: Date.now() }; LS.set("vd-ut", s); };
      const sc = () => { const n = box.querySelectorAll("[data-uc]:checked").length; $("ut-sc").textContent = `स्वमूल्यांकन: ${num.format(n)} / 5`; };
      ta.oninput = () => { wc(); sv(); }; wc(); sc();
      $("ut-ai").onclick = async () => { const btn = $("ut-ai"), out = $("ut-ai-out"), ans = ta.value.trim(); out.hidden = false; if(ans.length < 20){out.textContent = "कृपया किमान २० अक्षरांचे उत्तर लिहा.";return;} btn.disabled = true;out.textContent="मूल्यमापन सुरू आहे…";try { const h={"content-type":"application/json"};try{const u=JSON.parse(localStorage.getItem("vd-g-user")||"null");if(u&&u.token)h.authorization="Bearer "+u.token;}catch{} const r=await fetch("/api/ai",{method:"POST",headers:h,body:JSON.stringify({mode:"evaluate",id:q.id,q:ans.slice(0,5000)}),cache:"no-store"});const v=await r.json().catch(()=>({})); if(!r.ok||!v.ok||!v.text)throw Error(r.status===429?"आजची AI मर्यादा संपली आहे.":"AI सेवा सध्या उपलब्ध नाही.");out.textContent=v.text; } catch(e){out.textContent=e.message||"मूल्यमापन झाले नाही. पुन्हा प्रयत्न करा.";} finally{btn.disabled=false;} };
      box.querySelectorAll("[data-uc]").forEach((x) => (x.onchange = () => { sc(); sv(); }));
      $("ut-prev").onclick = () => { utI = (utI - 1 + UT.qs.length) % UT.qs.length; drawUt(); };
      $("ut-next").onclick = () => { utI = (utI + 1) % UT.qs.length; drawUt(); };
      $("ut-tp").onclick = (e) => { const b = e.target.closest("[data-utt]"); if (!b) return; utI = UT.qs.findIndex((x) => x.t === b.dataset.utt); drawUt(); };
      $("ut-start").onclick = () => { clearInterval(utTimer); const uEnd = Date.now() + mins * 60000; let s = mins * 60; const tk = () => { s = Math.max(0, Math.round((uEnd - Date.now()) / 1000)); $("ut-tm").textContent = s > 0 ? `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "⏰ वेळ संपली! आता मुद्दे तपासा."; if (s <= 0) clearInterval(utTimer); }; tk(); utTimer = setInterval(tk, 1000); ta.focus(); };
    }
    get("data/uttar.json").then((u) => { UT = u; utI = T0() % u.qs.length; drawUt(); }).catch(() => { if ($("ut-box")) $("ut-box").innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत.</p>`; });
    /* 4. नवीन खूण */
    const VER = {};
    function badges() {
      let seen = LS.get("vd-seen", null); const first = !seen; seen = seen || {};
      Object.entries(VER).forEach(([sec, v]) => {
        if (first || seen[sec] == null) seen[sec] = v;
        const on = v > seen[sec] && location.hash.slice(1).split("/")[0] !== sec;
        document.querySelectorAll(`#nav a[href="#${sec}"]`).forEach((a) => { let i = a.querySelector(".nb"); if (on && !i) a.insertAdjacentHTML("beforeend", `<i class="nb">नवीन</i>`); if (!on && i) i.remove(); });
      });
      LS.set("vd-seen", seen);
      document.querySelectorAll("#groups a").forEach((g) => { const has = !!document.querySelector(`#nav a[data-g="${g.dataset.grp}"] .nb`); let d = g.querySelector(".nbd"); if (has && !d) g.insertAdjacentHTML("beforeend", `<i class="nbd" aria-label="नवीन"></i>`); if (!has && d) d.remove(); });
    }
    const markSeen = () => { const sec = location.hash.slice(1).split("/")[0]; if (VER[sec] == null) return; const s = LS.get("vd-seen", {}); s[sec] = VER[sec]; LS.set("vd-seen", s); badges(); };
    get("data/portal.json").then((p) => { VER.bharti = (p.jobs || []).map((j) => j.open || "").concat([p.verified_on || ""]).sort().pop() || ""; VER.calendar = String((p.calendar || []).length) + (p.verified_on || ""); badges(); }).catch(() => {});
    get("data/dainik_recent.json").then((g) => { VER.dainik = g.categories.flatMap((c) => c.items).map((x) => x[2] || "").sort().pop() || ""; badges(); }).catch(() => {});
    get("data/ex/ver.json").then((v) => { Object.assign(VER, v); badges(); }).catch(() => {});
    window.__ansLog = (sec, r, w) => { const t = T0(), d = (ANS.d[t] = ANS.d[t] || { r: 0, w: 0 }), s = (ANS.s[sec] = ANS.s[sec] || { r: 0, w: 0 }); d.r += r; d.w += w; s.r += r; s.w += w; LS.set("vd-ans", ANS); };
    /* 6. मोठ्या विभागांत विषय-यादी */
    const NOTOC = new Set(["video", "mulakhat", "cutoff", "ujalni30", "dinvishesh", "nakasha", "shabd", "smartbharti", "gk", "leaderboard", "lakshya", "ghatna", "adhikar", "mahagk", "talathi", "agniveer", "vyakaran", "timer", "yojanakosh", "varshik", "catest", "majhyanokrya", "home", "policebharti", "abhyas", "career", "udyog", "pragati", "chuk", "calendar", "uttar", "pariksha", "jilha", "dose", "ujalni", "sarav"]);
    function toc(id) {
      const sec = $(id); if (!sec || NOTOC.has(id)) return;
      const hs = [...sec.querySelectorAll("h3.sec, h3.htitle")].filter((h) => !h.closest(".qcard, .gpanel, .toc-g") && h.offsetParent !== null && h.textContent.trim());
      const old = sec.querySelector(":scope > .toc-g"); if (old && +old.dataset.n === hs.length) return; old && old.remove();
      if (hs.length < 5) return;
      const nav = document.createElement("nav"); nav.className = "toc-g"; nav.dataset.n = hs.length; nav.setAttribute("aria-label", "या विभागातील विषय");
      nav.innerHTML = "<b>या विभागात:</b>" + hs.map((h, i) => `<button type="button" data-tg="${i}">${esc(h.textContent.replace(/नवीन$/, "").split(":")[0].split("(")[0].trim().slice(0, 40))}</button>`).join("");
      nav.onclick = (e) => { const b = e.target.closest("[data-tg]"); if (b) hs[+b.dataset.tg].scrollIntoView({ behavior: "smooth", block: "start" }); };
      const anchor = sec.querySelector(":scope > p.sub") || sec.querySelector(":scope > h2"); anchor.after(nav);
    }
    /* 8. जिल्ह्यातील चालू घडामोडी */
    let DD = null, DN = null;
    window.__distNews = (i) => {
      const host = $("dist-out"); if (!host || i === "" || i == null) return;
      const go = () => {
        const x = DD.districts[+i]; if (!x) return; const keys = [x.mr, x.hq].filter((k) => k && k.length > 2);
        const its = DN.categories.flatMap((c) => c.items).filter((it) => keys.some((k) => it[0].includes(k))).sort((a, b) => (a[2] < b[2] ? 1 : -1)).slice(0, 25);
        let el = $("d-news"); if (!el) { host.insertAdjacentHTML("beforeend", `<h3 class="sec" id="d-news-h"></h3><ol class="gk" id="d-news"></ol>`); el = $("d-news"); }
        $("d-news-h").textContent = `${x.mr} जिल्ह्याशी संबंधित चालू घडामोडी (पोर्टलवरील नोंदी)`;
        el.innerHTML = its.length ? its.map((it, k) => `<li><b>${num.format(k + 1)}.</b><span>${esc(clean0(it[0]))}${it[1] ? ` – <span class="a">${esc(it[1])}</span>` : ""}<span class="c">${esc(it[2] || "")}</span></span></li>`).join("") : `<li><span>या जिल्ह्याच्या नावाने अजून नोंदी नाहीत.</span></li>`;
      };
      Promise.all([DD ? DD : get("data/districts.json"), DN ? DN : get("data/dainik.json")]).then(([a, b]) => { DD = a; DN = b; if ($("dist").value === String(i)) go(); }).catch(() => {});
    };
    /* मार्ग बदलल्यावर */
    const onRoute = () => { const v = location.hash.slice(1).split("/")[0];
      if (v === "pragati") drawPg(); if (v === "chuk") drawChuk(); if (v === "calendar") drawCal(); if (v === "home" || !v) drawHomeCd();
      markSeen(); setTimeout(() => toc(v), 300); setTimeout(() => toc(v), 2000); };
    window.addEventListener("hashchange", onRoute); setTimeout(onRoute, 400);
  })();
  /* ---------- रोजची 30 प्रश्नांची चालू घडामोडी टेस्ट ---------- */
  (function caTest() {
    const box = $("ct-box"); if (!box) return;
    const MODES = { d: { n: 30, s: 1800, k: "vd-ct-hist", t: "दैनिक", c: "आज", per: () => dayN() }, w: { n: 50, s: 2700, k: "vd-ct-hist-w", t: "साप्ताहिक", c: "या आठवड्यात", per: () => Math.floor((dayN() + 3) / 7) },
      m: { n: 100, s: 5400, k: "vd-ct-hist-m", t: "मासिक", c: "या महिन्यात", per: () => { const x = new Date(); return x.getFullYear() * 100 + x.getMonth() + 1; } }, y: { n: 200, s: 9000, k: "vd-ct-hist-y", t: "वार्षिक", c: "या वर्षी", per: () => new Date().getFullYear() } };
    let mode = "d", POOL = null;
    const H = (m) => LS.get(MODES[m || "d"].k, []), hp = (h) => (h ? (h.p != null ? h.p : h.day) : null);
    const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const shuf = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const short = (s) => String(s || "").split(" (")[0].trim();
    let QS = null, ans = [], t0 = 0, timer = null, done = false;
    function build(ch, dq) {
      const t = dayN();
      const A = (dq.days || []).filter((d) => d.date >= "2026-01-01").flatMap((d) => d.qs.map((q) => ({ q: q.q, o: q.o, a: q.a, e: q.e, d: d.date })));
      const B = [];
      const WH = /(कोणाची|कोणाला|कोणाच्या|कोणी|कोण|कोठे|कुठे|कितव्या|कितवा|कितवे|कितवी|किती|केव्हा|कधी|कोणत्या|कोणते|कोणती|कोणता|कोणाचे|काय)(?:\s+([^\s?,]+))?/;
      const keyOf = (q) => { if (!/\?\s*$/.test(q)) return null; const m = q.match(WH); if (!m) return null; const w = m[1].replace(/^(कोणाची|कोणाला|कोणाच्या|कोणाचे|कोणी)$/, "कोण").replace(/^कुठे$/, "कोठे").replace(/^कधी$/, "केव्हा").replace(/^कितव.*/, "कितव").replace(/^कोणत.*/, "कोणत"); return { w, k: w === "कोणत" && m[2] ? w + " " + m[2].slice(0, 4) : w }; };
      const all = [];
      ch.categories.filter((c) => !["who", "es26"].includes(c.id)).forEach((c) => c.items.forEach((x) => { if (!x[1]) return; const a = short(x[1]), k = keyOf(x[0]); if (!k || a.length < 2 || a.length > 45 || x[0].length > 220) return; all.push({ c: c.id, q: x[0], full: x[1], a, k, dig: /\d/.test(a) }); }));
      const STATES = ["आंध्र प्रदेश","अरुणाचल प्रदेश","आसाम","बिहार","छत्तीसगड","गोवा","गुजरात","हरियाणा","हिमाचल प्रदेश","झारखंड","कर्नाटक","केरळ","मध्य प्रदेश","महाराष्ट्र","मणिपूर","मेघालय","मिझोराम","नागालँड","ओडिशा","पंजाब","राजस्थान","सिक्कीम","तमिळनाडू","तेलंगणा","त्रिपुरा","उत्तर प्रदेश","उत्तराखंड","पश्चिम बंगाल"];
      const COUNTRIES = ["अमेरिका","रशिया","चीन","जपान","फ्रान्स","जर्मनी","ब्रिटन","इटली","कॅनडा","ऑस्ट्रेलिया","ब्राझील","दक्षिण आफ्रिका","इंडोनेशिया","सौदी अरेबिया","संयुक्त अरब अमिराती","इजिप्त","इस्रायल","इराण","नेपाळ","भूतान","बांगलादेश","श्रीलंका","मालदीव","म्यानमार","सिंगापूर","मलेशिया","थायलंड","व्हिएतनाम","फिलिपाइन्स","दक्षिण कोरिया","न्यूझीलंड","अर्जेंटिना","मेक्सिको","स्पेन","नेदरलँड्स","स्वित्झर्लंड","नॉर्वे","स्वीडन","ग्रीस","केनिया","नायजेरिया","कतार","ओमान","कुवेत","मंगोलिया","कझाकस्तान","उझबेकिस्तान"];
      const DEV = "०१२३४५६७८९", toL = (t) => t.replace(/[०-९]/g, (c) => DEV.indexOf(c)), isDev = (t) => /[०-९]/.test(t);
      const numVar = (a, r) => { const m = toL(a).match(/^([^\d]*?)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/); if (!m) return null; const v = parseFloat(m[2].replace(/,/g, "")), dec = (m[2].split(".")[1] || "").length; if (!isFinite(v)) return null;
        let c; if (v >= 1900 && v <= 2100 && !dec) c = [v - 1, v + 1, v - 2, v + 2, v - 3]; else if (v <= 40 && !dec) c = [v - 1, v + 1, v + 2, v - 2, v + 3].filter((x) => x > 0); else c = [0.8, 1.25, 0.6, 1.5, 0.9, 1.1].map((f) => dec ? +(v * f).toFixed(dec) : Math.round(v * f)).filter((x) => x > 0 && x !== v);
        c = [...new Set(c)].filter((x) => x !== v); if (c.length < 3) return null;
        return shuf(c, r).slice(0, 3).map((x) => { let t = m[1] + (dec ? x.toFixed(dec) : /,/.test(m[2]) ? x.toLocaleString("en-IN") : String(x)) + m[3]; if (isDev(a)) t = t.replace(/\d/g, (d) => DEV[d]); return t; }); };
      const shape = (t) => (t.trim().split(/\s+/).length > 2 ? 3 : t.trim().split(/\s+/).length) + (/[A-Za-z]/.test(t) ? "L" : "") + (/,|\sआणि\s|\sव\s|\s?[-–]\s?/.test(t) ? "C" : "");
      const HON = /^(डॉ\.?|श्री\.?|श्रीमती|न्या\.?|मेजर|जनरल|लेफ्टनंट|कर्नल|ॲडमिरल|एअर|प्रा\.?)\s/;
      const PERS = ["appt", "award", "sport"];
      const NONP = /कमांड|समिती|मंडळ|बँक|संस्था|आयोग|दल|सेना|विभाग|कंपनी|परिषद|संघ|मंत्रालय|लिमिटेड|प्राधिकरण|विद्यापीठ|राज्य|देश|शहर|जिल्हा/;
      const isPer = (y) => !NONP.test(y.a) && (HON.test(y.a) || (y.k.w === "कोण" && PERS.includes(y.c)));
      const MON = /जानेवारी|फेब्रुवारी|मार्च|एप्रिल|\sमे\s|जून|जुलै|ऑगस्ट|सप्टेंबर|ऑक्टोबर|नोव्हेंबर|डिसेंबर/;
      const isTime = (q, a) => { const L = toL(a); return /केव्हा|कधी|कोणत्या (वर्षी|तारखेला|दिवशी|महिन्यात)|कितवा वर्धापन|किती (दिवस|वर्ष|तास|मिनिट|महिन)/.test(q) || /^\D*(19|20)\d\d\D*$/.test(L) || /दिवस|तास|मिनिट|महिन|वर्ष|तारीख|सेकंद/.test(a) || MON.test(" " + a + " "); };
      const isStat = (a) => { const L = toL(a); return /\d/.test(L) && (/टक्के|%|कोटी|अब्ज|लाख|हजार|डॉलर|₹|रुपये|टन|किमी|किलो|मेगावॅट|गिगावॅट|हेक्टर|चौ\./.test(a) || /\d\.\d/.test(L) || /\d{3,}/.test(L.replace(/,/g, ""))); };
      const MHRX = /महाराष्ट्र|मुंबई|पुणे|नागपूर|नाशिक|संभाजीनगर|कोल्हापूर|सोलापूर|ठाणे|मराठी|अमरावती|गडचिरोली|रत्नागिरी|सातारा|सांगली|लातूर|नांदेड|जळगाव|अहिल्यानगर|सिंधुदुर्ग|रायगड|पालघर|चंद्रपूर|वर्धा|यवतमाळ|अकोला|बीड|धाराशिव|परभणी|हिंगोली|जालना|बुलढाणा|वाशिम|भंडारा|गोंदिया|नंदुरबार|धुळे|सह्याद्री|कोकण|विदर्भ|मराठवाडा/;
      all.forEach((x, i) => {
        x.lo = isTime(x.q, x.a) || isStat(x.a);
        x.mh = x.c === "mh" || MHRX.test(x.q + " " + x.full);
        const r = rng(i * 131 + x.q.length * 7);
        const listFor = STATES.includes(x.a) ? STATES : COUNTRIES.includes(x.a) ? COUNTRIES : null;
        if (listFor || x.dig) { const ds = listFor ? shuf(listFor.filter((y) => y !== x.a), r).slice(0, 3) : numVar(x.a, r);
          if (ds && ds.length === 3) { const pos = Math.floor(r() * 4), o = ds.slice(); o.splice(pos, 0, x.a); B.push({ q: x.q, o, a: pos, e: "उत्तर: " + x.full, mh: x.mh, num: x.dig, lo: x.lo }); }
          return; }
        x.sh = x.sh || shape(x.a);
        if (/[;:()]/.test(x.a)) return;
        const per = isPer(x);
        if (!per && x.k.w === "कोण") return;
        const okd = (y) => y.a !== x.a && !y.a.includes(x.a) && !x.a.includes(y.a) && !y.dig && !/[;:()]/.test(y.a) && !STATES.includes(y.a) && !COUNTRIES.includes(y.a) && shape(y.a) === x.sh && isPer(y) === per;
        let pool = [...new Set(all.filter((y) => y.c === x.c && y.k.k === x.k.k && okd(y)).map((y) => y.a))];
        const grp = (c) => (c === "sport" ? "s" : PERS.includes(c) ? "p" : "");
        if (pool.length < 3 && per && grp(x.c)) pool = [...new Set(pool.concat(all.filter((y) => grp(y.c) === grp(x.c) && y.k.w === "कोण" && okd(y)).map((y) => y.a)))];
        if (pool.length < 3) return;
        pool = pool.sort((p, q) => Math.abs(p.length - x.a.length) - Math.abs(q.length - x.a.length)).slice(0, 10);
        const ds = shuf(pool, r).slice(0, 3), pos = Math.floor(r() * 4), o = ds.slice(); o.splice(pos, 0, x.a);
        B.push({ q: x.q, o, a: pos, e: "उत्तर: " + x.full, mh: x.mh, num: x.dig, lo: x.lo });
      });
      const A2 = A.map((q) => { const a = String(q.o[q.a] || ""); return Object.assign({}, q, { lo: isTime(q.q, a) || isStat(a) }); }).map((q) => Object.assign({}, q, { mh: MHRX.test(q.q + " " + (q.e || "")), num: /[\d०-९]/.test(String(q.o[q.a])) }));
      return A2.concat(B);
    }
    function select(P, m) {
      const M = MODES[m], t = M.per(), N = M.n, seen = new Set(), out = [];
      const pick = (arr, n, seed) => { if (!arr.length || n <= 0) return []; const p = shuf(arr, rng(seed)); n = Math.min(n, p.length); return Array.from({ length: n }, (_, k) => p[(t * n + k) % p.length]); };
      const add = (xs) => xs.forEach((q) => { if (out.length < N && !seen.has(q.q)) { seen.add(q.q); out.push(q); } });
      const ALL = P; P = P.filter((q) => !q.lo);
      if (m !== "d") { const x = new Date(), y = x.getFullYear(), mo = String(x.getMonth() + 1).padStart(2, "0"), w = fromDayN(dayN() - 6);
        const from = m === "w" ? `${w.getFullYear()}-${String(w.getMonth() + 1).padStart(2, "0")}-${String(w.getDate()).padStart(2, "0")}` : m === "m" ? `${y}-${mo}-01` : `${y}-01-01`;
        add(pick(P.filter((q) => q.d && q.d >= from), N, 20260108)); }
      add(pick(P.filter((q) => q.mh && !q.num), Math.round(N / 2), 20260103));
      add(pick(P.filter((q) => q.num), Math.round(N / 10), 20260104));
      add(pick(P.filter((q) => !q.mh && !q.num), N - out.length, 20260105));
      add(pick(P.filter((q) => !q.num), N, 20260106));
      add(pick(P, N, 20260107));
      add(pick(ALL.filter((q) => !q.num), N, 20260109));
      add(pick(ALL, N, 20260110));
      return shuf(out, rng(t)).slice(0, N);
    }
    const hb = () => { const el = $("home-ct"); if (!el) return; const h = H("d")[0], td = h && hp(h) === dayN();
      el.innerHTML = `<a class="cd-bar" href="#catest" style="border-left-color:var(--accent);background:var(--accent-soft)"><b class="n" style="color:var(--accent)">📝</b><span><b>आजची चालू घडामोडी टेस्ट: 30 प्रश्न</b><br><small>${td ? `आजचे गुण: ${num.format(h.r)} / 30 · उद्या नवीन प्रश्नसंच` : "जानेवारी 2026 पासूनच्या घडामोडींवर · रोज नवीन प्रश्न · 30 मिनिटे"}</small></span></a>`; };
    const DESC = { d: "जानेवारी 2026 पासूनच्या घडामोडींवर 30 प्रश्न; प्रश्नसंच रोज बदलतो.", w: "मागील 7 दिवसांतील दैनिक प्रश्न आणि 2026 मधील घडामोडींवर 50 प्रश्न; प्रश्नसंच दर आठवड्याला बदलतो.", m: "या महिन्यातील दैनिक प्रश्न आणि 2026 मधील घडामोडींवर 100 प्रश्न; प्रश्नसंच दर महिन्याला बदलतो.", y: "जानेवारी 2026 पासूनच्या सर्व घडामोडींवर 200 प्रश्नांची वार्षिक टेस्ट." };
    function render() {
      const M = MODES[mode], per = M.per(), h = H(mode), today = h[0] && hp(h[0]) === per ? h[0] : null, N = QS.length, mm = Math.round(M.s / 60);
      clearInterval(timer); done = false; ans = QS.map(() => -1); let rz;
      const dl = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
      box.innerHTML = `<div class="filters" id="ct-modes">${Object.entries(MODES).map(([k, x]) => `<button class="chip" type="button" data-ctm="${k}" aria-pressed="${k === mode}">${x.t}: ${num.format(x.n)} प्रश्न</button>`).join("")}</div>
        <p class="sub">${DESC[mode]} वेळ: ${num.format(mm)} मिनिटे; पहिले उत्तर निवडल्यावर वेळ सुरू होते.</p>
        ${today ? `<p class="callout">${M.c} ही टेस्ट तुम्ही दिली आहे: <b>${num.format(today.r)} / ${num.format(today.n || M.n)}</b>. पुन्हा सराव म्हणून सोडवू शकता; पुढच्या वेळी नवीन प्रश्नसंच येईल.</p>` : ""}
        <div class="mk-row" style="position:sticky;top:0;z-index:2;background:var(--paper);padding:6px 0"><b id="ct-tm">⏱ ${mm}:00</b><span class="sub" id="ct-cnt" style="margin:0">0 / ${num.format(N)} सोडवले</span><button class="btn primary" type="button" id="ct-sub">टेस्ट सबमिट करा</button></div>
        <div class="quiz" id="ct-q">${QS.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div>
        <p class="mk-row"><button class="btn primary" type="button" id="ct-sub2">टेस्ट सबमिट करा</button></p>
        ${h.length ? `<h3 class="sec">माझे मागील गुण (${M.t} टेस्ट)</h3><div class="tablebox"><table class="dtable"><thead><tr><th>दिनांक</th><th>गुण</th></tr></thead><tbody>${h.slice(0, 10).map((x) => `<tr><td>${esc(dl.format(fromDayN(x.day)))}</td><td>${num.format(x.r)} / ${num.format(x.n || M.n)}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
      $("ct-modes").onclick = (e) => { const b = e.target.closest("[data-ctm]"); if (!b || b.dataset.ctm === mode) return; mode = b.dataset.ctm; QS = select(POOL, mode); box.dataset.per = MODES[mode].per();
        try { history.replaceState(null, "", "#catest" + (mode === "d" ? "" : "/" + mode)); } catch (err) {} render(); box.scrollIntoView({ block: "start" }); };
      $("ct-q").onclick = (e) => { if (done) return; const b = e.target.closest(".opt"); if (!b) return; if (!t0) rz.t0 = t0 = Date.now(); const card = b.closest(".qcard"), i = +card.dataset.i; ans[i] = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", x === b)); $("ct-cnt").textContent = `${num.format(ans.filter((x) => x >= 0).length)} / ${num.format(N)} सोडवले`; };
      $("ct-sub").onclick = $("ct-sub2").onclick = submit;
      rz = RZ.on("ct", { el: "ct-q", n: "चालू घडामोडी टेस्ट: " + M.t, h: "catest" + (mode === "d" ? "" : "/" + mode), T: M.s, x: { m: mode }, qs: QS }, ans); if (!rz.n) rz.t0 = 0; t0 = rz.t0; RZ.paint("ct-q", ans, "ct-cnt"); const tk = () => { const s = Math.max(0, M.s - Math.round((t0 ? Date.now() - t0 : 0) / 1000)); $("ct-tm").textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s <= 0) submit(); };
      tk(); timer = setInterval(tk, 1000);
    }
    function submit() {
      if (done) return; done = true; RZ.end("ct"); clearInterval(timer);
      const M = MODES[mode], N = QS.length; let r = 0, w = 0;
      document.querySelectorAll("#ct-q .qcard").forEach((card) => { const i = +card.dataset.i, q = QS[i];
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; x.classList.remove("sel"); if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (ans[i] === q.a) r++; else { if (ans[i] >= 0) { w++; card.querySelector(`.opt[data-k="${ans[i]}"]`).classList.add("wrong"); } srsWrong(q); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${ans[i] === q.a ? "✔ बरोबर. " : ans[i] < 0 ? "– सोडवला नाही. " : "✘ चूक. "}${esc(q.e)}</p>`); });
      window.__ansLog && window.__ansLog("catest", r, w);
      const h = H(mode), per = M.per(); if (!(h[0] && hp(h[0]) === per)) { h.unshift({ day: dayN(), p: per, r, w, n: N }); LS.set(M.k, h.slice(0, 60)); window.__lbAdd && window.__lbAdd(r, N); }
      const u = N - r - w;
      $("ct-q").insertAdjacentHTML("beforebegin", `<div class="mk-big" id="ct-res"><div><b>${num.format(r)} / ${num.format(N)}</b><span>गुण</span></div><div><b>${num.format(w)}</b><span>चूक</span></div><div><b>${num.format(u)}</b><span>सोडवले नाहीत</span></div></div>${window.__shareBtns ? window.__shareBtns(`चालू घडामोडी ${M.t} टेस्ट`, r, N, `${num.format(w)} चूक · ${num.format(u)} सोडवले नाहीत`) : ""}<p class="sub">खाली प्रत्येक प्रश्नाचे बरोबर उत्तर दिले आहे. चुकलेले व न सोडवलेले प्रश्न उजळणीसाठी जतन केले आहेत.</p>`);
      document.querySelectorAll("#ct-sub, #ct-sub2").forEach((b) => (b.disabled = true));
      $("ct-res").scrollIntoView({ block: "center" }); hb();
    }
    hb();
    Promise.all([get("data/chalu2026.json"), get("data/dainik_quiz.json").catch(() => ({ days: [] }))]).then(([ch, dq]) => {
      POOL = build(ch, dq); QS = select(POOL, mode); hb();
      const go = () => { const [h0, sub] = location.hash.slice(1).split("/"); if (h0 !== "catest") return; const want = MODES[sub] ? sub : mode;
        if (want !== mode || !box.querySelector("#ct-q") || (done && box.dataset.per != MODES[mode].per())) { mode = want; QS = select(POOL, mode); box.dataset.per = MODES[mode].per(); render(); } };
      window.addEventListener("hashchange", go); go();
    }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नसंच लोड झाला नाही.</p>`; });
    RZ.reg("ct", (r, go) => RZ.wait(() => POOL && box.querySelector("#ct-q")).then(() => { mode = r.x.m; QS = r.qs; box.dataset.per = MODES[mode].per(); go(); render(); }));
  })();
  /* ---------- पोलीस भरती: जिल्हानिहाय सराव परीक्षा ---------- */
  (function pjt() {
    const box = $("pjt-box"); if (!box) return;
    const MODES = { f: { t: "पूर्ण परीक्षा", n: 100, s: 90 * 60, mix: [["jd", "जिल्हा विशेष", 25], ["pl", "पोलीस प्रशासन व कायदे", 15], ["gk", "सामान्य ज्ञान", 10], ["ga", "अंकगणित", 17], ["bu", "बुद्धिमत्ता", 17], ["mr", "मराठी व्याकरण", 16]] },
                    m: { t: "छोटी परीक्षा", n: 50, s: 45 * 60, mix: [["jd", "जिल्हा विशेष", 15], ["pl", "पोलीस प्रशासन व कायदे", 7], ["gk", "सामान्य ज्ञान", 5], ["ga", "अंकगणित", 8], ["bu", "बुद्धिमत्ता", 8], ["mr", "मराठी व्याकरण", 7]] },
                    j: { t: "फक्त जिल्हा विशेष", n: 30, s: 25 * 60, mix: [["jd", "जिल्हा विशेष", 30]] } };
    const SETS = { gk: ["mpsc", "vidnyan", "bb-ib", "police"], ga: ["ganit"], bu: ["buddhi"], mr: ["marathi"] };
    let IDX = null, QZ = null, PL = null, QS = [], ans = [], done = false, timer = 0, t0 = 0;
    const st = LS.get("vd-pjt", { d: "", m: "m" });
    const SEEN = () => LS.get("vd-pjt-seen", {});
    const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    function take(arr, n, seen, maxNum) {
      const fresh = sh(arr.filter((q) => !seen[hsh(q.q)])), old = sh(arr.filter((q) => seen[hsh(q.q)]));
      const out = [], cats = {}; let nn = 0;
      const order = fresh.concat(old);
      for (let pass = 0; pass < 3 && out.length < n; pass++) for (const q of order) {
        if (out.length >= n) break; if (out.includes(q)) continue;
        if (pass < 2 && q.n && nn >= maxNum) continue;
        const c = q.c || ""; if (pass === 0 && (cats[c] || 0) >= Math.max(2, Math.ceil(n / 5))) continue;
        out.push(q); cats[c] = (cats[c] || 0) + 1; if (q.n) nn++;
      }
      return out;
    }
    function opt(q) { const o = q.o.map((x, k) => [x, k]); const p = sh(o); return Object.assign({}, q, { o: p.map((x) => x[0]), a: p.findIndex((x) => x[1] === q.a) }); }
    function build(D) {
      const M = MODES[st.m], seen = SEEN(), out = [];
      M.mix.forEach(([k, label, n]) => {
        let pool;
        if (k === "jd") pool = D.qs;
        else if (k === "pl") pool = PL.qs;
        else pool = QZ.sets.filter((x) => SETS[k].includes(x.id)).flatMap((x) => x.qs.map((q) => Object.assign({ c: x.id }, q)));
        take(pool, n, seen, k === "jd" ? Math.round(n * 0.3) : k === "pl" ? Math.round(n * 0.25) : n).forEach((q) => out.push(Object.assign(opt(q), { s: label })));
      });
      return out;
    }
    function shell() {
      const hist = LS.get("vd-pjt-hist", []), dl = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
      box.innerHTML = `<div class="mk-row" style="flex-wrap:wrap;gap:8px">
          <label>जिल्हा <select id="pjt-d" style="font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px"><option value="">जिल्हा निवडा</option>${IDX.d.map((x) => `<option value="${x.s}"${x.s === st.d ? " selected" : ""}>${esc(x.n)}</option>`).join("")}</select></label>
          <label>प्रकार <select id="pjt-m" style="font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px">${Object.entries(MODES).map(([k, x]) => `<option value="${k}"${k === st.m ? " selected" : ""}>${x.t}: ${num.format(x.n)} प्रश्न, ${num.format(x.s / 60)} मिनिटे</option>`).join("")}</select></label>
          <button class="btn primary" type="button" id="pjt-go">परीक्षा सुरू करा</button></div>
        <p class="sub" style="margin-top:6px">प्रत्येक बरोबर उत्तराला 1 गुण; नकारात्मक गुण नाहीत. चुकलेले प्रश्न आपोआप ‘चुकलेले प्रश्न’ विभागात जातात.</p>
        <div id="pjt-t"></div>
        ${hist.length ? `<h3 class="sec">माझे मागील गुण</h3><div class="tablebox"><table class="dtable"><thead><tr><th>दिनांक</th><th>जिल्हा</th><th>प्रकार</th><th>गुण</th></tr></thead><tbody>${hist.slice(0, 10).map((x) => `<tr><td>${esc(dl.format(new Date(x.t)))}</td><td>${esc(x.dn)}</td><td>${esc(MODES[x.m] ? MODES[x.m].t : "")}</td><td>${num.format(x.r)} / ${num.format(x.n)}</td></tr>`).join("")}</tbody></table></div>` : ""}`;
      $("pjt-d").onchange = () => { st.d = $("pjt-d").value; LS.set("vd-pjt", st); };
      $("pjt-m").onchange = () => { st.m = $("pjt-m").value; LS.set("vd-pjt", st); };
      $("pjt-go").onclick = start;
    }
    function start() {
      if (!st.d) { $("pjt-d").focus(); $("pjt-t").innerHTML = `<p class="callout">आधी जिल्हा निवडा.</p>`; return; }
      $("pjt-t").innerHTML = `<p class="sub">प्रश्नसंच तयार होत आहे…</p>`;
      const need = [get("data/pjt/" + st.d + ".json"), QZ ? QZ : get("data/quiz.json"), PL ? PL : get("data/pjt/_police.json")];
      Promise.all(need).then(([D, q, p]) => { QZ = q; PL = p; QS = build(D); run(D.district); }).catch(() => { $("pjt-t").innerHTML = `<p class="empty">प्रश्नसंच लोड झाला नाही. पुन्हा प्रयत्न करा.</p>`; });
    }
    function run(dn) {
      const M = MODES[st.m], N = QS.length; clearInterval(timer); done = false; ans = QS.map(() => -1);
      let last = "";
      $("pjt-t").innerHTML = `<h3 class="sec">${esc(dn)} जिल्हा: ${esc(M.t)}</h3>
        <div class="mk-row" style="position:sticky;top:var(--navh,0);z-index:2;background:var(--paper);padding:6px 0"><b id="pjt-tm">⏱ ${num.format(M.s / 60)}:00</b><span class="sub" id="pjt-cnt" style="margin:0">0 / ${num.format(N)} सोडवले</span><button class="btn primary" type="button" id="pjt-sub">सबमिट करा</button></div>
        <div class="quiz" id="pjt-q">${QS.map((q, i) => { const hd = q.s !== last ? `<h4 style="margin:12px 0 0;color:var(--accent)">${esc(q.s)}</h4>` : ""; last = q.s;
          return hd + `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`; }).join("")}</div>
        <p class="mk-row"><button class="btn primary" type="button" id="pjt-sub2">सबमिट करा</button></p>`;
      $("pjt-q").onclick = (e) => { if (done) return; const b = e.target.closest(".opt"); if (!b) return; const card = b.closest(".qcard"), i = +card.dataset.i; ans[i] = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", x === b)); $("pjt-cnt").textContent = `${num.format(ans.filter((x) => x >= 0).length)} / ${num.format(N)} सोडवले`; };
      $("pjt-sub").onclick = $("pjt-sub2").onclick = () => submit(dn);
      t0 = RZ.on("pjt", { el: "pjt-q", n: dn + " जिल्हा: " + M.t, h: "policebharti", T: M.s, x: { d: st.d, m: st.m, dn }, qs: QS }, ans).t0; RZ.paint("pjt-q", ans, "pjt-cnt"); const tk = () => { const el = $("pjt-tm"); if (!el) { clearInterval(timer); return; } const s = Math.max(0, M.s - Math.round((Date.now() - t0) / 1000)); el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s <= 0) submit(dn); };
      tk(); timer = setInterval(tk, 1000);
      $("pjt-t").scrollIntoView({ block: "start" });
    }
    function submit(dn) {
      if (done) return; done = true; RZ.end("pjt"); clearInterval(timer);
      const N = QS.length, by = {}, seen = SEEN(); let r = 0, w = 0;
      document.querySelectorAll("#pjt-q .qcard").forEach((card) => { const i = +card.dataset.i, q = QS[i], b = by[q.s] = by[q.s] || { r: 0, n: 0 }; b.n++; seen[hsh(q.q)] = 1;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; x.classList.remove("sel"); if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (ans[i] === q.a) { r++; b.r++; } else { if (ans[i] >= 0) { w++; card.querySelector(`.opt[data-k="${ans[i]}"]`).classList.add("wrong"); } srsWrong(q); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${ans[i] === q.a ? "✔ बरोबर. " : ans[i] < 0 ? "– सोडवला नाही. " : "✘ चूक. "}उत्तर: <b>${esc(q.o[q.a])}</b>${q.e ? "<br>" + kw(q.e) : ""}</p>`); });
      const ks = Object.keys(seen); if (ks.length > 3000) ks.slice(0, ks.length - 3000).forEach((k) => delete seen[k]); LS.set("vd-pjt-seen", seen);
      window.__ansLog && window.__ansLog("pjt", r, w);
      const hist = LS.get("vd-pjt-hist", []); hist.unshift({ t: Date.now(), d: st.d, dn, m: st.m, r, w, n: N }); LS.set("vd-pjt-hist", hist.slice(0, 50));
      const weak = Object.entries(by).filter(([, b]) => b.r / b.n < 0.6).map(([k]) => k);
      $("pjt-q").insertAdjacentHTML("beforebegin", `<div class="mk-big" id="pjt-res"><div><b>${num.format(r)} / ${num.format(N)}</b><span>गुण</span></div><div><b>${num.format(w)}</b><span>चूक</span></div><div><b>${num.format(N - r - w)}</b><span>सोडवले नाहीत</span></div></div>
        <div class="tablebox"><table class="dtable"><thead><tr><th>विभाग</th><th>गुण</th></tr></thead><tbody>${Object.entries(by).map(([k, b]) => `<tr><td>${esc(k)}</td><td>${num.format(b.r)} / ${num.format(b.n)}</td></tr>`).join("")}</tbody></table></div>
        ${weak.length ? `<p class="callout">या विभागांचा आणखी सराव करा: <b>${weak.map(esc).join(", ")}</b>.</p>` : `<p class="callout">छान! सर्व विभागांत 60% पेक्षा जास्त गुण.</p>`}
        <p class="mk-row"><button class="btn" type="button" id="pjt-again">नवीन प्रश्नसंच घ्या</button></p>`);
      document.querySelectorAll("#pjt-sub, #pjt-sub2").forEach((b) => (b.disabled = true));
      $("pjt-again").onclick = () => { shell(); start(); };
      $("pjt-res").scrollIntoView({ block: "center" });
    }
    get("data/pjt/index.json").then((x) => { IDX = x; shell(); }).catch(() => { box.innerHTML = `<p class="empty">माहिती लोड झाली नाही.</p>`; });
    RZ.reg("pjt", (r, go) => RZ.wait(() => IDX && $("pjt-t")).then(() => { document.querySelector('#pb-tabs [data-pbt="jt"]').click(); st.d = r.x.d; st.m = r.x.m; shell(); if (r.v) return; QS = r.qs; go(); run(r.x.dn); }));
  })();
  /*SARAV50>*/
  /* ---------- सराव चाचणी (sarav50): रोज 20 प्रश्न; परीक्षेनुसार 50% चाचणी पहिल्या व तिसऱ्या रविवारी; पूर्ण चाचणी दर महिन्याच्या 1 तारखेला; पोलीस भरतीची (t.wk) संपूर्ण प्रश्नपत्रिका दर रविवारी ---------- */
  (function sarav50() {
    const box = $("sp-box"); if (!box) return;
    const HK = "vd-sp50", HP = "vd-sp50-sel"; let IX = null, DQ = null, CA = null, cur = "", curDate = "", timer = 0, tok = 0;
    const isoD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const fD = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "long", year: "numeric" }), fDS = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
    const nice = (iso, f = fD) => f.format(new Date(iso + "T12:00:00"));
    const shift = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return isoD(d); };
    const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };
    /* रोजची चाचणी: सर्वांसाठी एकच */
    const ROJ = { id: "roj", g: "", n: "आजची 20 प्रश्नांची चाचणी", p: "बुद्धिमत्ता, अंकगणित व चालू घडामोडी", x: [], m: 20, mk: 1, neg: 0, ca: 2, c: 0, S: [["bud", 0, 5], ["ank", 0, 5], ["chalu", 0, 10]] };
    const find = (id) => id === "roj" ? ROJ : IX.T.find((x) => x.id === id);
    /* महिन्याचा पहिला व तिसरा रविवार: 1–7 किंवा 15–21 तारखेचा रविवार */
    const sunday = (iso) => { const d = new Date(iso + "T12:00:00"), k = d.getDate(); return d.getDay() === 0 && (k <= 7 || (k >= 15 && k <= 21)); };
    /* त्या दिवशीची परीक्षेनुसार चाचणी: "full" (1 तारीख, रविवार असला तरी), "half" (पहिला/तिसरा रविवार) किंवा "" */
    const isSun = (iso) => new Date(iso + "T12:00:00").getDay() === 0;
    const kind = (iso, t) => t && t.wk ? (isSun(iso) ? "full" : "") : iso.slice(8) === "01" ? "full" : sunday(iso) ? "half" : "";
    const next = (iso, k, t) => { let d = iso; while (kind(d, t) !== k) d = shift(d, 1); return d; };
    const prevDay = (iso, t) => { let d = shift(iso, -1); while (!kind(d, t)) d = shift(d, -1); return d; };
    const wd = new Intl.DateTimeFormat("mr-IN", { weekday: "long" }), niceW = (iso) => `${wd.format(new Date(iso + "T12:00:00"))}, ${nice(iso)}`;
    /* पूर्ण चाचणी: मूळ परीक्षेइतके प्रश्न व वेळ */
    const fullOf = (t) => { const S = t.S.map(([n, a]) => [n, a, a]), d = t.on - S.reduce((q, x) => q + x[1], 0); if (d) { S[0][1] += d; S[0][2] += d; } return Object.assign({}, t, { full: 1, m: t.om, ca: (t.ca || 0) * 2, S }); };
    const forDay = (t, iso) => t !== ROJ && kind(iso, t) === "full" ? fullOf(t) : t;
    const seqNo = (iso) => (+iso.slice(0, 4) - 2027) * 24 + (+iso.slice(5, 7) - 1) * 2 + (+iso.slice(8) > 7 ? 1 : 0);
    const mark = (x) => num.format(Math.round(x * 100) / 100);
    const MHR = /महाराष्ट्र|मुंबई|पुणे|पुण्या|नागपूर|नाशिक|विदर्भ|मराठवाड|कोकण|जिल्ह|तालुक|मराठी|कोल्हापूर|सातार|सांगली|सोलापूर|अहिल्यानगर|संभाजीनगर/;
    const tbl = (h) => h.replace(/(?:^\|.*\|[ ]*(?:\n|$))+/gm, (m) => `<div class="tw" style="overflow-x:auto"><table>${m.trim().split("\n").map((l, i) => `<tr>${l.trim().slice(1, -1).split("|").map((c) => i ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table></div>`);
    const rich0 = (t) => tbl(esc(String(t))).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.\/-]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${f}" alt="आकृती" loading="lazy">`), rich = (t) => MQ(String(t), rich0);
    const parts = () => { const v = LS.get("vd-parts", []); return Array.isArray(v) ? v : []; };
    const mine = () => { const p = parts(), L = IX.T.filter((t) => t.x.some((k) => p.includes(k))); return L.length ? L : IX.T; };
    const total = (t) => t.S.reduce((s, x) => s + x[2], 0);

    /* चालू घडामोडी: चाचणीच्या तारखेच्या आधीचे 365 दिवस */
    function caPool(t, date) {
      const lo = shift(date, -365), ok = (d) => d > lo && d < date;
      const A = CA.filter((x) => ok(x.d) && !(t.c && x.m)).map((x) => ({ q: x.q, o: x.o, a: x.a, e: x.e }));
      const D = []; ((DQ && DQ.days) || []).forEach((y) => { if (ok(y.date)) y.qs.forEach((q) => { if (q.o && q.o.length === 4 && !(t.c && MHR.test(q.q + q.o.join(" ")))) D.push(q); }); });
      return [A, D];
    }
    function caPick(t, date, n) {
      const [A, D] = caPool(t, date);
      const top = (L, k, d, skip) => L.map((q) => [hash(d + "|" + t.id + "|" + q.q), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]).filter((q) => !skip.has(q.q)).slice(0, k);
      const back = t === ROJ ? [...Array(20).keys()].map((i) => shift(date, -1 - i)) : [prevDay(date, t)]; if (t !== ROJ) back.push(prevDay(back[0], t), prevDay(prevDay(back[0], t), t));   /* आधीच्या चाचण्यांतील प्रश्न टाळणे */
      const nA = Math.min(t.ca || (t.c ? 0 : 1), n), go = (L, k) => { const skip = new Set(); back.forEach((d) => top(L, k, d, new Set()).forEach((q) => skip.add(q.q))); const r = top(L, k, date, skip); return r.length < k ? top(L, k, date, new Set()) : r; };
      let r = go(A, nA); r = r.concat(go(D, n - r.length)); if (r.length < n) r = r.concat(A.filter((q) => !r.includes(q)).slice(0, n - r.length));
      return r.map((q) => [hash("o" + date + q.q), q]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    }
    function load(t, date) {
      const caQ = () => Promise.all([CA || get("data/sarav50/ca.json"), DQ || get("data/dainik_quiz.json").catch(() => null)]);
      if (t === ROJ) {
        const r = ((dayN(new Date(date + "T12:00:00")) % 360) + 360) % 360;
        return Promise.all([get(`data/sarav50/roj/m${Math.floor(r / 30)}.json`), caQ()]).then(([M, [ca, dq]]) => { CA = ca; DQ = dq; const [b, a] = M[r % 30]; return [["bud", b], ["ank", a], ["chalu", caPick(t, date, 10)]].flatMap(([s, L]) => L.map((q) => Object.assign({}, q, { s, ps: "" }))); });
      }
      if (t.wk) {   /* साप्ताहिक संपूर्ण प्रश्नपत्रिका: वर्षभराचे तयार संच; पहिला रविवार 3 जानेवारी 2027 */
        const w = Math.floor((dayN(new Date(date + "T12:00:00")) - dayN(new Date("2027-01-03T12:00:00"))) / 7);
        return Promise.all([get(`data/sarav50/${t.id}/w${((w % t.wk) + t.wk) % t.wk}.json`), caQ()]).then(([X, [ca, dq]]) => {
          CA = ca; DQ = dq;
          return t.S.flatMap(([s, , cnt], i) => (s === "chalu" ? caPick(t, date, cnt) : X.S[i]).map((q) => Object.assign({}, q, { s, ps: q.p === undefined ? "" : X.P[q.p] })));
        });
      }
      if (t.full) {   /* 50% चे तीन संच एकत्र करून प्रत्येक विषयाचे मूळ संख्येइतके वेगळे प्रश्न */
        const m = (+date.slice(0, 4) - 2027) * 12 + +date.slice(5, 7) - 1, at = (i) => (((2 * m + 15 + i) % IX.K) + IX.K) % IX.K;
        return Promise.all([Promise.all([0, 1, 2].map((i) => get(`data/sarav50/${t.id}/s${at(i)}.json`))), caQ()]).then(([Z, [ca, dq]]) => {
          CA = ca; DQ = dq; const QS = [];
          t.S.forEach(([s, , cnt], i) => {
            if (s === "chalu") { caPick(t, date, cnt).forEach((q) => QS.push(Object.assign({}, q, { s, ps: "" }))); return; }
            const seen = new Set(), L = [];
            Z.forEach((x) => x.S[i].forEach((q) => { const ps = q.p === undefined ? "" : x.P[q.p], key = q.q + "|" + q.o.join("|") + "|" + ps; if (!seen.has(key) && L.length < cnt) { seen.add(key); L.push(Object.assign({}, q, { s, ps })); } }));
            QS.push(...L);
          });
          return QS;
        });
      }
      const K = IX.K, n = seqNo(date), k = ((n % K) + K) % K, c = Math.max(0, Math.floor(n / K)), k2 = (k + 1 + 7 * c) % K;
      return Promise.all([get(`data/sarav50/${t.id}/s${k}.json`), c ? get(`data/sarav50/${t.id}/s${k2}.json`) : null, caQ()]).then(([X, Y, [ca, dq]]) => {
        CA = ca; DQ = dq; const QS = [];
        t.S.forEach(([s, , cnt], i) => {
          /* 30 चाचण्यांनंतर विषयांची नवीन जुळणी: एकाआड विषय दुसऱ्या संचातून */
          const src = Y && i % 2 ? Y : X; let L = s === "chalu" ? caPick(t, date, cnt) : src.S[i];
          L.forEach((q) => QS.push(Object.assign({}, q, { s, ps: q.p === undefined ? "" : src.P[q.p] })));
        });
        return QS;
      });
    }

    function chips() {
      const L = mine(), G = []; L.forEach((t) => { let g = G.find((x) => x[0] === t.g); if (!g) G.push((g = [t.g, []])); let e = g[1].find((x) => x[0] === t.n); if (!e) g[1].push((e = [t.n, []])); e[1].push(t); });
      return G.map(([g, E]) => `<h4 class="sp-g">${esc(g)}</h4><div class="sp-l">${E.map(([n, T]) => `<div class="sp-e"><b>${esc(n)}</b><div class="sp-p">${T.map((t) => `<button class="chip" type="button" data-spt="${t.id}">${esc(t.p)} · ${num.format(t.wk || kind(isoD(new Date())) === "full" ? t.on : total(t))} प्रश्न</button>`).join("")}</div></div>`).join("")}</div>`).join("");
    }
    const coming = (today, L) => [...(L.some((t) => !t.wk) ? [["पुढची पूर्ण चाचणी", next(today, "full")], ["पुढची 50% चाचणी", next(today, "half")]] : []), ...(L.some((t) => t.wk) ? [["पोलीस भरतीची पुढची संपूर्ण प्रश्नपत्रिका", next(today, "full", { wk: 1 })]] : [])].sort((a, b) => a[1] < b[1] ? -1 : 1).map(([n, d]) => `${n}: <b>${esc(niceW(d))}</b>.`).join("<br>") + "<br>";
    function list() {
      tok++; clearInterval(timer); cur = "";
      const H = LS.get(HK, []), last = LS.get(HP, ""), lt = IX.T.find((t) => t.id === last), all = mine(), today = isoD(new Date()), pol = all.some((t) => t.wk), oth = all.some((t) => !t.wk), gen = oth && kind(today), sun = pol && isSun(today), dn = H.find((h) => h.t === "roj" && h.date === today);
      box.innerHTML = `<div class="sp-e sp-day"><h3>📅 ${esc(ROJ.n)}</h3><p class="sub">रोज नवीन: बुद्धिमत्ता व अंकगणित 10 प्रश्न आणि मागील 1 वर्षाच्या चालू घडामोडी 10 प्रश्न. वेळ 20 मिनिटे.</p>
          <p class="mk-row"><button class="btn primary" type="button" data-spt="roj">${dn ? `✔ आज सोडवली: ${mark(dn.m)} / ${mark(dn.mm)}` : "▶ आजची चाचणी सोडवा"}</button></p></div>
        <h3 class="sec">🎯 परीक्षेनुसार मोठी चाचणी</h3>
        <p class="sub">${pol ? "<b>पोलीस भरती:</b> दर रविवारी संपूर्ण प्रश्नपत्रिका, मूळ परीक्षेइतके सर्व प्रश्न व पूर्ण वेळ.<br>" : ""}${oth ? `<b>${pol ? "इतर परीक्षा, पूर्ण चाचणी" : "पूर्ण चाचणी"}:</b> दर महिन्याच्या 1 तारखेला, मूळ परीक्षेइतके सर्व प्रश्न व पूर्ण वेळ.<br><b>${pol ? "इतर परीक्षा, 50% चाचणी" : "50% चाचणी"}:</b> दर महिन्याच्या पहिल्या व तिसऱ्या रविवारी, निम्मे प्रश्न व निम्मा वेळ.<br>` : ""}विषयांचे प्रमाण मूळ परीक्षेप्रमाणे. चालू घडामोडी फक्त मागील 1 वर्षातील.</p>
        <p class="callout">${gen || sun ? `${sun ? "<b>आज पोलीस भरतीची संपूर्ण प्रश्नपत्रिका सुरू आहे.</b><br>" : ""}${gen ? `<b>आज ${pol ? "इतर परीक्षांची " : ""}${gen === "full" ? "पूर्ण" : "50%"} चाचणी सुरू आहे.</b><br>` : ""}तुमची परीक्षा निवडा.` : `${coming(today, all)} परीक्षा निवडून विषय व प्रश्नसंख्या आत्ता पाहता येईल.`}</p>
        ${lt && kind(today, lt) && all.includes(lt) ? `<p class="mk-row"><button class="btn primary" type="button" data-spt="${lt.id}">▶ ${esc(lt.n)}: ${esc(lt.p)}</button></p>` : ""}
        ${chips()}
        ${all.length < IX.T.length ? `<p class="sub" style="margin-top:10px">तुम्ही निवडलेल्या विभागांच्या परीक्षा दिसत आहेत. इतर परीक्षांसाठी वर ‘बदला’ दाबून विभाग निवडा.</p>` : ""}
        ${H.length ? `<h3 class="sec">माझे मागील गुण</h3><div class="tablebox"><table class="dtable"><thead><tr><th>दिनांक</th><th>परीक्षा</th><th>गुण</th><th>बरोबर / चूक</th></tr></thead><tbody>${H.slice(0, 15).map((h) => { const t = find(h.t); return t ? `<tr><td>${esc(nice(h.date, fDS))}</td><td>${esc(t.n)}: ${esc(t.p)}${h.f ? " (पूर्ण)" : ""}</td><td><b>${mark(h.m)}</b> / ${mark(h.mm)}</td><td>${num.format(h.r)} / ${num.format(h.w)}</td></tr>` : ""; }).join("")}</tbody></table></div>` : ""}`;
    }
    function open(id, push) {
      const t0 = find(id); if (!t0) { list(); return; }
      const t = t0.wk ? fullOf(t0) : forDay(t0, isoD(new Date())), day = t === ROJ; tok++; clearInterval(timer); cur = id; if (!day) LS.set(HP, id); const today = isoD(new Date()), on = day || kind(today, t0); if (!curDate) curDate = today;
      if (push && location.hash !== "#sarav/" + id) history.replaceState(null, "", "#sarav/" + id);
      const H = LS.get(HK, []), D = day ? [...Array(7).keys()].map((i) => shift(today, -i)) : [today], n = total(t), mm = n * t.mk; if (!D.includes(curDate)) curDate = today;
      const done = () => H.find((h) => h.t === id && h.date === curDate);
      box.innerHTML = `<p><button class="chip" type="button" id="sp-back">← सर्व चाचण्या</button></p>
        <h3 class="sec">${esc(t.n)}<br><span class="sub">${esc(t.p)}${t.wk ? " · संपूर्ण प्रश्नपत्रिका" : t.full ? " · पूर्ण चाचणी" : ""}</span></h3>
        ${on ? "" : `<p class="callout">🔒 ${t.wk ? "पोलीस भरतीची संपूर्ण प्रश्नपत्रिका दर रविवारी सुरू असते." : "परीक्षेनुसार चाचणी ठरलेल्या दिवशीच सुरू असते."}<br>${coming(today, [t])}${t.wk ? "" : `खालील माहिती 50% चाचणीची आहे; पूर्ण चाचणीत ${num.format(t.on)} प्रश्न व ${num.format(t.om)} मिनिटे असतात.`}</p><p class="mk-row"><button class="btn primary" type="button" data-spt="roj">▶ आजची 20 प्रश्नांची चाचणी सोडवा</button></p>`}
        <div class="mk-row" style="flex-wrap:wrap;gap:8px${on ? "" : ";display:none"}"><label>चाचणी <select id="sp-d" class="sp-sel">${D.map((d, i) => `<option value="${d}"${d === curDate ? " selected" : ""}>${i === 0 ? "आजची: " : i === 1 ? "कालची: " : ""}${esc(nice(d))}</option>`).join("")}</select></label><button class="btn primary" type="button" id="sp-go"></button></div>
        <p class="sub" id="sp-done" style="margin:6px 0"></p>
        <div class="mk-big sp-big"><div><b>${num.format(n)}</b><span>प्रश्न</span></div><div><b>${num.format(t.m)}</b><span>मिनिटे</span></div><div><b>${mark(mm)}</b><span>गुण</span></div><div><b>${t.neg ? "–" + mark(t.neg * t.mk) : "नाहीत"}</b><span>ऋण गुण${t.neg ? " (प्रत्येक चुकीला)" : ""}</span></div></div>
        <div class="tablebox"><table class="dtable"><thead><tr><th>विषय</th>${day ? "" : "<th>मूळ परीक्षेत</th>"}<th>या चाचणीत</th></tr></thead><tbody>${t.S.map(([s, a, b]) => `<tr><td>${esc(IX.N[s])}</td>${day ? "" : `<td>${num.format(a)}</td>`}<td><b>${num.format(b)}</b></td></tr>`).join("")}<tr><td><b>एकूण</b></td>${day ? "" : `<td><b>${num.format(t.on)}</b></td>`}<td><b>${num.format(n)}</b></td></tr></tbody></table></div>
        ${t.note ? `<p class="callout">${esc(t.note)}</p>` : ""}
        <p class="sub">${day ? "चालू घडामोडी चाचणीच्या तारखेच्या आधीच्या 1 वर्षातील आहेत. मागील 6 दिवसांच्या चाचण्याही सोडवता येतील." : "विषयांचे प्रमाण मागील 5 वर्षांच्या प्रश्नपत्रिकांच्या अभ्यासावरून (उपलब्ध पेपर) व सध्याच्या परीक्षा पद्धतीनुसार आहे."}</p>`;
      const upd = () => { const h = done(); $("sp-go").textContent = h ? "पुन्हा सोडवा" : "चाचणी सुरू करा"; $("sp-done").innerHTML = h ? `ही चाचणी तुम्ही सोडवली आहे: <b>${mark(h.m)} / ${mark(h.mm)}</b> गुण.` : ""; }; upd();
      $("sp-d").onchange = () => { curDate = $("sp-d").value; upd(); };
      $("sp-back").onclick = () => { history.replaceState(null, "", "#sarav"); list(); top(); };
      $("sp-go").onclick = () => { if (!day && isoD(new Date()) !== today) { open(id); return; } const my = ++tok; $("sp-go").disabled = true; $("sp-done").textContent = "प्रश्नपत्रिका तयार होत आहे…"; load(t, curDate).then((QS) => { if (my === tok) run(t, QS, curDate); }).catch(() => { if (my !== tok) return; $("sp-go").disabled = false; $("sp-done").textContent = "प्रश्नपत्रिका लोड झाली नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा."; }); };
    }
    const top = () => $("sarav").scrollIntoView({ block: "start", behavior: "instant" });
    function run(t, QS, date) {
      const N = QS.length, ans = QS.map(() => -1), M = t.m * 60; let done = false, last = "", lp = "", sure = 0;
      const cnt = {}; QS.forEach((q) => (cnt[q.s] = (cnt[q.s] || 0) + 1));
      box.innerHTML = `<h3 class="sec">${esc(t.n)}: ${esc(t.p)}${t.wk ? " (संपूर्ण प्रश्नपत्रिका)" : t.full ? " (पूर्ण चाचणी)" : ""}</h3><p class="sub">${esc(nice(date))}</p><div id="sp-res"></div>
        <div class="quiz" id="sp-q">${QS.map((q, i) => { let h = ""; if (q.s !== last) { h += `<h4 class="sp-g">${esc(IX.N[q.s])} (प्रश्न ${num.format(i + 1)}${cnt[q.s] > 1 ? "–" + num.format(i + cnt[q.s]) : ""})</h4>`; last = q.s; lp = ""; }
          if (q.ps && q.ps !== lp) h += `<details class="rs-pass" open><summary>📖 माहिती वाचा</summary><div>${rich(q.ps)}</div></details>`; lp = q.ps;
          return h + `<div class="qcard rs-q" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${rich0(o)}</button>`).join("")}</div></div>`; }).join("")}</div>
        <div class="mk-bar" id="sp-bar"><b id="sp-tm"></b><span id="sp-cnt"></span><button class="btn primary" type="button" id="sp-sub">जमा करा</button></div>`;
      top();
      const cn = () => { $("sp-cnt").textContent = `${num.format(ans.filter((x) => x >= 0).length)} / ${num.format(N)} सोडवले`; }; cn();
      $("sp-q").onclick = (e) => { if (done) return; const b = e.target.closest(".opt"); if (!b) return; const card = b.closest(".qcard"), i = +card.dataset.i, k = +b.dataset.k; ans[i] = ans[i] === k ? -1 : k; card.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", +x.dataset.k === ans[i])); sure = 0; $("sp-sub").textContent = "जमा करा"; cn(); };
      const t0 = RZ.on("sp", { el: "sp-q", n: t.n + (t.full ? " (पूर्ण)" : ""), h: "sarav/" + t.id, T: M, x: { id: t.id, f: t.full ? 1 : 0, date }, qs: QS }, ans).t0; RZ.paint("sp-q", ans, "sp-cnt"); const tk = () => { const el = $("sp-tm"); if (!el) { clearInterval(timer); return; } const s = Math.max(0, M - Math.round((Date.now() - t0) / 1000)); el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s <= 0) submit(); };
      clearInterval(timer); tk(); timer = setInterval(tk, 1000);
      $("sp-sub").onclick = () => { if (ans.some((x) => x < 0) && !sure) { sure = 1; $("sp-sub").textContent = "खात्री? पुन्हा दाबा"; return; } submit(); };
      function submit() {
        if (done) return; done = true; RZ.end("sp"); clearInterval(timer); const by = {}; let r = 0, w = 0, nw = 0;
        box.querySelectorAll("#sp-q .qcard").forEach((card) => { const i = +card.dataset.i, q = QS[i], ok = ans[i] === q.a, b = (by[q.s] = by[q.s] || [0, 0, 0]); b[2]++;
          card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; x.classList.remove("sel"); if (+x.dataset.k === q.a) x.classList.add("right"); });
          if (ok) { r++; b[0]++; } else { if (ans[i] >= 0) { w++; b[1]++; if (q.s !== "dec") nw++; card.querySelector(`.opt[data-k="${ans[i]}"]`).classList.add("wrong"); } if (!q.ps && !/\u27e6i:/.test(q.q + q.o.join(""))) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e }); }
          card.insertAdjacentHTML("beforeend", `<div class="exp">${ok ? "✔ बरोबर. " : ans[i] < 0 ? "– सोडवला नाही. " : "✘ चूक. "}उत्तर: <b>${rich0(q.o[q.a])}</b>${q.e ? "<br>" + rich0(q.e) : ""}</div>`); });
        const sec = Math.min(M, Math.round((Date.now() - t0) / 1000)), m = r * t.mk - nw * t.neg * t.mk, mm = N * t.mk;
        window.__ansLog && window.__ansLog("sarav", r, w);
        const H = LS.get(HK, []).filter((h) => !(h.t === t.id && h.date === date)); H.unshift({ t: t.id, f: t.full, date, r, w, n: N, m: Math.round(m * 100) / 100, mm: Math.round(mm * 100) / 100, sec, s: by, at: Date.now() }); LS.set(HK, H.slice(0, 80));
        const weak = Object.entries(by).filter(([, b]) => b[2] >= 2 && b[0] / b[2] < 0.5).map(([k]) => IX.N[k]);
        const msg = `मी शिवदिशा पोर्टलवरील ${t.n} (${t.p}) ${t.full ? "पूर्ण " : ""}सराव चाचणीत ${mark(m)}/${mark(mm)} गुण मिळवले! तुम्हीही सोडवा.` + (PORTAL_URL ? " " + PORTAL_URL + "#sarav/" + t.id : "");
        $("sp-res").innerHTML = `<div class="mk-big"><div><b>${mark(m)} / ${mark(mm)}</b><span>गुण</span></div><div><b>${num.format(r)}</b><span>बरोबर</span></div><div><b>${num.format(w)}</b><span>चूक</span></div><div><b>${num.format(N - r - w)}</b><span>सोडवले नाहीत</span></div><div><b>${num.format(Math.max(1, Math.round(sec / 60)))}</b><span>मिनिटे</span></div></div>
          ${t.neg ? `<p class="sub">${num.format(r)} बरोबर × ${mark(t.mk)} = ${mark(r * t.mk)} गुण; ऋण गुण ${mark(nw * t.neg * t.mk)}.${t.id === "csat" ? " निर्णयक्षमतेच्या प्रश्नांना ऋण गुण नाहीत." : ""}</p>` : ""}
          <div class="tablebox"><table class="dtable"><thead><tr><th>विषय</th><th>बरोबर</th><th>चूक</th><th>एकूण</th></tr></thead><tbody>${t.S.filter(([s]) => by[s]).map(([s]) => `<tr><td>${esc(IX.N[s])}</td><td>${num.format(by[s][0])}</td><td>${num.format(by[s][1])}</td><td>${num.format(by[s][2])}</td></tr>`).join("")}</tbody></table></div>
          ${weak.length ? `<p class="callout">या विषयांचा आणखी सराव करा: <b>${weak.map(esc).join(", ")}</b>.</p>` : `<p class="callout">छान! प्रत्येक विषयात 50% किंवा जास्त उत्तरे बरोबर.</p>`}
          <p class="sub">खाली प्रत्येक प्रश्नाचे उत्तर व स्पष्टीकरण पाहा. चुकलेले प्रश्न ‘चुकलेले प्रश्न’ विभागात उजळणीसाठी जमा झाले आहेत.</p>
          <p class="mk-row"><a class="btn wa" href="${esc(waLink(msg))}" target="_blank" rel="noopener">गुण WhatsApp वर शेअर करा</a><button class="btn" type="button" data-spb>← सर्व चाचण्या</button></p>`;
        $("sp-bar").remove(); box.insertAdjacentHTML("beforeend", `<p class="mk-row"><button class="btn" type="button" data-spb>← सर्व चाचण्या</button></p>`); top();
      }
    }
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-spt]"); if (b) { open(b.dataset.spt, true); top(); return; } if (e.target.closest("[data-spb]")) { history.replaceState(null, "", "#sarav"); list(); top(); } });
    const tab = (v) => { $("sv-tabs").querySelectorAll("[data-sv]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.sv === v)); box.hidden = v !== "ex"; $("sv-topic").hidden = v === "ex"; };
    $("sv-tabs").onclick = (e) => { const b = e.target.closest("[data-sv]"); if (b) tab(b.dataset.sv); };
    const running = () => !!$("sp-bar");
    function go() {
      const [v, sub] = location.hash.slice(1).split("/"); if (v !== "sarav") return;
      if (sub === "ca" || sub === "vishay") { tab("tp"); return; }
      if (running() && (!sub || sub === cur)) { tab("ex"); return; }
      tab("ex"); (IX ? Promise.resolve() : get("data/sarav50/index.json").then((x) => { IX = x; })).then(() => { if (sub && find(sub)) { if (sub !== cur) open(sub); } else list(); }).catch(() => { box.innerHTML = `<p class="empty">चाचण्या लोड झाल्या नाहीत. इंटरनेट तपासून पुन्हा प्रयत्न करा.</p>`; });
    }
    window.addEventListener("hashchange", go); setTimeout(go, 0);
    RZ.reg("sp", (r, go) => RZ.wait(() => IX).then(() => { const t = find(r.x.id); if (!t) return; tok++; clearInterval(timer); cur = r.x.id; curDate = r.x.date; tab("ex"); go(); run(r.x.f ? fullOf(t) : t, r.qs, r.x.date); }));
  })();
  /*<SARAV50*/
  /* ---------- पोलीस भरती: दैनिक 100 प्रश्नांची सराव चाचणी ---------- */
  (function pbDaily() {
    const box = $("pbd-box"); if (!box) return;
    const PBGEN = (function () {
  const fmt = (n) => { if (Number.isInteger(n)) return String(n); const s = (Math.round(n * 1e4) / 1e4).toFixed(4); return s.replace(/\.?0+$/, ""); };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const fr = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
  const LET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const WD = ["रविवार", "सोमवार", "मंगळवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  const MON = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"];
  const NM = ["राम", "सुनील", "अमित", "राहुल", "गणेश", "विजय", "सचिन", "महेश", "किरण", "अजय", "संदीप", "प्रकाश", "नितीन", "योगेश", "दीपक"];
  const NF = ["सीमा", "प्रिया", "अनिता", "सुनीता", "कविता", "माधुरी", "पूजा", "स्नेहा", "रेखा", "वैशाली", "अश्विनी", "मनीषा"];
  function mk(R) {
    const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
    const pk = (a) => a[Math.floor(R() * a.length)];
    const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    // build 4 unique options from answer + candidate distractors
    function opts(ans, cands, unit) {
      unit = unit || ""; const A = String(ans) + unit, out = [A];
      for (const c of shuf(cands)) { const s = String(c) + unit; if (!out.includes(s) && !(typeof c === "number" && (c < 0 || !isFinite(c)))) out.push(s); if (out.length === 4) break; }
      let k = 1; while (out.length < 4) { const v = typeof ans === "number" ? ans + k * (Number.isInteger(ans) ? 1 : 0.5) * (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 3 : String(ans) + "‌" + k; const s = (typeof v === "number" ? fmt(v) : v) + unit; if (!out.includes(s) && !(typeof v === "number" && v < 0)) out.push(s); k++; }
      const o = shuf(out); return { o, a: o.indexOf(A) };
    }
    const near = (x, step) => [x + step, x - step, x + 2 * step, x - 2 * step, x + 3 * step].map((v) => (Number.isInteger(x) && Number.isInteger(step) ? v : +fmt(v)));
    function Q(t, d, q, ans, cands, e, unit) { const r = opts(typeof ans === "number" ? +fmt(ans) : ans, cands, unit); return { q, o: r.o, a: r.a, e, t, d }; }

    /* ---------------- अंकगणित ---------------- */
    const AR = {
      bodmas() { const a = ri(12, 60), b = ri(3, 12), c = ri(3, 12), e = ri(2, 9), d = e * ri(2, 12); const v = a + b * c - d / e;
        return Q("सरळरूप (BODMAS)", 1, `${a} + ${b} × ${c} − ${d} ÷ ${e} = ?`, v, [a + b * c + d / e, (a + b) * c - d / e, a + b * c - d, v + 10, v - 6], `आधी गुणाकार व भागाकार: ${b} × ${c} = ${b * c}, ${d} ÷ ${e} = ${d / e}. मग ${a} + ${b * c} − ${d / e} = ${v}.`); },
      roots() { const p = ri(11, 35), q = ri(3, 12); const v = p + q; return Q("वर्गमूळ व घनमूळ", 1, `√${p * p} + ∛${q * q * q} = ?`, v, [p + q * q, p * p / q, v + 2, v - 3, v + 5].map(Math.round), `√${p * p} = ${p} आणि ∛${q ** 3} = ${q}; म्हणून ${p} + ${q} = ${v}.`); },
      square() { const n = pk([25, 35, 45, 55, 65, 75, 85, 95, 105, 115]); const v = n * n; return Q("वर्ग-घन", 1, `${n}² = ?`, v, [v + 100, v - 100, v + 50, v - 25], `५ ने शेवट होणाऱ्या संख्येचा वर्ग: ${Math.floor(n / 10)} × ${Math.floor(n / 10) + 1} = ${Math.floor(n / 10) * (Math.floor(n / 10) + 1)}, पुढे 25 लिहा → ${v}.`); },
      hcf() { const g = pk([6, 8, 9, 12, 14, 15, 16, 18]), x = ri(2, 9), y = ri(2, 9); if (gcd(x, y) !== 1 || x === y) return AR.hcf(); const A = g * x, B = g * y, L = lcm(A, B);
        if (R() < 0.5) return Q("मसावि-लसावि", 1, `${A} आणि ${B} यांचा मसावि किती?`, g, [g * 2, g / 2, x * y, g + 3, g * 3].filter(Number.isInteger), `${A} = ${g} × ${x}, ${B} = ${g} × ${y}; ${x} व ${y} सहमूळ आहेत, म्हणून मसावि = ${g}.`);
        return Q("मसावि-लसावि", 2, `${A} आणि ${B} यांचा लसावि किती?`, L, [L * 2, L / 2, A * B, L + g, g * x * y * 3].filter(Number.isInteger), `मसावि = ${g}. लसावि = (${A} × ${B}) ÷ ${g} = ${L}.`); },
      hcfprod() { const g = pk([4, 5, 6, 7, 8, 9, 12, 15]), x = ri(2, 7), y = ri(3, 9); if (gcd(x, y) !== 1 || x === y) return AR.hcfprod(); const A = g * x, B = g * y, L = lcm(A, B);
        return Q("मसावि-लसावि", 2, `दोन संख्यांचा मसावि ${g} आणि लसावि ${L} आहे. त्यांपैकी एक संख्या ${A} असेल तर दुसरी संख्या कोणती?`, B, near(B, g), `दोन संख्यांचा गुणाकार = मसावि × लसावि = ${g} × ${L} = ${g * L}. दुसरी संख्या = ${g * L} ÷ ${A} = ${B}.`); },
      frac() { const b = pk([3, 4, 5, 6, 8]), d = pk([3, 4, 5, 6, 9, 10, 12]); if (b === d) return AR.frac(); const a = ri(1, b - 1), c = ri(1, d - 1); const n = a * d + c * b, m = b * d;
        return Q("अपूर्णांक", 1, `${a}/${b} + ${c}/${d} = ?`, fr(n, m), [fr(a + c, b + d), fr(n + d, m), fr(Math.abs(n - b), m), fr(a * c, b * d), fr(n, m + b)], `छेद समान करा: (${a}×${d} + ${c}×${b}) / ${m} = ${n}/${m} = ${fr(n, m)}.`); },
      decimal() { const x = pk([0.25, 0.4, 1.2, 2.5, 0.12, 1.5, 0.08]), y = pk([0.4, 0.25, 1.6, 0.05, 2.4, 0.15]); const v = +(x * y).toFixed(4);
        return Q("दशांश अपूर्णांक", 1, `${x} × ${y} = ?`, v, [v * 10, v / 10, +(v + 0.1).toFixed(4), v * 100].map((z) => +z.toFixed(5)), `दशांश चिन्ह न मानता गुणाकार करा आणि दोन्ही संख्यांतील एकूण दशांश स्थाने मोजून चिन्ह द्या: ${x} × ${y} = ${v}.`); },
      percent() { const p = pk([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75]), y = 20 * ri(5, 60); const v = (p * y) / 100;
        return Q("टक्केवारी", 1, `${y} चे ${p}% किती?`, v, near(v, Math.max(1, Math.round(v / 10))), `${y} × ${p} / 100 = ${fmt(v)}.`); },
      percentOf() { const p = pk([10, 20, 25, 40, 50, 75]), whole = 20 * ri(3, 40), part = (whole * p) / 100;
        return Q("टक्केवारी", 1, `${part} ही संख्या ${whole} च्या किती टक्के आहे?`, p, [p + 5, p - 5, p * 2, p + 10, p / 2].filter((z) => z > 0), `(${part} / ${whole}) × 100 = ${p}%.`, "%"); },
      succ() { const a = pk([10, 20, 25, 30]), b = pk([10, 20, 25, 30]); const net = a - b - (a * b) / 100; if (net === 0) return AR.succ(); const word = net >= 0 ? "वाढ" : "घट";
        const ans = `${fmt(Math.abs(net))}% ${word}`; const c = [`${fmt(Math.abs(a - b))}% ${a >= b ? "वाढ" : "घट"}`, `${fmt(Math.abs(net))}% ${net >= 0 ? "घट" : "वाढ"}`, `${fmt((a * b) / 100)}% वाढ`, "बदल नाही", `${fmt(Math.abs(net) + 2)}% ${word}`];
        return Q("टक्केवारी: क्रमिक बदल", 2, `एका वस्तूची किंमत आधी ${a}% वाढवली आणि नंतर ${b}% कमी केली. तर मूळ किमतीत एकूण किती टक्के बदल झाला?`, ans, c, `एकूण बदल = a − b − (a×b)/100 = ${a} − ${b} − ${(a * b) / 100} = ${fmt(net)}% म्हणजे ${ans}.`); },
      pl() { const cp = 50 * ri(4, 40), p = pk([10, 12, 15, 20, 25, 30]); const loss = R() < 0.35; const sp = cp + ((loss ? -1 : 1) * cp * p) / 100; const w = loss ? "तोटा" : "नफा";
        return Q("नफा-तोटा", 1, `एका वस्तूची खरेदी किंमत ₹${cp} असून ती ₹${fmt(sp)} ला विकली. तर शेकडा ${w} किती?`, p, [p + 5, p - 2, p + 10, Math.round((Math.abs(sp - cp) / sp) * 100)].filter((z) => z > 0 && z !== p), `${w} = ₹${fmt(Math.abs(sp - cp))}. शेकडा ${w} = (${fmt(Math.abs(sp - cp))} / ${cp}) × 100 = ${p}%.`, "%"); },
      plSP() { const sp = 60 * ri(3, 30), p = pk([20, 25, 50]); const cp = (sp * 100) / (100 + p);
        if (!Number.isInteger(cp)) return AR.plSP();
        return Q("नफा-तोटा", 2, `एक वस्तू ₹${sp} ला विकल्याने ${p}% नफा होतो. तर त्या वस्तूची खरेदी किंमत किती?`, cp, [sp - (sp * p) / 100, cp + 20, cp - 20, (sp * 100) / (100 - p)].map((z) => Math.round(z)), `खरेदी किंमत = विक्री किंमत × 100 / (100 + नफा%) = ${sp} × 100 / ${100 + p} = ₹${cp}.`, ""); },
      discount() { const m = 100 * ri(4, 40), a = pk([10, 15, 20, 25]), b = pk([5, 10]); const sp = (m * (100 - a) * (100 - b)) / 10000;
        return Q("सूट (डिस्काउंट)", 2, `छापील किंमत ₹${m} असलेल्या वस्तूवर ${a}% व त्यानंतर ${b}% अशा दोन सवलती दिल्या. तर ग्राहकाला ती वस्तू किती रुपयांना मिळेल?`, sp, [(m * (100 - a - b)) / 100, sp + 20, sp - 15, (m * (100 - a)) / 100].map((z) => +fmt(z)), `₹${m} वर ${a}% सूट → ₹${fmt((m * (100 - a)) / 100)}; त्यावर ${b}% सूट → ₹${fmt(sp)}.`); },
      si() { const P = 500 * ri(2, 20), r = pk([4, 5, 6, 8, 10, 12]), t = ri(2, 6); const I = (P * r * t) / 100;
        return Q("सरळव्याज", 1, `₹${P} रकमेचे द.सा.द.शे. ${r} दराने ${t} वर्षांचे सरळव्याज किती?`, I, [I + P / 10, I - (P * r) / 100, (P * r * (t + 1)) / 100, P + I].map((z) => Math.round(z)), `सरळव्याज = P × R × N / 100 = ${P} × ${r} × ${t} / 100 = ₹${I}.`); },
      siRate() { const P = 1000 * ri(1, 10), r = pk([5, 8, 10, 12]), t = ri(2, 5); const I = (P * r * t) / 100;
        return Q("सरळव्याज", 2, `₹${P} रकमेवर ${t} वर्षांत ₹${I} सरळव्याज मिळाले. तर व्याजाचा दर द.सा.द.शे. किती?`, r, [r + 2, r - 2, r + 1, r * 2].filter((z) => z > 0), `दर = (I × 100) / (P × N) = (${I} × 100) / (${P} × ${t}) = ${r}%.`, "%"); },
      ci() { const P = 1000 * ri(1, 10), r = pk([5, 10, 20]); const A = P * (1 + r / 100) ** 2, CI = +(A - P).toFixed(2);
        return Q("चक्रवाढ व्याज", 2, `₹${P} रकमेचे द.सा.द.शे. ${r} दराने 2 वर्षांचे चक्रवाढ व्याज किती?`, CI, [(P * r * 2) / 100, CI + (P * r) / 100, +(A).toFixed(2), CI - 10].map((z) => +fmt(z)), `रास = ${P} × (1 + ${r}/100)² = ₹${fmt(A)}. चक्रवाढ व्याज = ${fmt(A)} − ${P} = ₹${fmt(CI)}.`); },
      cisi() { const r = pk([5, 10, 20]), P = 100 * ri(10, 80); const d = (P * r * r) / 10000;
        return Q("चक्रवाढ व्याज", 3, `एका रकमेचे द.सा.द.शे. ${r} दराने 2 वर्षांचे चक्रवाढ व्याज व सरळव्याज यांतील फरक ₹${fmt(d)} आहे. तर ती रक्कम किती?`, P, [P * 2, P / 2, P + 500, P - 200].map((z) => Math.round(z)), `2 वर्षांसाठी फरक = P × (R/100)². म्हणून P = ${fmt(d)} × (100/${r})² = ₹${P}.`); },
      ratio() { const a = ri(2, 7), b = ri(2, 9); if (gcd(a, b) !== 1 || a === b) return AR.ratio(); const k = ri(20, 200), S = (a + b) * k;
        return Q("गुणोत्तर-प्रमाण", 1, `₹${S} ही रक्कम ${NM[ri(0, 4)]} व ${NM[ri(5, 9)]} यांच्यात ${a} : ${b} या प्रमाणात वाटली. तर दुसऱ्याचा वाटा किती?`, b * k, [a * k, (b + 1) * k, (b - 1) * k, S / 2].map(Math.round), `एकूण भाग = ${a} + ${b} = ${a + b}. एक भाग = ${S} ÷ ${a + b} = ${k}. दुसऱ्याचा वाटा = ${b} × ${k} = ₹${b * k}.`); },
      partner() { const x = 1000 * ri(2, 9), y = 1000 * ri(2, 9), ty = pk([4, 6, 8, 9]); const ax = x * 12, ay = y * ty, g = gcd(ax, ay), P = ((ax + ay) / g) * 100 * ri(1, 5); const sx = (P * ax) / (ax + ay);
        return Q("भागीदारी", 3, `${NM[0]} ने ₹${x} गुंतवून वर्षाच्या सुरुवातीला व्यवसाय सुरू केला. ${12 - ty} महिन्यांनंतर ${NM[1]} ₹${y} घेऊन भागीदार झाला. वर्षअखेरीस ₹${P} नफा झाला. तर ${NM[0]} चा वाटा किती?`, sx, [(P * x) / (x + y), P - sx, sx + 500, P / 2].map((z) => Math.round(z)), `गुंतवणूक × महिने: ${NM[0]} = ${x} × 12 = ${ax}, ${NM[1]} = ${y} × ${ty} = ${ay}. वाटा = ${P} × ${ax} / ${ax + ay} = ₹${fmt(sx)}.`); },
      avg() { const n = ri(5, 9), s = ri(10, 60); const arr = Array.from({ length: n }, (_, i) => s + 2 * i); const v = arr.reduce((a, b) => a + b, 0) / n;
        return Q("सरासरी", 1, `${arr.join(", ")} या संख्यांची सरासरी किती?`, v, near(v, 2), `समान फरकाच्या संख्यांची सरासरी = (पहिली + शेवटची) / 2 = (${arr[0]} + ${arr[n - 1]}) / 2 = ${fmt(v)}.`); },
      avgNew() { const n = ri(10, 30), a = ri(25, 38), w = ri(1, 3) * pk([1, 2]); const nw = a + w * (n + 1);
        return Q("सरासरी", 3, `${n} कर्मचाऱ्यांच्या वयाची सरासरी ${a} वर्षे आहे. त्यात व्यवस्थापकाचे वय मिळवल्यास सरासरी ${w} ने वाढते. तर व्यवस्थापकाचे वय किती?`, nw, [a + w * n, a + w, nw + w, nw - n].filter((z) => z > 0), `नवी सरासरी ${a + w}; एकूण वय = ${n + 1} × ${a + w} = ${(n + 1) * (a + w)}. जुने एकूण = ${n} × ${a} = ${n * a}. व्यवस्थापकाचे वय = ${(n + 1) * (a + w) - n * a} वर्षे.`); },
      age() { const s = ri(6, 15), k = pk([3, 4, 5]), y = ri(3, 8); const f = k * s; const m = (f + y) / (s + y);
        if (!Number.isInteger(m) || m < 2) { return Q("वय", 2, `वडिलांचे आजचे वय मुलाच्या वयाच्या ${k} पट आहे. दोघांच्या वयांची बेरीज ${f + s} वर्षे आहे. तर मुलाचे वय किती?`, s, [s + 2, s - 2, s + 5, f].filter((z) => z > 0), `मुलाचे वय x मानल्यास x + ${k}x = ${f + s} → ${k + 1}x = ${f + s} → x = ${s} वर्षे.`); }
        return Q("वय", 3, `वडिलांचे आजचे वय मुलाच्या वयाच्या ${k} पट आहे. ${y} वर्षांनंतर ते मुलाच्या वयाच्या ${m} पट होईल. तर मुलाचे आजचे वय किती?`, s, [s + 2, s - 2, s + 4, s + y].filter((z) => z > 0), `मुलाचे वय x: ${k}x + ${y} = ${m}(x + ${y}) → ${k - m}x = ${m * y - y} → x = ${s} वर्षे.`); },
      work() { const pairs = [[10, 15, 6], [12, 24, 8], [20, 30, 12], [6, 12, 4], [18, 36, 12], [12, 6, 4], [15, 10, 6], [30, 60, 20], [10, 40, 8], [24, 12, 8]]; const [x, y, t] = pk(pairs);
        return Q("काळ-काम", 2, `एक काम A एकटा ${x} दिवसांत आणि B एकटा ${y} दिवसांत पूर्ण करतो. दोघांनी मिळून काम केल्यास ते किती दिवसांत पूर्ण होईल?`, t, [(x + y) / 2, t + 2, t - 1, x + y - t].filter((z) => z > 0), `एका दिवसाचे काम: 1/${x} + 1/${y} = 1/${t}. म्हणून ${t} दिवस.`, " दिवस"); },
      pipe() { const pairs = [[10, 15, 30], [12, 20, 30], [6, 8, 24], [4, 6, 12], [20, 30, 60], [8, 12, 24]]; const [x, y, t] = pk(pairs);
        return Q("नळ व टाकी", 3, `एक नळ रिकामी टाकी ${x} तासांत भरतो, तर दुसरा नळ भरलेली टाकी ${y} तासांत रिकामी करतो. दोन्ही नळ एकाच वेळी उघडल्यास रिकामी टाकी किती तासांत भरेल?`, t, [t / 2, x + y, t + 6, Math.round((x * y) / (x + y))].map((z) => +fmt(z)), `एका तासात भरणारा भाग = 1/${x} − 1/${y} = 1/${t}. म्हणून ${t} तास.`, " तास"); },
      speed() { const v = pk([36, 45, 54, 60, 72, 90]), t = pk([2, 3, 4, 5]); const d = v * t;
        return Q("वेग-अंतर-वेळ", 1, `एक बस ताशी ${v} किमी वेगाने ${t} तास धावली. तर तिने किती अंतर कापले?`, d, near(d, v / 3).map(Math.round), `अंतर = वेग × वेळ = ${v} × ${t} = ${d} किमी.`, " किमी"); },
      train() { const v = pk([36, 54, 72, 90, 108]), t = pk([6, 8, 9, 10, 12, 15]); const ms = (v * 5) / 18, L = ms * t;
        return Q("आगगाडी", 2, `ताशी ${v} किमी वेगाने धावणारी आगगाडी एका खांबाला ${t} सेकंदांत ओलांडते. तर आगगाडीची लांबी किती?`, L, [v * t, L + 20, L - 30, ms * (t + 2)].map(Math.round), `${v} किमी/तास = ${v} × 5/18 = ${fmt(ms)} मी/से. लांबी = ${fmt(ms)} × ${t} = ${fmt(L)} मीटर.`, " मीटर"); },
      avgSpeed() { const [a, b] = pk([[40, 60], [30, 60], [20, 30], [60, 90], [36, 45], [40, 120]]); const v = (2 * a * b) / (a + b);
        return Q("सरासरी वेग", 3, `एक व्यक्ती A ते B ताशी ${a} किमी वेगाने गेली आणि त्याच मार्गाने ताशी ${b} किमी वेगाने परत आली. तर संपूर्ण प्रवासाचा सरासरी वेग किती?`, v, [(a + b) / 2, v + 2, v - 4, b - a].map((z) => +fmt(z)), `समान अंतरासाठी सरासरी वेग = 2ab/(a+b) = 2 × ${a} × ${b} / ${a + b} = ${fmt(v)} किमी/तास.`, " किमी/तास"); },
      boat() { const b = ri(8, 20), s = ri(2, 6); const dn = b + s, up = b - s;
        return Q("प्रवाहाच्या दिशेने वेग", 2, `एका नावेचा प्रवाहाच्या दिशेने वेग ताशी ${dn} किमी व प्रवाहाच्या विरुद्ध दिशेने वेग ताशी ${up} किमी आहे. तर प्रवाहाचा वेग किती?`, s, [b, s * 2, s + 1, dn - up].filter((z) => z > 0), `प्रवाहाचा वेग = (${dn} − ${up}) / 2 = ${s} किमी/तास. (स्थिर पाण्यातील वेग = ${b}.)`, " किमी/तास"); },
      rect() { const l = ri(8, 40), w = ri(5, l - 1); const A = l * w, P = 2 * (l + w);
        if (R() < 0.5) return Q("क्षेत्रफळ-परिमिती", 1, `एका आयताची लांबी ${l} मी व रुंदी ${w} मी आहे. तर त्याचे क्षेत्रफळ किती?`, A, [P, A + l, A - w, l + w].filter((z) => z !== A), `क्षेत्रफळ = लांबी × रुंदी = ${l} × ${w} = ${A} चौ.मी.`, " चौ.मी.");
        return Q("क्षेत्रफळ-परिमिती", 1, `एका आयताची लांबी ${l} सेमी व रुंदी ${w} सेमी आहे. तर त्याची परिमिती किती?`, P, [A, l + w, P + 4, 4 * l].filter((z) => z !== P), `परिमिती = 2 × (लांबी + रुंदी) = 2 × (${l} + ${w}) = ${P} सेमी.`, " सेमी"); },
      squareP() { const s = ri(6, 30); return Q("क्षेत्रफळ-परिमिती", 2, `एका चौरसाची परिमिती ${4 * s} सेमी आहे. तर त्याचे क्षेत्रफळ किती?`, s * s, [4 * s, 2 * s * s, s * s + s, (s + 1) * (s + 1)], `बाजू = ${4 * s} ÷ 4 = ${s} सेमी. क्षेत्रफळ = ${s}² = ${s * s} चौ.सेमी.`, " चौ.सेमी"); },
      circle() { const r = pk([7, 14, 21, 28, 35]); const A = (22 / 7) * r * r, C = 2 * (22 / 7) * r;
        if (R() < 0.5) return Q("वर्तुळ", 2, `त्रिज्या ${r} सेमी असलेल्या वर्तुळाचे क्षेत्रफळ किती? (π = 22/7)`, A, [C, A / 2, A + 22, 2 * A].map(Math.round), `क्षेत्रफळ = πr² = 22/7 × ${r} × ${r} = ${fmt(A)} चौ.सेमी.`, " चौ.सेमी");
        return Q("वर्तुळ", 1, `त्रिज्या ${r} सेमी असलेल्या वर्तुळाचा परीघ किती? (π = 22/7)`, C, [A, C / 2, C + 22, C * 2].map(Math.round), `परीघ = 2πr = 2 × 22/7 × ${r} = ${fmt(C)} सेमी.`, " सेमी"); },
      consec() { const n = pk([4, 5]), st = 2 * ri(5, 40); const arr = Array.from({ length: n }, (_, i) => st + 2 * i), S = arr.reduce((a, b) => a + b, 0);
        return Q("संख्याज्ञान", 2, `${n} क्रमवार सम संख्यांची बेरीज ${S} आहे. तर त्यांपैकी सर्वांत मोठी संख्या कोणती?`, arr[n - 1], [arr[0], arr[n - 1] + 2, arr[n - 2], S / n].map(Math.round), `मधली (सरासरी) संख्या = ${S} ÷ ${n} = ${fmt(S / n)}. संख्या: ${arr.join(", ")}. सर्वांत मोठी = ${arr[n - 1]}.`); },
      unit() { const v = pk([18, 36, 54, 72, 90, 108, 126]); return Q("एकक रूपांतर", 1, `ताशी ${v} किमी वेग म्हणजे दर सेकंदाला किती मीटर?`, (v * 5) / 18, [(v * 18) / 5, (v * 5) / 18 + 5, v / 3, (v * 5) / 18 - 2].map((z) => +fmt(z)), `किमी/तास → मी/से साठी 5/18 ने गुणा: ${v} × 5/18 = ${fmt((v * 5) / 18)} मी/से.`, " मी/से"); },
      clock() { const h = ri(1, 11), m = pk([0, 10, 15, 20, 30, 40, 45, 50]); let ang = Math.abs(30 * h - 5.5 * m); if (ang > 180) ang = 360 - ang;
        return Q("घड्याळ", 2, `घड्याळात ${h} वाजून ${m} मिनिटे झाली असताना तास काटा व मिनिट काटा यांतील लहान कोन किती अंशांचा असेल?`, ang, [ang + 5, Math.abs(ang - 10), 360 - ang, ang + 30].map((z) => +fmt(z)), `कोन = |30 × तास − 5.5 × मिनिटे| = |${30 * h} − ${fmt(5.5 * m)}| = ${fmt(Math.abs(30 * h - 5.5 * m))}°${Math.abs(30 * h - 5.5 * m) > 180 ? `; 180° पेक्षा जास्त असल्याने 360 − तो = ${fmt(ang)}°` : ""}.`, "°"); },
      mixture() { const a = ri(2, 7), b = ri(1, 5); if (gcd(a, b) !== 1) return AR.mixture(); const k = ri(3, 10), T = (a + b) * k, add = ri(2, 10);
        return Q("मिश्रण", 2, `${T} लिटर मिश्रणात दूध व पाणी यांचे प्रमाण ${a} : ${b} आहे. त्यात ${add} लिटर पाणी मिसळले. तर आता पाणी किती लिटर आहे?`, b * k + add, [b * k, a * k, b * k + add + 2, a * k + add], `सुरुवातीचे पाणी = ${T} × ${b}/${a + b} = ${b * k} लिटर. आता ${b * k} + ${add} = ${b * k + add} लिटर.`, " लिटर"); },
    };
    /* ---------------- बुद्धिमत्ता ---------------- */
    const RS = {
      series() { const t = ri(0, 5), a = ri(2, 15), d = ri(2, 9); let s, nx, why;
        if (t === 0) { s = [0, 1, 2, 3, 4].map((i) => a + i * d); nx = a + 5 * d; why = `प्रत्येक पद ${d} ने वाढते.`; }
        else if (t === 1) { s = [0, 1, 2, 3, 4].map((i) => a + d * (i * (i + 1)) / 2); nx = s[4] + 5 * d; why = `फरक ${d}, ${2 * d}, ${3 * d}, ${4 * d} असा वाढतो; पुढील फरक ${5 * d}.`; }
        else if (t === 2) { const m = pk([2, 3]); s = [a]; for (let i = 1; i < 5; i++) s.push(s[i - 1] * m + 1); nx = s[4] * m + 1; why = `प्रत्येक पद = मागील × ${m} + 1.`; }
        else if (t === 3) { const st = ri(2, 9); s = [0, 1, 2, 3, 4].map((i) => (st + i) ** 2 + 1); nx = (st + 5) ** 2 + 1; why = `पदे = n² + 1 (n = ${st}, ${st + 1}, …).`; }
        else if (t === 4) { s = [a]; for (let i = 1; i < 5; i++) s.push(i % 2 ? s[i - 1] * 2 : s[i - 1] - d); nx = s[4] * 2; why = `एकाआड ×2 आणि −${d} अशी क्रिया होते.`; }
        else { const st = ri(2, 6); s = [0, 1, 2, 3, 4].map((i) => (st + i) ** 3); nx = (st + 5) ** 3; why = `पदे क्रमवार संख्यांचे घन आहेत.`; }
        return Q("संख्या मालिका", t < 2 ? 1 : t < 5 ? 2 : 2, `मालिका पूर्ण करा: ${s.join(", ")}, ?`, nx, [nx + d, nx - d, nx + 2, nx - 1, nx + 2 * d], why); },
      missing() { const a = ri(3, 12), d = ri(3, 8); const s = [0, 1, 2, 3, 4, 5].map((i) => a + d * i + (i % 2 ? 1 : 0)); const k = ri(1, 4), v = s[k]; const show = s.map((x, i) => (i === k ? "?" : x));
        return Q("संख्या मालिका", 2, `प्रश्नचिन्हाच्या जागी योग्य संख्या निवडा: ${show.join(", ")}`, v, [v + 1, v - 1, v + d, v - 2], `लगतच्या पदांतील फरक एकाआड ${d + 1} आणि ${d - 1} असा आहे: ${s.join(", ")}.`); },
      letters() { const st = ri(0, 6), d = ri(2, 4); const s = [0, 1, 2, 3].map((i) => LET[st + i * d]); const nx = LET[st + 4 * d];
        return Q("अक्षर मालिका", 1, `मालिका पूर्ण करा: ${s.join(", ")}, ?`, nx, [LET[st + 4 * d + 1], LET[st + 4 * d - 1], LET[st + 3 * d + 1], LET[(st + 5 * d) % 26]], `प्रत्येक अक्षर ${d} स्थानांनी पुढे जाते (मध्ये ${d - 1} अक्षरे सोडली).`); },
      pairs() { const st = ri(0, 10), d = ri(2, 3); const mkp = (i) => LET[st + i * d] + LET[st + i * d + 1]; const s = [0, 1, 2].map(mkp), nx = mkp(3);
        return Q("अक्षर मालिका", 2, `मालिका पूर्ण करा: ${s.join(", ")}, ?`, nx, [LET[st + 3 * d] + LET[st + 3 * d + 2], LET[st + 3 * d + 1] + LET[st + 3 * d + 2], LET[st + 3 * d - 1] + LET[st + 3 * d], LET[st + 3 * d + 1] + LET[st + 3 * d]], `प्रत्येक जोडीतील पहिले अक्षर ${d} स्थानांनी पुढे जाते आणि दुसरे अक्षर पहिल्याच्या लगेच पुढचे असते.`); },
      code() { const W = ["TABLE", "CHAIR", "MOUSE", "LIGHT", "PAPER", "WATER", "HOUSE", "PLANT", "STONE", "BRAIN", "TRAIN", "CLOUD", "RIVER", "SMILE"]; const w1 = pk(W); let w2 = pk(W); while (w2 === w1) w2 = pk(W); const k = pk([1, 2, 3, -1]);
        const enc = (w) => w.split("").map((c) => LET[(LET.indexOf(c) + k + 26) % 26]).join(""); const ans = enc(w2); const alt = (kk) => w2.split("").map((c) => LET[(LET.indexOf(c) + kk + 26) % 26]).join("");
        return Q("सांकेतिक भाषा", 1, `एका सांकेतिक भाषेत ${w1} हा शब्द ${enc(w1)} असा लिहितात. तर त्याच भाषेत ${w2} हा शब्द कसा लिहाल?`, ans, [alt(k + 1), alt(k === 1 ? k + 2 : k - 1), ans.split("").reverse().join(""), alt(-k)], `प्रत्येक अक्षर वर्णमालेत ${Math.abs(k)} स्थान ${k > 0 ? "पुढे" : "मागे"} नेले आहे: ${w2} → ${ans}.`); },
      codeRev() { const W = ["NUMBER", "PENCIL", "GARDEN", "MARKET", "SCHOOL", "FRIEND", "SILVER", "BOTTLE", "WINDOW", "CAMERA"]; const w1 = pk(W); let w2 = pk(W); while (w2 === w1) w2 = pk(W); const r = (w) => w.split("").reverse().join("");
        const ans = r(w2); return Q("सांकेतिक भाषा", 1, `जर ${w1} हा शब्द ${r(w1)} असा लिहिला, तर ${w2} हा शब्द कसा लिहाल?`, ans, [ans.slice(1) + ans[0], w2.slice(3) + w2.slice(0, 3), r(w2.slice(0, 3)) + r(w2.slice(3)), ans[ans.length - 1] + ans.slice(0, -1)], `शब्द उलट्या क्रमाने लिहिला आहे: ${w2} → ${ans}.`); },
      wordVal() { const W = ["BAD", "CAB", "FACE", "BEAD", "DEAF", "CAGE", "HEAD", "BADGE", "FEED", "HIDE"]; const w = pk(W); const v = w.split("").reduce((s, c) => s + LET.indexOf(c) + 1, 0);
        return Q("अक्षर-अंक संकेत", 2, `जर A = 1, B = 2, C = 3 … असे असेल, तर ${w} या शब्दातील अक्षरांच्या किमतींची बेरीज किती?`, v, near(v, 1), `${w.split("").map((c) => `${c} = ${LET.indexOf(c) + 1}`).join(", ")}; बेरीज = ${v}.`); },
      direction() { const [a, b, c] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]); const n = pk(NM); const D1 = pk(["उत्तरेकडे", "दक्षिणेकडे"]), D2 = pk(["पूर्वेकडे", "पश्चिमेकडे"]);
        return Q("दिशा व अंतर", 2, `${n} आपल्या घरापासून ${a} किमी ${D1} गेला, नंतर ${D2} वळून ${b} किमी गेला. तर तो घरापासून सरळ रेषेत किती अंतरावर आहे?`, c, [a + b, b - a, c + 1, c + 2], `काटकोन त्रिकोण: अंतर = √(${a}² + ${b}²) = √${a * a + b * b} = ${c} किमी.`, " किमी"); },
      dirFace() { const D = ["उत्तर", "पूर्व", "दक्षिण", "पश्चिम"]; const s = ri(0, 3); const turns = [pk([1, -1]), pk([1, -1]), pk([1, 2, -1])]; let d = s; const w = turns.map((t) => { d = (d + t + 4) % 4; return t === 1 ? "उजवीकडे" : t === -1 ? "डावीकडे" : "मागे"; });
        return Q("दिशा", 1, `एक व्यक्ती ${D[s]} दिशेकडे तोंड करून उभी आहे. ती आधी ${w[0]}, नंतर ${w[1]} आणि नंतर ${w[2]} वळली. तर आता तिचे तोंड कोणत्या दिशेला आहे?`, D[d], D.filter((x) => x !== D[d]), `उजवीकडे = 90° घड्याळाच्या दिशेने, डावीकडे = 90° उलट, मागे = 180°. अंतिम दिशा: ${D[d]}.`); },
      rank() { const l = ri(8, 30), r = ri(8, 30); const T = l + r - 1;
        return Q("रांगेतील क्रमांक", 1, `एका रांगेत ${pk(NM)} चा क्रमांक डावीकडून ${l} वा आणि उजवीकडून ${r} वा आहे. तर रांगेत एकूण किती व्यक्ती आहेत?`, T, [T + 1, T - 1, T + 2, l + r + 1], `एकूण = डावीकडून क्रमांक + उजवीकडून क्रमांक − 1 = ${l} + ${r} − 1 = ${T}.`); },
      rankMid() { const T = ri(30, 60), l = ri(5, 20); const r = T - l + 1;
        return Q("रांगेतील क्रमांक", 2, `${T} विद्यार्थ्यांच्या रांगेत ${pk(NF)} चा क्रमांक सुरुवातीपासून ${l} वा आहे. तर शेवटून तिचा क्रमांक कितवा?`, r, [r + 1, r - 1, T - l, r + 2], `शेवटून क्रमांक = एकूण − पुढून क्रमांक + 1 = ${T} − ${l} + 1 = ${r}.`); },
      calendar() { const dw = ri(0, 6), n = ri(15, 120); const ans = WD[(dw + n) % 7];
        return Q("दिनदर्शिका", 2, `आज ${WD[dw]} आहे. तर आजपासून ${n} दिवसांनी कोणता वार असेल?`, ans, WD.filter((x) => x !== ans), `${n} ÷ 7 ची बाकी = ${n % 7}. ${WD[dw]} पासून ${n % 7} दिवस पुढे = ${ans}.`); },
      dateDay() { const y = ri(2027, 2030), mo = ri(0, 11), d = ri(1, 28); const dt = new Date(Date.UTC(y, mo, d)); const add = pk([7, 14, 21, 28]) + ri(1, 6); const d2 = new Date(dt.getTime() + add * 864e5); const ans = WD[d2.getUTCDay()];
        return Q("दिनदर्शिका", 2, `${d} ${MON[mo]} ${y} रोजी ${WD[dt.getUTCDay()]} असेल, तर त्यानंतर ${add} दिवसांनी कोणता वार येईल?`, ans, WD.filter((x) => x !== ans), `${add} ÷ 7 ची बाकी ${add % 7}; ${WD[dt.getUTCDay()]} + ${add % 7} दिवस = ${ans}.`); },
      mirror() { const h = ri(1, 11), m = pk([10, 15, 20, 25, 35, 40, 45, 50]); let t = 11 * 60 + 60 - (h * 60 + m); if (t <= 0) t += 720; const H = Math.floor(t / 60) || 12, M = t % 60; const f = (a, b) => `${a}:${String(b).padStart(2, "0")}`;
        return Q("घड्याळ: आरशातील प्रतिमा", 2, `घड्याळात ${f(h, m)} वाजले आहेत. आरशात पाहिल्यास घड्याळ किती वाजलेले दाखवेल?`, f(H, M), [f(H, (M + 5) % 60), f((H % 12) + 1, M), f(12 - h || 12, m), f(H, 60 - M === 60 ? 0 : 60 - M)], `आरशातील वेळ = 11:60 − दिलेली वेळ = 11:60 − ${f(h, m)} = ${f(H, M)}.`); },
      oddNum() { const t = ri(0, 2); let g, odd, why;
        if (t === 0) { const st = ri(4, 12); g = [0, 1, 2].map((i) => (st + i * 2) ** 2); odd = g[1] + 2; why = "इतर सर्व पूर्ण वर्ग संख्या आहेत."; }
        else if (t === 1) { const P = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73]; const s = ri(0, P.length - 4); g = P.slice(s, s + 3); odd = pk([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 87, 91]); why = "इतर सर्व मूळ संख्या आहेत; ही संख्या मूळ नाही."; }
        else { const k = ri(6, 9); g = [ri(2, 5), ri(6, 9), ri(10, 13)].map((x) => x * k); odd = g[2] + ri(1, k - 1); why = `इतर सर्व संख्यांना ${k} ने निःशेष भाग जातो.`; }
        const o = shuf(g.concat(odd)); return Q("विसंगत घटक", t === 1 ? 2 : 1, `विसंगत संख्या ओळखा: ${o.join(", ")}`, odd, g, why); },
      oddWord() { const C = [["आंबा", "पेरू", "चिकू", "डाळिंब", "केळी"], ["मंगळ", "गुरू", "शुक्र", "शनि", "बुध"], ["लोखंड", "तांबे", "जस्त", "ॲल्युमिनियम", "चांदी"], ["गोदावरी", "कृष्णा", "भीमा", "तापी", "वैनगंगा"], ["सिंहगड", "रायगड", "प्रतापगड", "तोरणा", "राजगड"], ["हॉकी", "फुटबॉल", "क्रिकेट", "कबड्डी", "खो-खो"], ["गुलाब", "मोगरा", "जास्वंद", "झेंडू", "शेवंती"], ["वाघ", "सिंह", "बिबट्या", "चित्ता", "लांडगा"], ["पुणे", "नाशिक", "नागपूर", "सोलापूर", "कोल्हापूर"], ["कावळा", "चिमणी", "पोपट", "मैना", "कबुतर"]];
        const NAMES = ["फळे", "ग्रह", "धातू", "नद्या", "किल्ले", "खेळ", "फुले", "प्राणी", "शहरे", "पक्षी"]; const i = ri(0, C.length - 1); let j = ri(0, C.length - 1); while (j === i) j = ri(0, C.length - 1); const g = shuf(C[i]).slice(0, 3), odd = pk(C[j]);
        return Q("विसंगत घटक", 1, `गटात न बसणारा शब्द ओळखा: ${shuf(g.concat(odd)).join(", ")}`, odd, g, `${g.join(", ")} हे सर्व ${NAMES[i]} आहेत; ${odd} त्या गटात बसत नाही.`); },
      analogyN() { const t = ri(0, 2); const a = ri(3, 12); let b, c = ri(3, 13), d, why; if (c === a) c++;
        if (t === 0) { b = a * a; d = c * c; why = "दुसरी संख्या ही पहिल्या संख्येचा वर्ग आहे."; } else if (t === 1) { b = a ** 3; d = c ** 3; why = "दुसरी संख्या ही पहिल्या संख्येचा घन आहे."; } else { b = a * a + a; d = c * c + c; why = "दुसरी संख्या = n² + n."; }
        return Q("संख्या सहसंबंध", t === 2 ? 2 : 1, `${a} : ${b} :: ${c} : ?`, d, [d + 1, d - c, c * c + 1, d + c].filter((z) => z !== d), why); },
      analogyW() { const P = [["डॉक्टर", "रुग्णालय"], ["शिक्षक", "शाळा"], ["शेतकरी", "शेत"], ["वैमानिक", "विमान"], ["न्यायाधीश", "न्यायालय"], ["आचारी", "स्वयंपाकघर"], ["पोलीस", "पोलीस ठाणे"], ["नाविक", "जहाज"]]; const P2 = [["पक्षी", "घरटे"], ["मधमाशी", "पोळे"], ["सिंह", "गुहा"], ["घोडा", "तबेला"], ["गाय", "गोठा"], ["कोळी", "जाळे"]]; const P3 = [["डोळे", "पाहणे"], ["कान", "ऐकणे"], ["नाक", "वास घेणे"], ["जीभ", "चव घेणे"]];
        const S = pk([P, P2, P3]); const [x, y] = shuf(S).slice(0, 2); const pool = S.map((p) => p[1]).filter((z) => z !== y[1]).concat(["वाचनालय", "बाजार", "मैदान"]);
        return Q("शब्द सहसंबंध", 1, `${x[0]} : ${x[1]} :: ${y[0]} : ?`, y[1], pool, `जसा ${x[0]} चा संबंध ${x[1]} शी आहे, तसाच ${y[0]} चा संबंध ${y[1]} शी आहे.`); },
      signs() { const b = ri(2, 8), c = ri(2, 6), d = ri(2, 9), A2 = b * c * ri(1, 3); const val = A2 / (b * c) + c * d - b;
        const q = `जर ‘+’ म्हणजे ‘÷’, ‘×’ म्हणजे ‘+’, ‘−’ म्हणजे ‘×’ आणि ‘÷’ म्हणजे ‘−’ असेल, तर ${A2} + ${b * c} × ${c} − ${d} ÷ ${b} = ?`;
        return Q("गणितीय चिन्हांची अदलाबदल", 3, q, val, [val + b, val - c, A2 + b * c + c * d - b, val + 2 * b], `चिन्हे बदलल्यावर: ${A2} ÷ ${b * c} + ${c} × ${d} − ${b} = ${A2 / (b * c)} + ${c * d} − ${b} = ${val}.`); },
      alphaPos() { const n = ri(4, 12), side = R() < 0.5; const ans = side ? LET[n - 1] : LET[26 - n];
        return Q("इंग्रजी वर्णमाला", 1, `इंग्रजी वर्णमालेत ${side ? "डावीकडून" : "उजवीकडून"} ${n} वे अक्षर कोणते?`, ans, [LET[n], LET[n - 2], LET[25 - n], LET[27 - n]].filter(Boolean), side ? `A पासून मोजत ${n} वे अक्षर ${ans}.` : `उजवीकडून n वे अक्षर = डावीकडून (27 − n) वे = ${27 - n} वे = ${ans}.`); },
      compare() { const n = shuf(NM).slice(0, 4); const ord = shuf([0, 1, 2, 3]); // ord[0] tallest
        const nm = (i) => n[ord[i]]; const st = [`${nm(0)} हा ${nm(1)} पेक्षा उंच आहे`, `${nm(2)} हा ${nm(1)} पेक्षा बुटका आहे`, `${nm(3)} हा ${nm(2)} पेक्षा बुटका आहे`];
        const ask = R() < 0.5; const ans = ask ? nm(0) : nm(3);
        return Q("तुलना व क्रम", 2, `${shuf(st).join("; ")}. तर सर्वांत ${ask ? "उंच" : "बुटका"} कोण?`, ans, n.filter((x) => x !== ans), `उंचीचा क्रम: ${nm(0)} > ${nm(1)} > ${nm(2)} > ${nm(3)}.`); },
      relation() { const T = [
          [(m, f) => `${m} हा ${f} च्या वडिलांचा एकुलता एक मुलगा आहे. तर ${m} चे ${f} शी नाते काय?`, "भाऊ", ["काका", "वडील", "मामा"], 0, (m, f) => `${f} च्या वडिलांचा एकुलता एक मुलगा म्हणजे ${f} चा सख्खा भाऊ. म्हणून ${m} हा ${f} चा भाऊ.`],
          [(m, f) => `${f} ही ${m} च्या आईची एकुलती एक मुलगी आहे. तर ${f} चे ${m} शी नाते काय?`, "बहीण", ["मावशी", "आई", "आत्या"], 0, (m, f) => `${m} च्या आईची एकुलती एक मुलगी म्हणजे ${m} ची सख्खी बहीण.`],
          [(m) => `एका फोटोकडे बोट दाखवत ${m} म्हणाला, “हा माझ्या वडिलांच्या एकुलत्या एका मुलाचा मुलगा आहे.” तर फोटोतील व्यक्तीचे ${m} शी नाते काय?`, "मुलगा", ["भाऊ", "पुतण्या", "नातू"], 0, (m, f) => `${m} च्या वडिलांचा एकुलता एक मुलगा म्हणजे ${m} स्वतः. त्याचा मुलगा म्हणजे ${m} चा मुलगा.`],
          [(m, f) => `${f} ही ${m} च्या वडिलांच्या बहिणीची मुलगी आहे. तर ${f} ही ${m} ची कोण?`, "आतेबहीण", ["मावसबहीण", "चुलतबहीण", "मामेबहीण"], 0, (m, f) => `वडिलांची बहीण = आत्या; आत्याची मुलगी = आतेबहीण.`],
          [(m, f) => `${f} ही ${m} च्या वडिलांच्या भावाची मुलगी आहे. तर ${f} ही ${m} ची कोण?`, "चुलतबहीण", ["आतेबहीण", "मामेबहीण", "मावसबहीण"], 0, (m, f) => `वडिलांचा भाऊ = काका; काकांची मुलगी = चुलतबहीण.`],
          [(m, f) => `${f} ही ${m} च्या आईच्या बहिणीची मुलगी आहे. तर ${f} ही ${m} ची कोण?`, "मावसबहीण", ["आतेबहीण", "मामेबहीण", "चुलतबहीण"], 0, (m, f) => `आईची बहीण = मावशी; मावशीची मुलगी = मावसबहीण.`],
          [(m, f) => `${f} ही ${m} च्या वडिलांच्या वडिलांची एकुलती एक सून आहे. तर ${f} चे ${m} शी नाते काय?`, "आई", ["काकू", "आत्या", "आजी"], 0, (m, f) => `वडिलांच्या वडिलांची (आजोबांची) एकुलती एक सून म्हणजे वडिलांची पत्नी, म्हणजे ${m} ची आई.`],
          [(m, f) => `${m} ची आई ही ${f} च्या आईची एकुलती एक मुलगी आहे. ${f} हा पुरुष आहे. तर ${f} चे ${m} शी नाते काय?`, "मामा", ["काका", "भाऊ", "आजोबा"], 1, (m, f) => `${f} च्या आईची एकुलती एक मुलगी म्हणजे ${f} ची बहीण, आणि ती ${m} ची आई आहे. आईचा भाऊ = मामा.`],
          [(m, f) => `${f} हा ${m} च्या आईच्या वडिलांचा मुलगा आहे. तर ${f} चे ${m} शी नाते काय?`, "मामा", ["काका", "आजोबा", "भाऊ"], 1, (m, f) => `आईचे वडील = आजोबा (आईकडील); त्यांचा मुलगा म्हणजे आईचा भाऊ = मामा.`],
          [(m, f) => `${f} ही ${m} च्या भावाची पत्नी आहे. तर ${f} ही ${m} ची कोण?`, "भावजय (वहिनी)", ["बहीण", "मेहुणी", "नणंद"], 0, (m, f) => `भावाची पत्नी = भावजय (वहिनी).`]];
        const [fq, ans, ds, male, why] = pk(T); let m = pk(NM), f = male ? pk(NM) : pk(NF); if (f === m) f = male ? NM[(NM.indexOf(m) + 1) % NM.length] : f;
        const q = fq(m, f);
        return Q("नातेसंबंध", 2, q, ans, ds, why(m, f)); },
    };
    const W_AR = [["bodmas", 2], ["roots", 1], ["square", 1], ["hcf", 1], ["hcfprod", 1], ["frac", 1], ["decimal", 1], ["percent", 2], ["percentOf", 1], ["succ", 1], ["pl", 2], ["plSP", 1], ["discount", 1], ["si", 2], ["siRate", 1], ["ci", 1], ["cisi", 1], ["ratio", 2], ["partner", 1], ["avg", 1], ["avgNew", 1], ["age", 2], ["work", 2], ["pipe", 1], ["speed", 1], ["train", 1], ["avgSpeed", 1], ["boat", 1], ["rect", 1], ["squareP", 1], ["circle", 1], ["consec", 1], ["unit", 1], ["clock", 1], ["mixture", 1]];
    const W_RS = [["series", 4], ["missing", 1], ["letters", 2], ["pairs", 1], ["code", 2], ["codeRev", 1], ["wordVal", 1], ["direction", 2], ["dirFace", 1], ["rank", 1], ["rankMid", 1], ["calendar", 1], ["dateDay", 1], ["mirror", 1], ["oddNum", 2], ["oddWord", 2], ["analogyN", 2], ["analogyW", 1], ["signs", 1], ["alphaPos", 1], ["compare", 1], ["relation", 2]];
    function draw(W, G, n) { // weighted, mostly distinct templates
      const out = [], used = {}; let guard = 0;
      while (out.length < n && guard++ < 500) { const tot = W.reduce((s, [k, w]) => s + (used[k] ? w * 0.15 : w), 0); let x = R() * tot, k = W[0][0];
        for (const [kk, w] of W) { x -= used[kk] ? w * 0.15 : w; if (x <= 0) { k = kk; break; } }
        try { const q = G[k](); if (q && q.o.length === 4 && q.a >= 0 && new Set(q.o).size === 4 && !out.some((y) => y.q === q.q)) { out.push(q); used[k] = (used[k] || 0) + 1; } } catch (e) { /* skip */ }
      }
      return out;
    }
    return { ar: (n) => draw(W_AR, AR, n), rs: (n) => draw(W_RS, RS, n), AR, RS };
  }
  return { mk };
})();
    const SEC = [["mr", "मराठी व्याकरण"], ["gk", "सामान्य ज्ञान व चालू घडामोडी"], ["ar", "अंकगणित"], ["rs", "बुद्धिमत्ता चाचणी"]];
    const MRQ = { "शब्दसंपत्ती": 4, "वाक्प्रचार व म्हणी": 3, "शब्दांच्या जाती": 4, "काळ, प्रयोग, विभक्ती": 3, "संधी व समास": 3, "अलंकार, रस, वृत्त": 2, "लिंग, वचन, शुद्धलेखन": 3, "वर्णविचार व वाक्यप्रकार": 2, "इतर व्याकरण": 1 };
    const GKQ = { "इतिहास": 4, "भूगोल": 3, "राज्यघटना व राज्यव्यवस्था": 2, "सामान्य विज्ञान": 3, "अर्थव्यवस्था": 1, "पोलीस प्रशासन व कायदे": 2, "महाराष्ट्र व जिल्हे": 1, "चालू घडामोडी": 3 };
    const N_GKP = 6, N_GEN = 18, DL = ["", "सोपा", "मध्यम", "कठीण"];
    let IX = null, QS = [], ans = [], done = false, timer = 0, t0 = 0, curDate = "";
    const isoD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const fD = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "long", year: "numeric" });
    const fDS = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
    const seedOf = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
    const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const HK = "vd-pbd-hist";
    function pickFrom(R, pool, n, used) { // difficulty-balanced pick: ~35% सोपे, 45% मध्यम, 20% कठीण
      const out = [], avail = pool.filter((q) => !used.has(q.q));
      for (let i = 0; i < n && avail.length; i++) {
        const r = R(), want = r < 0.35 ? 1 : r < 0.8 ? 2 : 3;
        let c = avail.filter((q) => q.d === want); if (!c.length) c = avail;
        const q = c[Math.floor(R() * c.length)]; out.push(q); used.add(q.q); avail.splice(avail.indexOf(q), 1);
      }
      return out;
    }
    function genE(q) { const a = q.o[q.a]; if (q.c === 1) return q.q.replace(/^रिकाम्या जागी योग्य (पर्याय|जिल्हा) निवडा:\s*/, "").replace("_______", a); return q.q.replace(/\s*(—\s*)?\?\s*$/, "") + ": " + a + "."; }
    function build(S, date) {
      const R = rng(seedOf("pbd|" + date)), used = new Set(), out = [];
      const add = (sec, arr, t) => arr.forEach((q) => out.push(Object.assign({}, q, { sec, t: q.t || t, src: q.s != null && IX.src[q.s] ? IX.src[q.s] : "" })));
      // मराठी
      Object.entries(MRQ).forEach(([t, n]) => add("mr", pickFrom(R, S.mr.filter((q) => q.t === t), n, used)));
      let need = 25 - out.length; if (need > 0) add("mr", pickFrom(R, S.mr, need, used));
      // सामान्य ज्ञान
      const gk = [];
      Object.entries(GKQ).forEach(([t, n]) => { const p = (S.g[t] || []).map((q) => Object.assign({ e: genE(q), t }, q)); gk.push(...pickFrom(R, p, n, used)); });
      const fill = Object.values(S.g).flat().map((q) => Object.assign({ e: genE(q) }, q));
      gk.push(...pickFrom(R, S.gp.map((q) => Object.assign({ t: "मागील प्रश्नपत्रिकेतील प्रश्न" }, q)), N_GKP, used));
      if (gk.length < 25) gk.push(...pickFrom(R, fill, 25 - gk.length, used).map((q) => Object.assign({ t: "सामान्य माहिती" }, q)));
      // प्रश्नपत्रिकेप्रमाणे विषयांचे मिश्रण
      for (let i = gk.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [gk[i], gk[j]] = [gk[j], gk[i]]; }
      add("gk", gk.slice(0, 25));
      // अंकगणित व बुद्धिमत्ता: रोज नवीन आकडे + मागील प्रश्नपत्रिकांतील प्रश्न
      const G = PBGEN.mk(R);
      const ar = G.ar(N_GEN).concat(pickFrom(R, S.ap.map((q) => Object.assign({ t: "मागील प्रश्नपत्रिकेतील प्रश्न" }, q)), 25 - N_GEN, used));
      const rs = G.rs(N_GEN).concat(pickFrom(R, S.rp.map((q) => Object.assign({ t: "मागील प्रश्नपत्रिकेतील प्रश्न" }, q)), 25 - N_GEN, used));
      [ar, rs].forEach((a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } });
      if (ar.length < 25) ar.push(...G.ar(25 - ar.length)); if (rs.length < 25) rs.push(...G.rs(25 - rs.length));
      add("ar", ar.slice(0, 25)); add("rs", rs.slice(0, 25));
      return out;
    }
    function dates() { const a = []; const d = new Date(); for (let i = 0; i < 7; i++) { a.push(isoD(d)); d.setDate(d.getDate() - 1); } return a; }
    function shell() {
      const hist = LS.get(HK, []), today = isoD(new Date()), doneToday = hist.find((x) => x.date === today);
      if (!curDate) curDate = today;
      box.innerHTML = `<div class="mk-row" style="flex-wrap:wrap;gap:8px">
          <label>चाचणी <select id="pbd-d" style="font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px">${dates().map((d, i) => `<option value="${d}"${d === curDate ? " selected" : ""}>${i === 0 ? "आजची" : i === 1 ? "कालची" : ""} ${esc(fD.format(new Date(d + "T12:00:00")))}</option>`).join("")}</select></label>
          <button class="btn primary" type="button" id="pbd-go">${doneToday && curDate === today ? "पुन्हा सोडवा" : "चाचणी सुरू करा"}</button></div>
        <p class="sub" style="margin-top:6px">100 प्रश्न · 90 मिनिटे · प्रत्येक बरोबर उत्तराला 1 गुण · नकारात्मक गुण नाहीत. एका दिवशी सर्वांना सारखीच प्रश्नपत्रिका मिळते, त्यामुळे मित्रांशी गुणांची तुलना करता येते. रोज रात्री 12 नंतर नवीन प्रश्नपत्रिका.</p>
        ${doneToday ? `<p class="callout">आजची चाचणी तुम्ही सोडवली आहे: <b>${num.format(doneToday.r)} / ${num.format(doneToday.n)}</b> गुण.</p>` : ""}
        <div id="pbd-t"></div>
        ${hist.length ? `<h3 class="sec">माझे मागील गुण</h3><div class="tablebox"><table class="dtable"><thead><tr><th>चाचणी</th><th>एकूण</th>${SEC.map(([, n]) => `<th>${esc(n.split(" ")[0])}</th>`).join("")}<th>वेळ</th></tr></thead><tbody>${hist.slice(0, 15).map((x) => `<tr><td>${esc(fDS.format(new Date(x.date + "T12:00:00")))}</td><td><b>${num.format(x.r)}</b> / ${num.format(x.n)}</td>${SEC.map(([k]) => `<td>${x.s && x.s[k] ? num.format(x.s[k][0]) + "/" + num.format(x.s[k][1]) : "–"}</td>`).join("")}<td>${num.format(Math.round((x.sec || 0) / 60))} मि.</td></tr>`).join("")}</tbody></table></div>` : ""}`;
      $("pbd-d").onchange = () => { curDate = $("pbd-d").value; };
      $("pbd-go").onclick = start;
    }
    function start() {
      $("pbd-t").innerHTML = `<p class="sub">प्रश्नपत्रिका तयार होत आहे…</p>`;
      const n = dayN(new Date(curDate + "T12:00:00")), k = ((n % IX.K) + IX.K) % IX.K;
      get("data/pbdaily/s" + k + ".json").then((S) => { QS = build(S, curDate); run(); }).catch(() => { $("pbd-t").innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा.</p>`; });
    }
    function run() {
      const N = QS.length, M = 90 * 60; clearInterval(timer); done = false; ans = QS.map(() => -1);
      let last = "";
      $("pbd-t").innerHTML = `<h3 class="sec">पोलीस भरती सराव चाचणी: ${esc(fD.format(new Date(curDate + "T12:00:00")))}</h3>
        <div class="mk-row" style="position:sticky;top:var(--navh,0);z-index:2;background:var(--paper);padding:6px 0"><b id="pbd-tm">⏱ 90:00</b><span class="sub" id="pbd-cnt" style="margin:0">0 / ${num.format(N)} सोडवले</span><button class="btn primary" type="button" id="pbd-sub">सबमिट करा</button></div>
        <div class="quiz" id="pbd-q">${QS.map((q, i) => { const sn = SEC.find((s) => s[0] === q.sec)[1]; const hd = q.sec !== last ? `<h4 style="margin:14px 0 0;color:var(--accent)">${esc(sn)} (प्रश्न ${num.format(i + 1)}–${num.format(i + 25)})</h4>` : ""; last = q.sec;
          return hd + `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3>${q.t && !/मागील प्रश्नपत्रिके/.test(q.t) ? `<p class="sub" style="margin:2px 0 6px;font-size:.8em">${esc(q.t)}</p>` : ""}<div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`; }).join("")}</div>
        <p class="mk-row"><button class="btn primary" type="button" id="pbd-sub2">सबमिट करा</button></p>`;
      $("pbd-q").onclick = (e) => { if (done) return; const b = e.target.closest(".opt"); if (!b) return; const card = b.closest(".qcard"), i = +card.dataset.i; ans[i] = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", x === b)); $("pbd-cnt").textContent = `${num.format(ans.filter((x) => x >= 0).length)} / ${num.format(N)} सोडवले`; };
      $("pbd-sub").onclick = $("pbd-sub2").onclick = () => { if (ans.filter((x) => x < 0).length > 10 && !done) { const b = $("pbd-sub"); if (b.dataset.c !== "1") { b.dataset.c = "1"; b.textContent = "खात्री? पुन्हा दाबा"; $("pbd-sub2").textContent = "खात्री? पुन्हा दाबा"; return; } } submit(); };
      t0 = RZ.on("pbd", { el: "pbd-q", n: "पोलीस भरती: दैनिक 100 प्रश्न", h: "policebharti/dainik", T: M, x: { date: curDate }, qs: QS }, ans).t0; RZ.paint("pbd-q", ans, "pbd-cnt"); const tk = () => { const el = $("pbd-tm"); if (!el) { clearInterval(timer); return; } const s = Math.max(0, M - Math.round((Date.now() - t0) / 1000)); el.textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s <= 0) submit(); };
      tk(); timer = setInterval(tk, 1000);
      $("pbd-t").scrollIntoView({ block: "start" });
    }
    function submit() {
      if (done) return; done = true; RZ.end("pbd"); clearInterval(timer);
      const N = QS.length, by = {}, byD = {}, byT = {}; let r = 0, w = 0;
      document.querySelectorAll("#pbd-q .qcard").forEach((card) => { const i = +card.dataset.i, q = QS[i]; const ok = ans[i] === q.a;
        [[by, q.sec], [byD, q.d || 2], [byT, q.sec + "|" + (q.t || "")]].forEach(([o, k]) => { const b = (o[k] = o[k] || [0, 0]); b[1]++; if (ok) b[0]++; });
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; x.classList.remove("sel"); if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (ok) r++; else { if (ans[i] >= 0) { w++; card.querySelector(`.opt[data-k="${ans[i]}"]`).classList.add("wrong"); } srsWrong(q); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${ok ? "✔ बरोबर. " : ans[i] < 0 ? "– सोडवला नाही. " : "✘ चूक. "}उत्तर: <b>${esc(q.o[q.a])}</b>${q.e ? "<br>" + kw(q.e) : ""}</p>`); });
      const sec = Math.round((Date.now() - t0) / 1000);
      window.__ansLog && window.__ansLog("pbd", r, w);
      const hist = LS.get(HK, []).filter((x) => x.date !== curDate); hist.unshift({ date: curDate, r, w, n: N, sec, s: by, at: Date.now() }); hist.sort((a, b) => (a.date < b.date ? 1 : -1)); LS.set(HK, hist.slice(0, 60));
      const weak = Object.entries(byT).filter(([, b]) => b[1] >= 2 && b[0] / b[1] < 0.5).map(([k]) => k.split("|")[1]).filter((t) => t && !/मागील प्रश्नपत्रिके/.test(t));
      $("pbd-q").insertAdjacentHTML("beforebegin", `<div class="mk-big" id="pbd-res"><div><b>${num.format(r)} / ${num.format(N)}</b><span>गुण</span></div><div><b>${num.format(w)}</b><span>चूक</span></div><div><b>${num.format(N - r - w)}</b><span>सोडवले नाहीत</span></div><div><b>${num.format(Math.round(sec / 60))}</b><span>मिनिटे</span></div></div>
        <div class="tablebox"><table class="dtable"><thead><tr><th>विभाग</th><th>गुण</th></tr></thead><tbody>${SEC.map(([k, n]) => by[k] ? `<tr><td>${esc(n)}</td><td>${num.format(by[k][0])} / ${num.format(by[k][1])}</td></tr>` : "").join("")}</tbody></table></div>
        ${weak.length ? `<p class="callout">या घटकांचा आणखी सराव करा: <b>${[...new Set(weak)].map(esc).join(", ")}</b>.</p>` : `<p class="callout">छान! प्रत्येक घटकात 50% पेक्षा जास्त गुण.</p>`}
        <p class="sub">चुकलेले प्रश्न आपोआप ‘चुकलेले प्रश्न’ विभागात उजळणीसाठी जमा झाले आहेत.</p>
        <p class="mk-row"><button class="btn" type="button" id="pbd-back">चाचण्यांची यादी</button></p>`);
      document.querySelectorAll("#pbd-sub, #pbd-sub2").forEach((b) => { b.disabled = true; b.textContent = "सबमिट झाले"; });
      $("pbd-back").onclick = () => { shell(); box.scrollIntoView({ block: "start" }); };
      $("pbd-res").scrollIntoView({ block: "center" });
    }
    const openDaily = () => { if (location.hash === "#policebharti/dainik") { const c = document.querySelector('#pb-tabs [data-pbt="daily"]'); if (c) c.click(); } };
    window.addEventListener("hashchange", openDaily); setTimeout(openDaily, 50);
    get("data/pbdaily/index.json").then((x) => { IX = x; shell(); }).catch(() => { box.innerHTML = `<p class="empty">माहिती लोड झाली नाही.</p>`; });
    RZ.reg("pbd", (r, go) => RZ.wait(() => IX && $("pbd-t")).then(() => { document.querySelector('#pb-tabs [data-pbt="daily"]').click(); curDate = r.x.date; shell(); QS = r.qs; go(); run(); }));
  })();
  /* ---------- विशेष पोलीस व सैन्य भरती विभाग (#policebharti/vishesh) ---------- */
  (function pbVishesh() {
    const root = $("pb-vishesh"); if (!root) return;
    const BMI = [[43.2,52.9,55.3],[43.8,53.5,56.0],[44.4,54.2,56.7],[44.9,54.9,57.4],[45.5,55.6,58.1],[46.1,56.3,58.9],[46.7,57.0,59.6],[47.2,57.7,60.4],[47.8,58.5,61.1],[48.4,59.2,61.9],[49.0,59.9,62.6],[49.6,60.6,63.4],[50.2,61.4,64.1],[50.8,62.1,64.9],[51.4,62.8,65.7],[52.0,63.6,66.5],[52.6,64.3,67.3],[53.3,65.1,68.0],[53.9,65.8,68.8],[54.5,66.6,69.6],[55.1,67.4,70.4],[55.8,68.1,71.2],[56.4,68.9,72.1],[57.0,69.7,72.9],[57.7,70.5,73.7],[58.3,71.3,74.5],[59.0,72.1,75.4],[59.6,72.9,76.2],[60.3,73.7,77.0],[60.9,74.5,77.9],[61.6,75.3,78.7],[62.3,76.1,79.6],[62.9,76.9,80.4],[63.6,77.8,81.3],[64.3,78.6,82.2],[65.0,79.4,83.0],[65.7,80.3,83.9],[66.4,81.1,84.8],[67.0,81.9,85.7],[67.7,82.8,86.6],[68.4,83.7,87.5],[69.1,84.5,88.4],[69.9,85.4,89.3],[70.6,86.2,90.2],[71.3,87.1,91.1],[72.0,88.0,92.0],[72.7,88.9,92.9],[73.4,89.8,93.8],[74.2,90.7,94.8],[74.9,91.6,95.7],[75.6,92.5,96.7],[76.4,93.4,97.6],[77.1,94.3,98.6],[77.9,95.2,99.5],[78.6,96.1,100.5],[79.4,97.0,101.4]];
    const n = (v) => { const x = parseFloat(String(v).replace(",", ".")); return isFinite(x) ? x : NaN; };
    const ok = (b, t) => `<li class="${b ? "pv-ok" : "pv-no"}">${b ? "✅" : "❌"} ${t}</li>`;
    const info = (t) => `<li class="pv-in">ℹ️ ${t}</li>`;
    const card = (h, body) => `<div class="trk-card">${h ? `<h3>${h}</h3>` : ""}${body}</div>`;
    const tbl = (head, rows) => `<div class="tablebox"><table class="dtable"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    const sec2 = (s) => { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
    const parseT = (v) => { v = String(v || "").trim().replace(/[.,]/g, ":"); if (!v) return NaN; const p = v.split(":").map(Number); if (p.some((x) => !isFinite(x))) return NaN; return p.length === 1 ? p[0] : p.length === 2 ? p[0] * 60 + p[1] : p[0] * 3600 + p[1] * 60 + p[2]; };
    /* अधिकृत निकष */
    const AGNI_DOB = ["2005-07-01", "2009-07-01"], AGNI_RY = "2027";
    const POSTS = {
      ps: { t: "पोलीस शिपाई (जिल्हा / आयुक्तालय)", kind: "pol" },
      pc: { t: "पोलीस शिपाई चालक", kind: "pol", lic: true },
      srpf: { t: "SRPF सशस्त्र पोलीस शिपाई (फक्त पुरुष)", kind: "srpf" },
      agd: { t: "अग्निवीर जनरल ड्युटी (GD)", kind: "army", h: 168 },
      atech: { t: "अग्निवीर टेक्निकल", kind: "army", h: 167 },
      aclk: { t: "अग्निवीर क्लार्क / स्टोअर कीपर टेक्निकल", kind: "army", h: 162 },
      atdn: { t: "अग्निवीर ट्रेड्समन (10 वी / 8 वी)", kind: "army", h: 168 }
    };
    const EDU = {
      ps: "12 वी (HSC) उत्तीर्ण किंवा शासनमान्य समकक्ष.", pc: "12 वी उत्तीर्ण आणि जाहिरातीत दिलेला वैध हलके मोटार वाहन (LMV) चालक परवाना.", srpf: "12 वी उत्तीर्ण (जाहिरातीनुसार).",
      agd: "10 वी उत्तीर्ण: पाच मुख्य विषयांत एकूण किमान 45% आणि प्रत्येक विषयात किमान 33%.",
      atech: "12 वी विज्ञान (भौतिकशास्त्र, गणित, इंग्रजी) एकूण किमान 50%; किंवा 12 वी + ITI (NSQF 4+); किंवा 10 वी (50%) + 2 वर्षे ITI / 2-3 वर्षे डिप्लोमा (ठरावीक शाखा).",
      aclk: "12 वी (कोणतीही शाखा) एकूण किमान 60% आणि प्रत्येक विषयात किमान 50%; 12 वी मध्ये इंग्रजी आणि गणित/अकाउंट्स/बुक कीपिंगमध्ये 50% आवश्यक.",
      atdn: "साधी 10 वी उत्तीर्ण (काही ट्रेडसाठी 8 वी); पाच मुख्य विषयांत प्रत्येकी 33%."
    };
    const RES = ["OBC", "SEBC", "SC", "ST", "VJA", "NTB", "NTC", "NTD", "SBC"];
    const CATS = [["OPEN", "खुला"], ["EWS", "EWS"], ["OBC", "इमाव (OBC)"], ["SEBC", "SEBC"], ["SC", "अनुसूचित जाती (SC)"], ["ST", "अनुसूचित जमाती (ST)"], ["VJA", "विजा-अ (VJ-A)"], ["NTB", "भज-ब (NT-B)"], ["NTC", "भज-क (NT-C)"], ["NTD", "भज-ड (NT-D)"], ["SBC", "विमाप्र (SBC)"]];
    const catOpts = CATS.map(([k, t]) => `<option value="${k}">${t}</option>`).join("");
    const ageOn = (dob, on) => { const a = new Date(dob), b = new Date(on); let y = b.getFullYear() - a.getFullYear(); if (b.getMonth() < a.getMonth() || (b.getMonth() === a.getMonth() && b.getDate() < a.getDate())) y--; return y; };
    const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

    /* ---- 1. शारीरिक पात्रता कॅल्क्युलेटर ---- */
    function drawElig() {
      const S = LS.get("vd-pv-elig", {});
      $("pv-elig").innerHTML = card("📏 मी पात्र आहे का? शारीरिक पात्रता तपासा", `
        <p class="sub" style="margin-top:0">पद निवडा आणि तुमची माहिती भरा. उंची, छाती, वय आणि (अग्निवीरसाठी) वजन अधिकृत निकषांनुसार लगेच तपासले जाईल. माहिती फक्त तुमच्या फोनमध्ये राहते.</p>
        <div class="trk-top" style="flex-wrap:wrap">
          <label>पद<select id="pe-post">${Object.entries(POSTS).map(([k, p]) => `<option value="${k}">${p.t}</option>`).join("")}</select></label>
          <label>लिंग<select id="pe-sex"><option value="m">पुरुष</option><option value="f">महिला</option></select></label>
          <label>प्रवर्ग<select id="pe-cat">${catOpts}</select></label>
        </div>
        <div class="trk-grid">
          <label>जन्मतारीख<input type="date" id="pe-dob"></label>
          <label id="pe-on-l">वय मोजण्याची तारीख (जाहिरातीतील)<input type="date" id="pe-on"></label>
          <label>उंची (सेमी)<input type="number" inputmode="decimal" id="pe-h" min="120" max="220" step="0.1" placeholder="उदा. 166"></label>
          <label id="pe-c1-l">छाती न फुगवता (सेमी)<input type="number" inputmode="decimal" id="pe-c1" min="50" max="130" step="0.1" placeholder="उदा. 80"></label>
          <label id="pe-c2-l">छाती फुगवून (सेमी)<input type="number" inputmode="decimal" id="pe-c2" min="50" max="140" step="0.1" placeholder="उदा. 85"></label>
          <label id="pe-w-l">वजन (किलो)<input type="number" inputmode="decimal" id="pe-w" min="30" max="150" step="0.1" placeholder="उदा. 58"></label>
        </div>
        <div class="trk-chk" id="pe-rel" style="margin-top:10px"></div>
        <div id="pe-out" style="margin-top:10px" aria-live="polite"></div>`);
      const F = ["post", "sex", "cat", "dob", "on", "h", "c1", "c2", "w"];
      F.forEach((k) => { const e = $("pe-" + k); if (S[k] != null && e) e.value = S[k]; });
      if (!$("pe-on").value) $("pe-on").value = today();
      const relBox = $("pe-rel");
      const drawRel = () => {
        const p = POSTS[$("pe-post").value], R = S.rel || {};
        const items = p.kind === "army" ? [["trib", "मान्यताप्राप्त आदिवासी क्षेत्रातील आदिवासी उमेदवार"], ["spo", "उत्कृष्ट खेळाडू (आंतरराष्ट्रीय / राष्ट्रीय / राज्य / जिल्हा / विद्यापीठ स्तर)"]]
          : p.kind === "srpf" ? [] : [["spo", "खेळाडू"], ["fam", "पोलीस कर्मचाऱ्याचा पाल्य"], ["nax", "नक्षलग्रस्त क्षेत्रातील उमेदवार (त्या क्षेत्रासाठीच्या पदांसाठी)"]];
        relBox.innerHTML = items.length ? `<b style="grid-column:1/-1;font-size:.92rem">सवलत लागू असल्यास निवडा:</b>` + items.map(([k, t]) => `<label><input type="checkbox" data-rel="${k}" ${R[k] ? "checked" : ""}> ${t}</label>`).join("") : "";
      };
      const calc = () => {
        const v = {}; F.forEach((k) => (v[k] = $("pe-" + k).value)); v.rel = {}; relBox.querySelectorAll("[data-rel]").forEach((c) => (v.rel[c.dataset.rel] = c.checked));
        LS.set("vd-pv-elig", v); Object.assign(S, v);
        const p = POSTS[v.post], army = p.kind === "army", fem = v.sex === "f";
        $("pe-c1-l").hidden = $("pe-c2-l").hidden = fem && !army;
        $("pe-w-l").hidden = !army; $("pe-on-l").hidden = army;
        const h = n(v.h), c1 = n(v.c1), c2 = n(v.c2), w = n(v.w), L = [];
        if ((army || p.kind === "srpf") && fem) { $("pe-out").innerHTML = `<p class="callout">${army ? "अग्निवीर भूदलाच्या या पदांची ही अधिसूचना फक्त पुरुष उमेदवारांसाठी आहे. महिलांसाठी अग्निवीर (महिला मिलिटरी पोलीस) भरतीची स्वतंत्र अधिसूचना येते." : "SRPF सशस्त्र पोलीस शिपाई हे पद फक्त पुरुष उमेदवारांसाठी आहे."}</p>`; return; }
        let need, cn = null, ce = null, note = [];
        if (p.kind === "pol") {
          need = fem ? 155 : 165; let rel = 0;
          if (v.cat === "ST") { rel = 5; note.push("अनुसूचित जमातीसाठी 5 सेमी सवलत (राजपत्र, 4 ऑक्टोबर 2024)"); }
          if (v.rel.spo || v.rel.fam || v.rel.nax) { if (rel < 2.5) rel = 2.5; note.push("खेळाडू / पोलीस पाल्य / नक्षलग्रस्त क्षेत्र: 2.5 सेमी सवलत (सेवाप्रवेश नियम 2011)"); }
          need -= rel;
          if (!fem && !v.rel.nax) { cn = 79; ce = 5; if (v.rel.fam) { cn = 77; ce = 3.5; note.push("पोलीस पाल्य (पुरुष): छाती न फुगवता 2 सेमी व फुगवण्यात 1.5 सेमी सवलत"); } }
          if (!fem && v.rel.nax) note.push("नक्षलग्रस्त क्षेत्रासाठी छातीची अट नाही (सेवाप्रवेश नियम 2011)");
          if (note.length > 1) note.push("एकापेक्षा जास्त सवलती लागू असल्या तरी उंचीत फक्त सर्वात मोठी एकच सवलत धरली आहे; अंतिम निर्णय जाहिरातीनुसार.");
        } else if (p.kind === "srpf") {
          need = 168 - (v.cat === "ST" ? 5 : 0); cn = 79; ce = 5; if (v.cat === "ST") note.push("अनुसूचित जमातीसाठी 5 सेमी सवलत (राजपत्र, 4 ऑक्टोबर 2024)");
        } else {
          need = p.h; cn = 77; ce = 5;
          if (v.rel.trib) { need = Math.min(need, 162); note.push("आदिवासी क्षेत्रासाठी विशेष निकष: उंची 162 सेमी, छाती 77 सेमी"); }
          if (v.rel.spo) { need -= 2; cn -= 3; note.push("उत्कृष्ट खेळाडू: उंची 2 सेमी, छाती 3 सेमी, वजन 5 किलो सवलत (प्रमाणपत्र आवश्यक)"); }
        }
        if (isFinite(h)) L.push(ok(h >= need, `उंची: तुमची ${h} सेमी, किमान ${need} सेमी${h < need ? ` (${(need - h).toFixed(1)} सेमी कमी)` : ""}`)); else L.push(info(`उंची: किमान ${need} सेमी आवश्यक`));
        if (cn != null) {
          if (isFinite(c1)) L.push(ok(c1 >= cn, `छाती न फुगवता: तुमची ${c1} सेमी, किमान ${cn} सेमी`)); else L.push(info(`छाती न फुगवता किमान ${cn} सेमी`));
          if (isFinite(c1) && isFinite(c2)) L.push(ok(c2 - c1 >= ce, `छाती फुगवल्यावर फरक: ${(c2 - c1).toFixed(1)} सेमी, किमान ${ce} सेमी`)); else L.push(info(`छाती फुगवल्यावर किमान ${ce} सेमी जास्त`));
        }
        if (army) {
          const hh = Math.floor(h);
          if (isFinite(h) && isFinite(w) && hh >= 155 && hh <= 210) {
            const r = BMI[hh - 155], dobOk = v.dob ? new Date(v.dob) : null;
            const a = dobOk ? ageOn(v.dob, today()) : 18, mx = a > 20 ? r[2] : r[1], mn = r[0] - (v.rel.spo ? 5 : 0);
            L.push(ok(w >= mn && w <= mx, `वजन: तुमचे ${w} किलो; ${hh} सेमी उंचीसाठी ${mn.toFixed(1)} ते ${mx} किलो (वय ${a > 20 ? "20 पेक्षा जास्त" : "17 ते 20"})`));
          } else L.push(info("वजन उंची व वयाच्या प्रमाणात असावे (उंची व वजन भरल्यावर तक्त्यानुसार तपासले जाईल)."));
          if (v.dob) { const d = v.dob; L.push(ok(d >= AGNI_DOB[0] && d <= AGNI_DOB[1], `जन्मतारीख: भरती वर्ष ${AGNI_RY} साठी जन्म 1 जुलै 2005 ते 1 जुलै 2009 (दोन्ही दिवस धरून) दरम्यान असावा`)); }
          else L.push(info(`वय: 17½ ते 22 वर्षे; भरती वर्ष ${AGNI_RY} साठी जन्म 1 जुलै 2005 ते 1 जुलै 2009 दरम्यान`));
        } else if (p.kind === "pol") {
          const mx = v.cat === "OPEN" || v.cat === "EWS" ? 28 : 33;
          if (v.dob && v.on) { const a = ageOn(v.dob, v.on); L.push(ok(a >= 18 && a <= mx, `वय (${v.on.split("-").reverse().join("-")} रोजी): ${a} वर्षे; ${v.cat === "OPEN" || v.cat === "EWS" ? "खुला / EWS" : "मागास प्रवर्ग"}: 18 ते ${mx} वर्षे`)); if (a > mx) L.push(info("सन 2024 व 2025 च्या रिक्त पदांच्या भरतीसाठी, 1 जानेवारी 2022 ते 31 डिसेंबर 2025 या काळात कमाल वयोमर्यादा ओलांडलेले सर्व प्रवर्गांचे उमेदवार एक वेळची उपाययोजना म्हणून पात्र ठरवले होते (राजपत्र, 20 ऑक्टोबर 2025). नवीन भरतीत अशी सवलत आहे का ते जाहिरातीत पाहा.")); }
          else L.push(info(`वय: किमान 18; कमाल ${mx} वर्षे (${v.cat === "OPEN" || v.cat === "EWS" ? "खुला / EWS" : "मागास प्रवर्ग"}). माजी सैनिक, खेळाडू, होमगार्ड इत्यादींच्या सवलती जाहिरातीत असतात.`));
        } else L.push(info("वयोमर्यादा व सवलती SRPF भरतीच्या जाहिरातीनुसार."));
        const bad = L.some((x) => x.includes("pv-no")), any = L.some((x) => x.includes("pv-ok"));
        $("pe-out").innerHTML = (any ? `<p class="pv-verdict ${bad ? "no" : "yes"}">${bad ? "⚠️ खालील लाल खुणेचे निकष अजून पूर्ण होत नाहीत" : "🎉 भरलेल्या माहितीनुसार तुम्ही शारीरिक निकष पूर्ण करता"}</p>` : "") +
          `<ul class="pv-list">${L.join("")}</ul>` + (note.length ? `<p class="sub">${note.map(esc).join("<br>")}</p>` : "") +
          `<p class="sub"><b>शिक्षण:</b> ${EDU[v.post]}</p>` +
          `<p class="sub" style="font-size:.85rem">आधार: ${army ? "भारतीय सैन्य अग्निवीर भरती अधिसूचना (भरती वर्ष 2027; उंची निकष: भरती मुख्यालय पुणे, महाराष्ट्र). प्रत्येक वर्षाच्या अधिसूचनेत बदल होऊ शकतो; joinindianarmy.nic.in वर तपासा." : p.kind === "srpf" ? "SRPF सशस्त्र पोलीस शिपाई (पुरुष) सेवाप्रवेश नियम 2012 व सुधारणा 2022, 2024." : "महाराष्ट्र पोलीस शिपाई (सेवाप्रवेश) नियम 2011 व सुधारणा 2022, 2024, 2025. अंतिम निकष त्या भरतीच्या अधिकृत जाहिरातीनुसार."}</p>`;
      };
      $("pe-post").addEventListener("change", () => { drawRel(); calc(); });
      $("pv-elig").addEventListener("input", calc); $("pv-elig").addEventListener("change", calc);
      drawRel(); calc();
    }

    /* ---- 2. मैदानी चाचणी गुण कॅल्क्युलेटर ---- */
    const AG_RUN = [[330, 60, "गट I (5:30 पर्यंत)"], [345, 48, "गट II (5:31 ते 5:45)"], [360, 36, "गट III (5:46 ते 6:00)"], [375, 24, "गट IV (6:01 ते 6:15)"]];
    const AG_PULL = { 10: 40, 9: 33, 8: 27, 7: 21, 6: 16 };
    const PMODE = {
      ps: { t: "पोलीस शिपाई", ev: [["run", "1600 मी (पुरुष) / 800 मी (महिला) धावणे", 20], ["s100", "100 मी धावणे", 15], ["shot", "गोळाफेक", 15]], max: 50, wr: 100, post: "पोलीस शिपाई" },
      pc: { t: "पोलीस शिपाई चालक", ev: [["run", "1600 मी (पुरुष) / 800 मी (महिला) धावणे", 30], ["shot", "गोळाफेक", 20]], max: 50, wr: 100, post: "पोलीस शिपाई चालक" },
      srpf: { t: "SRPF सशस्त्र पोलीस शिपाई", ev: [["run", "5 किमी धावणे", 50], ["s100", "100 मी धावणे", 25], ["shot", "गोळाफेक", 25]], max: 100, wr: 100, post: "सशस्त्र पोलीस शिपाई (SRPF)" },
      ag: { t: "अग्निवीर (भूदल)" }
    };
    let CUT = null;
    const loadCut = () => CUT ? Promise.resolve(CUT) : get("data/pb_cutoff.json").then((d) => (CUT = d));
    function drawField() {
      const S = LS.get("vd-pv-field", { m: "ps" });
      $("pv-field").innerHTML = card("🧮 मैदानी चाचणी गुण कॅल्क्युलेटर", `
        <div class="filters" id="pf-mode">${Object.entries(PMODE).map(([k, m]) => `<button class="chip" type="button" data-pfm="${k}" aria-pressed="${k === S.m}">${m.t}</button>`).join("")}</div>
        <div id="pf-box"></div>`);
      const box = $("pf-box");
      const draw = (m) => {
        S.m = m; LS.set("vd-pv-field", S);
        if (m === "ag") {
          box.innerHTML = `<p class="sub">भारतीय सैन्याच्या अधिसूचनेतील अधिकृत गुणपद्धत: 1.6 किमी धावणे (60 गुण) + पुल-अप्स (40 गुण). 9 फूट खड्डा उडी आणि झिगझॅग बॅलन्समध्ये फक्त पात्र व्हावे लागते. अग्निवीर टेक्निकल व क्लार्क / SKT उमेदवारांना सर्व चाचण्यांत फक्त पात्र व्हावे लागते.</p>
            <div class="trk-grid"><label>1.6 किमी वेळ (मिनिट:सेकंद)<input type="text" inputmode="decimal" id="pf-agt" placeholder="उदा. 5:42" value="${esc(S.agt || "")}"></label>
            <label>पुल-अप्स (बीम)<input type="number" inputmode="numeric" min="0" max="40" id="pf-agp" placeholder="उदा. 8" value="${esc(S.agp || "")}"></label></div>
            <div class="trk-chk" style="margin-top:8px"><label><input type="checkbox" id="pf-agd" ${S.agd ? "checked" : ""}> 9 फूट खड्डा उडी पार केली</label><label><input type="checkbox" id="pf-agz" ${S.agz ? "checked" : ""}> झिगझॅग बॅलन्स पार केला</label></div>
            <div id="pf-out" aria-live="polite"></div>
            ${tbl(["1.6 किमी गट", "वेळ", "गुण"], AG_RUN.map((r, i) => [r[2].split(" (")[0], r[2].split("(")[1].replace(")", ""), r[1]]))}
            ${tbl(["पुल-अप्स", "10", "9", "8", "7", "6"], [["गुण", 40, 33, 27, 21, 16]])}
            <p class="sub" style="font-size:.85rem">आधार: अग्निवीर भरती अधिसूचना, भरती वर्ष 2027 (शारीरिक क्षमता चाचणी). 6:15 पेक्षा जास्त वेळ किंवा 6 पेक्षा कमी पुल-अप्स असल्यास उमेदवार अपात्र ठरतो. सैन्य रॅलीपूर्वी वेळ व गुणांत बदल करू शकते; रॅलीपूर्वी joinindianarmy.nic.in पाहा.</p>`;
          const calc = () => {
            const t = parseT($("pf-agt").value), pu = parseInt($("pf-agp").value, 10), dt = $("pf-agd").checked, zz = $("pf-agz").checked;
            Object.assign(S, { agt: $("pf-agt").value, agp: $("pf-agp").value, agd: dt, agz: zz }); LS.set("vd-pv-field", S);
            const L = []; let tot = 0, fail = false;
            if (isFinite(t) && t > 0) { const g = AG_RUN.find((r) => t <= r[0]); if (g) { tot += g[1]; L.push(ok(true, `1.6 किमी: ${sec2(t)} → ${g[2]}: <b>${g[1]} गुण</b>`)); } else { fail = true; L.push(ok(false, `1.6 किमी: ${sec2(t)}; 6:15 पेक्षा जास्त वेळ म्हणजे अपात्र. ${sec2(t - 375)} वेळ कमी करायला हवा.`)); }
              const better = [...AG_RUN].reverse().find((r) => r[0] < t); if (better && t <= 375) L.push(info(`${sec2(t - better[0])} वेळ कमी केल्यास ${better[2].split(" (")[0]}: ${better[1]} गुण`)); }
            if (isFinite(pu)) { const g = AG_PULL[Math.min(pu, 10)]; if (pu >= 6) { tot += g; L.push(ok(true, `पुल-अप्स: ${pu} → <b>${g} गुण</b>${pu < 10 ? ` (10 पुल-अप्स = 40 गुण)` : ""}`)); } else { fail = true; L.push(ok(false, `पुल-अप्स: ${pu}; किमान 6 आवश्यक`)); } }
            L.push(ok(dt, "9 फूट खड्डा उडी (फक्त पात्र)")); L.push(ok(zz, "झिगझॅग बॅलन्स (फक्त पात्र)"));
            if (!dt || !zz) fail = true;
            $("pf-out").innerHTML = `<p class="pv-verdict ${fail ? "no" : "yes"}">शारीरिक क्षमता चाचणी: <b>${tot} / 100</b>${fail ? " · काही चाचण्या अजून पात्र नाहीत" : " · सर्व चाचण्या पात्र"}</p><ul class="pv-list">${L.join("")}</ul>`;
          };
          box.oninput = box.onchange = calc; calc(); return;
        }
        const M = PMODE[m], V = (S[m] = S[m] || {});
        box.innerHTML = `<p class="sub">अधिकृत गुणपत्रकावर तुम्हाला प्रत्येक इव्हेंटचे जे गुण मिळतात (किंवा सरावात तुमचे जे गुण येतात) ते भरा. एकूण गुण, किमान पात्रता आणि मागील अधिकृत कटऑफशी तुलना लगेच दिसेल. वेळ / अंतरानुसार गुणांचा तक्ता प्रत्येक भरतीच्या अधिकृत जाहिरातीत दिला जातो.</p>
          <div class="trk-grid">${M.ev.map(([k, t, mx]) => `<label>${t} (कमाल ${mx})<input type="number" inputmode="numeric" min="0" max="${mx}" data-ev="${k}" value="${esc(V[k] ?? "")}"></label>`).join("")}
          <label>लेखी परीक्षेचे गुण (100 पैकी, ऐच्छिक)<input type="number" inputmode="numeric" min="0" max="100" data-ev="wr" value="${esc(V.wr ?? "")}"></label></div>
          <div class="trk-top" style="margin-top:10px"><label>प्रवर्ग<select id="pf-cat">${catOpts}</select></label><label>तुलना करा: मागील कटऑफ<select id="pf-unit"><option value="">लोड होत आहे…</option></select></label></div>
          <div id="pf-out" aria-live="polite"></div>
          <p class="sub" style="font-size:.85rem">नियम: ${m === "srpf" ? "मैदानी चाचणी 100 गुण (5 किमी 50, 100 मी 25, गोळाफेक 25)" : m === "pc" ? "मैदानी चाचणी 50 गुण (धावणे 30, गोळाफेक 20); याशिवाय 50 गुणांची वाहनचालक कौशल्य चाचणी (किमान 40%), जिचे गुण अंतिम यादीत धरले जात नाहीत" : "मैदानी चाचणी 50 गुण (धावणे 20, 100 मी 15, गोळाफेक 15)"}. मैदानी चाचणीत किमान 50% गुण आवश्यक; त्यानंतर प्रवर्गनिहाय रिक्त पदांच्या 1:${m === "pc" ? "15" : "10"} प्रमाणात लेखी परीक्षेसाठी बोलावले जाते. लेखी परीक्षेत किमान 40% गुण अनिवार्य. अंतिम गुणवत्ता यादी मैदानी + लेखी गुणांवर. (शासन राजपत्र, 23 जून 2022)</p>`;
        $("pf-cat").value = S.cat || "OPEN";
        const calc = () => {
          box.querySelectorAll("[data-ev]").forEach((e) => (V[e.dataset.ev] = e.value)); S.cat = $("pf-cat").value; S.unit = $("pf-unit").value || S.unit; LS.set("vd-pv-field", S);
          let f = 0, fill = 0; const L = [];
          M.ev.forEach(([k, t, mx]) => { const x = n(V[k]); if (isFinite(x)) { fill++; f += Math.max(0, Math.min(mx, x)); } });
          const wr = n(V.wr), half = M.max / 2;
          if (fill) L.push(ok(f >= half, `मैदानी चाचणी: <b>${f} / ${M.max}</b> (किमान ${half} आवश्यक)${f < half ? `; अजून ${half - f} गुण हवेत` : ""}`));
          if (isFinite(wr)) L.push(ok(wr >= 40, `लेखी परीक्षा: <b>${wr} / 100</b> (किमान 40 आवश्यक)`));
          const tot = f + (isFinite(wr) ? wr : 0), TM = M.max + 100;
          if (fill && isFinite(wr)) L.push(info(`एकूण: <b>${tot} / ${TM}</b>`));
          const u = CUT && CUT.units.find((x) => x.id === $("pf-unit").value);
          if (u && fill) {
            const rows = u.rows.filter((r) => r[0] === S.cat), g = rows.find((r) => r[1] === "सर्वसाधारण");
            if (u.max === TM && g) { const need = g[3] - f; L.push(isFinite(wr) ? ok(tot >= g[3], `${esc(u.unit)} (${u.year}) ${esc(CATS.find((c) => c[0] === S.cat)[1])} सर्वसाधारण कटऑफ: <b>${g[3]}</b>; तुमचे एकूण ${tot}`) : info(`${esc(u.unit)} (${u.year}) कटऑफ ${g[3]} गाठण्यासाठी लेखी परीक्षेत किमान <b>${Math.max(40, need)}</b> गुण लागतील`)); }
            else if (u.max === M.max && g) L.push(ok(f >= g[3], `${esc(u.unit)} (${u.year}): लेखीसाठी 1:10 यादीत ${esc(CATS.find((c) => c[0] === S.cat)[1])} प्रवर्गातील सर्वात कमी मैदानी गुण <b>${g[3]}</b>; तुमचे ${f}`));
            else if (!g) L.push(info("निवडलेल्या यादीत या प्रवर्गाची सर्वसाधारण (समांतर आरक्षणाशिवाय) नोंद नाही."));
          }
          $("pf-out").innerHTML = L.length ? `<ul class="pv-list">${L.join("")}</ul>` : `<p class="sub">गुण भरा.</p>`;
        };
        loadCut().then((d) => {
          const us = d.units.filter((u) => u.post === M.post);
          $("pf-unit").innerHTML = us.length ? us.map((u) => `<option value="${u.id}">${esc(u.unit)}, ${u.year}: ${u.max === M.max + 100 ? "अंतिम / निवड यादी" : "लेखीसाठी पात्रता"}</option>`).join("") : `<option value="">या पदासाठी कटऑफ यादी उपलब्ध नाही</option>`;
          if (S.unit && us.some((u) => u.id === S.unit)) $("pf-unit").value = S.unit; calc();
        }).catch(() => { $("pf-unit").innerHTML = `<option value="">कटऑफ लोड झाले नाहीत</option>`; });
        box.oninput = box.onchange = calc; calc();
      };
      $("pf-mode").onclick = (e) => { const b = e.target.closest("[data-pfm]"); if (!b) return; $("pf-mode").querySelectorAll("[data-pfm]").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(b.dataset.pfm); };
      draw(S.m || "ps");
    }

    /* ---- 3. धावण्याचा सराव ट्रॅकर ---- */
    const RT = { r1600: ["1600 मी (पोलीस, पुरुष)", 1.6], r800: ["800 मी (पोलीस, महिला)", 0.8], r16: ["1.6 किमी (अग्निवीर)", 1.6], r5k: ["5 किमी (SRPF)", 5], r100: ["100 मी स्प्रिंट", 0.1], free: ["इतर / लांब धाव", 0] };
    function drawRun() {
      const D = LS.get("vd-pv-run", []);
      $("pv-run").innerHTML = card("🏃 धावण्याचा सराव ट्रॅकर", `
        <p class="sub" style="margin-top:0">प्रत्येक धावेची नोंद करा: अंतर आणि वेळ. तुमची सर्वोत्तम वेळ, प्रति किमी वेग, आठवड्याचे एकूण किमी आणि प्रगतीचा आलेख आपोआप दिसेल. नोंदी फक्त या फोन / ब्राउझरमध्ये राहतात.</p>
        <div class="trk-grid">
          <label>तारीख<input type="date" id="pr-d" value="${today()}"></label>
          <label>प्रकार<select id="pr-t">${Object.entries(RT).map(([k, r]) => `<option value="${k}">${r[0]}</option>`).join("")}</select></label>
          <label>अंतर (किमी)<input type="number" inputmode="decimal" id="pr-km" min="0.05" max="50" step="0.01" placeholder="उदा. 3"></label>
          <label>वेळ (मिनिट:सेकंद)<input type="text" inputmode="decimal" id="pr-tm" placeholder="उदा. 5:48 किंवा 13.5"></label>
        </div>
        <div class="mk-row" style="margin-top:10px"><button class="btn primary" type="button" id="pr-save">✔ धाव जतन करा</button></div>
        <p class="trk-msg" id="pr-msg" role="status"></p>`) + `<div id="pr-sum"></div>`;
      const setKm = () => { const r = RT[$("pr-t").value]; if (r[1]) $("pr-km").value = r[1]; else if (!$("pr-km").value || Object.values(RT).some((x) => +x[1] === +$("pr-km").value)) $("pr-km").value = ""; $("pr-tm").placeholder = $("pr-t").value === "r100" ? "सेकंद, उदा. 13.4" : "मिनिट:सेकंद, उदा. 5:48"; };
      $("pr-t").onchange = setKm; setKm();
      $("pr-save").onclick = () => {
        const t = $("pr-t").value, km = n($("pr-km").value); let s = parseT($("pr-tm").value);
        if (!isFinite(km) || km <= 0 || !isFinite(s) || s <= 0) { $("pr-msg").textContent = "अंतर आणि वेळ नीट भरा (उदा. 5:48)."; return; }
        const pace = s / km; if (pace < 100 || pace > 1500) { $("pr-msg").textContent = "हा वेग शक्य वाटत नाही; वेळ मिनिट:सेकंद स्वरूपात भरा."; return; }
        D.push({ d: $("pr-d").value || today(), t, km: +km.toFixed(2), s: Math.round(s * 10) / 10 }); D.sort((a, b) => a.d.localeCompare(b.d)); LS.set("vd-pv-run", D);
        $("pr-msg").textContent = "✔ जतन झाले."; $("pr-tm").value = ""; sum();
      };
      const sum = () => {
        if (!D.length) { $("pr-sum").innerHTML = card("📈 माझी प्रगती", `<p class="sub">अजून नोंद नाही. पहिली धाव नोंदवा.</p>`); return; }
        const best = {}; D.forEach((r) => { if (r.t !== "free" && (!best[r.t] || r.s < best[r.t].s)) best[r.t] = r; });
        const bestRows = Object.entries(best).map(([k, r]) => [RT[k][0], `<b>${r.t === "r100" ? r.s + " से" : sec2(r.s)}</b>`, r.d.split("-").reverse().join("-"), r.t === "r16" ? (r.s <= 330 ? "गट I (60 गुण)" : r.s <= 375 ? AG_RUN.find((g) => r.s <= g[0])[2].split(" (")[0] + " (" + AG_RUN.find((g) => r.s <= g[0])[1] + " गुण)" : "6:15 पेक्षा जास्त") : "—"]);
        const wk = {}, mon = (d) => { const x = new Date(d); const k = new Date(x - ((x.getDay() + 6) % 7) * 864e5); return k.toISOString().slice(0, 10); };
        D.forEach((r) => { const k = mon(r.d); wk[k] = (wk[k] || 0) + r.km; });
        const wks = Object.keys(wk).sort().slice(-8), mxk = Math.max(...wks.map((k) => wk[k]), 1);
        const bars = `<svg viewBox="0 0 320 120" style="width:100%;max-width:520px" role="img" aria-label="आठवड्याचे एकूण किमी">${wks.map((k, i) => { const h = (wk[k] / mxk) * 80, x = 10 + i * 38; return `<rect x="${x}" y="${95 - h}" width="26" height="${h}" rx="3" fill="var(--accent)"></rect><text x="${x + 13}" y="${90 - h}" font-size="10" text-anchor="middle" fill="currentColor">${wk[k].toFixed(1)}</text><text x="${x + 13}" y="110" font-size="9" text-anchor="middle" fill="currentColor">${k.slice(8)}/${k.slice(5, 7)}</text>`; }).join("")}</svg>`;
        const mainT = ["r1600", "r16", "r800", "r5k"].find((k) => D.filter((r) => r.t === k).length >= 2);
        let line = "";
        if (mainT) {
          const P = D.filter((r) => r.t === mainT).slice(-12), mn = Math.min(...P.map((r) => r.s)), mx = Math.max(...P.map((r) => r.s)), sp = Math.max(mx - mn, 10);
          const pts = P.map((r, i) => [15 + (i * 290) / Math.max(P.length - 1, 1), 15 + ((r.s - mn) / sp) * 80]);
          line = `<h4 style="margin:.6rem 0 .2rem">${RT[mainT][0]}: शेवटच्या ${P.length} धावा (खाली जाणारी रेषा = वेळ कमी = प्रगती)</h4><svg viewBox="0 0 320 120" style="width:100%;max-width:520px" role="img" aria-label="वेळेचा आलेख"><polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="${pts.map((p) => p.join(",")).join(" ")}"></polyline>${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="var(--accent)"></circle><text x="${p[0]}" y="${p[1] + 15}" font-size="9" text-anchor="middle" fill="currentColor">${sec2(P[i].s)}</text>`).join("")}</svg>`;
        }
        const last = D.slice(-10).reverse();
        $("pr-sum").innerHTML = card("📈 माझी प्रगती", (bestRows.length ? `<h4 style="margin:.2rem 0">🏅 माझी सर्वोत्तम वेळ</h4>` + tbl(["प्रकार", "सर्वोत्तम वेळ", "तारीख", "अग्निवीर गुण"], bestRows) : "") +
          `<h4 style="margin:.6rem 0 .2rem">आठवड्याचे एकूण अंतर (किमी)</h4>${bars}${line}`) +
          card("🗒️ अलीकडील धावा", tbl(["तारीख", "प्रकार", "अंतर", "वेळ", "वेग / किमी", ""], last.map((r) => [r.d.split("-").reverse().join("-"), RT[r.t][0], r.km + " किमी", r.t === "r100" ? r.s + " से" : sec2(r.s), sec2(r.s / r.km), `<button class="btn" type="button" data-rdel="${D.indexOf(r)}" aria-label="नोंद काढा">✕</button>`])) +
          `<p class="sub" style="font-size:.85rem">आठवड्याचे एकूण अंतर दर आठवड्याला 10% पेक्षा जास्त वाढवू नका आणि आठवड्यात किमान एक दिवस विश्रांती घ्या.</p>`);
        $("pr-sum").querySelectorAll("[data-rdel]").forEach((b) => (b.onclick = () => { D.splice(+b.dataset.rdel, 1); LS.set("vd-pv-run", D); sum(); }));
      };
      sum();
    }

    /* ---- 4. आहार व व्यायाम मार्गदर्शन ---- */
    function drawFit() {
      const pace = [[300, "5:00"], [310, "5:10"], [330, "5:30"], [345, "5:45"], [360, "6:00"], [375, "6:15"]];
      $("pv-fit").innerHTML =
        card("🔗 पोलीस भरतीसाठी तयार मार्गदर्शन", `<div class="mk-row" style="flex-wrap:wrap">
          <button class="btn" type="button" data-go="plan">📅 12 आठवड्यांचा वर्कआऊट</button><button class="btn" type="button" data-go="fit">🏃 मैदानी चाचणी तंत्र</button>
          <button class="btn" type="button" data-go="diet">🥗 आहार, पोषण व प्रोटीन कॅल्क्युलेटर</button><button class="btn" type="button" data-go="trk">📝 दैनंदिन सराव व आहार ट्रॅकर</button></div>`) +
        card("⏱️ 1600 मी / 1.6 किमी: वेळेनुसार प्रत्येक 400 मीटरचा वेग", `<p class="sub" style="margin-top:0">400 मीटरच्या मैदानावर (एक फेरी) सराव करताना ठरलेल्या वेळेसाठी प्रत्येक फेरी किती सेकंदात पूर्ण करावी ते पाहा. पहिली फेरी फार वेगात धावू नका; समान वेग ठेवा.</p>` +
          tbl(["लक्ष्य वेळ (1.6 किमी)", "प्रत्येक 400 मी फेरी", "प्रति किमी वेग"], pace.map(([s, t]) => [t + (s === 330 ? " (अग्निवीर गट I)" : s === 375 ? " (अग्निवीर कमाल)" : ""), Math.round(s / 4) + " सेकंद", sec2(s / 1.6)]))) +
        card("🎖️ अग्निवीर शारीरिक चाचणीची तयारी", `<ul class="pv-list">
          <li>💪 <b>पुल-अप्स (10 = 40 गुण):</b> सुरुवातीला बारला 20 ते 30 सेकंद लटकणे (डेड हँग), नंतर उडी मारून वर जाऊन हळू खाली येणे (निगेटिव्ह, 3 ते 5 सेकंद), मग सलग प्रयत्न. आठवड्यात 3 दिवस, मधे विश्रांती. प्रत्येक पुल-अपमध्ये हनुवटी बारच्या वर आणि हात पूर्ण सरळ करून खाली यावे.</li>
          <li>🦘 <b>9 फूट खड्डा उडी:</b> धावत येऊन एका पायावर जोर देऊन उडी. लांब उडीचा सराव, स्क्वॅट्स, लंजेस आणि दोरीवरच्या उड्यांनी पायांची ताकद वाढते. मऊ जमिनीवरच सराव करा.</li>
          <li>⚖️ <b>झिगझॅग बॅलन्स:</b> जमिनीवर काढलेल्या अरुंद पट्टीवर किंवा कमी उंचीच्या बीमवर नजर समोर ठेवून चालण्याचा रोज सराव. एका पायावर उभे राहण्याचा सराव (30 ते 60 सेकंद) उपयोगी.</li>
          <li>🏃 <b>1.6 किमी (5:30 = 60 गुण):</b> आठवड्यात 2 दिवस सलग हलकी लांब धाव, 1 दिवस 400 मी वेगवान फेऱ्या (मधे 2 मिनिटे चालणे), 1 दिवस वेळ लावून पूर्ण 1.6 किमी. वरचा तक्ता वापरा.</li></ul>`) +
        card("🍽️ आहार: थोडक्यात", `<ul class="pv-list">
          <li>घरचे संतुलित जेवण: भाकरी / चपाती / भात (ऊर्जा) + डाळ, उसळ, दूध, दही, अंडी (प्रथिने) + भाज्या व फळे.</li>
          <li>रोजच्या सरावासाठी प्रथिने साधारण 1.2 ते 1.7 ग्रॅम प्रति किलो वजन; तुमची नेमकी गरज "आहार व पोषण" मधील प्रोटीन कॅल्क्युलेटरने काढा.</li>
          <li>धावण्याआधी 1 ते 2 तास हलका नाश्ता (केळी, पोहे); धावल्यानंतर तासाभरात प्रथिनयुक्त जेवण. पाणी भरपूर.</li>
          <li>अग्निवीरसाठी वजन उंचीच्या प्रमाणात असावे; "शारीरिक पात्रता कॅल्क्युलेटर" मध्ये तुमचे वजन तक्त्यानुसार तपासा.</li>
          <li>स्टिरॉइड्स, इंजेक्शने किंवा अनोळखी पावडर कधीही घेऊ नका: आरोग्याला धोका आणि वैद्यकीय तपासणीत अडचण.</li></ul>`);
      $("pv-fit").querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => { const c = document.querySelector(`#pb-tabs [data-pbt="${b.dataset.go}"]`); if (c) c.click(); }));
    }

    /* ---- 5. जिल्हानिहाय मागील कटऑफ ---- */
    function drawCut() {
      loadCut().then((d) => {
        const S = LS.get("vd-pv-cut", {}), dists = [...new Set(d.units.map((u) => u.dist))];
        $("pv-cut").innerHTML = card("📊 जिल्हानिहाय मागील कटऑफ (अधिकृत निवड याद्यांवरून)", `
          <p class="sub" style="margin-top:0">महाराष्ट्र पोलीस संकेतस्थळावर प्रसिद्ध झालेल्या विविध वर्षांच्या अधिकृत निवड / पात्रता याद्यांतील गुणांवरून काढलेले कटऑफ. <b>कटऑफ = त्या प्रवर्गात निवड झालेल्या शेवटच्या उमेदवाराचे गुण.</b> सरावाचे ध्येय ठरवण्यासाठी याचा उपयोग करा; पुढील भरतीत जागा व स्पर्धेनुसार कटऑफ बदलतो.</p>
          <div class="trk-top"><label>जिल्हा<select id="pc-dist">${dists.map((x) => `<option>${esc(x)}</option>`).join("")}</select></label><label>यादी<select id="pc-unit"></select></label><label>समांतर आरक्षण<select id="pc-par"><option value="g">फक्त सर्वसाधारण</option><option value="a">सर्व (महिला, माजी सैनिक, खेळाडू…)</option></select></label></div>
          <div id="pc-out"></div>`);
        if (S.dist && dists.includes(S.dist)) $("pc-dist").value = S.dist; if (S.par) $("pc-par").value = S.par;
        const fillU = () => { const us = d.units.filter((u) => u.dist === $("pc-dist").value); $("pc-unit").innerHTML = us.map((u) => `<option value="${u.id}">${esc(u.unit)} · ${esc(u.year)} · ${esc(u.post)}: ${esc(u.stage.split(" (")[0].split(":")[0])}</option>`).join(""); if (S.unit && us.some((u) => u.id === S.unit)) $("pc-unit").value = S.unit; };
        const show = () => {
          Object.assign(S, { dist: $("pc-dist").value, unit: $("pc-unit").value, par: $("pc-par").value }); LS.set("vd-pv-cut", S);
          const u = d.units.find((x) => x.id === S.unit); if (!u) return;
          const rows = u.rows.filter((r) => S.par === "a" || r[1] === "सर्वसाधारण");
          $("pc-out").innerHTML = `<p class="sub"><b>${esc(u.unit)}</b> · ${esc(u.post)} भरती ${u.year} · ${esc(u.stage)} · प्रसिद्धी: ${esc(u.date)} · यादीतील उमेदवार: ${u.n ?? "उपलब्ध नाही"}${u.advertised ? ` · जाहिरातीत जागा: ${u.advertised}` : ""}</p>${u.source_url ? `<p class="sub"><a href="${esc(u.source_url)}" target="_blank" rel="noopener noreferrer">मूळ अधिकृत PDF</a></p>` : ""}` +
            tbl(["प्रवर्ग", "समांतर आरक्षण", "उमेदवार", `कटऑफ (${u.max} पैकी)`, "सर्वाधिक गुण"], rows.map((r) => [esc(d.cats[r[0]] || r[0]), esc(r[1]), r[2] ?? "—", `<b>${r[3]}</b>`, r[4] ?? "—"])) +
            (u.max === 50 || u.max === 100 ? `<p class="sub" style="font-size:.85rem">ही यादी लेखी परीक्षेसाठी पात्र उमेदवारांची आहे; त्यामुळे इथे प्रवर्गानुसार यादीतील सर्वात कमी मैदानी गुण दिले आहेत.</p>` : "");
        };
        $("pc-dist").onchange = () => { S.unit = ""; fillU(); show(); }; $("pc-unit").onchange = show; $("pc-par").onchange = show;
        fillU(); show();
        $("pv-cut").insertAdjacentHTML("beforeend", `<p class="sub" style="font-size:.85rem">स्रोत: <a href="${d.src_url}" target="_blank" rel="noopener">${esc(d.src)}</a>. इतर जिल्ह्यांच्या अधिकृत याद्या उपलब्ध झाल्यावर इथे जोडल्या जातील.</p>${d.pendingSources?.length ? `<p class="sub">पुढील घटकांच्या अधिकृत याद्या (कटऑफची आकडेवारी पडताळणे बाकी): ${d.pendingSources.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.district)}</a>`).join(" · ")}</p>` : ""}`);
      }).catch(() => { $("pv-cut").innerHTML = `<p class="empty">कटऑफ लोड झाले नाहीत. इंटरनेट कनेक्शन तपासा.</p>`; });
    }

    /* ---- 6. वैद्यकीय पात्रतेचे अधिकृत निकष ---- */
    function drawMed() {
      $("pv-med").innerHTML =
        card("👮 महाराष्ट्र पोलीस शिपाई: वैद्यकीय तपासणी", `<ul class="pv-list">
          <li><b>सेवाप्रवेश नियम 2011, नियम 6:</b> निवड झालेल्या उमेदवारांची वैद्यकीय तपासणी होते. त्यात <b>तिरळेपणा (स्क्विंट), रंगांधळेपणा, गुडघे एकमेकांना घासणे (नॉक-नी), सपाट तळवे (फ्लॅट फूट), त्वचेचे व छातीचे आजार</b> यांची तपासणी आणि पोलीस महासंचालक ठरवतील त्या इतर चाचण्या होतात.</li>
          <li>वैद्यकीयदृष्ट्या अपात्र ठरलेल्या उमेदवाराची नियुक्ती होत नाही.</li>
          <li>तात्पुरत्या निवड यादीतील उमेदवारांची मूळ कागदपत्रे पडताळणी झाल्यावर वैद्यकीय तपासणी होते. वैद्यकीय तपासणी झाली म्हणजे नियुक्तीचा हक्क मिळत नाही.</li>
          <li>चारित्र्य पडताळणी अहवाल, समांतर आरक्षणाच्या प्रमाणपत्राची पडताळणी आणि वैद्यकीय तपासणी या तिन्ही पूर्ण झाल्यानंतरच नियुक्ती आदेश दिले जातात.</li>
          <li>वैद्यकीय तपासणीला जाताना सोबत 2 रंगीत पासपोर्ट फोटो आणि प्रवेशपत्र नेण्याची सूचना असते; दिलेल्या दिवशीच हजर राहावे.</li></ul>
          <p class="sub" style="font-size:.85rem">आधार: महाराष्ट्र पोलीस शिपाई (सेवाप्रवेश) नियम 2011; पोलीस अधीक्षक, ठाणे ग्रामीण यांची भरती 2024-25 वैद्यकीय तपासणी सूचना (13 मे 2026, mahapolice.gov.in).</p>`) +
        card("🎖️ अग्निवीर (भूदल): वैद्यकीय तपासणी", `<ul class="pv-list">
          <li>शारीरिक क्षमता चाचणी आणि मोजमाप (उंची, वजन, छाती) पात्र झालेल्यांची वैद्यकीय तपासणी रॅलीच्या ठिकाणी सैन्याचे वैद्यकीय पथक सैन्याच्या वैद्यकीय मानकांनुसार करते.</li>
          <li>कमी किंवा जास्त वजन असलेल्या उमेदवारांची पुन्हा तपासणी होते; वजनामुळे अपात्र ठरल्यास 21 दिवसांत जवळच्या मिलिटरी / कमांड / बेस हॉस्पिटलमध्ये पुनर्तपासणीची संधी मिळते.</li>
          <li>रॅलीत अपात्र ठरलेल्यांना तज्ज्ञ डॉक्टरांकडून पुनर्तपासणीसाठी 21 दिवसांची मुदत असते. पुनर्तपासणीनंतर अपील किंवा पुन्हा तपासणीची तरतूद नाही.</li>
          <li><b>कॉन्टॅक्ट लेन्स वापरण्यास परवानगी नाही.</b></li>
          <li>रॅलीपूर्वी स्वतःची तपासणी करून घ्यावी, विशेषतः <b>सपाट तळवे, कमी दृष्टी, शारीरिक व्यंग</b> आणि मोजमाप. कानातील मळ डॉक्टरांकडून साफ करून घ्यावा.</li>
          <li><b>टॅटू:</b> धार्मिक भावनेचे कायमचे टॅटू फक्त हाताच्या आतील बाजूस (कोपर ते मनगट) आणि हाताच्या मागील बाजूस (तळव्याची उलटी बाजू) चालतात; शरीराच्या इतर भागावर कायमचा टॅटू असल्यास पुढील निवडीतून बाद. आदिवासी उमेदवारांसाठी परंपरेनुसार टॅटूचे प्रमाणपत्र (DC / DM / SDM) आवश्यक.</li>
          <li>रॅलीतील वैद्यकीय तपासणी आणि प्रशिक्षणासाठी पाठवणे यांत 270 दिवस किंवा जास्त अंतर पडल्यास पुन्हा तपासणी होते.</li>
          <li>वैद्यकीय तपासणीत पात्र होणे म्हणजे नोकरीची हमी नाही. सशस्त्र दलांतून कोणत्याही कारणाने काढलेले उमेदवार पात्र नाहीत.</li></ul>
          <p class="sub" style="font-size:.85rem">आधार: भारतीय सैन्य, अग्निवीर भरती अधिसूचना, भरती वर्ष 2027 (भरती रॅली व वैद्यकीय तपासणी).</p>`) +
        card("✅ तपासणीपूर्वी स्वतः करायची तयारी", `<ul class="pv-list">
          <li>नेत्रतज्ज्ञांकडून दृष्टी व रंग ओळख तपासा; चष्मा असल्यास भरतीच्या जाहिरातीतील दृष्टीचे निकष पाहा.</li>
          <li>ओल्या पायाचा ठसा कागदावर घेऊन तळवा सपाट आहे का पाहा; शंका असल्यास अस्थिरोगतज्ज्ञांचा सल्ला घ्या.</li>
          <li>दात, कान, त्वचेचे छोटे आजार आधीच उपचार करून बरे करा. जुन्या आजार / शस्त्रक्रियेची कागदपत्रे सोबत ठेवा आणि माहिती लपवू नका.</li></ul>`);
    }

    const DRAW = { elig: drawElig, field: drawField, run: drawRun, fit: drawFit, cut: drawCut, med: drawMed }, done = {};
    const pick = (id) => { root.querySelectorAll(".pv-pane").forEach((p) => (p.hidden = p.id !== "pv-" + id)); root.querySelectorAll("[data-pvt]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pvt === id)); if (!done[id]) { done[id] = 1; DRAW[id](); } };
    $("pv-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-pvt]"); if (b) pick(b.dataset.pvt); });
    const SUBS = { vishesh: "elig", patrata: "elig", gun: "field", dhav: "run", aahar: "fit", cutoff: "cut", vaidyakiya: "med" };
    let started = false;
    const open = () => {
      const [h0, sub] = location.hash.slice(1).split("/"); if (h0 !== "policebharti") return;
      if (SUBS[sub]) { const c = document.querySelector('#pb-tabs [data-pbt="vishesh"]'); if (c) c.click(); pick(SUBS[sub]); started = true; }
    };
    $("pb-tabs").addEventListener("click", (e) => { const b = e.target.closest('[data-pbt="vishesh"]'); if (b && !started) { started = true; pick("elig"); } });
    window.addEventListener("hashchange", open); setTimeout(open, 60);
  })();
  /* ---------- पोलीस भरती: दैनंदिन सराव व आहार ट्रॅकर ---------- */
  (function tracker() {
    if (!$("pb-trk")) return;
    const KEY = "vd-pb-trk";
    const DIET = [["bf", "सकाळचा पौष्टिक नाश्ता"], ["lu", "दुपारचे पूर्ण जेवण"], ["di", "रात्रीचे हलके जेवण"], ["pr", "डाळ / कडधान्ये / मोड आलेली कडधान्ये"], ["mi", "दूध / दही / ताक"], ["fr", "हंगामी फळे"], ["gr", "हिरव्या पालेभाज्या"], ["nj", "तेलकट / जंक फूड / कोल्ड्रिंक टाळले"]];
    const NUMK = ["km", "s100", "shot", "push", "squat", "pull", "mins", "sleep", "wt"];
    let S = { sex: "m", days: {} };
    try { const v = JSON.parse(localStorage.getItem(KEY) || "null"); if (v && v.days) S = v; } catch (e) {}
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { return false; } };
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const today = () => iso(new Date());
    const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); };
    const parseT = (s) => { s = String(s || "").trim().replace(":", "."); if (!s) return null; const m = s.match(/^(\d{1,2})(?:\.(\d{1,2}))?$/); if (!m) return NaN; const sec = m[2] ? (m[2].length === 1 ? +m[2] * 10 : +m[2]) : 0; if (sec > 59) return NaN; return +m[1] * 60 + sec; };
    const fmtT = (t) => t == null ? "" : `${Math.floor(t / 60)}.${String(t % 60).padStart(2, "0")}`;
    const fN = (x, d = 1) => x == null || x === "" ? "–" : num.format(Math.round(x * 10 ** d) / 10 ** d);
    const fD = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
    const dLbl = (s) => fD.format(new Date(s + "T12:00:00"));
    const dietPct = (r) => r && r.diet ? Math.round(100 * DIET.filter(([k]) => r.diet[k]).length / DIET.length) : null;
    $("trk-diet").innerHTML = DIET.map(([k, l]) => `<label><input type="checkbox" data-d="${k}"> ${l}</label>`).join("");
    const inputs = [...document.querySelectorAll("#pb-trk [data-k]")];
    let water = 0, wipeArm = 0;
    const setWater = (n) => { water = Math.max(0, Math.min(30, n)); $("trk-w").textContent = num.format(water); };
    $("trk-wm").onclick = () => setWater(water - 1); $("trk-wp").onclick = () => setWater(water + 1);
    const setSexLbl = () => { $("trk-long-l").textContent = (S.sex === "f" ? "800" : "1600") + " मी. वेळ (मिनिट.सेकंद)"; };
    $("trk-sex").value = S.sex || "m"; setSexLbl();
    $("trk-sex").onchange = () => { S.sex = $("trk-sex").value; save(); setSexLbl(); summary(); };
    const msg = (t, bad) => { const m = $("trk-msg"); m.textContent = t; m.style.color = bad ? "var(--warn)" : ""; };
    function load(d) {
      const r = S.days[d] || {};
      inputs.forEach((i) => (i.value = i.dataset.k === "long" ? fmtT(r.long) : (r[i.dataset.k] ?? "")));
      document.querySelectorAll("#trk-diet [data-d]").forEach((c) => (c.checked = !!(r.diet && r.diet[c.dataset.d])));
      setWater(r.water || 0); $("trk-rest").checked = !!r.rest; $("trk-note").value = r.note || "";
      $("trk-del").hidden = !S.days[d];
      $("trk-save").textContent = d === today() ? "✔ आजची नोंद जतन करा" : `✔ ${dLbl(d)} ची नोंद जतन करा`;
      msg("");
    }
    $("trk-date").max = today(); $("trk-date").value = today(); load(today());
    $("trk-date").onchange = () => { const d = $("trk-date").value; if (!d) return; if (d > today()) { $("trk-date").value = today(); } load($("trk-date").value); };
    $("trk-save").onclick = () => {
      const d = $("trk-date").value || today(); const r = {};
      for (const i of inputs) {
        const k = i.dataset.k, v = i.value.trim(); if (!v) continue;
        if (k === "long") { const t = parseT(v); if (!t || isNaN(t) || t < 120 || t > 1500) { msg("धावण्याची वेळ मिनिट.सेकंद अशी लिहा, उदा. 5.45 (5 मिनिटे 45 सेकंद).", true); i.focus(); return; } r.long = t; continue; }
        const n = parseFloat(v); if (isNaN(n) || n < 0) { msg("संख्या तपासा.", true); i.focus(); return; } r[k] = n;
      }
      const diet = {}; document.querySelectorAll("#trk-diet [data-d]").forEach((c) => { if (c.checked) diet[c.dataset.d] = 1; });
      if (Object.keys(diet).length) r.diet = diet; if (water) r.water = water; if ($("trk-rest").checked) r.rest = 1;
      const note = $("trk-note").value.trim(); if (note) r.note = note.slice(0, 200);
      if (!Object.keys(r).length) { msg("काहीतरी एक नोंद भरा.", true); return; }
      S.days[d] = r; if (!save()) { msg("या ब्राउझरमध्ये नोंद साठवता आली नाही (खाजगी / इनकॉग्निटो मोड असू शकतो).", true); return; }
      $("trk-del").hidden = false; msg("✔ नोंद जतन झाली. शाब्बास!"); summary();
    };
    $("trk-del").onclick = () => { const d = $("trk-date").value; delete S.days[d]; save(); load(d); msg("नोंद काढली."); summary(); };
    function streak() {
      let d = S.days[today()] ? today() : addDays(today(), -1), n = 0;
      while (S.days[d]) { n++; d = addDays(d, -1); } return n;
    }
    function summary() {
      const keys = Object.keys(S.days).sort(); const box = $("trk-sum");
      if (!keys.length) { box.innerHTML = `<p class="sub" style="margin:0">अजून एकही नोंद नाही. आजपासून सुरुवात करा; 7 दिवसांनी इथे तुमची प्रगती दिसेल.</p>`; return; }
      const last7 = [...Array(7)].map((_, i) => addDays(today(), -i)), wk = last7.map((d) => S.days[d]).filter(Boolean);
      const sum = (a, k) => a.reduce((s, r) => s + (+r[k] || 0), 0);
      const dp = wk.map(dietPct).filter((x) => x != null);
      const all = keys.map((k) => S.days[k]);
      const best = (k, lo) => { const v = all.map((r) => r[k]).filter((x) => x != null); return v.length ? (lo ? Math.min(...v) : Math.max(...v)) : null; };
      const longs = keys.filter((k) => S.days[k].long != null);
      let imp = "";
      if (longs.length >= 2) { const a = S.days[longs[0]].long, b = S.days[longs[longs.length - 1]].long, df = a - b; imp = `<p style="margin:8px 0 0">${S.sex === "f" ? "800" : "1600"} मी.: पहिल्या नोंदीत ${fmtT(a)}, शेवटच्या नोंदीत ${fmtT(b)} मिनिटे. ${df > 0 ? `<b style="color:var(--ok)">${num.format(df)} सेकंदांनी सुधारणा 👏</b>` : df < 0 ? `${num.format(-df)} सेकंदांनी मागे; विश्रांती, झोप व आहार तपासा.` : "वेळ तेवढीच आहे."}</p>`; }
      const wts = keys.filter((k) => S.days[k].wt != null);
      if (wts.length >= 2) { const a = S.days[wts[0]].wt, b = S.days[wts[wts.length - 1]].wt; imp += `<p style="margin:4px 0 0">वजन: ${fN(a)} → ${fN(b)} किलो (${b - a >= 0 ? "+" : "−"}${fN(Math.abs(b - a))}).</p>`; }
      const days14 = [...Array(14)].map((_, i) => addDays(today(), i - 13)), km14 = days14.map((d) => (S.days[d] && +S.days[d].km) || 0), mx = Math.max(1, ...km14);
      const st = (v, l) => `<div class="trk-stat"><b>${v}</b><span>${l}</span></div>`;
      box.innerHTML = `<div class="trk-stats">${st(num.format(streak()) + " दिवस", "सलग नोंदी")}${st(num.format(wk.filter((r) => !r.rest && (r.km || r.mins || r.push || r.squat || r.shot || r.s100 || r.long)).length) + " / 7", "या आठवड्यातील सरावाचे दिवस")}${st(fN(sum(wk, "km")) + " किमी", "7 दिवसांत धावणे")}${st(dp.length ? num.format(Math.round(dp.reduce((a, b) => a + b, 0) / dp.length)) + "%" : "–", "7 दिवसांचा सरासरी आहार गुण")}${st(best("long", 1) != null ? fmtT(best("long", 1)) : "–", "सर्वोत्तम " + (S.sex === "f" ? "800" : "1600") + " मी. (मि.से.)")}${st(best("s100", 1) != null ? fN(best("s100", 1), 2) + " से." : "–", "सर्वोत्तम 100 मी.")}${st(best("shot") != null ? fN(best("shot"), 2) + " मी." : "–", "सर्वोत्तम गोळाफेक")}${st(wk.filter((r) => r.sleep).length ? fN(sum(wk.filter((r) => r.sleep), "sleep") / wk.filter((r) => r.sleep).length) + " तास" : "–", "सरासरी झोप (7 दिवस)")}</div>${imp}
        <p style="margin:12px 0 4px;font-weight:600">मागील 14 दिवसांचे धावणे (किमी)</p><div class="trk-bars" aria-hidden="true">${km14.map((v, i) => `<div class="${v ? "" : "z"}" style="height:${Math.max(2, Math.round((v / mx) * 100))}%" title="${dLbl(days14[i])}: ${fN(v)} किमी"></div>`).join("")}</div><div class="trk-bl">${days14.map((d, i) => `<span>${i % 2 ? "" : new Date(d + "T12:00:00").getDate()}</span>`).join("")}</div>
        <p style="margin:12px 0 4px;font-weight:600">अलीकडील नोंदी <span class="sub" style="font-weight:400">(बदलण्यासाठी ओळीवर टॅप करा)</span></p>
        <div class="trk-wrap"><table class="trk-tbl"><thead><tr><th>तारीख</th><th>किमी</th><th>${S.sex === "f" ? "800" : "1600"} मी.</th><th>100 मी.</th><th>गोळा</th><th>आहार</th><th>पाणी</th><th>झोप</th></tr></thead><tbody>${keys.slice(-30).reverse().map((k) => { const r = S.days[k], p = dietPct(r); return `<tr data-trd="${k}"><td>${dLbl(k)}${r.rest ? " 💤" : ""}</td><td>${fN(r.km)}</td><td>${r.long != null ? fmtT(r.long) : "–"}</td><td>${fN(r.s100, 2)}</td><td>${fN(r.shot, 2)}</td><td>${p != null ? num.format(p) + "%" : "–"}</td><td>${r.water ? num.format(r.water) : "–"}</td><td>${fN(r.sleep)}</td></tr>`; }).join("")}</tbody></table></div>
        <p class="sub" style="margin:8px 0 0">आठवड्यातून किमान एक दिवस विश्रांती घ्या. वेळ अचानक खूप घसरत असेल किंवा वेदना जाणवत असतील तर सराव कमी करून डॉक्टरांचा सल्ला घ्या.</p>`;
    }
    $("trk-sum").addEventListener("click", (e) => { const tr = e.target.closest("[data-trd]"); if (!tr) return; $("trk-date").value = tr.dataset.trd; load(tr.dataset.trd); $("trk-date").scrollIntoView({ behavior: "smooth", block: "center" }); });
    $("trk-exp").onclick = () => saveFile(`police-tracker-${today()}.json`, JSON.stringify(S), "application/json");
    $("trk-csv").onclick = () => {
      const H = ["तारीख", "धावणे किमी", (S.sex === "f" ? "800" : "1600") + " मी. वेळ", "100 मी. सेकंद", "गोळाफेक मीटर", "पुश-अप्स", "स्क्वॅट्स", "पुल-अप्स", "व्यायाम मिनिटे", "झोप तास", "वजन किलो", "आहार %", "पाणी ग्लास", "विश्रांती", "टीप"];
      const q = (x) => `"${String(x ?? "").replace(/"/g, '""')}"`;
      const rows = Object.keys(S.days).sort().map((k) => { const r = S.days[k]; return [k, r.km, r.long != null ? fmtT(r.long) : "", r.s100, r.shot, r.push, r.squat, r.pull, r.mins, r.sleep, r.wt, dietPct(r) ?? "", r.water, r.rest ? "हो" : "", r.note].map(q).join(","); });
      saveFile(`police-tracker-${today()}.csv`, "﻿" + [H.map(q).join(","), ...rows].join("\r\n"), "text/csv");
    };
    $("trk-imp").onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const v = JSON.parse(await f.text()); if (!v || typeof v.days !== "object") throw 0; let n = 0;
        for (const [k, r] of Object.entries(v.days)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && r && typeof r === "object") { S.days[k] = r; n++; }
        if (v.sex === "m" || v.sex === "f") S.sex = v.sex; save(); $("trk-sex").value = S.sex; setSexLbl(); load($("trk-date").value); summary(); msg(`✔ ${num.format(n)} नोंदी परत आणल्या.`);
      } catch (err) { msg("ही बॅकअप फाइल वाचता आली नाही.", true); }
      e.target.value = "";
    };
    $("trk-wipe").onclick = () => {
      if (Date.now() - wipeArm > 5000) { wipeArm = Date.now(); $("trk-wipe").textContent = "खात्री आहे? पुन्हा दाबा"; setTimeout(() => ($("trk-wipe").textContent = "सर्व नोंदी पुसा"), 5000); return; }
      S.days = {}; save(); wipeArm = 0; $("trk-wipe").textContent = "सर्व नोंदी पुसा"; load($("trk-date").value); summary(); msg("सर्व नोंदी पुसल्या.");
    };
    summary();
  })();
  /* ---------- पूर्ण सराव परीक्षा व विषयवार सराव ---------- */
  (function mock() {
    const box = $("mk-box"); let POOL = null, timer = null;
    const SUBJ = [{ id: "mr", n: "मराठी व्याकरण", sets: ["marathi"], go: "sarav" }, { id: "ga", n: "अंकगणित", sets: ["ganit"], go: "sarav" }, { id: "bu", n: "बुद्धिमत्ता चाचणी", sets: ["buddhi"], go: "sarav" },
      { id: "gk", n: "सामान्य ज्ञान", sets: ["mpsc", "police", "talathi", "vidnyan", "bb-ib"], go: "gk" }, { id: "ca", n: "चालू घडामोडी", dq: true, go: "dainik" }];
    const PAT = [{ id: "std", n: "शिवदिशा सराव पद्धत", neg: "0" }, { id: "police", n: "पोलीस भरती पद्धत (100 प्रश्न / 90 मिनिटे, निगेटिव्ह नाही)", s: "पोलीस भरती पद्धत", min: 90, neg: "0" }, { id: "mpsc", n: "MPSC गट-ब / गट-क पूर्व पद्धत (100 प्रश्न / 60 मिनिटे, ¼ निगेटिव्ह)", s: "MPSC गट-ब/क पद्धत", min: 60, neg: "0.25" }, { id: "rajya", n: "MPSC राज्यसेवा पूर्व पद्धत (100 प्रश्न / 120 मिनिटे, ¼ निगेटिव्ह)", s: "राज्यसेवा पद्धत", min: 120, neg: "0.25" }, { id: "upsc", n: "UPSC पूर्व पद्धत (100 प्रश्न / 120 मिनिटे, ⅓ निगेटिव्ह)", s: "UPSC पद्धत", min: 120, neg: "0.3333" }];
    const MODES = { full: { n: "पूर्ण परीक्षा", per: 20, min: 90 }, mini: { n: "लघु परीक्षा", per: 10, min: 45 }, prac: { n: "विषयवार सराव", per: 20, min: 0 } };
    const sn = (id) => SUBJ.find((s) => s.id === id).n;
    const seen = () => new Set(LS.get("vd-mk-seen", []));
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const mmss = (s) => num.format(Math.floor(s / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const pick = (sid, n) => { const S = seen(); const all = shuffle(POOL[sid].slice()); return [...all.filter((q) => !S.has(hsh(q.q))), ...all.filter((q) => S.has(hsh(q.q)))].slice(0, n).map((q) => ({ ...q, s: sid })); };
    const markSeen = (qs) => { const S = seen(); qs.forEach((q) => S.add(hsh(q.q))); const arr = [...S]; LS.set("vd-mk-seen", arr.slice(-1500)); };
    const hist = () => LS.get("vd-mk-hist", []);
    function setup() {
      clearInterval(timer);
      const h = hist();
      box.innerHTML = `<div class="mk-set">
        <label>चाचणीचा प्रकार</label>
        <div class="mk-row" id="mk-modes">${Object.entries(MODES).map(([k, m], i) => `<button class="chip" type="button" data-mkm="${k}" aria-pressed="${i === 0}">${m.n}${m.min ? ` (${num.format(m.per * SUBJ.length)} प्रश्न, ${num.format(m.min)} मिनिटे)` : ` (${num.format(m.per)} प्रश्न, वेळेचे बंधन नाही)`}</button>`).join("")}</div>
        <div class="mk-row" id="mk-subw" hidden><label for="mk-sub">विषय:</label><select id="mk-sub">${SUBJ.map((s) => `<option value="${s.id}">${s.n} (${num.format(POOL[s.id].length)} प्रश्न)</option>`).join("")}</select></div>
        <div class="mk-row" id="mk-patw"><label for="mk-pat">परीक्षा पद्धत:</label><select id="mk-pat">${PAT.map((p) => `<option value="${p.id}">${p.n}</option>`).join("")}</select></div>
        <div class="mk-row" id="mk-negw"><label for="mk-neg">निगेटिव्ह मार्किंग:</label><select id="mk-neg"><option value="0">नाही</option><option value="0.25">चुकीच्या उत्तरासाठी ¼ गुण वजा (MPSC)</option><option value="0.3333">चुकीच्या उत्तरासाठी ⅓ गुण वजा (UPSC)</option></select></div>
        <label class="mk-row" style="font-weight:400" id="mk-fsw"><input type="checkbox" id="mk-fs" checked> प्रत्यक्ष परीक्षा मोड: पूर्ण स्क्रीन; परीक्षेदरम्यान दुसरे ॲप / टॅब उघडल्यास नोंद होते</label>
        <div><button class="btn" type="button" id="mk-go">▶ चाचणी सुरू करा</button></div>
        </div>` + (h.length ? `<h3 class="sec">माझे मागील निकाल</h3><table class="mk-tbl"><tr><th>दिनांक</th><th>प्रकार</th><th>गुण</th><th>कमकुवत विषय</th></tr>${h.slice(0, 10).map((r) => `<tr><td>${esc(fmt.format(new Date(r.d)))}</td><td>${esc(r.m)}</td><td>${num.format(r.sc)} / ${num.format(r.t)}</td><td>${esc(r.w || "—")}</td></tr>`).join("")}</table>` : "");
      let mode = "full";
      chipTabs("mk-modes", "mkm", (k) => { mode = k; $("mk-subw").hidden = k !== "prac"; $("mk-negw").hidden = $("mk-patw").hidden = $("mk-fsw").hidden = k === "prac"; });
      $("mk-pat").onchange = () => { const p = PAT.find((x) => x.id === $("mk-pat").value); if (p) $("mk-neg").value = p.neg; };
      $("mk-go").onclick = () => mode === "prac" ? practice($("mk-sub").value) : exam(mode, +$("mk-neg").value, $("mk-pat").value, $("mk-fs").checked);
    }
    function practice(sid) {
      const qs = pick(sid, MODES.prac.per); markSeen(qs); let done = 0, right = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="mk-back">← परत</button> <b>${esc(sn(sid))}</b>: ${num.format(qs.length)} प्रश्न. उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz" id="mk-pq">${qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div><p class="score" id="mk-ps"></p><p><button class="btn" type="button" id="mk-again">🔁 आणखी ${num.format(MODES.prac.per)} प्रश्न</button></p>`;
      $("mk-back").onclick = setup; $("mk-again").onclick = () => practice(sid);
      $("mk-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); srsWrong(q); }
        try { window.__mkPrac && window.__mkPrac(sid, k === q.a); } catch (e) {}
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर. " : "✘ चूक. "}${esc(q.e || "")}</p>`);
        if (++done === qs.length) $("mk-ps").textContent = `गुण: ${num.format(right)} / ${num.format(qs.length)} (${num.format(Math.round(right * 100 / qs.length))}%)`;
      };
    }
    function exam(mode, neg, pat, fs, old) {
      const P0 = PAT.find((p) => p.id === pat) || PAT[0], M = { ...MODES[mode] }; if (P0.min) { M.min = Math.round(P0.min * M.per * SUBJ.length / 100); M.n += " · " + P0.s; } const qs = old || SUBJ.flatMap((s) => pick(s.id, M.per)); markSeen(qs);
      const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = M.min * 60, armed = false; const rz = RZ.on("mk", { el: "mk-q", n: M.n, h: "pariksha", T: left, x: { mode, neg, pat, fs }, qs }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      let away = 0; const onVis = () => { if (document.hidden) away++; };
      document.addEventListener("visibilitychange", onVis);
      if (fs) { try { const r = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (r && r.catch) r.catch(() => {}); } catch (e) {} }
      box.innerHTML = `<div id="mk-q"></div><div class="mk-row"><button class="chip" type="button" id="mk-prev">← मागील</button><button class="chip" type="button" id="mk-mark">नंतर पाहा</button><button class="chip" type="button" id="mk-clr">उत्तर पुसा</button><button class="chip" type="button" id="mk-next">पुढील →</button></div>
        <div class="mk-pal" id="mk-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="mk-t"></span><span id="mk-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="mk-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("mk-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("mk-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("mk-q").innerHTML = `<div class="qcard"><span class="mk-tag">${esc(sn(q.s))}</span><h3><b>${num.format(cur + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`; $("mk-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("mk-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("mk-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("mk-prev").onclick = () => go(cur - 1); $("mk-next").onclick = () => go(cur + 1);
      $("mk-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("mk-clr").onclick = () => { ans[cur] = -1; show(); };
      $("mk-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("mk-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); $("mk-t").textContent = "⏱ " + mmss(left); $("mk-t").classList.toggle("low", left <= 300); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("mk"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        document.removeEventListener("visibilitychange", onVis); try { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (e) {}
        const by = {}; SUBJ.forEach((s) => (by[s.id] = { r: 0, w: 0, u: 0 }));
        qs.forEach((q, i) => { const b = by[q.s]; if (ans[i] < 0) b.u++; else if (ans[i] === q.a) b.r++; else { b.w++; srsWrong(q); } });
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W * neg : 0)) * 100) / 100;
        const rows = SUBJ.map((s) => { const b = by[s.id], t = b.r + b.w + b.u, p = t ? Math.round(b.r * 100 / t) : 0; return { s, b, t, p }; }).filter((x) => x.t);
        const weak = rows.filter((x) => x.p < 60).sort((a, b) => a.p - b.p);
        const h = hist(); h.unshift({ d: new Date().toISOString().slice(0, 10), m: M.n, sc, t: qs.length, w: weak.map((x) => x.s.n).join(", ") }); LS.set("vd-mk-hist", h.slice(0, 30));
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(M.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>एकूण गुण${neg ? ` (${neg > 0.3 ? "⅓" : "¼"} निगेटिव्हसह)` : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, M.min * 60))}</b><span>लागलेला वेळ</span></div></div>
          <table class="mk-tbl"><tr><th>विषय</th><th>बरोबर</th><th>चूक</th><th>टक्के</th><th></th></tr>${rows.map(({ s, b, p }) => `<tr><td>${esc(s.n)}</td><td>${num.format(b.r)}</td><td>${num.format(b.w)}</td><td>${num.format(p)}%</td><td><div class="mk-meter"><i class="${p < 60 ? "weak" : ""}" style="width:${p}%"></i></div></td></tr>`).join("")}</table>
          ${weak.length ? `<p><b>कमकुवत विषय (60% पेक्षा कमी):</b> ${weak.map((x) => `<a href="#${x.s.go}">${esc(x.s.n)} (${num.format(x.p)}%)</a>`).join(", ")}. या विषयांचा अधिक सराव करा.</p>` : `<p><b>सर्व विषयांत 60% किंवा अधिक. छान!</b></p>`}
          <p class="sub">चुकलेले प्रश्न आपोआप ‘माझी उजळणी’मध्ये उजळणीसाठी जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="mk-new">🔁 नवीन चाचणी</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz">${wrong.map(({ q, i }) => `<div class="qcard"><span class="mk-tag">${esc(sn(q.s))}</span><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${esc(q.o[ans[i]])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${esc(q.o[q.a])}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}</div>`).join("")}</div>` : ""}`;
        $("mk-new").onclick = setup; box.scrollIntoView({ block: "start" });
        try { window.__mkDone && window.__mkDone({ mode, qs, ans, by, R, W, U, n: qs.length, away, subj: SUBJ }); } catch (e) {}
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    Promise.all([get("data/quiz.json"), get("data/dainik_quiz.json").catch(() => null)]).then(([qz, dq]) => {
      POOL = {}; const ok = (q) => q && q.q && Array.isArray(q.o) && q.o.length >= 2 && q.a >= 0 && q.a < q.o.length;
      SUBJ.forEach((s) => { const seenQ = new Set(); const src = s.dq ? (dq ? dq.days.flatMap((d) => d.qs) : []) : qz.sets.filter((x) => s.sets.includes(x.id)).flatMap((x) => x.qs);
        POOL[s.id] = src.filter((q) => ok(q) && !seenQ.has(q.q) && seenQ.add(q.q)); });
      setup(); window.__mkPractice = (sid) => { clearInterval(timer); practice(sid); box.scrollIntoView({ block: "start" }); }; window.__mkSubj = SUBJ.map((x) => ({ id: x.id, n: x.n }));
    }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नसंच लोड झाला नाही.</p>`; });
    RZ.reg("mk", (r, go) => RZ.wait(() => POOL && $("mk-go")).then(() => { go(); exam(r.x.mode, r.x.neg, r.x.pat, r.x.fs, r.qs); }));
  })();


  /* ---------- राज्यसेवा पूर्वपरीक्षा मागील प्रश्नपत्रिका (सराव व परीक्षा) ---------- */
  (function rspyq() {
    const box = $("rs-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"];
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-rs-hist", {});
    const rich0 = (t) => esc(t).replace(/\u27e6i:([\w.]+)\u27e7/g, '<img class="rs-img" src="data/rspyq/img/$1" alt="आकृती" loading="lazy">'); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optTxt = (q, k) => `${L[k]}. ${q.o[k]}`;
    const optHtml = (q, k) => rich(optTxt(q, k));
    function list() {
      clearInterval(timer);
      const H = hist(); const yrs = [...new Set(IDX.papers.map((p) => p.y))];
      box.innerHTML = yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${IDX.papers.filter((p) => p.y === y).map((p) => {
        const h = H[p.id]; return `<button class="item" type="button" data-rsp="${p.id}"><strong>${esc(p.n.replace(/^राज्यसेवा पूर्वपरीक्षा \d+ · /, ""))}</strong><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("");
      box.onclick = (e) => { const b = e.target.closest("[data-rsp]"); if (b) open(b.dataset.rsp); };
    }
    function open(id, go) {
      const meta = IDX.papers.find((p) => p.id === id);
      box.onclick = null; box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      get(`data/rspyq/${id}.json`).then((P) => {
        const mins = 120;
        box.innerHTML = `<p><button class="chip" type="button" id="rs-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी; आयोगाने रद्द केलेले व आकृती उपलब्ध नसलेले प्रश्न वगळले)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="rs-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="rs-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="rs-neg" checked> परीक्षेत चुकीच्या उत्तरासाठी ¼ गुण वजा करा (MPSC पद्धत)</label>`;
        $("rs-back").onclick = list;
        $("rs-prac").onclick = () => practice(P);
        $("rs-exam").onclick = () => exam(P, mins, $("rs-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("rs", "prashnapatrika/rspyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="rs-back">← परत</button></p>`; $("rs-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="rs-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="rs-pq"></div><p><button class="chip" type="button" id="rs-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="rs-ps"></p>`;
      $("rs-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("rs-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.m || q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("rs-more").hidden = shown >= qs.length; };
      $("rs-more").onclick = more; more();
      RZ.prac("rs", P.id, P.n, "prashnapatrika/rspyq", { id: P.id, N: qs.length }, () => practice(P));
      $("rs-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}</p>${PB(q)}`);
        done++; $("rs-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("rs", { el: "rs-q", n: P.n, h: "prashnapatrika/rspyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="rs-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="rs-prev">← मागील</button><button class="chip" type="button" id="rs-mark">नंतर पाहा</button><button class="chip" type="button" id="rs-clr">उत्तर पुसा</button><button class="chip" type="button" id="rs-next">पुढील →</button></div>
        <div class="mk-pal" id="rs-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="rs-t"></span><span id="rs-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="rs-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("rs-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("rs-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("rs-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("rs-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("rs-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("rs-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("rs-prev").onclick = () => go(cur - 1); $("rs-next").onclick = () => go(cur + 1);
      $("rs-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("rs-clr").onclick = () => { ans[cur] = -1; show(); };
      $("rs-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("rs-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); $("rs-t").textContent = "⏱ " + mmss(left); $("rs-t").classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("rs"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-rs-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण (प्रश्नसंख्येनुसार)${neg ? ", ¼ निगेटिव्हसह" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="rs-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="rs-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard"><h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("rs-again").onclick = () => open(P.id); $("rs-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/rspyq/index.json").then((ix) => { IDX = ix; $("rs-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.rspyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="rs"]'); if (b) b.click(); };
    RZ.reg("rs", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();

  /* ---------- पोलीस भरती मागील प्रश्नपत्रिका (सराव व परीक्षा) ---------- */
  (function pbpyq() {
    const box = $("pq-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false }); const YB = { 2026: "२०२४-२५", 2025: "२०२२-२३", 2024: "२०२२-२३", 2023: "२०२१", 2021: "२०१९" }; const yl = (y) => ny.format(y) + (YB[y] ? ` (भरती ${YB[y]})` : "");
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-pq-hist", {});
    const rich0 = (t) => esc(t).replace(/\u27e6i:([\w.]+)\u27e7/g, '<img class="rs-img" src="data/pbpyq/img/$1" alt="आकृती" loading="lazy">'); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = [...new Set(IDX.papers.map((p) => p.d))].sort((a, b) => a.localeCompare(b, "mr"));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="pq-d" aria-label="जिल्हा निवडा"><option value="">सर्व जिल्हे / घटक</option>${ds.map((d) => `<option${F.d === d ? " selected" : ""}>${esc(d)}</option>`).join("")}</select>
        <select id="pq-k" aria-label="पद निवडा"><option value="">सर्व पदे</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="pq-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option><option value="legacy"${F.y === "legacy" ? " selected" : ""}>२०२१ पूर्वीच्या सर्व प्रश्नपत्रिका (${num.format(IDX.papers.filter(p=>p.y<2021).length)})</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${yl(y)}</option>`).join("")}</select>
        <input id="pq-s" type="search" placeholder="शोधा: उदा. पुणे, SRPF, चालक" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="pq-count" style="margin:0 0 .5rem"></p><div id="pq-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.d === F.d) && (!F.k || p.k === F.k) && (!F.y || (F.y === "legacy" ? p.y < 2021 : String(p.y) === String(F.y))) && (!s || (p.n + " " + p.d + " " + IDX.K[p.k]).includes(s)));
        $("pq-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("pq-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${yl(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-pqp="${p.id}"><strong>${esc(p.n.replace(/\s*\d{4}$/, ""))}</strong><span>${esc(p.d)} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("pq-d", "d"); on("pq-k", "k"); on("pq-y", "y"); on("pq-s", "s"); draw();
      $("pq-list").onclick = (e) => { const b = e.target.closest("[data-pqp]"); if (b) open(b.dataset.pqp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      get(`data/pbpyq/${id}.json`).then((P) => {
        const mins = P.min || 90;
        box.innerHTML = `<p><button class="chip" type="button" id="pq-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी; रद्द व आकृती उपलब्ध नसलेले प्रश्न वगळले)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="pq-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="pq-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="pq-neg"> चुकीच्या उत्तरासाठी ¼ गुण वजा करा (स्वतःची कसोटी पाहण्यासाठी; पोलीस भरतीत सहसा निगेटिव्ह नसते, जाहिरात तपासा)</label>`;
        $("pq-back").onclick = list;
        $("pq-prac").onclick = () => practice(P);
        $("pq-exam").onclick = () => exam(P, mins, $("pq-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("pq", "prashnapatrika/pbpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="pq-back">← परत</button></p>`; $("pq-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="pq-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="pq-pq"></div><p><button class="chip" type="button" id="pq-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="pq-ps"></p>`;
      $("pq-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("pq-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("pq-more").hidden = shown >= qs.length; };
      $("pq-more").onclick = more; more();
      RZ.prac("pq", P.id, P.n, "prashnapatrika/pbpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("pq-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}</p>${PB(q)}`);
        done++; $("pq-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("pq", { el: "pq-q", n: P.n, h: "prashnapatrika/pbpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="pq-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="pq-prev">← मागील</button><button class="chip" type="button" id="pq-mark">नंतर पाहा</button><button class="chip" type="button" id="pq-clr">उत्तर पुसा</button><button class="chip" type="button" id="pq-next">पुढील →</button></div>
        <div class="mk-pal" id="pq-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="pq-t"></span><span id="pq-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="pq-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("pq-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("pq-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("pq-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("pq-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("pq-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("pq-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("pq-prev").onclick = () => go(cur - 1); $("pq-next").onclick = () => go(cur + 1);
      $("pq-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("pq-clr").onclick = () => { ans[cur] = -1; show(); };
      $("pq-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("pq-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("pq-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("pq"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-pq-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (¼ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="pq-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="pq-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("pq-again").onclick = () => open(P.id); $("pq-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/pbpyq/index.json").then((ix) => { IDX = ix; $("pq-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.pbpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="pb"]'); if (b) b.click(); };
    if (/\/pbpyq$/.test(location.hash)) ALIAS.pbpyq();
    RZ.reg("pq", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function gcpyq() {
    const box = $("gq-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-gq-hist", {});
    const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, '<img class="rs-img" src="data/gcpyq/img/$1" alt="आकृती" loading="lazy">'); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = ["pre", "p1", "p2"].filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="gq-d" aria-label="परीक्षा टप्पा निवडा"><option value="">पूर्व व मुख्य (सर्व)</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="gq-k" aria-label="पद निवडा"><option value="">सर्व पदे</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="gq-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="gq-s" type="search" placeholder="शोधा: उदा. कर सहायक, 2024" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="gq-count" style="margin:0 0 .5rem"></p><div id="gq-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("gq-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("gq-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-gqp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${p.nk ? "<span>आयोगाची अधिकृत उत्तरतालिका नाही</span>" : ""}${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("gq-d", "d"); on("gq-k", "k"); on("gq-y", "y"); on("gq-s", "s"); draw();
      $("gq-list").onclick = (e) => { const b = e.target.closest("[data-gqp]"); if (b) open(b.dataset.gqp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      get(`data/gcpyq/${id}.json`).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="gq-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी; ${P.note ? "काही" : "आयोगाने रद्द केलेले"} प्रश्न वगळले)` : ""}.</p>${P.note ? `<p class="sub" style="border-left:3px solid var(--warn);padding-left:.6rem">ℹ️ ${esc(P.note)}</p>` : ""}
          <div class="mk-row"><button class="btn" type="button" id="gq-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="gq-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="gq-neg" checked> चुकीच्या उत्तरासाठी ¼ गुण वजा करा (MPSC पद्धत)</label>`;
        $("gq-back").onclick = list;
        $("gq-prac").onclick = () => practice(P);
        $("gq-exam").onclick = () => exam(P, mins, $("gq-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("gq", "prashnapatrika/gcpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="gq-back">← परत</button></p>`; $("gq-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="gq-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="gq-pq"></div><p><button class="chip" type="button" id="gq-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="gq-ps"></p>`;
      $("gq-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("gq-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("gq-more").hidden = shown >= qs.length; };
      $("gq-more").onclick = more; more();
      RZ.prac("gq", P.id, P.n, "prashnapatrika/gcpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("gq-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}</p>${PB(q)}`);
        done++; $("gq-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("gq", { el: "gq-q", n: P.n, h: "prashnapatrika/gcpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="gq-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="gq-prev">← मागील</button><button class="chip" type="button" id="gq-mark">नंतर पाहा</button><button class="chip" type="button" id="gq-clr">उत्तर पुसा</button><button class="chip" type="button" id="gq-next">पुढील →</button></div>
        <div class="mk-pal" id="gq-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="gq-t"></span><span id="gq-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="gq-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("gq-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("gq-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("gq-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("gq-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("gq-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("gq-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("gq-prev").onclick = () => go(cur - 1); $("gq-next").onclick = () => go(cur + 1);
      $("gq-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("gq-clr").onclick = () => { ans[cur] = -1; show(); };
      $("gq-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("gq-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("gq-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("gq"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-gq-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (¼ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="gq-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="gq-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("gq-again").onclick = () => open(P.id); $("gq-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/gcpyq/index.json").then((ix) => { IDX = ix; $("gq-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.gcpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="gc"]'); if (b) b.click(); };
    if (/\/gcpyq$/.test(location.hash)) ALIAS.gcpyq();
    RZ.reg("gq", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function gbpyq() {
    const box = $("gb-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-gb-hist", {});
    let IMG = "gbpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = ["pre", "p1", "p2"].filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="gb-d" aria-label="परीक्षा टप्पा निवडा"><option value="">पूर्व व मुख्य (सर्व)</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="gb-k" aria-label="पद निवडा"><option value="">सर्व पदे</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="gb-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="gb-s" type="search" placeholder="शोधा: उदा. PSI, 2024" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="gb-count" style="margin:0 0 .5rem"></p><div id="gb-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("gb-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("gb-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-gbp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${p.nk ? "<span>आयोगाची अधिकृत उत्तरतालिका नाही</span>" : ""}${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("gb-d", "d"); on("gb-k", "k"); on("gb-y", "y"); on("gb-s", "s"); draw();
      $("gb-list").onclick = (e) => { const b = e.target.closest("[data-gbp]"); if (b) open(b.dataset.gbp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "gbpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="gb-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी; ${P.note ? "काही" : "आयोगाने रद्द केलेले"} प्रश्न वगळले)` : ""}.</p>${P.note ? `<p class="sub" style="border-left:3px solid var(--warn);padding-left:.6rem">ℹ️ ${esc(P.note)}</p>` : ""}
          <div class="mk-row"><button class="btn" type="button" id="gb-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="gb-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="gb-neg" checked> चुकीच्या उत्तरासाठी ¼ गुण वजा करा (MPSC पद्धत)</label>`;
        $("gb-back").onclick = list;
        $("gb-prac").onclick = () => practice(P);
        $("gb-exam").onclick = () => exam(P, mins, $("gb-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("gb", "prashnapatrika/gbpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="gb-back">← परत</button></p>`; $("gb-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="gb-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="gb-pq"></div><p><button class="chip" type="button" id="gb-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="gb-ps"></p>`;
      $("gb-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("gb-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("gb-more").hidden = shown >= qs.length; };
      $("gb-more").onclick = more; more();
      RZ.prac("gb", P.id, P.n, "prashnapatrika/gbpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("gb-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}</p>${PB(q)}`);
        done++; $("gb-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("gb", { el: "gb-q", n: P.n, h: "prashnapatrika/gbpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="gb-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="gb-prev">← मागील</button><button class="chip" type="button" id="gb-mark">नंतर पाहा</button><button class="chip" type="button" id="gb-clr">उत्तर पुसा</button><button class="chip" type="button" id="gb-next">पुढील →</button></div>
        <div class="mk-pal" id="gb-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="gb-t"></span><span id="gb-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="gb-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("gb-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("gb-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("gb-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("gb-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("gb-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("gb-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("gb-prev").onclick = () => go(cur - 1); $("gb-next").onclick = () => go(cur + 1);
      $("gb-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("gb-clr").onclick = () => { ans[cur] = -1; show(); };
      $("gb-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("gb-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("gb-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("gb"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-gb-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (¼ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="gb-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="gb-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("gb-again").onclick = () => open(P.id); $("gb-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/gbpyq/index.json").then((ix) => { IDX = ix; $("gb-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.gbpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="gb"]'); if (b) b.click(); };
    if (/\/gbpyq$/.test(location.hash)) ALIAS.gbpyq();
    RZ.reg("gb", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function mxpyq() {
    const box = $("mx-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-mx-hist", {});
    let IMG = "mxpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="mx-d" aria-label="परीक्षा टप्पा निवडा"><option value="">पूर्व व मुख्य (सर्व)</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="mx-k" aria-label="परीक्षा निवडा"><option value="">सर्व परीक्षा</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="mx-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="mx-s" type="search" placeholder="शोधा: उदा. कृषी सेवा, 2022" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="mx-count" style="margin:0 0 .5rem"></p><div id="mx-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("mx-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("mx-list").innerHTML = (ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-mxp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`) + (!ks.includes("van") && !F.d && !F.k && !F.y && !s ? `<h3 class="sec">महाराष्ट्र वनसेवा</h3>${NOPPT}` : "");
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("mx-d", "d"); on("mx-k", "k"); on("mx-y", "y"); on("mx-s", "s"); draw();
      $("mx-list").onclick = (e) => { const b = e.target.closest("[data-mxp]"); if (b) open(b.dataset.mxp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "mxpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="mx-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी; आयोगाने रद्द केलेले प्रश्न वगळले)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="mx-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="mx-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="mx-neg" checked> चुकीच्या उत्तरासाठी ¼ गुण वजा करा (MPSC पद्धत)</label>`;
        $("mx-back").onclick = list;
        $("mx-prac").onclick = () => practice(P);
        $("mx-exam").onclick = () => exam(P, mins, $("mx-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("mx", "prashnapatrika/mxpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="mx-back">← परत</button></p>`; $("mx-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="mx-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="mx-pq"></div><p><button class="chip" type="button" id="mx-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="mx-ps"></p>`;
      $("mx-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("mx-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("mx-more").hidden = shown >= qs.length; };
      $("mx-more").onclick = more; more();
      RZ.prac("mx", P.id, P.n, "prashnapatrika/mxpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("mx-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("mx-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("mx", { el: "mx-q", n: P.n, h: "prashnapatrika/mxpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="mx-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="mx-prev">← मागील</button><button class="chip" type="button" id="mx-mark">नंतर पाहा</button><button class="chip" type="button" id="mx-clr">उत्तर पुसा</button><button class="chip" type="button" id="mx-next">पुढील →</button></div>
        <div class="mk-pal" id="mx-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="mx-t"></span><span id="mx-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="mx-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("mx-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("mx-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("mx-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("mx-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("mx-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("mx-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("mx-prev").onclick = () => go(cur - 1); $("mx-next").onclick = () => go(cur + 1);
      $("mx-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("mx-clr").onclick = () => { ans[cur] = -1; show(); };
      $("mx-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("mx-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("mx-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("mx"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-mx-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (¼ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="mx-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="mx-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("mx-again").onclick = () => open(P.id); $("mx-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/mxpyq/index.json").then((ix) => { IDX = ix; $("mx-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.mxpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="mx"]'); if (b) b.click(); };
    if (/\/mxpyq$/.test(location.hash)) ALIAS.mxpyq();
    RZ.reg("mx", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function uppyq() {
    const box = $("up-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-up-hist", {});
    let IMG = "upscpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="up-d" aria-label="परीक्षा टप्पा निवडा"><option value="">पूर्व व मुख्य (सर्व)</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="up-k" aria-label="परीक्षा निवडा"><option value="">सर्व परीक्षा</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="up-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="up-s" type="search" placeholder="शोधा: उदा. 2018" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="up-count" style="margin:0 0 .5rem"></p><div id="up-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("up-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("up-list").innerHTML = (ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-upp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`) + (!ks.some((k) => !["gs1", "csat"].includes(k)) && !F.d && !F.k && !F.y && !s ? `<h3 class="sec">UPSC ऑप्शनल विषय</h3>${NOPPT}` : "");
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("up-d", "d"); on("up-k", "k"); on("up-y", "y"); on("up-s", "s"); draw();
      $("up-list").onclick = (e) => { const b = e.target.closest("[data-upp]"); if (b) open(b.dataset.upp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "upscpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="up-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="up-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="up-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="up-neg" checked> चुकीच्या उत्तरासाठी ⅓ गुण वजा करा (UPSC पद्धत)</label>`;
        $("up-back").onclick = list;
        $("up-prac").onclick = () => practice(P);
        $("up-exam").onclick = () => exam(P, mins, $("up-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("up", "prashnapatrika/uppyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="up-back">← परत</button></p>`; $("up-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="up-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="up-pq"></div><p><button class="chip" type="button" id="up-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="up-ps"></p>`;
      $("up-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("up-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("up-more").hidden = shown >= qs.length; };
      $("up-more").onclick = more; more();
      RZ.prac("up", P.id, P.n, "prashnapatrika/uppyq", { id: P.id, N: qs.length }, () => practice(P));
      $("up-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("up-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("up", { el: "up-q", n: P.n, h: "prashnapatrika/uppyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="up-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="up-prev">← मागील</button><button class="chip" type="button" id="up-mark">नंतर पाहा</button><button class="chip" type="button" id="up-clr">उत्तर पुसा</button><button class="chip" type="button" id="up-next">पुढील →</button></div>
        <div class="mk-pal" id="up-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="up-t"></span><span id="up-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="up-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("up-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("up-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("up-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("up-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("up-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("up-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("up-prev").onclick = () => go(cur - 1); $("up-next").onclick = () => go(cur + 1);
      $("up-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("up-clr").onclick = () => { ans[cur] = -1; show(); };
      $("up-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("up-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("up-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("up"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 3 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-up-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (⅓ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="up-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="up-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("up-again").onclick = () => open(P.id); $("up-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/upscpyq/index.json").then((ix) => { IDX = ix; $("up-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.uppyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="up"]'); if (b) b.click(); };
    if (/\/uppyq$/.test(location.hash)) ALIAS.uppyq();
    RZ.reg("up", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function cdpyq() {
    const box = $("cd-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-cd-hist", {});
    let IMG = "cdspyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="cd-d" aria-label="विषय निवडा"><option value="">सर्व विषय</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="cd-k" aria-label="परीक्षा निवडा"><option value="">CDS (I) व (II)</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="cd-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="cd-s" type="search" placeholder="शोधा: उदा. गणित 2024" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="cd-count" style="margin:0 0 .5rem"></p><div id="cd-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("cd-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("cd-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-cdp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("cd-d", "d"); on("cd-k", "k"); on("cd-y", "y"); on("cd-s", "s"); draw();
      $("cd-list").onclick = (e) => { const b = e.target.closest("[data-cdp]"); if (b) open(b.dataset.cdp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "cdspyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="cd-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="cd-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="cd-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="cd-neg" checked> चुकीच्या उत्तरासाठी ⅓ गुण वजा करा (UPSC पद्धत)</label>`;
        $("cd-back").onclick = list;
        $("cd-prac").onclick = () => practice(P);
        $("cd-exam").onclick = () => exam(P, mins, $("cd-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("cd", "prashnapatrika/cdpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="cd-back">← परत</button></p>`; $("cd-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="cd-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="cd-pq"></div><p><button class="chip" type="button" id="cd-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="cd-ps"></p>`;
      $("cd-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("cd-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("cd-more").hidden = shown >= qs.length; };
      $("cd-more").onclick = more; more();
      RZ.prac("cd", P.id, P.n, "prashnapatrika/cdpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("cd-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("cd-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("cd", { el: "cd-q", n: P.n, h: "prashnapatrika/cdpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="cd-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="cd-prev">← मागील</button><button class="chip" type="button" id="cd-mark">नंतर पाहा</button><button class="chip" type="button" id="cd-clr">उत्तर पुसा</button><button class="chip" type="button" id="cd-next">पुढील →</button></div>
        <div class="mk-pal" id="cd-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="cd-t"></span><span id="cd-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="cd-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("cd-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("cd-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("cd-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("cd-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("cd-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("cd-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("cd-prev").onclick = () => go(cur - 1); $("cd-next").onclick = () => go(cur + 1);
      $("cd-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("cd-clr").onclick = () => { ans[cur] = -1; show(); };
      $("cd-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("cd-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("cd-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("cd"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 3 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-cd-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (⅓ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="cd-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="cd-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("cd-again").onclick = () => open(P.id); $("cd-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/cdspyq/index.json").then((ix) => { IDX = ix; $("cd-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.cdpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="cd"]'); if (b) b.click(); };
    if (/\/cdpyq$/.test(location.hash)) ALIAS.cdpyq();
    RZ.reg("cd", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function cfpyq() {
    const box = $("cf-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-cf-hist", {});
    let IMG = "capfpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="cf-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="cf-s" type="search" placeholder="शोधा: उदा. 2024" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="cf-count" style="margin:0 0 .5rem"></p><div id="cf-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("cf-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("cf-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-cfp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("cf-y", "y"); on("cf-s", "s"); draw();
      $("cf-list").onclick = (e) => { const b = e.target.closest("[data-cfp]"); if (b) open(b.dataset.cfp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "capfpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="cf-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="cf-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="cf-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="cf-neg" checked> चुकीच्या उत्तरासाठी ⅓ गुण वजा करा (UPSC पद्धत)</label>`;
        $("cf-back").onclick = list;
        $("cf-prac").onclick = () => practice(P);
        $("cf-exam").onclick = () => exam(P, mins, $("cf-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("cf", "prashnapatrika/cfpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="cf-back">← परत</button></p>`; $("cf-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="cf-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="cf-pq"></div><p><button class="chip" type="button" id="cf-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="cf-ps"></p>`;
      $("cf-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("cf-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("cf-more").hidden = shown >= qs.length; };
      $("cf-more").onclick = more; more();
      RZ.prac("cf", P.id, P.n, "prashnapatrika/cfpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("cf-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("cf-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("cf", { el: "cf-q", n: P.n, h: "prashnapatrika/cfpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="cf-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="cf-prev">← मागील</button><button class="chip" type="button" id="cf-mark">नंतर पाहा</button><button class="chip" type="button" id="cf-clr">उत्तर पुसा</button><button class="chip" type="button" id="cf-next">पुढील →</button></div>
        <div class="mk-pal" id="cf-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="cf-t"></span><span id="cf-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="cf-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("cf-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("cf-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("cf-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("cf-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("cf-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("cf-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("cf-prev").onclick = () => go(cur - 1); $("cf-next").onclick = () => go(cur + 1);
      $("cf-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("cf-clr").onclick = () => { ans[cur] = -1; show(); };
      $("cf-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("cf-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("cf-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("cf"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 3 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-cf-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (⅓ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="cf-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="cf-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("cf-again").onclick = () => open(P.id); $("cf-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/capfpyq/index.json").then((ix) => { IDX = ix; $("cf-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.cfpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="cf"]'); if (b) b.click(); };
    if (/\/cfpyq$/.test(location.hash)) ALIAS.cfpyq();
    RZ.reg("cf", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function eppyq() {
    const box = $("ep-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-ep-hist", {});
    let IMG = "epfopyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="ep-d" aria-label="पद निवडा"><option value="">सर्व पदे (EO/AO, APFC)</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="ep-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="ep-s" type="search" placeholder="शोधा: उदा. APFC 2023" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="ep-count" style="margin:0 0 .5rem"></p><div id="ep-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("ep-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("ep-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-epp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("ep-d", "d"); on("ep-y", "y"); on("ep-s", "s"); draw();
      $("ep-list").onclick = (e) => { const b = e.target.closest("[data-epp]"); if (b) open(b.dataset.epp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "epfopyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="ep-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="ep-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="ep-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="ep-neg" checked> चुकीच्या उत्तरासाठी ⅓ गुण वजा करा (UPSC पद्धत)</label>`;
        $("ep-back").onclick = list;
        $("ep-prac").onclick = () => practice(P);
        $("ep-exam").onclick = () => exam(P, mins, $("ep-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("ep", "prashnapatrika/eppyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="ep-back">← परत</button></p>`; $("ep-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="ep-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="ep-pq"></div><p><button class="chip" type="button" id="ep-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="ep-ps"></p>`;
      $("ep-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("ep-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("ep-more").hidden = shown >= qs.length; };
      $("ep-more").onclick = more; more();
      RZ.prac("ep", P.id, P.n, "prashnapatrika/eppyq", { id: P.id, N: qs.length }, () => practice(P));
      $("ep-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("ep-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("ep", { el: "ep-q", n: P.n, h: "prashnapatrika/eppyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="ep-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="ep-prev">← मागील</button><button class="chip" type="button" id="ep-mark">नंतर पाहा</button><button class="chip" type="button" id="ep-clr">उत्तर पुसा</button><button class="chip" type="button" id="ep-next">पुढील →</button></div>
        <div class="mk-pal" id="ep-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="ep-t"></span><span id="ep-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="ep-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("ep-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("ep-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("ep-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("ep-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("ep-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("ep-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("ep-prev").onclick = () => go(cur - 1); $("ep-next").onclick = () => go(cur + 1);
      $("ep-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("ep-clr").onclick = () => { ans[cur] = -1; show(); };
      $("ep-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("ep-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("ep-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("ep"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 3 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-ep-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (⅓ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="ep-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="ep-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("ep-again").onclick = () => open(P.id); $("ep-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/epfopyq/index.json").then((ix) => { IDX = ix; $("ep-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.eppyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="ep"]'); if (b) b.click(); };
    if (/\/eppyq$/.test(location.hash)) ALIAS.eppyq();
    RZ.reg("ep", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function nvpyq() {
    const box = $("nv-box"); if (!box) return; let IDX = null, timer = null;
    const L = ["A", "B", "C", "D", "E"];
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-nv-hist", {});
    let IMG = "nvpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const H = hist();
      box.innerHTML = Object.keys(IDX.K).map((k) => `<h3 class="sec" data-ex="${k}">${esc(IDX.K[k])}</h3><div class="rs-yr" data-ex="${k}">${IDX.papers.filter((p) => p.k === k).map((p) => {
        const h = H[p.id]; return `<button class="item" type="button" data-ex="${k}" data-nvp="${p.id}"><strong>${esc(p.n)}</strong><span>${num.format(p.c)} प्रश्न · ${num.format(p.min)} मिनिटे</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") + Object.keys(NOPP).filter((k) => !IDX.K[k]).map((k) => `<h3 class="sec" data-ex="${k}">${NOPP[k]}</h3><div data-ex="${k}">${NOPPT}</div>`).join("");
      box.onclick = (e) => { const b = e.target.closest("[data-nvp]"); if (b) open(b.dataset.nvp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "nvpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="nv-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="nv-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="nv-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          ${P.neg ? `<label class="mk-row" style="font-weight:400"><input type="checkbox" id="nv-neg" checked> चुकीच्या उत्तरासाठी ${esc(P.neg.t)} गुण वजा करा (या परीक्षेची पद्धत)</label>` : `<p class="sub">या परीक्षेत चुकीच्या उत्तराचे गुण वजा होत नाहीत.</p>`}`;
        $("nv-back").onclick = list;
        $("nv-prac").onclick = () => practice(P);
        $("nv-exam").onclick = () => exam(P, mins, !!P.neg && $("nv-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("nv", "prashnapatrika/nvpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="nv-back">← परत</button></p>`; $("nv-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="nv-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="nv-pq"></div><p><button class="chip" type="button" id="nv-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="nv-ps"></p>`;
      $("nv-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("nv-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `${q.s !== undefined && (!i || qs[i - 1].s !== q.s) ? `<h3 class="sec">${esc(P.S[q.s])}</h3>` : ""}<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("nv-more").hidden = shown >= qs.length; };
      $("nv-more").onclick = more; more();
      RZ.prac("nv", P.id, P.n, "prashnapatrika/nvpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("nv-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("nv-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("nv", { el: "nv-q", n: P.n, h: "prashnapatrika/nvpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="nv-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="nv-prev">← मागील</button><button class="chip" type="button" id="nv-mark">नंतर पाहा</button><button class="chip" type="button" id="nv-clr">उत्तर पुसा</button><button class="chip" type="button" id="nv-next">पुढील →</button></div>
        <div class="mk-pal" id="nv-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="nv-t"></span><span id="nv-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="nv-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("nv-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("nv-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("nv-q").innerHTML = `${q.s !== undefined ? `<p class="sub" style="margin:0 0 .4rem">विषय: <b>${esc(P.S[q.s])}</b></p>` : ""}<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("nv-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("nv-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("nv-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("nv-prev").onclick = () => go(cur - 1); $("nv-next").onclick = () => go(cur + 1);
      $("nv-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("nv-clr").onclick = () => { ans[cur] = -1; show(); };
      $("nv-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("nv-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("nv-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("nv"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? P.neg.f * qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a && q.n >= P.neg.n).length : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-nv-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? ` (${P.neg.t} निगेटिव्हसह)` : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="nv-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="nv-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("nv-again").onclick = () => open(P.id); $("nv-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/nvpyq/index.json").then((ix) => { IDX = ix; $("nv-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.nvpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="nv"]'); if (b) b.click(); };
    if (/\/nvpyq$/.test(location.hash)) ALIAS.nvpyq();
    RZ.reg("nv", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function topicpage() {
    /* टॉपिक अभ्यास: विषय → टॉपिक → 1) पूर्ण टॉपिक 2) मागील परीक्षांतील प्रश्न (सोपे/मध्यम/अवघड) 3) 25 प्रश्नांची चाचणी.
       यादी data/topic.json (deploy/topic-tab/build.py). #topic/<टॉपिक>/<notes|pyq|test>. निवड: localStorage vd-tp; पाहिलेले प्रश्न: vd-tp-seen */
    const main = $("tp-main"); if (!main) return;
    const N = 25, STEP = 25, L = ["A", "B", "C", "D", "E"], LV = ["सोपे", "मध्यम", "अवघड", "नवीन सराव"], LVN = ["सोपे", "सोपे + मध्यम", "सोपे + मध्यम + अवघड"], C = {}; let IX = null, timer = null, tok = 0, LVL = null, NL = 0;
    const T = (a, b) => document.documentElement.classList.contains("en") ? b : a;
    const mmss = (s) => num.format(Math.floor(s / 60)) + ":" + num.format(s % 60).padStart(2, "०");
    const tbl = (h) => h.replace(/(?:^\|.*\|[ ]*(?:\n|$))+/gm, (m) => `<div class="tw" style="overflow-x:auto"><table>${m.trim().split("\n").map((l, i) => `<tr>${l.trim().slice(1, -1).split("|").map((c) => i ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table></div>`);
    const rich0 = (t) => tbl(esc(t || "")).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.\/-]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${f}" alt="आकृती" loading="lazy">`), rich = (t) => MQ(t, rich0);
    const solo = (q) => q.p === undefined && !/\u27e6i:/.test(q.q + q.o.join("")), opt = (q, k) => rich(`${L[k]}. ${q.o[k]}`);
    const pass = (P, q, prev) => q.p !== undefined && P[q.p] && !(prev && prev.p === q.p) ? `<details class="rs-pass" open><summary>📖 माहिती वाचा</summary><div>${rich(P[q.p])}</div></details>` : "";
    /* प्रश्न कोणत्या परीक्षेत व वर्षी आला (Ajit, 2027-01-01): फक्त "मागील परीक्षांतील प्रश्न" टॅबमध्ये; चाचणीत नाही. नावे deploy/pariksha-varsh/apply.py */
    const src = (q) => { const x = q.x || []; if (!x.length) return ""; const r = x.slice(2); return `<div class="tp-src"><span>📄 ${T("परीक्षा", "Exam")}: ${x.slice(0, 2).map(esc).join("<br>")}</span>${r.length ? `<details><summary>${T(`आणखी ${num.format(r.length)} पेपरमध्ये आला`, `In ${r.length} more papers`)}</summary>${r.map(esc).join("<br>")}</details>` : ""}</div>`; };
    const card = (P, q, i, prev, sh) => `<div class="qcard" data-i="${i}">${pass(P, q, prev)}<h3><b>${num.format(i + 1)}.</b> ${rich(q.q)}${q.y && !(sh && q.x) ? ` <small>(परीक्षा ${esc(q.y)})</small>` : ""}</h3>${sh ? src(q) : ""}<div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${opt(q, k)}</button>`).join("")}</div></div>`;
    const wrong = (q) => { if (solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); };
    const X = () => window.GKX || null, okX = (x) => !X() || !X().okX || X().okX(x), lv0 = () => (X() && X().cur ? X().cur().lv : 3) || 3;
    /* परीक्षेनुसार सामान्य ज्ञान (gk-pariksha): त्या परीक्षेला नसलेले विषय व टॉपिक यादीत नकोत. नोट्सची पातळी इथे विद्यार्थी निवडतो (Ajit, 2026-12-30); सुरुवात परीक्षेच्या पातळीने */
    const ONLY = { pol: "police", ped: "teach" };   // फक्त ती परीक्षा निवडलेल्यांना (काहीच निवडले नसेल तर सर्वांना)
    const okS = (s) => { const p = LS.get("vd-parts", []); return ONLY[s.id] ? !Array.isArray(p) || !p.length || p.includes(ONLY[s.id]) : s.id === "ch" || !X() || X().group(s.g); };
    const subs = () => IX.S.filter(okS), tops = (s) => s.T.filter((t) => okX(t.x) && (!t.gs || t.c || t.gs.some((g) => okX(g[1]))));
    const find = (id) => { for (const s of IX.S) { const t = s.T.find((x) => x.id === id); if (t) return { s, t }; } return null; };
    const cnt = (t) => t.c ? t.c[0] + t.c[1] + t.c[2] : 0;
    const tcnt = (t) => t.c ? t.c[0] + t.c[1] || t.c[2] : 0;   // चाचणीसाठी उपलब्ध प्रश्न
    const last = () => { const r = LS.get("vd-tp", {}); return r && typeof r === "object" ? r : {}; };
    const none = `<p class="callout">2021 ते 2026 च्या उपलब्ध प्रश्नपत्रिकांत या टॉपिकचा प्रश्न आढळला नाही. <b>पूर्ण टॉपिक</b> वाचा.</p>`;

    /* ---------- निवड: दोन ड्रॉपडाऊन व तीन टॅब ---------- */
    function pick(box, sid, tid, tab) {
      const S = subs(), s = S.find((x) => x.id === sid), TT = s ? tops(s) : [], t = TT.find((x) => x.id === tid);
      const parts = [...new Set(TT.map((x) => x.p || ""))], op = (x) => `<option value="${x.id}"${x === t ? " selected" : ""}>${num.format(TT.indexOf(x) + 1)}. ${esc(x.t)}</option>`;
      const tb = (k, i, n, sm) => `<a ${t ? `href="#topic/${t.id}/${k}"` : 'role="link" aria-disabled="true"'}${k === tab ? ' aria-current="page"' : ""}><span>${i} ${n}</span><small>${sm}</small></a>`;
      box.innerHTML = `<div class="tp-sel"><label>${T("विषय", "Subject")}<select data-tps><option value="">${T("विषय निवडा", "Choose a subject")}</option>${S.map((x) => `<option value="${x.id}"${x === s ? " selected" : ""}>${esc(x.n)}</option>`).join("")}</select></label>
        <label>${T("टॉपिक", "Topic")}<select data-tpt${s ? "" : " disabled"}><option value="">${s ? T("टॉपिक निवडा", "Choose a topic") : T("आधी विषय निवडा", "Choose a subject first")}</option>${parts.length > 1 ? parts.map((p) => `<optgroup label="${esc(p)}">${TT.filter((x) => (x.p || "") === p).map(op).join("")}</optgroup>`).join("") : TT.map(op).join("")}</select></label></div>
        <nav class="tp-tabs" aria-label="${T("टॉपिकचे टॅब", "Topic tabs")}">${tb("notes", "📖", T("पूर्ण टॉपिक", "Full topic"), T("नोट्स वाचा", "Read notes"))}${tb("pyq", "📄", T("मागील परीक्षांतील प्रश्न", "Past exam questions"), t && cnt(t) ? T(`${num.format(cnt(t))} प्रश्न`, `${cnt(t)} questions`) : T("सोपे, मध्यम, अवघड", "Easy, medium, hard"))}${tb("test", "⏱️", T("25 प्रश्नांची चाचणी", "25-question test"), T("स्वतःला तपासा", "Test yourself"))}</nav>`;
      box.querySelector("[data-tps]").onchange = (e) => { LS.set("vd-tp", { s: e.target.value, t: "" }); if (box.id === "tp-pick") history.replaceState(null, "", "#topic"); show(); const n = box.querySelector("[data-tpt]"); if (n && !n.disabled) n.focus({ preventScroll: true }); };
      box.querySelector("[data-tpt]").onchange = (e) => { LS.set("vd-tp", { s: sid, t: e.target.value }); if (box.id === "tp-pick") { const n = find(e.target.value); location.hash = n ? `#topic/${n.t.id}/${(tab !== "notes" && tab) || (n.t.h.length ? "notes" : "pyq")}` : "#topic"; if (!e.target.value) show(); } else show(); };
      box.onclick = (e) => { if (e.target.closest('.tp-tabs a[aria-disabled]')) { const x = box.querySelector(s ? "[data-tpt]" : "[data-tps]"); x.focus(); toastSel(x); } };
    }
    const toastSel = (x) => { x.style.outline = "3px solid var(--accent)"; setTimeout(() => { x.style.outline = ""; }, 1200); };
    const hc = document.createElement("div");
    function show() {
      if (!IX) return; clearInterval(timer); const my = ++tok; const [v, id, tb] = location.hash.slice(1).split("/"), r = last(), h = $("tp-home");
      if (h && (!v || v === "home" || v !== "topic")) { pick(h, r.s, r.t, ""); const A = LS.get("vd-aaj", {}), d = new Date(), ok = A.tp && A.d === `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; hc.classList.toggle("ok", !!ok); $("tp-n").textContent = ok ? "✓" : num.format(1); }
      if (v !== "topic") { main.innerHTML = ""; return; }
      const f = id && find(id), tab = ["notes", "pyq", "test"].includes(tb) ? tb : f && !f.t.h.length ? "pyq" : "notes";
      if (!f) { pick($("tp-pick"), r.s, "", ""); main.innerHTML = `<p class="sub">${T("वरून विषय आणि टॉपिक निवडा.", "Choose a subject and topic above.")}</p>`; return; }
      LS.set("vd-tp", { s: f.s.id, t: f.t.id }); pick($("tp-pick"), f.s.id, f.t.id, tab);
      main.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      ({ notes, pyq, test })[tab](f.s, f.t, () => my === tok);
    }
    const fail = () => { main.innerHTML = `<p class="empty">लोड झाले नाही. इंटरनेट तपासा. <button class="chip" type="button" id="tp-re">🔄 पुन्हा प्रयत्न करा</button></p>`; $("tp-re").onclick = show; };
    const js = (u) => fetch(u).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });

    /* ---------- 1) पूर्ण टॉपिक ---------- */
    function notes(s, t, on) {
      if (!t.h.length) { main.innerHTML = `<h3 class="sec">${esc(t.t)}</h3><p class="callout">या टॉपिकच्या नोट्स अजून नाहीत. मागील परीक्षांतील प्रश्न स्पष्टीकरणासह सोडवा.</p><p class="mk-row"><a class="btn primary" href="#topic/${t.id}/pyq">📄 प्रश्न सोडवा</a></p>`; return; }
      Promise.all(t.h.map(([f]) => js(`data/${f}.json`))).then((H) => {
        if (!on()) return; const one = H.length === 1, lvs = [...new Set((t.gs || []).filter((g) => okX(g[1])).map((g) => g[0]))].sort(), lv = Math.max(NL || lv0(), lvs[0] || 1);
        main.innerHTML = (s.css || "") + `<h3 class="sec">${esc(t.t)}</h3>${lvs.length > 1 ? `<p class="tp-nl"><label>नोट्सची पातळी<select id="tp-nl">${LVN.map((n, i) => i + 1 < lvs[0] ? "" : `<option value="${i + 1}"${i + 1 === lv ? " selected" : ""}>${n}</option>`).join("")}</select></label></p>` : ""}<div class="tp-note ${s.w || ""}">${H.map((x, i) => `<div class="art-sec">${one ? "" : `<h3>${esc(t.h[i][1])}</h3>`}${x.h}</div>`).join("")}</div><p class="mk-row"><a class="btn primary" href="#topic/${t.id}/pyq">📄 या टॉपिकचे मागील प्रश्न</a> <a class="btn" href="#topic/${t.id}/test">⏱️ 25 प्रश्नांची चाचणी</a></p>`;
        const box = main.querySelector(".tp-note");
        const paint = (n) => {
          box.querySelectorAll(".gs").forEach((g) => g.classList.toggle("gx", +g.dataset.l > n || !okX(g.dataset.x)));
          box.querySelectorAll(".pyq-box").forEach((b) => { const li = [...b.querySelectorAll("li[data-l]")]; if (!li.length) return; let c = 0; li.forEach((l) => { const h = +l.dataset.l > n; l.classList.toggle("gx", h); if (!h) c++; }); b.classList.toggle("gx", !c); const m = b.querySelector("summary"); m.textContent = m.textContent.replace(/\([^)]*\)\s*$/, `(${num.format(c)})`); });
        };
        paint(lv); if ($("tp-nl")) $("tp-nl").onchange = (e) => { NL = +e.target.value; paint(NL); };
      }).catch(() => on() && fail());
    }

    /* ---------- 2) मागील परीक्षांतील प्रश्न: सोपे / मध्यम / अवघड ---------- */
    const bank = (t) => C[t.id] || (C[t.id] = js(`data/${t.b}.json`).then((D) => { const n = D.Q.length; return { P: D.P || [], Q: D.Q.map(({ s, ...q }, i) => ({ ...q, ...(s && D.R ? { x: s.map((k) => D.R[k]) } : {}), l: q.l || Math.min(3, Math.floor(i * 3 / n) + 1) })) }; }).catch((e) => { delete C[t.id]; throw e; }));
    function pyq(s, t, on) {
      if (!cnt(t)) { main.innerHTML = `<h3 class="sec">${esc(t.t)}</h3>${none}`; return; }
      /* t.nw = नव्याने लिहिलेले सराव प्रश्न (ankpyq/c_*.json): चौथे बटण */
      Promise.all([bank(t), ...(t.nw || []).map((f) => js(`data/${f}.json`))]).then(([D, ...NW]) => {
        if (!on()) return; const G = [1, 2, 3].map((l) => D.Q.filter((q) => q.l === l)); if (NW.length) G.push(NW.flatMap((x) => x.Q)); let l = LVL && LVL.t === t.id && G[LVL.l].length ? LVL.l : G.findIndex((g) => g.length);
        main.innerHTML = `<h3 class="sec">${esc(t.t)}: मागील परीक्षांतील प्रश्न</h3><div class="tp-lv" role="group" aria-label="प्रश्नांची पातळी">${G.map((g, i) => `<button type="button" class="l${i + 1}" data-l="${i}" aria-pressed="false"${g.length ? "" : " disabled"}>${LV[i]} (${num.format(g.length)})</button>`).join("")}</div><div id="tp-qs"></div>`;
        const go = (k) => { LVL = { t: t.id, l: k }; main.querySelectorAll(".tp-lv button").forEach((b, i) => b.setAttribute("aria-pressed", i === k)); practice(t, D.P, G[k], k); };
        main.querySelector(".tp-lv").onclick = (e) => { const b = e.target.closest("button"); if (b && !b.disabled) go(+b.dataset.l); };
        go(l);
      }).catch(() => on() && fail());
    }
    function practice(t, P, Q, l) {
      const el = $("tp-qs"); let n = 0, done = 0, right = 0;
      el.innerHTML = `<p class="sub">उत्तर निवडताच बरोबर की चूक ते आणि स्पष्टीकरण दिसेल.</p><div class="quiz rs-q" id="tp-pq"></div><p class="score" id="tp-ps" role="status"></p><p class="mk-row"><button class="btn" type="button" id="tp-more">आणखी प्रश्न दाखवा</button></p>`;
      const add = () => { $("tp-pq").insertAdjacentHTML("beforeend", Q.slice(n, n + STEP).map((q, i) => card(P, q, n + i, i ? Q[n + i - 1] : null, 1)).join("")); n = Math.min(Q.length, n + STEP); const m = $("tp-more"); m.hidden = n >= Q.length; m.textContent = `आणखी ${num.format(Math.min(STEP, Q.length - n))} प्रश्न दाखवा (${num.format(Q.length - n)} बाकी)`; };
      add(); $("tp-more").onclick = add;
      $("tp-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return; const c = b.closest(".qcard"), q = Q[+c.dataset.i], ok = +b.dataset.k === q.a, rp = window.RZ && RZ.rp;
        c.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (ok) right++; else { b.classList.add("wrong"); if (!rp) wrong(q); }
        if (!rp && window.__ansLog) window.__ansLog("topic", ok ? 1 : 0, ok ? 0 : 1);
        c.insertAdjacentHTML("beforeend", `<p class="exp">${ok ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${opt(q, q.a)}.`} ${rich0(q.e)}</p>`);
        done++; $("tp-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर`;
      };
      if (window.RZ) RZ.prac("tp", t.id + "-" + l, `${t.t}: ${LV[l]} प्रश्न`, `topic/${t.id}/pyq`, { t: t.id, l, N: Q.length }, () => practice(t, P, Q, l));
    }

    /* ---------- 3) 25 प्रश्नांची चाचणी: फक्त सोपे + मध्यम (Ajit, 2026-12-30), आधी न आलेले प्रश्न. टॉपिकमध्ये फक्त अवघड प्रश्न असतील तरच ते येतात ---------- */
    const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    function choose(t, D) {
      const S = LS.get("vd-tp-seen", {}), seen = new Set(S[t.id] || []), want = [13, 12], out = [], id = (q) => q.n;
      const lv = D.Q.some((q) => q.l < 3) ? [1, 2] : [3], G = lv.map((l) => { const g = D.Q.filter((q) => q.l === l); return shuf(g.filter((q) => !seen.has(id(q)))).concat(shuf(g.filter((q) => seen.has(id(q))))); });
      G.forEach((g, i) => out.push(...g.splice(0, want[i])));
      const rest = G.flat(), fresh = rest.filter((q) => !seen.has(id(q)));
      out.push(...fresh.concat(rest.filter((q) => seen.has(id(q)))).slice(0, Math.max(0, N - out.length)));
      return out.sort((a, b) => a.n - b.n);
    }
    function test(s, t, on) {
      if (!cnt(t)) { main.innerHTML = `<h3 class="sec">${esc(t.t)}</h3>${none}`; return; }
      const n = Math.min(N, tcnt(t)), H = (LS.get("vd-tp-hist", {}) || {})[t.id];
      main.innerHTML = `<h3 class="sec">${esc(t.t)}: ${num.format(n)} प्रश्नांची चाचणी</h3><p class="sub">${num.format(n)} प्रश्न, ${num.format(n)} मिनिटे. सोपे व मध्यम प्रश्न. प्रत्येक वेळी नवे प्रश्न येतात. निकालात बरोबर उत्तरे व स्पष्टीकरण दिसते.</p>${H ? `<p>मागील गुण: <b>${num.format(H.r)} / ${num.format(H.t)}</b> (${esc(H.d)})</p>` : ""}<p class="mk-row"><button class="btn primary" type="button" id="tp-go">चाचणी सुरू करा</button></p>`;
      $("tp-go").onclick = (e) => { e.currentTarget.disabled = true; bank(t).then((D) => { if (on()) exam(t, D.P, choose(t, D).map(({ x, ...q }) => q)); }).catch(() => on() && fail()); };
    }
    function exam(t, P, qs) {
      clearInterval(timer); const TOT = qs.length * 60, ans = new Array(qs.length).fill(-1), nm = `${t.t}: ${num.format(qs.length)} प्रश्नांची चाचणी`; let armed = false, over = false;
      /* पुढे सुरू ठेवण्यासाठी परिच्छेदही प्रश्नासोबत जपणे */
      const t0 = window.RZ ? RZ.on("tp", { el: "tp-eq", n: nm, h: `topic/${t.id}/test`, T: TOT, x: { t: t.id }, qs: { P: qs.map((q) => q.p === undefined ? 0 : P[q.p]), Q: qs } }, ans).t0 : Date.now();
      main.innerHTML = `<p><b>${esc(nm)}</b></p><div class="quiz rs-q" id="tp-eq">${qs.map((q, i) => card(P, q, i, qs[i - 1])).join("")}</div>
        <div class="mk-bar"><span class="mk-time" id="tp-t"></span><span id="tp-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="tp-done">चाचणी जमा करा</button></div>`;
      const count = () => { $("tp-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      $("tp-eq").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; const c = b.closest(".qcard"), i = +c.dataset.i, k = +b.dataset.k; ans[i] = ans[i] === k ? -1 : k; c.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", +x.dataset.k === ans[i])); count(); };
      const finish = () => {
        if (over) return; over = true; if (window.RZ) RZ.end("tp"); clearInterval(timer);
        const used = Math.min(TOT, Math.round((Date.now() - t0) / 1000)), R = qs.filter((q, i) => ans[i] === q.a).length, U = ans.filter((a) => a < 0).length, W = qs.length - R - U;
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a) wrong(q); }); if (window.__ansLog) window.__ansLog("topic", R, W);
        const S = LS.get("vd-tp-seen", {}), H = LS.get("vd-tp-hist", {}); S[t.id] = [...new Set((S[t.id] || []).concat(qs.map((q) => q.n)))].slice(-Math.max(0, tcnt(t) - N)); if (!S[t.id].length || tcnt(t) <= N) delete S[t.id]; LS.set("vd-tp-seen", S);
        H[t.id] = { r: R, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-tp-hist", H);
        const bad = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] !== q.a);
        main.innerHTML = `<h3 class="sec">निकाल: ${esc(t.t)}</h3><div class="mk-big"><div><b>${num.format(R)} / ${num.format(qs.length)}</b><span>गुण</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(used)}</b><span>लागलेला वेळ</span></div></div><p class="mk-row"><button class="btn primary" type="button" id="tp-again">🔁 नवी चाचणी द्या</button> <a class="btn" href="#topic/${t.id}/notes">📖 टॉपिक पुन्हा वाचा</a></p>
          ${bad.length ? `<h3 class="sec">चुकलेले व न सोडवलेले प्रश्न (${num.format(bad.length)})</h3><div class="quiz rs-q">${bad.map(({ q, i }) => `<div class="qcard">${pass(P, q)}<h3><b>${num.format(i + 1)}.</b> ${rich(q.q)}</h3><p style="margin:0">${ans[i] >= 0 ? `तुमचे उत्तर: <span style="color:var(--warn)">${opt(q, ans[i])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${opt(q, q.a)}</b></p><p class="exp">${rich0(q.e)}</p></div>`).join("")}</div>` : `<p class="callout">सर्व उत्तरे बरोबर!</p>`}`;
        $("tp-again").onclick = show; $("topic").scrollIntoView({ block: "start" });
      };
      $("tp-done").onclick = (e) => { if (armed) return finish(); armed = true; const u = ans.filter((a) => a < 0).length; e.currentTarget.textContent = (u ? `${num.format(u)} प्रश्न बाकी. ` : "") + "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("tp-done"); if (b) b.textContent = "चाचणी जमा करा"; }, 5000); };
      const tick = () => { const el = $("tp-t"); if (!el) { clearInterval(timer); return; } const left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); el.textContent = "⏱ " + mmss(left); el.classList.toggle("low", left <= 300); if (!left) finish(); };
      count(); tick(); timer = setInterval(tick, 1000); $("topic").scrollIntoView({ block: "start" }); if (window.RZ) RZ.paint("tp-eq", ans, "tp-cnt");
    }
    if (window.RZ) RZ.reg("tp", (r, go) => RZ.wait(() => IX).then(() => {
      const f = find(r.x.t); if (!f) return;
      if (r.p) { LVL = { t: r.x.t, l: r.x.l }; go(); show(); return; }
      show(); tok++; go(); const P = [], Q = r.qs.Q.map((q, i) => { if (!r.qs.P[i]) return q; let k = P.indexOf(r.qs.P[i]); if (k < 0) k = P.push(r.qs.P[i]) - 1; return { ...q, p: k }; }); exam(f.t, P, Q);
    }));

    /* ---------- होमपेजवरील कार्ड: आजच्या कामांतील पहिले काम (Ajit, 2026-12-30); टॉपिक उघडला की पूर्ण (vd-aaj.tp) ---------- */
    hc.className = "tpk"; hc.innerHTML = `<h3><span class="aj-n" id="tp-n" aria-hidden="true">१</span><span>🎯 </span><span class="mini-mr">टॉपिक अभ्यास</span><span class="mini-en" lang="en">Study by Topic</span></h3><p><span class="mini-mr">विषय आणि टॉपिक निवडा. नोट्स, मागील प्रश्न आणि चाचणी एकाच ठिकाणी.</span><span class="mini-en" lang="en">Choose a subject and topic: notes, past questions and a test in one place.</span></p><div id="tp-home"></div>`;
    const place = (n) => { const s = $("aj-tp"); if (s && s.isConnected) { s.append(hc); show(); return; } const a = (n > 40 && ($("hm-hero") || $("home-tiles"))); if (a) { a.after(hc); show(); } else setTimeout(() => place(n + 1), 50); }; place(0);
    js("data/topic.json?v=" + Math.floor(Date.now() / 18e5)).then((x) => { IX = x; show(); }).catch(() => { hc.hidden = true; if (location.hash.startsWith("#topic")) fail(); });
    window.addEventListener("hashchange", show);
    new MutationObserver(() => { const v = location.hash.slice(1).split("/")[0]; if (!v || v === "home") show(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  })();
  (function teenTab() {
    /* दिनविशेष (#dinvishesh), नकाशा सराव (#nakasha), इंग्रजी शब्दसंग्रह (#shabd): deploy/teen-tab.
       data/dinvishesh.json, data/nakasha.json, data/shabd.json; टॅब उघडल्यावरच डाउनलोड होतात. */
    const el = (id) => $(id), T = (a, b) => document.documentElement.classList.contains("en") ? b : a, L4 = ["A", "B", "C", "D"];
    const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const uniq = (a) => [...new Set(a)], now = () => new Date(Date.now() + 198e5), dn = (d) => Math.floor((d || now()).getTime() / 864e5);
    const load = (box, u, cb) => { if (load[u]) return cb(load[u]); box.innerHTML = `<p class="sub">${T("लोड होत आहे…", "Loading…")}</p>`; get(u).then((j) => { load[u] = j; cb(j); }).catch(() => { box.innerHTML = `<p class="callout">माहिती लोड झाली नाही. इंटरनेट तपासा. <button type="button" class="chip" data-re>🔄 पुन्हा प्रयत्न करा</button></p>`; box.querySelector("[data-re]").onclick = () => load(box, u, cb); }); };
    const tabs = (L, cur, attr, cls) => `<div class="mk-row tt-tabs ${cls || ""}">${L.map(([k, t]) => `<button type="button" class="chip" data-${attr}="${k}" aria-pressed="${k === cur}">${t}</button>`).join("")}</div>`;
    const mk = (q, right, wrong, e) => { const o = shuf([right, ...uniq(wrong).filter((x) => x && x !== right).slice(0, 3)]); return o.length < 4 ? null : { q, o, a: o.indexOf(right), e }; };

    /* 10 प्रश्नांचा सराव: उत्तर दाबताच बरोबर/चूक व स्पष्टीकरण; चुकलेले "चुकलेले प्रश्न" मध्ये */
    function quiz(box, qs, sec, again) {
      let r = 0, w = 0; const N = qs.length;
      box.innerHTML = qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${i + 1}.</b> ${esc(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button type="button" class="opt" data-k="${k}">${L4[k]}. ${esc(o)}</button>`).join("")}</div></div>`).join("") + `<div class="tt-res" role="status"></div>`;
      const res = box.querySelector(".tt-res"), upd = () => {
        const d = r + w; res.innerHTML = d < N ? `<p class="sub">${d} / ${N} प्रश्न सोडवले</p>` : `<div class="tt-score"><b>${r} / ${N}</b> बरोबर${w ? `. चुकलेले ${w} प्रश्न <a href="#chuk">चुकलेले प्रश्न</a> मध्ये जमा झाले.` : ". उत्तम!"} <button type="button" class="btn" data-again>🔄 नवीन 10 प्रश्न</button></div>`;
        if (d >= N) res.querySelector("[data-again]").onclick = () => { again(); box.scrollIntoView({ block: "start" }); };
      };
      upd();
      box.onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return; const c = b.closest(".qcard"), q = qs[+c.dataset.i], k = +b.dataset.k, ok = k === q.a;
        c.querySelectorAll(".opt").forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add("right"); }); if (!ok) { b.classList.add("wrong"); srsWrong(q); }
        ok ? r++ : w++; if (window.__ansLog) window.__ansLog(sec, ok ? 1 : 0, ok ? 0 : 1);
        if (q.e) c.querySelector(".opts").insertAdjacentHTML("afterend", `<p class="exp">${ok ? "✅" : "❌"} ${esc(q.e)}</p>`); upd();
      };
    }

    /* ================= इंग्रजी शब्दसंग्रह ================= */
    const POS = { n: "नाम", v: "क्रियापद", adj: "विशेषण", adv: "क्रियाविशेषण", prep: "शब्दयोगी अव्यय", conj: "उभयान्वयी अव्यय" }, S0 = 20816;
    const sh = { t: "aaj", off: 0, f: "W", q: "", n: 50, py: false };
    const star = (x) => x[x.length - 1] ? `<span class="tt-star">⭐ परीक्षेत विचारलेला</span>` : "";
    const say = (w) => window.speechSynthesis ? `<button type="button" class="tt-say" data-say="${esc(w.split(" / ")[0])}" aria-label="${esc(w)} उच्चार ऐका">🔊</button>` : "";
    const row = (a, b) => b ? `<p class="tt-r"><b>${a}</b><span lang="en">${esc(b)}</span></p>` : "";
    const wCard = (x) => `<div class="tt-w"><h3><span lang="en">${esc(x[0])}</span>${say(x[0])}${POS[x[1]] ? `<small>${POS[x[1]]}</small>` : ""}</h3><p class="tt-m">${esc(x[2])}</p>${row("समानार्थी", x[3].join(", "))}${row("विरुद्धार्थी", x[4].join(", "))}${x[5] ? `<p class="tt-e" lang="en">${esc(x[5])}</p>` : ""}${star(x)}</div>`;
    const iCard = (x) => `<div class="tt-w tt-i"><h3><span lang="en">${esc(x[0])}</span>${say(x[0])}<small>वाक्प्रचार</small></h3><p class="tt-m">${esc(x[1])}</p>${row("Meaning", x[2])}${x[3] ? `<p class="tt-e" lang="en">${esc(x[3])}</p>` : ""}${star(x)}</div>`;
    const oCard = (x) => `<div class="tt-w tt-o"><h3><span lang="en">${esc(x[1])}</span>${say(x[1])}<small>एका शब्दात उत्तर</small></h3><p class="tt-m">${esc(x[2])}</p>${row("Phrase", x[0])}${star(x)}</div>`;
    const slice = (A, d, n) => Array.from({ length: n }, (_, i) => A[(((d * n + i) % A.length) + A.length) % A.length]);
    const dayW = (D, d) => ({ W: slice(D.W, d, 7), I: slice(D.I, d, 2), O: slice(D.O, d, 1) });
    const rel = (x) => new Set([x[0], ...x[3]].map((s) => s.toLowerCase())), hit = (A, B) => { for (const b of B) if (A.has(b.toLowerCase())) return true; return false; };
    const mw = (s) => s.split(/[,\s/()]+/).filter((z) => z.length > 2);
    function wq(D, x, i) {
      const R = rel(x), M = new Set(mw(x[2])), far = shuf(D.W).filter((y) => y !== x && !hit(R, [y[0], ...y[3]]) && !(x[4].length && hit(new Set(x[4].map((s) => s.toLowerCase())), [y[0], ...y[3]])) && !mw(y[2]).some((z) => M.has(z)));
      const e = `${x[0]} = ${x[2]}. समानार्थी: ${x[3].join(", ")}.${x[4].length ? ` विरुद्धार्थी: ${x[4].join(", ")}.` : ""}`, same = far.filter((y) => y[1] === x[1]), F = same.length > 8 ? same : far, k = i % (x[4].length ? 3 : 2);
      if (k === 0) return mk(`Choose the synonym of "${x[0]}".`, x[3][0], [x[4][0], ...F.map((y) => y[3][0])], e);
      if (k === 1) return mk(`"${x[0]}" या शब्दाचा अर्थ काय?`, x[2], F.map((y) => y[2]), e);
      return mk(`Choose the antonym of "${x[0]}".`, x[4][0], [x[3][0], ...F.map((y) => y[3][0])], e);
    }
    const iq = (D, x) => { const M = new Set(mw(x[1])), F = shuf(D.I).filter((y) => y !== x && !mw(y[1]).some((z) => M.has(z))); return mk(`Choose the correct meaning of the idiom: "${x[0]}"`, x[2], F.map((y) => y[2]), `${x[0]} = ${x[1]}.`); };
    const oq = (D, x) => mk(`Choose one word for: "${x[0]}"`, x[1], shuf(D.O).filter((y) => y !== x && y[2] !== x[2]).map((y) => y[1]), `${x[1]} = ${x[2]}.`);
    const setQ = (D, P) => shuf([...P.W.map((x, i) => wq(D, x, i + Math.floor(Math.random() * 3))), ...P.I.map((x) => iq(D, x)), ...P.O.map((x) => oq(D, x))].filter(Boolean));
    function shabd(D) {
      const box = el("sh-main"), d = dn() - S0 - sh.off, P = dayW(D, d);
      const lab = sh.off === 0 ? "आजचे 10 शब्द" : sh.off === 1 ? "कालचे 10 शब्द" : `${sh.off} दिवसांपूर्वीचे 10 शब्द`;
      let h = tabs([["aaj", "📖 " + T("रोजचे 10 शब्द", "Daily 10")], ["sarav", "✍️ " + T("सराव", "Practice")], ["sarv", "🔎 " + T("सर्व शब्द", "All words")]], sh.t, "sht");
      if (sh.t === "aaj") h += `<div class="tt-nav"><button type="button" class="chip" data-off="1">‹ आधीचे</button><b>${lab}</b><button type="button" class="chip" data-off="-1"${sh.off ? "" : " disabled"}>पुढचे ›</button></div><div class="tt-g">${P.W.map(wCard).join("")}${P.I.map(iCard).join("")}${P.O.map(oCard).join("")}</div><button type="button" class="btn tt-go" data-qz>✍️ या 10 शब्दांवर प्रश्न सोडवा</button><div id="sh-q"></div>`;
      else if (sh.t === "sarav") h += `<p class="sub">संपूर्ण संग्रहातून 10 प्रश्न. परीक्षेत विचारलेले शब्द जास्त येतात.</p><div id="sh-q"></div>`;
      else h += `<div class="tt-f"><select aria-label="प्रकार" data-shf>${[["W", "शब्द", D.W], ["I", "वाक्प्रचार", D.I], ["O", "एका शब्दात उत्तर", D.O]].map((x) => `<option value="${x[0]}"${x[0] === sh.f ? " selected" : ""}>${x[1]} (${x[2].length})</option>`).join("")}</select><input type="search" data-shs placeholder="शब्द किंवा अर्थ शोधा" value="${esc(sh.q)}" aria-label="शब्द शोधा"><label class="tt-ck"><input type="checkbox" data-shp${sh.py ? " checked" : ""}> फक्त परीक्षेत विचारलेले</label></div><div id="sh-l"></div>`;
      box.innerHTML = h;
      const rnd = () => { const pk = (A, n) => { const p = A.filter((x) => x[x.length - 1]); return shuf(uniq([...shuf(p).slice(0, Math.ceil(n * .6)), ...shuf(A).slice(0, n * 2)]).slice(0, n)); }; quiz(el("sh-q"), setQ(D, { W: pk(D.W, 7), I: pk(D.I, 2), O: pk(D.O, 1) }), "shabd", rnd); };
      if (sh.t === "sarav") rnd(); if (sh.t === "sarv") list(D);
      box.onclick = (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.say) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = "en-IN"; u.rate = .85; speechSynthesis.speak(u); } catch (x) {} return; }
        if (b.dataset.sht) { sh.t = b.dataset.sht; sh.n = 50; shabd(D); } else if (b.dataset.off) { sh.off = Math.max(0, sh.off + +b.dataset.off); shabd(D); }
        else if ("qz" in b.dataset) { const go = () => quiz(el("sh-q"), setQ(D, P), "shabd", go); go(); b.hidden = true; el("sh-q").scrollIntoView({ block: "start" }); } else if ("more" in b.dataset) { sh.n += 50; list(D); }
      };
      box.oninput = (e) => { const t = e.target; if ("shs" in t.dataset) sh.q = t.value; else if ("shf" in t.dataset) sh.f = t.value; else if ("shp" in t.dataset) sh.py = t.checked; else return; sh.n = 50; list(D); };
    }
    function list(D) {
      const q = sh.q.trim().toLowerCase(), C = { W: wCard, I: iCard, O: oCard }[sh.f], K = sh.f === "O" ? 1 : 0;
      const A = D[sh.f].filter((x) => (!sh.py || x[x.length - 1]) && (!q || x.slice(0, -1).join(" ").toLowerCase().includes(q))).sort((a, b) => (q ? b[K].toLowerCase().startsWith(q) - a[K].toLowerCase().startsWith(q) : 0) || a[K].localeCompare(b[K], "en"));
      el("sh-l").innerHTML = A.length ? `<p class="sub">${A.length} नोंदी</p><div class="tt-g">${A.slice(0, sh.n).map(C).join("")}</div>${A.length > sh.n ? `<button type="button" class="btn tt-go" data-more>आणखी दाखवा</button>` : ""}` : `<p class="callout">असा शब्द सापडला नाही.</p>`;
    }

    /* ================= दिनविशेष ================= */
    const MN = "जानेवारी फेब्रुवारी मार्च एप्रिल मे जून जुलै ऑगस्ट सप्टेंबर ऑक्टोबर नोव्हेंबर डिसेंबर".split(" "), WD = "रविवार सोमवार मंगळवार बुधवार गुरुवार शुक्रवार शनिवार".split(" ");
    const p2 = (n) => String(n).padStart(2, "0"), dmr = (k) => `${+k.slice(3)} ${MN[+k.slice(0, 2) - 1]}`, GR = { d: ["📅", "आजचे दिन"], j: ["🎂", "जयंती"], s: ["🕯️", "स्मृतिदिन"], g: ["📜", "या दिवशी घडलेल्या घटना"] }, BY = { d: "", j: "जन्म ", s: "निधन ", g: "" };
    const dv = { t: "aaj", d: null, m: null, imp: true, ty: "", qm: "" };
    /* दरवर्षी तारीख बदलणारे दिवस: [महिना, वार, कितवा (−1 = शेवटचा), नाव] */
    const MOV = [[1, 0, -1, "जागतिक कुष्ठरोग दिन (जानेवारीचा शेवटचा रविवार)"], [3, 4, 2, "जागतिक मूत्रपिंड (किडनी) दिन (मार्चचा दुसरा गुरुवार)"], [5, 0, 2, "मातृदिन (मे महिन्याचा दुसरा रविवार)"], [5, 2, 1, "जागतिक दमा दिन (मे महिन्याचा पहिला मंगळवार)"], [6, 0, 3, "पितृदिन (जूनचा तिसरा रविवार)"], [7, 6, 1, "आंतरराष्ट्रीय सहकार दिन (जुलैचा पहिला शनिवार)"], [8, 0, 1, "मैत्री दिन (भारतात ऑगस्टचा पहिला रविवार)"], [10, 1, 1, "जागतिक अधिवास दिन (ऑक्टोबरचा पहिला सोमवार)"], [10, 4, 2, "जागतिक दृष्टी दिन (ऑक्टोबरचा दुसरा गुरुवार)"], [11, 4, 3, "जागतिक तत्त्वज्ञान दिन (नोव्हेंबरचा तिसरा गुरुवार)"]];
    const mov = (y) => { const o = {}; MOV.forEach(([m, w, n, t]) => { const last = new Date(Date.UTC(y, m, 0)).getUTCDate(); let d = n > 0 ? 1 + ((w - new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 7) % 7) + (n - 1) * 7 : last - ((new Date(Date.UTC(y, m, 0)).getUTCDay() - w + 7) % 7); const k = p2(m) + "-" + p2(d); (o[k] = o[k] || []).push(["d", "", t, 1]); }); return o; };
    const on = (D, k, y) => [...(D[k] || []), ...(mov(y)[k] || [])];
    const li = (e) => `<li${e[3] ? ' class="imp"' : ""}>${e[1] ? `<b>${BY[e[0]]}${e[1]}</b> ` : ""}${esc(e[2])}</li>`;
    const nm = (e) => e[2].split(",")[0].replace(/\s*\([^)]*\)/g, "").trim();
    function dq(D, m) {
      const A = []; Object.keys(D).forEach((k) => D[k].forEach((e) => { if (e[3] && !/काही/.test(e[2])) A.push({ k, e, n: nm(e) }); }));
      const cnt = {}; A.forEach((x) => { if (x.e[0] === "d") cnt[x.n] = (cnt[x.n] || 0) + 1; }); const DD = A.filter((x) => x.e[0] === "d" && cnt[x.n] === 1);
      const near = (x, P) => { const o = shuf(uniq(P.map((y) => y.k)).filter((k) => k !== x.k && !D[k].some((e) => nm(e) === x.n))), s = o.filter((k) => k.slice(0, 2) === x.k.slice(0, 2)); return [...s.slice(0, 1), ...o.filter((k) => !s.includes(k))]; };
      const ex = (x) => `${dmr(x.k)}: ${x.e[1] ? BY[x.e[0]] + x.e[1] + ", " : ""}${x.e[2]}.`, out = [], S = (P) => shuf(P.filter((x) => !m || x.k.slice(0, 2) === m));
      S(DD).slice(0, 6).forEach((x, i) => out.push(i % 2 ? mk(`${dmr(x.k)} रोजी कोणता दिवस साजरा केला जातो?`, x.n, shuf(DD).filter((y) => y.k !== x.k).map((y) => y.n), ex(x)) : mk(`"${x.n}" कधी असतो?`, dmr(x.k), near(x, DD).map(dmr), ex(x))));
      const J = A.filter((x) => x.e[0] === "j"), M = A.filter((x) => x.e[0] === "s"), G = A.filter((x) => x.e[0] === "g" && !/\d{3,4}/.test(x.e[2]));
      S(J).slice(0, 2).forEach((x) => out.push(mk(`${x.n} यांची जयंती कधी असते?`, dmr(x.k), near(x, J).map(dmr), ex(x)))); S(M).slice(0, 1).forEach((x) => out.push(mk(`${x.n} यांचा स्मृतिदिन कधी असतो?`, dmr(x.k), near(x, M).map(dmr), ex(x))));
      S(G).slice(0, 2).forEach((x) => { const y = +x.e[1], cap = now().getUTCFullYear(); out.push(mk(`कोणत्या वर्षी? ${x.e[2]}`, String(y), shuf([-12, -7, -5, -3, -2, 2, 3, 4, 6, 9]).map((z) => y + z).filter((z) => z <= cap).map(String), ex(x))); });
      return shuf(out.filter(Boolean)).slice(0, 10);
    }
    function din(D) {
      const box = el("dv-main"), t = now(), d = dv.d || t, k = p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate()), y = d.getUTCFullYear(), isT = dn(d) === dn(t); if (!dv.m) dv.m = p2(t.getUTCMonth() + 1);
      let h = tabs([["aaj", "📅 " + T("दिवसानुसार", "By day")], ["mah", "🗓️ " + T("महिन्यानुसार", "By month")], ["sarav", "✍️ " + T("सराव", "Practice")]], dv.t, "dvt");
      if (dv.t === "aaj") {
        const E = on(D, k, y);
        h += `<div class="tt-nav"><button type="button" class="chip" data-dd="-1" aria-label="आदला दिवस">‹ ${T("आधी", "Prev")}</button><label class="tt-date"><b>${+k.slice(3)} ${MN[d.getUTCMonth()]} ${y}</b><small>${WD[d.getUTCDay()]}${isT ? ", आज" : ""} · तारीख निवडा</small><input type="date" data-dt value="${y}-${k}" aria-label="तारीख निवडा"></label><button type="button" class="chip" data-dd="1" aria-label="पुढचा दिवस">${T("पुढे", "Next")} ›</button></div>${isT ? "" : `<p style="text-align:center"><button type="button" class="chip" data-dd="0">आजचा दिवस दाखवा</button></p>`}`;
        h += `<div class="dv-g">${Object.keys(GR).map((g) => { const L = E.filter((e) => e[0] === g); return L.length ? `<div class="dv-b dv-${g}"><h3>${GR[g][0]} ${g === "d" && !isT ? "या दिवसाचे महत्त्व" : GR[g][1]}</h3><ul>${L.map(li).join("")}</ul></div>` : ""; }).join("")}</div><p class="sub">⭐ असलेल्या नोंदी परीक्षेसाठी जास्त महत्त्वाच्या.</p>`;
      } else if (dv.t === "mah") {
        const M = mov(t.getUTCFullYear()), K = uniq([...Object.keys(D), ...Object.keys(M)]).filter((x) => x.slice(0, 2) === dv.m).sort();
        h += `<div class="tt-f"><select aria-label="महिना" data-dm>${MN.map((n, i) => `<option value="${p2(i + 1)}"${p2(i + 1) === dv.m ? " selected" : ""}>${n}</option>`).join("")}</select><select aria-label="प्रकार" data-dty>${[["", "सर्व प्रकार"], ["d", "महत्त्वाचे दिन"], ["j", "जयंती"], ["s", "स्मृतिदिन"], ["g", "घटना"]].map((x) => `<option value="${x[0]}"${x[0] === dv.ty ? " selected" : ""}>${x[1]}</option>`).join("")}</select><label class="tt-ck"><input type="checkbox" data-di${dv.imp ? " checked" : ""}> फक्त परीक्षेसाठी महत्त्वाचे</label></div><div class="dv-m">${K.map((x) => { const L = on(D, x, t.getUTCFullYear()).filter((e) => (!dv.imp || e[3]) && (!dv.ty || e[0] === dv.ty)); return L.length ? `<div class="dv-r"><b>${dmr(x)}</b><ul>${L.map((e) => `<li>${GR[e[0]][0]} ${e[1] ? `<b>${BY[e[0]]}${e[1]}</b> ` : ""}${esc(e[2])}</li>`).join("")}</ul></div>` : ""; }).join("")}</div>`;
      } else h += `<div class="tt-f"><select aria-label="कोणता महिना" data-dqm><option value="">पूर्ण वर्ष</option>${MN.map((n, i) => `<option value="${p2(i + 1)}"${p2(i + 1) === dv.qm ? " selected" : ""}>${n}</option>`).join("")}</select></div><div id="dv-q"></div>`;
      box.innerHTML = h; if (dv.t === "sarav") { const go = () => quiz(el("dv-q"), dq(D, dv.qm), "dinvishesh", go); go(); }
      box.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.dvt) { dv.t = b.dataset.dvt; din(D); } else if (b.dataset.dd) { const n = +b.dataset.dd; dv.d = n ? new Date(d.getTime() + n * 864e5) : null; din(D); } };
      box.onchange = (e) => { const x = e.target, s = x.dataset; if ("dt" in s) { if (!x.value) return; dv.d = new Date(x.value + "T00:00:00Z"); } else if ("dm" in s) dv.m = x.value; else if ("dty" in s) dv.ty = x.value; else if ("di" in s) dv.imp = x.checked; else if ("dqm" in s) dv.qm = x.value; else return; din(D); };
    }

    /* ================= नकाशा सराव ================= */
    const nk = { m: "MH", c: "a", md: "olkha", z: 1, sel: -1, n: 0, r: 0, seq: null, done: false };
    const CN = (m) => ({ a: m === "MH" ? "जिल्हे" : "राज्ये व केंद्रशासित प्रदेश", r: "नद्या", d: "धरणे", s: m === "MH" ? "अभयारण्ये व राष्ट्रीय उद्याने" : "राष्ट्रीय उद्याने" }), CI = { a: "🗺️", r: "🌊", d: "🧱", s: "🐅" };
    const WHAT = (m) => ({ a: m === "MH" ? "जिल्हा" : "राज्य / केंद्रशासित प्रदेश", r: "नदी", d: "धरण", s: m === "MH" ? "अभयारण्य / राष्ट्रीय उद्यान" : "राष्ट्रीय उद्यान" });
    const inf = (x, c) => c === "a" ? x[4] : c === "r" ? x[2] : x[3], xy = (x, c) => c === "a" ? [x[2], x[3]] : c === "r" ? null : [x[1], x[2]];
    function nakasha(D) {
      const box = el("nk-main"), M = D[nk.m], A = M[nk.c], c = nk.c, W = M.w, H = M.h, w0 = Math.max(280, Math.min(720, box.clientWidth || 340)), k = W / (w0 * nk.z), wh = WHAT(nk.m)[c];
      const tiny = {}; if (c === "a") A.forEach((x, i) => { const n = x[1].match(/-?[\d.]+/g).map(Number), X = n.filter((_, j) => !(j % 2)), Y = n.filter((_, j) => j % 2); if (Math.min(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)) < 17) tiny[i] = 1; });
      if (!nk.seq) { nk.seq = shuf(A.map((_, i) => i).filter((i) => nk.md !== "shodha" || !tiny[i])).slice(0, 10); nk.n = nk.r = 0; nk.done = false; nk.pick = null; nk.op = null; }
      const N = nk.seq.length, end = nk.md !== "paha" && nk.n >= N, cur = nk.md === "paha" ? nk.sel : end ? -1 : nk.seq[nk.n], x = A[cur], show = nk.md !== "shodha" || nk.done;
      if (nk.md === "olkha" && x && !nk.op) {
        const p = xy(x, c), o = A.map((_, i) => i).filter((i) => i !== cur); if (p) o.sort((a, b) => { const q = xy(A[a], c), r = xy(A[b], c); return Math.hypot(q[0] - p[0], q[1] - p[1]) - Math.hypot(r[0] - p[0], r[1] - p[1]); });
        nk.op = shuf([cur, ...shuf(p ? o.slice(0, 9) : o).slice(0, 3)]);
      }
      const cls = (i) => (i === cur && show && x ? (nk.md === "shodha" ? " ok" : " on") : "") + (nk.md === "shodha" && nk.done && i === nk.pick && i !== cur ? " no" : "");
      let g = M.a.map((a, i) => `<path class="nk-a${c === "a" ? cls(i) : ""}" data-i="${i}" d="${a[1]}"/>`).join("");
      if (c !== "a" && c !== "r" ) g += M.r.map((r) => `<path class="nk-r dim" d="${r[1]}"/>`).join(""); if (c === "r") g += M.r.map((r, i) => `<path class="nk-r${cls(i)}" data-i="${i}" d="${r[1]}"/>`).join("");
      if (c === "d" || c === "s") g += A.map((p, i) => [i, `<circle class="nk-p nk-${c}${cls(i)}" cx="${p[1]}" cy="${p[2]}" r="${(cls(i) ? 8 : 5) * k}"/>`]).sort((a, b) => !!cls(a[0]) - !!cls(b[0])).map((p) => p[1]).join("");
      const ring = (i) => c === "a" && tiny[i] ? `<circle class="nk-ring" cx="${A[i][2]}" cy="${A[i][3]}" r="${13 * k}"/>` : ""; if (x && show) g += ring(cur);
      const tx = (i) => { let p = xy(A[i], c); if (!p) { const n = A[i][1].match(/-?[\d.]+/g).map(Number), h = Math.floor(n.length / 4) * 2; p = [n[h], n[h + 1]]; } const an = p[0] < W * .2 ? "start" : p[0] > W * .8 ? "end" : "middle"; return `<text class="nk-t" x="${p[0]}" y="${p[1] - (c === "a" && !tiny[i] ? -4 : 13) * k}" text-anchor="${an}" font-size="${14 * k}" stroke-width="${4 * k}">${esc(A[i][0])}</text>`; };
      if (nk.md === "paha" && x) g += tx(cur); if (nk.md === "shodha" && nk.done) { g += tx(cur); if (nk.pick != null && nk.pick !== cur) g += tx(nk.pick); } if (nk.md === "olkha" && nk.done && x) g += tx(cur);
      const svg = `<div class="nk-w"><div class="nk-sc"><svg viewBox="0 0 ${W} ${H}" style="width:${w0 * nk.z}px" role="img" aria-label="${nk.m === "MH" ? "महाराष्ट्राचा" : "भारताचा"} नकाशा">${g}</svg></div><div class="nk-z"><small>नकाशा लहान-मोठा करा</small><button type="button" data-z="1" aria-label="नकाशा मोठा करा"${nk.z >= 3 ? " disabled" : ""}>+</button><button type="button" data-z="-1" aria-label="नकाशा लहान करा"${nk.z <= 1 ? " disabled" : ""}>−</button></div></div>`;
      let q = "", b = "";
      if (nk.md === "paha") { q = x ? `<b>${esc(x[0])}</b><br>${esc(inf(x, c))}` : `नकाशावर ${c === "r" ? "नदीवर" : c === "a" ? "भागावर" : "ठिपक्यावर"} दाबा किंवा खालील यादीतून निवडा.`; b = `<div class="nk-l">${A.map((a, i) => `<button type="button" data-ls="${i}" aria-pressed="${i === cur}">${esc(a[0])}</button>`).join("")}</div>`; }
      else if (end) { q = `<b>${nk.r} / ${N}</b> बरोबर. ${nk.r === N ? "उत्तम!" : nk.r >= N * .6 ? "छान! आणखी एकदा प्रयत्न करा." : "आधी 'पाहा' मधून नकाशा वाचा आणि पुन्हा सराव करा."}`; b = `<button type="button" class="btn tt-go" data-new>🔄 पुन्हा 10 प्रश्न</button>`; }
      else {
        const ok = nk.pick === cur, r = nk.done ? `<p class="exp">${ok ? "✅ बरोबर." : `❌ बरोबर उत्तर: <b>${esc(x[0])}</b>.${nk.md === "shodha" && nk.pick != null ? ` तुम्ही दाबले: ${esc(A[nk.pick][0])}.` : ""}`} ${esc(inf(x, c))}</p><button type="button" class="btn tt-go" data-nx>${nk.n + 1 < N ? "पुढचा प्रश्न ›" : "निकाल पाहा"}</button>` : "";
        q = `<small>प्रश्न ${nk.n + 1} / ${N} · बरोबर ${nk.r}</small><br>` + (nk.md === "olkha" ? `नकाशावर ${c === "d" || c === "s" ? "मोठ्या ठिपक्याने" : "ठळक रंगाने"} दाखवलेले ${wh} ओळखा.`.replace("दाखवलेले नदी", "दाखवलेली नदी").replace("दाखवलेले जिल्हा", "दाखवलेला जिल्हा") : `नकाशावर <b>${esc(x[0])}</b> कुठे आहे तिथे दाबा.`);
        b = (nk.md === "olkha" ? `<div class="opts nk-o">${nk.op.map((i, j) => `<button type="button" class="opt${nk.done ? (i === cur ? " right" : i === nk.pick ? " wrong" : "") : ""}" data-op="${i}"${nk.done ? " disabled" : ""}>${L4[j]}. ${esc(A[i][0])}</button>`).join("")}</div>` : "") + r;
      }
      const sc = box.querySelector(".nk-sc"), sp = sc && sc.dataset.z === String(nk.z) + nk.m ? [sc.scrollLeft, sc.scrollTop] : null;
      box.innerHTML = tabs([["MH", "महाराष्ट्र"], ["IN", "भारत"]], nk.m, "nm") + tabs(Object.entries(CN(nk.m)).map(([a, t]) => [a, CI[a] + " " + t]), c, "nc") + tabs([["olkha", "❓ ओळखा"], ["shodha", "👆 नकाशावर शोधा"], ["paha", "👁️ पाहा"]], nk.md, "nd", "nk-md") + `<div class="nk-box"><div class="nk-q" aria-live="polite">${q}</div>${svg}<div class="nk-b">${b}</div></div><p class="nk-c">नकाशा अभ्यासासाठी आहे; सीमा, नद्या व ठिकाणे अंदाजे दाखवली आहेत. नद्यांची काही माहिती © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></p>`;
      const s2 = box.querySelector(".nk-sc"); s2.dataset.z = String(nk.z) + nk.m;
      if (sp) { s2.scrollLeft = sp[0]; s2.scrollTop = sp[1]; } else if (nk.z > 1) { const p = (x && show && xy(x, c)) || [W / 2, H / 2]; s2.scrollLeft = p[0] / k - s2.clientWidth / 2; s2.scrollTop = p[1] / k - s2.clientHeight / 2; }
      const reset = () => { nk.seq = null; nk.sel = -1; }, ans = (i) => { nk.pick = i; nk.done = true; const ok = i === cur; if (ok) nk.r++; if (window.__ansLog) window.__ansLog("nakasha", ok ? 1 : 0, ok ? 0 : 1); nakasha(D); };
      box.onclick = (e) => {
        const t = e.target.closest("button"), s = t && t.dataset;
        if (s) {
          if (s.nm) { nk.m = s.nm; nk.z = 1; reset(); } else if (s.nc) { nk.c = s.nc; reset(); } else if (s.nd) { nk.md = s.nd; reset(); } else if (s.z) nk.z = Math.max(1, Math.min(3, nk.z + +s.z * .75)); else if (s.op) return ans(+s.op); else if (s.ls) { nk.sel = +s.ls; nakasha(D); el("nk-main").querySelector(".nk-box").scrollIntoView({ block: "start" }); return; }
          else if ("nx" in s) { nk.n++; nk.done = false; nk.pick = null; nk.op = null; nakasha(D); el("nk-main").querySelector(".nk-box").scrollIntoView({ block: "start" }); return; } else if ("new" in s) reset(); else return; return nakasha(D);
        }
        const v = e.target.closest("svg"); if (!v || nk.md === "olkha" || end || (nk.md === "shodha" && nk.done)) return;
        const R = v.getBoundingClientRect(), X = (e.clientX - R.left) * W / R.width, Y = (e.clientY - R.top) * H / R.height; let bi = null, bd = 34 * k;
        if (c === "a") { const p = e.target.closest(".nk-a"); if (p) bi = +p.dataset.i; else A.forEach((a, i) => { const d = Math.hypot(a[2] - X, a[3] - Y); if (d < bd) { bd = d; bi = i; } }); if (nk.md === "paha") A.forEach((a, i) => { const d = Math.hypot(a[2] - X, a[3] - Y); if (tiny[i] && d < 7 * k) bi = i; }); }
        else if (c === "r") { let cd = 1e9; v.querySelectorAll(".nk-r").forEach((p) => { const n = p.getTotalLength(), i = +p.dataset.i; for (let z = 0; z <= n; z += 2) { const o = p.getPointAtLength(z), d = Math.hypot(o.x - X, o.y - Y); if (i === cur && d < cd) cd = d; if (d < bd) { bd = d; bi = i; } } }); if (nk.md === "shodha" && bi != null && cd <= bd + 5 * k) bi = cur; }
        else A.forEach((a, i) => { const d = Math.hypot(a[1] - X, a[2] - Y); if (d < bd) { bd = d; bi = i; } });
        if (bi == null) return; if (nk.md === "paha") { nk.sel = bi; nakasha(D); } else ans(bi);
      };
    }

    const V = { shabd: ["sh-main", "shabd", shabd], dinvishesh: ["dv-main", "dinvishesh", din], nakasha: ["nk-main", "nakasha", nakasha] }; let shown = {};
    const show = () => { const v = V[location.hash.slice(1).split("/")[0]]; if (!v) return; const d = dn(); if (shown[v[1]] === d) return; load(el(v[0]), `data/${v[1]}.json`, (D) => { shown[v[1]] = d; v[2](D); }); };
    let rz = 0; window.addEventListener("resize", () => { clearTimeout(rz); const w = innerWidth; if (w === nk.iw) return; nk.iw = w; rz = setTimeout(() => { if (load["data/nakasha.json"] && location.hash.slice(1) === "nakasha") nakasha(load["data/nakasha.json"]); }, 200); });
    nk.iw = innerWidth; window.addEventListener("hashchange", () => setTimeout(show, 0)); setTimeout(show, 0);
  })();
  /* ==== मुलाखत तयारी, MPSC कटऑफ, ३० दिवसांची उजळणी (deploy/tayari3; Ajit, 2026-12-30) ==== */
  const TYJ = {}, tyGet = (u) => TYJ[u] || (TYJ[u] = fetch(u).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { delete TYJ[u]; throw e; }));
  const tyFail = (el, fn) => { el.innerHTML = `<p class="empty">लोड झाले नाही. इंटरनेट तपासा. <button class="chip" type="button">🔄 पुन्हा प्रयत्न करा</button></p>`; el.querySelector("button").onclick = fn; };
  const tyOn = (id, fn) => { const go = () => { if (location.hash.slice(1).split("/")[0] === id) fn(location.hash.slice(1).split("/")[1] || ""); }; window.addEventListener("hashchange", go); setTimeout(go, 0); };
  const tyD = (iso) => new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso + "T12:00:00"));

  (function cutoffTab() {
    /* आयोगाच्या निकालांतील कटऑफ: data/cutoff.json (build_cutoff.py). T: e परीक्षा, y वर्ष, s टप्पा (p पूर्व, m मुख्य, f अंतिम), p पद, m कमाल गुण, d निकाल, r [प्रवर्ग, उपगट, गुण|null] */
    const box = $("co-box"); if (!box) return;
    const EX = { raj: "राज्यसेवा", b: "गट-ब", c: "गट-क" };
    const ST = { p: "पूर्व परीक्षा", m: "मुख्य परीक्षा", f: "अंतिम निवड" }, STN = { raj: { p: "मुख्य परीक्षेसाठी पात्र होण्याचे कटऑफ", m: "मुलाखतीसाठी पात्र होण्याचे कटऑफ", f: "मुख्य परीक्षा + मुलाखत मिळून अंतिम कटऑफ" }, b: { p: "मुख्य परीक्षेसाठी पात्र होण्याचे कटऑफ", m: "शारीरिक चाचणीसाठी पात्र होण्याचे कटऑफ", f: "अंतिम शिफारशीचे कटऑफ" }, c: { p: "मुख्य परीक्षेसाठी पात्र होण्याचे कटऑफ", f: "अंतिम शिफारशीचे कटऑफ" } };
    const CAT = { OPEN: "खुला", SC: "अनुसूचित जाती (SC)", ST: "अनुसूचित जमाती (ST)", VJA: "विमुक्त जाती (VJ-A)", NTB: "भटक्या जमाती (NT-B)", NTC: "भटक्या जमाती (NT-C)", NTD: "भटक्या जमाती (NT-D)", SBC: "विशेष मागास प्रवर्ग (SBC)", OBC: "इतर मागास वर्ग (OBC)", SEBC: "सामाजिक व शैक्षणिक मागास (SEBC)", EWS: "आर्थिकदृष्ट्या दुर्बल (EWS)", DIV: "दिव्यांग", ORP: "अनाथ", TR: "तृतीयपंथी" };
    const SUB = { g: "सर्वसाधारण", f: "महिला", s: "खेळाडू", sa: "खेळाडू (गट-अ)", sb: "खेळाडू (गट-ब)", e: "माजी सैनिक", a: "अंशकालीन", q: "भूकंपग्रस्त", p: "प्रकल्पग्रस्त", xf: "महिलांची जागा, सर्वसाधारणला", xs: "खेळाडूची जागा, सर्वसाधारणला", xsa: "खेळाडू (गट-अ) ची जागा, सर्वसाधारणला", ta: "प्रकार A", tb: "प्रकार B", tc: "प्रकार C", tde: "प्रकार D व E", tab: "प्रकार A व B" };
    const DT = { ta: "अंध, अल्पदृष्टी", tb: "कर्णबधिर", tc: "अस्थिव्यंग व इतर", tde: "बौद्धिक, बहुविकलांग व इतर" };
    const PO = { ALL: "सर्व पदे", PSI: "पोलीस उपनिरीक्षक (PSI)", STI: "राज्यकर निरीक्षक (STI)", ASO: "सहायक कक्ष अधिकारी (ASO)", SR: "दुय्यम निबंधक / मुद्रांक निरीक्षक", CT: "लिपिक-टंकलेखक", CTM: "लिपिक-टंकलेखक (मराठी)", CTE: "लिपिक-टंकलेखक (इंग्रजी)", TX: "कर सहायक", SE: "दुय्यम निरीक्षक, राज्य उत्पादन शुल्क", II: "उद्योग निरीक्षक", TA: "तांत्रिक सहायक", BL: "बेलिफ लिपिक",
      DYCA: "उपजिल्हाधिकारी", ACPA: "पोलीस उपअधीक्षक / सहायक पोलीस आयुक्त", ASCA: "सहायक राज्यकर आयुक्त", BDOA: "गटविकास अधिकारी (उच्च श्रेणी) / उपमुख्य कार्यकारी अधिकारी", TAHA: "तहसीलदार", ACMA: "मुख्याधिकारी / सहायक आयुक्त, नगरपरिषद (गट-अ)", COMB: "मुख्याधिकारी, नगरपरिषद (गट-ब)", MFAA: "सहायक संचालक, वित्त व लेखा सेवा", DRSA: "उपनिबंधक, सहकारी संस्था", EOEA: "शिक्षणाधिकारी", DEOB: "उपशिक्षणाधिकारी", POCA: "प्रकल्प अधिकारी / सहायक आयुक्त, आदिवासी विकास", APRB: "सहायक प्रकल्प अधिकारी / संशोधन अधिकारी (गट-ब)", APTB: "सहायक प्रकल्प अधिकारी (शिक्षण), आदिवासी विकास", CDPA: "बालविकास अधिकारी व समकक्ष", DDIA: "उद्योग उपसंचालक (तांत्रिक)", IOTB: "उद्योग अधिकारी (तांत्रिक)", ALCA: "सहायक कामगार आयुक्त", GLOB: "सरकारी कामगार अधिकारी", ACEA: "सहायक आयुक्त, कौशल्य विकास (गट-अ)", SDOB: "कौशल्य विकास, रोजगार व उद्योजकता मार्गदर्शन अधिकारी", SEOB: "कक्ष अधिकारी, मंत्रालय", PSOB: "कक्ष अधिकारी, MPSC", ARTA: "सहायक प्रादेशिक परिवहन अधिकारी (गट-अ)", ARTB: "सहायक प्रादेशिक परिवहन अधिकारी (गट-ब)", BDOB: "सहायक गटविकास अधिकारी", ARSB: "सहायक निबंधक, सहकारी संस्था", DSLB: "उपअधीक्षक, भूमी अभिलेख", DSEB: "उपअधीक्षक, राज्य उत्पादन शुल्क", ASEB: "सहायक आयुक्त, राज्य उत्पादन शुल्क", ICSB: "निरीक्षक, प्रमाणित शाळा व संस्था", ACRB: "सहायक नियंत्रक, शिधावाटप", IOSB: "निरीक्षण अधिकारी (पुरवठा)" };
    const PK = Object.keys(PO), CK = Object.keys(CAT), fm = (v) => num.format(v), S = Object.assign({ e: "raj", s: "p", p: "ALL", y: 0, c: "OPEN", u: "g", v: "" }, LS.get("vd-cutoff", {}));
    let D = null;
    const sel = (id, lb, L, cur) => `<label>${lb}<select data-co="${id}">${L.map(([k, n]) => `<option value="${k}"${String(k) === String(cur) ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
    const uniq = (a) => [...new Set(a)];
    const gap = (v, c) => { const d = Math.round((v - c) * 100) / 100; return d >= 0 ? `<span class="co-ok">✔ ${d ? fm(d) + " जास्त" : "बरोबर तेवढे"}</span>` : `<span class="co-no">${fm(-d)} कमी</span>`; };
    function draw() {
      if (!EX[S.e]) S.e = "raj"; let L = D.T.filter((t) => t.e === S.e);
      const ss = ["p", "m", "f"].filter((s) => L.some((t) => t.s === s)); if (!ss.includes(S.s)) S.s = "p"; L = L.filter((t) => t.s === S.s);
      const ps = uniq(L.map((t) => t.p)).sort((a, b) => PK.indexOf(a) - PK.indexOf(b)); if (!ps.includes(S.p)) S.p = ps[0]; L = L.filter((t) => t.p === S.p).sort((a, b) => b.y - a.y);
      const ys = L.map((t) => t.y); if (!ys.includes(+S.y)) S.y = ys[0]; const t = L.find((x) => x.y === +S.y);
      const v = parseFloat(String(S.v).replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c))), mine = v >= 0 && v <= t.m;
      const rowsBy = CK.map((c) => [c, t.r.filter((r) => r[0] === c)]).filter((x) => x[1].length);
      const cs = CK.filter((c) => L.some((x) => x.r.some((r) => r[0] === c))); const c0 = cs.includes(S.c) ? S.c : cs[0];
      const us = Object.keys(SUB).filter((u) => L.some((x) => x.r.some((r) => r[0] === c0 && r[1] === u))), u0 = us.includes(S.u) ? S.u : us[0];
      const same = uniq(L.map((x) => x.m)).length === 1, H = L.slice().reverse().map((x) => ({ y: x.y, m: x.m, v: (x.r.find((r) => r[0] === c0 && r[1] === u0) || [])[2] })), top = Math.max(1, ...H.map((x) => (x.v || 0) / x.m));
      LS.set("vd-cutoff", S);
      const main = rowsBy.filter(([c]) => !["DIV", "ORP", "TR"].includes(c)), oth = rowsBy.filter(([c]) => ["DIV", "ORP", "TR"].includes(c)), cell = (R, u) => { const r = R.find((x) => x[1] === u); return !r ? "–" : r[2] == null ? "–" : `<b>${fm(r[2])}</b>${mine ? "<br>" + gap(v, r[2]) : ""}`; };
      const extra = (R) => R.filter((r) => !["g", "f"].includes(r[1]) && r[2] != null).map((r) => `<li>${SUB[r[1]]}: <b>${fm(r[2])}</b></li>`).join("");
      box.innerHTML = `<div class="ty-chips" role="group" aria-label="परीक्षा">${Object.entries(EX).map(([k, n]) => `<button type="button" class="ty-b" data-coe="${k}" aria-pressed="${k === S.e}">${n}</button>`).join("")}</div>
        <div class="ty-chips" role="group" aria-label="टप्पा">${ss.map((s) => `<button type="button" class="ty-b sm" data-cos="${s}" aria-pressed="${s === S.s}">${ST[s]}</button>`).join("")}</div>
        <div class="ty-sel">${ps.length > 1 ? sel("p", "पद", ps.map((p) => [p, PO[p] || p]), S.p) : ""}${sel("y", "परीक्षेचे वर्ष", ys.map((y) => [y, String(y)]), S.y)}<label>तुमचे गुण<input data-co="v" type="text" inputmode="decimal" placeholder="उदा. ${fm(Math.round(t.m * .55))}" value="${esc(S.v)}"></label></div>
        <h3 class="sec">${EX[t.e]} ${t.y}: ${t.p === "ALL" ? ST[t.s] : esc(PO[t.p])}</h3>
        <p class="sub">${STN[t.e][t.s]}. एकूण ${fm(t.m)} गुणांपैकी. निकाल: ${tyD(t.d)}.</p>
        ${S.v && !mine ? `<p class="callout">गुण ० ते ${fm(t.m)} या मर्यादेत लिहा.</p>` : ""}
        <div class="tablebox"><table class="dtable co-t"><thead><tr><th>प्रवर्ग</th><th>सर्वसाधारण</th><th>महिला</th></tr></thead><tbody>${main.map(([c, R]) => { const x = extra(R); return `<tr${c === c0 ? ' class="me"' : ""}><td>${CAT[c]}${x ? `<details><summary>इतर राखीव जागा</summary><ul>${x}</ul></details>` : ""}</td><td>${cell(R, "g")}</td><td>${cell(R, "f")}</td></tr>`; }).join("")}</tbody></table></div>
        ${oth.length ? `<div class="tablebox"><table class="dtable co-t"><thead><tr><th>दिव्यांग, अनाथ व तृतीयपंथी</th><th>गुण</th></tr></thead><tbody>${oth.map(([c, R]) => R.map((r) => `<tr><td>${CAT[c]}${r[1] === "g" ? "" : ": " + SUB[r[1]]}${c === "DIV" && DT[r[1]] ? ` <small>(${DT[r[1]]})</small>` : ""}</td><td>${r[2] == null ? "–" : `<b>${fm(r[2])}</b>`}</td></tr>`).join("")).join("")}</tbody></table></div>` : ""}
        <p class="sub">“–” म्हणजे त्या गटात जागा नव्हती किंवा कोणीही पात्र ठरले नाही.</p>
        <h3 class="sec">तुमच्या प्रवर्गाचे कटऑफ वर्षानुसार</h3>
        <div class="ty-sel">${sel("c", "प्रवर्ग", cs.map((c) => [c, CAT[c]]), c0)}${sel("u", "गट", us.map((u) => [u, SUB[u]]), u0)}</div>
        <div class="co-bars">${H.map((x) => `<div class="co-r"><span>${x.y}</span><i><u style="width:${x.v == null ? 0 : Math.max(2, x.v / x.m / top * 100)}%"></u></i><b>${x.v == null ? "–" : fm(x.v)}${same || x.v == null ? "" : `<small> / ${fm(x.m)}</small>`}</b></div>`).join("")}</div>
        ${same ? "" : `<p class="sub">काही वर्षी एकूण गुण वेगळे होते, म्हणून पट्टी टक्केवारीनुसार काढली आहे.</p>`}
        <details class="art-sec"><summary>कटऑफ वाचताना हे लक्षात ठेवा</summary><ul>
          <li>कटऑफ दरवर्षी बदलते. जागा, पेपरची काठिण्यपातळी आणि उमेदवारांची संख्या यांवर ते ठरते. तयारी करताना मागील तीन वर्षांतील सर्वांत जास्त कटऑफपेक्षा थोडे वरचे लक्ष्य ठेवा.</li>
          <li>राज्यसेवा पूर्व: 2021 मध्ये दोन्ही पेपर मिळून 400 गुण मोजले जात. 2022 पासून CSAT फक्त पात्रतेसाठी आहे आणि कटऑफ 200 गुणांवर लागते.</li>
          <li>राज्यसेवा मुख्य: 2024 पर्यंत 800 गुण, 2025 मध्ये वर्णनात्मक परीक्षा आणि 1750 गुण. 2027 पासून 1250 गुण.</li>
          <li>गट-ब आणि गट-क पूर्व: 2023 पर्यंत प्रत्येक पदाचे वेगळे कटऑफ, 2024 पासून सर्व पदांसाठी एकच कटऑफ.</li>
          <li>PSI साठी मुख्य परीक्षेनंतर शारीरिक चाचणी आणि मुलाखत होते. अंतिम कटऑफ मुख्य परीक्षा (400) व मुलाखत (40) मिळून 440 गुणांवर लागते.</li></ul></details>
        <p class="sub">हे आकडे <a href="https://mpsc.gov.in" target="_blank" rel="noopener">महाराष्ट्र लोकसेवा आयोगाने</a> जाहीर केलेल्या निकालांतील आहेत. ${tyD(D.d)} पर्यंतचे निकाल समाविष्ट आहेत.</p>`;
    }
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-coe],[data-cos]"); if (!b) return; if (b.dataset.coe) { S.e = b.dataset.coe; S.p = "ALL"; S.y = 0; S.v = ""; } else { S.s = b.dataset.cos; S.y = 0; S.v = ""; } draw(); const f = box.querySelector(b.dataset.coe ? `[data-coe="${S.e}"]` : `[data-cos="${S.s}"]`); if (f) f.focus({ preventScroll: true }); });
    box.addEventListener("change", (e) => { const k = e.target.dataset.co; if (!k) return; S[k] = e.target.value.trim(); draw(); const f = box.querySelector(`[data-co="${k}"]`); if (f && k !== "v") f.focus({ preventScroll: true }); });
    const open = () => { if (D) return; tyGet("data/cutoff.json").then((d) => { D = d; draw(); }).catch(() => tyFail(box, open)); };
    tyOn("cutoff", open);
  })();

  (function mulakhatTab() {
    /* मुलाखत तयारी: प्रश्नसंच data/mulakhat.json (build_mulakhat.py). सराव केलेले प्रश्न: vd-mul-ok, माझी उत्तरे: vd-mul-n, दिवसाची यादी: vd-mul-c */
    const box = $("mu-box"); if (!box) return;
    const TB = [["niyam", "📋", "गुण व नियम"], ["tayari", "🪜", "तयारी कशी करावी"], ["prashna", "❓", "प्रश्न व उत्तरे"], ["sarav", "⏱️", "बोलून सराव"], ["divas", "🎯", "मुलाखतीचा दिवस"]];
    let D = null, tab = "niyam", G = "", tm = null, cur = null;
    const ok = () => LS.get("vd-mul-ok", {}), notes = () => LS.get("vd-mul-n", {}), key = (q) => { let h = 7; for (const c of q.q) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36); };
    const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join("")}</ul>`, sec = (t, h, o) => `<details class="art-sec"${o ? " open" : ""}><summary>${t}</summary>${h}</details>`;
    const DOC = ["मुलाखतीचे पत्र आणि ओळखपत्र", "वयाचा पुरावा (दहावीचे प्रमाणपत्र)", "पदवी प्रमाणपत्र आणि सर्व गुणपत्रिका", "अधिवास प्रमाणपत्र", "जात प्रमाणपत्र आणि जात वैधता प्रमाणपत्र (लागू असेल तर)", "नॉन-क्रिमीलेअर किंवा EWS प्रमाणपत्र (योग्य आर्थिक वर्षाचे)", "दिव्यांग प्रमाणपत्र: वैद्यकीय मंडळाचे, विहित नमुन्यातील", "खेळाडू, माजी सैनिक, अनाथ इ. आरक्षणाचा पुरावा (लागू असेल तर)", "नावात बदल असेल तर विवाह नोंदणी किंवा राजपत्राची प्रत", "नोकरीत असाल तर कार्यालयाचे ना-हरकत प्रमाणपत्र"];
    const DAY = ["सकाळचे वृत्तपत्र वाचले: एक राज्य, एक देश, एक जग अशी बातमी तयार", "स्वतःचा अर्ज आणि पदांचा पसंतीक्रम पुन्हा वाचला", "मूळ कागदपत्रे आणि छायाप्रती क्रमाने लावल्या", "साधे, स्वच्छ, बसणारे कपडे आणि पॉलिश केलेले बूट", "पोचण्याचा रस्ता पाहिला; एक तास आधी पोचण्याचे नियोजन", "हलका नाश्ता आणि पाणी घेतले, फोन बंद केला"];
    const P = {
      niyam: () => `<h3 class="sec">मुलाखत किती गुणांची?</h3>
        <div class="tablebox"><table class="dtable"><thead><tr><th>परीक्षा</th><th>मुलाखत</th><th>अंतिम यादीसाठी एकूण गुण</th></tr></thead><tbody>
        <tr><td>राज्यसेवा 2027 पासून</td><td><b>175</b></td><td>मुख्य 1250 + मुलाखत 175 = 1425</td></tr>
        <tr><td>राज्यसेवा 2025 व 2026</td><td><b>275</b></td><td>मुख्य 1750 + मुलाखत 275 = 2025</td></tr>
        <tr><td>राज्यसेवा 2024 पर्यंत</td><td><b>100</b></td><td>मुख्य 800 + मुलाखत 100 = 900</td></tr>
        <tr><td>पोलीस उपनिरीक्षक (PSI)</td><td><b>40</b></td><td>मुख्य 400 + मुलाखत 40 = 440</td></tr></tbody></table></div>
        <p class="callout"><b>ASO, STI, दुय्यम निबंधक आणि गट-क पदांसाठी मुलाखत नसते.</b> तिथे मुख्य परीक्षेच्या गुणांवरच निवड होते.</p>
        <h3 class="sec">निवड झालेल्यांना मुलाखतीत किती गुण मिळाले?</h3>
        <div class="tablebox"><table class="dtable"><thead><tr><th>परीक्षा</th><th>सर्वांत कमी</th><th>सरासरी</th><th>सर्वांत जास्त</th></tr></thead><tbody>
        ${[["राज्यसेवा 2024 (100 पैकी)", 41, 59, 70], ["राज्यसेवा 2023 (100 पैकी)", 46, 61.6, 75], ["राज्यसेवा 2022 (100 पैकी)", 43, 60.9, 76], ["राज्यसेवा 2021 (100 पैकी)", 33, 57.6, 73], ["PSI 2023 (40 पैकी)", 17, 23.7, 28], ["PSI 2022 (40 पैकी)", 16, 23.4, 28], ["PSI 2021 (40 पैकी)", 16, 22.9, 28]].map((r) => `<tr><td>${r[0]}</td>${r.slice(1).map((x) => `<td>${num.format(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
        <p class="sub">आयोगाच्या अंतिम निकालांतील शिफारस झालेल्या उमेदवारांच्या गुणांवरून काढलेले आकडे. मुलाखतीत 10 ते 15 गुणांचा फरक पद बदलू शकतो.</p>
        ${sec("PSI साठी शारीरिक चाचणी", ul(["मुख्य परीक्षेनंतर 100 गुणांची शारीरिक चाचणी होते. मुलाखतीला जाण्यासाठी किमान <b>60 गुण</b> हवेत.", "हे गुण फक्त पात्रतेसाठी आहेत; अंतिम गुणवत्ता यादीत ते मिळवले जात नाहीत.", "महिला उमेदवारांसाठी धावणे, लांब उडी आणि गोळाफेक असे तीन प्रकार आहेत.", "म्हणून मुख्य परीक्षा झाल्या झाल्या मैदानाचा सराव सुरू करा; निकालाची वाट पाहू नका."]), 1)}
        ${sec("कागदपत्रे: ही चूक करू नका", `<p>मुलाखतीच्या दिवशी सर्व मूळ प्रमाणपत्रे विहित नमुन्यात दाखवावी लागतात. ती नसतील तर मुलाखत घेतली जात नाही आणि मुदतवाढही मिळत नाही.</p>${ul(DOC)}<p>तुमच्या मुलाखत पत्रात दिलेली यादी अंतिम समजा. जात वैधता आणि नॉन-क्रिमीलेअर मिळायला वेळ लागतो, म्हणून मुख्य परीक्षेनंतर लगेच अर्ज करा. <a href="#dakhle">दाखले कसे काढायचे ते पाहा</a>.</p>`)}
        ${sec("मुलाखतीचे वेळापत्रक कुठे कळते?", "<p>आयोगाच्या संकेतस्थळावर कार्यक्रम जाहीर होतो आणि मुलाखतीचे पत्र तुमच्या आयोगाच्या खात्यात (प्रोफाइल) येते. पत्र वेगळ्याने पोस्टाने येण्याची वाट पाहू नका; खाते नियमित तपासा.</p>")}`,
      tayari: () => `<h3 class="sec">पाच आठवड्यांत तयारी</h3>
        ${sec("आठवडा 1: स्वतःचा अर्ज", ul(["अर्जातील प्रत्येक शब्द ही एका प्रश्नाची सुरुवात आहे. नाव, जन्मगाव, शाळा, पदवी, गुण, मोकळा काळ, नोकरी, छंद, पुरस्कार: प्रत्येकावर पाच प्रश्न स्वतःच तयार करा.", "“ही पदवी असताना प्रशासनात का?” याचे तुमचे स्वतःचे उत्तर लिहा.", "पदांचा पसंतीक्रम आणि पहिल्या पाच पदांची कामे पाठ नव्हे, समजून घ्या."]), 1)}
        ${sec("आठवडा 2: जिल्हा आणि महाराष्ट्र", ul(["जिल्ह्याचा इतिहास, नद्या, पाऊस, पिके, सिंचन, उद्योग, पर्यटन, प्रसिद्ध व्यक्ती.", "जिल्ह्यातील तीन प्रश्न आणि प्रत्येकावर दोन व्यवहार्य उपाय.", '<a href="#jilha">माझा जिल्हा</a> विभागातील नोट्स वाचा.']))}
        ${sec("आठवडा 3: पदवीचा विषय आणि चालू घडामोडी", ul(["पदवीतील दहा मूलभूत संकल्पना साध्या मराठीत सांगा.", "वादाच्या पाच विषयांवर दोन्ही बाजू आणि तुमचे मत लिहा.", '<a href="#dainik">रोजच्या चालू घडामोडी</a> मोठ्याने एका मिनिटात सांगण्याचा सराव करा.']))}
        ${sec("आठवडा 4: बोलण्याचा सराव", ul(["रोज दहा प्रश्नांची उत्तरे मोठ्याने द्या. उत्तर 90 सेकंदांत संपले पाहिजे.", "मोबाइलवर स्वतःचे चित्रीकरण करा: हात, नजर, “म्हणजे”, “ॲक्च्युअली” असे शब्द तपासा.", "मित्रांसोबत किमान तीन सराव मुलाखती द्या. त्यातील एकात अनोळखी व्यक्ती असू द्या."]))}
        ${sec("आठवडा 5: कागदपत्रे, प्रवास आणि शांतता", ul(["कागदपत्रांची फाइल पूर्ण करा, कपडे एकदा घालून बघा.", "नवीन पुस्तक सुरू करू नका. स्वतःच्या टिपणांची उजळणी करा.", "झोप पूर्ण घ्या. थकलेला चेहरा कमी गुण देतो."]))}
        <h3 class="sec">उत्तर देण्याची पद्धत</h3>
        ${sec("कोणत्याही प्रश्नासाठी चार पायऱ्या", ul(["<b>ऐका:</b> प्रश्न पूर्ण होऊ द्या. मध्येच बोलू नका.", "<b>थांबा:</b> तीन सेकंद विचार करा. लगेच बोलणे म्हणजे हुशारी नव्हे.", "<b>नेमके उत्तर:</b> जे विचारले तेच पहिल्या वाक्यात सांगा.", "<b>कारण किंवा उदाहरण:</b> एक पुरेसे आहे. मग थांबा."]), 1)}
        ${sec("मत विचारले तर", "<p>आधी विषय एका वाक्यात, मग बाजूचे दोन मुद्दे, विरुद्ध दोन मुद्दे आणि शेवटी तुमचे संतुलित मत. टोकाची भूमिका आणि पक्षाची भाषा टाळा. मंडळाने विरोध केला तर विचार करा; पटले तर मान्य करा, नाही पटले तर नम्रपणे ठाम राहा.</p>")}
        ${sec("प्रसंग सांगितला तर", "<p>माहिती खरी आहे का → जीव आणि सुरक्षितता आधी → कोणाचा अधिकार → कोणता नियम → कोणाला कळवायचे → पुन्हा होऊ नये म्हणून काय, या क्रमाने बोला. राजीनामा देणे, बदली मागणे किंवा “वरिष्ठ सांगतील ते” ही उत्तरे देऊ नका.</p>")}
        ${sec("उत्तर माहीत नसेल तर", "<p>“माफ करा, मला हे माहीत नाही. मी नंतर नक्की पाहीन.” एवढेच पुरेसे आहे. थोडी कल्पना असेल तर “अंदाज सांगू का?” असे विचारा. चुकीची माहिती ठामपणे सांगणे सर्वांत महागात पडते.</p>")}
        ${sec("ताण देणारे प्रश्न आले तर", "<p>“तुमचे उत्तर चुकीचे आहे”, “तुम्ही या पदासाठी योग्य नाही” असे मुद्दाम म्हटले जाऊ शकते. तो तुमचा अपमान नसतो; तुमचा संयम पाहिला जातो. आवाज वाढवू नका, हसून टाळू नका, शांतपणे एकदाच उत्तर द्या.</p>")}`,
      prashna: () => { const O = ok(), g = D.G.find((x) => x.id === G) || D.G[0], N = notes(), all = D.G.reduce((a, x) => a + x.q.length, 0), dn = D.G.reduce((a, x) => a + x.q.filter((q) => O[key(q)]).length, 0);
        return `<p class="sub">${num.format(all)} प्रश्न, ${num.format(dn)} तयार. प्रश्न वाचा, आधी स्वतः मोठ्याने उत्तर द्या आणि मग मुद्दे उघडा.</p>
        <div class="ty-sel"><label>प्रश्नांचा प्रकार<select data-mug>${D.G.map((x) => `<option value="${x.id}"${x === g ? " selected" : ""}>${x.i} ${esc(x.n)} (${num.format(x.q.length)})</option>`).join("")}</select></label></div>
        ${g.q.map((q, i) => { const k = key(q); return `<details class="art-sec mu-q" data-k="${k}"><summary>${O[k] ? "✅ " : ""}${num.format(i + 1)}. ${esc(q.q)}</summary><p><b>उत्तर कसे द्यावे</b></p>${ul(q.k.map(esc))}${q.n ? `<p class="callout"><b>नमुना उत्तर:</b> ${esc(q.n)}<br><small>हे पाठ करू नका; स्वतःच्या माहितीने बदला.</small></p>` : ""}<label class="mu-n">माझे उत्तर<textarea rows="3" data-mun placeholder="तुमचे मुद्दे इथे लिहा. फक्त याच फोनवर राहतील.">${esc(N[k] || "")}</textarea></label><p class="mk-row"><button type="button" class="btn" data-muo>${O[k] ? "↩ पुन्हा तयारी हवी" : "✅ तयार झाला"}</button></p></details>`; }).join("")}`; },
      sarav: () => `<p class="sub">प्रश्न येईल. तीन सेकंद विचार करा आणि मोठ्याने उत्तर द्या. 90 सेकंदांत उत्तर संपवा.</p>
        <div class="ty-sel"><label>कोणते प्रश्न?<select data-mus><option value="">सर्व प्रकार मिसळून</option>${D.G.map((x) => `<option value="${x.id}"${x.id === G ? " selected" : ""}>${x.i} ${esc(x.n)}</option>`).join("")}</select></label></div>
        <div id="mu-play"><p class="mk-row"><button type="button" class="btn primary" data-mup>▶ पहिला प्रश्न</button></p></div>`,
      divas: () => { const C = LS.get("vd-mul-c", {}); return `<h3 class="sec">निघण्याआधी तपासा</h3><div class="ty-list">${DAY.map((x, i) => `<label class="ty-ck"><input type="checkbox" data-muc="${i}"${C[i] ? " checked" : ""}><span>${x}</span></label>`).join("")}</div>
        ${sec("आत जाताना", ul(["दार वाजवून परवानगी घ्या. चालणे सरळ आणि सावकाश.", "आधी अध्यक्षांना आणि मग सर्व सदस्यांना नमस्कार.", "“बसा” म्हटल्यावरच बसा आणि धन्यवाद म्हणा. पाठ सरळ, हात मांडीवर.", "ज्यांनी प्रश्न विचारला त्यांच्याकडे पाहून सुरुवात करा, मग सर्वांकडे नजर फिरवा."]), 1)}
        ${sec("बाहेर पडताना", ul(["“या आता” म्हटल्यावर शांतपणे उठा, सर्वांना धन्यवाद म्हणा.", "“माझी मुलाखत कशी झाली?” असे विचारू नका.", "बाहेर आल्यावर इतरांशी तुलना करू नका."]))}
        ${sec("या चुका टाळा", ul(["पाठ केलेले भाषण म्हणून दाखवणे.", "प्रत्येक गोष्टीला “हो सर” म्हणणे किंवा प्रत्येक मुद्द्यावर वाद घालणे.", "मागील अधिकारी, राजकारणी, शिक्षक किंवा पालक यांना दोष देणे.", "आपल्या पदवीला किंवा नोकरीला कमी लेखणे.", "माहीत नसलेले आकडे ठामपणे सांगणे.", "अर्जात न जगलेले छंद लिहिणे.", "प्रश्न संपायच्या आधी उत्तर सुरू करणे.", "इंग्रजी शब्दांचा उगाच भडिमार. ज्या भाषेत सहज बोलता तीच निवडा."]))}
        ${sec("मंडळ नेमके काय पाहते?", "<p>तुम्हाला किती माहिती आहे हे लेखी परीक्षेत पाहून झाले आहे. इथे निर्णय घेण्याची पद्धत, प्रामाणिकपणा, संयम, लोकांबद्दलची आस्था, स्पष्ट बोलणे आणि नेतृत्व पाहिले जाते. म्हणून “मला माहीत नाही” हे उत्तर नुकसान करत नाही, खोटेपणा करतो.</p>")}`; }
    };
    const paint = () => { clearInterval(tm); box.innerHTML = `<div class="ty-chips" role="group" aria-label="मुलाखत तयारीचे भाग">${TB.map(([k, i, n]) => `<a class="ty-b sm" href="#mulakhat/${k}"${k === tab ? ' aria-current="page"' : ""}>${i} ${n}</a>`).join("")}</div><div id="mu-in">${P[tab]()}</div>`; };
    const ask = () => { clearInterval(tm); const L = D.G.filter((g) => !G || g.id === G).flatMap((g) => g.q.map((q) => [g, q])), O = ok(); let pool = L.filter((x) => !O[key(x[1])] && x[1] !== cur); if (!pool.length) pool = L; const [g, q] = pool[Math.floor(Math.random() * pool.length)]; cur = q; let s = 90;
      $("mu-play").innerHTML = `<div class="mu-card"><small>${g.i} ${esc(g.n)}</small><p class="mu-big">${esc(q.q)}</p><p class="mu-tm" role="timer"><b>${num.format(s)}</b> सेकंद</p><p class="mk-row"><button type="button" class="btn" data-mua>👁 मुद्दे पाहा</button><button type="button" class="btn" data-mud>✅ तयार झाला</button><button type="button" class="btn primary" data-mup>पुढचा प्रश्न ▶</button></p><div id="mu-ans" hidden>${ul(q.k.map(esc))}${q.n ? `<p class="callout"><b>नमुना उत्तर:</b> ${esc(q.n)}</p>` : ""}</div></div>`;
      tm = setInterval(() => { const b = $("mu-play") && $("mu-play").querySelector(".mu-tm"); if (!b) { clearInterval(tm); return; } s--; b.innerHTML = s > 0 ? `<b>${num.format(s)}</b> सेकंद` : "⏰ वेळ संपली. एका वाक्यात उत्तर संपवा."; if (s <= 0) clearInterval(tm); }, 1000); };
    box.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.muo !== undefined) { const d = b.closest(".mu-q"), k = d.dataset.k, O = ok(); if (O[k]) delete O[k]; else O[k] = 1; LS.set("vd-mul-ok", O); const s = d.querySelector("summary"); s.textContent = (O[k] ? "✅ " : "") + s.textContent.replace(/^✅ /, ""); b.textContent = O[k] ? "↩ पुन्हा तयारी हवी" : "✅ तयार झाला"; }
      else if (b.dataset.mup !== undefined) ask(); else if (b.dataset.mua !== undefined) { $("mu-ans").hidden = !$("mu-ans").hidden; }
      else if (b.dataset.mud !== undefined && cur) { const O = ok(); O[key(cur)] = 1; LS.set("vd-mul-ok", O); ask(); } });
    box.addEventListener("change", (e) => { const t = e.target; if (t.matches("[data-mug]")) { G = t.value; paint(); box.querySelector("[data-mug]").focus({ preventScroll: true }); } else if (t.matches("[data-mus]")) { G = t.value; ask(); } else if (t.dataset.muc !== undefined) { const C = LS.get("vd-mul-c", {}); C[t.dataset.muc] = t.checked ? 1 : 0; LS.set("vd-mul-c", C); } });
    box.addEventListener("input", (e) => { if (!e.target.matches("[data-mun]")) return; const N = notes(), k = e.target.closest(".mu-q").dataset.k; if (e.target.value.trim()) N[k] = e.target.value.slice(0, 1500); else delete N[k]; LS.set("vd-mul-n", N); });
    window.addEventListener("hashchange", () => clearInterval(tm));
    const open = (s) => { if (TB.some((x) => x[0] === s)) tab = s; else if (!D) tab = "niyam"; if (D) return paint(); tyGet("data/mulakhat.json").then((d) => { D = d; paint(); }).catch(() => tyFail(box, () => open(s))); };
    tyOn("mulakhat", open);
  })();

  (function ujalni30Tab() {
    /* परीक्षेआधीची शेवटच्या ३० दिवसांची योजना. टॉपिक data/topic.json मधून: मागील परीक्षांत जास्त प्रश्न आलेले आधी.
       साठवण vd-uj30 { t प्रकार, n नाव, d परीक्षा (iso), h वेळ, s पहिला दिवस (dayN), P [[ [प्रकार, id], … ], …], ok { "दिवस-क्रम": 1 } } */
    const box = $("u3-box"); if (!box) return;
    const GK = ["raj", "its", "bhu", "art", "vid"];
    const TY = {   // n नाव, v भाग (vd-parts), w विषय व वजन, pp प्रश्नपत्रिका, re कॅलेंडर
      raj: { n: "राज्यसेवा पूर्व", v: "mpsc", w: { raj: 3, its: 3, bhu: 3, art: 3, vid: 3, bu: 1, ag: 1 }, pp: "rspyq", re: /राज्यसेवा|राजपत्रित.*पूर्व|नागरी सेवा.*(MPSC|राज्य)/ },
      b: { n: "MPSC गट-ब पूर्व (PSI, STI, ASO)", v: "mpsc", w: { raj: 3, its: 3, bhu: 3, art: 3, vid: 3, ag: 2, bu: 2 }, pp: "gbpyq", re: /गट[- ]?ब/ },
      c: { n: "MPSC गट-क पूर्व", v: "mpsc", w: { raj: 3, its: 3, bhu: 3, art: 3, vid: 3, ag: 2, bu: 2 }, pp: "gcpyq", re: /गट[- ]?क/ },
      police: { n: "पोलीस भरती", v: "police", w: { ag: 4, bu: 4, mar: 4, raj: 2, its: 2, bhu: 2, vid: 1, pol: 2 }, pp: "pbpyq", re: /पोलीस|SRPF|कारागृह/ },
      talathi: { n: "तलाठी, जिल्हा परिषद व नगरपरिषद", v: "talathi", w: { mar: 3, eng: 3, ag: 2, bu: 2, raj: 2, its: 2, bhu: 2, art: 1, vid: 1 }, pp: "gcpyq", re: /तलाठी|जिल्हा परिषद|नगर ?परिषद|ग्रामसेवक/ },
      upsc: { n: "UPSC नागरी सेवा पूर्व", v: "upsc", w: { raj: 3, its: 3, bhu: 4, art: 3, vid: 3, bu: 1, ag: 1 }, pp: "uppyq", re: /UPSC|नागरी सेवा|CDS|NDA|CAPF/ },
      bank: { n: "बँक परीक्षा", v: "bank", w: { ag: 5, bu: 5, eng: 5 }, pp: "bkpyq", re: /बँक|IBPS|SBI|RBI|NABARD/ },
      rail: { n: "रेल्वे (RRB)", v: "rail", w: { ag: 4, bu: 4, vid: 3, raj: 1, its: 1, bhu: 1 }, pp: "rrpyq", re: /रेल्वे|RRB|RRC/ },
      ssc: { n: "SSC", v: "ssc", w: { ag: 4, bu: 4, eng: 4, raj: 1, its: 1, bhu: 1, vid: 1 }, pp: "sscpyq", re: /SSC|कर्मचारी निवड/ },
      teach: { n: "TET, TAIT, CTET", v: "teach", w: { ped: 4, mar: 3, eng: 3, ag: 2, bu: 1, bhu: 1, its: 1, vid: 1 }, pp: "nvpyq", re: /TET|TAIT|शिक्षक/ },
      health: { n: "आरोग्य विभाग भरती", v: "health", w: { mar: 3, eng: 3, ag: 2, bu: 2, vid: 2, raj: 1, its: 1, bhu: 1 }, pp: "nvpyq", re: /आरोग्य/ },
      forest: { n: "वनरक्षक भरती", v: "forest", w: { mar: 3, eng: 3, ag: 2, bu: 2, bhu: 3, vid: 1, raj: 1, its: 1 }, pp: "nvpyq", re: /वनरक्षक|वन विभाग/ },
      gen: { n: "इतर स्पर्धा परीक्षा", v: "", w: { raj: 2, its: 2, bhu: 2, art: 2, vid: 2, mar: 2, eng: 2, ag: 2, bu: 2 }, pp: "", re: /$^/ } };
    const HR = { 2: ["2 ते 3 तास", 2], 4: ["4 ते 5 तास", 3], 6: ["6 तास किंवा जास्त", 4] };
    let IX = null, F = null, CAL = [];
    const T0 = () => dayN(), nOf = (iso) => dayN(new Date(iso + "T12:00:00")), isoN = (n) => { const d = fromDayN(n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
    const parts = () => { const p = LS.get("vd-parts", []); return Array.isArray(p) ? p : []; }, st = () => { const x = LS.get("vd-uj30", null); return x && Array.isArray(x.P) && x.d ? x : null; };
    const cnt = (t) => t.c ? t.c[0] + t.c[1] + t.c[2] : 0, okX = (x) => !(window.GKX && window.GKX.okX) || window.GKX.okX(x);
    const topics = () => { const m = {}; IX.S.forEach((s) => s.T.forEach((t) => { m[t.id] = [s, t]; })); return m; };
    /* योजना तयार करणे: टप्पा 1 टॉपिक, टप्पा 2 पूर्ण पेपर + कमकुवत भाग, टप्पा 3 फक्त उजळणी, शेवटचा दिवस हलका */
    function make(t, days, h, skip) {
      const W = TY[t].w, n = HR[h][1], cu = {}, used = {}; Object.keys(W).forEach((k) => { const s = IX.S.find((x) => x.id === k); cu[k] = s ? s.T.filter((x) => okX(x.x) && (cnt(x) || x.h.length) && !skip[x.id]).sort((a, b) => cnt(b) - cnt(a)) : []; used[k] = 0; });
      const keys = Object.keys(W), next = (today) => { const L = keys.filter((k) => cu[k].length && !today.includes(k)); if (!L.length) return null; L.sort((a, b) => used[a] / W[a] - used[b] / W[b]); used[L[0]]++; today.push(L[0]); return cu[L[0]].shift().id; };
      const last = days >= 10 ? 4 : days >= 5 ? 2 : days >= 2 ? 1 : 0, mid = days >= 12 ? Math.round(days * .25) : days >= 6 ? 2 : 0, one = days - last - mid, P = [], done = [];
      for (let i = 0; i < days; i++) {
        const D = [], rem = days - i;
        if (rem === 1 && days > 1) D.push(["lite", ""], ["one", ""], ["bag", ""], ["zop", ""]);
        else if (i < one) { const today = []; for (let k = 0; k < n; k++) { const id = next(today); if (id) { D.push(["t", id]); done.push(id); } } D.push(["ca", ""]); if (i % 7 === 6) D.push(["pp", ""]); else D.push(["roj", ""]); D.push(["chuk", ""]); if (i % 3 === 2 && done.length > n) D.push(["re", done[Math.max(0, done.length - n * 3)]]); }
        else if (i < one + mid) { const j = i - one, id = next([]); D.push(j % 2 ? ["roj", ""] : ["pp", ""]); if (id) D.push(["t", id]); if (done.length) D.push(["re", done[(j * n) % done.length]]); if (n > 2 && done.length > 1) D.push(["re", done[(j * n + 1) % done.length]]); D.push(["ca", ""], ["chuk", ""]); }
        else { const j = i - one - mid; D.push(["one", ""]); for (let k = 0; k < Math.min(n, 3); k++) if (done.length) { const id = done[(mid * n + j * 3 + k) % done.length]; if (!D.some((x) => x[1] === id)) D.push(["re", id]); } D.push(["cam", ""], ["chuk", ""]); if (rem === 3) D.push(["pp", ""]); }
        P.push(D);
      }
      return P;
    }
    const row = (x, M, S) => { const [k, id] = x, a = (h, i, t, s) => ({ h, i, t, s });
      if (k === "t" || k === "re") { const z = M[id]; if (!z) return a("#topic", "📖", "टॉपिक", ""); const [s, t] = z, r = k === "re"; return a(`#topic/${id}/${r ? "test" : t.h.length ? "notes" : "pyq"}`, r ? "🔁" : "📖", t.t, r ? `${s.n}: पुन्हा वाचा व चाचणी द्या` : `${s.n}${cnt(t) ? `, मागील परीक्षांत ${num.format(cnt(t))} प्रश्न` : ""}`); }
      const Y = TY[S.t], pv = Y.pp && parts().includes(Y.v);
      return { ca: () => a("#dainik", "📰", "आजच्या चालू घडामोडी", "15 मिनिटे"), cam: () => a("#chalu", "🗓️", "चालू घडामोडींची एकत्र उजळणी", "मागील एक वर्षातील मुद्दे"), roj: () => a("#sarav/roj", "✍️", "आजची सराव चाचणी", "वेळ लावून"), pp: () => a(pv ? "#prashnapatrika/" + Y.pp : "#pariksha", "📝", pv ? "मागील एक पूर्ण प्रश्नपत्रिका" : "एक पूर्ण सराव परीक्षा", "खऱ्या परीक्षेच्या वेळेत, एकाच बैठकीत"), chuk: () => a("#chuk", "❌", "चुकलेले प्रश्न पुन्हा सोडवा", "10 मिनिटे"), one: () => a("#gk", "⚡", "एका ओळीतील मुद्द्यांची उजळणी", "फक्त वाचा, नवीन काही नाही"), lite: () => a("#ujalni", "🌿", "फक्त स्वतःच्या टिपणांची हलकी उजळणी", "2 तास पुरेसे"), bag: () => a("", "🎒", "प्रवेशपत्र, ओळखपत्र, फोटो आणि पेन पिशवीत ठेवा", "केंद्राचा रस्ता व वेळ पाहा"), zop: () => a("", "😴", "रात्री 7 ते 8 तास झोप घ्या", "जागरण करू नका") }[k](); };
    const PH = (i, n) => { const last = n >= 10 ? 4 : n >= 5 ? 2 : n >= 2 ? 1 : 0, mid = n >= 12 ? Math.round(n * .25) : n >= 6 ? 2 : 0; return i < n - last - mid ? ["पाया", "जास्त विचारले जाणारे टॉपिक"] : i < n - last ? ["पेपर", "पूर्ण पेपर आणि कमकुवत भाग"] : ["उजळणी", "नवीन काही नाही"]; };
    const dName = (n) => new Intl.DateTimeFormat("mr-IN", { weekday: "short", day: "numeric", month: "short" }).format(fromDayN(n));
    function form(S) {
      const P = parts(), my = LS.get("vd-myexam", null), ks = Object.keys(TY).filter((k) => k !== "gen"), mine = ks.filter((k) => P.includes(TY[k].v));
      if (!F) { const m = my && my.d && nOf(my.d) > T0() ? my : null; const t = S ? S.t : (m && [...mine, ...ks].find((k) => TY[k].re.test(m.n))) || mine[0] || "gen"; F = { t, d: S ? S.d : m && TY[t].re.test(m.n) ? m.d : "", n: S ? S.n : m && TY[t].re.test(m.n) ? m.n : "", h: S ? S.h : 4 }; }
      const E = CAL.filter((c) => nOf(c.d) > T0() && TY[F.t].re.test(c.n)).sort((a, b) => (a.d < b.d ? -1 : 1)).slice(0, 6), op = (k) => `<option value="${k}"${k === F.t ? " selected" : ""}>${TY[k].n}</option>`;
      return `<div class="u3-f"><div class="ty-sel"><label>कोणती परीक्षा?<select data-u3="t">${mine.length ? `<optgroup label="तुमच्या परीक्षा">${mine.map(op).join("")}</optgroup><optgroup label="इतर">${ks.filter((k) => !mine.includes(k)).map(op).join("")}${op("gen")}</optgroup>` : ks.map(op).join("") + op("gen")}</select></label>
        <label>परीक्षेची तारीख<input type="date" data-u3="d" min="${isoN(T0() + 1)}" value="${esc(F.d)}"></label>
        <label>रोज किती वेळ?<select data-u3="h">${Object.entries(HR).map(([k, v]) => `<option value="${k}"${+k === +F.h ? " selected" : ""}>${v[0]}</option>`).join("")}</select></label></div>
        ${E.length ? `<p class="sub">जाहीर तारखा:</p><div class="mk-row">${E.map((c) => `<button type="button" class="chip" data-u3c="${c.d}" data-n="${esc(c.n)}" aria-pressed="${F.d === c.d}">${esc(c.n)}: ${esc(tyD(c.d))}</button>`).join("")}</div>` : ""}
        <p id="u3-msg" class="co-no" role="alert"></p><p class="mk-row"><button type="button" class="btn primary" data-u3go>📅 ${S ? "नवीन योजना तयार करा" : "माझी योजना तयार करा"}</button></p>${S ? `<p class="sub">नवीन योजना तयार केल्यास जुन्या योजनेतील खुणा जातील.</p>` : ""}</div>`;
    }
    function draw(keep) {
      const S = st(), t = T0(); if (!S) { box.innerHTML = form(null); return; }
      const M = topics(), n = S.P.length, i = t - S.s, ex = nOf(S.d), left = ex - t, all = S.P.reduce((a, d) => a + d.length, 0), dn = Object.keys(S.ok || {}).length, miss = S.P.slice(0, Math.max(0, i)).reduce((a, d, k) => a + d.filter((x, j) => !S.ok[k + "-" + j]).length, 0);
      const list = (k) => `<div class="ty-list">${S.P[k].map((x, j) => { const r = row(x, M, S), on = S.ok[k + "-" + j]; return `<div class="u3-r${on ? " on" : ""}"><label class="ty-ck"><input type="checkbox" data-u3k="${k}-${j}"${on ? " checked" : ""} aria-label="${esc(r.t)}: झाले"><span aria-hidden="true">${r.i}</span></label><span class="u3-t">${r.h ? `<a href="${r.h}">${esc(r.t)}</a>` : `<b>${esc(r.t)}</b>`}<small>${esc(r.s)}</small></span></div>`; }).join("")}</div>`;
      const day = (k, o) => { const p = PH(k, n), f = S.P[k].filter((x, j) => S.ok[k + "-" + j]).length; return `<details class="art-sec u3-d"${o ? " open" : ""} data-day="${k}"><summary>दिवस ${num.format(k + 1)}, ${esc(dName(S.s + k))} <small>${p[0]}: ${num.format(f)} / ${num.format(S.P[k].length)} झाले${f === S.P[k].length ? " ✅" : ""}</small></summary>${list(k)}</details>`; };
      const op = keep ? new Set([...box.querySelectorAll(".u3-d[open]")].map((d) => +d.dataset.day)) : new Set(), D = (k) => day(k, op.has(k));
      box.innerHTML = `<div class="cd-bar"><b class="n">${left > 0 ? num.format(left) : "🎯"}</b><span><b>${esc(S.n || TY[S.t].n)}</b><br><small>${left > 0 ? "दिवस बाकी, " : left === 0 ? "आज परीक्षा, " : "परीक्षा झाली, "}${esc(tyD(S.d))}</small></span></div>
        <div class="u3-p" role="progressbar" aria-valuemin="0" aria-valuemax="${all}" aria-valuenow="${dn}" aria-label="पूर्ण झालेली कामे"><i style="width:${all ? dn / all * 100 : 0}%"></i></div><p class="sub">${num.format(dn)} / ${num.format(all)} कामे झाली.</p>
        ${left < 0 ? `<p class="callout">ही परीक्षा झाली आहे. पुढच्या परीक्षेसाठी खाली नवीन योजना तयार करा.</p>` : left === 0 ? `<p class="callout"><b>आज परीक्षा आहे.</b> नवीन काही वाचू नका, वेळेआधी पोचा, आणि सोपे प्रश्न आधी सोडवा. शुभेच्छा!</p>` : i < 0 ? `<p class="callout"><b>ही योजना ${esc(dName(S.s))} पासून सुरू होईल.</b> तोपर्यंत <a href="#topic">टॉपिक अभ्यास</a> सुरू ठेवा. हवे असेल तर खालील दिवस आजपासूनही करू शकता.</p>` : `<h3 class="sec">आज: दिवस ${num.format(i + 1)} <small>(${PH(i, n)[1]})</small></h3>${list(i)}`}
        ${miss && left > 0 && i >= 0 ? `<p class="callout">मागील दिवसांतील ${num.format(miss)} कामे राहिली आहेत. काळजी नको. <button type="button" class="btn" data-u3re>🔄 उरलेल्या दिवसांत पुन्हा वाटा</button></p>` : ""}
        ${left > 0 ? `<h3 class="sec">पुढचे दिवस</h3>${S.P.map((x, k) => k > i ? D(k) : "").join("") || `<p class="sub">हा शेवटचा दिवस आहे.</p>`}` : ""}
        ${i > 0 ? `<details class="art-sec u3-old"${keep && box.querySelector(".u3-old[open]") ? " open" : ""}><summary>झालेले दिवस (${num.format(Math.min(i, n))})</summary>${S.P.map((x, k) => k < i ? D(k) : "").join("")}</details>` : ""}
        <details class="art-sec"><summary>⚙️ परीक्षा, तारीख किंवा वेळ बदला</summary>${form(S)}<p class="mk-row"><button type="button" class="btn" data-u3x>🗑 योजना काढून टाका</button></p></details>
        <details class="art-sec"><summary>शेवटच्या ३० दिवसांचे पाच नियम</summary><ul><li>नवीन पुस्तक घेऊ नका. वाचलेलेच पुन्हा वाचा.</li><li>प्रत्येक पेपरनंतर चुका तपासायला पेपरइतकाच वेळ द्या.</li><li>गणित आणि बुद्धिमत्ता रोज थोडा वेळ; एकाच दिवशी जास्त नको.</li><li>पेपर खऱ्या परीक्षेच्याच वेळेत सोडवा.</li><li>झोप आणि जेवण यांची वेळ बदलू नका.</li></ul></details>`;
      strip();
    }
    /* होमपेजवर योजनेची एक ओळ (योजना सुरू असेल तरच) */
    function strip() { const h = $("home-cd"); if (!h) return; let e = $("u3-home"); const S = st(), i = S ? T0() - S.s : -1; if (!S || i < 0 || i >= S.P.length) { if (e) e.remove(); return; } if (!e) { e = document.createElement("a"); e.id = "u3-home"; e.className = "cd-bar"; e.href = "#ujalni30"; h.after(e); }
      const f = S.P[i].filter((x, j) => S.ok[i + "-" + j]).length; e.innerHTML = `<b class="n">⏳</b><span><b>उजळणी योजना: दिवस ${num.format(i + 1)}</b><br><small>आजची ${num.format(S.P[i].length)} पैकी ${num.format(f)} कामे झाली</small></span>`; }
    const start = (skip) => { const t0 = T0(), ex = nOf(F.d), left = ex - t0, n = Math.min(30, left); F.h = HR[F.h] ? +F.h : 4; LS.set("vd-uj30", { t: F.t, n: F.n, d: F.d, h: F.h, s: ex - n, P: make(F.t, n, F.h, skip || {}), ok: {} }); };
    box.addEventListener("change", (e) => { const t = e.target; if (t.dataset.u3k) { const S = st(); if (t.checked) S.ok[t.dataset.u3k] = 1; else delete S.ok[t.dataset.u3k]; LS.set("vd-uj30", S); const y = window.scrollY, k = t.dataset.u3k; draw(true); window.scrollTo({ top: y, behavior: "instant" }); const f = box.querySelector(`[data-u3k="${k}"]`); if (f) f.focus({ preventScroll: true }); return; }
      const k = t.dataset.u3; if (!k) return; F[k] = t.value; if (k === "t") { F.d = ""; F.n = ""; } if (k === "d") F.n = ""; if (k !== "h") reform(k); });
    const reform = (k) => { const f = box.querySelector(".u3-f"), d = document.createElement("div"); d.innerHTML = form(st()); f.replaceWith(d.firstElementChild); const x = k && box.querySelector(`[data-u3="${k}"]`); if (x) x.focus({ preventScroll: true }); };
    box.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.u3c) { F.d = b.dataset.u3c; F.n = b.dataset.n; reform(); }
      else if (b.dataset.u3go !== undefined) { if (!F.d || !(nOf(F.d) > T0())) { $("u3-msg").textContent = "परीक्षेची पुढची तारीख निवडा."; box.querySelector('[data-u3="d"]').focus(); return; } start(); draw(); box.scrollIntoView({ block: "start" }); }
      else if (b.dataset.u3re !== undefined) { const S = st(), sk = {}; S.P.forEach((d, k) => d.forEach((x, j) => { if (x[0] === "t" && S.ok[k + "-" + j]) sk[x[1]] = 1; })); F = { t: S.t, d: S.d, n: S.n, h: S.h }; start(sk); draw(); box.scrollIntoView({ block: "start" }); }
      else if (b.dataset.u3x !== undefined) { if (b.dataset.sure) { LS.set("vd-uj30", null); F = null; strip(); draw(); } else { b.dataset.sure = 1; b.textContent = "नक्की काढायची? पुन्हा दाबा"; } } });
    const open = () => { F = null; Promise.all([IX || tyGet("data/topic.json"), get("data/portal.json").catch(() => ({}))]).then(([x, p]) => { IX = x; CAL = (p.calendar || []).filter((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.date)).map((c) => ({ n: c.exam, d: c.date })); draw(); }).catch(() => tyFail(box, open)); };
    tyOn("ujalni30", open); setTimeout(strip, 600); window.addEventListener("hashchange", strip);
  })();
  /* ==== 🎬 व्हिडिओ लेक्चर्स (deploy/video). data/video.json: v = [{k id, t शीर्षक, s विषय, e परीक्षा ([] = सर्व), f mp4 लिंक, by शिक्षक, d कालावधी, p 1 = संपूर्ण मालिका (k = playlist id), c मालिकेतील संख्या}] ==== */
  (function videoTab() {
    const box = $("vl-box"); if (!box) return;
    /* शिवदिशाचे YouTube चॅनेल (Ajit, 2027-01-01) */
    const CHL = '<p class="vl-b"><a class="btn" href="https://www.youtube.com/@SHIVDISHA2027" target="_blank" rel="noopener">▶ शिवदिशाचे YouTube चॅनेल उघडा</a></p>';
    let D = null, ex = null, sub = "";
    const seen = () => { const v = LS.get("vd-vl", []); return Array.isArray(v) ? v : []; };
    const mine = () => { const p = LS.get("vd-parts", []); return Array.isArray(p) ? p.filter((x) => D.ex[x]) : []; };
    const inEx = (v) => ex === "all" || !v.e.length || (ex === "mine" ? mine() : [ex]).some((x) => v.e.includes(x));
    const exT = (v) => v.e.length ? v.e.map((x) => D.ex[x]).join(", ") : "सर्व परीक्षा";
    const cnt = (W) => { const m = W.filter((v) => v.p).length, l = W.length - m; return [l && `${DV(l)} लेक्चर${l > 1 ? "्स" : ""}`, m && `${DV(m)} मालिका`].filter(Boolean).join(", "); };
    const pn = (v) => v.c ? `मालिका · ${DV(v.c)} लेक्चर्स` : "संपूर्ण मालिका";
    /* YouTube चे चित्र Lite Mode मध्ये किंवा न मिळाल्यास दिसत नाही; त्याजागी रंगीत चौकट व ▶ */
    const pic = (v) => `<span class="vl-pic">${v.f || v.p || window.__lite ? "" : `<img src="https://i.ytimg.com/vi/${esc(v.k)}/mqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`}<i aria-hidden="true">▶</i>${v.p || v.d ? `<small>${v.p ? pn(v) : esc(v.d)}</small>` : ""}</span>`;
    const card = (v, S) => `<a class="vl-c" href="#video/${esc(v.k)}">${pic(v)}<span class="vl-t"><b>${esc(v.t)}</b><small>${esc([v.by, exT(v)].filter(Boolean).join(" · "))}</small>${S.includes(v.k) ? '<small class="vl-ok">✓ पाहिले</small>' : ""}</span></a>`;
    const list = () => {
      const my = mine(), S = seen(); if (ex === null || (ex === "mine" && !my.length)) ex = my.length && D.v.some((v) => v.e.some((x) => my.includes(x))) ? "mine" : "all";
      const has = Object.keys(D.ex).filter((x) => D.v.some((v) => v.e.includes(x))), A = D.v.filter(inEx), subs = [...new Set(A.map((v) => v.s))];
      if (!subs.includes(sub)) sub = "";
      const opt = (v, n, c) => `<option value="${esc(v)}"${v === c ? " selected" : ""}>${esc(n)}</option>`, L = subs.filter((x) => !sub || x === sub);
      box.innerHTML = `<div class="vl-sel"><label>परीक्षा<select data-vl="ex">${my.length ? opt("mine", "माझ्या परीक्षा", ex) : ""}${opt("all", "सर्व परीक्षा", ex)}${has.map((x) => opt(x, D.ex[x], ex)).join("")}</select></label><label>विषय<select data-vl="sub">${opt("", "सर्व विषय", sub)}${subs.map((x) => opt(x, x, sub)).join("")}</select></label></div>`
        + (L.length ? L.map((x) => { const W = A.filter((v) => v.s === x); return `<h3 class="sec">${esc(x)} <small class="vl-n">${cnt(W)}</small></h3><div class="vl-g">${W.map((v) => card(v, S)).join("")}</div>`; }).join("") : '<p class="empty">या परीक्षेसाठी अजून लेक्चर नाही. वर "सर्व परीक्षा" निवडा.</p>') + CHL;
    };
    const play = (v) => {
      const L = D.v.filter((x) => x.s === v.s), nx = L[L.indexOf(v) + 1], S = seen(), done = S.includes(v.k);
      const url = v.f || (v.p ? "https://www.youtube.com/playlist?list=" : "https://www.youtube.com/watch?v=") + v.k;
      box.innerHTML = `<p><button class="btn" type="button" id="vl-back">← सर्व लेक्चर्स</button></p>
        <div class="vl-p">${v.f ? `<video src="${esc(v.f)}" controls playsinline preload="metadata" controlslist="nodownload"></video>` : `<iframe src="https://www.youtube-nocookie.com/embed/${v.p ? "videoseries?list=" + esc(v.k) + "&" : esc(v.k) + "?"}rel=0&playsinline=1&hl=mr" title="${esc(v.t)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`}</div>
        <h3 class="vl-h">${esc(v.t)}</h3><p class="sub">${esc([v.s, v.by, exT(v), v.p ? pn(v) : v.d].filter(Boolean).join(" · "))}</p>${v.p ? '<p class="sub">एक लेक्चर संपल्यावर पुढचे आपोआप सुरू होते. दुसरे लेक्चर निवडण्यासाठी व्हिडिओवरील यादीचे बटण दाबा.</p>' : ""}
        <p class="vl-b"><button class="btn" type="button" data-vlok aria-pressed="${done}">${done ? "✓ पाहिले" : "पाहिले अशी खूण करा"}</button>${v.f ? "" : `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener">व्हिडिओ इथे दिसत नसेल तर YouTube वर उघडा</a>`}</p>
        ${nx ? `<h3 class="sec">${nx.p ? "पुढची मालिका" : "पुढचे लेक्चर"}</h3><div class="vl-g">${card(nx, S)}</div>` : ""}`;
    };
    const key = () => { const [a, b] = location.hash.slice(1).split("/"); return a === "video" ? b || "" : null; };
    let cur = null;
    const go = () => {
      const k = key(); if (k === null) { if (cur) { box.innerHTML = ""; cur = null; } return; } /* दुसऱ्या विभागात गेल्यावर व्हिडिओ थांबतो */
      if (!D) { fetch("data/video.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => { D = j; go(); }).catch(() => { box.innerHTML = '<p class="empty">लोड झाले नाही. इंटरनेट तपासा. <button class="chip" type="button" data-vlre>🔄 पुन्हा प्रयत्न करा</button></p>'; }); return; }
      const v = D.v.find((x) => x.k === k), was = cur; cur = v ? v.k : null; if (v) play(v); else list();
      if (v || was) window.scrollTo({ top: Math.max(0, $("video").getBoundingClientRect().top + scrollY - 130), behavior: "instant" });
    };
    box.addEventListener("change", (e) => { const n = e.target.dataset.vl; if (!n) return; if (n === "ex") ex = e.target.value; else sub = e.target.value; list(); const s = box.querySelector(`[data-vl="${n}"]`); if (s) s.focus(); });
    box.addEventListener("click", (e) => {
      if (e.target.closest("[data-vlre]")) return go();
      if (e.target.closest("#vl-back")) { location.hash = "#video"; return; }
      const b = e.target.closest("[data-vlok]"); if (!b || !cur) return;
      const S = seen(), on = !S.includes(cur); LS.set("vd-vl", on ? S.concat(cur) : S.filter((x) => x !== cur)); b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ पाहिले" : "पाहिले अशी खूण करा";
    });
    window.addEventListener("hashchange", go); setTimeout(go, 0);
  })();
  (function ankpyq() {
    const box = $("ag-box"); if (!box) return; let IDX = null, timer = null; const PER = 25, C = {};
    const L = ["A", "B", "C", "D", "E"];
    const mmss = (s) => num.format(Math.floor(s / 60)) + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-ag-hist", {});
    const save = (id, r, t) => { const H = hist(); H[id] = { r, t, d: fmt.format(new Date()) }; LS.set("vd-ag-hist", H); };
    const tbl = (h) => h.replace(/(?:^\|.*\|[ ]*(?:\n|$))+/gm, (m) => `<div class="tw" style="overflow-x:auto"><table>${m.trim().split("\n").map((l, i) => `<tr>${l.trim().slice(1, -1).split("|").map((c) => i ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table></div>`);
    const rich0 = (t) => tbl(esc(t)).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.\/]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const solo = (q) => q.p === undefined && !/\u27e6i:/.test(q.q + q.o.join(""));
    const pass = (P, q, prev) => q.p !== undefined && P[q.p] && !(prev && prev.p === q.p) ? `<details class="rs-pass" open><summary>📖 माहिती वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    const sets = (n) => Math.ceil(n / PER);
    const size = (n, s) => Math.min(PER, n - s * PER);
    const stat = (t, H) => { let d = 0; for (let s = 0; s < sets(t.n); s++) if (H[t.id + "-" + (s + 1)]) d++; return d; };
    const all = () => IDX.T.concat(IDX.N || []);
    const load = (id) => C[id] ? Promise.resolve(C[id]) : get(`data/ankpyq/${id}.json`).then((P) => (C[id] = P));
    const fail = () => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत. <button class="chip" type="button" id="ag-back">← परत</button></p>`; $("ag-back").onclick = home; };
    function home() {
      clearInterval(timer); const H = hist();
      const cards = (l) => `<div class="rs-yr">${l.map((t, i) => { const d = stat(t, H), n = sets(t.n); return `<button class="item" type="button" data-agt="${t.id}"><strong>${num.format(i + 1)}. ${esc(t.t)}</strong><span>${num.format(t.n)} प्रश्न · ${num.format(n)} संच</span>${d ? `<small>पूर्ण केलेले संच: ${num.format(d)} / ${num.format(n)}</small>` : ""}</button>`; }).join("")}</div>`;
      const N = IDX.N || [], sum = N.reduce((a, t) => a + t.n, 0);
      box.innerHTML = (N.length ? `<p class="mk-row"><button class="chip" type="button" data-agj="ag-g1">📄 मागील प्रश्न (${num.format(IDX.n)})</button> <button class="chip" type="button" data-agj="ag-g2">✨ नवीन सराव प्रश्न (${num.format(sum)})</button></p><h3 class="sec" id="ag-g1">📄 मागील प्रश्नपत्रिकांतील प्रश्न</h3>` : "") + `<p class="sub" style="margin:0 0 .5rem">${num.format(IDX.T.length)} टॉपिक · ${num.format(IDX.n)} प्रश्न</p>${cards(IDX.T)}`
        + (N.length ? `<h3 class="sec" id="ag-g2">✨ नवीन सराव प्रश्न: संकल्पनेनुसार</h3><p class="sub" style="margin:0 0 .5rem">${num.format(N.length)} टॉपिक · ${num.format(sum)} प्रश्न. गणिताच्या मूलभूत संकल्पनांवर नव्याने तयार केलेले प्रश्न.</p>${cards(N)}` : "");
      box.onclick = (e) => { const j = e.target.closest("[data-agj]"); if (j) { $(j.dataset.agj).scrollIntoView({ block: "start" }); return; } const b = e.target.closest("[data-agt]"); if (b) topic(b.dataset.agt); };
    }
    function topic(id) {
      clearInterval(timer); box.onclick = null; const t = all().find((x) => x.id === id), H = hist(), n = sets(t.n);
      const nx = [...Array(n).keys()].find((s) => !H[id + "-" + (s + 1)]);
      box.innerHTML = `<p><button class="chip" type="button" id="ag-back">← सर्व टॉपिक</button></p><h3 class="sec">${esc(t.t)}</h3>
        <p class="sub">${num.format(t.n)} प्रश्न सोप्याकडून कठीणकडे लावले आहेत. संच १ पासून क्रमाने सोडवा.</p>
        <div class="rs-yr">${[...Array(n).keys()].map((s) => { const h = H[id + "-" + (s + 1)]; return `<button class="item" type="button" data-ags="${s}"><strong>संच ${num.format(s + 1)}${h ? " ✔" : ""}</strong><span>प्रश्न ${num.format(s * PER + 1)} ते ${num.format(s * PER + size(t.n, s))}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : s === nx ? "<small>▶ इथून सुरू करा</small>" : ""}</button>`; }).join("")}</div>`;
      $("ag-back").onclick = home;
      box.querySelector(".rs-yr").onclick = (e) => { const b = e.target.closest("[data-ags]"); if (b) open(id, +b.dataset.ags); };
      box.scrollIntoView({ block: "start" });
    }
    function open(id, s, go) {
      clearInterval(timer); box.onclick = null; box.innerHTML = `<p class="sub">लोड होत आहे…</p>`; const t = all().find((x) => x.id === id);
      load(id).then((D) => {
        const S = { id: id + "-" + (s + 1), t: id, s, n: `${t.t}: संच ${num.format(s + 1)}`, P: D.P, qs: D.Q.slice(s * PER, s * PER + PER), last: s + 1 >= sets(t.n) };
        box.innerHTML = `<p><button class="chip" type="button" id="ag-back">← ${esc(t.t)}</button></p><h3 class="sec">${esc(S.n)}</h3>
          <div class="mk-row"><button class="btn" type="button" id="ag-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="ag-exam">⏱ चाचणी द्या (${num.format(S.qs.length)} मिनिटे)</button></div>`;
        $("ag-back").onclick = () => topic(id); $("ag-prac").onclick = () => practice(S); $("ag-exam").onclick = () => exam(S); box.scrollIntoView({ block: "start" }); RZ.op("ag", "prashnapatrika/ankpyq/" + S.t + "/" + (S.s + 1), S.n); if (go) go(S);
      }).catch(fail);
    }
    const nav = (S) => `<p class="mk-row">${S.last ? "" : `<button class="btn" type="button" id="ag-nx">पुढील संच →</button> `}<button class="chip" type="button" id="ag-up">← सर्व संच</button></p>`;
    const navOn = (S) => { if ($("ag-nx")) $("ag-nx").onclick = () => open(S.t, S.s + 1); $("ag-up").onclick = () => topic(S.t); };
    function practice(S) {
      const qs = S.qs; let done = 0, right = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="ag-back">← परत</button> <b>${esc(S.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="ag-pq">${qs.map((q, i) => `<div class="qcard" data-i="${i}">${pass(S.P, q, qs[i - 1])}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div><p class="score" id="ag-ps"></p><div id="ag-end"></div>`;
      $("ag-back").onclick = () => topic(S.t); box.scrollIntoView({ block: "start" });
      RZ.prac("ag", S.t + "-" + S.s, S.n, "prashnapatrika/ankpyq", { t: S.t, s: S.s, N: qs.length }, () => practice(S));
      $("ag-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`} ${rich0(q.e)}</p>${PB(q)}`);
        done++; $("ag-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
        if (done === qs.length) { save(S.id, right, qs.length); $("ag-end").innerHTML = nav(S); navOn(S); }
      };
    }
    function exam(S) {
      const qs = S.qs, TOT = qs.length * 60, ans = new Array(qs.length).fill(-1), t0 = RZ.on("ag", { el: "ag-eq", n: S.n, h: "prashnapatrika/ankpyq", T: TOT, x: { t: S.t, s: S.s } }, ans).t0; setTimeout(() => RZ.paint("ag-eq", ans, "ag-cnt"), 0); let armed = false, over = false;
      box.innerHTML = `<p><b>${esc(S.n)}</b></p><div class="quiz rs-q" id="ag-eq">${qs.map((q, i) => `<div class="qcard" data-i="${i}">${pass(S.P, q, qs[i - 1])}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div>
        <div class="mk-bar"><span class="mk-time" id="ag-t"></span><span id="ag-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="ag-done">चाचणी जमा करा</button></div>`;
      const cnt = () => { $("ag-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      $("ag-eq").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; const c = b.closest(".qcard"), i = +c.dataset.i, k = +b.dataset.k; ans[i] = ans[i] === k ? -1 : k; c.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", +x.dataset.k === ans[i])); cnt(); };
      const finish = () => {
        if (over) return; over = true; RZ.end("ag"); clearInterval(timer); const used = Math.min(TOT, Math.round((Date.now() - t0) / 1000));
        const R = qs.filter((q, i) => ans[i] === q.a).length, U = ans.filter((a) => a < 0).length, W = qs.length - R - U; save(S.id, R, qs.length);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const bad = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(S.n)}</h3><div class="mk-big"><div><b>${num.format(R)} / ${num.format(qs.length)}</b><span>गुण</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(used)}</b><span>लागलेला वेळ</span></div></div>${nav(S)}
          ${bad.length ? `<h3 class="sec">चुकलेले व न सोडवलेले प्रश्न (${num.format(bad.length)})</h3><div class="quiz rs-q">${bad.map(({ q, i }) => `<div class="qcard">${pass(S.P, q)}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}</h3><p style="margin:0">${ans[i] >= 0 ? `तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p><p class="exp">${rich0(q.e)}</p></div>`).join("")}</div>` : ""}`;
        navOn(S); box.scrollIntoView({ block: "start" });
      };
      $("ag-done").onclick = (e) => { if (armed) return finish(); armed = true; const u = ans.filter((a) => a < 0).length; e.currentTarget.textContent = (u ? `${num.format(u)} प्रश्न बाकी. ` : "") + "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("ag-done"); if (b) b.textContent = "चाचणी जमा करा"; }, 5000); };
      const tick = () => { const el = $("ag-t"); if (!el) { clearInterval(timer); return; } const left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); el.textContent = "⏱ " + mmss(left); el.classList.toggle("low", left <= 300); if (!left) finish(); };
      cnt(); tick(); timer = setInterval(tick, 1000); box.scrollIntoView({ block: "start" });
    }
    get("data/ankpyq/index.json").then((ix) => { IDX = ix; home(); }).catch(() => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत.</p>`; });
    ALIAS.ankpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="ag"]'); if (b) b.click(); };
    if (/\/ankpyq$/.test(location.hash)) ALIAS.ankpyq();
    RZ.reg("ag", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.t, r.x.s, (S) => { go(); r.v ? 0 : r.p ? practice(S) : exam(S); })));
  })();
  (function tpcpyq() {
    const box = $("tc-box"); if (!box) return; let IDX = null, timer = null; const PER = 25, C = {};
    const L = ["A", "B", "C", "D", "E"];
    const mmss = (s) => num.format(Math.floor(s / 60)) + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-tc-hist", {});
    const save = (id, r, t) => { const H = hist(); H[id] = { r, t, d: fmt.format(new Date()) }; LS.set("vd-tc-hist", H); };
    const tbl = (h) => h.replace(/(?:^\|.*\|[ ]*(?:\n|$))+/gm, (m) => `<div class="tw" style="overflow-x:auto"><table>${m.trim().split("\n").map((l, i) => `<tr>${l.trim().slice(1, -1).split("|").map((c) => i ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table></div>`);
    const rich0 = (t) => tbl(esc(t)).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.\/-]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const solo = (q) => q.p === undefined && !/\u27e6i:/.test(q.q + q.o.join(""));
    const pass = (P, q, prev) => q.p !== undefined && P[q.p] && !(prev && prev.p === q.p) ? `<details class="rs-pass" open><summary>📖 माहिती वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    const sets = (n) => Math.ceil(n / PER);
    const LV = ["सोपे", "मध्यम", "अवघड"], TP = {};
    /* संच पातळीनुसार: आधी सोपे, मग मध्यम, मग अवघड; s = टॉपिकमधील संचाचा सलग क्रमांक */
    const setsOf = (t) => { const R = []; let a = 0; t.l.forEach((c, l) => { for (let k = 0; k < sets(c); k++) R.push({ l, k, a: a + k * PER, c: Math.min(PER, c - k * PER) }); a += c; }); return R; };
    const stat = (t, H) => setsOf(t).filter((x, s) => H[t.id + "-" + (s + 1)]).length;
    const load = (id) => C[id] ? Promise.resolve(C[id]) : get(`data/tpcpyq/${id}.json`).then((P) => (C[id] = P));
    const fail = () => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत. <button class="chip" type="button" id="tc-back">← परत</button></p>`; $("tc-back").onclick = home; };
    let SUB = null, LVL = {};
    function home() {
      clearInterval(timer); SUB = null;
      box.innerHTML = `<p class="sub" style="margin:0 0 .5rem">${num.format(IDX.S.length)} विषय · ${num.format(IDX.S.reduce((a, s) => a + s.T.length, 0))} टॉपिक · ${num.format(IDX.n)} प्रश्न</p><div class="rs-yr">${IDX.S.map((s) => `<button class="item" type="button" data-tcu="${s.id}"><strong>${esc(s.t)}</strong><span>${num.format(s.T.length)} टॉपिक · ${num.format(s.n)} प्रश्न</span></button>`).join("")}</div>`;
      box.onclick = (e) => { const b = e.target.closest("[data-tcu]"); if (b) subject(b.dataset.tcu); };
    }
    function subject(id) {
      clearInterval(timer); const H = hist(), S = IDX.S.find((x) => x.id === id); SUB = id;
      box.innerHTML = `<p><button class="chip" type="button" id="tc-back">← सर्व विषय</button></p><h3 class="sec">${esc(S.t)}</h3><div class="rs-yr">${S.T.map((t, i) => { const d = stat(t, H), n = setsOf(t).length; return `<button class="item" type="button" data-tct="${t.id}"><strong>${num.format(i + 1)}. ${esc(t.t)}</strong><span>${num.format(t.n)} प्रश्न</span><small>${LV.map((x, k) => t.l[k] ? `${x} ${num.format(t.l[k])}` : "").filter(Boolean).join(" · ")}${d ? `<br>पूर्ण केलेले संच: ${num.format(d)} / ${num.format(n)}` : ""}</small></button>`; }).join("")}</div>`;
      box.onclick = (e) => { const b = e.target.closest("[data-tct]"); if (b) topic(b.dataset.tct); };
      $("tc-back").onclick = home; box.scrollIntoView({ block: "start" });
    }
    function topic(id, lv) {
      clearInterval(timer); box.onclick = null; const t = TP[id], H = hist(), S = setsOf(t), done = (s) => H[id + "-" + (s + 1)];
      if (lv === undefined) lv = LVL[id]; if (lv === undefined || !t.l[lv]) { const x = S.find((x, s) => !done(s)) || S[0]; lv = x.l; } LVL[id] = lv; SUB = id.split("-")[0];
      const nx = S.findIndex((x, s) => !done(s));
      box.innerHTML = `<p><button class="chip" type="button" id="tc-back">← ${esc(IDX.S.find((x) => x.id === SUB).t)}</button></p><h3 class="sec">${esc(t.t)}</h3>
        <div class="filters" id="tc-lv" role="group" aria-label="पातळी">${LV.map((x, k) => `<button class="chip" type="button" data-l="${k}" aria-pressed="${k === lv}"${t.l[k] ? "" : " disabled"}>${x} (${num.format(t.l[k])})</button>`).join("")}</div>
        <div class="rs-yr" id="tc-sets">${S.map((x, s) => { if (x.l !== lv) return ""; const h = done(s); return `<button class="item" type="button" data-tcs="${s}"><strong>${LV[lv]}: संच ${num.format(x.k + 1)}${h ? " ✔" : ""}</strong><span>${num.format(x.c)} प्रश्न</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : s === nx ? "<small>▶ इथून सुरू करा</small>" : ""}</button>`; }).join("")}</div>`;
      $("tc-back").onclick = () => subject(SUB);
      $("tc-lv").onclick = (e) => { const b = e.target.closest("[data-l]"); if (b && !b.disabled) topic(id, +b.dataset.l); };
      $("tc-sets").onclick = (e) => { const b = e.target.closest("[data-tcs]"); if (b) open(id, +b.dataset.tcs); };
      box.scrollIntoView({ block: "start" });
    }
    function open(id, s, go) {
      clearInterval(timer); box.onclick = null; box.innerHTML = `<p class="sub">लोड होत आहे…</p>`; const t = TP[id], A = setsOf(t), x = A[s]; LVL[id] = x.l;
      load(id).then((D) => {
        const S = { id: id + "-" + (s + 1), t: id, s, n: `${t.t}: ${LV[x.l]}, संच ${num.format(x.k + 1)}`, P: D.P, qs: D.Q.slice(x.a, x.a + x.c), last: s + 1 >= A.length };
        box.innerHTML = `<p><button class="chip" type="button" id="tc-back">← ${esc(t.t)}</button></p><h3 class="sec">${esc(S.n)}</h3>
          <div class="mk-row"><button class="btn" type="button" id="tc-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="tc-exam">⏱ चाचणी द्या (${num.format(S.qs.length)} मिनिटे)</button></div>`;
        $("tc-back").onclick = () => topic(id); $("tc-prac").onclick = () => practice(S); $("tc-exam").onclick = () => exam(S); box.scrollIntoView({ block: "start" }); RZ.op("tc", "prashnapatrika/tpcpyq/" + S.t + "/" + (S.s + 1), S.n); if (go) go(S);
      }).catch(fail);
    }
    const nav = (S) => `<p class="mk-row">${S.last ? "" : `<button class="btn" type="button" id="tc-nx">पुढील संच →</button> `}<button class="chip" type="button" id="tc-up">← सर्व संच</button></p>`;
    const navOn = (S) => { if ($("tc-nx")) $("tc-nx").onclick = () => open(S.t, S.s + 1); $("tc-up").onclick = () => topic(S.t); };
    function practice(S) {
      const qs = S.qs; let done = 0, right = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="tc-back">← परत</button> <b>${esc(S.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="tc-pq">${qs.map((q, i) => `<div class="qcard" data-i="${i}">${pass(S.P, q, qs[i - 1])}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}${q.y ? ` <small>(परीक्षा ${q.y})</small>` : ""}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div><p class="score" id="tc-ps"></p><div id="tc-end"></div>`;
      $("tc-back").onclick = () => topic(S.t); box.scrollIntoView({ block: "start" });
      RZ.prac("tc", S.t + "-" + S.s, S.n, "prashnapatrika/tpcpyq", { t: S.t, s: S.s, N: qs.length }, () => practice(S));
      $("tc-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`} ${rich0(q.e)}</p>${PB(q)}`);
        done++; $("tc-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
        if (done === qs.length) { save(S.id, right, qs.length); $("tc-end").innerHTML = nav(S); navOn(S); }
      };
    }
    function exam(S) {
      const qs = S.qs, TOT = qs.length * 60, ans = new Array(qs.length).fill(-1), t0 = RZ.on("tc", { el: "tc-eq", n: S.n, h: "prashnapatrika/tpcpyq", T: TOT, x: { t: S.t, s: S.s } }, ans).t0; setTimeout(() => RZ.paint("tc-eq", ans, "tc-cnt"), 0); let armed = false, over = false;
      box.innerHTML = `<p><b>${esc(S.n)}</b></p><div class="quiz rs-q" id="tc-eq">${qs.map((q, i) => `<div class="qcard" data-i="${i}">${pass(S.P, q, qs[i - 1])}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}${q.y ? ` <small>(परीक्षा ${q.y})</small>` : ""}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div>
        <div class="mk-bar"><span class="mk-time" id="tc-t"></span><span id="tc-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="tc-done">चाचणी जमा करा</button></div>`;
      const cnt = () => { $("tc-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      $("tc-eq").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; const c = b.closest(".qcard"), i = +c.dataset.i, k = +b.dataset.k; ans[i] = ans[i] === k ? -1 : k; c.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", +x.dataset.k === ans[i])); cnt(); };
      const finish = () => {
        if (over) return; over = true; RZ.end("tc"); clearInterval(timer); const used = Math.min(TOT, Math.round((Date.now() - t0) / 1000));
        const R = qs.filter((q, i) => ans[i] === q.a).length, U = ans.filter((a) => a < 0).length, W = qs.length - R - U; save(S.id, R, qs.length);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const bad = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(S.n)}</h3><div class="mk-big"><div><b>${num.format(R)} / ${num.format(qs.length)}</b><span>गुण</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(used)}</b><span>लागलेला वेळ</span></div></div>${nav(S)}
          ${bad.length ? `<h3 class="sec">चुकलेले व न सोडवलेले प्रश्न (${num.format(bad.length)})</h3><div class="quiz rs-q">${bad.map(({ q, i }) => `<div class="qcard">${pass(S.P, q)}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}${q.y ? ` <small>(परीक्षा ${q.y})</small>` : ""}</h3><p style="margin:0">${ans[i] >= 0 ? `तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p><p class="exp">${rich0(q.e)}</p></div>`).join("")}</div>` : ""}`;
        navOn(S); box.scrollIntoView({ block: "start" });
      };
      $("tc-done").onclick = (e) => { if (armed) return finish(); armed = true; const u = ans.filter((a) => a < 0).length; e.currentTarget.textContent = (u ? `${num.format(u)} प्रश्न बाकी. ` : "") + "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("tc-done"); if (b) b.textContent = "चाचणी जमा करा"; }, 5000); };
      const tick = () => { const el = $("tc-t"); if (!el) { clearInterval(timer); return; } const left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); el.textContent = "⏱ " + mmss(left); el.classList.toggle("low", left <= 300); if (!left) finish(); };
      cnt(); tick(); timer = setInterval(tick, 1000); box.scrollIntoView({ block: "start" });
    }
    get("data/tpcpyq/index.json").then((ix) => { IDX = ix; ix.S.forEach((s) => s.T.forEach((t) => { TP[t.id] = t; })); home(); }).catch(() => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत.</p>`; });
    ALIAS.tpcpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="tc"]'); if (b) b.click(); };
    if (/\/tpcpyq$/.test(location.hash)) ALIAS.tpcpyq();
    RZ.reg("tc", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.t, r.x.s, (S) => { go(); r.v ? 0 : r.p ? practice(S) : exam(S); })));
  })();
  (function budpyq() {
    const box = $("bu-box"); if (!box) return; let IDX = null, timer = null; const PER = 25, C = {};
    const L = ["A", "B", "C", "D", "E"];
    const mmss = (s) => num.format(Math.floor(s / 60)) + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-bu-hist", {});
    const save = (id, r, t) => { const H = hist(); H[id] = { r, t, d: fmt.format(new Date()) }; LS.set("vd-bu-hist", H); };
    const tbl = (h) => h.replace(/(?:^\|.*\|[ ]*(?:\n|$))+/gm, (m) => `<div class="tw" style="overflow-x:auto"><table>${m.trim().split("\n").map((l, i) => `<tr>${l.trim().slice(1, -1).split("|").map((c) => i ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table></div>`);
    const rich0 = (t) => tbl(esc(t)).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.\/]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const solo = (q) => q.p === undefined && !/\u27e6i:/.test(q.q + q.o.join(""));
    const pass = (P, q, prev) => q.p !== undefined && P[q.p] && !(prev && prev.p === q.p) ? `<details class="rs-pass" open><summary>📖 माहिती वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    const sets = (n) => Math.ceil(n / PER);
    const size = (n, s) => Math.min(PER, n - s * PER);
    const stat = (t, H) => { let d = 0; for (let s = 0; s < sets(t.n); s++) if (H[t.id + "-" + (s + 1)]) d++; return d; };
    const load = (id) => C[id] ? Promise.resolve(C[id]) : get(`data/budpyq/${id}.json`).then((P) => (C[id] = P));
    const fail = () => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत. <button class="chip" type="button" id="bu-back">← परत</button></p>`; $("bu-back").onclick = home; };
    function home() {
      clearInterval(timer); const H = hist();
      box.innerHTML = `<p class="sub" style="margin:0 0 .5rem">${num.format(IDX.T.length)} टॉपिक · ${num.format(IDX.n)} प्रश्न</p><div class="rs-yr">${IDX.T.map((t, i) => { const d = stat(t, H), n = sets(t.n); return `<button class="item" type="button" data-but="${t.id}"><strong>${num.format(i + 1)}. ${esc(t.t)}</strong><span>${num.format(t.n)} प्रश्न · ${num.format(n)} संच</span>${d ? `<small>पूर्ण केलेले संच: ${num.format(d)} / ${num.format(n)}</small>` : ""}</button>`; }).join("")}</div>`;
      box.onclick = (e) => { const b = e.target.closest("[data-but]"); if (b) topic(b.dataset.but); };
    }
    function topic(id) {
      clearInterval(timer); box.onclick = null; const t = IDX.T.find((x) => x.id === id), H = hist(), n = sets(t.n);
      const nx = [...Array(n).keys()].find((s) => !H[id + "-" + (s + 1)]);
      box.innerHTML = `<p><button class="chip" type="button" id="bu-back">← सर्व टॉपिक</button></p><h3 class="sec">${esc(t.t)}</h3>
        <p class="sub">${num.format(t.n)} प्रश्न सोप्याकडून कठीणकडे लावले आहेत. संच १ पासून क्रमाने सोडवा.</p>
        <div class="rs-yr">${[...Array(n).keys()].map((s) => { const h = H[id + "-" + (s + 1)]; return `<button class="item" type="button" data-bus="${s}"><strong>संच ${num.format(s + 1)}${h ? " ✔" : ""}</strong><span>प्रश्न ${num.format(s * PER + 1)} ते ${num.format(s * PER + size(t.n, s))}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : s === nx ? "<small>▶ इथून सुरू करा</small>" : ""}</button>`; }).join("")}</div>`;
      $("bu-back").onclick = home;
      box.querySelector(".rs-yr").onclick = (e) => { const b = e.target.closest("[data-bus]"); if (b) open(id, +b.dataset.bus); };
      box.scrollIntoView({ block: "start" });
    }
    function open(id, s, go) {
      clearInterval(timer); box.onclick = null; box.innerHTML = `<p class="sub">लोड होत आहे…</p>`; const t = IDX.T.find((x) => x.id === id);
      load(id).then((D) => {
        const S = { id: id + "-" + (s + 1), t: id, s, n: `${t.t}: संच ${num.format(s + 1)}`, P: D.P, qs: D.Q.slice(s * PER, s * PER + PER), last: s + 1 >= sets(t.n) };
        box.innerHTML = `<p><button class="chip" type="button" id="bu-back">← ${esc(t.t)}</button></p><h3 class="sec">${esc(S.n)}</h3>
          <div class="mk-row"><button class="btn" type="button" id="bu-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="bu-exam">⏱ चाचणी द्या (${num.format(S.qs.length)} मिनिटे)</button></div>`;
        $("bu-back").onclick = () => topic(id); $("bu-prac").onclick = () => practice(S); $("bu-exam").onclick = () => exam(S); box.scrollIntoView({ block: "start" }); RZ.op("bu", "prashnapatrika/budpyq/" + S.t + "/" + (S.s + 1), S.n); if (go) go(S);
      }).catch(fail);
    }
    const nav = (S) => `<p class="mk-row">${S.last ? "" : `<button class="btn" type="button" id="bu-nx">पुढील संच →</button> `}<button class="chip" type="button" id="bu-up">← सर्व संच</button></p>`;
    const navOn = (S) => { if ($("bu-nx")) $("bu-nx").onclick = () => open(S.t, S.s + 1); $("bu-up").onclick = () => topic(S.t); };
    function practice(S) {
      const qs = S.qs; let done = 0, right = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="bu-back">← परत</button> <b>${esc(S.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="bu-pq">${qs.map((q, i) => `<div class="qcard" data-i="${i}">${pass(S.P, q, qs[i - 1])}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div><p class="score" id="bu-ps"></p><div id="bu-end"></div>`;
      $("bu-back").onclick = () => topic(S.t); box.scrollIntoView({ block: "start" });
      RZ.prac("bu", S.t + "-" + S.s, S.n, "prashnapatrika/budpyq", { t: S.t, s: S.s, N: qs.length }, () => practice(S));
      $("bu-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`} ${rich0(q.e)}</p>${PB(q)}`);
        done++; $("bu-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
        if (done === qs.length) { save(S.id, right, qs.length); $("bu-end").innerHTML = nav(S); navOn(S); }
      };
    }
    function exam(S) {
      const qs = S.qs, TOT = qs.length * 60, ans = new Array(qs.length).fill(-1), t0 = RZ.on("bu", { el: "bu-eq", n: S.n, h: "prashnapatrika/budpyq", T: TOT, x: { t: S.t, s: S.s } }, ans).t0; setTimeout(() => RZ.paint("bu-eq", ans, "bu-cnt"), 0); let armed = false, over = false;
      box.innerHTML = `<p><b>${esc(S.n)}</b></p><div class="quiz rs-q" id="bu-eq">${qs.map((q, i) => `<div class="qcard" data-i="${i}">${pass(S.P, q, qs[i - 1])}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div>
        <div class="mk-bar"><span class="mk-time" id="bu-t"></span><span id="bu-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="bu-done">चाचणी जमा करा</button></div>`;
      const cnt = () => { $("bu-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      $("bu-eq").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; const c = b.closest(".qcard"), i = +c.dataset.i, k = +b.dataset.k; ans[i] = ans[i] === k ? -1 : k; c.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", +x.dataset.k === ans[i])); cnt(); };
      const finish = () => {
        if (over) return; over = true; RZ.end("bu"); clearInterval(timer); const used = Math.min(TOT, Math.round((Date.now() - t0) / 1000));
        const R = qs.filter((q, i) => ans[i] === q.a).length, U = ans.filter((a) => a < 0).length, W = qs.length - R - U; save(S.id, R, qs.length);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && solo(q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const bad = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(S.n)}</h3><div class="mk-big"><div><b>${num.format(R)} / ${num.format(qs.length)}</b><span>गुण</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(used)}</b><span>लागलेला वेळ</span></div></div>${nav(S)}
          ${bad.length ? `<h3 class="sec">चुकलेले व न सोडवलेले प्रश्न (${num.format(bad.length)})</h3><div class="quiz rs-q">${bad.map(({ q, i }) => `<div class="qcard">${pass(S.P, q)}<h3><b>${num.format(q.n)}.</b> ${rich(q.q)}</h3><p style="margin:0">${ans[i] >= 0 ? `तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p><p class="exp">${rich0(q.e)}</p></div>`).join("")}</div>` : ""}`;
        navOn(S); box.scrollIntoView({ block: "start" });
      };
      $("bu-done").onclick = (e) => { if (armed) return finish(); armed = true; const u = ans.filter((a) => a < 0).length; e.currentTarget.textContent = (u ? `${num.format(u)} प्रश्न बाकी. ` : "") + "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("bu-done"); if (b) b.textContent = "चाचणी जमा करा"; }, 5000); };
      const tick = () => { const el = $("bu-t"); if (!el) { clearInterval(timer); return; } const left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); el.textContent = "⏱ " + mmss(left); el.classList.toggle("low", left <= 300); if (!left) finish(); };
      cnt(); tick(); timer = setInterval(tick, 1000); box.scrollIntoView({ block: "start" });
    }
    get("data/budpyq/index.json").then((ix) => { IDX = ix; home(); }).catch(() => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत.</p>`; });
    ALIAS.budpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="bu"]'); if (b) b.click(); };
    if (/\/budpyq$/.test(location.hash)) ALIAS.budpyq();
    RZ.reg("bu", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.t, r.x.s, (S) => { go(); r.v ? 0 : r.p ? practice(S) : exam(S); })));
  })();
  (function csatutr() {
    const box = $("cu-box"); if (!box) return; let IDX = null, timer = null; const C = {};
    const L = ["1", "2", "3", "4"];
    const mmss = (s) => num.format(Math.floor(s / 60)) + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-cu-hist", {});
    const save = (id, r, t) => { const H = hist(); H[id] = { r, t, d: fmt.format(new Date()) }; LS.set("vd-cu-hist", H); };
    const rich0 = (t) => esc(t).replace(/\n/g, "<br>"), rich = rich0;
    const pass = (S) => `<details class="rs-pass cu-pass" open><summary>📖 उतारा: ${esc(S.x.t)}</summary><div>${S.x.p.split("\n").map((p) => `<p>${esc(p)}</p>`).join("")}</div></details>`;
    const optHtml = (q, k) => rich(`(${L[k]}) ${q.o[k]}`);
    const MIN = 8;
    const stat = (t, H) => t.u.filter((u) => H[u.n]).length;
    const load = (id) => C[id] ? Promise.resolve(C[id]) : get(`data/csatutr/${id}.json`).then((P) => (C[id] = P));
    const fail = () => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत. <button class="chip" type="button" id="cu-back">← परत</button></p>`; $("cu-back").onclick = home; };
    function home() {
      clearInterval(timer); const H = hist(), all = IDX.T.reduce((a, t) => a + stat(t, H), 0);
      box.innerHTML = `<p class="sub" style="margin:0 0 .5rem">${num.format(IDX.T.length)} विषय · ${num.format(IDX.n)} उतारे · ${num.format(IDX.q)} प्रश्न${all ? ` · पूर्ण केलेले उतारे: ${num.format(all)}` : ""}</p><div class="rs-yr">${IDX.T.map((t) => { const d = stat(t, H); return `<button class="item" type="button" data-cut="${t.id}"><strong>${esc(t.t)}</strong><span>${num.format(t.n)} उतारे · ${num.format(t.n * 5)} प्रश्न</span>${d ? `<small>पूर्ण केलेले उतारे: ${num.format(d)} / ${num.format(t.n)}</small>` : ""}</button>`; }).join("")}</div>`;
      box.onclick = (e) => { const b = e.target.closest("[data-cut]"); if (b) topic(b.dataset.cut); };
    }
    function topic(id) {
      clearInterval(timer); box.onclick = null; const t = IDX.T.find((x) => x.id === id), H = hist(), nx = t.u.find((u) => !H[u.n]);
      box.innerHTML = `<p><button class="chip" type="button" id="cu-back">← सर्व विषय</button></p><h3 class="sec">${esc(t.t)}</h3>
        <div class="rs-yr">${t.u.map((u, s) => { const h = H[u.n]; return `<button class="item" type="button" data-cus="${s}"><strong>${num.format(u.n)}. ${esc(u.t)}${h ? " ✔" : ""}</strong><span>5 प्रश्न</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : u === nx ? "<small>▶ इथून सुरू करा</small>" : ""}</button>`; }).join("")}</div>`;
      $("cu-back").onclick = home;
      box.querySelector(".rs-yr").onclick = (e) => { const b = e.target.closest("[data-cus]"); if (b) open(id, +b.dataset.cus); };
      box.scrollIntoView({ block: "start" });
    }
    function open(id, s, go) {
      clearInterval(timer); box.onclick = null; box.innerHTML = `<p class="sub">लोड होत आहे…</p>`; const t = IDX.T.find((x) => x.id === id);
      load(id).then((D) => {
        const x = D[s], S = { id: x.n, t: id, s, n: `उतारा ${num.format(x.n)}: ${x.t}`, x, qs: x.q, last: s + 1 >= t.n };
        box.innerHTML = `<p><button class="chip" type="button" id="cu-back">← ${esc(t.t)}</button></p><h3 class="sec">${esc(S.n)}</h3>
          <div class="mk-row"><button class="btn" type="button" id="cu-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="cu-exam">⏱ चाचणी द्या (${num.format(MIN)} मिनिटे)</button></div>`;
        $("cu-back").onclick = () => topic(id); $("cu-prac").onclick = () => practice(S); $("cu-exam").onclick = () => exam(S); box.scrollIntoView({ block: "start" }); RZ.op("cu", "prashnapatrika/csatutr/" + S.t + "/" + (S.s + 1), S.n); if (go) go(S);
      }).catch(fail);
    }
    const nav = (S) => `<p class="mk-row">${S.last ? "" : `<button class="btn" type="button" id="cu-nx">पुढील उतारा →</button> `}<button class="chip" type="button" id="cu-up">← सर्व उतारे</button></p>`;
    const navOn = (S) => { if ($("cu-nx")) $("cu-nx").onclick = () => open(S.t, S.s + 1); $("cu-up").onclick = () => topic(S.t); };
    function practice(S) {
      const qs = S.qs; let done = 0, right = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="cu-back">← परत</button> <b>${esc(S.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p>${pass(S)}<div class="quiz rs-q" id="cu-pq">${qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(qs.indexOf(q) + 1)}.</b> ${rich(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div><p class="score" id="cu-ps"></p><div id="cu-end"></div>`;
      $("cu-back").onclick = () => topic(S.t); box.scrollIntoView({ block: "start" });
      RZ.prac("cu", S.t + "-" + S.s, S.n, "prashnapatrika/csatutr", { t: S.t, s: S.s, N: qs.length }, () => practice(S));
      $("cu-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`} ${rich0(q.e)}</p>${PB(q)}`);
        done++; $("cu-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
        if (done === qs.length) { save(S.id, right, qs.length); $("cu-end").innerHTML = nav(S); navOn(S); }
      };
    }
    function exam(S) {
      const qs = S.qs, TOT = MIN * 60, ans = new Array(qs.length).fill(-1), t0 = RZ.on("cu", { el: "cu-eq", n: S.n, h: "prashnapatrika/csatutr", T: TOT, x: { t: S.t, s: S.s } }, ans).t0; setTimeout(() => RZ.paint("cu-eq", ans, "cu-cnt"), 0); let armed = false, over = false;
      box.innerHTML = `<p><b>${esc(S.n)}</b></p>${pass(S)}<div class="quiz rs-q" id="cu-eq">${qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(qs.indexOf(q) + 1)}.</b> ${rich(q.q)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`).join("")}</div>
        <div class="mk-bar"><span class="mk-time" id="cu-t"></span><span id="cu-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="cu-done">चाचणी जमा करा</button></div>`;
      const cnt = () => { $("cu-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      $("cu-eq").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; const c = b.closest(".qcard"), i = +c.dataset.i, k = +b.dataset.k; ans[i] = ans[i] === k ? -1 : k; c.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", +x.dataset.k === ans[i])); cnt(); };
      const finish = () => {
        if (over) return; over = true; RZ.end("cu"); clearInterval(timer); const used = Math.min(TOT, Math.round((Date.now() - t0) / 1000));
        const R = qs.filter((q, i) => ans[i] === q.a).length, U = ans.filter((a) => a < 0).length, W = qs.length - R - U; save(S.id, R, qs.length);
        const bad = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(S.n)}</h3><div class="mk-big"><div><b>${num.format(R)} / ${num.format(qs.length)}</b><span>गुण</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(used)}</b><span>लागलेला वेळ</span></div></div>${nav(S)}
          ${bad.length ? `${pass(S)}<h3 class="sec">चुकलेले व न सोडवलेले प्रश्न (${num.format(bad.length)})</h3><div class="quiz rs-q">${bad.map(({ q, i }) => `<div class="qcard"><h3><b>${num.format(qs.indexOf(q) + 1)}.</b> ${rich(q.q)}</h3><p style="margin:0">${ans[i] >= 0 ? `तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p><p class="exp">${rich0(q.e)}</p></div>`).join("")}</div>` : ""}`;
        navOn(S); box.scrollIntoView({ block: "start" });
      };
      $("cu-done").onclick = (e) => { if (armed) return finish(); armed = true; const u = ans.filter((a) => a < 0).length; e.currentTarget.textContent = (u ? `${num.format(u)} प्रश्न बाकी. ` : "") + "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("cu-done"); if (b) b.textContent = "चाचणी जमा करा"; }, 5000); };
      const tick = () => { const el = $("cu-t"); if (!el) { clearInterval(timer); return; } const left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); el.textContent = "⏱ " + mmss(left); el.classList.toggle("low", left <= 60); if (!left) finish(); };
      cnt(); tick(); timer = setInterval(tick, 1000); box.scrollIntoView({ block: "start" });
    }
    get("data/csatutr/index.json").then((ix) => { IDX = ix; home(); }).catch(() => { box.innerHTML = `<p class="empty">प्रश्न लोड झाले नाहीत.</p>`; });
    ALIAS.csatutr = () => { const b = document.querySelector('#pp-tabs [data-ppt="cu"]'); if (b) b.click(); };
    if (/\/csatutr$/.test(location.hash)) ALIAS.csatutr();
    RZ.reg("cu", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.t, r.x.s, (S) => { go(); r.v ? 0 : r.p ? practice(S) : exam(S); })));
  })();
  (function bkpyq() {
    const box = $("bk-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-bk-hist", {});
    let IMG = "bkpyq"; const tbl = (h) => h.replace(/(?:^\|.*\|[ ]*(?:\n|$))+/gm, (m) => `<div class="tw" style="overflow-x:auto"><table>${m.trim().split("\n").map((l, i) => `<tr>${l.trim().slice(1, -1).split("|").map((c) => i ? `<td>${c.trim()}</td>` : `<th>${c.trim()}</th>`).join("")}</tr>`).join("")}</table></div>`);
    const rich0 = (t) => tbl(esc(t)).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="bk-d" aria-label="परीक्षा टप्पा निवडा"><option value="">सर्व टप्पे</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="bk-k" aria-label="परीक्षा निवडा"><option value="">सर्व परीक्षा</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="bk-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="bk-s" type="search" placeholder="शोधा: उदा. SBI, 2024" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="bk-count" style="margin:0 0 .5rem"></p><div id="bk-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("bk-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("bk-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-bkp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("bk-d", "d"); on("bk-k", "k"); on("bk-y", "y"); on("bk-s", "s"); draw();
      $("bk-list").onclick = (e) => { const b = e.target.closest("[data-bkp]"); if (b) open(b.dataset.bkp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "bkpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="bk-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="bk-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="bk-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="bk-neg" checked> चुकीच्या उत्तरासाठी ¼ गुण वजा करा (IBPS / SBI पद्धत)</label>`;
        $("bk-back").onclick = list;
        $("bk-prac").onclick = () => practice(P);
        $("bk-exam").onclick = () => exam(P, mins, $("bk-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("bk", "prashnapatrika/bkpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="bk-back">← परत</button></p>`; $("bk-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="bk-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="bk-pq"></div><p><button class="chip" type="button" id="bk-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="bk-ps"></p>`;
      $("bk-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("bk-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("bk-more").hidden = shown >= qs.length; };
      $("bk-more").onclick = more; more();
      RZ.prac("bk", P.id, P.n, "prashnapatrika/bkpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("bk-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("bk-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("bk", { el: "bk-q", n: P.n, h: "prashnapatrika/bkpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="bk-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="bk-prev">← मागील</button><button class="chip" type="button" id="bk-mark">नंतर पाहा</button><button class="chip" type="button" id="bk-clr">उत्तर पुसा</button><button class="chip" type="button" id="bk-next">पुढील →</button></div>
        <div class="mk-pal" id="bk-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="bk-t"></span><span id="bk-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="bk-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("bk-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("bk-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("bk-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("bk-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("bk-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("bk-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("bk-prev").onclick = () => go(cur - 1); $("bk-next").onclick = () => go(cur + 1);
      $("bk-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("bk-clr").onclick = () => { ans[cur] = -1; show(); };
      $("bk-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("bk-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("bk-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("bk"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-bk-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (¼ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="bk-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="bk-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("bk-again").onclick = () => open(P.id); $("bk-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/bkpyq/index.json").then((ix) => { IDX = ix; $("bk-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.bkpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="bk"]'); if (b) b.click(); };
    if (/\/bkpyq$/.test(location.hash)) ALIAS.bkpyq();
    RZ.reg("bk", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function sscpyq() {
    const box = $("sc-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-sc-hist", {});
    let IMG = "sscpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="sc-d" aria-label="परीक्षा टप्पा निवडा"><option value="">सर्व टप्पे</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="sc-k" aria-label="परीक्षा निवडा"><option value="">सर्व परीक्षा</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="sc-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="sc-s" type="search" placeholder="शोधा: उदा. 2018" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="sc-count" style="margin:0 0 .5rem"></p><div id="sc-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("sc-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("sc-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-scp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("sc-d", "d"); on("sc-k", "k"); on("sc-y", "y"); on("sc-s", "s"); draw();
      $("sc-list").onclick = (e) => { const b = e.target.closest("[data-scp]"); if (b) open(b.dataset.scp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "sscpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="sc-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="sc-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="sc-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="sc-neg" checked> चुकीच्या उत्तरासाठी ¼ गुण वजा करा (SSC पद्धत)</label>`;
        $("sc-back").onclick = list;
        $("sc-prac").onclick = () => practice(P);
        $("sc-exam").onclick = () => exam(P, mins, $("sc-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("sc", "prashnapatrika/sscpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="sc-back">← परत</button></p>`; $("sc-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="sc-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="sc-pq"></div><p><button class="chip" type="button" id="sc-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="sc-ps"></p>`;
      $("sc-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("sc-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("sc-more").hidden = shown >= qs.length; };
      $("sc-more").onclick = more; more();
      RZ.prac("sc", P.id, P.n, "prashnapatrika/sscpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("sc-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("sc-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("sc", { el: "sc-q", n: P.n, h: "prashnapatrika/sscpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="sc-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="sc-prev">← मागील</button><button class="chip" type="button" id="sc-mark">नंतर पाहा</button><button class="chip" type="button" id="sc-clr">उत्तर पुसा</button><button class="chip" type="button" id="sc-next">पुढील →</button></div>
        <div class="mk-pal" id="sc-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="sc-t"></span><span id="sc-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="sc-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("sc-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("sc-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("sc-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("sc-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("sc-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("sc-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("sc-prev").onclick = () => go(cur - 1); $("sc-next").onclick = () => go(cur + 1);
      $("sc-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("sc-clr").onclick = () => { ans[cur] = -1; show(); };
      $("sc-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("sc-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("sc-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("sc"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 4 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-sc-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (¼ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="sc-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="sc-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("sc-again").onclick = () => open(P.id); $("sc-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/sscpyq/index.json").then((ix) => { IDX = ix; $("sc-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.sscpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="sc"]'); if (b) b.click(); };
    if (/\/sscpyq$/.test(location.hash)) ALIAS.sscpyq();
    RZ.reg("sc", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();
  (function rrpyq() {
    const box = $("rr-box"); if (!box) return; let IDX = null, timer = null; const ny = new Intl.NumberFormat("mr-IN", { useGrouping: false });
    const L = ["A", "B", "C", "D", "E"]; const F = { y: "", k: "", d: "", s: "" };
    const mmss = (s) => num.format(Math.floor(s / 3600)) + ":" + num.format(Math.floor(s % 3600 / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");
    const hist = () => LS.get("vd-rr-hist", {});
    let IMG = "rrbpyq"; const rich0 = (t) => esc(t).replace(/\n/g, "<br>").replace(/\u27e6i:([\w.]+)\u27e7/g, (m, f) => `<img class="rs-img" src="data/${IMG}/img/${f}" alt="आकृती" loading="lazy">`); const rich = (t) => MQ(t, rich0);
    const hasImg = (P, q) => /\u27e6i:/.test(q.q + q.o.join("") + (q.p !== undefined ? P[q.p] || "" : ""));
    const pass = (P, q) => q.p !== undefined && P[q.p] ? `<details class="rs-pass"${/\u27e6i:/.test(P[q.p]) || MQ.parse(P[q.p]) ? " open" : ""}><summary>📖 उतारा / सूचना वाचा</summary><div>${BI.p(q, P[q.p], rich)}</div></details>` : "";
    const optHtml = (q, k) => BI.o(q, k, `${L[k]}. `, rich);
    function list() {
      clearInterval(timer);
      const ys = [...new Set(IDX.papers.map((p) => p.y))], ds = Object.keys(IDX.D).filter((d) => IDX.papers.some((p) => p.s === d));
      const ks = Object.keys(IDX.K).filter((k) => IDX.papers.some((p) => p.k === k));
      box.innerHTML = `<div class="filters"><select id="rr-d" aria-label="परीक्षा टप्पा निवडा"><option value="">सर्व टप्पे</option>${ds.map((d) => `<option value="${d}"${F.d === d ? " selected" : ""}>${esc(IDX.D[d])}</option>`).join("")}</select>
        <select id="rr-k" aria-label="परीक्षा निवडा"><option value="">सर्व परीक्षा</option>${ks.map((k) => `<option value="${k}"${F.k === k ? " selected" : ""}>${esc(IDX.K[k])}</option>`).join("")}</select>
        <select id="rr-y" aria-label="वर्ष निवडा"><option value="">सर्व वर्षे</option>${ys.map((y) => `<option value="${y}"${String(F.y) === String(y) ? " selected" : ""}>${ny.format(y)}</option>`).join("")}</select>
        <input id="rr-s" type="search" placeholder="शोधा: उदा. ALP, 2025" aria-label="प्रश्नपत्रिका शोधा" value="${esc(F.s)}"></div>
        <p class="sub" id="rr-count" style="margin:0 0 .5rem"></p><div id="rr-list"></div>`;
      const draw = () => {
        const H = hist(), s = F.s.trim();
        const ps = IDX.papers.filter((p) => (!F.d || p.s === F.d) && (!F.k || p.k === F.k) && (!F.y || String(p.y) === String(F.y)) && (!s || (p.n + " " + IDX.D[p.s] + " " + IDX.K[p.k] + " " + p.y).includes(s)));
        $("rr-count").textContent = `${num.format(ps.length)} प्रश्नपत्रिका · ${num.format(ps.reduce((a, p) => a + p.c, 0))} प्रश्न`;
        const yrs = [...new Set(ps.map((p) => p.y))];
        $("rr-list").innerHTML = ps.length ? yrs.map((y) => `<h3 class="sec">${ny.format(y)}</h3><div class="rs-yr">${ps.filter((p) => p.y === y).map((p) => {
          const h = H[p.id]; return `<button class="item" type="button" data-rrp="${p.id}"><strong>${esc(p.n)}</strong><span>${esc(IDX.D[p.s])} · ${esc(IDX.K[p.k])}</span><span>${num.format(p.c)} प्रश्न${p.e ? ` · ${num.format(p.e)} स्पष्टीकरणे` : ""}</span>${h ? `<small>मागील गुण: ${num.format(h.r)} / ${num.format(h.t)} (${esc(h.d)})</small>` : ""}</button>`; }).join("")}</div>`).join("") : `<p class="empty">या निवडीसाठी प्रश्नपत्रिका नाही.</p>`;
      };
      const on = (id, k) => { $(id).oninput = (e) => { F[k] = e.target.value; draw(); }; };
      on("rr-d", "d"); on("rr-k", "k"); on("rr-y", "y"); on("rr-s", "s"); draw();
      $("rr-list").onclick = (e) => { const b = e.target.closest("[data-rrp]"); if (b) open(b.dataset.rrp); };
    }
    function open(id, go) {
      box.innerHTML = `<p class="sub">लोड होत आहे…</p>`;
      const meta = IDX.papers.find((x) => x.id === id) || {}; IMG = meta.f || "rrbpyq";
      BI.get(get, IMG, id).then((P) => {
        const mins = P.min || 60;
        box.innerHTML = `<p><button class="chip" type="button" id="rr-back">← सर्व प्रश्नपत्रिका</button></p>
          <h3 class="sec">${esc(P.n)}</h3>
          <p class="sub">${esc(P.d)} · ${esc(IDX.K[P.k] || "")} · ${num.format(P.qs.length)} प्रश्न${P.total > P.qs.length ? ` (मूळ ${num.format(P.total)} पैकी)` : ""}.</p>
          <div class="mk-row"><button class="btn" type="button" id="rr-prac">📘 सराव करा (उत्तर लगेच)</button> <button class="btn" type="button" id="rr-exam">⏱ परीक्षा द्या (${num.format(mins)} मिनिटे)</button></div>
          <label class="mk-row" style="font-weight:400"><input type="checkbox" id="rr-neg" checked> चुकीच्या उत्तरासाठी ⅓ गुण वजा करा (RRB पद्धत)</label>`;
        $("rr-back").onclick = list;
        $("rr-prac").onclick = () => practice(P);
        $("rr-exam").onclick = () => exam(P, mins, $("rr-neg").checked);
        box.scrollIntoView({ block: "start" }); RZ.op("rr", "prashnapatrika/rrpyq/" + P.id, P.n); if (go) go(P);
      }).catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाली नाही. <button class="chip" type="button" id="rr-back">← परत</button></p>`; $("rr-back").onclick = list; });
    }
    function practice(P) {
      const qs = P.qs; let done = 0, right = 0; const per = 25; let shown = 0;
      box.innerHTML = `<p><button class="chip" type="button" id="rr-back">← परत</button> <b>${esc(P.n)}</b>: उत्तर निवडताच बरोबर/चूक दिसेल.</p><div class="quiz rs-q" id="rr-pq"></div><p><button class="chip" type="button" id="rr-more">आणखी प्रश्न दाखवा ↓</button></p><p class="score" id="rr-ps"></p>`;
      $("rr-back").onclick = () => open(P.id);
      const more = () => { const part = qs.slice(shown, shown + per); $("rr-pq").insertAdjacentHTML("beforeend", part.map((q, j) => { const i = shown + j; return `<div class="qcard" data-i="${i}">${pass(P.P, q)}<h3><b>${num.format(q.n)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; }).join("")); shown += part.length; $("rr-more").hidden = shown >= qs.length; };
      $("rr-more").onclick = more; more();
      RZ.prac("rr", P.id, P.n, "prashnapatrika/rrpyq", { id: P.id, N: qs.length }, () => practice(P));
      $("rr-pq").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); if (q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर." : `✘ चूक. बरोबर उत्तर: ${optHtml(q, q.a)}.`}${q.e ? " " + BI.e(q, esc) : ""}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>${PB(q)}`);
        done++; $("rr-ps").textContent = `आतापर्यंत: ${num.format(right)} / ${num.format(done)} बरोबर (${num.format(Math.round(right * 100 / done))}%)`;
      };
    }
    function exam(P, mins, neg) {
      const qs = P.qs; const ans = new Array(qs.length).fill(-1), mark = new Array(qs.length).fill(false); let cur = 0, left = mins * 60, armed = false; const rz = RZ.on("rr", { el: "rr-q", n: P.n, h: "prashnapatrika/rrpyq", T: left, x: { id: P.id, m: mins, g: neg } }, ans, mark), t0 = rz.t0; cur = rz.c; rz.f = () => cur;
      box.innerHTML = `<div id="rr-q" class="rs-q"></div><div class="mk-row"><button class="chip" type="button" id="rr-prev">← मागील</button><button class="chip" type="button" id="rr-mark">नंतर पाहा</button><button class="chip" type="button" id="rr-clr">उत्तर पुसा</button><button class="chip" type="button" id="rr-next">पुढील →</button></div>
        <div class="mk-pal" id="rr-pal"></div><p class="sub" style="margin:0">हिरवा = उत्तर दिले · केशरी = नंतर पाहा</p>
        <div class="mk-bar"><span class="mk-time" id="rr-t"></span><span id="rr-cnt" class="sub" style="margin:0"></span><button class="btn" type="button" id="rr-done">उत्तरपत्रिका जमा करा</button></div>`;
      const pal = () => { $("rr-pal").innerHTML = qs.map((_, i) => `<button type="button" data-qi="${i}" class="${ans[i] >= 0 ? "ans" : ""}${mark[i] ? " mark" : ""}${i === cur ? " cur" : ""}">${num.format(i + 1)}</button>`).join(""); $("rr-cnt").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      const show = () => { const q = qs[cur]; $("rr-q").innerHTML = `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(cur + 1)}.</b>${BI.q(q, rich)}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt${ans[cur] === k ? " sel" : ""}" type="button" data-k="${k}">${optHtml(q, k)}</button>`).join("")}</div></div>`; $("rr-mark").setAttribute("aria-pressed", mark[cur]); pal(); };
      const go = (i) => { cur = Math.max(0, Math.min(qs.length - 1, i)); show(); };
      $("rr-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; ans[cur] = +b.dataset.k; show(); };
      $("rr-pal").onclick = (e) => { const b = e.target.closest("[data-qi]"); if (b) go(+b.dataset.qi); };
      $("rr-prev").onclick = () => go(cur - 1); $("rr-next").onclick = () => go(cur + 1);
      $("rr-mark").onclick = () => { mark[cur] = !mark[cur]; show(); }; $("rr-clr").onclick = () => { ans[cur] = -1; show(); };
      $("rr-done").onclick = (e) => { if (!armed) { armed = true; const un = ans.filter((a) => a < 0).length; e.currentTarget.textContent = un ? `${num.format(un)} प्रश्न बाकी. खात्री असल्यास पुन्हा दाबा` : "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("rr-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const TOT = left; const tick = () => { left = Math.max(0, TOT - Math.floor((Date.now() - t0) / 1000)); const t = $("rr-t"); if (!t) { clearInterval(timer); return; } t.textContent = "⏱ " + mmss(left); t.classList.toggle("low", left <= 600); if (left <= 0) { clearInterval(timer); finish(); } };
      const finish = () => {
        RZ.end("rr"); clearInterval(timer); const used = Math.round((Date.now() - t0) / 1000);
        const R = qs.filter((q, i) => ans[i] === q.a).length, W = qs.filter((q, i) => ans[i] >= 0 && ans[i] !== q.a).length, U = qs.length - R - W;
        const sc = Math.round((R - (neg ? W / 3 : 0)) * 100) / 100;
        const H = hist(); H[P.id] = { r: sc, t: qs.length, d: fmt.format(new Date()) }; LS.set("vd-rr-hist", H);
        qs.forEach((q, i) => { if (ans[i] >= 0 && ans[i] !== q.a && q.p === undefined && !hasImg(P.P, q)) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e || "" }); });
        const wrong = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] >= 0 && ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">निकाल: ${esc(P.n)}</h3>
          <div class="mk-big"><div><b>${num.format(sc)} / ${num.format(qs.length)}</b><span>गुण${neg ? " (⅓ निगेटिव्हसह)" : ""}</span></div><div><b>${num.format(R)}</b><span>बरोबर</span></div><div><b>${num.format(W)}</b><span>चूक</span></div><div><b>${num.format(U)}</b><span>सोडवले नाहीत</span></div><div><b>${mmss(Math.min(used, mins * 60))}</b><span>लागलेला वेळ</span></div></div>
          <p class="sub">चुकलेले प्रश्न (आकृती/उतारा नसलेले) आपोआप ‘माझी उजळणी’मध्ये जोडले आहेत.</p>
          <p class="mk-row"><button class="btn" type="button" id="rr-again">🔁 पुन्हा द्या</button> <button class="chip" type="button" id="rr-back">← सर्व प्रश्नपत्रिका</button></p>
          ${wrong.length ? `<h3 class="sec">चुकलेले प्रश्न (${num.format(wrong.length)})</h3><div class="quiz rs-q">${wrong.map(({ q, i }) => `<div class="qcard">${pass(P.P, q)}<h3><b>${num.format(i + 1)}.</b>${BI.q(q, rich)}</h3><p style="margin:0">तुमचे उत्तर: <span style="color:var(--warn)">${optHtml(q, ans[i])}</span><br>बरोबर उत्तर: <b style="color:var(--ok)">${optHtml(q, q.a)}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}${q.c ? `<br>📰 <b>चालू घडामोडी:</b> ${esc(q.c)}` : ""}</p>` : ""}${PB(q)}</div>`).join("")}</div>` : ""}`;
        $("rr-again").onclick = () => open(P.id); $("rr-back").onclick = list; box.scrollIntoView({ block: "start" });
      };
      show(); tick(); timer = setInterval(tick, 1000);
    }
    get("data/rrbpyq/index.json").then((ix) => { IDX = ix; $("rr-src").textContent = ix.src; list(); })
      .catch(() => { box.innerHTML = `<p class="empty">प्रश्नपत्रिका लोड झाल्या नाहीत.</p>`; });
    ALIAS.rrpyq = () => { const b = document.querySelector('#pp-tabs [data-ppt="rr"]'); if (b) b.click(); };
    if (/\/rrpyq$/.test(location.hash)) ALIAS.rrpyq();
    RZ.reg("rr", (r, go) => RZ.wait(() => IDX).then(() => open(r.x.id, (P) => { go(); r.v ? 0 : r.p ? practice(P) : exam(P, r.x.m, r.x.g); })));
  })();

  /* ---------- क्रांतिकारी सुविधा: सामायिक ---------- */
  const cap = async (n) => { try { return window.claude && typeof window.claude.use === "function" ? await window.claude.use(n) : null; } catch (e) { return null; } };
  const seeded = (seed) => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const pick = (arr, k, r) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); };
  const clean0 = (t) => String(t || "").replace(/^\([^)]*\)\s*/, "");

  /* ---------- 7. रोजचा 10 मिनिटांचा डोस ---------- */
  (function dose() {
    const today = dayN();
    let st = LS.get("vd-dose", {}); if (!st || st.day !== today) st = { day: today, n: false, q: false, c: false };
    const saveSt = () => LS.set("vd-dose", st);
    const streak = () => { const s = LS.get("vd-streak", { last: 0, n: 0, best: 0 }); return s.last >= today - 1 ? s : { last: s.last, n: 0, best: s.best || 0 }; };
    function paint() {
      const s = streak();
      $("dz-streak").textContent = `🔥 सलग ${num.format(s.n)} दिवस` + (s.best > 1 ? ` · सर्वोत्तम ${num.format(s.best)}` : "");
      $("dz-ok-n").textContent = st.n ? "✔ पूर्ण" : ""; $("dz-ok-q").textContent = st.q ? "✔ पूर्ण" : ""; $("dz-ok-c").textContent = st.c ? "✔ पूर्ण" : "";
      $("dz-n-done").hidden = st.n; $("dz-c-done").hidden = st.c;
      const k = (st.n ? 1 : 0) + (st.q ? 1 : 0) + (st.c ? 1 : 0);
      $("dose-home").textContent = k === 3 ? `आजचा डोस पूर्ण ✔ · 🔥 सलग ${num.format(s.n)} दिवस` : `${num.format(k)}/3 पूर्ण · 🔥 सलग ${num.format(s.n)} दिवस`;
    }
    function mark(part) {
      st[part] = true; saveSt();
      if (st.n && st.q && st.c) {
        const s = LS.get("vd-streak", { last: 0, n: 0, best: 0 });
        if (s.last !== today) { s.n = s.last === today - 1 ? s.n + 1 : 1; s.last = today; s.best = Math.max(s.best || 0, s.n); LS.set("vd-streak", s); }
      }
      paint();
    }
    $("dz-n-done").onclick = () => mark("n"); $("dz-c-done").onclick = () => mark("c");
    paint();
    get("data/dainik_recent.json").catch(() => get("data/dainik.json")).then((g) => {
      const all = g.categories.flatMap((c) => c.items).filter((x) => x[2]).sort((a, b) => (b[2] > a[2] ? 1 : b[2] < a[2] ? -1 : 0));
      $("dz-news").innerHTML = all.slice(0, 10).map((x) => `<li>${esc(clean0(x[0]))}${x[1] ? " – " + esc(x[1]) : ""} <span class="c">(${esc(fmt.format(new Date(x[2])))})</span></li>`).join("");
    }).catch(() => { $("dz-news").innerHTML = "<li>माहिती लोड झाली नाही.</li>"; });
    get("data/quiz.json").then((qz) => {
      const pool = qz.sets.filter((s) => s.id !== "marathi").flatMap((s) => s.qs).concat(qz.sets.filter((s) => s.id === "marathi").flatMap((s) => s.qs).slice(0, 20));
      const qs = pick(pool, 5, seeded(today * 7 + 3));
      $("dz-quiz").innerHTML = qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("");
      let done = 0, right = 0;
      $("dz-quiz").onclick = (e) => {
        const b = e.target.closest(".opt"); if (!b || b.disabled) return;
        const card = b.closest(".qcard"), q = qs[+card.dataset.i], k = +b.dataset.k;
        card.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
        if (k === q.a) right++; else { b.classList.add("wrong"); srsWrong(q); }
        card.insertAdjacentHTML("beforeend", `<p class="exp">${k === q.a ? "✔ बरोबर. " : "✘ चूक (उजळणीत जोडले). "}${esc(q.e)}</p>`);
        if (++done === qs.length) { $("dz-score").textContent = `गुण: ${num.format(right)} / ${num.format(qs.length)}`; mark("q"); }
      };
      if (st.q) $("dz-score").textContent = "आजचे प्रश्न आधीच सोडवले आहेत. पुन्हा सराव करू शकता.";
    }).catch(() => { $("dz-quiz").innerHTML = `<p class="sub">प्रश्न लोड झाले नाहीत.</p>`; });
    get("data/gk.json").then((g) => {
      const want = ["es-def", "polity", "as-k13", "science"];
      const pool = g.categories.filter((c) => want.includes(c.id)).flatMap((c) => c.items.map((it) => ({ it, cn: c.name })));
      const x = pick(pool, 1, seeded(today * 13 + 5))[0]; if (!x) return;
      const [q, a] = x.it; const id = bmReg("gk", q, a);
      $("dz-concept").innerHTML = `<div class="fc"><span class="k">${esc(x.cn)}</span><p class="fq">${esc(q.replace(/\*\*/g, ""))}</p>${a ? `<p class="fa">${esc(a)}</p>` : ""}<div class="fbtn">${star(id)}<span class="c">☆ दाबून उजळणीत जोडा</span></div></div>`;
    }).catch(() => { $("dz-concept").innerHTML = `<p class="sub">संकल्पना लोड झाली नाही.</p>`; });
  })();

  /* ---------- 2. वैयक्तिक अभ्यास आराखडा ---------- */
  get("data/exams.json").then((ex) => {
    const E = ex.exams.filter((e) => !["mhtcet", "neet", "jee"].includes(e.id));
    $("yj-exam").innerHTML = `<option value="">परीक्षा निवडा</option>` + E.map((e) => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("");
    let P = LS.get("vd-plan", null) || {};
    if (P.exam) $("yj-exam").value = P.exam; if (P.date) $("yj-date").value = P.date; $("yj-hrs").value = String(P.hrs || 4);
    const linkFor = (t) => /चालू/.test(t) ? ["dainik", "दैनंदिन घडामोडी"] : /गणित|अंकगणित|तर्क|बुद्धिमत्ता|मराठी|इंग्रजी|English|व्याकरण|Data/.test(t) ? ["sarav", "सराव चाचणी"] : /इतिहास|भूगोल|संविधान|राज्यघटना|राज्यव्यवस्था|नागरिक|अर्थ|विज्ञान|सामान्य/.test(t) ? ["gk", "सामान्य ज्ञान"] : ["abhyaskram", "अभ्यासक्रम"];
    const subj = (t) => t.split(":")[0].trim();
    function tasksFor(e, dn, examDn) {
      const T = e.topics, n = T.length, i = dn - P.start, left = examDn - dn, hrs = +P.hrs || 4;
      const L = [["dose", "⏱ रोजचा 10 मिनिटांचा डोस (घडामोडी, 5 प्रश्न, संकल्पना)"]];
      if (fromDayN(dn).getDay() === 0) L.push(["prashnapatrika", "🔁 आठवड्याची उजळणी: या आठवड्यातील सर्व विषय + मागील प्रश्नपत्रिकांचा एक संच"]);
      else {
        const rev = left <= 30, h1 = hrs >= 4 ? Math.round(hrs / 2) : hrs;
        const t1 = T[((i % n) + n) % n]; const [l1] = linkFor(t1);
        L.push([rev ? "prashnapatrika" : l1, `${rev ? "उजळणी" : "मुख्य विषय"}: ${t1} (सुमारे ${num.format(h1)} तास)`]);
        if (hrs >= 4) { const t2 = T[(((i + Math.ceil(n / 2)) % n) + n) % n]; const [l2] = linkFor(t2); L.push([rev ? "prashnapatrika" : l2, `${rev ? "उजळणी" : "दुसरा विषय"}: ${t2} (सुमारे ${num.format(hrs - h1)} तास)`]); }
      }
      L.push(["sarav", "📝 सराव चाचणी सोडवा"]); L.push(["ujalni", "🔁 ‘आज उजळणीसाठी’ आलेले मुद्दे पूर्ण करा"]);
      return L;
    }
    function draw() {
      const e = E.find((x) => x.id === P.exam), ed = d(P.date);
      if (!e || !ed) { $("yj-out").innerHTML = `<p class="sub">परीक्षा व परीक्षेची तारीख निवडल्यावर तुमचा आराखडा इथे दिसेल.</p>`; return; }
      const today = dayN(), examDn = dayN(ed), left = examDn - today;
      if (left < 0) { $("yj-out").innerHTML = `<p class="callout">ही तारीख उलटून गेली आहे. पुढच्या परीक्षेची तारीख निवडा.</p>`; return; }
      if (P.start == null || P.start > today) { P.start = today; LS.set("vd-plan", P); }
      const D = P.done || {};
      let tot = 0, ok = 0; for (let x = P.start; x <= today; x++) { const n = tasksFor(e, x, examDn).length; tot += n; ok += Math.min((D[x] || []).length, n); }
      const pct = tot ? Math.round((ok / tot) * 100) : 0;
      const tt = tasksFor(e, today, examDn), dn = D[today] || [];
      const wk = []; for (let x = today + 1; x <= Math.min(today + 6, examDn); x++) wk.push(`<div><b>${esc(fmt.format(fromDayN(x)))}</b>${tasksFor(e, x, examDn).slice(1, -2).map((t) => esc(t[1])).join("<br>")}</div>`);
      $("yj-out").innerHTML = `<p class="callout"><b>${esc(e.name)}</b>: परीक्षेला <b>${num.format(left)}</b> दिवस बाकी${left <= 30 ? " · आता उजळणी व सराव टप्पा" : ""}. आतापर्यंतची प्रगती: <b>${num.format(pct)}%</b></p><div class="pbar"><i style="width:${pct}%"></i></div>
        <h3 class="htitle">आजचे काम (${esc(fmt.format(new Date()))})</h3>
        <ul class="plan">${tt.map(([h, t], k) => `<li class="${dn.includes(k) ? "done" : ""}"><label><input type="checkbox" data-yk="${k}" ${dn.includes(k) ? "checked" : ""}><span>${esc(t)}<a href="#${h}">उघडा →</a></span></label></li>`).join("")}</ul>
        ${wk.length ? `<h3 class="htitle">पुढील ${num.format(wk.length)} दिवस</h3><div class="wk">${wk.join("")}</div>` : ""}
        <p class="note">विषयांचा क्रम ‘अभ्यासक्रम’ विभागातील त्या परीक्षेच्या विषयांवरून ठरतो. दर रविवारी आठवड्याची उजळणी आणि शेवटच्या 30 दिवसांत फक्त उजळणी व सराव.</p>`;
    }
    $("yj-out").addEventListener("change", (ev) => {
      const c = ev.target.closest("[data-yk]"); if (!c) return; const t = dayN(), k = +c.dataset.yk;
      P.done = P.done || {}; const a = new Set(P.done[t] || []); if (c.checked) a.add(k); else a.delete(k); P.done[t] = [...a];
      Object.keys(P.done).forEach((x) => { if (+x < t - 120) delete P.done[x]; });
      LS.set("vd-plan", P); draw();
    });
    const upd = () => { const ex0 = P.exam; P.exam = $("yj-exam").value; P.date = $("yj-date").value; P.hrs = +$("yj-hrs").value; if (ex0 && ex0 !== P.exam) { P.start = dayN(); P.done = {}; } LS.set("vd-plan", P); draw(); };
    ["yj-exam", "yj-date", "yj-hrs"].forEach((id) => $(id).addEventListener("change", upd));
    draw();
  }).catch(() => { $("yj-out").innerHTML = `<p class="sub">माहिती लोड झाली नाही.</p>`; });

  /* ---------- 5. PYQ विश्लेषण ---------- */
  Promise.all([get("data/bharti_ol.json"), get("data/rajya_ol.json"), get("data/vishay_pyq.json").catch(() => ({ categories: [] }))]).then(([bo, ro, vg]) => {
    const SUB = [
      ["पोलीस प्रशासन व कायदा", /पोलीस|आयुक्तालय|परिक्षेत्र|पोलीस ठाण|कारागृह|SRPF|राखीव पोलीस|कायदा|गुन्हा|न्यायालय|होमगार्ड/],
      ["राज्यघटना व स्थानिक प्रशासन", /मतदारसंघ|लोकसभ|सभापती|विधानसभा|विधान परिषद|ग्रामपंचायत|पंचायत समिती|जिल्हा परिषद|महानगरपालिका|नगरपालिका|नगर परिषद|संविधान|घटना|कलम|जिल्हाधिकारी|तहसील|प्रशासकीय विभाग|महसूल/],
      ["इतिहास व समाजसुधारक", /इतिहास|स्थापना|शतक|राजा|सम्राट|मराठा|शिवाजी|छत्रपती|पेशवे|ब्रिटिश|इंग्रज|स्वातंत्र्य|चळवळ|सत्याग्रह|समाजसुधारक|लढाई|युद्ध|किल्ला|किल्ले|लेणी|राजधानी|संस्थान|सुधारक|क्रांतिकारक|हुतात्मा|निजाम|मुघल|उठाव|अधिवेशन|प्राचीन|इ\.स\.|काँग्रेस|बंड/],
      ["भूगोल व पर्यावरण", /नदी|धरण|पर्वत|घाट|शिखर|अभयारण्य|राष्ट्रीय उद्यान|व्याघ्र|तलाव|सरोवर|जंगल|वनक्षेत्र|वने|खनिज|हवामान|पाऊस|पर्जन्य|सीमा|क्षेत्रफळ|तालुके|तालुका|समुद्र|बेट|खाडी|पठार|डोंगर|जलविद्युत|मृदा|माती|नद्या|संगम|टेकडी|टेकड्या|खडक|लोकसंख्या|जनगणना|घनता|उगम/],
      ["अर्थव्यवस्था, उद्योग व वाहतूक", /उद्योग|कारखाना|औद्योगिक|MIDC|बँक|उत्पादन|साखर|कापूस|वस्त्र|बंदर|रेल्वे|विमानतळ|महामार्ग|पीक|शेती|कृषी|फळबाग|द्राक्ष|संत्री|हळद|बाजारपेठ|प्रकल्प|पूल|सीलिंक|ट्रेन|मेट्रो/],
      ["विज्ञान, संशोधन व ऊर्जा", /विज्ञान|संशोधन|प्रयोगशाळा|शरीर|ग्रंथी|विद्युत|औष्णिक|अणु|ऊर्जा|वीज|उपग्रह|जीवनसत्त्व|रोग/],
      ["संस्कृती, संत, साहित्य व व्यक्ती", /संत|मंदिर|यात्रा|जत्रा|देवस्थान|तीर्थ|साहित्य|कवी|लेखक|पुरस्कार|जन्म|जन्मगाव|उत्सव|लोककला|नृत्य|संगीत|गायक|कादंबरी|समाधी|पंढरपूर|दर्गा|ज्योतिर्लिंग|शक्तिपीठ|गणपती|संमेलन|शाहीर|चित्रनगरी|नाट्य|चित्रपट/],
      ["क्रीडा व चालू घडामोडी", /खेळाडू|क्रीडा|स्पर्धा|ऑलिम्पिक|क्रिकेट|कुस्ती|कबड्डी|हॉकी|202[3-6]|नुकतेच|अलीकडे/]
    ];
    const OTHER = "इतर सामान्य माहिती";
    const cls = (t) => { let best = OTHER, bs = 0; SUB.forEach(([n, re]) => { const m = t.match(new RegExp(re.source, "g")); const s = m ? m.length : 0; if (s > bs) { bs = s; best = n; } }); return best; };
    const rows = bo.items.map((x) => ({ g: "bo", t: x.t, e: x.e })).concat(ro.items.map((x) => ({ g: "ro", t: x.t, e: x.e })))
      .concat(vg.categories.flatMap((c) => c.items.map(([t, a]) => ({ g: "vg", t, e: (a || "").replace(/^परीक्षा:\s*/, ""), s: c.name }))));
    rows.forEach((r) => { if (!r.s) r.s = cls(r.t.replace(/^[^:]{2,30}:\s*/, "")); });
    let grp = "all", sel = "";
    function draw() {
      const R = rows.filter((r) => grp === "all" || r.g === grp), cnt = {};
      R.forEach((r) => { cnt[r.s] = (cnt[r.s] || 0) + 1; });
      const L = Object.entries(cnt).sort((a, b) => b[1] - a[1]), max = L.length ? L[0][1] : 1;
      const ranked = L.filter(([n]) => n !== OTHER);
      $("pa-top").innerHTML = `एकूण <b>${num.format(R.length)}</b> प्रश्नांचे विश्लेषण. अभ्यासाचा प्राधान्यक्रम: ` + ranked.slice(0, 3).map(([n], i) => `<b>${num.format(i + 1)}. ${esc(n)}</b>`).join(", ") + ".";
      $("pa-bars").innerHTML = L.map(([n, c]) => `<button type="button" class="bar" data-sub="${esc(n)}" aria-pressed="${n === sel}" title="${esc(n)}: ${num.format(c)} प्रश्न (${num.format(Math.round((c / R.length) * 100))}%)"><span class="bl">${esc(n)}</span><span class="bt"><i style="width:${(c / max) * 100}%"></i></span><b>${num.format(c)} · ${num.format(Math.round((c / R.length) * 100))}%</b></button>`).join("");
      const S = sel ? R.filter((r) => r.s === sel) : [];
      $("pa-lh").textContent = sel ? `${sel}: ${num.format(S.length)} प्रश्न` : "विषयावर टिचकी मारून त्याचे प्रश्न पाहा";
      $("pa-list").innerHTML = S.slice(0, 40).map((r, i) => `<li><b>${num.format(i + 1)}.</b><span>${esc(r.t)}${r.e ? `<span class="c">${esc(r.e)}</span>` : ""}</span></li>`).join("") + (S.length > 40 ? `<li><span>आणखी ${num.format(S.length - 40)} प्रश्न ‘मागील प्रश्नपत्रिका’ विभागात पाहा. <a href="#prashnapatrika">उघडा →</a></span></li>` : "");
    }
    chipTabs("pa-tabs", "pa", (id) => { grp = id; sel = ""; draw(); });
    $("pa-bars").addEventListener("click", (e) => { const b = e.target.closest("[data-sub]"); if (!b) return; sel = sel === b.dataset.sub ? "" : b.dataset.sub; draw(); });
    draw();
  }).catch(() => { $("pa-bars").innerHTML = `<p class="sub">माहिती लोड झाली नाही.</p>`; });

  /* ---------- 10. माझ्यासाठी नोकऱ्या ---------- */
  Promise.all([get("data/portal.json"), get("data/districts.json").catch(() => ({ districts: [] }))]).then(([p, dd]) => {
    $("mj-dist").insertAdjacentHTML("beforeend", dd.districts.map((x, i) => `<option value="${i}">${esc(x.mr)}</option>`).join(""));
    const pr = LS.get("vd-prof", {}); if (pr.edu) $("mj-edu").value = pr.edu; if (pr.age) $("mj-age").value = pr.age; if (pr.dist != null) $("mj-dist").value = pr.dist;
    const LV = { "10th": 1, "12th": 2, graduate: 3 };
    let shown = [];
    function draw() {
      const edu = +$("mj-edu").value, age = +$("mj-age").value || 0, di = $("mj-dist").value, dist = di !== "" && dd.districts[+di] ? dd.districts[+di].mr : "";
      LS.set("vd-prof", { edu: $("mj-edu").value, age: $("mj-age").value, dist: di });
      shown = p.jobs.map((j) => ({ j, s: status(j) })).filter(({ j, s }) => {
        if (s.cls === "closed") return false;
        if ((LV[j.level] || 1) > edu) return false;
        const m = String(j.age || "").match(/(\d+)\s*ते\s*(\d+)\s*वर्षे/);
        if (age && m && (age < +m[1] || age > +m[2])) return false;
        if (window.__mjElig && !window.__mjElig(j).ok) return false;
        const rg = j.region || "";
        if (dist && !/अखिल भारत|महाराष्ट्र|राज्य/.test(rg) && !rg.includes(dist)) return false;
        return true;
      }).sort((a, b) => a.s.rank - b.s.rank || (a.s.n ?? 999) - (b.s.n ?? 999));
      $("mj-count").textContent = shown.length === 1 ? "तुमच्यासाठी १ भरती जाहिरात सापडली." : shown.length ? `तुमच्यासाठी ${num.format(shown.length)} भरती जाहिराती सापडल्या.` : "सध्या पोर्टलवरील सुरू असलेल्या भरतींपैकी तुमच्या माहितीशी जुळणारी भरती सापडली नाही. ‘नवीन भरती’ विभाग नियमित पाहत राहा.";
      $("mj-out").innerHTML = shown.map(({ j, s }, i) => {
        const last = d(j.last), m = String(j.age || "").match(/(\d+)\s*ते\s*(\d+)\s*वर्षे/);
        return `<div class="hcard job2"><span class="k">${esc(j.org)} · ${esc(j.region || "")}</span><h4>${esc(j.post)}</h4><p>${j.posts ? "जागा: <b>" + num.format(j.posts) + "</b> · " : ""}पात्रता: ${esc(j.qual)}</p><p>शेवटची तारीख: <b>${last ? fmt.format(last) : esc(j.lastText || "जाहीर व्हायची")}</b> <span class="badge ${s.cls}">${s.text}</span></p><span class="why">${m ? "वयोमर्यादा: " + esc(j.age) : "वयोमर्यादा: अधिकृत जाहिरातीत तपासा"}${window.__mjElig && window.__mjElig(j).txt && m ? "<br>✅ " + esc(window.__mjElig(j).txt) : ""}</span><div class="share" style="margin-top:6px">${last ? `<button class="btn" type="button" data-mjics="${i}">📅 शेवटच्या तारखेची आठवण</button>` : ""}${jobBtns(j, 1)}</div></div>`;
      }).join("") || `<p class="sub">सध्या तुमच्या माहितीनुसार अर्ज सुरू असलेली भरती पोर्टलवर नाही. <a href="#bharti">सर्व भरती पाहा →</a></p>`;
      $("mj-dlink").innerHTML = dist ? `<a href="#jilha" data-mjd="${esc(di)}">${esc(dist)} जिल्ह्यातील भरतीच्या बातम्या व रोजगार मेळावे पाहा →</a>` : "";
    }
    ["mj-edu", "mj-age", "mj-dist"].forEach((id) => $(id).addEventListener(id === "mj-age" ? "input" : "change", draw));
    $("mj-out").addEventListener("click", (e) => { const b = e.target.closest("[data-mjics]"); if (!b) return; const j = shown[+b.dataset.mjics].j; saveFile("bharti-" + j.last + ".ics", icsFor(j), "text/calendar"); });
    $("mj-dlink").addEventListener("click", (e) => { const a = e.target.closest("[data-mjd]"); if (!a) return; setTimeout(() => { const s = $("dist"); if (s) { s.value = a.dataset.mjd; s.dispatchEvent(new Event("change")); } }, 60); });
    draw();
  }).catch(() => { $("mj-out").innerHTML = `<p class="sub">माहिती लोड झाली नाही.</p>`; });

  /* ---------- 1. AI शंका-समाधान ---------- */
  (function shanka() {
    let S = null, busy = false;
    $("sk-ex").innerHTML = ["रेपो दर म्हणजे काय?", "कोयना धरण कोणत्या नदीवर आहे?", "भारतीय संविधानातील मूलभूत कर्तव्ये कोणती?", "पोलीस आयुक्तालय व परिक्षेत्र यात फरक काय?"].map((q) => `<button class="chip" type="button" data-skx="${esc(q)}">${esc(q)}</button>`).join("");
    $("sk-ex").addEventListener("click", (e) => { const b = e.target.closest("[data-skx]"); if (b) $("sk-q").value = b.dataset.skx; });
    cap("sample").then((s) => { S = s; if (s) document.body.classList.add("ai"); else { $("sk-na").hidden = false; $("sk-form").hidden = true; } });
    const STOP = new Set(["काय", "आहे", "आहेत", "कोणत्या", "कोणता", "कोणती", "कोणते", "कोण", "म्हणजे", "किती", "कधी", "कुठे", "कसे", "कशी", "या", "व", "आणि", "की", "का", "मध्ये", "हे", "ही", "तो", "ती", "ते", "यात", "फरक", "सांगा", "माहिती", "द्या", "एक", "झाली", "झाले", "होते", "होती"]);
    const stem = (w) => w.replace(/(ाच्या|ाचे|ाची|ाचा|ाला|ाने|ामध्ये|च्या|चे|ची|चा|ला|ने|मध्ये|ात|त)$/, "");
    async function context(q) {
      if (!SEARCHLOAD) return [];
      const data = await SEARCHLOAD();
      const ws = [...new Set(SEARCHN(q).replace(/[?.,!:;()"'“”‘’।-]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w)).map(stem).filter((w) => w.length > 1))];
      if (!ws.length) return [];
      const need = ws.length >= 3 ? 2 : 1, hits = [];
      data.forEach((s) => s.rows.forEach(([t, n]) => { let sc = 0; ws.forEach((w) => { if (n.includes(w)) sc++; }); if (sc >= need) hits.push({ t, sc, src: s.n }); }));
      hits.sort((a, b) => b.sc - a.sc || a.t.length - b.t.length);
      const seen = new Set(); return hits.filter((h) => !seen.has(h.t) && seen.add(h.t)).slice(0, 12);
    }
    $("sk-form").addEventListener("submit", async (e) => {
      e.preventDefault(); const q = $("sk-q").value.trim(); if (!q || busy || !S) return;
      busy = true; $("sk-go").disabled = true; const out = $("sk-out"); out.hidden = false;
      out.innerHTML = `<p class="ans" id="sk-ans">संदर्भ शोधत आहे…</p>`;
      try {
        const ctx = await context(q);
        const prompt = `तुम्ही महाराष्ट्रातील स्पर्धा परीक्षा (MPSC, पोलीस भरती, तलाठी, सरळसेवा) देणाऱ्या विद्यार्थ्यांचे मार्गदर्शक शिक्षक आहात. विद्यार्थ्याच्या प्रश्नाचे उत्तर सोप्या, शुद्ध मराठीत आणि परीक्षाभिमुख पद्धतीने द्या.
नियम:
- खाली दिलेले पोर्टलमधील संदर्भ मुद्दे आधी वापरा. संदर्भाबाहेरील माहिती फक्त पूर्ण खात्री असेल तरच द्या.
- खात्री नसेल किंवा माहिती परस्परविरोधी असेल तर अंदाज करू नका; "याबाबत खात्रीशीर माहिती नाही; अधिकृत स्रोत तपासा" असे स्पष्ट लिहा.
- राजकीय मतप्रदर्शन किंवा पक्ष/नेत्यांविषयी मत देऊ नका. प्रश्न अभ्यासाशी संबंधित नसेल तर नम्रपणे अभ्यासाचा प्रश्न विचारायला सांगा.
- जास्त आकडेवारी टाळा; परीक्षेसाठी महत्त्वाचे मुद्देच द्या.
- उत्तर 120 ते 220 शब्दांत द्या. शेवटी "लक्षात ठेवा:" या ओळीखाली परीक्षेसाठी 2-3 छोटे वन-लायनर द्या.
- Markdown चिन्हे (*, #) वापरू नका; साधा मजकूर लिहा.

पोर्टलमधील संदर्भ:
${ctx.length ? ctx.map((h, i) => `${i + 1}. ${h.t}`).join("\n") : "(संबंधित संदर्भ सापडले नाहीत)"}

विद्यार्थ्याचा प्रश्न: ${q}`;
        $("sk-ans").textContent = "उत्तर तयार होत आहे…";
        const r = await S(prompt, { modelTier: "default", onText: ({ text }) => { if (text) $("sk-ans").textContent = text; } });
        $("sk-ans").textContent = (r && r.text) || $("sk-ans").textContent;
        out.insertAdjacentHTML("beforeend", `<span class="c">AI उत्तर: परीक्षेपूर्वी अधिकृत स्रोतातून तपासा.</span>` + (ctx.length ? `<details style="margin-top:8px"><summary class="sub" style="cursor:pointer">वापरलेले पोर्टलमधील संदर्भ (${num.format(ctx.length)})</summary><ol class="gk">${ctx.map((h, i) => `<li><b>${num.format(i + 1)}.</b><span>${esc(h.t)}<span class="c">${esc(h.src)}</span></span></li>`).join("")}</ol></details>` : ""));
      } catch (err) {
        const c = err && err.code;
        $("sk-ans").textContent = c === "not_granted" ? "AI सुविधेला परवानगी दिलेली नाही." : c === "rate_limited" ? "खूप प्रश्न एकदम विचारले गेले. थोड्या वेळाने पुन्हा प्रयत्न करा." : "उत्तर मिळाले नाही. थोड्या वेळाने पुन्हा प्रयत्न करा.";
        if (c === "not_granted") { document.body.classList.remove("ai"); }
      } finally { busy = false; $("sk-go").disabled = false; }
    });
  })();
  /* ---------- शिवमित्र: अभ्यास सोबती (AI शिवाय; पोर्टलमधील माहिती, सूत्रे व नियमांवर आधारित) ---------- */
  (function shivmitra() {
    if (!$("shivmitra")) return;
    const F = new Intl.NumberFormat("mr-IN", { maximumFractionDigits: 2 });
    const f = (n) => F.format(Math.round(n * 100) / 100);
    const toL = (s) => String(s ?? "").replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c));
    const nums = (s) => (toL(s).replace(/(\d),(\d)/g, "$1$2").match(/\d+(?:\.\d+)?/g) || []).map(Number);
    const tm = (s) => { const [h, m] = String(s || "0:0").split(":").map(Number); return (h || 0) * 60 + (m || 0); };
    const hm = (x) => { x = ((x % 1440) + 1440) % 1440; const h = Math.floor(x / 60), m = x % 60, ap = h < 12 ? "सकाळी" : h < 16 ? "दुपारी" : h < 20 ? "सायंकाळी" : "रात्री"; return `${ap} ${num.format(((h + 11) % 12) + 1)}:${String(m).padStart(2, "0").replace(/\d/g, (c) => "०१२३४५६७८९"[c])}`; };

    /* --- टॅब --- */
    const TABS = ["q", "ganit", "career", "vel", "chuk"];
    const tab = (t) => {
      if (!TABS.includes(t)) t = "q";
      document.querySelectorAll("#sm-tabs [data-smt]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.smt === t)));
      document.querySelectorAll("#shivmitra .sm-pane").forEach((p) => { p.hidden = p.dataset.smp !== t; });
      if (t === "chuk") drawChuk(); if (t === "vel") velInit(); if (t === "career") carInit();
    };
    $("sm-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-smt]"); if (b) { tab(b.dataset.smt); history.replaceState(null, "", "#shivmitra/" + b.dataset.smt); } });
    const onHash = () => {
      if (location.hash === "#shanka") { location.replace("#shivmitra"); return; }
      const h = location.hash.slice(1).split("/"), fab = $("sm-fab");
      if (fab) fab.classList.toggle("here", h[0] === "shivmitra");
      if (h[0] !== "shivmitra") return;
      tab(h[1] || "q");
      if (h[1] === "chuk" && h[2]) setTimeout(() => { const d = document.querySelector(`#sm-kout [data-kid="${CSS.escape(h[2])}"]`); if (d) { d.open = true; d.scrollIntoView({ block: "center" }); } }, 80);
    };
    window.addEventListener("hashchange", onHash);
    document.body.insertAdjacentHTML("beforeend", `<a id="sm-fab" href="#shivmitra" title="शिवमित्रला विचारा"><span aria-hidden="true"><i class="sm-lg" aria-hidden="true"></i></span><span class="fb-t"> शिवमित्र</span></a>`);

    /* --- आवाज: बोलून प्रश्न (ब्राउझरमधील मोफत सुविधा) व उत्तर ऐका --- */
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null;
    if (SR) { document.querySelectorAll("#shivmitra [data-mic]").forEach((b) => { b.hidden = false; }); $("sm-vnote").hidden = false; }
    document.addEventListener("click", (e) => {
      const b = e.target.closest("#shivmitra [data-mic]"); if (!b || !SR) return;
      if (rec) { rec.stop(); return; }
      const box = $(b.dataset.mic); rec = new SR(); rec.lang = "mr-IN"; rec.interimResults = true; rec.maxAlternatives = 1;
      b.classList.add("on"); const before = box.value;
      rec.onresult = (ev) => { let t = ""; for (const r of ev.results) t += r[0].transcript; box.value = (before ? before + " " : "") + t; if (ev.results[ev.results.length - 1].isFinal && b.dataset.mic === "sm-q") setTimeout(() => $("sm-form").requestSubmit(), 300); };
      rec.onerror = (ev) => { if (ev.error === "not-allowed") alertBot("🎤 मायक्रोफोनला परवानगी मिळाली नाही. ब्राउझरच्या सेटिंगमध्ये या साईटला मायक्रोफोन वापरू द्या."); };
      rec.onend = () => { b.classList.remove("on"); rec = null; };
      try { rec.start(); } catch (err) { b.classList.remove("on"); rec = null; }
    });
    const voice = () => { const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || []; return vs.find((v) => /^mr/i.test(v.lang)) || vs.find((v) => /^hi/i.test(v.lang)) || null; };
    const speak = (t) => { if (!window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); const v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "mr-IN"; speechSynthesis.speak(u); };
    if (window.speechSynthesis) speechSynthesis.getVoices();

    /* --- Cloudflare Workers AI (मोफत दैनिक कोटा). उपलब्ध नसल्यास/कोटा संपल्यास null; मग पोर्टलमधील माहितीवरून उत्तर --- */
    let AIOFF = !/^https?:$/.test(location.protocol) || /claude|claudeusercontent/.test(location.hostname);
    let AILEFT = null, AIWHY = "";
    async function ai(mode, q, ctx) {
      if (AIOFF) return null;
      const h = { "content-type": "application/json" }; try { const u = JSON.parse(localStorage.getItem("vd-g-user") || "null"); if (u && u.token) h.authorization = "Bearer " + u.token; } catch (e) {}
      try {
        const r = await fetch("/api/ai", { method: "POST", headers: h, body: JSON.stringify({ mode, q, ctx: ctx || [] }), cache: "no-store" });
        if (r.status === 404 || r.status === 503 || r.status === 405) { AIOFF = true; return null; }
        const j = await r.json().catch(() => ({}));
        if (!j.ok) { AIWHY = j.why === "user" ? (j.login && VG.loginOn ? `आजचे ${num.format(j.lim)} AI प्रश्न संपले. Google ने लॉगिन केल्यास रोज जास्त प्रश्न विचारता येतात.` : `आजचे ${num.format(j.lim)} AI प्रश्न संपले; उद्या पुन्हा विचारा.`) : j.why === "all" ? "आजचा AI चा मोफत कोटा संपला; उद्या पुन्हा उपलब्ध होईल." : ""; return null; }
        AILEFT = j.left; AIWHY = ""; return j.text;
      } catch (e) { return null; }
    }
    const aiHTML = (t) => `<div class="sm-ai">${esc(t).replace(/\n{2,}/g, "<br><br>").replace(/\n/g, "<br>")}</div><p class="sm-src"><i class="sm-lg" aria-hidden="true"></i> AI उत्तर: चूक असू शकते; परीक्षेपूर्वी अधिकृत स्रोत तपासा.${AILEFT != null ? ` आज उरलेले AI प्रश्न: ${num.format(Math.max(0, AILEFT))}` : ""}</p>`;
    const aiNote = () => AIWHY ? `<p class="sm-src">ℹ️ ${esc(AIWHY)}</p>` : "";
    const looksMath = (q) => /\d/.test(toL(q)) && /गणित|सोडव|किती|टक्के|%|व्याज|नफा|तोटा|सरासरी|वेग|किमी|दिवस|गुणोत्तर|भाग|बेरीज|वजाबाकी|गुणाकार|भागाकार|वर्ग|घन|मूळ|क्षेत्रफळ|परिमिती|घनफळ|=|\+|×|÷/.test(toL(q));

    /* --- माहितीचा संग्रह: GK, चालू घडामोडी, पोलीस नोट्स + पोर्टलवरील सर्व नोट्स (भूगोल, इतिहास, राज्यघटना...) --- */
    const SECNAME = (id) => { const a = document.querySelector(`#nav a[href="#${id}"]`); return a ? a.textContent.replace(/नवीन$/, "").replace(/^[^\u0900-\u097FA-Za-z0-9]+/, "").trim() : "शिवदिशा"; };
    let IDX = null;
    const N = (s) => (window.BIL ? BIL.N(s) : String(s || "").toLowerCase());
    const index = () => IDX || (IDX = (async () => {
      const rows = [];
      if (SEARCHLOAD) (await SEARCHLOAD()).forEach((s) => s.rows.forEach(([t, n]) => rows.push({ t, n, src: s.n, h: s.h, k: "ol" })));
      try { await get("data/ex/core.json"); await EXR; } catch (e) {}
      for (const ex of document.querySelectorAll("main > section .extras")) {
        const sec = ex.closest("main > section"); if (!sec || sec.id === "shivmitra") continue;
        let head = "";
        await LZ.walk([ex], "h2, h3, h4, h5, summary, li, p, td:first-child", (el) => {
          if (el.tagName === "SUMMARY") return;
          if (/^H/.test(el.tagName)) { head = el.textContent.replace(/\s+/g, " ").trim(); return; }
          if (el.querySelector("li, p")) return;
          const tr = el.tagName === "TD" ? el.parentElement : null;
          const t = (tr ? [...tr.children].map((c) => c.textContent.trim()).join(" – ") : el.textContent).replace(/\s+/g, " ").trim();
          if (t.length < 12 || t.length > 700) return;
          rows.push({ t, n: N(t + " " + head), src: SECNAME(sec.id) + (head ? " → " + head.slice(0, 60) : ""), h: sec.id, k: "nt" });
        });
      }
      const seen = new Set(); return rows.filter((r) => !seen.has(r.t) && seen.add(r.t));
    })());
    const STOP = new Set(["काय", "आहे", "आहेत", "होता", "होते", "होती", "कोणत्या", "कोणता", "कोणती", "कोणते", "कोण", "कोणी", "कोणाला", "कोणाच्या", "म्हणजे", "किती", "कधी", "कुठे", "कोठे", "कसे", "कशी", "कसा", "का", "या", "ह्या", "व", "आणि", "की", "मध्ये", "हे", "ही", "हा", "तो", "ती", "ते", "यात", "सांगा", "माहिती", "द्या", "एक", "झाली", "झाले", "झाला", "करा", "विषयी", "बद्दल", "संदर्भात", "मला", "आम्हाला", "please", "what", "is", "the", "of", "who", "which", "a", "an", "in", "मी", "तू", "तुम्ही", "आहेस", "नाही", "पाहिजे", "असते", "असतो", "असतात", "दिले", "दिली", "दिला", "जाते", "जातो", "जातात", "प्रश्न", "उत्तर"]);
    const stem = (w) => w.length > 3 ? w.replace(/(वरील|वर|कडे|पासून|साठी)$/, "").replace(/(ांच्या|ाच्या|ाचे|ाची|ाचा|ाला|ाने|ामध्ये|ांना|ांनी|च्या|चे|ची|चा|ला|ने|नी|मध्ये|ात|ांत|त)$/, "") : w;
    const keywords = (q) => {
      const raw = N(q).replace(/[?.,!:;()"'“”‘’।\-–]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));
      const P = window.BIL ? BIL.parse(raw.join(" ")) : { words: raw.map((w) => ({ w, alts: [w] })) };
      return P.words.map((p) => [...new Set([stem(p.w), ...p.alts.map((a) => (/[ऀ-ॿ]/.test(a) ? stem(a) : a))])].filter((a) => a.length > 1)).filter((a) => a.length);
    };
    async function search(q, lim = 8) {
      const ks = keywords(q); if (!ks.length) return [];
      const rows = await index();
      const df = ks.map((alts) => { let c = 0; for (const r of rows) if (alts.some((a) => r.n.includes(a))) c++; return c; });
      const idf = df.map((c) => Math.log(1 + rows.length / (1 + c)));
      const tot = idf.reduce((a, b) => a + b, 0), need = ks.length >= 3 ? 0.55 : ks.length === 2 ? 0.99 : 0.5;
      const hits = [];
      for (const r of rows) {
        let s = 0, m = 0; ks.forEach((alts, i) => { if (alts.some((a) => r.n.includes(a))) { s += idf[i]; m++; } });
        if (!m || s / tot < need) continue;
        hits.push({ r, s: s / tot + (r.k === "ol" ? 0.05 : 0) - Math.min(r.t.length, 600) / 6000 });
      }
      hits.sort((a, b) => b.s - a.s);
      return hits.slice(0, lim).map((x) => x.r);
    }

    /* --- गणित: सूत्रांवर आधारित, टप्प्याटप्प्याने --- */
    const box = (title, steps, ans, tip) => ({ title, steps, ans, tip });
    const fx = (s) => `<span class="sm-f">${s}</span>`;
    const G = {
      pct: { n: "टक्केवारी: संख्येचे काही टक्के", fl: [["a", "संख्या", "उदा. 500"], ["b", "टक्के", "उदा. 18"]], s: ({ a, b }) => box(`${f(a)} चे ${f(b)}% किती?`, [`सूत्र: ${fx("संख्येचे x% = संख्या × x ÷ 100")}`, `= ${f(a)} × ${f(b)} ÷ 100`, `= ${f(a * b)} ÷ 100`, `= ${f(a * b / 100)}`], `उत्तर: ${f(a * b / 100)}`, `युक्ती: 10% काढायला एक शून्य कमी करा (${f(a)} चे 10% = ${f(a / 10)}), 1% साठी दोन शून्ये कमी करा (${f(a / 100)}).`) },
      what: { n: "टक्केवारी: एक संख्या दुसरीच्या किती टक्के", fl: [["a", "भाग (पहिली संख्या)", "उदा. 45"], ["b", "एकूण (दुसरी संख्या)", "उदा. 180"]], s: ({ a, b }) => box(`${f(a)} हे ${f(b)} च्या किती टक्के?`, [`सूत्र: ${fx("टक्के = (भाग ÷ एकूण) × 100")}`, `= (${f(a)} ÷ ${f(b)}) × 100`, `= ${f(a / b)} × 100`], `उत्तर: ${f(a / b * 100)}%`) },
      chg: { n: "टक्के वाढ / घट", fl: [["a", "जुनी किंमत / संख्या", "उदा. 400"], ["b", "नवीन किंमत / संख्या", "उदा. 500"]], s: ({ a, b }) => { const d = b - a, w = d >= 0 ? "वाढ" : "घट"; return box(`${f(a)} वरून ${f(b)}: किती टक्के ${w}?`, [`${w} = ${f(Math.max(a, b))} − ${f(Math.min(a, b))} = ${f(Math.abs(d))}`, `सूत्र: ${fx(`टक्के ${w} = (${w} ÷ जुनी किंमत) × 100`)}`, `= (${f(Math.abs(d))} ÷ ${f(a)}) × 100`], `उत्तर: ${f(Math.abs(d) / a * 100)}% ${w}`, "लक्षात ठेवा: टक्के वाढ/घट नेहमी जुन्या किमतीवर मोजतात."); } },
      pl: { n: "नफा-तोटा", fl: [["a", "खरेदी किंमत (₹)", "उदा. 800"], ["b", "विक्री किंमत (₹)", "उदा. 1000"]], s: ({ a, b }) => { const d = b - a, w = d >= 0 ? "नफा" : "तोटा"; return box(`खरेदी ₹${f(a)}, विक्री ₹${f(b)}`, [`विक्री किंमत ${d >= 0 ? "जास्त" : "कमी"} आहे, म्हणून ${w}.`, `${w} = ${f(Math.max(a, b))} − ${f(Math.min(a, b))} = ₹${f(Math.abs(d))}`, `सूत्र: ${fx(`${w}% = (${w} ÷ खरेदी किंमत) × 100`)}`, `= (${f(Math.abs(d))} ÷ ${f(a)}) × 100`], `उत्तर: ₹${f(Math.abs(d))} ${w}, म्हणजे ${f(Math.abs(d) / a * 100)}% ${w}`, "लक्षात ठेवा: नफा-तोट्याचे टक्के खरेदी किमतीवर काढतात."); } },
      sp: { n: "नफ्याच्या टक्क्यावरून विक्री किंमत", fl: [["a", "खरेदी किंमत (₹)", "उदा. 1200"], ["b", "नफा % (तोटा असल्यास − लिहा)", "उदा. 15"]], s: ({ a, b }) => box(`खरेदी ₹${f(a)} वर ${f(Math.abs(b))}% ${b >= 0 ? "नफा" : "तोटा"}`, [`सूत्र: ${fx("विक्री किंमत = खरेदी किंमत × (100 ± नफा/तोटा %) ÷ 100")}`, `= ${f(a)} × (100 ${b >= 0 ? "+" : "−"} ${f(Math.abs(b))}) ÷ 100`, `= ${f(a)} × ${f(100 + b)} ÷ 100`, `= ${f(a * (100 + b))} ÷ 100`], `उत्तर: विक्री किंमत ₹${f(a * (100 + b) / 100)}`) },
      disc: { n: "सवलत (Discount)", fl: [["a", "छापील किंमत (₹)", "उदा. 2500"], ["b", "सवलत %", "उदा. 20"]], s: ({ a, b }) => box(`छापील किंमत ₹${f(a)} वर ${f(b)}% सवलत`, [`सवलत = ${f(a)} × ${f(b)} ÷ 100 = ₹${f(a * b / 100)}`, `सूत्र: ${fx("विक्री किंमत = छापील किंमत − सवलत")}`, `= ${f(a)} − ${f(a * b / 100)}`], `उत्तर: ₹${f(a - a * b / 100)} ला मिळेल (सवलत ₹${f(a * b / 100)})`, "लक्षात ठेवा: सवलत नेहमी छापील किमतीवर असते, खरेदी किमतीवर नाही.") },
      si: { n: "सरळव्याज", fl: [["p", "मुद्दल (₹)", "उदा. 5000"], ["r", "व्याजदर (% दर वर्षी)", "उदा. 8"], ["t", "मुदत (वर्षे)", "उदा. 3"]], s: ({ p, r, t }) => { const i = p * r * t / 100; return box(`₹${f(p)} वर ${f(r)}% दराने ${f(t)} वर्षांचे सरळव्याज`, [`सूत्र: ${fx("सरळव्याज = (मुद्दल × दर × मुदत) ÷ 100")}`, `= (${f(p)} × ${f(r)} × ${f(t)}) ÷ 100`, `= ${f(p * r * t)} ÷ 100 = ₹${f(i)}`, `रास = मुद्दल + व्याज = ${f(p)} + ${f(i)} = ₹${f(p + i)}`], `उत्तर: व्याज ₹${f(i)}, रास ₹${f(p + i)}`, `दर वर्षी व्याज सारखेच: ₹${f(p * r / 100)}.`); } },
      ci: { n: "चक्रवाढ व्याज (वार्षिक)", fl: [["p", "मुद्दल (₹)", "उदा. 10000"], ["r", "व्याजदर (% दर वर्षी)", "उदा. 10"], ["t", "मुदत (वर्षे, 1 ते 10)", "उदा. 2"]], s: ({ p, r, t }) => {
        t = Math.max(1, Math.min(10, Math.round(t))); const st = [`सूत्र: ${fx("रास = मुद्दल × (1 + दर/100)^मुदत")}`]; let a = p;
        for (let y = 1; y <= t; y++) { const i = a * r / 100; st.push(`वर्ष ${num.format(y)}: व्याज = ${f(a)} × ${f(r)} ÷ 100 = ₹${f(i)}; रास = ${f(a)} + ${f(i)} = ₹${f(a + i)}`); a += i; }
        return box(`₹${f(p)} वर ${f(r)}% दराने ${num.format(t)} वर्षांचे चक्रवाढ व्याज`, st, `उत्तर: रास ₹${f(a)}, चक्रवाढ व्याज ₹${f(a - p)}`, `तुलना: याच रकमेवर सरळव्याज ₹${f(p * r * t / 100)} झाले असते; फरक ₹${f(a - p - p * r * t / 100)}.`); } },
      avg: { n: "सरासरी", fl: [["l", "संख्या (स्वल्पविराम किंवा जागा देऊन)", "उदा. 12, 15, 18, 21, 24", 1]], s: ({ l }) => { const s = l.reduce((x, y) => x + y, 0); return box(`${l.map(f).join(", ")} यांची सरासरी`, [`सूत्र: ${fx("सरासरी = सर्व संख्यांची बेरीज ÷ संख्यांची संख्या")}`, `बेरीज = ${l.map(f).join(" + ")} = ${f(s)}`, `संख्या एकूण ${num.format(l.length)} आहेत.`, `सरासरी = ${f(s)} ÷ ${num.format(l.length)}`], `उत्तर: ${f(s / l.length)}`, "युक्ती: समान अंतराच्या संख्यांची सरासरी = (पहिली + शेवटची) ÷ 2."); } },
      ratio: { n: "गुणोत्तराने वाटणी", fl: [["a", "एकूण रक्कम", "उदा. 3600"], ["l", "गुणोत्तर (उदा. 2:3:4)", "उदा. 2:3:4", 1]], s: ({ a, l }) => { const s = l.reduce((x, y) => x + y, 0); return box(`₹${f(a)} ची ${l.map(f).join(" : ")} प्रमाणात वाटणी`, [`गुणोत्तराची बेरीज = ${l.map(f).join(" + ")} = ${f(s)}`, `एक भाग = ${f(a)} ÷ ${f(s)} = ${f(a / s)}`, ...l.map((x, i) => `${num.format(i + 1)} रा हिस्सा = ${f(x)} × ${f(a / s)} = ${f(x * a / s)}`)], `उत्तर: ${l.map((x) => "₹" + f(x * a / s)).join(", ")}`); } },
      speed: { n: "वेग, वेळ, अंतर", fl: [["d", "अंतर (किमी, माहीत नसल्यास रिकामे)", "उदा. 240"], ["v", "वेग (किमी/तास, माहीत नसल्यास रिकामे)", "उदा. 60"], ["t", "वेळ (तास, माहीत नसल्यास रिकामे)", ""]], opt: 1, s: ({ d, v, t }) => {
        const tip = "रूपांतर: किमी/तास → मी/से साठी × 5/18; मी/से → किमी/तास साठी × 18/5.";
        if (d == null && v != null && t != null) return box(`वेग ${f(v)} किमी/तास, वेळ ${f(t)} तास: अंतर?`, [`सूत्र: ${fx("अंतर = वेग × वेळ")}`, `= ${f(v)} × ${f(t)}`], `उत्तर: ${f(v * t)} किमी`, tip);
        if (v == null && d != null && t != null) return box(`${f(d)} किमी अंतर ${f(t)} तासांत: वेग?`, [`सूत्र: ${fx("वेग = अंतर ÷ वेळ")}`, `= ${f(d)} ÷ ${f(t)}`], `उत्तर: ${f(d / t)} किमी/तास (= ${f(d / t * 5 / 18)} मी/से)`, tip);
        if (t == null && d != null && v != null) { const h = d / v, hh = Math.floor(h), mm = Math.round((h - hh) * 60); return box(`${f(d)} किमी, वेग ${f(v)} किमी/तास: वेळ?`, [`सूत्र: ${fx("वेळ = अंतर ÷ वेग")}`, `= ${f(d)} ÷ ${f(v)} = ${f(h)} तास`, mm ? `${f(h - hh)} तास = ${f(h - hh)} × 60 = ${num.format(mm)} मिनिटे` : "पूर्ण तास."], `उत्तर: ${num.format(hh)} तास${mm ? " " + num.format(mm) + " मिनिटे" : ""}`, tip); }
        return null; } },
      work: { n: "काम व वेळ (दोघे मिळून)", fl: [["a", "पहिला एकटा काम किती दिवसांत करतो", "उदा. 12"], ["b", "दुसरा एकटा किती दिवसांत करतो", "उदा. 18"]], s: ({ a, b }) => box(`एक जण ${f(a)} दिवसांत, दुसरा ${f(b)} दिवसांत: दोघे मिळून?`, [`पहिल्याचे 1 दिवसाचे काम = 1/${f(a)}; दुसऱ्याचे = 1/${f(b)}`, `दोघांचे 1 दिवसाचे काम = 1/${f(a)} + 1/${f(b)} = (${f(b)} + ${f(a)}) ÷ (${f(a)} × ${f(b)}) = ${f(a + b)}/${f(a * b)}`, `सूत्र: ${fx("एकत्र दिवस = (a × b) ÷ (a + b)")}`, `= ${f(a * b)} ÷ ${f(a + b)}`], `उत्तर: ${f(a * b / (a + b))} दिवस`, "युक्ती: एकूण काम = लसावि(a, b) एकके मानल्यास गणित पटकन सुटते.") },
      lcm: { n: "लसावि व मसावि", fl: [["l", "पूर्णांक संख्या (2 किंवा अधिक)", "उदा. 12, 18, 30", 1]], s: ({ l }) => {
        l = l.map((x) => Math.round(Math.abs(x))).filter((x) => x > 0 && x < 1e9); if (l.length < 2) return null;
        const fac = (n) => { const m = new Map(); for (let p = 2; p * p <= n; p++) while (n % p === 0) { m.set(p, (m.get(p) || 0) + 1); n /= p; } if (n > 1) m.set(n, (m.get(n) || 0) + 1); return m; };
        const fs = l.map(fac), ps = [...new Set(fs.flatMap((m) => [...m.keys()]))].sort((a, b) => a - b);
        const show = (m) => [...m].map(([p, e]) => e > 1 ? `${f(p)}^${num.format(e)}` : f(p)).join(" × ") || "1";
        let h = 1, c = 1; const hp = [], cp = [];
        ps.forEach((p) => { const mn = Math.min(...fs.map((m) => m.get(p) || 0)), mx = Math.max(...fs.map((m) => m.get(p) || 0)); if (mn) { h *= p ** mn; hp.push(mn > 1 ? `${f(p)}^${num.format(mn)}` : f(p)); } c *= p ** mx; cp.push(mx > 1 ? `${f(p)}^${num.format(mx)}` : f(p)); });
        return box(`${l.map(f).join(", ")} यांचा लसावि व मसावि`, [...l.map((x, i) => `${f(x)} = ${show(fs[i])}`), `मसावि = सर्वांत सामाईक मूळ अवयव, सर्वांत कमी घात = ${hp.join(" × ") || "1"} = ${f(h)}`, `लसावि = सर्व मूळ अवयव, सर्वांत जास्त घात = ${cp.join(" × ")} = ${f(c)}`, ...(l.length === 2 ? [`तपासणी: लसावि × मसावि = ${f(c)} × ${f(h)} = ${f(c * h)} = ${f(l[0])} × ${f(l[1])} ✔`] : [])], `उत्तर: लसावि ${f(c)}, मसावि ${f(h)}`); } },
      expr: { n: "थेट गणित (BODMAS / कंस)", fl: [["e", "राशी", "उदा. (18 + 6) × 5 − 40 ÷ 8", 2]], s: ({ e }) => exprSolve(e) }
    };
    /* BODMAS: राशीचे टप्प्याटप्प्याने सरलीकरण */
    function exprSolve(src) {
      const s = toL(src).replace(/[×xX*]/g, "*").replace(/[÷/]/g, "/").replace(/[−–]/g, "-").replace(/[=?]/g, "").replace(/\s+/g, "").replace(/(\d),(\d)/g, "$1$2");
      if (!/^[\d.+\-*/()^%]+$/.test(s) || !/\d/.test(s) || !/[+\-*/^]/.test(s.replace(/^-/, ""))) return null;
      let i = 0; const peek = () => s[i];
      const prim = () => { if (peek() === "(") { i++; const e = add(); if (peek() !== ")") throw 0; i++; return { p: 1, e }; } if (peek() === "-") { i++; const x = prim(); return x.v != null ? { v: -x.v } : { o: "neg", a: x }; } const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; let v = { v: +m[0] }; if (peek() === "%") { i++; v = { o: "/", a: v, b: { v: 100 } }; } return v; };
      const pow = () => { const a = prim(); if (peek() === "^") { i++; return { o: "^", a, b: pow() }; } return a; };
      const mul = () => { let a = pow(); while (peek() === "*" || peek() === "/") { const o = s[i++]; a = { o, a, b: pow() }; } return a; };
      const add = () => { let a = mul(); while (peek() === "+" || peek() === "-") { const o = s[i++]; a = { o, a, b: mul() }; } return a; };
      let T; try { T = add(); if (i !== s.length) return null; } catch (e) { return null; }
      const SYM = { "+": "+", "-": "−", "*": "×", "/": "÷", "^": "^" };
      const pr = (n) => n.v != null ? (n.v < 0 ? `(${f(n.v)})` : f(n.v)) : n.p ? `(${pr(n.e)})` : n.o === "neg" ? `−${pr(n.a)}` : `${pr(n.a)} ${SYM[n.o]} ${pr(n.b)}`;
      const calc = (o, a, b) => o === "+" ? a + b : o === "-" ? a - b : o === "*" ? a * b : o === "/" ? a / b : a ** b;
      const val = (n) => n.v != null ? n.v : n.p ? val(n.e) : n.o === "neg" ? -val(n.a) : calc(n.o, val(n.a), val(n.b));
      const step = (n) => { /* सर्वांत डावीकडील, सर्वांत आतील एकच क्रिया */
        if (n.v != null) return [n, false];
        if (n.p) { if (n.e.v != null) return [n.e, true]; const [e, c] = step(n.e); return [{ p: 1, e }, c]; }
        if (n.o === "neg") { if (n.a.v != null) return [{ v: -n.a.v }, true]; const [a, c] = step(n.a); return [{ o: "neg", a }, c]; }
        if (n.a.v != null && n.b.v != null) { if (n.o === "/" && n.b.v === 0) throw 1; return [{ v: calc(n.o, n.a.v, n.b.v) }, true]; }
        if (n.a.v == null) { const [a, c] = step(n.a); if (c) return [{ o: n.o, a, b: n.b }, true]; }
        const [b, c] = step(n.b); return [{ o: n.o, a: n.a, b }, c];
      };
      const st = [`क्रम (BODMAS): ${fx("कंस → घात → भागाकार/गुणाकार (डावीकडून) → बेरीज/वजाबाकी (डावीकडून)")}`, `= ${pr(T)}`];
      try { let k = 0; while (T.v == null && k++ < 60) { const [n, c] = step(T); if (!c) break; T = n; if (T.v == null) st.push(`= ${pr(T)}`); } } catch (e) { return box(`${src}`, st, "उत्तर: शून्याने भागाकार करता येत नाही.", ""); }
      if (T.v == null) return null;
      return box(`${pr(add2(src))}`, st, `उत्तर: ${f(T.v)}`);
      function add2() { i = 0; return add(); }
    }
    const solveHTML = (r) => r ? `<div class="sm-steps"><h3>📝 ${r.title}</h3><ol>${r.steps.map((x) => `<li>${x}</li>`).join("")}</ol><p class="sm-ans">✅ ${r.ans}</p>${r.tip ? `<p class="sm-tip">💡 ${r.tip}</p>` : ""}</div>` : "";
    /* मोकळ्या मजकुरातून गणित ओळखणे */
    function mathFromText(q) {
      const t = toL(q).replace(/(\d),(\d)/g, "$1$2"), n = nums(t), has = (re) => re.test(t);
      let m;
      if (n.length && /^[\s\d.+\-−–*×xX/÷()^%=?]+$/.test(t) && n.length >= 2) return exprSolve(t);
      if ((m = /(\d+(?:\.\d+)?)\s*(?:चे|च्या|ची|चा|of)\s*(\d+(?:\.\d+)?)\s*(?:%|टक्के|percent)/i.exec(t))) return G.pct.s({ a: +m[1], b: +m[2] });
      if ((m = /(\d+(?:\.\d+)?)\s*(?:%|टक्के)\s*(?:of)?\s*(\d+(?:\.\d+)?)/i.exec(t)) && !has(/व्याज|नफा|तोटा|सवलत|वाढ|घट/)) return G.pct.s({ a: +m[2], b: +m[1] });
      if ((m = /(\d+(?:\.\d+)?)\s*(?:हे|ही|हा)?\s*(\d+(?:\.\d+)?)\s*(?:च्या|चे|ची)\s*किती\s*टक्के/.exec(t))) return G.what.s({ a: +m[1], b: +m[2] });
      const tag = (re) => { const x = new RegExp("(\\d+(?:\\.\\d+)?)\\s*(?:" + re + ")").exec(t); return x ? +x[1] : null; };
      if (has(/व्याज|interest/i) && n.length >= 3) {
        const r = tag("%|टक्के|टक्क्यांनी|टक्का") ?? n[1], y = tag("वर्ष|वर्षां|वर्षे|years?") ?? n[2], p = n.find((x) => x !== r && x !== y) ?? n[0];
        return (has(/चक्रवाढ|compound/i) ? G.ci : G.si).s({ p, r, t: y });
      }
      if (has(/सवलत|discount/i) && n.length >= 2) { const d = tag("%|टक्के") ?? n[1]; return G.disc.s({ a: n.find((x) => x !== d) ?? n[0], b: d }); }
      const pt = tag("%|टक्के|टक्क्यांनी");
      if (pt != null && n.length === 2 && has(/वाढ|घट|कमी|जास्त/) && has(/मूळ|आधी|पूर्वी|सुरुवातीची/)) { const y = n.find((x) => x !== pt) ?? n[1], up = !has(/घट|कमी/); const o = y * 100 / (100 + (up ? pt : -pt));
        return box(`${f(pt)}% ${up ? "वाढ" : "घट"} झाल्यावर ${f(y)}: मूळ किंमत?`, [`मूळ किंमत 100 मानली तर नवीन किंमत = 100 ${up ? "+" : "−"} ${f(pt)} = ${f(100 + (up ? pt : -pt))}`, `सूत्र: ${fx(`मूळ = नवीन × 100 ÷ (100 ${up ? "+" : "−"} टक्के)`)}`, `= ${f(y)} × 100 ÷ ${f(100 + (up ? pt : -pt))}`], `उत्तर: मूळ किंमत ${f(o)}`, "सावध: नवीन किमतीतून थेट टक्के वजा/बेरीज करू नका; टक्के मूळ किमतीवर असतात."); }
      if (has(/नफा|तोटा|विकल|विक्री|खरेदी/) && n.length === 2 && pt == null) return G.pl.s({ a: n[0], b: n[1] });
      if (has(/वाढ|घट/) && pt == null && n.length === 2) return G.chg.s({ a: n[0], b: n[1] });
      if (has(/सरासरी|average/i) && n.length >= 2) return G.avg.s({ l: n });
      if (has(/लसावि|मसावि|lcm|hcf|gcd/i) && n.length >= 2) return G.lcm.s({ l: n });
      if (has(/दिवसांत|दिवसात/) && has(/मिळून|एकत्र|दोघे/) && n.length >= 2) return G.work.s({ a: n[0], b: n[1] });
      return null;
    }
    $("sm-gfree").addEventListener("submit", async (e) => {
      e.preventDefault(); const q = $("sm-gq").value.trim(); if (!q) return;
      const r = mathFromText(q); if (r) { $("sm-gout").innerHTML = solveHTML(r); return; }
      $("sm-gout").innerHTML = `<p class="sub"><i class="sm-lg" aria-hidden="true"></i> सोडवत आहे…</p>`;
      const t = await ai("math", q);
      $("sm-gout").innerHTML = t ? `<div class="sm-steps"><h3>📝 ${esc(q)}</h3>${aiHTML(t)}</div>` : `<p class="callout">${AIWHY ? esc(AIWHY) + " " : ""}हे गणित आपोआप ओळखता आले नाही. खालून गणिताचा प्रकार निवडून संख्या भरा.</p>`;
    });
    $("sm-gt").innerHTML = Object.entries(G).map(([k, g]) => `<option value="${k}">${esc(g.n)}</option>`).join("");
    const gForm = () => { const g = G[$("sm-gt").value]; $("sm-gf").innerHTML = g.fl.map(([k, l, ph, ty]) => `<label${ty === 2 ? ' style="grid-column:1/-1"' : ""}>${esc(l)}<input data-gk="${k}" ${ty ? 'type="text"' : 'type="text" inputmode="decimal"'} placeholder="${esc(ph)}"></label>`).join(""); $("sm-gout").innerHTML = ""; };
    $("sm-gt").addEventListener("change", gForm); gForm();
    $("sm-gsolve").addEventListener("click", () => {
      const g = G[$("sm-gt").value], v = {}; let bad = false;
      g.fl.forEach(([k, l, ph, ty]) => { const raw = document.querySelector(`#sm-gf [data-gk="${k}"]`).value.trim();
        if (ty === 2) { v[k] = raw; if (!raw) bad = true; return; }
        if (ty === 1) { v[k] = nums(raw); if (v[k].length < (k === "l" && g === G.ratio ? 2 : 2)) bad = true; return; }
        const x = raw === "" ? null : parseFloat(toL(raw).replace(/[−–]/g, "-").replace(/,/g, "")); if (x == null || isNaN(x)) { if (!g.opt) bad = true; v[k] = null; } else v[k] = x; });
      if (g.opt && Object.values(v).filter((x) => x != null).length !== 2) bad = true;
      if (!bad && !g.opt && Object.values(v).some((x) => typeof x === "number" && x === 0) && ["what", "chg", "pl", "work"].includes($("sm-gt").value)) bad = true;
      const r = bad ? null : g.s(v);
      $("sm-gout").innerHTML = r ? solveHTML(r) : `<p class="callout">${g.opt ? "तीनपैकी कोणत्याही दोन किमती भरा; तिसरी रिकामी ठेवा." : "सर्व रकाने योग्य संख्यांनी भरा (शून्य नको)."}</p>`;
    });

    /* --- प्रश्नोत्तर (चॅट) --- */
    const chat = $("sm-chat"), HIST = [];
    const scrollEnd = () => { const last = chat.lastElementChild; if (last) last.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
    const addMsg = (who, html) => { chat.insertAdjacentHTML("beforeend", who === "me" ? `<div class="sm-msg me">${html}</div>` : `<div class="sm-msg bot"><span class="sm-who"><i class="sm-lg" aria-hidden="true"></i> शिवमित्र</span>${html}</div>`); scrollEnd(); return chat.lastElementChild; };
    function alertBot(t) { addMsg("bot", `<p class="sm-main">${esc(t)}</p>`); }
    const go = (h, t) => `<a class="btn" href="#${h}">${t}</a>`;
    const sayBtn = (t) => window.speechSynthesis ? `<button class="btn" type="button" data-say="${esc(t.slice(0, 600))}">🔊 ऐका</button>` : "";
    chat.addEventListener("click", (e) => { const b = e.target.closest("[data-say]"); if (b) speak(b.dataset.say); const m = e.target.closest("[data-smq]"); if (m) { $("sm-q").value = m.dataset.smq; $("sm-form").requestSubmit(); } });
    const EX = ["कोयना धरण कोणत्या नदीवर आहे?", "रेपो दर म्हणजे काय?", "मूलभूत कर्तव्ये कोणत्या कलमात आहेत?", "1200 चे 15 टक्के किती?", "(36 + 14) × 4 − 80 ÷ 5", "मी 12 वी पास आहे, कोणत्या नोकऱ्या?", "माझे अभ्यासाचे वेळापत्रक बनव"];
    $("sm-ex").innerHTML = EX.map((q) => `<button class="chip" type="button" data-smx="${esc(q)}">${esc(q)}</button>`).join("");
    $("sm-ex").addEventListener("click", (e) => { const b = e.target.closest("[data-smx]"); if (b) { $("sm-q").value = b.dataset.smx; $("sm-form").requestSubmit(); } });
    $("sm-q").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("sm-form").requestSubmit(); } });
    addMsg("bot", `<p class="sm-main">नमस्कार! मी शिवमित्र. अभ्यासातील कोणताही प्रश्न मराठीत विचारा${SR ? " किंवा 🎤 दाबून बोला" : ""}. गणित टाकल्यास टप्प्याटप्प्याने सोडवून दाखवतो.</p>`);
    let busy = false;
    $("sm-form").addEventListener("submit", async (e) => {
      e.preventDefault(); const q = $("sm-q").value.trim(); if (!q || busy) return;
      busy = true; $("sm-q").value = ""; addMsg("me", esc(q)); HIST.push(q);
      const wait = addMsg("bot", `<p class="sm-main">शोधत आहे…</p>`);
      try { wait.innerHTML = `<span class="sm-who"><i class="sm-lg" aria-hidden="true"></i> शिवमित्र</span>` + await answer(q); }
      catch (err) { wait.innerHTML = `<span class="sm-who"><i class="sm-lg" aria-hidden="true"></i> शिवमित्र</span><p class="sm-main">माहिती लोड झाली नाही. इंटरनेट तपासून पुन्हा विचारा.</p>`; }
      busy = false; scrollEnd();
    });
    async function answer(q) {
      const nq = N(q);
      if (/^(नमस्कार|नमस्ते|हाय|hi|hello|हॅलो|राम राम|जय महाराष्ट्र|जय शिवराय)[\s!.]*$/i.test(nq)) return `<p class="sm-main">नमस्कार! 🙏 आज कोणत्या विषयाचा अभ्यास करायचा? प्रश्न विचारा, गणित टाका किंवा खालचे पर्याय पाहा.</p><div class="sm-act">${go("shivmitra/vel", "🗓️ वेळापत्रक")}${go("shivmitra/career", "🧭 करिअर")}${go("shivmitra/chuk", "❌ माझ्या चुका")}</div>`;
      if (/धन्यवाद|thank/i.test(nq) && nq.length < 30) return `<p class="sm-main">आपले स्वागत! अभ्यास चालू ठेवा, यश नक्की मिळेल. 💪</p>`;
      if (/(तू|तुम्ही)\s*कोण|शिवमित्र\s*(म्हणजे|कोण)/.test(nq)) return `<p class="sm-main">मी शिवमित्र, शिवदिशा पोर्टलवरील तुमचा अभ्यास सोबती. पोर्टलमधील सामान्य ज्ञान, चालू घडामोडी आणि नोट्समधून उत्तर शोधतो, गणित टप्प्याटप्प्याने सोडवतो, करिअर पर्याय व वेळापत्रक तयार करतो.</p>`;
      const mr = mathFromText(q);
      if (mr) return solveHTML(mr) + `<div class="sm-act">${go("shivmitra/ganit", "➗ आणखी गणित")}</div>`;
      if (looksMath(q)) { const t = await ai("math", q); if (t) return aiHTML(t) + `<div class="sm-act">${sayBtn(t)}${go("shivmitra/ganit", "➗ आणखी गणित")}</div>`; }
      if (/वेळापत्रक|टाइम ?टेबल|time ?table|अभ्यास\s*(कसा|किती)\s*कर/i.test(nq)) return `<p class="sm-main">तुमच्या परीक्षेनुसार, रोजच्या वेळेनुसार आणि कमकुवत विषयांनुसार तासवार वेळापत्रक बनवूया.</p><div class="sm-act">${go("shivmitra/vel", "🗓️ माझे वेळापत्रक बनवा")}</div>`;
      if (/करिअर|career|कोणत्या\s*(नोकर|नोकऱ)|नोकरी\s*कोणती|पुढे\s*काय|कोणता\s*कोर्स|पात्र\s*आहे|पात्रता/i.test(nq)) {
        const e = /पदवी|ग्रॅज्युएट|graduate|बी\.?\s?ए|बी\.?\s?कॉम|बी\.?\s?एस/i.test(nq) ? "grad" : /12|बारावी/.test(toL(nq)) ? "12a" : /10|दहावी/.test(toL(nq)) ? "10" : /iti|आयटीआय|डिप्लोमा|पदविका/i.test(nq) ? "iti" : "";
        if (e) { $("sm-cedu").value = e; }
        return `<p class="sm-main">तुमचे शिक्षण, वय, प्रवर्ग व आवड यानुसार पात्र सरकारी नोकऱ्या, प्रवेश परीक्षा व कौशल्य अभ्यासक्रम दाखवतो.</p><div class="sm-act">${go("shivmitra/career", "🧭 करिअर मार्गदर्शन उघडा")}${go("majhyanokrya", "सध्या सुरू असलेल्या भरती")}</div>`;
      }
      if (/चुकले|चुकलेले|चूक|wrong/i.test(nq) && nq.length < 60) return `<p class="sm-main">सराव चाचण्यांमध्ये चुकलेल्या प्रश्नांचे बरोबर उत्तर व संबंधित नोट्स इथे पाहा.</p><div class="sm-act">${go("shivmitra/chuk", "❌ चुकांचे स्पष्टीकरण")}</div>`;
      const hits = await search(q, 8);
      const at = await ai("q", q, hits.slice(0, 8).map((h) => h.t));
      if (at) return aiHTML(at) + (hits.length ? `<details style="margin-top:6px"><summary class="sm-src" style="cursor:pointer">पोर्टलमधील संबंधित मुद्दे (${num.format(Math.min(6, hits.length))})</summary><ol>${hits.slice(0, 6).map((h) => `<li>${esc(h.t)} <a class="sm-src" href="#${esc(h.h)}">(${esc(h.src.split(" → ")[0])})</a></li>`).join("")}</ol></details>` : "") + `<div class="sm-act">${sayBtn(at)}${hits.length ? go(hits[0].h, "📖 संबंधित विषय वाचा") : ""}</div>`;
      if (!hits.length) return aiNote() + `<p class="sm-main">माफ करा, या प्रश्नाचे उत्तर पोर्टलमधील माहितीत सापडले नाही. प्रश्न छोटा करून मुख्य शब्द वापरा (उदा. “कोयना धरण नदी”).</p><div class="sm-act">${go("abhipray", "💬 प्रश्न आम्हाला पाठवा")}</div>`;
      const b = hits[0], more = hits.slice(1, 6);
      const plain = b.t.replace(/\s+–\s+/, " : ");
      return aiNote() + `<p class="sm-main">${esc(plain)}</p><p class="sm-src">स्रोत: <a href="#${esc(b.h)}">${esc(b.src)}</a></p>
        ${more.length ? `<p class="sm-src" style="margin-top:8px"><b>संबंधित मुद्दे:</b></p><ol>${more.map((h) => `<li>${esc(h.t)} <a class="sm-src" href="#${esc(h.h)}">(${esc(h.src.split(" → ")[0])})</a></li>`).join("")}</ol>` : ""}
        <div class="sm-act">${sayBtn(plain)}${go(b.h, "📖 संपूर्ण विषय वाचा")}</div>`;
    }

    /* --- करिअर मार्गदर्शन --- */
    let GUIDE = null, carReady = false;
    const LV = { 10: 1, "12a": 2, "12c": 2, "12s": 2, iti: 2, grad: 3, tech: 3, pg: 3 };
    const STATE = /MPSC|महाराष्ट्र|तलाठी|जिल्हा परिषद|महावितरण|वन विभाग|आरोग्य विभाग|भूमी अभिलेख|पोलीस शिपाई|उत्पादन शुल्क/;
    const ageNow = (dob) => { if (!dob) return null; const d = new Date(dob + "T12:00:00"), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n.getMonth() < d.getMonth() || (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())) a--; return a; };
    const reqLv = (q) => { const L = []; if (/(^|[^0-9])(7|8|10) वी/.test(q)) L.push(1); if (/12 वी/.test(q)) L.push(2); if (/(?<!(अभियांत्रिकी|कृषी) )पदवी/.test(q) && !/^(अभियांत्रिकी|कृषी)/.test(q)) L.push(3); return L.length ? Math.min(...L) : 9; };
    function carInit() {
      if (carReady) return; carReady = true;
      const pr = LS.get("vd-prof", {}), my = LS.get("vd-sm-car", {});
      if (my.edu) $("sm-cedu").value = my.edu; else if (pr.edu) $("sm-cedu").value = { 1: "10", 2: "12a", 3: "grad" }[pr.edu] || "10";
      if (pr.dob) $("sm-cdob").value = pr.dob; if (pr.cat) $("sm-ccat").value = pr.cat; if (pr.pwd) $("sm-cpwd").checked = true;
      get("data/guide.json").then((g) => {
        GUIDE = g; const sel = new Set(my.int || []);
        $("sm-cint").innerHTML = (g.interests || []).map((x, i) => `<button class="chip" type="button" data-ci="${i}" aria-pressed="${sel.has(i)}">${esc(x[0])}: ${esc(x[1])}</button>`).join("");
        if (my.edu) carDraw();
      }).catch(() => { $("sm-cout").innerHTML = `<p class="sub">माहिती लोड झाली नाही.</p>`; });
    }
    $("sm-cint").addEventListener("click", (e) => { const b = e.target.closest("[data-ci]"); if (b) b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); });
    $("sm-cgo").addEventListener("click", () => { if (GUIDE) carDraw(); });
    function carDraw() {
      const g = GUIDE, edu = $("sm-cedu").value, lv = LV[edu], tech = edu === "iti" || edu === "tech", dob = $("sm-cdob").value, cat = $("sm-ccat").value, pwd = $("sm-cpwd").checked;
      const ints = [...document.querySelectorAll("#sm-cint [data-ci][aria-pressed=true]")].map((b) => +b.dataset.ci);
      LS.set("vd-sm-car", { edu, int: ints });
      const pr = LS.get("vd-prof", {}); pr.edu = String(Math.min(3, lv)); if (dob) pr.dob = dob; pr.cat = cat; pr.pwd = pwd; const age = ageNow(dob); if (age != null) pr.age = String(age); LS.set("vd-prof", pr);
      const rows = [...g.govtByQual["10th"], ...g.govtByQual.graduate, ...g.govtByQual.technical].map((r) => ({ r, need: reqLv(r[1]) }))
        .filter(({ need }) => need <= lv || (need === 9 && tech));
      const status = (r) => {
        const m = /(\d+(?:\.\d+)?)\s*-\s*(\d+)/.exec(r[2]); if (!m || age == null) return [age == null ? "जन्मतारीख भरा" : "जाहिरात पाहा", "sm-mid", 1];
        const mn = +m[1], mx = +m[2], st = STATE.test(r[0]);
        const rel = (cat === "scst" ? 5 : cat === "obc" ? (st ? 5 : 3) : 0) + (pwd ? (st ? 7 : 10) : 0);
        if (age < mn) return [`वय अजून ${num.format(Math.ceil(mn - age))} वर्षे कमी (किमान ${f(mn)})`, "sm-mid", 1];
        if (age <= mx) return ["✅ वयानुसार पात्र", "sm-ok", 0];
        if (age <= mx + rel) return [`✅ प्रवर्ग/दिव्यांग सवलतीने पात्र (अंदाजे +${num.format(rel)} वर्षे)`, "sm-ok", 0];
        return [`❌ वय जास्त (कमाल ${f(mx)}${rel ? " + " + num.format(rel) + " सवलत" : ""})`, "sm-no", 2];
      };
      const R = rows.map((x) => ({ ...x, s: status(x.r) })).sort((a, b) => a.s[2] - b.s[2]);
      const ok = R.filter((x) => x.s[2] === 0).length;
      const ent = edu === "10" ? [] : edu.startsWith("12") || edu === "iti" ? (g.entrance["12th"] || []).filter((r) => edu === "12s" || !/विज्ञान|PCM|PCB/.test(r[1])) : edu === "pg" ? g.entrance.pg || [] : g.entrance.graduate || [];
      const sk = (g.skills || []).filter((r) => { const n = reqLv(r[2]); return n <= lv || /साक्षर|ITI/.test(r[2]); }).slice(0, 10);
      const iv = ints.map((i) => g.interests[i]).filter(Boolean);
      const intRe = iv.length ? new RegExp(iv.flatMap((x) => x[2].split(/,\s*/)).map((w) => w.trim().split(" ")[0]).filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")) : null;
      const em = intRe ? (g.emerging || []).filter((r) => intRe.test(r.join(" "))) : (g.emerging || []).slice(0, 4);
      const steps = [
        ok ? `<a href="#lakshya">🎯 वरील पात्र परीक्षांपैकी एक लक्ष्य निवडा</a> आणि <a href="#shivmitra/vel">🗓️ त्यानुसार वेळापत्रक बनवा</a>.` : `<a href="#lakshya">🎯 तुमचे लक्ष्य निवडा</a>.`,
        `<a href="#majhyanokrya">🧮 सध्या अर्ज सुरू असलेल्या भरतीत तुमची पात्रता तपासा</a>.`,
        edu === "10" ? `11 वीची शाखा निवडताना आवड व गुण दोन्ही पाहा; <a href="#career">🧭 करिअर निवड</a> विभाग वाचा.` : `<a href="#shishyavrutti">🎓 शिष्यवृत्ती व इंटर्नशिप</a> तपासा; अर्जाच्या तारखा चुकवू नका.`,
        `कौशल्य वाढवा: <a href="#kaushalya">🛠️ कौशल्य व नोकरी</a>, <a href="#prashikshan">🏫 मोफत प्रशिक्षण</a>.`
      ];
      $("sm-cout").innerHTML = `<p class="callout">${age != null ? `तुमचे वय: <b>${num.format(age)}</b> वर्षे · ` : ""}शिक्षणानुसार <b>${num.format(R.length)}</b> सरकारी भरती प्रकार, त्यांपैकी <b>${num.format(ok)}</b> साठी आज वयानुसार पात्र.</p>
        <h3 class="htitle">🏛️ सरकारी नोकरीचे पर्याय</h3>
        <div class="tablebox"><table class="dtable"><thead><tr><th>भरती</th><th>शिक्षण</th><th>वयोमर्यादा</th><th>तुमची स्थिती</th><th>साधारण कालावधी</th></tr></thead><tbody>
        ${R.map(({ r, s }) => `<tr><td><a href="${esc(r[4])}" target="_blank" rel="noopener">${esc(r[0])}</a></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td class="${s[1]}">${esc(s[0])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>
        <p class="note">वयोमर्यादा व सवलत अंदाजे आहे; प्रत्येक जाहिरातीत वय मोजण्याची तारीख व नियम वेगळे असू शकतात. अर्जापूर्वी अधिकृत जाहिरात पाहा.</p>
        ${ent.length ? `<h3 class="htitle">🎓 पुढच्या शिक्षणासाठी प्रवेश परीक्षा</h3><div class="tablebox"><table class="dtable"><thead><tr><th>परीक्षा</th><th>पात्रता</th><th>कशासाठी</th><th>कालावधी</th></tr></thead><tbody>${ent.map((r) => `<tr><td><a href="${esc(r[4])}" target="_blank" rel="noopener">${esc(r[0])}</a></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>` : ""}
        ${edu === "10" || edu.startsWith("12") ? `<h3 class="htitle">🎖️ संरक्षण दलातील संधी</h3><ul class="bullets">${(g.defence || []).map((r) => `<li><b>${esc(r[0])}:</b> ${esc(r[1])}</li>`).join("")}</ul>` : ""}
        ${iv.length ? `<h3 class="htitle">💡 तुमच्या आवडीनुसार क्षेत्रे</h3><ul class="bullets">${iv.map((x) => `<li><b>${esc(x[0])}</b> (${esc(x[1])}): ${esc(x[2])}</li>`).join("")}</ul>` : `<p class="sub">आवड निवडल्यास त्यानुसार क्षेत्रे सुचवली जातील.</p>`}
        ${em.length ? `<h3 class="htitle">🚀 वाढणारी नवी क्षेत्रे</h3><div class="tablebox"><table class="dtable"><thead><tr><th>क्षेत्र</th><th>काय शिकावे</th><th>नोकरीच्या संधी</th></tr></thead><tbody>${em.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></div>` : ""}
        ${sk.length ? `<h3 class="htitle">🛠️ लवकर रोजगार देणारे कौशल्य अभ्यासक्रम</h3><div class="tablebox"><table class="dtable"><thead><tr><th>कौशल्य</th><th>कालावधी</th><th>संधी</th></tr></thead><tbody>${sk.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div>` : ""}
        <div id="sm-cai"><p><button class="btn primary" type="button" id="sm-caibtn"><i class="sm-lg" aria-hidden="true"></i> शिवमित्रचा वैयक्तिक करिअर सल्ला मिळवा</button></p></div>
        <h3 class="htitle">✅ तुमची पुढील पावले</h3><ol class="bullets">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        ${(g.guidance || []).length ? `<p class="sub">अधिक मार्गदर्शन: ${g.guidance.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name)}</a>`).join(" · ")}</p>` : ""}`;
    }

    $("sm-cout").addEventListener("click", async (e) => {
      if (!e.target.closest("#sm-caibtn")) return;
      const edu = $("sm-cedu").selectedOptions[0].textContent, age = ageNow($("sm-cdob").value), cat = $("sm-ccat").selectedOptions[0].textContent;
      const ints = [...document.querySelectorAll("#sm-cint [data-ci][aria-pressed=true]")].map((b) => b.textContent);
      const ok = [...document.querySelectorAll("#sm-cout tbody tr")].filter((tr) => tr.querySelector(".sm-ok")).map((tr) => tr.cells[0].textContent).slice(0, 12);
      const q = `शिक्षण: ${edu}; वय: ${age != null ? age : "माहीत नाही"}; प्रवर्ग: ${cat}${$("sm-cpwd").checked ? "; दिव्यांग" : ""}; आवड: ${ints.join(", ") || "सांगितलेली नाही"}.\nवयानुसार पात्र सरकारी भरती: ${ok.join(", ") || "नाही"}.`;
      $("sm-cai").innerHTML = `<p class="sub"><i class="sm-lg" aria-hidden="true"></i> सल्ला तयार होत आहे…</p>`;
      const t = await ai("career", q);
      $("sm-cai").innerHTML = t ? `<h3 class="htitle"><i class="sm-lg" aria-hidden="true"></i> शिवमित्रचा वैयक्तिक सल्ला</h3><div class="sm-steps">${aiHTML(t)}</div>` : `<p class="sub">${esc(AIWHY || "सध्या AI सल्ला उपलब्ध नाही; वरील तक्ते व पुढील पावले पाहा.")}</p>`;
    });

    /* --- वैयक्तिक तासवार वेळापत्रक --- */
    const SUBJ = {
      rajyaseva: ["MPSC राज्यसेवा", ["इतिहास", "भूगोल", "राज्यव्यवस्था", "अर्थव्यवस्था", "पर्यावरण", "सामान्य विज्ञान", "CSAT (गणित व बुद्धिमत्ता)"]],
      combined: ["MPSC गट-ब / गट-क", ["इतिहास", "भूगोल", "राज्यव्यवस्था", "अर्थव्यवस्था", "सामान्य विज्ञान", "बुद्धिमत्ता व अंकगणित", "मराठी व्याकरण", "इंग्रजी व्याकरण"]],
      police: ["पोलीस भरती", ["अंकगणित", "बुद्धिमत्ता चाचणी", "मराठी व्याकरण", "सामान्य ज्ञान", "पोलीस प्रशासन व कायदे"]],
      talathi: ["तलाठी / ग्रामसेवक / ZP", ["मराठी व्याकरण", "इंग्रजी व्याकरण", "सामान्य ज्ञान", "बुद्धिमत्ता व अंकगणित", "पंचायत राज व महसूल"]],
      ssc: ["SSC", ["गणित", "तर्क", "इंग्रजी व्याकरण", "सामान्य ज्ञान"]],
      rrb: ["रेल्वे भरती", ["गणित", "तर्क", "सामान्य विज्ञान", "सामान्य ज्ञान"]],
      ibps: ["बँक भरती", ["गणित", "तर्क", "इंग्रजी व्याकरण", "बँकिंग व आर्थिक जागरूकता"]],
      upsc: ["UPSC नागरी सेवा", ["इतिहास व संस्कृती", "भूगोल", "राज्यव्यवस्था", "अर्थव्यवस्था", "पर्यावरण", "विज्ञान व तंत्रज्ञान", "CSAT (गणित व बुद्धिमत्ता)"]],
      agniveer: ["अग्निवीर / सैन्य भरती", ["गणित", "सामान्य विज्ञान", "तर्क", "सामान्य ज्ञान"]],
      school: ["शालेय अभ्यास (10 वी / 12 वी)", ["गणित", "विज्ञान", "इंग्रजी", "मराठी", "इतिहास व भूगोल", "हिंदी"]],
    /*navin*/
    tet: ["MAHA TET", ["बालमानसशास्त्र व अध्यापनशास्त्र", "मराठी", "इंग्रजी", "गणित", "परिसर अभ्यास / विज्ञान / सामाजिक शास्त्र"]],
    tait: ["TAIT", ["बुद्धिमत्ता", "गणित", "बालमानसशास्त्र व अध्यापनशास्त्र", "सामान्य ज्ञान", "मराठी व इंग्रजी"]],
    ctet: ["CTET", ["बालविकास व अध्यापनशास्त्र", "भाषा 1", "भाषा 2", "गणित", "पर्यावरण अभ्यास / विज्ञान / सामाजिक शास्त्र"]],
    arogya: ["आरोग्य विभाग भरती", ["तांत्रिक विषय", "मराठी व्याकरण", "इंग्रजी व्याकरण", "सामान्य ज्ञान", "बुद्धिमत्ता व अंकगणित"]],
    zp: ["जिल्हा परिषद भरती", ["मराठी व्याकरण", "इंग्रजी व्याकरण", "सामान्य ज्ञान", "बुद्धिमत्ता व अंकगणित", "पंचायत राज", "तांत्रिक विषय"]],
    nagar: ["नगरपरिषद भरती", ["मराठी व्याकरण", "इंग्रजी व्याकरण", "सामान्य ज्ञान", "बुद्धिमत्ता व अंकगणित", "पदाचा विषय"]],
    sscgd: ["SSC GD Constable", ["गणित", "तर्क", "सामान्य ज्ञान", "इंग्रजी / हिंदी", "शारीरिक तयारी"]],
    chsl: ["SSC CHSL", ["गणित", "तर्क", "इंग्रजी व्याकरण", "सामान्य ज्ञान", "संगणक व टंकलेखन"]],
    mts: ["SSC MTS", ["गणित", "तर्क", "सामान्य ज्ञान", "इंग्रजी व्याकरण"]],
    nda: ["NDA (12 वी नंतर सैन्य अधिकारी)", ["गणित", "इंग्रजी", "भौतिकशास्त्र", "रसायनशास्त्र", "इतिहास", "भूगोल", "चालू घडामोडी"]],
    van: ["वनरक्षक भरती", ["मराठी व्याकरण", "इंग्रजी व्याकरण", "सामान्य ज्ञान", "बुद्धिमत्ता व अंकगणित", "वन व पर्यावरण", "शारीरिक तयारी"]]
    /*/navin*/
    };
    const PHYS = ["police", "agniveer"];
    const linkOf = (s) => /चालू/.test(s) ? "dainik" : /गणित|अंकगणित|CSAT|बुद्धिमत्ता|तर्क/.test(s) ? "sarav" : /व्याकरण|मराठी|इंग्रजी/.test(s) ? "vyakaran" : /राज्यव्यवस्था|पंचायत/.test(s) ? "ghatna" : /पोलीस/.test(s) ? "policebharti" : "gk";
    const GOALMAP = { bank: "ibps" };
    let velReady = false;
    function velInit() {
      if (velReady) return; velReady = true;
      $("sm-vex").innerHTML = Object.entries(SUBJ).map(([k, v]) => `<option value="${k}">${esc(v[0])}</option>`).join("");
      const P = LS.get("vd-sm-tt", null), goal = LS.get("vd-goal", "");
      if (P) { $("sm-vex").value = P.ex; $("sm-vh").value = String(P.h); $("sm-vw").value = P.w; $("sm-vs").value = P.s; $("sm-vm").value = P.m; $("sm-vb1").value = P.b1; $("sm-vb2").value = P.b2; }
      else if (SUBJ[GOALMAP[goal] || goal]) $("sm-vex").value = GOALMAP[goal] || goal;
      weakDraw(P && P.ex === $("sm-vex").value ? P.weak : []); busyShow(); if (P) velDraw();
    }
    const busyShow = () => document.querySelectorAll("#shivmitra .sm-busy").forEach((l) => { l.hidden = $("sm-vm").value === "full"; });
    const weakDraw = (sel) => { const S = new Set(sel || []); $("sm-vweak").innerHTML = SUBJ[$("sm-vex").value][1].map((s) => `<button class="chip" type="button" data-vw="${esc(s)}" aria-pressed="${S.has(s)}">${esc(s)}</button>`).join(""); };
    $("sm-vex").addEventListener("change", () => weakDraw([]));
    $("sm-vm").addEventListener("change", busyShow);
    $("sm-vweak").addEventListener("click", (e) => { const b = e.target.closest("[data-vw]"); if (b) b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true")); });
    $("sm-vgo").addEventListener("click", () => {
      LS.set("vd-sm-tt", { ex: $("sm-vex").value, h: +$("sm-vh").value, w: $("sm-vw").value, s: $("sm-vs").value, m: $("sm-vm").value, b1: $("sm-vb1").value, b2: $("sm-vb2").value, weak: [...document.querySelectorAll("#sm-vweak [aria-pressed=true]")].map((b) => b.dataset.vw) });
      velDraw(); $("sm-vout").scrollIntoView({ block: "start", behavior: "smooth" });
    });
    function dayPlan(P, dn) {
      const L = SUBJ[P.ex][1], W = new Set(P.weak || []), rot = L.flatMap((s) => W.has(s) ? [s, s] : [s]);
      const sun = fromDayN(dn).getDay() === 0, H = P.h, nB = Math.max(1, H);
      const a = rot[(dn * 2) % rot.length]; let b = rot[(dn * 2 + 1) % rot.length]; if (b === a) b = rot.find((x) => x !== a) || a;
      const T = [];
      for (let k = 0; k < nB; k++) {
        let t;
        if (sun) t = k === 0 ? ["prashnapatrika", "📝 पूर्ण सराव परीक्षा / मागील प्रश्नपत्रिका (वेळ लावून)"] : k === 1 ? ["chuk", "❌ सराव परीक्षेतील चुका तपासा व समजून घ्या"] : k === nB - 1 ? ["ujalni", "🔁 आठवड्याची उजळणी: वाचलेले सर्व विषय"] : [linkOf([...W][k % Math.max(1, W.size)] || L[k % L.length]), `🔁 उजळणी: ${[...W][k % Math.max(1, W.size)] || L[k % L.length]}`];
        else if (k === nB - 1 && nB >= 2) t = ["sarav", `✍️ आजच्या विषयांवर सराव प्रश्न + ${P.ex === "school" ? "गृहपाठ" : "चालू घडामोडी (30 मिनिटे)"}`];
        else if (nB === 1) t = [linkOf(a), `📖 ${a} (40 मि) + ${P.ex === "school" ? "उजळणी" : "चालू घडामोडी"} (20 मि)`];
        else t = k % 2 === 0 ? [linkOf(a), `📖 ${a}${W.has(a) ? " (कमकुवत विषय: संकल्पना + सराव)" : ""}`] : [linkOf(b), `📖 ${b}${W.has(b) ? " (कमकुवत विषय: संकल्पना + सराव)" : ""}`];
        T.push(t);
      }
      return { T, a, b, sun };
    }
    function slots(P) {
      const W = tm(P.w), S = tm(P.s) <= tm(P.w) ? tm(P.s) + 1440 : tm(P.s), win = [];
      let st = W + 30; const out = [];
      if (PHYS.includes(P.ex)) { out.push([W + 15, W + 75, "🏃 शारीरिक सराव: धावणे, सूर्यनमस्कार, गोळाफेक/पुल-अप्स", "policebharti"]); st = W + 105; }
      if (P.m === "full") { win.push([st, 13 * 60], [14 * 60, 18 * 60], [18 * 60 + 30, S - 30]); }
      else { const b1 = tm(P.b1), b2 = tm(P.b2); win.push([st, b1 - 30], [b2 + 60, S - 30]); }
      const blocks = [];
      win.forEach(([x, y]) => { for (let t = x; t + 60 <= y; t += 60) blocks.push(t); });
      return { out, blocks };
    }
    function velDraw() {
      const P = LS.get("vd-sm-tt", null); if (!P || !SUBJ[P.ex]) return;
      const today = dayN(), { T, sun } = dayPlan(P, today), { out, blocks } = slots(P), use = blocks.slice(0, T.length);
      const rows = [...out.map(([x, y, t, h]) => [x, y, t, h, 0]), ...use.map((x, i) => [x, x + 50, T[i][1], T[i][0], 1])].sort((a, b) => a[0] - b[0]);
      const tr = rows.map(([x, y, t, h, s]) => `<tr><td>${hm(x)} – ${hm(y)}</td><td>${esc(t)} <a href="#${h}">उघडा →</a></td></tr>${s ? `<tr class="brk"><td>${hm(y)} – ${hm(y + 10)}</td><td>☕ 10 मिनिटे विश्रांती (पाणी, थोडे चालणे)</td></tr>` : ""}`).join("");
      const wk = []; for (let d = today + 1; d <= today + 6; d++) { const p = dayPlan(P, d); wk.push(`<tr><td>${esc(fmt.format(fromDayN(d)).replace(/\s*\d{4}$/, "").replace(/\s*[०-९]{4}$/, ""))}</td><td>${p.sun ? "📝 सराव परीक्षा + आठवड्याची उजळणी" : esc([...new Set(p.T.map((t) => t[1].replace(/^\S+\s/, "").replace(/\s*\(.*\)$/, "")))].join(" · "))}</td></tr>`); }
      $("sm-vout").innerHTML = `${use.length < T.length ? `<p class="callout">⚠ तुमच्या दिलेल्या वेळेत रोज ${num.format(use.length)} तासच बसतात. उठण्याची/झोपण्याची वेळ किंवा अभ्यासाचे तास बदला.</p>` : ""}
        <h3 class="htitle">📅 आजचे वेळापत्रक (${esc(fmt.format(new Date()))})${sun ? " · रविवार: सराव परीक्षा व उजळणी" : ""}</h3>
        <div class="tablebox"><table class="dtable sm-tt"><thead><tr><th>वेळ</th><th>काय करायचे</th></tr></thead><tbody>${tr}</tbody></table></div>
        <h3 class="htitle">🗓️ पुढील 6 दिवसांचे विषय</h3>
        <div class="tablebox"><table class="dtable"><thead><tr><th>दिवस</th><th>विषय</th></tr></thead><tbody>${wk.join("")}</tbody></table></div>
        <h3 class="htitle">💡 शिवमित्रच्या टिप्स</h3><ul class="bullets">
          <li>सकाळचा पहिला तास सर्वांत ताजा असतो; अवघड किंवा कमकुवत विषय तेव्हाच घ्या.</li>
          <li>प्रत्येक तासात 50 मिनिटे पूर्ण लक्ष देऊन अभ्यास, मग 10 मिनिटे विश्रांती. अभ्यास करताना फोन दूर ठेवा; <a href="#timer">⏲️ अभ्यास टायमर</a> वापरा.</li>
          <li>रोज रात्री 10 मिनिटे दिवसभराचे मुद्दे आठवा; <a href="#ujalni">🔁 माझी उजळणी</a> मधील कार्ड्स पूर्ण करा.</li>
          <li>दर रविवारी पूर्ण सराव परीक्षा द्या आणि चुकलेले प्रश्न <a href="#shivmitra/chuk">❌ चुकांचे स्पष्टीकरण</a> मध्ये समजून घ्या.</li>
          <li>किमान 7 तास झोप घ्या; झोप कमी केल्यास लक्षात राहण्याची क्षमता घटते.</li></ul>`;
    }

    /* --- चुकलेल्या प्रश्नांचे स्पष्टीकरण --- */
    const why = new Map();
    function drawChuk() {
      const W = LS.get("vd-wrong", {}), L = Object.entries(W).map(([id, x]) => ({ id, ...x })).sort((a, b) => b.t - a.t);
      if (!L.length) { $("sm-kout").innerHTML = `<p class="callout">अजून एकही चुकलेला प्रश्न नाही. <a href="#sarav">सराव चाचणी</a> किंवा <a href="#pariksha">पूर्ण सराव परीक्षा</a> सोडवा; चुकलेले प्रश्न इथे आपोआप येतील.</p>`; return; }
      $("sm-kout").innerHTML = `<p class="sub">तुमचे ${num.format(L.length)} चुकलेले प्रश्न (नवीन आधी). प्रश्नावर टिचकी मारा: बरोबर उत्तर, स्पष्टीकरण आणि पोर्टलमधील संबंधित नोट्स दिसतील. <a href="#chuk">🔁 हे प्रश्न पुन्हा सोडवा →</a></p>` +
        L.slice(0, 60).map((x) => `<details class="sm-kq" data-kid="${esc(x.id)}"><summary>${esc(x.q)}${(x.n || 1) > 1 ? ` <small class="sm-no">(${num.format(x.n)} वेळा चुकला)</small>` : ""}</summary><div class="sm-kb"></div></details>`).join("");
    }
    $("sm-kout").addEventListener("toggle", async (e) => {
      const d = e.target; if (!d.matches || !d.matches("details.sm-kq") || !d.open) return;
      const kb = d.querySelector(".sm-kb"); if (kb.dataset.done) return; kb.dataset.done = "1";
      const x = (LS.get("vd-wrong", {}))[d.dataset.kid]; if (!x) return;
      const right = x.o[x.a], mr = /\d/.test(x.q) ? mathFromText(x.q) : null;
      kb.innerHTML = `<p class="sm-right">✅ बरोबर उत्तर: <b>${esc(right)}</b></p>
        <p class="sub" style="margin:4px 0">पर्याय: ${x.o.map((o, k) => k === x.a ? `<b class="sm-ok">${esc(o)}</b>` : `<s>${esc(o)}</s>`).join(" · ")}</p>
        ${x.e ? `<div class="sm-why">📘 <b>स्पष्टीकरण:</b> ${esc(x.e)}</div>` : ""}${mr ? solveHTML(mr) : ""}<p class="sub">संबंधित नोट्स शोधत आहे…</p>`;
      let hits = []; if (!mr) try { hits = why.get(x.q) || await search(x.q.replace(/[_.…]{2,}/g, " ") + " " + right, 4); why.set(x.q, hits); } catch (err) {}
      const ql = N(x.q), rl = N(right);
      hits = hits.filter((h) => N(h.t).includes(rl.slice(0, Math.max(3, Math.min(rl.length, 12)))) || keywords(x.q).filter((a) => a.some((w) => h.n.includes(w))).length >= 2 || h.n.includes(ql.slice(0, 20)));
      kb.lastElementChild.outerHTML = mr ? "<span></span>" : hits.length ? `<p class="sm-src" style="margin-top:6px"><b>पोर्टलमधील संबंधित मुद्दे:</b></p><ol class="gk">${hits.slice(0, 3).map((h, i) => `<li><b>${num.format(i + 1)}.</b><span>${esc(h.t)}<span class="c"><a href="#${esc(h.h)}">${esc(h.src)}</a></span></span></li>`).join("")}</ol>`
        : `<p class="sub">💡 लक्षात ठेवा: “${esc(x.q.slice(0, 120))}” → <b>${esc(right)}</b>. ${x.e ? "" : "या विषयाचे नोट्स ‘सामान्य ज्ञान’ विभागात वाचा."}</p>`;
      if (!AIOFF) kb.insertAdjacentHTML("beforeend", `<div class="sm-kai"><button class="btn" type="button" data-kai="1"><i class="sm-lg" aria-hidden="true"></i> शिवमित्र, सविस्तर समजावून सांगा</button></div>`);
    }, true);
    $("sm-kout").addEventListener("click", async (e) => {
      const b = e.target.closest("[data-kai]"); if (!b) return; const d = b.closest("details.sm-kq"), box = b.parentElement, x = (LS.get("vd-wrong", {}))[d.dataset.kid]; if (!x) return;
      box.innerHTML = `<p class="sub"><i class="sm-lg" aria-hidden="true"></i> समजावत आहे…</p>`;
      const q = `प्रश्न: ${x.q}\nपर्याय: ${x.o.map((o, k) => `(${k + 1}) ${o}`).join("  ")}\nबरोबर उत्तर: ${x.o[x.a]}${x.e ? "\nपोर्टलमधील स्पष्टीकरण: " + x.e : ""}`;
      const t = await ai(/\d/.test(x.q) && looksMath(x.q) ? "math" : "wrong", q);
      box.innerHTML = t ? `<div class="sm-why">${aiHTML(t)}</div>` : `<p class="sub">${esc(AIWHY || "सध्या AI स्पष्टीकरण उपलब्ध नाही.")}</p>`;
    });

    onHash();
  })();

  /* ---------- v116: नवीन विभाग ---------- */
  const rngS = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shufS = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const qHTML = (qs, start) => qs.map((q, i) => `<div class="qcard" data-a="${q.a}"><h3><b>${num.format((start || 0) + i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div><details class="reveal"><summary>उत्तर व स्पष्टीकरण पहा</summary><p class="exp"><b>उत्तर: ${esc(q.o[q.a])}</b><br>${esc(q.e || "")}</p></details></div>`).join("");

  /* गुणपत्रक प्रतिमा: शेअर / डाउनलोड */
  window.__shareScore = async function (title, r, n, sub) {
    const c = document.createElement("canvas"); c.width = 1080; c.height = 1080; const x = c.getContext("2d");
    const ff = getComputedStyle(document.body).fontFamily || "sans-serif", p = Math.round((r / Math.max(1, n)) * 100);
    x.fillStyle = "#fff7ed"; x.fillRect(0, 0, 1080, 1080); x.fillStyle = "#e8590c"; x.fillRect(0, 0, 1080, 150);
    x.fillStyle = "#fff"; x.font = `700 56px ${ff}`; x.textAlign = "center"; x.fillText("शिवदिशा", 540, 98);
    x.fillStyle = "#7c2d12"; x.font = `700 54px ${ff}`; x.fillText(title, 540, 270);
    x.beginPath(); x.arc(540, 540, 200, 0, Math.PI * 2); x.fillStyle = "#fff"; x.fill(); x.lineWidth = 28; x.strokeStyle = "#fed7aa"; x.stroke();
    x.beginPath(); x.arc(540, 540, 200, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * p) / 100); x.strokeStyle = p >= 60 ? "#16a34a" : "#e8590c"; x.stroke();
    x.fillStyle = "#1f2937"; x.font = `700 110px ${ff}`; x.fillText(`${num.format(r)}/${num.format(n)}`, 540, 570); x.font = `500 44px ${ff}`; x.fillText(`${num.format(p)}% गुण`, 540, 640);
    x.font = `500 40px ${ff}`; x.fillStyle = "#374151"; x.fillText(sub || "", 540, 840);
    x.fillText(new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date()), 540, 900);
    x.fillStyle = "#9a3412"; x.font = `500 36px ${ff}`; x.fillText("तुम्हीही रोज सराव करा!", 540, 1000);
    const blob = await new Promise((res) => c.toBlob(res, "image/png")); const fname = "gunapatrak.png";
    const msg = `${title}: मला ${r} / ${n} गुण मिळाले (${p}%). शिवदिशा पोर्टलवर रोज सराव करा!`;
    try { const f = new File([blob], fname, { type: "image/png" }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], text: msg }); return "shared"; } } catch (e) { if (e && e.name === "AbortError") return "cancel"; }
    await saveFile(fname, blob, "image/png"); return "saved";
  };
  window.__shareBtns = (title, r, n, sub) => {
    const id = "sh" + Math.random().toString(36).slice(2, 8);
    setTimeout(() => { const b = $(id); if (b) b.onclick = async () => { b.disabled = true; const s = await window.__shareScore(title, r, n, sub).catch(() => ""); b.disabled = false; const m = $(id + "m"); if (m) m.textContent = s === "saved" ? "गुणपत्रकाची प्रतिमा डाउनलोड झाली; ती WhatsApp वर पाठवा." : s === "shared" ? "शेअर केले." : ""; }; }, 0);
    const msg = `${title}: मला ${r} / ${n} गुण मिळाले. शिवदिशा पोर्टलवर रोज सराव करा!`;
    return `<p class="share"><button class="btn" type="button" id="${id}">📤 गुणपत्रक प्रतिमा शेअर करा</button><a class="btn" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">💬 WhatsApp वर गुण पाठवा</a><span class="sub" id="${id}m" style="margin:0"></span></p>`;
  };

  /* माझे लक्ष्य */
  const GOALS = [
    { id: "rajyaseva", t: "MPSC राज्यसेवा", ex: "rajyaseva", re: /राज्यसेवा|लोकसेवा आयोग|MPSC|UPSC/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["catest", "चालू घडामोडी टेस्ट"], ["ghatna", "राज्यघटना"], ["mahagk", "महाराष्ट्र विशेष"], ["uttar", "उत्तरलेखन सराव"], ["prashnapatrika", "मागील प्रश्नपत्रिका"]] },
    { id: "combined", t: "MPSC गट-ब / गट-क", ex: "combined", re: /गट-ब|गट-क|गट ब|गट क|लोकसेवा आयोग|MPSC/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["catest", "चालू घडामोडी टेस्ट"], ["vyakaran", "व्याकरण सराव"], ["ghatna", "राज्यघटना"], ["adhikar", "माहिती अधिकार व सेवा हक्क"], ["mahagk", "महाराष्ट्र विशेष"], ["gk", "अंकगणित व बुद्धिमत्ता सूत्रे"]] },
    { id: "police", t: "पोलीस भरती", ex: "police", re: /पोलीस|SRPF|कारागृह|चालक/, go: [["policebharti", "पोलीस भरती मार्गदर्शन"], ["ghatna", "नवीन फौजदारी कायदे (BNS/BNSS)"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["vyakaran", "व्याकरण सराव"], ["mahagk", "महाराष्ट्र विशेष"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] },
    { id: "talathi", t: "तलाठी / ग्रामसेवक / ZP", ex: "talathi", re: /तलाठी|ग्रामसेवक|जिल्हा परिषद|महसूल/, go: [["talathi", "तलाठी व ग्रामसेवक तयारी"], ["adhikar", "माहिती अधिकार व सेवा हक्क"], ["vyakaran", "व्याकरण सराव"], ["mahagk", "महाराष्ट्र विशेष"], ["ghatna", "राज्यघटना"], ["catest", "चालू घडामोडी टेस्ट"], ["sarav", "गणित व बुद्धिमत्ता सराव"]] },
    { id: "ssc", t: "SSC CGL", ex: "ssc", re: /SSC|कर्मचारी निवड आयोग/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["vyakaran", "इंग्रजी व मराठी व्याकरण"], ["ghatna", "राज्यघटना"], ["catest", "चालू घडामोडी टेस्ट"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["prashnapatrika", "मागील प्रश्नपत्रिका"]] },
    { id: "bank", t: "बँक भरती (IBPS, SBI)", ex: "ibps", re: /बँक|IBPS|SBI|RBI|नाबार्ड|NABARD/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["vyakaran", "इंग्रजी व्याकरण"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] },
    { id: "rrb", t: "रेल्वे भरती", ex: "rrb", re: /रेल्वे|RRB/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["catest", "चालू घडामोडी टेस्ट"], ["ghatna", "राज्यघटना"], ["timer", "अभ्यास टायमर"]] },
    { id: "agniveer", t: "अग्निवीर / सैन्य भरती", ex: "", re: /अग्निवीर|सैन्य|लष्कर|भूदल|नौदल|हवाईदल|Army|Navy|Air Force/i, go: [["agniveer", "अग्निवीर मार्गदर्शन"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["catest", "चालू घडामोडी टेस्ट"], ["mahagk", "महाराष्ट्र विशेष"], ["timer", "अभ्यास टायमर"]] },
    /*navin*/
    { id: "tet", t: "MAHA TET", ex: "tet", re: /\bTET\b|शिक्षक पात्रता/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["timer", "अभ्यास टायमर"]] },
    { id: "tait", t: "TAIT", ex: "tait", re: /TAIT|शिक्षक अभियोग्यता|शिक्षक भरती/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] },
    { id: "ctet", t: "CTET", ex: "ctet", re: /CTET/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["timer", "अभ्यास टायमर"]] },
    { id: "arogya", t: "आरोग्य विभाग भरती", ex: "arogya", re: /आरोग्य (सेवक|सेविका|विभाग)|परिचारिका|औषध निर्माता/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["catest", "चालू घडामोडी टेस्ट"], ["mahagk", "महाराष्ट्र विशेष"]] },
    { id: "zp", t: "जिल्हा परिषद भरती", ex: "zp", re: /जिल्हा परिषद|ग्रामपंचायत अधिकारी/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["ghatna", "राज्यघटना"], ["mahagk", "महाराष्ट्र विशेष"], ["adhikar", "माहिती अधिकार व सेवा हक्क"], ["catest", "चालू घडामोडी टेस्ट"]] },
    { id: "nagar", t: "नगरपरिषद भरती", ex: "nagar", re: /नगर ?परिषद|नगर ?पंचायत/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["ghatna", "राज्यघटना"], ["mahagk", "महाराष्ट्र विशेष"], ["adhikar", "माहिती अधिकार व सेवा हक्क"], ["catest", "चालू घडामोडी टेस्ट"]] },
    { id: "sscgd", t: "SSC GD Constable", ex: "sscgd", re: /SSC GD|GD (कॉन्स्टेबल|Constable)/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] },
    { id: "chsl", t: "SSC CHSL", ex: "chsl", re: /CHSL/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["catest", "चालू घडामोडी टेस्ट"], ["ghatna", "राज्यघटना"], ["timer", "अभ्यास टायमर"]] },
    { id: "mts", t: "SSC MTS", ex: "mts", re: /\bMTS\b|मल्टी टास्किंग/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] },
    { id: "nda", t: "NDA (12 वी नंतर सैन्य अधिकारी)", ex: "nda", re: /\bNDA\b|राष्ट्रीय संरक्षण प्रबोधिनी/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] },
    { id: "van", t: "वनरक्षक भरती", ex: "van", re: /वनरक्षक|वन विभाग/, go: [["abhyaskram", "अभ्यासक्रम पाहा"], ["vyakaran", "मराठी व इंग्रजी व्याकरण"], ["sarav", "गणित व बुद्धिमत्ता सराव"], ["mahagk", "महाराष्ट्र विशेष"], ["gk", "सामान्य ज्ञान व विज्ञान"], ["catest", "चालू घडामोडी टेस्ट"], ["timer", "अभ्यास टायमर"]] }
    /*/navin*/
  ];
  const sylPct = (ex, n) => { const s = (LS.get("vd-syl", {})[ex] || []).length; return n ? Math.round((s / n) * 100) : 0; };
  let EXAMS = null, GJOBS = [];
  function drawGoal() {
    const g = GOALS.find((x) => x.id === LS.get("vd-goal", "")), box = $("lk-out"), home = $("home-goal");
    document.querySelectorAll("#lk-tabs [data-lk]").forEach((b) => b.setAttribute("aria-pressed", g && b.dataset.lk === g.id ? "true" : "false"));
    if (!g) { if (box) box.innerHTML = `<p class="callout">वरून तुमची परीक्षा निवडा.</p>`; if (home) home.innerHTML = `<a class="cd-bar" href="#lakshya" style="border-left-color:#1d5fbf;background:#e3edfb"><b class="n" style="color:#1d5fbf">🎯</b><span><b>तुमचे लक्ष्य निवडा</b><br><small>परीक्षा निवडल्यावर रोजचा अभ्यास क्रम व योग्य भरती इथे दिसतील</small></span></a>`; return; }
    const ex = EXAMS && g.ex ? EXAMS.find((e) => e.id === g.ex) : null, pc = ex ? sylPct(ex.id, ex.topics.length) : null;
    const jobs = GJOBS.map((j) => ({ j, s: status(j) })).filter(({ j, s }) => s.cls !== "closed" && g.re.test(j.org + " " + j.post)).sort((a, b) => a.s.rank - b.s.rank || (a.s.n ?? 999) - (b.s.n ?? 999));
    const t = dayN(), plan = [g.go[t % g.go.length], g.go[(t + 1) % g.go.length], g.go[(t + 2) % g.go.length]];
    if (home) home.innerHTML = `<a class="cd-bar" href="#lakshya" style="border-left-color:#1d5fbf;background:#e3edfb"><b class="n" style="color:#1d5fbf">🎯</b><span><b>माझे लक्ष्य: ${esc(g.t)}</b><br><small>आजचा क्रम: ${plan.map((x) => esc(x[1])).join(" → ")}${pc != null ? ` · अभ्यासक्रम ${num.format(pc)}% पूर्ण` : ""}${jobs.length ? ` · ${num.format(jobs.length)} भरती सुरू` : ""}</small></span></a>`;
    if (!box) return;
    box.innerHTML = `<h3 class="sec">आजचा अभ्यास क्रम</h3><ol class="bullets">${plan.map((x) => `<li><a href="#${x[0]}">${esc(x[1])} →</a></li>`).join("")}</ol>
      <h3 class="sec">${esc(g.t)}: उपयोगी विभाग</h3><div class="tiles">${g.go.map((x) => `<a class="tile" href="#${x[0]}"><b>${esc(x[1])}</b></a>`).join("")}<a class="tile" href="#calendar"><b>परीक्षा कॅलेंडर</b><small>उलटी गणना</small></a><a class="tile" href="#pragati"><b>माझी प्रगती</b><small>गुण व अचूकता</small></a></div>
      ${ex ? `<h3 class="sec">अभ्यासक्रम पूर्णता</h3><p><span class="syl-bar"><span style="width:${pc}%"></span></span></p><p class="sub">${esc(ex.name)}: ${num.format(pc)}% पूर्ण. <a href="#abhyaskram" data-lkex="${ex.id}">अभ्यासक्रमातील पूर्ण झालेले विषय टिक करा →</a></p>` : ""}
      <h3 class="sec">सध्या अर्ज सुरू / लवकरच सुरू होणाऱ्या भरती</h3>${jobs.length ? `<div class="hcards">${jobs.slice(0, 8).map(({ j, s }) => `<div class="hcard job2"><span class="k">${esc(j.org)}</span><h4>${esc(j.post)}</h4><p>${j.posts ? "जागा: <b>" + num.format(j.posts) + "</b> · " : ""}<span class="badge ${s.cls}">${s.text}</span></p>${jobBtns(j, 1)}</div>`).join("")}</div>` : `<p class="sub">या परीक्षेची सध्या पोर्टलवर अर्ज सुरू असलेली भरती नाही. <a href="#bharti">सर्व भरती पाहा →</a></p>`}
      <p class="note">लक्ष्य बदलायचे असल्यास वरील पर्यायांपैकी दुसरा निवडा.</p>`;
  }
  (function lakshya() {
    const ht = $("home-tiles"); if (ht && !$("home-goal")) ht.insertAdjacentHTML("afterbegin", `<div id="home-goal"></div>`);
    $("lk-tabs").innerHTML = GOALS.map((g) => `<button class="chip" type="button" data-lk="${g.id}" aria-pressed="false">${esc(g.t)}</button>`).join("");
    $("lk-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-lk]"); if (!b) return; LS.set("vd-goal", b.dataset.lk); drawGoal(); });
    document.addEventListener("click", (e) => { const a = e.target.closest("[data-lkex]"); if (!a) return; setTimeout(() => { const b = document.querySelector(`#exam-tabs [data-exam="${a.dataset.lkex}"]`); if (b) b.click(); }, 60); });
    drawGoal();
    Promise.all([get("data/exams.json"), get("data/portal.json")]).then(([e, p]) => { EXAMS = e.exams; GJOBS = p.jobs || []; drawGoal(); }).catch(() => {});
    window.addEventListener("hashchange", () => { if (/^#?(home|lakshya)?$/.test(location.hash.split("/")[0])) drawGoal(); });
  })();

  /* अभ्यासक्रम ट्रॅकर */
  (function sylTrack() { ["exam-list", "ent-exam-list"].forEach((lid) => {
    const list = $(lid); if (!list) return;
    const deco = () => {
      const S = LS.get("vd-syl", {});
      list.querySelectorAll("article.exam").forEach((art) => {
        const ul = art.querySelector("ul.bullets"); if (!ul || ul.dataset.syl) return;
        const id = (art.querySelector("[data-pp]") || {}).dataset?.pp; if (!id) return; ul.dataset.syl = id;
        const done = new Set(S[id] || []);
        ul.querySelectorAll(":scope > li").forEach((li, k) => { li.classList.add("syl"); li.insertAdjacentHTML("afterbegin", `<input type="checkbox" data-sx="${id}" data-sk="${k}" aria-label="विषय पूर्ण झाला"${done.has(k) ? " checked" : ""}> `); });
        ul.insertAdjacentHTML("beforebegin", `<p class="syl-p" data-sp="${id}"></p>`); upd(art, id);
      });
    };
    const upd = (art, id) => { const n = art.querySelectorAll("[data-sx]").length, c = art.querySelectorAll("[data-sx]:checked").length, p = n ? Math.round((c / n) * 100) : 0, el = art.querySelector(".syl-p");
      if (el) el.innerHTML = `<span class="syl-bar"><span style="width:${p}%"></span></span> <b>${num.format(p)}% पूर्ण</b> <small>(${num.format(c)} / ${num.format(n)} विषय; पूर्ण झालेला विषय टिक करा)</small>`; };
    list.addEventListener("change", (e) => { const b = e.target.closest("[data-sx]"); if (!b) return; const S = LS.get("vd-syl", {}), id = b.dataset.sx, k = +b.dataset.sk; const s = new Set(S[id] || []); b.checked ? s.add(k) : s.delete(k); S[id] = [...s]; LS.set("vd-syl", S); upd(b.closest("article"), id); drawGoal(); });
    new MutationObserver(deco).observe(list, { childList: true }); deco();
  }); })();

  /* पात्रता तपासणी: जन्मतारीख, प्रवर्ग व वयातील सवलत */
  (function elig() {
    const ageIn = $("mj-age"); if (!ageIn) return;
    const lab = ageIn.closest("label");
    lab.insertAdjacentHTML("afterend", `<label>जन्मतारीख<input id="mj-dob" type="date" max="2015-12-31"></label><label>प्रवर्ग<select id="mj-cat"><option value="open">खुला / EWS</option><option value="obc">इतर मागास वर्ग (OBC) / VJ-NT / SBC</option><option value="scst">अनुसूचित जाती / जमाती</option></select></label><label style="align-self:end"><span><input id="mj-pwd" type="checkbox"> दिव्यांग (PwBD)</span></label>`);
    lab.hidden = true;
    const pr = LS.get("vd-prof", {}); if (pr.dob) $("mj-dob").value = pr.dob; if (pr.cat) $("mj-cat").value = pr.cat; if (pr.pwd) $("mj-pwd").checked = true;
    const ageAt = (dob, ref) => { const b = new Date(dob + "T00:00:00"), r = ref || new Date(); let y = r.getFullYear() - b.getFullYear(), m = r.getMonth() - b.getMonth(); if (r.getDate() < b.getDate()) m--; if (m < 0) { y--; m += 12; } return { y, m }; };
    const relax = (j, cat, pwd) => { const central = /अखिल भारत/.test(j.region || ""); let r = 0, why = [];
      if (central) { if (cat === "obc") { r += 3; why.push("OBC 3"); } if (cat === "scst") { r += 5; why.push("SC/ST 5"); } if (pwd) { r += 10; why.push("दिव्यांग 10"); } }
      else { if (cat !== "open") { r += 5; why.push("मागास प्रवर्ग 5"); } }
      return { r, why, central }; };
    window.__mjElig = (j) => {
      const dob = $("mj-dob").value; if (!dob) return { ok: true, txt: "" };
      const m = String(j.age || "").match(/(\d+)\s*ते\s*(\d+)\s*वर्षे/); if (!m) return { ok: true, txt: "वयोमर्यादा: अधिकृत जाहिरातीत तपासा" };
      const ref = d(j.last) || new Date(), a = ageAt(dob, ref), R = relax(j, $("mj-cat").value, $("mj-pwd").checked), max = +m[2] + R.r;
      const ok = a.y >= +m[1] && a.y <= max;
      return { ok, txt: `${j.last ? "शेवटच्या तारखेला" : "आज"} तुमचे वय ${num.format(a.y)} वर्षे ${num.format(a.m)} महिने · मर्यादा ${num.format(+m[1])} ते ${num.format(max)} वर्षे${R.why.length ? " (सवलत: " + R.why.join(", ") + ")" : ""}${!R.central && $("mj-pwd").checked ? " · राज्य भरतीत दिव्यांगांची सवलत जाहिरातीनुसार" : ""}` };
    };
    const fire = () => { const p = LS.get("vd-prof", {}); p.dob = $("mj-dob").value; p.cat = $("mj-cat").value; p.pwd = $("mj-pwd").checked; ageIn.value = ""; LS.set("vd-prof", p); ageIn.dispatchEvent(new Event("input")); };
    ["mj-dob", "mj-cat", "mj-pwd"].forEach((id) => $(id).addEventListener("change", fire)); setTimeout(fire, 0);
    const note = document.querySelector("#majhyanokrya .note, #gp-majhyanokrya .note"); if (note) note.textContent = "वय अर्जाच्या शेवटच्या तारखेला मोजले आहे. केंद्र सरकारच्या भरतीत OBC 3, SC/ST 5 व दिव्यांग 10 वर्षे; राज्य भरतीत मागास प्रवर्गांना साधारण 5 वर्षे सवलत धरली आहे. माजी सैनिक, खेळाडू, अनाथ इत्यादींच्या सवलती व वय मोजण्याची नेमकी तारीख अधिकृत जाहिरातीत तपासा.";
  })();

  /* ---------- स्मार्ट भरती विभाग (Ajit, 2026-12-21) ---------- */
  (function smartBharti() {
    let pane = $("sb-pane"); if (!pane) return;
    Promise.all([get("data/smart_bharti.json"), get("data/portal.json"), get("data/districts.json").catch(() => ({ districts: [] }))]).then(([S, P, DD]) => {
      const ST = LS.get("vd-sb", {}), save = () => LS.set("vd-sb", ST);
      const pad = (n) => String(n).padStart(2, "0"), isoD = (x) => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
      const now = new Date(); now.setHours(0, 0, 0, 0);
      const EDU = Object.fromEntries(S.edu), OKE = { "10": ["10"], iti: ["10", "iti"], "12": ["10", "12"], dip: ["10", "12", "dip"], grad: ["10", "12", "grad"] };
      const LIVE = (P.jobs || []).map((j) => ({ j, s: status(j) })).filter((x) => x.s.cls !== "closed").sort((a, b) => a.s.rank - b.s.rank || (a.s.n ?? 999) - (b.s.n ?? 999));
      const jobEdu = (j) => { const e = new Set(j.edu || []), q = (j.qual || "") + " " + (j.post || ""); if (/\bITI\b|आयटीआय/i.test(q)) e.add("iti"); if (/डिप्लोमा|पदविका|diploma/i.test(q)) e.add("dip"); e.add({ "10th": "10", "12th": "12", graduate: "grad" }[j.level] || "10"); return e; };
      const jcard = ({ j, s }) => { const last = d(j.last);
        return `<div class="hcard job2"><span class="k">${esc(j.org)} · ${esc(j.region || "")}</span><h4>${esc(j.post)}</h4><p>${j.posts ? "जागा: <b>" + num.format(j.posts) + "</b> · " : ""}पात्रता: ${esc(j.qual)}</p>${j.age ? `<p>वयोमर्यादा: ${esc(j.age)}</p>` : ""}${j.pay ? `<p>वेतन: ${esc(j.pay)}</p>` : ""}<p>शेवटची तारीख: <b>${last ? fmt.format(last) : esc(j.lastText || "जाहीर व्हायची")}</b> <span class="badge ${s.cls}">${s.text}</span></p><div class="share" style="margin-top:6px">${jobBtns(j, 1)}</div></div>`; };
      const ageTxt = (p) => `${num.format(p.a[0])} ते ${num.format(p.a[1])} वर्षे`;
      const pcard = (p) => `<div class="hcard"><span class="k">${esc(p.b)} · ${p.g === "s" ? "महाराष्ट्र" : "केंद्र / अखिल भारत"}</span><h4>${esc(p.n)}</h4><p>पात्रता: ${esc(p.q)}</p><p>वयोमर्यादा (खुला प्रवर्ग): <b>${ageTxt(p)}</b>${p.note ? " · " + esc(p.note) : ""}</p><p>वेतन: <b>${esc(p.p || "अधिकृत जाहिरातीनुसार")}</b></p>${p.w ? `<p>जाहिरात साधारण: ${esc(p.w)}</p>` : ""}${p.u ? `<a class="dl" href="${esc(p.u)}" target="_blank" rel="noopener">अधिकृत संकेतस्थळ (${esc(host(p.u))}) →</a>` : ""}</div>`;
      const chips = (attr, arr, cur) => arr.map(([k, t]) => `<button class="chip" type="button" data-${attr}="${esc(k)}" aria-pressed="${k === cur}">${esc(t)}</button>`).join("");
      const asOf = `<p class="source">माहिती तपासली: ${fmt.format(d(S.asOf))}. अर्ज करण्यापूर्वी अधिकृत जाहिरात नक्की वाचा.</p>`;

      /* 1. शिक्षणानुसार */
      function vEdu() {
        const e = ST.edu || ({ 1: "10", 2: "12", 3: "grad" }[LS.get("vd-prof", {}).edu] || "10"), ok = OKE[e];
        const lj = LIVE.filter(({ j }) => [...jobEdu(j)].some((x) => ok.includes(x)));
        const own = S.posts.filter((p) => p.e === e), more = S.posts.filter((p) => p.e !== e && ok.includes(p.e));
        pane.innerHTML = `<div class="filters" id="sb-e">${chips("sbe", S.edu, e)}</div>
          <h3 class="sec">सध्या अर्ज सुरू असलेल्या भरती (${num.format(lj.length)})</h3><div class="hcards">${lj.map(jcard).join("") || `<p class="sub">या शिक्षणासाठी सध्या पोर्टलवर अर्ज सुरू असलेली भरती नाही. खालील नियमित भरतींची तयारी सुरू ठेवा.</p>`}</div>
          <h3 class="sec">${esc(EDU[e])} झाल्यावर देता येणाऱ्या नियमित सरकारी भरती</h3><div class="hcards">${own.map(pcard).join("")}</div>
          ${more.length ? `<h3 class="sec">कमी शिक्षणाच्या अटीवरील भरतीही देता येतात</h3><div class="hcards">${more.map(pcard).join("")}</div>` : ""}
          ${e === "dip" ? `<p class="note">डिप्लोमा काही भरतींमध्ये 12 वीच्या समकक्ष मानला जातो, पण सर्व भरतींमध्ये नाही. 12 वी स्तराच्या भरतीसाठी अधिकृत जाहिरातीतील अट तपासा.</p>` : ""}${asOf}`;
      }

      /* 2. वयोमर्यादा कॅल्क्युलेटर */
      const addY = (dt, y) => { const x = new Date(dt), w = Math.floor(y), m = Math.round((y - w) * 12); x.setFullYear(x.getFullYear() + w); x.setMonth(x.getMonth() + m); return x; };
      const diff = (a, b) => { let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), dd = b.getDate() - a.getDate(); if (dd < 0) { m--; dd += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); } if (m < 0) { y--; m += 12; } return { y, m, d: dd }; };
      const ymd = (o, short) => `${num.format(o.y)} वर्षे ${num.format(o.m)} महिने${short ? "" : " " + num.format(o.d) + " दिवस"}`;
      const PHY = /पोलीस|SRPF|वनरक्षक|अग्निवीर|GD|RPF|तटरक्षक|NDA|CDS|CPO|PSI/;
      function relax(p, A) {
        if (p.nr) return { r: 0, why: ["या भरतीत प्रवर्गनिहाय वयात सवलत नाही"] };
        let r = 0, why = [], cap = 0;
        if (p.g === "c") {
          if (A.cat === "obc") { r += 3; why.push("OBC +3"); } if (A.cat === "scst") { r += 5; why.push("SC/ST +5"); }
          if (A.pwd && !PHY.test(p.n)) { r += 10; why.push("दिव्यांग +10"); }
        } else {
          if (A.cat !== "open" || A.orph || A.sport) { r += 5; why.push(A.cat !== "open" ? "मागास प्रवर्ग / EWS +5" : A.orph ? "अनाथ +5" : "खेळाडू +5"); }
          if (A.gr) { r += 1; why.push("शासन निर्णय +1"); }
          if (A.pwd && !PHY.test(p.n)) { cap = 45; why.push("दिव्यांग: कमाल 45"); }
        }
        return { r, why, cap };
      }
      function vAge() {
        const A = Object.assign({ cat: "open", ref: isoD(now), gr: now <= d(S.ageRule.mhGr.to) }, ST.age || {}); const pr = LS.get("vd-prof", {});
        if (!A.dob && pr.dob) A.dob = pr.dob; if (!ST.age && pr.cat) A.cat = pr.cat === "scst" ? "scst" : pr.cat === "obc" ? "obc" : "open"; if (!ST.age && pr.pwd) A.pwd = true;
        const y1 = now.getFullYear() + 1;
        pane.innerHTML = `<div class="mj"><label>जन्मतारीख<input id="sb-dob" type="date" max="${isoD(now)}" value="${esc(A.dob || "")}"></label><label>वय कोणत्या तारखेला मोजायचे<input id="sb-ref" type="date" value="${esc(A.ref)}"></label><label>प्रवर्ग<select id="sb-cat"><option value="open">खुला</option><option value="ews">आर्थिकदृष्ट्या दुर्बल (EWS)</option><option value="obc">OBC / VJ-NT / SBC / SEBC</option><option value="scst">अनुसूचित जाती / जमाती</option></select></label></div>
          <div class="filters"><button class="chip" type="button" data-sbr="${isoD(now)}">आज</button><button class="chip" type="button" data-sbr="${y1}-01-01">1 जानेवारी ${num.format(y1)}</button><button class="chip" type="button" data-sbr="${y1}-08-01">1 ऑगस्ट ${num.format(y1)}</button></div>
          <div class="sb-chk"><label><input type="checkbox" id="sb-pwd"${A.pwd ? " checked" : ""}> दिव्यांग (40% किंवा अधिक)</label><label><input type="checkbox" id="sb-orph"${A.orph ? " checked" : ""}> अनाथ (राज्य भरती)</label><label><input type="checkbox" id="sb-sport"${A.sport ? " checked" : ""}> प्राविण्यप्राप्त खेळाडू (राज्य भरती)</label><label><input type="checkbox" id="sb-exs"${A.exs ? " checked" : ""}> माजी सैनिक</label><label><input type="checkbox" id="sb-gr"${A.gr ? " checked" : ""}> राज्य भरती: शासन निर्णयाची +1 वर्ष सवलत</label><label><input type="checkbox" id="sb-only"${A.only ? " checked" : ""}> फक्त पात्र भरती दाखवा</label></div>
          <div id="sb-aout"></div>`;
        $("sb-cat").value = A.cat;
        const draw = () => {
          Object.assign(A, { dob: $("sb-dob").value, ref: $("sb-ref").value || isoD(now), cat: $("sb-cat").value, pwd: $("sb-pwd").checked, orph: $("sb-orph").checked, sport: $("sb-sport").checked, exs: $("sb-exs").checked, gr: $("sb-gr").checked, only: $("sb-only").checked });
          ST.age = A; save(); const p0 = LS.get("vd-prof", {}); if (A.dob) { p0.dob = A.dob; p0.cat = A.cat === "ews" ? "open" : A.cat; p0.pwd = A.pwd; LS.set("vd-prof", p0); }
          pane.querySelectorAll("[data-sbr]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sbr === A.ref));
          const out = $("sb-aout"); if (!A.dob) { out.innerHTML = `<p class="sub">वर तुमची जन्मतारीख भरा. प्रत्येक भरतीसाठी तुम्ही पात्र आहात का आणि अजून किती वर्षे संधी आहे ते लगेच दिसेल.</p>`; return; }
          const dob = d(A.dob), ref = d(A.ref), ag = diff(dob, ref);
          if (ref < dob) { out.innerHTML = `<p class="sub">वय मोजण्याची तारीख जन्मतारखेनंतरची असावी.</p>`; return; }
          const rows = S.posts.map((p) => {
            const R = relax(p, A); let max = p.a[1] + R.r; if (R.cap) max = Math.max(max, R.cap);
            const from = addY(dob, p.a[0]), lastDay = addY(dob, max + 1); lastDay.setDate(lastDay.getDate() - 1);
            let st, cls, k;
            if (ref < from) { st = `${fmt.format(from)} पासून पात्र`; cls = "sb-wait"; k = 1; }
            else if (ref > lastDay) { st = "वयोमर्यादा ओलांडली"; cls = "sb-no"; k = 2; }
            else { st = `पात्र · अजून ${ymd(diff(ref, lastDay), 1)} संधी`; cls = "sb-ok"; k = 0; }
            return { p, R, max, st, cls, k, lastDay };
          }).filter((x) => !A.only || x.k === 0).sort((a, b) => a.k - b.k || a.lastDay - b.lastDay);
          const nOk = rows.filter((x) => x.k === 0).length;
          const lj = LIVE.filter(({ j }) => /(\d+)\s*ते\s*(\d+)\s*वर्षे/.test(j.age || "")).map(({ j, s }) => { const m = j.age.match(/(\d+)\s*ते\s*(\d+)\s*वर्षे/), at = diff(dob, d(j.last) || ref), R = relax({ g: /अखिल भारत/.test(j.region || "") ? "c" : "s", n: j.post }, A), mx = +m[2] + R.r; const ok = at.y >= +m[1] && at.y <= mx; return `<li class="${ok ? "t-result" : "t-corr"}"><b>${esc(j.org)}: ${esc(j.post)}</b><br><span class="m">शेवटच्या तारखेला वय ${ymd(at, 1)} · मर्यादा ${num.format(+m[1])} ते ${num.format(mx)} वर्षे${R.why.length ? " (" + esc(R.why.join(", ")) + ")" : ""}</span> <span class="${ok ? "sb-ok" : "sb-no"}">${ok ? "✅ पात्र" : "❌ वयानुसार अपात्र"}</span></li>`; });
          out.innerHTML = `<div class="sb-box"><div class="sb-age">${fmt.format(ref)} रोजी तुमचे वय: ${ymd(ag)}</div><p class="sub" style="margin:0">खालील ${num.format(S.posts.length)} नियमित भरतींपैकी <b>${num.format(nOk)}</b> भरतींसाठी तुम्ही या तारखेला वयानुसार पात्र आहात.</p></div>
            ${lj.length ? `<h3 class="sec">सध्या सुरू असलेल्या भरती (वय शेवटच्या तारखेला)</h3><ul class="sb-list">${lj.join("")}</ul>` : ""}
            <h3 class="sec">नियमित भरतींसाठी तुमची वयोपात्रता</h3><div class="tablebox"><table class="dtable"><thead><tr><th>भरती</th><th>मूळ मर्यादा</th><th>तुमच्यासाठी कमाल वय</th><th>स्थिती</th></tr></thead><tbody>${rows.map((x) => `<tr><td>${esc(x.p.n)}<br><small>${x.p.g === "s" ? "महाराष्ट्र" : "केंद्र"}${x.p.note ? " · " + esc(x.p.note) : ""}</small></td><td>${ageTxt(x.p)}</td><td>${num.format(x.max)} वर्षे${x.R.why.length ? `<br><small>${esc(x.R.why.join(", "))}</small>` : ""}</td><td class="${x.cls}">${x.st}</td></tr>`).join("")}</tbody></table></div>
            <p class="note">नियम: केंद्र सरकारच्या भरतीत OBC 3, SC/ST 5, दिव्यांग 10 वर्षे सवलत (EWS ला नाही). महाराष्ट्र शासनाच्या भरतीत मागास प्रवर्ग, EWS, अनाथ व खेळाडूंना 5 वर्षे आणि दिव्यांगांना कमाल 45 वर्षे. ${esc(S.ageRule.mhGr.txt)}. ${A.exs ? "माजी सैनिकांना सैन्य सेवेचा कालावधी अधिक 3 वर्षे इतकी सवलत मिळते; ती वरील तक्त्यात धरलेली नाही. " : ""}पोलीस, सैन्य यांसारख्या शारीरिक पदांना दिव्यांग सवलत धरलेली नाही. अंतिम पात्रता अधिकृत जाहिरातीतील तारखेनुसार ठरते.</p>${asOf}`;
        };
        pane.addEventListener("click", (e) => { const b = e.target.closest("[data-sbr]"); if (!b) return; $("sb-ref").value = b.dataset.sbr; draw(); });
        ["sb-dob", "sb-ref", "sb-cat", "sb-pwd", "sb-orph", "sb-sport", "sb-exs", "sb-gr", "sb-only"].forEach((id) => $(id).addEventListener("change", draw));
        draw();
      }

      /* 3. पगारानुसार */
      const PR = [["all", "सर्व"], ["a", "₹20,000 पर्यंत"], ["b", "₹20,000 ते ₹30,000"], ["c", "₹30,000 ते ₹45,000"], ["d", "₹45,000 पेक्षा जास्त"]];
      const inR = (v, k) => k === "all" || (k === "a" && v <= 20000) || (k === "b" && v > 20000 && v <= 30000) || (k === "c" && v > 30000 && v <= 45000) || (k === "d" && v > 45000);
      function vPay() {
        const k = ST.pay || "all", L = S.posts.filter((p) => p.pb && inR(p.pb, k)).sort((a, b) => b.pb - a.pb);
        const lj = LIVE.filter(({ j }) => j.payMin && inR(j.payMin, k));
        pane.innerHTML = `<p class="sub">सुरुवातीच्या <b>मूळ वेतनानुसार</b> (Basic Pay) भरती निवडा. प्रत्यक्ष हातात येणारा पगार यापेक्षा जास्त असतो, कारण त्यात महागाई भत्ता, घरभाडे भत्ता, प्रवास भत्ता इत्यादी मिळतात.</p><div class="filters" id="sb-p">${chips("sbp", PR, k)}</div>
          ${lj.length ? `<h3 class="sec">सध्या अर्ज सुरू असलेल्या भरती</h3><div class="hcards">${lj.map(jcard).join("")}</div>` : ""}
          <h3 class="sec">नियमित सरकारी भरती (${num.format(L.length)})</h3><div class="tablebox"><table class="dtable"><thead><tr><th>पद</th><th>शिक्षण</th><th>सुरुवातीचे वेतन</th><th>वय (खुला)</th></tr></thead><tbody>${L.map((p) => `<tr><td>${esc(p.n)}<br><small>${esc(p.b)}</small></td><td>${esc(EDU[p.e])}</td><td><b>₹${num.format(p.pb)}</b><br><small>${esc(p.p)}</small></td><td>${ageTxt(p)}</td></tr>`).join("") || `<tr><td colspan="4">या गटात भरती नाही.</td></tr>`}</tbody></table></div>
          <h3 class="sec">वेतन स्तर समजून घ्या (7 वा वेतन आयोग)</h3><div class="tablebox"><table class="dtable"><thead><tr><th>केंद्र: वेतन स्तर</th><th>सुरुवातीचे मूळ वेतन</th><th>उदाहरण</th></tr></thead><tbody>${[[1, 18000, "MTS, रेल्वे ग्रुप D"], [2, 19900, "LDC, ALP"], [3, 21700, "GD कॉन्स्टेबल, RPF"], [4, 25500, "DEO, CGL सहायक"], [5, 29200, "UDC"], [6, 35400, "JE, उपनिरीक्षक (CPO)"], [7, 44900, "आयकर निरीक्षक, ACIO"], [8, 47600, "CGL (काही पदे)"], [10, 56100, "IAS / IPS (प्रवेश)"]].map(([l, b, x]) => `<tr><td>स्तर ${num.format(l)}</td><td>₹${num.format(b)}</td><td>${x}</td></tr>`).join("")}</tbody></table></div>
          <p class="note">महाराष्ट्रात S-1 ते S-30 अशी वेतनश्रेणी आहे (उदा. पोलीस शिपाई S-7: ₹21,700; तलाठी S-8: ₹25,500; PSI S-14: ₹38,600; उपजिल्हाधिकारी S-20: ₹56,100). बँकांचे वेतन बँक कराराप्रमाणे असते.</p>${asOf}`;
      }

      /* 4. जिल्हानिहाय */
      function vDist() {
        const D = DD.districts || [], pr = LS.get("vd-prof", {}), i = ST.dist != null ? ST.dist : pr.dist != null && pr.dist !== "" ? +pr.dist : "";
        const x = i !== "" ? D[+i] : null, nm = x ? x.mr : "";
        const local = x ? LIVE.filter(({ j }) => (j.region || "").includes(nm) || (j.dist && j.dist[nm])) : [];
        const state = LIVE.filter(({ j }) => /महाराष्ट्र|राज्य/.test(j.region || "") && !local.some((l) => l.j === j)), cen = LIVE.filter(({ j }) => /अखिल भारत/.test(j.region || ""));
        pane.innerHTML = `<div class="mj"><label>जिल्हा<select id="sb-dist"><option value="">जिल्हा निवडा</option>${D.map((z, k) => `<option value="${k}">${esc(z.mr)}</option>`).join("")}</select></label></div>
          ${!x ? `<p class="sub">जिल्हा निवडा: त्या जिल्ह्यातील भरती, जिल्हानिहाय जागा आणि अधिकृत दुवे दिसतील.</p>` : `
          <div class="sb-box"><b>${esc(nm)}</b> (${esc(x.division || "")} विभाग): जिल्ह्यातील भरती <b>${num.format(local.length)}</b> · महाराष्ट्रभर <b>${num.format(state.length)}</b> · अखिल भारत <b>${num.format(cen.length)}</b></div>
          <h3 class="sec">${esc(nm)} जिल्ह्यातील भरती</h3><div class="hcards">${local.map(({ j, s }) => jcard({ j, s }).replace("<h4>", j.dist && j.dist[nm] ? `<p class="sb-ok">या जिल्ह्यात ${num.format(j.dist[nm])} जागा</p><h4>` : "<h4>")).join("") || `<p class="sub">सध्या फक्त या जिल्ह्यासाठीची भरती पोर्टलवर नाही. जिल्हा परिषद, पोलीस घटक, जिल्हा न्यायालय यांच्या जाहिराती आल्यावर त्या इथे जिल्हानिहाय जागांसह दिसतील.</p>`}</div>
          ${state.length ? `<h3 class="sec">महाराष्ट्रभर (या जिल्ह्यातूनही अर्ज करता येतो)</h3><div class="hcards">${state.map(jcard).join("")}</div>` : ""}
          ${cen.length ? `<p><a href="#bharti">अखिल भारतीय ${num.format(cen.length)} भरती पाहा →</a></p>` : ""}
          <h3 class="sec">जिल्ह्यातील भरतीसाठी अधिकृत दुवे</h3><ul class="bullets">${x.site ? `<li><a href="${esc(x.site)}" target="_blank" rel="noopener">${esc(nm)} जिल्हाधिकारी कार्यालय संकेतस्थळ</a>: भरती, कोतवाल, पोलीस पाटील व कंत्राटी पदांच्या सूचना</li>` : ""}<li><a href="https://rojgar.mahaswayam.gov.in" target="_blank" rel="noopener">महास्वयम् रोजगार</a>: जिल्ह्यातील रोजगार मेळावे व खासगी नोकऱ्या</li><li><a href="https://www.mahapolice.gov.in" target="_blank" rel="noopener">महाराष्ट्र पोलीस</a>: पोलीस भरतीतील घटकनिहाय (जिल्हानिहाय) जागा</li><li><a href="#jilha" data-sbj="${esc(String(i))}">${esc(nm)}: जिल्ह्याच्या नोट्स व जिल्ह्यातील भरतीच्या बातम्या →</a></li></ul>`}${asOf}`;
        if (i !== "") $("sb-dist").value = i;
        $("sb-dist").addEventListener("change", (e) => { ST.dist = e.target.value === "" ? null : +e.target.value; save(); const p0 = LS.get("vd-prof", {}); p0.dist = e.target.value; LS.set("vd-prof", p0); vDist(); });
      }

      /* 5. प्रवेशपत्र, उत्तरतालिका, निकाल  +  7. शुद्धिपत्रके */
      const TY = { admit: "🪪 प्रवेशपत्र", key: "🔑 उत्तरतालिका", result: "🏆 निकाल", corr: "📝 शुद्धिपत्रक", notice: "📢 सूचना" };
      const sl = (L) => `<ul class="sb-list">${L.sort((a, b) => (b.d || "0").localeCompare(a.d || "0")).map((x) => `<li class="t-${x.t}"><span class="sb-tag">${TY[x.t]}</span><span class="sb-tag">${esc(x.o)}</span>${x.adv ? `<span class="m">जाहिरात क्र. ${esc(x.adv)}</span>` : ""}<br><b>${esc(x.ti)}</b><br><span class="m">${x.d ? "प्रसिद्ध: " + fmt.format(d(x.d)) + " · " : ""}</span><a href="${esc(x.u)}" target="_blank" rel="noopener">अधिकृत पान (${esc(host(x.u))}) →</a></li>`).join("") || `<li>सध्या नोंद नाही.</li>`}</ul>`;
      const lk = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : "–";
      function vStatus() {
        const k = ST.st || "all", L = S.status.filter((x) => ["admit", "key", "result"].includes(x.t) && (k === "all" || x.t === k));
        pane.innerHTML = `<div class="filters" id="sb-s">${chips("sbs", [["all", "सर्व"], ["admit", "प्रवेशपत्र"], ["key", "उत्तरतालिका"], ["result", "निकाल"]], k)}</div>${sl(L)}
          <h3 class="sec">कोणत्या भरतीचे प्रवेशपत्र, उत्तरतालिका व निकाल कुठे पाहायचे</h3><div class="tablebox"><table class="dtable"><thead><tr><th>भरती संस्था</th><th>प्रवेशपत्र</th><th>उत्तरतालिका</th><th>निकाल</th></tr></thead><tbody>${S.where.map((w) => `<tr><td>${esc(w[0])}</td><td>${lk(w[1], "डाउनलोड पान")}</td><td>${lk(w[2], "उत्तरतालिका")}</td><td>${lk(w[3], "निकाल")}</td></tr>`).join("")}</tbody></table></div>
          <ul class="bullets"><li>प्रवेशपत्र साधारणपणे परीक्षेच्या 7 ते 10 दिवस आधी मिळते. नोंदणी क्रमांक व जन्मतारीख / पासवर्ड जपून ठेवा.</li><li>तात्पुरत्या उत्तरतालिकेवर ठरावीक मुदतीत (शुल्कासह) हरकत नोंदवता येते; त्यानंतर अंतिम उत्तरतालिका येते.</li><li>प्रवेशपत्र, निकाल किंवा नोकरीसाठी पैसे मागणाऱ्या कॉल / मेसेजपासून सावध राहा. फक्त अधिकृत संकेतस्थळ वापरा.</li></ul>${asOf}`;
      }
      function vCorr() {
        const L = S.status.filter((x) => x.t === "corr" || x.t === "notice");
        pane.innerHTML = `<p class="sub"><b>शुद्धिपत्रक (Corrigendum)</b> म्हणजे आधी प्रसिद्ध झालेल्या जाहिरातीतील बदल: पात्रता, पदसंख्या, वयोमर्यादा, परीक्षेची तारीख किंवा अर्जाची मुदत. अर्ज केला असेल तरी शुद्धिपत्रक नक्की वाचा.</p>${sl(L)}
          <h3 class="sec">इतर भरतींची शुद्धिपत्रके कुठे पाहायची</h3><ul class="bullets">${S.where.filter((w) => w[4]).map((w) => `<li>${esc(w[0])}: ${lk(w[4], esc(host(w[4])))}</li>`).join("")}</ul>${asOf}`;
      }

      /* 6. कागदपत्रे */
      function vDocs() {
        const k = ST.doc || "common", D = S.docs.find((x) => x.id === k) || S.docs[0], done = new Set((ST.dd || {})[D.id] || []);
        pane.innerHTML = `<p class="sub">भरतीचा प्रकार निवडा. तुमच्याकडे तयार असलेल्या कागदपत्रांवर टिक करा; तुमची यादी या फोन/ब्राउझरमध्ये जतन राहते.</p><div class="filters" id="sb-d">${chips("sbd", S.docs.map((x) => [x.id, x.t]), D.id)}</div>
          <div class="sb-box"><b>${esc(D.t)}</b><div class="sb-bar"><i style="width:${(done.size / D.i.length) * 100}%"></i></div><span class="m">${num.format(done.size)} / ${num.format(D.i.length)} तयार</span></div>
          <ul class="sb-docs">${D.i.map((t, n) => `<li><label><input type="checkbox" data-sbdc="${n}"${done.has(n) ? " checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul>
          <p><button class="btn" type="button" id="sb-dclr">यादी रिकामी करा</button></p>
          <h3 class="sec">लक्षात ठेवा</h3><ul class="bullets">${S.docTips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul><p><a href="#dakhle">दाखले व प्रमाणपत्रे कुठे व कशी काढायची ते पाहा →</a></p>`;
        pane.querySelector(".sb-docs").addEventListener("change", (e) => { const b = e.target.closest("[data-sbdc]"); if (!b) return; ST.dd = ST.dd || {}; const s = new Set(ST.dd[D.id] || []); b.checked ? s.add(+b.dataset.sbdc) : s.delete(+b.dataset.sbdc); ST.dd[D.id] = [...s]; save(); vDocs(); });
        $("sb-dclr").addEventListener("click", () => { ST.dd = ST.dd || {}; ST.dd[D.id] = []; save(); vDocs(); });
      }

      const V = { edu: vEdu, age: vAge, pay: vPay, dist: vDist, status: vStatus, docs: vDocs, corr: vCorr };
      let cur = "";
      const show = (k) => { if (!V[k]) k = "edu"; cur = k; $("sb-tabs").querySelectorAll("[data-sbt]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sbt === k)); const np = pane.cloneNode(false); pane.replaceWith(np); pane = np; V[k](); };
      $("sb-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-sbt]"); if (!b) return; history.replaceState(null, "", "#smartbharti/" + b.dataset.sbt); show(b.dataset.sbt); });
      document.addEventListener("click", (e) => {
        const b = e.target.closest("#sb-pane [data-sbe], #sb-pane [data-sbp], #sb-pane [data-sbs], #sb-pane [data-sbd]"); if (b) { if (b.dataset.sbe) ST.edu = b.dataset.sbe; if (b.dataset.sbp) ST.pay = b.dataset.sbp; if (b.dataset.sbs) ST.st = b.dataset.sbs; if (b.dataset.sbd) ST.doc = b.dataset.sbd; save(); V[cur](); return; }
        const a = e.target.closest("#sb-pane [data-sbj]"); if (a) setTimeout(() => { const s = $("dist"); if (s) { s.value = a.dataset.sbj; s.dispatchEvent(new Event("change")); } }, 60);
      });
      const fromHash = () => { const h = location.hash.slice(1); if (h.startsWith("smartbharti")) { const k = h.split("/")[1] || cur || "edu"; if (k !== cur) show(k); } };
      window.addEventListener("hashchange", fromHash); show((location.hash.split("/")[1]) && location.hash.startsWith("#smartbharti") ? location.hash.split("/")[1] : "edu");
    }).catch(() => { pane.innerHTML = `<p class="sub">माहिती लोड झाली नाही.</p>`; });
  })();

  /* महाराष्ट्र विशेष: जिल्हा क्विझ */
  (function mgQuiz() {
    const box = $("mg-quiz"); if (!box) return; let off = 0;
    get("data/districts.json").then((dd) => {
      const D = dd.districts.filter((x) => x.division), DIV = [...new Set(D.map((x) => x.division))];
      const all = []; D.forEach((x, i) => {
        const r = rngS(i * 97 + 11), ov = shufS(DIV.filter((v) => v !== x.division), r).slice(0, 3), pos = Math.floor(r() * 4); ov.splice(pos, 0, x.division);
        all.push({ q: `${x.mr} जिल्हा कोणत्या प्रशासकीय विभागात येतो?`, o: ov.map((v) => v + " विभाग"), a: pos, e: `${x.mr} जिल्हा ${x.division} विभागात येतो.` });
        const others = shufS(D.filter((y) => y.division !== x.division), r).slice(0, 3).map((y) => y.mr), p2 = Math.floor(r() * 4); others.splice(p2, 0, x.mr);
        all.push({ q: `खालीलपैकी कोणता जिल्हा ${x.division} विभागात येतो?`, o: others, a: p2, e: `${x.mr} जिल्हा ${x.division} विभागात येतो.` });
        if (x.hq && x.hq !== x.mr) { const h = shufS(D.filter((y) => y !== x && y.hq).map((y) => y.hq), r).filter((v, k, s) => v !== x.hq && s.indexOf(v) === k).slice(0, 3), p3 = Math.floor(r() * 4); h.splice(p3, 0, x.hq); all.push({ q: `${x.mr} जिल्ह्याचे मुख्यालय कोणते?`, o: h, a: p3, e: `${x.mr} जिल्ह्याचे मुख्यालय ${x.hq}.` }); }
      });
      const order = shufS(all, rngS(20261125));
      const draw = () => { const t = dayN() + off, qs = Array.from({ length: 10 }, (_, k) => order[(t * 10 + k) % order.length]);
        box.innerHTML = `<p class="sub">महाराष्ट्रातील ${num.format(D.length)} जिल्हे व ${num.format(DIV.length)} प्रशासकीय विभागांवर आधारित 10 प्रश्न; प्रश्नसंच रोज बदलतो.</p><div class="quiz mcq">${qHTML(qs)}</div><p><button class="btn" type="button" id="mg-next">🔄 आणखी 10 प्रश्न</button></p>`;
        $("mg-next").onclick = () => { off++; draw(); box.scrollIntoView({ block: "start" }); }; };
      draw();
    }).catch(() => { box.innerHTML = `<p class="sub">क्विझ लोड झाली नाही.</p>`; });
  })();

  /* व्याकरण: रोज 10 प्रश्न */
  (function vyak() {
    const box = $("vy-box"); if (!box) return; let off = 0;
    get("data/vishesh.json").then((V) => {
      const M = shufS(V.vyakaran.mr, rngS(31)), E = shufS(V.vyakaran.en, rngS(37));
      const draw = () => { const t = dayN() + off, pick = (A) => Array.from({ length: 5 }, (_, k) => A[(t * 5 + k) % A.length]);
        box.innerHTML = `<h4 style="margin:6px 0">मराठी व्याकरण</h4><div class="quiz mcq">${qHTML(pick(M))}</div><h4 style="margin:12px 0 6px">इंग्रजी व्याकरण (English Grammar)</h4><div class="quiz mcq">${qHTML(pick(E), 5)}</div><p><button class="btn" type="button" id="vy-next">🔄 आणखी 10 प्रश्न</button> <span class="sub" style="margin:0">एकूण ${num.format(M.length + E.length)} प्रश्नांचा संग्रह</span></p>`;
        $("vy-next").onclick = () => { off++; draw(); box.scrollIntoView({ block: "start" }); }; };
      draw();
    }).catch(() => { box.innerHTML = `<p class="sub">प्रश्नसंच लोड झाला नाही.</p>`; });
  })();

  /* शिष्यवृत्ती व सरकारी योजना (योजना कोश, 2026-12-21) */
  (function yk() {
    let pane = $("yk-pane"); if (!pane) return;
    Promise.all([get("data/yojana.json"), get("data/guide.json").catch(() => ({}))]).then(([Y, G]) => {
      const L = Y.yojana, ST = LS.get("vd-yk", {}), save = () => LS.set("vd-yk", ST);
      const CAT = [["open", "खुला"], ["ews", "खुला: आर्थिकदृष्ट्या दुर्बल (EWS)"], ["sebc", "मराठा (SEBC)"], ["kunbi", "कुणबी / मराठा-कुणबी (OBC)"], ["obc", "इतर मागास वर्ग (OBC)"], ["vj", "विमुक्त जाती / भटक्या जमाती (VJNT)"], ["sbc", "विशेष मागास प्रवर्ग (SBC)"], ["sc", "अनुसूचित जाती / नवबौद्ध (SC)"], ["st", "अनुसूचित जमाती (ST)"]];
      const LV = [["s", "शाळा (5 वी ते 10 वी)"], ["h", "11 वी / 12 वी"], ["u", "पदवी / पदविका / ITI"], ["p", "पदव्युत्तर"], ["r", "Ph.D. / संशोधन"], ["a", "परदेशात शिक्षण"], ["j", "स्पर्धा परीक्षा / भरतीची तयारी"]];
      const INC = [[1, "₹1 लाखापर्यंत"], [1.5, "₹1.5 लाखांपर्यंत"], [2.5, "₹2.5 लाखांपर्यंत"], [3.5, "₹3.5 लाखांपर्यंत"], [4.5, "₹4.5 लाखांपर्यंत"], [6, "₹6 लाखांपर्यंत"], [8, "₹8 लाखांपर्यंत"], [99, "₹8 लाखांपेक्षा जास्त"]];
      const INST = { sebc: "सारथी", kunbi: "सारथी (मराठा-कुणबी) किंवा महाज्योती (OBC)", obc: "महाज्योती", vj: "महाज्योती व वनार्टी", sbc: "महाज्योती", sc: "बार्टी (मातंग समाज व 12 पोटजाती: आर्टी)", st: "TRTI", open: "अमृत (उत्पन्न ₹8 लाखांपेक्षा कमी)", ews: "अमृत" };
      const ok = (y, A) => {
        if (A.lv && !(y.lv || []).includes(A.lv)) return false;
        if (y.g === "f" && !A.girl) return false; if (y.d && !A.pwd) return false;
        if (y.inc && A.inc && A.inc > y.inc) return false;
        if (y.cat === "all") return true;
        return y.cat.includes(A.cat) || (A.cat === "ews" && y.cat.includes("open")) || (A.min && y.cat.includes("min"));
      };
      const tag = (t) => `<span class="sb-tag">${esc(t)}</span>`;
      const card = (y) => `<div class="hcard card"><span class="k">${esc(y.c)}</span><h4>${esc(y.n)}</h4><p>${y.inc ? tag("उत्पन्न ≤ ₹" + num.format(y.inc) + " लाख") : ""}${y.g === "f" ? tag("फक्त मुली") : ""}${y.d ? tag("दिव्यांग") : ""}${y.cat === "all" ? tag("सर्व प्रवर्ग") : ""}</p><p><b>कोणासाठी:</b> ${esc(y.w)}</p><p><b>लाभ:</b> ${esc(y.l)}</p>${y.how ? `<p><b>अर्ज कसा:</b> ${esc(y.how)}</p>` : ""}<a class="dl" href="${esc(y.u)}" target="_blank" rel="noopener">अधिकृत संकेतस्थळ →</a></div>`;
      const grid = (arr) => `<div class="hcards">${arr.map(card).join("") || `<p class="sub">काहीही सापडले नाही.</p>`}</div>`;
      const byC = (c) => L.filter((y) => y.c === c);
      const opts = (arr, cur) => arr.map(([k, t]) => `<option value="${esc(k)}"${String(k) === String(cur) ? " selected" : ""}>${esc(t)}</option>`).join("");
      const foot = `<p class="source">माहिती तपासली: ${fmt.format(d(Y.asOf))}. ${esc(Y.note)}</p>`;
      const mine = () => ST.cat ? `<p class="callout">तुमच्या प्रवर्गासाठी (${esc((CAT.find((c) => c[0] === ST.cat) || [])[1] || "")}) प्रशिक्षण संस्था: <b>${esc(INST[ST.cat] || "")}</b>${ST.min ? " · अल्पसंख्याक विद्यार्थ्यांनी केंद्र व राज्य अल्पसंख्याक योजना पाहाव्यात" : ""}</p>` : "";
      const tips = (t, a) => `<div class="sb-box"><h3 class="sec" style="margin-top:0">${esc(t)}</h3><ul class="bullets">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`;

      const V = {
        shodh() {
          const A = Object.assign({ lv: "u", cat: "", inc: 2.5 }, ST);
          pane.innerHTML = `<div class="mj"><label>सध्याचे शिक्षण<select id="yk-lv">${opts(LV, A.lv)}</select></label><label>प्रवर्ग<select id="yk-cat"><option value="">— निवडा —</option>${opts(CAT, A.cat)}</select></label><label>कुटुंबाचे वार्षिक उत्पन्न<select id="yk-inc">${opts(INC, A.inc)}</select></label></div>
            <div class="sb-chk"><label><input type="checkbox" id="yk-girl"${A.girl ? " checked" : ""}> मी विद्यार्थिनी आहे</label><label><input type="checkbox" id="yk-pwd"${A.pwd ? " checked" : ""}> दिव्यांग (40% किंवा अधिक)</label><label><input type="checkbox" id="yk-min"${A.min ? " checked" : ""}> अल्पसंख्याक समाज (मुस्लिम, ख्रिश्चन, बौद्ध, शीख, जैन, पारशी)</label></div>
            <div id="yk-res"></div>`;
          const run = () => {
            Object.assign(ST, { lv: $("yk-lv").value, cat: $("yk-cat").value, inc: +$("yk-inc").value, girl: $("yk-girl").checked, pwd: $("yk-pwd").checked, min: $("yk-min").checked }); save();
            const r = $("yk-res");
            if (!ST.cat) { r.innerHTML = `<p class="sub">तुमचा प्रवर्ग निवडा; मग पात्र योजना येथे दिसतील.</p>`; return; }
            const M = L.filter((y) => ok(y, ST)), C = [...new Set(M.map((y) => y.c))];
            r.innerHTML = `<p class="sb-age">तुम्ही ${num.format(M.length)} योजनांसाठी पात्र दिसता</p>${mine()}` +
              C.map((c) => `<h3 class="sec">${esc(c)} (${num.format(M.filter((y) => y.c === c).length)})</h3>${grid(M.filter((y) => y.c === c))}`).join("") +
              `<p class="note">हा अंदाज उत्पन्न, प्रवर्ग व शिक्षणाच्या मुख्य अटींवर आधारित आहे. गुण, वय, उपस्थिती, अधिवास, नॉन-क्रिमीलेयर व जात वैधता यांसारख्या अटी प्रत्येक योजनेत वेगळ्या असतात; त्या अधिकृत संकेतस्थळावर तपासा.</p>` + foot;
          };
          pane.querySelectorAll("select, input").forEach((x) => x.addEventListener("change", run)); run();
        },
        sanstha() {
          const I = (G && G.institutes) || [];
          pane.innerHTML = `<p class="sub">महाराष्ट्र शासनाच्या या स्वायत्त संस्था विशिष्ट समाजघटकांतील विद्यार्थ्यांना UPSC, MPSC, बँक, पोलीस भरती, JEE / NEET चे मोफत प्रशिक्षण, विद्यावेतन व Ph.D. फेलोशिप देतात. निवड बहुतेक वेळा प्रवेश परीक्षेद्वारे (CET) होते.</p>${mine()}
            <div class="tablebox"><table class="dtable"><thead><tr><th>संस्था</th><th>कोणासाठी</th><th>मुख्यालय</th></tr></thead><tbody>${I.map((i) => `<tr><td><a href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.name)}</a></td><td>${esc(i.for)}</td><td>${esc(i.hq)}</td></tr>`).join("")}</tbody></table></div>
            <div class="inst" style="margin-top:12px">${I.map((i) => `<article><h3>${esc(i.name)}</h3><div class="full">${esc(i.full)} · ${esc(i.hq)}</div><p><b>कोणासाठी:</b> ${esc(i.for)}</p><ul class="bullets">${(i.offers || []).map((o) => `<li>${esc(o)}</li>`).join("")}</ul><p><a class="dl" href="${esc(i.url)}" target="_blank" rel="noopener">अधिकृत संकेतस्थळ →</a>${i.phone ? ` · ${esc(i.phone)}` : ""}</p></article>`).join("")}</div>
            ${tips("अर्ज करताना लक्षात ठेवा", ["एका वेळी एकाच शासकीय संस्थेच्या प्रशिक्षण योजनेचा लाभ घेता येतो.", "जात प्रमाणपत्र, जात वैधता व नॉन-क्रिमीलेयर प्रमाणपत्र अर्जाच्या तारखेला वैध ठेवा.", "जाहिराती साधारण एप्रिल ते जुलै दरम्यान येतात; संस्थेचे संकेतस्थळ नियमित पाहा.", "प्रशिक्षणासाठी कोणालाही पैसे देऊ नका; अर्ज व निवड प्रक्रिया मोफत आहे."])}` + foot;
        },
        coaching() {
          pane.innerHTML = `<p class="sub">स्पर्धा परीक्षा व प्रवेश परीक्षांसाठी शासनाचे मोफत कोचिंग. प्रवर्गानुसार सारथी, बार्टी, महाज्योती, TRTI यांचे प्रशिक्षणही पाहा.</p>${grid(byC("मोफत कोचिंग"))}<h3 class="sec">प्रवर्गनिहाय प्रशिक्षण संस्था</h3>${grid(byC("प्रशिक्षण संस्था"))}` + foot;
        },
        hostel() {
          pane.innerHTML = `<p class="sub">शिक्षणासाठी गावाबाहेर राहणाऱ्या विद्यार्थ्यांसाठी शासकीय वसतिगृहे, आणि वसतिगृहात जागा न मिळाल्यास भोजन-निवासासाठी थेट बँक खात्यात रक्कम देणाऱ्या योजना.</p>
            <div class="tablebox"><table class="dtable"><thead><tr><th>ठिकाण</th><th>स्वाधार (SC), स्वयंम (ST, धनगर), ज्ञानज्योती (VJNT): सुधारित वार्षिक दर</th><th>ज्ञानज्योती (OBC, SBC)</th></tr></thead><tbody><tr><td>मुंबई शहर व उपनगर, नवी मुंबई, ठाणे, पुणे, पिंपरी-चिंचवड, नागपूर</td><td>₹80,000</td><td>₹60,000</td></tr><tr><td>इतर विभागीय शहरे व क वर्ग महानगरपालिका</td><td>₹68,000</td><td>₹51,000</td></tr><tr><td>इतर जिल्हा ठिकाणे</td><td>₹57,000</td><td>₹43,000</td></tr><tr><td>तालुका ठिकाणे</td><td>₹50,000</td><td>₹38,000</td></tr></tbody></table></div>
            ${grid(byC("वसतिगृह"))}${tips("वसतिगृह अर्जासाठी", ["प्रवेश घेतलेल्या महाविद्यालयाचे बोनाफाईड, मागील वर्षाचे गुणपत्रक, उत्पन्न दाखला, जात प्रमाणपत्र व आधार-जोडलेले बँक खाते तयार ठेवा.", "स्वाधार / आधार योजनेसाठी आधी शासकीय वसतिगृहासाठी अर्ज केलेला असावा.", "भाड्याच्या खोलीत राहत असल्यास भाडेकरार किंवा घरमालकाचे पत्र जपून ठेवा."])}` + foot;
        },
        loan() {
          pane.innerHTML = `<p class="sub">शिष्यवृत्ती पुरेशी नसल्यास तारणाशिवाय शैक्षणिक कर्ज आणि त्यावरील व्याज सवलत / परतावा योजना.</p>${grid(byC("शैक्षणिक कर्ज"))}${tips("शैक्षणिक कर्ज घेताना", ["पीएम-विद्यालक्ष्मी पोर्टलवर एकाच अर्जात अनेक बँकांकडे अर्ज करता येतो; प्रत्यक्ष बँकेत फेऱ्या कमी होतात.", "₹7.5 लाखांपर्यंत तारण किंवा जामीनदार मागितला जाऊ नये (केंद्राची पत हमी).", "व्याज सवलत हवी असल्यास उत्पन्नाचा दाखला कर्ज मंजुरीपूर्वीच द्या.", "अभ्यासक्रम संपल्यानंतर साधारण 1 वर्ष सवलत काळ (moratorium) असतो; त्या काळात व्याज वाढते, शक्य असल्यास व्याज भरत राहा.", "जात आधारित महामंडळांच्या व्याज परतावा योजनांसाठी बँकेचे कर्ज मंजुरी पत्र व नियमित हप्ते भरल्याची नोंद आवश्यक."])}` + foot;
        },
        abroad() {
          pane.innerHTML = `<p class="sub">परदेशातील नामांकित विद्यापीठांत पदव्युत्तर पदवी व Ph.D. साठी राज्य व केंद्र शासनाच्या शिष्यवृत्ती. बहुतेक योजनांमध्ये QS जागतिक क्रमवारीतील पहिल्या 200 विद्यापीठांत प्रवेश आणि ₹8 लाखांपर्यंत उत्पन्न आवश्यक.</p>${grid(byC("परदेशी शिक्षण"))}${tips("वेळापत्रक व तयारी", ["आधी परदेशी विद्यापीठात प्रवेश (Offer letter) मिळवा; शिष्यवृत्ती अर्ज साधारण मे-जून मध्ये येतात.", "QS क्रमवारी त्या वर्षीची पाहिली जाते; विद्यापीठ व अभ्यासक्रम दोन्ही पात्र आहेत का ते तपासा.", "पासपोर्ट, GRE / GMAT / IELTS / TOEFL गुण, शिफारसपत्रे आणि उत्पन्न दाखला आधीच तयार ठेवा.", "बहुतेक राज्य योजनांत परत आल्यानंतर ठरावीक वर्षे राज्यात सेवेचे बंधपत्र असते."])}` + foot;
        },
        sarva() {
          const C = [...new Set(L.map((y) => y.c))]; let cat = "";
          pane.innerHTML = `<div class="hsearch"><input id="yk-q" type="search" placeholder="उदा. शिष्यवृत्ती, वसतिगृह, कर्ज, सारथी, scholarship" aria-label="योजना शोधा" autocomplete="off"></div><div class="filters" id="yk-c"><button class="chip" type="button" data-ykc="" aria-pressed="true">सर्व</button>${C.map((c) => `<button class="chip" type="button" data-ykc="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div><p class="sub" id="yk-count"></p><div id="yk-out"></div>` + foot;
          const draw = () => { const ym = BIL.make($("yk-q").value); const R = L.filter((y) => (!cat || y.c === cat) && ym(y.n + " " + y.c + " " + y.w + " " + y.l)); $("yk-count").textContent = `${num.format(R.length)} योजना`; $("yk-out").innerHTML = grid(R); };
          chipTabs("yk-c", "ykc", (c) => { cat = c; draw(); }); $("yk-q").addEventListener("input", draw); draw();
        }
      };
      let cur = "";
      const show = (k) => { if (!V[k]) k = "shodh"; cur = k; $("yk-tabs").querySelectorAll("[data-ykt]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ykt === k)); const np = pane.cloneNode(false); pane.replaceWith(np); pane = np; V[k](); };
      $("yk-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-ykt]"); if (!b) return; history.replaceState(null, "", "#yojanakosh/" + b.dataset.ykt); show(b.dataset.ykt); });
      const fromHash = () => { const h = location.hash.slice(1); if (h.startsWith("yojanakosh")) { const k = h.split("/")[1] || cur || "shodh"; if (k !== cur) show(k); } };
      window.addEventListener("hashchange", fromHash); show(location.hash.startsWith("#yojanakosh/") ? location.hash.split("/")[1] : "shodh");
    }).catch(() => { pane.innerHTML = `<p class="sub">योजना लोड झाल्या नाहीत.</p>`; });
  })();

  /* अभ्यास टायमर */
  (function studyTimer() {
    const box = $("tm-box"); if (!box) return;
    const ST = () => { const s = LS.get("vd-study", {}); return s && typeof s === "object" ? s : {}; };
    const addMin = (m) => { if (m < 1) return; const s = ST(), t = dayN(); s[t] = (s[t] || 0) + m; Object.keys(s).forEach((k) => { if (+k < t - 90) delete s[k]; }); LS.set("vd-study", s); };
    const hm = (m) => m >= 60 ? `${num.format(Math.floor(m / 60))} तास ${num.format(m % 60)} मि.` : `${num.format(m)} मि.`;
    let work = 25, brk = 5, phase = "work", end = 0, left = work * 60, run = null, startedLeft = left;
    const beep = () => { try { const A = new (window.AudioContext || window.webkitAudioContext)(); [0, 0.35, 0.7].forEach((t) => { const o = A.createOscillator(), g = A.createGain(); o.frequency.value = 880; o.connect(g); g.connect(A.destination); g.gain.setValueAtTime(0.25, A.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, A.currentTime + t + 0.3); o.start(A.currentTime + t); o.stop(A.currentTime + t + 0.32); }); } catch (e) {} };
    box.innerHTML = `<div class="filters" id="tm-modes"><button class="chip" type="button" data-tm="25" aria-pressed="true">25 मि. अभ्यास + 5 मि. विश्रांती</button><button class="chip" type="button" data-tm="50" aria-pressed="false">50 मि. अभ्यास + 10 मि. विश्रांती</button></div>
      <div class="tm-face"><span id="tm-ph">अभ्यास</span><b id="tm-t">25:00</b></div>
      <p class="mk-row" style="justify-content:center"><button class="btn primary" type="button" id="tm-go">▶ सुरू करा</button><button class="btn" type="button" id="tm-rs">↺ पुन्हा सुरुवात</button></p>
      <div id="tm-stat"></div>`;
    const show = () => { const s = Math.max(0, Math.round(left)); $("tm-t").textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; $("tm-ph").textContent = phase === "work" ? "📖 अभ्यास" : "☕ विश्रांती"; $("tm-go").textContent = run ? "⏸ थांबवा" : "▶ सुरू करा"; };
    const stat = () => { const s = ST(), t = dayN(), td = s[t] || 0, w = [...Array(7)].map((_, i) => s[t - 6 + i] || 0), tot = w.reduce((a, b) => a + b, 0), mx = Math.max(60, ...w);
      $("tm-stat").innerHTML = `<div class="pg-grid"><div class="pg-c"><b>${hm(td)}</b><span>आजचा अभ्यास</span></div><div class="pg-c"><b>${hm(tot)}</b><span>मागील 7 दिवस</span></div></div><div class="tm-week">${w.map((m, i) => `<div><span style="height:${Math.round((m / mx) * 100)}%"></span><small>${esc(new Intl.DateTimeFormat("mr-IN", { weekday: "short" }).format(fromDayN(t - 6 + i)))}</small></div>`).join("")}</div>`; };
    const logWork = () => { if (phase === "work") addMin(Math.floor((startedLeft - Math.max(0, left)) / 60)); startedLeft = left; };
    const tick = () => { left = (end - Date.now()) / 1000; if (left <= 0) { left = 0; clearInterval(run); run = null; beep();
        if (phase === "work") { addMin(work); phase = "brk"; left = brk * 60; } else { phase = "work"; left = work * 60; }
        startedLeft = left; stat(); } show(); };
    $("tm-go").onclick = () => { if (run) { clearInterval(run); run = null; logWork(); stat(); } else { end = Date.now() + left * 1000; startedLeft = left; run = setInterval(tick, 500); } show(); };
    $("tm-rs").onclick = () => { if (run) { clearInterval(run); run = null; } logWork(); phase = "work"; left = work * 60; startedLeft = left; show(); stat(); };
    chipTabs("tm-modes", "tm", (v) => { if (run) { clearInterval(run); run = null; logWork(); } work = +v; brk = v === "50" ? 10 : 5; phase = "work"; left = work * 60; startedLeft = left; show(); stat(); });
    show(); stat(); window.addEventListener("hashchange", () => { if (location.hash === "#timer") stat(); });
    window.__studyCard = () => { const s = ST(), t = dayN(), td = s[t] || 0, tot = [...Array(7)].reduce((a, _, i) => a + (s[t - i] || 0), 0);
      return `<a class="cd-bar" href="#timer" id="pg-study" style="border-left-color:#2e7d32;background:#e3f3e4;margin-top:10px"><b class="n" style="color:#2e7d32">⏱</b><span><b>अभ्यासाचा वेळ (टायमरनुसार)</b><br><small>आज ${hm(td)} · मागील 7 दिवस ${hm(tot)}</small></span></a>`; };
    const pg = () => { if (location.hash.split("/")[0] !== "#pragati") return; setTimeout(() => { const b = $("pg-box"); if (b && !$("pg-study")) b.insertAdjacentHTML("afterbegin", window.__studyCard()); }, 30); };
    window.addEventListener("hashchange", pg); setTimeout(pg, 500);
  })();

  /* 2026 वार्षिक संकलन */
  (function varshik() {
    const box = document.querySelector("#varshik #vs-box"); if (!box) return;
    get("data/chalu2026.json").then((ch) => {
      const cats = ch.categories.filter((c) => !["who", "es26"].includes(c.id)), tot = cats.reduce((a, c) => a + c.items.length, 0);
      box.innerHTML = `<div id="vs-2027"><p class="sub">२०२७ संकलन लोड होत आहे…</p></div><h3 class="sec">२०२६ वार्षिक संग्रह</h3><div class="pg-grid"><div class="pg-c"><b>${num.format(tot)}</b><span>वन-लायनर / प्रश्नोत्तरे</span></div><div class="pg-c"><b>${num.format(cats.length)}</b><span>विषय</span></div></div>
        <h3 class="sec">200 प्रश्नांची वार्षिक टेस्ट</h3><p><a class="btn primary" href="#catest/y">🎯 वार्षिक टेस्ट सोडवा (200 प्रश्न, 150 मिनिटे)</a> <a class="btn" href="#catest/m">मासिक टेस्ट (100 प्रश्न)</a> <a class="btn" href="#catest/w">साप्ताहिक टेस्ट (50 प्रश्न)</a></p>
        <h3 class="sec">विषयानुसार नोंदी</h3><div class="tablebox"><table class="dtable"><thead><tr><th>विषय</th><th>नोंदी</th></tr></thead><tbody>${cats.map((c) => `<tr><td><a href="#chalu" data-vsc="${esc(c.id)}">${esc(c.name)}</a></td><td>${num.format(c.items.length)}</td></tr>`).join("")}</tbody></table></div>`;
      get("data/chalu2027.json").then(now => { const el = $("vs-2027"); if (!el) return; el.innerHTML = `<h3 class="sec">२०२७ · अद्ययावत संकलन</h3><p class="sub">${num.format(now.categories.reduce((n,c)=>n+c.items.length,0))} अधिकृत स्रोतांसह नोंदी</p><ul>${now.categories.map(c=>`<li><a href="#chalu" data-vsc="${esc(c.id)}">${esc(c.name)}</a> (${num.format(c.items.length)})</li>`).join("")}</ul>`; }).catch(()=>{if($("vs-2027")) $("vs-2027").textContent="२०२७ संग्रह सध्या लोड झाला नाही.";});
      box.addEventListener("click", (e) => { const a = e.target.closest("[data-vsc]"); if (!a) return; setTimeout(() => { const b = document.querySelector(`#ca-tabs [data-cac="${a.dataset.vsc}"]`); if (b) b.click(); }, 80); });
    }).catch(() => { box.innerHTML = `<p class="sub">माहिती लोड झाली नाही.</p>`; });
  })();

  /* ---------- installable app + offline ---------- */
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; $("install").style.display = "inline-flex"; });
  $("install").addEventListener("click", async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice.catch(() => {}); installEvt = null; $("install").style.display = "none"; });
  /* ---------- v140: भरती सूचना, साप्ताहिक लीडरबोर्ड, WhatsApp संदेश ---------- */
  const HASAPI = location.protocol.startsWith("http") && !/claude\.ai|claudeusercontent/.test(location.host);
  const api = (p, body) => fetch(p, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const weekNow = () => Math.floor((Math.floor((Date.now() + 5.5 * 3600e3) / 864e5) + 3) / 7);
  const jobKey = (j) => [j.org, j.post, j.last || j.lastText || ""].join("|");
  const DISTS = get("data/districts.json").then((d) => d.districts || []).catch(() => []);

  /* भरती सूचना: पोर्टलमधील ‘नवीन’ संदेश + फोन notification */
  Promise.all([get("data/portal.json"), DISTS]).then(([p, dd]) => {
    const LV = { "10th": 1, "12th": 2, graduate: 3 }, todayS = new Date().toISOString().slice(0, 10);
    const prof = () => { const pr = LS.get("vd-prof", {}); return { edu: +pr.edu || 0, dist: pr.dist !== "" && pr.dist != null && dd[+pr.dist] ? dd[+pr.dist].mr : "" }; };
    const matches = () => { const { edu, dist } = prof(); return (p.jobs || []).filter((j) => (!j.last || j.last >= todayS) && (!edu || (LV[j.level] || 1) <= edu) && (!dist || /अखिल भारत|महाराष्ट्र|राज्य/.test(j.region || "") || (j.region || "").includes(dist))); };
    let seen = LS.get("vd-jseen", null);
    if (!seen) { seen = (p.jobs || []).map(jobKey); LS.set("vd-jseen", seen); }
    function banner() {
      const old = $("ja-new"); if (old) old.remove();
      if (!LS.get("vd-prof", {}).edu) return;
      const nw = matches().filter((j) => !seen.includes(jobKey(j)));
      if (!nw.length || location.hash.startsWith("#majhyanokrya")) return;
      const home = $("home"); if (!home) return;
      home.firstElementChild.insertAdjacentHTML("afterend", `<a id="ja-new" href="#majhyanokrya">🔔 <b>तुमच्यासाठी ${num.format(nw.length)} नवीन भरती!</b> ${esc(nw.slice(0, 2).map((j) => j.org).join(", "))}${nw.length > 2 ? " इत्यादी" : ""} · पाहा →</a>`);
      document.querySelectorAll('#bbar a[data-bb="bharti"] span, #groups a[data-grp="job"]').forEach((x) => { if (!x.querySelector(".nbd")) x.insertAdjacentHTML("beforeend", `<i class="nbd" aria-label="नवीन"></i>`); });
    }
    const markSeen = () => { if (location.hash.startsWith("#majhyanokrya")) { seen = [...new Set(seen.concat((p.jobs || []).map(jobKey)))].slice(-600); LS.set("vd-jseen", seen); const b = $("ja-new"); if (b) b.remove(); } };
    window.addEventListener("hashchange", () => { markSeen(); banner(); }); markSeen(); banner();

    const row = $("ja-row"), msg = $("ja-msg"); if (!row) return;
    const canPush = HASAPI && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent), standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    const b64 = (s) => { const t = (s + "=".repeat((4 - (s.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"); return Uint8Array.from(atob(t), (c) => c.charCodeAt(0)); };
    const send = async (sub) => { const { edu, dist } = prof(); await api("/api/sub", { sub: sub.toJSON(), edu: edu || 3, dist }); };
    async function current() { try { const r = await navigator.serviceWorker.ready; return await r.pushManager.getSubscription(); } catch (e) { return null; } }
    async function draw() {
      if (!canPush) {
        row.innerHTML = "";
        msg.textContent = !HASAPI ? "फोनवरील सूचना shivdisha.in वरच चालतात." : ios && !standalone ? "iPhone वर सूचना मिळवण्यासाठी: Safari मध्ये ‘Share’ → ‘Add to Home Screen’ करा, होम स्क्रीनवरील शिवदिशा उघडा आणि येथे परत ‘सूचना सुरू करा’ दाबा." : "या ब्राउझरमध्ये फोन सूचना चालत नाहीत. Android वर Chrome वापरा. तरीही पोर्टल उघडल्यावर नवीन भरतीचा संदेश दिसेल.";
        return;
      }
      const sub = await current();
      if (sub && Notification.permission === "granted") { row.innerHTML = `<button class="chip" type="button" id="ja-off">🔕 सूचना बंद करा</button>`; msg.textContent = "✅ सूचना सुरू आहेत. शिक्षण किंवा जिल्हा बदलला तर तो आपोआप जतन होतो."; }
      else if (Notification.permission === "denied") { row.innerHTML = ""; msg.textContent = "तुम्ही या साइटच्या सूचना ब्लॉक केल्या आहेत. ब्राउझरच्या सेटिंगमध्ये (🔒 चिन्ह → Notifications → Allow) परवानगी द्या आणि पान पुन्हा उघडा."; }
      else { row.innerHTML = `<button class="chip" type="button" id="ja-on" aria-pressed="false">🔔 सूचना सुरू करा</button>`; msg.textContent = ""; }
    }
    row.addEventListener("click", async (e) => {
      if (e.target.id === "ja-on") {
        if (!LS.get("vd-prof", {}).edu) { msg.textContent = "आधी वर शिक्षण व जिल्हा निवडा, मग सूचना सुरू करा."; return; }
        msg.textContent = "सुरू करत आहे…";
        try {
          if ((await Notification.requestPermission()) !== "granted") return draw();
          const reg = await navigator.serviceWorker.ready, k = await api("/api/vapid");
          const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(k.key) }));
          await send(sub); draw();
        } catch (err) { msg.textContent = "सूचना सुरू झाल्या नाहीत. इंटरनेट तपासून पुन्हा प्रयत्न करा."; }
      }
      if (e.target.id === "ja-off") { const sub = await current(); if (sub) { try { await api("/api/unsub", { endpoint: sub.endpoint }); } catch (err) {} await sub.unsubscribe(); } draw(); }
    });
    let tm; ["mj-edu", "mj-dist"].forEach((id) => $(id) && $(id).addEventListener("change", () => { clearTimeout(tm); tm = setTimeout(async () => { if (canPush && Notification.permission === "granted") { const sub = await current(); if (sub) send(sub).catch(() => {}); } banner(); }, 400); }));
    draw();
  }).catch(() => {});

  /* साप्ताहिक लीडरबोर्ड */
  (function leaderboard() {
    const join = $("lb-join"), out = $("lb-out"); if (!join) return;
    let tab = "all", DD = [];
    const me = () => LS.get("vd-lb", null);
    const tot = () => { const t = LS.get("vd-lb-wk", {}); return t.wk === weekNow() ? t : { wk: weekNow(), r: 0, n: 0 }; };
    const push = (n) => { const m = me(), t = tot(); if (!m || !HASAPI || !t.n) return Promise.resolve(); return api("/api/lb", { id: m.id, nick: m.nick, dist: m.dist, wk: t.wk, r: t.r, n: t.n }).catch(() => { if (n && n < 4) setTimeout(() => push(n + 1), (5 + Math.random() * 15) * 1000 * n); }); };
    /* टेस्टचे गुण 40 सेकंदांत विखरून पाठवतो (50,000 जणांची टेस्ट एकाच क्षणी संपू शकते); पान लपले किंवा लीडरबोर्ड उघडला तर लगेच */
    let lbT = 0; const flush = (n) => { clearTimeout(lbT); lbT = 0; return push(n); };
    window.__lbAdd = (r, n) => { const t = tot(); t.r += r; t.n += n; LS.set("vd-lb-wk", t); if (!HASAPI || !me() || lbT) return; const w = Math.random() * 40000; window.__lbPend = Date.now() + w; lbT = setTimeout(() => flush(1), w); };
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && lbT) flush(1); });
    function drawJoin() {
      const m = me(), t = tot();
      if (!HASAPI) { join.innerHTML = `<p class="sub">लीडरबोर्ड shivdisha.in वरच दिसतो.</p>`; return; }
      if (m) join.innerHTML = `<span>तुम्ही: <b>${esc(m.nick)}</b> (${esc((DD[m.dist] || {}).mr || "")}) · या आठवड्यात <b>${num.format(t.r)}</b> / ${num.format(t.n)} बरोबर</span><button class="chip" type="button" id="lb-edit">✏️ बदला</button><button class="chip" type="button" id="lb-leave">सहभाग थांबवा</button>`;
      else join.innerHTML = `<span><b>सहभागी व्हा:</b></span><input id="lb-nick" maxlength="20" placeholder="टोपणनाव (उदा. राहुल_पुणे)" aria-label="टोपणनाव"><select id="lb-dist" aria-label="जिल्हा"><option value="">जिल्हा निवडा</option>${DD.map((x, i) => `<option value="${i}">${esc(x.mr)}</option>`).join("")}</select><button class="chip" type="button" id="lb-go">सहभागी व्हा</button><span class="sub" id="lb-err"></span>`;
    }
    join.addEventListener("click", (e) => {
      if (e.target.id === "lb-go") {
        const nick = $("lb-nick").value.replace(/[<>&"'`]/g, "").trim(), d = $("lb-dist").value;
        if (nick.length < 2 || d === "") { $("lb-err").textContent = "टोपणनाव (किमान 2 अक्षरे) व जिल्हा दोन्ही भरा. खरे पूर्ण नाव देऊ नका."; return; }
        const old = me() || LS.get("vd-lb-old", null); LS.set("vd-lb", { id: (old && old.id) || [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(36).padStart(2, "0")).join("").slice(0, 20), nick, dist: +d });
        drawJoin(); push().then(fresh);
      }
      if (e.target.id === "lb-edit") { const m = me(); LS.set("vd-lb", null); drawJoin(); $("lb-nick").value = m.nick; $("lb-dist").value = m.dist; LS.set("vd-lb-old", m); }
      if (e.target.id === "lb-leave") { LS.set("vd-lb", null); drawJoin(); load(); }
    });
    const rows = (list) => `<table class="lb-t"><thead><tr><th>क्र.</th><th>टोपणनाव</th><th>जिल्हा</th><th class="n">बरोबर उत्तरे</th></tr></thead><tbody>${list.map((x) => `<tr class="${x.me ? "me" : ""}"><td>${x.rank <= 3 ? ["🥇", "🥈", "🥉"][x.rank - 1] : num.format(x.rank)}</td><td>${esc(x.nick)}</td><td>${esc((DD[x.dist] || {}).mr || "")}</td><td class="n">${num.format(x.r)} / ${num.format(x.n)}</td></tr>`).join("")}</tbody></table>`;
    const fresh = () => { load(); setTimeout(() => { if (location.hash.startsWith("#leaderboard")) load(); }, 17000); }; /* क्रमवारी सर्व्हरवर दर 15 सेकंदांनी बदलते */
    async function load() {
      if (!HASAPI) { out.innerHTML = ""; return; }
      const m = me(), wk = tab === "prev" ? weekNow() - 1 : weekNow();
      let d; try { d = await api(`/api/lb?wk=${wk}&me=${m ? m.id : ""}`); } catch (e) { out.innerHTML = `<p class="sub">लीडरबोर्ड आत्ता लोड झाला नाही. थोड्या वेळाने पुन्हा पाहा.</p>`; return; }
      const mine = d.top.find((x) => x.me);
      const head = mine ? `<p class="lb-me">तुमचा क्रमांक: <b>${num.format(mine.rank)}</b> / ${num.format(d.top.length)}</p>` : "";
      if (tab === "dists") { out.innerHTML = d.dists.length ? `<table class="lb-t"><thead><tr><th>क्र.</th><th>जिल्हा</th><th class="n">विद्यार्थी</th><th class="n">एकूण बरोबर उत्तरे</th></tr></thead><tbody>${d.dists.map((x, i) => `<tr class="${m && m.dist === x.dist ? "me" : ""}"><td>${num.format(i + 1)}</td><td>${esc((DD[x.dist] || {}).mr || "")}</td><td class="n">${num.format(x.players)}</td><td class="n">${num.format(x.r)}</td></tr>`).join("")}</tbody></table>` : `<p class="sub">या आठवड्यात अजून कोणीही सहभागी झालेले नाही. पहिले तुम्ही व्हा!</p>`; return; }
      let list = d.top; if (tab === "dist") { if (!m) { out.innerHTML = `<p class="sub">‘माझा जिल्हा’ पाहण्यासाठी वर सहभागी व्हा.</p>`; return; } list = list.filter((x) => x.dist === m.dist).map((x, i) => ({ ...x, rank: i + 1 })); }
      out.innerHTML = list.length ? head + rows(list.slice(0, 100)) : `<p class="sub">${tab === "prev" ? "मागील आठवड्याची क्रमवारी उपलब्ध नाही." : "या आठवड्यात अजून कोणीही सहभागी झालेले नाही. टेस्ट द्या आणि पहिले या!"}</p>`;
    }
    $("lb-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-lbt]"); if (!b) return; tab = b.dataset.lbt; $("lb-tabs").querySelectorAll("[data-lbt]").forEach((x) => x.setAttribute("aria-pressed", x === b)); load(); });
    let loaded = false; const go = () => { if (location.hash.startsWith("#leaderboard")) { drawJoin(); if (!loaded || lbT) { loaded = true; flush().then(fresh); } else load(); } };
    DISTS.then((d) => { DD = d; drawJoin(); go(); }); window.addEventListener("hashchange", go);
  })();


  /* ================= अभ्यास प्रोत्साहन: स्ट्रीक, रोजचे लक्ष्य, बॅज, साप्ताहिक आव्हान, प्रमाणपत्र, मासिक अहवाल (2026-12-21) ================= */
  (function protsahan() {
    const box = $("pr-box"); if (!box) return;
    const K = "vd-pr";
    const P = () => { const p = LS.get(K, null), o = p && typeof p === "object" && !Array.isArray(p) ? p : {}; o.g = o.g && o.g.q ? o.g : { q: 20, m: 30 }; o.log = o.log && typeof o.log === "object" ? o.log : {}; o.b = o.b && typeof o.b === "object" ? o.b : {}; o.wc = o.wc && typeof o.wc === "object" ? o.wc : {}; o.best = o.best || 0; return o; };
    const wkOf = (d) => Math.floor((d + 3) / 7);
    const MON = new Intl.DateTimeFormat("mr-IN", { month: "long", year: "numeric" });
    const DM = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
    const DMY = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "long", year: "numeric" });
    const WD = ["सोम", "मंगळ", "बुध", "गुरु", "शुक्र", "शनि", "रवि"];
    const hm = (m) => m >= 60 ? `${num.format(Math.floor(m / 60))} तास${m % 60 ? " " + num.format(m % 60) + " मि." : ""}` : `${num.format(m)} मि.`;
    const ymOf = (n) => { const d = fromDayN(n); return d.getFullYear() * 100 + d.getMonth() + 1; };
    const ymName = (k) => MON.format(new Date(Math.floor(k / 100), (k % 100) - 1, 15));
    const isoDay = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ""); return m ? dayN(new Date(+m[1], +m[2] - 1, +m[3])) : null; };
    const arr = (k) => { const v = LS.get(k, []); return Array.isArray(v) ? v : []; };
    const obj = (k) => { const v = LS.get(k, {}); return v && typeof v === "object" ? v : {}; };
    const pct = (a, b) => (b > 0 ? Math.min(100, Math.round((a * 100) / b)) : 0);
    const userName = () => { try { const u = JSON.parse(localStorage.getItem("vd-g-user") || "null"); return (u && u.name) || ""; } catch (e) { return ""; } };

    /* ---- रोजची नोंद: log[dayN] = [प्रश्न, बरोबर, अभ्यास मिनिटे, खुणा] ; खुणा: 1 = प्रश्न-लक्ष्य, 2 = वेळ-लक्ष्य, 4 = रोजचा डोस ---- */
    const ok = (L, d) => !!(L[d] && L[d][3]);
    function streakOf(L, t) {
      let d = ok(L, t) ? t : t - 1, n = 0; const fz = new Set(), used = [];
      for (let guard = 0; guard < 2000; guard++) {
        if (ok(L, d)) { n++; d--; continue; }
        const w = wkOf(d);
        if ((n > 0 || d === t - 1) && !fz.has(w) && ok(L, d - 1)) { fz.add(w); used.push(d); d--; continue; }
        break;
      }
      return { n, used, live: ok(L, t), fzWeek: fz.has(wkOf(t)) };
    }
    function bestOf(L) {
      const ks = Object.keys(L).map(Number).filter((d) => ok(L, d)).sort((a, b) => a - b); let best = 0, run = 0, prev = null;
      ks.forEach((d) => { run = prev != null && d === prev + 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; });
      return best;
    }
    function stats(p, t) {
      const L = p.log, ks = Object.keys(L).map(Number), A = obj("vd-ans"), sTot = Object.values(A.s || {}).reduce((a, x) => a + (x.r || 0) + (x.w || 0), 0);
      const mk = arr("vd-mk-hist"), ct = ["vd-ct-hist", "vd-ct-hist-w", "vd-ct-hist-m", "vd-ct-hist-y"].reduce((a, k) => a + arr(k).length, 0);
      const pyq = ["vd-pq-hist", "vd-rs-hist", "vd-gq-hist", "vd-gb-hist", "vd-mx-hist", "vd-up-hist", "vd-cd-hist", "vd-rr-hist"].reduce((a, k) => a + Object.keys(obj(k)).length, 0) + arr("vd-pjt-hist").length;
      const mon = {}; ks.forEach((d) => { if (ok(L, d)) { const k = ymOf(d); mon[k] = (mon[k] || 0) + 1; } });
      const sk = streakOf(L, t);
      return { st: sk.n, best: Math.max(p.best || 0, sk.n), days: ks.filter((d) => ok(L, d)).length, full: ks.filter((d) => (L[d][3] & 3) === 3).length,
        q: Math.max(ks.reduce((a, d) => a + (L[d][0] || 0), 0), sTot), m: ks.reduce((a, d) => a + (L[d][2] || 0), 0),
        mk: mk.length, mkBest: mk.reduce((a, h) => Math.max(a, pct(h.sc, h.t)), 0), ct, pyq, lb: !!LS.get("vd-lb", null), lq: arr("vd-lq-hist").length,
        wc: Object.keys(p.wc).length, mon: Math.max(0, ...Object.values(mon)), monMap: mon };
    }

    /* ---- बॅज ---- */
    const BADGES = [
      ["first", "🌱", "पहिले पाऊल", "पहिला अभ्यास-दिवस पूर्ण", (s) => [s.days, 1]],
      ["s3", "🔥", "तीन दिवसांची ठिणगी", "सलग 3 दिवस अभ्यास", (s) => [s.best, 3]],
      ["s7", "🗓️", "सप्ताहवीर", "सलग 7 दिवस अभ्यास", (s) => [s.best, 7]],
      ["s15", "🏅", "पंधरवडा योद्धा", "सलग 15 दिवस अभ्यास", (s) => [s.best, 15]],
      ["s30", "🏆", "महिनाभर अखंड", "सलग 30 दिवस अभ्यास", (s) => [s.best, 30]],
      ["s100", "👑", "शतकवीर", "सलग 100 दिवस अभ्यास", (s) => [s.best, 100]],
      ["q100", "✍️", "शतक प्रश्नांचे", "100 प्रश्न सोडवले", (s) => [s.q, 100]],
      ["q1000", "📚", "हजारी सराव", "1,000 प्रश्न सोडवले", (s) => [s.q, 1000]],
      ["q5000", "🧠", "प्रश्नसम्राट", "5,000 प्रश्न सोडवले", (s) => [s.q, 5000]],
      ["q10000", "💎", "दहा हजारी", "10,000 प्रश्न सोडवले", (s) => [s.q, 10000]],
      ["h10", "⏱️", "10 तास साधना", "टायमरने 10 तास अभ्यास", (s) => [s.m, 600]],
      ["h50", "⌛", "50 तास तपश्चर्या", "टायमरने 50 तास अभ्यास", (s) => [s.m, 3000]],
      ["h100", "🕰️", "100 तास अभ्यासयोगी", "टायमरने 100 तास अभ्यास", (s) => [s.m, 6000]],
      ["f7", "⭐", "लक्ष्यवेधी", "7 दिवस पूर्ण लक्ष्य (प्रश्न + वेळ दोन्ही)", (s) => [s.full, 7]],
      ["f30", "🌟", "अचूक नियोजक", "30 दिवस पूर्ण लक्ष्य", (s) => [s.full, 30]],
      ["mon20", "📅", "नियमित महिना", "एका महिन्यात 20 अभ्यास-दिवस", (s) => [s.mon, 20]],
      ["mk1", "📝", "पहिली परीक्षा", "पहिली पूर्ण सराव परीक्षा दिली", (s) => [s.mk, 1]],
      ["mk80", "🎯", "80% क्लब", "पूर्ण सराव परीक्षेत 80% किंवा जास्त", (s) => [s.mkBest, 80]],
      ["ct10", "📰", "चालू घडामोडी जाणकार", "चालू घडामोडी टेस्ट 10 वेळा दिली", (s) => [s.ct, 10]],
      ["pyq5", "📜", "प्रश्नपत्रिका अभ्यासक", "मागील 5 प्रश्नपत्रिका सोडवल्या", (s) => [s.pyq, 5]],
      ["wc1", "🥉", "आव्हानवीर", "एक साप्ताहिक आव्हान पूर्ण", (s) => [s.wc, 1]],
      ["wc4", "🥇", "आव्हान विजेता", "4 साप्ताहिक आव्हाने पूर्ण", (s) => [s.wc, 4]],
      ["lb", "🤝", "स्पर्धक", "साप्ताहिक लीडरबोर्डमध्ये सहभागी", (s) => [s.lb ? 1 : 0, 1]],
      ["lq", "👥", "गट अभ्यासक", "मित्रांसोबत Live Quiz खेळली", (s) => [s.lq, 1]],
    ];

    /* ---- साप्ताहिक आव्हाने ---- */
    const CH = [
      ["d5", "या आठवड्यात 5 अभ्यास-दिवस पूर्ण करा", (w) => [w.days, 5], "#protsahan"],
      ["q300", "या आठवड्यात 300 प्रश्न सोडवा", (w) => [w.q, 300], "#sarav"],
      ["m300", "अभ्यास टायमरने 5 तास अभ्यास करा", (w) => [w.m, 300], "#timer"],
      ["s3", "3 दिवस ⭐ पूर्ण लक्ष्य (प्रश्न + वेळ दोन्ही)", (w) => [w.full, 3], "#protsahan"],
      ["ct4", "4 दिवस दैनिक चालू घडामोडी टेस्ट द्या", (w) => [w.ct, 4], "#catest"],
      ["mk2", "2 पूर्ण सराव परीक्षा द्या", (w) => [w.mk, 2], "#pariksha"],
      ["r150", "150 बरोबर उत्तरे मिळवा", (w) => [w.r, 150], "#sarav"],
    ];
    const chOf = (wk) => { const o = ((wk % 7) + 7) % 7; return [CH[o], CH[(o + 2) % 7], CH[(o + 4) % 7]]; };
    function weekStats(p, wk) {
      const L = p.log, a = wk * 7 - 3, b = a + 6, w = { days: 0, full: 0, q: 0, r: 0, m: 0, ct: 0, mk: 0 };
      for (let d = a; d <= b; d++) { const e = L[d]; if (!e) continue; if (e[3]) w.days++; if ((e[3] & 3) === 3) w.full++; w.q += e[0] || 0; w.r += e[1] || 0; w.m += e[2] || 0; }
      w.ct = new Set(arr("vd-ct-hist").map((h) => h.day).filter((d) => d >= a && d <= b)).size;
      w.mk = arr("vd-mk-hist").map((h) => isoDay(h.d)).filter((d) => d != null && d >= a && d <= b).length;
      return w;
    }
    const weekDone = (p, wk) => chOf(wk).every((c) => { const [v, g] = c[2](weekStats(p, wk)); return v >= g; });

    /* ---- सिंक: इतर विभागांतील नोंदींवरून आजची स्थिती ---- */
    let toastQ = [], toastOn = false;
    function toast(msg) {
      toastQ.push(msg); if (toastOn) return;
      let el = $("pr-toast"); if (!el) { document.body.insertAdjacentHTML("beforeend", `<div id="pr-toast" role="status" aria-live="polite"></div>`); el = $("pr-toast"); }
      const next = () => { const m = toastQ.shift(); if (!m) { toastOn = false; return; } toastOn = true; el.innerHTML = m; el.classList.add("on"); setTimeout(() => { el.classList.remove("on"); setTimeout(next, 400); }, 3800); };
      next();
    }
    function sync() {
      const p = P(), before = JSON.stringify(p), t = dayN(), A = obj("vd-ans"), AD = A.d || {}, S = obj("vd-study"), dz = obj("vd-dose"), L = p.log;
      if (!p.init) { const st = LS.get("vd-streak", null); if (st && st.last && st.n > 0) for (let i = 0; i < Math.min(st.n, 400); i++) { const d = st.last - i, e = L[d] || [0, 0, 0, 0]; e[3] |= 4; L[d] = e; } p.init = 1; }
      if (!p.uid) p.uid = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => b.toString(16).padStart(2, "0")).join("");
      const wasToday = L[t] ? L[t][3] : 0;
      new Set([t, ...Object.keys(AD).map(Number), ...Object.keys(S).map(Number)]).forEach((d) => {
        if (!(d <= t && d > t - 120)) return;
        const a = AD[d] || {}, q = (a.r || 0) + (a.w || 0), m = +S[d] || 0, e = (L[d] || [0, 0, 0, 0]).slice();
        e[0] = Math.max(e[0] || 0, q); e[1] = Math.max(e[1] || 0, a.r || 0); e[2] = Math.max(e[2] || 0, m);
        if (e[0] >= p.g.q) e[3] |= 1; if (e[2] >= p.g.m) e[3] |= 2;
        if (d === t && dz.day === t && dz.n && dz.q && dz.c) e[3] |= 4;
        if (e[0] || e[2] || e[3]) L[d] = e;
      });
      const sk = streakOf(L, t); p.best = Math.max(p.best || 0, sk.n, bestOf(L));
      if (!wasToday && L[t] && L[t][3] && p.bInit) toast(`🔥 आजचा अभ्यास-दिवस पूर्ण! सलग ${num.format(sk.n)} दिवस`);
      if (L[t] && (L[t][3] & 3) === 3 && !(p.fullT === t)) { if (p.bInit) toast("⭐ आजचे पूर्ण लक्ष्य (प्रश्न + वेळ) साध्य! शाबास!"); p.fullT = t; }
      /* साप्ताहिक आव्हान (मागील 8 आठवडे पुन्हा तपासले जातात) */
      const wn = wkOf(t);
      for (let w = wn - 8; w <= wn; w++) if (!p.wc[w] && weekDone(p, w)) { p.wc[w] = t; if (p.bInit && w === wn) toast("🏆 या आठवड्याचे सर्व आव्हान पूर्ण! बॅज मिळाला."); }
      /* बॅज */
      const s = stats(p, t);
      BADGES.forEach(([id, ic, nm, , f]) => { const [v, g] = f(s); if (v >= g && !p.b[id]) { p.b[id] = t; if (p.bInit) toast(`${ic} नवीन बॅज मिळाला: <b>${esc(nm)}</b>`); } });
      p.bInit = 1;
      Object.keys(L).forEach((d) => { if (+d < t - 800) delete L[d]; });
      if (JSON.stringify(p) !== before) LS.set(K, p);
      /* जुन्या "सलग दिवस" (रोजचा डोस, माझी प्रगती) साठी तीच संख्या */
      const old = LS.get("vd-streak", { last: 0, n: 0, best: 0 }) || {}, ns = { last: sk.live ? t : sk.n ? t - 1 : old.last || 0, n: sk.n, best: Math.max(old.best || 0, p.best) };
      if (ns.last !== old.last || ns.n !== old.n || ns.best !== old.best) LS.set("vd-streak", ns);
      return { p, t, sk, s };
    }

    /* ---- प्रतिमा (प्रमाणपत्र / बॅज / अहवाल) ---- */
    const FONT = '"Noto Serif Devanagari", "Mukta", serif', FB = '"Mukta", "Noto Sans Devanagari", sans-serif';
    const fontsReady = () => (document.fonts ? Promise.all([document.fonts.load(`700 40px "Noto Serif Devanagari"`), document.fonts.load(`600 40px "Noto Serif Devanagari"`), document.fonts.load(`700 30px "Mukta"`), document.fonts.load(`400 30px "Mukta"`)]).catch(() => {}) : Promise.resolve());
    let LOGO = null; const logo = () => LOGO || (LOGO = new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = "assets/shivdisha-logo.svg"; }));
    function wrap(ctx, text, x, y, maxW, lh) {
      const words = String(text).split(/\s+/); let line = "", yy = y;
      words.forEach((w) => { const tst = line ? line + " " + w : w; if (ctx.measureText(tst).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; } else line = tst; });
      if (line) ctx.fillText(line, x, yy); return yy;
    }
    const certNo = (id, uid) => { let h = 5381; for (const c of id + "|" + uid) h = ((h << 5) + h + c.codePointAt(0)) | 0; return "SD-" + (h >>> 0).toString(36).toUpperCase().padStart(7, "0"); };
    async function drawCert(c) {
      await fontsReady(); const lg = await logo();
      const W = 1600, H = 1130, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
      x.fillStyle = "#fffaf2"; x.fillRect(0, 0, W, H);
      const g = x.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 900); g.addColorStop(0, "rgba(255,225,184,0)"); g.addColorStop(1, "rgba(255,200,140,.35)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = "#c2500a"; x.lineWidth = 22; x.strokeRect(24, 24, W - 48, H - 48);
      x.strokeStyle = "#e9a13b"; x.lineWidth = 4; x.strokeRect(54, 54, W - 108, H - 108);
      x.lineWidth = 1.5; x.strokeRect(66, 66, W - 132, H - 132);
      [[66, 66], [W - 66, 66], [66, H - 66], [W - 66, H - 66]].forEach(([cx, cy]) => { x.fillStyle = "#c2500a"; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.fill(); x.fillStyle = "#ffe1b8"; x.beginPath(); x.arc(cx, cy, 6, 0, 7); x.fill(); });
      x.textAlign = "center"; x.textBaseline = "alphabetic";
      if (lg) try { x.drawImage(lg, W / 2 - 60, 92, 120, 120); } catch (e) {}
      x.fillStyle = "#c8460a"; x.font = `700 66px ${FONT}`; x.fillText("शिवदिशा", W / 2, lg ? 282 : 200);
      x.fillStyle = "#6e5643"; x.font = `italic 400 26px ${FB}`; x.fillText("विद्यार्थ्याच्या आयुष्याला योग्य दिशादर्शक पोर्टल", W / 2, lg ? 322 : 240);
      x.fillStyle = "#2a1709"; x.font = `700 58px ${FONT}`; x.fillText(c.title || "अभ्यास पूर्णता प्रमाणपत्र", W / 2, 420);
      x.fillStyle = "#e9a13b"; x.fillRect(W / 2 - 160, 440, 320, 4);
      x.fillStyle = "#4a3322"; x.font = `400 32px ${FB}`; x.fillText("हे प्रमाणपत्र अभिमानाने प्रदान करण्यात येत आहे", W / 2, 510);
      x.fillStyle = "#c2500a"; x.font = `700 74px ${FONT}`; x.fillText(c.name, W / 2, 610);
      const nw = Math.min(900, Math.max(360, x.measureText(c.name).width + 80)); x.strokeStyle = "#c2500a"; x.lineWidth = 2; x.beginPath(); x.moveTo(W / 2 - nw / 2, 636); x.lineTo(W / 2 + nw / 2, 636); x.stroke();
      x.fillStyle = "#2a1709"; x.font = `400 34px ${FB}`; const ly = wrap(x, c.text, W / 2, 700, 1200, 50);
      x.fillStyle = "#4a3322"; x.font = `400 28px ${FB}`; wrap(x, "सातत्य, शिस्त आणि परिश्रम यांबद्दल हार्दिक अभिनंदन व पुढील यशासाठी शुभेच्छा!", W / 2, ly + 60, 1200, 40);
      /* शिक्का */
      const sx = W / 2, sy = 940; x.fillStyle = "#c2500a"; x.beginPath(); x.arc(sx, sy, 78, 0, 7); x.fill(); x.strokeStyle = "#ffe1b8"; x.lineWidth = 3; x.beginPath(); x.arc(sx, sy, 66, 0, 7); x.stroke();
      x.fillStyle = "#fff"; x.font = `700 30px ${FONT}`; x.fillText("शिवदिशा", sx, sy - 4); x.font = `500 20px ${FB}`; x.fillText(c.seal || "अभ्यास सन्मान", sx, sy + 28);
      x.textAlign = "left"; x.fillStyle = "#2a1709"; x.font = `500 26px ${FB}`; x.fillText("दिनांक: " + c.date, 130, 960); x.fillStyle = "#6e5643"; x.font = `400 22px ${FB}`; x.fillText("shivdisha.in", 130, 996);
      x.textAlign = "right"; x.fillStyle = "#2a1709"; x.font = `500 26px ${FB}`; x.fillText("प्रमाणपत्र क्र.: " + c.no, W - 130, 960); x.fillStyle = "#6e5643"; x.font = `400 22px ${FB}`; x.fillText("पोर्टलवरील स्वतःच्या अभ्यास नोंदीवर आधारित", W - 130, 996);
      x.textAlign = "center"; x.fillStyle = "#8f7a68"; x.font = `400 19px ${FB}`; x.fillText("हे प्रेरणा-प्रमाणपत्र आहे; शासकीय किंवा शैक्षणिक पात्रतेचे प्रमाणपत्र नाही.", W / 2, H - 84);
      return cv;
    }
    async function drawBadgeImg(b, date, name) {
      await fontsReady(); const S = 1080, cv = document.createElement("canvas"); cv.width = S; cv.height = S; const x = cv.getContext("2d");
      const g = x.createLinearGradient(0, 0, S, S); g.addColorStop(0, "#fff3e3"); g.addColorStop(1, "#ffd9ad"); x.fillStyle = g; x.fillRect(0, 0, S, S);
      x.strokeStyle = "#c2500a"; x.lineWidth = 18; x.strokeRect(30, 30, S - 60, S - 60);
      x.textAlign = "center"; x.fillStyle = "#c8460a"; x.font = `700 64px ${FONT}`; x.fillText("शिवदिशा", S / 2, 150);
      x.fillStyle = "#6e5643"; x.font = `400 30px ${FB}`; x.fillText("डिजिटल बॅज", S / 2, 200);
      x.fillStyle = "#fff"; x.beginPath(); x.arc(S / 2, 440, 190, 0, 7); x.fill(); x.strokeStyle = "#c2500a"; x.lineWidth = 16; x.stroke(); x.strokeStyle = "#e9a13b"; x.lineWidth = 5; x.beginPath(); x.arc(S / 2, 440, 166, 0, 7); x.stroke();
      x.font = `190px "Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif`; x.textBaseline = "middle"; x.fillStyle = "#000"; x.fillText(b[1], S / 2, 450); x.textBaseline = "alphabetic";
      x.fillStyle = "#2a1709"; x.font = `700 70px ${FONT}`; x.fillText(b[2], S / 2, 735);
      x.fillStyle = "#4a3322"; x.font = `400 38px ${FB}`; wrap(x, b[3], S / 2, 800, 860, 50);
      if (name) { x.fillStyle = "#c2500a"; x.font = `600 42px ${FONT}`; x.fillText(name, S / 2, 905); }
      x.fillStyle = "#6e5643"; x.font = `400 30px ${FB}`; x.fillText("मिळाला: " + date + " · shivdisha.in", S / 2, 975);
      return cv;
    }
    async function shareCanvas(cv, fname, text) {
      const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
      const file = new File([blob], fname, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text }); return; } catch (e) { if (e && e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    }
    function preview(cv, fname, text, holder) {
      holder.innerHTML = `<div class="pr-prev"><img alt="प्रतिमा" src="${cv.toDataURL("image/png")}"><p class="mk-row" style="justify-content:center;margin-top:10px"><button class="btn primary" type="button" data-prsh>📤 शेअर करा / फोटो जतन करा</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text + " https://shivdisha.in/#protsahan")}">WhatsApp वर सांगा</a></p></div>`;
      holder.querySelector("[data-prsh]").onclick = () => shareCanvas(cv, fname, text);
      holder.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }

    /* ---- टॅब ---- */
    let tab = "aaj";
    const TABS = ["aaj", "badge", "spardha", "cert", "ahval"];
    function draw() {
      if ($("protsahan").hidden) return;
      const R = sync();
      document.querySelectorAll("#pr-tabs [data-prt]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.prt === tab)));
      ({ aaj: drawAaj, badge: drawBadge, spardha: drawSpardha, cert: drawCert0, ahval: drawAhval })[tab](R);
    }
    function calCells(L, from, to, t, fz) {
      const cells = []; const lead = (((from + 3) % 7) + 7) % 7; for (let i = 0; i < lead; i++) cells.push(`<span class="x"></span>`);
      for (let d = from; d <= to; d++) { const e = L[d], f = e ? e[3] : 0, cls = d > t ? "x" : (f & 3) === 3 ? "s" : f ? "d" : fz.includes(d) ? "f" : ""; cells.push(`<span class="${cls}${d === t ? " tdy" : ""}" title="${esc(DM.format(fromDayN(d)))}${e ? ` · ${num.format(e[0])} प्रश्न · ${num.format(e[2])} मि.` : ""}">${d > t ? "" : num.format(fromDayN(d).getDate())}</span>`); }
      return `<div class="pr-cal">${WD.map((w) => `<b>${w}</b>`).join("")}${cells.join("")}</div>`;
    }
    const legend = `<div class="pr-leg"><span><i style="background:var(--accent)"></i>⭐ पूर्ण लक्ष्य</span><span><i style="background:var(--accent-soft);border:1px solid var(--accent)"></i>अभ्यास-दिवस</span><span><i style="background:var(--sub-soft);border:1px solid var(--sub)"></i>🧊 सुट्टी-कार्ड</span><span><i style="background:var(--line)"></i>अभ्यास नाही</span></div>`;
    function drawAaj({ p, t, sk }) {
      const e = p.log[t] || [0, 0, 0, 0], dz = obj("vd-dose"), dzDone = dz.day === t && dz.n && dz.q && dz.c, g = p.g;
      const qOk = e[0] >= g.q, mOk = e[2] >= g.m, day = !!e[3];
      const msg = (e[3] & 3) === 3 ? `⭐ आजचे पूर्ण लक्ष्य साध्य! उद्या पुन्हा भेटू.` : day ? `✔ आजचा अभ्यास-दिवस मोजला गेला. ${qOk ? `आता ${num.format(g.m - e[2])} मि. अभ्यास केल्यास ⭐ पूर्ण लक्ष्य.` : mOk ? `आता आणखी ${num.format(g.q - e[0])} प्रश्न सोडवल्यास ⭐ पूर्ण लक्ष्य.` : `प्रश्न व वेळ दोन्ही लक्ष्ये गाठल्यास ⭐ पूर्ण लक्ष्य.`}`
        : `आजचा दिवस मोजण्यासाठी: आणखी ${num.format(Math.max(0, g.q - e[0]))} प्रश्न सोडवा, किंवा ${num.format(Math.max(0, g.m - e[2]))} मि. टायमरने अभ्यास करा, किंवा रोजचा 10 मिनिटांचा डोस पूर्ण करा.`;
      const goalName = (() => { const gid = LS.get("vd-goal", ""); const a = document.querySelector(`#lk-tabs [data-lk="${gid}"]`); return a ? a.textContent.trim() : ""; })();
      const PRE = [[10, 15, "हलके"], [20, 30, "नियमित"], [50, 60, "गंभीर"], [100, 180, "पूर्णवेळ"]];
      box.innerHTML = `<div class="pr-hero"><span class="pr-fire${sk.n ? "" : " off"}">🔥</span><div class="t"><b class="n">${num.format(sk.n)} दिवस सलग</b><small>सर्वोत्तम: ${num.format(p.best)} दिवस · ${sk.live ? "आजचा दिवस पूर्ण ✔" : sk.n ? "आज अभ्यास करून साखळी कायम ठेवा!" : "आजपासून नवी सुरुवात करा!"}</small><small>🧊 सुट्टी-कार्ड: ${sk.fzWeek ? "या आठवड्याचे वापरले" : "या आठवड्यासाठी 1 शिल्लक"} (आठवड्यात एक दिवस चुकला तरी साखळी तुटत नाही)</small></div></div>
        <p class="pr-msg${day ? " ok" : ""}">${msg}</p>
        <h3 class="sec">आजचे लक्ष्य</h3>
        <div class="pr-goal">
          <div class="pr-row"><div class="h"><span>✍️ प्रश्न सोडवले: ${num.format(e[0])} / ${num.format(g.q)} ${qOk ? "✔" : ""}</span><a href="#sarav">सराव चाचणी →</a></div><div class="pr-bar${qOk ? " ok" : ""}"><i style="width:${pct(e[0], g.q)}%"></i></div></div>
          <div class="pr-row"><div class="h"><span>⏲️ अभ्यास वेळ: ${hm(e[2])} / ${hm(g.m)} ${mOk ? "✔" : ""}</span><a href="#timer">अभ्यास टायमर →</a></div><div class="pr-bar${mOk ? " ok" : ""}"><i style="width:${pct(e[2], g.m)}%"></i></div></div>
          <div class="pr-row"><div class="h"><span>⏱ रोजचा 10 मिनिटांचा डोस: ${dzDone ? "पूर्ण ✔" : "बाकी"}</span><a href="#dose">डोस उघडा →</a></div></div>
        </div>
        <details class="art-sec"><summary>⚙️ रोजचे लक्ष्य बदला (सध्या: ${num.format(g.q)} प्रश्न व ${hm(g.m)})</summary>
          <div class="pr-set">${PRE.map(([q, m, n]) => `<button class="chip" type="button" data-prg="${q},${m}" aria-pressed="${g.q === q && g.m === m}">${n}: ${num.format(q)} प्रश्न + ${hm(m)}</button>`).join("")}</div>
          <div class="pr-set"><label>प्रश्न <input id="pr-gq" type="number" min="5" max="500" value="${g.q}"></label><label>मिनिटे <input id="pr-gm" type="number" min="10" max="720" step="5" value="${g.m}"></label><button class="btn primary" type="button" id="pr-gs">जतन करा</button></div>
          <p class="sub">${goalName ? `तुमचे परीक्षा-लक्ष्य: <b>${esc(goalName)}</b>. ` : ""}<a href="#lakshya">🎯 माझे लक्ष्य (परीक्षा) निवडा →</a></p>
        </details>
        <h3 class="sec">मागील 5 आठवड्यांचा अभ्यास</h3>${legend}${calCells(p.log, wkOf(t) * 7 - 3 - 28, wkOf(t) * 7 + 3, t, sk.used)}
        <details class="art-sec"><summary>ℹ️ अभ्यास-दिवस कसा मोजला जातो?</summary><ul style="margin:8px 0 0;padding-left:22px">
          <li>पोर्टलवरील कोणत्याही चाचणीत (सराव, चालू घडामोडी टेस्ट, सराव परीक्षा, मागील प्रश्नपत्रिका…) ठरवलेले प्रश्न सोडवले, <b>किंवा</b> अभ्यास टायमरने ठरवलेला वेळ अभ्यास केला, <b>किंवा</b> रोजचा 10 मिनिटांचा डोस पूर्ण केला, तर तो दिवस “अभ्यास-दिवस” म्हणून मोजला जातो.</li>
          <li>प्रश्न आणि वेळ ही दोन्ही लक्ष्ये पूर्ण झाली तर ⭐ “पूर्ण लक्ष्य”.</li>
          <li>आठवड्यात (सोमवार ते रविवार) एक दिवस चुकला तर 🧊 सुट्टी-कार्ड आपोआप वापरले जाते आणि साखळी तुटत नाही.</li>
          <li>ही नोंद तुमच्या फोन/ब्राउझरमध्ये राहते.<span class='lg-only'> Google ने लॉगिन केल्यास दुसऱ्या फोनवरही दिसते.</span></li></ul></details>`;
      box.querySelectorAll("[data-prg]").forEach((b) => (b.onclick = () => { const [q, m] = b.dataset.prg.split(",").map(Number); setGoal(q, m); }));
      $("pr-gs").onclick = () => setGoal(+$("pr-gq").value, +$("pr-gm").value);
    }
    function setGoal(q, m) { q = Math.round(Math.min(500, Math.max(5, q || 20))); m = Math.round(Math.min(720, Math.max(10, m || 30))); const p = P(); p.g = { q, m }; LS.set(K, p); toast(`🎯 नवे रोजचे लक्ष्य: ${num.format(q)} प्रश्न व ${hm(m)}`); draw(); homeBar(); }
    function drawBadge({ p, s }) {
      const got = BADGES.filter((b) => p.b[b[0]]).length;
      box.innerHTML = `<div class="pg-grid"><div class="pg-c"><b>${num.format(got)} / ${num.format(BADGES.length)}</b><span>मिळालेले बॅज</span></div><div class="pg-c"><b>${num.format(s.q)}</b><span>एकूण सोडवलेले प्रश्न</span></div><div class="pg-c"><b>${hm(s.m)}</b><span>टायमरने एकूण अभ्यास</span></div><div class="pg-c"><b>${num.format(s.days)}</b><span>एकूण अभ्यास-दिवस</span></div></div>
        <div class="pr-badges">${BADGES.map((b) => { const [v, g] = b[4](s), on = !!p.b[b[0]]; return `<div class="pr-bd${on ? "" : " lock"}"><span class="ic" aria-hidden="true">${b[1]}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small>${on ? `<small>✔ ${esc(DM.format(fromDayN(p.b[b[0]])))}</small><button class="chip" type="button" data-prb="${b[0]}">📤 शेअर</button>` : `<div class="pr-bar"><i style="width:${pct(v, g)}%"></i></div><small>${num.format(Math.min(v, g))} / ${num.format(g)}</small>`}</div>`; }).join("")}</div><div id="pr-bimg"></div>`;
      box.querySelectorAll("[data-prb]").forEach((el) => (el.onclick = async () => { const b = BADGES.find((x) => x[0] === el.dataset.prb); const cv = await drawBadgeImg(b, DMY.format(fromDayN(p.b[b[0]])), (p.nm || userName()).slice(0, 40)); preview(cv, `shivdisha-badge-${b[0]}.png`, `मला शिवदिशा पोर्टलवर “${b[2]}” बॅज मिळाला! ${b[3]}.`, $("pr-bimg")); }));
    }
    async function drawSpardha({ p, t }) {
      const wn = wkOf(t), ws = weekStats(p, wn), left = wn * 7 + 3 - t, chs = chOf(wn), doneN = chs.filter((c) => { const [v, g] = c[2](ws); return v >= g; }).length;
      const past = [...Array(8)].map((_, i) => wn - 8 + i).map((w) => `<span class="${p.wc[w] ? "ok" : ""}">${esc(DM.format(fromDayN(w * 7 - 3)))}: ${p.wc[w] ? "✔ पूर्ण" : "—"}</span>`).join("");
      box.innerHTML = `<div class="pr-hero"><span class="pr-fire">🏆</span><div class="t"><b class="n">${num.format(doneN)} / 3</b><small>या आठवड्याची आव्हाने पूर्ण (${esc(DM.format(fromDayN(wn * 7 - 3)))} ते ${esc(DM.format(fromDayN(wn * 7 + 3)))}) · ${left > 0 ? `आणखी ${num.format(left)} दिवस` : "आज शेवटचा दिवस"}</small><small>तिन्ही पूर्ण केल्यास “आव्हानवीर” बॅज व प्रमाणपत्राच्या दिशेने एक पाऊल.</small></div></div>
        <h3 class="sec">या आठवड्याचे आव्हान</h3>
        <div class="pr-ch">${chs.map((c) => { const [v, g] = c[2](ws), d = v >= g; return `<div class="pr-row${d ? " done" : ""}"><div class="h"><span>${d ? "✅" : "⬜"} ${esc(c[1])}</span><a href="${c[3]}">सुरू करा →</a></div><div class="pr-bar${d ? " ok" : ""}"><i style="width:${pct(v, g)}%"></i></div><small class="sub">${c[0] === "m300" ? `${hm(v)} / ${hm(g)}` : `${num.format(Math.min(v, g))} / ${num.format(g)}`}</small></div>`; }).join("")}</div>
        <h3 class="sec">🏅 राज्यस्तरीय साप्ताहिक लीडरबोर्ड</h3>
        <div class="pr-row" id="pr-lb"><p class="sub" style="margin:0">चालू घडामोडी टेस्ट व पूर्ण सराव परीक्षेतील बरोबर उत्तरांवर राज्यभरातील विद्यार्थ्यांशी स्पर्धा. <a href="#leaderboard">लीडरबोर्ड पाहा →</a></p></div>
        <p class="mk-row" style="margin-top:10px"><a class="btn" href="#catest">📰 आजची टेस्ट द्या</a><a class="btn" href="#pariksha">📝 सराव परीक्षा</a><a class="btn" href="#livequiz">👥 मित्रांसोबत Live Quiz</a></p>
        <h3 class="sec">मागील 8 आठवडे</h3><div class="pr-wk">${past}</div>`;
      const me = LS.get("vd-lb", null);
      if (!HASAPI || !me) { if (!me) $("pr-lb").insertAdjacentHTML("beforeend", `<p class="sub" style="margin:6px 0 0">तुम्ही अजून सहभागी झाला नाहीत: <a href="#leaderboard">टोपणनाव व जिल्हा देऊन सहभागी व्हा →</a></p>`); return; }
      try {
        const d = await api(`/api/lb?wk=${wn}&me=${me.id}`), mine = (d.top || []).find((x) => x.me);
        if (!$("pr-lb") || tab !== "spardha") return;
        const di = (d.top || []).filter((x) => x.dist === me.dist), dr = di.findIndex((x) => x.me) + 1;
        $("pr-lb").insertAdjacentHTML("beforeend", mine ? `<div class="pg-grid" style="margin:8px 0 0"><div class="pg-c"><b>${num.format(mine.rank)}</b><span>राज्यातील तुमचा क्रमांक (${num.format(d.top.length)} पैकी)</span></div><div class="pg-c"><b>${dr ? num.format(dr) : "—"}</b><span>जिल्ह्यातील क्रमांक</span></div><div class="pg-c"><b>${num.format(mine.r)}</b><span>या आठवड्यातील बरोबर उत्तरे</span></div></div>` : `<p class="sub" style="margin:6px 0 0">या आठवड्यात अजून गुण नाहीत. <a href="#catest">आजची टेस्ट देऊन क्रमवारीत या →</a></p>`);
      } catch (e) {}
    }
    function certList(p, s) {
      const L = [
        ["s7", "सलग 7 दिवस नियमित अभ्यास", (x) => x.best >= 7, "सलग 7 दिवस अभ्यास करा", "सप्ताहवीर"],
        ["s30", "सलग 30 दिवस नियमित अभ्यास", (x) => x.best >= 30, "सलग 30 दिवस अभ्यास करा", "महिनाभर अखंड"],
        ["s100", "सलग 100 दिवस नियमित अभ्यास", (x) => x.best >= 100, "सलग 100 दिवस अभ्यास करा", "शतकवीर"],
        ["q1000", "1,000 प्रश्नांचा सराव", (x) => x.q >= 1000, "1,000 प्रश्न सोडवा", "हजारी सराव"],
        ["q5000", "5,000 प्रश्नांचा सराव", (x) => x.q >= 5000, "5,000 प्रश्न सोडवा", "प्रश्नसम्राट"],
        ["h50", "50 तास केंद्रित अभ्यास", (x) => x.m >= 3000, "अभ्यास टायमरने 50 तास अभ्यास करा", "तपश्चर्या"],
        ["wc4", "4 साप्ताहिक अभ्यास आव्हाने पूर्ण", (x) => x.wc >= 4, "4 आठवड्यांची आव्हाने पूर्ण करा", "आव्हान विजेता"],
      ].map(([id, t, f, need, seal]) => ({ id, t, ok: f(s), need, seal, d: p.b[id] || null }));
      Object.entries(s.monMap).filter(([, n]) => n >= 20).sort((a, b) => b[0] - a[0]).forEach(([k, n]) => {
        const y = Math.floor(k / 100), mo = k % 100, end = dayN(new Date(y, mo, 0));
        L.push({ id: "m" + k, t: `${ymName(+k)} महिन्यात ${num.format(n)} दिवस नियमित अभ्यास`, ok: true, need: "", seal: "मासिक सन्मान", d: Math.min(end, dayN()) });
      });
      return L;
    }
    function drawCert0({ p, s }) {
      const L = certList(p, s), nm = p.nm || userName();
      box.innerHTML = `<p class="sub">ठरावीक अभ्यास-टप्पा गाठल्यावर तुमच्या नावाचे प्रमाणपत्र इथे तयार होते. ते फोटो (PNG) म्हणून जतन करा किंवा WhatsApp/Instagram वर शेअर करा.</p>
        <div class="pr-set"><label for="pr-nm">प्रमाणपत्रावरील नाव:</label><input id="pr-nm" type="text" maxlength="40" style="width:16em" value="${esc(nm)}" placeholder="तुमचे नाव"><button class="btn" type="button" id="pr-nms">जतन</button></div>
        <div class="pr-certs">${L.map((c) => `<div class="pr-cert${c.ok ? "" : " lock"}"><span>${c.ok ? "📜" : "🔒"} <b>${esc(c.t)}</b>${c.ok ? "" : `<br><small class="sub">${esc(c.need)}</small>`}</span>${c.ok ? `<button class="btn primary" type="button" data-prc="${c.id}">प्रमाणपत्र पाहा</button>` : ""}</div>`).join("")}</div>
        ${L.some((c) => c.ok) ? "" : `<p class="pr-msg">अजून एकही प्रमाणपत्र मिळालेले नाही. सलग 7 दिवस अभ्यास करून पहिले प्रमाणपत्र मिळवा! <a href="#protsahan/aaj">आजचे लक्ष्य →</a></p>`}
        <div id="pr-cimg"></div>`;
      $("pr-nms").onclick = () => { const p2 = P(); p2.nm = $("pr-nm").value.replace(/[<>]/g, "").trim().slice(0, 40); LS.set(K, p2); toast("✔ नाव जतन केले"); };
      box.querySelectorAll("[data-prc]").forEach((el) => (el.onclick = async () => {
        const name = $("pr-nm").value.replace(/[<>]/g, "").trim().slice(0, 40); if (name.length < 2) { $("pr-nm").focus(); toast("आधी प्रमाणपत्रावरील नाव लिहा"); return; }
        const p2 = P(); if (p2.nm !== name) { p2.nm = name; LS.set(K, p2); }
        const c = L.find((x) => x.id === el.dataset.prc), dt = c.d ? fromDayN(c.d) : new Date();
        el.disabled = true; const cv = await drawCert({ name, title: "अभ्यास पूर्णता प्रमाणपत्र", text: `यांनी शिवदिशा पोर्टलवर “${c.t}” हा अभ्यास-टप्पा यशस्वीपणे पूर्ण केला आहे.`, date: DMY.format(dt), no: certNo(c.id, p2.uid || ""), seal: c.seal }); el.disabled = false;
        preview(cv, `shivdisha-praman-${c.id}.png`, `मी शिवदिशा पोर्टलवर “${c.t}” पूर्ण केले! 🎉`, $("pr-cimg"));
      }));
    }
    let ahM = null;
    function monthData(p, k) {
      const y = Math.floor(k / 100), mo = k % 100, a = dayN(new Date(y, mo - 1, 1)), b = dayN(new Date(y, mo, 0)), t = dayN(), L = p.log;
      const o = { a, b, days: 0, full: 0, q: 0, r: 0, m: 0, run: 0, mk: [], ct: 0, ctR: 0, ctN: 0, pj: 0, bd: [] };
      let run = 0;
      for (let d = a; d <= Math.min(b, t); d++) { const e = L[d]; if (e && e[3]) { o.days++; run++; o.run = Math.max(o.run, run); } else run = 0; if (e) { if ((e[3] & 3) === 3) o.full++; o.q += e[0] || 0; o.r += e[1] || 0; o.m += e[2] || 0; } }
      arr("vd-mk-hist").forEach((h) => { const d = isoDay(h.d); if (d != null && d >= a && d <= b) o.mk.push(pct(h.sc, h.t)); });
      ["vd-ct-hist", "vd-ct-hist-w", "vd-ct-hist-m", "vd-ct-hist-y"].forEach((kk) => arr(kk).forEach((h) => { if (h.day >= a && h.day <= b) { o.ct++; o.ctR += h.r || 0; o.ctN += h.n || 0; } }));
      arr("vd-pjt-hist").forEach((h) => { const d = h.t ? dayN(new Date(h.t)) : null; if (d != null && d >= a && d <= b) o.pj++; });
      BADGES.forEach((bb) => { const d = p.b[bb[0]]; if (d >= a && d <= b) o.bd.push(bb); });
      o.span = Math.min(b, t) - a + 1; o.acc = o.q ? Math.round((o.r * 100) / o.q) : null; return o;
    }
    function drawAhval({ p, t, s }) {
      const cur = ymOf(t), ks = new Set([cur]); Object.keys(p.log).forEach((d) => ks.add(ymOf(+d))); const months = [...ks].sort((a, b) => b - a).slice(0, 12);
      if (!ahM || !months.includes(ahM)) ahM = cur;
      const prevK = (ahM % 100) === 1 ? ahM - 100 + 11 : ahM - 1, o = monthData(p, ahM), q = monthData(p, prevK);
      const dl = (a, b, unit = "") => (b == null || a == null || (!a && !b)) ? "" : a > b ? `<span class="pr-delta up">▲ ${num.format(a - b)}${unit} मागील महिन्यापेक्षा</span>` : a < b ? `<span class="pr-delta dn">▼ ${num.format(b - a)}${unit} मागील महिन्यापेक्षा</span>` : `<span class="pr-delta">मागील महिन्याइतकेच</span>`;
      const c = (v, l, d = "") => `<div class="pg-c"><b>${v}</b><span>${l}</span>${d}</div>`;
      const mkAvg = o.mk.length ? Math.round(o.mk.reduce((a, b) => a + b, 0) / o.mk.length) : null;
      const tips = [];
      if (o.days < o.span * 0.6) tips.push(`या महिन्यात ${num.format(o.span)} पैकी ${num.format(o.days)} दिवस अभ्यास झाला. रोजचे लक्ष्य थोडे कमी ठेवून सातत्य वाढवा.`);
      if (o.acc != null && o.acc < 60 && o.q >= 30) tips.push(`अचूकता ${num.format(o.acc)}% आहे. <a href="#vishleshan">कमकुवत विषयांचे विश्लेषण</a> पाहा आणि <a href="#chuk">चुकलेले प्रश्न</a> पुन्हा सोडवा.`);
      if (!o.mk.length) tips.push(`या महिन्यात एकही पूर्ण सराव परीक्षा दिली नाही. महिन्यातून किमान 2 द्या: <a href="#pariksha">सराव परीक्षा →</a>`);
      if (o.m < 600) tips.push(`अभ्यास टायमर वापरा; केंद्रित अभ्यासाचा वेळ आपोआप मोजला जातो: <a href="#timer">टायमर →</a>`);
      if (!tips.length) tips.push("उत्तम! हाच वेग कायम ठेवा आणि पुढच्या महिन्यात एक नवे लक्ष्य ठरवा.");
      box.innerHTML = `<div class="pr-set"><label for="pr-mon">महिना:</label><select id="pr-mon" style="font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink)">${months.map((k) => `<option value="${k}"${k === ahM ? " selected" : ""}>${esc(ymName(k))}</option>`).join("")}</select><button class="btn primary" type="button" id="pr-msh">📤 अहवाल फोटो म्हणून शेअर करा</button></div>
        <h3 class="sec">${esc(ymName(ahM))}: एका नजरेत</h3>
        <div class="pg-grid">${c(`${num.format(o.days)} / ${num.format(o.span)}`, "अभ्यास-दिवस", dl(o.days, q.days, " दिवस"))}${c(num.format(o.full), "⭐ पूर्ण लक्ष्य दिवस", dl(o.full, q.full))}${c(num.format(o.run), "महिन्यातील सर्वात मोठी साखळी")}${c(num.format(o.q), "सोडवलेले प्रश्न", dl(o.q, q.q))}${c(o.acc == null ? "—" : num.format(o.acc) + "%", "अचूकता", dl(o.acc, q.acc, "%"))}${c(hm(o.m), "टायमरने अभ्यास", dl(Math.round(o.m / 60), Math.round(q.m / 60), " तास"))}${c(num.format(o.mk.length), "पूर्ण सराव परीक्षा" + (mkAvg != null ? ` (सरासरी ${num.format(mkAvg)}%)` : ""))}${c(num.format(o.ct), "चालू घडामोडी टेस्ट" + (o.ctN ? ` (${num.format(Math.round((o.ctR * 100) / o.ctN))}%)` : ""))}${c(num.format(o.pj), "पोलीस भरती दैनिक चाचणी")}</div>
        <h3 class="sec">दिवसनिहाय अभ्यास</h3>${legend}${calCells(p.log, o.a, o.b, t, streakOf(p.log, t).used)}
        ${o.bd.length ? `<h3 class="sec">या महिन्यात मिळालेले बॅज</h3><div class="pr-wk">${o.bd.map((b) => `<span class="ok">${b[1]} ${esc(b[2])}</span>`).join("")}</div>` : ""}
        <h3 class="sec">पुढील महिन्यासाठी सूचना</h3><ul class="pg-todo">${tips.map((x) => `<li>${x}</li>`).join("")}</ul>
        <p class="sub">विषयवार अचूकतेसाठी <a href="#vishleshan">कमकुवत विषयांचे विश्लेषण</a> व एकूण आढाव्यासाठी <a href="#pragati">माझी प्रगती</a> पाहा.</p><div id="pr-mimg"></div>`;
      $("pr-mon").onchange = (e) => { ahM = +e.target.value; draw(); };
      $("pr-msh").onclick = async () => { const cv = await drawReport(ahM, o, p.nm || userName(), mkAvg); preview(cv, `shivdisha-ahval-${ahM}.png`, `माझा ${ymName(ahM)} महिन्याचा अभ्यास अहवाल: ${o.days} दिवस अभ्यास, ${o.q} प्रश्न.`, $("pr-mimg")); };
    }
    async function drawReport(k, o, name, mkAvg) {
      await fontsReady(); const W = 1080, H = 1350, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
      x.fillStyle = "#fffaf2"; x.fillRect(0, 0, W, H); x.fillStyle = "#c2500a"; x.fillRect(0, 0, W, 200);
      x.textAlign = "center"; x.fillStyle = "#fff"; x.font = `700 60px ${FONT}`; x.fillText("शिवदिशा", W / 2, 90); x.font = `500 36px ${FB}`; x.fillText(`मासिक प्रगती अहवाल · ${ymName(k)}`, W / 2, 150);
      if (name) { x.fillStyle = "#2a1709"; x.font = `600 44px ${FONT}`; x.fillText(name, W / 2, 270); }
      const items = [[`${o.days} / ${o.span}`, "अभ्यास-दिवस"], [String(o.full), "⭐ पूर्ण लक्ष्य दिवस"], [String(o.run), "सर्वात मोठी साखळी"], [String(o.q), "सोडवलेले प्रश्न"], [o.acc == null ? "—" : o.acc + "%", "अचूकता"], [hm(o.m), "टायमरने अभ्यास"], [String(o.mk.length) + (mkAvg != null ? ` (${mkAvg}%)` : ""), "सराव परीक्षा"], [String(o.ct), "चालू घडामोडी टेस्ट"], [String(o.bd.length), "नवे बॅज"]];
      items.forEach(([v, l], i) => { const cx = 60 + (i % 3) * 330, cy = 320 + Math.floor(i / 3) * 175; x.fillStyle = "#fff"; x.strokeStyle = "#f1dcc6"; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(cx, cy, 300, 150, 18) : x.rect(cx, cy, 300, 150); x.fill(); x.stroke();
        x.fillStyle = "#c2500a"; x.font = `700 ${String(v).length > 9 ? 36 : 50}px ${FB}`; x.fillText(/^[\d\s/%()—]+$/.test(v) ? v.replace(/\d+/g, (m) => num.format(+m)) : v, cx + 150, cy + 75); x.fillStyle = "#6e5643"; x.font = `400 28px ${FB}`; x.fillText(l, cx + 150, cy + 120); });
      /* कॅलेंडर पट्टी */
      const L = P().log, n = o.b - o.a + 1, cw = Math.min(30, Math.floor(940 / n)), sx = (W - cw * n) / 2, t = dayN();
      x.fillStyle = "#2a1709"; x.font = `500 30px ${FB}`; x.fillText("दिवसनिहाय अभ्यास", W / 2, 885);
      for (let i = 0; i < n; i++) { const d = o.a + i, e = L[d], f = e ? e[3] : 0; x.fillStyle = d > t ? "#f6efe8" : (f & 3) === 3 ? "#c2500a" : f ? "#f5b47a" : "#eadfd4"; x.fillRect(sx + i * cw + 2, 910, cw - 4, 70); }
      x.fillStyle = "#6e5643"; x.font = `400 24px ${FB}`; x.fillText("गडद = ⭐ पूर्ण लक्ष्य · फिकट = अभ्यास-दिवस · राखाडी = अभ्यास नाही", W / 2, 1020);
      if (o.bd.length) { x.font = `400 40px "Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif`; x.fillText(o.bd.map((b) => b[1]).join("  ").slice(0, 60), W / 2, 1110); }
      x.fillStyle = "#c2500a"; x.font = `600 34px ${FONT}`; x.fillText("नियमित अभ्यास, निश्चित यश!", W / 2, 1210);
      x.fillStyle = "#6e5643"; x.font = `400 26px ${FB}`; x.fillText("shivdisha.in", W / 2, 1270);
      return cv;
    }

    /* ---- मुख्यपृष्ठ पट्टी ---- */
    function homeBar() {
      const el = $("home-pr"); if (!el) return; const { p, t, sk } = sync(), e = p.log[t] || [0, 0, 0, 0], g = p.g, v = Math.round((pct(e[0], g.q) + pct(e[2], g.m)) / 2);
      el.innerHTML = `<a class="pr-home" href="#protsahan"><span class="pr-fire${sk.n ? "" : " off"}">🔥</span><span class="t"><b>${num.format(sk.n)} दिवस सलग अभ्यास</b>${sk.live ? " ✔" : ""}<br><small>आजचे लक्ष्य: ${num.format(e[0])}/${num.format(g.q)} प्रश्न · ${num.format(e[2])}/${num.format(g.m)} मि.</small><span class="pr-bar${e[3] ? " ok" : ""}"><i style="width:${e[3] ? 100 : v}%"></i></span></span></a>`;
    }

    $("pr-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-prt]"); if (!b) return; tab = b.dataset.prt; history.replaceState(null, "", "#protsahan" + (tab === "aaj" ? "" : "/" + tab)); draw(); });
    const onHash = () => { const [h, sub] = location.hash.slice(1).split("/"); if (h === "protsahan") { if (TABS.includes(sub)) tab = sub; draw(); } if (!h || h === "home") homeBar(); };
    window.addEventListener("hashchange", onHash);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { sync(); onHash(); } });
    setInterval(() => { if (!document.hidden) { sync(); const h = location.hash.slice(1).split("/")[0]; if (!h || h === "home") homeBar(); } }, 20000);
    window.__prSync = () => { sync(); homeBar(); };
    homeBar(); onHash();
  })();

  /* ================= आधुनिक परीक्षा प्रणाली व डिजिटल अभ्यासिका (2026-12-21) ================= */
  (function modernExam() {
    const pct = (r, t) => (t ? Math.round((r * 100) / t) : 0);
    const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const secName = (id) => { const a = document.querySelector(`#nav a[href="#${id}"]`); return a ? a.textContent.replace(/^[^\u0900-\u097FA-Za-z]+/, "").trim() : id; };
    const mmss = (s) => num.format(Math.floor(s / 60)).padStart(2, "०") + ":" + num.format(s % 60).padStart(2, "०");

    /* ---- 1. सराव परीक्षेनंतर: विषयवार आकडे, रँक, विचलन ---- */
    const WA = () => { const w = LS.get("vd-wa", {}); return w && typeof w === "object" ? w : {}; };
    window.__mkPrac = (sid, ok) => { const w = WA(), x = (w[sid] = w[sid] || { r: 0, w: 0, u: 0, h: [] }); ok ? x.r++ : x.w++; LS.set("vd-wa", w); };
    async function rankLine(el) {
      if (!el) return;
      if (!HASAPI) { el.innerHTML = ""; return; }
      const m = LS.get("vd-lb", null);
      if (!m) { el.innerHTML = `<p class="callout">🏆 जिल्हा व राज्य रँकिंगमध्ये तुमचा क्रमांक पाहण्यासाठी <a href="#leaderboard">टोपणनाव व जिल्हा देऊन सहभागी व्हा</a>.</p>`; return; }
      try {
        const d = await api(`/api/lb?wk=${weekNow()}&me=${m.id}`), mine = d.top.find((x) => x.me);
        const dl = d.top.filter((x) => x.dist === m.dist), dm = dl.findIndex((x) => x.me);
        el.innerHTML = `<div class="pg-grid"><div class="pg-c"><b>${mine ? num.format(mine.rank) + " / " + num.format(d.top.length) : "—"}</b><span>🏆 राज्यस्तरीय क्रमांक (या आठवड्यात)</span></div><div class="pg-c"><b>${dm >= 0 ? num.format(dm + 1) + " / " + num.format(dl.length) : "—"}</b><span>📍 जिल्हानिहाय क्रमांक</span></div></div>`;
        const w = (window.__lbPend || 0) - Date.now() + 17000; /* गुण पोहोचून क्रमवारी (दर 15 सेकंदांनी) बदलेपर्यंत */
        if (w > 0) { el.insertAdjacentHTML("beforeend", `<p class="sub">आताच्या टेस्टचे गुण धरून क्रमांक सुमारे एका मिनिटात बदलेल.</p>`); setTimeout(() => { if (el.isConnected) rankLine(el); }, w); }
      } catch (e) { el.innerHTML = ""; }
    }
    window.__mkDone = (o) => {
      const w = WA();
      Object.entries(o.by).forEach(([sid, b]) => { const x = (w[sid] = w[sid] || { r: 0, w: 0, u: 0, h: [] }); x.r += b.r; x.w += b.w; x.u += b.u; const t = b.r + b.w + b.u; if (t) { x.h = (x.h || []).concat(pct(b.r, t)).slice(-10); } });
      LS.set("vd-wa", w);
      const sn = Object.fromEntries(o.subj.map((s) => [s.id, s.n])), Wr = LS.get("vd-wrong", {});
      o.qs.forEach((q, i) => { if (o.ans[i] >= 0 && o.ans[i] !== q.a) { const k = hsh(q.q); if (Wr[k]) Wr[k].sb = sn[q.s]; } });
      LS.set("vd-wrong", Wr);
      const big = $("mk-box").querySelector(".mk-big"); if (!big) return;
      let h = "";
      if (o.away) h += `<p class="callout">⚠️ परीक्षेदरम्यान तुम्ही ${num.format(o.away)} वेळा परीक्षा सोडून दुसरे ॲप / टॅब उघडले. खऱ्या परीक्षेत असे करता येत नाही; पुढच्या वेळी पूर्ण लक्ष परीक्षेवर ठेवा.</p>`;
      if (LS.get("vd-mk-lbday", 0) !== dayN() && window.__lbAdd) { LS.set("vd-mk-lbday", dayN()); window.__lbAdd(o.R, o.n); h += `<p class="sub">✅ आजच्या पहिल्या परीक्षेतील ${num.format(o.R)} बरोबर उत्तरे साप्ताहिक जिल्हा व राज्य रँकिंगमध्ये जोडली.</p>`; }
      h += `<div id="xp-rank"></div><p class="mk-row"><a class="chip" href="#vishleshan">📊 सर्व परीक्षांचे विषयवार विश्लेषण</a><a class="chip" href="#chuk">🔁 चुकीच्या प्रश्नांची पुनर्परीक्षा</a><a class="chip" href="#leaderboard">🏆 रँकिंग पाहा</a></p>`;
      const div = document.createElement("div"); div.innerHTML = h; big.after(div);
      setTimeout(() => rankLine($("xp-rank")), 1500);
    };

    /* ---- 2. कमकुवत विषयांचे विश्लेषण ---- */
    function drawVish() {
      const box = $("vs-box"); if (!box) return;
      const w = WA(), S = (window.__mkSubj || []), ANS = LS.get("vd-ans", { d: {}, s: {} }), Wr = LS.get("vd-wrong", {}), H = LS.get("vd-mk-hist", []);
      const rows = S.map((s) => { const x = w[s.id] || { r: 0, w: 0, u: 0, h: [] }, t = x.r + x.w + x.u, h = x.h || [];
        const tr = h.length >= 4 ? (h.slice(-2).reduce((a, b) => a + b, 0) / 2) - (h.slice(0, -2).reduce((a, b) => a + b, 0) / (h.length - 2)) : null;
        return { ...s, r: x.r, t, p: pct(x.r, t), tr }; }).filter((x) => x.t);
      const secs = Object.entries(ANS.s || {}).map(([id, x]) => ({ id, n: secName(id), r: x.r, t: x.r + x.w, p: pct(x.r, x.r + x.w) })).filter((x) => x.t >= 5 && x.id !== "?").sort((a, b) => a.p - b.p);
      const bySb = {}; Object.values(Wr).forEach((x) => { const k = x.sb || "इतर"; bySb[k] = (bySb[k] || 0) + 1; });
      if (!rows.length && !secs.length) { box.innerHTML = `<p class="callout">अजून विश्लेषणासाठी पुरेशी माहिती नाही. <a href="#pariksha">पूर्ण सराव परीक्षा</a> किंवा <a href="#sarav">सराव चाचणी</a> सोडवा; त्यानंतर इथे तुमचे कमकुवत विषय दिसतील.</p>`; return; }
      const weak = rows.filter((x) => x.p < 60 && x.t >= 5).sort((a, b) => a.p - b.p);
      const meter = (p) => `<div class="mk-meter"><i class="${p < 60 ? "weak" : ""}" style="width:${p}%"></i></div>`;
      const arrow = (t) => t == null ? "—" : t > 4 ? `<span style="color:var(--ok)">▲ सुधारणा</span>` : t < -4 ? `<span style="color:var(--warn)">▼ घसरण</span>` : "▬ स्थिर";
      box.innerHTML = (weak.length ? `<div class="callout"><b>🎯 सर्वात आधी लक्ष द्या:</b> ${weak.slice(0, 3).map((x) => `${esc(x.n)} (${num.format(x.p)}%)`).join(", ")}. <div class="mk-row" style="margin-top:8px">${weak.slice(0, 3).map((x) => `<button class="chip" type="button" data-vsp="${x.id}">▶ ${esc(x.n)}: 20 प्रश्नांचा सराव</button>`).join("")}</div></div>` : rows.length ? `<p class="callout">👍 सराव परीक्षांमध्ये सर्व विषयांत 60% किंवा अधिक अचूकता. आता <a href="#pariksha">वेळेवर पूर्ण परीक्षा</a> देऊन वेग वाढवा.</p>` : "") +
        (rows.length ? `<h3 class="sec">सराव परीक्षांतील विषयवार अचूकता</h3><table class="mk-tbl"><tr><th>विषय</th><th>सोडवलेले</th><th>अचूकता</th><th></th><th>कल</th></tr>${rows.sort((a, b) => a.p - b.p).map((x) => `<tr><td>${esc(x.n)}</td><td>${num.format(x.t)}</td><td>${num.format(x.p)}%</td><td>${meter(x.p)}</td><td>${arrow(x.tr)}</td></tr>`).join("")}</table>` : "") +
        (secs.length ? `<h3 class="sec">पोर्टलवरील विभागवार अचूकता</h3><table class="mk-tbl"><tr><th>विभाग</th><th>उत्तरे</th><th>अचूकता</th><th></th></tr>${secs.map((x) => `<tr><td><a href="#${x.id}">${esc(x.n)}</a></td><td>${num.format(x.t)}</td><td>${num.format(x.p)}%</td><td>${meter(x.p)}</td></tr>`).join("")}</table>` : "") +
        (H.length ? `<h3 class="sec">मागील सराव परीक्षांचे गुण</h3><div class="vs-bars">${H.slice(0, 12).reverse().map((r) => { const p = pct(Math.max(0, r.sc), r.t); return `<div title="${esc(r.d)}"><span style="height:${Math.max(4, p)}%" class="${p < 60 ? "weak" : ""}"></span><small>${num.format(p)}%</small></div>`; }).join("")}</div>` : "") +
        (Object.keys(bySb).length ? `<h3 class="sec">चुकलेले प्रश्न (विषयानुसार)</h3><p>${Object.entries(bySb).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<span class="chip" style="cursor:default">${esc(k)}: ${num.format(n)}</span>`).join(" ")}</p><p><a class="btn" href="#chuk">🔁 चुकीच्या प्रश्नांची पुनर्परीक्षा द्या</a></p>` : "");
    }
    document.addEventListener("click", (e) => { const b = e.target.closest("[data-vsp]"); if (!b) return; const sid = b.dataset.vsp; location.hash = "#pariksha"; let n = 0; const t = setInterval(() => { if (window.__mkPractice || ++n > 40) { clearInterval(t); window.__mkPractice && window.__mkPractice(sid); } }, 150); });

    /* ---- 3. चुकीच्या प्रश्नांची स्वतंत्र पुनर्परीक्षा ---- */
    let reTimer = null, reSb = "";
    function drawRe() {
      const box = $("ck-re"); if (!box || box.dataset.busy) return;
      const L = Object.entries(LS.get("vd-wrong", {})).map(([id, x]) => ({ id, ...x })).filter((x) => Array.isArray(x.o) && x.o.length >= 2);
      if (L.length < 3) { box.innerHTML = ""; return; }
      const by = {}; L.forEach((x) => { const k = x.sb || "इतर"; by[k] = (by[k] || 0) + 1; });
      if (reSb && !by[reSb]) reSb = "";
      box.innerHTML = `<div class="card" style="padding:12px 14px;margin-bottom:12px"><h3 class="sec" style="margin-top:0">📝 चुकीच्या प्रश्नांची स्वतंत्र पुनर्परीक्षा</h3><p class="sub" style="margin:0 0 8px">खऱ्या परीक्षेसारखी वेळ (प्रत्येक प्रश्नाला 1 मिनिट), उत्तरे शेवटी. बरोबर आलेले प्रश्न संग्रहातून निघतात; पुन्हा चुकलेले कायम राहतात.</p>
        ${Object.keys(by).length > 1 ? `<div class="filters" id="re-sb"><button class="chip" type="button" data-resb="" aria-pressed="${!reSb}">सर्व (${num.format(L.length)})</button>${Object.entries(by).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<button class="chip" type="button" data-resb="${esc(k)}" aria-pressed="${reSb === k}">${esc(k)} (${num.format(n)})</button>`).join("")}</div>` : ""}
        <div class="mk-row"><label for="re-n">प्रश्नसंख्या:</label><select id="re-n">${[10, 25, 50].filter((n, i) => i === 0 || L.length > [10, 25, 50][i - 1]).map((n) => `<option value="${n}">${num.format(Math.min(n, L.length))}</option>`).join("")}</select><button class="btn primary" type="button" id="re-go">▶ पुनर्परीक्षा सुरू करा</button></div></div>`;
      const sb = $("re-sb"); if (sb) sb.onclick = (e) => { const b = e.target.closest("[data-resb]"); if (!b) return; reSb = b.dataset.resb; drawRe(); };
      $("re-go").onclick = () => { const pool = L.filter((x) => !reSb || (x.sb || "इतर") === reSb).sort((a, b) => (b.n || 1) - (a.n || 1) || b.t - a.t); reExam(shuf(pool.slice(0, +$("re-n").value))); };
    }
    function reExam(qs) {
      const box = $("ck-re"); box.dataset.busy = "1"; const ans = new Array(qs.length).fill(-1), T = qs.length * 60, t0 = Date.now();
      box.innerHTML = `<div class="mk-bar"><span class="mk-time" id="re-t"></span><span class="sub" id="re-c" style="margin:0"></span><button class="btn" type="button" id="re-done">उत्तरपत्रिका जमा करा</button></div><div class="quiz" id="re-q">${qs.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${q.o.map((o, k) => `<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</div>`;
      const cnt = () => { $("re-c").textContent = `${num.format(ans.filter((a) => a >= 0).length)} / ${num.format(qs.length)} सोडवले`; };
      $("re-q").onclick = (e) => { const b = e.target.closest(".opt"); if (!b) return; const c = b.closest(".qcard"), i = +c.dataset.i; ans[i] = +b.dataset.k; c.querySelectorAll(".opt").forEach((x) => x.classList.toggle("sel", x === b)); cnt(); };
      const finish = () => {
        clearInterval(reTimer); delete box.dataset.busy;
        const W2 = LS.get("vd-wrong", {}); let R = 0;
        qs.forEach((q, i) => { if (ans[i] === q.a) { R++; delete W2[q.id]; } else if (W2[q.id]) { W2[q.id].n = (W2[q.id].n || 1) + 1; W2[q.id].t = Date.now(); } });
        LS.set("vd-wrong", W2);
        const bad = qs.map((q, i) => ({ q, i })).filter(({ q, i }) => ans[i] !== q.a);
        box.innerHTML = `<h3 class="sec">पुनर्परीक्षेचा निकाल</h3><div class="mk-big"><div><b>${num.format(R)} / ${num.format(qs.length)}</b><span>बरोबर (संग्रहातून काढले)</span></div><div><b>${num.format(bad.length)}</b><span>पुन्हा चूक / सोडवले नाहीत</span></div><div><b>${mmss(Math.min(T, Math.round((Date.now() - t0) / 1000)))}</b><span>लागलेला वेळ</span></div></div>
          <p class="mk-row"><button class="btn" type="button" id="re-back">← चुकलेल्या प्रश्नांकडे परत</button></p>
          ${bad.length ? `<div class="quiz">${bad.map(({ q, i }) => `<div class="qcard"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><p style="margin:0">${ans[i] >= 0 ? `तुमचे उत्तर: <span style="color:var(--warn)">${esc(q.o[ans[i]])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${esc(q.o[q.a])}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}</div>`).join("")}</div>` : ""}`;
        $("re-back").onclick = () => { drawRe(); window.dispatchEvent(new HashChangeEvent("hashchange")); };
        box.scrollIntoView({ block: "start" });
      };
      let armed = false;
      $("re-done").onclick = (e) => { if (!armed) { armed = true; e.currentTarget.textContent = "खात्री असल्यास पुन्हा दाबा"; setTimeout(() => { armed = false; const b = $("re-done"); if (b) b.textContent = "उत्तरपत्रिका जमा करा"; }, 5000); return; } finish(); };
      const tick = () => { const l = Math.max(0, T - Math.floor((Date.now() - t0) / 1000)); $("re-t").textContent = "⏱ " + mmss(l); $("re-t").classList.toggle("low", l <= 60); if (!l) finish(); };
      cnt(); tick(); clearInterval(reTimer); reTimer = setInterval(tick, 1000); box.scrollIntoView({ block: "start" });
    }

    /* ---- 4. मित्रांसोबत लाइव्ह क्विझ ---- */
    const LQ = { s: null, poll: null, last: null, sent: {}, t0: 0 };
    const lqMe = () => LS.get("vd-lq", null);
    const LQERR = { nf: "हा कोड सापडला नाही. कोड तपासा (क्विझ 12 तासांनी आपोआप बंद होते).", ended: "ही क्विझ संपली आहे.", full: "या क्विझमध्ये जागा शिल्लक नाही (कमाल 60).", nick: "टोपणनाव किमान 2 अक्षरांचे द्या.", busy: "सर्व्हर व्यस्त आहे; थोड्या वेळाने प्रयत्न करा.", code: "6 अंकी कोड टाका." };
    const lqApi = (p, body) => fetch(p, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" }).then(async (r) => { const j = await r.json().catch(() => ({})); if (!r.ok) { const e = new Error(j.err || r.status); e.code = j.err; throw e; } return j; });
    async function lqSets() {
      const [qz, dq] = await Promise.all([get("data/quiz.json"), get("data/dainik_quiz.json").catch(() => null)]);
      const ok = (q) => q && q.q && Array.isArray(q.o) && q.o.length >= 2 && q.a >= 0 && q.a < q.o.length;
      const S = qz.sets.map((s) => ({ id: s.id, n: s.name || s.title || s.id, qs: s.qs.filter(ok) }));
      if (dq) S.unshift({ id: "ca", n: "चालू घडामोडी (मागील 30 दिवस)", qs: dq.days.slice(0, 30).flatMap((d) => d.qs).filter(ok) });
      S.push({ id: "mix", n: "मिश्र: सर्व विषय", qs: S.flatMap((s) => s.qs) });
      return S;
    }
    function lqHome(msg) {
      const box = $("lq-box"); if (!box) return; stopPoll();
      const code = (location.hash.split("/")[1] || "").replace(/\D/g, "").slice(0, 6), H = LS.get("vd-lq-hist", []), nick = LS.get("vd-lq-nick", "") || ((LS.get("vd-lb", null) || {}).nick || "");
      if (!HASAPI) { box.innerHTML = `<p class="callout">लाइव्ह क्विझ shivdisha.in वरच चालते.</p>`; return; }
      box.innerHTML = `${msg ? `<p class="callout">${esc(msg)}</p>` : ""}<div class="lq-two">
        <div class="card lq-card"><h3 class="sec" style="margin-top:0">🔑 क्विझमध्ये सामील व्हा</h3><p class="sub">मित्राने पाठवलेला 6 अंकी कोड टाका.</p>
          <input id="lq-code" inputmode="numeric" maxlength="6" placeholder="उदा. 482913" value="${esc(code)}" aria-label="क्विझ कोड" class="lq-in lq-big">
          <input id="lq-nick" maxlength="20" placeholder="तुमचे टोपणनाव" value="${esc(nick)}" aria-label="टोपणनाव" class="lq-in">
          <button class="btn primary" type="button" id="lq-join">सामील व्हा →</button></div>
        <div class="card lq-card"><h3 class="sec" style="margin-top:0">➕ नवीन क्विझ तयार करा</h3><p class="sub">विषय निवडा, कोड मित्रांना पाठवा आणि सर्वांनी एकाच वेळी सोडवा.</p>
          <select id="lq-set" class="lq-in" aria-label="विषय"><option>लोड होत आहे…</option></select>
          <div class="mk-row"><label for="lq-n">प्रश्न:</label><select id="lq-n"><option value="10">१०</option><option value="15">१५</option><option value="20">२०</option></select><label for="lq-per">वेळ / प्रश्न:</label><select id="lq-per"><option value="15">१५ सेकंद</option><option value="20" selected>२० सेकंद</option><option value="30">३० सेकंद</option></select></div>
          <input id="lq-hnick" maxlength="20" placeholder="तुमचे टोपणनाव" value="${esc(nick)}" aria-label="टोपणनाव" class="lq-in">
          <button class="btn primary" type="button" id="lq-new">क्विझ तयार करा</button></div></div>
        <p class="sub" id="lq-err" role="alert"></p>
        <details class="art-sec"><summary>हे कसे चालते?</summary><ul class="bullets"><li>क्विझ तयार करणाऱ्याला 6 अंकी कोड मिळतो; तो WhatsApp वर मित्रांना पाठवा (कमाल 60 जण).</li><li>सर्वजण आल्यावर तयार करणारा ‘सुरू करा’ दाबतो. प्रत्येक प्रश्न सर्वांना एकाच वेळी दिसतो.</li><li>बरोबर उत्तराला 500 गुण + जितके लवकर उत्तर तितके जास्त (कमाल 1000). चुकीच्या उत्तराला 0.</li><li>प्रत्येक प्रश्नानंतर बरोबर उत्तर व क्रमवारी दिसते. फक्त टोपणनाव व गुण 12 तास सर्व्हरवर राहतात, नंतर आपोआप हटवले जातात.</li></ul></details>
        ${H.length ? `<h3 class="sec">माझ्या मागील लाइव्ह क्विझ</h3><table class="mk-tbl"><tr><th>दिनांक</th><th>क्विझ</th><th>क्रमांक</th><th>गुण</th></tr>${H.slice(0, 10).map((r) => `<tr><td>${esc(fmt.format(new Date(r.d)))}</td><td>${esc(r.t)}</td><td>${num.format(r.rank)} / ${num.format(r.of)}</td><td>${num.format(r.sc)}</td></tr>`).join("")}</table>` : ""}`;
      const err = (t) => { $("lq-err").textContent = t; };
      lqSets().then((S) => { LQ.sets = S; const el = $("lq-set"); if (el) el.innerHTML = S.filter((s) => s.qs.length >= 10).map((s) => `<option value="${s.id}">${esc(s.n)} (${num.format(s.qs.length)})</option>`).join(""); }).catch(() => err("प्रश्नसंच लोड झाला नाही."));
      $("lq-join").onclick = async () => {
        const c = $("lq-code").value.replace(/\D/g, ""), n = $("lq-nick").value.trim();
        if (c.length !== 6) return err(LQERR.code); if (n.length < 2) return err(LQERR.nick);
        try { const r = await lqApi("/api/lq/join", { c, nick: n }); LS.set("vd-lq-nick", n); LS.set("vd-lq", { c, p: r.pid, nick: r.nick }); startPoll(); } catch (e) { err(LQERR[e.code] || "सामील होता आले नाही. इंटरनेट तपासा."); }
      };
      $("lq-new").onclick = async () => {
        const n = $("lq-hnick").value.trim(); if (n.length < 2) return err(LQERR.nick); if (!LQ.sets) return;
        const s = LQ.sets.find((x) => x.id === $("lq-set").value); if (!s) return;
        const qs = shuf(s.qs.slice()).slice(0, +$("lq-n").value).map((q) => ({ q: q.q, o: q.o, a: q.a, e: q.e || "" }));
        try { const r = await lqApi("/api/lq/new", { nick: n, title: s.n, per: +$("lq-per").value, qs }); LS.set("vd-lq-nick", n); LS.set("vd-lq", { c: r.code, p: r.pid, hk: r.hk, nick: n }); startPoll(); } catch (e) { err(LQERR[e.code] || "क्विझ तयार झाली नाही. इंटरनेट तपासा."); }
      };
    }
    function stopPoll() { clearInterval(LQ.poll); LQ.poll = null; clearInterval(LQ.tk); LQ.tk = null; }
    function startPoll() { stopPoll(); LQ.last = null; LQ.saved = false; LQ.sent = {}; lqTick(); LQ.poll = setInterval(lqTick, 1500); LQ.tk = setInterval(lqClock, 250); }
    function lqLeave() { LS.set("vd-lq", null); stopPoll(); if (location.hash.startsWith("#livequiz/")) history.replaceState(null, "", "#livequiz"); lqHome(); }
    async function lqTick() {
      const me = lqMe(); if (!me) return stopPoll();
      if (!location.hash.startsWith("#livequiz") && LQ.s && LQ.s.st === "lobby") return;
      let s; try { s = await lqApi(`/api/lq/s?c=${me.c}&p=${me.p}`); } catch (e) { if (e.code === "nf" || e.code === "player") { LS.set("vd-lq", null); lqHome(LQERR.nf); } return; }
      s.at = Date.now(); LQ.s = s; lqDraw(s);
    }
    function lqClock() { const s = LQ.s, el = $("lq-t"); if (!s || !el) return; const l = Math.max(0, Math.ceil((s.tl - (Date.now() - s.at)) / 1000)); el.textContent = num.format(l); el.classList.toggle("low", s.ph === "q" && l <= 5); const bar = $("lq-bar"); if (bar && s.ph === "q") bar.style.width = Math.max(0, Math.min(100, ((s.tl - (Date.now() - s.at)) / (s.per * 1000)) * 100)) + "%"; }
    const board = (s, n) => `<table class="lb-t"><thead><tr><th>क्र.</th><th>टोपणनाव</th><th class="n">गुण</th></tr></thead><tbody>${s.players.slice(0, n).map((x) => `<tr class="${x.me ? "me" : ""}"><td>${x.rank <= 3 ? ["🥇", "🥈", "🥉"][x.rank - 1] : num.format(x.rank)}</td><td>${esc(x.nick)}${x.host ? " 👑" : ""}${s.ph === "rev" && x.ok ? " ✔" : ""}</td><td class="n">${num.format(x.sc)}</td></tr>`).join("")}</tbody></table>`;
    function lqDraw(s) {
      const box = $("lq-box"); if (!box) return; const me = lqMe(); if (!me) return;
      const key = [s.st, s.ph, s.qi, s.my, s.count, s.answered].join("|");
      if (LQ.last === key) return; LQ.last = key;
      const head = `<div class="lq-head"><span>🎯 <b>${esc(s.title)}</b> · कोड <b class="lq-code">${esc(s.code)}</b></span><button class="chip" type="button" id="lq-leave">बाहेर पडा</button></div>`;
      if (s.st === "lobby") {
        const link = `https://shivdisha.in/#livequiz/${s.code}`, txt = `शिवदिशा लाइव्ह क्विझमध्ये माझ्यासोबत सामील व्हा! विषय: ${s.title}. कोड: ${s.code}\n${link}`;
        box.innerHTML = head + `<div class="card lq-card" style="text-align:center"><p class="sub" style="margin:0">क्विझ कोड</p><p class="lq-code-big">${esc(s.code)}</p>
          <p class="mk-row" style="justify-content:center"><a class="btn" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">📲 WhatsApp वर पाठवा</a><button class="btn ghost" type="button" id="lq-cp">🔗 लिंक कॉपी करा</button></p>
          <p class="sub">${num.format(s.n)} प्रश्न · प्रत्येकी ${num.format(s.per)} सेकंद</p>
          ${s.host ? `<button class="btn primary" type="button" id="lq-start">▶ सर्वजण आले, क्विझ सुरू करा (${num.format(s.count)} जण)</button>` : `<p><b>क्विझ तयार करणारे क्विझ सुरू करेपर्यंत थांबा…</b></p>`}</div>
          <h3 class="sec">सहभागी (${num.format(s.count)})</h3><p>${s.players.map((x) => `<span class="chip" style="cursor:default">${esc(x.nick)}${x.host ? " 👑" : ""}${x.me ? " (तुम्ही)" : ""}</span>`).join(" ")}</p>`;
        if ($("lq-start")) $("lq-start").onclick = async (e) => { e.currentTarget.disabled = true; try { await lqApi("/api/lq/start", { c: me.c, p: me.p, hk: me.hk }); lqTick(); } catch (x) { e.currentTarget.disabled = false; } };
        $("lq-cp").onclick = () => navigator.clipboard.writeText(txt).then(() => { $("lq-cp").textContent = "✅ कॉपी झाली"; }).catch(() => {});
      } else if (s.st === "run" && s.ph === "wait") {
        box.innerHTML = head + `<div class="card lq-card" style="text-align:center"><p>क्विझ सुरू होत आहे…</p><p class="lq-code-big" id="lq-t"></p></div>`;
      } else if (s.st === "run" && s.ph === "q") {
        const done = s.my >= 0 || LQ.sent[s.qi] != null, pick = s.my >= 0 ? s.my : LQ.sent[s.qi];
        box.innerHTML = head + `<div class="lq-qbar"><span>प्रश्न ${num.format(s.qi + 1)} / ${num.format(s.n)}</span><span class="mk-time" id="lq-t"></span></div><div class="lq-prog"><i id="lq-bar"></i></div>
          <div class="qcard"><h3>${MQ(s.q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts" id="lq-opts">${s.q.o.map((o, k) => `<button class="opt${pick === k ? " sel" : ""}" type="button" data-k="${k}"${done ? " disabled" : ""}>${esc(o)}</button>`).join("")}</div></div>
          <p class="sub">${done ? "✅ उत्तर नोंदवले. इतरांची वाट पाहत आहे…" : "लवकर उत्तर द्या: जितके लवकर, तितके जास्त गुण."} (${num.format(s.answered || 0)} / ${num.format(s.count)} जणांनी उत्तर दिले)</p>`;
        $("lq-opts").onclick = async (e) => {
          const b = e.target.closest(".opt"); if (!b || b.disabled) return; const k = +b.dataset.k; LQ.sent[s.qi] = k;
          $("lq-opts").querySelectorAll(".opt").forEach((x) => { x.disabled = true; x.classList.toggle("sel", x === b); });
          try { await lqApi("/api/lq/a", { c: me.c, p: me.p, qi: s.qi, k }); } catch (x) {}
          lqTick();
        };
      } else if (s.st === "run" && s.ph === "rev") {
        const my = s.rev.my, ok = my && my[1] > 0;
        box.innerHTML = head + `<div class="lq-qbar"><span>प्रश्न ${num.format(s.qi + 1)} / ${num.format(s.n)}: उत्तर</span><span class="sub" style="margin:0">पुढचा प्रश्न <b id="lq-t"></b> सेकंदांत</span></div>
          <div class="qcard"><h3>${MQ(s.q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><div class="opts">${s.q.o.map((o, k) => `<button class="opt${k === s.rev.a ? " right" : my && my[0] === k ? " wrong" : ""}" type="button" disabled>${esc(o)}</button>`).join("")}</div>${s.rev.e ? `<p class="exp">${esc(s.rev.e)}</p>` : ""}</div>
          <p class="lq-res ${ok ? "ok" : "bad"}">${ok ? `✔ बरोबर! +${num.format(my[1])} गुण` : my ? "✘ चूक" : "⏱ वेळ संपली"}</p>${board(s, 5)}`;
      } else if (s.st === "end") {
        const mine = s.players.find((x) => x.me);
        if (mine && !LQ.saved) { LQ.saved = true; const H = LS.get("vd-lq-hist", []); if (!H.some((r) => r.c === s.code && r.d === new Date().toISOString().slice(0, 10))) { H.unshift({ c: s.code, d: new Date().toISOString().slice(0, 10), t: s.title, rank: mine.rank, of: s.count, sc: mine.sc }); LS.set("vd-lq-hist", H.slice(0, 30)); (s.review || []).forEach((q) => { if (q.my !== q.a) srsWrong({ q: q.q, o: q.o, a: q.a, e: q.e }); }); } }
        stopPoll(); LS.set("vd-lq", null);
        box.innerHTML = head + `<h3 class="sec">🏁 क्विझ संपली! अंतिम क्रमवारी</h3>${mine ? `<p class="lq-res ok">तुमचा क्रमांक: ${num.format(mine.rank)} / ${num.format(s.count)} · गुण ${num.format(mine.sc)}</p>` : ""}${board(s, 60)}
          <p class="mk-row"><button class="btn primary" type="button" id="lq-again">➕ नवीन क्विझ</button></p>
          <details class="art-sec"><summary>सर्व प्रश्न व उत्तरे पाहा</summary><div class="quiz">${(s.review || []).map((q, i) => `<div class="qcard"><h3><b>${num.format(i + 1)}.</b>${MQ(q.q, (x) => esc(x).replace(/\n/g, '<br>'))}</h3><p style="margin:0">${q.my >= 0 && q.my !== q.a ? `तुमचे उत्तर: <span style="color:var(--warn)">${esc(q.o[q.my])}</span><br>` : ""}बरोबर उत्तर: <b style="color:var(--ok)">${esc(q.o[q.a])}</b></p>${q.e ? `<p class="exp">${BI.e(q, esc)}</p>` : ""}</div>`).join("")}</div></details>
          <p class="sub">चुकलेले प्रश्न ‘चुकलेले प्रश्न’ व ‘माझी उजळणी’ मध्ये जोडले आहेत.</p>`;
        $("lq-again").onclick = lqLeave;
      }
      const lv = $("lq-leave"); if (lv) lv.onclick = lqLeave;
      lqClock();
    }
    function lqRoute() {
      if (!location.hash.startsWith("#livequiz")) return;
      const me = lqMe(), code = (location.hash.split("/")[1] || "").replace(/\D/g, "");
      if (me && (!code || code === me.c)) { if (!LQ.poll) startPoll(); } else if (!(LQ.s && LQ.s.st === "end" && $("lq-again"))) lqHome();
    }

    /* ---- 5. डिजिटल अभ्यासिका ---- */
    const NOTES = [
      ["🏛️", "इतिहास", "प्राचीन ते आधुनिक भारत, महाराष्ट्र, समाजसुधारक", "gk", "इतिहास"],
      ["🌍", "भूगोल व पर्यावरण", "प्राकृतिक, भारत, महाराष्ट्र, जग, नकाशा", "gk", "भूगोल व पर्यावरण"],
      ["⚖️", "राज्यघटना व राज्यशास्त्र", "संविधान, संसद, न्यायव्यवस्था, पंचायत राज", "gk", "राज्यघटना व राज्यशास्त्र"],
      ["💰", "अर्थव्यवस्था", "सूक्ष्म-स्थूल, बँकिंग, अर्थसंकल्प, योजना", "gk", "अर्थव्यवस्था"],
      ["📊", "भारतीय आर्थिक सर्वेक्षण", "२०२५-२६ सविस्तर, २००० पासूनचा आढावा, संकल्पना", "gk", "भारतीय आर्थिक सर्वेक्षण"],
      ["🔬", "सामान्य विज्ञान", "भौतिक, रसायन, जीवशास्त्र, तंत्रज्ञान", "gk", "विज्ञान व तंत्रज्ञान"],
      ["👮", "पोलीस प्रशासन", "रचना, पदे, नवे फौजदारी कायदे", "gk", "पोलीस प्रशासन"],
      ["🔤", "मराठी व्याकरण", "२५ प्रकरणे: नियम, उदाहरणे, तक्ते", "gk", "मराठी"],
      ["🅰️", "English Grammar", "२६ प्रकरणे, स्पष्टीकरण मराठीत", "gk", "इंग्रजी"],
      ["➗", "अंकगणित", "सूत्रे, शॉर्टकट व तक्ते", "gk", "अंकगणित"],
      ["🧩", "बुद्धिमत्ता चाचणी", "शॉर्टकट, तक्ते, सूत्रे", "gk", "बुद्धिमत्ता"],
      ["📜", "भारतीय राज्यघटना", "कलमे, परिशिष्टे, घटनादुरुस्त्या", "ghatna", ""],
      ["🚩", "महाराष्ट्र विशेष", "महाराष्ट्राची सर्वांगीण माहिती", "mahagk", ""],
      ["📍", "माझा जिल्हा", "प्रत्येक जिल्ह्याच्या उपविषयवार नोट्स", "jilha", ""],
      ["🗞️", "चालू घडामोडी 2026", "विषयवार प्रश्नोत्तरे व वार्षिक संकलन", "chalu", ""]];
    const BOOKS = [
      ["https://books.ebalbharati.in/", "ई-बालभारती पाठ्यपुस्तके", "इयत्ता 1 ली ते 12 वी, मराठी व इतर माध्यमे (महाराष्ट्र राज्य मंडळ)"],
      ["https://ncert.nic.in/textbook.php", "NCERT पाठ्यपुस्तके", "इयत्ता 1 ली ते 12 वी, UPSC साठी मूलभूत पुस्तके"],
      ["https://epathshala.nic.in/", "ई-पाठशाला (NCERT)", "ई-पुस्तके, ऑडिओ व व्हिडिओ"],
      ["https://ndl.iitkgp.ac.in/", "राष्ट्रीय डिजिटल ग्रंथालय (NDLI)", "लाखो पुस्तके, प्रश्नपत्रिका व संदर्भ साहित्य"],
      ["https://publicationsdivision.nic.in/", "प्रकाशन विभाग: योजना, कुरुक्षेत्र", "चालू घडामोडी व शासकीय योजनांसाठी मासिके"]];
    function drawAbh() {
      const box = $("ab-box"); if (!box || box.dataset.done) return; box.dataset.done = "1";
      box.innerHTML = `<div class="filters" id="ab-jump">${[["ab-notes", "📚 विषयनिहाय नोट्स"], ["ab-books", "📖 ई-पुस्तके"], ["ab-audio", "🔊 ऑडिओ नोट्स"], ["ab-fc", "🃏 Flashcards"], ["ab-off", "📴 इंटरनेटशिवाय अभ्यास"], ["ab-my", "✍️ माझ्या नोट्स"], ["ab-focus", "⏲️ Focus Timer"]].map(([id, t]) => `<button class="chip" type="button" data-abj="${id}">${t}</button>`).join("")}</div>
        <h3 class="sec" id="ab-notes">📚 विषयनिहाय नोट्स</h3><p class="sub">संपूर्ण नोट्स, पोर्टलवरच वाचा. विषयावर टॅप करा.</p>
        <div class="ab-grid">${NOTES.map(([ic, t, d, h, g]) => `<a class="ab-tile" href="#${h}"${g ? ` data-gko="${esc(g)}"` : ""}><span class="ic">${ic}</span><b>${esc(t)}</b><small>${esc(d)}</small></a>`).join("")}</div>
        <h3 class="sec" id="ab-books">📖 ई-पुस्तके (अधिकृत, मोफत)</h3><p class="sub">शासनाच्या अधिकृत संकेतस्थळांवरील मोफत ई-पुस्तके. लिंक नवीन टॅबमध्ये उघडतात.</p>
        <div class="ab-grid">${BOOKS.map(([u, t, d]) => `<a class="ab-tile" href="${u}" target="_blank" rel="noopener"><span class="ic">📘</span><b>${esc(t)} ↗</b><small>${esc(d)}</small></a>`).join("")}</div>
        <h3 class="sec" id="ab-audio">🔊 ऑडिओ नोट्स</h3><div id="ab-tts"></div>
        <h3 class="sec" id="ab-fc">🃏 महत्त्वाच्या प्रश्नांचे Flashcards</h3><p class="sub">आधी प्रश्न, टॅप केल्यावर उत्तर. ‘माहीत आहे’ दाबलेले कार्ड पुढच्या वेळी येत नाहीत; ⭐ दाबून कार्ड ‘माझी उजळणी’त (1-3-7-30 दिवस) जोडा.</p><div class="filters" id="fc-tabs"><span class="sub">लोड होत आहे…</span></div><div class="flash" id="fc-card"></div>
        <h3 class="sec" id="ab-off">📴 इंटरनेटशिवाय अभ्यासाची सुविधा</h3><div id="off-box"></div>
        <h3 class="sec" id="ab-my">✍️ माझ्या नोट्स</h3><div id="my-box"></div>
        <h3 class="sec" id="ab-focus">⏲️ अभ्यासाचा Focus Timer</h3><p>पोमोडोरो पद्धतीने 25 किंवा 50 मिनिटे पूर्ण लक्ष देऊन अभ्यास. <b>फोकस मोड</b>मध्ये स्क्रीन पूर्ण भरते, स्क्रीन बंद होत नाही आणि अभ्यासादरम्यान फोनवर दुसरीकडे किती वेळा गेलात त्याची नोंद होते.</p><p><a class="btn primary" href="#timer" data-focus="1">🎯 फोकस मोड सुरू करा</a> <a class="btn" href="#timer">⏲️ अभ्यास टायमर</a></p>`;
      $("ab-jump").onclick = (e) => { const b = e.target.closest("[data-abj]"); if (!b) return; const el = $(b.dataset.abj), nv = document.querySelector("nav.sections"); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (nv ? nv.offsetHeight : 0) - 8, behavior: "smooth" }); };
      $("ab-tts").innerHTML = "speechSynthesis" in window ? `<p>सर्व विषयांच्या नोट्स आता <b>ऐकता</b> येतात: कोणत्याही नोट्समधील प्रकरण / टॉपिक उघडा आणि वर दिसणारे <b>🔊 ऐका</b> बटण दाबा. वेग कमी-जास्त करता येतो. प्रवासात किंवा डोळ्यांना विश्रांती देताना उपयोगी.</p><p class="sub">${ttsVoice() ? "✅ तुमच्या फोन / ब्राउझरमध्ये मराठी किंवा हिंदी आवाज उपलब्ध आहे." : "ℹ️ फोनमध्ये मराठी आवाज नसल्यास: Settings → Text-to-speech → Google Speech Services → भाषा ‘मराठी’ डाउनलोड करा."}</p><p><button class="btn" type="button" id="tts-demo">🔊 नमुना ऐका</button></p>` : `<p class="sub">या ब्राउझरमध्ये ऐकण्याची सुविधा (Text-to-speech) नाही. Chrome किंवा Safari वापरा.</p>`;
      if ($("tts-demo")) $("tts-demo").onclick = () => ttsSpeak("नमस्कार! शिवदिशा डिजिटल अभ्यासिकेत आपले स्वागत आहे. कोणत्याही नोट्समधील टॉपिक उघडा आणि ऐका बटण दाबा.", $("tts-demo"));
      fcInit(); offDraw(); myDraw();
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-gko]"); if (a) { const g = a.dataset.gko; let n = 0; const t = setInterval(() => { const b = [...document.querySelectorAll("#gk-grp [data-gkg]")].find((x) => x.textContent.replace(/\s*\(.*$/, "").trim().endsWith(g)); if (b || ++n > 400) { clearInterval(t); if (b) { b.click(); b.scrollIntoView({ block: "nearest" }); } } }, 150); }
      if (e.target.closest("[data-focus]")) { let n = 0; const t = setInterval(() => { if (window.__focusOpen || ++n > 30) { clearInterval(t); window.__focusOpen && window.__focusOpen(); } }, 120); }
    });

    /* ऑडिओ नोट्स (Text-to-speech) */
    const TTS = { on: false, btn: null, rate: +LS.get("vd-tts-rate", 1) || 1 };
    function ttsVoice() { const V = window.speechSynthesis ? speechSynthesis.getVoices() : []; return V.find((v) => /^mr/i.test(v.lang)) || V.find((v) => /^hi/i.test(v.lang)) || null; }
    function ttsStop() { if (window.speechSynthesis) speechSynthesis.cancel(); TTS.on = false; if (TTS.btn) TTS.btn.textContent = "🔊 ऐका"; TTS.btn = null; }
    function ttsSpeak(text, btn) {
      if (!window.speechSynthesis) return; const same = TTS.btn === btn && TTS.on; ttsStop(); if (same) return;
      const parts = String(text).replace(/\s+/g, " ").split(/(?<=[।.!?:;])\s+/).flatMap((s) => s.length > 220 ? s.match(/.{1,220}(\s|$)/g) : [s]).filter((s) => s.trim());
      const v = ttsVoice(); TTS.on = true; TTS.btn = btn; if (btn) btn.textContent = "⏹ थांबवा";
      parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.lang = v ? v.lang : "mr-IN"; if (v) u.voice = v; u.rate = TTS.rate; if (i === parts.length - 1) u.onend = () => { if (TTS.btn === btn) ttsStop(); }; speechSynthesis.speak(u); });
    }
    if ("speechSynthesis" in window) {
      try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; } catch (e) {}
      document.addEventListener("toggle", (e) => {
        const d = e.target; if (!(d instanceof HTMLDetailsElement) || !d.open || d.querySelector(":scope > .tts-bar")) return;
        if (!d.closest(".nn-notes, .dnotes, .kwbox")) return; const sm = d.querySelector(":scope > summary"); if (!sm) return;
        const bar = document.createElement("div"); bar.className = "tts-bar";
        bar.innerHTML = `<button class="chip" type="button" data-tts="go">🔊 ऐका</button><label>वेग <select data-tts="rate">${[0.75, 0.9, 1, 1.15, 1.3].map((r) => `<option value="${r}"${r === TTS.rate ? " selected" : ""}>${num.format(r)}×</option>`).join("")}</select></label>`;
        sm.after(bar);
      }, true);
      document.addEventListener("click", (e) => {
        const b = e.target.closest('[data-tts="go"]'); if (!b) return; const d = b.closest("details");
        const c = d.cloneNode(true); c.querySelectorAll(".tts-bar, summary ~ details:not([open]), style, script, .bm").forEach((x) => x.remove());
        const title = (d.querySelector(":scope > summary") || {}).textContent || "";
        c.querySelectorAll("summary").forEach((s, i) => { if (i === 0) s.remove(); });
        ttsSpeak(title + ". " + c.textContent, b);
      });
      document.addEventListener("change", (e) => { const s = e.target.closest('[data-tts="rate"]'); if (!s) return; TTS.rate = +s.value; LS.set("vd-tts-rate", TTS.rate); document.querySelectorAll('[data-tts="rate"]').forEach((x) => { x.value = s.value; }); });
      window.addEventListener("hashchange", ttsStop);
    }

    /* Flashcards */
    const FC = { decks: [], cur: null, q: [], i: 0, show: false };
    const fcKnown = () => LS.get("vd-fc-known", {});
    async function fcInit() {
      try {
        const [qz, pp, dq] = await Promise.all([get("data/quiz.json"), get("data/police_pyq.json").catch(() => null), get("data/dainik_quiz.json").catch(() => null)]);
        const ok = (q) => q && q.q && Array.isArray(q.o) && q.a >= 0 && q.a < q.o.length;
        if (dq) FC.decks.push({ id: "ca", n: "🗞️ चालू घडामोडी (30 दिवस)", c: dq.days.slice(0, 30).flatMap((d) => d.qs).filter(ok).map((q) => ({ q: q.q, a: q.o[q.a], e: q.e || "" })) });
        qz.sets.forEach((s) => FC.decks.push({ id: "qz-" + s.id, n: s.name || s.title || s.id, c: s.qs.filter(ok).map((q) => ({ q: q.q, a: q.o[q.a], e: q.e || "" })) }));
        if (pp) pp.categories.forEach((c) => FC.decks.push({ id: "pp-" + c.id, n: "👮 PYQ: " + c.name, c: c.items.filter((x) => x && x[0] && x[1]).map((x) => ({ q: x[0], a: String(x[1]).split(/\s*·\s*परीक्षा:/)[0], e: "" })) }));
        FC.decks = FC.decks.filter((d) => d.c.length >= 5);
      } catch (e) { $("fc-tabs").innerHTML = `<span class="sub">प्रश्नसंच लोड झाला नाही.</span>`; return; }
      $("fc-tabs").innerHTML = FC.decks.map((d, i) => `<button class="chip" type="button" data-fcd="${d.id}" aria-pressed="${i === 0}">${esc(d.n)} (${num.format(d.c.length)})</button>`).join("");
      chipTabs("fc-tabs", "fcd", fcOpen); fcOpen(FC.decks[0].id);
    }
    function fcOpen(id) { const d = FC.decks.find((x) => x.id === id); if (!d) return; FC.cur = d; const K = new Set(fcKnown()[id] || []); FC.q = shuf(d.c.filter((x) => !K.has(hsh(x.q)))); FC.i = 0; FC.show = false; fcDraw(); }
    function fcDraw() {
      const el = $("fc-card"), d = FC.cur; if (!el || !d) return; const K = (fcKnown()[d.id] || []).length;
      if (FC.i >= FC.q.length) { el.innerHTML = `<div class="fc"><p class="fq">🎉 हा संच पूर्ण! ${num.format(d.c.length)} पैकी ${num.format(K)} कार्ड तुम्हाला माहीत आहेत.</p><div class="fbtn"><button class="btn" type="button" data-fca="re">↻ पुन्हा सुरू करा (माहीत असलेली कार्डही)</button></div></div>`; return; }
      const x = FC.q[FC.i], sid = "fc:" + hsh(x.q), inS = !!SRS[sid];
      el.innerHTML = `<div class="fc fc-flip${FC.show ? " on" : ""}" data-fca="flip"><span class="k">${esc(d.n)} · ${num.format(FC.i + 1)} / ${num.format(FC.q.length)} · माहीत: ${num.format(K)}</span><p class="fq">${MQ(x.q, esc)}</p>${FC.show ? `<p class="fa">${esc(x.a)}</p>${x.e ? `<span class="c">${esc(x.e)}</span>` : ""}` : `<span class="c">👆 उत्तर पाहण्यासाठी कार्डवर टॅप करा</span>`}</div>
        <div class="fbtn">${FC.show ? `<button class="btn" type="button" data-fca="know">✔ माहीत आहे</button><button class="btn ghost" type="button" data-fca="again">↻ पुन्हा विचारा</button>` : `<button class="btn" type="button" data-fca="flip">उत्तर पाहा</button><button class="btn ghost" type="button" data-fca="skip">पुढे →</button>`}<button class="btn ghost" type="button" data-fca="star" aria-pressed="${inS}">${inS ? "⭐ उजळणीत आहे" : "☆ उजळणीत जोडा"}</button></div>`;
    }
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-fca]"); if (!b || !$("fc-card") || !$("fc-card").contains(b)) return; const a = b.dataset.fca, d = FC.cur, x = FC.q[FC.i];
      if (a === "flip") FC.show = !FC.show;
      else if (a === "know") { const K = fcKnown(); K[d.id] = [...new Set([...(K[d.id] || []), hsh(x.q)])]; LS.set("vd-fc-known", K); FC.i++; FC.show = false; }
      else if (a === "again") { FC.q.push(x); FC.i++; FC.show = false; }
      else if (a === "skip") { FC.i++; FC.show = false; }
      else if (a === "star") { const id = "fc:" + hsh(x.q); if (SRS[id]) { delete SRS[id]; saveSRS(); } else srsAdd(id, { s: "qz", q: x.q, a: x.a, c: x.e }, dayN() + 1); }
      else if (a === "re") { const K = fcKnown(); delete K[d.id]; LS.set("vd-fc-known", K); fcOpen(d.id); return; }
      fcDraw();
    });

    /* इंटरनेटशिवाय अभ्यास */
    const OFFC = "shivdisha-offline";
    async function offDraw(msg) {
      const box = $("off-box"); if (!box) return;
      const sw = "serviceWorker" in navigator && "caches" in window && HASAPI, st = LS.get("vd-off", null);
      let est = ""; try { if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); est = `फोनमध्ये वापरलेली जागा: सुमारे ${num.format(Math.round((e.usage || 0) / 1048576))} MB`; } } catch (e) {}
      box.innerHTML = `<p>आत्ता: <b>${navigator.onLine ? "🟢 इंटरनेट सुरू" : "🔴 इंटरनेट बंद (ऑफलाइन)"}</b>. एकदा पोर्टल उघडल्यावर मुख्य भाग इंटरनेटशिवायही उघडतो. खालील बटण दाबून सर्व नोट्स, सामान्य ज्ञान, चालू घडामोडी, सराव प्रश्न व जिल्हा नोट्स फोनमध्ये जतन करा; मग गावात, प्रवासात किंवा नेट नसताना अभ्यास करा.</p>
        ${sw ? `<p class="mk-row"><button class="btn primary" type="button" id="off-core">📥 अभ्यास साहित्य ऑफलाइनसाठी जतन करा</button><button class="btn" type="button" id="off-pyq">📥 मागील प्रश्नपत्रिकाही जतन करा (मोठी, Wi-Fi वर करा)</button></p><div class="lq-prog" id="off-pw" hidden><i id="off-p"></i></div><p class="sub" id="off-msg">${esc(msg || (st ? `✅ शेवटचे जतन: ${fmt.format(new Date(st.d))} (${num.format(st.n)} फाईल्स, सुमारे ${num.format(st.mb)} MB). नवीन माहितीसाठी अधूनमधून पुन्हा जतन करा.` : ""))}</p><p class="sub">${esc(est)}</p>` : `<p class="sub">ही सुविधा shivdisha.in वर Chrome / Safari मध्ये चालते. Android ॲप आधीपासूनच ऑफलाइन चालते.</p>`}`;
      if (!sw) return;
      const run = async (grp) => {
        const msgEl = $("off-msg"), pw = $("off-pw"), pb = $("off-p"); ["off-core", "off-pyq"].forEach((id) => { $(id).disabled = true; });
        try {
          try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
          const L = await fetch("data/offline.json", { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
          const files = L.files.filter((f) => f.g === "core" || (grp === "pyq" && f.g === "pyq")), tot = files.reduce((a, f) => a + f.b, 0);
          const c = await caches.open(OFFC); let done = 0, bytes = 0, fail = 0; pw.hidden = false;
          const q = files.slice(); const worker = async () => { while (q.length) { const f = q.shift(); try { const r = await fetch(f.u, { cache: "no-cache" }); if (r.ok) await c.put(new URL(f.u, location.href).href, r); else fail++; } catch (e) { fail++; } done++; bytes += f.b; pb.style.width = Math.round((bytes * 100) / tot) + "%"; msgEl.textContent = `जतन होत आहे… ${num.format(done)} / ${num.format(files.length)} फाईल्स (${num.format(Math.round(bytes / 1048576))} / ${num.format(Math.round(tot / 1048576))} MB)`; } };
          await Promise.all([1, 2, 3, 4].map(worker));
          LS.set("vd-off", { d: new Date().toISOString().slice(0, 10), n: done - fail, mb: Math.round(tot / 1048576) });
          offDraw(fail ? `⚠️ ${num.format(fail)} फाईल्स जतन झाल्या नाहीत; इंटरनेट तपासून पुन्हा प्रयत्न करा.` : "✅ सर्व अभ्यास साहित्य फोनमध्ये जतन झाले. आता इंटरनेटशिवायही नोट्स व सराव उघडतील.");
        } catch (e) { msgEl.textContent = "जतन करता आले नाही. इंटरनेट तपासून पुन्हा प्रयत्न करा."; ["off-core", "off-pyq"].forEach((id) => { $(id).disabled = false; }); }
      };
      $("off-core").onclick = () => run("core"); $("off-pyq").onclick = () => run("pyq");
    }
    window.addEventListener("online", () => offDraw()); window.addEventListener("offline", () => offDraw());

    /* माझ्या नोट्स */
    const MYS = ["सामान्य", "इतिहास", "भूगोल", "राज्यघटना", "अर्थव्यवस्था", "विज्ञान", "चालू घडामोडी", "मराठी", "इंग्रजी", "गणित", "बुद्धिमत्ता", "पोलीस भरती", "इतर"];
    const MY = () => { const a = LS.get("vd-mynotes", []); return Array.isArray(a) ? a : []; };
    let myEdit = null, myF = "";
    function myDraw() {
      const box = $("my-box"); if (!box) return; const A = MY(), ed = myEdit ? A.find((x) => x.id === myEdit) : null;
      let logged = false; try { logged = !!localStorage.getItem("vd-g-user"); } catch (e) {}
      box.innerHTML = `<p class="sub">अभ्यास करताना स्वतःचे मुद्दे, सूत्रे, शंका लिहून ठेवा. ${logged ? "✅ Google ने लॉगिन असल्याने तुमच्या नोट्स सर्व डिव्हाइसवर दिसतील." : "नोट्स या फोनमध्ये जतन होतात<span class='lg-only'>; वर Google ने लॉगिन केल्यास सर्व डिव्हाइसवर दिसतील</span>."}</p>
        <div class="card my-ed"><input id="my-t" maxlength="120" placeholder="शीर्षक (उदा. घटनादुरुस्ती क्रमांक लक्षात ठेवण्याची ट्रिक)" value="${esc(ed ? ed.t : "")}" class="lq-in" aria-label="शीर्षक">
          <select id="my-s" class="lq-in" aria-label="विषय">${MYS.map((s) => `<option${ed && ed.s === s ? " selected" : ""}>${s}</option>`).join("")}</select>
          <textarea id="my-x" rows="7" maxlength="20000" placeholder="इथे तुमची नोट लिहा…" class="lq-in" aria-label="नोट">${esc(ed ? ed.x : "")}</textarea>
          <div class="mk-row"><button class="btn primary" type="button" id="my-save">💾 ${ed ? "बदल जतन करा" : "नोट जतन करा"}</button>${ed ? `<button class="btn ghost" type="button" id="my-cancel">रद्द करा</button>` : ""}<span class="sub" id="my-msg" style="margin:0"></span></div></div>
        ${A.length ? `<div class="mk-row" style="margin-top:12px"><input id="my-q" type="search" placeholder="माझ्या नोट्समध्ये शोधा" value="${esc(myF)}" class="lq-in" style="flex:1 1 200px;margin:0" aria-label="माझ्या नोट्समध्ये शोधा"><span class="sub" style="margin:0">${num.format(A.length)} नोट्स</span></div><div id="my-list"></div>` : ""}`;
      const list = () => { const el = $("my-list"); if (!el) return; const t = myF.trim().toLowerCase(), tm = BIL.make(t);
        const L = MY().filter((x) => !t || tm(x.t + " " + x.s + " " + x.x)).sort((a, b) => b.u - a.u);
        el.innerHTML = L.length ? L.map((x) => `<details class="art-sec my-n"><summary><b>${esc(x.t || "शीर्षक नाही")}</b> <span class="chip" style="cursor:default;padding:1px 8px">${esc(x.s)}</span> <small class="sub">${esc(fmt.format(new Date(x.u)))}</small></summary><div class="my-body">${esc(x.x).replace(/\n/g, "<br>")}</div><p class="mk-row"><button class="chip" type="button" data-mye="${x.id}">✏️ संपादित करा</button><button class="chip" type="button" data-myd="${x.id}">🗑️ हटवा</button></p></details>`).join("") : `<p class="sub">काहीही सापडले नाही.</p>`; };
      list();
      if ($("my-q")) $("my-q").oninput = (e) => { myF = e.target.value; list(); };
      $("my-save").onclick = () => {
        const t = $("my-t").value.trim(), x = $("my-x").value.trim(), s = $("my-s").value; if (!t && !x) { $("my-msg").textContent = "आधी काहीतरी लिहा."; return; }
        const B = MY(); if (myEdit) { const o = B.find((n) => n.id === myEdit); if (o) Object.assign(o, { t, x, s, u: Date.now() }); } else { if (B.length >= 500) { $("my-msg").textContent = "कमाल 500 नोट्स. जुन्या नोट्स हटवा."; return; } B.unshift({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t, x, s, u: Date.now() }); }
        LS.set("vd-mynotes", B); myEdit = null; myDraw(); $("my-msg").textContent = "✅ जतन झाली";
      };
      if ($("my-cancel")) $("my-cancel").onclick = () => { myEdit = null; myDraw(); };
      if ($("my-list")) $("my-list").onclick = (e) => {
        const ed2 = e.target.closest("[data-mye]"), del = e.target.closest("[data-myd]");
        if (ed2) { myEdit = ed2.dataset.mye; myDraw(); $("my-t").focus(); $("my-box").scrollIntoView({ block: "start" }); }
        if (del) { if (del.dataset.arm) { LS.set("vd-mynotes", MY().filter((n) => n.id !== del.dataset.myd)); myDraw(); } else { del.dataset.arm = "1"; del.textContent = "खात्री? पुन्हा दाबा"; setTimeout(() => { if (del.isConnected) { delete del.dataset.arm; del.textContent = "🗑️ हटवा"; } }, 4000); } }
      };
    }

    /* Focus Timer: फोकस मोड */
    (function focusMode() {
      const tb = $("tm-box"); if (!tb || !$("tm-go")) return;
      const FD = () => { const f = LS.get("vd-focus", {}); return f && typeof f === "object" ? f : {}; };
      const row = $("tm-go").parentElement; row.insertAdjacentHTML("beforeend", `<button class="btn" type="button" id="tm-focus">🎯 फोकस मोड</button>`);
      tb.insertAdjacentHTML("beforeend", `<p class="sub" id="tm-dist"></p>`);
      const ov = document.createElement("div"); ov.id = "focus-ov"; ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-label", "फोकस मोड");
      ov.innerHTML = `<div class="fo-in"><p class="fo-ph" id="fo-ph"></p><p class="fo-t" id="fo-t"></p><p class="fo-q" id="fo-q"></p><p class="mk-row" style="justify-content:center"><button class="btn primary" type="button" id="fo-go"></button><button class="btn" type="button" id="fo-x">✕ फोकस मोडमधून बाहेर</button></p><p class="fo-s" id="fo-s"></p></div>`;
      document.body.appendChild(ov);
      const Q = ["एका वेळी एकच काम: फक्त हा विषय.", "फोन बाजूला, लक्ष पुस्तकावर.", "आजचा थोडा अभ्यास, उद्याचे मोठे यश.", "सातत्य हीच यशाची गुरुकिल्ली.", "विश्रांतीच्या वेळी उठून पाणी प्या, डोळ्यांना आराम द्या."];
      let lock = null, iv = null;
      const running = () => /थांबवा/.test($("tm-go").textContent);
      const distTxt = () => { const n = FD()[dayN()] || 0; return n ? `आज अभ्यासादरम्यान ${num.format(n)} वेळा फोनवर दुसरीकडे गेलात.` : "आज अभ्यासादरम्यान एकदाही लक्ष विचलित झाले नाही. 👍"; };
      const sync = () => { $("fo-t").textContent = $("tm-t").textContent; $("fo-ph").textContent = $("tm-ph").textContent; $("fo-go").textContent = running() ? "⏸ थांबवा" : "▶ सुरू करा"; $("fo-s").textContent = distTxt(); $("tm-dist").textContent = distTxt(); };
      const open = async () => { ov.hidden = false; $("fo-q").textContent = Q[dayN() % Q.length]; sync(); clearInterval(iv); iv = setInterval(sync, 500); try { if (ov.requestFullscreen) await ov.requestFullscreen(); } catch (e) {} try { if (navigator.wakeLock) lock = await navigator.wakeLock.request("screen"); } catch (e) {} if (!running()) $("tm-go").click(); sync(); };
      const close = () => { ov.hidden = true; clearInterval(iv); try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {} try { lock && lock.release(); } catch (e) {} lock = null; sync(); };
      window.__focusOpen = open;
      $("tm-focus").onclick = open; $("fo-x").onclick = close; $("fo-go").onclick = () => { $("tm-go").click(); sync(); };
      document.addEventListener("visibilitychange", async () => {
        if (document.hidden && running() && /अभ्यास/.test($("tm-ph").textContent)) { const f = FD(), t = dayN(); f[t] = (f[t] || 0) + 1; Object.keys(f).forEach((k) => { if (+k < t - 60) delete f[k]; }); LS.set("vd-focus", f); }
        if (!document.hidden && !ov.hidden && navigator.wakeLock) { try { lock = await navigator.wakeLock.request("screen"); } catch (e) {} }
        sync();
      });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !ov.hidden) close(); });
      sync();
    })();

    /* ---- routing hooks ---- */
    const onR = () => { const h = location.hash.split("/")[0];
      if (h === "#vishleshan") drawVish();
      if (h === "#chuk") drawRe();
      if (h === "#abhyasika") { drawAbh(); myDraw(); }
      if (h === "#livequiz") lqRoute(); };
    window.addEventListener("hashchange", onR); setTimeout(onR, 300);
    if (lqMe()) setTimeout(() => { if (!location.hash.startsWith("#livequiz")) { const m = lqMe(); /* चालू क्विझ असल्यास मुख्यपृष्ठावर आठवण */ const b = $("home-tiles"); if (b && m) b.insertAdjacentHTML("afterbegin", `<a class="cd-bar" href="#livequiz" style="margin-bottom:10px"><b class="n">👥</b><span><b>तुमची लाइव्ह क्विझ (कोड ${esc(m.c)}) सुरू आहे</b><br><small>परत जाण्यासाठी टॅप करा</small></span></a>`); } }, 800);
  })();

  /* रोजचा WhatsApp / Telegram संदेश */
  if (HASAPI) get("data/sandesh.json").then((s) => {
    if (!s.wa_text) return; $("sd-box").hidden = false; $("sd-text").textContent = s.wa_text;
    $("sd-wa").href = "https://wa.me/?text=" + encodeURIComponent(s.wa_text);
    $("sd-copy").addEventListener("click", () => { navigator.clipboard.writeText(s.wa_text).then(() => { $("sd-copy").textContent = "✅ कॉपी झाला"; }).catch(() => {}); });
    get("data/portal.json").then((p) => { if (p.telegram_url) { $("sd-tg").href = p.telegram_url; $("sd-tg").hidden = false; } }).catch(() => {});
  }).catch(() => {});

  BOOT = false; startV();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http") && !/claude\.ai|claudeusercontent/.test(location.host)) {
    try {
      const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((r) => { try { r.update(); } catch (e) {} }).catch(() => {});
    } catch (e) {}
  }
  /* ---------- मध्यरात्रीनंतर तारीख बदलली की पेज ताजे करणे ---------- */
  (function dayWatch() {
    const day0 = dayN();
    const TIMERS = ["lq-t", "re-t", "mk-t", "rs-t", "pq-t", "gq-t", "gb-t", "mx-t", "up-t", "ct-tm", "pjt-tm", "pbd-tm"];
    const busy = () => TIMERS.some((id) => { const el = $(id); return el && el.offsetParent !== null; });
    const check = () => {
      if (dayN() === day0) return;
      if (!busy()) { location.reload(); return; }
      if ($("day-chg")) return;
      const b = document.createElement("div"); b.id = "day-chg"; b.setAttribute("role", "status");
      b.innerHTML = `<span>📅 तारीख बदलली आहे. चाचणी संपल्यावर नवीन तारखेची माहिती पाहण्यासाठी पेज ताजे करा.</span><button type="button" class="btn" onclick="location.reload()">🔄 ताजे करा</button><button type="button" class="x" aria-label="बंद करा" onclick="this.parentNode.remove()">✕</button>`;
      document.body.appendChild(b);
    };
    setInterval(check, 60000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
    window.addEventListener("pageshow", check); window.addEventListener("focus", check);
  })();
  /* ---------- "लोड होत आहे…" खूप वेळ राहिल्यास स्पष्ट सूचना ---------- */
  setInterval(() => {
    document.querySelectorAll("main section:not([hidden]) .sub, main section:not([hidden]) .empty").forEach((el) => {
      if (el.textContent.trim() !== "लोड होत आहे…") return;
      const t = +el.dataset.wt || 0; if (!t) { el.dataset.wt = Date.now(); return; }
      if (Date.now() - t > 15000) el.outerHTML = `<p class="empty">माहिती लोड झाली नाही. इंटरनेट कनेक्शन तपासा आणि <button class="btn" type="button" onclick="location.reload()">🔄 पुन्हा लोड करा</button></p>`;
    });
  }, 5000);
  get("data/dainik_recent.json").catch(() => get("data/dainik.json")).then((g) => { $("stamp").textContent = g.asOf ? "चालू घडामोडी शेवटच्या अपडेट: " + fmt.format(d(g.asOf)) : ""; }).catch(() => { $("stamp").textContent = ""; });
})();
