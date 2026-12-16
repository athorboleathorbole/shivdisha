import sys, os, re, json, time, html, datetime, urllib.request, urllib.parse, http.cookiejar
OUT=sys.argv[1]; start=datetime.date.fromisoformat(sys.argv[2]); end=datetime.date.fromisoformat(sys.argv[3])
os.makedirs(OUT,exist_ok=True)
URL="https://www.pib.gov.in/allRel.aspx?reg=1&lang=9"; P="ctl00$ContentPlaceHolder1$"
def opener():
    cj=http.cookiejar.CookieJar(); o=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj)); o.addheaders=[("User-Agent","Mozilla/5.0")]; return o
def fetch(o,url,data=None):
    for k in range(4):
        try: return o.open(url,data=urllib.parse.urlencode(data).encode() if data else None,timeout=60).read().decode('utf-8','replace')
        except Exception as e: err=e; time.sleep(5*(k+1))
    print('ERR',url,err,flush=True); return ''
def fields(p):
    f={}
    for m in re.finditer(r'<input[^>]*type="hidden"[^>]*>',p):
        n=re.search(r'name="([^"]+)"',m.group(0)); v=re.search(r'value="([^"]*)"',m.group(0))
        if n: f[n.group(1)]=html.unescape(v.group(1)) if v else ""
    for s in re.finditer(r'<select name="([^"]+)".*?</select>',p,re.S):
        sel=re.search(r'<option selected="selected" value="([^"]*)"',s.group(0)); f[s.group(1)]=sel.group(1) if sel else ""
    return f
def post(o,p,t,**ch):
    f=fields(p); f.update(ch); f["__EVENTTARGET"]=t; f["__EVENTARGUMENT"]=""; return fetch(o,URL,f)
def items(p):
    out=[]
    for m in re.finditer(r'<a[^>]*href=[\'"]([^\'"]*PRID=(\d+)[^\'"]*)[\'"][^>]*>(.*?)</a>',p,re.S):
        t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',m.group(3)))).strip()
        if t: out.append((m.group(2),t))
    return out
def body(o,prid):
    p=fetch(o,f"https://www.pib.gov.in/PressReleasePage.aspx?PRID={prid}")
    p=re.sub(r'<(script|style)[^>]*>.*?</\1>','',p,flags=re.S)
    t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',p)))
    i=t.find('Posted On'); 
    if i<0: return ''
    j=t.find('(Release ID',i); 
    return t[i:j if j>0 else i+2500][:2500]
d=start
while d<=end:
    fn=f"{OUT}/{d.isoformat()}.json"
    if not os.path.exists(fn) or d>=datetime.date.today()-datetime.timedelta(days=2):  # recent days: always refetch (releases keep coming in)
        o=opener(); p=fetch(o,URL)
        p=post(o,p,P+"ddlYear",**{P+"ddlYear":str(d.year)})
        p=post(o,p,P+"ddlMonth",**{P+"ddlMonth":str(d.month)})
        p=post(o,p,P+"ddlday",**{P+"ddlday":str(d.day)})
        its=items(p); rec=[]
        for prid,t in its:
            rec.append({"prid":prid,"title":t,"body":body(o,prid)}); time.sleep(0.3)
        json.dump(rec,open(fn,'w'),ensure_ascii=False)
        print(d,len(rec),flush=True)
    d+=datetime.timedelta(days=1)
print('DONE',flush=True)
