/* 2719 (Misty 22 Nov 19:03): "Copy screen" · a picture of what is on the screen (cards, words, colours, lines) with the teacher's
   drawings on top, under the CupOfEnglish header. Each word is drawn where it sits on the screen (no outside program, no upload).
   coeSnap.shot(parts, ink, opt) → canvas · parts: elements stacked one under the other · ink: the drawing canvas (or null)
   coeSnap.withHead(canvas, { logo, title, meta, label }) → canvas with the header · coeSnap.copy(canvasOrPromise, button) */
const SAFE2740 = new Map(), SVG2743 = new WeakMap();   /* 2740: which photos can go into a picture */
(function(){
  /* 3347: Story Time copies keep the clean-cartoon outline (the same dark line drawn round each picture on screen) */
  let G3347 = null; const OL3347 = n => { try{ const h = n.closest && n.closest('.scn.ct .si, .scn.ct .sp:not(.nol)'); if(!h || !G3347) return ''; const f = getComputedStyle(h).filter; if(!f || f === 'none') return ''; const k = G3347.getTransform().a || 1; return f.replace(/(-?[\d.]+)px/g, (m, v) => (v * k).toFixed(2) + 'px'); }catch(e){ return ''; } };
  if(window.coeSnap) return;
  const tr = s => !s || s === 'transparent' || /rgba\(.*,\s*0\)$/.test(s);
  /* 3484: a picture to share is English only · the page's Chinese is taken out for the moment of the picture (ui/copypic.js CoeEnPic.dom) */
  /* 3567 (Misty 11 Dec 19:13, Talk of the Day: the teacher's boxes landed a line lower than the words she boxed): when the screen has drawings,
     the Chinese taken out keeps its place (hidden, not removed), so nothing under it moves and every drawing stays on what it marked. */
  function inked(ink){ try{ if(!ink || !ink.width || !ink.height || ink.classList.contains('hid')) return false; const w = 160, h = Math.max(1, Math.round(160 * ink.height / ink.width)), c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(ink, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data; for(let i = 3; i < d.length; i += 4) if(d[i]) return true; }catch(e){ return true; } return false; }
  function shot(parts, ink, opt){ const back = window.CoeEnPic && CoeEnPic.dom ? CoeEnPic.dom((parts || []).filter(Boolean), { keep: inked(ink) }) : null; try{ return shot0(parts, ink, opt); } finally { if(back) back(); } }
  function shot0(parts, ink, opt){ opt = opt || {}; parts = parts.filter(Boolean);
    const box = parts.map(n => n.getBoundingClientRect()), L = Math.min(...box.map(r => r.left)), Rr = Math.max(...box.map(r => r.right)), GAP = opt.gap == null ? 18 : opt.gap;
    const pad = opt.pad == null ? 28 : opt.pad, z = 2, tot = box.reduce((a, r) => a + r.height, 0) + GAP * (box.length - 1), cv = document.createElement('canvas');
    cv.width = Math.round((Rr - L + 2 * pad) * z); cv.height = Math.round((tot + 2 * pad) * z);
    const g = cv.getContext('2d'); G3347 = g; g.scale(z, z); g.fillStyle = opt.bg || '#fff'; g.fillRect(0, 0, cv.width, cv.height);
    const rr = (x, y, w, h, r) => { g.beginPath(); if(g.roundRect && r) g.roundRect(x, y, w, h, Math.min(r, h / 2, w / 2)); else g.rect(x, y, w, h); };
    const deco = (n, root) => { const o = []; for(let e = n; e && e !== root.parentNode; e = e.parentNode){ if(e.nodeType !== 1) continue; const cs = getComputedStyle(e), l = cs.textDecorationLine || '';
        if(/line-through/.test(l)) o.push(['s', cs.textDecorationColor || cs.color]); if(/underline/.test(l)) o.push(['u', cs.textDecorationColor || cs.color]); } return o; };
    const skip0 = opt.skip || (() => false), skip = n => (n.hasAttribute && n.hasAttribute('data-nocopy')) || skip0(n), bare = opt.bare || [];   /* bare: boxes drawn without their own background and border (the writing box) */
    /* 3024: parts of a screen can be enlarged with CSS zoom (Speaking class view) - sizes from getComputedStyle are unzoomed, positions are zoomed */
    const ZM = new WeakMap(), zOf = el => { if(!el || el.nodeType !== 1) return 1; if(ZM.has(el)) return ZM.get(el); const z = (parseFloat(getComputedStyle(el).zoom) || 1) * (el.parentElement ? zOf(el.parentElement) : 1); ZM.set(el, z); return z; };
    const fz = (cs, el) => { const z = zOf(el); return cs.fontStyle + ' ' + cs.fontWeight + ' ' + (parseFloat(cs.fontSize) * z) + 'px ' + cs.fontFamily; };
    const paint = root => { const walk = n => {
        if(n.nodeType === 1){ if(skip(n) || (n.classList && (n.classList.contains('ink-c') || n.classList.contains('ink-in') || n.classList.contains('ink-grip')))) return;
          const cs = getComputedStyle(n); if(cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return; const r = n.getBoundingClientRect(); if(!r.width && !r.height && !n.childNodes.length) return;
          const zz = zOf(n), rad = (parseFloat(cs.borderTopLeftRadius) || 0) * zz;
          if(n.tagName === 'BR'){ if(JT.length) JT[JT.length - 1].br = true; return; }
          if(bare.indexOf(n) < 0 && !tr(cs.backgroundColor)){ g.fillStyle = cs.backgroundColor; rr(r.left, r.top, r.width, r.height, rad); g.fill(); }
          const bw = ['Top', 'Right', 'Bottom', 'Left'].map(k => (parseFloat(cs['border' + k + 'Width']) || 0) * zz), bc = ['Top', 'Right', 'Bottom', 'Left'].map(k => cs['border' + k + 'Color']);
          if(bare.indexOf(n) > -1){} else if(bw.every(x => x > 0 && x < 3 * zz) && bc.every(c => c === bc[0]) && !tr(bc[0]) && cs.borderTopStyle !== 'none'){ g.strokeStyle = bc[0]; g.lineWidth = bw[0]; rr(r.left + bw[0] / 2, r.top + bw[0] / 2, r.width - bw[0], r.height - bw[0], rad); g.stroke(); }
          else { [[0, () => [r.left, r.top, r.width, bw[0]]], [1, () => [r.right - bw[1], r.top, bw[1], r.height]], [2, () => [r.left, r.bottom - bw[2], r.width, bw[2]]], [3, () => [r.left, r.top, bw[3], r.height]]].forEach(([i, f]) => {
              if(bw[i] > 0 && !tr(bc[i]) && cs['border' + ['Top', 'Right', 'Bottom', 'Left'][i] + 'Style'] !== 'none'){ g.fillStyle = bc[i]; const q = f(); g.fillRect(q[0], q[1], q[2], q[3]); } }); }
          /* 2740 (Misty 23 Nov 10:46): a photo the browser will not let into a picture (no CORS) made the whole copy fail without a word.
             Such a photo is now left out (a soft grey box in its place) and the rest of the screen is copied. */
          if(n.tagName === 'IMG' && n.complete && n.naturalWidth){ let ok = SAFE2740.get(n.currentSrc || n.src);
            if(ok === undefined){ try{ const pc = document.createElement('canvas'); pc.width = pc.height = 1; const pg = pc.getContext('2d'); pg.drawImage(n, 0, 0, 1, 1); pg.getImageData(0, 0, 1, 1); ok = true; }catch(e){ ok = false; } SAFE2740.set(n.currentSrc || n.src, ok); }
            if(ok){ try{ /* 3323: photos keep their crop (object-fit) and round corners, as on screen */ const of = cs.objectFit, iw = n.naturalWidth || r.width, ih = n.naturalHeight || r.height; g.save(); const ol = OL3347(n); if(ol){ g.filter = ol; } else { rr(r.left, r.top, r.width, r.height, rad); g.clip(); }
              if((of === 'cover' || of === 'contain') && iw && ih){ const k = (of === 'cover' ? Math.max : Math.min)(r.width / iw, r.height / ih), dw = iw * k, dh = ih * k; g.drawImage(n, r.left + (r.width - dw) / 2, r.top + (r.height - dh) / 2, dw, dh); } else g.drawImage(n, r.left, r.top, r.width, r.height); g.restore(); }catch(e){ try{ g.restore(); }catch(x){} } } else { g.fillStyle = '#EEF0F4'; rr(r.left, r.top, r.width, r.height, rad); g.fill(); } return; }
          if(n.tagName === 'CANVAS' && !n.classList.contains('ink-c')){ try{ g.drawImage(n, r.left, r.top, r.width, r.height); }catch(e){} return; }
          if(n.tagName === 'SVG' || n.tagName === 'svg'){ const im = SVG2743.get(n); if(im) try{ const ol = OL3347(n); if(ol){ g.save(); g.filter = ol; } g.drawImage(im, r.left, r.top, r.width, r.height); if(ol) g.restore(); }catch(e){ try{ g.restore(); }catch(x){} } return; }   /* 2743: icons are copied too */
          if((n.tagName === 'INPUT' || n.tagName === 'TEXTAREA') && n.value){ g.font = fz(cs, n); g.fillStyle = cs.color; g.textBaseline = 'top'; g.fillText(n.value, r.left + (parseFloat(cs.paddingLeft) || 0) * zz, r.top + (parseFloat(cs.paddingTop) || 0) * zz); return; }
          /* 3514: anything marked data-nocopy (class clock, stars, wrap-up note) is never in a copied picture */
          /* 3511 (Misty 11:19, The Boy Who Cried Wolf: the green hill spilled out of its picture): a box that hides what overflows it (overflow hidden) clips its drawing in the copy too */
          if(/hidden|clip/.test(cs.overflowX + ' ' + cs.overflowY)){ g.save(); rr(r.left, r.top, r.width, r.height, rad); g.clip(); try{ n.childNodes.forEach(walk); } finally { g.restore(); } return; }
          n.childNodes.forEach(walk); return; }
        if(n.nodeType !== 3 || !n.nodeValue.replace(/[\s​]/g, '')){ if(n.nodeType === 3 && JT.length && /\s/.test(n.nodeValue)){ JT[JT.length - 1].gap = true; if(/\n/.test(n.nodeValue)) JT[JT.length - 1].br = true; } return; }
        const el = n.parentNode, cs = getComputedStyle(el), zt = zOf(el), fs = parseFloat(cs.fontSize) * zt;
        { let bk = el; while(bk && bk !== root.parentNode && /^inline/.test(getComputedStyle(bk).display)) bk = bk.parentNode; if(bk && getComputedStyle(bk).textAlign === 'justify'){ just(n, el, bk); return; } }
        g.font = fz(cs, el); g.fillStyle = cs.color; g.textBaseline = 'alphabetic'; const D = deco(el, root);
        const tt = cs.textTransform, m = g.measureText('Hg'), asc = m.fontBoundingBoxAscent || fs * 0.8, re = /[^\s​]+/g, rg = document.createRange(); let k;
        while((k = re.exec(n.nodeValue))){ rg.setStart(n, k.index); rg.setEnd(n, k.index + k[0].length); const RR = rg.getClientRects(), q = RR[0]; if(!q) continue; const by = q.top + asc;
          /* 2743 (23 Nov): a run with no spaces that wraps over several lines (Chinese) was drawn on one line, past the card's edge.
             Such a run is now drawn character by character, each where the browser shows it. */
          if(RR.length > 1){ let i = 0; for(const ch of k[0]){ rg.setStart(n, k.index + i); rg.setEnd(n, k.index + i + ch.length); const c1 = rg.getClientRects()[0]; if(c1) g.fillText(tt === 'uppercase' ? ch.toUpperCase() : ch, c1.left, c1.top + asc); i += ch.length; } continue; }
          let t = k[0]; if(tt === 'uppercase') t = t.toUpperCase(); else if(tt === 'lowercase') t = t.toLowerCase(); else if(tt === 'capitalize') t = t.replace(/^(\P{L}*)(\p{Ll})/u, (m, a1, c) => a1 + c.toUpperCase());   /* 3021: Title Case labels look the same on the copy as on the screen */
          const ls = (parseFloat(cs.letterSpacing) || 0) * zt; if(ls && g.letterSpacing !== undefined) g.letterSpacing = ls + 'px';
          g.fillText(t, q.left, by); if(ls && g.letterSpacing !== undefined) g.letterSpacing = '0px';
        }
        /* 2743: underline / line-through drawn once per screen line of the whole text (no gaps between words) */
        if(D.length){ const t0 = n.nodeValue.search(/\S/), t1 = n.nodeValue.replace(/\s+$/, '').length; if(t0 > -1 && t1 > t0){ rg.setStart(n, t0); rg.setEnd(n, t1);
          for(const r1 of rg.getClientRects()){ if(r1.width < 1) continue; const b1 = r1.top + asc; D.forEach(([ty, col]) => { g.fillStyle = col; g.fillRect(r1.left, ty === 's' ? b1 - fs * 0.3 : b1 + 3, r1.width, Math.max(1.5, fs / 12)); }); } g.fillStyle = cs.color; } } };
      JT = []; walk(root); lay(JT, root); };
    /* 3405 (Misty 7 Dec 09:52, Lucas's writing copy: lines after the first were indented and ran off the picture): on justified paragraphs some
       Chrome versions report the place of each word wrongly. Words in a justified paragraph are now only noted with their screen line, and each
       line is laid out here between the paragraph's left and right edges, justified like the screen (a paragraph's last line starts at the left).
       Chinese is taken character by character. Used by every screen copy (Writing feedback, Speaking, Story time). */
    function just(n, el, bk){ const v = n.nodeValue, re = /[\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]|[^\s\u200B\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]+|\s+/g, rg = document.createRange(); let k;
      while((k = re.exec(v))){ const t = k[0], pv = JT[JT.length - 1];
        if(/^\s+$/.test(t)){ if(pv){ pv.gap = true; if(/\n/.test(t)) pv.br = true; } continue; }
        const w = t.replace(/\u200B/g, ''); if(!w) continue; rg.setStart(n, k.index); rg.setEnd(n, k.index + t.length); const q = rg.getClientRects()[0]; if(!q) continue;
        if(pv && pv.bk !== bk) pv.br = true; JT.push({ t: w, el, bk, q, sp: !!(pv && pv.gap && !pv.br && pv.bk === bk), gap: false, br: false }); } }
    function lay(T, root){ const lines = []; T.forEach(w => { const L0 = lines[lines.length - 1], fs = parseFloat(getComputedStyle(w.el).fontSize) * zOf(w.el) || 16;
        if(L0 && L0.bk === w.bk && Math.abs(L0.top - w.q.top) < fs * 0.5 && !L0.w[L0.w.length - 1].br) L0.w.push(w); else lines.push({ bk: w.bk, top: w.q.top, w: [w] }); });
      lines.forEach((ln, li) => { const bs = getComputedStyle(ln.bk), zb = zOf(ln.bk), br = ln.bk.getBoundingClientRect(), X0 = br.left + ((parseFloat(bs.borderLeftWidth) || 0) + (parseFloat(bs.paddingLeft) || 0)) * zb, X1 = br.right - ((parseFloat(bs.borderRightWidth) || 0) + (parseFloat(bs.paddingRight) || 0)) * zb;
        const W = ln.w.map(w => { const cs = getComputedStyle(w.el); g.font = fz(cs, w.el); return { w: g.measureText(w.t).width, sp: w.sp ? g.measureText(' ').width : 0, cs }; });
        const nat = W.reduce((a, x) => a + x.w + x.sp, 0), gaps = ln.w.filter((w, i) => i && w.sp).length, end = ln.w[ln.w.length - 1].br || li === lines.length - 1 || lines[li + 1].bk !== ln.bk;
        let x = X0, extra = 0; if(!end && gaps) extra = Math.max((X1 - X0 - nat) / gaps, -0.6 * ((W.find(z => z.sp) || { sp: 4 }).sp));
        ln.w.forEach((w, i) => { const m = W[i], cs = m.cs, fs = parseFloat(cs.fontSize) * zOf(w.el); if(i && w.sp) x += m.sp + extra;
          g.font = fz(cs, w.el); g.fillStyle = cs.color; g.textBaseline = 'alphabetic'; const asc = g.measureText('Hg').fontBoundingBoxAscent || fs * 0.8, by = w.q.top + asc; g.fillText(w.t, x, by);
          const D = deco(w.el, root), nx = ln.w[i + 1], gw = nx && nx.sp && nx.el === w.el ? W[i + 1].sp + extra : 0;
          D.forEach(([t, col]) => { g.fillStyle = col; g.fillRect(x, t === 's' ? by - fs * 0.3 : by + 4, m.w + gw, Math.max(1.5, fs / 12)); });
          x += m.w; }); }); }
    let JT = [];
    let yy = pad;
    parts.forEach((part, i) => { const r = box[i]; g.save(); g.translate(pad - L, yy - r.top); g.beginPath(); g.rect(L - 2, r.top - 2, Rr - L + 4, r.height + 4); g.clip(); paint(part);
      if(ink && ink.width && !ink.classList.contains('hid')){ const q = ink.getBoundingClientRect(), d = ink.width / q.width, x0 = Math.max(L, q.left), y0 = Math.max(r.top, q.top), x1 = Math.min(Rr, q.right), y1 = Math.min(r.bottom, q.bottom);
        if(x1 > x0 && y1 > y0) try{ g.drawImage(ink, (x0 - q.left) * d, (y0 - q.top) * d, (x1 - x0) * d, (y1 - y0) * d, x0, y0, x1 - x0, y1 - y0); }catch(e){} }
      g.restore(); yy += r.height + GAP; });
    return cv; }
  function trim(cv, keep){ const g = cv.getContext('2d'), w = cv.width, d = g.getImageData(0, 0, w, cv.height).data; let last = 0;
    for(let y = cv.height - 1; y >= 0 && !last; y--){ const o = y * w * 4; for(let x = 0; x < w; x += 2){ const k = o + x * 4; if(d[k] < 235 || d[k + 1] < 235 || d[k + 2] < 235){ last = y; break; } } }
    const h = Math.min(cv.height, last + (keep || 56)); if(h >= cv.height - 4) return cv; const o = document.createElement('canvas'); o.width = w; o.height = h; const og = o.getContext('2d'); og.fillStyle = '#fff'; og.fillRect(0, 0, w, h); og.drawImage(cv, 0, 0); return o; }
  function withHead(cv, o){ try{ if(!window.coeHdr) return cv; /* 2721: the picture keeps the screen's full sharpness (no shrinking) */ const M = Math.round(Math.max(50, cv.width * 0.04)), W = Math.max(1240, cv.width + 2 * M), lab = String((o && o.label) || '').trim(), un = undefined, band = coeHdr.height(W, !!lab, un), sc = (W - 2 * M) / cv.width, ch = Math.round(cv.height * sc);
      const out = document.createElement('canvas'); out.width = W; out.height = band + Math.round((o && o.wide ? 30 : 50) * W / 1240) + ch; const g = out.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, out.height);
      coeHdr.draw(g, W, { logo: o && o.logo, title: o && o.title, meta: (o && o.meta) || [], label: lab, unit: un });   /* 2751: a wide screen copy (o.wide) gets a letterhead sized like the screen, not like a phone picture */
      g.imageSmoothingQuality = 'high'; g.drawImage(cv, M, band + Math.round(20 * W / 1240), W - 2 * M, ch); return out; }catch(e){ return cv; } }
  async function copy(pic, btn, name){ const was = btn ? btn.textContent : ''; if(btn){ btn.disabled = true; btn.textContent = 'Copying…'; }
    /* 3413: the one copy step lives in ui/copypic.js (CoeCopy); this keeps the button words */
    if(window.CoeCopy){ const r = await CoeCopy.pic(pic, { name: name || 'screen' }); if(btn){ btn.textContent = r === 'copied' ? 'Copied ✓ · paste in WeChat' : r === 'saved' ? 'Saved as a file' : 'Could not copy'; setTimeout(() => { btn.textContent = was; btn.disabled = false; }, 2200); } return; }
    const bp = Promise.resolve(pic).then(c => new Promise(z => c.toBlob(z, 'image/png')));
    try{ await Promise.race([navigator.clipboard.write([new ClipboardItem({ 'image/png': bp })]), new Promise((z, no) => setTimeout(() => no(new Error('slow')), 8000))]); if(btn) btn.textContent = 'Copied ✓ · paste in WeChat'; }
    catch(e){ try{ const bl = await bp, a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = (name || 'screen') + '.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); if(btn) btn.textContent = 'Saved as a file'; }catch(x){ if(btn) btn.textContent = 'Could not copy'; } }
    if(btn) setTimeout(() => { btn.textContent = was; btn.disabled = false; }, 2200); }
  function logo(src){ return new Promise(z => { const im = new Image(); im.onload = () => z(im); im.onerror = () => z(null); im.src = src; }); }
  /* 2743: before a copy, each icon (SVG) on the screen is turned into a picture, with its colour, so shot() can draw it */
  async function prep(parts){ const L = []; (parts || []).filter(Boolean).forEach(p => p.querySelectorAll('svg').forEach(v => L.push(v)));
    await Promise.all(L.map(v => new Promise(ok => { try{ const r = v.getBoundingClientRect(); if(!r.width || !r.height){ ok(); return; } const c = v.cloneNode(true), cs = getComputedStyle(v);
      c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', r.width); c.setAttribute('height', r.height); c.style.color = cs.color;
      const x = new XMLSerializer().serializeToString(c).replace(/currentColor/g, cs.color), im = new Image(); im.onload = () => { SVG2743.set(v, im); ok(); }; im.onerror = () => ok(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(x); }catch(e){ ok(); } })));
  }
  window.coeSnap = { shot, trim, withHead, copy, logo, prep };
})();
