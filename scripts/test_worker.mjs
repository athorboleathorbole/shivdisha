// worker.js ची स्थानिक चाचणी (npm पॅकेज लागत नाही): node scripts/test_worker.mjs
// Durable Objects ची साधी नक्कल node:sqlite वर; खऱ्या Cloudflare वरील गती मोजत नाही, फक्त वर्तन व कोणत्या object वर किती calls जातात ते तपासते.
import { DatabaseSync } from "node:sqlite";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import assert from "node:assert/strict";

const root = new URL("..", import.meta.url).pathname, dir = mkdtempSync(join(tmpdir(), "sd-"));
globalThis.DurableObject = class { constructor(ctx, env) { this.ctx = ctx; this.env = env; } };
writeFileSync(join(dir, "worker.mjs"), readFileSync(join(root, "worker.js"), "utf8").replace(/^import \{ DurableObject \}.*$/m, "const { DurableObject } = globalThis;"));
const W = await import(join(dir, "worker.mjs"));

const calls = {}; let hubDown = false;
const cacheStore = new Map();
globalThis.caches = { open: async () => ({ match: async (k) => cacheStore.get(k)?.clone(), put: async (k, r) => void cacheStore.set(k, r) }) };
function ns(kind, Cls, env) {
  const live = new Map();
  const make = (name) => {
    let db = new DatabaseSync(":memory:"); const kv = new Map(); const st = { alarm: null };
    const sql = { exec(q, ...a) { if (!a.length && /;\s*\S/.test(q)) { db.exec(q); return { toArray: () => [] }; } const rows = db.prepare(q).all(...a).map((r) => ({ ...r })); return { toArray: () => rows }; } };
    const storage = { sql, get: async (k) => structuredClone(kv.get(k)), put: async (k, v) => void kv.set(k, structuredClone(v)), setAlarm: async (t) => { st.alarm = t; }, deleteAlarm: async () => { st.alarm = null; },
      deleteAll: async () => { kv.clear(); db = new DatabaseSync(":memory:"); }, transactionSync: (f) => { db.exec("BEGIN"); try { const r = f(); db.exec("COMMIT"); return r; } catch (e) { db.exec("ROLLBACK"); throw e; } } };
    const e = { st, storage, ready: Promise.resolve() };
    e.ctx = { storage, blockConcurrencyWhile: (f) => (e.ready = f()) };
    e.boot = () => { e.obj = new Cls(e.ctx, env); }; e.boot(); return e;
  };
  const at = (name) => { if (!live.has(name)) live.set(name, make(name)); return live.get(name); };
  return { live, idFromName: (n) => n, get: (name) => new Proxy({}, { get: (_, m) => async (...a) => {
    calls[kind] = (calls[kind] || 0) + 1; if (kind === "HUB" && hubDown) throw new Error("overloaded");
    const e = at(name); await e.ready; const r = await e.obj[m](...a.map((x) => (x instanceof Request ? x : structuredClone(x)))); return r instanceof Response ? r : structuredClone(r); } }) };
}
const portal = { jobs: [{ org: "A", post: "x", last: "2999-01-01" }, { org: "B", post: "y", last: "2999-01-01" }] };
const env = { ASSETS: { fetch: async (r) => new URL(r.url).pathname === "/data/portal.json" ? Response.json(portal) : new Response("asset") } };
for (const [b, c] of [["HUB", "Hub"], ["STUDENT", "Student"], ["ROOM", "Room"], ["TALLY", "Tally"]]) env[b] = ns(b, W[c], env);
W.Hub.prototype.verifyGoogle = async (t) => { if (!t.startsWith("g:")) throw new Error("bad"); return { sub: t.slice(2), name: "नाव " + t.slice(2) }; };
const ctx = { waitUntil: (p) => p };
const call = async (path, { body, tok, ip = "1.1.1.1" } = {}) => {
  const h = { "content-type": "application/json", "cf-connecting-ip": ip }; if (tok) h.authorization = "Bearer " + tok;
  const r = await W.default.fetch(new Request("https://shivdisha.in" + path, { method: body ? "POST" : "GET", headers: h, body: body ? JSON.stringify(body) : undefined }), env, ctx);
  return { s: r.status, j: await r.json().catch(() => null) };
};
const hub = () => env.HUB.live.get("main").obj, rows = (q, ...a) => hub().sql.exec(q, ...a).toArray();
const alarms = async (k) => { for (const e of env[k].live.values()) if (e.st.alarm) { e.st.alarm = null; await e.obj.alarm(); } };
const T = async (n, f) => { await f(); console.log("ok  " + n); };
const sha = async (t) => Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t))).toString("hex");

await T("लॉगिन, प्रगती जतन, दुसरे डिव्हाइस", async () => {
  const a = (await call("/api/auth", { body: { credential: "g:u1" } })).j; assert.ok(a.ok && /^s2-/.test(a.token) && a.token.length <= 80);
  const n = calls.HUB; const sv = await call("/api/me", { tok: a.token, body: { data: { "vd-x": "1" } } }); assert.equal(sv.s, 200);
  assert.equal(calls.HUB, n, "/api/me ने Hub ला हात लावू नये");
  const b = (await call("/api/auth", { body: { credential: "g:u1" } })).j; assert.equal(b.dts, sv.j.dts);
  const g = await call("/api/me", { tok: b.token }); assert.deepEqual(g.j.data, { "vd-x": "1" }); assert.equal(g.j.lbid, a.lbid);
  assert.equal((await call("/api/me", { tok: b.token, body: { data: 5 } })).s, 400);
  await call("/api/logout", { tok: a.token, body: {} }); assert.equal((await call("/api/me", { tok: a.token })).s, 401); assert.equal((await call("/api/me", { tok: b.token })).s, 200);
  assert.equal((await call("/api/admin/me", { tok: b.token })).j.ok, true);
});
await T("खोटा token: 401, काहीही साठवले जात नाही", async () => {
  const k = "0".repeat(24), t = "s2-" + k + "-" + "a".repeat(43); assert.equal((await call("/api/me", { tok: t })).s, 401); assert.equal((await call("/api/me", { tok: t, body: { data: {} } })).s, 401);
  assert.equal(env.STUDENT.live.get(k).obj.ready, false); assert.equal((await call("/api/me")).s, 401);
});
await T("जुना token व जुनी प्रगती सुरक्षित हलते; दोन्ही tokens एकच प्रगती पाहतात", async () => {
  const old = "o".repeat(43); hub().sql.exec("INSERT INTO users (sub,name,pic,data,dts,created,seen) VALUES ('u2','जुना','',?,111,1,1)", JSON.stringify({ "vd-old": "9" }));
  hub().sql.exec("INSERT INTO sess (tok,sub,exp) VALUES (?, 'u2', ?)", await sha(old), Date.now() + 1e9);
  const g = await call("/api/me", { tok: old }); assert.deepEqual(g.j.data, { "vd-old": "9" }); assert.equal(g.j.dts, 111);
  const n = (await call("/api/auth", { body: { credential: "g:u2" } })).j; await call("/api/me", { tok: n.token, body: { data: { "vd-old": "10" } } });
  assert.deepEqual((await call("/api/me", { tok: old })).j.data, { "vd-old": "10" });
  assert.equal(rows("SELECT data FROM users WHERE sub='u2'")[0].data, JSON.stringify({ "vd-old": "9" }));
  await call("/api/me/delete", { tok: old, body: {} }); assert.equal((await call("/api/me", { tok: n.token })).s, 401); assert.equal(rows("SELECT * FROM users WHERE sub='u2'").length, 0);
  const again = (await call("/api/auth", { body: { credential: "g:u2" } })).j; assert.equal((await call("/api/me", { tok: again.token })).j.data, null);
});
await T("शेवटची भेट Hub कडे पोहोचते", async () => { hub().sql.exec("UPDATE users SET seen=1 WHERE sub='u1'"); await alarms("STUDENT"); assert.ok(rows("SELECT seen FROM users WHERE sub='u1'")[0].seen > 1); });
await T("लाइव्ह क्विझ: पूर्ण खेळ, Room पुन्हा सुरू झाल्यावरही", async () => {
  const qs = [0, 1, 2].map((i) => ({ q: "प्र" + i, o: ["क", "ख"], a: 1, e: "" })), now0 = Date.now;
  const c = (await call("/api/lq/new", { body: { nick: "होस्ट", per: 10, qs, title: "t" } })).j; assert.ok(c.ok);
  const n = calls.HUB, p = (await call("/api/lq/join", { body: { c: c.code, nick: "होस्ट" } })).j; assert.equal(p.nick, "होस्ट 2");
  const S = async (x) => (await call(`/api/lq/s?c=${c.code}&p=${x}`)).j; assert.equal((await S(p.pid)).st, "lobby");
  assert.equal((await call("/api/lq/start", { body: { c: c.code, p: p.pid, hk: "x" } })).s, 403); await call("/api/lq/start", { body: { c: c.code, p: c.pid, hk: c.hk } });
  const t = now0(); Date.now = () => t + 5000; const q = await S(p.pid); assert.equal(q.ph, "q"); assert.equal(q.rev, undefined); assert.ok(!JSON.stringify(q.q).includes('"a"'));
  assert.equal((await call("/api/lq/a", { body: { c: c.code, p: p.pid, qi: 0, k: 1 } })).s, 200); assert.equal((await call("/api/lq/a", { body: { c: c.code, p: p.pid, qi: 0, k: 1 } })).s, 409);
  env.ROOM.live.get(c.code).boot(); Date.now = () => t + 60000; const e = await S(p.pid); assert.equal(e.st, "end"); assert.ok(e.players[0].me && e.players[0].sc > 900); assert.equal(calls.HUB, n);
  Date.now = () => t + 13 * 3600e3; await alarms("ROOM"); assert.equal((await S(p.pid)).err, "nf"); Date.now = now0;
  assert.equal((await call("/api/lq/s?c=12&p=x")).s, 400); assert.equal((await call("/api/lq/new", { body: { nick: "x", qs: [] } })).s, 400);
});
await T("leaderboard: स्वतःचा क्रमांक दिसतो, इतरांचे id नाहीत", async () => {
  const wk = (await call("/api/lb")).j.now; cacheStore.clear();
  for (const [id, r] of [["a".repeat(12), 5], ["b".repeat(12), 9]]) assert.equal((await call("/api/lb", { body: { id, nick: "नाव", dist: 1, r, n: 10, wk } })).s, 200);
  const real = Date.now; Date.now = () => real() + 21000; const d = (await call("/api/lb?me=" + "a".repeat(12))).j; Date.now = real;
  assert.deepEqual(d.top.map((x) => [x.rank, x.r, x.me]), [[1, 9, undefined], [2, 5, true]]); assert.ok(!JSON.stringify(d).includes("aaaaaaaaaaaa"));
});
await T("ping/ev एकत्र होऊन Admin आकडेवारीत येतात; Hub बंद असल्यास हरवत नाहीत", async () => {
  const id = "c".repeat(20); await call("/api/ping", { body: { id, d: 3, g: "mpsc" } }); await call("/api/ev", { body: { id, k: "t", x: "police" } }); await call("/api/ev", { body: { id, k: "t", x: "police" } });
  assert.equal((await call("/api/ev", { body: { id, k: "z", x: "police" } })).s, 400); assert.equal(rows("SELECT * FROM dev").length, 0);
  hubDown = true; await assert.rejects(alarms("TALLY")); hubDown = false; for (const e of env.TALLY.live.values()) e.st.alarm = 1; await alarms("TALLY");
  assert.equal(rows("SELECT dist FROM dev WHERE id=?", id)[0].dist, 3); assert.equal(rows("SELECT n FROM ev WHERE id=?", id)[0].n, 2);
});
await T("Admin ने लपवलेली भरती दिसत नाही; Hub व्यस्त असतानाही यादी मिळते", async () => {
  hub().kset("jobv", JSON.stringify({ "A|x|2999-01-01": { st: "bad" } })); assert.deepEqual((await call("/data/portal.json")).j.jobs.map((j) => j.org), ["B"]);
  hubDown = true; const real = Date.now; Date.now = () => real() + 120000; assert.deepEqual((await call("/data/portal.json")).j.jobs.map((j) => j.org), ["B"]); assert.equal((await call("/api/logout", { body: {} })).s, 503); Date.now = real; hubDown = false;
});
await T("चूक कळवा व status", async () => { assert.equal((await call("/api/rep", { body: { q: "हा प्रश्न चुकीचा", o: ["१"], r: "a" } })).s, 200); assert.equal((await call("/api/status")).j.ok, true); });
await T("भार: 2,000 लॉगिन केलेले विद्यार्थी एकाच वेळी", async () => {
  const toks = []; for (let i = 0; i < 2000; i++) toks.push((await call("/api/auth", { body: { credential: "g:s" + i } })).j.token);
  await call("/api/popular"); await call("/data/portal.json"); for (const k in calls) calls[k] = 0; cacheStore.clear();
  const real = Date.now, t1 = real() + 300000; Date.now = () => t1; // cache ची मुदत नेमकी गर्दीत संपते
  await Promise.all(toks.map(async (tok, i) => { const id = "s" + String(i).padStart(19, "0"), ip = "9.9." + (i >> 8) + "." + (i & 255);
    await call("/api/popular"); await call("/data/portal.json"); await call("/api/me", { tok }); await call("/api/me", { tok, body: { data: { i: String(i) } } }); await call("/api/ping", { ip, body: { id } }); await call("/api/ev", { ip, body: { id, k: "t", x: "police" } }); }));
  Date.now = real; await alarms("TALLY"); assert.equal(rows("SELECT COUNT(*) AS n FROM ev WHERE id LIKE 's%'")[0].n, 2000);
  for (const i of [0, 777, 1999]) assert.equal((await call("/api/me", { tok: toks[i] })).j.data.i, String(i));
  console.log("    12,000 requests → Hub वर", calls.HUB, "calls (आधी 12,000); Student", calls.STUDENT, "· Tally", calls.TALLY); assert.ok(calls.HUB < 50);
});
console.log("सर्व चाचण्या यशस्वी");
