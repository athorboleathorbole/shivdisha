try {
/* विद्यार्थी वैयक्तिक डॅशबोर्ड (Ajit, 2026-12-21): Google लॉगिन, प्रोफाइल, पात्र नोकऱ्या, माझे अर्ज, प्रगती, जतन केलेले.
   नवीन माहिती फक्त vd-dash (प्रोफाइल) व vd-apps (अर्ज) मध्ये; बाकी सर्व पोर्टलच्या आधीच्या नोंदींतून (vd-prof, vd-sb, vd-goal,
   vd-ans, vd-streak, vd-study, vd-syl, vd-mk-hist, vd-bm, vd-wrong, vd-mynotes, vd-srs). vd-* नोंदी Google लॉगिन असल्यास आपोआप सिंक होतात. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var sec = $("dashboard"); if (!sec) return;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var LS = { get: function (k, f) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? f : v; } catch (e) { return f; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var num = new Intl.NumberFormat("mr-IN"), fmt = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short", year: "numeric" }), fDM = new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "short" });
  var dayN = function (dt) { dt = dt || new Date(); return Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 864e5); };
  var pd = function (s) { return /^\d{4}-\d{2}-\d{2}$/.test(s || "") ? new Date(s + "T12:00:00") : null; };
  var left = function (s) { var x = pd(s); return x ? dayN(x) - dayN() : null; };
  var iso = function (dt) { dt = dt || new Date(); return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); };
  var get = function (u) { return window.__get ? window.__get(u) : fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); };

  var EDU = [["10", "10 वी"], ["iti", "ITI"], ["12", "12 वी"], ["dip", "डिप्लोमा"], ["grad", "पदवी"], ["pg", "पदव्युत्तर"]];
  var OKE = { "10": ["10"], iti: ["10", "iti"], "12": ["10", "12"], dip: ["10", "12", "dip"], grad: ["10", "12", "grad"], pg: ["10", "12", "grad", "pg"] };
  var RANK = { "10": 1, iti: 1, "12": 2, dip: 2, grad: 3, pg: 3 }, LV = { "10th": 1, "12th": 2, graduate: 3 };
  var CAT = [["open", "खुला"], ["ews", "EWS"], ["obc", "OBC / VJ-NT / SBC"], ["scst", "SC / ST"]];
  var EX = [
    { id: "rajyaseva", t: "MPSC राज्यसेवा", ex: "rajyaseva", re: /राज्यसेवा|लोकसेवा आयोग|MPSC/ },
    { id: "combined", t: "MPSC गट-ब / गट-क", ex: "combined", re: /गट-ब|गट-क|गट ब|गट क|लोकसेवा आयोग|MPSC/ },
    { id: "upsc", t: "UPSC", ex: "upsc", re: /UPSC|संघ लोकसेवा/ },
    { id: "police", t: "पोलीस भरती", ex: "police", re: /पोलीस|SRPF|कारागृह/ },
    { id: "talathi", t: "तलाठी / ग्रामसेवक / ZP", ex: "talathi", re: /तलाठी|ग्रामसेवक|जिल्हा परिषद|महसूल/ },
    { id: "ssc", t: "SSC", ex: "ssc", re: /SSC|कर्मचारी निवड आयोग/ },
    { id: "bank", t: "बँक भरती", ex: "ibps", re: /बँक|IBPS|SBI|RBI|नाबार्ड|NABARD/ },
    { id: "rrb", t: "रेल्वे भरती", ex: "rrb", re: /रेल्वे|RRB/ },
    { id: "agniveer", t: "अग्निवीर / सैन्य", ex: "", re: /अग्निवीर|सैन्य|लष्कर|भूदल|नौदल|हवाई ?दल|Agniveer/ },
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
  var STEPS = ["📝 अर्ज करायचा आहे", "✅ अर्ज भरला", "💳 शुल्क भरले", "🎫 प्रवेशपत्र आले", "✍️ परीक्षा दिली", "📊 निकाल लागला", "🏆 निवड झाली", "❌ निवड झाली नाही"];
  var D = { jobs: [], sb: null, dist: [], exams: [] }, loaded = false;

  /* ---------- प्रोफाइल (आधीच्या vd-prof / vd-sb / vd-goal नोंदींतून सुरुवात) ---------- */
  function prof() {
    var P = LS.get("vd-dash", {}), pr = LS.get("vd-prof", {}), sb = LS.get("vd-sb", {});
    var edu = P.edu || sb.edu || ({ 1: "10", 2: "12", 3: "grad" })[pr.edu] || "";
    var g = LS.get("vd-goal", ""), ex = Array.isArray(P.ex) ? P.ex : g ? [g] : [];
    return { edu: edu, dob: pr.dob || (sb.age && sb.age.dob) || "", cat: (sb.age && sb.age.cat === "ews") ? "ews" : (P.cat || pr.cat || "open"), pwd: !!pr.pwd, dist: pr.dist != null ? String(pr.dist) : "", ex: ex };
  }
  function saveProf(p) {
    LS.set("vd-dash", { edu: p.edu, cat: p.cat, ex: p.ex, t: Date.now() });
    var pr = LS.get("vd-prof", {}); pr.edu = p.edu ? String(RANK[p.edu]) : pr.edu; pr.dob = p.dob; pr.cat = p.cat === "ews" ? "open" : p.cat; pr.pwd = p.pwd; pr.dist = p.dist;
    var a = ageOn(p.dob); if (a) pr.age = String(a.y); LS.set("vd-prof", pr);
    var sb = LS.get("vd-sb", {}); if (p.edu) sb.edu = p.edu === "pg" ? "grad" : p.edu; sb.age = Object.assign({}, sb.age || {}, { dob: p.dob, cat: p.cat, pwd: p.pwd }); sb.dist = p.dist === "" ? null : +p.dist; LS.set("vd-sb", sb);
    if (p.ex[0]) LS.set("vd-goal", p.ex[0]);
  }
  function ageOn(dob, ref) { var b = pd(dob); if (!b) return null; var r = ref || new Date(), y = r.getFullYear() - b.getFullYear(), m = r.getMonth() - b.getMonth(); if (r.getDate() < b.getDate()) m--; if (m < 0) { y--; m += 12; } return { y: y, m: m }; }
  var distName = function (p) { var x = p.dist !== "" ? D.dist[+p.dist] : null; return x ? x.mr : ""; };
  var goalRe = function (p) { return EX.filter(function (e) { return p.ex.indexOf(e.id) >= 0; }); };

  /* ---------- पात्रता ---------- */
  function liveElig(j, p) {
    var l = pd(j.last); if (l && dayN(l) < dayN()) return null;
    var why = [];
    if (p.edu) {
      if (Array.isArray(j.edu) && j.edu.length) { if (!j.edu.some(function (e) { return OKE[p.edu].indexOf(e) >= 0; })) return null; }
      else if ((LV[j.level] || 1) > RANK[p.edu]) return null;
    }
    var m = String(j.age || "").match(/(\d+)\s*ते\s*(\d+)\s*वर्षे/), central = /अखिल भारत/.test(j.region || "");
    if (m && p.dob) {
      var r = 0, rw = [];
      if (central) { if (p.cat === "obc") { r += 3; rw.push("OBC 3"); } if (p.cat === "scst") { r += 5; rw.push("SC/ST 5"); } if (p.pwd) { r += 10; rw.push("दिव्यांग 10"); } }
      else if (p.cat !== "open") { r += 5; rw.push("सवलत 5"); }
      var a = ageOn(p.dob, l || new Date()); if (!a || a.y < +m[1] || a.y > +m[2] + r) return null;
      why.push("वय " + num.format(a.y) + " वर्षे · मर्यादा " + num.format(+m[1]) + "–" + num.format(+m[2] + r) + (rw.length ? " (" + rw.join(", ") + ")" : ""));
    } else if (m) why.push("वयोमर्यादा: " + j.age);
    var dn = distName(p), rg = j.region || "";
    if (dn && !/अखिल भारत|महाराष्ट्र|राज्य/.test(rg) && rg.indexOf(dn) < 0) return null;
    var hit = goalRe(p).some(function (e) { return e.re.test(j.org + " " + j.post); });
    return { why: why.join(" · "), hit: hit, n: l ? dayN(l) - dayN() : 999 };
  }
  function postElig(x, p) {
    if (!p.edu || OKE[p.edu].indexOf(x.e) < 0) return null;
    var hit = goalRe(p).some(function (e) { return e.re.test(x.n + " " + x.b); });
    if (!p.dob) return { hit: hit, why: "वय " + num.format(x.a[0]) + "–" + num.format(x.a[1]) + " (खुला)" };
    var r = 0, a = ageOn(p.dob); if (!a) return null;
    if (!x.nr) { if (x.g === "c") { r = p.cat === "obc" ? 3 : p.cat === "scst" ? 5 : 0; if (p.pwd) r += 10; } else if (p.cat !== "open") r = 5; }
    var max = x.a[1] + r; if (x.g === "s" && p.pwd && !x.nr) max = Math.max(max, 45);
    if (a.y < x.a[0] || a.y > max) return null;
    return { hit: hit, why: "आज वय " + num.format(a.y) + " · मर्यादा " + num.format(x.a[0]) + "–" + num.format(max) };
  }

  /* ---------- माझे अर्ज ---------- */
  var APPS = function () { var a = LS.get("vd-apps", []); return Array.isArray(a) ? a : []; };
  var saveApps = function (a) { LS.set("vd-apps", a.slice(0, 200)); };
  var hashS = function (t) { var h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  function addApp(o) {
    var A = APPS(); if (o.k && A.some(function (x) { return x.k === o.k; })) return false;
    A.unshift(Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), st: 0, at: iso(), u: "", no: "", ex: "", last: "", nt: "", t: Date.now() }, o));
    saveApps(A); return true;
  }
  function updatesFor(a) {
    if (!D.sb || !D.sb.status) return [];
    var txt = (a.o || "") + " " + (a.n || ""), words = (a.n || "").split(/[\s:,()\/]+/).filter(function (w) { return w.length > 2 && !/भरती|परीक्षा|सेवा|पद|2026|2027/.test(w); });
    var since = pd(a.at) ? dayN(pd(a.at)) - 45 : 0;
    return D.sb.status.filter(function (s) {
      var org = s.o === "महाराष्ट्र पोलीस" ? /पोलीस (शिपाई|भरती|चालक)|SRPF|कारागृह|बॅन्ड्समन/.test(txt) && !/MPSC|लोकसेवा/.test(txt) : txt.indexOf(s.o) >= 0;
      if (!org) return false; if (pd(s.d) && dayN(pd(s.d)) < since) return false;
      return !words.length || words.some(function (w) { return s.ti.indexOf(w) >= 0; });
    }).sort(function (x, y) { return x.d < y.d ? 1 : -1; }).slice(0, 2);
  }
  var TK = { admit: "🎫 प्रवेशपत्र", key: "🔑 उत्तरतालिका", result: "📊 निकाल", corr: "✏️ शुद्धिपत्रक", notice: "📢 सूचना" };

  /* ---------- रेखाटन ---------- */
  function hero() {
    var u = LS.get("vd-g-user", null), A = APPS(), p = prof();
    var next = A.map(function (a) { var t = a.st === 0 ? a.last : a.st < 4 ? a.ex : ""; var n = left(t); return n != null && n >= 0 ? { a: a, n: n, k: a.st === 0 ? "अर्जाची शेवटची तारीख" : "परीक्षा" } : null; }).filter(Boolean).sort(function (x, y) { return x.n - y.n; })[0];
    var who = u ? (u.pic ? '<img src="' + esc(u.pic) + '" alt="" referrerpolicy="no-referrer">' : '<span class="dsh-av">' + esc(String(u.name || "?").charAt(0)) + "</span>") : '<span class="dsh-av">👤</span>';
    var sync = LS.get("vd-g-sync", 0), g;
    if (u) g = '<p class="sub">✅ Google खात्याने लॉगिन: तुमचे प्रोफाइल, अर्ज, प्रगती, बुकमार्क व नोट्स सर्व डिव्हाइसवर' + (sync ? " · शेवटचे सिंक " + esc(fDM.format(new Date(+sync))) : "") + '</p><div class="dsh-acts"><button class="btn" type="button" id="dsh-sync">🔄 आत्ता सिंक करा</button></div>';
    else if (window.__glogin && !(window.VG && !VG.loginOn)) g = '<p class="sub">Google ने लॉगिन केल्यावर हा डॅशबोर्ड दुसऱ्या मोबाईलवरही जसाच्या तसा दिसेल.</p><div id="dsh-gbtn"></div>';
    else g = '<p class="sub">ही माहिती या डिव्हाइसमध्ये जतन राहते.<span class="lg-only"> shivdisha.in वर Google ने लॉगिन केल्यास ती सर्व डिव्हाइसवर मिळते.</span></p>';
    var bits = [p.edu ? (EDU.filter(function (e) { return e[0] === p.edu; })[0] || ["", ""])[1] : "", ageOn(p.dob) ? num.format(ageOn(p.dob).y) + " वर्षे" : "", distName(p), goalRe(p).map(function (e) { return e.t; }).join(", ")].filter(Boolean);
    return '<div class="dsh-hero">' + who + '<div class="dsh-who"><h3>' + (u ? "नमस्कार, " + esc(String(u.name || "").split(" ")[0]) + "!" : "माझा डॅशबोर्ड") + "</h3>" +
      (bits.length ? '<p class="sub">' + esc(bits.join(" · ")) + "</p>" : '<p class="sub">खाली प्रोफाइल भरा, म्हणजे तुमच्यासाठी पात्र नोकऱ्या दिसतील.</p>') + g +
      (next ? '<p style="margin-top:6px">⏰ <b>' + esc(next.a.n) + "</b>: " + esc(next.k) + " " + (next.n ? num.format(next.n) + " दिवसांनी" : "आज") + "</p>" : "") + "</div></div>";
  }
  function profBlk() {
    var p = prof();
    return '<div class="dsh-blk" id="dsh-prof"><h3>🧑‍🎓 माझे प्रोफाइल <span class="sub" id="dsh-pmsg" style="margin:0"></span></h3><div class="dsh-form">' +
      '<label>शिक्षण<select id="dsh-edu" class="lq-in"><option value="">निवडा</option>' + EDU.map(function (e) { return '<option value="' + e[0] + '"' + (p.edu === e[0] ? " selected" : "") + ">" + e[1] + "</option>"; }).join("") + "</select></label>" +
      '<label>जन्मतारीख<input id="dsh-dob" type="date" class="lq-in" max="' + iso(new Date(new Date().getFullYear() - 14, 11, 31)) + '" value="' + esc(p.dob) + '"></label>' +
      '<label>प्रवर्ग<select id="dsh-cat" class="lq-in">' + CAT.map(function (c) { return '<option value="' + c[0] + '"' + (p.cat === c[0] ? " selected" : "") + ">" + c[1] + "</option>"; }).join("") + "</select></label>" +
      '<label>जिल्हा<select id="dsh-dist" class="lq-in"><option value="">जिल्हा निवडा</option>' + D.dist.map(function (x, i) { return '<option value="' + i + '"' + (p.dist === String(i) ? " selected" : "") + ">" + esc(x.mr) + "</option>"; }).join("") + "</select></label>" +
      '<label class="ck"><input id="dsh-pwd" type="checkbox"' + (p.pwd ? " checked" : "") + "> दिव्यांग (PwBD)</label></div>" +
      '<p class="sub" style="margin:10px 0 0">मी कोणत्या परीक्षांची तयारी करतो/करते (एक किंवा अधिक; पहिली निवड मुख्य लक्ष्य):</p><div class="dsh-ex" id="dsh-ex">' +
      EX.map(function (e) { var i = p.ex.indexOf(e.id); return '<button class="chip" type="button" data-dex="' + e.id + '" aria-pressed="' + (i >= 0) + '">' + (i === 0 ? "🎯 " : "") + esc(e.t) + "</button>"; }).join("") + "</div>" +
      '<p class="sub" style="margin:6px 0 0">हीच माहिती ‘वय व पात्रता तपासणी’, ‘स्मार्ट भरती’ व ‘माझे लक्ष्य’ विभागांतही आपोआप वापरली जाते.</p></div>';
  }
  function jobsBlk() {
    var p = prof(), A = APPS(), has = function (k) { return A.some(function (a) { return a.k === k; }); };
    var L = D.jobs.map(function (j) { var e = liveElig(j, p); return e ? { j: j, e: e } : null; }).filter(Boolean).sort(function (a, b) { return (b.e.hit - a.e.hit) || a.e.n - b.e.n; });
    var P = D.sb ? D.sb.posts.map(function (x) { var e = postElig(x, p); return e ? { x: x, e: e } : null; }).filter(Boolean).sort(function (a, b) { return (b.e.hit - a.e.hit) || (b.x.pb || 0) - (a.x.pb || 0); }) : [];
    var card = function (o, i) { var j = o.j, k = "j" + hashS(j.org + j.post + (j.last || "")), n = left(j.last);
      return '<div class="hcard job2 dsh-job"><span class="k">' + esc(j.org) + " · " + esc(j.region || "") + (o.e.hit ? " · 🎯 तुमचे लक्ष्य" : "") + "</span><h4>" + esc(j.post) + "</h4><p>" + (j.posts ? "जागा: <b>" + num.format(j.posts) + "</b> · " : "") + "पात्रता: " + esc(j.qual) + "</p>" +
        "<p>शेवटची तारीख: <b>" + (pd(j.last) ? fmt.format(pd(j.last)) : esc(j.lastText || "जाहीर व्हायची")) + "</b>" + (n != null ? ' <span class="badge ' + (n <= 5 ? "warn" : "ok") + '">' + (n ? num.format(n) + " दिवस बाकी" : "आज शेवटचा दिवस") + "</span>" : "") + "</p>" +
        (o.e.why ? '<span class="dsh-why">✅ ' + esc(o.e.why) + "</span>" : "") + '<div class="dsh-acts">' +
        (has(k) ? '<span class="chip" style="cursor:default">✔ माझ्या अर्जांत आहे</span>' : '<button class="btn primary" type="button" data-dadd="' + i + '">➕ माझ्या अर्जांत जोडा</button>') +
        (j.notice || j.official ? '<a class="btn" href="' + esc(j.notice || j.official) + '" target="_blank" rel="noopener">📄 जाहिरात</a>' : "") + (j.apply ? '<a class="btn" href="' + esc(j.apply) + '" target="_blank" rel="noopener">✍️ अर्ज करा</a>' : "") + "</div></div>"; };
    var prow = function (o, i) { var x = o.x, k = "p" + hashS(x.n);
      return "<li><b>" + esc(x.n) + "</b>" + (o.e.hit ? " 🎯" : "") + " <small>· " + esc(x.q) + " · " + esc(x.p) + " · साधारण " + esc(x.w) + " · " + esc(o.e.why) + "</small> " +
        (has(k) ? "<small>✔ यादीत</small>" : '<button class="chip" type="button" data-dpost="' + i + '">➕ नियोजनात जोडा</button>') + "</li>"; };
    var need = !p.edu ? '<p class="dsh-empty">⬆️ आधी प्रोफाइलमध्ये शिक्षण निवडा.</p>' : !p.dob ? '<p class="dsh-empty">जन्मतारीख भरल्यास वय व प्रवर्गानुसार सवलत धरून अचूक यादी मिळेल.</p>' : "";
    jobsBlk.L = L; jobsBlk.P = P;
    return '<div class="dsh-blk" id="dsh-jobs"><h3>💼 माझ्यासाठी पात्र सरकारी नोकऱ्या <a href="#smartbharti">स्मार्ट भरती विभाग →</a></h3>' + need +
      '<p class="sub" style="margin:0 0 6px">सध्या अर्ज सुरू असलेल्या भरती (' + num.format(L.length) + ")</p>" +
      (L.length ? '<div class="hcards">' + L.map(card).join("") + "</div>" : '<p class="dsh-empty">सध्या पोर्टलवरील सुरू भरतींपैकी तुमच्या प्रोफाइलशी जुळणारी भरती नाही. <a href="#bharti">सर्व भरती पाहा →</a></p>') +
      (P.length ? '<details class="art-sec" style="margin-top:10px"' + (L.length ? "" : " open") + "><summary>📅 दरवर्षी येणाऱ्या, तुम्ही पात्र असलेल्या नियमित भरती (" + num.format(P.length) + ')</summary><ul class="dsh-list">' + P.map(prow).join("") + "</ul></details>" : "") +
      '<p class="note" style="margin-top:8px">वय अर्जाच्या शेवटच्या तारखेला (नियमित भरतीसाठी आज) मोजले आहे. अर्ज करण्यापूर्वी अधिकृत जाहिरात नक्की वाचा.</p></div>';
  }
  function appsBlk() {
    var A = APPS();
    var one = function (a) {
      var no = a.st === 7, upd = updatesFor(a), nl = left(a.last), ne = left(a.ex);
      var dl = a.st === 0 && nl != null ? (nl < 0 ? "⚠️ अर्जाची शेवटची तारीख उलटून गेली" : "⏰ अर्जासाठी " + (nl ? num.format(nl) + " दिवस बाकी" : "आज शेवटचा दिवस")) : ne != null && ne >= 0 && a.st < 4 ? "📝 परीक्षेला " + (ne ? num.format(ne) + " दिवस" : "आज") : "";
      return '<div class="dsh-app" data-aid="' + esc(a.id) + '"><h4>' + esc(a.n) + "</h4>" + (a.o ? '<small class="sub">' + esc(a.o) + "</small>" : "") +
        '<div class="dsh-steps' + (no ? " no" : "") + '" aria-hidden="true">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return "<i" + ((no ? i <= 5 : i <= a.st) ? ' class="on"' : "") + "></i>"; }).join("") + "</div>" +
        '<div class="dsh-acts"><select data-af="st" aria-label="स्थिती">' + STEPS.map(function (s, i) { return '<option value="' + i + '"' + (a.st === i ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select>" +
        (dl ? "<b style=\"align-self:center\">" + dl + "</b>" : "") + "</div>" +
        '<details style="margin-top:6px"><summary class="sub" style="cursor:pointer">तपशील: अर्ज क्रमांक, तारखा, टीप</summary><div class="dsh-form" style="margin-top:6px">' +
        '<label>अर्ज / नोंदणी क्रमांक<input data-af="no" maxlength="40" value="' + esc(a.no) + '"></label>' +
        '<label>अर्जाची शेवटची तारीख<input type="date" data-af="last" value="' + esc(a.last) + '"></label>' +
        '<label>परीक्षेची तारीख<input type="date" data-af="ex" value="' + esc(a.ex) + '"></label>' +
        '<label>टीप<input data-af="nt" maxlength="200" value="' + esc(a.nt) + '" placeholder="उदा. केंद्र: पुणे"></label></div>' +
        '<div class="dsh-acts">' + (a.u ? '<a class="btn" href="' + esc(a.u) + '" target="_blank" rel="noopener">🔗 अधिकृत पान</a>' : "") + '<button class="btn ghost" type="button" data-adel="1">🗑️ यादीतून काढा</button></div></details>' +
        upd.map(function (s) { return '<p class="dsh-upd">' + (TK[s.t] || "📢") + " " + esc(fDM.format(pd(s.d))) + ': <a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.ti) + "</a></p>"; }).join("") + "</div>";
    };
    var act = A.filter(function (a) { return a.st < 5; }), done = A.filter(function (a) { return a.st >= 5; });
    return '<div class="dsh-blk" id="dsh-apps"><h3>🗂️ माझे अर्ज आणि त्यांची स्थिती <a href="#smartbharti/status">प्रवेशपत्र / निकाल →</a></h3>' +
      '<p class="sub" style="margin:0 0 6px">ज्या भरतीसाठी अर्ज करणार आहात किंवा केला आहे ती इथे जोडा आणि प्रत्येक टप्प्यावर स्थिती बदला. संबंधित भरतीचे प्रवेशपत्र, उत्तरतालिका किंवा निकाल अधिकृत संकेतस्थळावर आल्यास ते इथेच दिसेल.</p>' +
      (A.length ? act.map(one).join("") + (done.length ? '<details class="art-sec"><summary>पूर्ण झालेले अर्ज (' + num.format(done.length) + ")</summary>" + done.map(one).join("") + "</details>" : "") : '<p class="dsh-empty">अजून एकही अर्ज जोडलेला नाही. वरच्या यादीतून ‘➕ माझ्या अर्जांत जोडा’ दाबा किंवा खाली स्वतः जोडा.</p>') +
      '<details class="art-sec" style="margin-top:10px"><summary>➕ दुसरा अर्ज स्वतः जोडा</summary><div class="dsh-form" style="margin-top:8px">' +
      '<label>भरती / परीक्षेचे नाव<input id="dsh-an" class="lq-in" maxlength="120" placeholder="उदा. जिल्हा परिषद आरोग्य सेवक भरती"></label>' +
      '<label>संस्था<input id="dsh-ao" class="lq-in" maxlength="80" placeholder="उदा. जिल्हा परिषद, पुणे"></label>' +
      '<label>अर्जाची शेवटची तारीख<input id="dsh-al" class="lq-in" type="date"></label>' +
      '<label>स्थिती<select id="dsh-as" class="lq-in">' + STEPS.map(function (s, i) { return '<option value="' + i + '">' + s + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="dsh-acts"><button class="btn primary" type="button" id="dsh-aadd">जोडा</button><span class="sub" id="dsh-amsg" style="margin:0"></span></div></details></div>';
  }
  function progBlk() {
    var p = prof(), t = dayN(), ans = LS.get("vd-ans", { d: {}, s: {} }), st = LS.get("vd-streak", { last: 0, n: 0, best: 0 }), sn = st.last >= t - 1 ? st.n : 0;
    var r7 = 0, w7 = 0, sd = LS.get("vd-study", {}), m7 = 0; for (var i = 0; i < 7; i++) { var x = (ans.d || {})[t - i]; if (x) { r7 += x.r || 0; w7 += x.w || 0; } m7 += +sd[t - i] || 0; }
    var td = (ans.d || {})[t] || { r: 0, w: 0 }, H = LS.get("vd-mk-hist", []), best = H.length ? Math.max.apply(null, H.map(function (h) { return Math.round((h.sc / h.t) * 100); })) : null;
    var weakC = {}; H.slice(0, 5).forEach(function (h) { (h.w || "").split(", ").filter(Boolean).forEach(function (w) { weakC[w] = (weakC[w] || 0) + 1; }); });
    var weak = Object.keys(weakC).sort(function (a, b) { return weakC[b] - weakC[a]; }).slice(0, 3);
    var c = function (v, l) { return '<div class="pg-c"><b>' + v + "</b><span>" + l + "</span></div>"; };
    var syl = LS.get("vd-syl", {}), sy = goalRe(p).filter(function (e) { return e.ex; }).map(function (e) { var ex = D.exams.filter(function (x) { return x.id === e.ex; })[0]; if (!ex || !ex.topics) return ""; var pc = Math.round(((syl[e.ex] || []).length * 100) / ex.topics.length);
      return '<div><small>' + esc(e.t) + " अभ्यासक्रम: <b>" + num.format(pc) + '%</b></small><div class="dsh-pct"><i style="width:' + pc + '%"></i></div></div>'; }).join("");
    return '<div class="dsh-blk" id="dsh-prog"><h3>📈 अभ्यासाची प्रगती <a href="#pragati">सविस्तर प्रगती →</a></h3><div class="pg-grid">' +
      c(num.format(sn) + " दिवस", "सलग अभ्यास (सर्वोत्तम " + num.format(st.best || 0) + ")") + c(num.format((td.r || 0) + (td.w || 0)), "आज सोडवलेले प्रश्न") +
      c(num.format(r7 + w7), "7 दिवसांतील प्रश्न") + c(r7 + w7 ? num.format(Math.round((r7 * 100) / (r7 + w7))) + "%" : "–", "7 दिवसांतील अचूकता") +
      c(m7 >= 60 ? num.format(Math.floor(m7 / 60)) + " ता " + num.format(m7 % 60) + " मि" : num.format(m7) + " मि", "7 दिवसांचा अभ्यास वेळ (टायमर)") + c(num.format(H.length) + (best != null ? " · " + num.format(best) + "%" : ""), "सराव परीक्षा · सर्वोत्तम गुण") + "</div>" +
      (sy ? '<div class="dsh-cols">' + sy + "</div>" : "") +
      (weak.length ? '<p style="margin:8px 0 0">📉 लक्ष द्यायचे विषय: <b>' + esc(weak.join(", ")) + '</b> · <a href="#vishleshan">विश्लेषण पाहा →</a></p>' : "") +
      '<div class="dsh-acts" style="margin-top:8px"><a class="btn" href="#dose">⏱️ आजचा डोस</a><a class="btn" href="#timer">⏲️ अभ्यास टायमर</a><a class="btn" href="#pariksha">📝 सराव परीक्षा</a><a class="btn" href="#abhyaskram">📋 अभ्यासक्रम टिक करा</a></div></div>';
  }
  function savedBlk() {
    var bm = LS.get("vd-bm", {}), B = Object.keys(bm).map(function (k) { return bm[k]; }).filter(function (x) { return x && x.q; }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
    var wr = LS.get("vd-wrong", {}), W = Object.keys(wr).map(function (k) { return wr[k]; }).filter(function (x) { return x && x.q; }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
    var N = LS.get("vd-mynotes", []); N = Array.isArray(N) ? N.slice().sort(function (a, b) { return (b.u || 0) - (a.u || 0); }) : [];
    var srs = LS.get("vd-srs", {}), due = Object.keys(srs).filter(function (k) { return srs[k] && srs[k].due <= dayN(); }).length;
    var cut = function (s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n) + "…" : s; };
    return '<div class="dsh-blk" id="dsh-saved"><h3>🔖 जतन केलेले प्रश्न आणि नोट्स</h3><div class="dsh-cols">' +
      "<div><h4>🔖 बुकमार्क (" + num.format(B.length) + ")</h4>" + (B.length ? '<ul class="dsh-list">' + B.slice(0, 5).map(function (x) { return "<li>" + esc(cut(x.q, 110)) + (x.a ? " <small>→ " + esc(cut(x.a, 60)) + "</small>" : "") + "</li>"; }).join("") + "</ul>" : '<p class="dsh-empty">कोणत्याही मुद्द्यावरील 🔖 दाबून तो इथे जतन करा.</p>') +
      '<p class="dsh-acts"><a class="btn" href="#ujalni">सर्व बुकमार्क' + (due ? " · आज " + num.format(due) + " उजळणी" : "") + " →</a></p></div>" +
      "<div><h4>❌ चुकलेले प्रश्न (" + num.format(W.length) + ")</h4>" + (W.length ? '<ul class="dsh-list">' + W.slice(0, 4).map(function (x) { return "<li>" + esc(cut(x.q, 110)) + (x.n > 1 ? " <small>(" + num.format(x.n) + " वेळा)</small>" : "") + "</li>"; }).join("") + "</ul>" : '<p class="dsh-empty">चाचणीत चुकलेले प्रश्न आपोआप इथे येतात.</p>') +
      '<p class="dsh-acts"><a class="btn" href="#chuk">पुन्हा सोडवा →</a></p></div>' +
      "<div><h4>✍️ माझ्या नोट्स (" + num.format(N.length) + ")</h4>" + (N.length ? '<ul class="dsh-list">' + N.slice(0, 4).map(function (x) { return "<li><b>" + esc(cut(x.t || "शीर्षक नाही", 60)) + "</b> <small>" + esc(x.s || "") + "</small></li>"; }).join("") + "</ul>" : '<p class="dsh-empty">अभ्यास करताना स्वतःचे मुद्दे लिहून ठेवा.</p>') +
      '<p class="dsh-acts"><a class="btn" href="#abhyasika" data-dmy="1">' + (N.length ? "सर्व नोट्स" : "नोट लिहा") + " →</a></p></div></div></div>";
  }
  var JUMP = [["dsh-prof", "🧑‍🎓 प्रोफाइल"], ["dsh-jobs", "💼 पात्र नोकऱ्या"], ["dsh-apps", "🗂️ माझे अर्ज"], ["dsh-prog", "📈 प्रगती"], ["dsh-saved", "🔖 जतन केलेले"]];
  function draw() {
    var box = $("dsh-box"); if (!box) return;
    if (!loaded) { box.innerHTML = '<p class="sub">लोड होत आहे…</p>'; return; }
    box.innerHTML = hero() + '<div class="dsh-jump">' + JUMP.map(function (j) { return '<button class="chip" type="button" data-djump="' + j[0] + '">' + j[1] + "</button>"; }).join("") + "</div>" +
      profBlk() + jobsBlk() + appsBlk() + progBlk() + savedBlk();
    gbtn();
  }
  function redraw(ids) { /* प्रोफाइल फॉर्मला हात न लावता बाकीचे भाग पुन्हा */
    var map = { "dsh-jobs": jobsBlk, "dsh-apps": appsBlk, "dsh-prog": progBlk, "dsh-saved": savedBlk };
    ids.forEach(function (id) { var el = $(id); if (el) el.outerHTML = map[id](); });
    var h = document.querySelector("#dsh-box .dsh-hero"); if (h) { h.outerHTML = hero(); gbtn(); }
  }
  var gTry = 0;
  function gbtn() {
    var b = $("dsh-gbtn"); if (!b) return;
    if (window.google && google.accounts && google.accounts.id) { try { google.accounts.id.renderButton(b, { type: "standard", theme: "outline", size: "large", text: "signin_with", shape: "pill", locale: "mr" }); } catch (e) {} return; }
    if (gTry++ < 20) setTimeout(gbtn, 500);
  }

  /* ---------- घटना ---------- */
  sec.addEventListener("change", function (e) {
    var t = e.target;
    if (t.closest("#dsh-prof")) {
      var p = prof(); p.edu = $("dsh-edu").value; p.dob = $("dsh-dob").value; p.cat = $("dsh-cat").value; p.dist = $("dsh-dist").value; p.pwd = $("dsh-pwd").checked;
      saveProf(p); $("dsh-pmsg").textContent = "✅ जतन झाले"; redraw(["dsh-jobs", "dsh-prog"]); return;
    }
    var card = t.closest("[data-aid]"); if (card && t.dataset.af) {
      var A = APPS(), a = A.filter(function (x) { return x.id === card.dataset.aid; })[0]; if (!a) return;
      a[t.dataset.af] = t.dataset.af === "st" ? +t.value : t.value.trim(); a.t = Date.now(); saveApps(A);
      if (t.dataset.af === "st" || t.type === "date") redraw(["dsh-apps"]);
    }
  });
  sec.addEventListener("click", function (e) {
    var b = e.target.closest("button, a"); if (!b) return;
    if (b.dataset.djump) { var el = $(b.dataset.djump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    if (b.dataset.dex) {
      var p = prof(), i = p.ex.indexOf(b.dataset.dex); if (i >= 0) p.ex.splice(i, 1); else p.ex.push(b.dataset.dex);
      saveProf(p); var ex = $("dsh-ex"); if (ex) ex.innerHTML = EX.map(function (x) { var k = p.ex.indexOf(x.id); return '<button class="chip" type="button" data-dex="' + x.id + '" aria-pressed="' + (k >= 0) + '">' + (k === 0 ? "🎯 " : "") + esc(x.t) + "</button>"; }).join("");
      $("dsh-pmsg").textContent = "✅ जतन झाले"; redraw(["dsh-jobs", "dsh-prog"]); return;
    }
    if (b.dataset.dadd != null) { var o = jobsBlk.L[+b.dataset.dadd]; if (!o) return; var j = o.j; addApp({ k: "j" + hashS(j.org + j.post + (j.last || "")), n: j.post, o: j.org, last: j.last || "", ex: /^\d{4}-\d{2}-\d{2}$/.test(j.exam || "") ? j.exam : "", u: j.apply || j.official || "" }); redraw(["dsh-jobs", "dsh-apps"]); toast("‘माझे अर्ज’ मध्ये जोडले. अर्ज भरल्यावर स्थिती बदला."); return; }
    if (b.dataset.dpost != null) { var q = jobsBlk.P[+b.dataset.dpost]; if (!q) return; addApp({ k: "p" + hashS(q.x.n), n: q.x.n, o: q.x.b, u: q.x.u || "", nt: "जाहिरात साधारण " + (q.x.w || "") }); redraw(["dsh-jobs", "dsh-apps"]); toast("‘माझे अर्ज’ मध्ये नियोजित म्हणून जोडले."); return; }
    if (b.id === "dsh-aadd") { var n = $("dsh-an").value.trim(); if (!n) { $("dsh-amsg").textContent = "भरतीचे नाव लिहा."; return; } addApp({ n: n, o: $("dsh-ao").value.trim(), last: $("dsh-al").value, st: +$("dsh-as").value }); redraw(["dsh-apps"]); return; }
    if (b.dataset.adel) { var c = b.closest("[data-aid]"); if (!b.dataset.arm) { b.dataset.arm = "1"; b.textContent = "खात्री? पुन्हा दाबा"; return; } saveApps(APPS().filter(function (x) { return x.id !== c.dataset.aid; })); redraw(["dsh-apps", "dsh-jobs"]); return; }
    if (b.id === "dsh-sync" && window.__glogin) { b.disabled = true; b.textContent = "सिंक होत आहे…"; window.__glogin.pull().then(function () { redraw([]); }); return; }
    if (b.dataset.dmy) { setTimeout(function () { var el = $("ab-my"); if (el) el.scrollIntoView({ block: "start" }); }, 400); }
  });
  function toast(t) {
    var d = document.createElement("div"); d.textContent = t; d.setAttribute("role", "status");
    d.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:1000;background:#2a1709;color:#fff;padding:10px 16px;border-radius:12px;max-width:92vw;box-shadow:0 4px 14px rgba(0,0,0,.25);font-size:.95rem";
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3500);
  }

  /* मुख्यपृष्ठावर डॅशबोर्डची लिंक */
  var home = $("home"); if (home && !home.querySelector(".dsh-home")) { var h2 = home.querySelector("h2"); if (h2) h2.insertAdjacentHTML("afterend", '<a class="dsh-home" href="#dashboard"><span style="font-size:1.6rem">👤</span><span><b>माझी प्रगती</b><br><small class="sub">माझे प्रोफाइल, माझ्यासाठी पात्र नोकऱ्या, माझे अर्ज, प्रगती व जतन केलेले प्रश्न एकाच ठिकाणी</small></span></a>'); }

  var on = function () { return location.hash.slice(1).split("/")[0] === "dashboard"; }, lastU = null;
  var show = function () { if (!on()) return; draw(); lastU = localStorage.getItem("vd-g-user"); var s = location.hash.split("/")[1]; if (s && $("dsh-" + s)) setTimeout(function () { $("dsh-" + s).scrollIntoView({ block: "start" }); }, 80); };
  window.addEventListener("hashchange", show);
  setInterval(function () { if (on() && loaded && localStorage.getItem("vd-g-user") !== lastU) { lastU = localStorage.getItem("vd-g-user"); redraw([]); } }, 2000);
  Promise.all([get("data/portal.json").catch(function () { return { jobs: [] }; }), get("data/smart_bharti.json").catch(function () { return null; }), get("data/districts.json").catch(function () { return { districts: [] }; }), get("data/exams.json").catch(function () { return { exams: [] }; })])
    .then(function (r) { D.jobs = r[0].jobs || []; D.sb = r[1]; D.dist = r[2].districts || []; D.exams = r[3].exams || []; loaded = true; show(); });
  show();
})();
} catch (e) { setTimeout(function () { throw e; }); }
try {
(function () {
  /* ===== होमपेज: आज काय करायचे (Ajit, 2026-12-26). 1) आजची चाचणी 2) चालू घडामोडी 3) कालच्या चुका.
     बाकी सर्व विभाग मेनूत व खालच्या घडींत तसेच. नोंद: vd-aaj { d: दिवस, ca: घडामोडी पाहिल्या, kd: चुकांचा दिवस, k0: त्या दिवशीच्या चुका } ===== */
  const root = document.documentElement, $ = (id) => document.getElementById(id);
  const home = $("home"), tiles = $("home-tiles"); if (!root.classList.contains("aaj") || !home || !tiles) return;
  const get = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? f : v; } catch (e) { return f; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const en = () => root.classList.contains("en"), T = (mr, e) => (en() ? e : mr);
  const nf = (n) => new Intl.NumberFormat(en() ? "en-IN" : "mr-IN", { maximumFractionDigits: 2 }).format(n);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const at = (s) => new Date(s + "T12:00:00"), today = () => iso(new Date());
  const yest = () => { const d = new Date(); d.setDate(d.getDate() - 1); return iso(d); };
  const dm = (s) => new Intl.DateTimeFormat(en() ? "en-IN" : "mr-IN", { day: "numeric", month: "long" }).format(at(s));
  const MAX = 20;

  /* ---------- चुका: आजच्या आधीच्या सर्वांत अलीकडच्या दिवसाच्या ---------- */
  const wrongs = () => { const W = get("vd-wrong", {}); return Object.keys(W).map((id) => Object.assign({ id }, W[id])).filter((x) => x.q && Array.isArray(x.o) && x.o.length > 1 && x.t); };
  const ofDay = (d) => wrongs().filter((x) => iso(new Date(x.t)) === d).sort((a, b) => (b.n || 1) - (a.n || 1) || a.t - b.t);
  function state() {
    const t = today(); let S = get("vd-aaj", null);
    if (!S || S.d !== t) S = { d: t, ca: 0, kd: "", k0: 0 };
    if (!S.kd) { const d = wrongs().map((x) => iso(new Date(x.t))).filter((x) => x < t).sort().pop(); if (d) { S.kd = d; S.k0 = ofDay(d).length; } }
    set("vd-aaj", S); return S;
  }
  /* सोडवलेला प्रश्न बरोबर असल्यास संग्रहातून जातो, चूक असल्यास आजच्या तारखेला जातो; म्हणून उरलेले = त्या दिवशीचे अजून न सोडवलेले */
  const kal = (S) => { const left = S.kd ? ofDay(S.kd).length : 0, goal = Math.min(MAX, S.k0), done = Math.max(0, S.k0 - left); return { left, goal, done, ok: S.k0 > 0 && (left === 0 || done >= goal) }; };

  /* परीक्षेनुसार मोठी चाचणी: 1 तारखेला पूर्ण, पहिल्या व तिसऱ्या रविवारी 50% (sarav50 मधील नियमच) */
  const big = () => { const d = new Date(), k = d.getDate(); return k === 1 ? "full" : d.getDay() === 0 && (k <= 7 || (k >= 15 && k <= 21)) ? "half" : ""; };
  /* पोलीस भरती: दर रविवारी संपूर्ण प्रश्नपत्रिका; निवडलेल्या विभागांनुसारच सूचना */
  const parts = () => { const p = get("vd-parts", null); return Array.isArray(p) && p.length ? p : null; }, sunPol = () => new Date().getDay() === 0 && (!parts() || parts().includes("police")), others = () => !parts() || parts().some((x) => x !== "police");

  let NEWS = null, NERR = false;
  window.__get("data/dainik_recent.json").then((g) => {
    const all = g.categories.flatMap((c) => c.items).filter((x) => x[2]), d = all.map((x) => x[2]).sort().pop();
    NEWS = { d, L: all.filter((x) => x[2] === d).map((x) => x[0].replace(/^\([^)]*\)\s*/, "")) }; draw();
  }).catch(() => { NERR = true; draw(); });

  /* ---------- तीन कामे ---------- */
  const box = document.createElement("div"); box.id = "aaj";
  /* क्रम (Ajit, 2026-12-30): टॉपिक अभ्यास (#aj-tp मध्ये deploy/topic-tab), कालच्या चुका, चालू घडामोडी, आजची चाचणी */
  box.innerHTML = `<div class="aj-top"></div><div id="aj-tp"></div><ol></ol>`; const TP = $("tp-main") ? 1 : 0;
  function card(n, ok, title, body, go) {
    return `<li class="aj${ok ? " ok" : ""}"><h4><span class="aj-n" aria-hidden="true">${ok ? "✓" : nf(n)}</span>${title}</h4>${body}<div class="aj-go">${go.map(([h, t, b2]) => `<a href="${h}"${b2 ? ' class="b2"' : ""}>${t}</a>`).join("")}</div></li>`;
  }
  function draw() {
    const S = state(), t = S.d, H = get("vd-sp50", []), r = Array.isArray(H) && H.find((h) => h.t === "roj" && h.date === t), k = kal(S), bg = others() ? big() : "", ps = sunPol();
    const exam = get("vd-myexam", null) || (() => { const p = get("vd-plan", {}); return p && p.exam && p.date ? { n: p.exam, d: p.date } : null; })();
    const left = exam && exam.d ? Math.round((at(exam.d) - at(t)) / 864e5) : -1;
    const c1 = card(TP + 3, !!r, T("आजची चाचणी", "Today's test"),
      r ? `<p class="aj-ok">${T("आज सोडवली. गुण", "Done today. Score")}: ${nf(r.m)} / ${nf(r.mm)}</p>` : `<p>${T(`${nf(20)} प्रश्न, ${nf(20)} मिनिटे`, "20 questions, 20 minutes")}</p><ul><li>${T(`बुद्धिमत्ता व अंकगणित: ${nf(10)}`, "Reasoning and maths: 10")}</li><li>${T(`चालू घडामोडी: ${nf(10)}`, "Current affairs: 10")}</li></ul>`,
      [["#sarav/roj", r ? T("पुन्हा सोडवा", "Try again") : T("चाचणी सोडवा", "Start the test"), !!r]].concat(bg ? [["#sarav", bg === "full" ? T("आज परीक्षेची पूर्ण चाचणीही आहे", "Full exam test is also open today") : T("आज परीक्षेची 50% चाचणीही आहे", "50% exam test is also open today"), true]] : []).concat(ps ? [["#sarav", T("आज पोलीस भरतीची संपूर्ण प्रश्नपत्रिकाही आहे", "Full police paper is also open today"), true]] : []));
    const c2 = card(TP + 2, !!S.ca, T("चालू घडामोडी", "Current affairs"),
      NEWS ? `<p${S.ca ? ' class="aj-ok"' : ""}>${S.ca ? T("आज पाहिल्या.", "Opened today.") + " " : ""}${T(`${dm(NEWS.d)}: ${nf(NEWS.L.length)} नवीन`, `${dm(NEWS.d)}: ${nf(NEWS.L.length)} new`)}</p><ul>${NEWS.L.slice(0, 2).map((x) => `<li><span>${esc(x)}</span></li>`).join("")}</ul>`
        : `<p>${NERR ? T("आत्ता लोड झाल्या नाहीत. इंटरनेट तपासा.", "Could not load now. Check the internet.") : T("लोड होत आहे…", "Loading…")}</p>`,
      [["#dainik", S.ca ? T("पुन्हा वाचा", "Read again") : T("घडामोडी वाचा", "Read"), !!S.ca]]);
    const isY = !S.kd || S.kd === yest();
    const c3 = card(TP + 1, k.ok, isY ? T("कालच्या चुका", "Yesterday's mistakes") : T(`${dm(S.kd)} च्या चुका`, `Mistakes from ${dm(S.kd)}`),
      !S.k0 ? `<p>${T("अजून चुकलेला प्रश्न नाही. आजच्या चाचणीत जे प्रश्न चुकतील ते उद्या इथे दिसतील.", "No mistakes yet. Questions you miss in today's test will appear here tomorrow.")}</p>`
        : k.ok ? `<p class="aj-ok">${T(`${nf(k.done)} प्रश्न पुन्हा सोडवले.`, `${nf(k.done)} questions solved again.`)}</p>`
        : `<p>${T(`${nf(S.k0)} प्रश्न चुकले होते. ${k.done ? `${nf(k.done)} पुन्हा सोडवले.` : "ते पुन्हा सोडवा."}`, `You missed ${nf(S.k0)}. ${k.done ? nf(k.done) + " solved again." : "Solve them again."}`)}</p><ul class="d">${ofDay(S.kd).slice(0, 2).map((x) => `<li><span>${esc(x.q)}</span></li>`).join("")}</ul>`,
      !S.k0 ? [] : k.left ? [["#chuk/kal", k.ok ? T("आणखी सोडवा", "Solve more") : T(`${nf(Math.min(k.left, k.goal - k.done))} प्रश्न सोडवा`, `Solve ${nf(Math.min(k.left, k.goal - k.done))}`), k.ok]] : [["#chuk", T("सर्व चुका पाहा", "See all mistakes"), true]]);
    const tot = (S.k0 ? 3 : 2) + TP, dn = (TP && S.tp ? 1 : 0) + (r ? 1 : 0) + (S.ca ? 1 : 0) + (k.ok ? 1 : 0);
    const top = `<p><b>${dn === tot ? T("आजचा अभ्यास पूर्ण झाला!", "Today's study is complete!") : T(`आजची कामे: ${nf(tot)} पैकी ${nf(dn)} पूर्ण`, `${nf(dn)} of ${nf(tot)} tasks done`)}</b></p>${left > 0 ? `<p>${esc(exam.n)}: ${T(`${nf(left)} दिवस बाकी`, `${nf(left)} days left`)}</p>` : ""}`, li = c3 + c2 + c1;
    if (box.__h !== top + li) { box.__h = top + li; box.querySelector(".aj-top").innerHTML = top; box.querySelector("ol").innerHTML = li; }
  }

  /* ---------- बाकीचे सर्व घडीत ---------- */
  const fold = (mr, e) => { const d = document.createElement("details"); d.className = "home-fold"; d.innerHTML = `<summary><span class="mini-mr">${mr}</span><span class="mini-en" lang="en">${e}</span></summary><div class="aj-more"></div>`; return d; };
  function arrange() {
    const hero = $("hm-hero"); const g5 = $("m5-home"); if (g5) g5.after(box); else if (hero) hero.after(box); else home.prepend(box);
    const more = fold("माझे लक्ष्य, प्रगती व रोजचा डोस", "My goal, progress and daily dose"), m = more.lastChild;
    [home.querySelector(".dsh-home"), $("home-goal"), $("home-cd"), $("home-pr"), $("home-ct"), tiles.querySelector(":scope > .dosebar")].forEach((x) => x && m.append(x));
    const all = $("tiles") && $("tiles").closest("details"); if (all) all.after(more); else tiles.prepend(more);
    const J = $("home-jobs"), none = !!window.VG && !VG.exams();
    if (J) { const j = fold("महत्त्वाच्या नोकरी जाहिराती", "Important job openings"), p = J.nextElementSibling; j.open = none; more.after(j); /* परीक्षा न निवडलेल्यांना भरती उघडीच */ j.lastChild.append(J); if (p && p.tagName === "P") j.lastChild.append(p); }
    const tools = $("hm-tools") && $("hm-tools").closest("details"); if (tools) tiles.append(tools);
  }

  /* ---------- #chuk/kal: फक्त त्या दिवशीच्या चुका ---------- */
  const sec = $("chuk"), ck = document.createElement("div"); ck.id = "aaj-ck"; if (sec) sec.append(ck);
  const nl = (x) => esc(x).replace(/\n/g, "<br>"), mq = (q) => (typeof MQ === "function" ? MQ(q, nl) : nl(q));
  function quiz() {
    const S = state(), Q = S.kd ? ofDay(S.kd).slice(0, MAX) : []; let n = 0, right = 0;
    const back = `<p class="mk-row"><a class="btn primary" href="#home">${T("← आजचा अभ्यास", "← Today's study")}</a> <a class="btn" href="#chuk">${T("सर्व चुकलेले प्रश्न", "All mistakes")}</a></p>`;
    if (!Q.length) { ck.innerHTML = `<p class="callout">${T("या दिवशीचे सर्व चुकलेले प्रश्न सोडवून झाले.", "All questions missed that day are solved.")}</p>${back}`; return; }
    ck.innerHTML = `<h3 class="sec">${S.kd === yest() ? T("कालच्या चुका", "Yesterday's mistakes") : T(`${dm(S.kd)} च्या चुका`, `Mistakes from ${dm(S.kd)}`)}: ${T(`${nf(Q.length)} प्रश्न`, `${nf(Q.length)} questions`)}</h3><div class="quiz">${Q.map((q, i) => `<div class="qcard" data-i="${i}"><h3><b>${nf(i + 1)}.</b>${mq(q.q)}</h3><div class="opts">${q.o.map((o, j) => `<button class="opt" type="button" data-k="${j}">${nl(o)}</button>`).join("")}</div></div>`).join("")}</div><div class="aj-res" role="status"></div>${back}`;
    ck.querySelector(".quiz").onclick = (e) => {
      const b = e.target.closest(".opt"); if (!b || b.disabled) return; const c = b.closest(".qcard"), q = Q[+c.dataset.i], ok = +b.dataset.k === q.a;
      c.querySelectorAll(".opt").forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
      const W = get("vd-wrong", {}); if (ok) { right++; delete W[q.id]; } else { b.classList.add("wrong"); if (W[q.id]) { W[q.id].n = (W[q.id].n || 1) + 1; W[q.id].t = Date.now(); } } set("vd-wrong", W);
      c.insertAdjacentHTML("beforeend", `<p class="exp">${ok ? T("✔ बरोबर! ", "✔ Correct! ") : T("✘ पुन्हा चूक; हा प्रश्न उद्या पुन्हा दिसेल. ", "✘ Wrong again; you will see it tomorrow. ")}${nl(q.e || "")}</p>`);
      if (++n === Q.length) ck.querySelector(".aj-res").innerHTML = `<p class="score">${T("गुण", "Score")}: ${nf(right)} / ${nf(Q.length)}</p>`;
    };
  }

  function onHash() {
    const [v, s] = location.hash.slice(1).split("/");
    if (sec) { const on = v === "chuk" && s === "kal"; sec.classList.toggle("aj-kal", on); if (on) quiz(); else ck.innerHTML = ""; }
    if (v === "dainik") { const S = state(); if (!S.ca) { S.ca = 1; set("vd-aaj", S); } }
    if (v === "topic" && s) { const S = state(); if (!S.tp) { S.tp = 1; set("vd-aaj", S); } }   /* टॉपिक अभ्यास (deploy/topic-tab) */
    if (!v || v === "home") draw();
  }
  /* design10 ची वरची पट्टी या स्क्रिप्टनंतर तयार होते, म्हणून मांडणी पान पूर्ण वाचून झाल्यावर */
  const start = () => { arrange(); draw(); onHash(); };
  if (!window.__dcl) document.addEventListener("DOMContentLoaded", start); else start();
  window.addEventListener("hashchange", onHash);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) draw(); });
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ["class"] });
})();
} catch (e) { setTimeout(function () { throw e; }); }
try {
(function () {
  /* पोलीस भरती पुस्तकाचा बॅनर: मुख्यपृष्ठावर (पोलीस निवडलेले किंवा काहीच न निवडलेले विद्यार्थी) आणि पोलीस भरती पानावर */
  var root = document.documentElement, t = document.getElementById("pbk-t"), home = document.getElementById("home"), pol = document.getElementById("policebharti"); if (!t || !home) return;
  function put(before, parent) { var n = t.content.cloneNode(true); parent.insertBefore(n, before); }
  function show() {
    var v = null; try { v = JSON.parse(localStorage.getItem("vd-parts")); } catch (e) {}
    root.classList.toggle("pbk-off", Array.isArray(v) && v.length > 0 && v.indexOf("police") < 0);
  }
  function go() {
    put(null, home); // Ajit (2026-12-30): मुख्यपृष्ठाच्या अगदी खाली
    if (pol) { var h = pol.querySelector("h2"); put(h ? h.nextSibling : pol.firstChild, pol); }
    show(); window.addEventListener("hashchange", show); document.addEventListener("click", function () { setTimeout(show, 50); });
  }
  if (!window.__dcl) document.addEventListener("DOMContentLoaded", go); else go();
})();
} catch (e) { setTimeout(function () { throw e; }); }
try {(function(){
  function editable(t){ return t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'); }
  ["copy","cut","contextmenu","selectstart","dragstart"].forEach(function(ev){
    document.addEventListener(ev, function(e){ if(!editable(e.target)) e.preventDefault(); }, true);
  });
  document.addEventListener("keydown", function(e){
    var k=(e.key||"").toLowerCase();
    if((e.ctrlKey||e.metaKey) && (k==="c"||k==="x"||k==="a"||k==="s"||k==="u"||k==="p") && !editable(e.target)) e.preventDefault();
  }, true);
})();
} catch (e) { setTimeout(function () { throw e; }); }
try {
(function () {
  /* ===== विभाग १०: नवीन होमपेज, Dark Mode, Lite Mode, मराठी/English, PWA व सूचना, एकत्रित शोध (design10) ===== */
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const S = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const LSJ = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? f : v; } catch (e) { return f; } };
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const EN = {"nav": {"home": "Home", "topic": "Study by Topic", "dinvishesh": "Day Special", "nakasha": "Map Practice", "shabd": "English Vocabulary (10 a day)", "lakshya": "My Goal", "dose": "Daily 10-Minute Dose", "abhyas": "Study & Lectures", "abhyasika": "Digital Library", "timer": "Study Timer", "pragati": "My Progress", "ujalni": "My Revision", "gk": "General Knowledge", "ghatna": "Indian Constitution", "adhikar": "RTI & Right to Services", "mahagk": "Maharashtra Special", "jilha": "My District", "shivmitra": "Shivmitra (AI Helper)", "bharti": "New Recruitments", "smartbharti": "Smart Recruitment", "patrata": "Jobs by Eligibility", "majhyanokrya": "Age & Eligibility Check", "calendar": "Exam Calendar", "abhyaskram": "Syllabus", "policebharti": "Police Recruitment", "talathi": "Talathi & Gramsevak", "agniveer": "Agniveer & Army Recruitment", "prashnapatrika": "Previous Year Papers", "pravesh": "Entrance Exams", "sarav": "Practice Tests", "pariksha": "Full Mock Exams", "livequiz": "Live Quiz with Friends", "vishleshan": "Weak Subject Analysis", "vyakaran": "Grammar Practice (10 a day)", "uttar": "Answer Writing", "chuk": "Wrong Answers", "dainik": "Daily Current Affairs", "catest": "Current Affairs Tests", "leaderboard": "Weekly Leaderboard", "chalu": "Current Affairs 2026", "varshik": "2026 Yearly Compilation", "career": "Career Choice", "kaushalya": "Skills & Jobs", "udyog": "Business & Startups", "shishyavrutti": "Scholarships & Internships", "prashikshan": "Free Coaching", "dakhle": "Certificates & Documents", "yojanakosh": "Schemes Directory", "madat": "Help & Safety", "abhipray": "Questions / Feedback", "dhorane": "Website Policies", "yojana": "My Study Plan", "pyqan": "PYQ Analysis", "shanka": "AI Doubt Solving", "tafavat": "Data Discrepancies"}, "groups": {"home": "Today's Study", "gkg": "General Knowledge", "prep": "Exam Preparation", "ent": "Entrance Exams", "job": "Recruitment", "car": "Career", "exam": "Practice Tests", "ca": "Current Affairs", "help": "Certificates & Help", "pol": "Police Recruitment"}, "bbar": {"home": "Home", "bharti": "Jobs", "sarav": "Practice", "prashnapatrika": "Papers", "gk": "GK", "dainik": "News", "ujalni": "Saved"}, "h2": {"bharti": "New Recruitments", "smartbharti": "Smart Recruitment Section", "pravesh": "Entrance Exams", "patrata": "Government Jobs by Eligibility", "prashikshan": "Government Institutes Offering Free Coaching", "shishyavrutti": "Scholarships, Loans & Internships", "dakhle": "Certificates & Documents", "abhyas": "Study Preparation", "kaushalya": "Skill Courses & Private Jobs", "career": "Career Choice", "udyog": "Business & Startups", "madat": "Help & Safety", "policebharti": "Maharashtra Police Recruitment: From Zero to Khaki", "abhyaskram": "Syllabus of Major Exams", "prashnapatrika": "Previous Year Question Papers", "sarav": "Today's Practice Test", "pariksha": "Full Mock Exams & Subject-wise Practice", "catest": "Current Affairs Tests: Daily, Weekly, Monthly & Yearly", "leaderboard": "Weekly Leaderboard", "pragati": "My Progress", "calendar": "Exam Calendar & Countdown", "livequiz": "Live Quiz with Friends", "vishleshan": "Weak Subject Analysis", "abhyasika": "Digital Library", "chuk": "My Wrong Answers", "uttar": "Answer Writing Practice", "home": "Home", "ujalni": "My Revision", "dainik": "Daily Current Affairs", "chalu": "Current Affairs 2026: India & Maharashtra", "jilha": "My District", "dose": "Daily 10-Minute Dose", "yojana": "My Study Plan", "pyqan": "Previous Paper Analysis", "shanka": "AI Doubt Solving", "majhyanokrya": "Age & Eligibility Check: Jobs for Me", "lakshya": "My Goal", "adhikar": "Right to Information 2005 & Maharashtra Right to Public Services 2015", "ghatna": "Indian Constitution", "mahagk": "Maharashtra Special General Knowledge", "talathi": "Talathi, Gramsevak & Zilla Parishad Recruitment", "agniveer": "Agniveer & Army Recruitment", "vyakaran": "Grammar Practice: 10 Questions a Day", "timer": "Study Timer", "yojanakosh": "Schemes Directory", "varshik": "Current Affairs 2026: Yearly Compilation", "dhorane": "Website Policies", "abhipray": "Ask a Question / Report an Error", "shivmitra": "Shivmitra: Your Study Companion", "gk": "General Knowledge", "tafavat": "Data Discrepancies"}, "tiles": {"pragati": ["My Progress", "What to do today, scores & accuracy"], "calendar": ["Exam Calendar", "Countdown to exams & last dates"], "dose": ["Daily 10-Minute Dose", "10 news, 5 questions, 1 concept"], "chuk": ["Wrong Answers", "All mistakes from every test"], "uttar": ["Answer Writing", "One descriptive question a day"], "yojana": ["My Study Plan", "Daily timetable for your exam"], "majhyanokrya": ["Jobs for Me", "Jobs matching your education & age"], "pyqan": ["PYQ Analysis", "Which topics get the most questions"], "shivmitra": ["Shivmitra", "Questions, maths, career, timetable"], "bharti": ["New Recruitments", "Advertisements open now"], "smartbharti": ["Smart Recruitment", "Education, age, pay, district, results & documents"], "policebharti": ["Police Recruitment", "Guidance & police administration notes"], "dainik": ["Daily Current Affairs", "Date-wise one-liners"], "chalu": ["Current Affairs 2026", "Subject-wise Q&A"], "gk": ["General Knowledge", "Notes & one-liners"], "prashnapatrika": ["Previous Year Papers", "Solve past papers"], "pariksha": ["Full Mock Exam", "100 questions, timer, score & weak subjects"], "livequiz": ["Live Quiz with Friends", "Share a code, play together"], "vishleshan": ["Weak Subject Analysis", "Subject-wise accuracy across all tests"], "abhyasika": ["Digital Library", "Notes, e-books, audio, flashcards, my notes"], "sarav": ["Practice Tests", "Daily current affairs, GK, police, grammar, maths & reasoning"], "abhyaskram": ["Syllabus", "Exam-wise syllabus"], "jilha": ["My District", "District notes & recruitment"], "ujalni": ["My Revision", "Bookmarks & flashcards"], "shishyavrutti": ["Scholarships & Internships", "Schemes open for applications"], "dakhle": ["Certificates & Documents", "Documents you need"], "lakshya": ["My Goal", "Pick an exam; daily routine & jobs"], "ghatna": ["Indian Constitution", "Articles, amendments, new criminal laws & questions"], "adhikar": ["RTI & Right to Services", "RTI 2005, Right to Services 2015"], "mahagk": ["Maharashtra Special", "Geography, heritage, saints & district quiz"], "vyakaran": ["Grammar Practice", "10 questions a day: Marathi & English"], "timer": ["Study Timer", "25 minutes study, 5 minutes break"], "talathi": ["Talathi & Gramsevak", "Revenue, village forms, Panchayat Raj"], "agniveer": ["Agniveer Recruitment", "Eligibility, physical test & questions"], "yojanakosh": ["Schemes Directory", "Scholarship, loan & training schemes"], "varshik": ["2026 Yearly Compilation", "Subject-wise & 200-question test"]}, "text": {"hs-label": "Search the whole portal in Marathi or English: current affairs, GK, notes, constitution, previous papers, police recruitment, jobs, schemes…", "hs-ph": "Marathi or English: e.g. repo rate, Koyna dam, article 21, scholarship", "note": "Menus and headings are in English. Study material, notes and questions stay in Marathi."}};
  const isEN = () => root.classList.contains("en");
  const T = (mr, en) => (isEN() ? en : mr);
  const nf = (n) => new Intl.NumberFormat(isEN() ? "en-IN" : "mr-IN").format(n);
  const fetchJ = (u) => window.__get ? window.__get(u) : fetch(u + "?v=" + Math.floor(Date.now() / 18e5)).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  const HASAPI = location.protocol.startsWith("http") && !/claude\.ai|claudeusercontent/.test(location.host);
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  function toast(html, btns) {
    const old = $("d10-toast"); if (old) old.remove();
    const t = document.createElement("div"); t.id = "d10-toast"; t.setAttribute("role", "status");
    t.innerHTML = `<span>${html}</span>` + btns.map((b, i) => `<button type="button" class="btn${i === 0 ? " primary" : ""}" data-i="${i}">${esc(b[0])}</button>`).join("");
    t.onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; t.remove(); const f = btns[+b.dataset.i][1]; if (f) f(); };
    document.body.appendChild(t);
  }

  /* ---------- Dark Mode ---------- */
  function setTheme(dark) {
    if (dark) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    const m = document.querySelector('meta[name="color-scheme"]'); if (m) m.content = dark ? "dark" : "only light";
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = dark ? "#6e2a06" : "#d9600c";
    S.set("sd-theme", dark ? "dark" : "light"); drawBar(); drawHero();
  }
  if (root.getAttribute("data-theme") === "dark") { const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = "#6e2a06"; }

  /* ---------- Lite Mode ---------- */
  function setLite(on) {
    S.set("sd-lite", on ? "1" : "0"); window.__lite = on; root.classList.toggle("lite", on);
    if (!on) {
      const img = $("hb-img"); if (img && img.dataset.src && !img.getAttribute("src")) img.src = img.dataset.src;
      window.__sdFonts();
      if (window.__liteGo) window.__liteGo();
    }
    drawBar(); drawHero();
  }
  // कमी इंटरनेट दिसल्यास एकदाच विचारणे
  (function suggestLite() {
    const c = navigator.connection; if (!c || S.get("sd-lite") != null || window.__lite) return;
    if (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")) {
      setTimeout(() => toast(T("📶 इंटरनेटचा वेग कमी दिसतो. <b>Lite Mode</b> सुरू केल्यास चित्रे, फॉन्ट व मोठ्या फाईल्स टाळून पोर्टल जलद उघडेल.", "📶 Your connection looks slow. <b>Lite Mode</b> skips images, fonts and big files so the portal opens faster."),
        [[T("⚡ Lite Mode सुरू करा", "⚡ Turn on Lite Mode"), () => setLite(true)], [T("नको", "No thanks"), () => S.set("sd-lite", "0")]]), 1500);
    }
  })();

  /* ---------- मराठी / English ---------- */
  const tnode = (el) => {
    if (el.__tn && el.contains(el.__tn)) return el.__tn;
    let best = null, n = 0; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const t = w.currentNode; if (t.parentElement.closest(".nbd, .ti, .nb")) continue; const L = (t.nodeValue.match(/[\u0900-\u097FA-Za-z]/g) || []).length; if (L > n) { n = L; best = t; } }
    return (el.__tn = best);
  };
  const setTxt = (el, en) => {
    if (!el) return; const t = tnode(el); if (!t) return;
    if (t.__mr == null) t.__mr = t.nodeValue;
    if (en == null) { t.nodeValue = t.__mr; return; }
    const lead = (t.__mr.match(/^[^\u0900-\u097FA-Za-z0-9]*/) || [""])[0], trail = (t.__mr.match(/\s*$/) || [""])[0];
    t.nodeValue = lead + en + trail;
  };
  Object.assign(EN.nav, {"mulakhat": "Interview Preparation", "cutoff": "MPSC Cutoffs", "ujalni30": "30-Day Revision Plan"}); EN.h2 = Object.assign(EN.h2 || {}, {"mulakhat": "Interview Preparation", "cutoff": "MPSC Cutoffs", "ujalni30": "30-Day Revision Plan"});
  EN.nav.video = "Video Lectures"; (EN.h2 = EN.h2 || {}).video = "Video Lectures";
  Object.entries({"nav": {"dashboard": "My Study", "bharti": "Recruitment", "yojanakosh": "Scholarships & Schemes"}, "h2": {"dashboard": "My Study", "pragati": "My Study", "protsahan": "My Study", "bharti": "Recruitment", "smartbharti": "Recruitment", "patrata": "Recruitment", "majhyanokrya": "Recruitment", "yojanakosh": "Scholarships & Schemes", "shishyavrutti": "Scholarships & Schemes"}, "tiles": {"dashboard": ["My Progress", "Profile, applications, progress & badges"], "bharti": ["Recruitment", "New jobs, smart search & eligibility check"], "yojanakosh": ["Scholarships & Schemes", "Scholarships, hostels, loans & internships"]}, "bbar": {"home": "Home", "topic": "Study", "sarav": "Practice", "dainik": "News", "dashboard": "My Study"}, "hub": {"dashboard": "Profile & Applications", "pragati": "My Progress", "protsahan": "Goals & Badges", "bharti": "New Jobs", "smartbharti": "Smart Search", "patrata": "By Eligibility", "majhyanokrya": "Age Check", "yojanakosh": "By Eligibility", "shishyavrutti": "Scholarships & Internships"}}).forEach(([k, v]) => { EN[k] = Object.assign(EN[k] || {}, v); });
  Object.entries({"groups": {"home": "Study", "exam": "Practice", "ca": "Current Affairs", "job": "Jobs & Career", "help": "Me & Help"}, "nav": {"sarav": "Practice Tests", "chuk": "Mistakes & Revision", "chalu": "Current Affairs 2026", "policebharti": "Police Recruitment", "topic": "Topic Study", "dashboard": "My Progress", "policebharti/vishesh": "Police & Army Eligibility"}, "h2": {"sarav": "Practice Tests", "pariksha": "Practice Tests", "chuk": "Mistakes & Revision", "ujalni": "Mistakes & Revision", "vishleshan": "Mistakes & Revision", "chalu": "Current Affairs 2026", "varshik": "Current Affairs 2026", "policebharti": "Police Recruitment", "topic": "Topic Study", "dashboard": "My Progress", "pragati": "My Progress", "protsahan": "My Progress"}, "hub": {"sarav": "Daily Test", "pariksha": "Full Mock", "chuk": "Mistakes", "ujalni": "Revision", "vishleshan": "Weak Topics", "chalu": "By Subject", "varshik": "Yearly Collection", "policebharti": "Full Preparation", "policebharti/vishesh": "Police & Army Eligibility", "pragati": "Scores & Accuracy"}, "bbar": {"topic": "Topics", "dashboard": "Me"}}).forEach(([k, v]) => { EN[k] = Object.assign(EN[k] || {}, v); });
  function applyLang() {
    const on = isEN(), pick = (m, k) => (on && m[k] ? m[k] : null);
    document.querySelectorAll("#nav a[href^='#']").forEach((a) => setTxt(a, pick(EN.nav, a.getAttribute("href").slice(1))));
    document.querySelectorAll("#groups a[data-grp]").forEach((a) => setTxt(a, pick(EN.groups, a.dataset.grp)));
    document.querySelectorAll("#bbar a[data-bb]").forEach((a) => setTxt(a, pick(EN.bbar, a.dataset.bb)));
    document.querySelectorAll(".hub a").forEach((a) => setTxt(a.querySelector(".hl"), pick(EN.hub, a.getAttribute("href").slice(1))));
    document.querySelectorAll("main > section[id] > h2").forEach((h) => setTxt(h, pick(EN.h2, h.parentElement.id)));
    document.querySelectorAll("#tiles .tile").forEach((a) => { const k = (a.getAttribute("href") || "").slice(1), v = on && EN.tiles[k]; setTxt(a.querySelector("b"), v ? v[0] : null); setTxt(a.querySelector("small"), v ? v[1] : null); });
    const lb = document.querySelector('label[for="hs-q"]'); if (lb) setTxt(lb, on ? EN.text["hs-label"] : null);
    const q = $("hs-q"); if (q) { if (q.dataset.mr == null) q.dataset.mr = q.placeholder; q.placeholder = on ? EN.text["hs-ph"] : q.dataset.mr; }
    let note = $("en-note");
    if (on && !note) { note = document.createElement("p"); note.id = "en-note"; note.className = "en-note"; note.lang = "en"; note.textContent = EN.text.note; const m = document.querySelector("main"); if (m) m.prepend(note); }
    if (!on && note) note.remove();
    drawHero(); drawBar(); drawTools();
  }
  function setLang(en) { root.classList.toggle("en", en); S.set("sd-lang", en ? "en" : "mr"); applyLang(); }

  /* ---------- वरची पट्टी: शोध, Dark, Lite, भाषा ---------- */
  function drawBar() {
    const pb = $("prefbar"); if (!pb) return;
    const dark = root.getAttribute("data-theme") === "dark", lite = root.classList.contains("lite");
    pb.setAttribute("aria-label", T("सेटिंग्ज", "Settings"));
    pb.innerHTML =
      `<button type="button" id="pf-search" title="${T("संपूर्ण पोर्टलमध्ये शोधा (/)", "Search the whole portal (/)")}"><span class="pb-i">🔍</span><span class="pb-t">${T("शोधा", "Search")}</span></button>` +
      `<button type="button" id="pf-dark" aria-pressed="${dark}" title="Dark Mode"><span class="pb-i">${dark ? "☀️" : "🌙"}</span><span class="pb-t">${dark ? T("Light", "Light") : "Dark"}</span></button>` +
      `<button type="button" id="pf-lite" aria-pressed="${lite}" title="${T("कमी इंटरनेटसाठी हलका मोड", "Light-weight mode for slow internet")}"><span class="pb-i">⚡</span><span class="pb-t">Lite</span></button>` +
      `<button type="button" id="pf-lang" lang="${isEN() ? "mr" : "en"}" title="${T("Menus in English", "मेनू मराठीत")}"><span class="pb-i">🌐</span><span class="pb-t">${isEN() ? "मराठी" : "English"}</span></button>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("#prefbar button"); if (!b) return;
    if (b.id === "pf-dark") setTheme(root.getAttribute("data-theme") !== "dark");
    if (b.id === "pf-lite") { const on = !root.classList.contains("lite"); setLite(on); toast(on ? T("⚡ Lite Mode सुरू: चित्रे, फॉन्ट व ॲनिमेशन बंद; मोठ्या फाईल्स गरज पडल्यावरच.", "⚡ Lite Mode on: no images, web fonts or animations; big files load only when needed.") : T("Lite Mode बंद केला.", "Lite Mode turned off."), [["OK"]]); }
    if (b.id === "pf-lang") setLang(!isEN());
    if (b.id === "pf-search") openSearch();
  });
  function openSearch() {
    if (location.hash.slice(1).split("/")[0] !== "home" && location.hash !== "") location.hash = "#home";
    setTimeout(() => { const q = $("hs-q"); if (q) { q.scrollIntoView({ block: "center" }); q.focus(); } }, 120);
  }
  document.addEventListener("keydown", (e) => {
    const tg = e.target, typing = tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable);
    if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key === "/") { e.preventDefault(); openSearch(); }
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); openSearch(); }
  });
  const hq = $("hs-q"); if (hq) hq.addEventListener("focus", () => { if (window.__liteGo) window.__liteGo(); });

  /* ---------- नवीन होमपेज ---------- */
  const home = $("home"), search = home && home.querySelector(".hsearch");
  if (home && search && !$("hm-hero")) {
    const h2 = home.querySelector(":scope > h2");
    (h2 || search).insertAdjacentHTML(h2 ? "afterend" : "beforebegin", `<div class="hm-hero" id="hm-hero"></div>`);
    search.insertAdjacentHTML("afterend", `<details class="home-fold"><summary><span class="mini-mr">अधिक साधने</span><span class="mini-en" lang="en">More tools</span></summary><div class="hm-tools" id="hm-tools"></div></details>`);
  }
  let JOBS_OPEN = null, NEWS = null;
  function drawHero() {
    const el = $("hm-hero"); if (!el) return;
    const now = new Date(), h = now.getHours();
    const greet = h < 12 ? T("सुप्रभात!", "Good morning!") : h < 17 ? T("नमस्कार!", "Hello!") : T("शुभ संध्याकाळ!", "Good evening!");
    const dayN = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
    const st = LSJ("vd-streak", { last: 0, n: 0 }), sn = st.last >= dayN - 1 ? st.n || 0 : 0;
    const stats = [
      `<a class="hm-stat" href="#dose">🔥 ${sn ? `<b>${nf(sn)}</b> ${T("दिवस सलग अभ्यास", "day study streak")}` : T("आज अभ्यासाची सुरुवात करा", "Start today's study streak")}</a>`,
      JOBS_OPEN != null ? `<a class="hm-stat" href="#bharti">📢 <b>${nf(JOBS_OPEN)}</b> ${T("भरती अर्ज सुरू", "recruitments open")}</a>` : "",
      NEWS ? `<a class="hm-stat" href="#dainik">🗞️ <b>${nf(NEWS.n)}</b> ${T("नवीन चालू घडामोडी", "new current affairs")}</a>` : ""
    ].join("");
    const lite = root.classList.contains("lite"), dark = root.getAttribute("data-theme") === "dark";
    const P = [["🏛️", "#abhyasika", T("माझी अभ्यासिका", "My Library")], ["✍️", "#sarav", T("आजची चाचणी", "Today's Test")], ["💼", "#majhyanokrya", T("माझ्यासाठी नोकऱ्या", "Jobs for Me")], ["🗞️", "#dainik", T("चालू घडामोडी", "Current Affairs")]];
    el.innerHTML = `<div class="hm-top"><p class="hm-bc">${T("शिवदिशा", "Shivdisha")} / ${esc(new Intl.DateTimeFormat(isEN() ? "en-IN" : "mr-IN", { day: "numeric", month: "long", year: "numeric" }).format(now))}</p>
      <p class="hm-greet">${T("आज काय शिकणार?", "What will you learn today?")}</p></div>
      <div class="hm-pills">${P.map(([e, h, b]) => `<a class="hm-pill" href="${h}"><span aria-hidden="true">${e}</span>${esc(b)}</a>`).join("")}
</div>
      <div class="hm-stats">${stats}</div>`;
    bcs();
  }
  // प्रत्येक विभागाच्या शीर्षक-पट्टीवर "शिवदिशा / गट"
  function bcs() {
    document.querySelectorAll("main > section[id] > h2").forEach((h) => {
      const a = document.querySelector(`#nav a[href="#${h.parentElement.id}"]`), g = a && document.querySelector(`#groups a[data-grp="${a.dataset.g}"]`);
      const gn = g ? g.textContent.replace(/^[^\u0900-\u097FA-Za-z0-9]+/, "").trim() : "";
      h.dataset.bc = T("शिवदिशा", "Shivdisha") + (gn ? " / " + gn : "");
    });
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("#hm-hero [data-pf]"); if (!b) return; const t = $(b.dataset.pf); if (t) t.click(); });
  drawHero();
  // अर्ज सुरू असलेल्या भरती: वरच्या पट्टीत गणलेलाच आकडा
  (function waitJobs(n) { const t = $("t-open"), v = t && t.textContent.trim(); if (v && v !== "–") { JOBS_OPEN = +v.replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c)).replace(/\D/g, "") || 0; drawHero(); } else if (n < 40) setTimeout(() => waitJobs(n + 1), 500); })(0);
  fetchJ("data/dainik_recent.json").then((g) => {
    const all = g.categories.flatMap((c) => c.items).filter((x) => x[2]), top = all.map((x) => x[2]).sort().pop();
    NEWS = { n: all.filter((x) => x[2] === top).length, d: top }; drawHero();
  }).catch(() => {});
  // टाइल्सना आयकॉन
  document.querySelectorAll("#tiles .tile").forEach((a) => {
    if (a.querySelector(".ti")) return;
    const h = a.getAttribute("href") || "", nav = document.querySelector(`#nav a[href="${h}"]`), b = a.querySelector("b");
    let ico = nav ? (nav.textContent.trim().match(/^[^\u0900-\u097FA-Za-z0-9\s]+/) || [""])[0] : "";
    const lead = b && b.textContent.match(/^[^\u0900-\u097FA-Za-z0-9\s]+\s*/); if (lead) { ico = ico || lead[0].trim(); b.textContent = b.textContent.slice(lead[0].length); }
    a.innerHTML = `<span class="ti" aria-hidden="true">${esc(ico || "📘")}</span><span class="tt">${a.innerHTML}</span>`;
  });

  // Ajit: मागील ७ दिवसांत विद्यार्थ्यांनी जास्त वापरलेले विभाग वर (सर्व विद्यार्थ्यांचा एकत्रित, नावाशिवाय आकडा)
  function orderTiles(secs) {
    const box = $("tiles"); if (!box || !secs || !secs.length) return;
    const rank = new Map(secs.map((x, i) => [x.x, i])), tiles = [...box.children], orig = new Map(tiles.map((t, i) => [t, i]));
    const key = (t) => { const r = rank.get((t.getAttribute("href") || "").slice(1)); return r == null ? 1e6 + orig.get(t) : r; };
    tiles.sort((a, b) => key(a) - key(b)).forEach((t) => box.appendChild(t));
    const h = box.previousElementSibling; if (h && h.tagName === "H3" && !h.querySelector(".pop-n")) h.insertAdjacentHTML("beforeend", ` <small class="pop-n" style="font-weight:400;color:var(--muted);font-size:.8rem">${T("(मागील ७ दिवसांत विद्यार्थ्यांनी जास्त वापरलेले आधी)", "(most used by students in the last 7 days first)")}</small>`);
  }
  orderTiles(LSJ("sd-pop", null));
  if (HASAPI) fetch("/api/popular", { cache: "no-store" }).then((r) => r.ok ? r.json() : null).then((d) => { if (d && d.secs && d.secs.length) { try { localStorage.setItem("sd-pop", JSON.stringify(d.secs)); } catch (e) {} orderTiles(d.secs); } }).catch(() => {});

  /* ---------- ॲप इन्स्टॉल + सूचना ---------- */
  let instEvt = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); instEvt = e; drawTools(); });
  window.addEventListener("appinstalled", () => { instEvt = null; S.set("sd-inst-x", "1"); drawTools(); });
  const canPush = HASAPI && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  const b64 = (s) => { const t = (s + "=".repeat((4 - (s.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/"); return Uint8Array.from(atob(t), (c) => c.charCodeAt(0)); };
  const api = (p, body) => fetch(p, body ? { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); });
  let SUB = null, PMSG = "";
  const topics = () => S.get("sd-push-topics") ?? "jd";
  async function curSub() { try { const r = await navigator.serviceWorker.ready; return await r.pushManager.getSubscription(); } catch (e) { return null; } }
  async function sendSub(sub, tp) {
    const pr = LSJ("vd-prof", {}); let dist = "";
    if (pr.dist !== "" && pr.dist != null) { try { const dd = (await fetchJ("data/districts.json")).districts || []; dist = (dd[+pr.dist] || {}).mr || ""; } catch (e) {} }
    await api("/api/sub", { sub: sub.toJSON(), edu: +pr.edu || 3, dist, topics: tp });
  }
  function drawTools() {
    const box = $("hm-tools"); if (!box) return;
    let h = "";
    if (!standalone() && S.get("sd-inst-x") !== "1" && (instEvt || ios)) {
      h += `<div class="hm-tool" id="hm-inst"><button type="button" class="x" data-act="inst-x" aria-label="${T("बंद करा", "Close")}">✕</button><h3>📲 ${T("शिवदिशा ॲप फोनवर", "Get the Shivdisha app")}</h3>
        <p>${T("होम स्क्रीनवरून एका टॅपमध्ये उघडा; इंटरनेट नसतानाही पाहिलेली माहिती दिसते. Play Store ची गरज नाही.", "Open with one tap from your home screen; pages you have seen work offline. No Play Store needed.")}</p>
        ${instEvt ? `<button type="button" class="btn primary" data-act="inst">${T("📲 ॲप इन्स्टॉल करा", "📲 Install app")}</button>` : `<button type="button" class="btn primary" data-act="ios-guide">${T("📲 ॲप इन्स्टॉल करा", "📲 Install app")}</button>`}</div>`;
    }
    if (HASAPI) {
      const tp = topics(), on = !!SUB && "Notification" in window && Notification.permission === "granted";
      let ctl;
      if (!canPush) ctl = `<p class="msg">${ios && !standalone() ? T("iPhone वर सूचनांसाठी आधी वरीलप्रमाणे ॲप होम स्क्रीनवर जोडा व तिथून उघडा.", "On iPhone, first add the app to your home screen and open it from there.") : T("या ब्राउझरमध्ये सूचना चालत नाहीत. Chrome वापरून पाहा.", "Notifications don't work in this browser. Try Chrome.")}</p>`;
      else if ("Notification" in window && Notification.permission === "denied") ctl = `<p class="msg">${T("तुम्ही सूचना ब्लॉक केल्या आहेत. ब्राउझरच्या साइट सेटिंगमध्ये (🔒) Notifications → Allow करा.", "Notifications are blocked. Allow them in the browser's site settings (🔒).")}</p>`;
      else ctl = `<label><input type="checkbox" data-tp="j"${tp.includes("j") ? " checked" : ""}> ${T("📢 नवीन भरती (तुमच्या शिक्षण व जिल्ह्यानुसार)", "📢 New recruitments (by your education & district)")}</label>
        <label><input type="checkbox" data-tp="d"${tp.includes("d") ? " checked" : ""}> ${T("🗞️ रोज सकाळी चालू घडामोडी व आजची चाचणी", "🗞️ Daily current affairs & today's test, every morning")}</label>
        <div class="row">${on ? `<button type="button" class="btn primary" data-act="p-save">${T("💾 जतन करा", "💾 Save")}</button><button type="button" class="chip" data-act="p-off">${T("🔕 सूचना बंद", "🔕 Turn off")}</button>` : `<button type="button" class="btn primary" data-act="p-on">${T("🔔 सूचना सुरू करा", "🔔 Turn on notifications")}</button>`}</div>
        <p class="msg" id="hm-pmsg">${esc(PMSG || (on ? T("✅ सूचना सुरू आहेत.", "✅ Notifications are on.") : ""))}</p>`;
      h += `<div class="hm-tool" id="hm-push"><h3>🔔 ${T("फोनवर सूचना", "Phone notifications")}</h3><p>${T("नवीन भरती आणि रोजच्या चालू घडामोडी आल्या की लगेच कळेल.", "Get alerted for new jobs and daily current affairs.")}</p>${ctl}</div>`;
    }
    box.innerHTML = h; box.hidden = !h;
  }

  // iPhone/iPad वर ब्राउझर स्वतः इन्स्टॉल करू देत नाही: Safari → Share → Add to Home Screen हे टप्पे मोठ्या चित्रासह
  function iosGuide() {
    const ua = navigator.userAgent, inApp = /FBAN|FBAV|Instagram|Line\/|WhatsApp|Snapchat|GSA\//.test(ua), chrome = /CriOS/.test(ua), safari = !inApp && !chrome && !/FxiOS|EdgiOS/.test(ua);
    const url = "https://shivdisha.in/";
    const steps = !safari ? [
      T(`हे पान सध्या ${inApp ? "WhatsApp/Facebook सारख्या ॲपच्या आत" : "Safari शिवाय दुसऱ्या ब्राउझरमध्ये"} उघडले आहे. iPhone वर ॲप फक्त <b>Safari</b> मधूनच जोडता येते.`, `This page is open ${inApp ? "inside another app (WhatsApp/Facebook)" : "in a browser other than Safari"}. On iPhone the app can only be added from <b>Safari</b>.`),
      T("खालचे बटण दाबून लिंक कॉपी करा, <b>Safari</b> उघडा, वर पत्त्याच्या जागी लिंक पेस्ट करून उघडा.", "Copy the link below, open <b>Safari</b>, paste it in the address bar and open it."),
      T("मग Safari मध्ये पुन्हा \"📲 ॲप इन्स्टॉल करा\" दाबा.", "Then tap \"📲 Install app\" again in Safari.")]
    : [
      T("Safari च्या खालच्या पट्टीतील <b>Share</b> बटण <span style=\"font-size:1.3em\">⬆️</span> दाबा (चौकोनातून वर जाणारा बाण). खालची पट्टी दिसत नसल्यास पान थोडे वर-खाली सरकवा.", "Tap the <b>Share</b> button <span style=\"font-size:1.3em\">⬆️</span> in Safari's bottom bar (square with an up arrow)."),
      T("उघडलेल्या यादीत खाली सरकवा आणि <b>Add to Home Screen ➕</b> (होम स्क्रीनवर जोडा) दाबा.", "Scroll the list and tap <b>Add to Home Screen ➕</b>."),
      T("वर उजवीकडे <b>Add</b> दाबा. आता होम स्क्रीनवर <b>शिवदिशा</b> चिन्ह दिसेल; तिथूनच ॲप उघडा.", "Tap <b>Add</b> at the top right. The <b>Shivdisha</b> icon appears on your home screen; open the app from there.")];
    const o = document.createElement("div"); o.id = "ios-guide"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
    o.innerHTML = `<div class="ig-box"><button type="button" class="x" aria-label="${T("बंद करा", "Close")}">✕</button><h3>📲 ${T("iPhone वर शिवदिशा ॲप", "Shivdisha app on iPhone")}</h3>
      <ol>${steps.map((t) => `<li>${t}</li>`).join("")}</ol>
      ${!safari ? `<button type="button" class="btn primary" data-copy>${T("🔗 लिंक कॉपी करा", "🔗 Copy link")}</button> <span class="ig-msg"></span>` : ""}
      <p class="ig-note">${T("Apple च्या नियमानुसार iPhone वर ॲप एका बटणाने आपोआप इन्स्टॉल होत नाही; वरील टप्पे एकदाच करायचे आहेत.", "Apple does not allow one-tap install on iPhone; you only need to do these steps once.")}</p></div>
      ${safari ? `<div class="ig-arrow" aria-hidden="true">⬇️</div>` : ""}`;
    o.addEventListener("click", async (e) => {
      if (e.target === o || e.target.closest(".x")) { o.remove(); return; }
      if (e.target.closest("[data-copy]")) { let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch (x) {} o.querySelector(".ig-msg").textContent = ok ? T("✅ कॉपी झाली", "✅ Copied") : url; }
    });
    document.body.appendChild(o);
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("#hm-tools [data-act]"); if (!b) return;
    const act = b.dataset.act;
    if (act === "inst-x") { S.set("sd-inst-x", "1"); drawTools(); return; }
    if (act === "ios-guide") { iosGuide(); return; }
    if (act === "inst" && instEvt) { instEvt.prompt(); try { await instEvt.userChoice; } catch (x) {} instEvt = null; drawTools(); return; }
    const tp = [...document.querySelectorAll("#hm-push [data-tp]")].filter((c) => c.checked).map((c) => c.dataset.tp).join("");
    try {
      if (act === "p-off" || ((act === "p-save" || act === "p-on") && !tp)) {
        const s = await curSub(); if (s) { try { await api("/api/unsub", { endpoint: s.endpoint }); } catch (x) {} await s.unsubscribe(); }
        SUB = null; S.set("sd-push-topics", tp || "jd"); PMSG = T("सूचना बंद केल्या.", "Notifications turned off."); drawTools(); return;
      }
      PMSG = T("सुरू करत आहे…", "Turning on…"); drawTools();
      if ((await Notification.requestPermission()) !== "granted") { PMSG = ""; drawTools(); return; }
      const reg = await navigator.serviceWorker.ready, k = await api("/api/vapid");
      const s = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(k.key) }));
      S.set("sd-push-topics", tp); await sendSub(s, tp); SUB = s;
      PMSG = T("✅ सूचना सुरू आहेत.", "✅ Notifications are on."); drawTools();
    } catch (err) { PMSG = T("सूचना सुरू झाल्या नाहीत. इंटरनेट तपासून पुन्हा प्रयत्न करा.", "Could not turn on notifications. Check the internet and try again."); drawTools(); }
  });
  if (canPush) curSub().then((s) => { SUB = s; drawTools(); });
  drawTools();

  drawBar();
  if (isEN()) applyLang();
})();
} catch (e) { setTimeout(function () { throw e; }); }
try {
(()=>{
 const toggle=document.getElementById('menu-open'),panel=document.getElementById('section-list');
 function menu(show){
  panel.hidden=!show;
  toggle.setAttribute('aria-expanded',String(show));
  if(show)panel.scrollTop=0;
 }
 function active(){
  const id=(location.hash.split('/')[0]||'#home').replace(/^#(pragati|protsahan)$/,'#dashboard');
  document.querySelectorAll('#quick-nav a').forEach(a=>{
   if(a.hash===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
 }
 toggle.addEventListener('click',()=>menu(panel.hidden));
 document.addEventListener('click',e=>{
  if(panel.hidden||toggle.contains(e.target))return;
  const grp=e.target.closest('#groups a[data-grp]');
  const one=grp&&[...document.querySelectorAll('#nav a[data-g="'+grp.dataset.grp+'"]:not(.nav-off)')].filter(a=>!window.VG||VG.elOk(a)).length<2;
  if(!panel.contains(e.target)||e.target.closest('#nav a')||one)menu(false);
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!panel.hidden){menu(false);toggle.focus()}
 });
 window.addEventListener('hashchange',active);
 active();
})();
} catch (e) { setTimeout(function () { throw e; }); }
