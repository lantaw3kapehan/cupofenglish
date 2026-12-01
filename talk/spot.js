/* 3274 (Misty 1 Dec 17:11): Spotlight, like VooV's, on every tool bar (Books, Games, After-Class Quiz, Speaking Activities, homework checking, writing corrections).
   A glowing pointer with a short fading trail follows the mouse so the student can see where the teacher points. Nothing is drawn or saved,
   and clicks pass straight through (the book, game or quiz works as usual). Look (3276): a gold highlighter glow blended into the page (multiply), so letters under it stay dark and readable — nothing is covered;
   it shows on white pages, pictures and coloured cards alike (VooV's red is easy to mistake for a correction mark).
   Turn on: the Spotlight button on the tool bar, or L. Turn off: the button again, L, Esc, or choosing any drawing tool. */
(function(){
  if(window.CoeSpot) return;
  const GOLD = '255,179,0', TEAL = '0,112,122', LIFE = 180;   /* 3277: shorter trail */   /* trail length in ms */
  let on = false, cv = null, x = null, raf = 0, P = [], last = 0;
  const IC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 9.5-9 9"/><path d="m15.5 4.5 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/><path d="M20 13v1.5M20.75 13.75h-1.5"/><path d="M8 4v1.5M8.75 4.75h-1.5"/></svg>';
  function css(){ if(document.getElementById('spot3274css')) return; const s = document.createElement('style'); s.id = 'spot3274css';
    s.textContent = '.spot3274-c{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646;mix-blend-mode:multiply}'
      + 'button.spot3274.on{background:#FFF3CF!important;color:#8A5A00!important;box-shadow:inset 0 0 0 1.5px #FFB300}'
      + 'body.spot3274-on, body.spot3274-on *{cursor:none!important}'
      + '.spot3274-l{display:block;font-size:10px;line-height:1;margin-top:2px;font-weight:600}';
    document.head.appendChild(s); }
  function size(){ if(!cv) return; const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); }
  function frame(){ raf = 0; if(!cv || !x) return; const now = performance.now();
    P = P.filter(p => now - p.t < LIFE); x.clearRect(0, 0, innerWidth, innerHeight);
    if(P.length > 1){ x.lineCap = 'round'; x.lineJoin = 'round';
      for(let i = 1; i < P.length; i++){ const a = 1 - (now - P[i].t) / LIFE;
        x.strokeStyle = 'rgba(255,196,0,' + (a * 0.5).toFixed(3) + ')'; x.lineWidth = 4 + 8 * a; x.beginPath(); x.moveTo(P[i - 1].x, P[i - 1].y); x.lineTo(P[i].x, P[i].y); x.stroke(); } }
    const h = P[P.length - 1] || last;
    if(h && h.x != null){ const R = 17;   /* 3277: half the size — marks one short word */   /* 3276: a highlighter-style glow (the canvas multiplies onto the page): the page under it turns gold, letters stay dark and sharp — nothing is covered */
      const g = x.createRadialGradient(h.x, h.y, 0, h.x, h.y, R);
      g.addColorStop(0, 'rgba(255,196,0,.95)'); g.addColorStop(0.55, 'rgba(255,196,0,.75)'); g.addColorStop(1, 'rgba(255,196,0,0)');
      x.fillStyle = g; x.beginPath(); x.arc(h.x, h.y, R, 0, Math.PI * 2); x.fill(); }
    if(P.length) raf = requestAnimationFrame(frame); }
  function move(e){ if(!on) return; last = { x: e.clientX, y: e.clientY }; P.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if(P.length > 80) P.shift(); if(!raf) raf = requestAnimationFrame(frame); }
  function paint(){ document.querySelectorAll('button.spot3274').forEach(b => { b.classList.toggle('on', on); b.title = on ? 'Spotlight is on · click, L or Esc to turn it off' : 'Spotlight (L) · a glowing pointer the student can follow · nothing is drawn'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
  function hand(){ try{ const h = document.querySelector('#tools [data-t="hand"], .ink-t [data-t="hand"], .pic .rail [data-t="hand"]'); if(h && !h.classList.contains('on')) h.click(); }catch(e){} }
  function set(v){ on = !!v; css();
    if(on){ if(!cv){ cv = document.createElement('canvas'); cv.className = 'spot3274-c'; document.body.appendChild(cv); size(); } hand(); }
    else { P = []; last = 0; if(cv){ cv.remove(); cv = null; x = null; } }
    document.body.classList.toggle('spot3274-on', on); paint(); }
  function btn(){ const b = document.createElement('button'); b.type = 'button'; b.className = 'tb spot3274'; b.setAttribute('aria-label', 'Spotlight'); b.innerHTML = IC;
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); set(!on); }); return b; }
  /* put the button on every tool bar: the book reader (#tools) and the shared bar (ink.js .ink-t, repainted often) */
  function place(){ css();
    const R = document.getElementById('tools');
    if(R && !R.querySelector('.spot3274')){ const after = R.querySelector('.shw') || R.querySelector('[data-t="erase"]'); if(after) after.insertAdjacentElement('afterend', btn()); }
    document.querySelectorAll('.ink-t').forEach(B => { if(B.querySelector('.spot3274')) return; const after = B.querySelector('.ink-s') || B.querySelector('[data-t="erase"]'); if(after) after.insertAdjacentElement('afterend', btn()); });
    document.querySelectorAll('.pic .rail').forEach(B => { if(B.querySelector('.spot3274')) return; const ln = B.querySelector('.ln'); if(ln) ln.insertAdjacentElement('beforebegin', btn()); });   /* homework checking */
    paint(); }
  /* choosing a drawing tool ends the spotlight */
  document.addEventListener('click', e => { if(!on) return; const t = e.target.closest && e.target.closest('[data-t]'); if(t && t.dataset.t !== 'hand' && (t.closest('#tools') || t.closest('.ink-t') || t.closest('.pic .rail'))) set(false); }, true);
  document.addEventListener('keydown', e => { if(e.metaKey || e.ctrlKey || e.altKey) return; const tg = e.target; if(tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable)) return;
    if(e.key === 'l' || e.key === 'L'){ e.preventDefault(); set(!on); } else if(e.key === 'Escape' && on) set(false); }, true);
  window.addEventListener('pointermove', move, { capture: true, passive: true });
  window.addEventListener('resize', size);
  document.addEventListener('mouseleave', () => { if(on){ last = 0; P = []; if(x) x.clearRect(0, 0, innerWidth, innerHeight); } });

  /* 3278 (Misty 1 Dec 18:17): every tool shows its key on the button (one letter, no Ctrl/Shift — same on Windows and Mac),
     C = next colour, and on the homework-checking picture the tools get keys too. The letters are small and grey so the bar stays calm. */
  const KEYS = { hand: 'V', pen: 'P', hl: 'H', text: 'T', erase: 'E', shape: 'S', tick: 'K', cross: 'X', circle: 'O', stamp: 'S' };
  const HWK = { v: 'hand', p: 'pen', t: 'text', k: 'tick', x: 'cross', o: 'circle', s: 'stamp', e: 'erase' };
  function kcss(){ if(document.getElementById('key3278css')) return; const s = document.createElement('style'); s.id = 'key3278css';
    s.textContent = '.kb3278{position:absolute;right:3px;bottom:2px;font:600 9.5px/1 system-ui,-apple-system,Segoe UI,sans-serif;color:#8A8799;letter-spacing:0;pointer-events:none;text-transform:uppercase}'
      + '.tb.on .kb3278,button.spot3274.on .kb3278{color:#00707A}'
      + '.kc3278{font:600 10px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;color:#8A8799;text-align:center;margin:2px 0 4px;letter-spacing:.01em}'
      + '.kc3278 b{display:inline-block;min-width:14px;padding:1px 3px;border:1px solid #D9D6E3;border-radius:4px;background:#fff;color:#4A4566;font-weight:700}';
    document.head.appendChild(s); }
  function badge(b, k){ if(!b || b.querySelector('.kb3278')) return; if(getComputedStyle(b).position === 'static') b.style.position = 'relative'; const i = document.createElement('span'); i.className = 'kb3278'; i.textContent = k; b.appendChild(i);
    if(b.title && b.title.indexOf('(' + k + ')') < 0 && b.title.indexOf('(' + k + ' ') < 0) b.title = b.title.replace(/\s*$/, '') + ' · key ' + k; }
  function bars(){ return [...document.querySelectorAll('#tools, .ink-t, .pic .rail')]; }
  function keysPaint(){ kcss(); bars().forEach(B => {
      B.querySelectorAll('[data-t]').forEach(b => { const k = KEYS[b.dataset.t]; if(k) badge(b, k); });
      const sp = B.querySelector('.spot3274'); if(sp) badge(sp, 'L');
      const dots = B.querySelector('.dots') || (B.classList.contains('rail') ? null : null);
      if(dots && !B.querySelector('.kc3278')){ const c = document.createElement('div'); c.className = 'kc3278'; c.innerHTML = '<b>C</b> next colour'; dots.insertAdjacentElement('afterend', c); }
      if(B.classList.contains('rail') && !B.querySelector('.kc3278')){ const d = B.querySelector('.dot'); if(d){ const c = document.createElement('div'); c.className = 'kc3278'; c.innerHTML = '<b>C</b> colour'; c.style.width = '100%'; d.insertAdjacentElement('beforebegin', c); } }
    }); }
  function quizBusy(){ return !!document.querySelector('.op') && /quiz\.html/.test(location.pathname); }   /* the quiz uses A–D / 1–4 / T F N for answers */
  document.addEventListener('keydown', e => { if(e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; const tg = e.target; if(tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable)) return;
    const k = String(e.key).toLowerCase();
    if(k === 'c' && !quizBusy()){ const B = bars().find(b => b.getClientRects().length); if(!B) return; const D = [...B.querySelectorAll('.dot')]; if(!D.length) return;
      const i = D.findIndex(d => d.classList.contains('on')); D[(i + 1) % D.length].click(); e.preventDefault(); return; }
    const R = document.querySelector('.pic .rail'); if(R && R.getClientRects().length && HWK[k]){ const b = R.querySelector('[data-t="' + HWK[k] + '"]'); if(b){ b.click(); e.preventDefault(); } }   /* homework checking picture */
  });
  const mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(() => { place(); keysPaint(); }, 60); });

  /* 3279 (Misty 1 Dec 18:26): the tool bars fade when the mouse is away from them, so the page is not crowded.
     Near the bar (or over it) → full strength at once. A tool key → the bar lights up for a moment so the teacher sees what she picked.
     The tool that is on stays a little brighter than the rest. */
  function fcss(){ if(document.getElementById('fade3279css')) return; const s = document.createElement('style'); s.id = 'fade3279css';
    s.textContent = '#tools,.ink-t,.pic .rail,.tmini{transition:opacity .35s ease}'
      + 'body.far3279 #tools,body.far3279 .ink-t,body.far3279 .pic .rail{opacity:.22!important}'
      + 'body.far3279 #tools .tb.on,body.far3279 .ink-t .tb.on,body.far3279 .pic .rail .tb.on{opacity:1}'
      + 'body.far3279 #tools:hover,body.far3279 .ink-t:hover,body.far3279 .pic .rail:hover{opacity:1!important}';
    document.head.appendChild(s); }
  let farT = 0, flashT = 0;
  function nearBar(x0, y0){ return bars().some(B => { const r = B.getBoundingClientRect(); if(!r.width) return false; return x0 > r.left - 90 && x0 < r.right + 90 && y0 > r.top - 60 && y0 < r.bottom + 60; }); }
  function far(v){ document.body.classList.toggle('far3279', v); }
  window.addEventListener('pointermove', e => { if(Date.now() < flashT) return; if(e.buttons && !(e.target instanceof Node && bars().some(B => B.contains(e.target)))) return;   /* 3279b: drawing near the bar does not light it up */ const n = nearBar(e.clientX, e.clientY); clearTimeout(farT);
    if(n) far(false); else farT = setTimeout(() => far(true), 1500); }, { capture: true, passive: true });
  document.addEventListener('keydown', e => { if(e.metaKey || e.ctrlKey || e.altKey) return; const k = String(e.key).toLowerCase(); if(!/^[vphtesklcxo]$/.test(k) && k !== 'escape') return;
    far(false); flashT = Date.now() + 1200; clearTimeout(farT); farT = setTimeout(() => { flashT = 0; far(true); }, 1200); }, true);
  document.addEventListener('mouseleave', () => { clearTimeout(farT); farT = setTimeout(() => far(true), 800); });
  function start(){ fcss(); place(); keysPaint(); mo.observe(document.body, { childList: true, subtree: true }); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.CoeSpot = { on: () => set(true), off: () => set(false), toggle: () => set(!on), isOn: () => on };
})();
