// 3675 (teacher audit T08 and T18): Share view hides meeting IDs, the other students, notes, Needs you, messages, counts and pay while a
// teacher shares the screen; the class card, its book and Class brief stay. Escape ends it. Management never sees the button.
// Synthetic data only. Usage: node tools/test-share-view-3675.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Share view check could not run'); return true; } console.log('Share view check skipped · playwright not installed here'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), today = (typeof ymdLocal === 'function') ? ymdLocal(new Date()) : new Date().toISOString().slice(0, 10);
      const mk = (m, nm, code, meet) => { const st = new Date(Date.now() + m * 6e4); return { id: 'c' + m, day: today, start: st.toISOString(), end: new Date(+st + 25 * 6e4).toISOString(), student: nm, code, meet }; };
      D = { mgr: false, me: { name: 'Sampleteacher' }, today, schedule: [mk(30, 'Ann', 'ST-2099-001', '40006631353'), mk(90, 'Ben', 'ST-2099-002', '555')], students: [] };
      const fake = id => { const d = document.createElement('div'); d.id = id; d.textContent = 'PRIVATE ' + id; document.getElementById('v-today').prepend(d); };
      try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(3500);
      const vis = sel => [...document.querySelectorAll(sel)].some(e => e.getClientRects().length && getComputedStyle(e).display !== 'none');
      const txt = () => [...document.querySelectorAll('#v-today *')].filter(e => e.offsetParent && e.children.length === 0).map(e => e.textContent).join(' ');
      const btn = document.getElementById('ss3675'), before = { btn: !!btn && !btn.hidden, meet: /40006631353/.test(txt()), ben: /\bBen\b/.test(txt()) };
      ['ftBox', 'pc2157', 'setupCard'].forEach(id => { if(!document.getElementById(id)) fake(id); }); ss3675(true); await W(200); const priv = ['ftBox', 'pc2157', 'setupCard'].filter(id => { const e = document.getElementById(id); return e && e.getClientRects().length; }); const during = { meet: /40006631353/.test(txt()), ben: /\bBen\b/.test(txt()), ann: /\bAnn\b/.test(txt()), pay: vis('[data-v="pay"]'), exit: vis('#ss3675x'), priv };
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); await W(200); const after = { on: document.body.classList.contains('ss3675'), meet: /40006631353/.test(txt()) };
      D = Object.assign({}, D, { mgr: true }); await W(3500); const mgr = { btn: !!btn && !btn.hidden };
      return { before, during, after, mgr }; });
    if(!r.before.btn || !r.before.meet || !r.before.ben){ bad++; console.error('Share view: setup not as expected · ' + JSON.stringify(r.before)); }
    if(r.during.meet || r.during.ben || !r.during.ann || r.during.pay || !r.during.exit || r.during.priv.length){ bad++; console.error('Share view: while sharing · ' + JSON.stringify(r.during)); }
    if(r.after.on || !r.after.meet){ bad++; console.error('Share view: Escape did not end it · ' + JSON.stringify(r.after)); }
    if(r.mgr.btn){ bad++; console.error('Share view: the button shows for management'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Share view: meeting ID, other students and pay hidden, the class stays; Escape ends it; not for management');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
