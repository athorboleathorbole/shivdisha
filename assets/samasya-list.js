/* आलेल्या समस्यांची यादी: ऑपरेटर (/kaksh/) व admin (/admin/) दोघांसाठी (deploy/samasya). SAMLIST(box, api, {admin}) */
window.SAMLIST = function (box, api, opt) {
  "use strict";
  opt = opt || {};
  var ST = { "new": "नवीन", wip: "काम सुरू", done: "सोडवली" }, st = "new", q = "", rows = [], more = false, n = {}, seq = 0;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var when = function (t) { return new Date(t).toLocaleString("mr-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }); };
  box.innerHTML = '<div class="sl-bar"><span class="sl-f"></span><input type="search" class="sl-q" placeholder="नाव, मोबाईल, जिल्हा किंवा क्रमांक शोधा" aria-label="समस्या शोधा"><button type="button" class="chip sl-r">🔄 ताजे करा</button></div><p class="sub sl-m" aria-live="polite"></p><div class="sl-l"></div><button type="button" class="chip sl-more hide">आणखी दाखवा</button>';
  var $ = function (c) { return box.querySelector(c); };
  function head() { $(".sl-f").innerHTML = ["new", "wip", "done", ""].map(function (k) { return '<button type="button" class="chip" data-st="' + k + '" aria-pressed="' + (k === st) + '">' + (ST[k] || "सर्व") + " (" + (k ? n[k] || 0 : (n["new"] || 0) + (n.wip || 0) + (n.done || 0)) + ")</button>"; }).join(" "); if (opt.count) opt.count(n["new"] || 0); }
  function card(r) {
    return '<article class="sl-c" data-id="' + esc(r.id) + '"><div class="sl-h"><b>' + esc(r.name) + '</b> <a href="tel:+91' + esc(r.mob) + '">📞 ' + esc(r.mob) + '</a> <span class="pill">' + ST[r.st] + '</span></div><p class="sub">' + esc(r.cat) + " · " + esc(r.dist) + (r.edu ? " · " + esc(r.edu) : "") + "<br>क्रमांक " + esc(r.id) + " · " + when(r.ts) + '</p><p class="sl-b">' + esc(r.body) + "</p>" +
      '<label>विद्यार्थ्याला उत्तर (स्थिती पाहताना दिसेल)<textarea maxlength="1000">' + esc(r.reply) + '</textarea></label><div class="sl-a"><label>स्थिती <select>' + Object.keys(ST).map(function (k) { return '<option value="' + k + '"' + (k === r.st ? " selected" : "") + ">" + ST[k] + "</option>"; }).join("") + '</select></label><button type="button" class="btn" data-a="save">जतन करा</button>' + (opt.admin ? '<button type="button" class="chip" data-a="del">हटवा</button>' : "") + '<span class="sl-s" aria-live="polite">' + (r.by ? "शेवटचा बदल: " + (r.by === "admin" ? "ॲडमिन" : esc(r.by)) + ", " + when(r.upd) : "") + "</span></div></article>";
  }
  function draw() { head(); $(".sl-l").innerHTML = rows.map(card).join(""); $(".sl-m").textContent = rows.length ? "" : q ? "या शोधाला जुळणारी समस्या नाही." : "या यादीत समस्या नाहीत."; $(".sl-more").classList.toggle("hide", !more); }
  function load(add) {
    var my = ++seq; if (!add) $(".sl-m").textContent = "लोड होत आहे…";
    return api("/api/op/list", { st: st, q: q, off: add ? rows.length : 0 }).then(function (r) {
      if (my !== seq) return; if (r._s === 401) { if (opt.out) opt.out(); return; } if (!r.ok) throw 0;
      var have = {}; if (add) rows.forEach(function (x) { have[x.id] = 1; }); rows = (add ? rows : []).concat(r.rows.filter(function (x) { return !have[x.id]; })); more = r.more; n = r.n; draw();
    }).catch(function () { if (my === seq) $(".sl-m").textContent = "समस्या लोड झाल्या नाहीत. इंटरनेट तपासून \"ताजे करा\" दाबा."; });
  }
  box.onclick = function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.st != null) { st = b.dataset.st; head(); load(); }
    else if (b.classList.contains("sl-r")) load();
    else if (b.classList.contains("sl-more")) load(true);
    else if (b.dataset.a) {
      var c = b.closest(".sl-c"), id = c.dataset.id, s = c.querySelector(".sl-s"), del = b.dataset.a === "del";
      if (del && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = "कायमची हटवायची? पुन्हा दाबा"; return; }
      b.disabled = true; s.textContent = del ? "हटवत आहे…" : "जतन करत आहे…";
      api(del ? "/api/op/del" : "/api/op/upd", del ? { id: id } : { id: id, st: c.querySelector("select").value, reply: c.querySelector("textarea").value }).then(function (r) {
        if (r._s === 401) { if (opt.out) opt.out(); return; } if (!r.ok) throw 0;
        var i = rows.findIndex(function (x) { return x.id === id; }), o = rows[i].st; n[o]--;
        if (del) { rows.splice(i, 1); draw(); return; }
        n[r.r.st] = (n[r.r.st] || 0) + 1; rows[i] = r.r; head(); var t = document.createElement("div"); t.innerHTML = card(r.r); c.replaceWith(t.firstChild); box.querySelector('[data-id="' + id + '"] .sl-s').textContent = "जतन झाले.";
      }).catch(function () { b.disabled = false; s.textContent = "जतन झाले नाही. पुन्हा दाबा."; });
    }
  };
  var tm; $(".sl-q").oninput = function () { clearTimeout(tm); tm = setTimeout(function () { q = $(".sl-q").value.trim(); load(); }, 350); };
  load(); return { load: load };
};
