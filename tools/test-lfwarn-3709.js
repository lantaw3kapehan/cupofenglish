// 3709: after "Correct a month" saves, the server's warning about an old sheet adjustment (fin_adj) shows in the box (Sunny ST-2025-011).
// Stubbed coe-ops answer; made-up page bits. Usage: node tools/test-lfwarn-3709.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Month-fix warning check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage();
    await p.route('**/*', r => { const u = r.request().url(); if(/coe-ops/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, fix: { v: 1.5 }, warn: 'Check: this student still has an old adjustment from the Google sheet (Teacher Julia -1.5).' }) }); return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); try{ TOKEN = 'x'.repeat(40); }catch(e){}
      D = { mgr: true, pres: true, me: { name: 'Test' } }; try{ AT = AT || {}; }catch(e){ window.AT = {}; }
      window.loadActive = async () => {}; window.shSummary = async () => {};
      document.body.insertAdjacentHTML('beforeend', '<div id="sheetBody"><div id="lf2456"><select id="lfM"><option value="2026-02" data-v="3" selected>Feb</option></select><input id="lfV" value="1.5"><input id="lfN" value="Only count Feb 11, 12, 13."></div></div>');
      try{ await window.lf2456('ST-2099-001'); }catch(e){ return 'err ' + e.message; } await W(2200);
      const w = document.querySelector('#lf2456 .w3709'); return w ? w.textContent : ''; });
    if(!/old adjustment from the Google sheet/.test(r)){ bad++; console.error('Month-fix warning: ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Month-fix warning: an old sheet adjustment is pointed out in Correct a month after saving');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
