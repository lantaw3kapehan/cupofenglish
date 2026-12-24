// 3651 (teacher audit 17 Dec, T02): first class 16:00 → "Opens 15:20 · Due 15:30 · First class 16:00"; the Today button reads "Opens 15:20"
// (quiet style, only explains) until 15:20, then "Time in"; 15:19:59 early, 15:20 open, 15:29:59 open, 15:30 due. The lateness rule is not changed.
// Usage: node tools/test-timein-3651.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Time-in check could not run'); return true; } console.log('Time-in check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
      if(!window.ti3651) return { err: 'no ti3651' };
      const d = new Date(); d.setHours(16, 0, 0, 0); const w = ti3651.win(d.toISOString()); out.win = [w.op, w.due, w.cls];
      const at = (h, m, s) => { const x = new Date(d); x.setHours(h, m, s, 0); return ti3651.state(w.opMs, w.dueMs, +x); };
      out.st = [at(15, 19, 59), at(15, 20, 0), at(15, 29, 59), at(15, 30, 0)];
      /* Today card with a first class 45 minutes from now (time-in opens in 5 minutes) and one 20 minutes from now (open) */
      const card = async (mins) => { const st = new Date(Date.now() + mins * 6e4), today = (typeof ymdLocal === 'function') ? ymdLocal(new Date()) : new Date().toISOString().slice(0, 10);
        D = { mgr: false, me: { name: 'Testteacher' }, today, schedule: [{ id: 'c1', day: today, start: st.toISOString(), end: new Date(+st + 25 * 6e4).toISOString(), student: 'Sample', code: 'ST-2099-001' }], students: [] };
        try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(300);
await W(900); const e = document.querySelector('#t80-today .bar80'), b = e && e.querySelector('button'), f = document.querySelector('#t80-today .c80 .st span:last-child');   /* 3800: the teachers' new Today */
        return { btn: b ? b.textContent.trim() : null, line: e ? e.textContent.replace(/\s+/g, ' ') : null, row: f ? f.textContent : null }; };
      out.early = await card(45); out.open = await card(20);
      return out; });
    if(r.err){ bad++; console.error('Time-in: ' + r.err); }
    else {
      if(r.win.join() !== '15:20,15:30,16:00'){ bad++; console.error('Time-in window ' + r.win); }
      if(r.st.join() !== 'early,open,open,due'){ bad++; console.error('Time-in boundaries ' + r.st); }
      if(!r.early || r.early.btn || !/^Time In opens at \d\d:\d\d, due by \d\d:\d\d\. Your first class is at \d\d:\d\d\.$/.test(r.early.line || '')){ bad++; console.error('Time-in before opening: ' + JSON.stringify(r.early)); }
      if(!r.open || r.open.btn !== 'Time In' || !/^Time In is open, due by /.test(r.open.line || '')){ bad++; console.error('Time-in once open: ' + JSON.stringify(r.open)); }
    }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   time-in: Opens 15:20 · Due 15:30 · First class 16:00; no button before it opens, "Time In" after; 4 boundaries');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
