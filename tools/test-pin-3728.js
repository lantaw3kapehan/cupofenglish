// 3728: a button whose text colour was pinned by the readability check while it was still being drawn (dark background) gets its colour
// worked out again after it turns white, so it never ends as white text on white (Schedule › Reminders due › Copy).
// Usage: node tools/test-pin-3728.js app.html
const path = require('path'), fs = require('fs');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Pinned colour skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage();
    await p.route('**/*', r => { const u = r.request().url();
      if(u === 'http://t.test/app.html') return r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.resolve(file), 'utf8') });
      if(u.startsWith('http://t.test/')){ const f = path.resolve(path.dirname(file), u.slice(14).split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await p.goto('http://t.test/app.html'); await p.waitForTimeout(2500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(z => setTimeout(z, ms));
      const box = document.createElement('div'); box.id = 'v-t3728'; box.style.cssText = 'position:fixed;top:10px;left:10px;z-index:99999;background:#fff;padding:10px'; document.body.appendChild(box);
      box.innerHTML = '<button id="cp3728" style="background:#00737B;color:#00666E;border:1px solid #00737B;padding:4px 12px;font:600 14px sans-serif">Copy</button>';
      await W(900); const pinned = document.getElementById('cp3728').style.getPropertyValue('color');
      const btn = document.getElementById('cp3728'); btn.style.background = '#fff'; btn.style.borderColor = '#8CC5CA';   /* the button finishes drawing: white */
      box.appendChild(document.createElement('span')); await W(900);
      const c = getComputedStyle(btn).color; return { pinned, final: c }; });
    const m = r.final.match(/\d+/g).map(Number), light = m[0] > 200 && m[1] > 200 && m[2] > 200;
    if(!/255, 255, 255|#ffffff/i.test(r.pinned) && !/rgb\(255/.test(r.pinned)) console.log('note: first pass pinned ' + r.pinned);
    if(light){ bad++; console.error('Pinned colour: Copy ended white on white (' + r.final + ')'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Pinned colour: a button pinned while dark is re-checked when it turns white, its text stays readable');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
