/* 3813 (25 Dec 21:49): Jennifer Isidre was hired and became Teacher Jen; her training was booked for Jen, but her Next Steps and To Do still said it was not. x.tname (server) is the teacher this applicant became: steps booked for the teacher count, Book fills in the teacher, and she is no longer listed under Applicants. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
all("L.filter(z => z.kind === 'interview' && z.k !== x.k && z.stage === id && same(z, x))", "L.filter(z => z.kind === 'interview' ? z.k !== x.k && z.stage === id && same(z, x) : x.tname && z.tid === id && (z.who || []).some(n => low(n) === low(x.tname)))");
all("sesForm3794('training', { applicant: x.title, tid: c.dataset.b96 })", "sesForm3794('training', x.tname ? { who: [x.tname], tid: c.dataset.b96 } : { applicant: x.title, tid: c.dataset.b96 })");
all("filter(k => S[k].decision !== 'no')", "filter(k => S[k].decision !== 'no' && !S[k].tname)");
fs.writeFileSync(f, s);
