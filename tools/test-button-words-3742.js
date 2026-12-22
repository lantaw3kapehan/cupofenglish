// 3742: a button that finishes from teal to white never has white words on white for longer than a moment. Usage: node tools/test-button-words-3742.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Button words check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Button words: ' + m); } };
  try{ const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort()); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(2500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); D = { mgr: true, pres: true, me: { name: 'T' }, today: '2026-12-22' }; document.body.classList.add('is-mgr'); document.getElementById('app').classList.remove('hide');
      openSheet('<h1>Check</h1><div id="zz"></div><button class="btn block" style="margin-top:14px">Main</button>'); await W(2000); const out = [];
      const lum = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
      /* the look is finished at different moments, so several timings are tried, with a slow fade, and only the time after the fade counts; fades are left on (n1111 off), as they were live */
      for(const d of [0, 3, 6, 10, 14, 18]){ const h = document.getElementById('zz'); h.innerHTML = '<button type="button" style="background-color:#0E6F68;color:#fff;transition:background-color .6s">Use 20:00</button>'; const el = h.firstChild; getComputedStyle(el).backgroundColor;
        setTimeout(() => { el.style.backgroundColor = '#fff'; el.style.color = '#0E6F68'; }, d); const off = setInterval(() => document.documentElement.classList.remove('n1111'), 4); const t0 = performance.now(); let blank = 0, pin = 0, last = t0; while(performance.now() - t0 < 1500){ await W(12); const n = performance.now(), c = getComputedStyle(el), a = lum(c.color), g = lum(c.backgroundColor); if((Math.max(a, g) + .05) / (Math.min(a, g) + .05) < 1.6 && n - t0 > d + 640) blank += n - last; if(n - t0 > d && el.style.getPropertyPriority('color') === 'important' && a > .9) pin++; last = n; } clearInterval(off); out.push([d, Math.round(blank), pin]); }
      const q = document.getElementById('zz'); q.innerHTML = '<button type="button" class="btn sm teal">x</button>'; document.documentElement.classList.remove('n1111'); const tr = getComputedStyle(q.firstChild).transitionProperty; return { out, tr }; });
    need(!/background|color|all/.test(r.tr), 'a button at rest still fades: ' + r.tr);
    const w = Math.max(...r.out.map(x => x[1])); const pn = r.out.filter(x => x[2]); need(!pn.length, 'white words pinned on a button that is turning white · ' + JSON.stringify(pn)); need(w <= 60, 'words still unreadable after the button is finished, for ' + w + ' ms · ' + JSON.stringify(r.out));
    if(!bad) console.log('ok   Button words: readable at once whatever the moment of the check (worst ' + w + ' ms)');
  } finally { await b.close(); } return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
