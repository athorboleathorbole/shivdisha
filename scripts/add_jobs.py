# Merge new/updated recruitment entries into data/portal.json "jobs".
# Usage: python3 add_jobs.py <file.jsonl>   (one JSON object per line, Marathi text)
# Required keys: org, post, qual, region ("महाराष्ट्र" | "अखिल भारत"), level ("10th"|"12th"|"graduate"), official (official site URL), src (URL where it was verified)
# Optional: posts (int), postsApprox, age, pay, open, last (YYYY-MM-DD or null), lastText, exam, note
# An entry with the same "key" (or same org+post) replaces the old one. Jobs whose last date passed
# more than 20 days ago are removed. Prints what changed.
import json, sys, datetime, re
D = '/mnt/project-files/student-portal/data/portal.json'
p = json.load(open(D, encoding='utf-8'))
today = datetime.date.today()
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
keep = []
for j in jobs:
    if j.get('last') and (today - datetime.date.fromisoformat(j['last'])).days > 20: print('REMOVED (closed)', j['org'], '-', j['post']); continue
    keep.append(j)
p['jobs'] = keep
if added or updated: p['verified_on'] = today.isoformat()
json.dump(p, open(D, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'added {added}, updated {updated}, total {len(keep)}')
