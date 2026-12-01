/* 3274 (Misty 1 Dec 17:11): Spotlight, like VooV's, on every tool bar (Books, Games, After-Class Quiz, Speaking Activities, homework checking, writing corrections).
   A glowing pointer with a short fading trail follows the mouse so the student can see where the teacher points. Nothing is drawn or saved,
   and clicks pass straight through (the book, game or quiz works as usual). Look (3275): a see-through gold ring edged in teal with a soft glow outside it — the letter or word being pointed at stays readable inside;
   it shows on white pages, pictures and coloured cards alike (VooV's red is easy to mistake for a correction mark).
   Turn on: the Spotlight button on the tool bar, or L. Turn off: the button again, L, Esc, or choosing any drawing tool. */
(function(){
  if(window.CoeSpot) return;
  const GOLD = '255,179,0', TEAL = '0,112,122', LIFE = 420;   /* trail length in ms */
  let on = false, cv = null, x = null, raf = 0, P = [], last = 0;
  const IC = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14.5 9.5-9 9"/><path d="m15.5 4.5 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/><path d="M20 13v1.5M20.75 13.75h-1.5"/><path d="M8 4v1.5M8.75 4.75h-1.5"/></svg>';
  function css(){ if(document.getElementById('spot3274css')) return; const s = document.createElement('style'); s.id = 'spot3274css';
    s.textContent = '.spot3274-c{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483646}'
      + 'button.spot3274.on{background:#FFF3CF!important;color:#8A5A00!important;box-shadow:inset 0 0 0 1.5px #FFB300}'
      + 'body.spot3274-on, body.spot3274-on *{cursor:none!important}'
      + '.spot3274-l{display:block;font-size:10px;line-height:1;margin-top:2px;font-weight:600}';
    document.head.appendChild(s); }
  function size(){ if(!cv) return; const d = Math.min(window.devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); }
  function frame(){ raf = 0; if(!cv || !x) return; const now = performance.now();
    P = P.filter(p => now - p.t < LIFE); x.clearRect(0, 0, innerWidth, innerHeight);
    if(P.length > 1){ x.lineCap = 'round'; x.lineJoin = 'round';
      for(let i = 1; i < P.length; i++){ const a = 1 - (now - P[i].t) / LIFE;
        x.strokeStyle = 'rgba(' + TEAL + ',' + (a * 0.35).toFixed(3) + ')'; x.lineWidth = 4 + 6 * a; x.beginPath(); x.moveTo(P[i - 1].x, P[i - 1].y); x.lineTo(P[i].x, P[i].y); x.stroke();
        x.strokeStyle = 'rgba(' + GOLD + ',' + (a * 0.7).toFixed(3) + ')'; x.lineWidth = 2 + 4 * a; x.beginPath(); x.moveTo(P[i - 1].x, P[i - 1].y); x.lineTo(P[i].x, P[i].y); x.stroke(); } }
    const h = P[P.length - 1] || last;
    if(h && h.x != null){ const R = 20;   /* 3275: a see-through ring — the letter under the pointer stays readable inside it */
      const g = x.createRadialGradient(h.x, h.y, R, h.x, h.y, R + 22);   /* glow only outside the ring */
      g.addColorStop(0, 'rgba(' + GOLD + ',.5)'); g.addColorStop(1, 'rgba(' + GOLD + ',0)'); x.fillStyle = g; x.beginPath(); x.arc(h.x, h.y, R + 22, 0, Math.PI * 2); x.arc(h.x, h.y, R, 0, Math.PI * 2, true); x.fill('evenodd');
      x.fillStyle = 'rgba(255,214,90,.16)'; x.beginPath(); x.arc(h.x, h.y, R, 0, Math.PI * 2); x.fill();   /* the faintest warm tint inside: like a highlighter, text stays clear */
      x.lineWidth = 6; x.strokeStyle = 'rgba(' + GOLD + ',1)'; x.beginPath(); x.arc(h.x, h.y, R, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 1.5; x.strokeStyle = 'rgba(' + TEAL + ',1)'; x.beginPath(); x.arc(h.x, h.y, R + 3.5, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(h.x, h.y, R - 3.5, 0, Math.PI * 2); x.stroke(); }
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
  const mo = new MutationObserver(() => { clearTimeout(mo.t); mo.t = setTimeout(place, 60); });
  function start(){ place(); mo.observe(document.body, { childList: true, subtree: true }); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.CoeSpot = { on: () => set(true), off: () => set(false), toggle: () => set(!on), isOn: () => on };
})();
