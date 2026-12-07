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
