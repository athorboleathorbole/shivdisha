import {student} from "./student-api.js";
// शिवदिशा: Cloudflare Worker (फक्त /api/* आणि रोजचा cron). बाकी सर्व पाने static assets मधून थेट येतात.
// 1) नवीन भरतीची सूचना (web push, payload शिवाय; SW नंतर /api/pending वरून मजकूर घेतो)
// 2) साप्ताहिक लीडरबोर्ड (टोपणनाव + जिल्हा फक्त)
// 3) Telegram चॅनेलवर रोजच्या घडामोडी + ५ प्रश्न (secrets: TG_TOKEN, TG_CHAT; नसल्यास काही करत नाही)
// सर्व माहिती एकाच SQLite Durable Object (Hub) मध्ये. VAPID key पहिल्यांदा इथेच तयार होते व बाहेर जात नाही.
import { DurableObject } from "cloudflare:workers";

const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const LV = { "10th": 1, "12th": 2, graduate: 3 };
const istDate = (t = Date.now()) => new Date(t + 5.5 * 3600e3).toISOString().slice(0, 10);
const weekOf = (t = Date.now()) => { const d = Math.floor((t + 5.5 * 3600e3) / 864e5); return Math.floor((d + 3) / 7); }; // सोमवार ते रविवार (IST)
const jobKey = (j) => [j.org, j.post, j.last || j.lastText || ""].join("|");

export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS study_copies(uid TEXT PRIMARY KEY,version TEXT,updated INTEGER,body TEXT);
      CREATE TABLE IF NOT EXISTS student_sessions(id TEXT PRIMARY KEY, uid TEXT,email TEXT, expires INTEGER);
      CREATE TABLE IF NOT EXISTS study_activity(day TEXT,uid TEXT,exam TEXT,district TEXT,total INTEGER,PRIMARY KEY(day,uid,exam));
      CREATE TABLE IF NOT EXISTS study_reports(id INTEGER PRIMARY KEY,note TEXT,done INTEGER DEFAULT 0);
      CREATE TABLE IF NOT EXISTS study_rooms(code TEXT PRIMARY KEY,state TEXT,expires INTEGER);
      CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS subs (ep TEXT PRIMARY KEY, sub TEXT, edu INTEGER, dist TEXT, ts INTEGER, pending TEXT);
      CREATE TABLE IF NOT EXISTS lb (wk INTEGER, id TEXT, nick TEXT, dist INTEGER, r INTEGER, n INTEGER, ts INTEGER, PRIMARY KEY (wk, id));`);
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

  async fetch(req) {
    const u = new URL(req.url), p = u.pathname, m = req.method;
    try {
      if (p.startsWith("/api/student/")) return await student(req,this.env,this.sql);
      if (p === "/api/vapid") return J({ key: (await this.vapid()).pub });
      if (p === "/api/sub" && m === "POST") {
        const b = await req.json(); const s = b.sub || {};
        if (!s.endpoint || !/^https:\/\//.test(s.endpoint) || !s.keys || JSON.stringify(s).length > 2000) return J({ ok: false }, 400);
        const edu = Math.min(3, Math.max(1, +b.edu || 1)), dist = String(b.dist || "").slice(0, 40);
        this.sql.exec("INSERT OR REPLACE INTO subs (ep, sub, edu, dist, ts, pending) VALUES (?, ?, ?, ?, ?, NULL)", s.endpoint, JSON.stringify(s), edu, dist, Date.now());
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
      const jobs = (p.jobs || []).filter((j) => !j.last || j.last >= today);
      const seen = JSON.parse(this.kget("seenJobs") || "null");
      const keys = jobs.map(jobKey);
      if (seen) {
        const fresh = jobs.filter((j) => !seen.includes(jobKey(j)));
        out.newJobs = fresh.length; let sent = 0;
        if (fresh.length) {
          for (const s of this.sql.exec("SELECT ep, edu, dist FROM subs").toArray()) {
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
    this.kset("lastCron", JSON.stringify({ at: new Date().toISOString(), ...out }));
    return out;
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith("/api/")) {
      if (u.pathname === "/api/status") { const st = env.HUB.get(env.HUB.idFromName("main")); const r = await st.fetch(new Request(u.origin + "/api/lb")); const lb = await r.json(); return J({ ok: true, telegram: !!(env.TG_TOKEN && env.TG_CHAT), players: lb.top.length }); }
      return env.HUB.get(env.HUB.idFromName("main")).fetch(req);
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(ev, env, ctx) {
    const hub = env.HUB.get(env.HUB.idFromName("main"));
    ctx.waitUntil(hub.fetch(new Request("https://shivdisha.in/cron", { headers: { "x-origin": "https://shivdisha.in" } })));
  }
};
