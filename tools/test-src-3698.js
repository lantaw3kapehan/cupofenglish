// 3698: partner students saved as "Partner – Jinan – Dr. Spring" show the same partner name as the others; new trial bookings save without
// "Partner – ". Reads the two pieces of app.html and runs them. Usage: node tools/test-src-3698.js app.html
const fs = require('fs');
module.exports = async function(file){ const s = fs.readFileSync(file, 'utf8'); let bad = 0; const fail = m => { bad++; console.error('Source names: ' + m); };
  const a = s.indexOf('const srcKind = v =>'), b = s.indexOf('const SRCL =', a);
  if(a < 0 || b < 0) fail('list code not found'); else {
    const E = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const f = new Function('E', s.slice(a, b) + '; return srcText;')(E);
    const T = { 'Partner – Jinan – Dr. Spring': '<span>Jinan – Dr. Spring</span>', 'Jinan – Dr. Spring': '<span>Jinan – Dr. Spring</span>', 'Partner –': '<span>Partner · not named</span>',
      'ST-2021-014 – Haomei': '<span>Referred by Haomei (ST-2021-014)</span>', 'COE – Misty': '<span>CupOfEnglish</span>' };
    for(const k in T){ const r = f(k); if(r !== T[k]) fail(JSON.stringify(k) + ' → ' + r); } }
  const m = s.match(/if\(f\.src\) x\.source = f\.src === 'Partner' \? ([^:]+?) :/); if(!m || /'Partner – '/.test(m[1])) fail('new students still saved with "Partner – "');
  if(!bad) console.log('ok   Source names: one name per partner on Students; new bookings save it the same way'); return bad > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
