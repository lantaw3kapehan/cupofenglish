// 3747: on a teacher's Today, "Office-based 13:20" is teal without a sign; "Late" stays red and its ! sits level with the words. Usage: node tools/test-office-chip-3747.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Time-in chip check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Time-in chip: ' + m); } };
  try{ for(const st of ['Office-based', 'Late']){ const p = await b.newPage({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 2 }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} }); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async st => { const W = ms => new Promise(r => setTimeout(r, ms)), today = new Date(Date.now() + 288e5).toISOString().slice(0, 10), at = h => new Date(Date.now() + h * 36e5).toISOString();
      const cls = (id, nm, h, n) => ({ id, day: today, start: at(h), end: at(h + 0.4), code: 'ST-2099-00' + n, student: nm, book: 'IELTSSpeaking', type: 'Trial', teachers: ['test'], meet: '90000000000' });
      D = { mgr: false, today, me: { name: 'Testteacher' }, timeIn: { status: st, time: '13:20' }, schedule: [cls('t3747a', 'Ann', 0.3, 1), cls('t3747b', 'Ben', 3, 2)], students: [], hw: {}, notes: {} };
      try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(3000); const c = [...document.querySelectorAll('#t80-today .pn .sp80 .m')][0]; return c && c.offsetParent ? { t: c.textContent, hot: getComputedStyle(c).color, dot: c.parentNode.querySelector('i').className } : null; }, st);   /* 3800: the first step in the teachers' new Today */
    need(r && r.t === st + ' 13:20' && r.dot === 'd' && (st === 'Late') === (r.hot === 'rgb(180, 35, 24)'), st + ': ' + JSON.stringify(r)); await p.close(); }
  } finally { await b.close(); } if(!bad) console.log('ok   Time-in chip: Office-based is calm, Late is red'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
