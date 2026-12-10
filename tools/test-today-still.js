// 3538 · Today stays still (10 Dec 2026, Misty 18:36: "I asked you many times to fix this, how come it's coming back?").
// Builds a teacher's Today in a headless browser (no network) with one class, opens its row, then does what the app does in real use:
// full redraws, and the class card being redrawn in its hidden home. The open row must never stand empty or fold up for more than
// a moment (100 ms), and the screen must not keep rearranging itself. Anything else fails the release.
// Usage: node tools/test-today-still.js app.html   (returns true when it FAILED, like the other checks)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Today-still check could not run · playwright missing'); return true; } console.log('Today-still check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let failed = false;
  try{
    for(const w of [1366, 1100]){
      const page = await browser.newPage({ viewport: { width: w, height: 800 } });
      await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      page.on('pageerror', () => {});
      await page.goto('file://' + path.resolve(file)); await page.waitForTimeout(2500);
      const r = await page.evaluate(async () => {
        const pad = n => String(n).padStart(2, '0'), now = new Date(Date.now() + 8 * 36e5), today = now.toISOString().slice(0, 10);
        const at = h => new Date(Date.now() + h * 36e5).toISOString();
        const cls = (id, nm, h) => ({ id, day: today, start: at(h), end: at(h + 0.5), code: 'ST-2099-00' + id.slice(-1), student: nm, book: 'OD1', type: 'Regular', teachers: ['test'] });
        try{ D = { mgr: false, today, me: { name: 'Test' }, schedule: [cls('t3538a', 'Ann', 2), cls('t3538b', 'Ben', 3)], students: [], hw: {}, notes: {} }; }catch(e){ return { err: 'no D' }; }
        try{ VIEW = 'today'; }catch(e){}
        const v = document.getElementById('v-today'); if(!v) return { err: 'no v-today' }; v.classList.remove('hide');
        try{ renderToday(); }catch(e){ return { err: 'renderToday: ' + e.message }; }
        await new Promise(r => setTimeout(r, 2000));
        const row = () => document.querySelector('#tv2 tr[data-id="t3538b"]');
        if(!row()) return { skip: 'no Today table (tv2) in this build' };
        const b = row().querySelector('[data-a="open"]'); if(!b) return { skip: 'no Open button' }; b.click();
        await new Promise(r => setTimeout(r, 400));
        const filled = () => { const ex = document.querySelector('#tv2 tr.ex[data-ex="t3538b"] > td'); return !!(ex && ex.querySelector('.cls')); };
        if(!filled()) return { fail: 'the opened row did not show the class card' };
        let emptyFor = 0, worst = 0, last = performance.now();
        const iv = setInterval(() => { const t = performance.now(); if(!filled()) { emptyFor += t - last; worst = Math.max(worst, emptyFor); } else emptyFor = 0; last = t; }, 10);
        let moves = 0; const mo = new MutationObserver(l => { moves += l.length; }); mo.observe(v, { childList: true, subtree: true });
        for(let i = 0; i < 3; i++){
          renderToday(); await new Promise(r => setTimeout(r, 700));
          // the card redrawn in its hidden home, as the app's own refreshes do
          const ex = document.querySelector('#tv2 tr.ex[data-ex="t3538b"] .cls'); const home = v.querySelector('.tcol-main') || v;
          if(ex){ const c = ex.cloneNode(true); ex.remove(); home.appendChild(c); }
          await new Promise(r => setTimeout(r, 700));
        }
        const m0 = moves; await new Promise(r => setTimeout(r, 3000)); const idle = moves - m0;
        clearInterval(iv); mo.disconnect();
        return { worst: Math.round(worst), idle, open: !!document.querySelector('#tv2 tr.ex[data-ex="t3538b"]') };
      });
      let bad = false, msg = '';
      if(r.err){ bad = true; msg = r.err; }
      else if(r.skip){ msg = 'skipped · ' + r.skip; }
      else if(r.fail){ bad = true; msg = r.fail; }
      else { bad = r.worst > 100 || !r.open || r.idle > 20; msg = 'open row empty at most ' + r.worst + ' ms · ' + (r.open ? 'stays open' : 'FOLDED UP') + ' · ' + r.idle + ' moves in 3 s at rest'; }
      if(bad) failed = true;
      console.log((bad ? 'FAIL ' : 'ok   ') + w + ' px · Today stays still · ' + msg);
      await page.close();
    }
  } finally { await browser.close(); }
  return failed;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
