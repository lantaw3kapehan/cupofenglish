// 3850 (Misty 31 Dec 2026 08:07: "you see I'm opening the app, it takes time to open"): the app's first page opens from the computer at once, also when the internet does not answer.
const fs = require('fs'), path = require('path'), http = require('http'), root = path.join(__dirname, '..');
module.exports = async function(swFile){ let bad = 0; const need = (c, m) => { if(!c){ bad++; console.error('OPEN: ' + m); } };
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Open saved first: skipped'); return false; }
  const S = { hang: 0, frame: fs.readFileSync(path.join(root, 'index.html'), 'utf8'), v: 0 }, app = "<!DOCTYPE html><title>App</title><body>APP READY<script>var COE_API=1;\nconst COE_V = 5;</script></body></html>";
  const srv = http.createServer((q, r) => { const u = q.url.split('?')[0], send = (t, b) => { r.writeHead(200, { 'Content-Type': t, 'Cache-Control': 'no-store' }); r.end(b); };
    if(S.hang && u !== '/sw.js') return;   // the line does not answer
    if(u === '/' || u === '/index.html') return send('text/html', S.frame.replace('Opening…', 'Opening… f' + S.v)); if(u === '/sw.js') return send('text/javascript', fs.readFileSync(swFile || path.join(root, 'sw.js')));
    if(/^\/appm?\.html$/.test(u)) return send('text/html', app); if(/^\/version(-t)?\.txt$/.test(u)) return send('text/plain', '5'); const f = path.join(root, u); if(/\.(png|webmanifest)$/.test(u) && fs.existsSync(f)) return send(/png$/.test(u) ? 'image/png' : 'application/json', fs.readFileSync(f)); r.writeHead(404); r.end(); });
  await new Promise(y => srv.listen(0, '127.0.0.1', y)); const A = 'http://localhost:' + srv.address().port + '/', b = await chromium.launch(), cx = await b.newContext(), W = ms => new Promise(y => setTimeout(y, ms));
  try{ let p = await cx.newPage(); await p.goto(A); await p.waitForFunction(() => document.body && /APP READY/.test(document.body.innerText), null, { timeout: 15000 }); await p.evaluate(() => navigator.serviceWorker.ready); await W(800); await p.close();
    p = await cx.newPage(); await p.goto(A + '#families'); await W(800); need(/APP READY/.test(await p.evaluate(() => document.body.innerText)), 'normal opening'); await p.close();
    S.v = 7; p = await cx.newPage(); await p.goto(A); await W(1500); need(/Opening… f7/.test(await p.evaluate(() => caches.open('coe-4').then(c => c.match('./')).then(r => r.text()))), 'the newest frame is not saved behind the opening');
    /* the line does not answer: still opens, in the time of the version check (1.5 s) */
    S.hang = 1; const q = await cx.newPage(), t0 = Date.now(); let ok = true; await q.goto(A + '#families', { timeout: 6000, waitUntil: 'commit' }).catch(() => { ok = false; }); const t1 = Date.now() - t0; need(ok && t1 < 1500, 'the first page waits for the internet: ' + (ok ? t1 + ' ms' : 'nothing after 6 s'));
    if(ok){ await q.waitForFunction(() => document.body && /APP READY/.test(document.body.innerText), null, { timeout: 6000 }).catch(() => need(false, 'the saved app does not open without an answer')); need(await q.evaluate(() => location.hash) === '#families', 'the screen in the address is lost'); }
    /* a book page saved under the app's address by an old version is never shown as the app */
    S.hang = 0; await p.evaluate(() => caches.open('coe-4').then(c => c.put('./', new Response('<html><title>Book</title>OLD BOOK</html>', { headers: { 'Content-Type': 'text/html' } })))); const z = await cx.newPage(); await z.goto(A); await W(900); need(/APP READY/.test(await z.evaluate(() => document.body.innerText)), 'an old saved book page opened as the app');
  }catch(e){ bad++; console.error('OPEN: ' + e.message.slice(0, 400)); } finally { await b.close(); srv.closeAllConnections && srv.closeAllConnections(); srv.close(); }
  if(!bad) console.log('ok   Opening: the saved first page opens at once, also when the internet does not answer; the newest is saved behind it'); return bad > 0; };
if(require.main === module) module.exports(process.argv[2]).then(x => process.exit(x ? 1 : 0));
