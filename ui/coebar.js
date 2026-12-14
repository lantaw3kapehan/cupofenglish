/* 3354 · The CupOfEnglish class bar helpers, shared by every class tool (see coebar.css)
   COEBAR.icon(name)            the bar's icons: tr, lk, bd, bk, fs, fx, cp, scr, gm, qz
   COEBAR.wire(bar)             a mouse click never leaves focus on a bar button (Space/Enter can't re-press it; arrow keys keep working)
   COEBAR.menu(btn, items)      the Copy menu over a button: items = [{ key, title, sub, pic?, primary?, run }] (+ optional note:{ text, label, run })
   COEBAR.closeMenu()
   COEBAR.fsOn() / COEBAR.fsToggle() / COEBAR.fsIcon(btn)   Full Screen */
/* 3600 (Misty 14 Dec: the class note's "From the class" should also show the board and Talk of the Day): each class tool notes what was used for which student
   on this computer (localStorage coe.act3600, today only): the student comes from the page's ?code=, else from the class on now (coe.today.cls).
   window.coeAct(kind, title) · kinds: talk, speak, story, board, game. The class note reads it for that class's time. */
window.coeAct = window.coeAct || function(kind, title){ try{ const now = Date.now(); let code = String(new URLSearchParams(location.search).get('code') || '').toUpperCase();
    if(!/^ST-\d{4}-\d{3}$/.test(code)){ const T = JSON.parse(localStorage.getItem('coe.today.cls') || 'null'); const c = ((T && T.cls) || []).find(x => now >= x[0] - 10 * 6e4 && now <= x[1] + 15 * 6e4); code = c ? String(c[3] || '').toUpperCase() : ''; }
    if(!/^ST-\d{4}-\d{3}$/.test(code)) return; const day = new Date(now + 8 * 36e5).toISOString().slice(0, 10), t = String(title || '').trim().slice(0, 80); if(!t) return;
    let o = null; try{ o = JSON.parse(localStorage.getItem('coe.act3600') || 'null'); }catch(e){} if(!o || o.day !== day) o = { day, L: [] };
    if(!o.L.some(x => x.code === code && x.k === kind && x.t === t && now - x.at < 4 * 3600e3)) o.L.push({ code, k: kind, t, at: now }); o.L = o.L.slice(-300); localStorage.setItem('coe.act3600', JSON.stringify(o)); }catch(e){} };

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
      + items.map((it, i) => it.row ? '<div class="cb-zr" role="group" aria-label="' + esc(it.title) + '">' + (it.path ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:22px;height:22px;color:#00707A;flex:none">' + it.path + '</svg>' : '') + '<b>' + esc(it.title) + '<span>' + esc(it.sub) + '</span></b>' + it.row.map((r, k) => '<button type="button" data-i="' + i + '" data-k="' + k + '" aria-label="' + esc(r.label) + '" title="' + esc(r.label) + '">' + esc(r.t) + '</button>').join('') + '</div>' : '<button type="button" role="menuitem" data-i="' + i + '"' + (it.primary ? ' class="pp"' : '') + '>' + (it.pic ? '<img src="' + esc(it.pic) + '" alt="">' : it.path ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:22px;height:22px;color:#00707A">' + it.path + '</svg>' : icon('scr', ' style="width:22px;height:22px;color:#00707A"')) + '<b>' + esc(it.title) + '<span>' + esc(it.sub) + '</span></b></button>').join('')
      + '<i class="ar"></i>';
    M.onclick = e => { const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.k !== undefined){ const it = items[+b.dataset.i], r = it && it.row && it.row[+b.dataset.k]; if(r && r.run) r.run(); if(it && it.sub2){ const sp = b.parentNode.querySelector('b > span'); if(sp) setTimeout(() => { try{ sp.textContent = it.sub2(); }catch(err){} }, 60); } return; }   /* 3589: the zoom row stays open, so + can be pressed again */
      closeMenu(); if(b.dataset.n && note) return note.run(); const it = items[+b.dataset.i]; if(it && it.run) it.run(); };
    owner = btn; M.classList.add('on');
    const r = btn.getBoundingClientRect(), left = Math.max(8, Math.min(window.innerWidth - 348, r.left + r.width / 2 - 170));
    M.style.left = left + 'px'; M.style.bottom = (window.innerHeight - r.top + 12) + 'px';
    M.querySelector('.ar').style.left = Math.max(16, Math.min(324, r.left + r.width / 2 - left - 7)) + 'px';
  }
  const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  async function fsToggle(){ try{ if(fsOn()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else await (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement); }catch(e){} }
  function fsIcon(b){ if(!b) return; const x = fsOn() ? 'x' : 'f'; if(b.dataset.st === x) return; b.dataset.st = x; b.innerHTML = icon(x === 'x' ? 'fx' : 'fs'); b.title = x === 'x' ? 'Exit Full Screen' : 'Full Screen'; b.setAttribute('aria-label', b.title); }
  /* 3589 (Misty 12 Dec 22:58-23:04, mock "Class bar · calmer mock" approved): fewer things in view on every class bar.
     Kept on the bar: Back, Translate, Look up, Picture, Pen, Board, Copy, Full Screen, the page count, ‹ and Next.
     Into More (⋯): Say it simply, zoom (− Fit +), Page style, + Page, Games, Quiz. More only presses the original buttons, so each
     tool keeps its own behaviour. Pen opens and closes the drawing tools (they start closed). localStorage coe.calm = "0" turns it off. */
  const MZ = '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/>';
  const MORE = [['#pz', 'Zoom', 'keys − 0 +', MZ, 'zoom'], ['#pzo', 'Zoom out', '', '', 'hide'], ['#pzi', 'Zoom in', '', '', 'hide'],   /* − and + live in the Zoom row */
    ['[data-csm]:not([data-csm="Picture"])', 'Say it simply', 'an easier sentence', '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'], ['#pstyle', 'Page style', 'on the board', '<path d="M4 6h16M4 12h16M4 18h10"/>'], ['#pnew', '+ Page', 'a blank page', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M12 11v6M9 14h6"/>'],
    ['#pgames', 'Games', 'for this unit', '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>'], ['#pquiz', 'Quiz', 'after-class quiz', '<path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="2"/>']];
  /* on a phone (under 600 px) four more go into More, so ‹ and Next always stay on screen */
  const PHONE = [['[data-clk]:not([data-csm])', 'Look up', 'a word', MZ], ['[data-csm="Picture"]', 'Picture', 'show it big', '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>'],
    ['#pboard, #cB', 'Board', 'blank board', '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'], ['#pcopy, #cp', 'Copy', 'this screen', '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>']];
  const narrow = () => window.innerWidth < 600;
  const lists = () => narrow() ? MORE.concat(PHONE) : MORE;
  /* is the original button shown by its own page (hidden only by More)? Page style and + Page show only on the board */
  const shownByPage = b => { if(b.hidden || b.disabled) return false; b.classList.remove('cb-mh'); const cs = getComputedStyle(b), ok = cs.display !== 'none' && cs.visibility !== 'hidden'; b.classList.add('cb-mh'); return ok; };
  const calmOff = () => { try{ return localStorage.getItem('coe.calm') === '0'; }catch(e){ return false; } };
  /* Say it simply and Picture that a page keeps in its own header (Talk of the Day) join the bar while the class bar is on screen, and go back when it closes */
  function adopt(bar){ const on = !!bar.getClientRects().length;
    document.querySelectorAll('[data-csm]').forEach(b => { const inBar = b.parentNode === bar; if(!inBar && [...bar.children].some(x => x.dataset && x.dataset.csm === b.dataset.csm)) return;   /* the bar has its own */
      if(on && !inBar && !b.closest('.coebar') && !b.__home3589){ b.__home3589 = [b.parentNode, b.nextSibling]; }
      if(on && b.__home3589){ const lk = [...bar.children].find(x => x.tagName === 'BUTTON' && !(x.dataset && x.dataset.csm) && /look up/i.test(x.title || x.getAttribute('aria-label') || x.textContent));
        let a = lk ? lk.nextSibling : (bar.querySelector(':scope > .cb-pen, :scope > #pboard, :scope > #cB, :scope > .cb-mo')), placed = false;
        if(lk){ while(a && a.dataset && a.dataset.csm){ if(a === b) placed = true; a = a.nextSibling; } }
        if(b.parentNode === bar && (a ? b.nextSibling === a : !b.nextSibling)) placed = true;   /* already there: moving it again would wake the watcher */
        if(!placed){ if(a) bar.insertBefore(b, a); else bar.appendChild(b); } }
      else if(!on && inBar && b.__home3589){ const [par, nx] = b.__home3589; if(par && par.isConnected){ if(nx && nx.parentNode === par) par.insertBefore(b, nx); else par.appendChild(b); } } }); }
  function calm(bar){ if(!bar || !bar.isConnected || calmOff()) return; if(!bar.classList.contains('calm')) bar.classList.add('calm');
    try{ adopt(bar); }catch(e){}
    const found = []; lists().forEach(m => { bar.querySelectorAll(':scope > ' + m[0]).forEach(b => { if(!b.classList.contains('cb-mh')) b.classList.add('cb-mh'); found.push([b, m[1], m[2]]); }); });
    if(!narrow()) PHONE.forEach(m => bar.querySelectorAll(':scope > ' + m[0]).forEach(b => { if(b.classList.contains('cb-mh')) b.classList.remove('cb-mh'); }));
    let mo = bar.querySelector(':scope > .cb-mo');
    if(found.length && !mo){ mo = document.createElement('button'); mo.type = 'button'; mo.className = 'ic cb-mo'; mo.title = 'More: ' + [...new Set(found.map(f => f[1]).filter(t => !/^Zoom (in|out)$/.test(t)))].join(', '); mo.setAttribute('aria-label', 'More'); mo.setAttribute('aria-haspopup', 'menu');
      mo.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>';
      mo.addEventListener('click', e => { e.stopPropagation(); const L = lists().map(m => [...bar.querySelectorAll(':scope > ' + m[0])].map(b => [b, m[1], m[2], m[3], m[4]])).flat().filter(x => x[4] !== 'hide' && shownByPage(x[0]));
        menu(mo, L.map((x, i) => { if(x[4] === 'zoom'){ const z = sel => () => { const t = bar.querySelector(':scope > ' + sel); if(t) try{ t.click(); }catch(err){} }, pct = () => { try{ return typeof window.coeZoomPct === 'function' ? window.coeZoomPct() + '% · keys − 0 +' : 'keys − 0 +'; }catch(err){ return 'keys − 0 +'; } };
            return { key: 'm' + i, title: x[1], sub: pct(), sub2: pct, path: x[3], row: [{ t: '−', label: 'Zoom out (key −)', run: z('#pzo') }, { t: 'Fit', label: 'Fit the page (key 0)', run: z('#pz') }, { t: '+', label: 'Zoom in (key +)', run: z('#pzi') }] }; }
          return { key: 'm' + i, title: x[1], sub: x[2], path: x[3], run: () => { try{ x[0].click(); }catch(err){} } }; })); });
      const fs = bar.querySelector(':scope > #pfs, :scope > #fs, :scope > #cFs') || [...bar.querySelectorAll(':scope > button')].find(b => /full screen/i.test(b.title || b.getAttribute('aria-label') || ''));
      if(fs && fs.nextSibling) bar.insertBefore(mo, fs.nextSibling); else { const sp = bar.querySelector(':scope > .sp'); if(sp) bar.insertBefore(mo, sp); else bar.appendChild(mo); } }
    if(mo){ const mh = !found.some(f => !f[0].hidden); if(mo.hidden !== mh) mo.hidden = mh; }
    /* Pen: only where the drawing tools are on */
    let pen = bar.querySelector(':scope > .cb-pen');
    if(document.body && document.body.classList.contains('ink-on')){
      if(!pen){ pen = document.createElement('button'); pen.type = 'button'; pen.className = 'cb-pen'; pen.title = 'Pen: open or close the drawing tools'; pen.setAttribute('aria-label', 'Pen');
        pen.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg><span class="t">Pen</span>';
        pen.addEventListener('click', () => { document.body.classList.toggle('ink-min'); });
        const bd = bar.querySelector(':scope > #pboard, :scope > #cB') || [...bar.children].find(x => x.tagName === 'BUTTON' && /board/i.test(x.title || x.getAttribute('aria-label') || x.textContent)); const fs2 = bar.querySelector(':scope > #pfs, :scope > #fs, :scope > #cFs') || [...bar.querySelectorAll(':scope > button')].find(x => /full screen/i.test(x.title || x.getAttribute('aria-label') || ''));
        if(bd) bar.insertBefore(pen, bd); else if(fs2) bar.insertBefore(pen, fs2); else if(mo && mo.parentNode === bar) bar.insertBefore(pen, mo); else { const sp = bar.querySelector(':scope > .sp'); if(sp) bar.insertBefore(pen, sp); else bar.appendChild(pen); } }
      if(pen.hidden) pen.hidden = false; const pOn = !document.body.classList.contains('ink-min'); if(pen.classList.contains('on') !== pOn) pen.classList.toggle('on', pOn);
      /* 3598 (Misty 14 Dec, Blank Board: "the TOOLS aren't showing"): the bar that holds Pen is hidden on a board (the board has its own bar), so Pen
         could not be reached and the small tools button was hidden too. The small tools button is hidden only while Pen can really be seen. */
      const seen = bar.offsetHeight > 0 && getComputedStyle(bar).display !== 'none' && getComputedStyle(bar).visibility !== 'hidden';
      if(document.body.classList.contains('cb-pen') !== seen) document.body.classList.toggle('cb-pen', seen);   /* only real changes: a class set on body wakes the watcher again (3589 loop) */
    } else if(pen && !pen.hidden) pen.hidden = true; }
  /* the drawing tools start closed in each class session; Pen opens them */
  function penWatch(){ if(!document.body || document.body.__pw3589) return; document.body.__pw3589 = 1; let was = document.body.classList.contains('ink-on');
    const tick = () => { if(calmOff()) return; const on = document.body.classList.contains('ink-on'); const bd = document.body.classList.contains('board'); if(on && !was && !bd){ document.body.classList.add('ink-min'); } if(bd && !document.body.__bd3598 && document.body.classList.contains('ink-min')) document.body.classList.remove('ink-min'); document.body.__bd3598 = bd;   /* 3598: a board is for drawing, so its tools open when the board opens */ was = on; document.querySelectorAll('.coebar').forEach(b => { try{ calm(b); }catch(e){} }); };
    try{ new MutationObserver(tick).observe(document.body, { attributes: true, attributeFilter: ['class'] }); }catch(e){}
    if(was && !calmOff()) document.body.classList.add('ink-min'); }
  function calmAll(){ if(calmOff()) return; try{ penWatch(); }catch(e){} document.querySelectorAll('.coebar').forEach(b => { try{ calm(b); }catch(e){} }); }
  { let q = 0; const later = () => { if(q) return; q = requestAnimationFrame(() => { q = 0; calmAll(); }); };
    const start = () => { calmAll(); try{ new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); }catch(e){} };
    if(document.body) start(); else document.addEventListener('DOMContentLoaded', start); addEventListener('resize', later); }
  window.COEBAR = { icon, wire, fit, menu, closeMenu, fsOn, fsToggle, fsIcon, calm };
})();
