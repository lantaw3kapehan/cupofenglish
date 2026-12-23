/* 3761 (Misty 23 Dec 12:39 "teacher's access should be instant … especially in the evening") · opening takes less than half the time (13.0 s → about 5.6 s
   on a computer slowed 4 times), nothing taken out:
   1. behind the loading card, page watchers wait and get all changes at once before the card lifts (each used to ask "is it visible?" after every small
      change, and every question made the browser work out the whole page again);
   2. the screen under the card is not drawn until the card lifts;
   3. the Chinese line-break helper (3303) no longer reads through the app's own code;
   4. the browser does not repaint the blank page while it reads the app (rel=expect; browsers that do not know it open as before). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
all("  function W(cb){ var self = this, n = 0,", `  /* 3761: behind the loading card, watchers wait and get everything at once (settle3761), not after each of hundreds of small changes */
  var Q = [], tQ = 0, card = function(){ return document.documentElement.classList.contains('cur1320'); };
  function run3761(){ var L = Q; Q = []; L.forEach(function(q){ var r = q.r; q.r = null; try{ q.cb.call(q.self, r, q.self); }catch(e){ setTimeout(function(){ throw e; }, 0); } }); return L.length; }
  function wait3761(self, cb, list, box){ if(box.q && box.q.r){ for(var i = 0; i < list.length; i++) box.q.r.push(list[i]); } else { box.q = { self: self, cb: cb, r: list.slice() }; Q.push(box.q); }
    if(!tQ) tQ = setInterval(function(){ if(card()) return; clearInterval(tQ); tQ = 0; run3761(); }, 100); }   /* the card went away by another way (sign-in page) */
  window.settle3761 = function(){ var n = 0; return new Promise(function(res){ (function go(){ if(n++ > 6 || !run3761()) return res(); Promise.resolve().then(function(){ return 0; }).then(go); })(); }); };
  function W(cb){ var self = this, box = {}, n = 0,`, 1);
all("var inner = new MO(function(list){ if(window.__noStop2025", "var inner = new MO(function(list){ if(!self.__now3761 && card()) return wait3761(self, cb, list, box); if(window.__noStop2025", 1);
all("this.disconnect = function(){ targets = []; return inner.disconnect(); };", "this.disconnect = function(){ targets = []; if(box.q) { box.q.r = null; Q = Q.filter(function(q){ return q !== box.q; }); } return inner.disconnect(); };", 1);
all("  function off(){ if(!on) return; on = 0;", "  function off(){ if(!on || off.w) return; off.w = 1; const go = () => { off.w = 0; off0(); }; if(window.settle3761) settle3761().then(go, go); else go(); }\n  function off0(){ if(!on) return; on = 0;", 1);
all("try{ mo = new MutationObserver(() => { last = Date.now(); }); mo.observe(document.getElementById('app')", "try{ mo = new MutationObserver(() => { last = Date.now(); }); mo.__now3761 = 1; mo.observe(document.getElementById('app')", 1);
all("html.cur1320 #app{opacity:0!important;pointer-events:none!important}", "html.cur1320 #app{opacity:0!important;pointer-events:none!important;content-visibility:hidden}", 1);
all("const v = n.nodeValue; if(v.length > 30 && HIT.test(v)", "const v = n.nodeValue, p0 = n.parentNode; if(p0 && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p0.nodeName)) continue; if(v.length > 30 && HIT.test(v)", 1);
{ const i = s.indexOf('<head>'), j = s.lastIndexOf('</body>'); if(i < 0 || i > 2000 || j < 0) throw new Error('head / body'); s = s.slice(0, j) + '<i id="end3761" hidden></i>\n' + s.slice(j); s = s.slice(0, i + 6) + '\n<link rel="expect" href="#end3761" blocking="render">' + s.slice(i + 6); }
/* 5. the card waited a fixed 1.2 s after the screen was ready (every teacher's record shows it); 0.6 s: measured, nothing moves after it lifts */
all("now - dAt > +(window.__cap1320 || 1200)", "now - dAt > +(window.__cap1320 || 600)", 1);
all('const COE_V = 3129;', 'const COE_V = 3130;', 1);
fs.writeFileSync(f, s);
