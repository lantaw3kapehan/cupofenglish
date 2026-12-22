// 3753 (Owen): Lesson Summary lists each compensation with its date, adds one by date and takes one back; Package numbers to check offers "Give compensation" / "Not due".
// Usage: node tools/test-compensation-3753.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Compensation check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Compensation: ' + m); } };
  try{ const p = await b.newPage({ viewport: { width: 1280, height: 1100 } }), sent = []; p.on('dialog', d => d.accept());
    const docs = { 'sys:returned': { data: { by: { 'ST-2099-047': [{ d: '2026-07-19', t: '', u: 0.5, teacher: 'Resa', id: 'day|x', by: 'Celine' }] }, ret: { 'ST-2099-047': 1 } } }, 'mgmt:enginecheck': { data: { resolved: [], items: [{ k: 'a'.repeat(32), kind: 'compensation_missing', code: 'ST-2099-038', name: 'Roy', teacher: 'Julia', why: '9 Sep 2026: teacher absent.', x: { day: '2026-09-09', units: 0.5 } }] } } };
    await p.addInitScript(L => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); localStorage.setItem('coe.ec3447', JSON.stringify({ L, R: [] })); }catch(e){} }, docs['mgmt:enginecheck'].data.items);   /* the last list is shown at once, as on a real laptop: the test does not depend on when it is fetched */
    await p.route('**/*', r => { const u = r.request().url(); if(/functions\/v1\/coe-ops$/.test(u)){ const j = JSON.parse(r.request().postData() || '{}'); if(/^(comp|compdel|engineok)$/.test(j.op)) sent.push(j); return r.fulfill({ contentType: 'application/json', body: '{"ok":true}' }); }
      if(/functions\/v1\/coe$/.test(u)) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, docs }) }); return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { mgr: true, pres: true, me: { name: 'Test' }, today: '2026-12-22' }; TOKEN = 'x'.repeat(40);
      const mk = () => ({ cols: ['row', 'code', 'name', 'cn', 'teacher', 'transfer', 'carry', 'incentive', 'enrolled', 'months', 'today', 'sub', 'finished', 'available', 'active', 'start', 'deadline', 'shared', 'source'], months: ['Dec 26'], engine: 3447, fixes: [], rows: [[1, 'ST-2099-047', 'Owen', '', 'Resa', '', '', 0, 33, [1], 0, 0, 24, 10, true, '2026-05-12', '2027-01-12', '', '']] });
      AT = mk(); loadActive = async () => { AT = mk(); return AT; }; if(window.ret3753) await ret3753.reload(); await W(300);
      try{ await Promise.race([shSummary('ST-2099-047'), W(6000)]); }catch(e){} await W(1200); const bx = document.getElementById('cp3753'); if(!bx) return { none: 1 };
      const o = { txt: bx.innerText }; document.getElementById('cpD').value = '2026-05-14'; document.getElementById('cpN').value = 'Teacher absent'; document.getElementById('cpS').click(); await W(4000);
      const d = document.querySelector('#cp3753 [data-del]'); if(d) d.click(); await W(4000); try{ closeSheet(); go('home'); }catch(e){} await W(2500); window.dispatchEvent(new HashChangeEvent('hashchange')); await W(800);
      const c = document.getElementById('ec3447'); o.card = c ? c.textContent : ''; const g = c && [...c.querySelectorAll('button')].find(x => /Give compensation/.test(x.textContent)); if(g) g.click(); await W(800); return o; });
    if(process.env.SHOT) console.log(JSON.stringify(r), JSON.stringify(sent.map(x => ({ ...x, token: '' }))));
    if(r.none) need(0, 'the Compensation box is not in the Lesson Summary'); else { need(/\+1/.test(r.txt) && /19 Jul 2026: \+0\.5/.test(r.txt) && /Teacher Resa/.test(r.txt), 'list: ' + r.txt.slice(0, 200)); need(/\+0\.5 more was entered before 9 Nov/.test(r.txt), 'the part without a date is not said');
      const a = sent.find(x => x.op === 'comp'); need(a && a.code === 'ST-2099-047' && a.day === '2026-05-14' && a.units === 0.5 && a.teacher === 'Resa', 'add: ' + JSON.stringify(a)); need(sent.some(x => x.op === 'compdel' && x.id === 'day|x'), 'take back not sent');
      const g = sent.find(x => x.op === 'engineok'); need(g && g.res === 'comp' && g.day === '2026-09-09' && g.units === 0.5 && g.teacher === 'Julia', 'check card: ' + JSON.stringify(g) + ' ' + (r.card || '').slice(0, 160)); }
  } finally { await b.close(); } if(!bad) console.log('ok   Compensation: listed by date, added and taken back in Lesson Summary; the check card gives it in one tap'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
