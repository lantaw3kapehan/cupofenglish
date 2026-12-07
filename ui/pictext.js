/* 3406 (Misty 7 Dec 10:09, "one engine so we don't keep coming back"): the ONE text engine for every picture the app draws for parents
   (homework picture, Writing feedback picture, and the others as they move over). Every picture used to carry its own copy of the
   line wrapping, so a fix in one picture (e.g. Chinese running off the edge) did not reach the others.
   CoePic.segs(text, base)  → pieces { t, k } · **bold**, *italic* · Chinese split by character (，。 stay with the character before)
   CoePic.wrap(g, pieces, maxW, fonts, lh) → lines [{ l: [{ t, k, x }], lh }] · justified like before (2680 / 2814) · a word or link longer
   than the line is broken over lines instead of running off the picture. */
(function(){
  if(window.CoePic) return;
  const CJK = /[㐀-鿿豈-﫿　-〿＀-￯]/;
  /* Chinese: one piece per character; closing punctuation stays with the character before, opening brackets with the one after */
  function cjk(w){ if(!CJK.test(w)) return [w];
    return w.match(/[（《“‘「『【]*[㐀-鿿豈-﫿][，。、；：！？）》”’」』】…—！-／：-＠]*|[^㐀-鿿豈-﫿（《“‘「『【]+?(?=[㐀-鿿豈-﫿（《“‘「『【]|$)/g) || [w]; }
  function segs(t, base){ const out = []; String(t).split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).forEach(x => { if(!x) return;
      const b = /^\*\*.+\*\*$/.test(x), it = !b && /^\*.+\*$/.test(x), tx = b ? x.slice(2, -2) : it ? x.slice(1, -1) : x;
      const k = base === 't' ? 't' : (b || base === 'b') ? (it ? 'bi' : 'b') : it ? 'i' : 'n';
      tx.split(/(\s+)/).forEach(w => { if(!w) return; if(/^\s+$/.test(w)) out.push({ t: w, k }); else cjk(w).forEach(c => out.push({ t: c, k })); }); });
    return out; }
  /* a piece wider than the line (a long link): cut into parts that fit, after / - . ? & = where it can */
  function cut(g, t, maxW){ const out = []; let s = t;
    while(s && g.measureText(s).width > maxW){ let n = s.length; while(n > 1 && g.measureText(s.slice(0, n)).width > maxW) n--;
      const soft = Math.max(s.lastIndexOf('/', n - 1), s.lastIndexOf('-', n - 1), s.lastIndexOf('.', n - 1), s.lastIndexOf('?', n - 1), s.lastIndexOf('&', n - 1), s.lastIndexOf('=', n - 1));
      if(soft > n * 0.5) n = soft + 1; out.push(s.slice(0, n)); s = s.slice(n); }
    if(s) out.push(s); return out; }
  /* words, spaces and line breaks of a text, Chinese by character (for pictures that build their own pieces) */
  function split(t){ const out = []; String(t).split(/(\n|\s+)/).forEach(w => { if(!w) return; if(/^\s+$/.test(w)) out.push(w); else cjk(w).forEach(c => out.push(c)); }); return out; }
  /* The one line breaker. toks: { t, k, …any } · { img } (a photo on its own line) · { t: '\n' } (paragraph break).
     Lines that end because they are full are justified: never more than opt.gapMax per space, nor opt.totMax in all, never a fill-in line (___).
     Returns lines (arrays of { …tok, x, w }) with .soft (ended because full) and .img. */
  function flow(g, toks, maxW, F, opt){ opt = opt || {}; const lines = [[]]; let x = 0;
    const brk = soft => { lines[lines.length - 1].soft = soft; lines.push([]); x = 0; };
    const put = (tk, t) => { g.font = F[tk.k]; const w = g.measureText(t).width, sp = /^\s+$/.test(t); if(x + w > maxW && x > 0 && !sp) brk(true); if(sp && x === 0) return;
      lines[lines.length - 1].push(Object.assign({}, tk, { t, x, w })); x += w; };
    toks.forEach(tk => { if(tk.img){ if(lines[lines.length - 1].length) brk(false); const w = Math.min(maxW, tk.img.naturalWidth), h = Math.round(tk.img.naturalHeight * w / tk.img.naturalWidth); lines[lines.length - 1].img = { el: tk.img, w, h }; brk(false); return; }
      if(tk.t === '\n'){ brk(false); return; } g.font = F[tk.k];
      if(!/^\s+$/.test(tk.t) && g.measureText(tk.t).width > maxW) cut(g, tk.t, maxW).forEach(c => put(tk, c)); else put(tk, tk.t); });
    lines.forEach(L => { if(!L.soft || !L.length) return; while(L.length && /^\s+$/.test(L[L.length - 1].t)) L.pop(); const last = L[L.length - 1]; if(!last) return;
      const extra = maxW - (last.x + last.w), gaps = L.filter(p => /^\s+$/.test(p.t)).length; if(!gaps || extra <= 0) return;
      if((opt.gapMax != null && extra / gaps > opt.gapMax) || (opt.totMax != null && extra > opt.totMax) || L.some(p => /_{3,}/.test(p.t))) return;
      let add = 0; L.forEach(p => { p.x += add; if(/^\s+$/.test(p.t)) add += extra / gaps; }); });
    return lines; }
  /* a paragraph of pieces (from segs) → lines for a picture card (2680 / 2814: a space never stretched by more than 14 px) */
  function wrap(g, S, maxW, F, lh){ const L = flow(g, S, maxW, F, { gapMax: 14 }); if(L.length > 1 && !L[L.length - 1].length) L.pop(); return L.map(l => ({ l, lh })); }
  /* The simple form for pictures that draw plain lines: text (with \n for new paragraphs) → the lines that fit maxW in the font g has now.
     opt.flat: line breaks count as spaces · opt.blank: false leaves blank paragraphs out.
     English breaks between words (never inside a word unless it is longer than the line), Chinese between characters, a blank paragraph stays a blank line. */
  function lines(g, text, maxW, font, opt){ opt = opt || {}; if(font) g.font = font; const out = []; let T = String(text == null ? '' : text); if(opt.flat) T = T.replace(/\s*\n\s*/g, ' ');   /* flat: line breaks count as spaces */
    T.split('\n').forEach(par => { const L = flow(g, split(par).map(t => ({ t, k: 0 })), maxW, [g.font]);
      const got = L.map(l => l.map(p => p.t).join('').replace(/\s+$/, '')).filter((x, i, A) => x || A.length === 1); if(got.length) out.push(...got); else if(opt.blank !== false) out.push(''); });   /* blank: false · a blank paragraph is left out */
    return out; }
  /* 3413 (Misty 12:40 "one fit-to-box routine"): the ONE way a picture makes a line fit its box.
     fit(g, text, maxW, font, from, min, step) → sets g.font to the biggest size (from → min) at which the text fits; step < 1 shrinks by that factor. Returns the size.
     clip(g, text, maxW, end = '…') → the text shortened so that it, with the "…", fits maxW. */
  function fit(g, t, maxW, font, from, min, step){ let s = from; g.font = font(s); const st = step || 1; while(s > min && g.measureText(String(t)).width > maxW){ s = st < 1 ? s * st : s - st; if(s < min) s = min; g.font = font(s); } return s; }
  function clip(g, t, maxW, end){ const e = end == null ? '…' : end; let k = String(t == null ? '' : t); if(g.measureText(k).width <= maxW) return k; while(k.length > 1 && g.measureText(k.trimEnd() + e).width > maxW) k = k.slice(0, -1); return k.trimEnd() + e; }
  window.CoePic = { segs, split, flow, wrap, lines, cjk, cut, fit, clip };
})();
