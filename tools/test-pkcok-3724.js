// 3724: Overview › Package numbers to check · a line already checked stays closed, and a closed package with nothing left is not a reason (Emma).
// Usage: node tools/test-pkcok-3724.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Package check OK skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage();
    await p.addInitScript(() => { window.__h = t => { let h1 = 1779033703, h2 = 3144134277, h3 = 1013904242, h4 = 2773480762; for(let i = 0, k; i < t.length; i++){ k = t.charCodeAt(i); h1 = h2 ^ Math.imul(h1 ^ k, 597399067); h2 = h3 ^ Math.imul(h2 ^ k, 2869860233); h3 = h4 ^ Math.imul(h3 ^ k, 951274213); h4 = h1 ^ Math.imul(h4 ^ k, 2716044179); }
      h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067); h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233); h3 = Math.imul(h1 ^ (h3 >>> 17), 951274213); h4 = Math.imul(h2 ^ (h4 >>> 19), 2716044179); return [h1 ^ h2 ^ h3 ^ h4, h2 ^ h1, h3 ^ h1, h4 ^ h1].map(x => (x >>> 0).toString(16).padStart(8, '0')).join(''); };
      try{ localStorage.setItem('coe.pk3646', JSON.stringify([{ row: 116, code: 'ST-2099-016', name: 'Emma', teacher: 'Julia', invoice: 'PaymentConfirmation1796_Emma', paid: '2026-12-19', start: '2026-01-28', pre: 4.5, available: 0 },
        { row: 140, code: 'ST-2099-097', name: 'Candy', teacher: 'Kat', invoice: 'Invoice1735_Candy.pdf', paid: '2026-10-08', start: '2026-09-10', pre: 4.5, available: 12.5 },
        { row: 317, code: 'ST-2099-034', name: 'Alisa', teacher: 'Daniela', invoice: 'Invoice_Alisa', paid: '2026-09-21', start: '2025-01-08', pre: 23, available: 11.5 }]));
        const ok = {}; ok[window.__h('pkc:140:invoice1735_candy')] = { at: '2026-12-19' }; localStorage.setItem('coe.ok3724', JSON.stringify(ok)); }catch(e){} });
    await p.route('**/*', r => { const u = r.request().url(); if(/functions\/v1\/coe$/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, docs: { 'mgmt:enginecheck': { data: { items: [], resolved: [] } } } }) }); return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(800);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { mgr: true, pres: true, me: { name: 'Test' } }; try{ TOKEN = 'x'.repeat(40); }catch(e){}
      window.pkcDb = async () => ({ src: 'db', rows: JSON.parse(localStorage.getItem('coe.pk3646')) });
      AT = { cols: ['row', 'code', 'active'], rows: [[116, 'ST-2099-016', false], [140, 'ST-2099-097', true], [317, 'ST-2099-034', true]] };
      let h = document.getElementById('v-home'); if(!h){ h = document.createElement('div'); h.id = 'v-home'; document.body.appendChild(h); }
      await W(2500); window.dispatchEvent(new HashChangeEvent('hashchange')); await W(800); const box = document.getElementById('ec3447'); return box ? box.textContent : ''; });
    if(/Emma/.test(r)){ bad++; console.error('Package check OK: Emma (closed package, 0 left) is still listed'); }
    if(/Candy/.test(r)){ bad++; console.error('Package check OK: Candy, already checked, is still listed'); }
    if(!/Alisa/.test(r)){ bad++; console.error('Package check OK: Alisa (open) is missing · ' + r.slice(0, 160)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Package check OK: a checked line stays closed, a closed package with 0 left is not listed, an open one still is');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
