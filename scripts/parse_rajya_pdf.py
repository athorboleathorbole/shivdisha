import re,html,json
s=open('w.html').read()
DIG='०१२३४५६७८९'
items=[];div=None;dist=None;divs=[]
cur=None
def flush():
  global cur
  if cur: items.append(cur); cur=None
for p in re.findall(r'<page.*?</page>',s,re.S):
  ws=[(float(a),float(b),float(c),html.unescape(t)) for a,b,c,t in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="[\d.]+">(.*?)</word>',p)]
  # group lines by y (tolerance 3)
  ws.sort(key=lambda w:(round(w[1]),w[0]))
  lines=[]
  for w in ws:
    if lines and abs(lines[-1][0]-w[1])<3: lines[-1][1].append(w)
    else: lines.append([w[1],[w]])
  rows=[] # pending rows on this page: (y, item)
  for y,l in lines:
    if y>790 or y<40: continue
    l.sort(key=lambda w:w[0])
    full=' '.join(w[3] for w in l)
    m=re.match(r'^भाग [०-९]+: (.+?) \(',full)
    if m: flush(); div=m.group(1).replace(' महसूल विभाग',''); divs.append(div); continue
    m=re.match(r'^[०-९]+\. (.+?) \([०-९]+ वन-लाइनर्स\)$',full)
    if m and l[0][0]<45: flush(); dist=m.group(1); continue
    if l[0][3]=='क्र.' : continue
    if div is None: continue
    num=[w for w in l if w[0]<75 and all(ch in DIG for ch in w[3])]
    if num:
      flush(); cur={'d':len(divs)-1,'j':dist,'n':num[0][3],'t':[],'e':[]}
    if cur is None: continue
    for w in l:
      if w[0]<75: continue
      if w[0]<350: cur['t'].append(w[3])
      elif w[0]<515: cur['e'].append(w[3])
  # exam text can start a few pts above num; handled because num line grouping tol 3 — check
flush()
print(len(items),divs)
json.dump(items,open('raw.json','w'),ensure_ascii=False)
for it in items[:5]+items[-3:]: print(it['j'],it['n'],' '.join(it['t']),'||',' '.join(it['e']))
