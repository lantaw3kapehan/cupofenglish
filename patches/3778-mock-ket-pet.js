/* 3778 (Misty 24 Dec 09:49 "include KET and PET mock"): one rule for the exams, exam3778 and mock3776. KET 30 + 3, 60 + 7; PET 60 + 1; IELTS as before. The enrol form offers them, New Class and the class window accept them. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
all("const mock = window.mock3776 = (course, n) => I(course) ? ({ 30: 2, 60: 5 })[+n] || 0 : 0;",
 "const X78 = /(^|[^a-z])(?:cambridge)?\\s*(ket|pet)(?=[^a-z]|writing|speaking|reading|listening|$)/i, exam = window.exam3778 = c => { c = String(c || ''); if(I(c)) return 'IELTS'; const m = c.match(X78); return m ? m[2].toUpperCase() : ''; };   /* 3778 */\n  const mock = window.mock3776 = (course, n) => (({ IELTS: { 30: 2, 60: 5 }, KET: { 30: 3, 60: 7 }, PET: { 60: 1 } })[exam(course)] || {})[+n] || 0, mt = m => m + (m === 1 ? ' mock test' : ' mock tests');", 1);
all("x = I(String(t.cefr || '') + ' ' + String(t.type || '') + ' ' + String(t.book || '') + ' ' + String(t.course || '')),", "x = exam(String(t.cefr || '') + ' ' + String(t.type || '') + ' ' + String(t.book || '') + ' ' + String(t.course || '')),", 1);
all("(!x || I(z.course)))", "(!x || exam(z.course) === x))", 1);
all("' + ' + mock(p.course, p.en) + ' mock tests'", "' + ' + mt(mock(p.course, p.en))", 1);
all("if(!c.value && t && I(t.cefr)) bkSet0('enC', 'IELTSSpeaking');", "const xt = t ? exam(t.cefr) : ''; if(!c.value && xt) bkSet0('enC', xt === 'IELTS' ? 'IELTSSpeaking' : xt);", 1);
all("const x = I(c.value);\n    [[30, 3, 2], [60, 8, 5]].forEach(z => {", "const x = exam(c.value);\n    [[30, 3], [60, 8]].forEach(z => { z[2] = mock(c.value, z[0]);", 1);
all("!!b.dataset.x === x) return;", "(b.dataset.x || '') === x) return;", 1);
all("b.dataset.x = x ? 1 : '';", "b.dataset.x = x;", 1);
all("(x ? ' + ' + z[2] + ' Mock Tests' : ' + ' + z[1])", "(x ? (z[2] ? ' + ' + z[2] + ' Mock Test' + (z[2] > 1 ? 's' : '') : '') : ' + ' + z[1])", 1);
all("b.textContent = b.textContent + ' + ' + m + ' mock tests';", "b.textContent = b.textContent + ' + ' + mt(m);", 1);
all("' + ' + mock3776(course, S.pkg) + ' mock tests'", "' + ' + mock3776(course, S.pkg) + (mock3776(course, S.pkg) === 1 ? ' mock test' : ' mock tests')", 1);
/* the class window, New Class, Lesson Summary */
all("I = c => /ielts/i.test(String((c && c.title) || '') + ' ' + String((c && c.book) || ''));", "bk78 = c => { let t = String((c && c.title) || '').replace(/\\s+X$/i, '').split('-').slice(4); if(/^(TC|SC)$/i.test(t[t.length - 1])) t.pop(); return t.length > 1 ? t.slice(0, -1).join('-') : String((c && c.book) || ''); }, I = c => !!exam3778(bk78(c));   /* 3778: the exam is read from the book, not from a name */", 1);
all("if(course && !/ielts/i.test(course)) return 0; const f = facts(code)", "if(course && !exam3778(course)) return 0; const f = facts(code)", 1);
all("if(CKIND === 'MK' && !/ielts/i.test(f.book)) return toast('A mock test needs an IELTS book.", "if(CKIND === 'MK' && !exam3778(f.book)) return toast('A mock test needs an IELTS, KET or PET book.", 1);
all("MK: 'An IELTS mock test.", "MK: 'An IELTS, KET or PET mock test.", 1);
fs.writeFileSync(f, s);
