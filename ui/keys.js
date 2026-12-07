/* 3413 (Misty 12:40): press ? on any class screen to see its keyboard shortcuts on one card; Esc or ? again closes it.
   The card lists only what works on this screen: the drawing tools (ui/ink.js), the spotlight and timer (talk/spot.js),
   page turning, and the keys a page adds itself (books, Writing, Quiz). Not while typing in a box. */
(function(){
  if(window.CoeKeys) return;
  const P = location.pathname;
  const page = /\/reader\//.test(P) ? 'books' : /\/stories\//.test(P) ? 'story' : /\/talk\//.test(P) ? 'talk' : /\/games\/quiz/.test(P) ? 'quiz' : /\/games\//.test(P) ? 'games' : /writing\.html/.test(P) ? 'writing' : /\/homework\//.test(P) ? 'homework' : 'other';
  const K = (k, t) => '<li><span class="k">' + k.split(' ').map(x => '<kbd>' + x + '</kbd>').join(' ') + '</span><span>' + t + '</span></li>';
  function groups(){ const G = [];
    if(page === 'books') G.push(['Pages', [K('← →', 'Previous or next page'), K('PgUp PgDn', 'Previous or next page'), K('Home End', 'First or last page'), K('G', 'Go to a page number'), K('+ − 0', 'Zoom in, zoom out, fit'), K('B', 'Open the whiteboard')]]);
    if(page === 'story' || page === 'talk') G.push(['Pages', [K('← →', 'Previous or next page')]]);
    if(page === 'quiz') G.push(['Quiz', [K('→', 'Next question'), K('Enter', 'Check or go on')]]);
    if(page === 'writing') G.push(['Writing', [K('Ctrl B', 'Bold'), K('Ctrl I', 'Italic')]]);
    if(window.CoeInk || document.querySelector('.ink-t')) G.push(['Drawing tools', [K('V', 'Move'), K('P', 'Pen'), K('H', 'Highlighter'), K('T', 'Text'), K('E', 'Eraser'), K('S', 'Shapes'), K('C', 'Next colour'), K('Ctrl Z', 'Undo'), K('Ctrl Y', 'Redo'), K('Esc', 'Back to Move')]]);
    if(window.CoeTimer || document.querySelector('.spot3274, button.tmr3402b')) G.push(['Class tools', [K('L', 'Spotlight on or off'), K('M', 'Class timer')]]);
    G.push(['This card', [K('?', 'Show or hide the shortcuts'), K('Esc', 'Close')]]);
    return G; }
  let box = null;
  function css(){ if(document.getElementById('keys3413css')) return; const s = document.createElement('style'); s.id = 'keys3413css';
    s.textContent = '#keys3413{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:rgba(47,39,82,.28)}'
      + '#keys3413 .kc{width:min(92vw,620px);max-height:86vh;overflow:auto;background:#fff;border-radius:18px;padding:22px 26px;box-shadow:0 18px 50px rgba(47,39,82,.25);font:15px/1.4 "COE Card Inter",Inter,system-ui,sans-serif;color:#2B2547}'
      + '#keys3413 h2{margin:0 0 4px;font:400 24px "COE Card Fredoka","Fredoka One",sans-serif}#keys3413 .sub{margin:0 0 14px;color:#6F6B85;font-size:14px}'
      + '#keys3413 h3{margin:14px 0 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#00757F}#keys3413 ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px 18px}'
      + '#keys3413 li{display:flex;align-items:center;gap:10px}#keys3413 .k{min-width:96px;display:flex;gap:4px}#keys3413 kbd{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 6px;border:1.5px solid #D8D3E6;border-bottom-width:3px;border-radius:7px;background:#FAF9FD;font:600 13px "COE Card Inter",Inter,sans-serif;color:#2F2752}'
      + '#keys3413 .x{float:right;border:0;background:#F1EFF7;width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer;color:#2F2752}';
    document.head.appendChild(s); }
  function show(){ if(box){ hide(); return; } css(); box = document.createElement('div'); box.id = 'keys3413'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Keyboard shortcuts');
    box.innerHTML = '<div class="kc"><button class="x" type="button" aria-label="Close">×</button><h2>Keyboard shortcuts</h2><p class="sub">On a Mac, use Cmd where it says Ctrl.</p>' + groups().map(g => '<h3>' + g[0] + '</h3><ul>' + g[1].join('') + '</ul>').join('') + '</div>';
    box.onclick = e => { if(e.target === box || e.target.closest('.x')) hide(); }; (document.fullscreenElement || document.body).appendChild(box); }
  function hide(){ if(box){ box.remove(); box = null; } }
  addEventListener('keydown', e => { const t = e.target; if(t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
    if(e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey){ e.preventDefault(); e.stopPropagation(); show(); } else if(e.key === 'Escape' && box){ e.preventDefault(); e.stopPropagation(); hide(); } }, true);
  window.CoeKeys = { show, hide };
})();
