// 3702: Payroll's rows show each teacher's month estimate from the Forecast's booked-classes method (pay so far + her booked units × her
// rate × the share that goes ahead), and the December card shows the Forecast's total (the Briefing's figure); no more "pace" (so far ÷
// days × days). Sales & costs takes its salaries still to pay from the same total. Made-up figures. Usage: node tools/test-payest-3702.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Pay estimate check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
      window.fc980 = { st: () => ({ A: {}, exp: [1], schedAt: 1 }), inputs: () => ({}), load: () => {}, build: () => ({ cur: '2026-12',
        months: [{ kind: 'cur', lines: { sal: { v: { e: 163627 } } } }],
        pay: { accrued: 80000, mix: 190, baseRest: { e: 12000 }, bonRest: { e: 2400 }, rem: { nc: 400, byT: { ann: { units: 20, pay: 4000, rated: true } } }, cur: { e: { held: 360 } } } }) };
      try{ VIEW = 'payroll'; }catch(e){}
      const v = document.getElementById('v-payroll') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'v-payroll' }));
      v.insertAdjacentHTML('beforeend', '<div class="k824"><div><span>December 2026 · accrued so far</span><b>₱80,000</b><small>2 teachers</small></div></div>'
        + '<div id="pyCur"><div class="py-row" onclick="payslipNow(\'Teacher Ann\')"><div class="py-n"><b>Teacher Ann</b><small>Nov ₱9,000</small></div><div class="py-net">₱5,000</div></div>'
        + '<div class="py-row" onclick="payslipNow(\'Bea\')"><div class="py-n"><b>Bea</b><small>Nov ₱3,000</small></div><div class="py-net">₱1,000</div></div></div>');
      await W(400);
      const rows = [...document.querySelectorAll('#pyCur .py-n small')].map(x => x.textContent), tot = (document.querySelector('.k824 .e3702') || {}).textContent || '';
      return { rows, tot, pace: /pace/.test(rows.join(' ')) }; });
    // Ann: 5,000 + 4,000 × (360 / 400) = 8,600 · Bea: no booked classes → 1,000
    if(r.pace || !/month estimate ₱8,600/.test(r.rows[0] || '') || !/month estimate ₱1,000/.test(r.rows[1] || '') || !/₱163,600/.test(r.tot)){ bad++; console.error('Pay estimate: ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  const s = require('fs').readFileSync(file, 'utf8');
  if(s.indexOf("const stillW = fcW != null ? fcW :") < 0){ bad++; console.error('Pay estimate: Sales & costs still uses the 11-month average first'); }
  if(!bad) console.log('ok   Pay estimate: rows and total use booked classes (the Briefing\'s method); Sales & costs uses the same total');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
