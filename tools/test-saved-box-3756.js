// 3756 (Ara's Christmas box): a saved copy of a box that was taken off never comes back, even when other code changes a word in it; a copy drawn today still shows at once.
const path = require('path');
module.exports = async function(file){ let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI) return true; console.log('Saved box check skipped'); return false; }
  const b = await chromium.launch(), bad = [];
  try{ const run = async kind => { const c = await b.newContext({ viewport: { width: 1366, height: 1000 } }), p = await c.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort()); p.on('pageerror', () => {});
      await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
      const V = await p.evaluate(() => COE_V);
      await p.evaluate(({ kind, V }) => { const now = Date.now(), h = '<div class="x21c" id="x21c"><b>Christmas 2026 dinner</b></div>', t = kind === 'before' ? {} : { v: kind === 'version' ? V - 1 : V, d: now - (kind === 'old' ? 90000e3 : 36e5) };
        localStorage.setItem('coe.acct3658', 'test.t'); localStorage.setItem('coe.copyV', String(kind === 'before' || kind === 'version' ? V - 1 : V));
        localStorage.setItem('coe.st2368.test.v-today', JSON.stringify([Object.assign({ k: '#x21c', a: '^0', h }, t)])); localStorage.setItem('coe.box3455.test.t.v-today', JSON.stringify([Object.assign({ id: 'x21c', p: '', a: [], b: [], h }, t)])); }, { kind, V });
      await p.reload(); await p.waitForTimeout(1500);
      const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), at = k => { try{ return (JSON.parse(localStorage.getItem(k) || '[]').find(x => x.id === 'x21c' || x.k === '#x21c') || {}).d || (JSON.parse(localStorage.getItem(k) || '[]').some(x => x.id === 'x21c' || x.k === '#x21c') ? 'no date' : 0); }catch(e){ return 0; } };
        D = { mgr: false, today: new Date(Date.now() + 288e5).toISOString().slice(0, 10), me: { name: 'Test' }, schedule: [], students: [], hw: {}, notes: {} }; VIEW = 'today'; const v = document.getElementById('v-today'); v.classList.remove('hide'); document.body.classList.add('role-t'); document.querySelectorAll('#login').forEach(x => x.style.display = 'none');
        try{ go('today'); }catch(e){} try{ renderToday(); }catch(e){ return { err: e.message }; } let seen = false; for(let i = 0; i < 30; i++){ const x = document.getElementById('x21c'); if(x){ seen = true; if(i > 5 && !x.dataset.t){ x.dataset.t = 1; x.querySelector('b').textContent = 'Christmas 2026 Dinner'; } } await W(100); }   /* another part of the app changes a word in it */
        await W(12000); return { seen, still: !!document.getElementById('x21c'), kept: [at('coe.st2368.test.v-today'), at('coe.box3455.test.t.v-today')], now: Date.now() }; });
      await c.close(); return r; };
    for(const k of ['before', 'version', 'old']){ const r = await run(k); if(r.err || r.seen || r.still || r.kept.some(d => d && !(d < r.now - 30 * 6e4))) bad.push('a box that was taken off comes back (' + k + '): ' + JSON.stringify(r)); }
    const t = await run('today'); if(!t.seen) bad.push('a copy from today is not shown at once: ' + JSON.stringify(t)); if(t.kept.some(d => d && !(d < t.now - 30 * 6e4))) bad.push('a copy is counted as new although nothing drew it again: ' + JSON.stringify(t));
  } finally { await b.close(); }
  bad.forEach(x => console.error('Saved box: ' + x)); if(!bad.length) console.log('Saved box OK · a box taken off stays off on every device; today\'s copy still shows at once'); return bad.length > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
