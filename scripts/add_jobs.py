# Merge new/updated recruitment entries into data/portal.json "jobs".
# Usage: python3 add_jobs.py <file.jsonl>   (one JSON object per line, Marathi text)
# Required keys: org, post, qual, region ("महाराष्ट्र" | "अखिल भारत"), level ("10th"|"12th"|"graduate"), official (official site URL), src (URL where it was verified)
# Strongly expected (shown as buttons on the site): notice (official advertisement PDF on the recruiting
#   body's own site), apply (direct online-application link from the official site, e.g. ibpsreg/upsconline;
#   for offline forms leave apply empty and say so in note). Never use private/coaching sites for these.
#   src is internal only (not shown on the site).
# Optional: posts (int), postsApprox, age, pay, open, last (YYYY-MM-DD or null), lastText, exam, note
# Smart bharti (#smartbharti, 2026-12-21) also reads, when present:
#   edu: ["iti","dip"] extra qualification tags (10/iti/12/dip/grad) beyond level; ITI/डिप्लोमा in qual is auto-detected
#   pay: "S-8: ₹25,500 ते ₹81,100" (text) and payMin: 25500 (starting basic, int) -> पगारानुसार filter
#   dist: {"पुणे": 120, "नाशिक": 45} district-wise vacancies (Marathi district names, new names) -> जिल्हानिहाय tab
#   age as "18 ते 38 वर्षे ..." so the age calculator can check it.
# An entry with the same "key" (or same org+post) replaces the old one. Jobs whose last date has
# passed are removed (Ajit, 21 Dec 2026). Prints what changed.
import json, sys, datetime, re
D = '/mnt/project-files/student-portal/data/portal.json'
p = json.load(open(D, encoding='utf-8'))
today = (datetime.datetime.utcnow() + datetime.timedelta(hours=5, minutes=30)).date()  # IST
norm = lambda s: re.sub(r'\s+', ' ', str(s or '')).strip().lower()
key = lambda j: j.get('key') or norm(j['org']) + '|' + norm(j['post'])
REQ = ['org', 'post', 'qual', 'region', 'level', 'official', 'src']
jobs = p['jobs']; idx = {key(j): i for i, j in enumerate(jobs)}
added = updated = 0
for ln in open(sys.argv[1], encoding='utf-8'):
    ln = ln.strip()
    if not ln: continue
    j = json.loads(ln)
    miss = [k for k in REQ if not j.get(k)]
    if miss: print('SKIP (missing', miss, '):', j.get('post')); continue
    assert j['level'] in ('10th', '12th', 'graduate'), j['level']
    for k in ('open', 'last', 'exam'):
        if j.get(k): datetime.date.fromisoformat(j[k])
    k = key(j)
    if k in idx: jobs[idx[k]] = j; updated += 1; print('UPDATED', j['org'], '-', j['post'])
    else: jobs.insert(0, j); idx = {key(x): i for i, x in enumerate(jobs)}; added += 1; print('ADDED', j['org'], '-', j['post'])
PRIV = re.compile(r'pw\.live|careerpower|adda247|testbook|careers360|freejobalert|sarkari|jobalert|karmasandhan|mysarkarinaukri|govtjob|naukri|jagran|indiatoday|hellobanker|practicemock')
for j in jobs:
    for f in ('notice', 'apply', 'official'):
        if j.get(f) and PRIV.search(j[f]): print('WARNING private site in', f, ':', j['org'], '-', j['post'])
    if not j.get('notice') and not j.get('apply'): print('WARNING no official notice/apply link:', j['org'], '-', j['post'])
keep = []
for j in jobs:
    if j.get('last') and (today - datetime.date.fromisoformat(j['last'])).days > 0: print('REMOVED (closed)', j['org'], '-', j['post']); continue
    keep.append(j)
p['jobs'] = keep
if added or updated: p['verified_on'] = today.isoformat()
json.dump(p, open(D, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'added {added}, updated {updated}, total {len(keep)}')
