// 3725: a teacher device follows version-t.txt, a management device follows version.txt; a missing version-t.txt falls back to version.txt.
// Usage: node tools/test-teachver-3725.js app.html
const path = require('path'), fs = require('fs');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Teacher version skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); let vt = 'present';
    await p.route('**/*', r => { const u = r.request().url();
      if(/version-t\.txt/.test(u)) return vt === 'present' ? r.fulfill({ body: '1\n' }) : r.fulfill({ status: 404, body: '' });
      if(/version\.txt/.test(u)) return r.fulfill({ body: '999999\n' });
      if(u === 'http://t.test/app.html') return r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.resolve(file), 'utf8') });
      if(u.startsWith('http://t.test/')){ const f = path.resolve(path.dirname(file), u.slice(14).split('?')[0]); return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f) }) : r.fulfill({ status: 404, body: '' }); }
      return r.abort(); });
    await p.goto('http://t.test/app.html'); await p.waitForTimeout(800);
    const run = role => p.evaluate(async role => { D = { mgr: role === 'mgr', me: { name: 'T' } }; return await verUrl3725(); }, role);
    const t = await run('teacher'), m = await run('mgr'); vt = 'missing'; const t2 = await run('teacher');
    if(t !== 1){ bad++; console.error('Teacher version: teacher device read ' + t + ', expected version-t.txt (1)'); }
    if(m !== 999999){ bad++; console.error('Teacher version: management device read ' + m + ', expected version.txt'); }
    if(t2 !== 999999){ bad++; console.error('Teacher version: with version-t.txt missing the teacher read ' + t2 + ', expected version.txt'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Teacher version: teachers follow version-t.txt, management version.txt, and a missing teacher file falls back');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
