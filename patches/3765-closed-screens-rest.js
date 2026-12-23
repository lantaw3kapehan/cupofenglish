/* 3765 (Misty 23 Dec 15:16, Celine's login "Page Unresponsive", since 3131): with the new Overview and To Do, the old To Do stays closed, but on Operations'
   login three old rules went on drawing into it. Two of them (2529 "keep the summary list right after the Ops desk" and 3544 "put every card in its lane")
   took the same card from each other without end, and the safety stop (2025) sleeps for the first 20 s after opening, so the page froze at each opening.
   1. A closed old screen rests: nothing draws into it (rest3765).   2. Rule 2529 never takes a card out of a lane.   3. On management the safety stop also
   works while opening: a watcher woken 400 times inside one task is a loop, never a normal opening.   Test: tools/test-closed-rest-3765.js */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 100)); s = s.split(a).join(b); };
one("if(window.__noStop2025 || opening()) return cb.call(self, list, self); var now = Date.now();", "if(window.__noStop2025) return cb.call(self, list, self); var now = Date.now();\n      if(opening()){ if(!(typeof D !== 'undefined' && D && D.mgr) || until > now) return until > now ? undefined : cb.call(self, list, self);   /* 3765 */\n        if(!box.b){ box.b = 1; box.n = 0; setTimeout(function(){ box.b = 0; }, 0); } if(++box.n <= 400) return cb.call(self, list, self); n = 200; }");
one("(function(){\n  if(window.__3762) return; window.__3762 = 1;", "window.rest3765 = v => !!(window.nv3762 && typeof VIEW !== 'undefined' && VIEW !== v && nv3762(v === 'home' ? 'home' : 'mtoday') !== v);   /* 3765: true = the old screen v is closed and replaced: draw nothing into it */\n(function(){\n  if(window.__3762) return; window.__3762 = 1;");
one("window.nv3762 = v => { if(!on())", "window.nv3762 = (v, ask) => { if(ask) return on() ? (v === 'home' ? 'ovw' : v === 'mtoday' ? 'desk' : v) : v; if(!on())");
s = s.split("nv3762(v === 'home' ? 'home' : 'mtoday') !== v);").join("nv3762(v, 1) !== v);");
one("function paint(){ if(!ops()) return; HTML = html(); var v = document.getElementById('v-mtoday'); if(!v) return;", "function paint(){ if(!ops()) return; HTML = html(); if(window.rest3765 && rest3765('mtoday')) return; var v = document.getElementById('v-mtoday'); if(!v) return;");
one("const od = document.getElementById('od2341'); if(!od) return;\n      const S = window.scan2526(false);", "if(window.rest3765 && rest3765('mtoday')) return; const od = document.getElementById('od2341'); if(!od) return;\n      const S = window.scan2526(false);");
one("n = document.getElementById('ns2526'); if(o && !n && window.__ns2529)", "n = document.getElementById('ns2526'); if((window.rest3765 && rest3765('mtoday')) || (n && n.closest('.dk-b'))) return; if(o && !n && window.__ns2529)");
one("function build(){ if(busy || !mgr()) return; var v = document.getElementById('v-mtoday');", "function build(){ if(busy || !mgr() || (window.rest3765 && rest3765('mtoday'))) return; var v = document.getElementById('v-mtoday');");
one("mo = new MutationObserver(function(M){ if(busy || !mgr()) return;", "mo = new MutationObserver(function(M){ if(busy || !mgr() || (window.rest3765 && rest3765('mtoday'))) return;");
one('COE_V = 3131', 'COE_V = 3132');
fs.writeFileSync(f, s);
