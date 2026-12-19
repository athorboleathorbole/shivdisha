export { Hub } from "./worker.js";
const PAGE = `<!doctype html><html lang="mr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>शिवदिशा</title><body style="font-family:sans-serif;display:grid;place-items:center;min-height:90vh;margin:0;background:#fff8f1;color:#5a2a00;text-align:center;padding:16px"><div><h1>शिवदिशा</h1><p style="font-size:1.4rem;font-weight:700">पोर्टल लवकरच आपल्या सेवेत</p></div></body></html>`;
export default {
  async fetch() { return new Response(PAGE, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "retry-after": "86400" } }); },
  async scheduled() {}
};
