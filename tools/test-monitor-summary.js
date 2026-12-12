// 3577 · Monitor opens on the summary for Today (Misty 12 Dec "Build it now", mock "Monitor · redesign mock").
// Guards: the summary and the full board come from the same data and rules (miss, lateT, moTagged, one feed list);
// the full board, its tabs and decisions stay one click away; a link from Overview or a teacher card opens the full board.
// Usage: node tools/test-monitor-summary.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  const has = (re, msg) => { if(!re.test(s)) bad.push(msg); };
  has(/const sumOn = tday && !moFull\(\);/, 'Today no longer opens on the summary');
  has(/\(sumOn \? summary\(d\) : tabBar\(M\.tab\) \+/, 'the full board is not behind the summary switch');
  has(/function feed\(\)\{ const L = feedList\(M\.tab, M\.who\);/, 'the board and the summary no longer share one activity list');
  has(/function summary\(d\)\{[^]*?const m = miss\(c\);[^]*?tg\[c\.id \+ '\|video'\]/, 'the summary does not use the board rules (miss, decided items)');
  has(/window\.moAtt = k => \{ if\(k\) try\{ localStorage\.setItem\('coe\.mo\.full', '1'\)/, 'Overview links do not open the full board');
  has(/window\.moFocus = n => \{/, 'teacher cards do not open her classes');
  has(/Show full board/, 'the switch to the full board is gone');
  const i = s.indexOf('function summary(d){'), j = s.indexOf("window.moFullSet", i);
  if(i > -1 && /·/.test(s.slice(i, j).replace(/\/\*[^]*?\*\//g, ''))) bad.push('a "·" bullet inside a summary sentence (full sentences only)');
  if(bad.length){ console.error('Monitor summary check: ' + bad.join(' · ')); return true; }
  console.log('Monitor summary check OK · Today opens on the summary · same rules as the board · full board one click away');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
