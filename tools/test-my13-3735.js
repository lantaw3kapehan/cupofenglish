// 3735: Operations sees her own 13th month as a card on My pay when the President switched it on; nothing when it is off; the President never sees the card there.
const path = require('path');
module.exports = async function(file){ let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI) return true; console.log('My 13th month check skipped'); return false; }
  const b = await chromium.launch(), bad = [];
  try{ for(const [nm, shown, pres] of [['on', true, false], ['off', false, false], ['president', true, true]]){
    const p = await b.newPage({ viewport: { width: 1366, height: 900 } }), ops = [];
    await p.route('**/*', r => { const u = r.request().url(); if(u.startsWith('file:')) return r.continue(); if(/coe-13th/.test(u)){ ops.push(JSON.parse(r.request().postData()).op); const me = { person: 'Test', fixed: false, rate: 500, upto: 11, basicTotal: 24000, penaltyTotal: 1200, total: 22800, pay: 1900, estimated: false, adj: 0, paid_on: '2026-12-19', months: [{ m: 12, y: 2025, rates: [{ r: 500, d: 24, amt: 12000 }], basic: 12000, src: 'records' }, { m: 1, y: 2026, rates: [{ r: 500, d: 24, amt: 12000 }], basic: 12000, src: 'records' }] };
      return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify(shown ? { ok: true, year: 2026, shown: true, me } : { ok: true, year: 2026, shown: false }) }); } return r.abort(); });
    await p.addInitScript(() => localStorage.setItem('coe.token', 'x'.repeat(40))); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async pres => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { mgr: true, pres, today: new Date().toISOString().slice(0, 10), me: { name: pres ? 'CupOfEnglish' : 'Test' }, schedule: [], students: [] }; try{ render(); }catch(e){} await W(2500);
      MYP = { has: true, name: 'Test', month: '2026-12', pay: [{ m: '2026-12', month: 'December 2026', base: 9000, lessonPay: 0, net: 9000, gov: 0, deduct: 0, bonus: 0 }], adj: [] }; try{ go('mypay'); }catch(e){} renderMyPay(); await W(1200); renderMyPay(); await W(300);
      const c = document.querySelectorAll('#v-mypay .my13'), o = { n: c.length, txt: c[0] ? c[0].innerText : '', vis: !!(c[0] && c[0].offsetHeight) }; return o; }, pres);
    if(nm === 'on'){ if(r.n !== 1 || !r.vis || !/₱1,900\.00/.test(r.txt) || !/Paid on 19 December 2026/.test(r.txt)) bad.push('on: ' + JSON.stringify(r)); if(process.env.SHOT) await p.screenshot({ path: process.env.SHOT });
      const sh = await p.evaluate(async () => { t2062my(); await new Promise(r => setTimeout(r, 400)); return (document.querySelector('#sheetBody .t13') || {}).innerText || ''; }); if(!/13th month \(÷ 12\)/.test(sh) || !/Administrative penalties/.test(sh)) bad.push('breakdown: ' + sh.slice(0, 80)); if(process.env.SHOT) await p.screenshot({ path: process.env.SHOT.replace('.png', 'b.png') }); }
    else if(r.n) bad.push(nm + ': the card shows'); await p.close(); } } finally { await b.close(); }
  bad.forEach(x => console.error('My 13th month: ' + x)); if(!bad.length) console.log('My 13th month OK · card and breakdown on My pay when switched on, nothing when off'); return bad.length > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
