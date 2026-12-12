// 3563 · A teacher's app opens from the saved copy without waiting for the whole device store (11 Dec 2026, Misty: teacher opening ~5 s).
// Loads the app as a signed-in teacher with a saved copy and a device store that takes 2.5 s to read (a busy phone).
// The teacher's screen must start (boot) well before the store is read, and Today must show the saved class.
// Management keeps waiting for the store (its screens are drawn from it).
// Usage: node tools/test-teacher-fast-open.js app.html   (returns true when it FAILED, like the other checks)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Teacher fast-open check could not run · playwright missing'); return true; } console.log('Teacher fast-open check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let failed = false;
  try{
    for(const mode of ['teacher', 'mgmt']){
      const page = await browser.newPage({ viewport: { width: 1366, height: 800 } });
      await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      page.on('pageerror', () => {});
      await page.addInitScript(mode => {
        try{
          const today = new Date(Date.now() + 8 * 36e5).toISOString().slice(0, 10), at = h => new Date(Date.now() + h * 36e5).toISOString();
          const D = { mgr: mode === 'mgmt', today, me: { name: 'Test' }, schedule: [{ id: 't3563a', day: today, start: at(2), end: at(2.5), code: 'ST-2099-001', student: 'Fastann', book: 'OD1', type: 'Regular', teachers: ['Test'] }], students: [], hw: {}, notes: {} };
          if(!sessionStorage.getItem('t3563')){ sessionStorage.setItem('t3563', 1); localStorage.setItem('coe.token', 'claude-check-3563-xxxxxxxxxxxx'); localStorage.setItem('coe.mode', mode); localStorage.setItem('coe.data', JSON.stringify(D)); }
          const real = indexedDB.open.bind(indexedDB);
          indexedDB.open = function(){ const q = real.apply(null, arguments), f = { result: null, error: null, onsuccess: null, onerror: null, onupgradeneeded: null };
            q.onupgradeneeded = () => { f.result = q.result; f.onupgradeneeded && f.onupgradeneeded(); };
            q.onsuccess = () => setTimeout(() => { f.result = q.result; f.onsuccess && f.onsuccess(); }, 4000);
            q.onerror = () => { f.error = q.error; f.onerror && f.onerror(); }; return f; };
        }catch(e){}
      }, mode);
      await page.goto('file://' + path.resolve(file));
      await page.waitForTimeout(4500);
      const r = await page.evaluate(() => { const T = window.__t3471 || {}; const v = document.getElementById('v-today');
        const n = performance.getEntriesByType('navigation')[0] || {}; return { dcl: Math.round(n.domContentLoadedEventStart || 0), boot: Math.round(T.boot || 0), big: Math.round(T.big || 0), shows: !!(v && /Fastann/.test(v.textContent || '')) }; });
      let bad = false, msg = 'page read ' + r.dcl + ' ms · start ' + r.boot + ' ms · store read ' + r.big + ' ms';
      if(mode === 'teacher'){ bad = !r.boot || !r.big || r.boot > r.dcl + 250 || r.boot >= r.big - 600 || !r.shows; msg += ' · ' + (r.shows ? 'class shown' : 'CLASS NOT SHOWN'); }
      else { bad = !r.boot || r.boot < r.dcl - 50 && r.boot < 1400; msg += ' (management waits for the store)'; }
      if(bad) failed = true;
      console.log((bad ? 'FAIL ' : 'ok   ') + mode + ' · opens from the saved copy · ' + msg);
      await page.close();
    }
  } finally { await browser.close(); }
  return failed;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
