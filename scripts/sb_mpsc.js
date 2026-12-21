// स्मार्ट भरती विभाग: MPSC च्या अधिकृत याद्यांमधील नवीन नोंदी शोधते (शुद्धिपत्रके, निकाल, उत्तरतालिका, घोषणा).
// वापर: node scripts/sb_mpsc.js   (Playwright लागते). data/smart_bharti.json मधील सर्वात नवीन MPSC तारखेनंतरच्या ओळी छापते.
// त्या ओळी मराठीत रूपांतरित करून data/smart_bharti.json च्या "status" मध्ये जोडा:
//   {t: "corr"|"notice"|"result"|"key"|"admit", d: "YYYY-MM-DD", o: "MPSC", ti: "<मराठी शीर्षक>", u: "<खालील यादीचे पान>", adv: "017/2026"}
// आणि asOf बदला. 120 दिवसांपेक्षा जुन्या नोंदी काढून टाका. फक्त अधिकृत शासकीय दुवे वापरा.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const S = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/smart_bharti.json'), 'utf8'));
const last = S.status.filter((x) => x.o === 'MPSC' && x.d).map((x) => x.d).sort().pop() || '2000-01-01';
const PAGES = { 'https://mpsc.gov.in/adv_notification/8': 'corr/notice', 'https://mpsc.gov.in/result_of_exam/11': 'result', 'https://mpsc.gov.in/answer_keys_of_examinations/45': 'key', 'https://mpsc.gov.in/announcement_and_circular/4': 'notice/result' };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  for (const [u, t] of Object.entries(PAGES)) {
    try { await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }); await p.waitForTimeout(1500); } catch (e) { console.log('ERR', u); continue; }
    const rows = await p.$$eval('table tr', (trs) => trs.map((r) => r.innerText.replace(/\s+/g, ' ').trim()));
    for (const r of rows) { const m = r.match(/(\d{2})-(\d{2})-(\d{4})\s*$/); if (!m) continue; const iso = `${m[3]}-${m[2]}-${m[1]}`; if (iso > last) console.log(`[${t}] ${iso} | ${u} | ${r}`); }
  }
  await b.close();
})();
