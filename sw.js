// शिवदिशा पोर्टल: ऑफलाइन वापरासाठी service worker.
// पेज व चित्रे: आधी cache मधून; data/*.json: आधी इंटरनेटवरून, नसल्यास शेवटची सेव्ह केलेली प्रत.
const CACHE = "vidyarthi-disha-v188";
// "अभ्यास साहित्य ऑफलाइनसाठी जतन करा" (डिजिटल अभ्यासिका) चा cache; इंटरनेट नसताना fallback
const OFFLINE = "shivdisha-offline";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png",
  "data/portal.json", "data/guide.json", "data/feeds.json", "data/youtube.json", "data/quiz.json", "data/districts.json", "data/exams.json", "data/extras.json", "data/gk.json", "data/chalu2026.json", "data/bharti_ol.json", "data/rajya_ol.json", "data/dainik.json", "data/dainik_recent.json", "data/police_ol.json", "data/police_pyq.json", "data/vishay_pyq.json", "data/dainik_quiz.json", "data/uttar.json", "data/smart_bharti.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== OFFLINE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const isData = sameOrigin && url.pathname.includes("/data/");
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.host);
  if (!sameOrigin && !isFont) return;
  if (sameOrigin && url.pathname.startsWith("/api/")) return;
  if (isData || req.mode === "navigate") {
    const key = isData ? url.origin + url.pathname : req;
    e.respondWith(fetch(isData ? new Request(req, { cache: "no-cache" }) : req).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return r; })
      .catch(() => caches.match(key, { ignoreSearch: true }).then((m) => m || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => { if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; })));
});

// नवीन भरतीची सूचना: सर्व्हर रिकामा push पाठवतो; मजकूर /api/pending वरून घेतला जातो.
self.addEventListener("push", (e) => {
  e.waitUntil((async () => {
    let m = { title: "शिवदिशा", body: "तुमच्यासाठी नवीन भरतीची माहिती आली आहे.", url: "/#majhyanokrya" };
    try {
      if (e.data) { try { Object.assign(m, e.data.json()); } catch (x) { m.body = e.data.text(); } }
      else { const s = await self.registration.pushManager.getSubscription(); if (s) { const r = await fetch("/api/pending?ep=" + encodeURIComponent(s.endpoint), { cache: "no-store" }); if (r.ok) Object.assign(m, await r.json()); } }
    } catch (x) {}
    return self.registration.showNotification(m.title, { body: m.body, icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "shivdisha-bharti", data: { url: m.url } });
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/#majhyanokrya", self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => {
    for (const c of cs) { if (new URL(c.url).origin === self.location.origin && "focus" in c) { c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
