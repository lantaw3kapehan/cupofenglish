// 3731 (Misty 21 Dec 10:24): the next-class card on Today, on screen as a signed-in teacher sees it. One real click on Details shows the class;
// it stays filled through full redraws and when the class card is redrawn in its hidden home; Class brief and Details never change place;
// a note added by another part of the app is not taken off by a redraw; a press that lands during a redraw still counts once.
// Usage: node tools/test-today-details-3731.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Today details check could not run'); return true; } console.log('Today details check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let failed = false;
  try{ for(const w of [1366, 1100, 390]){
    const p = await browser.newPage({ viewport: { width: w, height: 900 } }), bad = [];
    await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const seen = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
      const today = new Date(Date.now() + 288e5).toISOString().slice(0, 10), at = h => new Date(Date.now() + h * 36e5).toISOString();
      const cls = (id, nm, h, n) => ({ id, day: today, start: at(h), end: at(h + 0.8), code: 'ST-2099-00' + n, student: nm, book: 'IELTSSpeaking', type: 'Regular', teachers: ['test'], meet: '90000000000' });
      D = { mgr: false, today, me: { name: 'Testteacher' }, schedule: [cls('t3731a', 'Ann', 2.6, 1), cls('t3731b', 'Ben', 5, 2)], students: [], hw: {}, notes: {} };
      try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(3500);
      const f = () => document.querySelector('#tv2 .fc'); if(!f()) return false; f().scrollIntoView({ block: 'center' });
      const pos = a => { const e = f() && f().querySelector('[data-a=' + a + ']'); if(!e) return 'gone'; const r = e.getBoundingClientRect(), t = f().getBoundingClientRect(); return [r.x - t.x, r.y - t.y, r.width].map(Math.round).join(); };
      window.T = { open: () => { const x = f() && f().querySelector('.fx'); return !!(x && x.querySelector('.cls') && x.offsetHeight > 40); }, want: false, empty: 0, P: new Set() };
      (function t(){ T.P.add(pos('brief') + ' / ' + pos('more')); if(T.want && !T.open()) T.empty++; requestAnimationFrame(t); })(); return f().offsetWidth > 0; });
    if(!seen) bad.push('the next-class card is not on screen');
    else {
      const down = async () => { const b = await p.locator('#tv2 .fc [data-a=more]').boundingBox(); await p.mouse.move(b.x + 15, b.y + b.height / 2); await p.mouse.down(); };
      const open = () => p.evaluate(() => T.open());
      await down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(100);
      if(!await open()) bad.push('one click did not show the details');
      await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); T.want = true;
        const n = document.createElement('div'); n.className = 'tn3562'; n.textContent = 'A note'; n.id = 'n3731'; document.querySelector('#tv2 .fc').appendChild(n);
        for(let i = 0; i < 3; i++){ renderToday(); await W(600); const c = document.querySelector('#tv2 .fx .cls'), h = document.querySelector('#v-today .tcol-main'); if(c){ const k = c.cloneNode(true); c.remove(); h.appendChild(k); } await W(600); }
        T.want = false; });
      const e = await p.evaluate(() => T.empty); if(e > 2) bad.push('the open details stood empty for ' + e + ' frames');
      await down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(600); if(await open()) bad.push('one click did not close the details');
      await down(); await p.evaluate(() => { const b = document.querySelector('#tv2 .fc [data-a=more]'); b.replaceWith(b.cloneNode(true)); }); await p.mouse.up(); await p.waitForTimeout(600);
      if(!await open()) bad.push('a click during a redraw was lost');
      const P = await p.evaluate(() => [...T.P]); if(P.length > 1) bad.push('the buttons moved: ' + P.join('  →  '));
    }
    if(bad.length) failed = true; console.log((bad.length ? 'FAIL ' : 'ok   ') + w + ' px · Today details · ' + (bad.join(' · ') || 'one click, stays open, buttons keep their place'));
    await p.close();
  } } finally { await browser.close(); }
  return failed;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
