/* 3776 (Misty 23 Dec 22:50 to 22:51, Michael ST-2026-014): both packages of a student are shown; Paid is ticked; IELTS packages with mock tests; a second save of the same package is warned about. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
all("teachers, course, start: String(o[C.start] || '').slice(0, 10) }); });", "teachers, course, start: String(o[C.start] || '').slice(0, 10), en: +o[C.enrolled] || 0, dl: String(o[C.deadline] || '').slice(0, 10) }); });", 1);
/* the page: Lessons Left */
all("    return f('Lessons Left', l == null ?", "    const P2 = window.two3776 && two3776(PG); return (P2 ? f('Lessons Left', P2.map(p => p.left == null ? '?' : num(p.left)).join(' and '), P2.map(p => p.w).join(', then ').replace(/, then (?=[^,]*$)/, P2.length === 2 ? ' and ' : ', then '), tone(Math.min(...P2.map(p => p.left == null ? 99 : +p.left)))) : f('Lessons Left', l == null ?", 1);
all(" : it.on ? 'No end date' : 'Not active now', l == null ? '' : tone(l)) + f('Next Class'", " : it.on ? 'No end date' : 'Not active now', l == null ? '' : tone(l))) + f('Next Class'", 1);
/* the details panel of the list */
all("+ dl([['Lessons left', l == null ?", "+ dl([['Lessons left', window.two3776 && two3776(c) ? two3776(c).map(p => '<span class=\"n ' + tone(p.left == null ? 99 : +p.left) + '\">' + (p.left == null ? '?' : num(p.left)) + '</span> ' + E(p.w)).join('<br>') : l == null ?", 1);
/* Lesson Summary: one tab per package */
all("    return (R.length > 1 ? '<div class=\"tabs\" style=\"margin-bottom:12px\">' + R.map(", "    const P2 = window.two3776 && two3776(PG), pk = P2 && (window.LS_PICK && up(window.LS_PICK.code) === PG && P2.find(p => p.row === window.LS_PICK.row) || P2[0]);\n    return (P2 ? '<div class=\"tabs\" style=\"margin-bottom:12px\">' + P2.map(p => B(E(p.w + ', ' + (p.left == null ? '?' : num(p.left)) + ' left' + (p.m ? ' + ' + p.m + ' mock tests' : '')), 'lsp', p === pk ? 'on' : '', ' data-n=\"' + p.row + '\"')).join('') + '</div>' : R.length > 1 ? '<div class=\"tabs\" style=\"margin-bottom:12px\">' + R.map(", 1);
/* Trials: Paid */
all("paid = !!st('paid').done, enr = paid", "own = window.paid3776 ? paid3776(t) : '', paid = !!st('paid').done || !!own, enr = paid", 1);
all("s: s, en: en, enr: enr, paid: paid,", "s: s, en: en, enr: enr, paid: paid, own: own,", 1);
all("a('Paid', st('paid').done, st('paid').sub);", "a('Paid', st('paid').done || !!x.own, x.own || st('paid').sub);", 1);
/* before a second save */
all("    if(!tr && !S.sale && !val('enM')) W.push('Payment method is empty.');", "    if(window.dup3776 && !tr) dup3776(S.code).forEach(z => W.unshift('Already saved: ' + z + '. Saving again records a second package.'));\n    if(!tr && !S.sale && !val('enM')) W.push('Payment method is empty.');", 1);
all("['Package', t + ' lessons' + (!tr && +S.free ?", "['Package', t + ' lessons' + (!tr && !+S.free && window.mock3776 && mock3776(course, S.pkg) ? ' + ' + mock3776(course, S.pkg) + ' mock tests' : '') + (!tr && +S.free ?", 1);
all('<i id="end3761" hidden></i>', () => '<script id="b3776">\n' + fs.readFileSync(path.join(__dirname, '3776', 'two.js'), 'utf8') + '</script>\n<i id="end3761" hidden></i>', 1);
if(!/COE_V = 3139/.test(s)) throw new Error('version'); fs.writeFileSync(f, s);
