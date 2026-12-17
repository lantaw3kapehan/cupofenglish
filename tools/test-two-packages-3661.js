// 3661 (17 Dec 2026, Grace ST-2024-050): a month correction is one number for the whole student, so on a student with two packages it is
// only offered before the second package starts (app) and refused by the server from that month. Source check.
// Usage: node tools/test-two-packages-3661.js app.html   (returns true when it FAILED)
const fs = require('fs'), path = require('path');
module.exports = async function(file){
  const s = fs.readFileSync(file, 'utf8'), o = fs.readFileSync(path.join(path.dirname(path.resolve(file)), 'server/coe-ops.ts'), 'utf8'); let bad = 0;
  if(!/if\(two\) opts = opts\.filter\(function\(x\)\{ return x\.ym < two; \}\);/.test(s) || !/\+ twoTxt \+ \(F\.length/.test(s)){ bad++; console.error('Two packages: the form still offers months after the second package starts'); }
  if(!/S\.length > 1 && ym >= S\[S\.length - 1\]\) return out\(\{ ok: false/.test(o)){ bad++; console.error('Two packages: the server still saves a month correction when two packages run'); }
  if(!bad) console.log('ok   month correction: two-package students only before the second package (app and server)');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
