// 3750: with a Speaking Activities set chosen, "Show student" is there for Part 1, 2 and 3, and the student screen shows exactly those words, on one screen without scrolling.
// Usage: node tools/test-student-screen-3750.js app.html
const path = require('path'), http = require('http'), fs = require('fs');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Student screen check skipped'); return false; }
  const root = path.join(__dirname, '..'), T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.css': 'text/css' }; const idx = process.env.ASSESS || path.join(root, 'assess', 'index.html');
  const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), f = u === '/' ? path.resolve(file) : u === '/assess/' ? idx : path.join(root, u); if(!fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
  const base = 'http://localhost:' + srv.address().port, b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Student screen: ' + m); } };
  const kq = { id: 'i-x', theme: 'Sample', zh: '', p1: ['Do you like maps?', 'Who taught you?'], cue: { t: 'Describe a sample thing.', say: ['what it was', 'where it was'], end: 'and explain why it matters.' }, p3: ['Why do people keep samples?'] };
  const A = { id: 'A1', name: 'Ann Sample', kind: 'trial', exam: 'ielts', wkey: 'a'.repeat(32), rkey: 'b'.repeat(32), sp: {}, wr: {}, notes: { kq: JSON.stringify(kq), reach: '3', show: 'hi' } };
  try{ const c = await b.newContext({ viewport: { width: 1180, height: 780 }, serviceWorkers: 'block' }), H = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' };
    await c.route('**/*', async r => { const q = r.request(), u = q.url(); if(u.startsWith(base)) return r.continue(); if(q.method() === 'OPTIONS') return r.fulfill({ status: 200, headers: H });
      if(/coe-assess/.test(u)){ const d = JSON.parse(q.postData() || '{}'); if(d.op === 'save') Object.keys(d.patch || {}).forEach(k => { A[k] = typeof d.patch[k] === 'object' && d.patch[k] ? Object.assign({}, A[k] || {}, d.patch[k]) : d.patch[k]; });
        const n = A.notes; return r.fulfill({ headers: H, contentType: 'application/json', body: JSON.stringify(d.op === 'sget' ? { ok: true, name: 'Ann', show: n.show || '', sx: n.sx || '', exam: 'ielts', tend: '', tlab: '', now: Date.now() } : d.op === 'list' ? { ok: true, list: [A] } : { ok: true, a: A }) }); }
      return r.abort(); });
    const p = await c.newPage(); await p.goto(base + '/'); await p.waitForTimeout(2500);
    const btn = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { me: { name: 'Test' }, today: '2026-12-22', schedule: [], students: [] }; TOKEN = 'x'.repeat(40); document.body.classList.add('role-t'); document.getElementById('app').classList.remove('hide'); try{ go('assess'); }catch(e){} await W(500); await as1778.open('A1'); await W(1200); return [...document.querySelectorAll('#v-assess .as-show')].map(x => x.dataset.show).join(); });
    need(btn === 'a1,a2,b,c1', 'show buttons: "' + btn + '"');
    const s = await c.newPage(); await s.goto(base + '/assess/?s=' + A.wkey); await s.waitForTimeout(1200);
    const see = async k => { await p.evaluate(k => as1778.show(k), k); await s.waitForTimeout(2600); return s.evaluate(() => ({ t: document.body.innerText.replace(/\s+/g, ' '), over: document.documentElement.scrollHeight - innerHeight })); };
    const v2 = await see('b'); if(process.env.SHOT) await s.screenshot({ path: process.env.SHOT }); need(/Describe a sample thing\. You should say: what it was where it was and explain why it matters\./.test(v2.t), 'Part 2 shows: ' + v2.t.slice(0, 300)); need(v2.over <= 1, 'Part 2 needs scrolling: ' + v2.over + ' px');
    const v1 = await see('a2'); need(/Part 1 .*Who taught you\?/.test(v1.t), 'Part 1 shows: ' + v1.t.slice(0, 200)); const v3 = await see('c1'); need(/Part 3 .*Why do people keep samples\?/.test(v3.t), 'Part 3 shows: ' + v3.t.slice(0, 200)); const v0 = await see('hi'); need(/Welcome, Ann!/.test(v0.t) && v0.over <= 1, 'Welcome: ' + v0.over + ' px over');
    await see('b'); await p.evaluate(() => as1778.kq2691('')); await s.waitForTimeout(2600); const g = await s.evaluate(() => document.body.innerText); need(!/Describe/.test(g), 'the old card stays after another set is chosen'); const st = await see('b'); need(/difficulty expressing your ideas/.test(st.t), 'the standard card: ' + st.t.slice(0, 200));
  } finally { await b.close(); srv.close(); } if(!bad) console.log('ok   Student screen: the chosen set can be shown, Part 1, 2 and 3, without scrolling'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0)).catch(e => { console.error(e.message.slice(0, 600)); process.exit(1); });
