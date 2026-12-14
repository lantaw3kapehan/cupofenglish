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
  if(!/window\.paProg3602 = function\(partner, course\)/.test(s) || !/const p2 = paProg3602\(f\.partner, f\.course\)/.test(s)){ console.error('Partner program label check: IELTS / adult enrolments can be priced as young learners again'); bad = true; } else console.log('Partner program label check OK');
  /* 3604: renewals use the same rule, from the course the student's classes use */
  if(!/RPS\.course = Object\.keys\(BK\)/.test(s) || !/paProg3602\(f\.partner, S\.course\)/.test(s)){ console.error('Partner program label check: IELTS / adult renewals can be priced as young learners again'); bad = true; } else console.log('Renewal partner label check OK');
  /* 3604: the freeze fixes stay: no page-wide restyle on background redraws, To do's timed round is a safety net, the visits line stays in its row */
  if(!/function quiet\(\)\{ if\(Date\.now\(\) - UA > 1500/.test(s) || !/\(on \? 20000 : 120000\)/.test(s) || !/c\.closest\('\.dk-b'\)\)\{ \/\* 3604/.test(s)){ console.error('Freeze check: a background redraw restyles the whole page again (Celine 14 Dec)'); bad = true; } else console.log('Freeze check OK · background redraws leave the page style alone');
  /* 3605: the wrap-up comes at 2 minutes and takes over Next (Misty 14 Dec); the full click test is tools/qa/wrap_3604.py */
  { const sj = require('fs').readFileSync(require('path').join(require('path').dirname(file), 'ui/simple.js'), 'utf8');
    if(!/const WARN = 2;/.test(sj) || !/function nextWrap\(on\)/.test(sj) || /class="no">Later<\/button/.test(sj)){ console.error('Wrap up check: the 2-minute Wrap up on Next is gone, or Later is back'); bad = true; } else console.log('Wrap up check OK · 2 minutes · Next becomes Wrap up'); }
  /* 3606: an open class row on Today always shows the card Today drew last (Dezza's "In · saving…" stayed 30 min) */
  if(!/rank = c => \(c\.closest\('#tv2'\) \? -4 : 0\)/.test(s) || !/c\.dataset\.p1105 = 'in\|' \+ id/.test(s)){ console.error('Open row check: an open class row can show an old copy of its card again (In · saving… stuck)'); bad = true; } else console.log('Open row check OK · the newest card wins, saving marks clear when done');
  return bad; }; }
