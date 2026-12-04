/* 3341 (Misty 4 Dec 19:10–19:15): Look up a word in class without leaving the screen — meaning, example, similar words, opposites,
   and an "Oxford" button that opens the official Oxford Learner's page in a small window beside the class.
   Words come from our own files (/dict/wn/, built from Princeton WordNet with hand-checked lists for everyday words; /dict/en/ for sound and Chinese),
   so nothing runs in the background: a small file is fetched only when a word is looked up and kept for the visit (at most 40 files, then the oldest is dropped).
   coeLook.button() → a "Look up" button for a page's bar     coeLook.open(word) → the card with that word */
(function(){
  if(window.coeLook) return;
  const ME = document.currentScript && document.currentScript.src || location.href, BASE = new URL('../dict/', ME).href;
  const css = `
.clk{position:fixed;z-index:2147483001;right:16px;top:76px;width:360px;max-width:calc(100vw - 24px);max-height:calc(100vh - 100px);display:none;flex-direction:column;background:#fff;border:1px solid #E3E8EC;border-radius:16px;box-shadow:0 10px 30px rgba(43,34,83,.16);font-family:"COE Card Inter",Inter,system-ui,sans-serif;color:#2B2253;overflow:hidden}
.clk.on{display:flex}.clk *{box-sizing:border-box}[data-clk].on{background:#E4F6F6!important;border-color:#9FE1CB!important;color:#0E6F68!important}
.clk .hd{display:flex;align-items:center;gap:8px;padding:10px 12px 6px 14px;cursor:move;user-select:none;touch-action:none}
.clk .hd b{font-size:14px;font-weight:700}.clk .hd i{font-style:normal;font-size:12px;color:#8A93A0}
.clk .x{margin-left:auto;border:0;background:transparent;font-size:20px;line-height:1;color:#8A93A0;cursor:pointer;padding:2px 6px;border-radius:8px}.clk .x:hover{background:#F2F4F6}
.clk form{display:flex;gap:6px;padding:0 12px 10px}
.clk input{flex:1;min-width:0;height:38px;border:1px solid #D7DDE3;border-radius:10px;padding:0 12px;font:inherit;font-size:15px;color:#2B2253;outline:none}.clk input:focus{border-color:#00B5B9;box-shadow:0 0 0 3px rgba(0,181,185,.15)}
.clk form button{height:38px;border:0;border-radius:10px;background:#2B2253;color:#fff;font:inherit;font-size:14px;font-weight:700;padding:0 14px;cursor:pointer}
.clk .bd{overflow:auto;padding:0 14px 14px}
.clk .w{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.clk .w b{font-size:26px;font-weight:800;letter-spacing:-.01em}
.clk .lv{font-size:11px;font-weight:700;border-radius:999px;padding:3px 9px;background:#E8F1FB;color:#1D4E89}
.clk .ph{font-size:13px;color:#5C6573;display:flex;align-items:center;gap:6px;margin:2px 0 6px;flex-wrap:wrap}
.clk .snd{display:inline-flex;align-items:center;gap:4px;border:1px solid #E3E8EC;background:#fff;border-radius:999px;padding:3px 9px;font:inherit;font-size:12px;font-weight:600;color:#2B2253;cursor:pointer}.clk .snd:hover{background:#F2FAFA}
.clk .zh{font-size:14px;color:#0E6F68;margin:0 0 8px;line-height:1.5}
.clk .ms{margin:0;padding:0;list-style:none}.clk .ms li{padding:8px 0;border-top:1px solid #F0F2F4;font-size:14px;line-height:1.45}
.clk .ms em{font-style:normal;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#8A93A0;margin-right:6px}
.clk .ms q{display:block;quotes:none;color:#5C6573;font-style:italic;margin-top:3px}.clk .ms q::before{content:'e.g. ';font-style:normal;color:#A0A7B1}
.clk h4{margin:12px 0 6px;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6FAEB4}
.clk .ch{display:flex;flex-wrap:wrap;gap:6px}.clk .ch button{border:1px solid #CBE7E9;background:#F2FAFA;color:#00555C;border-radius:999px;padding:5px 11px;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.clk .ch.op button{border-color:#F3D3B5;background:#FFF6EE;color:#8A4B12}.clk .ch button:hover{filter:brightness(.97)}
.clk .ox{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:14px;height:40px;border-radius:12px;border:1px solid #1D4E89;background:#fff;color:#1D4E89;font:inherit;font-size:14px;font-weight:700;cursor:pointer}.clk .ox:hover{background:#F1F6FC}
.clk .nf{font-size:14px;color:#5C6573;padding:6px 0}.clk .src{font-size:11px;color:#A0A7B1;margin-top:10px}`;
  const st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const SPK = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  const POS = { n: 'noun', v: 'verb', a: 'adjective', r: 'adverb' };

  /* files: fetched only when needed, at most 40 kept, never polled */
  const SH = new Map();
  const shard = path => { if(SH.has(path)){ const p = SH.get(path); SH.delete(path); SH.set(path, p); return p; }
    const p = fetch(BASE + path).then(r => r.ok ? r.json() : {}).catch(() => { SH.delete(path); return {}; }); SH.set(path, p);
    if(SH.size > 40) SH.delete(SH.keys().next().value); return p; };
  const keyOf = w => { const s = w.toLowerCase().replace(/[^a-z]/g, ''); return (s.length >= 2 ? s.slice(0, 2) : (s + '_').slice(0, 2)) || '__'; };
  function forms(lo){ const t = [lo];
    if(/ies$/.test(lo)) t.push(lo.slice(0, -3) + 'y'); if(/es$/.test(lo)) t.push(lo.slice(0, -2)); if(/s$/.test(lo)) t.push(lo.slice(0, -1));
    if(/ied$/.test(lo)) t.push(lo.slice(0, -3) + 'y'); if(/ed$/.test(lo)) t.push(lo.slice(0, -2), lo.slice(0, -1)); if(/(.)\1ed$/.test(lo)) t.push(lo.slice(0, -3));
    if(/ing$/.test(lo)) t.push(lo.slice(0, -3), lo.slice(0, -3) + 'e'); if(/(.)\1ing$/.test(lo)) t.push(lo.slice(0, -4));
    if(/er$/.test(lo)) t.push(lo.slice(0, -2), lo.slice(0, -1)); if(/est$/.test(lo)) t.push(lo.slice(0, -3), lo.slice(0, -2)); if(/ier$/.test(lo)) t.push(lo.slice(0, -3) + 'y'); if(/iest$/.test(lo)) t.push(lo.slice(0, -4) + 'y');
    return t.filter(x => x.length >= 2); }
  async function find(w){ const lo = String(w || '').trim().toLowerCase().replace(/^[^a-z]+|[^a-z-]+$/g, ''); if(!lo) return null;
    for(const f of forms(lo)){ const d = await shard('wn/' + keyOf(f) + '.json'); if(d[f]) return { w: f, from: f !== lo ? lo : '', e: d[f] };
      const en = await shard('en/' + keyOf(f) + '.json'); const b = en['@' + f]; if(b){ const d2 = await shard('wn/' + keyOf(b) + '.json'); if(d2[b]) return { w: b, from: lo, e: d2[b] }; } }
    return null; }
  async function extra(w){ try{ const d = await shard('en/' + keyOf(w) + '.json'); const e = d[w] || d[Object.keys(d).find(k => k.toLowerCase() === w)]; if(!e) return {};
    const zh = (e[1] || []).map(x => String(x).replace(/\\r|\r/g, '').trim()).filter(Boolean).join('；').replace(/\[[^\]]*\]\s*/g, ''); return { ph: e[0] || '', zh: zh.length > 70 ? zh.slice(0, 70) + '…' : zh }; }catch(x){ return {}; } }

  function say(w, v){ if(!w) return; let done = false; const tts = () => { if(done) return; done = true; try{ const u = new SpeechSynthesisUtterance(w); u.lang = v === 'uk' ? 'en-GB' : 'en-US'; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} };
    try{ const a = new Audio('https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(w) + '&type=' + (v === 'uk' ? 1 : 2)); a.onerror = tts; const t = setTimeout(tts, 2500); a.onplaying = () => { clearTimeout(t); done = true; }; a.play().catch(() => { clearTimeout(t); tts(); }); }catch(e){ tts(); } }
  function oxford(w){ const W = Math.min(560, screen.availWidth / 2), H = Math.min(820, screen.availHeight - 60), L = (screen.availLeft || 0) + screen.availWidth - W - 10, T = (screen.availTop || 0) + 30;
    const url = 'https://www.oxfordlearnersdictionaries.com/us/search/english/?q=' + encodeURIComponent(w);
    const win = window.open(url, 'coeOxford', 'popup=yes,width=' + Math.round(W) + ',height=' + Math.round(H) + ',left=' + Math.round(L) + ',top=' + Math.round(T));
    if(!win){ try{ window.open(url, '_blank', 'noopener'); }catch(e){} return; }   /* popup blocked: a normal tab instead */
    try{ win.focus(); }catch(e){} }

  let C = null, CUR = '', REQ = 0; const BTN = [];
  const host = () => document.fullscreenElement && document.fullscreenElement !== document.documentElement ? document.fullscreenElement : document.body;
  const place = el => { if(el && el.parentNode !== host()) host().appendChild(el); };
  document.addEventListener('fullscreenchange', () => { if(C && C.parentNode) place(C); });
  function card(){ if(C) return C;
    C = document.createElement('div'); C.className = 'clk'; C.setAttribute('role', 'dialog'); C.setAttribute('aria-label', 'Look up a word');
    C.innerHTML = '<div class="hd"><b>Look up</b><i>meaning · similar · opposite</i><button class="x" type="button" title="Close" aria-label="Close">×</button></div>'
      + '<form><input type="text" placeholder="Type an English word" autocomplete="off" spellcheck="false" aria-label="Word"><button type="submit">Look up</button></form><div class="bd"></div>';
    place(C);
    C.addEventListener('pointerdown', e => e.stopPropagation()); C.addEventListener('wheel', e => e.stopPropagation(), { passive: true });
    C.querySelector('.x').onclick = close; C.querySelector('form').onsubmit = e => { e.preventDefault(); show(C.querySelector('input').value); };
    C.addEventListener('click', e => { const b = e.target.closest('button[data-w]'); if(b){ C.querySelector('input').value = b.dataset.w; show(b.dataset.w); return; }
      const s = e.target.closest('button[data-say]'); if(s){ say(CUR, s.dataset.say); return; } if(e.target.closest('.ox')) oxford(CUR || C.querySelector('input').value); });
    const hd = C.querySelector('.hd'); let dr = null;
    hd.addEventListener('pointerdown', e => { if(e.target.closest('.x')) return; const r = C.getBoundingClientRect(); dr = { x: e.clientX - r.left, y: e.clientY - r.top }; hd.setPointerCapture(e.pointerId); });
    hd.addEventListener('pointermove', e => { if(!dr) return; C.style.left = Math.max(4, Math.min(innerWidth - 60, e.clientX - dr.x)) + 'px'; C.style.top = Math.max(4, Math.min(innerHeight - 40, e.clientY - dr.y)) + 'px'; C.style.right = 'auto'; });
    hd.addEventListener('pointerup', () => { dr = null; });
    document.addEventListener('keydown', e => { if(e.key === 'Escape' && C.classList.contains('on')) close(); });
    return C; }
  async function show(w){ card(); const bd = C.querySelector('.bd'), q = String(w || '').trim(); if(!q){ bd.innerHTML = ''; return; }
    const my = ++REQ; bd.innerHTML = '<div class="nf">Looking up…</div>';
    const r = await find(q); if(my !== REQ) return;
    if(!r){ CUR = q.toLowerCase(); bd.innerHTML = '<div class="nf">Not in our word list yet. Try the Oxford page.</div><button class="ox" type="button">Open in Oxford Learner’s Dictionary ↗</button>'; return; }
    CUR = r.w; const x = await extra(r.w); if(my !== REQ) return; const e = r.e;
    bd.innerHTML = '<div class="w"><b>' + esc(r.w) + '</b>' + (e.o ? '<span class="lv" title="One of the Oxford 3000 most important words to learn">Oxford 3000</span>' : '') + '</div>'
      + (r.from ? '<div class="ph" style="margin:0">from “' + esc(r.from) + '”</div>' : '')
      + '<div class="ph">' + (x.ph ? '/' + esc(x.ph) + '/' : '') + '<button class="snd" type="button" data-say="us">' + SPK + ' US</button><button class="snd" type="button" data-say="uk">' + SPK + ' UK</button></div>'
      + (x.zh ? '<div class="zh">' + esc(x.zh) + '</div>' : '')
      + '<ul class="ms">' + e.s.map(s => '<li><em>' + (POS[s[0]] || '') + '</em>' + esc(s[1]) + (s[2] ? '<q>' + esc(s[2]) + '</q>' : '') + '</li>').join('') + '</ul>'
      + (e.y && e.y.length ? '<h4>Similar words</h4><div class="ch">' + e.y.map(s => '<button type="button" data-w="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' : '')
      + (e.a && e.a.length ? '<h4>Opposites</h4><div class="ch op">' + e.a.map(s => '<button type="button" data-w="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>' : '')
      + '<button class="ox" type="button">Open in Oxford Learner’s Dictionary ↗</button>'
      + '<div class="src">Meanings: WordNet (Princeton). Similar words and opposites checked by CupOfEnglish.</div>'; }
  function open(w){ card(); place(C); C.classList.add('on'); BTN.forEach(b => b.classList.add('on')); const i = C.querySelector('input'); if(w){ i.value = w; show(w); } else { setTimeout(() => i.focus(), 30); } }
  function close(){ if(C) C.classList.remove('on'); BTN.forEach(b => b.classList.remove('on')); }
  function button(cls){ const b = document.createElement('button'); b.type = 'button'; b.className = cls || ''; b.setAttribute('data-clk', ''); b.title = 'Look up a word: meaning, similar words, opposites, Oxford';
    b.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M8 7h7M8 11h5"/></svg>Look up';
    b.onclick = () => { if(C && C.classList.contains('on')) close(); else { const s = String(getSelection() || '').trim(); open(/^[A-Za-z][A-Za-z'-]{0,30}$/.test(s) ? s : ''); } };
    BTN.push(b); return b; }
  window.coeLook = { open, close, button, find };
})();
