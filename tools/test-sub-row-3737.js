// 3737: a shared Lesson Summary with a substitute lesson is "safe to share" and Copy Picture is on; a month that is really wrong still switches it off.
const path = require('path');
module.exports = async function(file){ let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI) return true; console.log('Substitute row check skipped'); return false; }
  const b = await chromium.launch(), bad = [];
  try{ const p = await b.newPage({ viewport: { width: 1366, height: 1000 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => localStorage.setItem('coe.token', 'x'.repeat(40))); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), o = {}; D = { mgr: true, pres: false, today: new Date().toISOString().slice(0, 10), me: { name: 'Test' }, schedule: [], students: [] }; try{ render(); }catch(e){} await W(2500);
      const m0 = new Date(); m0.setDate(1); const lab = k => { const d = new Date(m0); d.setMonth(d.getMonth() - k); return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + String(d.getFullYear()).slice(2); }, st = new Date(m0); st.setMonth(st.getMonth() - 2);
      const cols = ['code','name','cn','teacher','course','enrolled','carry','incentive','finished','available','active','start','deadline','shared','link','sub','today','months','row'];
      const row = x => cols.map(c => c in x ? x[c] : ''), S = st.toISOString().slice(0, 8) + '02';
      const mk = () => ({ cols, months: [lab(2), lab(1), lab(0)], fixes: [], rows: [
        row({ code: 'ST-2099-001', name: 'Ann', teacher: 'Test', enrolled: 33, carry: 5, incentive: 0, finished: 18, available: 2, active: true, start: S, shared: 'ST-2099-002', link: 'ST-2099-002', sub: 0, today: 0, months: [7, 8, 3], row: 10 }),
        row({ code: 'ST-2099-002', name: 'Ben', teacher: 'Test', incentive: 2, finished: 20, available: '', active: true, start: S, shared: '', link: 'ST-2099-002', sub: 1, today: 0, months: [9, 7, 3], row: 11 })] });
      AT = mk(); o.html = !!shHtml('ST-2099-001'); const see = async () => { shSummary('ST-2099-001'); await W(1500); const c = document.getElementById('sc2524'), q = [...document.querySelectorAll('#sheetBody button')].find(z => /^Copy Picture/i.test(z.textContent.trim())); return { box: c ? c.className + ' | ' + c.innerText.replace(/\s+/g, ' ') : 'none', off: q ? q.disabled : 'no button', sub: /Substitute (lessons|classes)/.test(document.getElementById('sheetBody').innerText) }; };
      o.good = await see(); const h0 = window.shHtml; window.shHtml = function(c){ return h0.apply(this, arguments).replace(/(<td style="text-align:right;font-weight:700">)6(<\/td>)/, '$15$2'); }; AT = mk(); o.wrong = await see(); window.shHtml = h0; return o; });
    if(!r.good.sub) bad.push('the test summary has no substitute row: ' + JSON.stringify(r).slice(0, 400)); if(!/\bok\b/.test(r.good.box.split('|')[0]) || r.good.off !== false) bad.push('right numbers are held: ' + r.good.box + ' · Copy off: ' + r.good.off);
    if(!/\bbad\b/.test(r.wrong.box.split('|')[0]) || r.wrong.off !== true) bad.push('a wrong month is let through: ' + r.wrong.box);
  } finally { await b.close(); }
  bad.forEach(x => console.error('Substitute row: ' + x)); if(!bad.length) console.log('Substitute row OK · counted in the check, Copy Picture on; a wrong month still holds it'); return bad.length > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
