/* 3773 (Misty 23 Dec 19:07 "go ahead now with group 3"): Teachers, Families and Parent Reports in the new look for management. Teachers' login: no change. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3773', n), 'utf8');
/* which screen: the old names open the new ones, each on its own tab */
const T5 = "/^(teachers|perf|train|leave|actions)$/";
all("v === 'trials' ? 'tri' : v === 'enquiry' ? (window.__tri3771 = 'Enquiry', 'tri') : v; };", "v === 'trials' ? 'tri' : v === 'enquiry' ? (window.__tri3771 = 'Enquiry', 'tri') : " + T5 + ".test(v) ? (window.__tea3773 = v, 'tea') : v === 'families' ? 'fmr' : v === 'reports' ? (window.__tea3773 = v, 'prp') : v; };", 1);
all("v === 'trials' || v === 'enquiry' ? 'tri' : v) : v; if(!on())", "v === 'trials' || v === 'enquiry' ? 'tri' : " + T5 + ".test(v) ? 'tea' : v === 'families' ? 'fmr' : v === 'reports' ? 'prp' : v) : v; if(!on())", 1);
all("v === 'tri' ? 'trials' : v; const f", "v === 'tri' ? 'trials' : v === 'tea' ? 'teachers' : v === 'fmr' ? 'families' : v === 'prp' ? 'reports' : v; const f", 1);
all("VIEW === 'tri' ? 'trials' : ''; if(m)", "VIEW === 'tri' ? 'trials' : VIEW === 'tea' ? 'teachers' : VIEW === 'fmr' ? 'families' : VIEW === 'prp' ? 'astudents' : ''; if(m)", 1);
all("else if(on() && window.open3771 && VIEW === 'tri') open3771();", "else if(on() && window.open3771 && VIEW === 'tri') open3771(); else if(on() && window.open3773 && /^(tea|fmr|prp)$/.test(VIEW)) open3773();", 1);
all("'mnt','stl','stp','tri'];", "'mnt','stl','stp','tri','tea','fmr','prp'];", 1);
all('<div id="v-tri" class="hide"></div>', '<div id="v-tri" class="hide"></div>\n<div id="v-tea" class="hide"></div>\n<div id="v-fmr" class="hide"></div>\n<div id="v-prp" class="hide"></div>', 1);
all("/^(ovw|desk|sch|mnt|stl|stp|tri|", "/^(ovw|desk|sch|mnt|stl|stp|tri|tea|fmr|prp|", 1);
all("tri: 'trials', mcal: 'deadlines' };\n  const HV = {}", "tri: 'trials', mcal: 'deadlines', tea: 'teachers', fmr: 'families', prp: 'reports' };\n  const HV = {}", 1);
all("stp: 'astudents', tri: 'trials',", "stp: 'astudents', tri: 'trials', tea: 'teachers', fmr: 'families', prp: 'astudents',", 1);
all("stp: 'astudents', tri: 'trials' }[C[i]]", "stp: 'astudents', tri: 'trials', tea: 'teachers', fmr: 'families', prp: 'reports' }[C[i]]", 1);
all("m: 'mcal payroll mgrowth", "m: 'teachers mcal payroll mgrowth", 1);
/* the team's numbers load while Teachers is open */
all("|mypay|leave|actions)$/.test(VIEW)", "|mypay|leave|actions|tea)$/.test(VIEW)", 1);
/* the teacher's full record and the TEACHERS tab live on the old screen: opened by name */
all("window.tt3082 = async function(name){ try{ closeSheet(); }catch(e){} try{ go('teachers'); }catch(e){}", "window.tt3082 = async function(name){ try{ closeSheet(); }catch(e){} try{ window.full3762 && D && D.mgr ? full3762('teachers') : go('teachers'); }catch(e){}", 1);
all("onclick=\"closeSheet();go('teachers');loadTT('${esc(name)}')\"", "onclick=\"tt3082('${esc(name)}')\"", 1);
/* rules and facts that lived inside the old screens */
all("  const canTouch = p => !p.president && (S.pres || (p.role !== 'ops' && p.role !== 'admin'));", "  const canTouch = p => !p.president && (S.pres || (p.role !== 'ops' && p.role !== 'admin')); S.can3773 = canTouch; S.acc3773 = access;", 1);
all("  function paint(){\n    const v = $('v-teachers'); if(!v || !D || !D.mgr) return;", "  function paint(){\n    const v = $('v-teachers'); if(!v || !D || !D.mgr) return; if(window.rest3765 && rest3765('teachers')){ if(window.tea3773) tea3773.ping(); return; }", 1);
all(" window._trLists.coach = ['Coaching record',", "\n    window._trTeam = T.map((x, i) => { const L = statusList(d, x.name, Math.max(0, x.ix)), nx = x.next, un = nx ? (nx.units != null ? +nx.units : (+x.life || 0) + (+nx.need || 0)) : 0; return { name: x.name, rank: RANKS[x.ix] || '', life: x.life, next: nx, pct: nx ? Math.min(100, Math.round((+x.life || 0) / Math.max(1, un) * 100)) : 100, miss: L.filter(y => y.st !== 'done' && y.st !== 'lock' && y.t.id !== 'spec' && y.t.id !== 'way' && y.gi <= x.ix).map(y => y.t.title), blk: !!(nx && +nx.need <= 0 && L.some(y => y.gi === x.ix + 1 && y.st !== 'done')), coach: CR[i], ix: x.ix }; }).sort((a, b) => b.ix - a.ix || b.life - a.life);\n    window._trLists.coach = ['Coaching record',", 1);
all("'<button class=\"btn teal\" onclick=\"trCoach()\">Record coaching</button>'];\n", "'<button class=\"btn teal\" onclick=\"trCoach()\">Record coaching</button>'];\n    if(window.rest3765 && rest3765('train')){ if(window.tea3773 && !window.__tl3773) tea3773.ping(); return; }   /* 3773: the old screen is closed: the lists are ready, nothing is drawn */\n", 1);
all("  window.paintTrAll = () => paintAll();", "  window.paintTrAll = () => paintAll();\n  window.trn3773 = { on: () => AL, load: f => Promise.all([loadAll(!!f), needPerf()]), lists: () => { window.__tl3773 = 1; try{ paintAll(); }finally{ window.__tl3773 = 0; } return Object.assign({}, window._trLists || {}, { team: window._trTeam || [] }); } };", 1);
all("  function adStatus(r, d){ if(!r) return ['p-grey',", `  window.ct3773 = { raw: () => AD, load: async f => { if(!f && AD) return AD; AD = await call('list'); return AD; }, rows: () => { if(!AD) return null; const sd = (AD.docs || []).filter(d => d.needs_sign && d.kind !== 'undertaking'), add = sd.find(d => d.kind === 'addendum'); return (AD.teachers || []).map(t => { const rs = tRows(t.name), r = add && rs.find(x => x.doc_id === add.id), tm = termOf(rs, AD.docs, (AD.people || []).find(x => x.teacher === t.name));
    return { name: t.name, end: tm ? tm.end : null, due: !!(tm && tm.due), g: !r ? 'none' : (r.status === 'signed' && r.pres_at) || r.status === 'paper' ? 'both' : r.status === 'signed' ? 'wait' : /^(question|declined)$/.test(r.status) ? 'q' : 'open', docs: sd.map(d => { const z = rs.find(x => x.doc_id === d.id); return z || d.kind === 'addendum' ? [d.kind === 'addendum' ? 'Addendum 1' : d.kind === 'agreement' ? 'Agreement' : 'Annex A', adStatus(z, d)[1]] : null; }).filter(Boolean) }; }); } };
  function adStatus(r, d){ if(!r) return ['p-grey',`, 1);
all("  window.ntAdmin = async function(){", "  window.nt3773 = { raw: () => AN, load: async f => { if(!f && AN) return AN; AN = (await call('list', { all: 1 })).notices; return AN; }, rows: () => AN && AN.map(n => ({ id: n.id, teacher: n.teacher, subject: n.subject, sent: new Date(+new Date(n.sent_at) + 288e5).toISOString(), due: new Date(+new Date(n.due_at) + 288e5).toISOString(), opened: !!n.opened_at, explained: !!n.explain_at, g: n.decided_at ? 'done' : n.explain_at || left(n.due_at) <= 0 ? 'dec' : 'wait' })) };\n  window.ntAdmin = async function(){", 1);
all("  window.fam2911 = {", "  window.fam3773 = { F: F, loadF: () => loadF(), loadD: id => loadD(id), share: share3293 };\n  window.fam2911 = {", 1);
all("if(!v || v.querySelector('#ctb3359')) return;", "window.tips3773 = tipsSheet; if(!v || v.querySelector('#ctb3359')) return;", 1);
all("  let TIPS = [], EDIT = null;\n  async function tipsSheet(){", "  let TIPS = [], EDIT = null; window.tips3773 = () => tipsSheet();\n  async function tipsSheet(){", 1);
all("  function mo(){ return RP.month || RP.current; }\n  async function load(force){", "  function mo(){ return RP.month || RP.current; }\n  window.cn3773 = () => load(false);\n  async function load(force){", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3773">\n' + R('tea.css') + '</style>\n<script id="b3773">\n' + R('tea.js') + '</script>\n<i id="end3761" hidden></i>', 1);
/* Management Passwords: the list still asked Google (off): the staff list knows who has a management account */
all("const r = await api('mgmtPwPeople', TOKEN).catch(() => null);", "let r = null; if(isPres()) try{ if(!AS40.L || AS40.stale) await AS40.load(); r = { ok: !!AS40.L, people: (AS40.L || []).filter(p => p.status === 'active' && !p.president && (p.role === 'ops' || p.role === 'admin')).map(p => ({ name: p.name, role: p.position || 'Operations' })) }; }catch(e){}", 1);
all('COE_V = 3136', 'COE_V = 3137', 1);
fs.writeFileSync(f, s);
