// 3571 · the To do / Overview lane counts treat a card that says it has nothing as all clear (12 Dec 2026, Misty: Decide · 1 while
// "For your decision · Nothing waiting for your decision"). Runs the desk engine's all-clear rule from the app on the cards' words,
// with and without line breaks (a closed row's text has none).
// Usage: node tools/test-desk-clear.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const src = require('fs').readFileSync(file, 'utf8'), i = src.indexOf('window.clr3571 = function'), j = src.indexOf('return false; };', i);
  if(i < 0 || j < 0){ console.error('Desk all-clear check: rule not found'); return true; }
  if(!/vt\.querySelectorAll\('#fy2630'\)\)\.forEach/.test(src)){ console.error('Desk all-clear check: To do copy of For your decision is not kept up to date'); return true; }
  if(/fn === 'mgmtOverview' && typeof D !== 'undefined' && D && D\.mgr && typeof LIVE !== 'undefined' && LIVE && TOKEN\) return ovDb/.test(src)){ console.error('Desk all-clear check: Overview waits for the live line and uses an old saved copy first'); return true; }
  if(/clear: !w, wait: w/.test(src)){ console.error('Desk check: a card never drawn this session counts as All clear'); return true; }
  if(!/function textOf\(el\)/.test(src) || !/var txt = textOf\(el\)\.trim\(\)/.test(src)){ console.error('Desk check: closed rows are read without line breaks (glued words)'); return true; }
  if(!/3573c/.test(src) || !/const old = x => !x \|\| typeof x !== 'object' \|\| !x\.built/.test(src)){ console.error('Desk check: an old Overview copy (built days ago) can still be shown'); return true; }
  const window = {}; eval(src.slice(i, j + 16)); const f = window.clr3571;
  const clear = [['For your decision\nNothing waiting for your decision', 'For your decision'], ['For your decisionNothing waiting for your decision', 'For your decision'],
    ['Lates\nNothing to Decide', 'Lates'], ['Picture checkAll clear', 'Picture check'], ['From Teachers\nNothing New', 'From Teachers']];
  const busy = [['For your decision · 2\nPay to release · ₱19,580', 'For your decision · 2'], ['Do next7 to act on now', 'Do next'], ['Notes\nNothing to decide yet but 3 waiting', 'Notes']];
  clear.push(['For your decisionNothing waiting for your decision', 'For your decisionNothing waiting for your decision', 'For your decision']);
  const bad = clear.filter(([t, h, ti]) => !f(t, h, ti)).map(([t]) => 'NOT CLEAR: ' + t.replace('\n', ' | ')).concat(busy.slice(0, 2).filter(([t, h]) => f(t, h)).map(([t]) => 'WRONGLY CLEAR: ' + t.split('\n')[0]));
  if(bad.length){ console.error('Desk all-clear check: ' + bad.join(' · ')); return true; }
  console.log('Desk all-clear check OK · "Nothing waiting…" counts as all clear, also in a closed row; cards with work still count');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
