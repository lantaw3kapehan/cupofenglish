/* 3414 (Misty 14:17): ONE way to keep unsent text, for the long-writing boxes (reports, observation and level-up notes, notice replies, end of day).
   - While you type, the text is kept on this device (half a second after you stop).
   - If the box opens empty later and there is unsent text for the SAME box on the SAME screen (its heading names the student or teacher),
     a small line offers "Bring it back"; nothing is filled in by itself.
   - When the screen is sent or saved (a Send/Save/Submit… button, then the box closes), the kept text is removed.
   - Kept text older than 3 days is dropped. Chat and quick replies are not kept on purpose.
   Class notes keep their own draft already (noteDraft in the app). */
(function(){
  if(window.CoeDraft) return;
  const IDS = ['pcP', 'pcN', 'pcW', 'trSt', 'trAr', 'mvW', 'mvI', 'luN', 'luW', 'rvR', 'ntTx', 'ntDx', 'eod2360l', 'eod2360n', 'eod2360o', 'cgN', 'ctN', 'tcN', 'tcN2', 'rpNote', 'rdT', 'ncT', 'op2341t', 'trRf'];
  const PRE = 'coe.dr3414:', AGE = 3 * 864e5;
  const head = ta => { const box = ta.closest('#sheetBody, [role=dialog], .sheet, .card, section') || document.body; const h = box.querySelector('h1, h2, h3, .t, b'); return (h ? h.textContent : '').replace(/\s+/g, ' ').trim().slice(0, 80); };
  const key = ta => PRE + ta.id + '|' + head(ta);
  const get = k => { try{ const v = JSON.parse(localStorage.getItem(k) || 'null'); if(v && Date.now() - v.at < AGE) return v; if(v) localStorage.removeItem(k); }catch(e){} return null; };
  const put = (k, t) => { try{ if(t.trim().length >= 3) localStorage.setItem(k, JSON.stringify({ t, at: Date.now() })); else localStorage.removeItem(k); }catch(e){} };
  let lastSend = 0;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button, .btn, [role=button]'); if(b && /send|save|submit|reply|post|confirm|done|mark as|answer/i.test(b.textContent || '')) lastSend = Date.now(); }, true);
  function wire(ta){ if(ta.__dr3414) return; ta.__dr3414 = 1; const k = key(ta); let h = 0;
    ta.addEventListener('input', () => { clearTimeout(h); h = setTimeout(() => put(k, ta.value), 500); const c = ta.previousElementSibling; if(c && c.classList && c.classList.contains('dr3414')) c.remove(); });
    const d = get(k); if(d && !ta.value.trim() && d.t.trim()){ const c = document.createElement('div'); c.className = 'dr3414';
      const t = new Date(d.at); c.innerHTML = '<span>Unsent text from ' + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + (Date.now() - d.at > 864e5 ? ' (' + t.toLocaleDateString() + ')' : '') + '</span><button type="button">Bring it back</button><button type="button" class="x" aria-label="Remove">×</button>';
      c.querySelector('button').onclick = () => { ta.value = d.t; ta.dispatchEvent(new Event('input', { bubbles: true })); c.remove(); ta.focus(); };
      c.querySelector('.x').onclick = () => { try{ localStorage.removeItem(k); }catch(e){} c.remove(); };
      ta.parentNode.insertBefore(c, ta); }
    ta.__dr3414k = k; }
  function scan(root){ (root.querySelectorAll ? root : document).querySelectorAll('textarea[id]').forEach(ta => { if(IDS.includes(ta.id)) wire(ta); }); }
  function css(){ const s = document.createElement('style'); s.textContent = '.dr3414{display:flex;align-items:center;gap:8px;margin:0 0 6px;padding:6px 8px 6px 12px;border-radius:10px;background:#FFF6E0;border:1px solid #F1D08A;color:#6B4A00;font:500 13px "COE Card Inter",Inter,system-ui,sans-serif}.dr3414 span{flex:1}.dr3414 button{height:28px;padding:0 10px;border-radius:8px;border:1px solid #E2B95A;background:#fff;color:#6B4A00;font:700 12.5px "COE Card Inter",Inter,sans-serif;cursor:pointer}.dr3414 .x{width:28px;padding:0}'; document.head.appendChild(s); }
  function start(){ css(); scan(document);
    new MutationObserver(M => { /* removals first: a box closed right after Send/Save drops its kept text before a new box is checked */
      M.forEach(m => m.removedNodes.forEach(n => { if(n.nodeType !== 1 || Date.now() - lastSend > 4000) return; const L = n.tagName === 'TEXTAREA' ? [n] : n.querySelectorAll ? [...n.querySelectorAll('textarea')] : []; L.forEach(ta => { if(ta.__dr3414k) try{ localStorage.removeItem(ta.__dr3414k); }catch(e){} }); }));
      M.forEach(m => m.addedNodes.forEach(n => { if(n.nodeType === 1){ if(n.tagName === 'TEXTAREA' && IDS.includes(n.id)) wire(n); else if(n.querySelector && n.querySelector('textarea')) scan(n); } })); }).observe(document.body, { childList: true, subtree: true }); }
  window.CoeDraft = { scan, ids: IDS };
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
