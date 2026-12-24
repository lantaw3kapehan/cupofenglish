/* 3800: the teacher's Today, Schedule and Students in the frame of the new management screens */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* the shared frame (3781) also serves a teacher's screen: C.t */
all("const mine = () => on() && typeof VIEW !== 'undefined' && VIEW === C.view,", "const mine = () => (C.t ? typeof D !== 'undefined' && !!D && !D.mgr && !!D.me : on()) && typeof VIEW !== 'undefined' && VIEW === C.view,");
all("root = () => $i('v-' + C.view);", "root = () => $i((C.t ? 't80-' : 'v-') + C.view);");
all("'<div class=\"d62 s64 s67 s73 s79 s81\"><div class=\"top\"><h1>' + C.title", "'<div class=\"d62 s64 s67 s73 s79 s81' + (C.t ? ' s80\" data-v81=\"' + C.view : '') + '\"><div class=\"top\"><h1>' + C.title");
all("if(TL.indexOf(T) < 0) T = TL[0];", "if(TL.indexOf(T) < 0){ const k80 = C.tabk && TL.find(x => C.tabk(x) === C.tabk(T)); T = k80 || TL[0]; }");
all("const s = b && typeof VIEW !== 'undefined' && ALL[VIEW]; if(s && s.mine()){ ev.stopPropagation();".replace('const s = b', 's = b'), "s = b && typeof VIEW !== 'undefined' && ALL[VIEW]; if(s && s.mine() && !s.C.t){ ev.stopPropagation();");
all("const l = t.closest('.l79[data-r]'); if(l && w.contains(l)) s.A.sel({ r: l.dataset.r }); return; }", "const l = t.closest('.l79[data-r],.c80[data-r]'); if(l && w.contains(l) && !t.closest('a,button,input')) s.A.sel({ r: l.dataset.r }); return; }");
/* the frame wrote the same mark again on every look: only when it changed */
all("set(b, C.body(T, me)); b.dataset.k = T + S[T + 'sel'];", "set(b, C.body(T, me)); { const k2 = T + S[T + 'sel']; if(b.dataset.k !== k2) b.dataset.k = k2; }");
/* the calendars of the teacher's Schedule (2201, 3752) can be drawn by the new screen */
all("  function decorate(){\n    const v = document.getElementById('v-tsched');", "  window.cal2201 = { week, month };\n  function decorate(){\n    const v = document.getElementById('v-tsched');");
s = s.split('\n').map(l => /#v-tsched/.test(l) && /\.(c01|w5[0-9a-z]|ev36|dt36)/.test(l) && !/getElementById|querySelector|=>/.test(l) ? l.replace(/#v-tsched/g, ':is(#v-tsched,#t80-tsched)') : l).join('\n');
/* a 50-minute class in the week was called "two", a name the screens' frame uses for two columns: the class moved half an hour down. Its own name now */
all("(two ? ' two' : '') + (e.s95", "(two ? ' two52' : '') + (e.s95"); all(".w52e:not(.two):has(u)", ".w52e:not(.two52):has(u)");
/* the resting old page draws no second leave form */
all("function tlvHtml(){ if(!TLV) return '';", "function tlvHtml(){ if(!TLV || document.documentElement.classList.contains('t80')) return '';");
/* the gathered tasks, the interview's own buttons */
all("ACT = L.map(function(x){ return x.act; });", "ACT = L.map(function(x){ return x.act; }); window.__q80 = L;");
all("window.sess3794 = { canId: x => canId(x),", "window.sess3794 = { canId: x => canId(x), acts: x => { const h = rowT(x), i = h.indexOf('<div class=\"bt94\">'); return i < 0 ? '' : h.slice(i + 18, -12); },");
all("COE_V = 3152", "COE_V = 3153");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); const d = path.join(__dirname, '3800'); s = s.replace(a, () => '<style id="css3800">\n' + fs.readFileSync(path.join(d, 'x.css'), 'utf8') + '</style>\n<script id="b3800">\n' + fs.readFileSync(path.join(d, 't.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
