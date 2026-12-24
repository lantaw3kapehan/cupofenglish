// 3564 · Overview side column on a laptop (11 Dec 2026, Misty "build it now").
// Builds a management Overview with the real card shapes (sample numbers), then:
//  - the right column shows Teachers today, From Operations, Coming up and Quality, and the full cards are out of sight;
//  - the screen being redrawn (the column thrown away) puts it back before the next paint;
//  - nothing moves at rest (the 3-second refresh writes nothing when nothing changed);
//  - "Open ›" on From Operations shows her full card; at 1000 px there is no side column.
// Usage: node tools/test-ov-side.js app.html   (returns true when it FAILED, like the other checks)
const path = require('path');
const TMR = new Date(Date.now() + 32 * 36e5).toISOString().slice(0, 10);   /* always tomorrow: a fixed date ended with the day (25 Dec 2026) */
const CARDS = `
<section id="ov2518"><div class="grow"><b>Ann · Performance Review</b><br><span class="s">Answer received · ends 28 Dec 2026</span></div><button class="btn sm" type="button">Open</button></section>
<div class="x21c" id="x21c" role="button" tabindex="0"><div><b>Christmas 2026 · dinner &amp; gift exchange</b><span>Who is joining</span></div></div>
<div class="c2360" id="pd2360"><div><h3>From Operations · Ann</h3><span class="small mute">Timed in 12:00 · idle 5 min · <a class="link" href="#">full activity log</a></span></div><div class="k2474"><div role="button"><b>8</b><span>done ›</span></div><div role="button"><b class="r">1</b><span>found ›</span></div><div role="button"><b class="g">1</b><span>fixed ›</span></div><div role="button"><b>2</b><span>waiting for you</span></div></div><div class="dt2471" title="8 of 14"><b>8 of 14</b></div><div style="height:300px">her week</div></div>
<div class="card" id="vr2609" style="height:600px">Validity to review</div>
<section class="cn95" data-h="hTest Holiday${TMR}${TMR}|New Year's Day holiday2027-01-012027-01-03"><h3>Coming Up in China</h3></section>
<div class="ovc"><section class="x-top"><h1>Good evening</h1></section>
<section class="ov-sec ov-card ov-mon" id="ovMon"><div class="ov-hd"><h2>Teachers Today</h2><a class="lk">Monitor ›</a></div><div class="ov-mb"><button>No Video · 1</button></div><div class="small mute">Classes ended so far · updated 18:00</div></section>
<div class="g890-risk"><section class="ov-card"><div class="ov-ring"><div><b class="num">3.5</b><span>of 5</span></div></div><a class="ov-ql"><div class="ov-th"><span>Parent reports sent · November</span><b>9 / 10</b></div></a><a class="ov-ql"><div class="ov-th"><span>Peer reviews done</span><b>20 / 24</b></div></a></section></div>
<section id="lanes" style="height:400px">lanes</section></div>`;
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Overview side check could not run · playwright missing'); return true; } console.log('Overview side check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let failed = false;
  try{
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    page.on('pageerror', () => {});
    await page.goto('file://' + path.resolve(file)); await page.waitForTimeout(2500);
    const r = await page.evaluate(async (CARDS) => {
      if(typeof window.ov3564 !== 'function') return { err: 'no side column painter (ov3564)' };
      try{ D = { mgr: true, me: { name: 'Test' }, today: '2026-12-11' }; VIEW = 'home'; }catch(e){ return { err: 'no D' }; }
      document.querySelectorAll('main.wrap > [id^="v-"]').forEach(x => x.classList.add('hide'));
      const v = document.getElementById('v-home'); v.classList.remove('hide'); v.innerHTML = CARDS; window.ov3564(true);
      await new Promise(r => setTimeout(r, 400));
      const s = document.querySelector('.ovs3564'); if(!s) return { fail: 'no side column' };
      const txt = s.textContent.replace(/\s+/g, ' ');
      const need = ['Teachers today', 'No Video', 'From Operations · Ann', '8 of 14', 'Coming up', 'Test Holiday', document.querySelector('#ov2518') ? 'Performance Review' : 'Quality', 'Quality', '20 / 24', '2 waiting for your answer'].filter(w => txt.indexOf(w) < 0);
      if(need.length) return { fail: 'side column misses: ' + need.join(', ') + ' · ' + txt.slice(0, 400) };
      const seen = id => { const e = document.querySelector(id); return !!(e && getComputedStyle(e).display !== 'none'); };
      const shown = ['#ovMon', '#pd2360', '#vr2609', '.cn95', '#ov2518', '#x21c', '.g890-risk'].filter(seen);
      if(shown.length) return { fail: 'still shown in the main column: ' + shown.join(', ') };
      const sb = s.getBoundingClientRect(), lb = document.getElementById('lanes').getBoundingClientRect();
      if(sb.left < lb.right) return { fail: 'side column overlaps the main column' };
      // redraw: the screen is rebuilt; the column must be back before the next frame
      v.innerHTML = CARDS; await new Promise(r => requestAnimationFrame(r));
      const back = document.querySelector('.ovs3564'); if(!back || !v.contains(back) || !back.innerHTML || !document.documentElement.classList.contains('ov3564')) return { fail: 'after a redraw the side column was missing at the next paint · ' + JSON.stringify({ b: !!back, inV: !!(back && v.contains(back)), h: back && back.offsetHeight, len: back && back.innerHTML.length, disp: back && getComputedStyle(back).display, par: back && back.parentNode.id, vh: v.offsetHeight, vd: getComputedStyle(v).display, cls: document.documentElement.className.slice(0, 200) }) };
      // at rest
      await new Promise(r => setTimeout(r, 700));   // 22 Dec: the sample screen finishes its first drawing (all within 250 ms) before "at rest" is counted
      let moves = 0; const mo = new MutationObserver(l => { moves += l.length; }); mo.observe(v, { childList: true, subtree: true, characterData: true });
      await new Promise(r => setTimeout(r, 4000)); mo.disconnect();
      // Open › shows the full Operations card
      const ob = document.querySelector('.ovs3564 [data-k="ops"] .lk'); ob.click(); await new Promise(r => setTimeout(r, 200));
      const pd = document.querySelector('#pd2360'), opened = !!(pd && getComputedStyle(pd).display !== 'none'); ob && document.querySelector('.ovs3564 [data-k="ops"] .lk').click();
      return { moves, opened };
    }, CARDS);
    let bad = false, msg = '';
    if(r.err){ bad = true; msg = r.err; } else if(r.fail){ bad = true; msg = r.fail; }
    else { bad = r.moves > 4 || !r.opened; msg = 'four cards on the right · full cards out of sight · back at once after a redraw · ' + r.moves + ' changes in 4 s at rest · Open › ' + (r.opened ? 'shows' : 'DOES NOT SHOW') + ' her card'; }
    console.log((bad ? 'FAIL ' : 'ok   ') + '1366 px · Overview side column · ' + msg); if(bad) failed = true;
    await page.setViewportSize({ width: 1000, height: 900 }); await page.waitForTimeout(600);
    const n = await page.evaluate(() => { window.ov3564(); const s = document.querySelector('.ovs3564'); return { side: !!(s && s.offsetHeight), ops: !document.documentElement.classList.contains('ov3564') }; });
    const bad2 = n.side || !n.ops; if(bad2) failed = true;
    console.log((bad2 ? 'FAIL ' : 'ok   ') + '1000 px · no side column, the full cards show as before');
    await page.close();
  } finally { await browser.close(); }
  return failed;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
