// 3713: a Credit line on a payment confirmation (Emma: Winter Reading not finished, 25.5 × ¥63) comes off the total (¥4,500 − ¥1,606.50 = ¥2,893.50).
// Stubbed coe-invoice; made-up student. Usage: node tools/test-credit-3713.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Credit line check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage();
    const P = [ { code: 'RKT-P60', name: 'Regular Kids & Teens Professional Package', zh: '60节课', descr: 'One-to-One English Language Program\n60 Units (1 Unit = 50 Minutes)', category: 'Young Learner English', units: 60, rate: 75, free: false, bonus_units: 8, extras: [], sort: 12 },
      { code: 'BONUS', name: 'Bonus Units', zh: '赠送{n}节课', descr: 'Included at No Additional Cost\n(1 Unit = 50 Minutes)', category: 'Complimentary Services', units: 0, rate: 0, free: true, bonus_units: 0, extras: [], sort: 90 },
      { code: 'CREDIT', name: 'Credit · unfinished program', zh: '抵扣 · 未完成课程', descr: 'Lessons not taken from an earlier program, deducted from this payment', category: 'Credit', units: 0, rate: 0, free: false, bonus_units: 0, extras: [], sort: 99 } ];
    await p.route('**/*', r => { const u = r.request().url(); if(/coe-invoice/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, products: P, next: 9999, profile: null, student: { code: 'ST-2099-001', en: 'Test', zh: '', books: [] }, recent: [], students: [] }) }); return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); try{ TOKEN = 'x'.repeat(40); }catch(e){} D = { mgr: true, pres: true, me: { name: 'Test' } };
      try{ await ivOpen('ST-2099-001'); }catch(e){ return { err: e.message }; } await W(800);
      const sel = document.querySelector('#ivLines .ln select'); if(sel){ sel.value = 'RKT-P60'; sel.dispatchEvent(new Event('change')); } await W(300);
      ivAdd(); await W(200); const n = document.querySelectorAll('#ivLines .ln').length - 1; ivLine(n, 'pcode', 'CREDIT'); await W(200); ivLine(n, 'qty', '25.5'); ivLine(n, 'rate', '63'); ivLine(n, 'prog', 'Winter Reading Program'); await W(600);
      const ln = document.querySelectorAll('#ivLines .ln')[n], v = (document.querySelector('#ivM .iv-v') || {}).innerText || '', f = (document.querySelector('#ivM .iv-f') || {}).innerText || '';
      return { line: ln ? ln.innerText : '', prev: v, form: f }; });
    if(r.err){ bad++; console.error('Credit line: ' + r.err); }
    else { if(!/−¥1,606\.50/.test(r.line)){ bad++; console.error('Credit line: amount not shown as a minus: ' + JSON.stringify(r.line.slice(0, 200))); }
      if(!/2,893\.50/.test(r.prev) || !/Credit · Winter Reading Program/.test(r.prev)){ bad++; console.error('Credit line: preview total/name wrong: ' + JSON.stringify(r.prev.slice(-600))); } }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Credit line: unfinished Winter Reading lessons come off the payment confirmation total (4,500 − 1,606.50 = 2,893.50)');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
