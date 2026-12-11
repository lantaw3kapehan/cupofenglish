// 3567 · a copied screen keeps the teacher's drawings on what she marked (11 Dec 2026, Misty: Talk of the Day boxes a line lower than the words).
// The picture takes the Chinese off the page for a moment; with drawings on the screen, what it hides must keep its place so nothing moves.
// Usage: node tools/test-ink-stays.js   (returns true when it FAILED)
const path = require('path'), http = require('http'), fs = require('fs');
module.exports = async function(){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Drawings-stay check skipped · playwright not installed here'); return false; }
  const root = path.resolve(__dirname, '..');
  const src = fs.readFileSync(path.join(root, 'homework/snap.js'), 'utf8');
  if(!/CoeEnPic\.dom\([^;]*\{\s*keep:\s*inked\(ink\)\s*\}/.test(src)){ console.error('Drawings-stay check: snap.js does not keep the layout when the screen has drawings'); return true; }
  const page = '<!doctype html><html><head><script src="/ui/copypic.js"></script></head><body><div id="kv" style="width:600px;font:20px/30px sans-serif"><h2>Who invented basketball? / 谁发明了篮球？</h2><div>今日话题 · 一起聊聊</div><p id="p">In 1891, James Naismith invented a new game at a school in Springfield.</p></div></body></html>';
  const srv = http.createServer((q, r) => { if(/^\/talk\/t\.html/.test(q.url)){ r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); r.end(page); return; }
    const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if(!f.startsWith(root) || !fs.existsSync(f)){ r.writeHead(404); r.end(); return; } r.writeHead(200, /\.js$/.test(f) ? { 'content-type': 'text/javascript; charset=utf-8' } : {}); r.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
  const b = await chromium.launch(); let failed = false;
  try{ const p = await b.newPage(); p.on('pageerror', e => console.error('page error: ' + e.message)); await p.goto('http://127.0.0.1:' + port + '/talk/t.html'); await p.waitForTimeout(200);
    const r = await p.evaluate(() => { const kv = document.getElementById('kv'), P = document.getElementById('p'), y0 = P.getBoundingClientRect().top; CoeEnPic.now();
      let back = CoeEnPic.dom([kv], { keep: true }); const yk = P.getBoundingClientRect().top, zh = /[㐀-鿿]/.test(kv.innerText); back();
      back = CoeEnPic.dom([kv]); const yn = P.getBoundingClientRect().top; back(); return { y0, yk, yn, zh, y1: P.getBoundingClientRect().top}; });
    const bad = r.yk !== r.y0 || r.zh || r.y1 !== r.y0; if(bad) failed = true;
    console.log((bad ? 'FAIL ' : 'ok   ') + 'Drawings stay on what was marked · with drawings the words do not move (' + r.y0 + ' → ' + r.yk + ' px) · Chinese ' + (r.zh ? 'STILL SHOWN' : 'out of the picture') + ' · without drawings the page closes up (' + r.yn + ' px)');
  } finally { await b.close(); srv.close(); }
  return failed;
};
if(require.main === module) module.exports().then(f => process.exit(f ? 1 : 0));
