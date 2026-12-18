// 3646 (Misty 17 Dec: one case that lists all its reasons) + 3642b (real engine items carry only the invoice file):
//  - a payment flagged by the engine AND by Package Check ("renewed by hand") is ONE Overview case with both reasons and the no-silent-change line;
//  - a Package Check row the engine did not flag becomes its own case, so the two screens agree on the count;
//  - Package Check says "Also on Overview" for the shared payment;
//  - "Review payment" on a real-shaped item (PaymentConfirmation9001_…) finds "#9001" in that payment's month.
// Synthetic data only. Usage: node tools/test-onecase-3646.js app.html   (returns true when it FAILED)
const path = require('path');
const ENG = [{ k: 'e1', kind: 'payment_no_package', code: 'PaymentConfirmation9001_Sample Family', name: 'Sales', why: 'Payment of 20 Nov (30 lessons) matches no student package.', x: { sale: 'uuid-1', cands: [] } }];
const PKC = [{ row: 11, code: 'ST-2099-001', name: 'Sample Kid', teacher: 'Kat', invoice: 'PaymentConfirmation9001_Sample Family.pdf', paid: '2026-11-20', start: '2026-09-01', pre: 7, available: 20 },
             { row: 12, code: 'ST-2099-002', name: 'Other Kid', teacher: 'Pam', invoice: 'PaymentConfirmation9002_Other.pdf', paid: '2026-12-01', start: '2026-10-01', pre: 2, available: 28 },
             { row: 13, code: 'ST-2099-001', name: 'Sample Kid', teacher: 'Helperteacher', invoice: 'PaymentConfirmation9001_Sample Family.pdf', paid: '2026-11-20', start: '2026-09-01', pre: 5, available: '' }];   /* 3690: a helper teacher's row has no package of its own */
const SALES = [{ d: '2026-11-20', t: 'Sample Family', inv: '9001', src: 'Direct', a: 1000, key: '2026-11-20|PaymentConfirmation9001_Sample Family.pdf', n: 2 }, { d: '2026-12-03', t: 'Another', inv: '9002', src: 'Direct', a: 500, key: '2026-12-03|x.pdf', n: 1 }];
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('One-case check could not run'); return true; } console.log('One-case check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    const errs = []; page.on('pageerror', e => { if(/3646|3642|ec3452|merge/.test(String(e.stack || e))) errs.push(String(e).slice(0, 200)); });
    await page.addInitScript(([L, P]) => { try{ localStorage.setItem('coe.ec3447', JSON.stringify({ L, R: [] })); localStorage.setItem('coe.pk3646', JSON.stringify(P)); }catch(e){} }, [ENG, PKC]);
    await page.goto('file://' + path.resolve(file)); await page.waitForTimeout(2500);
    const r = await page.evaluate(async (SALES) => { const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
      try{ D = { mgr: true, pres: true, me: { name: 'Test' }, today: '2026-12-17' }; }catch(e){ return { err: 'no D' }; }
      go('home'); await W(600); const c = document.getElementById('ec3447'); out.card = c ? c.textContent.replace(/(Also|One payment)/g, ' $1') : '';
      out.c3693 = c ? { order: getComputedStyle(c).order, cases: c.querySelectorAll('details.ec3693').length, open: c.querySelectorAll('details.ec3693[open]').length } : null;
      out.ov = window.ov3646 ? ov3646('PaymentConfirmation9001_Sample Family.pdf') : null;
      window.__exX = null; const pr = window.ec3452(0, 'go:sales'); await W(150); const X = window.__exX || (window.__exX = {}); X.sales = SALES.map(x => Object.assign({}, x)); X.rows = []; X.at = Date.now(); if(window.exPaint2) exPaint2(X); await pr; await W(500);
      out.sales = { VIEW, q: (document.getElementById('exQ') || {}).value, month: (document.querySelector('#v-expenses .fx-m b') || {}).textContent, n: (window.__fxList || []).length };
      return out; }, SALES);
    if(r.err){ bad++; console.error('One case: ' + r.err); }
    else {
      const t = r.card || '';
      if(!/Package numbers to check \(2\)/.test(t)){ bad++; console.error('One case: expected 2 cases (one merged, one from Package Check) · ' + t.slice(0, 200)); }
      if(!/Also: Package Check \(Sample Kid · Teacher Kat\): paid 20 Nov \(Payment #9001 · Sample Family\)/.test(t) || !/One payment, 2 reasons/.test(t) || !/Units are never changed from here/.test(t)){ bad++; console.error('One case: the shared payment does not list both reasons · ' + t.slice(0, 600)); }
      if(/Helperteacher/.test(t)){ bad++; console.error('One case: a helper teacher row (no package of its own) is listed as a reason'); }
      if(!r.c3693 || r.c3693.order !== '4' || r.c3693.cases !== 2 || r.c3693.open !== 0){ bad++; console.error('Package box (3693): under the To do boxes, one closed line per case · ' + JSON.stringify(r.c3693)); }
      if(!/Other Kid/.test(t)){ bad++; console.error('One case: the Package Check-only row is not on Overview'); }
      if(!/matches no student package/.test(r.ov || '')){ bad++; console.error('One case: Package Check cannot see the Overview reason (ov3646) · ' + r.ov); }
      const s = r.sales || {}; if(s.VIEW !== 'expenses' || s.q !== '#9001' || !/Nov/.test(s.month || '') || s.n !== 1){ bad++; console.error('One case: Review payment on a real-shaped item → ' + JSON.stringify(s)); }
    }
    if(errs.length){ bad++; console.error('One case errors: ' + errs.join(' | ')); }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   one case per payment: both reasons listed, Package Check-only rows added, Review payment finds #invoice in its month');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
