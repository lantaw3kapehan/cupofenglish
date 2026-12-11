// 3551 · phone bottom bar: the current tab has ONE mark — the pale pill centred behind its icon; no curved line, no extra bar
// (Dezza: "Today button sits off": a 3 px inset shadow on the rounded button drew a curved line at the bar's corner, beside a 2 px bar)
const { chromium } = require('playwright');
module.exports = async (file) => {
  const b = await chromium.launch(); let bad = 0;
  for (const [w, mgr, tag] of [[390, 0, 'a'], [700, 0, 'button'], [390, 1, 'button'], [390, 1, 'g37']]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 } });
    await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + require('path').resolve(file), { waitUntil: 'domcontentloaded' }).catch(() => {});
    await p.waitForTimeout(800);
    const box = await p.evaluate(([mgr, tag]) => {
      if (mgr) document.body.classList.add('mgr', 'is-mgr');
      const n = document.createElement('nav'); const inner = document.createElement('div'); inner.id = 'navIn'; inner.className = 'in';
      n.style.cssText = 'position:fixed!important;left:100px!important;top:100px!important;width:61px!important;height:56px!important;display:block!important;background:#fff!important;padding:0!important;margin:0!important;z-index:2147483647!important;transform:none!important;border:0!important;box-shadow:none!important';
      const T = tag === 'g37' ? 'a' : tag, C = tag === 'g37' ? 'g37x g37on' : 'on'; inner.innerHTML = '<' + T + ' class="' + C + '" style="position:relative;display:flex;flex-direction:column;align-items:center;width:61px;height:56px;border-radius:16px;border:0;background:#fff;padding:6px 0 0"><svg width="22" height="22"></svg><span class="nl">Today</span></' + T + '>'; n.appendChild(inner);
      document.body.appendChild(n); const it = inner.firstChild, s = getComputedStyle(it), a = getComputedStyle(it, '::before');
      const r = it.getBoundingClientRect(), sv = it.querySelector('svg').getBoundingClientRect();
      return { inset: /inset/.test(s.boxShadow), before: a.display !== 'none' && a.content !== 'none', pillOff: Math.abs((sv.left + sv.right) / 2 - (r.left + r.right) / 2), pillBg: getComputedStyle(it.querySelector('svg')).backgroundColor };
    }, [mgr, tag]);
    const png = await p.screenshot({ clip: { x: 100, y: 100, width: 61, height: 4 } });
    const dark = await p.evaluate(async (b64) => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, im.width, im.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] < 90 && d[i + 1] < 190) n++; return n; }, png.toString('base64'));
    const r = { width: w, mgr, tag, ...box, darkPixelsOnTopEdge: dark };
    if (box.inset || box.before || box.pillOff > 0.5 || dark > 0) { bad++; console.error('Phone tab mark: ' + JSON.stringify(r)); }
    await p.close();
  }
  // source check: no current-tab rule in the nav may draw the 3 px top inset line (the curved line on a rounded button)
  const src = require('fs').readFileSync(file, 'utf8');
  const rx = /nav[^{}]{0,120}(?:\.on|\.g37on)[^{}]*\{[^}]*(?:inset 0 3px 0|0 3px 0(?: 0)? inset)/g; let m;
  while ((m = rx.exec(src))) { bad++; console.error('Phone tab mark: a nav rule still draws the top line: ' + m[0].slice(0, 160)); }
  await b.close(); if (!bad) console.log('Phone tab mark OK · one mark (the pill), centred, no line at the edge'); return bad;
};
