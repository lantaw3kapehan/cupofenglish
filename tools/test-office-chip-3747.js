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
      try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(3000); const m = document.querySelector('#tv2 .fc [data-a=more]'); if(m) m.click(); await W(1500);
      const c = [...document.querySelectorAll('#tv2 .chip')].find(x => x.textContent.includes(st) && x.offsetParent); if(!c) return null; const i = c.querySelector('.i1101'), q = getComputedStyle(c), t = document.createRange(); t.selectNodeContents([...c.childNodes].find(n => n.nodeType === 3 && n.textContent.trim())); const a = t.getBoundingClientRect(); let d = null;
      if(i){ const u = document.createRange(); u.selectNodeContents(i); const z = u.getBoundingClientRect(); d = { off: Math.round(((z.top + z.bottom) - (a.top + a.bottom)) / 2 * 10) / 10, gap: Math.round(a.left - z.right) }; } c.scrollIntoView({ block: 'center' }); c.setAttribute('data-zz', 1); return { cls: c.className, color: q.color, bg: q.backgroundColor, sign: i && i.textContent, d }; }, st);
    if(process.env.SHOT && r){ const e = await p.locator('[data-zz]').boundingBox(); await p.screenshot({ path: process.env.SHOT + st + '.png', clip: { x: e.x - 190, y: e.y - 40, width: 480, height: 100 } }); console.log(st, JSON.stringify(r)); }
    need(r, st + ': chip not on screen'); if(r && st === 'Office-based') need(/teal/.test(r.cls) && !r.sign, 'Office-based looks like a problem: ' + JSON.stringify(r)); if(r && st === 'Late') need(/red/.test(r.cls) && r.sign === '!' && Math.abs(r.d.off) <= 1.5 && r.d.gap <= 7, 'the ! of Late is off: ' + JSON.stringify(r)); await p.close(); }
  } finally { await b.close(); } if(!bad) console.log('ok   Time-in chip: Office-based is calm, Late keeps a level !'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
