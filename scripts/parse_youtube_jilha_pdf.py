import re,html,json
s=open('w.html').read()
DIG='०१२३४५६७८९'
items=[];divs=[];dist=None;cur=None;junk=[]
def flush():
  global cur
  if cur: items.append(cur); cur=None
for pi,p in enumerate(re.findall(r'<page.*?</page>',s,re.S)):
  ws=[(float(a),(float(b)+float(c))/2,html.unescape(t)) for a,b,c,t in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="[\d.]+" yMax="([\d.]+)">(.*?)</word>',p)]
  ws.sort(key=lambda w:(round(w[1]),w[0]))
  lines=[]
  for w in ws:
    if lines and abs(lines[-1][0]-w[1])<5: lines[-1][1].append(w)
    else: lines.append([w[1],[w]])
  for y,l in lines:
    l.sort(key=lambda w:w[0]); full=' '.join(w[2] for w in l)
    if pi==0: continue
    m=re.match(r'^[०-९]+\. (.+?) महसूल विभाग \(',full)
    if m: flush(); divs.append(m.group(1)); continue
    m=re.match(r'^(.+?) \([०-९]+ वन-लाइनर्स\)$',full)
    if m and l[0][0]<50: flush(); dist=m.group(1); continue
    if l[0][2]=='क्र.' or full.startswith('YouTube') : continue
    if not divs: continue
    num=[w for w in l if w[0]<75 and all(ch in DIG for ch in w[2])]
    if num: flush(); cur={'d':len(divs)-1,'j':dist,'t':[],'e':[]}
    if cur is None: junk.append(full); continue
    for w in l:
      if w[0]<75: continue
      if w[0]<330: cur['t'].append(w[2])
      elif w[0]<450: cur['e'].append(w[2])
flush()
print(len(items),divs); print('junk',junk[:10])
json.dump(items,open('raw.json','w'),ensure_ascii=False)
