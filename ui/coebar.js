/* 3354 · The CupOfEnglish class bar helpers, shared by every class tool (see coebar.css)
   COEBAR.icon(name)            the bar's icons: tr, lk, bd, bk, fs, fx, cp, scr, gm, qz
   COEBAR.wire(bar)             a mouse click never leaves focus on a bar button (Space/Enter can't re-press it; arrow keys keep working)
   COEBAR.menu(btn, items)      the Copy menu over a button: items = [{ key, title, sub, pic?, primary?, run }] (+ optional note:{ text, label, run })
   COEBAR.closeMenu()
   COEBAR.fsOn() / COEBAR.fsToggle() / COEBAR.fsIcon(btn)   Full Screen */
(function(){
  if(window.COEBAR) return;
  const P = {
    tr: '<path d="M4 5h9M8 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8M13 21l4-9 4 9M14.5 18h5"/>',
    lk: '<circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/>',
    bd: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    fs: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    fx: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    cp: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    scr: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    gm: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    bk: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    qz: '<path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/>' };
  const icon = (k, attrs) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (attrs || '') + '>' + (P[k] || '') + '</svg>';
  /* a label inside a bar button is wrapped in <span class="t"> so a too-narrow bar can fold to icons (class "tight") */
  function label(b){ if(!b || b.querySelector(':scope > .t')) return; [...b.childNodes].forEach(n => { if(n.nodeType === 3 && n.nodeValue.trim()){ const s = document.createElement('span'); s.className = 't'; s.textContent = n.nodeValue.trim(); n.replaceWith(s); if(!b.title) b.title = s.textContent; } }); }
  function fit(bar){ if(!bar || !bar.isConnected) return; bar.querySelectorAll(':scope > button').forEach(b => { if(b.querySelector(':scope > svg')) label(b); });
    const was = bar.classList.contains('tight'); if(was) bar.classList.remove('tight'); const over = bar.scrollWidth > bar.clientWidth + 1; if(over) bar.classList.add('tight'); }
  function wire(bar){ if(!bar || bar.dataset.cbw) return; bar.dataset.cbw = '1';
    bar.addEventListener('mouseup', () => { try{ const a = document.activeElement; if(a && bar.contains(a)) a.blur(); }catch(e){} });
    let q = 0, mo = null; const later = () => { if(q) return; q = requestAnimationFrame(() => { q = 0; try{ fit(bar); }catch(e){} try{ mo && mo.takeRecords(); }catch(e){} }); };   /* its own changes don't wake it again */
    try{ mo = new MutationObserver(later); mo.observe(bar, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'style', 'class'] }); }catch(e){}
    window.addEventListener('resize', later); later(); }
  let M = null, owner = null;
  function closeMenu(){ if(M) M.classList.remove('on'); owner = null; }
  function menu(btn, items, note){
    if(!M){ M = document.createElement('div'); M.className = 'coebar-menu'; M.setAttribute('role', 'menu'); M.setAttribute('aria-label', 'Copy'); document.body.appendChild(M);
      document.addEventListener('pointerdown', e => { if(M.classList.contains('on') && !M.contains(e.target) && !(owner && owner.contains(e.target))) closeMenu(); }, true);
      document.addEventListener('keydown', e => { if(e.key === 'Escape' && M.classList.contains('on')){ closeMenu(); e.stopPropagation(); e.preventDefault(); } }, true); }
    if(M.classList.contains('on') && owner === btn){ closeMenu(); return; }
    const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    M.innerHTML = (note ? '<div class="nm"><span>' + esc(note.text) + '</span><button type="button" data-n="1">' + esc(note.label) + '</button></div>' : '')
      + items.map((it, i) => '<button type="button" role="menuitem" data-i="' + i + '"' + (it.primary ? ' class="pp"' : '') + '>' + (it.pic ? '<img src="' + esc(it.pic) + '" alt="">' : icon('scr', ' style="width:22px;height:22px;color:#00707A"')) + '<b>' + esc(it.title) + '<span>' + esc(it.sub) + '</span></b></button>').join('')
      + '<i class="ar"></i>';
    M.onclick = e => { const b = e.target.closest('button'); if(!b) return; closeMenu(); if(b.dataset.n && note) return note.run(); const it = items[+b.dataset.i]; if(it && it.run) it.run(); };
    owner = btn; M.classList.add('on');
    const r = btn.getBoundingClientRect(), left = Math.max(8, Math.min(window.innerWidth - 348, r.left + r.width / 2 - 170));
    M.style.left = left + 'px'; M.style.bottom = (window.innerHeight - r.top + 12) + 'px';
    M.querySelector('.ar').style.left = Math.max(16, Math.min(324, r.left + r.width / 2 - left - 7)) + 'px';
  }
  const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  async function fsToggle(){ try{ if(fsOn()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else await (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement); }catch(e){} }
  function fsIcon(b){ if(!b) return; const x = fsOn() ? 'x' : 'f'; if(b.dataset.st === x) return; b.dataset.st = x; b.innerHTML = icon(x === 'x' ? 'fx' : 'fs'); b.title = x === 'x' ? 'Exit Full Screen' : 'Full Screen'; b.setAttribute('aria-label', b.title); }
  window.COEBAR = { icon, wire, fit, menu, closeMenu, fsOn, fsToggle, fsIcon };
})();
