// 3590 · calmer teacher Today (13 Dec 2026, Teacher Virgo: "the right column is a clutter"). Static guard:
// Time-in goes to the main column, Brew is kept as one line in the main column without the 3359 painter pulling it back
// (that would loop), the painter keeps the 3590 marks, and the waived late time-in, China and Christmas rules exist.
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  const need = (what, ok) => { if(!ok) bad.push(what); };
  need('tdCols sends Time-in to the main column', /Today\.s classes\|Coming up\|\^\\s\*Time-in/.test(s));
  need('3359 painter leaves the one-line Brew in the main column', s.includes("c.classList.contains('c3590') && c.parentNode && c.parentNode.classList.contains('tcol-main')"));
  need('3359 painter keeps c3590, keep2773 and open', s.includes("c.classList.contains('keep2773') ? 'keep2773' : ''"));
  need('b3590 moves Brew only when it is not already at the end, before the More button (3805)', s.includes("(c.parentNode !== main || c.nextElementSibling !== at5)"));
  ['#v-today #lxNote.w3590{display:none', '#v-today .cn95 > .it ~ .it', '#v-today .x21c .i'].forEach(r => need('css3590 has ' + r, s.includes(r)));
  need('3591: the Final warning box is put back when another redraw takes it out', /keep3591[\s\S]{0,400}\$\('ftBox'\) \|\| !window\._FTLAST\) return;/.test(s));
  bad.forEach(b => console.error('Today calm check: ' + b));
  if(!bad.length) console.log('Today calm check OK · Time-in in the main column, Brew one line, no watcher loop');
  return bad.length > 0;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
