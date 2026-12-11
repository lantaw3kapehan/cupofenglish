// 3566 · the "No connection" strip shows only when the connection is really down (11 Dec 2026, Misty: "the no wifi is appearing · why").
// Serves the folder locally. A failed request to an outside address while our own site answers → no strip. Old error text on the
// page → no strip. Our own site not answering (offline) → the strip shows, and it goes once the site answers again.
// Usage: node tools/test-net-strip.js   (returns true when it FAILED)
const path = require('path'), http = require('http'), fs = require('fs');
module.exports = async function(){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Connection strip check skipped · playwright not installed here'); return false; }
  const root = path.resolve(__dirname, '..'); let down = false;
  const srv = http.createServer((q, r) => { if(down && /version\.txt/.test(q.url)){ r.destroy(); return; } if(/^\/t\.html/.test(q.url)){ r.writeHead(200, { 'content-type': 'text/html' }); r.end('<!doctype html><html><head><script src="/ui/errs.js"></script></head><body><p id="x">hi</p></body></html>'); return; }
    const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(root) || !fs.existsSync(f)){ r.writeHead(404); r.end(); return; } r.writeHead(200); r.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
  const b = await chromium.launch(); let failed = false;
  try{
    const p = await b.newPage(); await p.route('https://**', r => r.abort());
    await p.goto('http://127.0.0.1:' + port + '/t.html'); await p.waitForTimeout(300);
    const a = await p.evaluate(async () => { try{ await fetch('https://example.invalid/x'); }catch(e){} await new Promise(r => setTimeout(r, 1200)); const s1 = !!document.getElementById('net3409');
      document.getElementById('x').textContent = 'Could not load (TypeError: Failed to fetch)'; await new Promise(r => setTimeout(r, 1200)); return { s1, s2: !!document.getElementById('net3409') }; });
    down = true;
    const c = await p.evaluate(async () => { try{ await fetch('https://example.invalid/y'); }catch(e){} await new Promise(r => setTimeout(r, 1500)); return !!document.getElementById('net3409'); });
    down = false; await p.waitForTimeout(7000);
    const d = await p.evaluate(() => !!document.getElementById('net3409'));
    const bad = a.s1 || a.s2 || !c || d; if(bad) failed = true;
    console.log((bad ? 'FAIL ' : 'ok   ') + 'Connection strip · outside address failed: ' + (a.s1 ? 'SHOWN' : 'not shown') + ' · old error text: ' + (a.s2 ? 'SHOWN' : 'not shown') + ' · our site down: ' + (c ? 'shown' : 'NOT SHOWN') + ' · back up: ' + (d ? 'STILL SHOWN' : 'gone'));
  } finally { await b.close(); srv.close(); }
  return failed;
};
if(require.main === module) module.exports().then(f => process.exit(f ? 1 : 0));
