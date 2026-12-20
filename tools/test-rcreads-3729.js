// 3729: coe-pkc pkgcheck, coe-tnote all and coe-trials {recon} are reads, so they no longer wipe the repeated-read memory (b3304).
// Usage: node tools/test-rcreads-3729.js app.html
const path = require('path'), fs = require('fs');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Read memory skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); let sent = 0;
    await p.route('**/*', r => { const u = r.request().url();
      if(u === 'http://t.test/app.html') return r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.resolve(file), 'utf8') });
      if(/functions\/v1\//.test(u)){ sent++; return r.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: '{"ok":true}' }); }
      if(u.startsWith('http://t.test/')){ const f = path.resolve(path.dirname(file), u.slice(14).split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await p.goto('http://t.test/app.html'); await p.waitForTimeout(1500);
    const F = 'https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/';
    const cases = [['coe-pkc', { token: 't', op: 'pkgcheck' }], ['coe-tnote', { token: 't', op: 'all' }], ['coe-trials', { token: 't', recon: 75 }]];
    for(const [fn, body] of cases){
      const r = await p.evaluate(async ([F, fn, body]) => { const post = (f, b) => fetch(F + f, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b) }).then(x => x.text());
        const S = window.__rc3304; await post('coe-mgmt', { op: 'overview', token: 't' }); const c0 = S.clear, h0 = S.hit;
        await post(fn, body); await post('coe-mgmt', { op: 'overview', token: 't' }); return { cleared: S.clear - c0, hit: S.hit - h0 }; }, [F, fn, body]);
      if(r.cleared || !r.hit){ bad++; console.error('Read memory: ' + fn + ' ' + JSON.stringify(body) + ' wiped the memory (' + JSON.stringify(r) + ')'); }
    }
    const w = await p.evaluate(async F => { const S = window.__rc3304, c0 = S.clear; await fetch(F + 'coe-tnote', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ token: 't', op: 'save', body: 'x' }) }); return S.clear - c0; }, F);
    if(!w){ bad++; console.error('Read memory: a save (coe-tnote save) no longer clears the memory'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Read memory: pkgcheck, tnote all and trials recon keep the memory; a save still clears it');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
