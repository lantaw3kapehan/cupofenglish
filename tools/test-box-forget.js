// 3569 · a remembered box copy (box memory 3455) goes after 20 s counted from the FIRST time it was shown, even when the screen is
// redrawn every few seconds (12 Dec 2026, Misty: Lates to Decide stayed after Waive, not clickable). Runs the real box-memory code in a page.
// Usage: node tools/test-box-forget.js app.html   (returns true when it FAILED)
const fs = require('fs');
module.exports = async function(file){
  const src = fs.readFileSync(file, 'utf8');
  const a = src.indexOf('  var MEM = {}, HOLD = [], BOXID'), b = src.indexOf('new MutationObserver(function(recs){ if(!HOLD.length) return;', a);
  if(a < 0 || b < 0){ console.error('Box memory check: box memory code not found'); return true; }
  const c0 = src.indexOf('  window.copy3756 = {'), code = 'var V = 1;' + src.slice(c0, src.indexOf('\n', c0)) + src.slice(a, b);   // 3756: with the one rule for saved copies
  if(c0 < 0){ console.error('Box memory check: the rule for saved copies (copy3756) not found'); return true; }
  if(!/FIRST\[x\.id\] && Date\.now\(\) - FIRST\[x\.id\] > 20000/.test(code)){ console.error('Box memory check: a copy is not timed from the first time it was shown'); return true; }
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Box memory check (source only) OK'); return false; }
  const br = await chromium.launch(); let failed = false;
  try{ const p = await br.newPage(); await p.route('http://t3569.test/**', r => r.fulfill({ status: 200, contentType: 'text/html', body: '<div id="v-home"><div id="top1">top</div></div>' })); await p.goto('http://t3569.test/');
    const r = await p.evaluate(async (code) => { const IN = 0, shown = () => true; window.D = { me: { name: 'Test' }, mgr: true, pres: true }; let now = 1e12; const realNow = Date.now; Date.now = () => now;
      eval(code + '; window.__r = remember; window.__f = fill; window.__F = () => FIRST; window.__M = () => MEM;');
      const v = document.getElementById('v-home'); const box = document.createElement('section'); box.id = 'lates3569'; box.textContent = 'Lates to Decide · 1'; box.style.height = '40px'; v.appendChild(box);
      __r('v-home'); box.remove();                       // its own code dropped it (decided)
      const seen = []; for(let t = 0; t <= 40; t += 4){ now = 1e12 + t * 1000; v.innerHTML = '<div id="top1">top</div>'; __f('v-home'); seen.push(!!document.querySelector('[id=lates3569]')); __r('v-home'); } window.__dbg = JSON.stringify(__F()) + ' ' + JSON.stringify(__M()).slice(0,200);
      Date.now = realNow; return { dbg: window.__dbg, seen, kept: (localStorage.getItem('coe.box3455.test.p.v-home') || '').indexOf('lates3569') > -1 }; }, code);
    const firstOn = r.seen[0], lastOn = r.seen[r.seen.length - 1];
    const bad = !firstOn || lastOn || r.kept; if(bad) failed = true;
    console.log((bad ? 'FAIL ' : 'ok   ') + 'Box memory · a dropped box shows its last copy at once, then goes after 20 s although the screen is redrawn every 4 s (' + r.seen.map(x => x ? '■' : '·').join('') + ')' + (r.kept ? ' · STILL REMEMBERED on the device' : ' · forgotten on the device'));
  } finally { await br.close(); }
  return failed;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
