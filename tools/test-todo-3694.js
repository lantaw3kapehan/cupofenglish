// To do check 18 Dec 2026 (President's laptop): 3694 a "Close all" control when lines are open · 3695 Overview's To do boxes say when a
// group still has lists not loaded (Overview said 1 · 1 · 1, To do 3 · 3 · 2) · 3696 "Before <month> pay" leaves out teachers already paid.
// Usage: node tools/test-todo-3694.js app.html   (returns true when it FAILED)
const fs = require('fs'), path = require('path');
module.exports = async function(file){
  const s = fs.readFileSync(file, 'utf8'), lists = fs.readFileSync(path.join(path.dirname(path.resolve(file)), 'server/coe-lists.ts'), 'utf8'); let bad = 0;
  const need = (ok, m) => { if(!ok){ bad++; console.error('To do: ' + m); } };
  need(/window\.dk3694fold = function\(\)/.test(s) && /onclick="dk3694fold\(\)"/.test(s), 'no Close all for open lines');
  need(/cnt\[k\] \+ \(UK\[k\] \? '<sup>\+<\/sup>' : ''\)/.test(s), 'Overview boxes do not say lists are still loading');
  need(/!PD3696\[String\(x\.k\)\.toLowerCase\(\)\]/.test(s), '"Before pay" still lists teachers already paid');
  need(/from\("coe_pay_paid"\)\.select\("teacher,paid,paid_on"\)\.eq\("month", pk \+ "-01"\)/.test(lists) && /t: out, nudged, paid \}/.test(lists), 'coe-lists payready does not say who is paid');
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(!bad) console.log('ok   To do (source only)'); return bad > 0; }
  const b = await chromium.launch();
  try{ const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
      D = { mgr: true, pres: true, me: { name: 'Test' }, today: '2026-12-18' };
      RDY = { month: 'November 2026', at: '10:00', nudged: {}, t: { anna: { fb: ['A', 'B'], peer: [], vid: [] }, bea: { fb: ['C'], peer: [], vid: [] } }, paid: { anna: '2026-12-11' } };
      const setUp = () => { D = { mgr: true, pres: true, me: { name: 'Test' }, today: '2026-12-18' }; RDY = { month: 'November 2026', at: '10:00', nudged: {}, t: { anna: { fb: ['A', 'B'], peer: [], vid: [] }, bea: { fb: ['C'], peer: [], vid: [] } }, paid: { anna: '2026-12-11' } }; };
      try{ go('mtoday'); }catch(e){} let sec = null; for(let i = 0; i < 40 && !((sec = document.getElementById('td3487')) && /Bea/.test(sec.textContent)); i++){ await W(250); if(i % 4 === 3){ setUp(); try{ go('mtoday'); }catch(e){} } }   /* the app's own start-up can finish after the test data is set, under load */ await W(400); sec = document.getElementById('td3487'); return sec ? sec.textContent : ''; });   /* 3718: waits up to 10 s (under the full check's load 2.5 s was sometimes too short) */
    need(!/Anna/.test(r) && /Bea/.test(r), '"Before pay" with Anna paid and Bea not · ' + r.slice(0, 160));
  } finally { await b.close(); }
  if(!bad) console.log('ok   To do: Close all, Overview counts say when lists are loading, Before pay leaves out paid teachers');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
