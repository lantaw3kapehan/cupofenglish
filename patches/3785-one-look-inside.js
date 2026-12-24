/* 3785 (Misty 24 Dec 12:57 "yes go ahead, and ensure it follows in all screens we rebuilt … this way, we can finalize all"): the inside of the student page, and the same faults found by one check on every rebuilt screen.
   Student page: only the class is crossed out and the reason stands under it, who cancelled is said; a substitute is one line; Renewal shows when 5 lessons or fewer are left or there is news (otherwise under More); With Us is on Profile.
   Schedule: Month and Open Slots in the same look, no empty box beside Find. Monitor: In Class, 7 Days in the same look, with names. Lists: a long line wraps instead of being cut. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* who cancelled: the reason first, then who is saved with the class */
all("const kind = e => { const w = String(e.why || '');", "const kind = e => { const w = String(e.why || ''); if(!w.trim()) return { parent: 'fam', teacher: 'tch' }[e.by] || 'oth';");
all("window.cx3768 = w => {", "window.cx3768 = (w, by) => {");
all("force: 'Force majeure' }[a.k || b.k] || '';", "force: 'Force majeure' }[a.k || b.k || (String(w || '').trim() ? '' : by)] || '';");
all("window.cxBox3768 = w => { const x = cx3768(w);", "window.cxBox3768 = (w, by) => { const x = cx3768(w, by);");
all("cxBox3768(e.why)", "cxBox3768(e.why, e.by)"); all("cx3768(e.why)", "cx3768(e.why, e.by)", 4);
/* student page: one class line */
const c0 = s.indexOf("  const WHOX = { fam: 'The family'"), c1 = s.indexOf('  function facts(it){', c0); if(c0 < 0 || c1 < 0) throw new Error('cline');
s = s.slice(0, c0) + `  const byOf = c => c.by || (((window.HIST84 && HIST84[PG]) || []).find(x => x.id === c.id && x.start === c.start) || {}).by || '';
  /* 3785: a class taught by a substitute is one line; the class it replaces is a tap away on the second line */
  const subs = L => { const of = new Map(), gone = new Set(); L.forEach(c => { if(c.cancelled || !/-\\s*(SC|SUB)\\s*$/i.test(String(c.title || ''))) return; const d = YMD(c.start), o = L.filter(x => x.cancelled && !gone.has(x) && YMD(x.start) === d && T(x.teacher) !== T(c.teacher) && kind80({ why: x.why, by: byOf(x) }) !== 'fam').sort((a, b) => Math.abs(Date.parse(a.start) - Date.parse(c.start)) - Math.abs(Date.parse(b.start) - Date.parse(c.start)))[0]; if(o) gone.add(o); of.set(c, o || null); }); return { of: of, L: L.filter(x => !gone.has(x)) }; };
  const lines = (L, n, past) => { const z = subs(L); return { n: z.L.length, h: z.L.slice(0, n).map(x => cline(x, past, z.of.get(x))).join('') }; };
  function cline(c, past, o){ const i = ix(c), x = c.cancelled, w = x ? 'Cancelled' : c.type === 'MOCK CLASS' ? (past ? 'Mock class held' : 'MOCK CLASS') : c.makeup ? 'Make-up' : past ? 'Held' : 'Booked', tap = (t, cl, j) => j > -1 ? '<button type="button"' + (cl ? ' class="' + cl + '"' : '') + ' data-a="ce" data-n="' + j + '">' + t + '</button>' : '<span class="' + cl + '">' + t + '</span>';
    const nm = E(HM(c.start) + ', Teacher ' + T(c.teacher) + (!x && bk(c) ? ', ' + bk(c) : '')), by = x ? byOf(c) : '', why = x ? cx3768(c.why).short || 'Cancelled' + ({ parent: ' by the parent', teacher: ' by the teacher', company: ' by CupOfEnglish' }[by] || '') + ', no reason written' : '';
    const t = x ? tap('<span class="k85">' + nm + '</span> <span class="r85 red">' + E(why) + '</span>', '', i) : tap(nm, '', i) + (o === undefined ? '' : ' ' + (o ? tap(E('Substitute for Teacher ' + T(o.teacher)), 'r85', ix(o)) : '<span class="r85">Substitute class</span>'));
    return ln(E(WD(c.start)), t, x && i > -1 && !past ? '<span class="r67"><span class="cx">Cancelled</span>' + B('Proof', 'proof', 'lk', ' data-n="' + i + '"') + '</span>' : '<span class="' + (x ? 'cx' : past ? 'green' : 'm') + '">' + w + '</span>', x ? ' x67l' : o === undefined ? '' : ' two85'); }
` + s.slice(c1);
all("all = (STU.cls || []).filter(x => Date.parse(x.end) > Date.now()).sort((a, b) => Date.parse(a.start) - Date.parse(b.start)), t = tenure(), r = ren(c), nx = t && t.nx, rs = renW(c);", "all = lines((STU.cls || []).filter(x => Date.parse(x.end) > Date.now()).sort((a, b) => Date.parse(a.start) - Date.parse(b.start)), 6), r = ren(c), P2 = window.two3776 && two3776(c), l = P2 ? Math.min(...P2.map(p => p.left == null ? 99 : +p.left)) : leftOf(it), show = !!r || !it.on || (l != null && l <= 5);");
all("all.length > 6 ? B('See All ' + all.length,", "all.n > 6 ? B('See All ' + all.n,");
all("all.slice(0, 6).map(x => cline(x)).join('') || nil('No classes are booked.')", "all.h || nil('No classes are booked.')");
{ const a = s.indexOf("      + '<div style=\"margin-top:22px\">' + h2('Renewal')"), b = s.indexOf('  function tCls(){', a); if(a < 0 || b < 0) throw new Error('renewal');
  s = s.slice(0, a) + `      + (show ? '<div style="margin-top:22px">' + h2('Renewal', B('Update', 'st', 'lk')) + '</div>' + ln('Now', E(r ? words(r) : it.on ? 'No news yet' : 'Package finished'), it.on ? B('Record Renewal', 'rnw', 'b', ' data-c="' + E(c) + '"') : '') : '') + '</div></div>'; }
  const withUs = () => { const t = tenure(), nx = t && t.nx; return '<div style="margin-top:22px">' + h2('With Us', B('Pauses', 'pz', 'lk')) + '</div>' + (t && t.since ? ln('Since', E(dY(YMD(t.since)) + (window.LV78 && LV78.len ? ', ' + LV78.len(YMD(t.since)) : ''))) + (nx ? ln('Next', E('Certificate for ' + nx[1] + (nx[2] ? ' on ' + dY(YMD(nx[2])) : ''))) : '') : nil('The first class is not on record yet.')); };
` + s.slice(b); }
all("(F1.slice(0, n).map(x => cline(x)).join('') || nil(STU.cls ?", "((FL = lines(F1, n)).h || nil(STU.cls ?"); all("(F1.length > n ? B('Show More', 'mc', 'g67') : '')", "(FL.n > n ? B('Show More', 'mc', 'g67') : '')");
all("(PA.slice(0, n).map(x => cline(x, 1)).join('') || nil('No finished classes yet.')) + (PA.length > n ?", "((PL = lines(PA, n, 1)).h || nil('No finished classes yet.')) + (PL.n > n ?"); all("}catch(e){} const n = FULL || 12;\n    return '<div class=\"ac67\">' + (window.paceSel", "}catch(e){} const n = FULL || 12; let FL, PL;\n    return '<div class=\"ac67\">' + (window.paceSel");
all("|| nil('No package on record.')) + '<div style=\"margin-top:22px\">' + h2('Family')", "|| nil('No package on record.')) + withUs() + '<div style=\"margin-top:22px\">' + h2('Family')");
all("rnw: d => renPaidSheet(d.c, sOf(d.c).name || d.c, t0(d.c))", "rnw: d => { const c = d.c || PG; renPaidSheet(c, sOf(c).name || c, t0(c)); }");
all("['Gift Lessons', 'gift'], pres()", "['Gift Lessons', 'gift'], it.on ? ['Record Renewal', 'rnw'] : null, ['Renewal News', 'st'], pres()");
all("'<b>' + E(x.cefr) + '</b>, ' + E(x.total)", "'<b>' + E(words(x.cefr)) + '</b>, ' + E(x.total)"); all("'<b>' + E(tr.cefr) + '</b>, '", "'<b>' + E(words(tr.cefr)) + '</b>, '");
/* (Misty 24 Dec 13:39 "Mandy wants to have class at 16:50 tomorrow, but no option here") the one list of times offers every 5 minutes, not every 15 */
all("m < 24*60; m += 15) L.push(", "m < 24*60; m += 5) L.push(");
/* a date of this year needs no year in the list */
all("t: n < 0 ? 'Ended ' + dY(d) :", "t: n < 0 ? 'Ended ' + dY(d).replace(' ' + today().slice(0, 4), '') :");
/* small old words */
all("Same family · loading…", "Loading the family…"); all("Same family · could not load", "The family did not load."); all("esc(nameOf(c)) + ' · ' + esc(c) + '<button type=\"button\" aria-label=\"Not the same family", "(nameOf(c) === c ? '' : esc(nameOf(c)) + ', ') + esc(c) + '<button type=\"button\" aria-label=\"Not the same family");
all("Nothing yet · e.g. no homework, focus on speaking", "Nothing yet. For example: no homework, focus on speaking.");
/* the package list is fetched again after every save by anyone: the page keeps the last one until the new one is here (it said "No package on record", "No end date" in between), and a save by someone else is never answered with a copy up to a minute old */
all("  function paint(){ try{ if(!on()) return; if(VIEW === 'stl') stl();", `  let LA = null, LQ = 0; const nat = () => typeof AT === 'undefined' || !AT || !AT.cols;
  function hold(){ if(!nat()){ LA = AT; return; } if(LA) AT = LA; if(!LQ && !window._s4AT){ LQ = 1; Promise.resolve(loadActive(true)).catch(() => 0).then(() => { setTimeout(() => { LQ = 0; }, 3000); ping(); }); } }
  function paint(){ try{ if(!on()) return; if(VIEW === 'stl' || VIEW === 'stp') hold(); if(VIEW === 'stl') stl();`);
all("if(last && Date.now() - at < 60000 && !(typeof SB_LASTW", "if(last && Date.now() - at < 60000 && !(window.__at3785 > at) && !(typeof SB_LASTW");
all("drop(){ try{ AT = null; store('del', 'coe.m.active'); }catch(e){} }", "drop(){ window.__at3785 = Date.now(); try{ AT = null; store('del', 'coe.m.active'); }catch(e){} }", 2);
all("  function facts(it){ const l = leftOf(it),", "  function facts(it){ const wt = nat() && !LA, l = leftOf(it),");
all(": f('Lessons Left', l == null ?", ": wt ? f('Lessons Left', l == null ? '…' : num(l), 'Loading') : f('Lessons Left', l == null ?");
all("|| nil('No package on record.')", "|| nil(nat() && !LA ? 'Loading the packages…' : 'No package on record.')");
all("P2.map(p => p.w).join(', then ').replace(/, then (?=[^,]*$)/, P2.length === 2 ? ' and ' : ', then ')", "P2.map(p => p.w + ' ' + (p.left == null ? '?' : num(p.left))).join(', ')");
all("cur(it).join(' and ')", "an(cur(it))", 3); all("  const names = it => (it.s.teachers || [])", "  const an = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];\n  const names = it => (it.s.teachers || [])");
all("(x.note ? ': ' + E(x.note) : '')", "(x.note ? ': ' + E(words(x.note).replace(/,?\\s*(ACTIVE|SALES) row \\d+/g, '')) : '')");
/* Schedule: the list of teachers belongs to Day and Teachers only; Month and Open Slots */
all("X.hidden = w !== 'month' && w !== 'free';", "X.hidden = w !== 'month' && w !== 'free'; q('[data-tch]').hidden = !X.hidden;");
all("(c && x.peak ? ' · busiest ' + E(x.peak) : '')", "(c && x.peak ? ', busiest ' + E(x.peak) : '')"); all("(x && x.cx ? '<span class=\"cx\">' + x.cx + ' cancelled</span>' : '')", "(x && x.cx ? '<span class=\"cx\" data-n=\"' + x.cx + '\">' + x.cx + ' cancelled</span>' : '')");
all("Each teacher\\'s open class times · China and Manila time (same clock) · tap a name to set teaching hours", "Open times of each teacher, China and Manila time. Tap a name to set the teaching hours.");
all("'Full · ' + d.bk.length + ' booked'", "'Full, ' + d.bk.length + ' booked'"); all("if(d.off) c = '<span class=\"off\">—</span>';\n        else if(!d.free.length) c = past ? '<span class=\"off\">—</span>'", "if(d.off) c = '';\n        else if(!d.free.length) c = past ? ''");
all("Share these times</button></div>'", "Share These Times</button></div>'"); all("<span>Most open</span>", "<span>Most Open</span>"); all("<span>Most open day</span>", "<span>Most Open Day</span>"); all("'-min slots</span>", "'-Min Slots</span>"); all("tile('Busiest day'", "tile('Busiest Day'");
all("'This week'], [1, 'Next week']].map(([k, l]) => '<button type=\"button\" class=\"' + (S.wk", "'This Week'], [1, 'Next Week']].map(([k, l]) => '<button type=\"button\" class=\"' + (S.wk");
/* Monitor: In Class, 7 Days */
all("set(q('.inc'), h ||", "if(!q('.inc details[open]')) set(q('.inc'), h ||");
{ const a = s.indexOf("    const cell = 'padding:8px 10px;border-top:1px solid #EEEBF4"), b = s.indexOf("    const sec = t => t.away.reduce", a), c = s.indexOf("    const note = (h, x) => '<div style=\"background:#fff;border:1px solid #E9E7F0", b), d = s.indexOf("  function put(){ if(window.rest3765 && rest3765('monitor')) return;", c); if([a, b, c, d].some(x => x < 0)) throw new Error('inc');
  s = s.slice(0, a) + s.slice(b, c) + `    const note = (h, x) => '<div><span class="m">' + h + '</span>' + x + '</div>', times = n => n + (n === 1 ? ' time' : ' times'), who = c => { c = String(c || '').toUpperCase(); let n = ''; try{ n = ((typeof MS !== 'undefined' && MS) || []).find(x => String(x.code).toUpperCase() === c); n = n && n.name; }catch(e){} return n || c; }, cap = n => { n = String(n); return n.charAt(0).toUpperCase() + n.slice(1); };
    const head = ['Teacher', 'Time Away', 'YouTube', 'Say It Simply', 'Pictures', 'Strategies', 'Long Text'];
    return '<div class="in85">' + (!L.length ? '<div class="em">Nothing yet this week.</div>' : '<div class="b3">'
      + note('Most Time Away', !tot ? 'Nobody left the class screen this week.' : top2.length === 2 && sh >= 30 ? aj(nm(top2)) + ' make up ' + sh + '% of the team’s time away this week.' : 'Time away is spread across the team this week.')
      + note('Best Use of Class Tools', tools.length ? aj(tools.map(t => 'Teacher ' + esc(t.n) + ' ' + times(t.pic + t.simp))) + '.' : 'No pictures or Say It Simply this week yet.')
      + note('Worth a Word', (yt.length ? aj(nm(yt)) + ' opened YouTube during class.' : 'No YouTube during class.') + ' ' + (lt ? 'Long text went into Translate ' + times(lt) + '.' : 'No long text in Translate.')) + '</div>'
      + '<div class="w85 hd">' + head.map(h => '<span>' + h + '</span>').join('') + '</div>'
      + L.map(t => { const as = sec(t), st = Object.keys(t.st).map(k => (SN[k] || k) + ' ' + t.st[k]).join(', '), cs = [t.away.length ? '<span class="' + (as >= mx * .7 && as > 1800 ? 'red' : '') + '">' + mm(as) + '</span> <span class="m">' + times(t.away.length) + '</span>' : 'None', t.vid ? mm(t.vs) + ' <span class="m">' + times(t.vid) + '</span>' : '', t.simp || '', t.pic || '', esc(st), t.longT ? times(t.longT) : ''], row = '<b>Teacher ' + esc(cap(t.n)) + '</b>' + cs.map((x, i) => '<span data-h="' + (i ? head[i + 1] : '') + '">' + x + '</span>').join('');
          return t.away.length ? '<details><summary>' + row + '</summary><div class="dt">' + t.away.slice(0, 30).map(x => '<div><span>' + esc(when(x.at)) + '</span><span>' + esc(who(x.class_code)) + (x.capped ? ' <span class="m">away ' + mm(x.capped) + ', likely the laptop asleep, counted as 50 min</span>' : '') + '</span><span>' + mm(x.secs) + '</span></div>').join('') + '</div></details>' : '<div class="w85">' + row + '</div>'; }).join('')
      + '<p class="m" style="margin:14px 0 0">Time away means another tab, or the browser closed down, for 10 seconds or more during a class. The meeting app does not count, YouTube is counted apart, and one time away counts for at most 50 minutes. Tap a teacher to see when.</p>') + '</div>'; }
` + s.slice(d); }
all("const mm = s => { s = Math.round(+s || 0); return s >= 3600 ? Math.floor(s / 3600) + ' h ' + Math.round((s % 3600) / 60) + ' min' : s >= 60 ? Math.floor(s / 60) + ' min ' + (s % 60) + ' s' : s + ' s'; };\n  const when", "const mm = s => { s = Math.round(+s || 0); const m = Math.round(s / 60); return m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : s >= 60 ? m + ' min' : s + ' sec'; };\n  const when");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<style id="css3785">\n' + fs.readFileSync(path.join(__dirname, '3785', 'one.css'), 'utf8') + '</style>\n' + a); }
all('const COE_V = 3144;', 'const COE_V = 3145;');
fs.writeFileSync(f, s);
