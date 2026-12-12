// 3578 · one engine for validity and for Monitor counts (audit 12 Dec 2026).
// Validity: To do and For your decision list every PACKAGE whose own validity ended with lessons left (Grace, Emma were hidden
// behind a newer package). Overview's Teachers Today counts come from Monitor's own counts(), not a second copy of the rules.
// Usage: node tools/test-one-engine-3578.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  if(!/window\.validityEndedAll = endedAll;/.test(s)) bad.push('no per-package validity list');
  if((s.match(/window\.validityEndedAll \? validityEndedAll\(\)/g) || []).length < 2) bad.push('To do or For your decision no longer reads every package');
  const i = s.indexOf('function endedAll(){'); if(i < 0 || !/dl >= t\) return;[^]*?out\[key\]/.test(s.slice(i, i + 2000)) || /nw\[k\] !== dl|dl !== nw\[k\]/.test(s.slice(i, i + 2000))) bad.push('older packages are skipped again');
  if(!/function counts\(\)\{ if\(window\.moCounts\) return moCounts\(\);/.test(s) || !/window\.moCounts = \(\) =>/.test(s)) bad.push("Overview's Teachers Today counts its own way again");
  if(!/window\.dl2911up = function/.test(s) || !/(?:const|let) U = window\.dl2911up \? dl2911up\(21\)/.test(s)) bad.push("Overview's Coming up no longer reads the Deadlines engine");
  if(bad.length){ console.error('One-engine check: ' + bad.join(' · ')); return true; }
  console.log('One-engine check OK · validity per package · Overview counts from Monitor · Coming up from Deadlines');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
