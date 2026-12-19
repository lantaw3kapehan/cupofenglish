// 3708: To do lists classes on hold (taken off for a low package) in the next 7 days, with lessons left and "time now taken";
// no card when there are none. Made-up data from a stubbed coe-lists "held". Usage: node tools/test-held-3708.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('On-hold check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    let rows = [{ code: 'ST-2099-001', student: 'Ian', teacher: 'Ara', avail: 1.5, slots: [{ start: '2099-01-02T09:00', end: '09:25', taken: false }, { start: '2099-01-09T09:00', end: '09:25', taken: true }], taken: true }];
    await p.route('**/*', r => { const u = r.request().url(); if(/coe-lists/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, rows }) }); return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r1 = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); try{ TOKEN = 'x'.repeat(40); }catch(e){}
      D = { mgr: true, pres: true, me: { name: 'Test' } }; try{ go('mtoday'); }catch(e){} await W(300); if(window.td3708) await td3708.load(); await W(300);
      const s = document.getElementById('td3708'); return s ? s.innerText : ''; });
    if(!/Classes on hold/.test(r1) || !/Ian/.test(r1) || !/1\.5 lessons left/.test(r1) || !/time now taken/.test(r1)){ bad++; console.error('On hold: card · ' + JSON.stringify(r1.slice(0, 300))); }
    rows = [];
    const r2 = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); await td3708.load(); await W(200); return !!document.getElementById('td3708'); });
    if(r2){ bad++; console.error('On hold: the card stays when nothing is on hold'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   On hold: To do lists classes taken off for a low package (lessons left, time taken); no card when none');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
