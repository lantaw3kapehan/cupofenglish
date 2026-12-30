/* 3838 (Misty 30 Dec 11:37: teachers cannot open books and tools in the installed app): the student on a copied page is the one the teacher opened the book
   from, never one guessed after class; a book or tool window that does not open is noticed, offered in the same window and recorded for Operations. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
one('ui/errs.js?v=3566', 'ui/errs.js?v=3838');
one("now >= new Date(x.start).getTime() - 30 * 6e4 && now <= new Date(x.end || x.start).getTime() + 30 * 6e4);", "now >= new Date(x.start).getTime() - 10 * 6e4 && now <= new Date(x.end || x.start).getTime() + 5 * 6e4);   /* 3838: 5 minutes after the end, not 30: Teacher Christian's homework for Eric got Abner's name (29 Dec) */");
one("    try{ const cx = window._bkStu2407; if(cx && Date.now() - cx.t < 15 * 6e4 && cx.name){ const st = stu3122(cx, hit && hit.code); if(st){ q.set('s', st.name); if(st.code) q.set('code', st.code); } } }catch(e){}   /* 2407 · 2729 · 3122 */",
"    try{ const st = who3838(hit && hit.code); if(st){ q.set('s', st.name); if(st.code) q.set('code', st.code); } const L = today3838(hit && hit.code); if(L.length > 1) q.set('pick', JSON.stringify(L)); }catch(e){}   /* 2407 · 2729 · 3122 · 3838 */");
one("  window.bkReader = function(id, title){ const hit = bookOf(id);", `  /* 3838: whose book is this? 1 · the student whose card or book box it was opened from; 2 · the class on now (stu3122); 3 · nobody, and the book window asks before copying */
  const nm3838 = x => String((x && x.student) || '').replace(/\\s+X$/i, '');
  function today3838(bk){ try{ const C = window.bkCodes; if(!bk || !C || !D || D.mgr) return []; const b = String(bk).toLowerCase().replace(/[^a-z0-9]/g, ''), by = {};
      (D.schedule || []).forEach(x => { if(x.cancelled || !x.start || !/^ST-\\d{4}-\\d{3}$/i.test(x.code || '') || new Date(new Date(x.start).getTime() + 8 * 36e5).toISOString().slice(0, 10) !== D.today || C(x.book).indexOf(b) < 0) return; const n = nm3838(x); if(n) by[String(x.code).toUpperCase()] = n; });
      return Object.keys(by).map(c => [by[c], c]); }catch(e){ return []; } }
  function who3838(bk){ const cx = window._bkStu2407, sh = window._bkSheet3838, C = window.bkCodes, b = String(bk || '').toLowerCase().replace(/[^a-z0-9]/g, ''), now = Date.now();
    const has = c => { if(!b || !C) return true; const L = ((D && D.schedule) || []).filter(x => String(x.code || '').toUpperCase() === c); return !L.length || L.some(x => C(x.book).indexOf(b) > -1); };
    if(sh && (now - sh.t < 10000 || (window._tapSheet3838 && document.getElementById('bkBody')))) { if(sh.code && sh.name && has(sh.code)) return { name: sh.name, code: sh.code }; }
    else if(cx && cx.name && cx.code && now - cx.t < 10000 && has(String(cx.code).toUpperCase())) return cx;
    if(!cx || now - cx.t >= 15 * 6e4 || !cx.name) return null; const st = stu3122(cx, bk);
    if(st === cx && today3838(bk).length > 1) return null;   /* remembered from an earlier tap, and other students use this book today too */
    return st; }
  document.addEventListener('click', ev => { try{ window._tapSheet3838 = !!(ev.target && ev.target.closest && ev.target.closest('#sheetBody')); }catch(e){} }, true);
  { const S0 = window.bookSheet; if(S0) window.bookSheet = function(stu, evId){ try{ const c = String(stu || '').toUpperCase(), x = ((D && D.schedule) || []).find(y => y.id === evId) || {}, st = ((D && D.students) || []).find(y => String(y.code).toUpperCase() === c) || {};
      window._bkSheet3838 = { code: /^ST-\\d{4}-\\d{3}$/.test(c) ? c : '', name: c ? nm3838(x) || String(st.name || '') : '', t: Date.now() }; }catch(e){} return S0.apply(this, arguments); }; }
  /* 3838: a window that did not open. A window that opens takes the focus from the app (or says hello); 6 seconds with neither means the browser held it back */
  let left3838 = 0, hello3838 = 0; addEventListener('blur', () => { left3838 = Date.now(); }); document.addEventListener('visibilitychange', () => { if(document.hidden) left3838 = Date.now(); });
  try{ new BroadcastChannel('coeReader3627').addEventListener('message', e => { if(e.data && e.data.hi) hello3838 = Date.now(); }); }catch(e){}
  try{ new BroadcastChannel('coeOpen3838').onmessage = () => { hello3838 = Date.now(); }; }catch(e){}   /* every class page says it is open (ui/errs.js) */
  const inst3838 = () => { try{ return matchMedia('(display-mode: standalone)').matches; }catch(e){ return false; } };
  function notOpen3838(u, what){ try{ fetch('https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe-books', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ op: 'fail', token: TOKEN, outcome: 'failed', id: '', book: what, title: '', step: 'window', error: 'The window did not open (' + (inst3838() ? 'installed app' : 'browser') + ').', secs: 6, net: inst3838() ? 'installed app' : 'browser' }) }).catch(() => {}); }catch(e){}
    let o = document.getElementById('no3838'); if(o) o.remove(); o = document.createElement('div'); o.id = 'no3838'; o.setAttribute('role', 'alert'); o.setAttribute('data-layout-ok', 'a short notice with one button');
    o.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;background:#fff;color:#2D2A4A;border:1px solid #E3E1EA;border-radius:14px;padding:14px 16px;box-shadow:0 12px 36px rgba(45,42,74,.22);display:flex;align-items:center;gap:12px;flex-wrap:wrap;max-width:min(560px,92vw);font-size:16px';
    o.innerHTML = '<span style="flex:1;min-width:200px">' + what + ' did not open in a new window.</span><button type="button" class="btn teal">Open Here</button><button type="button" class="btn ghost">Close</button>';
    const B = o.querySelectorAll('button'); B[0].onclick = () => { location.href = u; }; B[1].onclick = () => o.remove(); document.body.appendChild(o); }
  const NAMES3838 = { reader: 'The book', talk: 'Speaking', games: 'Games', stories: 'Story Time', homework: 'Homework' }, wo3838 = window.open;
  window.open = function(u, n, x){ const t0 = Date.now(), r = wo3838.apply(window, arguments); try{ const m = /^(?:\\.\\/)?(reader|talk|games|stories|homework)\\//.exec(String(u || ''));
      if(m && !r) setTimeout(() => { if(left3838 >= t0 - 50 || hello3838 >= t0 || !document.hasFocus() || document.hidden) return; notOpen3838(String(u), NAMES3838[m[1]]); }, 6000); }catch(e){} return r; };
  window.bkReader = function(id, title){ const hit = bookOf(id);`);
one('const COE_V = 3177;', 'const COE_V = 3178;');
fs.writeFileSync(f, s);
