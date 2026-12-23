/* 3774 (Misty 23 Dec 20:23 "GO AHEAD NOW WITH NOTICES AND TEAM CHAT"): Notices in the new look for management, requests close when solved, Team Chat in the same colours. Teachers' login: no change. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3774', n), 'utf8');
all("v === 'reports' ? (window.__tea3773 = v, 'prp') : v; };", "v === 'reports' ? (window.__tea3773 = v, 'prp') : v === 'msgs' ? 'ntc' : v; };", 1);
all("v === 'reports' ? 'prp' : v) : v; if(!on())", "v === 'reports' ? 'prp' : v === 'msgs' ? 'ntc' : v) : v; if(!on())", 1);
all("v === 'prp' ? 'reports' : v; const f", "v === 'prp' ? 'reports' : v === 'ntc' ? 'msgs' : v; const f", 1);
all("VIEW === 'prp' ? 'astudents' : ''; if(m)", "VIEW === 'prp' ? 'astudents' : VIEW === 'ntc' ? 'msgs' : ''; if(m)", 1);
all("/^(tea|fmr|prp)$/.test(VIEW)) open3773(); if(on())", "/^(tea|fmr|prp)$/.test(VIEW)) open3773(); else if(on() && window.open3774 && VIEW === 'ntc') open3774(); if(on())", 1);
all("'tea','fmr','prp'];", "'tea','fmr','prp','ntc'];", 1);
all('<div id="v-prp" class="hide"></div>', '<div id="v-prp" class="hide"></div>\n<div id="v-ntc" class="hide"></div>', 1);
all("|tea|fmr|prp|", "|tea|fmr|prp|ntc|", 1);
all("fmr: 'families', prp: 'reports' };", "fmr: 'families', prp: 'reports', ntc: 'messages' };", 1);
all("fmr: 'families', prp: 'astudents',", "fmr: 'families', prp: 'astudents', ntc: 'msgs',", 1);
all("fmr: 'families', prp: 'reports' }[C[i]]", "fmr: 'families', prp: 'reports', ntc: 'msgs' }[C[i]]", 1);
/* who is not acting on feedback: the same rule, one place, read by both screens */
all("FTM = out; try{ localStorage.setItem('coe.ftm'", "FTM = out; if(window.ntc3774) ntc3774.ping(); try{ localStorage.setItem('coe.ftm'", 1);
all("  window.ftMemo = function(name){ const R = (window._FTM || {})[name]; if(!R) return; msgNew([name]);", `  window.ft3774 = { load: () => FTM ? null : ftLoad(), list: () => { if(!MSG || !FTM) return []; const by = {}; (MSG.threads || []).forEach(t => (by[t.teacher] = by[t.teacher] || []).push(t)); window._FTM = {};
    return Object.keys(FTM).map(n => { const R = ftCheck(FTM[n], by[n] || [], { pcDone: pcDone3774(by[n]) }); window._FTM[n] = R; return { n, R, p: (by[n] || []).filter(t => t.root.role === 'teacher' && /^⚠ My follow-up plan/.test(t.root.text || '')).sort((a, b) => String(b.root.at).localeCompare(String(a.root.at)))[0] }; }).filter(x => x.R.level >= 2).sort((a, b) => b.R.level - a.R.level || b.R.items.length - a.R.items.length); } };
  window.ftMemo = function(name){ const R = (window._FTM || {})[name]; if(!R) return; msgNew([name]);`, 1);
all("const R = ftCheck(FTM[n], by[n] || [], {}); window._FTM[n] = R; return { n, R }; })", "const R = ftCheck(FTM[n], by[n] || [], { pcDone: window.pcDone3774 ? pcDone3774(by[n]) : {} }); window._FTM[n] = R; return { n, R }; })", 1);
/* the unsent memo draft (President only) */
all("  window.memoDraft3137 = open;", "  window.memoDraft3137 = open; window.memoDr3774 = f => { if(typeof D === 'undefined' || !D || !D.pres) return null; if(f) get().then(() => window.ntc3774 && ntc3774.ping()); return DR && !sent(DR) ? DR : null; };", 1);
/* a reply written in the panel stays in the panel; if it could not be sent, it comes back to the same message */
all("if(R0) R0.value = ''; } msgOpen(id); toast('✓ Sent');", "if(R0) R0.value = ''; } const il = !!(window.ntc3774 && ntc3774.inline(id)); if(il) ntc3774.ping(); else msgOpen(id); toast('✓ Sent');", 1);
all("your reply is kept, tap Send again'); msgOpen(id); setTimeout(", "your reply is kept, tap Send again'); if(window.ntc3774 && VIEW === 'ntc' && !($('sheet') && $('sheet').classList.contains('on'))) return ntc3774.back(id, t); msgOpen(id); setTimeout(", 1);
/* Students could stay on "Loading": the emptied list was filled again with the same answer (not drawn, 3663), or the load failed and the message went to the closed old screen. The screen now watches its own list and tries again. */
all("if(!q('.ls').firstChild) q('.ls').innerHTML = '<div class=\"em\">Loading the students…</div>'; txt(q('[data-up]'), 'Loading…'); return; }", "if(!q('.ls .l67')){ const h = '<div class=\"em\">' + (NT > 1 ? 'The students did not load yet. Trying again. Please check the internet.' : 'Loading the students…') + '</div>'; set(q('.ls'), h); } txt(q('[data-up]'), 'Loading…'); return; }", 1);
all("  window.stu3767 = { paint: paint,", "  let NT = 0, NA = 0; setInterval(() => { try{ if((VIEW !== 'stl' && VIEW !== 'stp') || document.hidden || !on()) return; const ok = typeof MS !== 'undefined' && Array.isArray(MS); if(ok){ NT = 0; NA = 0; if(MS !== MK) ping(); return; } if(!NA) NA = Date.now(); else if(Date.now() - NA > 8000){ NA = Date.now(); NT++; loadStudents(); ping(); } }catch(e){} }, 1000);\n  window.stu3767 = { paint: paint,", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3774">\n' + R('ntc.css') + '</style>\n<script id="b3774">\n' + R('ntc.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3137', 'COE_V = 3138', 1);
fs.writeFileSync(f, s);
