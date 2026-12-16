#!/usr/bin/env python3
"""विद्यार्थी पोर्टल: दररोज ताजी माहिती गोळा करणारी स्क्रिप्ट.

data/sources.json मधील स्रोत (Google News शोध, RSS, YouTube चॅनेल) वाचून
data/feeds.json तयार करते. फक्त Python ची मानक लायब्ररी लागते.

वापर:  python3 scripts/update_feeds.py
"""
import email.utils
import html
import json
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "data" / "sources.json"
OUT = ROOT / "data" / "feeds.json"
UA = "Mozilla/5.0 (compatible; StudentPortalBot/1.0)"
ATOM = "{http://www.w3.org/2005/Atom}"


def source_url(src):
    t = src["type"]
    if t == "gnews":
        lang = src.get("lang", "en")
        hl, ceid = ("mr", "IN:mr") if lang == "mr" else ("en-IN", "IN:en")
        q = urllib.parse.quote(src["q"] + " when:14d")
        return f"https://news.google.com/rss/search?q={q}&hl={hl}&gl=IN&ceid={ceid}"
    if t == "youtube":
        return "https://www.youtube.com/feeds/videos.xml?channel_id=" + src["channel_id"]
    return src["url"]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()


def parse_date(s):
    if not s:
        return None
    s = s.strip()
    try:
        d = email.utils.parsedate_to_datetime(s)
    except (TypeError, ValueError):
        try:
            d = datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError:
            return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    return d.astimezone(timezone.utc)


def clean(text):
    text = html.unescape(re.sub(r"<[^>]+>", " ", text or ""))
    return re.sub(r"\s+", " ", text).strip()


def parse_feed(raw, src):
    root = ET.fromstring(raw)
    items = []
    for it in root.iter("item"):  # RSS 2.0
        title = clean(it.findtext("title"))
        source = clean(it.findtext("source")) or src.get("name", "")
        # Google News शीर्षकाच्या शेवटी " - स्रोत" असते, ते वेगळे काढा
        if source and title.endswith(" - " + source):
            title = title[: -len(source) - 3]
        items.append({
            "title": title,
            "link": (it.findtext("link") or "").strip(),
            "source": source,
            "date": parse_date(it.findtext("pubDate")),
        })
    for e in root.iter(ATOM + "entry"):  # Atom (YouTube)
        link = e.find(ATOM + "link")
        items.append({
            "title": clean(e.findtext(ATOM + "title")),
            "link": link.get("href") if link is not None else "",
            "source": src.get("name") or clean(e.findtext(ATOM + "author/" + ATOM + "name")),
            "date": parse_date(e.findtext(ATOM + "published")),
        })
    return items


def key(title):
    return re.sub(r"\W+", "", title.lower())[:80]


def main():
    cfg = json.loads(SOURCES.read_text(encoding="utf-8"))
    limit = cfg.get("max_per_category", 25)
    cutoff = datetime.now(timezone.utc) - timedelta(days=cfg.get("max_age_days", 21))
    old = {}
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text(encoding="utf-8")).get("categories", {})
        except ValueError:
            old = {}

    result, failures = {}, []
    for cat, spec in cfg["categories"].items():
        seen, items = set(), []
        for src in spec["sources"]:
            url = source_url(src)
            try:
                got = parse_feed(fetch(url), src)
            except Exception as ex:  # एक स्रोत बंद पडला तरी बाकीचे चालू राहतात
                failures.append(f"{cat}: {src.get('q') or src.get('name') or url} ({ex})")
                continue
            for it in got:
                k = key(it["title"])
                if not it["title"] or not it["link"] or k in seen:
                    continue
                if it["date"] and it["date"] < cutoff:
                    continue
                seen.add(k)
                items.append(it)
        items.sort(key=lambda x: x["date"] or cutoff, reverse=True)
        out_items = [
            {**it, "date": it["date"].isoformat() if it["date"] else None}
            for it in items[:limit]
        ]
        # सर्व स्रोत अयशस्वी झाले तर कालची माहिती ठेवा
        if not out_items and cat in old:
            out_items = old[cat].get("items", [])
        result[cat] = {"label": spec["label"], "items": out_items}

    OUT.write_text(json.dumps({
        "updated": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "categories": result,
    }, ensure_ascii=False, indent=1), encoding="utf-8")

    total = sum(len(c["items"]) for c in result.values())
    print(f"{total} बातम्या {OUT} मध्ये लिहिल्या.")
    for f in failures:
        print("अयशस्वी:", f, file=sys.stderr)


if __name__ == "__main__":
    main()
