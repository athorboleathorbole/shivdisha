# जिल्हानिहाय पोलीस भरती सराव परीक्षा: data/jilha/*.json + police_ol/police_pyq मधून data/pjt/*.json MCQ संच तयार करते.
# चालवा: python3 scripts/make_pjt.py  (जिल्हा किंवा पोलीस वन-लायनर बदलल्यावर पुन्हा चालवा)
import json, re, random, glob, os, collections
D = '/mnt/project-files/student-portal/data/'
OUT = D + 'pjt/'; os.makedirs(OUT, exist_ok=True)
dist = {}
for f in sorted(glob.glob(D + 'jilha/*.json')):
    s = os.path.basename(f)[:-5]; dist[s] = json.load(open(f))
names = {s: j['district'] for s, j in dist.items()}
EXTRA = {'pune': ['पिंपरी'], 'thane': ['नवी मुंबई', 'मीरा'], 'palghar': ['मीरा', 'वसई'], 'mumbai-city': ['बृहन्मुंबई', 'मुंबई'], 'mumbai-suburban': ['बृहन्मुंबई', 'मुंबई'], 'chhatrapati-sambhajinagar': ['संभाजीनगर'], 'ahilyanagar': ['अहिल्यानगर', 'अहमदनगर'], 'dharashiv': ['धाराशिव', 'उस्मानाबाद']}
DIGS = '0123456789०१२३४५६७८९'
DIG = re.compile('[' + DIGS + ']')
def norm(a): return re.sub(r'\s+', ' ', a.strip()).rstrip('.')
def kind(a): return 'n' if DIG.search(a) else 't'
def shape(a):
    x = re.sub('[' + DIGS + '][' + DIGS + ',.]*', 'N', a)
    x = re.sub(r'[^\sN()%/.,:;\-–]+', 'W', x)
    return re.sub(r'\s+', ' ', x)
def ok(q, a):
    if not a or len(a) > 70 or len(q) > 160: return False
    if a.count(',') > 3: return False
    if norm(a) in q: return False
    return True
def key(q, s):
    k = q
    for n in sorted(set([names[s]] + EXTRA.get(s, []) + list(names.values())), key=len, reverse=True): k = k.replace(n, '{D}')
    k = re.sub(r'^.*? तालुक्या', '{T} तालुक्या', k)
    return k
# अजित (2026-12-17): तालुक्यांची आकडेवारी, जनगणनेतील टक्केवारी/लोकसंख्या प्रश्न नकोत; प्रश्न जिल्ह्याच्या माहितीवर असावेत.
SKIPC = {'es26', 'tal', 'cen'}
STAT = re.compile(r'साक्षर|अनुसूचित|लोकसंख्या|घनता|गुणोत्तर|क्षेत्रफळ|कुटुंब|वयोगट|जनगणना|टक्के|%|अक्षवृत्त|रेखावृत्त|पर्जन्य|तापमान|हेक्टर|चौ\.? ?कि|क्रमांक|तालुक्याच|आर्थिक पाहणी|सरासरी|प्रमाण')
items = []
stm = []  # statements
for s, j in dist.items():
    for c in j['categories']:
        if c['id'] in SKIPC: continue
        for it in c['items']:
            q, a = norm(it[0]), norm(it[1] if len(it) > 1 else '')
            if STAT.search(q) or (a and kind(a) == 'n' and c['id'] == 'gen'): continue
            if not a:
                if 30 <= len(q) <= 230: stm.append((s, c['id'], q, c['name']))
                continue
            if ok(q, a): items.append((s, c['id'], q, a, key(q, s), c['name']))
pol = json.load(open(D + 'police_ol.json'))
pc = {c['id']: c for c in pol['categories']}
for cid in ('sp', 'cp'):
    for it in pc[cid]['items']:
        q, a = norm(it[0]), norm(it[1]); head = q.split('–')[0]
        for s in dist:
            if any(n in head for n in [names[s]] + EXTRA.get(s, [])) and ok(q, a) and not q.endswith('– इतर'):
                items.append((s, 'pol', q, a, 'POL' + q.split('–')[-1].strip(), 'जिल्हा पोलीस दल'))
bykey = collections.defaultdict(set); bycat = collections.defaultdict(set)
for s, c, q, a, k, cn in items:
    bykey[k].add(a); bycat[c].add(a)
def lenok(x, a): return 0.5 * len(a) <= len(x) <= 2 * len(a) + 4
def pick(a, q, cands, rnd, n=3):
    cands = [x for x in cands if x != a and x not in q]
    rnd.shuffle(cands); out = []
    for x in cands:
        if x not in out: out.append(x)
        if len(out) == n: break
    return out
def mcq(s, c, q, a, k, rnd):
    ds = pick(a, q, list(bykey[k]), rnd)
    if len(ds) < 3:
        if kind(a) == 'n': pool = [x for x in bycat[c] if shape(x) == shape(a) and (shape(a) != 'N' or abs(len(x) - len(a)) <= 1)]
        else: pool = [x for x in bycat[c] if kind(x) == 't' and lenok(x, a)]
        ds += pick(a, q, [x for x in pool if x not in ds], rnd, 3 - len(ds))
    if len(ds) < 3: return None
    o = ds + [a]; rnd.shuffle(o)
    return {'q': q + ' ?', 'o': o, 'a': o.index(a), 'n': 1 if kind(a) == 'n' else 0}
QT = re.compile(r"['‘“\"]([^'’”\"]{2,28})['’”\"]")
quoted = collections.defaultdict(list)
for s, c, q, cn in stm:
    for m in QT.findall(q): quoted[kind(m)].append((s, m.strip()))
YR = re.compile('(?<![' + DIGS + ',.])([१1][०-९0-9]{3}|[२2][०0][०-९0-9]{2})(?![' + DIGS + ',.])')
def todig(x, dev): 
    t = str.maketrans('0123456789', '०१२३४५६७८९') if dev else {}
    return x.translate(t)
def cloze(s, c, q, rnd):
    ms = [m.strip() for m in QT.findall(q)]
    for m in ms:
        pool = [x for (d, x) in quoted[kind(m)] if d != s and lenok(x, m) and x not in q]
        ds = pick(m, q, pool, rnd)
        if len(ds) == 3:
            o = ds + [m]; rnd.shuffle(o)
            return {'q': 'रिकामी जागा भरा: ' + q.replace(m, '______', 1), 'o': o, 'a': o.index(m), 'n': 0}
    y = None
    if y:
        v = y.group(1); dev = v[0] in '०१२३४५६७८९'
        n = int(v.translate(str.maketrans('०१२३४५६७८९', '0123456789')))
        offs = rnd.sample([-27, -15, -9, -4, 3, 6, 11, 19, 31] if n < 1985 else [-21, -14, -9, -6, -3, -1], 3)
        ds = [todig(str(n + d), dev) for d in offs]
        o = ds + [v]; rnd.shuffle(o)
        return {'q': 'रिकामी जागा भरा: ' + q[:y.start(1)] + '______' + q[y.end(1):], 'o': o, 'a': o.index(v), 'n': 1}
    return None
DIV = {}
for s, j in dist.items():
    for c in j['categories']:
        for it in c['items']:
            m = re.search(r'(कोकण|पुणे|नाशिक|छत्रपती संभाजीनगर|अमरावती|नागपूर) (प्रशासकीय )?विभाग', it[0] + ' ' + (it[1] if len(it) > 1 else ''))
            if m and s not in DIV: DIV[s] = m.group(1)
for k in ('dharashiv', 'latur', 'jalna', 'beed', 'hingoli', 'parbhani', 'nanded'): DIV.setdefault(k, 'छत्रपती संभाजीनगर')
def mask(s, q):
    ns = set([names[s]] + EXTRA.get(s, []) + [n for n in names.values() if n in q])
    ns |= {n[:-1] + '्या' for n in list(ns) if n[-1] in 'ाे'}
    ns = sorted(ns, key=len, reverse=True)
    hit = False
    for n in ns:
        if n in q: hit = True; q = re.sub(re.escape(n) + r'(?! (प्रशासकीय )?विभाग)(\S*)', '______', q)
    return q, hit
def which(s, q, rnd):
    if len(q) > 200 or re.search(r'हवामान|विषम|उष्ण|थंड', q): return None
    m, hit = mask(s, q)
    if m.count('______') > 2 or (not hit and q.startswith('जिल्ह्या')): return None
    oth = [x for x in dist if x != s and names[x] not in q]
    same = [x for x in oth if DIV.get(x) and DIV.get(x) == DIV.get(s)]
    rnd.shuffle(same); rnd.shuffle(oth)
    ds = []
    for x in same[:2] + oth:
        if x not in ds: ds.append(x)
        if len(ds) == 3: break
    o = [names[x] for x in ds] + [names[s]]; rnd.shuffle(o)
    return {'q': 'खालील माहिती कोणत्या जिल्ह्याची आहे? ' + m, 'o': o, 'a': o.index(names[s]), 'n': 0, 'w': 1}
tot = {}
for s in dist:
    rnd = random.Random(s); out = []
    for it in items:
        if it[0] != s: continue
        m = mcq(*it[:5], rnd)
        if m: m['c'] = it[5]; m['e'] = it[2] + ': ' + it[3]; out.append(m)
    for (d, c, q, cn) in stm:
        if d != s: continue
        m = cloze(d, c, q, rnd) if rnd.random() < 0.5 else None
        if not m: m = which(d, q, rnd)
        if m: m['c'] = cn; m['e'] = q; out.append(m)
    json.dump({'district': names[s], 'qs': out}, open(OUT + s + '.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    cc = collections.Counter(x['c'] for x in out)
    tot[s] = (len(out), sum(x['n'] for x in out), len(cc))
for s, v in tot.items(): print(s, v)
# ---- general police pool ----
pp = []
src = [(c, 'ol') for c in pol['categories'] if c['id'] not in ('sp', 'cp', 'new')] + [(c, 'py') for c in json.load(open(D + 'police_pyq.json'))['categories']]
for c, t in src:
    its = []
    for it in c['items']:
        q, a = norm(it[0]), norm(it[1]).split(' · परीक्षा:')[0].strip()
        if ok(q, a) and 'प्रचलित पूर्ण रूप' not in q: its.append((q, a))
    ans = [a for q, a in its]
    rnd = random.Random(c['id'] + t)
    for q, a in its:
        if kind(a) == 'n': pool = [x for x in ans if shape(x) == shape(a) and (shape(a) != 'N' or abs(len(x) - len(a)) <= 1)]
        else: pool = [x for x in ans if kind(x) == 't' and lenok(x, a)]
        ds = pick(a, q, pool, rnd)
        if len(ds) < 3: continue
        o = ds + [a]; rnd.shuffle(o)
        pp.append({'q': q + ' ?', 'o': o, 'a': o.index(a), 'n': 1 if kind(a) == 'n' else 0, 'c': c['name'], 'e': q + ': ' + a})
seen = set(); pp = [x for x in pp if not (x['q'] in seen or seen.add(x['q']))]
json.dump({'qs': pp}, open(OUT + '_police.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('police pool', len(pp), sum(x['n'] for x in pp))
# ---- index ----
L = sorted([{'s': s, 'n': names[s], 'k': tot[s][0]} for s in dist], key=lambda x: x['n'])
json.dump({'d': L}, open(OUT + 'index.json', 'w'), ensure_ascii=False)
