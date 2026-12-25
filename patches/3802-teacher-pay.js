/* 3802: the teacher's Pay in the frame of Today, Schedule, Students and Notices */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* the resting Pay keeps loading its figures: the gate that skips pages out of sight must not skip it (same as Today in 3800) */
all("(v.getClientRects().length > 0 || v.id === 'v-today' && document", "(v.getClientRects().length > 0 || (v.id === 'v-today' || v.id === 'v-pay') && document");
/* each part gives its own data to the new screen; none of its rules change */
all("  const table = (L, net, label) => '<table class=\"pt2821\">'", "  window.pay3802 = p => lines(p);\n  const table = (L, net, label) => '<table class=\"pt2821\">'");
all("    const months = Object.keys(by).sort().reverse();\n    const h = '<div class=\"card\" id=\"mb2378\">", "    const months = Object.keys(by).sort().reverse(); window.bon3802 = months.map(m => [m, by[m]]);\n    const h = '<div class=\"card\" id=\"mb2378\">");
all("const d = await get(me + ':attend'); if(!d) return;", "const d = await get(me + ':attend'); if(!d) return; window.att3802 = d;");
all("  let payAllBusy = 0; (globalThis", "  window.all3802 = () => PAYALL;\n  let payAllBusy = 0; (globalThis");
all("  function button(){ const el = document.getElementById('v-pay'); if(!el || !ME", "  window.lc3802 = () => !!(ME && ME.on);\n  function button(){ const el = document.getElementById('v-pay'); if(!el || !ME");
all("  function cards(){ document.querySelectorAll('#pyCur .py-row')", "  window.fx3802 = () => typeof D !== 'undefined' && D && D.me ? fixedOf(D.me.name) : null;\n  function cards(){ document.querySelectorAll('#pyCur .py-row')");
all("at = Date.now(); apply(); } }).catch(() => {}).finally(() => { busy = 0; }); }\n  const fixedOf", "at = Date.now(); apply(); if(window.t80p) t80p.S.ping(); } }).catch(() => {}).finally(() => { busy = 0; }); }\n  const fixedOf");
all("FX = Object.assign({ who: who() }, v); at = Date.now(); apply(); }", "FX = Object.assign({ who: who() }, v); at = Date.now(); apply(); if(window.t80p) t80p.S.ping(); }");
all("  window.lxOpen1670 = function(ek){", "  window.lt3802 = () => { const R0 = (LT && LT.rows) || [], c = r => String(r.start || r.cls || ''); return R0.filter((r, i) => R0.findIndex(x => x.kind === r.kind && String(x.at).slice(0, 16) === String(r.at).slice(0, 16) && c(x) === c(r)) === i).map(r => { const k = lxKey(r), u = lxDue(r); return { k, kind: r.kind, day: lxDay(r.at), hm: lxHM(r.at), cls: lxHM(r.first), student: r.student || '', late: lxLateMin(r), device: r.device || '', net: [r.net, String(r.speed || '').split(' · ').filter(x => !/^jitter/i.test(x)).join(', ')].filter(Boolean).join(', '), proof: r.proof || '', dec: lxDec(r), due: u.s, over: Date.now() > u.t, un: ltAmt(r.kind, 'Unexcused'), dm: +((LT && LT.demerit) || 0), ex: ((LT && LT.ex) || {})[k] ? { reason: LT.ex[k].reason } : null }; }); };\n  window.lxOpen1670 = function(ek){");
all("COE_V = 3155", "COE_V = 3156");
{ const a = '<i id="end3761" hidden></i>', d = path.join(__dirname, '3802'); if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => '<style id="css3802">\n' + fs.readFileSync(path.join(d, 'p.css'), 'utf8') + '</style>\n<script id="b3802">\n' + fs.readFileSync(path.join(d, 'p.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
