/* 3406 (Misty 7 Dec "one engine so we don't keep coming back"): every picture wraps its text with ONE engine, ui/pictext.js (CoePic).
   This check fails a release if a page brings in its own line wrapping again (a loop that measures text and pushes a new line).
   A layout that is not plain wrapping (e.g. balancing a title over even lines) may carry the marker "own-lines-ok" with a reason. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const files = ['app.html', 'reader/index.html', 'homework/writing.html', 'homework/give.html', 'homework/index.html', 'talk/index.html', 'games/index.html', 'games/quiz.html', 'games/teen.html', 'stories/index.html', 'partner/index.html', 'homework/snap.js', 'homework/hdr.js'];
const bad = [];
files.forEach(f => { const p = path.join(R, f); if(!fs.existsSync(p)) return; fs.readFileSync(p, 'utf8').split('\n').forEach((l, i) => {
  if(/measureText\([^)]*\)\.width\s*\+?[^;]{0,30}>\s*[\w.]/.test(l) && /\b(out|L|lines|res|rows)\.push\(/.test(l) && !/own-lines-ok/.test(l)) bad.push(f + ':' + (i + 1) + '  ' + l.trim().slice(0, 120));
  /* 3413: a line that shrinks the font or shortens the text in a loop until it fits → use CoePic.fit / CoePic.clip */
  if(/while\s*\([^)]*measureText/.test(l) && /(-=|--|\*=|slice\(0,\s*-)/.test(l) && !/own-lines-ok/.test(l)) bad.push(f + ':' + (i + 1) + '  fit/clip by hand (use CoePic.fit or CoePic.clip): ' + l.trim().slice(0, 100)); }); });
const need = ['app.html', 'reader/index.html', 'homework/writing.html', 'homework/give.html', 'homework/index.html', 'talk/index.html', 'games/index.html', 'games/quiz.html'].filter(f => !fs.readFileSync(path.join(R, f), 'utf8').includes('ui/pictext.js'));
if(bad.length || need.length){ console.error('Picture text check FAILED · wrap text with CoePic (ui/pictext.js), not your own loop:\n  ' + bad.join('\n  ') + (need.length ? '\n  does not load ui/pictext.js: ' + need.join(', ') : '')); process.exit(1); }
console.log('Picture text check OK · one engine (ui/pictext.js) wraps the text in every picture');
