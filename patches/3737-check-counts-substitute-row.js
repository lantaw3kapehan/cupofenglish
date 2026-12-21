/* 3737 (Misty 21 Dec 16:00 "the copy picture isn't working … those numbers have been fixed already", Andy & Joy): the check before a Lesson Summary is shared
   did not read the shared summary's own rows "Substitute lessons" and "Before package start", so it said the months did not add up and switched Copy,
   Save and PDF off for every shared package with a substitute lesson. One list of row names now, for the summary and for the Ops Desk list. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
rep("<script id=\"b2524\">\n", "<script id=\"b2524\">\nwindow.LSROW3737 = /^(Other-teacher|Substitute lessons|Earlier records|Before package start|Lessons \\d{4}–2023)/;   /* 3737: rows of a Lesson Summary that count in the total and are not months */\n");
rep("if(/^(Other-teacher|Earlier records|Lessons \\d{4}–2023)/.test(first)){", "if(window.LSROW3737.test(first)){");
rep("else if(/^(Other-teacher|Earlier records|Lessons \\d{4}–2023)/.test(f)) sum += v;", "else if(window.LSROW3737.test(f)) sum += v;");
rep("const n = s => { const v = parseFloat(String(s).replace(/[^\\d.\\-]/g, '')); return isFinite(v) ? v : NaN; }, r1 = x => Math.round(x * 10) / 10, eq =", "const n = s => { const v = parseFloat(String(s).replace(/−/g, '-').replace(/[^\\d.\\-]/g, '')); return isFinite(v) ? v : NaN; }, r1 = x => Math.round(x * 10) / 10, eq =");
rep("const nn = s => { const v = parseFloat(String(s).replace(/[^\\d.\\-]/g, ''));", "const nn = s => { const v = parseFloat(String(s).replace(/−/g, '-').replace(/[^\\d.\\-]/g, ''));");
fs.writeFileSync(f, s);
