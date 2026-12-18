// 3699: time spent in the browser's own question boxes (prompt / confirm / alert) is not reported as a freeze. Holds a prompt open for 2.5 s
// and checks the speed reporter knows that time was a question box. Usage: node tools/test-dlg-3699.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Question box check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    p.on('dialog', d => setTimeout(() => d.accept('test').catch(() => {}), 2500));
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { if(typeof window.__dlg3699 !== 'function') return { err: 'no reporter hook' }; const a = performance.now(); const v = prompt('What is wrong?', ''); const z = performance.now();
      return { v, held: Math.round(z - a), inside: window.__dlg3699(a + 100, z - 100), outside: window.__dlg3699(z + 50, z + 2000) }; });
    if(r.err) { bad++; console.error('Question boxes: ' + r.err); }
    else if(r.v !== 'test' || r.held < 2000 || !r.inside || r.outside){ bad++; console.error('Question boxes: ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Question boxes: time in prompt/confirm is not reported as a freeze; the answer still comes back');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
