#!/usr/bin/env python3
"""शिवदिशा: Google साठी स्वतंत्र पाने + sitemap/robots + रोजचा Telegram/WhatsApp संदेश तयार करते.
वापर: python3 -I scripts/site_extras.py <student-portal folder> <output folder>
output folder मध्ये लिहिते: <slug>/index.html, sitemap.xml, robots.txt, data/sandesh.json.
sync_to_github.sh दर वेळी हे चालवते, त्यामुळे रोजच्या ७ च्या अपडेटनंतर सर्व आपोआप ताजे होते."""
import html, json, os, re, sys, datetime

SRC, OUT = sys.argv[1], sys.argv[2]
SITE = "https://shivdisha.in"
MONTHS = ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"]
E = lambda s: html.escape(str(s if s is not None else ""), quote=True)
load = lambda f: json.load(open(os.path.join(SRC, "data", f), encoding="utf-8"))
today = (datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None) + datetime.timedelta(hours=5, minutes=30)).date()
TODAY = today.isoformat()


def mdate(iso):
    try:
        d = datetime.date.fromisoformat(iso)
        return f"{d.day} {MONTHS[d.month - 1]} {d.year}"
    except Exception:
        return iso or ""


def strip_date(t):
    return re.sub(r"^\(\s*[^)]{4,30}\)\s*", "", t or "").strip()


def clip(t, n):
    t = re.sub(r"\s+", " ", t or "").strip()
    return t if len(t) <= n else t[: n - 1].rstrip() + "…"


PAGES = []  # (path, title, lastmod)

CSS = """*{box-sizing:border-box}body{margin:0;font-family:Mukta,'Noto Sans Devanagari',system-ui,sans-serif;background:#fff8f1;color:#2a1709;line-height:1.6}
header{background:linear-gradient(90deg,#c2500a,#e0731a);color:#fff;padding:10px 16px}header a{color:#fff;text-decoration:none;font-weight:700;font-size:1.25rem;display:inline-flex;gap:8px;align-items:center}
header img{width:34px;height:34px;background:#fff;border-radius:50%}main{max-width:900px;margin:0 auto;padding:16px}h1{font-size:1.6rem;line-height:1.3;margin:.4em 0}h2{font-size:1.2rem;margin-top:1.4em;border-bottom:2px solid #f3d2b4}
.cta{display:inline-block;background:#c2500a;color:#fff;padding:9px 16px;border-radius:10px;text-decoration:none;font-weight:700;margin:8px 0}.sub{color:#6e5643}
table{border-collapse:collapse;width:100%;background:#fff;font-size:.95rem}td,th{border:1px solid #f1dcc6;padding:6px 8px;text-align:left;vertical-align:top}th{background:#fde9d6}
.card{background:#fff;border:1px solid #f1dcc6;border-radius:12px;padding:10px 14px;margin:10px 0}.card h3{margin:.2em 0;font-size:1.05rem}.k{color:#a4501a;font-size:.9rem}
ol li,ul li{margin:.35em 0}nav.more{margin-top:28px;font-size:.95rem}nav.more a{display:inline-block;margin:3px 8px 3px 0;color:#a4501a}footer{text-align:center;color:#6e5643;font-size:.85rem;padding:20px}
.ans{color:#1d6b2f;font-size:.92rem}"""


def page(path, title, desc, body, crumbs, app_hash, app_label, ld_extra=None):
    url = SITE + "/" + path
    ld = [{"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": url, "inLanguage": "mr",
           "isPartOf": {"@type": "WebSite", "name": "शिवदिशा", "url": SITE + "/"}, "dateModified": TODAY},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + "/" + u} for i, (n, u) in enumerate([("शिवदिशा", "")] + crumbs)]}]
    if ld_extra:
        ld.append(ld_extra)
    doc = f"""<!doctype html>
<html lang="mr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="शिवदिशा"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/assets/shivdisha-banner.jpg"><meta property="og:locale" content="mr_IN">
<meta name="theme-color" content="#c2500a"><link rel="icon" href="/assets/shivdisha-logo.svg" type="image/svg+xml">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style></head>
<body><header><a href="/"><img src="/assets/shivdisha-logo.svg" alt="">शिवदिशा</a></header>
<main><p class="sub">{" › ".join(['<a href="/">शिवदिशा</a>'] + [f'<a href="/{u}">{E(n)}</a>' for n, u in crumbs])}</p>
<h1>{E(title.split(" | ")[0])}</h1>
{body}
<p><a class="cta" href="/#{app_hash}">{E(app_label)} →</a></p>
<nav class="more" aria-label="इतर पाने"><b>इतर उपयोगी पाने:</b><br>{{MORE}}</nav></main>
<footer>शिवदिशा: विद्यार्थ्याच्या आयुष्याला योग्य दिशादर्शक पोर्टल · अद्ययावत: {mdate(TODAY)}<br>अर्ज करण्यापूर्वी अधिकृत संकेतस्थळावरील जाहिरात नक्की वाचा.</footer>
</body></html>"""
    PAGES.append((path, title, doc))


def block(b):
    t = b.get("type")
    h = f"<h2>{E(b['title'])}</h2>" if b.get("title") else ""
    if t == "table":
        return h + "<table><thead><tr>" + "".join(f"<th>{E(x)}</th>" for x in b.get("head", [])) + "</tr></thead><tbody>" + \
            "".join("<tr>" + "".join(f"<td>{E(c)}</td>" for c in r) + "</tr>" for r in b.get("rows", [])) + "</tbody></table>" + \
            (f"<p class='sub'>{E(b['note'])}</p>" if b.get("note") else "")
    if t == "bullets":
        return h + "<ul>" + "".join(f"<li>{E(x)}</li>" for x in b.get("items", [])) + "</ul>"
    if t == "links" and b.get("items"):
        return h + "<ul>" + "".join(f"<li><a href='{E(x.get('url'))}' rel='noopener'>{E(x.get('name'))}</a> {E(x.get('what', ''))}</li>" for x in b["items"]) + "</ul>"
    return ""


# ---------- 1. भरती ----------
p = load("portal.json")
jobs = sorted([j for j in p.get("jobs", []) if not j.get("last") or j["last"] >= TODAY], key=lambda j: j.get("last") or "9999")
body = f"<p class='sub'>महाराष्ट्र व केंद्र सरकारच्या सध्या अर्ज सुरू असलेल्या भरती जाहिराती: पात्रता, वयोमर्यादा, जागा आणि शेवटची तारीख. एकूण {len(jobs)} भरती.</p>"
for j in jobs:
    body += f"<div class='card'><span class='k'>{E(j.get('org'))} · {E(j.get('region'))}</span><h3>{E(j.get('post'))}</h3><p>{'जागा: <b>' + E(j['posts']) + '</b> · ' if j.get('posts') else ''}पात्रता: {E(j.get('qual'))}</p><p>वयोमर्यादा: {E(j.get('age'))}</p><p>शेवटची तारीख: <b>{E(j.get('lastText') or mdate(j.get('last')))}</b></p><p>{' · '.join(x for x in [('<a href=\"' + E(j['apply']) + '\" rel=\"noopener\"><b>थेट अर्ज करा</b></a>') if j.get('apply') else '', ('<a href=\"' + E(j['notice']) + '\" rel=\"noopener\">अधिकृत जाहिरात</a>') if j.get('notice') else '', ('<a href=\"' + E(j['official']) + '\" rel=\"noopener\">अधिकृत संकेतस्थळ</a>') if j.get('official') else '', E(j['applyText']) if j.get('applyText') and not j.get('apply') else ''] if x)}</p>{'<p class=sub>' + E(j['note']) + '</p>' if j.get('note') else ''}</div>"
page("bharti/", f"नवीन सरकारी भरती {today.year}: महाराष्ट्र व केंद्र | शिवदिशा",
     f"{mdate(TODAY)} पर्यंतच्या नवीन सरकारी नोकरी भरती {today.year}: " + ", ".join(dict.fromkeys(j['org'] for j in jobs[:6])) + " इत्यादी. पात्रता, वय व शेवटची तारीख मराठीत.",
     body, [("नवीन भरती", "bharti/")], "bharti", "सर्व भरती व माझ्यासाठी नोकऱ्या पाहा")

# ---------- 2. चालू घडामोडी ----------
dn = load("dainik.json")
items = [x for c in dn.get("categories", []) for x in c.get("items", [])]
items.sort(key=lambda x: x[2] if len(x) > 2 else "", reverse=True)
items = items[:60]
body = f"<p class='sub'>स्पर्धा परीक्षेसाठी उपयुक्त ताज्या चालू घडामोडी, तारीखनिहाय (नवीन आधी). शेवटची भर: {mdate(dn.get('asOf'))}.</p>"
cur = None
for x in items:
    dt = x[2] if len(x) > 2 else ""
    if dt != cur:
        body += ("</ol>" if cur is not None else "") + f"<h2>{E(mdate(dt))}</h2><ol>"
        cur = dt
    body += f"<li>{E(strip_date(x[0]))}</li>"
body += "</ol>" if cur is not None else ""
page("chalu-ghadamodi/", f"चालू घडामोडी मराठी {mdate(dn.get('asOf'))} | शिवदिशा",
     f"MPSC, पोलीस भरती, तलाठी व सर्व स्पर्धा परीक्षांसाठी मराठीतून रोजच्या चालू घडामोडी ({mdate(dn.get('asOf'))} पर्यंत).",
     body, [("चालू घडामोडी", "chalu-ghadamodi/")], "dainik", "रोजच्या चालू घडामोडी व टेस्ट उघडा")

# ---------- 3. रोजचे प्रश्न ----------
dq = load("dainik_quiz.json")
days = dq.get("days", [])[:3]
L = "अबकड"
body = "<p class='sub'>चालू घडामोडींवर आधारित रोजचे बहुपर्यायी प्रश्न, बरोबर उत्तर व स्पष्टीकरणासह.</p>"
for d in days:
    body += f"<h2>{E(mdate(d['date']))}</h2><ol>"
    for q in d.get("qs", []):
        body += f"<li>{E(q['q'])}<br>" + " · ".join(f"({L[i]}) {E(o)}" for i, o in enumerate(q['o'])) + \
                f"<br><span class='ans'>उत्तर: ({L[q['a']]}) {E(q['o'][q['a']])}. {E(q.get('e', ''))}</span></li>"
    body += "</ol>"
page("chalu-ghadamodi-prashna/", f"चालू घडामोडी प्रश्न उत्तरे {mdate(days[0]['date']) if days else ''} | शिवदिशा",
     "रोजचे चालू घडामोडी MCQ प्रश्न आणि उत्तरे मराठीत: MPSC, पोलीस भरती, तलाठी, सरळसेवा परीक्षांसाठी सराव.",
     body, [("चालू घडामोडी प्रश्न", "chalu-ghadamodi-prashna/")], "catest", "30 प्रश्नांची टेस्ट सोडवा")

# ---------- 4. परीक्षा अभ्यासक्रम ----------
ex = load("exams.json")["exams"]
tabs = load("extras.json").get("tabs", {})
EXTRA = {"talathi": ["talathi"], "police": ["pb-elig", "pb-study", "pb-plan"]}
SHORT = {"rajyaseva": "MPSC राज्यसेवा", "combined": "MPSC गट ब व गट क", "upsc": "UPSC नागरी सेवा", "police": "पोलीस भरती", "talathi": "तलाठी भरती",
         "ssc": "SSC", "rrb": "रेल्वे भरती (RRB)", "ibps": "बँक भरती (IBPS)", "mhtcet": "MHT-CET", "neet": "NEET", "jee": "JEE"}
for e in ex:
    nm = SHORT.get(e["id"], e["name"].split(" (")[0])
    body = f"<p class='sub'>{E(e['name'])} · {E(e.get('body', ''))} · पात्रता स्तर: {E(e.get('level', ''))}</p>"
    if e.get("pattern"):
        body += "<h2>परीक्षा पद्धत</h2><table><thead><tr><th>टप्पा / पेपर</th><th>प्रश्न</th><th>गुण</th><th>वेळ</th></tr></thead><tbody>" + \
                "".join("<tr>" + "".join(f"<td>{E(c)}</td>" for c in r) + "</tr>" for r in e["pattern"]) + "</tbody></table>"
    if e.get("topics"):
        body += "<h2>अभ्यासक्रम (विषयवार)</h2><ul>" + "".join(f"<li>{E(t)}</li>" for t in e["topics"]) + "</ul>"
    if e.get("notes"):
        body += f"<h2>महत्त्वाच्या सूचना</h2><p>{E(e['notes'])}</p>"
    for tid in EXTRA.get(e["id"], []):
        body += "".join(block(b) for b in tabs.get(tid, []))
    if e.get("official"):
        body += f"<p>अधिकृत संकेतस्थळ: <a href='{E(e['official'])}' rel='noopener'>{E(e['official'])}</a></p>"
    page(f"pariksha/{e['id']}/", f"{nm} अभ्यासक्रम व परीक्षा पद्धत {today.year} | शिवदिशा",
         clip(f"{nm} अभ्यासक्रम {today.year} मराठीत: परीक्षा पद्धत, गुण, वेळ, विषयवार अभ्यासक्रम व तयारीच्या टिप्स. " + "; ".join(e.get("topics", [])[:3]), 158),
         body, [("परीक्षा अभ्यासक्रम", "pariksha/"), (nm, f"pariksha/{e['id']}/")], "abhyaskram", "अभ्यासक्रम ट्रॅकर व सराव उघडा")
body = "<p class='sub'>प्रमुख स्पर्धा परीक्षांचा अभ्यासक्रम व परीक्षा पद्धत मराठीत.</p><ul>" + \
       "".join(f"<li><a href='/pariksha/{e['id']}/'>{E(SHORT.get(e['id'], e['name']))} अभ्यासक्रम</a>: {E(e['name'])}</li>" for e in ex) + "</ul>"
page("pariksha/", f"स्पर्धा परीक्षा अभ्यासक्रम मराठी {today.year} | शिवदिशा",
     "MPSC राज्यसेवा, गट ब/क, तलाठी, पोलीस भरती, UPSC, SSC, रेल्वे, बँक, MHT-CET, NEET व JEE यांचा अभ्यासक्रम व परीक्षा पद्धत मराठीत.",
     body, [("परीक्षा अभ्यासक्रम", "pariksha/")], "abhyaskram", "अभ्यासक्रम विभाग उघडा")

# ---------- 5. जिल्हे ----------
dd = load("districts.json")["districts"]
slug = lambda x: re.sub(r"[^a-z0-9]+", "-", x["en"].lower()).strip("-")
for x in dd:
    rows = [("मुख्यालय", x.get("hq")), ("विभाग", x.get("division")), ("क्षेत्रफळ (चौ. किमी)", x.get("area")), ("लोकसंख्या (2011)", f"{x['pop2011']:,}" if x.get("pop2011") else None),
            ("तालुके", x.get("talukas")), ("साक्षरता (%)", x.get("literacy")), ("लिंग गुणोत्तर", x.get("sexRatio")), ("विद्यापीठ", x.get("university"))]
    body = "<table><tbody>" + "".join(f"<tr><th>{E(a)}</th><td>{E(b)}</td></tr>" for a, b in rows if b) + "</tbody></table>"
    if x.get("facts"):
        body += "<h2>महत्त्वाचे मुद्दे</h2><ul>" + "".join(f"<li>{E(f)}</li>" for f in x["facts"]) + "</ul>"
    for k, h in (("geo", "भूगोल"), ("history", "इतिहास"), ("culture", "संस्कृती")):
        if x.get(k):
            body += f"<h2>{h}</h2><p>{E(x[k])}</p>"
    if x.get("site"):
        body += f"<p>जिल्ह्याचे अधिकृत संकेतस्थळ: <a href='{E(x['site'])}' rel='noopener'>{E(x['site'])}</a></p>"
    page(f"jilha/{slug(x)}/", f"{x['mr']} जिल्हा माहिती: स्पर्धा परीक्षा व भरतीसाठी | शिवदिशा",
         clip(f"{x['mr']} जिल्हा ({x.get('division', '')} विभाग): मुख्यालय, लोकसंख्या, तालुके, इतिहास, भूगोल व महत्त्वाचे मुद्दे. पोलीस भरती, तलाठी व जिल्हा परिषद भरतीसाठी उपयुक्त.", 158),
         body, [("महाराष्ट्रातील जिल्हे", "jilha/"), (x["mr"], f"jilha/{slug(x)}/")], "jilha", "जिल्ह्याच्या उपविषयवार नोट्स व अधिकारी पाहा")
body = "<p class='sub'>महाराष्ट्रातील सर्व 36 जिल्ह्यांची स्पर्धा परीक्षेसाठी उपयुक्त माहिती.</p><ul>" + \
       "".join(f"<li><a href='/jilha/{slug(x)}/'>{E(x['mr'])}</a> ({E(x.get('division', ''))} विभाग)</li>" for x in dd) + "</ul>"
page("jilha/", "महाराष्ट्रातील 36 जिल्हे: जिल्हानिहाय माहिती | शिवदिशा",
     "महाराष्ट्रातील सर्व 36 जिल्ह्यांची माहिती: मुख्यालय, लोकसंख्या, इतिहास, भूगोल. जिल्हा पोलीस भरती व तलाठी परीक्षेसाठी.",
     body, [("महाराष्ट्रातील जिल्हे", "jilha/")], "jilha", "माझा जिल्हा विभाग उघडा")

# ---------- लिहा ----------
MAIN = [("bharti/", "नवीन सरकारी भरती"), ("chalu-ghadamodi/", "चालू घडामोडी"), ("chalu-ghadamodi-prashna/", "चालू घडामोडी प्रश्न"), ("pariksha/", "परीक्षा अभ्यासक्रम"),
        ("pariksha/talathi/", "तलाठी भरती अभ्यासक्रम"), ("pariksha/police/", "पोलीस भरती अभ्यासक्रम"), ("pariksha/rajyaseva/", "MPSC राज्यसेवा अभ्यासक्रम"),
        ("pariksha/combined/", "MPSC गट ब व क"), ("jilha/", "जिल्हानिहाय माहिती")]
more = " ".join(f"<a href='/{u}'>{E(t)}</a>" for u, t in MAIN)
for path, title, doc in PAGES:
    os.makedirs(os.path.join(OUT, path), exist_ok=True)
    open(os.path.join(OUT, path, "index.html"), "w", encoding="utf-8").write(doc.replace("{MORE}", more))
urls = [("", "1.0", "daily")] + [(pth, "0.9" if pth.count("/") == 1 else "0.7", "daily" if pth in ("bharti/", "chalu-ghadamodi/", "chalu-ghadamodi-prashna/") else "weekly") for pth, _, _ in PAGES]
open(os.path.join(OUT, "sitemap.xml"), "w", encoding="utf-8").write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    "".join(f"  <url><loc>{SITE}/{u}</loc><lastmod>{TODAY}</lastmod><changefreq>{f}</changefreq><priority>{pr}</priority></url>\n" for u, pr, f in urls) + "</urlset>\n")
open(os.path.join(OUT, "robots.txt"), "w", encoding="utf-8").write(f"User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\n\nSitemap: {SITE}/sitemap.xml\n")

# ---------- 6. रोजचा Telegram / WhatsApp संदेश ----------
d0 = (dq.get("days") or [{}])[0]
date = d0.get("date", "")
ca = [strip_date(x[0]) for x in items if len(x) > 2 and x[2] == date][:6] or [strip_date(x[0]) for x in items[:6]]
qs = d0.get("qs", [])[:5]
H = html.escape
tg = f"🌅 <b>शिवदिशा: चालू घडामोडी</b> ({H(mdate(date))})\n\n" + "\n\n".join(f"{i + 1}. {H(clip(t, 260))}" for i, t in enumerate(ca)) + \
     f"\n\n✍️ खाली आजचे {len(qs)} प्रश्न सोडवा. रोजची ३० प्रश्नांची टेस्ट: {SITE}/#catest"
wa = f"🌅 *शिवदिशा: चालू घडामोडी* ({mdate(date)})\n\n" + "\n\n".join(f"{i + 1}. {clip(t, 260)}" for i, t in enumerate(ca)) + \
     f"\n\n✍️ *आजचे {len(qs)} प्रश्न*\n" + "\n".join(f"\n{i + 1}) {q['q']}\n" + "\n".join(f"   ({L[k]}) {o}" for k, o in enumerate(q['o'])) for i, q in enumerate(qs)) + \
     "\n\n✅ *उत्तरे:* " + ", ".join(f"{i + 1}-({L[q['a']]})" for i, q in enumerate(qs)) + f"\n\nरोज नवीन घडामोडी व टेस्ट: {SITE}"
polls = [{"q": clip(f"{i + 1}) {q['q']}", 300), "o": [clip(o, 100) for o in q["o"]], "a": q["a"], "e": clip(q.get("e", ""), 195)} for i, q in enumerate(qs)]
os.makedirs(os.path.join(OUT, "data"), exist_ok=True)
json.dump({"date": date, "tg_text": tg[:4000], "polls": polls, "wa_text": wa}, open(os.path.join(OUT, "data", "sandesh.json"), "w", encoding="utf-8"), ensure_ascii=False)
print(f"site_extras: {len(PAGES)} pages, sandesh {date}")
