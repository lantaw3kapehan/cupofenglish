/* 3759 (23 Dec, steady app plan; Misty 11:38 "continue") · fixes only:
   1. Lesson Summary: the safe-to-share check read the summary 60 ms after it was drawn. While the panel was still opening (not visible yet) the browser
      gives no text, so the check skipped itself: no box, no hold, no record. Now Copy / Save / PDF stay off until the check has read the summary.
   2. "from September 22" under the start month comes from the package's start date (it came from the old hidden Google adjustment, gone since 23 Dec).
      One rule: every package that starts after the 1st shows it, not only some renewals.
   3. Safety stop (2025): a slow opening is not counted as a loop (until 10 s after the screen is up), and a report names the part of the page that kept
      changing instead of the watchers that were woken by it. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
/* 1 */
all("window.shSummary = async function(code){ const r = await _s.apply(this, arguments); setTimeout(() => paint(code), 60); return r; };",
 `window.shSummary = async function(code){ const r = await _s.apply(this, arguments); window.chk3759 = ready3759(code); return r; };
  /* 3759: wait until the summary can be read, with sharing off; then check it. A newer summary takes over from an older wait. */
  let SEQ3759 = 0;
  function ready3759(code){ const me = ++SEQ3759, sb = document.getElementById('sheetBody'), t0 = Date.now(); try{ if(!(typeof D !== 'undefined' && D && D.mgr) || !sb) return Promise.resolve(); }catch(e){ return Promise.resolve(); }
    LAST = null; const B = [...sb.querySelectorAll(BTN)]; B.forEach(b => { b.disabled = true; b.title = 'Checking the numbers'; });
    return new Promise(res => { const go = () => { if(me !== SEQ3759 || !B.every(b => b.isConnected)) return res();
        if(!(sb.innerText || '').trim() && (sb.textContent || '').trim() && Date.now() - t0 < 120000) return setTimeout(go, 120);
        B.forEach(b => { b.disabled = false; b.title = ''; }); paint(code); res(); }; setTimeout(go, 60); }); }`, 1);
all("setTimeout(async () => { try{ const p = document.getElementById('sc2524'), sb =", "setTimeout(async () => { try{ await window.chk3759; const p = document.getElementById('sc2524'), sb =", 1);
/* 2 */
all("cut = x => kids.some((k, j) => (ADJ[j] || {})[x.i]) && st && st.getDate() > 1", "cut = x => st && st.getDate() > 1", 1);
all("${a1886 && st && st.getDate() > 1 && st.getMonth() === x.d.getMonth()", "${st && st.getDate() > 1 && st.getMonth() === x.d.getMonth()", 1);
/* 3 */
all("clearInterval(tq);\n    try{ if(typeof TOKEN !== 'undefined' && TOKEN && typeof D !== 'undefined' && D && D.me){ const row = { fn: 'boot:'", "clearInterval(tq); window.__up3759 = Date.now();\n    try{ if(typeof TOKEN !== 'undefined' && TOKEN && typeof D !== 'undefined' && D && D.me){ const row = { fn: 'boot:'", 1);
all("function W(cb){ var self = this, n = 0, t0 = 0, until = 0, targets = [], name = '';", `/* 3759: still opening = the loading card is up, or went away less than 10 s ago */
  var opening = function(){ return performance.now() < 20000 || document.documentElement.classList.contains('cur1320') || (window.__up3759 && Date.now() - window.__up3759 < 10000); };
  /* 3759: what keeps changing: the place (nearest id) and the piece added, removed or rewritten there */
  function src(list, T){ for(var i = 0; i < list.length && i < 5; i++){ var m = list[i], e = m.target.nodeType === 1 ? m.target : m.target.parentNode, x = (m.addedNodes && m.addedNodes[0]) || (m.removedNodes && m.removedNodes[0]), k = e && e.closest ? e.closest('[id]') : null;
      var p = function(z){ return !z ? '' : z.nodeType === 3 ? 'text' : (z.id ? '#' + z.id : z.nodeName.toLowerCase() + (typeof z.className === 'string' && z.className ? '.' + z.className.trim().split(/\\s+/)[0] : '')); };
      var q = (k ? '#' + k.id : p(e)).slice(0, 16) + (m.type === 'attributes' ? '@' + m.attributeName : (m.addedNodes && m.addedNodes.length ? '+' : m.type === 'characterData' ? '~' : '-') + p(x).slice(0, 16)); T[q] = (T[q] || 0) + 1; } }
  function W(cb){ var self = this, n = 0, t0 = 0, until = 0, targets = [], name = '', TOP = {};`, 1);
all("if(window.__noStop2025 || performance.now() < 20000) return cb.call(self, list, self);", "if(window.__noStop2025 || opening()) return cb.call(self, list, self);", 1);
all("if(now - t0 > 2000){ t0 = now; n = 0; }", "if(now - t0 > 2000){ t0 = now; n = 0; TOP = {}; }\n      if(n > 100) try{ src(list, TOP); }catch(e){}", 1);
all("until = now + 30000; report(name);", "until = now + 30000; var top = Object.keys(TOP).sort(function(a, b){ return TOP[b] - TOP[a]; })[0]; report(top || name);", 1);
all('const COE_V = 3128;', 'const COE_V = 3129;', 1); fs.writeFileSync(f, s);
