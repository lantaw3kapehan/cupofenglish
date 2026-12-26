/* 3816 (Misty 26 Dec 10:42 "make sure that it's also actionable in there? like buttons can be clicked straightforwardly for the next steps" · 10:43 "what's finished or done should fold in DONE" · 10:50 "yes, build"):
   1. Every To Do button names the next step and opens the exact place: Countersign, Decide (a late), Message Teacher, Reply, Visit Class, Open Payroll, Enter Bills. No line says only "Open".
   2. A finished line stays 10 seconds (Undo when it was a tap), then folds into Done Today. New lines come in by themselves. Never while the mouse is on the list, a finger just touched, a window is open or somebody is writing.
   3. Cured on the way: on a phone the answer typed in the window was not read (the hidden details column was read instead); opening To Do again within 10 seconds hid the Undo. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
/* 1 */
all("  const acts = x => { const q93 = window.act3793", "  const acts = x => { const q16 = window.act3816 && act3816(x, { get: get, copy: copy, base: acts0, ok: ok, day: day }); return q16 || acts0(x); };\n  const acts0 = x => { const q93 = window.act3793");
all("const u = m ? m.t + (m.saved ? '' : ' You can still undo it.') : g ? 'Finished.' : x.u;", "const u = m ? m.t + (m.saved ? '' : ' You can still undo it.') : g ? ended(x) : a.u || x.u;");
all("E(m ? m.t : g ? 'Finished.' : x.u) + '</div><dl>'", "E(m ? m.t : g ? ended(x) : a.u || x.u) + '</div><dl>'");
all(": g ? '<span class=\"m\">Done</span>' :", ": g ? '<span class=\"m\">' + (DONE.some(z => z.k === x.k) ? 'Done' : '') + '</span>' :");
all("  function row(x, dn){ const m = MINE[x.k]", "  const ended = x => DONE.some(z => z.k === x.k) ? 'Finished.' : 'No longer on the list.';   /* 3816: only what is really done says so */\n  function row(x, dn){ const m = MINE[x.k]");
/* a button that needs words can bring them ready (o.pre) */
all("+ E(NOTE.k === x.k ? NOTE.v || '' : '') + '</textarea>'", "+ E(NOTE.k === x.k ? NOTE.v || '' : c[2].pre || '') + '</textarea>'");
all("'<textarea rows=\"2\" data-note=\"'", "'<textarea rows=\"' + (c[2].pre ? 4 : 2) + '\" data-note=\"'");
all("if(o.text){ const el = document.querySelector('[data-note=\"' + i + '\"]');", "if(o.text){ const bx = btn && btn.closest && btn.closest('.d62s,.d62'), el = (bx || document).querySelector('[data-note=\"' + i + '\"]');");
all("else paint(); if(small()) sheet(d.s); }", "else paint(); if(small()) sheet(d.s); else if(b.classList.contains('b')){ const t = document.querySelector('#v-desk .pn textarea[data-note]'); if(t) t.focus(); } }");
all("  function run(k, i, btn){ const x = L.items.find(z => z.k === k); if(!x || MINE[k]) return;", "  const blur16 = () => { const a = document.activeElement; if(a && a.tagName === 'TEXTAREA' && a.closest('.d62 .pn')) a.blur(); };   /* a box that is left behind never keeps the old details on screen */\n  function run(k, i, btn){ const x = L.items.find(z => z.k === k); if(!x || MINE[k]) return;");
all("MINE[k] = { t: o.done, at: Date.now() }; delete GONE[k];", "blur16(); MINE[k] = { t: o.done, at: Date.now() }; delete GONE[k];");
all("else if(d.s){ SEL = d.s; NOTE = {};", "else if(d.s){ blur16(); SEL = d.s; NOTE = {};");
all("const r = c[1](btn); if(r && r.catch) r.catch(() => {}); }", "const r = c[1](btn); if(r && r.catch) r.catch(() => {}); if(o.sync) after16(); }");
/* 2 */
all("if(!y){ GONE[x.k] = 1; return x; }", "if(!y){ GONE[x.k] = GONE[x.k] || Date.now(); return x; }");
all("if(!have[k] && !MINE[k]) WAIT[k] = now[k]; }); keep(); }", "if(!have[k] && !MINE[k]) WAIT[k] = now[k]; }); wait16 = Object.keys(WAIT).length ? wait16 || Date.now() : 0; keep(); }");
all("  function settle(){ /* opening a screen is the moment to tidy: finished lines leave, waiting ones come in */ if(!L) return;\n    L.items = L.items.filter(x => !MINE[x.k] && !GONE[x.k]).map(x => WAIT[x.k] || x);",
    "  let wait16 = 0, touch16 = 0; const hold16 = () => window.__fold3816 || 10e3;\n  function settle(auto){ /* opening a screen is the moment to tidy: finished lines leave, waiting ones come in. 3816 auto: the same by itself after 10 seconds; a line that can still be undone stays */ if(!L) return; const T = Date.now(), G0 = GONE, stay = k => pend[k] || (auto && ((GONE[k] && T - GONE[k] < hold16()) || (MINE[k] && T - MINE[k].at < hold16())));\n    L.items = L.items.filter(x => stay(x.k) || (!MINE[x.k] && !GONE[x.k])).map(x => stay(x.k) ? x : WAIT[x.k] || x);");
all("WAIT = {}; GONE = {}; Object.keys(MINE).forEach(k => { if(!pend[k]) delete MINE[k]; }); keep(); }",
    "WAIT = {}; wait16 = 0; GONE = {}; Object.keys(G0).forEach(k => { if(stay16(k, G0, T, auto)) GONE[k] = G0[k]; }); Object.keys(MINE).forEach(k => { if(!pend[k] && !(auto && T - MINE[k].at < hold16())) delete MINE[k]; }); keep(); }\n" +
    "  const stay16 = (k, G0, T, auto) => auto && T - G0[k] < hold16();\n" +
    "  /* 3816: folds by itself, and only when nobody is on the list. The line she looks at keeps its place on the screen */\n" +
    "  ['touchstart', 'touchmove', 'wheel', 'keydown', 'click', 'scroll'].forEach(n => window.addEventListener(n, () => { touch16 = Date.now(); }, { passive: true, capture: true }));\n" +
    "  function fold16(){ if(typeof VIEW === 'undefined' || VIEW !== 'desk' || !L || !on() || document.hidden) return; const T = Date.now(), h = hold16(), v = $i('v-desk'), sh = $i('sheet'), a = document.activeElement; if(!v || !v.firstChild) return;\n" +
    "    const due = L.items.some(x => !pend[x.k] && ((MINE[x.k] && T - MINE[x.k].at >= h) || (GONE[x.k] && T - GONE[x.k] >= h))) || (wait16 && T - wait16 >= h); if(!due) return;\n" +
    "    if(T - touch16 < h || (sh && sh.classList.contains('on')) || NOTE.k || (a && v.contains(a) && a.tagName === 'TEXTAREA') || (window.matchMedia && matchMedia('(hover:hover)').matches && v.querySelector('.md:hover'))) return;\n" +
    "    const R = [...v.querySelectorAll('.ls .r[data-r]')], out = k => (MINE[k] || GONE[k]) && !pend[k], y = R.filter(e => !out(e.dataset.r) && e.getBoundingClientRect().bottom > 80)[0], y0 = y && y.getBoundingClientRect().top, k = y && y.dataset.r; settle(1); paint();\n" +
    "    if(k && window.scrollY > 0){ const z = v.querySelector('.ls .r[data-r=\"' + CSS.escape(k) + '\"]'), d = z ? z.getBoundingClientRect().top - y0 : 0; if(Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' }); } }\n" +
    "  setInterval(() => { try{ fold16(); }catch(e){ console.warn('3816', e); } }, 1000);\n" +
    "  /* a window opened from a line: when it closes, the list asks again, so the line is finished at once */\n" +
    "  function after16(){ let n = 0, seen = 0; const h = setInterval(() => { const sh = $i('sheet'), o = !!(sh && sh.classList.contains('on')); if(o) seen = 1; if(++n > 1800 || (!seen && n > 8)) return clearInterval(h); if(seen && !o){ clearInterval(h); at = 0; if(VIEW === 'desk' || VIEW === 'ovw') get(1); } }, 500); }");
all("' Comes back on ' + dd(z.back) + ' if needed.'", "' Comes back ' + (dd(z.back) === dd(Date.now()) ? 'at ' + HM(Date.parse(z.back)) : 'on ' + dd(z.back)) + ' if needed.'");
all("const shown = {}; Object.keys(MINE).forEach(k => shown[k] = 1);", "const shown = {}; Object.keys(MINE).concat(Object.keys(GONE)).forEach(k => shown[k] = 1);");
/* Notices: open one conversation by its first message; Monitor: open one class of today */
all("  window.ntc3774 = { paint: paint,", "  window.ntc3774 = { open: id => { build(); const f = Object.keys(IT).find(k => IT[k].some(z => z.L.some(y => y.root.id === id))); if(!f) return false; F = f; Q = KIND = ''; paint(); pick(IT[f].find(z => z.L.some(y => y.root.id === id)).id, 1); return true; }, paint: paint,");
all("  let back = 0;\n  function message(n){", "  window.openClass3816 = id => openClass(id);\n  let back = 0;\n  function message(n){");
all('<i id="end3761" hidden></i>', String.raw`<style id="css3816">.lt16 h1{margin:0 0 4px;padding-right:44px}.lt16 .o16{display:grid;grid-template-columns:132px minmax(0,1fr);gap:12px;align-items:center;border-top:1px solid #E8E6EF;padding:10px 0}.lt16 .o16 button.b{width:100%}.lt16 a{color:#0E6F68;font-weight:500}.d62s textarea[data-note]{margin-bottom:12px}
@media(max-width:480px){.lt16 .o16{grid-template-columns:112px minmax(0,1fr)}}</style>
<script id="b3816">
/* 3816 (Misty 26 Dec 2026 10:42): the next step of every To Do line that only said "Open". act3816(line, tools) → its buttons, or null (the older rules decide). It uses the windows and saves that exist. */
(function(){
  if(window.act3816) return; const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), low = s => String(s || '').trim().toLowerCase(), cap = s => String(s || '').replace(/^./, c => c.toUpperCase());
  const W = ms => new Promise(r => setTimeout(r, ms)), nav = { nav: 1 }, sync = { nav: 1, sync: 1 }, own = x => cap((x.x || {}).teacher || String(x.t || '').replace(/^Teacher\s+/i, '')), done = 'Closes by itself when it is finished.', isOn = () => { const s = document.getElementById('sheet'); return !!(s && s.classList.contains('on')); };
  const stu = x => x.code && /^ST-/.test(x.code) ? [['Open Student', () => openStudent(x.code), nav]] : [];
  /* that teacher's contract page, not the list */
  async function contract(n){ openSheet('<div class="ct"><h1>Contract</h1><div class="sub">Loading…</div></div>'); document.getElementById('sheet').classList.add('wide'); let D0 = null; try{ D0 = await ct3773.load(1); }catch(e){} if(!isOn()) return; const t = D0 && (D0.teachers || []).find(z => low(z.name) === low(n)); if(!t) return ctAdmin(); ctTeacher(t.name); }
  /* one late: what each answer means, one tap */
  let LT = null;
  function late(x, h){ LT = { x: x, h: h }; const z = x.x || {}, k = z.kind || 'Late', ct = k === 'Late time-in' ? 'Teacher Late Time-in' : k === 'Missed lesson' ? 'Teacher Missed Lesson' : 'Teacher Late to Class', o = (c, w, t, p) => '<div class="o16"><button type="button" class="b' + (p ? ' p' : '') + '" data-l16="' + c + '">' + w + '</button><span class="m">' + t + '</span></div>';
    const D0 = (x.d || []).filter(y => y && y[1]).concat(z.net ? [['Internet', z.net]] : []); openSheet('<div class="d62s lt16"><h1>' + E(x.t) + '</h1><div class="m">' + E(String(x.u || '').replace(/\s*Excuse, waive or keep it\.$/, '')) + '</div><dl>' + D0.map(y => '<dt>' + E(y[0]) + '</dt><dd>' + E(y[1]) + '</dd>').join('') + '</dl>' + (/^https:/.test(z.proof || '') ? '<p><a href="' + E(z.proof) + '" target="_blank" rel="noopener">See the Time-In Picture</a></p>' : '')
      + o('Excused', 'Excused', 'A ' + ct + ' case at the excused rate.') + o('Unexcused', 'Unexcused', 'A ' + ct + ' case at the unexcused rate.') + o('Waive', 'Waive', 'No penalty.') + '<div class="m" data-m16 role="status" style="margin-top:8px">The amount comes from the policy and goes into the pay.</div></div>'); }
  document.addEventListener('click', async ev => { const b = ev.target.closest && ev.target.closest('[data-l16]'); if(!b || !LT) return; const q = LT, c = b.dataset.l16, row = +String(q.x.k).split(':')[1], P = b.closest('.lt16'), all = [...P.querySelectorAll('[data-l16]')]; if(all.some(z => z.disabled)) return; all.forEach(z => { z.disabled = true; }); const t0 = b.textContent; b.textContent = 'Saving…';
    try{ const r = await api('decideLate', TOKEN, row, c); if(!r || r.ok === false) throw r; try{ dec2538.add(dec2538.late(row)); if(typeof MO !== 'undefined' && MO && MO.late) MO.late = MO.late.filter(l => +l.row !== row); }catch(e){} if(LT === q){ LT = null; closeSheet(); } toast(q.x.t + ': ' + (c === 'Waive' ? 'waived.' : c.toLowerCase() + '.') + (r.caseId ? ' Case ' + r.caseId + '.' : '')); }
    catch(e){ all.forEach(z => { z.disabled = false; }); b.textContent = t0; const m = P.querySelector('[data-m16]'); if(m){ m.textContent = 'Not saved. ' + ((e && (e.msg || e.error)) || 'Check your internet and try again.'); m.style.color = '#B42318'; } } });
  /* the conversation itself, with the answer box ready */
  async function reply(x){ const z = x.x || {}; if(!z.th || !(window.ntc3774 && ntc3774.open)) return openAt3793('msgs', z.find || own(x)); go('msgs'); for(let i = 0; i < 24; i++){ await W(i ? 250 : 60); if(VIEW !== 'ntc'){ if(i < 4) continue; return; } try{ if(ntc3774.open(z.th)) return; }catch(e){} }
    const f = document.querySelector('#v-ntc input[type=search]'); if(f && f.offsetParent && !f.value){ f.value = z.find || own(x); f.dispatchEvent(new Event('input', { bubbles: true })); } }
  /* the case form with the bill already chosen; the amount is typed by the person */
  async function bills(x){ const L = x => typeof AC !== 'undefined' && AC && AC.lists; if(!L()){ toast('Opening…'); try{ await loadActions(true); }catch(e){} } if(!L()) return go('actions'); caseSheet(); const n = low((x.x || {}).teacher || String(x.k).split(':')[1]), ym = String(x.k).split(':')[2] || '', m = JSON.stringify(x.d || '').match(/enter the (.+?) in Cases/), set = (id, v) => { const el = document.getElementById(id); if(!el || !v) return; if(el.tagName === 'SELECT'){ const o = [...el.options].find(o => low(o.value) === low(v) || low(o.text) === low(v)); if(!o) return; el.value = o.value; } else el.value = v; };
    await W(60); set('cS', 'Utilities'); set('cE', n); set('cT', 'Deductions'); set('cPM', ym); set('cX', m ? m[1].split(/, | and /)[0] : ''); const a = document.getElementById('cA'); if(a) a.focus(); }
  const NAME = [[/^trep:|^trial:/, 'Open Trial'], [/^enq:/, 'Open Enquiry'], [/^lvchk:/, 'Check Leave'], [/^leave:/, 'Decide'], [/^who:/, 'Choose Who Asked'], [/^tnotes:/, 'Check Notes'], [/^pic:/, 'Check Pictures'], [/^fix:/, 'Fix Record'], [/^pay:/, 'Open Payroll']];
  window.act3816 = (x, h) => { const k = String(x.k || ''), z = x.x || {}, n = own(x);
    if(/^contract:/.test(k)){ const st = k.split(':')[2], open = () => contract(n); if(st === 'signed') return { main: ['Countersign', open, sync], more: [], note: () => 'You sign on the contract page of ' + x.t + '. Closes by itself when both have signed.' };
      if(st === 'declined') return { main: ['Answer', open, sync], more: [], note: () => 'You answer on the contract page of ' + x.t + '.' };
      return { main: ['Remind Teacher', null, { text: 'Message', pre: 'Hi Teacher ' + n + ', your contract is still waiting for your signature. Please open Contract in your app, read it and sign it, or send us your question there. Thank you!', done: 'Teacher reminded today.', back: h.day(1), save: t => api('mgmtMsgSend', TOKEN, [n], t, true, null).then(h.ok) }], more: [['Open Contract', open, sync]], note: () => 'If it is still not signed tomorrow, it comes back.' }; }
    if(/^tin:/.test(k)){ const t = cap(k.split(':')[1]), g = 'Hi Teacher ' + t + ', your class' + (z.stu ? ' with ' + z.stu : '') + (z.at ? ' is at ' + z.at + ' and' : ' is soon and') + ' you are not timed in yet. Please time in now. Thank you!';
      return { main: ['Message Teacher', null, { text: 'Message', pre: g, done: 'Teacher messaged.', back: new Date(Date.now() + 10 * 6e4).toISOString(), save: m => api('mgmtMsgSend', TOKEN, [t], m, true, null).then(h.ok) }], more: [['Open Monitor', () => go('monitor'), nav]], note: () => 'Closes by itself when the teacher times in. If not, it comes back in 10 minutes.' }; }
    if(/^late:/.test(k)) return { main: ['Decide', () => late(x, h), nav], more: [], note: () => 'Excused, unexcused or waived. Closes by itself when it is saved.' };
    if(/^tw:/.test(k)) return { main: ['Reply', () => reply(x), nav], more: [], note: () => 'Closes by itself when the teacher has an answer.' };
    if(/^bills:/.test(k)) return { main: ['Enter Bills', () => bills(x), sync], more: [['Open Cases', () => go('actions'), nav]], note: () => 'One case for each bill. Closes by itself when all are entered.' };
    if(/^visits:/.test(k)){ const now = Date.now(), live = z.cls && +z.s <= now && +z.e > now; return { u: live ? 'On now: Teacher ' + cap(z.teacher) + ' with ' + z.stu + '.' : '', main: live ? ['Visit Class', () => openClass3816(z.cls), nav] : ['Open Monitor', () => go('monitor'), nav], more: live ? [['Open Monitor', () => go('monitor'), nav]] : [], note: () => 'Closes by itself after 5 visits today.' }; }
    if(x.kind === 'engine' && !/^(compensation|referral)_missing$/.test(x.act)){ const all = ['Open Package Numbers', () => one3775('pkg'), nav], s = stu(x); return { main: s.length ? s[0] : all, more: s.length ? [all] : [], note: () => 'Closes by itself when it is solved.' }; }
    const a = h.base(x); if(a && a.main[0] === 'Open'){ const w = NAME.find(y => y[0].test(k)); if(w) a.main[0] = w[1]; } return a; };
})();
</script>
<i id="end3761" hidden></i>`);
all('COE_V = 3164', 'COE_V = 3165');
fs.writeFileSync(f, s);
