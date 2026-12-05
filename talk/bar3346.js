/* 3346 (Misty 5 Dec 10:42–10:46): one bottom bar for the speaking class screens (Talk of the Day, Free Talk, IELTS Speaking).
   Left to right: Close · what is open · Translate · Look up · Board · Full Screen · Copy · count · Back · Next (Done on Talk of the Day).
   The top keeps the logo, title, student and clock, plus a small × for the first week.
   Every button here presses the page's own
   button, so copying, the board, the timer and the notes behave exactly as before. Laptop and full screen only (900 px and wider). */
(function(){
  const KEY = 'coe.bar3346';
  /* LIVE for everyone since 5 Dec 12:10 (Misty: "let us all make it live"). ?bar=old turns it off on one computer, ?bar=new back on. */
  const on = (() => { try{ const q = new URLSearchParams(location.search).get('bar'); if(q === 'old') localStorage.setItem(KEY, 'off'); if(q === 'new') localStorage.removeItem(KEY); return localStorage.getItem(KEY) !== 'off'; }catch(e){ return true; } })();
  if(!on) return;

  const css = document.createElement('style'); css.id = 'css3346';
  css.textContent = ''
    + '#nb3346{position:fixed;left:0;right:0;bottom:0;z-index:1001;height:60px;box-sizing:border-box;display:flex;align-items:center;gap:6px;padding:0 14px;background:#fff;border-top:1px solid #ECEAF2;font-family:inherit}'
    + '#nb3346 button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;padding:0 12px;border-radius:12px;border:1px solid #D9DCE1;background:#fff;color:#2F2752;font-family:inherit;font-weight:600;font-size:14px;line-height:1;white-space:nowrap;cursor:pointer;user-select:none;-webkit-user-select:none;transition:background .12s}'
    + '#nb3346 button:hover{background:#F3F5F7} #nb3346 button:active{transform:translateY(1px)} #nb3346 button:focus-visible{outline:2px solid #00ACB8;outline-offset:2px}'
    + '#nb3346 button[disabled]{opacity:.4;cursor:default;pointer-events:none}'
    + '#nb3346 .pr{background:#00707A;border-color:#00707A;color:#fff;width:112px} #nb3346 .pr:hover{background:#005F68}'
    + '#nb3346 .cp{background:#E3F3F1;border-color:#9FE1CB;color:#0E6F68} #nb3346 .cp:hover{background:#D3EEEA}'
    + '#nb3346 .lv{border-radius:999px;background:#E6F4EC;border-color:#B9DFC9;color:#1E6E4C;font-weight:700;padding:0 16px 0 12px;gap:8px} #nb3346 .lv:hover{background:#D8EEE1} #nb3346 .lv .ch{font-size:19px;line-height:1}'
    + '#nb3346 .ic{width:38px;padding:0;font-size:19px} #nb3346 .gap{width:6px} #nb3346 .gap2{width:10px}'
    + '#nb3346 .on{background:#E3F3F1;border-color:#9FE1CB;color:#0E6F68}'
    + '#nb3346 .sep3354{width:1px;height:30px;background:rgba(0,172,184,.28);margin:0 2px;flex-shrink:0}'
    + '#nb3346 .sp{flex:1} #nb3346 .sep{width:1px;height:30px;background:rgba(0,172,184,.28);margin:0 2px;flex-shrink:0}'
    + '#nb3346 .ct{font-size:14px;color:#5B6170;white-space:nowrap;padding:0 4px;min-width:56px;text-align:right}'
    + '#nb3346 svg{width:17px;height:17px;flex-shrink:0}'
    + '#cm3346{position:fixed;z-index:1002;width:340px;box-sizing:border-box;background:#fff;border:1px solid #E4E2EC;border-radius:18px;box-shadow:0 14px 34px rgba(47,39,82,.16);padding:8px;display:none;flex-direction:column;gap:4px}'
    + '#cm3346.on{display:flex} #cm3346 button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;padding:12px;border-radius:12px;cursor:pointer;font-family:inherit;color:#2F2752}'
    + '#cm3346 button b{display:flex;flex-direction:column;gap:3px;font-family:inherit;font-weight:600;font-size:16px;line-height:1.2} #cm3346 button b span{font-weight:400;font-size:13px;line-height:1.3;color:#5B6170}'
    + '#cm3346 button.pp{background:#E3F3F1;color:#00575F} #cm3346 button.pp b span{color:#2F2752} #cm3346 button img{width:26px;height:26px;object-fit:contain;flex-shrink:0}'
    + '#cm3346 button:hover,#cm3346 button:focus-visible{background:#EEF8F6;outline:none} #cm3346 button.pp:hover{background:#D3EEEA}'
    + '#cm3346 .ar{position:absolute;bottom:-8px;width:14px;height:14px;background:#fff;border-right:1px solid #E4E2EC;border-bottom:1px solid #E4E2EC;transform:rotate(45deg)}'
    + '#x3346{all:unset;box-sizing:border-box;width:32px;height:32px;border-radius:50%;border:1px solid #E4E2EC;display:inline-flex;align-items:center;justify-content:center;color:#8A8799;font-size:18px;line-height:1;cursor:pointer;margin-left:8px;flex-shrink:0} #x3346:hover{background:#F3F5F7;color:#2F2752}'
    + 'html.cls3346 .h3346{display:none!important}'
    + 'html.cls3346 .knav{visibility:hidden!important;height:60px!important;padding:0!important}'
    + 'html.cls3346 body.present #app{padding-bottom:100px} html.cls3346 .foot{bottom:60px!important} html.cls3346 .foot.e3346{display:none!important}'
    /* 3346d: step labels clear of the drawing tools · the level label right after the title (Free Talk, IELTS) */
    + 'html.cls3346 .kv .klab > :first-child{padding-left:12px}'
    + 'html.cls3346 .kv > .khd{justify-content:flex-start!important;column-gap:14px} html.cls3346 .kv > .khd > :last-child{margin-left:auto}'
    + '#cm3346 .nm{display:flex;align-items:center;gap:10px;padding:8px 10px 10px;margin-bottom:2px;border-bottom:1px solid #F0EEF4;font-size:13px;line-height:1.35;color:#8A5A00}'
    + '#cm3346 .nm button{all:unset;flex-shrink:0;cursor:pointer;font-family:inherit;font-weight:700;font-size:13px;line-height:1;color:#0E6F68;background:#E3F3F1;border:1px solid #9FE1CB;border-radius:999px;padding:6px 10px;width:auto} #cm3346 .nm button:hover{background:#D3EEEA}';
  document.head.appendChild(css);

  const IC = {
    tr: '<path d="M4 5h9M8 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8M13 21l4-9 4 9M14.5 18h5"/>',
    lk: '<circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/>',
    bd: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    fs: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    fx: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    nt: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    sh: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    cp: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>' };
  const ic = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>';
  const $ = s => document.querySelector(s), vis = b => !!b;
  const hdr = () => document.querySelector('header');
  const tr = () => hdr() && hdr().querySelector('button[data-ctr]'), lk = () => hdr() && hdr().querySelector('button[data-clk]');
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;

  /* class view = Talk of the Day presenting (body.present) or a Free Talk / IELTS kit (.kv); the Close button is the sign */
  const mode = () => { if(window.innerWidth < 900) return ''; if(!$('#bX')) return ''; if($('#app .kv')) return 'kit'; if(document.body.classList.contains('present')) return 'tod'; return ''; };
  const name = () => { const t = (($('#hT') || {}).textContent || '').split('/')[0].trim(); return /ielts/i.test(t) ? 'IELTS Speaking' : /free/i.test(t) ? 'Free Talk' : 'Talk of the Day'; };

  let bar = null, menu = null, built = '';
  function press(sel){ const b = typeof sel === 'function' ? sel() : $(sel); if(b && !b.disabled){ b.click(); } }
  function build(m){
    bar = document.createElement('div'); bar.id = 'nb3346'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Class bar');
    bar.innerHTML = '<button type="button" class="lv" data-a="close" title="Close this class screen"><span class="ch">‹</span><b data-n></b></button>'
      + '<span class="sp"></span>'
      + '<button type="button" data-a="tr" title="Translate a word (English ↔ 中文)">' + ic('tr') + 'Translate</button>'
      + '<button type="button" data-a="lk" title="Look up a word: meaning, similar, opposite">' + ic('lk') + 'Look up</button>'
      + '<button type="button" data-a="bd" title="Open the board">' + ic('bd') + 'Board</button>'
      + (m === 'kit' ? '<button type="button" data-a="nt" title="Teacher notes: marks and a comment, saved to the student\u2019s Speaking history">' + ic('nt') + 'Teacher Notes</button><span class="sep3354"></span>' : '')
      + '<button type="button" class="ic" data-a="fs" title="Full Screen" aria-label="Full Screen"><span data-fs></span></button><span class="gap"></span>'
      + '<button type="button" class="cp" data-a="cp" aria-haspopup="true">' + ic('cp') + 'Copy</button><span class="gap2"></span>'
      + (m === 'kit' ? '<span class="ct" data-ct></span><button type="button" class="ic" data-a="back" title="Back (← key)" aria-label="Back">‹</button><button type="button" class="pr" data-a="next" title="Next (→ key)"><span data-nx>Next ›</span></button>'
                     : '<button type="button" class="pr" data-a="done" title="Done: back to the topic">Done ✓</button>');
    document.body.appendChild(bar); built = m;
    bar.addEventListener('click', e => { const b = e.target.closest('button[data-a]'); if(!b) return; const a = b.dataset.a; e.preventDefault();
      if(a === 'close' || a === 'done') return press('#bX');
      if(a === 'tr') return press(tr); if(a === 'lk') return press(lk);
      if(a === 'bd') return press(() => $('#kBd') || $('#kBd2'));
      if(a === 'fs') return toggleFs();
      if(a === 'nt') return press('#kNotes');   /* 3354: back in the bar (3346 had hidden them with the old row) */
      if(a === 'back') return press('#kB'); if(a === 'next') return press('#kN');
      if(a === 'cp') return copy(b); });
    /* keep focus off the bar after a mouse click, so Space/Enter never re-press a button by accident, and the arrow keys keep working */
    bar.addEventListener('mouseup', () => { try{ document.activeElement && document.activeElement.blur(); }catch(e){} });
    const x = document.createElement('button'); x.id = 'x3346'; x.type = 'button'; x.title = 'Close (now also at the bottom left)'; x.setAttribute('aria-label', 'Close'); x.textContent = '×';
    x.onclick = () => press('#bX'); const h = hdr(); if(h) h.appendChild(x);
  }
  async function toggleFs(){ try{ if(fsEl()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else await (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement); }catch(e){} sync(); }
  /* 3346b (Misty 10:55): the same Copy menu everywhere — Copy This Screen · Copy Picture for Parents, with the little arrow */
  const SCR = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#00707A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>';
  function forWho(){
    if(/ielts/i.test(name())) return 'the student’s WeChat';
    const t = ((document.querySelector('#app .kv .khd, #app .kv') || document.querySelector('#app') || {}).innerText || '').slice(0, 600);
    const m = t.match(/\b(Early Years|Early|YLE|Kids|Teens|Adults)\b[^\n·]{0,12}·\s*[\u4e00-\u9fff]/), k = m ? m[1] : '', lv = /Early|YLE|Kids/.test(k) ? 'kid' : k === 'Teens' ? 'teen' : k === 'Adults' ? 'adult' : '';
    return lv === 'kid' ? 'the parents’ WeChat group' : lv === 'teen' ? 'the student or the parents on WeChat' : lv === 'adult' ? 'the student’s WeChat' : 'WeChat';
  }
  const picBtn = () => $('#bCopyP') || $('#kPic');
  function copy(btn){
    const shot = $('#kShot'), pic = picBtn();
    if(!pic){ if(shot) shot.click(); return; }
    if(!menu){ menu = document.createElement('div'); menu.id = 'cm3346'; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Copy');
      document.body.appendChild(menu);
      menu.addEventListener('click', e => { const b = e.target.closest('button[data-c]'); if(!b) return; menu.classList.remove('on'); if(b.dataset.c === 'n') return press('#hS .hstu'); press(b.dataset.c === 's' ? '#kShot' : picBtn); });
      document.addEventListener('pointerdown', e => { if(menu.classList.contains('on') && !menu.contains(e.target) && !e.target.closest('#nb3346 [data-a="cp"]')) menu.classList.remove('on'); }, true);
      document.addEventListener('keydown', e => { if(e.key === 'Escape' && menu.classList.contains('on')){ menu.classList.remove('on'); e.stopPropagation(); } }, true); }
    if(menu.classList.contains('on')){ menu.classList.remove('on'); return; }
    /* 3346c (Misty 11:07): the picture goes to parents for young learners, and to the student for teens, adults and IELTS */
    const who = forWho(), tod = !!$('#bCopyP');
    const noName = !!document.querySelector('#hS .hstu');
    menu.innerHTML = (noName ? '<div class="nm"><span>Choose the student first, so the name shows on the picture.</span><button type="button" data-c="n">+ Student</button></div>' : '') + '<button type="button" role="menuitem" data-c="s">' + SCR + '<b>Copy This Screen<span>As it looks now, with any drawing or notes</span></b></button>'
      + '<button type="button" role="menuitem" data-c="p" class="pp"><img src="../games/cuppy/sticker-happy.png" alt=""><b>Copy Picture to Share<span>' + (tod ? 'Today’s topic with the student’s name' : 'The whole topic as one picture') + ', for ' + who + '</span></b></button><i class="ar"></i>';
    const r = btn.getBoundingClientRect(); menu.classList.add('on');
    const left = Math.max(8, Math.min(window.innerWidth - 348, r.left + r.width / 2 - 170)); menu.style.left = left + 'px'; menu.style.bottom = (window.innerHeight - r.top + 12) + 'px';
    menu.querySelector('.ar').style.left = Math.max(16, Math.min(324, r.left + r.width / 2 - left - 7)) + 'px';
  }
  function hideOld(){
    [$('#bX'), $('#kShot'), $('#bCopyP'), $('#kBd2'), $('#bFs'), tr(), lk()].forEach(b => { if(b && !b.classList.contains('h3346')) b.classList.add('h3346'); });
  }
  function sync(){
    const m = mode();
    if(!m){ if(bar){ bar.remove(); bar = null; const x = $('#x3346'); if(x) x.remove(); if(menu) menu.classList.remove('on'); }
      document.documentElement.classList.remove('cls3346'); document.querySelectorAll('.h3346').forEach(b => b.classList.remove('h3346')); return; }
    if(bar && built !== m){ bar.remove(); bar = null; const x = $('#x3346'); if(x) x.remove(); }
    if(!bar){ build(m); if(m === 'tod') [150, 600].forEach(t => setTimeout(() => { try{ fitTod(); window.scrollTo(0, 0); }catch(e){} }, t)); }   /* 3346e: open at the top */
    document.documentElement.classList.add('cls3346'); hideOld();
    const set = (sel, f) => { const e = bar.querySelector(sel); if(e) f(e); };
    set('[data-n]', e => { const n = name(); if(e.textContent !== n) e.textContent = n; });
    set('[data-a="tr"]', e => { e.style.display = tr() ? '' : 'none'; });
    set('[data-a="lk"]', e => { e.style.display = lk() ? '' : 'none'; });
    set('[data-a="bd"]', e => { e.style.display = ($('#kBd') || $('#kBd2')) ? '' : 'none'; });
    set('[data-a="fs"]', e => { const x = fsEl() ? 'x' : 'f'; if(e.dataset.st !== x){ e.dataset.st = x; e.innerHTML = ic(x === 'x' ? 'fx' : 'fs'); e.title = x === 'x' ? 'Exit Full Screen' : 'Full Screen'; e.setAttribute('aria-label', e.title); } });
    set('[data-a="cp"]', e => { e.style.display = ($('#kShot') || $('#bCopyP')) ? '' : 'none'; });
    /* 3346d: an empty "Source / 来源:" line hides; a real photo credit always shows */
    const ft = $('.foot'); if(ft){ const empty = !ft.textContent.replace(/Source\s*\/\s*来源[:：]?/, '').trim(); if(ft.classList.contains('e3346') !== empty) ft.classList.toggle('e3346', empty); }
    /* 3346d: labels in sentence case ("Question 5 of 6", "Words and phrases to use"), not Every Word Capitalised */
    document.querySelectorAll('#app .kv .kk').forEach(k => { if(k.style.textTransform !== 'none') k.style.textTransform = 'none';
      k.childNodes.forEach(n => { if(n.nodeType === 3){ const t = n.nodeValue.replace(/(^|·\s*)([a-z])/g, (a, p, c) => p + c.toUpperCase()); if(t !== n.nodeValue) n.nodeValue = t; } }); });
    if(m === 'tod') fitTod();
    if(m === 'kit'){
      const B = $('#kB'), N = $('#kN'), ct = $('.knav .sub');
      set('[data-ct]', e => { const t = ct ? ct.textContent.trim() : ''; if(e.textContent !== t) e.textContent = t; });
      set('[data-a="back"]', e => { const d = !B || B.disabled; if(e.disabled !== d) e.disabled = d; });
      set('[data-a="next"]', e => { const d = !N || N.disabled; if(e.disabled !== d) e.disabled = d; });
      set('[data-a="nt"]', e => { const k = $('#kNotes'), v = !!k && getComputedStyle(k).display !== 'none'; e.style.display = v ? '' : 'none'; const on = !!$('#kNotesP'); if(e.classList.contains('on') !== on) e.classList.toggle('on', on); });
      set('[data-nx]', e => { const t = N && /finish/i.test(N.textContent) ? 'Finish ✓' : 'Next ›'; if(e.textContent !== t) e.textContent = t; });
    }
  }
  /* 3346d: Talk of the Day fits on one screen above the bar. The page already sizes the text to the screen (fitT, 3030);
     this only trims that size a little when the bar would cover the end, never below 70%. The drawing layer is not resized. */
  let colsSeen = null; const colsMo = new MutationObserver(() => { try{ fitTod(); }catch(e){} });
  /* 3353: start again from the page's own size every time and shrink only as much as needed (it used to shrink in steps and never grow back) */
  let zBase = null, zMine = null;
  function fitTod(){ const c = document.querySelector('#app > .st > .cols'); if(!c) return;
    if(colsSeen !== c){ colsSeen = c; zBase = zMine = null; colsMo.disconnect(); colsMo.observe(c, { attributes: true, attributeFilter: ['style'] }); }
    const cur = parseFloat(c.style.zoom) || 1; if(zMine === null || Math.abs(cur - zMine) > 0.001) zBase = cur;   /* the page set a new size */
    const ft = $('.foot'), fh = ft && !ft.classList.contains('e3346') ? ft.getBoundingClientRect().height : 0;
    const room = window.innerHeight - 60 - fh - 12;
    const low = () => { let b = c.getBoundingClientRect().bottom; c.querySelectorAll('*').forEach(e => { if(e.offsetParent){ const r = e.getBoundingClientRect(); if(r.height > 0 && r.bottom > b) b = r.bottom; } }); return b + window.scrollY; };
    const set = z => { c.style.zoom = z; return low() <= room; };
    let z = zBase;
    if(!set(z)){ let lo = 0.7, hi = z; if(set(lo)){ for(let i = 0; i < 8; i++){ const m = (lo + hi) / 2; if(set(m)) lo = m; else hi = m; } } z = Math.floor(lo * 100) / 100; set(z); }
    zMine = z; colsMo.takeRecords(); }
  ['resize', 'load'].forEach(ev => window.addEventListener(ev, () => setTimeout(later, 400)));
  document.addEventListener('fullscreenchange', () => setTimeout(later, 450)); try{ document.fonts.ready.then(() => setTimeout(later, 300)); }catch(e){}
  document.addEventListener('load', e => { if(e.target && e.target.tagName === 'IMG') setTimeout(later, 100); }, true);
  let q = 0; const later = () => { if(q) return; q = requestAnimationFrame(() => { q = 0; try{ sync(); }catch(e){} }); };
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled'] });
  document.addEventListener('fullscreenchange', later); window.addEventListener('resize', later);
  later();
})();
