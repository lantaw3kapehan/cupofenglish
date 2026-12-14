// 3597 · Check my English, Today only, class-note auto-draft (Misty 14 Dec 2026)
module.exports = function(file){
  const fs = require('fs'), path = require('path'), s = fs.readFileSync(file, 'utf8'), bad = [];
  const rd = fs.readFileSync(path.join(path.dirname(file), 'reader/index.html'), 'utf8'), tr = fs.readFileSync(path.join(path.dirname(file), 'server/coe-tr.ts'), 'utf8');
  if(!/onclick="fix3597\(\$\{ti\},this\)">Check my English<\/button>/.test(s) || !/fn: 'fixEn'/.test(s)) bad.push('monthly feedback: Check my English button missing');
  if(!/if \(FIX\) \{/.test(tr) || !/Fix only spelling, grammar, punctuation and capital letters/.test(tr)) bad.push('server coe-tr: fixEn missing or its brief changed');
  if(!/function fixUse3597\(ti\)\{ const X = FX3597\[ti\]; if\(!X \|\| !X\.parts\) return; if\(FBS\.texts\[ti\] !== X\.src\)/.test(s)) bad.push('Check my English: changes could land on edited text');
  if(!/body\.t3597:not\(\.more3597\) #v-today \.tcol-side > :not\(#ny2773\),body\.t3597:not\(\.more3597\) #v-today #cup3359,body\.t3597:not\(\.more3597\) #v-today > \.x21c,body\.t3597:not\(\.more3597\) #v-today > \.cn95\{display:none!important\}/.test(s) || !/window\.more3597 = /.test(s)) bad.push('Today only: More switch missing');
  if(!/function seen3597\(kind, p, u\)/.test(rd) || !/try\{ seen3597\(kind, printed, unit\); \}catch\(e\)\{\}/.test(rd)) bad.push('reader: pages shown are not kept for the class note');
  if(!/<script id="b3597n">/.test(s) || !/o\.value\.trim\(\) \|\| document\.activeElement === o/.test(s)) bad.push('class note: auto-draft missing or can overwrite typed text');
  bad.forEach(b => console.error('Teacher 3597 check: ' + b));
  if(!bad.length) console.log('Teacher 3597 check OK · Check my English, Today only, class-note draft');
  return bad.length > 0;
};
// 3597b · Win / Work on: kept per class at each tap, always saved with the note, matched by class in the feedback
module.exports.winWork = function(file){ const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  if(!/store\('set', 'coe\.nk2:' \+ c\.code/.test(s)) bad.push('the tap is not kept for this class');
  if(/if\(!s\.note \|\| s\.note\.pending \|\| s\.note\.date !== dd/.test(s)) bad.push('the tag is dropped again when the note is still on its way');
  if(!/if\(s\.note\.pending\)\{ gQueue\('tag', t\);/.test(s)) bad.push('a tag for a note on its way is not queued');
  if(!/o\.eventId && tags\.find\(x => x\.eventId && x\.eventId === o\.eventId\)/.test(s)) bad.push('feedback panel does not match the tag by class');
  bad.forEach(b => console.error('Win / Work on check: ' + b)); if(!bad.length) console.log('Win / Work on check OK'); return bad.length > 0; };
if(require.main === module){ const f = process.argv[2] || 'app.html', a = module.exports(f), b = module.exports.winWork(f); process.exit(a || b ? 1 : 0); }
