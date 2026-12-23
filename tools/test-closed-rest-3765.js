// 3765 (23 Dec 2026, Celine's login froze at every opening on 3131): the page answers for 30 s after opening as Operations and as President, with the Ops desk and the
// "Lesson summaries" card present; the closed old To Do is not redrawn; it still works when opened by name; and a real loop while opening is stopped on management.
// Synthetic data. Usage: node tools/test-closed-rest-3765.js app.html   (true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Closed screens check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Closed screens: ' + m); } return ok; };
  const wait = ms => new Promise(y => setTimeout(y, ms)), alive = async (p, ms) => { const t0 = Date.now(); while(Date.now() - t0 < ms){ const r = await Promise.race([p.evaluate(() => 1).catch(() => 1), wait(5000).then(() => 0)]); if(!r) return false; await wait(400); } return true; };
  const open = async (pres, stop) => { const p = await b.newPage({ viewport: { width: 1366, height: 860 } });
    await p.route('**/*', async r => { const u = r.request().url(); if(u.startsWith('file:') || u.startsWith('data:')) return r.continue(); const m = u.match(/functions\/v1\/(coe[\w-]*)/); if(!m) return r.abort();
      const o = m[1] === 'coe-desk' ? { ok: true, at: new Date().toISOString(), num: { starts: [], hours: [], team: [], ops: [] }, items: [], done: [] } : m[1] === 'coe-ops' ? { ok: true, queue: [], day: { log: [] }, checks: { summaries: [], videos: [], notes: [], screen: 'x' } } : { ok: true }; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(o) }); });
    await p.addInitScript(stop => { window.__new3762 = 1; if(!stop) window.__noStop2025 = 1; try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} }, stop);
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    await p.evaluate(pres => { D = { mgr: true, pres: pres, me: { name: pres ? 'CupOfEnglish' : 'Celine', role: pres ? 'President' : 'Operations' }, today: '2026-12-23', schedule: [] }; document.body.classList.add('is-mgr', 'signedin'); const l = document.getElementById('login'); if(l) l.classList.add('hide'); ['app', 'hd'].forEach(i => { const e = document.getElementById(i); if(e) e.classList.remove('hide'); });
      window.api = api = () => new Promise(y => setTimeout(() => y({ ok: true }), 60)); window.scan2526 = () => ({ L: [{ code: 'ST-2099-001', name: 'Sample', why: ['numbers differ'] }], n: 3, at: new Date() }); try{ render(); }catch(e){} go('home');
      window.__n = 0; setTimeout(() => new MutationObserver(L => { window.__n += L.length; }).observe(document.getElementById('v-mtoday'), { childList: true, subtree: true }), 4000); }, pres); return p; };
  const shut = p => Promise.race([p.close(), wait(2000)]);
  try{
    for(const pres of [false, true]){ const who = pres ? 'President' : 'Operations', p = await open(pres, 0); if(need(await alive(p, pres ? 12000 : 32000), who + ': the page stopped answering after opening')){ const n = await p.evaluate(() => window.__n); need(n < 12, who + ': the closed To Do was still redrawn ' + n + ' times');
        await p.evaluate(() => full3762('mtoday')); if(need(await alive(p, pres ? 4000 : 10000), who + ': the page stopped answering with the old To Do open')){ need(await p.evaluate(() => VIEW === 'mtoday' && document.getElementById('v-mtoday').offsetHeight > 40), who + ': the old To Do is empty when opened by name'); await p.evaluate(() => go('mtoday')); need(await alive(p, 6000), who + ': the page stopped answering after closing the old To Do'); } } await shut(p); }
    /* the safety stop while opening: two rules that undo each other */
    const p = await open(false, 1); await p.evaluate(() => { const h = document.createElement('div'); h.id = 'lp3765'; h.innerHTML = '<i id="lpA"></i><i id="lpB"></i>'; document.body.appendChild(h); const A = document.getElementById('lpA'), Z = document.getElementById('lpB'); new MutationObserver(() => { if(h.firstChild !== A) h.insertBefore(A, h.firstChild); }).observe(h, { childList: true }); new MutationObserver(() => { if(h.firstChild !== Z) h.insertBefore(Z, h.firstChild); }).observe(h, { childList: true }); setTimeout(() => h.appendChild(A), 0); });
    need(await alive(p, 4000), 'a loop while opening still freezes the page'); await shut(p);
  } finally { await Promise.race([b.close(), wait(4000)]); }
  if(!bad) console.log('ok   Closed screens rest: no freeze after opening (Operations, President), the closed To Do is not redrawn, it still opens by name, and a loop while opening is stopped');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
