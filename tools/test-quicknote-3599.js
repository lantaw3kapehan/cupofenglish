// 3599 · quick class note (Misty 14 Dec 2026): saving never waits, work-on first, today's notes on one screen, feedback reads the lines
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  if(!/const L = \(HWH\[code\] && HWH\[code\]\.list\) \|\| await wait\(hist\(code\), 600, \[\]\); await wait\(books1483\(code, L, text\), 600\);/.test(s)) bad.push('Save can wait for the homework history again');
  if(!/<script id="b3599">/.test(s) || !/id="qW"/.test(s) || !/What to work on/.test(s)) bad.push('quick note (work-on first) missing');
  if(!/if\(!qW\.value\.trim\(\)\)\{ qW\.classList\.add\('bad'\); qW\.focus\(\); toast\('Write one thing to work on'\); return; \}/.test(s)) bad.push('a note can be saved without a work-on');
  if(!/window\.qSplit3599 = n =>/.test(s) || !/if\(n\._k3599\) return n\._k3599 === 'Win' \? 'strengths' : 'areas';/.test(s)) bad.push('monthly feedback does not read Work on / Win lines');
  if(!/window\.finish3599 = function\(\)/.test(s) || !/Finish notes on one screen/.test(s)) bad.push("Today's class notes screen missing");
  if(!/const os = window\.openSheet;/.test(s)) bad.push('the quick-note look can leak into other sheets');
  bad.forEach(b => console.error('Quick note check: ' + b)); if(!bad.length) console.log('Quick note check OK · saving never waits, work-on first, one-screen notes, feedback lines');
  return bad.length > 0;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
// 3602 · enrolment of a partner student on IELTS / adult uses the partner's program label (Michael, Dr. Spring, 14 Dec 2026)
if(require.main !== module){ const f0 = module.exports; module.exports = function(file){ const s = require('fs').readFileSync(file, 'utf8'); let bad = f0(file);
  if(!/window\.paProg3602 = function\(partner, course\)/.test(s) || !/const p2 = paProg3602\(f\.partner, f\.course\)/.test(s)){ console.error('Partner program label check: IELTS / adult enrolments can be priced as young learners again'); bad = true; } else console.log('Partner program label check OK'); return bad; }; }
