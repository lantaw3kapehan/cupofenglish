// 3565 · cancelled-class picture: the reason does not repeat who asked (11 Dec 2026, Misty: "Parent Asked · Hello teacher! …" under Reason
// while "Requested by: Parent" is right below). Takes cxWho2293 from the app and checks both ways of writing who asked.
// Usage: node tools/test-reason-who.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const src = require('fs').readFileSync(file, 'utf8'), i = src.indexOf('const cxWho2293 = ');
  if(i < 0){ console.error('Reason check: cxWho2293 missing'); return true; }
  const j = src.indexOf('return { r: String(r || \'\'), k }; };', i); const f = new Function(src.slice(i, j + 36) + '; return cxWho2293;')();
  const C = [['Parent Asked · Hello teacher! I cannot attend the Sunday class.', 'Hello teacher! I cannot attend the Sunday class.', 'parent'],
    ['Teacher asked: sick', 'sick', 'teacher'], ['Parent asked · Due to a family emergency. · from the parent', 'Due to a family emergency.', 'parent'], ['Family trip · from the parent', 'Family trip', 'parent'], ['Parents asked for more speaking', 'Parents asked for more speaking', ''], ['Student sick', 'Student sick', '']];
  const bad = C.filter(([a, r, k]) => { const o = f(a); return o.r.trim() !== r || o.k !== k; });
  bad.forEach(([a]) => console.error('Reason check: wrong for "' + a + '" → ' + JSON.stringify(f(a))));
  if(!bad.length) console.log('Reason check OK · "Parent Asked · …" shows only the parent\'s words; Requested by says who (' + C.length + ' cases)');
  return bad.length > 0;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
