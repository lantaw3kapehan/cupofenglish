// 3592 · quiet setters: the first script in <head> skips setting a value that is already there (attributes, classes, title, single text),
// so the page-wide watchers wake only for real changes (Celine's freezes, 13 Dec 2026). It must stay before every other script.
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [], i = s.indexOf('<script id="q3592">'), j = s.indexOf('<script');
  if(i < 0) bad.push('q3592 missing'); else if(i !== j) bad.push('q3592 is not the first script in <head>');
  if(!/n !== 'src' && this\.getAttribute\(n\) === String\(v\)/.test(s)) bad.push('setAttribute skip (src excluded) missing');
  bad.forEach(b => console.error('Quiet setters check: ' + b));
  if(!bad.length) console.log('Quiet setters check OK · first in <head>, src left alone');
  return bad.length > 0;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
