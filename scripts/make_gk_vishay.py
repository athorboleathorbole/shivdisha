# सामान्य ज्ञानमधील मराठी व इंग्रजी (अंकगणित/बुद्धिमत्ता = extras.json tabs gk-ga/gk-bu html) टॅबसाठी gk.json categories तयार करते
# (स्रोत: extras.json tabs.sarav / tabs.vyakaran व quiz.json). extras/quiz बदलल्यावर पुन्हा चालवा.
import json, re, html as H
D = '/mnt/project-files/student-portal/data/'
X = json.load(open(D + 'extras.json'))['tabs']; Q = json.load(open(D + 'quiz.json'))
def blk(tab, start):
    return next(b for b in X[tab] if b['title'].startswith(start))
def lis(b):
    if b['type'] == 'bullets': return [[t, ''] for t in b['items']]
    out = []
    for m in re.finditer(r'<li>(.*?)</li>', b['html'], re.S):
        t = H.unescape(re.sub(r'<[^>]+>', '', m.group(1)))
        t = re.sub(r'\s+', ' ', t).strip()
        if len(t) > 8: out.append([t, ''])
    return out
def qa(*ids):
    out = []
    for s in Q['sets']:
        if s['id'] in ids:
            for q in s['qs']: out.append([q['q'], q['o'][q['a']]])
    return out
C = [
 ('mr-niyam', 'मराठी व्याकरण: नियम व मुद्दे', lis(blk('vyakaran', 'मराठी व्याकरण: महत्त्वाचे')) + lis(blk('vyakaran', 'मराठी व्याकरण: बालभारती'))),
 ('mr-q', 'मराठी व्याकरण: प्रश्नोत्तरे', qa('marathi', 'bb-mr')),
 ('en-niyam', 'English Grammar: नियम', lis(blk('vyakaran', 'English Grammar: महत्त्वाचे')) + lis(blk('vyakaran', 'English Grammar: बालभारती'))),
 ('en-q', 'English Grammar: प्रश्नोत्तरे', qa('bb-en')),
]
g = json.load(open(D + 'gk.json'))
ids = {c[0] for c in C} | {'mr-bb', 'en-bb', 'ga-bb', 'bu-bb', 'ga-sutre', 'ga-q', 'bu-tricks', 'bu-q'}
g['categories'] = [c for c in g['categories'] if c['id'] not in ids] + [{'id': i, 'name': n, 'items': it} for i, n, it in C]
json.dump(g, open(D + 'gk.json', 'w'), ensure_ascii=False)
for i, n, it in C: print(i, len(it))
