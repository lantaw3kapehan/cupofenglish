// 3733: a picture uploaded instead of the class video offers "Late cancellation by the parent" first; it needs no typed note, "Other" still does; a short video does not offer it.
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI) return true; console.log('Late cancellation check skipped'); return false; }
  const b = await chromium.launch(), bad = [];
  try{ const p = await b.newPage({ viewport: { width: 1366, height: 900 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(2500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), o = {}, c = { id: 'x', code: 'ST-2099-001', student: 'Ann', start: new Date(Date.now() - 72e5).toISOString(), end: new Date(Date.now() - 42e5).toISOString() };
      const L = () => [...document.querySelectorAll('#sheetBody input[name=vcr]')], F = (n, t, lm) => new File(['x'], n, { type: t, lastModified: lm || Date.now() });
      let done; vidPre(c, F('a.png', 'image/png')).then(x => { done = x; }); await W(300); o.first = L()[0] && L()[0].value; o.n = L().length;
      const other = L().find(x => x.value === 'Other'); other.click(); _vcRes(1); await W(100); o.otherBlocked = done === undefined;
      L()[0].click(); o.ph = document.getElementById('vcN').placeholder; window.__shot = 1; await W(50); return o; });
    if(process.env.SHOT) await p.screenshot({ path: process.env.SHOT });
    const r2 = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); let out; const o = window._vcRes; const c = { id: 'y', code: 'ST-2099-001', student: 'Ann', start: new Date(Date.now() - 72e5).toISOString(), end: new Date(Date.now() - 42e5).toISOString() };
      vidPre(c, new File(['x'], 'a.png', { type: 'image/png' })).then(x => { out = x; }); await W(300); document.querySelector('input[name=vcr]').click(); _vcRes(1); await W(300); const why = out && out.why;
      vidPre(c, new File(['x'], 'a.mp4', { type: 'video/mp4', lastModified: Date.now() - 864e5 })); await W(9000); return { why, vid: [...document.querySelectorAll('#sheetBody input[name=vcr]')].map(x => x.value) }; });
    if(!/^Late cancellation/.test(r.first || '') || r.first.length > 60) bad.push('first choice: ' + r.first); if(r.n !== 7) bad.push('choices: ' + r.n); if(!r.otherBlocked) bad.push('Other went through without a note');
    if(!/optional/.test(r.ph)) bad.push('note not optional'); if(!/^Late cancellation/.test(r2.why || '')) bad.push('not accepted: ' + r2.why); if(r2.vid.length !== 6 || r2.vid.some(x => /^Late/.test(x))) bad.push('a video offers: ' + r2.vid.join('|'));
  } finally { await b.close(); }
  bad.forEach(x => console.error('Late cancellation: ' + x)); if(!bad.length) console.log('Late cancellation proof OK · first choice for a picture, no note needed, not offered for a video'); return bad.length > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
