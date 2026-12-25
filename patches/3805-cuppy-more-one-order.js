/* 3805 (found 25 Dec 12:37 in the live records, 3138 to 3156): on the teacher's Today one function wanted both the Cuppy card and the "More" button
   to be the last child of the column, so it moved both every time it ran, and its own watcher ran it again: an endless loop until the safety stop (2025).
   Now there is one order: … Cuppy card, More button. Nothing moves when that is already so. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const a = "if(main && (c.parentNode !== main || main.lastElementChild !== c)) main.appendChild(c);", b = "{ const m5 = document.getElementById('more3597'), at5 = m5 && m5.parentNode === main ? m5 : null; if(main && (c.parentNode !== main || c.nextElementSibling !== at5)) main.insertBefore(c, at5); }";
if(s.split(a).length !== 2) throw new Error('3590'); s = s.split(a).join(b); fs.writeFileSync(f, s);
