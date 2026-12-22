// 3745: the Celebrate level line never names a children's exam for an adult; young learners keep it in English and Chinese. Usage: node tools/test-adult-card-3745.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Adult card check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Adult card: ' + m); } };
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort()); await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { if(!window.celLevel3745) return null; const L = ['PRE-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']; return { a: L.map(l => celLevel3745(l, true)), k: L.map(l => celLevel3745(l, false)) }; });
    need(r, 'no level line'); if(r){ need(r.a.every(x => x && x[0] && x[1] && !/YLE|Movers|Starters|Flyers|KET|少儿|below/i.test(x.join(' '))), 'adults: ' + JSON.stringify(r.a)); need(r.k.slice(0, 3).every(x => /YLE/.test(x[0]) && /剑桥少儿英语/.test(x[1])), 'young learners: ' + JSON.stringify(r.k)); if(process.env.SHOW) console.log(JSON.stringify(r, null, 1)); }
  } finally { await b.close(); } if(!bad) console.log('ok   Adult card: no children\'s exam for adults; young learners keep it in both languages'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
