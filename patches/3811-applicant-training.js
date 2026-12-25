/* 3811 (Misty 25 Dec 20:24, "Im cliking the alphabet but it's still showing INTERVIEW, but when I click TRAINING, only for the teachers. I wanted a training booked with April tomorrow for the next step"):
   root cause: every booking of an applicant used the interview form. Now an interview is only the first interview; every step after it is a Training: Book on a next step opens New Training filled in, and Who Attends lists the applicants under the teachers.
   Saved as before (coe_interviews with its step), so the trainer's report, pay, last report and next steps go on working. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
/* the names of all trainings, and one word for what it is */
all("SN = id => (STP.find(q => q[0] === id) || [id, id])[1], KL =", "SN = id => (STP.find(q => q[0] === id) || [id, ((META && META.trainings || []).find(t => t.id === id) || { title: id }).title])[1], W11 = x => x.kind === 'interview' && x.stage ? 'Training' : K[x.kind], AP11 = () => { const S = {}; L.filter(x => x.kind === 'interview').sort((a, b) => st(a) - st(b)).forEach(x => { S[low(x.title)] = x; }); return Object.keys(S).filter(k => S[k].decision !== 'no').map(k => S[k].title).sort(); }, KL =");
all("type: KL(x), book: '', code: ''", "type: (x.kind === 'interview' && x.stage ? 'Training, ' : '') + KL(x), book: '', code: ''");
all("S.filter(e => e.s95.kind === k).length", "S.filter(e => W11(e.s95).toLowerCase() === k).length");
/* the form */
{ const i = s.indexOf('<label for="f94q">Step</label>'); if(i < 0) throw new Error('no step'); const a = s.lastIndexOf("'<label for=\"f94a\">Applicant", i), b = s.indexOf(" : k === 'training' ? '<label for=\"f94t\">", i); if(a < 0 || b < 0 || b - i > 700) throw new Error('step ' + a + ' ' + b);
  s = s.slice(0, a) + "'<label for=\"f94a\">Applicant\\'s Name</label><input id=\"f94a\" class=\"in-t\" maxlength=\"80\" autocomplete=\"off\" placeholder=\"First and last name\" value=\"' + E(F.applicant) + '\">'" + s.slice(b); }
all("+ E(n) + '</button>').join('') + (one ? '' : '<button type=\"button\" class=\"lk94\" data-w94=\"*\">All</button>') + '</div>')", "+ E(n) + '</button>').join('') + (one ? '' : '<button type=\"button\" class=\"lk94\" data-w94=\"*\">All</button>') + '</div>' + (k === 'training' ? (A => A.length ? '<label>Applicants</label><div class=\"seg ap11\">' + A.map(n => '<button type=\"button\" data-p11=\"' + E(n) + '\" aria-pressed=\"' + (low(n) === low(F.applicant)) + '\"' + (low(n) === low(F.applicant) ? ' class=\"on\"' : '') + '>' + E(n) + '</button>').join('') + '</div>' : '')(AP11().concat(F.applicant && !AP11().some(n => low(n) === low(F.applicant)) ? [F.applicant] : [])) : ''))");
all("F.applicant = v('f94a'); if(g('f94q')) F.stage = v('f94q');", "if(g('f94a')) F.applicant = v('f94a');");
all("F.book = v('f94b');", "if(g('f94b')) F.book = v('f94b');");
all("F.kind !== 'interview' && !F.who.length && 'who attends'", "F.kind !== 'interview' && !F.who.length && !(F.kind === 'training' && F.applicant) && 'who attends'");
all("F.kind === 'interview' ? ' Pay ' + peso(F.mins) + ', added when the report is sent.'", "F.kind === 'interview' || ap11(F) ? ' Pay ' + peso(F.mins) + ', added when the report is sent.'");
all("(F.kind === 'interview' ? (F.stage ? ', ' + SN(F.stage) + ' with ' : ' interviews ') + F.applicant :", "(ap11(F) ? ' trains ' + F.applicant + ', ' + SN(F.tid) : F.kind === 'interview' ? ' interviews ' + F.applicant :");
all("  const need = () => [", "  const ap11 = f => f.kind === 'training' && !!f.applicant;   /* a training of an applicant */\n  const need = () => [");
all("await post('set', { force: CL.length > 0, s: { kind: f.kind,", "await post('set', { force: CL.length > 0, s: { kind: ap11(f) ? 'interview' : f.kind,");
all("teacher: f.teacher, who: f.who, meet: f.meet, book: f.book,", "teacher: f.teacher, who: f.who, meet: f.meet, book: ap11(f) ? (BKS.includes(f.tid) ? SN(f.tid) : '') : f.book,");
all("applicant: f.applicant, stage: f.stage, tid: f.tid }", "applicant: f.applicant, stage: ap11(f) ? f.tid : '', tid: f.tid }");
/* a booking keeps its kind when it is changed: an applicant's training is not turned into a teachers' one */
all("const edit = x => sesForm3794(x.kind, {", "const edit = x => sesForm3794(W11(x).toLowerCase(), {");
all("tid: x.tid || '', applicant:", "tid: x.tid || x.stage || '', applicant:");
all("    if('w94' in t.dataset){ read();", "    if('w94' in t.dataset){ if(F.k && F.k[0] === 'i') return toast('This training is booked for ' + F.applicant + '. Book a new one for the teachers.'); read(); F.applicant = ''; document.querySelectorAll('.ap11 button').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-pressed', false); });");
all("  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-n94],[data-t94],[data-w94],#f94g'); if(!t) return;", "  document.addEventListener('click', e => { const p = F && e.target.closest && e.target.closest('[data-p11]'); if(!p) return; if(F.k) return toast(F.k[0] === 'i' ? 'This training is booked for ' + F.applicant + '. Book a new one for someone else.' : 'This training is booked for teachers. Book a new one for an applicant.'); read(); F.applicant = F.applicant === p.dataset.p11 ? '' : p.dataset.p11; F.who = []; document.querySelectorAll('.wh94 [data-w94],.ap11 button').forEach(b => { const o = !!F.applicant && b.dataset.p11 === F.applicant; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o); }); sum(); clash(); });\n  document.addEventListener('click', e => { const t = e.target.closest && e.target.closest('[data-n94],[data-t94],[data-w94],#f94g'); if(!t) return;");
all("{ teacher: o.teacher, date: o.date, time: o.time, mins: o.mins, meet: o.meet })", "{ teacher: o.teacher, date: o.date, time: o.time, mins: o.mins, meet: o.meet, applicant: k === 'coaching' ? '' : o.applicant })");
/* Book on a next step */
all("sesForm3794('interview', { applicant: x.title, stage: c.dataset.b96, book: BKS.includes(c.dataset.b96) ? SN(c.dataset.b96) : '' })", "sesForm3794('training', { applicant: x.title, tid: c.dataset.b96 })");
/* the words of an applicant's training everywhere */
all("dl = [['When', E(dS(dOf(x.start)) + ', ' + HM(x.start) + ' to ' + HM(en(x)))], [iv ? 'Interviewer'", "dl = [['When', E(dS(dOf(x.start)) + ', ' + HM(x.start) + ' to ' + HM(en(x)))], [iv && !x.stage ? 'Interviewer'");
all("['Cancel ' + K[x.kind], 'cancel', 'red']", "['Cancel ' + W11(x), 'cancel', 'red']"); all("c.textContent = 'Cancel ' + K[x.kind];", "c.textContent = 'Cancel ' + W11(x);"); all("toast(K[x.kind] + ' cancelled. '", "toast(W11(x) + ' cancelled. '");
all("</h1><p class=\"m94\">' + E(KL(x)) + (done && x.decision", "</h1><p class=\"m94\">' + E(x.kind === 'interview' && x.stage ? 'Training, ' + KL(x) : KL(x)) + (done && x.decision");
all("(x.kind === 'interview' ? 'an interview' : 'a ' + x.kind)", "(W11(x) === 'Interview' ? 'an interview' : 'a ' + W11(x).toLowerCase())");
all("<h1>Interview Report</h1>", "<h1>' + W11(x) + ' Report</h1>"); all("<label>Interview Video</label>", "<label>' + W11(x) + ' Video</label>"); all("<p class=\"m94\">Interview video</p>", "<p class=\"m94\">' + W11(x) + ' video</p>"); all("n = 'Interview video, ' + x.title", "n = W11(x) + ' video, ' + x.title");
all("', please send the interview report for ' + x.t", "', please send the ' + (z.step ? 'training' : 'interview') + ' report for ' + x.t");
all("E(KL(x) + (CC(x.stage) ? ', ' + CC(x.stage) : ''))", "E(x.kind === 'interview' && x.stage ? 'Training, ' + KL(x) : KL(x))");
all("COE_V = 3160", "COE_V = 3161");
fs.writeFileSync(f, s);
