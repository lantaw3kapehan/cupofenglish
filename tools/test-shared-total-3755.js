// 3755 (Candy & Kerry, 23 Dec): the shared total counts lessons carried over on the sibling's row, and the Ops Desk list reads the shared summary.
const path = require('path');
module.exports = async function(file){ let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI) return true; console.log('Shared total check skipped'); return false; }
  const b = await chromium.launch(), bad = [];
  try{ const p = await b.newPage({ viewport: { width: 1366, height: 1000 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => localStorage.setItem('coe.token', 'x'.repeat(40))); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { D = { mgr: true, pres: false, today: new Date().toISOString().slice(0, 10), me: { name: 'Test' }, schedule: [], students: [] };
      const d = new Date(), lab = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()] + ' ' + String(d.getFullYear()).slice(2), S = d.toISOString().slice(0, 8) + '01';
      const cols = ['code','name','cn','teacher','course','enrolled','carry','transfer','incentive','finished','available','active','start','deadline','shared','link','sub','today','months','row'], row = x => cols.map(c => c in x ? x[c] : '');
      const mk = (left, own) => { AT = { cols, months: [lab], fixes: [], rows: [
        row({ code: 'ST-2099-001', name: 'Ann', teacher: 'Test', enrolled: 33, incentive: 0, finished: 6, available: left, active: own, start: S, link: 'ST-2099-001', sub: 0, today: 0, months: [6], row: 10 }),
        row({ code: 'ST-2099-002', name: 'Ben', teacher: 'Test', carry: 2.5, incentive: 1, finished: 4, active: true, start: S, shared: 'ST-2099-001', link: 'ST-2099-001', sub: 0, today: 0, months: [4], row: 11 })] }; };
      const tx = () => { const e = document.createElement('div'); e.innerHTML = shHtml('ST-2099-001'); return (e.textContent.replace(/\s+/g, ' ').match(/completed [\d.]+ of [\d.]+ lessons.*?with [\d.]+ lessons? remaining/) || ['none'])[0] + (/2\.5 carried/.test(e.textContent) ? ' · carried shown' : ''); };
      const o = {}; mk(26.5, true); o.good = tx(); o.goodList = scan2526(true).L.map(x => x.code); mk(27, true); o.hiddenList = scan2526(true).L.map(x => x.code + ' ' + x.why.join()); mk(27, false); o.offList = scan2526(true).L.map(x => x.code); return o; });
    if(!/completed 10 of 36\.5 .*with 26\.5 .*carried shown/.test(r.good)) bad.push('the sibling\'s carried lessons are not in the total: ' + r.good); if(r.goodList.length) bad.push('a right summary is on the list: ' + r.goodList);
    if(r.hiddenList.length !== 1 || !/ST-2099-001/.test(r.hiddenList[0])) bad.push('a wrong shared summary is not on the Ops Desk list: ' + JSON.stringify(r.hiddenList)); if(r.offList.length !== 1) bad.push('missed when only the sibling is active: ' + JSON.stringify(r.offList));
  } finally { await b.close(); }
  bad.forEach(x => console.error('Shared total: ' + x)); if(!bad.length) console.log('Shared total OK · carried lessons of every child counted; a shared summary that is off comes on the Ops Desk list'); return bad.length > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
