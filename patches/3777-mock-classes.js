/* 3777 (Misty 23 Dec 23:56 "YES ADD MOCK, also on schedule indicate it's a MOCK CLASS"): see patches/3777/mock.js and server/sql/3777-mock-classes.sql. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
/* Schedule: the line, the Teachers view; Monitor */
all("(e.type ? '<em>' + E(e.type === 'Sub' ? 'Substitute' : e.type) + '</em>' : '')", "(e.type ? '<em' + (e.type === 'MOCK CLASS' ? ' class=\"mk77\"' : '') + '>' + E(e.type === 'Sub' ? 'Substitute' : e.type) + '</em>' : '')", 1);
all(".s64 .c em{", ".s64 em.mk77{flex:none;font-style:normal;font-size:12px!important;font-weight:600!important;color:#6B3FA0;background:#F1EBF9;border-radius:6px;padding:2px 7px;white-space:nowrap}\n.s64 .c em{", 1);
all("(e.student || e.title) + (e.cancelled ? ', cancelled. '", "(e.student || e.title) + (e.type === 'MOCK CLASS' ? ', MOCK CLASS' : '') + (e.cancelled ? ', cancelled. '", 1);
all("- 2px)\">' + E(e.student || e.title) + '</button>'", "- 2px)\">' + (e.type === 'MOCK CLASS' ? 'MOCK, ' : '') + E(e.student || e.title) + '</button>'", 1);
all("B(E(c.student || c.code), 'mcl', '', ' data-n=\"' + E(c.id) + '\"') +", "B(E(c.student || c.code), 'mcl', '', ' data-n=\"' + E(c.id) + '\"') + (c.type === 'MOCK CLASS' ? '<em class=\"mk77\">MOCK CLASS</em>' : '') +", 1);
/* found while testing: the reminder bar of Schedule (3770) lay over every open window (25, a window is 21) */
all('.s64 .rb70{position:sticky;z-index:25;', '.s64 .rb70{position:sticky;z-index:4;', 1);
/* the student page: the class line and Lessons Left */
all("c.makeup ? 'Make-up' : past ? 'Held' : 'Booked', why =", "c.type === 'MOCK CLASS' ? (past ? 'Mock class held' : 'MOCK CLASS') : c.makeup ? 'Make-up' : past ? 'Held' : 'Booked', why =", 1);
all("P2.length === 2 ? ' and ' : ', then '), tone(", "P2.length === 2 ? ' and ' : ', then ') + (window.mockW3777 && mockW3777(PG) ? '. ' + mockW3777(PG) : ''), tone(", 1);
all(" : it.on ? 'No end date' : 'Not active now', l == null ? '' : tone(l))) + f('Next Class'", " : it.on ? 'No end date' : 'Not active now') + (window.mockW3777 && mockW3777(PG) ? '. ' + mockW3777(PG) : ''), l == null ? '' : tone(l))) + f('Next Class'", 1);
all("num(l), v ? (v.n < 0 ? v.t : 'Valid until ' + dY(v.d))", "num(l), (v ? (v.n < 0 ? v.t : 'Valid until ' + dY(v.d))", 1);
all("  const fresh = () => { if(!PG) return; const c = PG; api('mgmtStudent', TOKEN, c)", "  window.ping3767 = full => { if(full && PG && VIEW === 'stp') fresh(); ping(); };\n  const fresh = () => { if(!PG) return; const c = PG; api('mgmtStudent', TOKEN, c)", 1);
/* freeze found by the release check (Operations, Overview, More, one list; live since 3139): 2345 moves every new card of her Overview under her summary, also the heading of 3775, which 3775 puts back, without end. The heading is not a card, nor is the side column (3564), which was moved to and fro 19 times a second. */
all("n = n.previousElementSibling) bef.unshift(n); bef.forEach(", "n = n.previousElementSibling) if(!n.matches('.hd75,.ovs3564')) bef.unshift(n); bef.forEach(", 1);
all("[].slice.call(v.children).forEach(function(c){ if(c !== om){", "[].slice.call(v.children).forEach(function(c){ if(c !== om && !c.matches('.hd75,.ovs3564')){", 1);
/* and 3775 never fights for it: put back at most 5 times */
all("<h1>' + E(O.t) + '</h1><div class=\"m\" data-w75></div>'; v.prepend(h); }", "<h1>' + E(O.t) + '</h1><div class=\"m\" data-w75></div>'; if((O.put = (O.put || 0) + 1) > 5) return; v.prepend(h); }", 1);
/* New Class: Mock Test is a class type, beside Regular, Trial and Substitute */
all("onclick=\"classKind('SC')\">Substitute · SC</button></div>", "onclick=\"classKind('SC')\">Substitute · SC</button><button type=\"button\" data-k=\"MK\" onclick=\"classKind('MK')\">Mock Test · MOCK</button></div>", 1);
all("${CKIND==='TC'?'Trial class · not counted in the package':'Substitute class'}</span>", "${CKIND==='TC'?'Trial class · not counted in the package':CKIND==='MK'?'MOCK CLASS':'Substitute class'}</span>", 1);
all("$('cT').value, CKIND].filter(Boolean).join('-')", "$('cT').value, CKIND === 'MK' ? '' : CKIND].filter(Boolean).join('-')", 1);
all("f = {code:s.code, student:s.name, kind:CKIND,", "f = {code:s.code, student:s.name, kind:CKIND === 'MK' ? '' : CKIND, mock: CKIND === 'MK' ? 1 : undefined,", 1);
all("if(CKIND === 'SC'){ if(!CABS) return toast(", "if(CKIND === 'MK' && !/ielts/i.test(f.book)) return toast('A mock test needs an IELTS book. Choose it in Book / Course.');\nif(CKIND === 'SC'){ if(!CABS) return toast(", 1);
all("SC: 'Another teacher covers a class · not a new lesson for the student' };", "SC: 'Another teacher covers a class · not a new lesson for the student', MK: 'An IELTS mock test. Every schedule shows MOCK CLASS. A mock test of the package uses no lesson.' };", 1);
/* the teacher's Today */
all("c.type==='Trial'?'<span class=\"chip teal\">Trial</span>':c.type==='Sub'?'<span class=\"chip\">Sub</span>':'';", "c.type==='Trial'?'<span class=\"chip teal\">Trial</span>':c.type==='Sub'?'<span class=\"chip\">Sub</span>':c.type==='MOCK CLASS'?'<span class=\"chip\" style=\"background:#F1EBF9;color:#6B3FA0;font-weight:700\">MOCK CLASS</span>':'';", 1);
/* the picture and the text for the parent */
all("cl ? (trl ? 'Trial class · 试听课' : 'Class scheduled · 已安排上课') : mv ? (trl ? 'Trial rescheduled · 试听课已调课' : 'Rescheduled · 已调课')", "cl ? (trl ? 'Trial class · 试听课' : e.type === 'MOCK CLASS' ? 'Mock test · 模拟考试' : 'Class scheduled · 已安排上课') : mv ? (trl ? 'Trial rescheduled · 试听课已调课' : e.type === 'MOCK CLASS' ? 'Mock test rescheduled · 模拟考试已调课' : 'Rescheduled · 已调课')", 1);
all("'试听课通知 Trial class' : '上课通知 Class scheduled')", "'试听课通知 Trial class' : e.type === 'MOCK CLASS' ? '模拟考试通知 Mock test' : '上课通知 Class scheduled')", 1);
all("type: kind === 'TC' ? 'Trial' : kind === 'SC' ? 'Sub' : '', meet: '' };", "type: kind === 'TC' ? 'Trial' : kind === 'SC' ? 'Sub' : r.mock ? 'MOCK CLASS' : '', meet: '' };", 1);
/* the calendar picture */
all("(e.makeup ? ' · make-up' : '') + (done && !e.cancelled ? ' · done' : '');", "(e.makeup ? ' · make-up' : '') + (e.type === 'MOCK CLASS' ? ' · MOCK CLASS' : '') + (done && !e.cancelled ? ' · done' : '');", 1);
all("const tr = /-TC(\\s+X)?$/i.test(String(e.title || ''));   /* 2394 */", "const tr = /-TC(\\s+X)?$/i.test(String(e.title || '')), mk77 = e.type === 'MOCK CLASS';   /* 2394 · 3777 */", 1);
all("tr ? '#E39A2D' : isNx ? NAVY", "tr ? '#E39A2D' : mk77 ? '#6B3FA0' : isNx ? NAVY", 1);
all("(tr && !e.cancelled ? 'Trial ' : '') + hm(s0)", "(tr && !e.cancelled ? 'Trial ' : mk77 && !e.cancelled ? 'Mock ' : '') + hm(s0)", 1);
all("[['#E39A2D', 'Trial · 试听课']] : []);", "[['#E39A2D', 'Trial · 试听课']] : []).concat(L.some(e => !e.cancelled && e.type === 'MOCK CLASS') ? [['#6B3FA0', 'Mock test · 模拟考试']] : []);", 1);
/* Lesson Summary: the lesson a mock test gives back has its own name */
all("const { n: gf, why: gfWhy } = (() => {", "const mu77 = window.mockU3777 ? Math.min(inc, mockU3777(code, C.course != null ? o[C.course] : '')) : 0, inc77 = n1(inc - mu77);   /* 3777 */\nconst { n: gf, why: gfWhy } = (() => {", 1);
all("${inc ? `<div style=\"font-size:12px;font-weight:400;color:#1E7A55\">+ ${inc} free · incentive 奖励赠送</div>` : incTx", "${mu77 ? `<div style=\"font-size:12px;font-weight:400;color:#6B3FA0\">+ ${mu77} mock test · 模拟考试</div>` : ''}${inc77 ? `<div style=\"font-size:12px;font-weight:400;color:#1E7A55\">+ ${inc77} free · incentive 奖励赠送</div>` : incTx", 1);
all("+ (inc ? ' + ' + inc + ' free' : '') + (gf ?", "+ (mu77 ? ' + ' + mu77 + ' mock test' : '') + (inc77 ? ' + ' + inc77 + ' free' : '') + (gf ?", 1);
all('<i id="end3761" hidden></i>', () => '<script id="b3777">\n' + fs.readFileSync(path.join(__dirname, '3777', 'mock.js'), 'utf8') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3139', 'COE_V = 3140', 1); fs.writeFileSync(f, s);
