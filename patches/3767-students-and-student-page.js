/* 3767 (Misty 23 Dec 16:23 "YES LET'S DO IT NOW, All of it … align with how we did with the above screens"; 16:24 "check the root cause … ensure it wont be repeated";
   16:34 "1. yes go ahead 2. yes go ahead"): new Students list and student page for management, in the look and rules of Overview, To Do and Schedule.
   One set of rules: the list, the page and the old windows read the same packages, attendance, To Do lines and safe-to-share check.
   The old list and card stay in the app and do nothing while closed. Teachers: no change (every rule asks D.mgr).
   Also: the old Overview's data loads only while a screen that shows it is open; class visits never wait 60 s for the switched-off Google. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3767', n), 'utf8');
/* doors */
all("v === 'monitor' ? 'mnt' : v; };\n  window.full3762", "v === 'monitor' ? 'mnt' : v === 'astudents' ? 'stl' : v; };\n  window.full3762", 1);
all("v === 'schedule' ? 'sch' : v === 'monitor' ? 'mnt' : v) : v; if(!on())", "v === 'schedule' ? 'sch' : v === 'monitor' ? 'mnt' : v === 'astudents' ? 'stl' : v) : v; if(!on())", 1);
all("v === 'sch' ? 'schedule' : v === 'mnt' ? 'monitor' : v;", "v === 'sch' ? 'schedule' : v === 'mnt' ? 'monitor' : v === 'stl' || v === 'stp' ? 'astudents' : v;", 1);
all("VIEW === 'mnt' ? 'monitor' : ''; if(m)", "VIEW === 'mnt' ? 'monitor' : VIEW === 'stl' || VIEW === 'stp' ? 'astudents' : ''; if(m)", 1);
all("else if(on() && window.open3764 && /^(sch|mnt|mcal)$/.test(VIEW)) open3764();", "else if(on() && window.open3764 && /^(sch|mnt|mcal)$/.test(VIEW)) open3764(); else if(on() && window.open3767 && /^(stl|stp)$/.test(VIEW)) open3767();", 1);
all("'chat','ovw','desk','sch','mnt'];", "'chat','ovw','desk','sch','mnt','stl','stp'];", 1);
all('<div id="v-mnt" class="hide"></div>', '<div id="v-mnt" class="hide"></div>\n<div id="v-stl" class="hide"></div>\n<div id="v-stp" class="hide"></div>', 1);
all("const MGMT_ONLY1997 = /^(ovw|desk|sch|mnt|", "const MGMT_ONLY1997 = /^(ovw|desk|sch|mnt|stl|stp|", 1);
all("sch: 'schedule', mnt: 'monitor' };\n  const HV = {}", "sch: 'schedule', mnt: 'monitor', stl: 'students', stp: 'student' };\n  const HV = {}", 1);
all("const SUB = { ovw: 'home', desk: 'mtoday', sch: 'schedule', mnt: 'monitor',", "const SUB = { ovw: 'home', desk: 'mtoday', sch: 'schedule', mnt: 'monitor', stl: 'astudents', stp: 'astudents',", 1);
/* whatever refreshed the old Students list refreshes the new one */
{ const n = s.split("VIEW === 'astudents'").length - 1; if(n < 9) throw new Error('students checks: ' + n); s = s.split("VIEW === 'astudents'").join("(VIEW === 'astudents' || VIEW === 'stl')"); }
all("if(VIEW==='astudents') loadStudents();", "if(VIEW==='astudents'||VIEW==='stl'||VIEW==='stp') loadStudents();", 2);
all("if(views.indexOf(VIEW === 'sch' ? 'schedule' : VIEW === 'mnt' ? 'monitor' : VIEW) < 0) return;", "if(views.indexOf(VIEW === 'sch' ? 'schedule' : VIEW === 'mnt' ? 'monitor' : VIEW === 'stl' || VIEW === 'stp' ? 'astudents' : VIEW) < 0) return; if((VIEW === 'stl' || VIEW === 'stp') && window.stu3767){ stu3767.reload(); return; }", 1);
all("function stuRefresh(){ try{ if(typeof STU", "function stuRefresh(){ try{ if(typeof VIEW !== 'undefined' && VIEW === 'stp' && window.stu3767){ stu3767.fresh(); return; } if(typeof STU", 1);
/* the Students list's own rules (packages, sources, learner, agreement, validity) for the new list */
all("(document.getElementById('s4q') || {}).value || '';\n    const t30", "Q67 != null ? Q67 : (document.getElementById('s4q') || {}).value || '';\n    const t30", 1);
all("  window.s4Draw = draw;", "  window.s4x3767 = { load: () => loadOnce(), item: k => { const P = pk(), M = items(P).find(x => up(x.s.code) === k); if(M) return Object.assign({ P: P }, M); const d = dbItems({}).find(x => up(x.s.code) === k); return d ? Object.assign({ P: P }, d) : null; },\n    pkgOf: pkgOf, books: books, lrn: lrn, srcText: srcText, sources: sources, agr: agr, vr: vrSt, SRCL: SRCL, LRNL: LRNL,\n    model: o => { const k = [F, SRC, LRN, SORT, Q67]; F = o.f; SRC = o.src || ''; LRN = o.lrn || ''; SORT = o.sort || 'name'; Q67 = o.q || ''; try{ return model(); }finally{ F = k[0]; SRC = k[1]; LRN = k[2]; SORT = k[3]; Q67 = k[4]; } } };\n  window.s4Draw = draw;", 1);
all("let F = 'active', SRC = ls('coe.s4src', '')", "let Q67 = null, F = 'active', SRC = ls('coe.s4src', '')", 1);
all("function draw(only){ if(!mgr() || !ON()) return false; const h = host();", "function draw(only){ if(!mgr() || !ON()) return false; if(window.rest3765 && rest3765('astudents')){ if(window.stu3767) stu3767.ping(); return true; } const h = host();", 1);
all("if(!MS && !kept('stu')) $('v-astudents').innerHTML", "if(!MS && !kept('stu') && !(window.rest3765 && rest3765('astudents'))) $('v-astudents').innerHTML", 1);
all("function purposeLine(v){ const", "function purposeLine(v){ if(window.rest3765 && rest3765(v)) return; const", 1);
/* one count of attendance, one family list, one note list, one level request, one homework list */
all("const get = code => { if(!code || asked[code]) return; asked[code] = 1;\n    fetch(", "const get = window.hist3767 = code => { if(!code || asked[code]) return asked[code]; return asked[code] = fetch(", 1);
all("  let CUR = null;\n  function paint(code, fam){", "  let CUR = null; window.fam3767 = c => load(c);\n  function paint(code, fam){", 1);
all("function paintM(){ try{ if(!mgr() || typeof STU === 'undefined' || !STU || !STU.code) return;", "function paintM(){ try{ if(!mgr() || typeof STU === 'undefined' || !STU || !STU.code) return; { const p = document.getElementById('tn3767'); if(p){ const h = card(STU.code); if(p.__h !== h){ p.__h = h; p.innerHTML = h; } } }", 1);
all("window.tnLoad = load;", "window.tnLoad = load; window.tnPaint3767 = () => paintM();", 1);
all("  async function loadLog(code, key, note){", "  window.log3767 = (code, key) => loadLog(code, key || ''); window.stage3767 = () => stage();\n  async function loadLog(code, key, note){", 1);
all("  const luLoad = async force => {", "  window.lu3767 = f => luLoad(f);\n  const luLoad = async force => {", 1);
all("  async function get(code, kind){ const k = code + '|' + kind, c = C[k];", "  window.wr3767 = (code, kind) => get(code, kind);\n  async function get(code, kind){ const k = code + '|' + kind, c = C[k];", 1);
all("    const xget = (code, force) => {", "    window.occ3767 = c => xget(c);\n    const xget = (code, force) => {", 1);
/* the safe-to-share check works on any copy of the summary, and sharing always goes through one door */
all("function check(code){ const sb = document.getElementById('sheetBody'); if(!sb) return null; const txt = sb.innerText || '';", "window.lsCheck3767 = (code, el) => check(code, el); window.lsShare3767 = (c, what) => ask(c, what);\n  function check(code, el){ const sb = el || document.getElementById('sheetBody'); if(!sb) return null; const txt = (el ? el.textContent : sb.innerText) || '';", 1);
all("const first = (c[0].innerText || '').trim(), nums = c.slice(1).map(x => n(x.innerText))", "const first = ((el ? c[0].textContent : c[0].innerText) || '').trim(), nums = c.slice(1).map(x => n(el ? x.textContent : x.innerText))", 1);
{ const a = "    if(!confirm('Share this Lesson Summary with the parent?", i = s.indexOf(a), z = s.indexOf("}).catch(() => {}); }catch(x){} }, true);\n})();", i); if(i < 0 || z < 0 || s.indexOf(a, i + 9) > -1) throw new Error('share door'); const body = s.slice(i, z);
  const fetchAt = body.indexOf("    try{ fetch("); if(fetchAt < 0) throw new Error('share log');
  const q = body.slice(0, fetchAt), lg = body.slice(fetchAt); const m = q.match(/if\(!confirm\(([\s\S]*?)\)\)\{ ev\.stopImmediatePropagation\(\);/); if(!m) throw new Error('share question');
  s = s.slice(0, i) + "    if(!ask(LAST, what)){ ev.stopImmediatePropagation(); ev.preventDefault(); return; }\n    LAST.confirmed = true; }, true);\n  function ask(LAST, what){ if(!confirm(" + m[1] + ")) return false;\n" + lg + "}).catch(() => {}); }catch(x){} return true; }\n})();" + s.slice(z + "}).catch(() => {}); }catch(x){} }, true);\n})();".length); }
/* To Do lines for one student */
all("  window.desk3762 = { paint: paint, get: get,", "  const need = () => { if(!on()) return; if(!L){ const k = load0(); if(k){ L = { at: k.at, num: k.num, items: k.items || [] }; DONE = k.done || []; } } if(!L || Date.now() - at > 300e3) get(); };\n  window.desk3762 = { need: need, of: c => L ? L.items.filter(x => x.code === c && !GONE[x.k]).map(x => { const a = acts(x), m = MINE[x.k], o = a.main[2] || {}; return { k: x.k, g: x.g, act: x.act, u: m ? m.t : x.u, w: a.main[0], text: !!o.text, mine: !!m, undo: !!(m && pend[x.k] && !pend[x.k].f) }; }) : [], run: k => { const x = L && L.items.find(z => z.k === k); if(!x) return; if((acts(x).main[2] || {}).text){ SEL = k; go('mtoday'); SEL = k; paint(); return; } run(k, -1); }, undo: undo, paint: paint, get: get,", 1);
all("else if(VIEW === 'desk') desk(); mark(); badge(); }catch(e){ console.error('3762', e); }", "else if(VIEW === 'desk') desk(); else if(window.stu3767) stu3767.ping(); mark(); badge(); }catch(e){ console.error('3762', e); }", 1);
all("<div class=\"pprof\">${$('sheetBody').innerHTML}</div>", "<div class=\"pprof\">${(window.stu3767 && VIEW === 'stp' && stu3767.print()) || $('sheetBody').innerHTML}</div>", 1);
/* the old Overview's data: only while a screen that shows it is open (it loaded every 15 s and every minute on every screen) */
all("async function pulse0(){", "window.mo3767 = () => { try{ return !(window.nv3762 && nv3762('home', 1) !== 'home') || /^(home|mtoday|team|teachers|payroll|perf|monitor|gov|money|finov|expenses|forecast|wallets|mypay|leave|actions)$/.test(VIEW); }catch(e){ return true; } };\nasync function pulse0(){", 1);
all("busy = 1;\n    /* 3636", "if(window.mo3767 && !mo3767()) return; busy = 1;\n    /* 3636", 1);
all("window.__rl2826 = Date.now(); loadMgmt(true);", "window.__rl2826 = Date.now(); if(mo3767()) loadMgmt(true);", 1);
all("document.hidden || typeof loadMgmt !== 'function' || typeof MO === 'undefined') return; var b", "document.hidden || (window.mo3767 && !mo3767()) || typeof loadMgmt !== 'function' || typeof MO === 'undefined') return; var b", 1);
/* class visits: the database answers or nobody does */
all("  const g0 = () => fetch(API_URL, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify({fn, args}), signal", "  const g0 = () => fn === 'mgmtMonDay' ? Promise.reject(new Error('No answer. Try again.')) : fetch(API_URL, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify({fn, args}), signal", 1);
/* Schedule: "Updated" shows when this day was read, not another day */
all("if(day() && SC._t) upAt = SC._t; txt(q('[data-up]'), day() ? 'Updated ' + HM(upAt || Date.now()) : 'Loading…');", "if(day()){ const z = (SCC[SC.date] || {})._t || SC._t; if(z){ upAt = z; upD = SC.date; } } txt(q('[data-up]'), day() ? (upD === SC.date ? 'Updated ' + HM(upAt) : 'Updating…') : 'Loading…');", 1);
all("last = '', cls = [], upAt = 0;", "last = '', cls = [], upAt = 0, upD = '';", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3767">\n' + R('stu.css') + '</style>\n<script id="b3767">\n' + R('stu.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3133', 'COE_V = 3134', 1);
fs.writeFileSync(f, s);
