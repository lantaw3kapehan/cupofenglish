/* 3408 (Misty 7 Dec 10:47, "what else for a user-friendly engine" → 1 · one layout check across all screens): the ONE layout checker.
   CoeLayout.scan(opt) → problems on the screen as it is now:
     text-out    a pill, chip, tag, button or label whose own text runs past its border (3390 fitcheck)
     own-scroll  a column beside other columns that scrolls by itself (3407 Homework check: "confusing, not user-friendly")
     past-edge   something wider than the window, so the page scrolls sideways
     overlap     two boxes in normal flow lying over each other
     covered     (opt.end) at the end of the page, text hidden under a pinned (sticky / fixed) panel
   Used two ways: before every release on every class screen (tools/qa/run_layout.py, blocks the release), and quietly in the live app
   in each teacher's own browser (no text sent: screen, kind, where, how many px, window size, browser), so problems are fixed before anyone has to report them.
   A part that is meant to scroll or overlap carries data-layout-ok="reason" (nothing inside it is checked);
   a part only meant to scroll by itself (Books' lesson list and page) carries data-layout-scroll="reason" (what is inside is still checked) · 3438. */
(function(){
  if(window.CoeLayout) return;
  const vis = (el, cs) => { cs = cs || getComputedStyle(el); if(cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; const r = el.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
  const ok = el => !!(el.closest && el.closest('[data-layout-ok],.ink-t,.ink-m,.ink-p,.ink-c,.ink-in,[role=dialog],dialog,.modal,.toast,#toast,.tmr3402p,.rwm,.pop,svg'));
  const boxed = cs => parseFloat(cs.borderLeftWidth) > 0 || parseFloat(cs.borderTopWidth) > 0 || (cs.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor));
  function where(el){ const P = []; for(let e = el, i = 0; e && e.nodeType === 1 && i < 3; e = e.parentElement, i++){ let s = e.tagName.toLowerCase(); if(e.id){ s += '#' + e.id; P.unshift(s); break; }
      const c = String(e.className && e.className.baseVal != null ? e.className.baseVal : e.className || '').trim().split(/\s+/).filter(x => x && !/^(on|hid|open|active)$/.test(x)).slice(0, 2); if(c.length) s += '.' + c.join('.'); else { const f = (String(e.getAttribute('onclick') || '').replace(/event\.\w+\(\);?\s*/g, '').match(/[A-Za-z_$][\w$.]*/) || [])[0], d = [...e.attributes].map(a => a.name).find(n => n.startsWith('data-')); if(f) s += '[' + f.slice(0, 30) + ']'; else if(d) s += '[' + d.slice(0, 30) + ']'; } P.unshift(s); }   /* 3488: a box with no class names says which action or data mark it has (never its words) */ return P.join(' > ').slice(0, 120); }
  function scan(opt){ opt = opt || {}; const root = opt.root || document.body, out = [], W = Math.max(document.documentElement.clientWidth || 0, innerWidth), seen = new Set();   /* 3540: on a phone zoomed in with two fingers, innerWidth is only the zoomed part (Ara 366 of 390 px) → every screen looked 24 px too wide */
    const add = (kind, el, px) => { const w = where(el), k = kind + '|' + w; if(seen.has(k)) return; seen.add(k); out.push({ kind, where: w, px: Math.round(px) }); };
    const all = root.querySelectorAll('*:not(script):not(style):not(link):not(meta):not(br)');
    for(const el of all){ if(el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue; if(ok(el)) continue; const cs = getComputedStyle(el); if(!vis(el, cs)) continue; const r = el.getBoundingClientRect();
      /* text-out: small boxes with text (pills, chips, tags, buttons, labels) */
      /* only plain text boxes: everything inside is inline (a closed section or a card with blocks inside is not a text box) */
      const inl = () => !/^(DETAILS|SUMMARY|SECTION|ARTICLE|FORM|UL|OL|TABLE|TEXTAREA|SELECT)$/.test(el.tagName) && !el.isContentEditable && [...el.querySelectorAll('*')].every(d => { const ds = getComputedStyle(d).display; return /^inline|^contents|^none/.test(ds); });
      if(boxed(cs) && el.children.length <= 6 && el.textContent.trim() && cs.overflowX === 'visible' && cs.overflowY === 'visible' && inl()){   /* the words themselves, not decorations such as a speech bubble's tail */
        const rg = document.createRange(); rg.selectNodeContents(el); const t = rg.getBoundingClientRect(), bl = parseFloat(cs.borderLeftWidth) || 0, br = parseFloat(cs.borderRightWidth) || 0, bt = parseFloat(cs.borderTopWidth) || 0, bb = parseFloat(cs.borderBottomWidth) || 0;
        const over = Math.max(t.right - (r.right - br), (r.left + bl) - t.left, r.height < 90 ? Math.max(t.bottom - (r.bottom - bb), (r.top + bt) - t.top) - 1 : 0); if(t.width && over > 1) add('text-out', el, over); }
      /* own-scroll: a column beside other columns that scrolls by itself */
      if(/(auto|scroll)/.test(cs.overflowY) && !el.hasAttribute('data-layout-scroll') && el.scrollHeight > el.clientHeight + 8 && r.height > 240 && r.width > 200 && el !== document.scrollingElement && el !== document.body){ const p = el.parentElement;
        if(p){ const ps = getComputedStyle(p), row = (ps.display.includes('flex') && !ps.flexDirection.startsWith('column')) || (ps.display.includes('grid') && ps.gridTemplateColumns.split(' ').length > 1);
          if(row && [...p.children].some(s => s !== el && vis(s) && s.getBoundingClientRect().width > 150)) add('own-scroll', el, el.scrollHeight - el.clientHeight); } }
      /* past-edge: wider than the window (the page would scroll sideways) */
      if(r.right > W + 2 && cs.position !== 'fixed' && !el.closest('[style*="overflow"]') && getComputedStyle(el.parentElement || el).overflowX === 'visible' && document.documentElement.scrollWidth > W + 2) add('past-edge', el, r.right - W);
    }
    /* overlap: two boxed siblings in normal flow lying over each other */
    for(const p of root.querySelectorAll('*')){ if(ok(p) || p.children.length < 2 || p.children.length > 60) continue; const K = [...p.children].filter(c => { const cs = getComputedStyle(c); return vis(c, cs) && /static|relative/.test(cs.position) && cs.float === 'none' && boxed(cs) && !ok(c); });
      for(let i = 0; i < K.length; i++) for(let j = i + 1; j < K.length; j++){ const a = K[i].getBoundingClientRect(), b = K[j].getBoundingClientRect(), ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if(ox > 4 && oy > 4) add('overlap', K[j], Math.min(ox, oy)); } }
    /* covered: at the end of the page, text hidden under a pinned panel (sticky / fixed) */
    if(opt.end){ const pins = [...root.querySelectorAll('*')].filter(e => { const cs = getComputedStyle(e); return /sticky|fixed/.test(cs.position) && vis(e, cs) && !ok(e) && e.getBoundingClientRect().height < innerHeight * .6; });
      /* a full-screen card (or the browser's full screen) is the screen: only what is on it counts */
      const fsc = document.fullscreenElement || [...root.querySelectorAll('*')].find(e => getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().width >= innerWidth * .9 && e.getBoundingClientRect().height >= innerHeight * .9);
      const leaves = [...root.querySelectorAll('*')].filter(e => !e.children.length && e.textContent.trim() && vis(e) && !ok(e) && (!fsc || fsc.contains(e)));
      pins.forEach(pn => { const a = pn.getBoundingClientRect(); leaves.forEach(t => { if(pn.contains(t) || t.contains(pn)) return; const b = t.getBoundingClientRect(); if(b.bottom < 0 || b.top > innerHeight) return;
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left), oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if(ox > 6 && oy > 6){
          /* ask the browser what is on top in the middle of the overlap: only text the pinned panel really hides counts (not text under a full-screen card) */
          const top = document.elementFromPoint((Math.max(a.left, b.left) + Math.min(a.right, b.right)) / 2, (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2);
          if(top && pn.contains(top) && !t.contains(top)) add('covered', t, oy); } }); }); }
    return out; }
  /* the live watch: a few seconds after a screen settles (idle time, page in front), at most once per screen every 10 minutes; only new problems are sent */
  function watch(){ if(watch.on) return; watch.on = 1; let T = 0, last = {};
    const key = () => location.pathname + '|' + (location.hash || '').split('?')[0].slice(0, 40);
    const run = () => { try{ if(document.hidden) return; if(window.visualViewport && visualViewport.scale > 1.02) return; const k = key(); if(last[k] && Date.now() - last[k] < 600e3) return; last[k] = Date.now();
        const tok = localStorage.getItem('coe.token') || ''; if(tok.length < 16) return;
        const items = scan(), day = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10); let sent = {}; try{ sent = JSON.parse(localStorage.getItem('coe.layout3408') || '{}'); }catch(e){} if(sent.d !== day) sent = { d: day, k: {} };
        const fresh = items.filter(it => !sent.k[k + '|' + it.kind + '|' + it.where]).slice(0, 20); if(!fresh.length) return;
        fresh.forEach(it => { sent.k[k + '|' + it.kind + '|' + it.where] = 1; }); try{ localStorage.setItem('coe.layout3408', JSON.stringify(sent)); }catch(e){}
        fetch('https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe-layout', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, keepalive: true,
          body: JSON.stringify({ token: tok, items: fresh.map(it => Object.assign({ page: location.pathname, screen: (location.hash || '').split('?')[0].slice(0, 40) }, it)), vw: innerWidth, vh: innerHeight, ua: navigator.userAgent, ver: String(window.COE_V || (typeof COE_V !== 'undefined' ? COE_V : '') || pgv()) }) }).catch(() => {}); }catch(e){} };
    const soon = () => { if(T) return; T = setTimeout(() => { T = 0; (window.requestIdleCallback || setTimeout)(run, { timeout: 3000 }); }, 5000); };   /* a ticking clock must not keep putting it off */
    try{ new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); }catch(e){} addEventListener('hashchange', soon); addEventListener('resize', soon); soon(); }
  /* 3626: class pages (Books, Speaking, Story Time…) have no app version → their reports carry the time the page file was served ("pg 12-15 19:20"), so an old cached page can be told apart */
  function pgv(){ try{ const d = new Date(document.lastModified); if(isNaN(d)) return ''; const z = n => String(n).padStart(2, '0'); return 'pg ' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); }catch(e){ return ''; } }
  window.CoeLayout = { scan, watch };
  if(!/[?&]nolayoutwatch/.test(location.search)) (document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', watch) : watch());
})();
