// 3707: "I'm in" from the saved copy waits for today's schedule; a class cancelled since then gets no time-in (April / Jake 17 Dec).
// A normal class still sends. Made-up data. Usage: node tools/test-copy-3707.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Saved-copy check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
      const now = Date.now(), iso = t => new Date(t).toISOString();
      const cls = (id, can) => ({ id, code: 'ST-2099-00' + id.slice(-1), student: 'T' + id.slice(-1), day: new Date(now + 8 * 3600e3).toISOString().slice(0, 10), start: iso(now - 20 * 6e4), end: iso(now + 5 * 6e4), cancelled: can });
      const sent = []; window.api = async function(fn){ if(fn === 'classIn') sent.push(arguments[2] && arguments[2].id); return { ok: true, classIn: { status: 'On time', time: '20:50' } }; };
      try{ D = { me: { name: 'Test' }, today: cls('a1').day, schedule: [cls('a1', false), cls('b2', false)], classIns: {} }; }catch(e){}
      window.__copy3707 = Date.now();
      const p1 = classInGo('a1', false);                                   // tapped on the saved copy …
      await W(200); D.schedule = [cls('a1', true), cls('b2', false)]; window.__copy3707 = 0; dispatchEvent(new Event('fresh3707'));   // … today's data says cancelled
      await p1; await W(200);
      const p2 = classInGo('b2', false); await p2; await W(300);          // a normal class, fresh data
      return { sent }; });
    if(r.sent.indexOf('a1') > -1 || r.sent.indexOf('b2') < 0){ bad++; console.error('Saved copy: ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Saved copy: I am in waits for the fresh schedule; a cancelled class gets no time-in; a normal class still sends');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
