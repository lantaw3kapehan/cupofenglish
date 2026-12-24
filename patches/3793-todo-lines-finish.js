/* 3793: every To Do line can be finished (Wi-Fi unlock, video, try again, book the next classes, payment, class day), More has Records to Fix, Excuse a System Issue and Phone Alerts */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("const acts = x => { const f = /^bday:/", "const acts = x => { const q93 = window.act3793 && act3793(x, { ops: opsPost, get: get, copy: copy }); if(q93) return q93; const f = /^bday:/");
all("more: [['Open Schedule', () => go('schedule'), { nav: 1 }]], note: () => 'Closes by itself when the ID is added.", "more: [['Open Schedule', () => schDay3793(x.x.day), { nav: 1 }]], note: () => 'Closes by itself when the ID is added.");
/* a name typed in Find on Trials, Notices, Teachers … filtered To Do as well, without showing it there */
all("if(t.classList && t.classList.contains('fd') && t.closest('.d62')){ FIND = t.value.trim();", "if(t.classList && t.classList.contains('fd') && t.closest('#v-desk')){ FIND = t.value.trim();");
/* More */
all("[['Picture Check', 'sr2320'], ['Talk of the Day', 'talk2425m'], ['Slow Books', 'bf2547']] : [])", "[['Picture Check', 'sr2320'], ['Talk of the Day', 'talk2425m'], ['Slow Books', 'bf2547']] : [], [['Records to Fix', 'td-fix'], ['Excuse a System Issue', 'fn:exOpen2027']])");
all("ovw: () => pres() ? [['Business Numbers', 'num'], ['From Operations', 'ops'], ['Package Numbers', 'pkg']] : [['Operations Desk', 'desk']] };", "ovw: () => (pres() ? [['Business Numbers', 'num'], ['From Operations', 'ops'], ['Package Numbers', 'pkg']] : [['Operations Desk', 'desk']]).concat([['Phone Alerts', 'fn:pushAlSheet']]) };");
all("if(k){ OP = ''; menu(); one3775(k.dataset.k75); return; }", "if(k){ OP = ''; menu(); const q = k.dataset.k75; if(/^fn:/.test(q)) window[q.slice(3)](); else one3775(q); return; }");
/* Phone Alerts: the saved ticks are read first; opened from the new screens they were empty, and Save would have cleared them */
all("  window.pushAlSheet = function(){ const sel = new Set((PR && PR.kinds) || []);", "  window.pushAlSheet = async function(){ if(!PR){ try{ const d = await call({ op: 'prefs' }); if(!d || !d.ok) throw d; PR = d; PRat = Date.now(); }catch(e){ return toast('Phone alerts did not load. Try again.'); } } const sel = new Set((PR && PR.kinds) || []);");
/* the old list saves the video answer too */
all("    post({ op: 'ok', ref: x.ref }).then(function(r){ if(!r || !r.ok) throw r; FX.items", "    post({ op: 'ok', ref: (/^vidapp:/.test(x.ref || '') ? 'vidkeep:' : '') + x.ref }).then(function(r){ if(!r || !r.ok) throw r; FX.items");
all("COE_V = 3149", "COE_V = 3150");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<style id="css3793">\n' + fs.readFileSync(path.join(__dirname, '3793', 'x.css'), 'utf8') + '</style>\n<script id="b3793">\n' + fs.readFileSync(path.join(__dirname, '3793', 'x.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
