/* 3796 (Misty 24 Dec 22:49, "give her options for her next endorsement or next step of the applicant … based on the ranking and trainings … easy to follow and continue for the next facilitator or trainer"):
   the interview report has Next Steps (our own trainings with the books of each C, ticked from the ratings and the recommendation, she can change them); management books each step from the report; the next trainer sees the last report. Needs coe-session v3 and server/sql/3796. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* the steps: ids and names of coe_trainings, in the order of our path */
all("  const post = (op, o) => fetch(FAST_URL + '-session',", `  const SG = [['Language', [['phon', 'Phonology'], ['gram', 'Grammar Refresher']]], ['Creativity', [['cw-alphabet', 'The Alphabet', 1], ['cw-shortvowels', 'Short Vowels', 1]]], ['Communication and Collaboration', [['cw-od1', 'Oxford Discover 1', 1], ['cw-od2', 'Oxford Discover 2', 1]]], ['Critical Thinking', [['cw-re', 'Reading Explorer Foundations', 1]]], ['Ready to Teach', [['integ', 'Integration'], ['track', 'Teacher Essentials (T.R.A.C.K)'], ['demo', 'Final Demo'], ['way', 'CupOfEnglish Way']]]];   /* Misty 24 Dec 23:31: each C with the books we teach it with (third value 1 = a book) */
  const CC = id => (SG.find(q => q[1].some(z => z[0] === id && z[2])) || [''])[0], STP = [].concat(...SG.map(q => q[1])), SN = id => (STP.find(q => q[0] === id) || [id, id])[1], KL = x => x.kind === 'interview' && x.stage ? SN(x.stage) : K[x.kind], ord = A => STP.map(q => q[0]).filter(i => (A || []).includes(i));
  /* a rating of 3 or less asks for its training; Hire and Continue both go through the trainings with our books and the Final Demo (Misty 23:43), Hire also starts the CupOfEnglish Way */
  const BKS = STP.filter(q => q[2]).map(q => q[0]), sug = f => f.advice === 'no' ? [] : ord([].concat(f.speaking && f.speaking < 4 ? ['phon'] : [], f.grammar && f.grammar < 4 ? ['gram'] : [], f.advice ? BKS.concat(['demo']) : [], f.advice === 'hire' ? ['way'] : []));
  const post = (op, o) => fetch(FAST_URL + '-session',`);
all("ttl = x => x.kind === 'interview' ? 'Interview, ' + x.title", "ttl = x => x.kind === 'interview' ? KL(x) + ', ' + x.title");
all("type: K[x.kind], book: '', code: ''", "type: KL(x), book: '', code: ''");
all("</b></button><em>' + K[x.kind] + '</em>", "</b></button><em>' + E(KL(x)) + '</em>");
all("</b><span class=\"chip\">' + K[x.kind] + '</span>", "</b><span class=\"chip\">' + E(KL(x)) + '</span>");
all("</b><span>' + K[x.kind] + (iv ? '' : lead", "</b><span>' + E(KL(x) + (CC(x.stage) ? ', ' + CC(x.stage) : '')) + (iv ? '' : lead");
all("</h1><p class=\"m94\">' + K[x.kind] + (done && x.decision", "</h1><p class=\"m94\">' + E(KL(x)) + (done && x.decision");
all("second: 'second interview', no: 'not suitable'", "second: 'continues', no: 'not suitable'"); all("second: 'Second interview', no:", "second: 'Continues', no:"); all("second: 'Second Interview', no:", "second: 'Continue', no:"); all("['second', 'Second Interview']", "['second', 'Continue']");
/* booking: which step */
all("mins: 60, tid: '', applicant: '', meet:", "mins: 60, tid: '', applicant: '', stage: '', meet:");
all("placeholder=\"First and last name\" value=\"' + E(F.applicant) + '\">' :", "placeholder=\"First and last name\" value=\"' + E(F.applicant) + '\"><label for=\"f94q\">Step</label><select id=\"f94q\" class=\"in-t\">' + opt('', 'First Interview', F.stage) + SG.map(q => '<optgroup label=\"' + q[0] + '\">' + q[1].filter(z => z[0] !== 'way').map(z => opt(z[0], z[1], F.stage)).join('') + '</optgroup>').join('') + '</select>' :");
all("F.applicant = v('f94a');", "F.applicant = v('f94a'); if(g('f94q')) F.stage = v('f94q');");
all("(F.kind === 'interview' ? ' interviews ' + F.applicant :", "(F.kind === 'interview' ? (F.stage ? ', ' + SN(F.stage) + ' with ' : ' interviews ') + F.applicant :");
all("applicant: f.applicant, tid: f.tid }", "applicant: f.applicant, stage: f.stage, tid: f.tid }");
all("applicant: x.kind === 'interview' ? x.title : '', meet:", "applicant: x.kind === 'interview' ? x.title : '', stage: x.stage || '', meet:");
/* the report read by others, and the steps to book */
all("(f.rec ? '<p class=\"tx94\">' + E(f.rec) + '</p>' : '') + (f.obs", "(f.rec ? '<p class=\"tx94\">' + E(f.rec) + '</p>' : '') + (!x.nx96 && ord(f.next).length ? '<h2>Next Steps</h2><p class=\"tx94\">' + E(ord(f.next).map(SN).join(', ')) + '</p>' : '') + (f.obs");
all("  window.sesOpen3794 = async function(k){", `  const same = (a, b) => low(a.title) === low(b.title);
  const steps = x => { const N = ord((x.form || {}).next); if(!N.length || x.decision === 'no') return ''; return '<h2>Next Steps</h2><div class="nx96">' + N.map(id => { const q = L.filter(z => z.kind === 'interview' && z.k !== x.k && z.stage === id && same(z, x)).sort((a, b) => st(b) - st(a))[0]; return '<div><b>' + E(SN(id)) + (CC(id) ? '<small>' + CC(id) + '</small>' : '') + '</b>' + (id === 'way' ? '<span>In the app, as a new teacher</span>' : q ? '<span>' + E((q.status === 'done' ? 'Done' : 'Booked') + ', ' + dS(dOf(q.start)) + ', ' + nm(q.teacher)) + '</span>' : '<button type="button" class="btn ghost sm" data-b96="' + id + '" data-k="' + E(x.k) + '">Book</button>') + '</div>'; }).join('') + '</div>'; };
  document.addEventListener('click', e => { const c = e.target.closest && e.target.closest('[data-b96]'); if(!c) return; const x = L.find(q => q.k === c.dataset.k); if(x) sesForm3794('interview', { applicant: x.title, stage: c.dataset.b96, book: BKS.includes(c.dataset.b96) ? SN(c.dataset.b96) : '' }); });
  function last96(x){ openSheet('<div class="sf94"><h1>' + E(x.title) + '</h1>' + (x.prev || []).map(p => '<section class="lr96"><p class="m94">' + E([p.stage ? SN(p.stage) : 'Interview', dS(dOf(p.at)), nm(p.teacher)].join(', ')) + '</p>' + rep(p) + '</section>').join('') + '</div>'); }
  window.sesOpen3794 = async function(k){`);
all("'<h2>Your Decision</h2>", "steps(x) + '<h2>Your Decision</h2>");
all("(iv ? done ? rep(x) :", "(iv ? done ? rep(Object.assign({ nx96: 1 }, x)) :");
all("toast('Decision saved.'); closeSheet(); await load(1);", "toast('Decision saved.'); closeSheet(); await load(1); if(c.dataset.d94 !== 'no'){ const z = L.find(q => q.k === OP); if(z && /data-b96/.test(steps(z))) sesOpen3794(OP); }");
all("if(a === 'report') return report(x);", "if(a === 'report') return report(x); if(a === 'last') return last96(x);");
/* the teacher's line */
all("if(iv){ if(!over || x.status !== 'done') b.push(B('Board', 'board'));", "if(iv){ if((x.prev || []).length) b.push(B('Last Report', 'last')); if(!over || x.status !== 'done') b.push(B('Board', 'board'));");
all("(iv && !x.sent && over ? '<span class=\"am94\">", "(iv && st(x) > now ? '<span class=\"nt94\">Write Report opens at ' + HM(x.start) + ', when it starts.</span>' : '') + (iv && !x.sent && over ? '<span class=\"am94\">");
/* writing it */
all("Object.assign({}, x.form || {}, d || {}); RP = { x: x, f: f };", "Object.assign({}, x.form || {}, d || {}); if(!d && x.form && x.form.next && x.form.advice) f.nt = 1; if(!f.nt) f.next = sug(f); RP = { x: x, f: f };");
all("<label>Interview Video</label>", "<div id=\"nx96\"' + (f.advice === 'no' ? ' hidden' : '') + '><label>Next Steps</label><p class=\"m94\">Ticked from your ratings and recommendation. Tap to change.</p>' + SG.map(q => '<div class=\"sg96\"><span>' + q[0] + '</span><div class=\"seg\">' + q[1].map(z => '<button type=\"button\" data-q94=\"next\" data-v=\"' + z[0] + '\" aria-pressed=\"' + (f.next || []).includes(z[0]) + '\"' + ((f.next || []).includes(z[0]) ? ' class=\"on\"' : '') + '>' + E(z[1]) + '</button>').join('') + '</div></div>').join('') + '</div><label>Interview Video</label>");
all("if('q94' in q.dataset){ const k = q.dataset.q94; RP.f[k] =", "if(q.dataset.q94 === 'next'){ const v = q.dataset.v, N = RP.f.next || []; RP.f.nt = 1; RP.f.next = ord(N.includes(v) ? N.filter(z => z !== v) : N.concat([v])); next96(); return grab(); } if('q94' in q.dataset){ const k = q.dataset.q94; RP.f[k] =");
all("b.classList.toggle('on', b === q)); return grab(); }", "b.classList.toggle('on', b === q)); if(!RP.f.nt) RP.f.next = sug(RP.f); next96(); return grab(); }");
all("  /* the report: kept on this device while she writes,", "  const next96 = () => { const h = g('nx96'); if(!h || !RP) return; h.hidden = RP.f.advice === 'no'; h.querySelectorAll('[data-q94=\"next\"]').forEach(b => { const o = (RP.f.next || []).includes(b.dataset.v); b.classList.toggle('on', o); b.setAttribute('aria-pressed', o); }); };\n  /* the report: kept on this device while she writes,");
/* To Do */
all("if(z.iv) return z.st === 'done' ?", "if(z.iv) return z.st === 'next' ? { main: ['Book', () => sesOpen3794('i' + z.iv), { nav: 1 }], more: [], note: () => 'Closes by itself when the step is booked, or when you decide Not Suitable.' } : z.st === 'done' ?");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<style id="css3796">\n' + fs.readFileSync(path.join(__dirname, '3796', 'x.css'), 'utf8') + '</style>\n' + a); }
fs.writeFileSync(f, s);
