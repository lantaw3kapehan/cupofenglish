// 3743: a teacher's old saved copy, in a browser where management also signed in, opens once and stays open. Usage: node tools/test-no-loop-3743.js app.html [index.html]
const http = require('http'), fs = require('fs'), path = require('path');
module.exports = async function(file, index, oldCopy){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Restart loop check skipped'); return false; }
  const root = path.join(__dirname, '..'); index = index || path.join(root, 'index.html'); const app = fs.readFileSync(file, 'utf8'), old = fs.readFileSync(oldCopy || file, 'utf8').replace(/const COE_V = \d+;/, 'const COE_V = 3092;'), V = +/const COE_V = (\d+);/.exec(app)[1];
  const srv = http.createServer((q, r) => { const u = q.url.split('?')[0]; const send = (t, b) => { r.writeHead(200, { 'Content-Type': t }); r.end(b); };
    if(u === '/' || u === '/index.html') return send('text/html', fs.readFileSync(index)); if(u === '/version.txt') return send('text/plain', String(V)); if(u === '/version-t.txt') return send('text/plain', '3115');
    if(u === '/seed.html') return send('text/html', '<p>'); if(u === '/app.html' || u === '/appm.html') return send('text/html', app); r.writeHead(404); r.end(); }).listen(0);
  const base = 'http://localhost:' + srv.address().port, b = await chromium.launch(); let bad = 0;
  try{ const c = await b.newContext({ serviceWorkers: 'block' }), p = await c.newPage(); await p.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
    await p.goto(base + '/seed.html'); await p.evaluate(async h => { localStorage.setItem('coe.token', 'x'); localStorage.setItem('coe.data', JSON.stringify({ ok: true, me: { name: 'Sample' }, today: '2026-12-22', schedule: [], students: [] })); localStorage.setItem('coe.newV', '3120'); localStorage.setItem('coe.min', '1');
      const k = await caches.open('coe-4'); await k.put('app-min-copy.html', new Response(h, { headers: { 'Content-Type': 'text/html;charset=utf-8' } })); }, old);
    let n = 0; p.on('framenavigated', f => { if(f === p.mainFrame() && /\/(#.*)?$/.test(f.url())) n++; }); let docs = 0; p.on('request', q => { if(q.isNavigationRequest() && q.frame() === p.mainFrame()) docs++; });
    await p.goto(base + '/'); await p.waitForTimeout(14000); if(docs > 1){ bad++; console.error('Restart loop: the app opened ' + docs + ' times in 14 seconds'); } else console.log('ok   Restart loop: an old teacher copy opens once and stays open');
  } finally { await b.close(); srv.close(); } return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html', process.argv[3], process.argv[4]).then(f => process.exit(f ? 1 : 0));
