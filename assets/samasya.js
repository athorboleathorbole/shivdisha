/* समस्या कळवा: विद्यार्थ्याचा फॉर्म व स्थिती (deploy/samasya) */
(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); }; if (!$("sam-f")) return;
  var ST = { "new": "मिळाली, अजून पाहिलेली नाही", wip: "काम सुरू आहे", done: "सोडवली" }, busy = false;
  var post = function (p, b) { return fetch(p, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); };
  var msg = function (id, t, c) { $(id).textContent = t; $(id).className = "msg " + (c || ""); };
  var fd = function (t) { return new Date(t).toLocaleDateString("mr-IN", { day: "numeric", month: "long", year: "numeric" }); };
  var mobOk = function (v) { return /^(0|91)?[6-9]\d{9}$/.test(v.replace(/[०-९]/g, function (c) { return c.charCodeAt(0) - 0x966; }).replace(/\D/g, "")); };
  var load = function () {
    if (location.hash !== "#samasya" || $("sam-dist").options.length > 1) return;
    fetch("data/districts.json").then(function (r) { return r.json(); }).then(function (d) { if ($("sam-dist").options.length > 1) return; d.districts.forEach(function (x) { $("sam-dist").add(new Option(x.mr, x.mr)); }); }).catch(function () { msg("sam-msg", "जिल्ह्यांची यादी आली नाही. इंटरनेट तपासून पान पुन्हा उघडा.", "err"); });
  };
  addEventListener("hashchange", load); load();
  $("sam-f").onsubmit = function (e) {
    e.preventDefault(); if (busy) return;
    if (!mobOk($("sam-mob").value)) { msg("sam-msg", "मोबाईल नंबर 10 अंकी हवा. तपासून पुन्हा लिहा.", "err"); $("sam-mob").focus(); return; }
    busy = true; $("sam-send").disabled = true; msg("sam-msg", "पाठवत आहे…");
    post("/api/sam/new", { name: $("sam-name").value, mob: $("sam-mob").value, dist: $("sam-dist").value, cat: $("sam-cat").value, edu: $("sam-edu").value, body: $("sam-body").value, ok: $("sam-ok").checked }).then(function (r) {
      if (!r.ok) { msg("sam-msg", r.err === "limit" ? "आज या नंबरवरून किंवा इंटरनेट जोडणीवरून बऱ्याच समस्या पाठवल्या आहेत. उद्या पुन्हा पाठवा." : r.err === "bad" ? "काही माहिती अपुरी आहे. सर्व रकाने तपासा; समस्या किमान 10 अक्षरांत लिहा." : "समस्या पाठवता आली नाही. थोड्या वेळाने पुन्हा पाठवा.", "err"); return; }
      var D = $("sam-done"); D.textContent = "";
      var a = document.createElement("b"); a.textContent = "तुमची समस्या कक्षाला पाठवली."; var n = document.createElement("span"); n.className = "n"; n.textContent = r.id;
      var t = document.createElement("span"); t.textContent = "हा समस्या क्रमांक लिहून ठेवा. स्थिती पाहण्यासाठी तो लागेल.";
      D.append(a, n, t); D.hidden = false; $("sam-id").value = r.id; $("sam-smob").value = $("sam-mob").value; $("sam-body").value = ""; $("sam-ok").checked = false; msg("sam-msg", ""); D.focus(); D.scrollIntoView({ block: "center" });
    }).catch(function () { msg("sam-msg", "समस्या पाठवता आली नाही. इंटरनेट तपासून पुन्हा पाठवा. तुम्ही लिहिलेला मजकूर इथेच आहे.", "err"); }).finally(function () { busy = false; $("sam-send").disabled = false; });
  };
  $("sam-sf").onsubmit = function (e) {
    e.preventDefault(); msg("sam-smsg", "पाहत आहे…"); $("sam-sb").disabled = true;
    post("/api/sam/st", { id: $("sam-id").value, mob: $("sam-smob").value }).then(function (r) {
      if (!r.ok) { msg("sam-smsg", r.err === "nf" ? "या क्रमांकाची समस्या सापडली नाही. समस्या क्रमांक आणि मोबाईल नंबर तपासा." : r.err === "limit" ? "आज खूप वेळा पाहिले. उद्या पुन्हा पाहा." : "स्थिती मिळाली नाही. थोड्या वेळाने पुन्हा पाहा.", "err"); return; }
      msg("sam-smsg", ""); var b = document.createElement("b"); b.textContent = ST[r.r.st]; var p = document.createElement("p"); p.className = "rp"; p.textContent = r.r.cat + ", " + fd(r.r.ts) + " रोजी पाठवली." + (r.r.reply ? "\nकक्षाचे उत्तर: " + r.r.reply : ""); $("sam-smsg").append(b, p);
    }).catch(function () { msg("sam-smsg", "स्थिती मिळाली नाही. इंटरनेट तपासून पुन्हा पाहा.", "err"); }).finally(function () { $("sam-sb").disabled = false; });
  };
})();
