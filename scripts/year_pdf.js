// Annual subject-wise current-affairs PDF: data/pdf/chalu-YYYY-varshik.pdf from data/chalu2026.json (+ data/pdf/varshik.json).
// Usage: node year_pdf.js [dataDir]   (default /mnt/project-files/student-portal/data/)
const fs = require('fs'); const { chromium } = require('playwright');
const D = (process.argv[2] || '/mnt/project-files/student-portal/data/').replace(/\/?$/, '/');
const g = JSON.parse(fs.readFileSync(D + 'chalu2026.json', 'utf8'));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cats = g.categories.filter((c) => !['who', 'es26'].includes(c.id) && c.items.length);
const n = cats.reduce((a, c) => a + c.items.length, 0);
const yr = (g.asOf || '2026').slice(0, 4);
const toc = cats.map((c, i) => `<li>${i + 1}. ${esc(c.name)} <span>(${c.items.length})</span></li>`).join('');
const body = cats.map((c, i) => `<h2>${i + 1}. ${esc(c.name)}</h2><ol>${c.items.map((x) => `<li>${esc(x[0])}${x[1] ? ' – <b>' + esc(x[1]) + '</b>' : ''}</li>`).join('')}</ol>`).join('');
const doc = `<!doctype html><html lang="mr"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;700&display=block">
<style>@page{size:A4;margin:16mm 14mm 18mm}body{font-family:Mukta,sans-serif;font-size:11.5pt;line-height:1.55;color:#222}
.cov{border-bottom:3px solid #e8590c;margin-bottom:10px;padding-bottom:6px}.cov h1{color:#c2410c;margin:0;font-size:22pt}.cov p{margin:2px 0;color:#555}
.toc{columns:2;list-style:none;padding:0;margin:8px 0 0}.toc li{margin:0 0 3px}.toc span{color:#888}
h2{font-size:13pt;color:#fff;background:#e8590c;padding:3px 10px;border-radius:4px;margin:14px 0 6px;break-after:avoid}
ol{margin:0;padding-left:28px}li{margin:0 0 6px;break-inside:avoid}</style></head><body>
<div class="cov"><h1>चालू घडामोडी ${yr}: विषयवार वार्षिक संकलन</h1><p>विद्यार्थी दिशा पोर्टल · स्पर्धा परीक्षांसाठी · एकूण ${n} नोंदी · ${cats.length} विषय · अद्ययावत: ${esc(g.asOf || '')}</p>
<ul class="toc">${toc}</ul></div>${body}</body></html>`;
(async () => {
  fs.mkdirSync(D + 'pdf', { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(doc, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const ok = await p.evaluate(() => document.fonts.check('16px Mukta', 'क')); if (!ok) throw new Error('font Mukta not loaded');
  const f = `chalu-${yr}-varshik.pdf`;
  await p.pdf({ path: D + 'pdf/' + f, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font-size:8pt;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>' });
  const kb = Math.round(fs.statSync(D + 'pdf/' + f).size / 1024);
  fs.writeFileSync(D + 'pdf/varshik.json', JSON.stringify({ asOf: new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10), y: yr, f, n, cats: cats.length, kb }));
  console.log('wrote', f, n, 'items', kb, 'KB');
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
