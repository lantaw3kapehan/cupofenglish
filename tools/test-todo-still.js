// 3544 · To do stays still (11 Dec 2026, Misty: "ensure the moving and auto adjusting screen won't come back again").
// Builds management's To do in a headless browser (no network) with real card ids, lets the one desk engine (b3544) lay them out,
// then does what the app does in real use: a card empties and refills while it reloads, a card is redrawn loose at the top of the
// screen, the app's saved copy of the screen comes back, and the 3-second refresh runs. No row and no lane may move. Fails the release.
// Usage: node tools/test-todo-still.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('To do-still check could not run · playwright missing'); return true; } console.log('To do-still check skipped · playwright not installed'); return false; }
  const browser = await chromium.launch(); let failed = false;
  try{
    for(const w of [1366, 1100]){
      const page = await browser.newPage({ viewport: { width: w, height: 800 } });
      await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      page.on('pageerror', () => {});
      await page.goto('file://' + path.resolve(file)); await page.waitForTimeout(2500);
      const r = await page.evaluate(async () => {
        try{ localStorage.removeItem('coe.dk3544'); localStorage.removeItem('coe.dk3544h'); }catch(e){}
        try{ D = Object.assign(D || {}, { mgr: true, me: { name: 'Test' } }); }catch(e){ return { skip: 'D not reachable' }; }
        try{ VIEW = 'mtoday'; }catch(e){}
        const v = document.getElementById('v-mtoday'); if(!v) return { err: 'no v-mtoday' };
        document.querySelectorAll('[id^="v-"]').forEach(x => x.classList.add('hide')); v.classList.remove('hide');
        for(let e = v.parentElement; e && e !== document.body; e = e.parentElement){ e.classList.remove('hide'); if(getComputedStyle(e).display === 'none') e.style.display = 'block'; }   /* the app's frame is hidden before sign-in */
        if(!v.getBoundingClientRect().width) return { err: 'To do could not be shown' };
        const card = (id, h, rows) => '<section class="sec" id="' + id + '"><h2>' + h + ' <span class="c">sub line for ' + id + '</span></h2>' + Array.from({ length: rows }, (_, i) => '<div class="li">row ' + i + ' <button class="btn sm">Copy</button></div>').join('') + '</section>';
        const focus = '<section class="sec" id="tdFocus"><h2>Do next <span class="c">in this order</span></h2>' + [0,1,2].map(i => '<div class="li" style="cursor:pointer" onclick="const e=document.getElementById(\'tdfx' + i + '\');e.scrollIntoView({behavior:\'smooth\',block:\'center\'})"><span class="grow ell">line ' + i + '</span><button class="btn sm">Copy</button><span class="mute">›</span></div>').join('') + '<div style="height:120px"></div></section>';
        const renew = '<section class="sec" id="td-renew"><h2>Renewals due</h2>' + Array.from({ length: 14 }, (_, i) => '<div class="li" ' + (i >= 11 ? 'id="tdfx' + (i - 11) + '" data-focus="Renewal|x"' : '') + ' style="height:60px">renewal ' + i + '</div>').join('') + '</section>';
        v.innerHTML = '<div class="lead">To do</div>' + card('fy2630', 'For your decision · 1', 1) + focus + card('td3487', 'Before pay', 3) + card('vr2609', 'Validity to review · 2', 2) + renew + card('td-celebrate', 'Celebrate', 2);
        if(typeof window.coeDesk !== 'function') return { skip: 'no desk engine (b3544) in this build' };
        await new Promise(r => setTimeout(r, 4000));
        if(!document.getElementById('dk3544-decide')) return { fail: 'the lanes were not built' };
        if(!document.querySelector('#dki-tdFocus .dk-b #tdFocus')) return { fail: 'a card was not put in its row' };
        if(!document.getElementById('dki-fy2630').offsetHeight || !document.getElementById('dki-fy2630').classList.contains('open')) return { fail: 'For your decision is not open and showing' };
        const sig = () => [...v.querySelectorAll('.dk-row, .dk-lane')].map(e => Math.round(e.getBoundingClientRect().top)).join(',');
        const base = sig(); let moves = 0, worst = '', t0 = performance.now(), stop = false;
        const watch = () => new Promise(res => { const f = () => { const s = sig(); if(s !== base){ moves++; worst = Math.round(performance.now() - t0) + ' ms'; } if(stop) return res(); requestAnimationFrame(f); }; f(); });
        const w = watch();
        // 1 · the open card (For your decision) empties for a moment while it reloads, then comes back
        const fy = v.querySelector('#fy2630'), keep = fy.innerHTML; fy.innerHTML = ''; await new Promise(r => setTimeout(r, 300)); fy.innerHTML = keep;
        // 2 · a card is redrawn loose at the top of the screen (as the old To do drawing does)
        await new Promise(r => setTimeout(r, 300)); const td = document.getElementById('td3487'); const copy = td.cloneNode(true); td.remove(); v.insertBefore(copy, v.firstChild);
        // 3 · the saved copy of the screen comes back (same HTML, no live state)
        await new Promise(r => setTimeout(r, 600)); v.innerHTML = v.innerHTML;
        // 4 · the 3-second refresh
        await new Promise(r => setTimeout(r, 3500)); stop = true; await w;
        // 5 · reading stays still: scrolled down, a card ABOVE what she reads grows and shrinks; the row she reads must not move on the screen
        ['tdFocus', 'td3487'].forEach(k => { const it = document.getElementById('dki-' + k); if(it && !it.classList.contains('open')) it.querySelector('.dk-row').click(); });   /* opened the way she opens them: a tap on the row */
        for(let e = v; e; e = e.parentElement) e.style.overflowAnchor = 'none'; v.querySelectorAll('*').forEach(e => { e.style.overflowAnchor = 'none'; });   /* the browser's own scroll anchoring off: this checks the app's own guard (the app moves cards, which breaks the browser's) */
        document.body.style.minHeight = '4000px'; await new Promise(r => setTimeout(r, 300));
        const rows = [...v.querySelectorAll('.dk-row')], tgt = rows[rows.length - 1]; const y0 = tgt.getBoundingClientRect().top + scrollY - 200; window.scrollTo(0, y0); window.dispatchEvent(new Event('scroll'));
        await new Promise(r => setTimeout(r, 3500)); window.scrollTo(0, tgt.getBoundingClientRect().top + scrollY - 300); window.dispatchEvent(new Event('scroll')); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const before = Math.round(tgt.getBoundingClientRect().top);   /* she has stopped and is reading */
        const fy2 = v.querySelector('#tdFocus'); fy2.insertAdjacentHTML('beforeend', '<div style="height:240px">grown</div>'); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const afterGrow = Math.round(tgt.getBoundingClientRect().top);  fy2.lastElementChild.remove(); await new Promise(r => setTimeout(r, 6500)); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        const afterShrink = Math.round(tgt.getBoundingClientRect().top);
        const drift = Math.max(Math.abs(afterGrow - before), Math.abs(afterShrink - before));
        // 6 · a Do next › line: tapped, it must bring its line (inside the closed Renewals row) onto the screen, even when a card resizes during the scroll
        window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 300));
        const dn = document.getElementById('dki-tdFocus'); if(dn && !dn.classList.contains('open')) dn.querySelector('.dk-row').click(); await new Promise(r => setTimeout(r, 400));
        const line = v.querySelector('#tdFocus .li .mute'); line.click();
        setTimeout(() => { const g = v.querySelector('#td3487'); if(g) g.insertAdjacentHTML('beforeend', '<div style="height:80px">late load</div>'); }, 250);
        await new Promise(r => setTimeout(r, 1800)); const tr = document.getElementById('tdfx0').getBoundingClientRect();
        const slid = [...v.querySelectorAll('.dk-lane, .dk-b')].filter(e => e.scrollTop > 0).map(e => (e.id || e.parentElement.id) + ' ' + e.scrollTop + ' px').join(', ');
        const arrow = slid ? 'slid a box inside instead of the page: ' + slid : (tr.top >= 0 && tr.bottom <= window.innerHeight) ? 'on screen at ' + Math.round(tr.top) : 'NOT on screen (top ' + Math.round(tr.top) + ')';
        return { moves, worst, rows: v.querySelectorAll('.dk-row').length, drift, dbg: [before, afterGrow, afterShrink].join('/'), arrow, arrowOk: !slid && tr.top >= 0 && tr.bottom <= window.innerHeight };
      });
      if(r.skip){ console.log('skip ' + w + ' px · To do stays still · ' + r.skip); continue; }
      if(r.err || r.fail){ console.error('FAIL ' + w + ' px · To do stays still · ' + (r.err || r.fail)); failed = true; continue; }
      if(r.moves){ console.error('FAIL ' + w + ' px · To do stays still · rows moved ' + r.moves + ' times (last at ' + r.worst + ')'); failed = true; }
      else if(!r.arrowOk){ console.error('FAIL ' + w + ' px · To do · a Do next › line did not take her to its line · ' + r.arrow); failed = true; }
      else if(r.drift > 2){ console.error('FAIL ' + w + ' px · To do stays still · the row being read moved ' + r.drift + ' px when a card above it changed (' + r.dbg + ')'); failed = true; }
      else console.log('ok   ' + w + ' px · To do stays still · ' + r.rows + ' rows · 0 moves through a reload, a loose redraw, the saved copy and the refresh · reading position held (' + r.drift + ' px) · Do next › line ' + r.arrow);
      await page.close();
    }
  }finally{ await browser.close(); }
  return failed;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
