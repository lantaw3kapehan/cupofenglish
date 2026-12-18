// 3593 · stall reporter: a stuck page (2 s or more) is reported to the speed records with the screen, minutes open, page size, memory, tabs, last click.
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  if(!s.includes('<script id="b3593">')) bad.push('b3593 missing');
  if(!/fn: \('stall:' \+/.test(s)) bad.push('stall row missing');
  if(!/if\(gap < 2000 \|\| document\.hidden( \|\| !document\.hasFocus\(\) \|\| away3635 >= prev - 50( \|\| \(window\.__dlg3699 && window\.__dlg3699\(prev, now\)\))?)?\) return;/.test(s)) bad.push('hidden tabs must not report');   // 3635: also not a gap spent in another window · 3699: nor one spent in a question box
  bad.forEach(b => console.error('Stall check: ' + b)); if(!bad.length) console.log('Stall check OK');
  return bad.length > 0; };
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
