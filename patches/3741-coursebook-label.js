/* 3741 (Misty 22 Dec 11:38 "can it be the COURSEBOOK and WORKBOOK"): a book whose file is a Coursebook says "Coursebook" on its button (app sheet, class sheet, reader), not "Student's Book".
   Business Partner's library card says "Coursebook · Workbook". The list itself was shortened in the database (coe_bp_keep / coe_bp_name). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b, k = 1) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
rep(`if(/student|course book/i.test(n)) return "Student's Book"; return n; };`, `if(/course\\s?book/i.test(n)) return 'Coursebook'; if(/student/i.test(n)) return "Student's Book"; return n; };`, 2);
rep(`l: "Student's Book · Workbook" };`, `l: 'Coursebook · Workbook' };`, 2);
{ const i = s.indexOf("const mainLabel = f => { const n = f.name; if(/work"), j = s.indexOf('\n', i); if(i < 0) throw new Error('mainLabel'); let l = s.slice(i, j); const a = `"Student's Book"]`; if(l.split(a).length !== 2) throw new Error('label'); l = l.replace(a, `/course\\s?book/i.test(n) ? 'Coursebook' : "Student's Book"]`); s = s.slice(0, i) + l + s.slice(j); }
/* level names keep their capital: "A2" was read as the word "a" ("Business Partner a2") · management title case */
rep("(i > 0 && SM.has(w.toLowerCase()) && ", "(i > 0 && SM.has(w.toLowerCase()) && !/^\\d/.test(all.slice(i + w.length)) && ");
rep("(i > 0 && SMALL.test(w) && !/[:·]\\s*$/", "(i > 0 && SMALL.test(w) && !/^\\d/.test(t.slice(i + w.length)) && !/[:·]\\s*$/");
rep('const COE_V = 3119;', 'const COE_V = 3120;');
fs.writeFileSync(f, s);
const r = require('path').join(__dirname, '..', 'reader', 'index.html'); let h = fs.readFileSync(r, 'utf8'); const a = `'Answer key' : "Student's Book"`;
if(!h.includes(`'Coursebook'`)){ if(h.split(a).length !== 2) throw new Error('reader label'); h = h.replace(a, `'Answer key' : /course\\s?book/i.test(n) ? 'Coursebook' : "Student's Book"`); fs.writeFileSync(r, h); }
