// 3662 (Operations check 17 Dec 2026: Notices & requests drew its 90 lines again 15 s after opening, with nothing new):
// swr draws the saved copy at once and the fresh answer only when it differs. Also: To do's open lines do not repeat their summary.
// Synthetic data only. Usage: node tools/test-swr-same-3662.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Same-answer check could not run'); return true; } console.log('Same-answer check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    const p = await browser.newPage();
    await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { if(typeof swr !== 'function' || typeof keep !== 'function') return { err: 'no swr' };
      const run = async (fresh) => { keep('t3662', { a: 1, L: [1, 2, 3] }); let n = 0, got = null; await swr('t3662', async () => fresh, v => { got = v; }, () => n++); return { n, got }; };
      const same = await run({ a: 1, L: [1, 2, 3] }), diff = await run({ a: 2, L: [1, 2, 3] });
      /* 3663: the page already drew this exact copy, so opening again draws nothing until something changes */
      keep('t3663', { z: 1 }); let m = 0; await swr('t3663', async () => ({ z: 1 }), () => {}, () => m++); const first = m; await swr('t3663', async () => ({ z: 1 }), () => {}, () => m++); const again = m - first; await swr('t3663', async () => ({ z: 2 }), () => {}, () => m++); const changed = m - first - again;
      const css = [...document.styleSheets].some(s => { try{ return [...s.cssRules].some(x => /#v-mtoday \.dk-it\.open > \.dk-rw \.dk-s/.test(x.cssText) && /display: none/.test(x.cssText)); }catch(e){ return false; } });
      return { same, diff, css, first, again, changed }; });
    if(r.err){ bad++; console.error('Same answer: ' + r.err); }
    else {
      if(r.same.n !== 1 || !r.same.got){ bad++; console.error('Same answer: an unchanged answer was drawn again · ' + JSON.stringify(r.same)); }
      if(r.diff.n !== 1 || r.diff.got.a !== 2){ bad++; console.error('Same answer: a changed answer was not drawn · ' + JSON.stringify(r.diff)); }
      if(r.first !== 1 || r.again !== 0 || r.changed !== 1){ bad++; console.error('Same answer (3663): drawn ' + r.first + ' / again ' + r.again + ' / after a change ' + r.changed + ' (want 1 / 0 / 1)'); }
      if(!r.css){ bad++; console.error('To do: an open line still repeats its summary'); }
    }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   an unchanged answer is not drawn twice; a changed one is; To do lines do not repeat their summary when open');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
