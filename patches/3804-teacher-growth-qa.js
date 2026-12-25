/* 3804: the teacher's Growth and QA Feedback in the frame of Today, Schedule, Students, Notices and Pay */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* each part gives its own data to the new screens; none of its rules change */
all("  const gapT = me => String(gap(me)).replace('|', ' ');", "  const gapT = me => String(gap(me)).replace('|', ' '); window.gap3804 = gapT;");
all("  function gate(){ const old = $('qaGate'), e = pending();", "  window.qaP3804 = pending; window.qaA3804 = e => { const a = (ACK || []).find(x => String(x.period).toLowerCase() === String(e.period).toLowerCase()); return a && a.acked_at || ''; };\n  function gate(){ const old = $('qaGate'), e = pending(); if(window.t80g) t80g.ping();");
all("${e.avg} / 5${e.decision ? ' · ' + esc(", "${e.avg} of 5${e.decision ? ', ' + esc(");
all('<div class="qg"><div style="font-size:40px">📋</div><h2>Your QA feedback is here</h2>', '<div class="qg"><h2>Your QA feedback is here</h2>');
all("  function mine(){ const v = $('v-growth'); if(!v || !isT()) return; let c = $('first90Me');", "  window.f903804 = () => isT() && ME && ME[0] || null;\n  function mine(){ const v = $('v-growth'); if(!v || !isT()) return; let c = $('first90Me');");
all("  function txGrow(){ const g = $('v-growth');", "  window.tx3804 = () => (txT() ? txOk() : []).map(t => t.id === 'trial' ? 'Trial classes' : t.title.split(' · ')[0].replace(/ Specialization$/, '').replace(/^Phonics Training$/, 'Phonics'));\n  function txGrow(){ const g = $('v-growth');");
all("COE_V = 3156", "COE_V = 3157");
all("This is required — the app opens again once you have confirmed.", "The app opens again once you have confirmed.");
{ const a = '<i id="end3761" hidden></i>', d = path.join(__dirname, '3804'); if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => '<style id="css3804">\n' + fs.readFileSync(path.join(d, 'g.css'), 'utf8') + '</style>\n<script id="b3804">\n' + fs.readFileSync(path.join(d, 'g.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
