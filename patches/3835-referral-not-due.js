/* 3835 (Misty 30 Dec 10:09, Dudu and Yona: "the option should be clear"): a referral line in To Do has Not Due in one tap (a renewal, for example), with Undo, beside Already Given, which asks where. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
one("more: [['Already Given', null, { text: 'Where was it given?'", "more: [['Not Due', null, { done: 'Not due.', back: day(3650), save: () => eng(x, { res: 'given', note: 'Not due.' }) }], ['Already Given', null, { text: 'Where was it given?'");
fs.writeFileSync(f, s);
