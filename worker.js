// शिवदिशा: Cloudflare Worker (फक्त /api/* आणि रोजचा cron). बाकी सर्व पाने static assets मधून थेट येतात.
// 1) नवीन भरतीची सूचना (web push, payload शिवाय; SW नंतर /api/pending वरून मजकूर घेतो)
// 2) साप्ताहिक लीडरबोर्ड (टोपणनाव + जिल्हा फक्त)
// 4) Google ने लॉगिन (ऐच्छिक): ID token इथे Google च्या keys ने तपासला जातो; फक्त sub, नाव, फोटो व प्रगती (localStorage vd-*) साठवली जाते. ईमेल साठवला जात नाही.
// 6) मित्रांसोबत लाइव्ह क्विझ (6 अंकी कोड, टोपणनाव व गुण फक्त 12 तास)
// 3) Telegram चॅनेलवर रोजच्या घडामोडी + ५ प्रश्न (secrets: TG_TOKEN, TG_CHAT; नसल्यास काही करत नाही)
// 5) शिवमित्र (/api/ai): Cloudflare Workers AI (binding AI, मोफत दैनिक कोटा). प्रति विद्यार्थी व एकूण दैनिक मर्यादा; कोटा संपल्यास पोर्टल स्वतःच्या माहितीवरून उत्तर देते.
// सर्व माहिती एकाच SQLite Durable Object (Hub) मध्ये. VAPID key पहिल्यांदा इथेच तयार होते व बाहेर जात नाही.
import { DurableObject } from "cloudflare:workers";

const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const LV = { "10th": 1, "12th": 2, graduate: 3 };
const istDate = (t = Date.now()) => new Date(t + 5.5 * 3600e3).toISOString().slice(0, 10);
const weekOf = (t = Date.now()) => { const d = Math.floor((t + 5.5 * 3600e3) / 864e5); return Math.floor((d + 3) / 7); }; // सोमवार ते रविवार (IST)
const GCLIENT = "911138551278-m6aoj1r5l3u2sobp418i10ist2pqvsv5.apps.googleusercontent.com";
const b64uDec = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const LQ_REV = 5000; // उत्तर दाखवण्याचा वेळ (ms)
const jobKey = (j) => [j.org, j.post, j.last || j.lastText || ""].join("|");
const ADMIN_CLAIM = "8ebef74605320009263bdc3c0f7dcc1aca1bac6b843a10db9b67b9043faba8ee"; // Admin Dashboard: एकदाच वापरायच्या कोडचा sha256

export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS subs (ep TEXT PRIMARY KEY, sub TEXT, edu INTEGER, dist TEXT, ts INTEGER, pending TEXT);
      CREATE TABLE IF NOT EXISTS lb (wk INTEGER, id TEXT, nick TEXT, dist INTEGER, r INTEGER, n INTEGER, ts INTEGER, PRIMARY KEY (wk, id));
      CREATE TABLE IF NOT EXISTS users (sub TEXT PRIMARY KEY, name TEXT, pic TEXT, data TEXT, dts INTEGER, created INTEGER, seen INTEGER);
      CREATE TABLE IF NOT EXISTS sess (tok TEXT PRIMARY KEY, sub TEXT, exp INTEGER);
      CREATE TABLE IF NOT EXISTS lq (code TEXT PRIMARY KEY, data TEXT, ts INTEGER);
      CREATE TABLE IF NOT EXISTS aiuse (day TEXT, id TEXT, n INTEGER, PRIMARY KEY (day, id));
      CREATE TABLE IF NOT EXISTS dev (id TEXT PRIMARY KEY, first TEXT, last TEXT, days INTEGER, dist INTEGER, goal TEXT);
      CREATE TABLE IF NOT EXISTS act (day TEXT, id TEXT, PRIMARY KEY (day, id));
      CREATE TABLE IF NOT EXISTS ev (day TEXT, id TEXT, k TEXT, x TEXT, n INTEGER, PRIMARY KEY (day, id, k, x));
      CREATE TABLE IF NOT EXISTS ipd (day TEXT, ip TEXT, kind TEXT, n INTEGER, PRIMARY KEY (day, ip, kind));
      CREATE TABLE IF NOT EXISTS rep (qh TEXT PRIMARY KEY, q TEXT, o TEXT, sec TEXT, n INTEGER, why TEXT, notes TEXT, first INTEGER, last INTEGER, st TEXT);`);
    try { this.sql.exec("ALTER TABLE subs ADD COLUMN topics TEXT"); } catch (e) {} // j = नवीन भरती, d = रोजच्या चालू घडामोडी
  }
  kget(k) { const r = this.sql.exec("SELECT v FROM kv WHERE k=?", k).toArray()[0]; return r ? r.v : null; }
  kset(k, v) { this.sql.exec("INSERT OR REPLACE INTO kv (k, v) VALUES (?, ?)", k, v); }

  async vapid() {
    let v = this.kget("vapid");
    if (!v) {
      const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
      v = JSON.stringify({ priv: await crypto.subtle.exportKey("jwk", kp.privateKey), pub: b64u(await crypto.subtle.exportKey("raw", kp.publicKey)) });
      this.kset("vapid", v);
    }
    return JSON.parse(v);
  }
  async jwt(aud) {
    const v = await this.vapid();
    const key = await crypto.subtle.importKey("jwk", v.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    const enc = (o) => b64u(new TextEncoder().encode(JSON.stringify(o)));
    const data = enc({ typ: "JWT", alg: "ES256" }) + "." + enc({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://shivdisha.in" });
    const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(data));
    return { t: data + "." + b64u(sig), k: v.pub };
  }
  async push(ep) {
    const aud = new URL(ep).origin; this._jwt = this._jwt || {};
    const a = this._jwt[aud] || (this._jwt[aud] = await this.jwt(aud));
    const r = await fetch(ep, { method: "POST", headers: { TTL: "86400", Urgency: "normal", Authorization: `vapid t=${a.t}, k=${a.k}`, "Content-Length": "0" } });
    if (r.status === 404 || r.status === 410) this.sql.exec("DELETE FROM subs WHERE ep=?", ep);
    return r.status;
  }

  // Google ID token (RS256) तपासणी: सही, iss, aud, exp
  async gkeys(force) {
    const c = JSON.parse(this.kget("gjwks") || "null");
    if (c && !force && c.exp > Date.now()) return c.keys;
    const r = await fetch("https://www.googleapis.com/oauth2/v3/certs");
    if (!r.ok) throw new Error("jwks " + r.status);
    const keys = (await r.json()).keys || [];
    const ma = /max-age=(\d+)/.exec(r.headers.get("cache-control") || ""), ttl = Math.min(86400, ma ? +ma[1] : 3600) * 1000;
    this.kset("gjwks", JSON.stringify({ keys, exp: Date.now() + ttl }));
    return keys;
  }
  async verifyGoogle(tok) {
    const parts = String(tok || "").split(".");
    if (parts.length !== 3 || tok.length > 4096) throw new Error("bad token");
    const hd = JSON.parse(new TextDecoder().decode(b64uDec(parts[0]))), pl = JSON.parse(new TextDecoder().decode(b64uDec(parts[1])));
    if (hd.alg !== "RS256") throw new Error("alg");
    let jwk = (await this.gkeys()).find((k) => k.kid === hd.kid);
    if (!jwk) jwk = (await this.gkeys(true)).find((k) => k.kid === hd.kid);
    if (!jwk) throw new Error("kid");
    const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64uDec(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
    const now = Date.now() / 1000;
    if (!ok || pl.aud !== GCLIENT || !["accounts.google.com", "https://accounts.google.com"].includes(pl.iss) || !(pl.exp > now - 60) || !pl.sub) throw new Error("invalid");
    return pl;
  }
  async who(req) {
    const t = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (!/^[A-Za-z0-9_-]{30,80}$/.test(t)) return null;
    const r = this.sql.exec("SELECT s.sub AS sub, u.name AS name, u.pic AS pic, u.dts AS dts FROM sess s JOIN users u ON u.sub = s.sub WHERE s.tok=? AND s.exp>?", await sha(t), Date.now()).toArray()[0];
    return r || null;
  }
  // ---- मित्रांसोबत लाइव्ह क्विझ: खोली (6 अंकी कोड) 12 तास टिकते; फक्त टोपणनाव व गुण ----
  lqGet(c) { const r = this.sql.exec("SELECT data FROM lq WHERE code=?", c).toArray()[0]; return r ? JSON.parse(r.data) : null; }
  lqPut(c, d) { this.sql.exec("INSERT OR REPLACE INTO lq (code, data, ts) VALUES (?, ?, ?)", c, JSON.stringify(d), d.ts); }
  lqPos(d, now) {
    const per = d.per * 1000, slot = per + LQ_REV;
    if (!d.start) return { st: "lobby" };
    if (now < d.start) return { st: "run", ph: "wait", qi: -1, tl: d.start - now };
    const i = Math.floor((now - d.start) / slot);
    if (i >= d.qs.length) return { st: "end" };
    const w = (now - d.start) % slot;
    return w < per ? { st: "run", ph: "q", qi: i, tl: per - w } : { st: "run", ph: "rev", qi: i, tl: slot - w };
  }
  async lq(p, m, u, req) {
    const now = Date.now(), nickOk = (s) => String(s || "").replace(/[<>&"'`\u0000-\u001f]/g, "").trim().slice(0, 20);
    const rid = () => b64u(crypto.getRandomValues(new Uint8Array(12))).replace(/[^A-Za-z0-9]/g, "x");
    if (p === "/api/lq/new" && m === "POST") {
      const b = JSON.parse((await req.text()).slice(0, 120000)); const nick = nickOk(b.nick), per = Math.round(+b.per);
      const qs = Array.isArray(b.qs) ? b.qs.slice(0, 30).map((q) => ({ q: String(q.q || "").slice(0, 500), o: (Array.isArray(q.o) ? q.o : []).slice(0, 5).map((x) => String(x).slice(0, 200)), a: Math.floor(+q.a), e: String(q.e || "").slice(0, 400) })) : [];
      if (nick.length < 2 || !(per >= 10 && per <= 60) || qs.length < 3 || qs.some((q) => !q.q || q.o.length < 2 || !(q.a >= 0 && q.a < q.o.length))) return J({ ok: false, err: "bad" }, 400);
      this.sql.exec("DELETE FROM lq WHERE ts<?", now - 12 * 3600e3);
      if (this.sql.exec("SELECT COUNT(*) AS n FROM lq").toArray()[0].n > 2000) return J({ ok: false, err: "busy" }, 503);
      let code; do { code = String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)); } while (this.lqGet(code));
      const pid = rid(), hk = rid();
      this.lqPut(code, { title: String(b.title || "").replace(/[<>&"'`\u0000-\u001f]/g, "").slice(0, 80), per, qs, hk, host: pid, start: 0, ts: now, pl: { [pid]: { nick, sc: 0, a: {} } } });
      return J({ ok: true, code, pid, hk });
    }
    const b = m === "POST" ? await req.json() : {};
    const code = String(b.c || u.searchParams.get("c") || ""), pid = String(b.p || u.searchParams.get("p") || "");
    if (!/^\d{6}$/.test(code)) return J({ ok: false, err: "code" }, 400);
    const d = this.lqGet(code); if (!d) return J({ ok: false, err: "nf" }, 404);
    const pos = this.lqPos(d, now);
    if (p === "/api/lq/join" && m === "POST") {
      if (pos.st === "end") return J({ ok: false, err: "ended" }, 409);
      if (Object.keys(d.pl).length >= 60) return J({ ok: false, err: "full" }, 409);
      let nick = nickOk(b.nick); if (nick.length < 2) return J({ ok: false, err: "nick" }, 400);
      const names = new Set(Object.values(d.pl).map((x) => x.nick)); for (let i = 2; names.has(nick); i++) nick = nickOk(b.nick).slice(0, 17) + " " + i;
      const np = rid(); d.pl[np] = { nick, sc: 0, a: {} }; d.ts = now; this.lqPut(code, d);
      return J({ ok: true, pid: np, nick });
    }
    const me = d.pl[pid]; if (!me) return J({ ok: false, err: "player" }, 403);
    if (p === "/api/lq/start" && m === "POST") {
      if (b.hk !== d.hk) return J({ ok: false }, 403);
      if (!d.start) { d.start = now + 4000; d.ts = now; this.lqPut(code, d); }
      return J({ ok: true });
    }
    if (p === "/api/lq/a" && m === "POST") {
      const qi = Math.floor(+b.qi), k = Math.floor(+b.k);
      if (pos.ph !== "q" || pos.qi !== qi || me.a[qi] || !(k >= 0 && k < d.qs[qi].o.length)) return J({ ok: false, err: "late" }, 409);
      const pts = k === d.qs[qi].a ? 500 + Math.round(500 * pos.tl / (d.per * 1000)) : 0;
      me.a[qi] = [k, pts]; me.sc += pts; d.ts = now; this.lqPut(code, d);
      return J({ ok: true });
    }
    if (p === "/api/lq/s") {
      const L = Object.entries(d.pl).map(([id, x]) => ({ nick: x.nick, sc: x.sc, me: id === pid || undefined, host: id === d.host || undefined, ok: pos.ph ? (x.a[pos.qi] || [])[1] > 0 : undefined }))
        .sort((a, b2) => b2.sc - a.sc).map((x, i) => ({ ...x, rank: i + 1 }));
      const o = { ok: true, st: pos.st, ph: pos.ph, qi: pos.qi, tl: pos.tl, n: d.qs.length, per: d.per, title: d.title, code, host: pid === d.host, players: L.slice(0, 60), count: L.length };
      if (pos.ph === "q") { const q = d.qs[pos.qi]; o.q = { q: q.q, o: q.o }; o.my = me.a[pos.qi] ? me.a[pos.qi][0] : -1; o.answered = Object.values(d.pl).filter((x) => x.a[pos.qi]).length; }
      if (pos.ph === "rev") { const q = d.qs[pos.qi]; o.q = { q: q.q, o: q.o }; o.rev = { a: q.a, e: q.e, my: me.a[pos.qi] || null }; }
      if (pos.st === "end") o.review = d.qs.map((q, i) => ({ q: q.q, o: q.o, a: q.a, e: q.e, my: me.a[i] ? me.a[i][0] : -1 }));
      return J(o);
    }
    return J({ ok: false }, 404);
  }
  // ---- Admin Dashboard (फक्त अजित यांचे Google खाते) ----
  // वापर नोंद अनामिक: डिव्हाइसचा random id, जिल्हा क्रमांक, लक्ष्य परीक्षा, टेस्ट प्रकार, उघडलेले विभाग. नाव/ईमेल/फोन/IP साठवले जात नाहीत (IP फक्त hash करून रोजच्या मर्यादेसाठी).
  admins() { return JSON.parse(this.kget("admins") || "[]"); }
  isAdmin(sub) { return !!sub && this.admins().includes(sub); }
  addAdmin(sub) { const a = this.admins(); if (!a.includes(sub)) { a.push(sub); this.kset("admins", JSON.stringify(a)); } }
  async ipOk(req, kind, lim) {
    const h = (await sha("ip|" + (req.headers.get("cf-connecting-ip") || ""))).slice(0, 20), day = istDate();
    this.sql.exec("INSERT INTO ipd (day, ip, kind, n) VALUES (?, ?, ?, 1) ON CONFLICT(day, ip, kind) DO UPDATE SET n=n+1", day, h, kind);
    return this.sql.exec("SELECT n FROM ipd WHERE day=? AND ip=? AND kind=?", day, h, kind).toArray()[0].n <= lim;
  }
  hidden() { const v = JSON.parse(this.kget("jobv") || "{}"); return { bad: Object.keys(v).filter((k) => v[k].st === "bad"), auto: this.kget("autoExpire") !== "0" }; }
  async track(p, req) {
    let b; try { b = await req.json(); } catch (e) { return J({ ok: false }, 400); }
    const day = istDate();
    if (p === "/api/rep") {
      const q = clip(b.q, 700).trim(), o = (Array.isArray(b.o) ? b.o : []).slice(0, 6).map((x) => clip(x, 200).trim()), why = /^[a-z]{1,8}$/.test(b.r || "") ? b.r : "x";
      if (q.length < 5) return J({ ok: false }, 400);
      if (!(await this.ipOk(req, "rep", 40))) return J({ ok: false, err: "limit" }, 429);
      const qh = (await sha(q + "|" + o.join("|"))).slice(0, 24), now = Date.now(), note = clip(b.t, 300).trim(), sec = clip(b.s, 40).replace(/[^a-z0-9/_-]/gi, "");
      const old = this.sql.exec("SELECT why, notes FROM rep WHERE qh=?", qh).toArray()[0];
      const W = old ? JSON.parse(old.why) : {}; W[why] = (W[why] || 0) + 1;
      const N = old ? JSON.parse(old.notes) : []; if (note) N.push(note);
      if (old) this.sql.exec("UPDATE rep SET n=n+1, why=?, notes=?, last=?, st=CASE WHEN st='fixed' THEN 'open' ELSE st END WHERE qh=?", JSON.stringify(W), JSON.stringify(N.slice(-8)), now, qh);
      else this.sql.exec("INSERT INTO rep (qh, q, o, sec, n, why, notes, first, last, st) VALUES (?, ?, ?, ?, 1, ?, ?, ?, ?, 'open')", qh, q, JSON.stringify(o), sec, JSON.stringify(W), JSON.stringify(N), now, now);
      return J({ ok: true });
    }
    const id = String(b.id || "");
    if (!/^[a-z0-9]{16,32}$/.test(id)) return J({ ok: false }, 400);
    if (p === "/api/ping") {
      const dist = b.d === null || b.d === undefined || b.d === "" ? -1 : Math.floor(+b.d), d = dist >= 0 && dist < 40 ? dist : -1;
      const goal = /^[a-z]{2,12}$/.test(b.g || "") ? b.g : "";
      const ex = this.sql.exec("SELECT last FROM dev WHERE id=?", id).toArray()[0];
      if (!ex) {
        if (!(await this.ipOk(req, "new", 30))) return J({ ok: true });
        this.sql.exec("INSERT INTO dev (id, first, last, days, dist, goal) VALUES (?, ?, ?, 1, ?, ?)", id, day, day, d, goal);
      } else this.sql.exec("UPDATE dev SET days=days+(CASE WHEN last<? THEN 1 ELSE 0 END), last=?, dist=CASE WHEN ?>=0 THEN ? ELSE dist END, goal=CASE WHEN ?<>'' THEN ? ELSE goal END WHERE id=?", day, day, d, d, goal, goal, id);
      this.sql.exec("INSERT OR IGNORE INTO act (day, id) VALUES (?, ?)", day, id);
      return J({ ok: true });
    }
    // /api/ev: k = t (टेस्ट पूर्ण) / s (विभाग उघडला)
    const k = b.k === "t" || b.k === "s" ? b.k : "", x = String(b.x || "");
    if (!k || !/^[a-z0-9-]{2,24}$/.test(x)) return J({ ok: false }, 400);
    if (!this.sql.exec("SELECT 1 FROM dev WHERE id=?", id).toArray().length) return J({ ok: true });
    if (this.sql.exec("SELECT COUNT(*) AS n FROM ev WHERE day=? AND id=?", day, id).toArray()[0].n >= 80) return J({ ok: true });
    this.sql.exec("INSERT INTO ev (day, id, k, x, n) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day, id, k, x) DO UPDATE SET n=MIN(n+1, 50)", day, id, k, x);
    return J({ ok: true });
  }
  async admin(p, m, u, req) {
    const w = await this.who(req);
    if (!w) return J({ ok: false, err: "login" }, 401);
    if (p === "/api/admin/me") return J({ ok: true, name: w.name, admin: this.isAdmin(w.sub), claimable: !this.kget("adminClaimed") });
    if (p === "/api/admin/claim" && m === "POST") {
      // एकदाच वापरता येणारा कोड (फक्त अजित यांना thread मध्ये दिला); hash इथे, कोड नाही
      if (this.kget("adminClaimed")) return J({ ok: false, err: "used" }, 403);
      if (!(await this.ipOk(req, "claim", 10))) return J({ ok: false, err: "limit" }, 429);
      const b = await req.json();
      if ((await sha(String(b.code || "").trim().toUpperCase())) !== ADMIN_CLAIM) return J({ ok: false, err: "code" }, 403);
      this.addAdmin(w.sub); this.kset("adminClaimed", String(Date.now()));
      return J({ ok: true });
    }
    if (!this.isAdmin(w.sub)) return J({ ok: false, err: "forbidden" }, 403);
    const one = (q, ...a) => this.sql.exec(q, ...a).toArray()[0] || {}, all = (q, ...a) => this.sql.exec(q, ...a).toArray();
    const day = istDate(), d7 = istDate(Date.now() - 6 * 864e5), d30 = istDate(Date.now() - 29 * 864e5);
    if (p === "/api/admin/stats") {
      return J({
        ok: true, today: day,
        dev: { total: one("SELECT COUNT(*) AS n FROM dev").n, newToday: one("SELECT COUNT(*) AS n FROM dev WHERE first=?", day).n, new7: one("SELECT COUNT(*) AS n FROM dev WHERE first>=?", d7).n,
          a1: one("SELECT COUNT(*) AS n FROM act WHERE day=?", day).n, a7: one("SELECT COUNT(DISTINCT id) AS n FROM act WHERE day>=?", d7).n, a30: one("SELECT COUNT(DISTINCT id) AS n FROM act WHERE day>=?", d30).n,
          ret: one("SELECT COUNT(*) AS n FROM dev WHERE days>=3").n },
        daily: all("SELECT day, COUNT(*) AS n FROM act WHERE day>=? GROUP BY day ORDER BY day", d30),
        newDaily: all("SELECT first AS day, COUNT(*) AS n FROM dev WHERE first>=? GROUP BY first ORDER BY first", d30),
        dists: all("SELECT dist, COUNT(*) AS n, SUM(CASE WHEN last>=? THEN 1 ELSE 0 END) AS a7, SUM(CASE WHEN last=? THEN 1 ELSE 0 END) AS a1 FROM dev GROUP BY dist ORDER BY n DESC", d7, day),
        goals: all("SELECT goal, COUNT(*) AS n FROM dev WHERE goal<>'' AND last>=? GROUP BY goal ORDER BY n DESC", d30),
        testsToday: all("SELECT x, COUNT(*) AS s, SUM(n) AS t FROM ev WHERE k='t' AND day=? GROUP BY x ORDER BY s DESC", day),
        testTakers: { today: one("SELECT COUNT(DISTINCT id) AS n, SUM(n) AS t FROM ev WHERE k='t' AND day=?", day), d7: one("SELECT COUNT(DISTINCT id) AS n, SUM(n) AS t FROM ev WHERE k='t' AND day>=?", d7) },
        tests7: all("SELECT x, COUNT(DISTINCT id) AS s, SUM(n) AS t FROM ev WHERE k='t' AND day>=? GROUP BY x ORDER BY s DESC", d7),
        testDaily: all("SELECT day, COUNT(DISTINCT id) AS s, SUM(n) AS t FROM ev WHERE k='t' AND day>=? GROUP BY day ORDER BY day", istDate(Date.now() - 13 * 864e5)),
        secs7: all("SELECT x, COUNT(DISTINCT id) AS s FROM ev WHERE k='s' AND day>=? GROUP BY x ORDER BY s DESC LIMIT 30", d7),
        google: one("SELECT COUNT(*) AS n, SUM(CASE WHEN seen>=? THEN 1 ELSE 0 END) AS a7 FROM users", Date.now() - 7 * 864e5),
        push: one("SELECT COUNT(*) AS n FROM subs").n,
        lb: one("SELECT COUNT(*) AS n FROM lb WHERE wk=?", weekOf()).n,
        ai: one("SELECT n FROM aiuse WHERE day=? AND id='*'", day).n || 0,
        repOpen: one("SELECT COUNT(*) AS n FROM rep WHERE st='open'").n,
        lastCron: JSON.parse(this.kget("lastCron") || "null"), auto: this.kget("autoExpire") !== "0"
      });
    }
    if (p === "/api/admin/reports") {
      const st = u.searchParams.get("st") || "open";
      const rows = st === "all" ? all("SELECT * FROM rep ORDER BY last DESC LIMIT 300") : all("SELECT * FROM rep WHERE st=? ORDER BY n DESC, last DESC LIMIT 300", st);
      return J({ ok: true, rows: rows.map((r) => ({ ...r, o: JSON.parse(r.o), why: JSON.parse(r.why), notes: JSON.parse(r.notes) })) });
    }
    if (p === "/api/admin/report" && m === "POST") {
      const b = await req.json(), qh = String(b.qh || "");
      if (b.st === "del") this.sql.exec("DELETE FROM rep WHERE qh=?", qh);
      else if (["open", "fixed", "ignored"].includes(b.st)) this.sql.exec("UPDATE rep SET st=? WHERE qh=?", b.st, qh);
      return J({ ok: true });
    }
    if (p === "/api/admin/jobs") {
      const pj = await this.asset(u.origin, "/data/portal.json");
      return J({ ok: true, today: day, verified_on: pj.verified_on, jobs: (pj.jobs || []).map((j) => ({ ...j, key: jobKey(j) })), calendar: pj.calendar || [], industry: (pj.industry || []).map((x) => ({ name: x.name, last: x.last, url: x.url })),
        jobv: JSON.parse(this.kget("jobv") || "{}"), links: JSON.parse(this.kget("links") || "{}"), auto: this.kget("autoExpire") !== "0" });
    }
    if (p === "/api/admin/jobv" && m === "POST") {
      const b = await req.json(), v = JSON.parse(this.kget("jobv") || "{}"), k = String(b.k || "").slice(0, 600);
      if (!k) return J({ ok: false }, 400);
      if (b.st === "ok" || b.st === "bad") v[k] = { st: b.st, note: clip(b.note, 300), ts: Date.now() }; else delete v[k];
      this.kset("jobv", JSON.stringify(v)); return J({ ok: true, jobv: v });
    }
    if (p === "/api/admin/linkcheck" && m === "POST") {
      const pj = await this.asset(u.origin, "/data/portal.json"), urls = [];
      for (const j of pj.jobs || []) for (const f of ["official", "notice", "apply"]) if (/^https?:\/\//.test(j[f] || "") && !urls.includes(j[f])) urls.push(j[f]);
      const res = JSON.parse(this.kget("links") || "{}");
      await Promise.all(urls.slice(0, 40).map(async (x) => {
        try {
          const r = await fetch(x, { method: "GET", redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (compatible; shivdisha-linkcheck)" }, signal: AbortSignal.timeout(9000) });
          res[x] = { s: r.status, t: Date.now() }; try { r.body && r.body.cancel(); } catch (e) {}
        } catch (e) { res[x] = { s: 0, e: String(e && e.name || "err").slice(0, 40), t: Date.now() }; }
      }));
      this.kset("links", JSON.stringify(Object.fromEntries(Object.entries(res).filter(([, v]) => v.t > Date.now() - 30 * 864e5))));
      return J({ ok: true, links: res, checked: Math.min(40, urls.length) });
    }
    if (p === "/api/admin/cfg" && m === "POST") {
      const b = await req.json(); if (typeof b.auto === "boolean") this.kset("autoExpire", b.auto ? "1" : "0");
      return J({ ok: true, auto: this.kget("autoExpire") !== "0" });
    }
    return J({ ok: false }, 404);
  }
  async lbId(sub) { return (await sha("lb|" + sub)).replace(/[^a-z0-9]/g, "").slice(0, 20); }

  async fetch(req) {
    const u = new URL(req.url), p = u.pathname, m = req.method;
    try {
      if (p.startsWith("/api/lq/")) return await this.lq(p, m, u, req);
      if (p === "/api/auth" && m === "POST") {
        const b = await req.json(); let pl;
        try { pl = await this.verifyGoogle(b.credential); } catch (e) { return J({ ok: false, err: "login" }, 401); }
        const name = String(pl.name || pl.given_name || "विद्यार्थी").replace(/[<>&"'`\u0000-\u001f]/g, "").slice(0, 60);
        const pic = /^https:\/\/[a-z0-9.-]+\.googleusercontent\.com\//.test(pl.picture || "") ? String(pl.picture).slice(0, 400) : "";
        const now = Date.now();
        this.sql.exec("INSERT INTO users (sub, name, pic, data, dts, created, seen) VALUES (?, ?, ?, NULL, 0, ?, ?) ON CONFLICT(sub) DO UPDATE SET name=excluded.name, pic=excluded.pic, seen=excluded.seen", pl.sub, name, pic, now, now);
        const tok = b64u(crypto.getRandomValues(new Uint8Array(32)));
        this.sql.exec("INSERT INTO sess (tok, sub, exp) VALUES (?, ?, ?)", await sha(tok), pl.sub, now + 180 * 864e5);
        this.sql.exec("DELETE FROM sess WHERE exp<?", now);
        const row = this.sql.exec("SELECT dts FROM users WHERE sub=?", pl.sub).toArray()[0];
        // Admin: Worker secret ADMIN_EMAIL (स्वल्पविरामाने अनेक) शी जुळल्यास फक्त sub admins यादीत; ईमेल साठवला जात नाही
        const ae = String(this.env.ADMIN_EMAIL || "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
        if (ae.length && pl.email_verified && ae.includes(String(pl.email || "").toLowerCase())) this.addAdmin(pl.sub);
        return J({ ok: true, token: tok, name, pic, lbid: await this.lbId(pl.sub), dts: row.dts || 0, admin: this.isAdmin(pl.sub) || undefined });
      }
      if (p === "/api/me") {
        const w = await this.who(req); if (!w) return J({ ok: false }, 401);
        if (m === "POST") {
          const txt = await req.text();
          if (txt.length > 900000) return J({ ok: false, err: "big" }, 413);
          const b = JSON.parse(txt); if (!b.data || typeof b.data !== "object") return J({ ok: false }, 400);
          const now = Date.now();
          this.sql.exec("UPDATE users SET data=?, dts=?, seen=? WHERE sub=?", JSON.stringify(b.data), now, now, w.sub);
          return J({ ok: true, dts: now });
        }
        const r = this.sql.exec("SELECT data, dts FROM users WHERE sub=?", w.sub).toArray()[0];
        return J({ ok: true, name: w.name, pic: w.pic, lbid: await this.lbId(w.sub), dts: r.dts || 0, data: r.data ? JSON.parse(r.data) : null });
      }
      if (p === "/api/logout" && m === "POST") {
        const t = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
        if (t) this.sql.exec("DELETE FROM sess WHERE tok=?", await sha(t));
        return J({ ok: true });
      }
      if (p === "/api/me/delete" && m === "POST") {
        const w = await this.who(req); if (!w) return J({ ok: false }, 401);
        this.sql.exec("DELETE FROM sess WHERE sub=?", w.sub); this.sql.exec("DELETE FROM users WHERE sub=?", w.sub);
        return J({ ok: true });
      }
      if (p === "/api/popular") { // मागील ७ दिवसांत सर्वाधिक विद्यार्थ्यांनी उघडलेले विभाग (फक्त विभाग व संख्या; होमपेजवरील टाइल्सचा क्रम)
        // Ajit: क्रम दिवसातून एकदाच, सकाळी ७ वाजता (IST) बदलतो
        const per = istDate(Date.now() - 7 * 3600e3), c = JSON.parse(this.kget("popular") || "null");
        if (c && c.per === per) return J(c.d);
        const from = istDate(Date.now() - 7 * 3600e3 - 6 * 864e5);
        let secs = []; try { secs = this.sql.exec("SELECT x, COUNT(DISTINCT id) AS s FROM ev WHERE k='s' AND day>=? GROUP BY x ORDER BY s DESC LIMIT 80", from).toArray(); } catch (e) {}
        const d = { from, secs }; this.kset("popular", JSON.stringify({ per, d })); return J(d);
      }
      if (p === "/api/ping" || p === "/api/ev" || p === "/api/rep") return m === "POST" ? await this.track(p, req) : J({ ok: false }, 405);
      if (p.startsWith("/api/admin/")) return await this.admin(p, m, u, req);
      if (p === "/hidden") return J(this.hidden());
      if (p === "/api/vapid") return J({ key: (await this.vapid()).pub });
      if (p === "/api/sub" && m === "POST") {
        const b = await req.json(); const s = b.sub || {};
        if (!s.endpoint || !/^https:\/\//.test(s.endpoint) || !s.keys || JSON.stringify(s).length > 2000) return J({ ok: false }, 400);
        const edu = Math.min(3, Math.max(1, +b.edu || 1)), dist = String(b.dist || "").slice(0, 40);
        const old = this.sql.exec("SELECT topics FROM subs WHERE ep=?", s.endpoint).toArray()[0];
        const topics = b.topics != null ? String(b.topics).replace(/[^jd]/g, "").slice(0, 2) || "j" : (old && old.topics) || "j";
        this.sql.exec("INSERT OR REPLACE INTO subs (ep, sub, edu, dist, ts, pending, topics) VALUES (?, ?, ?, ?, ?, NULL, ?)", s.endpoint, JSON.stringify(s), edu, dist, Date.now(), topics);
        return J({ ok: true });
      }
      if (p === "/api/unsub" && m === "POST") { const b = await req.json(); this.sql.exec("DELETE FROM subs WHERE ep=?", String(b.endpoint || "")); return J({ ok: true }); }
      if (p === "/api/pending") {
        const ep = u.searchParams.get("ep") || ""; const r = this.sql.exec("SELECT pending FROM subs WHERE ep=?", ep).toArray()[0];
        if (r && r.pending) { this.sql.exec("UPDATE subs SET pending=NULL WHERE ep=?", ep); return J(JSON.parse(r.pending)); }
        return J({ title: "शिवदिशा", body: "नवीन भरतीची माहिती आली आहे.", url: "/#majhyanokrya" });
      }
      if (p === "/api/lb" && m === "POST") {
        const b = await req.json(), wk = weekOf();
        const id = String(b.id || ""), nick = String(b.nick || "").replace(/[<>&"'`\u0000-\u001f]/g, "").trim().slice(0, 20), dist = +b.dist, r = Math.floor(+b.r), n = Math.floor(+b.n);
        if (!/^[a-z0-9]{12,40}$/.test(id) || nick.length < 2 || !(dist >= 0 && dist < 40) || !(n > 0 && n <= 3000 && r >= 0 && r <= n) || +b.wk !== wk) return J({ ok: false }, 400);
        const old = this.sql.exec("SELECT r, n FROM lb WHERE wk=? AND id=?", wk, id).toArray()[0];
        if (old && n < old.n) return J({ ok: true });
        this.sql.exec("INSERT OR REPLACE INTO lb (wk, id, nick, dist, r, n, ts) VALUES (?, ?, ?, ?, ?, ?, ?)", wk, id, nick, dist, r, n, Date.now());
        return J({ ok: true });
      }
      if (p === "/api/lb") {
        const wk = +u.searchParams.get("wk") || weekOf();
        const top = this.sql.exec("SELECT id, nick, dist, r, n FROM lb WHERE wk=? ORDER BY r DESC, n ASC, ts ASC LIMIT 300", wk).toArray();
        const dists = this.sql.exec("SELECT dist, COUNT(*) AS players, SUM(r) AS r, SUM(n) AS n FROM lb WHERE wk=? GROUP BY dist ORDER BY r DESC", wk).toArray();
        // इतरांचे id दाखवायचे नाहीत: फक्त स्वतःचा क्रमांक शोधण्यासाठी hash
        const me = u.searchParams.get("me") || "";
        return J({ wk, now: weekOf(), top: top.map((x, i) => ({ rank: i + 1, nick: x.nick, dist: x.dist, r: x.r, n: x.n, me: x.id === me || undefined })), dists });
      }
      if (p === "/api/users") return J({ n: this.sql.exec("SELECT COUNT(*) AS n FROM users").toArray()[0].n });
      if (p === "/aiq" && m === "POST") { // फक्त Worker आतूनच (बाहेरून /aiq assets कडे जाते)
        const b = await req.json(), w = await this.who(req), day = istDate();
        const id = w ? "u:" + w.sub : "ip:" + (await sha("ip|" + (b.ip || ""))).slice(0, 24);
        const lim = w ? AI_USER_LOGGED : AI_USER_ANON, cap = +this.env.AI_DAILY_CAP || AI_DAILY_CAP;
        if (b.undo) { this.sql.exec("UPDATE aiuse SET n=MAX(0,n-1) WHERE day=? AND id IN (?, '*')", day, id); return J({ ok: true }); }
        const used = (this.sql.exec("SELECT n FROM aiuse WHERE day=? AND id=?", day, id).toArray()[0] || {}).n || 0;
        const all = (this.sql.exec("SELECT n FROM aiuse WHERE day=? AND id='*'", day).toArray()[0] || {}).n || 0;
        if (used >= lim) return J({ ok: false, why: "user", lim, login: !w });
        if (all >= cap) return J({ ok: false, why: "all" });
        this.sql.exec("INSERT INTO aiuse (day, id, n) VALUES (?, ?, 1), (?, '*', 1) ON CONFLICT(day, id) DO UPDATE SET n=n+1", day, id, day);
        this.sql.exec("DELETE FROM aiuse WHERE day<?", istDate(Date.now() - 3 * 864e5));
        return J({ ok: true, left: lim - used - 1, login: !w });
      }
      if (p === "/cron") return J(await this.cron(req.headers.get("x-origin") || "https://shivdisha.in"));
      return J({ ok: false }, 404);
    } catch (e) { return J({ ok: false, err: String(e && e.message || e) }, 500); }
  }

  async asset(origin, path) {
    const r = await this.env.ASSETS.fetch(new Request(origin + path));
    if (!r.ok) throw new Error(path + " " + r.status);
    return r.json();
  }

  async cron(origin) {
    const out = {};
    // --- नवीन भरती सूचना ---
    try {
      const p = await this.asset(origin, "/data/portal.json"), today = istDate();
      const bad = new Set(this.hidden().bad);
      const jobs = (p.jobs || []).filter((j) => (!j.last || j.last >= today) && !bad.has(jobKey(j)));
      const seen = JSON.parse(this.kget("seenJobs") || "null");
      const keys = jobs.map(jobKey);
      if (seen) {
        const fresh = jobs.filter((j) => !seen.includes(jobKey(j)));
        out.newJobs = fresh.length; let sent = 0;
        if (fresh.length) {
          for (const s of this.sql.exec("SELECT ep, edu, dist FROM subs WHERE topics IS NULL OR topics LIKE '%j%'").toArray()) {
            const mine = fresh.filter((j) => (LV[j.level] || 1) <= s.edu && (!s.dist || /अखिल भारत|महाराष्ट्र|राज्य/.test(j.region || "") || (j.region || "").includes(s.dist)));
            if (!mine.length) continue;
            const msg = { title: mine.length === 1 ? "नवीन भरती: " + mine[0].org : `तुमच्यासाठी ${mine.length} नवीन भरती`, body: mine.slice(0, 3).map((j) => `${j.org}: ${j.post}`.slice(0, 90)).join("\n"), url: "/#majhyanokrya" };
            this.sql.exec("UPDATE subs SET pending=? WHERE ep=?", JSON.stringify(msg), s.ep);
            try { await this.push(s.ep); sent++; } catch (e) {}
          }
        }
        out.pushed = sent;
      }
      this.kset("seenJobs", JSON.stringify([...new Set([...(seen || []), ...keys])].slice(-500)));
    } catch (e) { out.jobsErr = String(e.message || e); }
    // --- रोज सकाळी: आजच्या चालू घडामोडी व चाचणीची सूचना (topics मध्ये d) ---
    try {
      const today = istDate();
      if (this.kget("dailyPush") !== today) {
        const g = await this.asset(origin, "/data/dainik_recent.json");
        if (g.asOf === today) {
          const all = (g.categories || []).flatMap((c) => c.items || []).filter((x) => x[2]), top = all.map((x) => x[2]).sort().pop();
          const n = all.filter((x) => x[2] === top).length; let sent = 0;
          const msg = JSON.stringify({ title: "आजच्या चालू घडामोडी", body: `${n} नवीन घडामोडी वाचा आणि आजची सराव चाचणी सोडवा.`, url: "/#dainik", tag: "shivdisha-daily" });
          for (const s of this.sql.exec("SELECT ep FROM subs WHERE topics LIKE '%d%' AND pending IS NULL").toArray()) {
            this.sql.exec("UPDATE subs SET pending=? WHERE ep=?", msg, s.ep);
            try { await this.push(s.ep); sent++; } catch (e) {}
          }
          this.kset("dailyPush", today); out.dailyPushed = sent;
        }
      }
    } catch (e) { out.dailyErr = String(e.message || e); }
    // --- Telegram ---
    try {
      if (this.env.TG_TOKEN && this.env.TG_CHAT) {
        const s = await this.asset(origin, "/data/sandesh.json");
        const last = this.kget("tgLast") || "";
        if (s.date && s.date > last) {
          const api = (m, body) => fetch(`https://api.telegram.org/bot${this.env.TG_TOKEN}/${m}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: this.env.TG_CHAT, ...body }) }).then((r) => r.json());
          const r1 = await api("sendMessage", { text: s.tg_text, parse_mode: "HTML", link_preview_options: { is_disabled: true } });
          if (!r1.ok) throw new Error("telegram: " + (r1.description || "error"));
          for (const q of s.polls || []) await api("sendPoll", { question: q.q, options: q.o.map((t) => ({ text: t })), type: "quiz", correct_option_id: q.a, explanation: q.e || undefined, is_anonymous: true });
          this.kset("tgLast", s.date); out.telegram = s.date;
        }
      } else out.telegram = "not configured";
    } catch (e) { out.tgErr = String(e.message || e); }
    // Admin Dashboard: जुन्या अनामिक नोंदी आपोआप हटवणे (वापर 120 दिवस, IP मर्यादा 3 दिवस)
    try { const old = istDate(Date.now() - 120 * 864e5); this.sql.exec("DELETE FROM act WHERE day<?", old); this.sql.exec("DELETE FROM ev WHERE day<?", old); this.sql.exec("DELETE FROM ipd WHERE day<?", istDate(Date.now() - 3 * 864e5)); } catch (e) {}
    this.kset("lastCron", JSON.stringify({ at: new Date().toISOString(), ...out }));
    return out;
  }
}

/* ---------- शिवमित्र: Workers AI ---------- */
const AI_USER_ANON = 5, AI_USER_LOGGED = 15, AI_DAILY_CAP = 120; // मोफत 10,000 neurons/दिवस मध्ये बसेल इतके
const AI_MODELS = ["@cf/google/gemma-4-26b-a4b-it", "@cf/meta/llama-4-scout-17b-16e-instruct", "@cf/meta/llama-3.3-70b-instruct-fp8-fast"];
const AI_BASE = `तुम्ही "शिवमित्र" आहात: शिवदिशा (shivdisha.in) या महाराष्ट्रातील स्पर्धा परीक्षा देणाऱ्या विद्यार्थ्यांसाठीच्या मोफत पोर्टलवरील अभ्यास सहाय्यक.
नियम:
- नेहमी सोप्या, शुद्ध मराठीत (देवनागरी लिपीत) उत्तर द्या, प्रश्न इंग्रजीत असला तरीही. विद्यार्थ्याला "तुम्ही" असे संबोधा.
- माहितीची खात्री नसेल तर अंदाज करू नका; "याबाबत खात्रीशीर माहिती नाही; अधिकृत स्रोत तपासा" असे स्पष्ट लिहा.
- राजकीय मत, पक्ष किंवा नेत्यांविषयी मत देऊ नका. अभ्यास, परीक्षा, करिअर याशिवायचे प्रश्न नम्रपणे टाळून अभ्यासाचा प्रश्न विचारायला सांगा.
- Markdown चिन्हे (*, #, **) वापरू नका. यादी हवी असल्यास 1. 2. 3. असे क्रमांक वापरा.
- जिल्ह्यांची नवीन नावे वापरा: अहिल्यानगर, धाराशिव, छत्रपती संभाजीनगर.`;
const AI_MODE = {
  q: "विद्यार्थ्याच्या प्रश्नाचे परीक्षाभिमुख उत्तर द्या. खाली पोर्टलमधील संदर्भ मुद्दे दिले असतील तर तेच आधी वापरा; त्यांच्याशी विसंगत माहिती देऊ नका. उत्तर 80 ते 180 शब्दांत. शेवटी \"लक्षात ठेवा:\" या ओळीखाली परीक्षेसाठी 1-2 छोटे वन-लायनर द्या.",
  math: "हे गणित टप्प्याटप्प्याने सोडवा: आधी \"दिलेली माहिती\", मग \"सूत्र\", मग प्रत्येक पायरी स्वतंत्र ओळीत (पायरी 1, पायरी 2 ...), आणि शेवटी \"उत्तर:\" ही ओळ. प्रत्येक आकडेमोड पुन्हा तपासा. स्पर्धा परीक्षेसाठी उपयोगी शॉर्टकट युक्ती असल्यास शेवटी \"युक्ती:\" या ओळीत द्या.",
  career: "विद्यार्थ्याची माहिती आणि पोर्टलने काढलेले त्याच्यासाठी पात्र पर्याय खाली दिले आहेत. वैयक्तिक करिअर सल्ला द्या: 1. त्याच्यासाठी सर्वांत योग्य 2-3 मार्ग आणि का; 2. पुढील 6 महिन्यांची महिनानिहाय कृती योजना; 3. एक महत्त्वाची सावधगिरी. 150 ते 250 शब्द. वयोमर्यादा किंवा तारखा स्वतः ठरवू नका; अर्जापूर्वी अधिकृत जाहिरात पाहायला सांगा.",
  wrong: "विद्यार्थ्याने हा बहुपर्यायी प्रश्न चुकवला. दिलेले बरोबर उत्तरच अंतिम माना. ते उत्तर का बरोबर आहे ते सोप्या भाषेत समजावा, इतर पर्याय का चुकीचे ते थोडक्यात सांगा, आणि लक्षात ठेवण्यासाठी एक सोपी युक्ती द्या. 80 ते 150 शब्द."
};
const clip = (x, n) => String(x == null ? "" : x).replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").slice(0, n);
const aiText = (r) => {
  if (!r) return "";
  if (typeof r === "string") return r;
  if (typeof r.response === "string") return r.response;
  if (r.response && typeof r.response === "object") return JSON.stringify(r.response);
  const c = r.choices && r.choices[0]; if (c) return (c.message && c.message.content) || c.text || "";
  if (r.result) return aiText(r.result);
  return "";
};
async function shivmitra(req, env, ctx) {
  if (req.method === "GET") return J({ on: !!env.AI });
  if (!env.AI) return J({ ok: false, why: "off" }, 503);
  let b; try { b = await req.json(); } catch (e) { return J({ ok: false }, 400); }
  const mode = AI_MODE[b.mode] ? b.mode : null; if (!mode) return J({ ok: false }, 400);
  const q = clip(b.q, mode === "career" ? 1500 : 700).trim(); if (q.length < 2) return J({ ok: false }, 400);
  const ctxs = (Array.isArray(b.ctx) ? b.ctx : []).slice(0, 8).map((x) => clip(x, 500)).filter(Boolean);
  const hub = env.HUB.get(env.HUB.idFromName("main"));
  const ip = req.headers.get("cf-connecting-ip") || "";
  const qh = { "content-type": "application/json", authorization: req.headers.get("authorization") || "" };
  const qr = await (await hub.fetch(new Request("https://shivdisha.in/aiq", { method: "POST", headers: qh, body: JSON.stringify({ ip }) }))).json();
  if (!qr.ok) return J({ ok: false, why: qr.why, lim: qr.lim, login: qr.login }, 429);
  let user = mode === "q" ? `${ctxs.length ? "पोर्टलमधील संदर्भ:\n" + ctxs.map((x, i) => `${i + 1}. ${x}`).join("\n") + "\n\n" : ""}विद्यार्थ्याचा प्रश्न: ${q}`
    : mode === "math" ? `गणित: ${q}` : mode === "career" ? q : q;
  const messages = [{ role: "system", content: AI_BASE + "\n\n" + AI_MODE[mode] }, { role: "user", content: user }];
  let text = "", used = "";
  for (const model of (env.AI_MODEL ? [env.AI_MODEL, ...AI_MODELS] : AI_MODELS)) {
    try { text = aiText(await env.AI.run(model, { messages, max_tokens: mode === "career" ? 1100 : 800, temperature: mode === "math" ? 0.1 : 0.3 })).trim(); used = model; if (text) break; } catch (e) { text = ""; }
  }
  text = text.replace(/<think>[\s\S]*?<\/think>/g, "").replace(/\*\*|__|^#+\s*/gm, "").replace(/^\s*[*-]\s+/gm, "• ").trim();
  if (!text) { ctx.waitUntil(hub.fetch(new Request("https://shivdisha.in/aiq", { method: "POST", headers: qh, body: JSON.stringify({ ip, undo: 1 }) }))); return J({ ok: false, why: "fail" }, 502); }
  return J({ ok: true, text, left: qr.left, login: qr.login, m: used.split("/").pop() });
}

// भरती माहिती: Admin ने "चुकीची" ठरवलेल्या आणि (स्वयंचलित व्यवस्थापन सुरू असल्यास) अंतिम तारीख उलटलेल्या जाहिराती विद्यार्थ्यांना दिसत नाहीत
async function portalJson(req, env) {
  const raw = () => env.ASSETS.fetch(new Request(req.url));
  try {
    const r = await raw(); if (!r.ok) return r;
    const p = await r.json(), h = await (await env.HUB.get(env.HUB.idFromName("main")).fetch(new Request("https://shivdisha.in/hidden"))).json();
    const bad = new Set(h.bad || []), today = istDate();
    p.jobs = (p.jobs || []).filter((j) => !bad.has(jobKey(j)) && !(h.auto && j.last && j.last < today));
    if (h.auto && Array.isArray(p.industry)) p.industry = p.industry.filter((x) => !x.last || x.last >= today);
    return new Response(JSON.stringify(p), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-cache" } });
  } catch (e) { return raw(); }
}

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (u.pathname === "/api/ai") return shivmitra(req, env, ctx);
    if (u.pathname === "/data/portal.json") return portalJson(req, env);
    if (u.pathname.startsWith("/api/")) {
      if (u.pathname === "/api/status") { const st = env.HUB.get(env.HUB.idFromName("main")); const r = await st.fetch(new Request(u.origin + "/api/lb")); const lb = await r.json(); const us = await (await st.fetch(new Request(u.origin + "/api/users"))).json(); return J({ ok: true, telegram: !!(env.TG_TOKEN && env.TG_CHAT), ai: !!env.AI, players: lb.top.length, google_users: us.n }); }
      return env.HUB.get(env.HUB.idFromName("main")).fetch(req);
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(ev, env, ctx) {
    const hub = env.HUB.get(env.HUB.idFromName("main"));
    ctx.waitUntil(hub.fetch(new Request("https://shivdisha.in/cron", { headers: { "x-origin": "https://shivdisha.in" } })));
  }
};
