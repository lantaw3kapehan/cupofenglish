// 3656 (President audit 17 Dec, P0-01): Ask Operations / Request decision, built on the existing chain of command (2360).
//  President: a waiting Decision shows "Waiting for you", Acknowledge / In progress, and "Open ST-…" for the linked student; Acknowledge sends
//  op rstate once even on a double tap. Operations: a closed report shows "Resolved" and Reopen (op rstate reopen); never the word "President".
//  Student page: the President gets "Ask Operations"; Operations gets "Request decision" (report form opens as a Decision about the student)
//  and "Message Management"; without a private chat, Ask says "Operations contact unavailable". Synthetic data, coe-ops answered by the test.
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Ask Operations check could not run'); return true; } console.log('Ask Operations check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  const REP = (st, extra) => Object.assign({ id: 41, at: '2026-12-17T07:00:00Z', where: 'Sample Kid (ST-2099-001)', what: 'Extend the package by one week?', who: 'A parent', type: 'decision', urgent: false, answers: [], resolved: null, unread: false, state: st, stateAt: '2026-12-17T07:00:00Z', rec: 'ST-2099-001' }, extra || {});
  async function page(role){ const p = await browser.newPage({ viewport: { width: 1280, height: 900 } }); const calls = [];
    await p.route('**/*', async r => { const u = r.request().url(); if(u.startsWith('file:')) return r.continue();
      if(/functions\/v1\/coe-ops/.test(u)){ let b = {}; try{ b = JSON.parse(r.request().postData() || '{}'); }catch(e){} calls.push(b);
        let o = { ok: true };
        if(b.op === 'deskday') o = { ok: true, who: 'Celine', day: { done: 1, log: [] }, reports: [REP('waiting')], eod: [{ at: '2026-12-17T13:50:00Z', summary: { done: 3, waiting: [{ id: 41, where: 'Sample Kid (ST-2099-001)', state: 'ack', owner: 'Management', last: '2026-12-17T08:00:00Z' }] } }], watch: [], waiting: [], week: null, todo: 0 };
        if(b.op === 'myreports') o = { ok: true, reports: [REP('resolved', { answers: [{ at: '2026-12-17T08:00:00Z', text: 'Yes, one week.', decision: 'approved', by: 'CupOfEnglish' }], resolved: { at: '2026-12-17T08:01:00Z' } })] };
        if(b.op === 'rstate'){ await new Promise(z => setTimeout(z, 300)); }
        return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(o) }); }
      return r.abort(); });
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    await p.evaluate((role) => { D = role === 'pres' ? { mgr: true, pres: true, me: { name: 'CupOfEnglish', role: 'President' }, today: '2026-12-17' } : { mgr: true, pres: false, me: { name: 'Celine', role: 'Operations' }, today: '2026-12-17' }; }, role);
    return { p, calls }; }
  try{
    /* President */
    { const { p, calls } = await page('pres');
      const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
        try{ render(); }catch(e){} await W(2500); try{ go('home'); }catch(e){} try{ pl2360(1); }catch(e){} await W(1500);
        const card = document.getElementById('pd2360'); out.card = card ? card.innerText.replace(/\s+/g, ' ') : '';
        const ack = card && [...card.querySelectorAll('button')].find(b => b.textContent === 'Acknowledge'); if(ack){ ack.click(); ack.click(); } await W(900);
        STU = { code: 'ST-2099-001', name: 'Sample Kid' }; openSheet('<h1>Sample Kid</h1><div class="row"><button class="btn sm ghost" onclick="nt3623(\'ST-2099-001\')">Notify teacher</button></div>'); await W(300);
        out.stuBtns = [...document.querySelectorAll('#sheetBody button')].map(b => b.textContent);
        const t0 = []; const _t = window.toast; window.toast = m => t0.push(m); try{ toast = window.toast; }catch(e){} if(window.ask3656) ask3656('ST-2099-001', 'Sample Kid'); out.toast = t0.join(' | '); window.toast = _t; try{ toast = _t; closeSheet(); }catch(e){}
        return out; });
      const rs = calls.filter(c => c.op === 'rstate');
      if(!/Waiting for you/.test(r.card) || !/Acknowledge/.test(r.card) || !/In progress/.test(r.card) || !/Open ST-2099-001/.test(r.card)){ bad++; console.error('Ask Ops · President card: ' + r.card.slice(0, 400)); }
      if(!/Reports still open: Sample Kid \(ST-2099-001\) Acknowledged · next: you/.test(r.card)){ bad++; console.error('Ask Ops · end-of-shift open reports missing: ' + r.card.slice(0, 600)); }
      if(rs.length !== 1 || rs[0].id !== 41 || rs[0].st !== 'ack'){ bad++; console.error('Ask Ops · Acknowledge sent ' + JSON.stringify(rs)); }
      if(!r.stuBtns.map(x => x.toLowerCase()).includes('ask operations') || r.stuBtns.map(x => x.toLowerCase()).includes('request decision')){ bad++; console.error('Ask Ops · President student buttons ' + JSON.stringify(r.stuBtns)); }
      if(!/Operations contact unavailable/.test(r.toast)){ bad++; console.error('Ask Ops · no private chat message: ' + r.toast); }
      await p.close(); }
    /* Operations */
    { const { p, calls } = await page('ops');
      const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
        try{ render(); }catch(e){} await W(2500); try{ go('mtoday'); }catch(e){} try{ mload2360(1); }catch(e){} await W(1500);
        const my = document.getElementById('my2360'); if(my){ const d = my.querySelector('details'); if(d) d.open = true; } out.card = my ? my.innerText.replace(/\s+/g, ' ') : '';
        const ro = my && [...my.querySelectorAll('button')].find(b => b.textContent === 'Reopen'); if(ro) ro.click(); await W(900);
        STU = { code: 'ST-2099-001', name: 'Sample Kid' }; openSheet('<h1>Sample Kid</h1><div class="row"><button class="btn sm ghost" onclick="nt3623(\'ST-2099-001\')">Notify teacher</button></div>'); await W(300);
        out.stuBtns = [...document.querySelectorAll('#sheetBody button')].map(b => b.textContent);
        const rd = document.querySelector('#sheetBody button[onclick^="dec3656"]'); if(rd) rd.click(); await W(300);
        const f = document.getElementById('op2341'); out.form = f ? { where: (document.getElementById('op2341w') || {}).value, type: ((f.querySelector('#ty2360 .teal') || {}).dataset || {}).t } : null;
        document.querySelectorAll('#my2360 details').forEach(d => d.open = true); await W(100); out.anyPresident = /President|Misty/.test((document.getElementById('my2360') || {}).innerText || '');
        return out; });
      const rs = calls.filter(c => c.op === 'rstate');
      if(!/Resolved/.test(r.card)){ bad++; console.error('Ask Ops · Operations card state: ' + r.card.slice(0, 400)); }
      if(rs.length !== 1 || rs[0].st !== 'reopen'){ bad++; console.error('Ask Ops · Reopen sent ' + JSON.stringify(rs)); }
      const sb = r.stuBtns.map(x => x.toLowerCase()); if(!sb.includes('request decision') || !sb.includes('message management') || sb.includes('ask operations')){ bad++; console.error('Ask Ops · Operations student buttons ' + JSON.stringify(r.stuBtns)); }
      if(!r.form || r.form.where !== 'Sample Kid (ST-2099-001)' || r.form.type !== 'decision'){ bad++; console.error('Ask Ops · Request decision form ' + JSON.stringify(r.form)); }
      if(r.anyPresident){ bad++; console.error('Ask Ops · Operations sees the President\'s name or title'); }
      await p.close(); }
    /* server: one state from the history, the rstate rules */
    { const sv = require('fs').readFileSync(path.join(path.dirname(path.resolve(file)), 'server/coe-ops.ts'), 'utf8');
      const ok = /if \(op === "rstate"\)/.test(sv) && /if \(cur === st\) return out\(\{ ok: true, same: true \}\)/.test(sv) && /st === "reopen" && cur !== "resolved"/.test(sv) && /\["answered", "resolved", "seenans", "ack", "progress", "reopen"\]/.test(sv) && /waiting: mine\.map/.test(sv);
      if(!ok){ bad++; console.error('Ask Ops · server rstate / state / end-of-shift parts missing'); } }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   Ask Operations / Request decision: states, Acknowledge once, Reopen, linked student, student-page buttons by role, end-of-shift open list');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
