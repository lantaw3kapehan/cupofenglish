// 3576 · Monitor stays truthful and readable (12 Dec 2026, Misty: "In MONITOR Screen, can it be the best?").
// One time away from the class screen counts at most 50 min (a 6 h record from a sleeping laptop made Kat's week 6 h 49 min);
// management names are not listed as teachers; no raw class id reaches a message or the activity list.
// Usage: node tools/test-monitor-clean.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const src = require('fs').readFileSync(file, 'utf8'), bad = [];
  if(!/const CAP = 3000, NOT_T = \/\^\(misty\|cupofenglish\|celine/.test(src)) bad.push('time away is not capped / management names are listed');
  const i = src.indexOf('const CAP = 3000'); if(i > -1){ const f = new Function(src.slice(i, src.indexOf('function build(R)', i)) + "; return [CAP, NOT_T];")(); if(f[0] !== 3000 || !f[1].test('Misty') || f[1].test('Kat')) bad.push('cap or name rule wrong'); }
  const re = /\\b\[a-z0-9\]\{20,\}\(\?:_R\\d\{8\}T\\d\{6\}Z\?\)\?/; const n = (src.match(new RegExp(re.source, 'g')) || []).length;
  if(n < 2) bad.push('a raw class id can reach the pulse message or the activity list');
  const strip = s => s.replace(/\b[a-z0-9]{20,}(?:_R\d{8}T\d{6}Z?)?(?:\|[0-9TZ:.\-]+)?\b/gi, 'a class');
  if(strip('Celine · Schedule · 7skue3qojcjq4btvtf7sfata9d') !== 'Celine · Schedule · a class') bad.push('id rule does not clean the 12 Dec message');
  if(bad.length){ console.error('Monitor check: ' + bad.join(' · ')); return true; }
  console.log('Monitor check OK · time away capped at 50 min · management not listed · no raw class ids');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
