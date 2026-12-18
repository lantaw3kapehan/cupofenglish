// 3697 (Celine 18 Dec 11:58, "Page Unresponsive" on Overview; speed log: one 10.5 s task in the Operations Overview refresh, b2344 load().then):
// every 2 minutes the refresh compared her block with outerHTML, which never matched once other scripts had marked it, so the whole Overview
// was replaced and every card and page watcher ran again. Now: an unchanged refresh touches nothing; a changed one swaps her block only, and
// cards other parts of the app put inside it (the Christmas card) move over. Synthetic data. Usage: node tools/test-ops-home-3697.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Ops Overview check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { const f0 = window.fetch; window.__me3697 = { ok: true, me: { name: 'Test Ops', week: {} }, day: {} };
      window.fetch = function(u, o){ if(o && String(o.body).indexOf('"op":"me"') > -1) return Promise.resolve(new Response(JSON.stringify(window.__me3697))); return f0.apply(this, arguments); }; });
    await p.clock.install(); await p.goto('file://' + path.resolve(file)); await p.clock.runFor(1500);
    await p.evaluate(() => { D = { mgr: true, pres: false, me: { name: 'Test Ops' } }; try{ go('home'); }catch(e){} }); await p.clock.runFor(1500);
    const ok0 = await p.evaluate(() => { const o = document.getElementById('om2344'); if(!o) return false; window.__o3697 = o; o.setAttribute('data-mark', '1');
      const s = document.createElement('div'); s.id = 'side3697'; document.getElementById('v-home').appendChild(s);
      const c = document.createElement('div'); c.id = 'card3697'; o.prepend(c); return true; });
    if(!ok0){ bad++; console.error('Ops Overview: block not drawn'); }
    else { await p.clock.fastForward(121e3); await p.clock.runFor(500);
      const r1 = await p.evaluate(() => ({ side: !!document.getElementById('side3697'), same: document.getElementById('om2344') === window.__o3697 }));
      if(!r1.side || !r1.same){ bad++; console.error('Ops Overview: an unchanged refresh redrew the page · ' + JSON.stringify(r1)); }
      await p.evaluate(() => { window.__me3697 = { ok: true, me: { name: 'Test Ops', week: { done: 3 } }, day: { n: 1 } }; });
      await p.clock.fastForward(121e3); await p.clock.runFor(500);
      const r2 = await p.evaluate(() => ({ side: !!document.getElementById('side3697'), card: !!document.querySelector('#om2344 #card3697'), n: document.querySelectorAll('#om2344').length }));
      if(!r2.side || !r2.card || r2.n !== 1){ bad++; console.error('Ops Overview: a changed refresh lost other cards · ' + JSON.stringify(r2)); } }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Operations Overview: refresh redraws only her block, other cards stay');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
