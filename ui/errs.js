/* 3409 (Misty 7 Dec 11:30, "clear error messages"): ONE place that turns technical errors into plain words, on every screen.
   - Any message or text on the page that contains a technical error ("Failed to fetch", "NetworkError…", "Unexpected token…", "HTTP 503"…)
     is rewritten in plain words where it appears (pop-up messages, cards, lists), so no screen shows browser or server jargon.
   - While the internet connection is down, a small strip says so at the top ("No connection · check your Wi-Fi"), with Try again in the app,
     and it goes away by itself as soon as the server answers again.
   CoeErr.plain(text) → the same text with technical errors in plain words. Nothing here changes what a screen does. */
(function(){
  if(window.CoeErr) return;
  const NET = 'The internet connection dropped. Check your Wi-Fi, then try again.';
  const RULES = [
    [/(?:TypeError:\s*)?(?:Failed to fetch|NetworkError when attempting to fetch resource\.?|Load failed|Network ?request failed|net::ERR_[A-Z_]+|ERR_(?:INTERNET_DISCONNECTED|NETWORK_CHANGED|CONNECTION_[A-Z_]+))/gi, NET, 'net'],
    [/(?:AbortError:?\s*)?(?:The (?:user|operation) (?:aborted|was aborted)[^.]*\.?|signal is aborted[^.]*\.?|(?:request|fetch|connection|server) timed out|timeout exceeded)/gi, 'It took too long to answer. Please try again.', 'slow'],
    [/\b(?:HTTP|status|error|Error)\s*:?\s*(?:500|502|503|504)\b(?:\s*(?:Internal Server Error|Bad Gateway|Service Unavailable|Gateway Timeout))?|Internal Server Error|Bad Gateway|Service Unavailable|Gateway Timeout/g, 'The server is busy right now. Please try again in a minute.', 'busy'],
    [/(?:SyntaxError:\s*)?Unexpected (?:token|end of JSON input)[^·\n]*|JSON\.parse:[^·\n]*|(?:TypeError|ReferenceError|RangeError):\s*[^·\n]*|Cannot read propert(?:y|ies) of (?:undefined|null)[^·\n]*|undefined is not an object[^·\n]*/g, 'Something went wrong on this screen. Please try again.', 'bug'],
  ];
  const RAW = new RegExp(RULES.map(r => r[0].source).join('|'), 'i');
  function plain(t){ let s = String(t == null ? '' : t), kind = ''; if(!RAW.test(s)) return s;
    RULES.forEach(([re, say, k]) => { re.lastIndex = 0; if(re.test(s)){ re.lastIndex = 0; s = s.replace(re, say); kind = kind || k; } });
    RULES.forEach(([, say]) => { const d = say + ' ' + say; while(s.includes(d)) s = s.replace(d, say); });   /* one sentence, not the same twice */
    s = s.replace(/\s*·\s*·\s*/g, ' · ').replace(/\s{2,}/g, ' ').trim(); if(kind === 'net') check(); return s; }   /* 3566: old text alone never shows the strip; the connection is checked */
  /* rewrite technical text where it appears (only text nodes that contain it; inputs and the drawing layer are left alone) */
  function fix(root){ try{ if(!root) return; if(root.nodeType === 3){ if(RAW.test(root.nodeValue) && !(root.parentElement && root.parentElement.closest('script,style,textarea,[contenteditable="true"],#ed,[data-raw-ok]'))) root.nodeValue = plain(root.nodeValue); return; }
      if(root.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|CANVAS|SVG)$/i.test(root.tagName) || root.isContentEditable) return;
      if(!RAW.test(root.textContent || '')) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const L = []; while((n = w.nextNode())) if(RAW.test(n.nodeValue)) L.push(n); L.forEach(fix); }catch(e){} }
  /* the connection strip */
  let bar = null, downAt = 0;
  function css(){ if(document.getElementById('err3409css')) return; const s = document.createElement('style'); s.id = 'err3409css';
    s.textContent = '#net3409{position:fixed;bottom:14px;left:14px;pointer-events:none;z-index:2147483100;display:flex;align-items:center;gap:10px;padding:8px 10px 8px 14px;border-radius:12px;background:#FFF4DC;color:#7A4E00;border:1px solid #F1D08A;box-shadow:0 6px 18px rgba(47,39,82,.14);font:600 14px/1.3 "COE Card Inter",Inter,system-ui,sans-serif;max-width:min(70vw,440px)}#net3409 button{pointer-events:auto}'
      + '#net3409 button{height:30px;padding:0 12px;border-radius:9px;border:1px solid #E2B95A;background:#fff;color:#7A4E00;font:700 13px "COE Card Inter",Inter,system-ui,sans-serif;cursor:pointer}';
    (document.head || document.documentElement).appendChild(s); }
  function down(){ downAt = Date.now(); if(bar || !document.body) return; css(); bar = document.createElement('div'); bar.id = 'net3409'; bar.setAttribute('data-layout-ok', 'a short connection notice; it goes away when the server answers'); bar.setAttribute('role', 'status'); bar.setAttribute('aria-live', 'polite');
    bar.innerHTML = '<span>No connection · check your Wi-Fi. Your work here is kept.</span>';
    if(typeof window.reload === 'function'){ const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.onclick = () => { try{ window.reload(true); }catch(e){} b.textContent = 'Trying…'; setTimeout(() => { if(b.isConnected) b.textContent = 'Try again'; }, 4000); }; bar.appendChild(b); }
    document.body.appendChild(bar); }
  function up(){ if(bar && Date.now() - downAt > 1500){ bar.remove(); bar = null; } }
  /* 3566 (Misty 11 Dec 19:10 "the no wifi is appearing · why"): one failed request is not a lost connection (a reload or an app update
     cuts requests that are still running; a refused outside address fails too). The strip shows only when the connection really is down:
     the browser says offline, or a tiny check to our own site fails. While it shows, the check runs every 5 s and the strip goes when it answers. */
  let leaving = false, checking = 0, poll = 0;
  addEventListener('pagehide', () => { leaving = true; }); addEventListener('beforeunload', () => { leaving = true; });
  function probe(){ const ac = window.AbortController ? new AbortController() : null, t = ac ? setTimeout(() => ac.abort(), 5000) : 0;
    return F.call(window, location.origin + '/version.txt?ping=' + Date.now(), { cache: 'no-store', signal: ac ? ac.signal : undefined }).then(r => { clearTimeout(t); return !!r; }, () => { clearTimeout(t); return false; }); }
  function check(){ if(leaving || document.hidden || checking) return; if(navigator.onLine === false){ down(); return; } checking = 1;
    probe().then(ok => { checking = 0; if(leaving) return; if(ok){ downAt = 0; up(); } else { down(); if(!poll) poll = setInterval(() => { probe().then(ok2 => { if(ok2){ downAt = 0; up(); clearInterval(poll); poll = 0; } }); }, 5000); } }); }
  /* the server answered → the strip goes; a network failure → the strip shows (the request itself is passed on unchanged) */
  const F = window.fetch; if(F && !F.__err3409){ const W = function(){ return F.apply(this, arguments).then(r => { up(); return r; }, e => { if(e && e.name !== 'AbortError' && /fetch|network|load failed/i.test(String(e.message || e))) check(); throw e; }); }; W.__err3409 = 1; window.fetch = W; }
  addEventListener('offline', down); addEventListener('online', () => setTimeout(up, 1600));
  function start(){ fix(document.body); try{ new MutationObserver(M => M.forEach(m => { if(m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(fix); })).observe(document.body, { childList: true, subtree: true, characterData: true }); }catch(e){} if(navigator.onLine === false) down(); }
  /* 3838 (Misty 30 Dec: "until now I rely on you to check it"): an error inside a screen is recorded by itself (coe_speed, "err:…"), so the morning
     check can name it without anyone reporting it. Same error once per page opening, at most 8. Lost internet and harmless notices are left out. */
  const SEEN = new Set(), SKIPE = /ResizeObserver loop|^Script error\.?$|AbortError|NotAllowedError|aborted|cancell?ed|Failed to fetch|NetworkError|Load failed|Network ?request|play\(\) request|Importing a module script failed|dynamically imported module/i;
  function rec(m){ try{ m = String((m && m.message) || m || '').replace(/^Uncaught (?:\(in promise\) )?/, '').replace(/\s+/g, ' ').trim(); if(!m || m === '[object Object]' || SKIPE.test(m) || SEEN.has(m) || SEEN.size >= 8) return; SEEN.add(m);
      const tok = localStorage.getItem('coe.token') || ''; if(tok.length < 16) return; const app = matchMedia('(display-mode: standalone)').matches, seg = location.pathname.replace(/^\/|index\.html$/g, '').replace(/\/$/, '');
      const v = typeof COE_V !== 'undefined' ? COE_V : 0, view = seg || (typeof VIEW !== 'undefined' ? String(VIEW || '') : '');
      F.call(window, 'https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe-notice', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, keepalive: true, body: JSON.stringify({ token: tok, action: 'speed', rows: [{ fn: 'err:' + m.slice(0, 36), ms: 0, ui: false, view: view.slice(0, 30), v, dev: (innerWidth < 900 ? 'phone' : 'laptop') + (app ? '·app' : ''), at: new Date().toISOString() }] }) }).catch(() => {}); }catch(e){} }
  addEventListener('error', e => { if(e && e.message) rec(e.message); }); addEventListener('unhandledrejection', e => { const r = e && e.reason; if(r && r.name === 'AbortError') return; rec(r); });
  window.CoeErr = { plain, fix, rec };
  if(/^\/(reader|talk|games|stories|homework)\//.test(location.pathname)) try{ const bc = new BroadcastChannel('coeOpen3838'); bc.postMessage({ open: location.pathname }); setTimeout(() => bc.close(), 1000); }catch(e){}   /* 3838: tells the app that this window did open */
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
