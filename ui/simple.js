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
  window.coeSimple = { buttons, open, picture, close, big };
})();
