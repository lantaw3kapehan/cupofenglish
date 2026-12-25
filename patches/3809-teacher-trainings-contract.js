/* 3809: the teacher's Trainings and Contract in the frame of Growth and Pay */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* each part gives its own data and rules to the new screens; none of them change */
all("  window.trBooks = () => openSheet(", "  window.tr3809 = { my: () => MY, rank: myRank, list: statusList, rec: latestRec, parts: partsOf, prog: progOf, best: bestQ, dn: partDone, trn: TRN, BG, up: coachUp, recs: coachRecs, split: splitN, load: loadMy };\n  window.trBooks = () => openSheet(");
all("  function paintMy(){ const v = $('v-train'); if(!v || !MY) return;", "  function paintMy(){ if(window.t80k && !isM()) t80k.ping(); const v = $('v-train'); if(!v || !MY) return;");
all("  window.ctMy = async function(){", "  window.ct3809 = { my: () => MY, row: rowOf, term: () => termOf(MY.rows, MY.docs, MY.people), memos: MEMOS, conf: CONF, load: loadMy, ph, phT };\n  window.ctMy = async function(){");
/* the old page was also written into any window that was open when the contract arrived; on the new screen it only asks for a redraw */
all("  function paintMy(){ const b = (typeof VIEW !== 'undefined' && VIEW === 'contract'", "  function paintMy(){ if(window.t80k && !isMgmt()) return t80k.ping(); const b = (typeof VIEW !== 'undefined' && VIEW === 'contract'");
all("  window.loadNT3155 = f => loadNT(f);", "  window.loadNT3155 = f => loadNT(f); window.nt3809 = { list: () => NT, load: f => loadNT(f) };");
all("COE_V = 3158", "COE_V = 3159");
{ const a = '<i id="end3761" hidden></i>', d = path.join(__dirname, '3809'); if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => '<style id="css3809">\n' + fs.readFileSync(path.join(d, 't.css'), 'utf8') + '</style>\n<script id="b3809">\n' + fs.readFileSync(path.join(d, 't.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
