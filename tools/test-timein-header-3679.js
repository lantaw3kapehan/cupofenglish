// 3679 (teacher audit T02): the header time-in button reads the same window as Today: "Time in opens HH:MM" before it opens,
// "Time in · due HH:MM" once open, and red from the due time (30 min before the first class), not only after the class has started.
// Synthetic. Usage: node tools/test-timein-header-3679.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Header time-in check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const out = {};
  try{
    for(const m of [45, 35, 20]){ const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
      await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
      out[m] = await p.evaluate(async (m) => { const W = ms => new Promise(r => setTimeout(r, ms)), today = (typeof ymdLocal === 'function') ? ymdLocal(new Date()) : new Date().toISOString().slice(0, 10);
        const st = new Date(Date.now() + m * 6e4); D = { mgr: false, me: { name: 'Sampleteacher' }, today, schedule: [{ id: 'c1', day: today, start: st.toISOString(), end: new Date(+st + 25 * 6e4).toISOString(), student: 'Ann', code: 'ST-2099-001' }], students: [] };
        try{ render(); }catch(e){} await W(1500); try{ window.tinNag && tinNag(); }catch(e){} await W(200); const b = document.getElementById('tinNag'); return b ? { t: b.textContent.trim(), red: /180, 68, 47|B4442F/i.test(b.style.background) } : null; }, m);
      await p.close();
    }
    if(!out[45] || !/^Time in opens \d\d:\d\d$/.test(out[45].t)){ bad++; console.error('Header time-in 45 min before: ' + JSON.stringify(out[45])); }
    if(!out[35] || !/^Time in · due \d\d:\d\d$/.test(out[35].t) || out[35].red){ bad++; console.error('Header time-in 35 min before: ' + JSON.stringify(out[35])); }
    if(!out[20] || !/^Time in · due \d\d:\d\d$/.test(out[20].t) || !out[20].red){ bad++; console.error('Header time-in 20 min before (past due): ' + JSON.stringify(out[20])); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   header time-in: opens / due / red from the due time, the same window as Today');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
