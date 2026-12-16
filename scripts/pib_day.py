import sys, re, html, json, urllib.request, urllib.parse, http.cookiejar, os
URL="https://www.pib.gov.in/allRel.aspx?reg=1&lang=9"
cj=http.cookiejar.CookieJar(); op=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
op.addheaders=[("User-Agent","Mozilla/5.0")]
def get(data=None):
    r=op.open(URL, data=urllib.parse.urlencode(data).encode() if data else None, timeout=60); return r.read().decode('utf-8','replace')
def fields(p):
    f={}
    for m in re.finditer(r'<input[^>]*type="hidden"[^>]*>',p):
        n=re.search(r'name="([^"]+)"',m.group(0)); v=re.search(r'value="([^"]*)"',m.group(0))
        if n: f[n.group(1)]=html.unescape(v.group(1)) if v else ""
    for s in re.finditer(r'<select name="([^"]+)".*?</select>',p,re.S):
        sel=re.search(r'<option selected="selected" value="([^"]*)"',s.group(0))
        f[s.group(1)]=sel.group(1) if sel else ""
    return f
def post(p,target,**ch):
    f=fields(p); f.update(ch); f["__EVENTTARGET"]=target; f["__EVENTARGUMENT"]=""; return get(f)
def items(p):
    out=[]
    for m in re.finditer(r'<a[^>]*href=[\'"]([^\'"]*PRID=(\d+)[^\'"]*)[\'"][^>]*>(.*?)</a>',p,re.S):
        t=re.sub(r'<[^>]+>','',m.group(3)); t=html.unescape(re.sub(r'\s+',' ',t)).strip()
        if t: out.append((m.group(2),t))
    return out
y,mo,d=map(int,sys.argv[1].split('-'))
P="ctl00$ContentPlaceHolder1$"
p=get()
p=post(p,P+"ddlYear",**{P+"ddlYear":str(y)})
p=post(p,P+"ddlMonth",**{P+"ddlMonth":str(mo)})
p=post(p,P+"ddlday",**{P+"ddlday":str(d)})
m=re.search(r'Displaying\s*(\d+)',p)
print(json.dumps({"date":sys.argv[1],"n":m.group(1) if m else None,"items":items(p)},ensure_ascii=False))
