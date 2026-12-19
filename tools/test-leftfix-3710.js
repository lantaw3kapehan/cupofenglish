// 3710: a month fix for never-counted lessons (left) plus returned lessons must not make "Numbers don't agree" (Sunny ST-2025-011, ST-2024-151)
const fs = require('fs');
module.exports = async function(file){ const s = fs.readFileSync(file, 'utf8'); let bad = 0;
  const sp = s.match(/function split\(s, chk\)\{[\s\S]*?return o; \}/), ck = s.match(/window\.chk2523 = function[\s\S]*?catch\(e\)\{ return chk; \} \};/);
  if(!sp || !ck){ console.error('Left-fix check: code not found'); return true; }
  const n1 = x => Math.round(x * 10) / 10, window = {}, localStorage = { getItem: () => JSON.stringify([{ code: 'ST-2025-011', ym: '2026-03', v: 1, was: 0, left: true }]) }, AT = {};
  const split = eval('(' + sp[0] + ')'); eval(ck[0]);
  const A = split({ carry: 3, add: 0, new: 33, used: 31.5, now: 5 }, window.chk2523('ST-2025-011', { ok: true, now: 5, unk: 0.5 }));
  const C = split({ carry: 3, add: 0, new: 33, used: 31.5, now: 6 }, window.chk2523('ST-2025-011', { ok: true, now: 5, unk: 0.5 }));
  if(!A.ok){ bad++; console.error('Left-fix check: Sunny still shows ' + A.why); }
  if(C.ok){ bad++; console.error('Left-fix check: a real difference is no longer caught'); }
  if(!bad) console.log('ok   Left-fix check: a month fix already in the database figure is not taken off twice; real differences still caught');
  return bad > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
