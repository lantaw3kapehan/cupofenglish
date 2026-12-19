// 3718: a student in a shared family with a package of their own (Michael: IELTS with Misty) gets that package's own summary when it is picked.
// Made-up rows. Usage: node tools/test-ownpkg-3718.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Own package check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => { const cols = ['code', 'name', 'teacher', 'enrolled', 'start', 'row', 'available', 'active', 'shared', 'course', 'source'];
      const mk = o => cols.map(c => o[c] == null ? '' : o[c]);
      AT = { cols, rows: [mk({ code: 'ST-2099-004', name: 'Sis', teacher: 'Julia', enrolled: 68, start: '2026-08-17', row: 1, available: 35, active: true, shared: 'ST-2099-014' }),
        mk({ code: 'ST-2099-014', name: 'Bro', teacher: 'Pam', start: '2026-08-17', row: 2, active: true }),
        mk({ code: 'ST-2099-014', name: 'Bro', teacher: 'Misty', enrolled: 30, start: '2026-12-14', row: 3, available: 30, active: true, course: 'IELTS' })] };
      const g0 = !!shGroup('ST-2099-014'); window.LS_PICK = { code: 'ST-2099-014', row: 3 }; const g1 = !!shGroup('ST-2099-014'); window.LS_PICK = { code: 'ST-2099-014', row: 2 }; const g2 = !!shGroup('ST-2099-014');
      return { g0, g1, g2 }; });
    if(r.g1){ bad++; console.error('Own package: the IELTS package still opens the shared summary'); }
    if(!r.g0 || !r.g2){ bad++; console.error('Own package: the shared package no longer opens the shared summary ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Own package: Michael-style own IELTS package gets its own summary; the shared package keeps the shared one');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
