/* 3781 (Misty 24 Dec 11:54 "let us do 1-5 now"): 1. Growth, with Forecast as one of its tabs, in the new look; and the frame used by the next screens. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3781', n), 'utf8'), RX = '/^(finbrief|finov|payroll|expenses|gov|money|wallets)$/.test(v)';
all(RX + " ? 'fin' : v) : v; if(!on())", RX + " ? 'fin' : v === 'mgrowth' || v === 'forecast' ? 'gro' : v) : v; if(!on())", 1);
all("v === 'fin' ? 'finov' : v; const f", "v === 'fin' ? 'finov' : v === 'gro' ? 'mgrowth' : v; const f", 1);
all("(window.__fin3779 = v, 'fin') : v; };", "(window.__fin3779 = v, 'fin') : v === 'mgrowth' ? 'gro' : v === 'forecast' ? (window.__tab81 = 'Forecast', 'gro') : v; };", 1);
all("VIEW === 'fin' ? 'payroll' : ''; if(m)", "VIEW === 'fin' ? 'payroll' : VIEW === 'gro' ? 'mgrowth' : ''; if(m)", 1);
all("VIEW === 'fin') open3779(); if(on())", "VIEW === 'fin') open3779(); else if(on() && window.open81 && at81(VIEW)) open81(); if(on())", 1);
all("'prp','ntc','fin'];", "'prp','ntc','fin','gro'];", 1);
all('<div id="v-fin" class="hide"></div>', '<div id="v-fin" class="hide"></div>\n<div id="v-gro" class="hide"></div>', 1);
all("|ntc|fin|", "|ntc|fin|gro|", 1);
all("fin: 'finance', finov: 'finance', finbrief: 'finance' };", "fin: 'finance', finov: 'finance', finbrief: 'finance', gro: 'mgrowth' };", 1);
all("ntc: 'msgs', fin: 'payroll',", "ntc: 'msgs', fin: 'payroll', gro: 'mgrowth',", 1);
all("ntc: 'msgs', fin: 'finov' }[C[i]]", "ntc: 'msgs', fin: 'finov', gro: 'mgrowth' }[C[i]]", 1);
/* the figures, read by the new screen; the old ones rest */
all("  function paint(){ const v = document.getElementById('v-mgrowth'); if(!v) return; const r = S.r;", `  window.gro3781 = { S, get PR(){ return PR; }, load: f => load(f), pl: () => prLoad(0), one: async id => { if(!id || PR.d[id]) return; const g = (PR.list || []).find(x => x.id === id); if(!g) return; const r = await pcall('pRenew', g.acc ? { id: g.acc } : g.group ? { group: g.group, name: g.name } : { sources: g.sources, name: g.name }); if(r && r.ok) PR.d[id] = r; } };
  function paint(){ if(window.rest3765 && rest3765('mgrowth')){ const s = window.at81 && at81('gro'); if(s) s.ping(); return; } const v = document.getElementById('v-mgrowth'); if(!v) return; const r = S.r;`, 1);
all("  function paint(){ var v = document.getElementById('v-forecast'); if(!v) return;", "  function paint(){ if(window.rest3765 && rest3765('forecast')){ if(window.fc81) fc81(window.__fcS ? 'save' : ''); return; } var v = document.getElementById('v-forecast'); if(!v) return;", 1);
all("window.fc980Save = function(){ ST.A = readForm(); var ok = saveA(ST.A); paint();", "window.fc980Save = function(){ ST.A = readForm(); var ok = saveA(ST.A); window.__fcS = 1; paint(); window.__fcS = 0;", 1);
all("window.fc980 = { build: build,", "window.fc980 = { assump: paintAssump, build: build,", 1);
/* the 13th month already paid (in Transactions this year) is not "not entered" */
all("    if(!has13 && weeks.some(", "    if(!has13 && !(X.rows || []).some(function(r){ return /13th/i.test(r.t || '') && String(r.d).slice(0, 4) === cur.slice(0, 4) && String(r.d).slice(5, 7) > '06'; }) && weeks.some(", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3781">\n' + R('frame.css') + '</style>\n<script id="b3781f">\n' + R('frame.js') + '</script>\n<script id="b3781g">\n' + R('gro.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3143', 'COE_V = 3144', 1);
fs.writeFileSync(f, s);
