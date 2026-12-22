// 3740: Change Book offers every Business Partner and DK English level with its full name, each in its own group, and sends the right code.
// Usage: node tools/test-bookpick-3740.js app.html  (true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Book list check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Book list: ' + m); } };
  try{ const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { mgr: true, pres: true, me: { name: 'Test' }, today: '2026-12-22' }; document.body.classList.add('is-mgr'); document.getElementById('app').classList.remove('hide');
      STU = { code: 'ST-2099-001', s: { name: 'Sample', book: 'DKEnglishLevel1' }, cls: [{ teacher: 'Pam', book: 'DKEnglishLevel1', start: new Date(Date.now() + 864e5).toISOString() }] };
      cbOpen('ST-2099-001'); const sb = document.getElementById('sheetBody'); sb.dataset.f84 = '1'; run3002(); await W(1800);
      const G = {}; let h = ''; sb.querySelectorAll('.gx-c > *').forEach(x => { if(x.classList.contains('gx02h')) h = x.textContent; else (G[h] = G[h] || []).push(x.textContent.trim()); });
      const bt = [...sb.querySelectorAll('.gx-c button')].find(x => x.textContent.trim() === 'Business Partner A2+'); if(bt) bt.click(); return { G, v: document.getElementById('cbB').value }; });
    need((r.G['Business Partner'] || []).join('|') === 'Business Partner A1|Business Partner A2|Business Partner A2+|Business Partner B1|Business Partner B1+|Business Partner B2|Business Partner B2+', 'Business Partner: ' + r.G['Business Partner']);
    need((r.G['DK English'] || []).length === 4, 'DK English: ' + r.G['DK English']); need((r.G['Oxford Discover'] || []).length === 7 && (r.G['Reading Explorer'] || []).length === 4, 'Oxford Discover / Reading Explorer not in their groups: ' + JSON.stringify(r.G)); need(!r.G.Other, 'left under Other: ' + r.G.Other); need(r.v === 'BusinessPartnerA2P', 'A2+ sends ' + r.v);
  } finally { await b.close(); }
  if(!bad) console.log('ok   Book list: every Business Partner and DK English level is offered, in its own group, with its full name');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
