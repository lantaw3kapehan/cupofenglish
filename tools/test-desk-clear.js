// 3571 · the To do / Overview lane counts treat a card that says it has nothing as all clear (12 Dec 2026, Misty: Decide · 1 while
// "For your decision · Nothing waiting for your decision"). Takes the desk engine's all-clear rule from the app and tries the cards' words.
// Usage: node tools/test-desk-clear.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const src = require('fs').readFileSync(file, 'utf8'), m = src.match(/\/\^\(\?:\.\*\\n\)\?\(all approved\|[^\n]*?\)\/i(?=\.test\(txt\.slice\(0, 200\)\))/);
  if(!m){ console.error('Desk all-clear check: rule not found'); return true; }
  const re = eval(m[0]);
  const clear = ['For your decision\nNothing waiting for your decision', 'Lates\nNothing to Decide', 'Picture check\nAll clear', 'From Teachers\nNothing New'];
  const busy = ['For your decision · 2\nPay to release · ₱19,580', 'Do next\n7 to act on now'];
  const bad = clear.filter(t => !re.test(t.slice(0, 200))).map(t => 'NOT CLEAR: ' + t.split('\n')[1]).concat(busy.filter(t => re.test(t)).map(t => 'WRONGLY CLEAR: ' + t.split('\n')[0]));
  if(bad.length){ console.error('Desk all-clear check: ' + bad.join(' · ')); return true; }
  console.log('Desk all-clear check OK · "Nothing waiting…" counts as all clear; cards with work still count');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
