// 3390 (Misty 6 Dec 11:36: "texts are outside the box, this is a repetitive issue")
// Paste into the page (or run with javascript_exec) on any app screen. It lists every visible element whose own text runs
// past its border: a pill, chip, tag or button with a background or border whose content is wider or taller than the box
// and is not clipped. Returns [] when everything fits.
(() => {
  const out = [];
  const boxed = cs => (parseFloat(cs.borderLeftWidth) > 0 || parseFloat(cs.borderTopWidth) > 0 ||
    (cs.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)));
  for (const el of document.querySelectorAll('#app *:not(script):not(style):not(svg *)')) {
    const r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none' || !boxed(cs)) continue;
    if (!el.textContent.trim() || el.children.length > 6) continue;   // small boxes with text: pills, chips, tags, buttons
    const clipX = cs.overflowX !== 'visible', clipY = cs.overflowY !== 'visible';
    const wide = el.scrollWidth - el.clientWidth, tall = el.scrollHeight - el.clientHeight;
    if ((wide > 1 && !clipX) || (tall > 2 && !clipY)) {
      const p = el.closest('[id]');
      out.push({ text: el.textContent.trim().slice(0, 40), cls: String(el.className || '').slice(0, 40), in: p ? '#' + p.id : '', over: Math.max(wide, tall) + 'px' });
    }
  }
  return out;
})();
