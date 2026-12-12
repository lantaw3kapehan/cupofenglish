// 3580 · one management tab downloads a new version (Misty 12 Dec 18:07: Celine's 3 tabs froze at each release).
// Usage: node tools/test-one-download-3580.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  if(!/function fetchUpdateFull\(\)\{ try\{ if\(typeof D !== 'undefined' && D && D\.mgr\)\{ const f = \+\(localStorage\.getItem\('coe\.upd\.fetch'\)/.test(s)) bad.push('every management tab downloads the new version again');
  if(!/localStorage\.setItem\('coe\.newV', String\(m\[1\]\)\)/.test(s)) bad.push('the other tabs are no longer told about the new version');
  if(!/const nv = \+\(localStorage\.getItem\('coe\.newV'\) \|\| 0\); if\(nv > COE_V\) return true;/.test(s)) bad.push('newerSaved no longer reads coe.newV');
  if(bad.length){ console.error('One-download check: ' + bad.join(' · ')); return true; }
  console.log('One-download check OK · one management tab downloads · the others show Update app');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
