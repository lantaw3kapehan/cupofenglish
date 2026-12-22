// 3741: Business Partner's sheet shows Coursebook first, Workbook · homework second, and "A2" keeps its capital. Usage: node tools/test-coursebook-3741.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Coursebook check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Coursebook: ' + m); } };
  try{ for(const mgr of [true, false]){ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async mgr => { const F = [['Business Partner A2 Workbook', 'pdf', ''], ['Business Partner A2 Course Book', 'pdf', ''], ['Track 1.01', 'audio', 'Coursebook audio'], ['Video 1.1.1', 'video', 'Videos']].map((x, i) => ({ id: 'x' + i, name: x[0], kind: x[1], group: x[2] }));
      D = mgr ? { mgr: true, pres: true, me: { name: 'T' }, today: '2026-12-22' } : { me: { name: 'T' }, today: '2026-12-22', students: [], schedule: [] }; document.body.classList.toggle('is-mgr', mgr); document.getElementById('app').classList.remove('hide');
      const mk = () => ({ ok: true, book: { code: 'businesspartnera2', label: 'Business Partner A2', files: F } }); window.fetch = async () => new Response(JSON.stringify(mk()));
      window.bkGet = async () => mk().book; store('set', 'coe.bkok2.t', 'x'); try{ await bookSheet(null, null, 'BusinessPartnerA2'); }catch(e){} await new Promise(r => setTimeout(r, 1500)); const q = document.getElementById('bkBody');
      return { m: [...q.querySelectorAll('.b3-main a')].map(a => a.textContent.trim()).join('|'), h: (q.querySelector('h2') || {}).textContent }; }, mgr);
    need(r.m === 'Coursebook|Workbook · homework', (mgr ? 'management' : 'teacher') + ' buttons: ' + r.m); need(r.h === 'Business Partner A2', 'title: ' + r.h); await p.close(); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Coursebook: Coursebook and Workbook · homework are the two buttons, for teachers and management');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
