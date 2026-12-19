// 3716: the Lesson Summary package picker leaves out a package that is no longer active and has nothing left (Emma's Raz V after her renewal).
// Made-up rows. Usage: node tools/test-pkpick-3716.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Package picker check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { mgr: true, pres: true, me: { name: 'Test' } };
      const cols = ['code', 'teacher', 'enrolled', 'start', 'row', 'available', 'active', 'course'];
      const mk = (t, e, s, r, av, a) => { const o = {}; o.code = 'ST-2099-001'; o.teacher = t; o.enrolled = e; o.start = s; o.row = r; o.available = av; o.active = a; o.course = ''; return cols.map(c => o[c]); };
      const run = async rows => { AT = { cols, rows }; window.loadActive = async () => {}; try{ await shSummary('ST-2099-001', false, 1); }catch(e){} await W(600); return ((document.getElementById('sheetBody') || {}).innerText || ''); };
      const a = await run([mk('Pam', 68, '2026-12-22', 304, 71, true), mk('Julia', 35, '2026-01-28', 116, 0, false)]);
      const c = await run([mk('Pam', 68, '2026-12-22', 304, 71, true), mk('Julia', 35, '2026-01-28', 116, 5, true)]);
      return { closed: /packages · pick one/.test(a), open: /2 packages · pick one/.test(c) }; });
    if(r.closed){ bad++; console.error('Package picker: a closed package with 0 left is still offered'); }
    if(!r.open){ bad++; console.error('Package picker: two open packages are no longer offered'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Package picker: a closed package with nothing left is not offered; two open packages still are');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
