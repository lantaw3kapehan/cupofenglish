/* 3779 (Misty 24 Dec 09:49 "move to FINANCE AND PAYROLL SCREENS", design approved 23 Dec 16:34): Finance in the new look. The figures come from the same functions as before; the old finance screens rest. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3779', n), 'utf8'), RX = '/^(finbrief|finov|payroll|expenses|gov|money|wallets)$/.test(v)';
/* the screen, its address and its menu line */
all("v === 'msgs' ? 'ntc' : v) : v; if(!on())", "v === 'msgs' ? 'ntc' : " + RX + " ? 'fin' : v) : v; if(!on())", 1);
all("v === 'ntc' ? 'msgs' : v; const f", "v === 'ntc' ? 'msgs' : v === 'fin' ? 'finov' : v; const f", 1);
all("(window.__tea3773 = v, 'prp') : v === 'msgs' ? 'ntc' : v; };", "(window.__tea3773 = v, 'prp') : v === 'msgs' ? 'ntc' : " + RX + " ? (window.__fin3779 = v, 'fin') : v; };", 1);
all("VIEW === 'ntc' ? 'msgs' : ''; if(m)", "VIEW === 'ntc' ? 'msgs' : VIEW === 'fin' ? 'payroll' : ''; if(m)", 1);
all("VIEW === 'ntc') open3774(); if(on())", "VIEW === 'ntc') open3774(); else if(on() && window.open3779 && VIEW === 'fin') open3779(); if(on())", 1);
all("'tea','fmr','prp','ntc'];", "'tea','fmr','prp','ntc','fin'];", 1);
all('<div id="v-ntc" class="hide"></div>', '<div id="v-ntc" class="hide"></div>\n<div id="v-fin" class="hide"></div>', 1);
all("|tea|fmr|prp|ntc|", "|tea|fmr|prp|ntc|fin|", 1);
all("prp: 'reports', ntc: 'messages' };", "prp: 'reports', ntc: 'messages', fin: 'finance', finov: 'finance', finbrief: 'finance' };", 1);
all("prp: 'astudents', ntc: 'msgs',", "prp: 'astudents', ntc: 'msgs', fin: 'payroll',", 1);
all("prp: 'reports', ntc: 'msgs' }[C[i]]", "prp: 'reports', ntc: 'msgs', fin: 'finov' }[C[i]]", 1);
/* #gov after a refresh opened Overview: Government was missing from the two lists of Finance pages */
all("finov: 'payroll', expenses: 'payroll', money: 'payroll'", "finov: 'payroll', expenses: 'payroll', gov: 'payroll', money: 'payroll'", 2);
all("enquiry finov expenses forecast wallets trials", "enquiry finov expenses gov forecast wallets trials", 1);
/* the figures: the same functions, read by the new screen */
all("  const syncAt = at => at ? new Date(at)", "  window.fin3779 = { money: () => money(), F: () => F, loadF: () => loadF(), txAll: () => txAll() };\n  const syncAt = at => at ? new Date(at)", 1);
all("  function run(){ const box = document.getElementById('pyCur');", "  window.payKey3702 = keyOf3702;\n  function run(){ const box = document.getElementById('pyCur');", 1);
all("  function startLoads(){ W5.loaded = 0;", "  window.brief3779 = { o: function(){ return compose(); }, B: function(){ return B; }, load: function(){ return loadAll(); } };\n  function startLoads(){ W5.loaded = 0;", 1);
all("window.wlPaint870 = f => refresh(!!f);", "window.wlPaint870 = f => refresh(!!f); window.wl3779 = { st: () => ST, load: f => load(f) };", 1);
/* the old screens rest */
all("  function paint(){ var v = document.getElementById('v-finbrief'); if(!v) return;", "  function paint(){ if(window.rest3765 && rest3765('finbrief')){ if(window.fin79) fin79.brief(); return; } var v = document.getElementById('v-finbrief'); if(!v) return;", 1);
all("  function paintOv(){ const v = $('v-finov'); if(!v) return;", "  function paintOv(){ if(window.rest3765 && rest3765('finov')){ if(window.fin79) fin79.ping(); return; } const v = $('v-finov'); if(!v) return;", 1);
all("window.exPaint2 = function(X){ window.__exX = X; const v = $('v-expenses'); if(!v) return;", "window.exPaint2 = function(X){ window.__exX = X; if(window.rest3765 && rest3765('expenses')){ if(window.fin79) fin79.ping(); return; } const v = $('v-expenses'); if(!v) return;", 2);
all("  function paint(){ const r1792 = paint1759();", "  function paint(){ if(window.rest3765 && rest3765('gov')){ if(window.fin79) fin79.ping(); return; } const r1792 = paint1759();", 1);
all("\nfunction renderPayroll(){", "\nfunction renderPayroll(){ if(window.rest3765 && rest3765('payroll')) return;", 1);
all("\nfunction renderMoney(){", "\nfunction renderMoney(){ if(window.rest3765 && rest3765('money')){ if(window.fin79) fin79.ping(); return; }", 1);
all("function refresh(force){ if(!pres()) return; paint();", "function refresh(force){ if(!pres()) return; if(window.fin79 && window.rest3765 && rest3765('wallets')) return fin79.wallets(); paint();", 1);
/* a payment opened from Deadlines or a notice */
all("  async function sales(x){ let q = ref(x), m = mon(x); go('expenses');", "  async function sales(x){ let q = ref(x), m = mon(x); if(window.fin79 && nv3762('expenses', 1) === 'fin'){ go('expenses'); return fin79.find(norm(x && x.code), q, m); } go('expenses');", 1);
/* Perfect Attendance opens alone, with a way back to Finance */
all("'Operations Desk'] };\n  const targets", "'Operations Desk'], pa: ['payroll', ['#pa1946m'], 'Perfect Attendance'] };\n  const targets", 1);
all("(O.v === 'home' ? 'Overview' : 'To Do')", "(O.v === 'home' ? 'Overview' : O.v === 'payroll' ? 'Finance' : 'To Do')", 1);
all("if(O.v === 'mtoday') full3762('mtoday', k); else {", "if(O.v === 'mtoday') full3762('mtoday', k); else if(O.v === 'payroll') full3762('payroll'); else {", 1);
/* no way back to the old look from Notices: its list is all in the new one */
all(", '-', ['The Old List', 'old']]", ']', 1);
all("old: () => full3762('msgs'), ", '', 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3779">\n' + R('fin.css') + '</style>\n<script id="b3779">\n' + R('fin.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3142', 'COE_V = 3143', 1);
fs.writeFileSync(f, s);
