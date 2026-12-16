// Monthly current-affairs PDF: data/pdf/chalu-YYYY-MM.pdf from data/dainik.json (+ that month's dainik_quiz MCQs).
// Usage: node month_pdf.js [YYYY-MM ...]   (no args = current month and previous month). Writes data/pdf/index.json too.
const fs = require('fs'), path = require('path'); const { chromium } = require('playwright');
const D = '/mnt/project-files/student-portal/data/';
const g = JSON.parse(fs.readFileSync(D + 'dainik.json', 'utf8'));
let dq = { days: [] }; try { dq = JSON.parse(fs.readFileSync(D + 'dainik_quiz.json', 'utf8')); } catch (e) {}
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MR = ['जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून', 'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर'];
const fD = new Intl.DateTimeFormat('mr-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const items = g.categories.flatMap((c) => c.items).filter((x) => x[2]);
const ym = (d) => d.slice(0, 7);
let months = process.argv.slice(2);
if (!months.length) { const now = new Date(Date.now() + 5.5 * 3600e3); const a = now.toISOString().slice(0, 7); now.setUTCDate(1); now.setUTCMonth(now.getUTCMonth() - 1); months = [a, now.toISOString().slice(0, 7)]; }
if (months[0] === 'all') months = [...new Set(items.map((x) => ym(x[2])))];
const html = (m) => {
  const [y, mo] = m.split('-').map(Number); const title = `${MR[mo - 1]} ${y}`;
  const its = items.filter((x) => ym(x[2]) === m); const days = [...new Set(its.map((x) => x[2]))].sort().reverse();
  const qs = dq.days.filter((d) => ym(d.date) === m).sort((a, b) => (a.date < b.date ? 1 : -1)).flatMap((d) => d.qs);
  let n = 0;
  const body = days.map((d) => `<h2>${esc(fD.format(new Date(d + 'T00:00:00Z')))}</h2><ol start="${n + 1}">${its.filter((x) => x[2] === d).map((x) => { n++; return `<li>${esc(x[0])}${x[1] ? ' – <b>' + esc(x[1]) + '</b>' : ''}</li>`; }).join('')}</ol>`).join('');
  const quiz = qs.length ? `<h1 class="pb">सराव प्रश्न (${qs.length})</h1><ol class="q">${qs.map((q) => `<li>${esc(q.q)}<div class="o">${q.o.map((o, k) => `<span>(${'अबकड'[k]}) ${esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>
    <h2>उत्तरसूची</h2><p class="key">${qs.map((q, i) => `${i + 1}–(${'अबकड'[q.a]})`).join(' &nbsp; ')}</p>` : '';
  return { title, n: its.length, q: qs.length, doc: `<!doctype html><html lang="mr"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&display=block">
<style>@page{size:A4;margin:16mm 14mm 18mm}body{font-family:Mukta,sans-serif;font-size:11.5pt;line-height:1.55;color:#222}
.cov{border-bottom:3px solid #e8590c;margin-bottom:10px;padding-bottom:6px}.cov h1{color:#c2410c;margin:0;font-size:22pt}.cov p{margin:2px 0;color:#555}
h1{color:#c2410c}h2{font-size:13pt;color:#fff;background:#e8590c;padding:3px 10px;border-radius:4px;margin:14px 0 6px;break-after:avoid}
ol{margin:0;padding-left:28px}li{margin:0 0 6px;break-inside:avoid}.pb{break-before:page}.o{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;color:#333}
.key{line-height:2;word-spacing:2px}</style></head><body>
<div class="cov"><h1>दैनंदिन चालू घडामोडी – ${title}</h1><p>विद्यार्थी दिशा पोर्टल · स्पर्धा परीक्षांसाठी मासिक संकलन · एकूण ${its.length} नोंदी${qs.length ? ', ' + qs.length + ' सराव प्रश्न' : ''}</p></div>${body}${quiz}</body></html>` };
};
(async () => {
  fs.mkdirSync(D + 'pdf', { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage();
  let idx = []; try { idx = JSON.parse(fs.readFileSync(D + 'pdf/index.json', 'utf8')).files; } catch (e) {}
  for (const m of months) {
    const h = html(m); if (!h.n) { console.log('skip', m); continue; }
    await p.setContent(h.doc, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
    const ok = await p.evaluate(() => document.fonts.check('16px Mukta', 'क')); if (!ok) throw new Error('font Mukta not loaded');
    const f = `chalu-${m}.pdf`;
    await p.pdf({ path: D + 'pdf/' + f, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8pt;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
    idx = idx.filter((x) => x.m !== m); idx.push({ m, t: h.title, f, n: h.n, q: h.q, kb: Math.round(fs.statSync(D + 'pdf/' + f).size / 1024) });
    console.log('wrote', f, h.n, 'items', h.q, 'qs');
  }
  idx.sort((a, b) => (a.m < b.m ? 1 : -1));
  fs.writeFileSync(D + 'pdf/index.json', JSON.stringify({ asOf: new Date().toISOString().slice(0, 10), files: idx }));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
