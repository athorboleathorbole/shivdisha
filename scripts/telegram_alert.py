#!/usr/bin/env python3
"""Telegram चॅनेलवर रोजचा भरती अलर्ट पाठवते (फक्त Python, बाहेरची लायब्ररी लागत नाही).

लागणारे दोन environment variables:
  TELEGRAM_BOT_TOKEN  : @BotFather कडून मिळालेला bot token
  TELEGRAM_CHAT_ID    : चॅनेलचे नाव (उदा. @vidyarthi_disha) किंवा chat id
ऐच्छिक: PORTAL_URL (संदेशाच्या शेवटी पोर्टलची लिंक)

संदेशात: 3 दिवसांत मुदत संपणाऱ्या भरती, आणि आज/काल अर्ज सुरू झालेल्या भरती.
चाचणीसाठी: python3 scripts/telegram_alert.py --dry-run
"""
import datetime as dt, json, os, sys, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))


def parse(s):
    try:
        return dt.date.fromisoformat(s) if s else None
    except ValueError:
        return None


def build(today):
    jobs = json.loads((ROOT / "data/portal.json").read_text(encoding="utf-8"))["jobs"]
    closing, opened = [], []
    for j in jobs:
        last, opn = parse(j.get("last")), parse(j.get("open"))
        if last and 0 <= (last - today).days <= 3:
            n = (last - today).days
            closing.append(f"• {j['org']}: {j['post']} ({'आज शेवटचा दिवस' if n == 0 else f'{n} दिवस बाकी'})\n  {j['official']}")
        if opn and 0 <= (today - opn).days <= 1:
            opened.append(f"• {j['org']}: {j['post']} (शेवटची तारीख {j.get('last') or 'जाहीर व्हायची'})\n  {j['official']}")
    if not closing and not opened:
        return None
    parts = [f"📢 विद्यार्थी दिशा: भरती अलर्ट ({today.strftime('%d-%m-%Y')})"]
    if opened:
        parts += ["", "🆕 नवीन अर्ज सुरू:"] + opened
    if closing:
        parts += ["", "⏰ लवकर मुदत संपणार:"] + closing
    parts += ["", "अर्ज करण्यापूर्वी अधिकृत जाहिरात नक्की वाचा."]
    if os.environ.get("PORTAL_URL"):
        parts.append(os.environ["PORTAL_URL"])
    return "\n".join(parts)


def main():
    text = build(dt.datetime.now(IST).date())
    if not text:
        print("आज पाठवण्यासारखा अलर्ट नाही.")
        return
    if "--dry-run" in sys.argv:
        print(text)
        return
    token, chat = os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")
    if not token or not chat:
        print("TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID नाहीत; अलर्ट पाठवला नाही.")
        return
    body = urllib.parse.urlencode({"chat_id": chat, "text": text, "disable_web_page_preview": "true"}).encode()
    with urllib.request.urlopen(f"https://api.telegram.org/bot{token}/sendMessage", body, timeout=30) as r:
        print("पाठवले:", json.load(r).get("ok"))


if __name__ == "__main__":
    main()
