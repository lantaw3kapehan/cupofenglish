/* 3828 (Misty 26 Dec 23:34 to 23:36):
   1 · "teacher Julia's rank isn't on the header like April? Senior Teacher like this?": hidden on laptops since 3611, shown on the score card instead (3614). It is in the header again, once, and leaves the card. A trainer shows both.
   2 · "for teacher Jen … since she's ongoing trainings": In Training until the first regular class, then Newly Hired.
   3 · "teacher Pam's interview feedback does not show on her access": it was only behind the tab My Feedback, near the end. The tab is second now and My Path says whose feedback is there. The interviewer finds her interviews and reports under I Train.
   4 · "always make the oldest date … at the bottom, and latest dates on top rows": the finished trainings of a rank. The other lists of finished things already do. What is still to come stays nearest first.
   5 · a teacher with no students is not told that monthly feedback is open. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
/* header */
all("Connected${PULSE.time?' · '+PULSE.time:''}</span>` : esc(me.rank || '');", "Connected${PULSE.time?' · '+PULSE.time:''}</span>` : esc(rank28());");
all("if(h) h.innerHTML = esc(D.me.rank || '');", "if(h) h.innerHTML = esc(rank28());");
all("<script id=\"b3614\">(function(){ function put(){ try{ var b = document.getElementById('kxSide'); if(!b) return; var r = (typeof D !== 'undefined' && D && !D.mgr && D.me && D.me.rank) ? String(D.me.rank) : '';\n  if(r){ if(b.getAttribute('data-rank') !== r) b.setAttribute('data-rank', r); } else if(b.hasAttribute('data-rank')) b.removeAttribute('data-rank'); }catch(e){} }",
  "<script id=\"b3614\">(function(){ function put(){ try{ if(typeof D === 'undefined' || !D || D.mgr || !D.me) return; var h = document.getElementById('hRank'), r = rank28(), t = h && h.firstChild; if(!h || !r) return;   /* 3828: the rank can arrive after the header was drawn */\n  if(t && t.nodeType === 3){ if(t.data !== r) t.data = r; } else h.insertBefore(document.createTextNode(r), t); }catch(e){} }");
all('<style id="s3614">', `<script id="b3828">/* 3828: the rank words of the signed-in teacher */
window.rank28 = function(){ try{ var m = D.me || {}, c = (typeof GR !== 'undefined' && GR && GR.career) || ((typeof kept === 'function' && kept('growth')) || {}).career || null, r = String(m.rank || (c && c.rank) || ''), u = Math.max(+m.lifetime || 0, +(c && c.lifetime) || 0); if(!r && !c) return ''; return r && r !== 'Newly Hired' ? r : u > 0 ? 'Newly Hired' : 'In Training'; }catch(e){ return ''; } };</script>
<style id="s3828">body.role-t header #hRank:not(#q1):not(#q2){font-size:14px!important;font-weight:500;color:#5E5A76}body.role-t header #hRank:not(#q1)>#txTrn:not(#q2)::before{content:none!important;display:none!important}body.role-t header #hRank:not(#q1)>#txTrn:not(#q2){margin-left:12px!important;font-size:14px!important}body.role-t header #hRank:not(#q1)>#txTrn:first-child:not(#q2){margin-left:0!important}</style>
<style id="s3614">`);
/* the latest finished training on top */
all("F = at.L.filter(x => x.st === 'done'); Q.concat(F)", "F = at.L.filter(x => x.st === 'done').sort((a, b) => String((b.rec || {}).done_at || '').localeCompare(String((a.rec || {}).done_at || '')) || b.t.sort - a.t.sort); Q.concat(F)");
/* My Feedback */
all("const model = () => R.parts(my(), 'model').filter(p => p.video_path), KY = { 'My Path': 'k1', 'What I Teach': 'k2', 'I Train': 'k6', Coaching: 'k3', 'My Feedback': 'k5', 'Self-Study': 'k4' };", "const model = () => R.parts(my(), 'model').filter(p => p.video_path), KY = { 'My Path': 'k1', 'My Feedback': 'k5', 'What I Teach': 'k2', 'I Train': 'k6', Coaching: 'k3', 'Self-Study': 'k4' };\n  window.trFb28 = () => { const b = [...document.querySelectorAll('#t80-train .t79 button')].find(x => /^My Feedback/.test(x.textContent.trim())); if(b) b.click(); };\n  const fBar28 = () => { const F = fb23().filter(x => Date.now() - Date.parse(x.at) < 45 * 864e5).slice(0, 3); return F.length ? '<div class=\"bar80 ok04\"><span><b>Your feedback:</b> ' + E(F.map(x => clean(x.title) + (x.by ? ' from ' + T(x.by) : '')).join(', ')) + '.</span>' + X('Read', 'trFb28()', 'b p') + '</div>' : ''; };");
all("return road27(r, L, o, at) + tBar(r) + list(", "return road27(r, L, o, at) + tBar(r) + fBar28() + list(");
/* interviews she held */
all(".filter(x => x.kind !== 'interview' && x.status !== 'cancelled' &&", ".filter(x => x.status !== 'cancelled' &&");
all("S = gave27().map(x => { const l = sess3794.left(x), up = en(x) > now;", "S = gave27().map(x => { const iv = x.kind === 'interview', up = en(x) > now, l = iv ? (!up && !x.sent ? 'Report to Send' : '') : sess3794.left(x);");
all("n: clean(x.title), u: dT(x.start) + ((x.who || []).length", "n: clean(x.title), u: (iv ? 'Interview, ' : '') + dT(x.start) + (!iv && (x.who || []).length");
all("up ? ['teal', 'Booked'] : ['green', 'Done'], at: Date.parse(x.start), p: () => hd(clean(x.title), (x.kind === 'coaching' ? 'Coaching' : 'Training') + ' you lead')", "up ? ['teal', 'Booked'] : ['green', iv ? 'Report Sent' : 'Done'], at: Date.parse(x.start), p: () => hd(clean(x.title), iv ? 'Interview' : (x.kind === 'coaching' ? 'Coaching' : 'Training') + ' you lead')");
all("['Who', E((x.who || []).map(T).join(', '))], x.mins ?", "iv ? 0 : ['Who', E((x.who || []).map(T).join(', '))], x.mins ?");
all("+ (x.note ? '<div class=\"tx04\"><b>Note</b>' + tx(x.note) + '</div>' : '') }; }).sort(", "+ (iv && x.sent ? form28(x.form || {}) : '') + (x.note ? '<div class=\"tx04\"><b>Note</b>' + tx(x.note) + '</div>' : '') }; }).sort(");
all("  function train27(me){", "  const form28 = f => { const Q = rate(f), W = ['obs', 'rec'].filter(k => typeof f[k] === 'string' && f[k].trim()); return (Q.length ? '<div class=\"dl79 br80 rt23\">' + Q.map(k => '<div><span>' + E(RL[k] || cap(k)) + '</span><span class=\"n\">' + bar23(f[k]) + '</span></div>').join('') + '</div>' : '') + W.map(k => '<div class=\"tx04 fw23' + (k === 'rec' ? ' wk23' : '') + '\"><b>' + E(TL[k]) + '</b>' + tx(f[k]) + '</div>').join(''); };\n  function train27(me){");
/* no students, no monthly feedback */
all("const when = 'open now';", "if(!FB.total && !(D.students || []).length) return '';   /* 3828 */\nconst when = 'open now';");
fs.writeFileSync(f, s);
