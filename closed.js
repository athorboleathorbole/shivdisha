export { Hub, Student, Room, Tally } from "./worker.js";
const PAGE = `<!doctype html><html lang="mr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#c2500a"><title>शिवदिशा</title><body style="font-family:Mukta,'Noto Sans Devanagari',system-ui,sans-serif;display:grid;place-items:center;min-height:90vh;margin:0;background:#fff8f1;color:#2a1709;text-align:center;padding:16px"><div style="background:#fff;border:1px solid #f1dcc6;border-top:6px solid #c2500a;border-radius:16px;padding:28px 24px;max-width:460px"><h1 style="margin:0;color:#c8460a;font-size:2.6rem;line-height:1.5">शिवदिशा</h1><p style="margin:0 0 14px;color:#6e5643;font-style:italic">विद्यार्थ्याच्या आयुष्याला योग्य दिशादर्शक पोर्टल</p><p style="font-size:1.4rem;font-weight:700;margin:0;color:#c2500a">पोर्टल लवकरच आपल्या सेवेत</p></div></body></html>`;
export default {
  async fetch() { return new Response(PAGE, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "retry-after": "86400" } }); },
  async scheduled() {}
};
