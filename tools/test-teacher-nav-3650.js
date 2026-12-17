// 3650 (teacher audit 17 Dec, T01): a teacher's phone/tablet bottom bar has five equal places (Today, Schedule, Students, Messages, More)
// at 320, 360, 375, 390, 430 and 768 px: every one inside the screen, at least 44 × 44 px, no sideways page scroll; Messages and More open
// their lists and each entry opens its usual screen (Pay → Pay); laptops (1280 px) keep the side menu without the two phone buttons.
// Synthetic teacher, no network. Usage: node tools/test-teacher-nav-3650.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Teacher bar check could not run'); return true; } console.log('Teacher bar check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0; const sum = [];
  try{
    for(const [w, h] of [[320, 640], [360, 800], [375, 667], [390, 844], [430, 932], [768, 1024], [844, 390], [1280, 720]]){
      const p = await browser.newPage({ viewport: { width: w, height: h } });
      await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });   /* a signed-in look (fake token; no network) */
      await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
      const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
        try{ D = { mgr: false, me: { name: 'Testteacher' }, today: '2026-12-17' }; }catch(e){ return { err: 'no D' }; } try{ render(); }catch(e){} await W(3600);
        const app = document.getElementById('app'); if(app) app.style.display = 'block'; document.body.classList.add('role-t', 'is-tch'); try{ go('today'); }catch(e){} await W(300); const dbg = [...document.querySelectorAll('#navIn > *')].map(e => (e.dataset.v || '-') + ':' + getComputedStyle(e).display + ':' + Math.round(e.getBoundingClientRect().width) + ':' + e.className).join(' ');
        const dt = document.querySelector('#navIn [data-v="tinbox"] .dot'); if(dt){ dt.classList.remove('hide'); dt.textContent = '12'; } try{ t3650paint(); }catch(e){}   /* a two-digit count on the Messages badge */
        const bg = document.querySelector('#navIn [data-v="t3650msg"] .b3650'), bgr = bg && !bg.hidden ? bg.getBoundingClientRect() : null;
        const vw = document.documentElement.clientWidth, vh = window.innerHeight;
        const items = [...document.querySelectorAll('#navIn > *')].filter(e => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width > 0 && !/ng/.test(e.className) ).map(e => { const b = e.getBoundingClientRect(), nl = e.querySelector('.nl'); return { cut: !!(nl && nl.scrollWidth > nl.clientWidth + 1), v: e.dataset.v || '?', l: b.left, r: b.right, t: b.top, bt: b.bottom, w: b.width, h: b.height }; });
        const out = { badge: bgr ? { t: bg.textContent, l: bgr.left, r: bgr.right, top: bgr.top } : null, dbg, vw, vh, items, sx: document.documentElement.scrollWidth > vw + 1 };
        if(vw < 900){ const m = document.querySelector('#navIn > [data-v="t3650more"]'); if(m) m.click(); await W(300); out.more = [...document.querySelectorAll('.s3650 .r3650 span')].map(x => x.textContent);
          try{ t3650go('pay'); }catch(e){} await W(500); out.payView = typeof VIEW !== 'undefined' ? VIEW : '';
          const g = document.querySelector('#navIn > [data-v="t3650msg"]'); if(g) g.click(); await W(300); out.msg = [...document.querySelectorAll('.s3650 .r3650 span')].map(x => x.textContent); try{ closeSheet(); }catch(e){} }
        return out; });
      const tag = w + '×' + h;
      if(r.err){ bad++; console.error('Teacher bar ' + tag + ': ' + r.err); await p.close(); continue; }
      const vs = r.items.map(i => i.v);
      if(r.vw < 900){
        const want = ['today', 'tsched', 'students', 't3650msg', 't3650more'];
        if(vs.length !== 5 || want.some(v => !vs.includes(v))){ bad++; console.error('Teacher bar ' + tag + ': items ' + vs.join(',') + ' · ' + r.dbg.slice(0, 600)); }
        r.items.forEach(i => { if(i.cut){ bad++; console.error('Teacher bar ' + tag + ': the label of ' + i.v + ' is cut'); } if(i.l < 0 || i.r > r.vw + 0.5 || i.bt > r.vh + 0.5 || i.w < 44 || i.h < 44){ bad++; console.error('Teacher bar ' + tag + ': ' + i.v + ' at ' + Math.round(i.l) + '–' + Math.round(i.r) + ' (' + Math.round(i.w) + '×' + Math.round(i.h) + ')'); } });
        if(!r.badge || r.badge.t !== '12' || r.badge.r > r.vw || r.badge.l < 0){ bad++; console.error('Teacher bar ' + tag + ': Messages badge ' + JSON.stringify(r.badge)); }
        const ws = r.items.map(i => i.w); if(Math.max(...ws) - Math.min(...ws) > 1.5){ bad++; console.error('Teacher bar ' + tag + ': places not equal ' + ws.map(Math.round).join('/')); }
        ['Books', 'Speaking Activities', 'Class Games', 'Story Time', 'Activity log', 'Pay', 'Growth', 'QA feedback', 'Trainings', 'My Contract', 'Guides', 'Teacher Cuppy and settings'].forEach(l => { if(!(r.more || []).includes(l)){ bad++; console.error('Teacher bar ' + tag + ': More misses ' + l); } });
        if(r.payView !== 'pay'){ bad++; console.error('Teacher bar ' + tag + ': More › Pay opened ' + r.payView); }
        if(!(r.msg || []).includes('Notices & requests')){ bad++; console.error('Teacher bar ' + tag + ': Messages misses Notices'); }
      } else if(vs.some(v => /^t3650/.test(v))){ bad++; console.error('Teacher bar ' + tag + ': phone buttons shown on a laptop'); }
      if(r.sx){ bad++; console.error('Teacher bar ' + tag + ': the page scrolls sideways'); }
      sum.push(tag); await p.close();
    }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   teacher phone bar: five equal places, 44 px or more, inside the screen at ' + sum.join(', ') + '; More and Messages open their screens; laptop side menu unchanged');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
