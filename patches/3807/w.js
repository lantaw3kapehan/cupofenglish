/* 3807: the line under a window's title reads as words ("Leo, 17:00"). Done in the same moment the window is filled, before it is seen. */
(function(){ const b = document.getElementById('sheetBody'); if(!b || window.__3807) return; window.__3807 = 1;
  const word = v => { const long = v.length > 90, L = v.replace(/^\s*·\s*/, '').split(' · '); return L.map((x, i) => long && i ? x.charAt(0).toUpperCase() + x.slice(1) : x).join(long ? '. ' : ', '); };
  const run = () => { try{ if(!document.body.classList.contains('role-t')) return; b.querySelectorAll(':scope > .mute.small, :scope > .row:first-child .mute').forEach(e => { if(e.childElementCount) return; const v = e.textContent; if(v.indexOf('·') < 0) return; const w = word(v); e.textContent = w.charAt(0).toUpperCase() + w.slice(1); }); }catch(e){} };
  new MutationObserver(run).observe(b, { childList: true }); })();
