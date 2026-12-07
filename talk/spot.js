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
  /* 3423 (Misty 7 Dec 18:01, "the tools seemed to be jumping"): a tool bar is rebuilt each time a tool is picked; the pointer and key letters
     came back 60 ms later, so for a moment the bar was shorter and (centred on the screen) it jumped. A change inside a bar is now mended
     at once, before the screen is drawn; other page changes still wait a little. */
  let mending = false;
  const inBar = M => M.some(m => bars().some(B => B === m.target || B.contains(m.target)));
  const mo = new MutationObserver(M => { if(mending) return;
    if(inBar(M)){ mending = true; try{ place(); keysPaint(); } finally { mo.takeRecords(); mending = false; } return; }
    clearTimeout(mo.t); mo.t = setTimeout(() => { place(); keysPaint(); }, 60); });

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
  document.addEventListener('keydown', e => { if(e.metaKey || e.ctrlKey || e.altKey) return; const k = String(e.key).toLowerCase(); if(!/^[vphtesklcxom]$/.test(k) && k !== 'escape') return;
    far(false); flashT = Date.now() + 1200; clearTimeout(farT); farT = setTimeout(() => { flashT = 0; far(true); }, 1200); }, true);
  document.addEventListener('mouseleave', () => { clearTimeout(farT); farT = setTimeout(() => far(true), 800); });
  function start(){ fcss(); place(); keysPaint(); mo.observe(document.body, { childList: true, subtree: true }); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.CoeSpot = { on: () => set(true), off: () => set(false), toggle: () => set(!on), isOn: () => on };
})();

/* 3402b: the countdown takes the clock's room in the header (no taller), so nothing on the page moves when it starts */
/* 3402 (Misty 6 Dec 18:28, Lucas's idea): a class timer on every tool bar (Writing feedback, Books, Story time, Speaking, Games, Quiz, homework checking).
   The hourglass button (key M) offers 1, 2, 3, 5, 10 or 15 minutes. While it runs, a big countdown sits in the header in place of the class clock
   (or at the top right, under the top bar, where there is no clock), so the student sees it on the shared screen. Last 30 seconds amber; at zero
   "Time's up / 时间到" in red with one soft chime, and it stays until the teacher closes it. Pause, +1 min and × beside it.
   The time is kept in this browser (coe.timer3402), so it carries on when the teacher opens another screen with the tool bar. */
(function(){
  if(window.CoeTimer) return; window.CoeTimer = 1;
  const K = 'coe.timer3402', CH = [1, 2, 3, 5, 10, 15];
  const IC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 7h11"/><path d="M6.5 17h11"/><path d="M6 20v-2a6 6 0 1 1 12 0v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M6 4v2a6 6 0 1 0 12 0V4a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/></svg>';
  let pick = 3, done = false, pop = null, box = null;
  const get = () => { try{ return JSON.parse(localStorage.getItem(K) || 'null'); }catch(e){ return null; } };
  const put = v => { try{ v ? localStorage.setItem(K, JSON.stringify(v)) : localStorage.removeItem(K); }catch(e){} paint(); };
  const left = s => s ? Math.max(0, Math.ceil((s.pause != null ? s.pause : s.end - Date.now()) / 1000)) : 0;
  function css(){ if(document.getElementById('tmr3402css')) return; const s = document.createElement('style'); s.id = 'tmr3402css';
    s.textContent = '.tmr3402{display:inline-flex;align-items:center;gap:9px;border-radius:12px;padding:2px 5px 2px 14px;margin:-6px 0 -2px;box-sizing:border-box;height:38px;background:#E3F6F6;color:#0E6F68;font-family:"COE Card Inter",Inter,system-ui,sans-serif;white-space:nowrap;line-height:1}'
      + '.tmr3402 .lb{font-size:12px;font-weight:600;line-height:1.25}.tmr3402 .tm{font-size:34px;font-weight:700;font-variant-numeric:tabular-nums;min-width:3.1ch;text-align:center}'
      + '.tmr3402 button{height:28px;padding:0 10px;border-radius:9px;border:1px solid rgba(0,0,0,.12);background:#fff;color:inherit;font:600 13px "COE Card Inter",Inter,system-ui,sans-serif;cursor:pointer}'
      + '.tmr3402.warn{background:#FDF1DC;color:#8A5300}.tmr3402.up{background:#FCE4E4;color:#A32D2D}'
      + '.tmr3402.fl{margin:0;position:fixed;top:76px;right:24px;z-index:2147483000;box-shadow:0 4px 16px rgba(43,34,83,.16)}'
      + '.tmr3402 .lb{background:none!important;padding:0!important;border-radius:0!important;color:inherit!important;font-size:12px!important}.tmr3402 .tm{color:inherit!important;font-size:34px!important}'
      + '.tmr3402.sb{margin:0 0 0 auto;align-self:center}'
      + '.tmr3402.fl.fb{top:auto;bottom:76px;right:24px}'
      + 'body.tmr3402-on .coe-clk,body.tmr3402-on header .clk>b,body.tmr3402-on header .clk>span{display:none!important}'
      + 'button.tmr3402b.on{background:#E3F4F4!important;color:#00707A!important}'
      + '.tmr3402p{position:fixed;z-index:2147483001;background:#fff;border:1px solid #D9D6E4;border-radius:12px;padding:12px;width:230px;box-shadow:0 8px 24px rgba(43,34,83,.16);font-family:"COE Card Inter",Inter,system-ui,sans-serif;color:#2B2253}'
      + '.tmr3402p p{margin:0 0 8px;font-size:13px;font-weight:700}.tmr3402p .ch{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}'
      + '.tmr3402p .ch button{height:34px;border-radius:9px;border:1px solid #D9D6E4;background:#fff;color:#2B2253;font-family:inherit;font-weight:600;font-size:13px;cursor:pointer}'
      + '.tmr3402p .ch button.sel{background:#00737B;border-color:#00737B;color:#fff}'
      + '.tmr3402p .go{width:100%;height:38px;border-radius:10px;border:0;background:#00737B;color:#fff;font-family:inherit;font-weight:700;font-size:14px;cursor:pointer}';
    document.head.appendChild(s); }
  /* 3402d (Misty 18:45, no sound heard): Chrome only lets a page play sound it was allowed to start with a click. The sound is switched on
     when the teacher presses Start (or Pause, +1 min, or anywhere on the page), and at zero a clear three-note chime plays twice.
     It plays once only, even with several class screens open, and also when the class screen is not the tab in front. */
  let AC = null;
  function ac(){ try{ if(!AC){ const A = window.AudioContext || window.webkitAudioContext; if(!A) return null; AC = new A(); } if(AC.state === 'suspended') AC.resume(); }catch(e){} return AC; }
  document.addEventListener('pointerdown', () => { if(get()) ac(); }, true);
  function chime(){ const a = ac(); if(!a) return; try{ const t0 = a.currentTime + .05;
      [0, 1.3].forEach(r => [[1047, 0], [1319, .18], [1568, .36]].forEach(([f, d]) => { const o = a.createOscillator(), g = a.createGain(), t = t0 + r + d;
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.45, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + 1.1);
        o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 1.2); })); window.__chime3402 = (window.__chime3402 || 0) + 1; }catch(e){} }
  function shut(){ if(pop){ pop.remove(); pop = null; } }
  function open(b){ css(); if(pop){ shut(); return; } pop = document.createElement('div'); pop.className = 'tmr3402p';
    pop.innerHTML = '<p>Timer for the student</p><div class="ch">' + CH.map(m => '<button type="button" data-m="' + m + '"' + (m === pick ? ' class="sel"' : '') + '>' + m + ' min</button>').join('') + '</div><button type="button" class="go">Start</button>';
    pop.addEventListener('click', e => { e.stopPropagation(); const c = e.target.closest('[data-m]'); if(c){ pick = +c.dataset.m; pop.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('sel', x === c)); return; }
      if(e.target.closest('.go')){ ac(); done = false; put({ end: Date.now() + pick * 60e3, pause: null }); shut(); } });
    (document.fullscreenElement || document.body).appendChild(pop);
    const r = (b || document.querySelector('button.tmr3402b') || document.body).getBoundingClientRect(), h = pop.offsetHeight;
    pop.style.left = Math.min(innerWidth - 240, r.right + 10) + 'px'; pop.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top - 10)) + 'px'; }
  function btn(){ const b = document.createElement('button'); b.type = 'button'; b.className = 'tb tmr3402b'; b.setAttribute('aria-label', 'Class timer'); b.title = 'Class timer · key M'; b.innerHTML = IC;
    const k = document.createElement('span'); k.className = 'kb3278'; k.textContent = 'M'; b.style.position = 'relative'; b.appendChild(k);
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); open(b); }); return b; }
  function place(){ document.querySelectorAll('#tools, .ink-t, .pic .rail').forEach(B => { if(B.querySelector('.tmr3402b')) return; const a = B.querySelector('.spot3274'); if(a) a.insertAdjacentElement('afterend', btn()); }); }
  function paint(){ css(); const s = get(); document.querySelectorAll('button.tmr3402b').forEach(b => b.classList.toggle('on', !!s));
    if(!s){ if(box){ box.remove(); box = null; } document.body.classList.remove('tmr3402-on'); done = false; return; }
    if(!box){ box = document.createElement('div'); box.className = 'tmr3402'; box.setAttribute('role', 'timer');
      box.innerHTML = '<span class="lb"></span><b class="tm"></b><button type="button" class="ps">Pause</button><button type="button" class="ad">+1 min</button><button type="button" class="x" aria-label="Close the timer" title="Close the timer">✕</button>';
      box.addEventListener('click', e => { const t = get(); if(!t) return;
        if(e.target.closest('.x')) put(null);
        else if(e.target.closest('.ad')){ done = false; if(t.pause != null) t.pause = Math.max(0, t.pause) + 60e3; else t.end = Math.max(t.end, Date.now()) + 60e3; put(t); }
        else if(e.target.closest('.ps')){ if(t.pause != null){ t.end = Date.now() + t.pause; t.pause = null; } else t.pause = Math.max(0, t.end - Date.now()); put(t); } }); }
    const clk = [...document.querySelectorAll('.coe-clk')].find(c => c.isConnected && c.parentElement && c.parentElement.getClientRects().length);
    const bk = !clk && [...document.querySelectorAll('header .clk')].find(c => getComputedStyle(c).display !== 'none');   /* Books: the clock in the presenting top bar */
    const seen = el => { const r = el.getBoundingClientRect(); return r.bottom > 6 && r.top < innerHeight - 6; };   /* 3402c: the header scrolled out of sight → the countdown stays on screen, bottom right */
    const stk = clk && !seen(clk.parentElement) && [...(document.fullscreenElement || document).querySelectorAll('.bar')].find(e => getComputedStyle(e).position === 'sticky' && seen(e));   /* the Wrong · Correction bar stays at the top while scrolling: the countdown rides at its right end */
    if(stk){ if(box.parentElement !== stk) stk.appendChild(box); box.classList.remove('fl', 'fb'); box.classList.add('sb'); }
    else if(clk && !seen(clk.parentElement)){ const H = document.fullscreenElement || document.body; if(box.parentElement !== H) H.appendChild(box); box.classList.remove('sb'); box.classList.add('fl', 'fb'); }
    else if(clk){ if(box.nextElementSibling !== clk) clk.insertAdjacentElement('beforebegin', box); box.classList.remove('fl', 'fb', 'sb'); }
    else if(bk){ if(box.parentElement !== bk) bk.prepend(box); box.classList.remove('fl', 'fb'); }
    else { const H = document.fullscreenElement || document.body; if(box.parentElement !== H) H.appendChild(box); box.classList.remove('fb'); box.classList.add('fl'); }   /* in full screen only the full-screen box shows */
    document.body.classList.add('tmr3402-on');
    const n = left(s), up = n === 0, m = Math.floor(n / 60), sc = n % 60, tx = m + ':' + String(sc).padStart(2, '0');
    const tm = box.querySelector('.tm'), lb = box.querySelector('.lb'), ps = box.querySelector('.ps');
    if(tm.textContent !== tx) tm.textContent = tx;
    const L = up ? 'Time’s up<br>时间到' : s.pause != null ? 'Paused<br>已暂停' : 'Writing time<br>写作时间'; if(lb.innerHTML !== L) lb.innerHTML = L;
    ps.style.display = up ? 'none' : ''; const pt = s.pause != null ? 'Resume' : 'Pause'; if(ps.textContent !== pt) ps.textContent = pt;
    box.classList.toggle('warn', !up && n <= 30); box.classList.toggle('up', up);
    if(up && !done){ done = true; let k = ''; try{ k = localStorage.getItem(K + '.ch') || ''; }catch(e){} if(s.end > Date.now() - 5000 && k !== String(s.end)){ try{ localStorage.setItem(K + '.ch', String(s.end)); }catch(e){} chime(); } } else if(!up) done = false; }
  document.addEventListener('keydown', e => { if(e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; const tg = e.target; if(tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable)) return;
    if(e.key === 'm' || e.key === 'M'){ if(!document.querySelector('button.tmr3402b')) return; e.preventDefault(); open(); } else if(e.key === 'Escape' && pop) shut(); }, true);
  document.addEventListener('click', e => { if(pop && !pop.contains(e.target)) shut(); });
  window.addEventListener('storage', e => { if(e.key === K) paint(); });
  document.addEventListener('fullscreenchange', () => { shut(); if(get()) paint(); });
  function start(){ css(); place(); paint(); const mo = new MutationObserver(M => { if(mo.busy) return; if(M.some(m => m.target && m.target.closest && m.target.closest('#tools, .ink-t, .pic .rail'))){ mo.busy = true; try{ place(); if(get()) paint(); } finally { mo.takeRecords(); mo.busy = false; } return; } clearTimeout(mo.t); mo.t = setTimeout(() => { place(); if(get()) paint(); }, 80); });   /* 3423: mended at once inside a bar (no jump) */ mo.observe(document.body, { childList: true, subtree: true });
    setInterval(() => { if(get() || box) paint(); }, 250); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
