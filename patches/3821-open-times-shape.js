/* 3821 (Misty 26 Dec 18:19 "the OPEN looks like that .. so is this it?"): teacher Schedule › Week.
   1. An open time is an empty box of the same shape as a class, as long as the time it covers (it was a long thin line).
   2. A class booked over a cancelled one keeps its time and most of the width; the cancelled one steps aside.
   3. (18:20 "when scrolled down the DAYS cannot be seen?") The row of days stays under the app's top bar while the page scrolls, on laptop and phone. Holidays and the Sunday bonus stand in a row below it and scroll away. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
all(`(g.length > 1 ? ' half' : '')`, `(g.length > 1 ? ' half' + (pr21(g) ? (e.cancelled ? ' side21' : ' main21') : '') : '')`);
all(`(g.length > 1 ? ';left:calc(' + (100 * i / g.length) + '% + 2px);width:calc(' + (100 / g.length) + '% - ' + (i ? 4 : 3) + 'px);right:auto' : '')`,
    `(pr21(g) ? (e.cancelled ? ';left:calc(66% + 1px);width:calc(34% - 3px);right:auto' : ';left:2px;width:calc(66% - 3px);right:auto') : g.length > 1 ? ';left:calc(' + (100 * i / g.length) + '% + 2px);width:calc(' + (100 / g.length) + '% - ' + (i ? 4 : 3) + 'px);right:auto' : '')`);
all(`  const PK17 = [`, `  const pr21 = g => { const X = g.filter(e => e.cancelled); return X.length > 0 && g.length - X.length === 1 && X.every((e, i) => !i || new Date(e.start) >= new Date(X[i - 1].end)); };   /* one class, and cancelled ones at the same time that do not cover each other: they stand under each other on the right */\n  const PK17 = [`);
all(`let hd = '<div class="w52h w52z"></div>', cols`, `let hd = '<div class="w52h w52z"></div>', hd2 = '<div class="w52h w52z k21"></div>', any21 = 0, cols`);
all(`+ '</small></span></div>' +\n        (c ? '<div class="n k-'`, `+ '</small></span></div></div>'; const nt21 = (c ? '<div class="n k-'`);
all(`(amt ? ' ₱' + amt : '') + '</div>' : '') + '</div>';`, `(amt ? ' ₱' + amt : '') + '</div>' : ''); if(nt21) any21 = 1; hd2 += '<div class="w52h k21' + (td ? ' td' : '') + '">' + nt21 + '</div>';`);
all(`<div class="w52w">' + hd + tcol`, `<div class="w52w">' + hd + (any21 ? hd2 : '') + tcol`);
all(`    setTimeout(() => { const w = [...document.querySelectorAll('.w52')]`, `    setTimeout(stick21, 0);\n    setTimeout(() => { const w = [...document.querySelectorAll('.w52')]`);
/* a calendar that fits stays put by CSS (sticky); one that slides sideways is its own scroller, so its day row is moved along */
all(`  const PK17 = [`, `  function stick21(){ const w = [...document.querySelectorAll('.w52')].find(x => x.offsetParent); if(!w) return; const bar = [...document.querySelectorAll('header')].find(x => x.offsetHeight && getComputedStyle(x).position === 'sticky'), b = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0, wide = w.firstElementChild.offsetWidth > w.clientWidth + 2; w.classList.toggle('fit21', !wide); w.style.setProperty('--b21', b + 'px');
    const H = [...w.querySelectorAll('.w52h:not(.k21)')], q = w.getBoundingClientRect(), y = wide ? Math.max(0, Math.min(b - q.top, q.height - 130)) : 0; H.forEach(h => { h.style.transform = y ? 'translateY(' + y + 'px)' : ''; }); w.classList.toggle('st21', q.top < b - 1); }
  let sq21 = 0; const on21 = () => { if(!sq21) sq21 = requestAnimationFrame(() => { sq21 = 0; try{ if(VIEW === 'tsched') stick21(); }catch(e){} }); }; window.addEventListener('scroll', on21, { passive: true }); window.addEventListener('resize', on21, { passive: true });
  const PK17 = [`);
const P = ':is(#v-tsched,#t80-tsched)';
all('<i id="end3761" hidden></i>', '<style id="css3821">/* 3821 */\n' + [
  P + ' .o17{left:2px;right:2px;border:1px solid #A9D2CC;border-radius:7px;background:#fff;padding:2px 2px 0 9px;color:#4E7772}', P + ' .o17 b{font-weight:600;color:#0E6F68}',
  P + ' .k17 i.o{width:16px;border:1px solid #A9D2CC;border-radius:5px;background:#fff}',
  P + ' .w52e.half.main21 .w5t{display:inline}', P + ' .w52e.half.main21{padding-left:6px;padding-right:2px}', P + ' .w52e.half.main21 b{max-width:calc(100% - 34px)}', P + ' .w52e.half.cx{padding:0 3px 0 5px}',
  P + ' .w52{position:relative;z-index:0;isolation:isolate}', P + ' .fit21 .w52t{border-radius:0 0 0 16px}', P + ' .fit21 .w52c:last-child{border-radius:0 0 16px 0;overflow:hidden}', P + ' .w52.fit21{overflow:visible}', P + ' .w52c.td:has(>.w52e.on)>.w52n{display:none}', P + ' .fit21 .w52h:not(.k21){position:sticky;top:var(--b21,68px)}', P + ' .w52h:not(.k21){z-index:4;background:#fff;padding:12px 8px 10px;border-bottom-color:#ECEAF3}', P + ' .w52h.w52z:not(.k21){z-index:5;border-radius:16px 0 0 0}', P + ' .w52h.td:not(.k21){background:#EAF3F1}', P + ' .w52h:not(.k21):nth-child(8){border-radius:0 16px 0 0}', P + ' .st21 .w52h:not(.k21){border-radius:0;border-bottom-color:#CFCBDD}',
  P + ' .w52h.k21{padding:8px 8px 10px}', P + ' .w52h.k21 .n{margin:0 4px 4px 0}', P + ' .w52h.k21.td{box-shadow:inset 1.5px 0 0 #0E6F68,inset -1.5px 0 0 #0E6F68}',
  '@media(max-width:1500px){' + P + ' .w52e.main21{width:calc(80% - 3px)!important}' + P + ' .w52e.side21{left:calc(80% + 1px)!important;width:calc(20% - 3px)!important}' + P + ' .w52e.side21 b{display:none}' + P + ' .w52e.side21::before{content:"✕";position:absolute;inset:0;display:grid;place-items:center;font-size:12px;color:#6B6783}' + P + ' .w52e.half.side21{padding:0}' + P + ' .w52e.side21 .w5b{display:none}}'
].join('\n') + '</style>\n<i id="end3761" hidden></i>');
all('COE_V = 3169', 'COE_V = 3170');
fs.writeFileSync(f, s);
