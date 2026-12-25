/* 3473 (Misty 9 Dec 10:34–10:39) · Say it simply, Show a picture, and the left-the-class-screen flag, for every class tool.
   Loaded by homework/tr.js (Books, Talk, Free Talk, IELTS, Story Time, Writing) and by the Games pages.
   coeSimple.buttons(cls)   → [Say it simply, Picture] buttons for a page's bar
   coeSimple.open(text)     → the Say it simply card with that text
   coeSimple.picture(word)  → the picture search with that word
   No full Chinese in class: Say it simply rewrites in easy English for the student's level and suggests a teaching strategy;
   key words are shown as pictures. Pictures: our own word pictures first (ui/wordpic.json, same set as Story Time),
   then safe photos (Pixabay with SafeSearch, through our server: coe-tr 'pics'; 3474 Openverse removed, not safe enough for young learners). Leaving the class tab (another tab, or the browser minimised)
   for 10 s or more during a class is logged for management; clicking into the meeting app is not counted (the tab stays visible).
   Video (YouTube) time away is logged as video, not flagged. */
(function(){
  if(window.coeSimple) return;
  const ME = document.currentScript && document.currentScript.src || location.href;
  const API = 'https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe-tr';
  const tok = () => { try{ return localStorage.getItem('coe.token') || ''; }catch(e){ return ''; } };
  const PAGE = (() => { const p = location.pathname; return /reader/.test(p) ? 'books' : /talk/.test(p) ? 'talk' : /stories/.test(p) ? 'story' : /writing/.test(p) ? 'writing' : /homework/.test(p) ? 'homework' : /games/.test(p) ? 'games' : 'class'; })();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const post = (b, ms) => { const ac = window.AbortController ? new AbortController() : null, t = ac ? setTimeout(() => ac.abort(), ms || 15000) : 0;
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ token: tok(), page: PAGE }, b)), signal: ac ? ac.signal : undefined, keepalive: !!b.keep })
      .then(r => r.json()).catch(() => null).finally(() => clearTimeout(t)); };
  const log = kind => { if(tok()) post({ fn: 'help', kind }, 8000); };
  const LV = [['ey', 'Early Years'], ['starters', 'Starters'], ['movers', 'Movers'], ['flyers', 'Flyers'], ['teens', 'Teens'], ['adults', 'Adults']];
  const lvGet = () => { try{ return localStorage.getItem('coe.simple.lv') || 'movers'; }catch(e){ return 'movers'; } };
  const lvSet = v => { try{ localStorage.setItem('coe.simple.lv', v); }catch(e){} };
  let WP = null; const wpLoad = () => WP || (WP = fetch(new URL('wordpic.json?v=3512', ME).href).then(r => r.json()).catch(() => ({})));
  const wpKey = (M, w) => { w = String(w).toLowerCase().replace(/[’']/g, '').trim(); if(M[w]) return M[w];
    for(const x of [w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, ''), w.replace(/ed$/, ''), w.replace(/d$/, ''), w.replace(/ing$/, ''), w.replace(/ing$/, 'e')]) if(M[x]) return M[x]; return ''; };
  const wpUrl = (M, w) => { const k = wpKey(M, w); return k ? new URL('../games/pics/' + k + '.svg', ME).href : ''; };

  const css = `
.csm{position:fixed;z-index:2147483000;right:16px;top:76px;width:380px;max-width:calc(100vw - 24px);max-height:calc(100vh - 100px);display:none;flex-direction:column;background:#fff;border:1px solid #E3E8EC;border-radius:16px;box-shadow:0 10px 30px rgba(43,34,83,.16);font-family:Inter,system-ui,sans-serif;color:#2B2253}
.csm.on{display:flex}.csm *{box-sizing:border-box}
.csm .hd{display:flex;align-items:center;gap:8px;padding:12px 12px 6px 16px}.csm .hd b{font-size:15px;font-weight:700}
.csm .x{margin-left:auto;border:0;background:transparent;font-size:20px;line-height:1;color:#8A93A0;cursor:pointer;padding:2px 6px;border-radius:8px}.csm .x:hover{background:#F2F4F6}
.csm .bd{overflow:auto;padding:0 16px 14px;display:flex;flex-direction:column;gap:10px}
.csm .lv{display:flex;gap:5px;flex-wrap:wrap}.csm .lv button{border:1px solid #D7DDE3;background:#fff;border-radius:999px;padding:3px 10px;font:inherit;font-size:12px;font-weight:600;color:#5C6573;cursor:pointer}.csm .lv button.on{background:#E4F6F6;border-color:#9FE1CB;color:#0E6F68}
.csm textarea,.csm input{width:100%;border:1px solid #D7DDE3;border-radius:10px;padding:9px 11px;font:inherit;font-size:15px;line-height:1.4;color:#2B2253;outline:none;resize:none}.csm textarea:focus,.csm input:focus{border-color:#00B5B9;box-shadow:0 0 0 3px rgba(0,181,185,.15)}
.csm .go{align-self:flex-start;height:36px;border:0;border-radius:10px;background:#0E6F68;color:#fff;font:inherit;font-size:14px;font-weight:700;padding:0 14px;cursor:pointer}
.csm .say{background:#F3FAFA;border:1px solid #CFE7EA;border-radius:12px;padding:10px 12px}.csm .lb{font-size:11px;font-weight:700;letter-spacing:.06em;color:#0E6F68;text-transform:uppercase}
.csm .say .s{font-size:20px;font-weight:700;line-height:1.3;margin-top:2px}.csm .say .t{font-size:14px;color:#5C6573;margin-top:4px}
.csm .lb2{font-size:11px;font-weight:700;letter-spacing:.06em;color:#5C6573;text-transform:uppercase}
.csm .wd{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.csm .wd button{display:flex;flex-direction:column;align-items:center;gap:4px;border:1px solid #E3E8EC;background:#fff;border-radius:12px;padding:8px 4px;font:inherit;font-size:14px;font-weight:700;color:#2B2253;cursor:pointer}.csm .wd img{width:44px;height:44px;object-fit:contain}.csm .wd .np{width:44px;height:44px;border-radius:10px;background:#F2F4F6;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:600;color:#8A93A0}
.csm .st{display:flex;flex-direction:column;gap:6px}.csm .st button{display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:2px;border:1px solid #E3E8EC;background:#fff;border-radius:12px;padding:9px 12px;font:inherit;color:#2B2253;cursor:pointer}.csm .st button:hover,.csm .wd button:hover{border-color:#9FE1CB;background:#F3FAFA}.csm .st b{font-size:14px}.csm .st span{font-size:13px;color:#5C6573}
.csm .mute{font-size:12.5px;color:#8A93A0;line-height:1.45}
.csm .bd>*,.csm .out>*{flex-shrink:0}.csm .out{display:flex;flex-direction:column;gap:10px}.csm .out:empty{display:none}.csm .st button{margin:0;width:100%}.csm textarea{min-height:76px}.csm .wd img.ph{object-fit:cover;border-radius:10px}
.csm .gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.csm .gr button{border:1px solid #E3E8EC;background:#F7F8FA;border-radius:10px;padding:0;aspect-ratio:1;overflow:hidden;cursor:pointer}.csm .gr img{width:100%;height:100%;object-fit:cover;display:block}.csm .gr .own img{object-fit:contain;padding:10%}
.csm .vd{display:flex;align-items:center;justify-content:space-between;gap:8px;border-top:1px solid #EEF0F3;padding-top:10px}.csm .vd button{border:1px solid #D7DDE3;background:#fff;border-radius:10px;height:34px;padding:0 12px;font:inherit;font-size:13px;font-weight:700;color:#2B2253;cursor:pointer}
.csm-big{position:fixed;inset:0;z-index:2147483001;display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:rgba(255,255,255,.97);cursor:pointer;padding:24px}
.csm-big.on{display:flex}.csm-big img{max-width:min(86vw,1100px);max-height:70vh;object-fit:contain;border-radius:14px}.csm-big .w{font:700 clamp(32px,6vw,72px)/1.15 Inter,system-ui,sans-serif;color:#2B2253;text-align:center}.csm-big .c{font-size:12px;color:#8A93A0}.csm-big .h{font-size:13px;color:#8A93A0}
.csm-toast{position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:2147483002;background:#FFF7E8;border:1px solid #F2D49B;color:#7A4E0E;border-radius:12px;padding:10px 16px;font:600 14px Inter,system-ui,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.08);max-width:min(560px,92vw)}`;
  const st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  const host = () => document.fullscreenElement && document.fullscreenElement !== document.documentElement ? document.fullscreenElement : document.body;
  const place = el => { if(el && el.parentNode !== host()) host().appendChild(el); };
  document.addEventListener('fullscreenchange', () => { [C, BIG].forEach(el => { if(el && el.parentNode) place(el); }); });

  let C = null, BIG = null, MODE = '';
  function card(){ if(C) return C; C = document.createElement('div'); C.className = 'csm'; C.setAttribute('role', 'dialog');
    C.innerHTML = '<div class="hd"><b></b><button class="x" type="button" aria-label="Close">×</button></div><div class="bd"></div>';
    C.querySelector('.x').onclick = close;
    ['keydown', 'keyup', 'keypress'].forEach(t => C.addEventListener(t, e => { if(e.key !== 'Escape') e.stopPropagation(); }));
    C.addEventListener('pointerdown', e => e.stopPropagation()); C.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
    return C; }
  function close(){ if(C) C.classList.remove('on'); MODE = ''; }
  function openCard(title, mode){ card(); place(C); C.querySelector('.hd b').textContent = title; C.setAttribute('aria-label', title); MODE = mode; C.classList.add('on'); try{ window.coeTr && coeTr.close(); }catch(e){} return C.querySelector('.bd'); }

  function big(src, word, credit){ if(!BIG){ BIG = document.createElement('div'); BIG.className = 'csm-big'; BIG.onclick = () => BIG.classList.remove('on'); }
    place(BIG); BIG.innerHTML = (src ? '<img alt="" src="' + esc(src) + '">' : '') + (word ? '<div class="w">' + esc(word) + '</div>' : '') + (credit ? '<div class="c">' + esc(credit) + '</div>' : '') + '<div class="h">Tap anywhere or press Esc to go back</div>';
    BIG.classList.add('on'); }
  window.addEventListener('keydown', e => { if(e.key !== 'Escape') return; if(BIG && BIG.classList.contains('on')){ BIG.classList.remove('on'); e.stopImmediatePropagation(); e.preventDefault(); return; }
    if(C && C.classList.contains('on')){ close(); e.stopImmediatePropagation(); e.preventDefault(); } }, true);

  /* ---------- Say it simply ---------- */
  const SK = { board: 'Draw it on the Board', act: 'Act it out', model: 'Model it first', picture: 'Show a picture', check: 'Check understanding', example: 'Give an example' };
  function boardBtn(){ return [...document.querySelectorAll('button')].find(b => /^\s*board\s*$/i.test((b.querySelector('.t') || b).textContent || '') || /board/i.test(b.title || '') && !b.closest('.csm')); }
  async function open(text){ const bd = openCard('Say it simply', 'say'); const lv = lvGet();
    bd.innerHTML = '<div class="lv" role="group" aria-label="Student level">' + LV.map(x => '<button type="button" data-lv="' + x[0] + '" class="' + (x[0] === lv ? 'on' : '') + '">' + x[1] + '</button>').join('') + '</div>'
      + '<label class="lb2" for="csmT">What do you want to say?</label><textarea id="csmT" rows="3" placeholder="Type it as you would say it">' + esc(text || '') + '</textarea>'
      + '<button class="go" type="button">Make it simple</button><div class="out"></div><div class="mute">No full Chinese in class · use easy English, pictures, gestures and examples.</div>';
    bd.querySelectorAll('.lv button').forEach(b => b.onclick = () => { lvSet(b.dataset.lv); bd.querySelectorAll('.lv button').forEach(x => x.classList.toggle('on', x === b)); });
    const ta = bd.querySelector('textarea'); bd.querySelector('.go').onclick = () => run(ta.value);
    ta.addEventListener('keydown', e => { if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); run(ta.value); } });
    if(text) run(text); else setTimeout(() => ta.focus(), 30); }
  async function run(text){ text = String(text || '').trim(); const out = C && C.querySelector('.out'); if(!out) return;
    if(!text){ out.innerHTML = '<div class="mute">Type what you want to say first.</div>'; return; }
    if(/[一-鿿]/.test(text)){ out.innerHTML = '<div class="mute">Type it in English, the way you would say it to the student.</div>'; return; }
    const my = {}; run.my = my; out.innerHTML = '<div class="mute">Making it simple…</div>';
    const [r, M] = await Promise.all([post({ fn: 'simplify', text, level: lvGet() }), wpLoad()]); if(run.my !== my) return;
    if(!r || !r.ok || !r.say){ out.innerHTML = '<div class="mute">' + (r && r.error === 'AUTH' ? 'Please open this from the app (you are signed out here).' : 'No answer right now. Try a shorter sentence, or use a picture or a gesture.') + '</div>'; return; }
    const W = (r.words || []).map(w => ({ w, p: wpUrl(M, w) }));
    out.innerHTML = '<div class="say"><div class="lb">Say this</div><div class="s">' + esc(r.say) + '</div>' + (r.then ? '<div class="t">Then: ' + esc(r.then) + '</div>' : '') + '</div>'
      + (W.length ? '<div class="lb2">Key words · show, don\'t translate</div><div class="wd">' + W.map(x => '<button type="button" data-w="' + esc(x.w) + '">' + (x.p ? '<img alt="" src="' + esc(x.p) + '">' : '<span class="np">Find</span>') + esc(x.w) + '</button>').join('') + '</div>' : '')
      + ((r.strategies || []).length ? '<div class="lb2">Use a strategy now</div><div class="st">' + r.strategies.map(x => '<button type="button" data-k="' + esc(x.k) + '" data-l="' + esc(x.line) + '"><b>' + esc(x.title || SK[x.k] || '') + '</b><span>' + esc(x.line) + '</span></button>').join('') + '</div>' : '');
    out.querySelectorAll('.wd button').forEach(b => b.onclick = () => { const x = W.find(y => y.w === b.dataset.w); if(x && x.p){ big(x.p, x.w); log('picture'); } else picture(b.dataset.w); });
    /* 3496 (Misty 10:25 "Find" boxes on police / station): a key word with no drawn picture gets its first safe photo straight away */
    W.filter(x => !x.p).forEach(async x => { try{ const q = await post({ fn: 'pics', q: x.w }, 8000); const h = q && q.ok && (q.hits || [])[0]; if(!h || run.my !== my) return;
      x.p = h.u || h.t; const b = [...out.querySelectorAll('.wd button')].find(y => y.dataset.w === x.w), np = b && b.querySelector('.np'); if(np){ const im = document.createElement('img'); im.alt = ''; im.className = 'ph'; im.onerror = () => { if(h.p && im.src !== h.p){ im.src = h.p; x.p = h.p; } }; im.src = h.t; np.replaceWith(im); } }catch(e){} });
    out.querySelectorAll('.st button').forEach(b => b.onclick = () => { const k = b.dataset.k; log('strategy:' + k);
      if(k === 'board'){ const bb = boardBtn(); if(bb){ close(); bb.click(); } else big('', b.dataset.l); }
      else if(k === 'picture') picture((W[0] || {}).w || '');
      else if(k === 'act'){ const t = b.querySelector('b'); t.textContent = '✓ ' + (t.textContent || '').replace(/^✓ /, ''); }
      else big('', b.dataset.l.replace(/^say:\s*/i, '')); }); }

  /* ---------- Show a picture ---------- */
  async function picture(word){ const bd = openCard('Show a picture', 'pic');
    bd.innerHTML = '<form class="pf" autocomplete="off"><input type="text" placeholder="Type a word in English or 中文, e.g. panda, 饺子" aria-label="Picture to find" spellcheck="false" value="' + esc(word || '') + '"></form>'
      + '<div class="res"></div><div class="vd"><span class="mute">Need a video instead?</span><button type="button" class="yt">Open YouTube</button></div>';
    const inp = bd.querySelector('input'); let tq = 0;
    bd.querySelector('form').onsubmit = e => { e.preventDefault(); clearTimeout(tq); find(inp.value); };
    inp.addEventListener('input', () => { clearTimeout(tq); const v = inp.value.trim(); const cj = /[一-鿿]/.test(v); if(v.length < (cj ? 1 : 2)) return; if(!cj) findOwn(v); if(!cj && v.length < 3) return; tq = setTimeout(() => find(v), cj ? 450 : 650); });   /* 3492: photos search when she pauses (0.65 s), not on every half-typed word ("talki", "lyc" used up the photo service's quota and slowed it); Enter searches at once; our own pictures still show as she types */   /* 3474: pictures come as she types */
    bd.querySelector('.yt').onclick = () => video(inp.value);
    if(word) find(word); else setTimeout(() => inp.focus(), 30); }
  const PC = {};   /* this page's answers, so a word typed again shows at once */
  function grid(q, own, L, zh){ const res = C && C.querySelector('.res'); if(!res) return;
    if(!own && !L.length){ res.innerHTML = '<div class="mute">No pictures for “' + esc(q) + '”. Try one simple word (dog, rain, noodles).</div>'; return; }
    res.innerHTML = (zh ? '<div style="font-size:15px;margin-bottom:6px"><b>' + esc(zh) + '</b> → <b style="color:#0E6F68">' + esc(q) + '</b></div>' : '') + '<div class="gr">' + (own ? '<button type="button" class="own" data-i="-1"><img alt="" src="' + esc(own) + '"></button>' : '') + L.map((x, i) => '<button type="button" data-i="' + i + '"><img alt="" src="' + esc(x.t) + '"' + (x.p ? ' data-p="' + esc(x.p) + '"' : '') + ' onerror="if(this.dataset.p&&this.src!==this.dataset.p){this.src=this.dataset.p}else{this.parentNode.style.display=\'none\'}"></button>').join('') + '</div><div class="mute">Tap a picture to show it big' + (L.length ? ' · photos filtered for young learners' + (L.some(x => /pixabay\.com/.test(String(x.t || x.u || ''))) ? ' · Photos from <a href="https://pixabay.com/" target="_blank" rel="noopener" style="color:inherit">Pixabay</a>' : '') : '') + '</div>';
    res.querySelectorAll('.gr button').forEach(b => b.onclick = () => { const i = +b.dataset.i; log('picture'); if(i < 0) return big(own, q); const x = L[i]; big(x.u || x.t, q, x.by ? 'Photo by ' + x.by : ''); }); }
  async function findOwn(q){ const M = await wpLoad(), own = q.split(/\s+/).length <= 2 ? wpUrl(M, q) : ''; const res = C && C.querySelector('.res'); if(!res || find.q === q) return;
    if(own) grid(q, own, PC[q.toLowerCase()] || []); else if(!PC[q.toLowerCase()]) res.innerHTML = '<div class="mute">Finding pictures…</div>'; }
  async function find(q){ q = String(q || '').trim(); if(!q || !C) return; const k = q.toLowerCase(); const my = {}; find.my = my; find.q = '';
    const M = await wpLoad(), own = q.split(/\s+/).length <= 2 ? wpUrl(M, q) : '';
    if(PC[k] && !/[一-鿿]/.test(q)){ find.q = q; return grid(q, own, PC[k]); }
    if(own) grid(q, own, []); else { const res = C.querySelector('.res'); if(res) res.innerHTML = '<div class="mute">Finding pictures…</div>'; }
    let q2 = q, zh = '';
    if(/[一-鿿]/.test(q)){ zh = q; try{ const t = q.replace(/[^一-鿿]/g, ''), L0 = window.coeTr && coeTr.zh ? await coeTr.zh(t) : null; if(L0 && L0.length) q2 = String(L0[0]).toLowerCase(); }catch(e){} if(find.my !== my) return; }   /* 3474b: our own dictionary first (instant) */
    const r = await post({ fn: 'pics', q: q2 }, 8000); if(find.my !== my) return;
    if(zh && q2 !== q && r) r.en = r.en || q2;
    const L = r && r.ok && Array.isArray(r.hits) ? r.hits : [], en = r && r.en ? String(r.en) : '';
    if(en){ const own2 = en.split(/\s+/).length <= 2 ? wpUrl(M, en) : ''; PC[k] = L; find.q = q; return grid(en, own2, L, q); }   /* 3474b: 中文 → the English word, shown and searched */
    if(r && r.blocked){ find.q = q; const res = C && C.querySelector('.res'); if(res) res.innerHTML = '<div class="mute">This word is not suitable for class pictures.</div>'; return; }
    if(r && r.error === 'nokey'){ find.q = q; grid(q, own, []); const res = C && C.querySelector('.res'); if(res && !own) res.innerHTML = '<div class="mute">Photo search is being connected · only our own pictures for now.</div>'; return; }
    PC[k] = L; find.q = q; grid(q, own, L); }

  /* ---------- Video: time away is not flagged ---------- */
  let VID = 0;
  function video(q){ VID = Date.now(); log('video'); try{ window.open('https://www.youtube.com/results?search_query=' + encodeURIComponent(q || ''), '_blank', 'noopener'); }catch(e){} }

  /* ---------- left the class screen ---------- */
  /* 3513 (Misty 11:33: "if this is also in the app, it should be OK"): every app page that is on screen adds its time to one shared counter
     (coe.vt). Time the teacher spent on another app page (Talk of the Day, Games, Books, the app) is not "left the class screen";
     only the time outside the app (another tab or window) is flagged. */
  const VT = 'coe.vt', vtGet = () => { try{ return +localStorage.getItem(VT) || 0; }catch(e){ return 0; } };
  setInterval(() => { if(document.hidden) return; try{ localStorage.setItem(VT, String(vtGet() + 2000)); }catch(e){} }, 2000);
  let vt0 = 0;
  let away0 = 0, vid0 = false;
  function toast(t){ const el = document.createElement('div'); el.className = 'csm-toast'; el.setAttribute('role', 'status'); el.textContent = t; place(el); setTimeout(() => { try{ el.remove(); }catch(e){} }, 9000); }
  const mmss = s => s >= 60 ? Math.floor(s / 60) + ' min ' + (s % 60) + ' s' : s + ' s';
  if(PAGE !== 'homework') document.addEventListener('visibilitychange', () => {
    if(document.hidden){ away0 = Date.now(); vt0 = vtGet(); vid0 = !!VID && Date.now() - VID < 15000; return; }
    if(!away0) return; const all = Math.round((Date.now() - away0) / 1000), inApp = Math.min(all, Math.round((vtGet() - vt0) / 1000)), secs = Math.max(0, all - inApp), video = vid0; away0 = 0; vid0 = false; VID = 0;
    if(all < 10 || !tok()) return;
    post({ fn: 'away', secs, app: inApp, video }, 10000).then(r => { if(r && r.ok && r.counted) toast('You left the class screen for ' + mmss(secs) + ' during class. Use Say it simply or Picture instead · they keep you on screen.'); }); });
  window.addEventListener('pagehide', () => { if(document.hidden && away0 && tok()){ const secs = Math.round((Date.now() - away0) / 1000); const inApp = Math.min(secs, Math.round((vtGet() - vt0) / 1000)); if(secs - inApp >= 10) post({ fn: 'away', secs: secs - inApp, app: inApp, video: vid0, keep: 1 }, 3000); } });

  /* ---------- bar buttons ---------- */
  const BTN = [];
  function mk(cls, label, title, fn){ const b = document.createElement('button'); b.type = 'button'; if(cls) b.className = cls; b.dataset.csm = label; b.title = title; b.textContent = label;
    b.addEventListener('click', e => { e.preventDefault(); fn(); }); BTN.push(b); return b; }
  function buttons(cls){ if(PAGE === 'homework' || PAGE === 'writing') return [];   /* Give homework is not a class screen · Writing correction works on the student's own text (its bar is full) */
    return [
    mk(cls, 'Say it simply', 'Say it in easy English for the student, with a teaching strategy (no full Chinese in class)', () => { if(C && C.classList.contains('on') && MODE === 'say') return close(); open(''); }),
    mk(cls, 'Picture', 'Find a picture and show it big, without leaving the class screen', () => { if(C && C.classList.contains('on') && MODE === 'pic') return close(); picture(''); }) ]; }
  /* 3474 (Misty 9 Dec 11:28 "this feels crowded … perhaps just use icons?"): on a class bar (.coebar) the four language helpers
     (Translate, Look up, Say it simply, Picture) are one compact row of icon buttons; the name shows on hover and is read out by screen readers.
     Board, Games, Quiz keep their words. Headers outside the class bar keep their labels. */
  const IC = { tr: '<path d="M4 5h9M8 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8M13 21l4-9 4 9M14.5 18h5"/>', lk: '<circle cx="10" cy="10" r="6"/><path d="M15 15l5 5"/>',
    say: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', pic: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>' };
  const svg = k => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>';
  const st2 = document.createElement('style'); st2.textContent = '.coebar > button.csm-ic{min-width:44px;padding-left:0!important;padding-right:0!important;justify-content:center;gap:0}.coebar > button.csm-ic > .t{display:none!important}.coebar > button.csm-ic > svg{margin:0!important}.coebar > button.csm-ic + button.csm-ic{margin-left:-2px}';
  (document.head || document.documentElement).appendChild(st2);
  function iconize(){ document.querySelectorAll('.coebar > button[data-ctr], .coebar > button[data-clk], .coebar > button[data-csm]').forEach(b => {
      const k = b.dataset.ctr ? 'tr' : b.dataset.clk !== undefined && !b.dataset.csm ? 'lk' : b.dataset.csm === 'Picture' ? 'pic' : 'say';
      const name = k === 'tr' ? 'Translate · a word or short phrase' : k === 'lk' ? 'Look up' : k === 'pic' ? 'Picture' : 'Say it simply';
      if(b.classList.contains('csm-ic') && b.querySelector('svg')) return;
      b.classList.add('csm-ic'); b.innerHTML = svg(k) + '<span class="t">' + (k === 'tr' ? 'Translate' : name) + '</span>'; b.title = name; b.setAttribute('aria-label', name); }); }
  let iq = 0; const later = () => { if(iq) return; iq = requestAnimationFrame(() => { iq = 0; try{ iconize(); }catch(e){} }); };
  try{ new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true }); }catch(e){} later();

  /* ---------- 3514 (Misty 10 Dec 11:40, mock approved): class clock · wrap-up note (3 min for 25-min classes, 5 for longer) · Wrap up · Stars ----------
     All four sit on the class bar or float over the screen with data-nocopy, so "Copy this screen" and the parents' picture never show them.
     The only thing that reaches the parents' picture is one line, "Lucy earned 8 stars today!", when stars were given (Story Time). */
  const css3 = `.cso-h{margin-left:12px}.cso-h.cso-h1{margin-left:auto}.chd > .cso-h + .r,header > .cso-h + .r{margin-left:16px}
.cso{display:inline-flex;align-items:center;gap:6px;height:36px;border-radius:999px;padding:0 12px;font:600 14px Inter,system-ui,sans-serif;white-space:nowrap;flex:none;border:1px solid #CFE7EA;background:#F3FAFA;color:#0E6F68}
.cso.amber{background:#FFF7E8;border-color:#F2D49B;color:#7A4E0E}.cso svg{width:18px;height:18px;flex:none}
.cso-st{background:#FFF7E8;border-color:#F2D49B;color:#7A4E0E;padding:0 4px 0 12px}.cso-st .n{cursor:pointer;min-width:34px}.cso-st button{border:0;background:#FFE8A3;color:#7A4E0E;border-radius:999px;height:28px;padding:0 10px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}.cso-st button:hover{background:#FFDD7A}
.coebar.tight .cso .w{display:none}.cso-pk{background:#FFF1C9;border-color:#E0A100;color:#7A4E0E;cursor:pointer;font-weight:700;animation:csoPulse 1.6s ease-in-out 3}@keyframes csoPulse{50%{box-shadow:0 0 0 6px rgba(224,161,0,.25)}}
.cso-note{position:fixed;right:18px;top:84px;max-width:min(520px,calc(100vw - 36px));z-index:2147483000;display:flex;align-items:center;gap:14px;background:#FFF7E8;border:1px solid #F2D49B;border-radius:16px;padding:12px 16px;box-shadow:0 10px 26px rgba(0,0,0,.10);font:14px Inter,system-ui,sans-serif;color:#7A4E0E;max-width:min(620px,94vw)}
.cso-wnx{box-shadow:0 0 0 4px #FFE7A8!important}.cso-nx{border:1px solid #DDDAE6;background:#fff;color:#4A4566;border-radius:10px;height:36px;min-width:36px;padding:0 10px;font:700 16px Inter,system-ui,sans-serif;cursor:pointer;margin-right:6px}.cso-note b{font-size:15px}.cso-note button{border:0;border-radius:10px;height:36px;padding:0 14px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}.cso-note .go{background:#0E7C7B;color:#fff}.cso-note .no{background:transparent;color:#8A6A2E}
.cso-wu{position:fixed;inset:0;z-index:2147483001;background:rgba(43,34,83,.28);display:flex;align-items:flex-start;justify-content:center;padding-top:9vh}
.cso-wu .bx{width:min(640px,94vw);background:#fff;border-radius:20px;box-shadow:0 20px 50px rgba(43,34,83,.25);padding:20px 24px;font:14px Inter,system-ui,sans-serif;color:#2B2253}
.cso-wu .hd{display:flex;align-items:baseline;gap:10px}.cso-wu .hd b{font:600 24px 'COE Card Fredoka','Fredoka One',Inter,sans-serif}.cso-wu .hd span{color:#5E5A76}.cso-wu .x{margin-left:auto;border:0;background:none;font-size:22px;color:#8A93A0;cursor:pointer}
.cso-wu .sp{display:flex;gap:14px;align-items:center;border:1px solid #E4E1EE;border-radius:14px;padding:13px 16px;margin-top:10px}.cso-wu .sp.done{background:#F3FAFA;border-color:#CFE7EA}
.cso-wu .k{width:30px;height:30px;border-radius:50%;background:#E6F6F7;color:#0E6F68;display:flex;align-items:center;justify-content:center;font-weight:700;flex:none}.cso-wu .sp.done .k{background:#0E7C7B;color:#fff}
.cso-wu .sp div{flex:1}.cso-wu .sp b{font-size:16px}.cso-wu .sp small{display:block;color:#5E5A76;font-size:13.5px;margin-top:2px}
.cso-wu .sp button{border:1px solid #9FE1CB;background:#E4F6F6;color:#0E6F68;border-radius:10px;height:36px;padding:0 14px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer}.cso-wu .ft{font-size:13px;color:#5E5A76;margin-top:12px}
.cso-pop{position:fixed;z-index:2147483002;pointer-events:none;font:700 22px 'COE Card Fredoka','Fredoka One',Inter,sans-serif;color:#C98A12;animation:csoPop 1.1s ease-out forwards}
@keyframes csoPop{0%{opacity:0;transform:translateY(6px) scale(.8)}20%{opacity:1;transform:translateY(0) scale(1.1)}100%{opacity:0;transform:translateY(-36px) scale(1)}}
@media (prefers-reduced-motion:reduce){.cso-pop{animation:none;opacity:0}}`;
  { const s3 = document.createElement('style'); s3.textContent = css3; (document.head || document.documentElement).appendChild(s3); }
  const CLASSPG = PAGE !== 'homework' && PAGE !== 'writing' && PAGE !== 'class';
  let CN = null, cnAt = 0;
  const cnLoad = () => { if(!tok() || Date.now() - cnAt < 55000) return Promise.resolve(CN); cnAt = Date.now(); return post({ fn: 'classNow' }, 8000).then(r => { CN = r && r.ok && !r.none ? r : null; return CN; }).catch(() => CN); };
  const today = () => { const d = new Date(Date.now() + 8 * 36e5); return d.toISOString().slice(0, 10); };
  const SKEY = () => 'coe.stars.' + (CN && CN.code ? CN.code + '.' + String(CN.start || '').slice(0, 16) : today());
  const sGet = () => { try{ return +localStorage.getItem(SKEY()) || 0; }catch(e){ return 0; } };
  /* 3522: during a class on the schedule the count is also kept in the database (coe_class_stars), so it follows the teacher to another device */
  let sQ = 0, TOT = null; const sSave = n => { if(!CN || !tok()) return; clearTimeout(sQ); sQ = setTimeout(() => { post({ fn: 'stars', set: n }, 8000).then(r => { if(r && r.ok && r.total != null) TOT = r.total; takeBook(r); }); }, 600); };
  const sSet = n => { n = Math.max(0, n); try{ localStorage.setItem(SKEY(), String(n)); }catch(e){} sSave(n); };
  let sSynced = '';
  const sSync = () => { if(!CN || !tok() || sSynced === SKEY()) return; const k = SKEY(); sSynced = k; post({ fn: 'stars' }, 8000).then(r => { if(!r || !r.ok || r.none) return; takeBook(r); const here = sGet(); if(r.total != null) TOT = r.total - (r.n || 0) + Math.max(here, r.n || 0);
      if(r.n > here){ try{ localStorage.setItem(k, String(r.n)); }catch(e){} try{ paintStars(); }catch(e){} } else if(here > r.n) sSave(here); }); };
  /* Stars: Early Years and YLE only. A page can say who is in class with window.coeYoung() (Story Time: not a Teens story · Talk of the Day: Early Years or YLE). */
  const young = () => { if(!CLASSPG || /teen/i.test(location.pathname)) return false; try{ return typeof window.coeYoung === 'function' ? !!window.coeYoung() : true; }catch(e){ return true; } };
  const fmtT = iso => { try{ return new Date(iso).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Manila' }); }catch(e){ return ''; } };
  const ring = f => '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="3"/><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="56.5" stroke-dashoffset="' + (56.5 * (1 - f)).toFixed(1) + '" transform="rotate(-90 11 11)" stroke-linecap="round"/></svg>';
  let CLK = null, STAR = null, noted = '';
  function bar(){ return document.querySelector('.coebar'); }
  /* 3589 (Misty 12 Dec 23:03): the clock and the stars sit in the class header beside the student, when the screen shows one; otherwise on the bar as before */
  function head(){ try{ if(localStorage.getItem('coe.calm') === '0') return null; }catch(e){} const cb = bar(); if(!cb || !cb.getClientRects().length) return null;   /* only while the class bar is on screen (not on a list page) */
    return [...document.querySelectorAll('.chd, header')].find(h => { const r = h.getBoundingClientRect(); return h.offsetParent !== null && r.height >= 40 && r.top < 140 && r.width > 320; }) || null; }
  function mount(el){ if(!el) return; const h = head();
    if(h){ if(el.parentNode !== h){ el.classList.add('cso-h'); const r = h.querySelector(':scope > .r'); if(r) h.insertBefore(el, r); else h.appendChild(el); } h.querySelectorAll(':scope > .cso-h').forEach((c, i) => c.classList.toggle('cso-h1', i === 0)); return; }
    el.classList.remove('cso-h'); const b = bar(); if(!b) return; if(el.parentNode === b) return; const lv = b.querySelector(':scope > .lv'); if(lv && lv.nextSibling) b.insertBefore(el, lv.nextSibling); else b.appendChild(el); }
  /* 3811 (Misty 25 Dec 20:23 "this time is duplicated and repetitive"): while this clock is on screen the page's own clock shows only the time now, never a second "n min left" */
  function one3811(){ try{ document.documentElement.classList.toggle('coe-clk1', !!(CLK && CLK.isConnected && CLK.getClientRects().length)); }catch(e){} }
  if(CLASSPG){ const c1 = document.createElement('style'); c1.textContent = 'html.coe-clk1 #clkL,html.coe-clk1 .coe-clk > span{display:none!important}'
    /* 3811 (Misty 25 Dec 20:41 "the timer can be minimal … just for the teacher to be reminded"): plain small text; colour only near the end */
    + '.cso-clk:not(.amber){background:none;border-color:transparent;padding:0;font-weight:500;color:#5E5A76}.clk b,.coe-clk b{font-size:15px!important;font-weight:600!important;color:#5E5A76!important}.clk span:not(.warn):not(.over),.coe-clk span:not(.warn):not(.over){background:none!important;padding:0!important;font-weight:500!important;font-size:14px!important;color:#5E5A76!important}'; (document.head || document.documentElement).appendChild(c1); setInterval(one3811, 1000); }
  function paintClock(){ if(!CLASSPG) return; if(!CN || !CN.end){ if(CLK) CLK.remove(); CLK = null; try{ nextWrap(false); }catch(e){} return; }
    const end = new Date(CN.end).getTime(), start = new Date(CN.start).getTime(), now = Date.now(), left = Math.ceil((end - now) / 6e4);
    if(left < -2){ if(CLK) CLK.remove(); CLK = null; try{ nextWrap(false); }catch(e){} return; }
    if(!CLK){ CLK = document.createElement('span'); CLK.className = 'cso cso-clk'; CLK.setAttribute('data-nocopy', ''); CLK.setAttribute('data-layout-ok', 'class clock chip'); CLK.title = 'Class time from the schedule · tap to wrap up'; CLK.setAttribute('role', 'button'); CLK.tabIndex = 0; CLK.style.cursor = 'pointer';
      CLK.onclick = () => { log('wrap:open'); wrapUp(); }; CLK.onkeydown = e => { if(e.key === 'Enter'){ log('wrap:open'); wrapUp(); } }; }   /* 3545: the clock opens Wrap up any time */
    const WARN = 2;   /* 3604 (Misty 14 Dec 18:43 "make it 2 minutes only"): the wrap-up comes in the last 2 minutes (3545: was 3) */
    mount(CLK); CLK.classList.toggle('amber', left <= WARN); one3811();
    CLK.innerHTML = '<span>' + (left > 0 ? left + ' min left' : 'Time is up') + '</span>'; CLK.title = 'Ends ' + fmtT(CN.end) + ', tap to wrap up';
    const key = CN.code + '|' + CN.end; let wuo = false; try{ wuo = !!sessionStorage.getItem('coe.wuo.' + key); }catch(e){} try{ nextWrap(left <= WARN && left > -2 && !wuo); }catch(e){}
    if(left <= WARN && left > 0 && noted !== key){ try{ if(sessionStorage.getItem('coe.wu5.' + key)) { noted = key; return; } sessionStorage.setItem('coe.wu5.' + key, '1'); }catch(e){} noted = key; note5(left); } }
  /* 3604 (Misty 14 Dec 18:43 "teachers said they just ignore it", mock checked 20:00 "yes go ahead"): in the last 2 minutes the bar's Next
     button becomes Wrap up, so the teacher's next click opens it; a small › beside it still turns the page (the → key too). Once Wrap up has
     been opened for this class, Next is Next again. */
  let NXW = null;
  function nextBtn(){ const b = bar(); if(!b) return null; return [...b.querySelectorAll(':scope > button')].reverse().find(x => !x.classList.contains('cso-nx') && x.offsetParent !== null && /^\s*Next\b/i.test(x.__lab3604 || x.textContent || '')) || null; }
  function nextWrap(on){ const b = on ? nextBtn() : (NXW && NXW.b); if(!b){ return; }
    if(on){ if(NXW && NXW.b === b){ if(b.textContent !== 'Wrap up ›'){ NXW.lab = b.innerHTML; b.__lab3604 = b.textContent; b.innerHTML = 'Wrap up ›'; } return; } if(NXW) nextWrap(false); const lab = b.innerHTML, dis = b.disabled; b.__lab3604 = b.textContent; if(dis) b.disabled = false;   /* on the last page Next is off, Wrap up still works */ b.innerHTML = 'Wrap up ›'; b.classList.add('cso-wnx'); b.setAttribute('aria-label', 'Wrap up');
      const grab = e => { if(!b.classList.contains('cso-wnx') || e.__page3604) return; e.preventDefault(); e.stopImmediatePropagation(); log('wrap:open:next'); wrapUp(); };
      b.addEventListener('click', grab, true);
      const sm = document.createElement('button'); sm.type = 'button'; sm.className = 'cso-nx'; sm.title = 'Next page (→ key)'; sm.setAttribute('aria-label', 'Next page'); sm.setAttribute('data-nocopy', ''); sm.textContent = '›';
      if(dis) sm.disabled = true; sm.onclick = () => { b.classList.remove('cso-wnx'); try{ b.click(); }finally{ b.classList.add('cso-wnx'); } };
      b.parentNode.insertBefore(sm, b); NXW = { b, lab, grab, sm, dis }; return; }
    try{ b.removeEventListener('click', NXW.grab, true); b.innerHTML = NXW.lab; if(NXW.dis) b.disabled = true; b.classList.remove('cso-wnx'); b.removeAttribute('aria-label'); delete b.__lab3604; if(NXW.sm) NXW.sm.remove(); }catch(e){} NXW = null; }
  window.coeNextWrap3604 = nextWrap;
  function note5(left){ const n = document.createElement('div'); n.className = 'cso-note'; n.setAttribute('role', 'status'); n.setAttribute('data-nocopy', '');
    n.innerHTML = '<div style="flex:1"><b>' + left + ' minutes left · time to wrap up</b><div style="margin-top:2px;color:#8A6A2E">Picture for parents, homework and today\'s note, in one place.</div></div><button type="button" class="go">Wrap up</button><button type="button" class="no" hidden>Later</button>';
    place(n); log('wrap:shown'); n.querySelector('.go').onclick = () => { n.remove(); log('wrap:open'); wrapUp(); };   /* 3604 (Misty 14 Dec, mock checked "yes go ahead"): no Later · the note stays until Wrap up is opened */ n.querySelector('.no').onclick = () => { n.remove(); log('wrap:later'); }; }   /* 3545: stays until she taps it (it disappeared after 60 s, while she was still talking) · shown / open / later are counted */
  function paintStars(){ if(!young() || window.coeOwnStars){ if(STAR) STAR.remove(); STAR = null; return; }   /* 3530: Class Games has its own + Reward and star count, which feed this one total (no second star button) */
    if(!STAR){ STAR = document.createElement('span'); STAR.className = 'cso cso-st'; STAR.setAttribute('data-nocopy', ''); STAR.setAttribute('data-layout-ok', 'stars chip');
      STAR.innerHTML = '<span class="n" title="Stars today · tap to take one back" role="button" tabindex="0"></span><button type="button" title="Give a star (R)">+ Star</button>';
      STAR.querySelector('button').onclick = e => { e.preventDefault(); give(STAR.querySelector('button')); };
      const back = () => { if(sGet() > 0){ sSet(sGet() - 1); paintStars(); } }; STAR.querySelector('.n').onclick = back; STAR.querySelector('.n').onkeydown = e => { if(e.key === 'Enter') back(); }; }
    mount(STAR); STAR.querySelector('.n').textContent = '★ ' + sGet(); }
  function give(from){ sSet(sGet() + 1); paintStars(); log('star'); setTimeout(() => { try{ pickChip(); }catch(e){} }, 1500);
    try{ const r = (from || STAR).getBoundingClientRect(), p = document.createElement('div'); p.className = 'cso-pop'; p.setAttribute('data-nocopy', ''); p.textContent = '★ Great!'; p.style.left = (r.left + r.width / 2 - 40) + 'px'; p.style.top = (r.top - 34) + 'px'; place(p); setTimeout(() => p.remove(), 1200); }catch(e){} }
  document.addEventListener('keydown', e => { if(!(e.key === 'r' || e.key === 'R') || e.repeat || e.metaKey || e.ctrlKey || e.altKey || !STAR) return; const t = e.target; if(t && (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable)) return; e.preventDefault(); give(); });
  /* Wrap up: gathers what teachers already do after class · each button uses the page's own Copy, the app's Give homework and Today's lesson note */
  function parentsPic(){ if(PAGE === 'story'){ const cp = document.getElementById('cp'); if(cp){ cp.click(); setTimeout(() => { const b = document.getElementById('cp2'); if(b) b.click(); }, 250); return true; } }
    const id = PAGE === 'talk' ? 'bCopyP' : PAGE === 'books' ? 'pcopy' : ''; const b = id && document.getElementById(id); if(b){ b.click(); return true; } return false; }
  function wrapUp(){ try{ if(CN) sessionStorage.setItem('coe.wuo.' + CN.code + '|' + CN.end, '1'); document.querySelectorAll('.cso-note').forEach(x => x.remove()); }catch(e){} try{ nextWrap(false); }catch(e){} const old = document.querySelector('.cso-wu'); if(old) old.remove();
    const w = document.createElement('div'); w.className = 'cso-wu'; w.setAttribute('data-nocopy', ''); const n = sGet(), stu = CN && CN.student ? CN.student : '';
    const left = CN && CN.end ? Math.ceil((new Date(CN.end).getTime() - Date.now()) / 6e4) : null;
    const canPic = PAGE === 'story' || PAGE === 'talk' || PAGE === 'books';
    w.innerHTML = '<div class="bx" role="dialog" aria-label="Wrap up"><div class="hd"><b>Wrap up</b><span>' + esc(stu) + (left != null && left > 0 ? ' · ' + left + ' min left' : '') + (young() && n ? ' · ★ ' + n + ' stars' : '') + '</span><button type="button" class="x" aria-label="Close">×</button></div>'
      + (pending() >= 0 ? '<div class="sp" data-s="0" style="border-color:#F2D49B;background:#FFF7E0"><span class="k">🎁</span><div><b>' + LVN(pending()) + '! Choose a ' + (isKid() ? 'sticker' : 'badge') + '</b><small>The ' + (isKid() ? 'child says it in English' : 'learner says why') + ' · then it goes in the sticker book.</small></div><button type="button">Choose</button></div>' : '')
      + (canPic ? '<div class="sp" data-s="1"><span class="k">1</span><div><b>Picture for parents</b><small>' + (PAGE === 'books' ? 'Copies this page as a picture.' : 'The same English-only picture as the Copy button.') + (young() && n && PAGE === 'story' ? ' With Cuppy\'s star sticker: ' + n + ' star' + (n > 1 ? 's' : '') + '.' : '') + '</small></div><button type="button">Copy</button></div>' : '')
      + '<div class="sp" data-s="2"><span class="k">' + (canPic ? 2 : 1) + '</span><div><b>Homework</b><small>Opens Give homework in the app.</small></div><button type="button">Give</button></div>'
      + '<div class="sp" data-s="3"><span class="k">' + (canPic ? 3 : 2) + '</span><div><b>Today\'s note</b><small>Opens Today in the app, where the lesson note is.</small></div><button type="button">Write</button></div>'
      + '<div class="ft">Each step ticks when done. Closing this is fine: homework and the note stay on Today as always.</div></div>';
    place(w); const done = s => { const el = w.querySelector('.sp[data-s="' + s + '"]'); if(el) el.classList.add('done'); };
    w.querySelector('.x').onclick = () => w.remove(); w.addEventListener('click', e => { if(e.target === w) w.remove(); });
    const b0 = w.querySelector('.sp[data-s="0"] button'); if(b0) b0.onclick = () => { w.remove(); choose(); };
    const b1 = w.querySelector('.sp[data-s="1"] button'); if(b1) b1.onclick = () => { w.remove(); if(parentsPic()) log('wrap:pic'); };
    w.querySelector('.sp[data-s="2"] button').onclick = () => { done(2); log('wrap:hw'); try{ window.open(new URL('../homework/', location.href).href, 'coehw'); }catch(e){} };
    w.querySelector('.sp[data-s="3"] button').onclick = () => { done(3); log('wrap:note'); try{ window.open(new URL('../app.html', location.href).href, 'coeapp'); }catch(e){} }; }
  /* 3524 (Misty 13:10, A + B) · 3525: one sticker book with the homework book's levels; each level brings a Cuppy sticker. One drawing for every parents' picture:
     the stars and "N more stars for a new Cuppy sticker", or, on the day a sticker is unlocked, the new sticker. */
  const STK = [['Pilot','2708'],['Chef','1f373'],['Astronaut','1f680'],['Artist','1f3a8'],['Footballer','26bd'],['Singer','1f3a4'],['Scientist','1f52c'],['Reader','1f4da'],['Explorer','1f9ed'],['Gardener','1f33b'],['Detective','1f50d'],['Builder','1f528'],['Doctor','1fa7a'],['Firefighter','1f692'],['Swimmer','1f3ca'],['Violinist','1f3bb'],['Baker','1f9c1'],['Traveller','1f9f3'],['Photographer','1f4f7'],['Champion','1f3c5']];
  const PICS = {}; const pic = code => PICS[code] || (PICS[code] = new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); setTimeout(() => { if(!i.complete){ delete PICS[code]; ok(null); } }, 2500); i.src = /\//.test(code) ? code : new URL('../games/pics/' + code + '.svg', ME).href; }));
  /* 3528 (Misty 13:47): our own Cuppy stickers, not phone emojis: Cuppy acts out the word (games/cuppy/w) or the praise (games/cuppy/p) */
  const SLUG = w => String(w).toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
  const CW = w => new URL('../games/cuppy/w/' + SLUG(w) + '.svg?v=3528', ME).href, CPR = w => new URL('../games/cuppy/p/' + SLUG(w) + '.svg?v=3528', ME).href, CB = w => new URL('../games/cuppy/b/' + SLUG(w) + '.svg?v=3528', ME).href;
  const PRAISE = () => { if(PAGE === 'books' || PAGE === 'story') return 'Super Reader'; if(PAGE === 'talk') return 'Brave Speaker'; if(PAGE === 'writing') return 'Star Writer'; if(PAGE === 'homework') return 'Homework Hero';
    const L = ['Great Job!', 'Good Listener', 'Never Give Up', 'Kind Friend']; return L[Math.floor((Date.now() + 8 * 36e5) / 864e5) % L.length]; };
  const sTotal = () => { const n = sGet(); return TOT == null ? null : Math.max(TOT, n); };
  /* 3525 (Misty 13:17 "merge them"): ONE sticker book · homework stickers + class stars, the homework book's levels:
     Bronze Star 10, Silver Star 25, Gold Star 50, Super Star 100, then Star Level 2 at 150, 3 at 200 … · each level also brings a Cuppy sticker (Pilot, Chef …) */
  const LVL = n => { const L = [[10, 'Bronze Star', '#B87333'], [25, 'Silver Star', '#9AA3AE'], [50, 'Gold Star', '#E0A100'], [100, 'Super Star', '#5B4FC4']]; for(let i = 0; i < 400; i++) L.push([150 + 50 * i, 'Star Level ' + (i + 2), '#00707A']);
    let k = -1; L.forEach((x, i) => { if(n >= x[0]) k = i; }); return { k, cur: L[k] || null, next: L[k + 1], prevAt: k >= 0 ? L[k][0] : 0 }; };
  function spec(nm){ const n = young() ? sGet() : 0; if(!n) return null; nm = String(nm || (CN && CN.student) || '').trim(); const tot = sTotal();
    const pr = PRAISE(), base = { n, nm, praise: CPR(pr), text: pr.replace(/!$/, '') + (nm ? ', ' + nm : '') + '! ' + n + ' star' + (n > 1 ? 's' : '') + ' today', t1: pr.replace(/!$/, '') + (nm ? ', ' + nm : '') + '!', t2: n + ' star' + (n > 1 ? 's' : '') + ' today' };
    if(tot == null) return base;
    const now = LVL(tot), before = LVL(tot - n);
    if(now.k > before.k && now.cur){ const pk = (typeof PICKS !== 'undefined' ? PICKS : []).find(p => +p.level === now.k);   /* 3526: the sticker the child chose, and what they said */
      if(pk){ const c = pk.kind === 'badge' ? CB(pk.item) : CW(pk.item); return Object.assign(base, { fresh: ['', c], badge: now.cur[2], text: (nm || 'You') + ' reached ' + now.cur[1] + '! Chose: ' + pk.item, t1: (nm || 'You') + ' reached ' + now.cur[1] + '!', t2: 'Chose: ' + pk.item, sub: pk.said ? 'Said: “' + pk.said + '”' : tot + ' in the sticker book' }); }
      return Object.assign(base, { fresh: ['', CPR('Great Job!')], badge: now.cur[2], text: (nm || 'You') + ' reached ' + now.cur[1] + '!', t1: (nm || 'You') + ' reached ' + now.cur[1] + '!', t2: '', sub: 'A new sticker to choose · ' + tot + ' in the sticker book' }); }
    const left = now.next[0] - tot, span = now.next[0] - now.prevAt;
    return Object.assign(base, { sub: tot + ' in the sticker book · ' + left + ' more to ' + now.next[1], frac: (tot - now.prevAt) / span }); }
  const SP = new Path2D('M50 6l13 27 30 4-22 21 6 30-27-15-27 15 6-30-22-21 30-4z');
  async function prep(nm){ const sp = spec(nm); if(sp && sp.fresh && sp.fresh[1]) sp.img = await pic(sp.fresh[1]); else if(sp && sp.praise) sp.pim = await pic(sp.praise); return sp; }
  /* draws the gold sticker (and the progress bar) with its left edge at x and its middle at ym; u = picture width / 1240 */
  /* 3539 (Misty 20:08 "is this design really like this?"): a real sticker, not a squeezed pill — Cuppy as a round die-cut sticker overlapping the
     left end, the praise and name on the first line, the stars and the sticker-book progress on the second line; text gets smaller to fit,
     never squashed. Height ph (84 at 1240 px wide). Pages give it its own row (CoeCuppy.sign, reader). */
  function draw(g, sp, x, ym, maxW, u){ if(!sp) return 0; g.save(); const F = '"COE Card Fredoka","Fredoka One","Fredoka",system-ui,sans-serif', IN = 'Inter,system-ui,sans-serif';
    const ph = Math.round(84 * u), D = Math.round(100 * u), py = ym - ph / 2, img = sp.fresh ? sp.img : sp.pim;
    const t1 = sp.t1 || sp.text || '', t2 = sp.t2 || '', sub = sp.sub || '', k = sp.fresh ? 0 : (sp.n <= 5 ? sp.n : 1), ss = Math.round(22 * u), gap = Math.round(4 * u);
    const fit = (txt, w0, wt, font, max) => { let z = w0; for(; z > Math.round(w0 * 0.6); z--){ g.font = wt + ' ' + z + 'px ' + font; if(g.measureText(txt).width <= max) break; } return z; };
    const tx = x + D + Math.round(14 * u), room = Math.max(Math.round(200 * u), maxW - (D + Math.round(14 * u)) - Math.round(26 * u));
    const z1 = fit(t1, Math.round(30 * u), '600', F, room);
    const starsW = k ? k * ss + (k - 1) * gap + Math.round(8 * u) : 0, more = '';
    const l2 = [t2, sub].filter(Boolean).join('  ·  '); const z2 = fit(more + l2, Math.round(18 * u), '600', IN, room - starsW);
    g.font = '600 ' + z1 + 'px ' + F; const w1 = g.measureText(t1).width; g.font = '600 ' + z2 + 'px ' + IN; const w2 = starsW + g.measureText(more + l2).width;
    const barW = sp.frac != null && !sp.fresh ? Math.min(Math.round(220 * u), Math.max(0, room - Math.max(w1, w2) - Math.round(24 * u))) : 0;
    const pw = Math.min(maxW, D + Math.round(14 * u) + Math.max(w1, w2) + (barW ? barW + Math.round(24 * u) : 0) + Math.round(28 * u)), pxl = x + Math.round(D / 2);
    g.fillStyle = '#FFF7E0'; g.beginPath(); g.roundRect ? g.roundRect(pxl, py, pw - D / 2, ph, ph / 2) : g.rect(pxl, py, pw - D / 2, ph); g.fill();
    g.setLineDash([Math.round(9 * u), Math.round(6 * u)]); g.strokeStyle = '#E0A800'; g.lineWidth = Math.max(2, Math.round(3 * u)); g.stroke(); g.setLineDash([]);
    /* the sticker: white die-cut circle, gold (or level colour) ring, soft shadow */
    const cx = x + D / 2; g.save(); g.shadowColor = 'rgba(43,34,83,.18)'; g.shadowBlur = Math.round(8 * u); g.shadowOffsetY = Math.round(3 * u); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, ym, D / 2, 0, Math.PI * 2); g.fill(); g.restore();
    g.strokeStyle = sp.fresh && sp.badge ? sp.badge : '#E0A800'; g.lineWidth = Math.max(3, Math.round(5 * u)); g.beginPath(); g.arc(cx, ym, D / 2 - Math.round(3 * u), 0, Math.PI * 2); g.stroke();
    if(img){ const s = D * 0.8; g.drawImage(img, cx - s / 2, ym - s / 2, s, s); }
    g.textBaseline = 'middle'; g.fillStyle = '#2B2253'; g.font = '600 ' + z1 + 'px ' + F; g.fillText(t1, tx, ym - Math.round(15 * u));
    let lx = tx; const y2 = ym + Math.round(20 * u);
    for(let i = 0; i < k; i++){ g.save(); g.translate(lx, y2 - ss / 2); g.scale(ss / 100, ss / 100); g.fillStyle = '#FACC15'; g.strokeStyle = '#D99A00'; g.lineWidth = 8; g.lineJoin = 'round'; g.fill(SP); g.stroke(SP); g.restore(); lx += ss + gap; }
    if(k) lx += Math.round(4 * u); g.font = '600 ' + z2 + 'px ' + IN; g.fillStyle = '#8A5A12'; g.fillText(more + l2, lx, y2);
    if(barW){ const bh = Math.round(10 * u), bx = x + pw - Math.round(28 * u) - barW, by = ym - bh / 2; g.fillStyle = '#F3E6BF'; g.beginPath(); g.roundRect ? g.roundRect(bx, by, barW, bh, bh / 2) : g.rect(bx, by, barW, bh); g.fill();
      if(sp.frac > 0){ g.fillStyle = '#FACC15'; g.beginPath(); g.roundRect ? g.roundRect(bx, by, Math.max(bh, barW * Math.min(1, sp.frac)), bh, bh / 2) : g.rect(bx, by, barW * sp.frac, bh); g.fill(); } }
    g.restore(); return pw; }
  draw.h = 108;   /* the height a page should give it, at 1240 px wide (sticker 100 + room) */

  /* ---------- 3526 (Misty 13:29, mocks approved): choose your sticker / skill badge on a level day ----------
     Children: 4 word stickers (Cambridge Young Learners words, Twemoji pictures), each from a different group; the child chooses by SAYING it in English,
     saying more at each level. Teens and adults: 4 skill badges; they say why, set a goal, give evidence … Saved in the one sticker book (coe-hw "pick"). */
  const HW = API.replace(/coe-tr$/, 'coe-hw');
  const hwPost = b => fetch(HW, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ token: tok() }, b)) }).then(r => r.json()).catch(() => null);
  const WG = [['Animals', [['panda','1f43c'],['tiger','1f42f'],['rabbit','1f430'],['monkey','1f412'],['elephant','1f418'],['giraffe','1f992'],['horse','1f434'],['duck','1f986']]],
    ['Sea', [['dolphin','1f42c'],['fish','1f41f'],['turtle','1f422'],['crab','1f980'],['octopus','1f419'],['shell','1f41a'],['penguin','1f427'],['ship','1f6a2']]],
    ['Food', [['dumplings','1f95f'],['noodles','1f35c'],['rice','1f35a'],['egg','1f95a'],['pizza','1f355'],['burger','1f354'],['bread','1f35e'],['soup','1f372']]],
    ['Fruit and sweets', [['watermelon','1f349'],['apple','1f34e'],['banana','1f34c'],['grapes','1f347'],['ice cream','1f366'],['cake','1f382'],['candy','1f36c'],['lemon','1f34b']]],
    ['Festivals', [['lantern','1f3ee'],['dragon','1f409'],['dragon boat','1f6a3'],['kite','1fa81'],['fireworks','1f386'],['red envelope','1f9e7'],['snowman','26c4'],['present','1f381']]],
    ['Sport and play', [['ball','26bd'],['bike','1f6b2'],['skateboard','1f6f9'],['swimming','1f3ca'],['basketball','1f3c0'],['tennis','1f3be'],['yo-yo','1fa80'],['mountain','26f0']]],
    ['Make and music', [['paint','1f3a8'],['crayon','1f58d'],['guitar','1f3b8'],['drum','1f941'],['piano','1f3b9'],['camera','1f4f7'],['robot','1f916'],['blocks','1f9f1']]],
    ['School', [['book','1f4d6'],['pencil','270f'],['bag','1f392'],['ruler','1f4cf'],['computer','1f4bb'],['scissors','2702'],['notebook','1f4d3'],['globe','1f30f']]],
    ['Transport', [['bus','1f68c'],['train','1f686'],['plane','2708'],['boat','26f5'],['car','1f697'],['rocket','1f680'],['ship','1f6a2'],['bike','1f6b2']]],
    ['Weather and nature', [['sun','2600'],['rainbow','1f308'],['flower','1f33b'],['tree','1f333'],['moon','1f319'],['star','2b50'],['cloud','2601'],['leaf','1f343']]],
    ['Clothes', [['hat','1f452'],['T-shirt','1f455'],['shoes','1f45f'],['scarf','1f9e3'],['glasses','1f453'],['jacket','1f9e5'],['dress','1f457'],['socks','1f9e6']]],
    ['Places', [['park','1f3de'],['beach','1f3d6'],['farm','1f69c'],['museum','1f3db'],['space','1fa90'],['castle','1f3f0'],['tent','26fa'],['mountain','26f0']]]];
  /* festival stickers come first in season (Manila date) */
  const SEASON = () => { const m = new Date(Date.now() + 8 * 36e5).getUTCMonth() + 1; return m === 12 ? ['snowman','present'] : m <= 2 ? ['lantern','red envelope','dumplings','fireworks'] : m === 6 ? ['dragon boat'] : m === 9 || m === 10 ? ['lantern'] : []; };
  const SB2 = [['Confident Speaker','1f5e3','speaks up and keeps talking'],['Word Builder','1f4da','uses new words every class'],['Clear Writer','270d','writes clear, correct sentences'],['Sharp Listener','1f442','understands fast speech'],
    ['Grammar Pro','1f9e0','fewer mistakes each week'],['Idea Maker','1f4a1','gives reasons and examples'],['Culture Explorer','1f30f','talks about China and the world'],['Film and Music English','1f3ac','learns from songs and films'],
    ['Travel English','2708','ready for trips abroad'],['Work English','1f4bb','meetings, email, interviews'],['Exam Ready','1f4dd','KET · PET · IELTS skills'],['Streak Keeper','1f525','never misses homework']];
  const LVN = k => k < 0 ? '' : ['Bronze Star', 'Silver Star', 'Gold Star', 'Super Star'][k] || ('Star Level ' + (k - 2));
  const LVC = k => ['#B87333', '#9AA3AE', '#E0A100', '#5B4FC4'][k] || '#00707A';
  const SAYY = (k, w) => [w + '!', 'I like the ' + w + '.', 'I like the ' + w + ' because …', 'Which one do you like?', 'A mini story about the ' + w + '.'][Math.min(k, 4)];
  const ASKY = k => ['Say the word!', 'Say: “I like the ___.”', 'Give a reason: “I like the ___ because …”', 'Ask your teacher: “Which one do you like?”', 'Tell a mini story about it (2–3 sentences).'][Math.min(k, 4)];
  const ASKT = k => ['Say why you chose it.', 'Set a goal for this month.', 'Give evidence: what you can do now that you could not before.', 'Teach your teacher one thing (1 minute).', 'Give a 1–2 minute talk about it.'][Math.min(k, 4)];
  let BAND = '', PICKS = [], SCODE = '';
  const takeBook = r => { if(!r || !r.ok) return; if(r.band != null) BAND = r.band; if(Array.isArray(r.picks)) PICKS = r.picks; if(r.code) SCODE = r.code; try{ pickChip(); }catch(e){} };
  const isKid = () => BAND ? BAND === 'young' : young();
  const pending = () => { const tot = sTotal(); if(tot == null || !SCODE) return -1; const k = LVL(tot).k; for(let i = 0; i <= k; i++) if(!PICKS.some(p => +p.level === i)) return i; return -1; };
  let PCHIP = null;
  function pickChip(){ const lv = pending(); if(lv < 0){ if(PCHIP) PCHIP.remove(); PCHIP = null; return; }
    if(!PCHIP){ PCHIP = document.createElement('button'); PCHIP.type = 'button'; PCHIP.className = 'cso cso-pk'; PCHIP.setAttribute('data-nocopy', ''); PCHIP.onclick = () => choose(); }
    PCHIP.textContent = '🎁 ' + LVN(lv) + ' · choose a ' + (isKid() ? 'sticker' : 'badge'); mount(PCHIP); }
  function choose(){ const lv = pending(); if(lv < 0) return; const kid = isKid(), nm = (CN && CN.student) || '';
    const old = document.querySelector('.cso-ch'); if(old) old.remove();
    const w = document.createElement('div'); w.className = 'cso-wu cso-ch'; w.setAttribute('data-nocopy', '');
    let grp = '', off = 0, sel = null;
    const used = new Set(PICKS.map(p => String(p.item)));
    const four = () => { if(!kid) { const L = SB2.filter(b => !used.has(b[0])); const pref = BAND === 'adult' ? ['Work English','Exam Ready','Travel English'] : ['Exam Ready','Film and Music English','Culture Explorer'];
        L.sort((a, b) => (pref.indexOf(b[0]) > -1) - (pref.indexOf(a[0]) > -1)); const r = L.slice(off, off + 4); return r.length ? r : L.slice(0, 4); }
      if(grp){ const G = WG.find(g => g[0] === grp); const L = G[1].filter(x => !used.has(x[0])); return L.slice(off % Math.max(1, L.length)).concat(L).slice(0, 4).map(x => x.concat([grp])); }
      const seas = SEASON(), out = []; WG.forEach(g => g[1].forEach(x => { if(seas.includes(x[0]) && !used.has(x[0]) && out.length < 1) out.push(x.concat([g[0]])); }));
      const gs = WG.map((g, i) => WG[(i + off * 4 + lv * 5) % WG.length]).filter(g => !out.some(o => o[2] === g[0]));
      for(const g of gs){ if(out.length >= 4) break; const L = g[1].filter(x => !used.has(x[0]) && !out.some(o => o[0] === x[0])); if(L.length) out.push(L[(off + lv) % L.length].concat([g[0]])); } return out; };
    const img = c => new URL('../games/pics/' + c + '.svg', ME).href;
    const paint = () => { const L = four(); sel = null;
      w.innerHTML = '<div class="bx" role="dialog" aria-label="Choose" style="width:min(820px,96vw)"><div class="hd"><b>🎉 ' + esc(nm || (kid ? 'You' : 'You')) + ' reached ' + LVN(lv) + '!</b><button type="button" class="x" aria-label="Close">×</button></div>'
        + '<div style="font:600 18px Inter,system-ui,sans-serif;color:#0E6F68;margin-top:4px">' + (kid ? 'Which sticker do you like? ' + esc(ASKY(lv)) : 'Choose your next badge. ' + esc(ASKT(lv))) + '</div>'
        + '<div class="chs" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:16px">' + L.map((x, i) => '<button type="button" data-i="' + i + '" style="border:2px solid #E4E1EE;background:#fff;border-radius:18px;padding:14px 8px;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;font:inherit">'
          + '<span style="width:' + (kid ? 118 : 84) + 'px;height:' + (kid ? 118 : 84) + 'px;border-radius:' + (kid ? '50%' : '18px') + ';background:' + (kid ? '#fff' : '#F3FAFA') + ';border:3px solid ' + LVC(lv) + ';display:flex;align-items:center;justify-content:center"><img alt="" src="' + (kid ? CW(x[0]) : CB(x[0])) + '" style="width:' + (kid ? 104 : 64) + 'px;height:' + (kid ? 104 : 70) + 'px"></span>'
          + '<b style="font:600 ' + (kid ? 22 : 16) + 'px \'COE Card Fredoka\',\'Fredoka One\',sans-serif;color:#2B2253">' + esc(x[0]) + '</b><small style="font-size:11.5px;color:#8A93A0">' + esc(kid ? x[2] : x[2]) + '</small></button>').join('') + '</div>'
        + (lv >= 2 || !kid ? '<input class="sd" placeholder="What did ' + (kid ? 'the child' : 'the learner') + ' say? (optional)" style="margin-top:14px;width:100%;box-sizing:border-box;border:1px solid #D7DDE3;border-radius:10px;padding:9px 11px;font:15px Inter,system-ui,sans-serif">' : '')
        + '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">'
        + (kid ? '<button type="button" class="hr" style="border:1px solid #9FE1CB;background:#E4F6F6;color:#0E6F68;border-radius:10px;height:38px;padding:0 14px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer">🔊 Hear the words</button>' : '')
        + '<button type="button" class="ot" style="border:1px solid #9FE1CB;background:#fff;color:#0E6F68;border-radius:10px;height:38px;padding:0 14px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer">Show 4 others</button>'
        + (kid ? '<select class="gp" style="border:1px solid #9FE1CB;border-radius:10px;height:38px;padding:0 10px;font:600 14px Inter,system-ui,sans-serif;color:#0E6F68"><option value="">Pick a group</option>' + WG.map(g => '<option' + (g[0] === grp ? ' selected' : '') + '>' + esc(g[0]) + '</option>').join('') + '</select>' : '')
        + '<button type="button" class="ok" disabled style="border:0;background:#0E7C7B;color:#fff;border-radius:10px;height:38px;padding:0 16px;font:700 14px Inter,system-ui,sans-serif;cursor:pointer;opacity:.5">' + (kid ? 'Said it ✓ · Add to the sticker book' : 'Said it ✓ · Add the badge') + '</button></div></div>';
      w.querySelector('.x').onclick = () => w.remove();
      w.querySelectorAll('.chs button').forEach(b => b.onclick = () => { sel = L[+b.dataset.i]; w.querySelectorAll('.chs button').forEach(y => { y.style.borderColor = y === b ? '#E0A100' : '#E4E1EE'; y.style.background = y === b ? '#FFF7E0' : '#fff'; }); const ok = w.querySelector('.ok'); ok.disabled = false; ok.style.opacity = 1; if(kid) speak(sel[0]); });
      const hr = w.querySelector('.hr'); if(hr) hr.onclick = () => L.forEach((x, i) => setTimeout(() => speak(x[0]), i * 1200));
      w.querySelector('.ot').onclick = () => { off++; paint(); };
      const gp = w.querySelector('.gp'); if(gp) gp.onchange = () => { grp = gp.value; off = 0; paint(); };
      w.querySelector('.ok').onclick = async () => { if(!sel) return; const sd = (w.querySelector('.sd') || {}).value || ''; const said = String(sd).trim() || (kid ? SAYY(lv, sel[0]) : '');
        const b = w.querySelector('.ok'); b.disabled = true; b.textContent = 'Saving…';
        const r = await hwPost({ op: 'pick', code: SCODE, level: lv, kind: kid ? 'sticker' : 'badge', item: sel[0], said });
        if(r && r.ok){ PICKS = PICKS.filter(p => +p.level !== lv).concat([{ level: lv, kind: kid ? 'sticker' : 'badge', item: sel[0], said, code1: sel[1] }]); log('pick'); w.remove(); toast((kid ? 'Sticker' : 'Badge') + ' added: ' + sel[0] + ' ✓'); pickChip(); }
        else { b.disabled = false; b.textContent = 'Could not save · try again'; } }; };
    paint(); place(w); }
  function speak(t){ try{ const u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} }
  const codeOf = item => { for(const g of WG) for(const x of g[1]) if(x[0] === item) return x[1]; const b = SB2.find(x => x[0] === item); return b ? b[1] : ''; };
  window.CoeStars = { n: () => young() ? sGet() : 0, add: k => { sSet(sGet() + (k || 1)); log('star'); setTimeout(() => { try{ pickChip(); }catch(e){} }, 1500); }, who: () => (CN && CN.student) || '', spec, prep, draw, total: sTotal, choose: () => choose() };
  window.coeWrapUp = wrapUp;
  if(CLASSPG){ const tick = () => { cnLoad().then(() => { try{ sSync(); paintClock(); paintStars(); }catch(e){} }); };
    tick(); setInterval(tick, 15000); try{ new MutationObserver(() => { if(CLK && !CLK.isConnected) mount(CLK); if(STAR && !STAR.isConnected) mount(STAR); if(!STAR && young() && !window.coeOwnStars && bar()) paintStars(); if(!CLK && CN && bar()) paintClock(); }).observe(document.body, { childList: true, subtree: true }); }catch(e){}
    /* 3589: the class view opens and closes by body's class · move the clock and stars between the header and the bar at once */
    try{ let was = ''; new MutationObserver(() => { const now = document.body.className; if(now === was) return; was = now; [CLK, STAR, PCHIP].forEach(x => { try{ if(x && x.isConnected) mount(x); }catch(e){} }); one3811(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); addEventListener('resize', () => [CLK, STAR, PCHIP].forEach(x => { try{ if(x && x.isConnected) mount(x); }catch(e){} })); }catch(e){} }
  window.coeSimple = { buttons, open, picture, close, big };
})();
