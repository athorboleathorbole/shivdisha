import re, sys, os, json, time, subprocess, urllib.request, html
OUT=sys.argv[1]; months=sys.argv[2:]   # e.g. 2026-07
os.makedirs(OUT,exist_ok=True)
UA={"User-Agent":"Mozilla/5.0"}
def get(u,binary=False):
    for k in range(4):
        try:
            r=urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
            return r if binary else r.decode('utf-8','replace')
        except Exception as e:
            time.sleep(5*(k+1)); err=e
    print('ERR',u,err,flush=True); return b'' if binary else ''
MON={m:i for i,m in enumerate(['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],1)}
import calendar
for ym in months:
    y,m=map(int,ym.split('-')); last=calendar.monthrange(y,m)[1]
    for q in ['Marathi+','pune+']:
        rows=[]; page=1
        while True:
            base=f"https://newsonair.gov.in/{'page/%d/'%page if page>1 else ''}?s={q}&date_from={ym}-01&date_to={ym}-{last:02d}&post_type="
            p=get(base); arts=re.findall(r'<article class="([^"]*)".*?</article>',p,re.S)
            blocks=re.findall(r'<article class="([^"]*)"(.*?)</article>',p,re.S)
            if not blocks: break
            for cls,body in blocks:
                d=re.search(r'(\d{1,2}) (\w{3}) (\d{4}) \| (\d{3,4})',body); pdf=re.search(r'href="([^"]+\.pdf)"',body)
                if not d or not pdf: continue
                date=f"{d.group(3)}-{MON[d.group(2)]:02d}-{int(d.group(1)):02d}"
                rows.append(dict(date=date,time=d.group(4).zfill(4),cls=cls,pdf=pdf.group(1)))
            page+=1; time.sleep(1)
            if page>25: break
        json.dump(rows,open(f"{OUT}/{ym}_{q.strip('+')}_list.json","w"),indent=0)
        # pick per day
        best={}
        for r in rows:
            c=r['cls']
            if q=='Marathi+':
                if 'bulletins-language-marathi' not in c or 'city-marathi' not in c: continue
                pr={'2005':0,'1330':1,'0830':2}.get(r['time'],9)
            else:
                if 'bulletins-language-marathi' not in c or 'pune' not in c: continue
                pr={'1800':0,'0710':1}.get(r['time'],5)
            best.setdefault(r['date'],[]).append((pr,r))
        for k,cands in sorted(best.items()):
            fn=f"{OUT}/{'M' if q=='Marathi+' else 'P'}_{k}.txt"
            if os.path.exists(fn) and os.path.getsize(fn)>300:
                # re-fetch only if a better (later/full) bulletin is now listed than the one saved
                PR={'2005':0,'1330':1,'0830':2} if q=='Marathi+' else {'1800':0,'0710':1}
                try: old=PR.get(open(fn).readline().split()[2],9)
                except Exception: old=9
                if old<=min(p for p,_ in cands): continue
            for pr,r in sorted(cands,key=lambda x:x[0]):
                b=get(r['pdf'],True)
                if not b: continue
                open('/tmp/_a.pdf','wb').write(b)
                t=subprocess.run(['pdftotext','-layout','/tmp/_a.pdf','-'],capture_output=True).stdout.decode('utf-8','replace')
                time.sleep(1)
                if len(t.strip())>500 or pr>=5: break
            open(fn,'w').write(f"# {k} {r['time']} {r['pdf']}\n"+t)
            print(fn,len(t),flush=True)
        print('DONE',ym,q,len(rows),len(best),flush=True)
