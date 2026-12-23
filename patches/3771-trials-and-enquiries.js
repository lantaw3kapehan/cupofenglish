/* 3771 (Misty 23 Dec 17:33): Trials and Enquiries are one list for management (view tri); the old two rest while closed. The next step comes from one place, To Do's list in the database
   (coe_desk_list 3771: a step set by hand wins; quiet enquiries are back). Teachers: no change. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3771', n), 'utf8');
all("v === 'astudents' ? 'stl' : v; };\n  window.full3762", "v === 'astudents' ? 'stl' : v === 'trials' ? 'tri' : v === 'enquiry' ? (window.__tri3771 = 'Enquiry', 'tri') : v; };\n  window.full3762", 1);
all("v === 'astudents' ? 'stl' : v) : v; if(!on())", "v === 'astudents' ? 'stl' : v === 'trials' || v === 'enquiry' ? 'tri' : v) : v; if(!on())", 1);
all("v === 'stl' || v === 'stp' ? 'astudents' : v;", "v === 'stl' || v === 'stp' ? 'astudents' : v === 'tri' ? 'trials' : v;", 1);
all("VIEW === 'stl' || VIEW === 'stp' ? 'astudents' : ''; if(m)", "VIEW === 'stl' || VIEW === 'stp' ? 'astudents' : VIEW === 'tri' ? 'trials' : ''; if(m)", 1);
all("&& /^(stl|stp)$/.test(VIEW)) open3767();", "&& /^(stl|stp)$/.test(VIEW)) open3767(); else if(on() && window.open3771 && VIEW === 'tri') open3771();", 1);
all("'mnt','stl','stp'];", "'mnt','stl','stp','tri'];", 1);
all('<div id="v-stp" class="hide"></div>', '<div id="v-stp" class="hide"></div>\n<div id="v-tri" class="hide"></div>', 1);
all("/^(ovw|desk|sch|mnt|stl|stp|", "/^(ovw|desk|sch|mnt|stl|stp|tri|", 1);
all("stp: 'student' };\n  const HV = {}", "stp: 'student', tri: 'trials', mcal: 'deadlines' };\n  const HV = {}", 1);
all("stl: 'astudents', stp: 'astudents',", "stl: 'astudents', stp: 'astudents', tri: 'trials',", 1);
{ const n = s.split("VIEW === 'trials'").length - 1; if(n < 12) throw new Error('trials checks: ' + n); s = s.split("VIEW === 'trials'").join("(VIEW === 'trials' || VIEW === 'tri')"); }
all("VIEW !== 'trials' || typeof TRL", "(VIEW !== 'trials' && VIEW !== 'tri') || typeof TRL", 1);
all("if(v === 'enquiry') enqLoad(); return r; };", "if(v === 'enquiry' && VIEW === 'enquiry') enqLoad(); return r; };", 1);
all("if(v === 'trials'){ renderTP(); tpLoad(); } return r; };", "if(v === 'trials' && VIEW === 'trials'){ renderTP(); tpLoad(); } return r; };", 1);
/* facts and saves that lived inside the old screens */
all("  function hasReport(x){", "  window.trAhead3771 = { rows: () => TPA || [], has: x => hasReport(x), load: f => { if(f) TPA_AT = 0; load(); } };\n  function hasReport(x){", 1);
all("window.tpFu = function(st){", "window.tpSet3771 = async (t, st, note) => { await setFu(t, st, note); const f = fuMap()[kOf(t)]; if(!f || f.st !== st) throw new Error('Try again.'); };\nwindow.tpFu = function(st){", 1);
all("  window.tlSteps2401 = steps;", "  window.tlSteps2401 = steps; window.trSteps3771 = { load: (r, f) => load(r, f), mark: (t, k, on) => mark(t, k, on) };", 1);
all("  window.tr37 = function(k){ RG = k;", "  window.trAll3771 = { get: () => ALL, load: cb => { if(ALL && ALL.list && ALL.list[0] && ALL.list[0].d && Date.now() - (ALL.at || 0) < 6e5) return; Promise.resolve(load()).then(cb, () => 0); } };\n  window.tr37 = function(k){ RG = k;", 1);
all("  window.rb3770 = { due: due70, count: count70 };", "  window.rb3770 = { due: due70, count: count70, send: e => { remind(e); count70(); } };", 1);
all("  window.desk3762 = { need: need, of: c =>", "  window.desk3762 = { need: need, line3771: k => { const x = L && L.items.find(z => z.k === k); if(!x) return null; const a = acts(x), m = MINE[x.k], o = a.main[2] || {}; return { k: x.k, g: x.g, act: x.act, u: m ? m.t : x.u, w: a.main[0], text: !!o.text, mine: !!m, undo: !!(m && pend[x.k] && !pend[x.k].f) }; }, of: c =>", 1);
all("else if(window.stu3767) stu3767.ping(); mark(); badge(); }", "else if(VIEW === 'tri' && window.tri3771) tri3771.ping(); else if(window.stu3767) stu3767.ping(); mark(); badge(); }", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3771">\n' + R('tri.css') + '</style>\n<script id="b3771">\n' + R('tri.js') + '</script>\n<i id="end3761" hidden></i>', 1);
/* opened on an address (#trials, #monitor, #finance): the start waited for 'home', which opens as 'ovw' since 3131, so it gave up and stayed on Overview */
all("if(VIEW !== def){ off(); return; }", "if(VIEW !== def && !(window.nv3762 && VIEW === nv3762(def, 1))){ off(); return; }", 1);
/* a refresh too (management): the saved screen name of a new screen (stl, sch, tri…) is not a menu name, so a refresh went to Overview; the address decides now */
all("if(picked || !B.on || !B.v) return null; picked = 1; if(!hasD()) return null;", "if(picked || !B.v || !(B.on || (hasD() && D.mgr && B.nav))) return null; picked = 1; if(!hasD()) return null;", 1);
/* the address word belongs to the new screen (tri, mnt, stl…), the menu knows the old name: compare by the menu's name */
all("=== '#' + B.v) return C[i]; }catch(x){}", "=== '#' + B.v) return D.mgr && { ovw: 'home', desk: 'mtoday', sch: 'schedule', mnt: 'monitor', stl: 'astudents', stp: 'astudents', tri: 'trials' }[C[i]] || C[i]; }catch(x){}", 1);
all("m: 'monitor mtoday msgs", "m: 'mcal payroll mgrowth families assess talk teachers monitor mtoday msgs", 1);
/* older trials: the search asked Google, switched off since, and failed without a word */
all("const r = await api('mgmtTrialSearch', TOKEN, q);", "const r = await trFind3771(q);", 1);
all("let TPF = 'send', TPQ", "window.trFind3771 = q => fetch(FAST_URL + '-trials', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ token: TOKEN, op: 'search', q: q }) }).then(x => x.json());\nlet TPF = 'send', TPQ", 1);
all('COE_V = 3134', 'COE_V = 3135', 1);
fs.writeFileSync(f, s);
