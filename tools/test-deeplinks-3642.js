// 3642 (President audit 17 Dec, P0-03): Overview › Package numbers to check opens the exact place, whatever tab was used before.
//  - "Review payment" opens Finance › Transactions with Sales only, the payment's month and its reference searched (never Payroll);
//  - a reference not in that month falls back to all months; a reference not found at all shows Sales for the month and says so;
//  - "Compare packages" opens Package Check with a note when the payment is not listed (the plain Students list before);
//  - an item with a student code opens that student; a person who moves on while Transactions loads is not pulled back.
// Synthetic data only. Usage: node tools/test-deeplinks-3642.js app.html   (returns true when it FAILED, like the other checks)
const path = require('path');
const ITEMS = [
  { k: 'p1', kind: 'payment_no_package', code: 'TEST-RCPT-0001.pdf', name: '', why: 'Payment with no package (synthetic)', x: { sale: 'S1', inv: '9001', day: '2026-11-20', cands: [] } },
  { k: 'p2', kind: 'payment_no_package', code: 'TEST-RCPT-0002.pdf', name: '', why: 'Payment not in Sales (synthetic)', x: { sale: 'S2', inv: '9999', day: '2026-12-02', cands: [] } },
  { k: 'p3', kind: 'class_not_counted', code: 'ST-2099-001', name: 'Sample Student', why: 'Class not counted (synthetic)', x: {} }];
const SALES = [ { d: '2026-11-20', t: 'Sample Family', src: 'Direct', a: 1000, inv: '9001', key: 'k1', n: 2 }, { d: '2026-12-03', t: 'Another Family', src: 'Direct', a: 500, inv: '9002', key: 'k2', n: 1 } ];
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Deep link check could not run · playwright missing'); return true; } console.log('Deep link check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    for(const [w, h] of [[1280, 720], [390, 844]]){
      const page = await browser.newPage({ viewport: { width: w, height: h } });
      await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      const errs = []; page.on('pageerror', e => { if(/b3642|dl3642|ec3452/.test(String(e.stack || e))) errs.push(String(e).slice(0, 200)); });
      await page.addInitScript(L => { try{ localStorage.setItem('coe.ec3447', JSON.stringify({ L, R: [] })); }catch(e){} }, ITEMS);
      await page.goto('file://' + path.resolve(file)); await page.waitForTimeout(2500);
      const r = await page.evaluate(async (SALES) => {
        const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
        if(!window.dl3642) return { err: 'no dl3642' };
        try{ D = { mgr: true, pres: true, me: { name: 'Test', role: 'Management' }, today: '2026-12-17' }; }catch(e){ return { err: 'no D' }; }
        let opened = null; try{ const o = window.openStudent; window.openStudent = c => { opened = c; }; try{ openStudent = window.openStudent; }catch(e){} }catch(e){}
        /* the data "arrives" a moment after the screen opens, onto whatever object the screen made, like the real fetch */
        const seed = () => { const X = window.__exX || (window.__exX = {}); X.sales = SALES.map(x => Object.assign({}, x)); X.rows = []; X.at = Date.now(); if(VIEW === 'expenses' && window.exPaint2) exPaint2(X); };
        const run = async (i) => { const pr = window.ec3452(i, 'go:sales'); await W(150); seed(); await pr; await W(500); };
        const state = () => ({ VIEW, q: (document.getElementById('exQ') || {}).value, kind: (document.querySelector('#v-expenses .fx-seg .on') || {}).textContent, month: (document.querySelector('#v-expenses .fx-m b') || {}).textContent, n: (window.__fxList || []).length });
        for(const prior of ['payroll', 'gov', 'finov', 'money', 'home']){ try{ go(prior); }catch(e){} await W(200); try{ if(typeof fxK === 'function') fxK('out'); }catch(e){}   /* last tab and filter: Payroll / Expenses */
          window.__exX = null; await run(0); out['from_' + prior] = state(); }
        go('home'); window.__exX = null; await run(1); out.notFound = state();
        go('home'); await W(100); await window.ec3452(2, 'go:pkg'); await W(200); out.student = opened;
        go('home'); await W(100); window.__exX = null; const pr = window.ec3452(0, 'go:sales'); await W(300); go('schedule'); await W(100); seed(); await pr; await W(600); out.movedOn = VIEW;
        go('home'); await W(100); const pk = window.ec3452(0, 'go:pkg'); await Promise.race([pk, W(14000)]); await W(400);
        const sb = document.getElementById('sheetBody'); out.pkg = { sheet: !!(document.getElementById('sheet') || {}).classList && document.getElementById('sheet').classList.contains('on'), title: sb && sb.querySelector('h1') ? sb.querySelector('h1').textContent : '', note: !!document.getElementById('pk3642n') || !!document.getElementById('pk3642') };
        out.labels = (document.getElementById('ec3447') || {}).textContent || '';
        return out; }, SALES);
      const tag = w + 'px';
      if(r.err){ bad++; console.error('Deep links ' + tag + ': ' + r.err); await page.close(); continue; }
      for(const prior of ['payroll', 'gov', 'finov', 'money', 'home']){ const s = r['from_' + prior];
        if(!s || s.VIEW !== 'expenses' || s.q !== '9001' || !/Sales/.test(s.kind || '') || !/Nov/.test(s.month || '') || s.n !== 1){ bad++; console.error('Deep links ' + tag + ': Review payment from ' + prior + ' → ' + JSON.stringify(s)); } }
      if(!r.notFound || r.notFound.VIEW !== 'expenses' || r.notFound.q !== '' || !/Sales/.test(r.notFound.kind || '') || !/Dec/.test(r.notFound.month || '')){ bad++; console.error('Deep links ' + tag + ': unknown payment → ' + JSON.stringify(r.notFound)); }
      if(r.student !== 'ST-2099-001'){ bad++; console.error('Deep links ' + tag + ': a student item did not open the student (' + r.student + ')'); }
      if(r.movedOn !== 'schedule'){ bad++; console.error('Deep links ' + tag + ': moving on while Transactions loaded was pulled back to ' + r.movedOn); }
      if(!r.pkg || !/Package check/i.test(r.pkg.title) || !r.pkg.note){ bad++; console.error('Deep links ' + tag + ': Compare packages → ' + JSON.stringify(r.pkg)); }
      if(/Finance › Sales/.test(r.labels) || !/Review payment/.test(r.labels) || !/Compare packages/.test(r.labels)){ bad++; console.error('Deep links ' + tag + ': button labels → ' + r.labels.slice(0, 300)); }
      if(errs.length){ bad++; console.error('Deep links ' + tag + ' errors: ' + errs.join(' | ')); }
      await page.close();
    }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   Package numbers: Review payment opens Sales for that payment from any tab; Compare packages opens Package Check (2 sizes)');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
