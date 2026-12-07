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
    s = s.replace(/\s*·\s*·\s*/g, ' · ').replace(/\s{2,}/g, ' ').trim(); if(kind === 'net') down(); return s; }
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
  /* the server answered → the strip goes; a network failure → the strip shows (the request itself is passed on unchanged) */
  const F = window.fetch; if(F && !F.__err3409){ const W = function(){ return F.apply(this, arguments).then(r => { up(); return r; }, e => { if(e && e.name !== 'AbortError' && /fetch|network|load failed/i.test(String(e.message || e))) down(); throw e; }); }; W.__err3409 = 1; window.fetch = W; }
  addEventListener('offline', down); addEventListener('online', () => setTimeout(up, 1600));
  function start(){ fix(document.body); try{ new MutationObserver(M => M.forEach(m => { if(m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(fix); })).observe(document.body, { childList: true, subtree: true, characterData: true }); }catch(e){} if(navigator.onLine === false) down(); }
  window.CoeErr = { plain, fix };
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
