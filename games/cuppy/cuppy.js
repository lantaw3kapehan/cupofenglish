/* 3324 · Cuppy everywhere (Misty 4 Dec: "Cuppy can be present in all … when thinking, or others … our trade and branding").
   One shared helper so Cuppy looks and behaves the same in every page:
   CoeCuppy.src(face)            → picture path (faces: happy, cheer, think, again, talk, hello, bye, levelup, winter, newyear)
   CoeCuppy.toast(face, big, sm) → the pop-up at the top (same as Class Games)
   CoeCuppy.sign(canvas)         → a copied picture with Cuppy's sign-off line at the bottom (parent pictures)
   Teachers can switch Cuppy off: localStorage 'coe.cuppy' = '0' (the same switch as Class Games). */
(function(){
  if(window.CoeCuppy) return;
  const me = document.currentScript && document.currentScript.src, base = me ? me.replace(/cuppy\.js.*$/, '') : '/games/cuppy/';
  /* 3377 (Misty 5 Dec): seasonal Cuppy. The everyday "happy" face becomes Winter from 1 to 25 December and New Year from 26 December to 3 January
     and around Chinese New Year (from a week before New Year's Day to the Lantern Festival; 2027-2032 below). Dates are Manila time. */
  const CNY = { 2027: ['01-30', '02-20'], 2028: ['01-19', '02-09'], 2029: ['02-06', '02-27'], 2030: ['01-27', '02-17'], 2031: ['01-16', '02-06'], 2032: ['02-04', '02-25'] };   /* 3383: the week before Chinese New Year's Day to the Lantern Festival (day 15), 2027-2032 */
  function season(){ const d = new Date(Date.now() + 8 * 3600e3).toISOString(), md = d.slice(5, 10), y = d.slice(0, 4), c = CNY[y];
    if(md >= '12-01' && md <= '12-25') return 'winter';
    if(md >= '12-26' || md <= '01-03') return 'newyear';
    if(c && md >= c[0] && md <= c[1]) return 'newyear';
    return ''; }
  const face = f => { f = f || 'happy'; return f === 'happy' ? (season() || 'happy') : f; };
  const src = f => base + 'sticker-' + face(f) + '.png';
  const on = () => { try{ return localStorage.getItem('coe.cuppy') !== '0'; }catch(e){ return true; } };
  const IM = {}; ['happy', 'cheer', 'think', 'again', 'talk', 'bye', 'levelup'].forEach(k => { const i = new Image(); i.src = src(k); IM[k] = i; });
  let box = null, tm = 0;
  function style(){ if(document.getElementById('cupS3324')) return; const s = document.createElement('style'); s.id = 'cupS3324';
    s.textContent = '#cupT3324{position:fixed;left:50%;top:10px;z-index:9000;display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #E4E2EC;border-radius:22px;padding:6px 18px 6px 8px;box-shadow:0 10px 28px rgba(47,39,82,.14);opacity:0;transform:translate(-50%,-8px) scale(.96);transition:opacity .18s,transform .18s;pointer-events:none;font-family:inherit}'
      + '#cupT3324.on{opacity:1;transform:translate(-50%,0) scale(1)}#cupT3324 img{width:58px;height:58px;filter:drop-shadow(0 3px 4px rgba(0,112,122,.2))}#cupT3324 b{display:block;font-size:19px;color:#2F2752}#cupT3324 span{display:block;font-size:13px;color:#6B6880}'
      + '#cupT3324.on img{animation:cupB3324 .5s ease-out}@keyframes cupB3324{0%{transform:scale(.6) rotate(-8deg)}60%{transform:scale(1.1) rotate(4deg)}100%{transform:none}}'
      + '.cupS{width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 3px 5px rgba(0,112,122,.22));flex:none}';
    document.head.appendChild(s); }
  function toast(face, big, small){ if(!on()) return; style(); if(!box){ box = document.createElement('div'); box.id = 'cupT3324'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    box.innerHTML = '<img src="' + src(face) + '" alt=""><div><b></b>' + (small ? '<span></span>' : '') + '</div>'; box.querySelector('b').textContent = big || ''; if(small) box.querySelector('span').textContent = small;
    box.classList.remove('on'); void box.offsetWidth; box.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => box.classList.remove('on'), 1700); }
  /* a small Cuppy picture element for pages (img.cupS) */
  function el(face, size){ style(); const i = document.createElement('img'); i.className = 'cupS'; i.alt = ''; i.src = src(face); if(size){ i.style.width = i.style.height = size + 'px'; } return i; }
  /* parent pictures: Cuppy's sign-off band at the bottom, right-aligned */
  function sign(cv, line, sticker){ try{ if(!on() || !cv || !cv.width) return cv; const im = (IM.bye && IM.bye.complete && IM.bye.naturalWidth) ? IM.bye : IM.cheer; if(!im.complete || !im.naturalWidth) return cv;   /* 3377: the See you! face for "See you next class!" */
      const W = cv.width, u = W / 1240, H = Math.round(120 * u), RH = typeof sticker === 'function' ? Math.round(128 * u) : 0, out = document.createElement('canvas'); out.width = W; out.height = cv.height + RH + H; const g = out.getContext('2d');   /* 3539: the star sticker gets its own row above the sign-off (it was squeezed beside it) */
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, out.height); g.drawImage(cv, 0, 0);
      const M = Math.round(Math.max(50, W * 0.04)), s = Math.round(92 * u), y0 = cv.height + RH + Math.round(8 * u);
      g.strokeStyle = '#ECEAF2'; g.lineWidth = Math.max(1, Math.round(2 * u)); g.beginPath(); g.moveTo(M, cv.height + 1); g.lineTo(W - M, cv.height + 1); g.stroke();
      const t1 = line || 'See you next class! · 下节课见！', t2 = 'Cuppy · 杯杯';
      g.font = '700 ' + Math.round(26 * u) + 'px "Fredoka", "Nunito", system-ui, sans-serif'; const w1 = g.measureText(t1).width;
      const xImg = W - M - s, xT = xImg - Math.round(16 * u);
      g.drawImage(im, xImg, y0 + Math.round((H - s) / 2) - Math.round(6 * u), s, s);
      g.textAlign = 'right'; g.fillStyle = '#00707A'; g.fillText(t1, xT, y0 + Math.round(H / 2) - Math.round(4 * u));
      g.font = '500 ' + Math.round(17 * u) + 'px system-ui, sans-serif'; g.fillStyle = '#8A879C'; g.fillText(t2, xT, y0 + Math.round(H / 2) + Math.round(22 * u)); g.textAlign = 'left';
      /* 3520 (Misty 12:53, option B): the stars given in class as Cuppy's gold sticker on the left of the sign-off, apart from the story */
      if(typeof sticker === 'function'){ try{ sticker(g, M, cv.height + Math.round(RH / 2) + Math.round(6 * u), W - 2 * M, u); }catch(e){} }   /* 3524: the page draws it (CoeStars.draw: stars, progress or a new sticker) */
      else if(sticker){ /* 3523: the stars are drawn as solid gold stars (the emoji came out pale on some computers) */
        let txt = String(sticker), k = 0, times = ''; const m = txt.match(/^((?:⭐)+)\s*/u), m2 = txt.match(/^⭐\s*×\s*(\d+)\s*/u);
        if(m2){ k = 1; times = '× ' + m2[1]; txt = txt.slice(m2[0].length); } else if(m){ k = [...m[1]].length; txt = txt.slice(m[0].length); }
        g.font = '600 ' + Math.round(26 * u) + 'px "COE Card Fredoka", "Fredoka One", "Fredoka", system-ui, sans-serif';
        const ph = Math.round(58 * u), ss = Math.round(30 * u), gap = Math.round(6 * u), tw0 = times ? g.measureText(times + ' ').width : 0, sw = k * ss + (k - 1) * gap + tw0 + (k ? Math.round(12 * u) : 0), tw = g.measureText(txt).width;
        const pw = Math.min(Math.round(22 * u) * 2 + sw + tw, xT - w1 - M - Math.round(30 * u)), py = y0 + Math.round((H - ph) / 2) - Math.round(4 * u);
        g.fillStyle = '#FFF7E0'; g.beginPath(); g.roundRect ? g.roundRect(M, py, pw, ph, ph / 2) : g.rect(M, py, pw, ph); g.fill();
        g.setLineDash([Math.round(9 * u), Math.round(6 * u)]); g.strokeStyle = '#E0A800'; g.lineWidth = Math.max(2, Math.round(3 * u)); g.stroke(); g.setLineDash([]);
        const P = new Path2D('M50 6l13 27 30 4-22 21 6 30-27-15-27 15 6-30-22-21 30-4z'); let x = M + Math.round(22 * u);
        for(let i = 0; i < k; i++){ g.save(); g.translate(x, py + (ph - ss) / 2); g.scale(ss / 100, ss / 100); g.fillStyle = '#FACC15'; g.strokeStyle = '#D99A00'; g.lineWidth = 7; g.lineJoin = 'round'; g.fill(P); g.stroke(P); g.restore(); x += ss + gap; }
        g.fillStyle = '#7A4E0E'; g.textBaseline = 'middle'; if(times){ g.fillText(times, x, py + ph / 2); x += tw0; } if(k) x += Math.round(12 * u) - gap;
        g.fillText(txt, x, py + ph / 2, M + pw - Math.round(22 * u) - x); g.textBaseline = 'alphabetic'; }
      return out; }catch(e){ return cv; } }
  window.CoeCuppy = { src, on, toast, el, sign, season, face };
})();
