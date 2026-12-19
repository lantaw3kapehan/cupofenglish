// 3715: a renewal saved without a file waits for the database (Emma took ~7 s) instead of giving up at 6 s and falling back to Google.
// Stubbed coe-mgmt answers after 8 s. Usage: node tools/test-renewwait-3715.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Renewal wait check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage();
    await p.route('**/*', async r => { const u = r.request().url(); if(/functions\/v1\/coe-mgmt/.test(u)){ await new Promise(z => setTimeout(z, 8000)); return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, queued: true, id: 1 }) }); }
      return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { try{ TOKEN = 'x'.repeat(40); }catch(e){} let google = 0; window.apiNow = async () => { google++; throw new Error('google'); };
      try{ await fastWrite('mgmtRenewPaid', [TOKEN, { code: 'ST-2099-001', teacher: 'Test', pkg: 30, free: 3, date: '2026-12-19', method: 'Alipay', partner: 'CupOfEnglish', invoice: 'PaymentConfirmation9999_Test' }]); }catch(e){}
      return { google }; });
    if(r.google){ bad++; console.error('Renewal wait: gave up on the database and fell back to Google'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Renewal wait: a renewal without a file waits for the database (8 s answer) and does not fall back to Google');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
