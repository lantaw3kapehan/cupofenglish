/* 3764 (Misty 23 Dec 15:03–15:08): new Schedule, Deadlines and Monitor for management, in the look and rules of Overview and To Do (3762).
   The old Schedule and Monitor screens stay in the app and do nothing while closed. Teachers: no change (every rule asks D.mgr).
   Also: a time-in 29 minutes BEFORE class no longer reads "29 min late". */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 110)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3764', n), 'utf8');
/* doors */
all("return v === 'home' ? 'ovw' : v === 'mtoday' ? 'desk' : v; };", "return v === 'home' ? 'ovw' : v === 'mtoday' ? 'desk' : v === 'schedule' ? 'sch' : v === 'monitor' ? 'mnt' : v; };", 1);
all("if(!on()) return v === 'ovw' ? 'home' : v === 'desk' ? 'mtoday' : v;", "if(!on()) return v === 'ovw' ? 'home' : v === 'desk' ? 'mtoday' : v === 'sch' ? 'schedule' : v === 'mnt' ? 'monitor' : v;", 1);
all("const m = VIEW === 'ovw' ? 'home' : VIEW === 'desk' ? 'mtoday' : ''; if(m)", "const m = VIEW === 'ovw' ? 'home' : VIEW === 'desk' ? 'mtoday' : VIEW === 'sch' ? 'schedule' : VIEW === 'mnt' ? 'monitor' : ''; if(m)", 1);
all("window.on3762 = () => { if(mark()) open();", "window.on3762 = () => { mark(); if(VIEW === 'ovw' || VIEW === 'desk') open(); else if(on() && window.open3764 && /^(sch|mnt|mcal)$/.test(VIEW)) open3764();", 1);
all("'chat','ovw','desk'];", "'chat','ovw','desk','sch','mnt'];", 1);
all('<div id="v-desk" class="hide"></div>', '<div id="v-desk" class="hide"></div>\n<div id="v-sch" class="hide"></div>\n<div id="v-mnt" class="hide"></div>', 1);
all("const MGMT_ONLY1997 = /^(ovw|desk|", "const MGMT_ONLY1997 = /^(ovw|desk|sch|mnt|", 1);
all("ovw: 'overview', desk: 'todo' };\n  const HV = {}", "ovw: 'overview', desk: 'todo', sch: 'schedule', mnt: 'monitor' };\n  const HV = {}", 1);
all("const SUB = { ovw: 'home', desk: 'mtoday',", "const SUB = { ovw: 'home', desk: 'mtoday', sch: 'schedule', mnt: 'monitor',", 1);
/* the closed old Schedule and Monitor rest too (3765) */
all("(v === 'home' ? 'ovw' : v === 'mtoday' ? 'desk' : v) : v;", "(v === 'home' ? 'ovw' : v === 'mtoday' ? 'desk' : v === 'schedule' ? 'sch' : v === 'monitor' ? 'mnt' : v) : v;", 1);
all("function put(){ const v = document.getElementById('v-monitor'); if(!v || !H) return;", "function put(){ if(window.rest3765 && rest3765('monitor')) return; const v = document.getElementById('v-monitor'); if(!v || !H) return;", 1);
all("  function dec(){ const v = $('v-monitor');", "  function dec(){ if(window.rest3765 && rest3765('monitor')) return; const v = $('v-monitor');", 1);
/* whatever refreshed the old Schedule refreshes the new one */
{ const n = s.split("VIEW === 'schedule'").length - 1; if(n < 20) throw new Error('schedule checks: ' + n); s = s.split("VIEW === 'schedule'").join("(VIEW === 'schedule' || VIEW === 'sch')"); }
all("if(views.indexOf(VIEW) < 0) return; if((VIEW === 'schedule'", "if(views.indexOf(VIEW === 'sch' ? 'schedule' : VIEW === 'mnt' ? 'monitor' : VIEW) < 0) return; if(VIEW === 'mnt'){ if(window.day3764) open3764(); return; } if((VIEW === 'schedule'", 1);
all("['mtoday', 'home', 'todo', 'monitor'].indexOf(v) < 0", "['mtoday', 'home', 'todo', 'monitor', 'ovw', 'desk', 'mnt'].indexOf(v) < 0", 1);
all("if(v === 'schedule' && SC) SC._t = 0;", "if((v === 'schedule' || v === 'sch') && SC) SC._t = 0;", 1);
all("if(v === 'monitor'){ if(M.tab === 'Time-ins') M.tab = 'All'; paint(); load(false); }", "if(v === 'monitor' && VIEW !== 'mnt'){ if(M.tab === 'Time-ins') M.tab = 'All'; paint(); load(false); }", 1);
all("const h = tabBar('Time-ins');", "const h = window.nv3762 && nv3762('monitor') === 'mnt' ? '<div class=\"mo-tabs\"><button onclick=\"go(\\'monitor\\')\">‹ Back to Monitor</button><button class=\"on\">Time-Ins</button></div>' : tabBar('Time-ins');", 1);
/* Month and Open Slots: the same painters, in the new frame */
s = s.split('#v-schedule .mo04').join(':is(#v-schedule,#sx3764) .mo04').split('#v-schedule .fr24').join(':is(#v-schedule,#sx3764) .fr24');
const H = "(window.schHost3764 ? schHost3764() : document.getElementById('v-schedule'))";
all("const v = document.getElementById('v-schedule'); if(v) paint(v); };", "const v = " + H + "; if(v) paint(v); };", 2);
all("const vv = document.getElementById('v-schedule'); if(vv) paint(vv);", "const vv = " + H + "; if(vv) paint(vv);", 1);
/* facts the new screens read from the rules that already exist */
all("  window.scHiddenToggle = () =>", "  window.scEarly3764 = early;\n  window.scHiddenToggle = () =>", 1);
all("  window.vr2588Reload = () => {", "  window.vnEnded3764 = () => ended(); window.vnState3764 = v => st2588(v);\n  window.vr2588Reload = () => {", 1);
all("H = build(r.rows || []); put(); } })", "H = build(r.rows || []); if(window.day3764 && VIEW === 'mnt') day3764.paint(); else put(); } })", 1);
all("function load(){ if(busy || typeof TOKEN === 'undefined' || !TOKEN || typeof D === 'undefined' || !D || !D.mgr) return; if(H && Date.now() - at < 120000) return put(); busy = true;", "window.inc3764 = { html: () => H, load: () => { if(!H || Date.now() - at > 120000) load(); } };\n  function load(){ if(busy || typeof TOKEN === 'undefined' || !TOKEN || typeof D === 'undefined' || !D || !D.mgr) return; if(H && Date.now() - at < 120000) return put(); busy = true;", 1);
/* Deadlines */
all("const ord = { evt: 0, pay: 1, gov: 2, fb: 3, tr: 4, memo: 5, pkg: 6, hol: 7 };", "if(window.dlState3764) dlState3764(L);\n    const ord = { evt: 0, pay: 1, gov: 2, fb: 3, tr: 4, memo: 5, pkg: 6, hol: 7 };", 1);
all("  function paintC(){\n", "  window.dl3764 = { C: C, items: items, loadM: loadM, KIND: KIND, addM: addM, fresh(){ const m = C.m; API({ op: 'deadlines', month: m }).then(r => { C.r[m] = r; C.err = ''; if(VIEW === 'mcal') paintC(); }, () => 0); } };\n  function paintC(){ if(window.dlPaint3764 && dlPaint3764()) return;\n", 1);
all("Shows on Deadlines for management only. Teachers do not see it.</p>", "Shows on Deadlines for management only. Teachers do not see it. A title with rent, utilities, internet, dues, bill or tax gets a Mark Done button.</p>", 1);
all("localStorage.setItem('coe.up3762', JSON.stringify(U.map(x => ({ day: x.day, title: x.title, kind: x.kind }))))", "localStorage.setItem('coe.up3762', JSON.stringify(U.map(x => ({ day: x.day, title: x.title, kind: x.kind, late: x.st && x.st[0] === 'late' ? 1 : 0 }))))", 1);
all(".slice(0, pk.length ? 4 : 5).map(x => [sh(x.day), x.title]);", ".map(x => [sh(x.day), x.title]); (U || []).filter(x => (x.late || (x.st && x.st[0] === 'late')) && x.day < t && !S[x.day + x.title] && (S[x.day + x.title] = 1)).reverse().forEach(x => O.unshift(['Late', x.title])); O.length = Math.min(O.length, pk.length ? 4 : 5);", 1);
/* the words for a time-in */
all("esc(/^Late/.test(ci.status)?Math.abs(+ci.mins||0)+' min late':ci.status)", "esc(/^Late/.test(ci.status)?late3764(ci):ci.status)", 2);
all('<i id="end3761" hidden></i>', () => '<style id="css3764">\n' + R('day.css') + '</style>\n<script id="b3764">\n' + R('day.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3132', 'COE_V = 3133', 1);
fs.writeFileSync(f, s);
