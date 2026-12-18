// 3701: Finance › Payroll no longer draws the old "Mark paid" chips (1367: Google route, current month, shown on the running-month preview).
// The payslip's own Mark paid (markPaid) stays. Runs 1367's marks() on a made-up row. Usage: node tools/test-paychip-3701.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Pay chip check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { try{ window.isPres = () => true; }catch(e){}
      const box = document.createElement('div'); box.id = 'pyCur'; box.innerHTML = '<div class="py-row" onclick="payslipNow(\'Test Teacher\')"><div class="py-st"><span class="wait">Pending</span><button class="py-mp">Mark paid</button></div></div>'; document.body.appendChild(box);
      try{ renderPayroll(); }catch(e){}
      return new Promise(res => setTimeout(() => res({ chips: document.querySelectorAll('#pyCur .py-mp').length, slipPaid: /togglePaid\(/.test(document.documentElement.innerHTML) || typeof window.togglePaid === 'function' }), 50)); });
    if(r.chips){ bad++; console.error('Pay chips: still drawn · ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  const s = require('fs').readFileSync(file, 'utf8'); if(s.indexOf("api('markPaid', TOKEN, x.name, to)") < 0){ bad++; console.error('Pay chips: the payslip Mark paid (markPaid) is missing'); }
  if(!bad) console.log('ok   Pay chips: no old Mark paid chips; the payslip Mark paid stays');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
