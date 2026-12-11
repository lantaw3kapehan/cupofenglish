/* 3413 (Misty 12:40, "the same Copy picture everywhere"): ONE way to copy a picture, on every screen.
   CoeCopy.pic(canvas | blob | promise of either, { name, write }) → 'copied' | 'saved' | 'failed'
     1. the picture goes to the clipboard straight away (a promise is passed on, so Safari keeps the tap);
     2. if copying is blocked or takes over 8 s, the picture is saved as a file (Downloads) instead;
     3. only if that also fails: 'failed'.
   CoeCopy.say(result, where) → the same words everywhere ("Picture copied · paste it in WeChat" …).
   Every page also gets a guard: a clipboard write that hangs is stopped after 8 s, so each screen's own "save as a file" step runs. */
(function(){
  if(window.CoeCopy) return;
  const LIMIT = 8000;
  const C = navigator.clipboard;
  if(C && C.write && !C.write.__copy3413){ const W = C.write.bind(C), G = function(items){ return Promise.race([W(items), new Promise((z, no) => setTimeout(() => no(new Error('slow')), LIMIT))]); }; G.__copy3413 = 1; try{ C.write = G; }catch(e){} }
  const toBlob = x => x instanceof Blob ? x : new Promise((z, no) => { try{ x.toBlob(b => b ? z(b) : no(new Error('empty')), 'image/png'); }catch(e){ no(e); } });
  async function pic(src, o){ o = o || {}; const bp = Promise.resolve(src).then(toBlob);
    try{ if(!window.ClipboardItem || !C || !C.write) throw new Error('nocopy');
      const item = new ClipboardItem({ 'image/png': bp }); await (o.write ? o.write(bp) : C.write([item])); return 'copied'; }
    catch(e){ try{ const bl = await bp, a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = (o.name || 'picture') + '.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return 'saved'; }catch(x){ return 'failed'; } } }
  function say(r, where){ return r === 'copied' ? 'Picture copied · paste it in ' + (where || 'WeChat') : r === 'saved' ? 'Copy is blocked here, so the picture was saved as a file (Downloads)' : 'Could not copy the picture. Please try again.'; }
  window.CoeCopy = { pic, say };
})();

/* 3482 (Misty 9 Dec 19:08: "only when opening full screen in class the student sees Chinese · when teachers copy and share, it is removed"):
   ONE rule for every picture made to share (Copy picture, Copy screen, certificates, games, quiz, homework, books, stories, Talk of the Day).
   For a few seconds after a Copy / Share tap, text drawn on a picture being made off screen loses its Chinese:
     "Talk of the Day / 今日话题" → "Talk of the Day" · "茶" → nothing · a Chinese line in the picture text engine (CoePic.lines) takes no room.
   The class screen itself (anything on screen) keeps its Chinese. Only on the teaching pages (talk, stories, reader, homework, games): the main app and the partner portal keep their Chinese. */
(function(){
  if(window.CoeEnPic) return;
  /* teaching pages only: the main app's pictures for parents (reports with the reviewed Chinese, cancellation proofs, pay slips) and the partner portal keep their Chinese */
  if(!/\/(talk|stories|reader|homework|games)\//.test(location.pathname)) { window.CoeEnPic = { on: () => false, en: t => t, now(){} }; return; }
  const ZH = /[　-〿㐀-鿿豈-﫿＀-￯]/, ZHG = /[　-〿㐀-鿿豈-﫿＀-￯]+/g;
  let AT = 0; const WIN = 15000;
  let HOLD = 0;   /* the letterhead keeps its Chinese (Misty 19:10: "Talk of the Day / 今日话题" tells parents what the picture is) */
  const on = cv => !HOLD && Date.now() - AT < WIN && !!cv && !cv.isConnected;
  const en = t => { let s = String(t); if(!ZH.test(s)) return s;
    s = s.replace(/\s*[·•]\s*(?:[A-Za-z’']+\s*)?[\u3400-\u9fff][^.,;:!?·•/]*?(?=\s*(?:[.,;:!?·•/]|$))/g, '');   /* a " · " part that is Chinese (with a name in front: "· Cuppy 分级绘本阅读") goes whole */
    return s.replace(/\s*\/\s*[^/:]*[㐀-鿿][^/:]*(?=:|$)/g, '').replace(ZHG, '').replace(/\(\s*\)|（\s*）/g, '').replace(/\s*[/·]\s*(?=$|:)/g, '').replace(/ {2,}/g, ' ').replace(/^\s+|\s+$/g, ''); };
  document.addEventListener('click', ev => { try{ const b = ev.target && ev.target.closest && ev.target.closest('button, a, [role=button]'); if(!b) return;
    const w = ((b.textContent || '') + ' ' + (b.title || '') + ' ' + (b.getAttribute('aria-label') || '')).trim();
    if(/\b(copy|share|save picture|download)\b|复制|分享/i.test(w)) AT = Date.now(); }catch(e){} }, true);
  /* 3527 (Misty 13:38): a Chinese line that leaves only a number or a name (“今天课堂上获得 3 颗星” → “3”, “太棒了，Yoyo！” → “Yoyo”) is not drawn at all */
  const LEFT = r => /^[\d\s.,!?·:;%+\-–()]*$/.test(r) || /^[A-Z][\w'’-]*[\s,.!?]*$/.test(r);
  const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if(P && !P.__en3482){ P.__en3482 = 1;
    ['fillText', 'strokeText'].forEach(k => { const f = P[k]; P[k] = function(t){ if(on(this.canvas) && ZH.test(String(t))){ const a = [].slice.call(arguments); a[0] = en(t); if(!a[0] || (ZH.test(String(t).trim().charAt(0)) && LEFT(a[0]))) return; return f.apply(this, a); } return f.apply(this, arguments); }; });
    const mt = P.measureText; P.measureText = function(t){ return on(this.canvas) && ZH.test(String(t)) ? mt.call(this, en(t)) : mt.apply(this, arguments); }; }
  const hdr = () => { const H = window.coeHdr; if(!H || H.__en3482) return; ['draw', 'drawStd'].forEach(k => { const f = H[k]; if(typeof f !== 'function') return; H[k] = function(){ HOLD++; try{ return f.apply(this, arguments); } finally { HOLD--; } }; }); H.__en3482 = 1; };
  const hook = () => { try{ hdr(); }catch(e){} const C = window.CoePic; if(!C || C.__en3482) return !!C; const L = C.lines;
    C.lines = function(g, text, maxW, font, opt){ if(g && on(g.canvas) && ZH.test(String(text == null ? '' : text))){ const t = String(text).split('\n').map(en).filter(x => x.trim()).join('\n'); if(!t.trim()) return []; return L.call(this, g, t, maxW, font, opt); } return L.apply(this, arguments); };
    C.__en3482 = 1; return true; };
  if(!hook()){ document.addEventListener('DOMContentLoaded', hook); setTimeout(hook, 0); setTimeout(hook, 1500); }
  /* 3484 (Misty 20:08, the Reading Course copy had gaps, stray "Pip" and "The story ·"): a picture made from the screen (coeSnap) first takes the Chinese
     out of the page itself for that moment, so the page closes up and nothing is left half: a line that is mostly Chinese is hidden whole,
     a mixed line keeps its English, and a " · " left in front of a removed Chinese part goes too. Put back straight after (the same moment, never painted). */
  const armed = () => !HOLD && Date.now() - AT < WIN;
  const cjkN = t => (String(t).match(/[\u3400-\u9fff]/g) || []).length, latN = t => (String(t).match(/[A-Za-z]/g) || []).length;
  function dom(parts, o){ if(!armed()) return () => {}; const undo = [], keep = !!(o && o.keep);   /* 3567: keep = the screen has drawings · hidden Chinese keeps its place */
    const hide = e => { if(e.__en3484) return; const st = e.getAttribute('style'); undo.push(() => { if(st == null) e.removeAttribute('style'); else e.setAttribute('style', st); e.__en3484 = 0; }); e.__en3484 = 1; if(keep) e.style.setProperty('visibility', 'hidden', 'important'); else e.style.setProperty('display', 'none', 'important'); };
    const enKeep = v => { const a = /^\s*/.exec(v)[0], b = /\s*$/.exec(v)[0], m = en(v); return m ? a + m + (/[.,;:!?]$/.test(m) ? b : b) : (a || b ? ' ' : ''); };
    const hold = e => { if(!keep || !e || e.__hd3567) return; const st = e.getAttribute('style'), h = e.getBoundingClientRect().height; undo.push(() => { if(st == null) e.removeAttribute('style'); else e.setAttribute('style', st); e.__hd3567 = 0; }); e.__hd3567 = 1; e.style.setProperty('min-height', h + 'px', 'important'); e.style.setProperty('box-sizing', 'border-box', 'important'); };   /* 3567: a line that gets shorter keeps its height */
    const setT = (n, v) => { const o = n.nodeValue; if(o === v) return; hold(n.parentElement); undo.push(() => { n.nodeValue = o; }); n.nodeValue = v; };
    try{ (parts || []).forEach(root => { if(!root) return;
      const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L = []; let n; while((n = tw.nextNode())) if(ZH.test(n.nodeValue)) L.push(n);
      L.forEach(t => { const p = t.parentElement; if(p && p.closest('[data-zh-keep]')) return;   /* 3498: a Chinese seal keeps its Chinese, like the letterhead */ if(!p || p === root) { setT(t, enKeep(t.nodeValue)); return; }
        const all = p.textContent || '', media = p.querySelector('img,canvas,svg,video,input,textarea');
        if(!media && (cjkN(all) >= latN(all) || /^\s*[A-Z][\w'’-]*[\s,.!?·]*$/.test(en(all)))) hide(p); else setT(t, enKeep(t.nodeValue)); });   /* 3510: a Chinese line whose only English is a name (泰迪洗澡了 with Teddy kept in English) goes whole, not as a stray "Teddy" */
      /* a separator left in front of (or after) something now gone: "The story · " · " · ." */
      const tw2 = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while((n = tw2.nextNode())){ const v = n.nodeValue; if(!/[·•]/.test(v)) continue;
        const nx = n.nextSibling, gone = !nx || (nx.nodeType === 1 && nx.__en3484) || (nx.nodeType === 3 && !nx.nodeValue.trim());
        let w = v; if(gone) w = w.replace(/\s*[·•]\s*$/, ' '); w = w.replace(/\s*[·•]\s*(?=[.,;:!?]|$)/g, '').replace(/\s*[·•]\s*[·•]\s*/g, ' · '); if(w !== v) setT(n, w); } });
    }catch(e){}
    return () => { for(let i = undo.length - 1; i >= 0; i--) try{ undo[i](); }catch(e){} (parts || []).forEach(r => { try{ r && r.querySelectorAll('[style=""]').forEach(e => e.removeAttribute('style')); }catch(e){} }); }; }
  window.CoeEnPic = { on, en, dom, armed, now: () => { AT = Date.now(); } };
})();
