// 3719: a student with two packages (Michael: shared with Jasmine + own IELTS with Misty) sees both at the top of the student page.
// Made-up rows and a minimal page. Usage: node tools/test-twopkg-3719.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Two packages check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const cols = ['code', 'name', 'teacher', 'enrolled', 'start', 'row', 'available', 'active', 'shared', 'course', 'finished', 'carry'];
      const mk = o => cols.map(c => o[c] == null ? '' : o[c]);
      const set = rows => { AT = { cols, rows }; };
      const page = () => { let sb = document.getElementById('sheetBody'); if(!sb){ sb = document.createElement('div'); sb.id = 'sheetBody'; document.body.appendChild(sb); }
        sb.innerHTML = '<div class="row"><span class="chip">Pam</span><span class="chip">Misty <span>(previous)</span></span></div><button class="btn ghost sm" onclick="tabSheet(\'INDPKG\',\'Lesson summary\',\'ST-2099-014\')">Lesson Summary</button><div class="cd72 jy72"><div class="top"><b>With us</b><span>since 9 Feb · 18.5 units done on this package</span></div></div><div class="tl72"><div data-go="left"><small>Lessons Left</small><b>30</b><span>on the package</span></div></div>'; return sb; };
      STU = { code: 'ST-2099-014' };
      set([mk({ code: 'ST-2099-004', name: 'Sis', teacher: 'Julia', enrolled: 68, start: '2026-08-17', row: 1, available: 35, active: true, shared: 'ST-2099-014', finished: 16.5 }),
        mk({ code: 'ST-2099-014', name: 'Bro', teacher: 'Pam', start: '2026-08-17', row: 2, active: true, finished: 8 }),
        mk({ code: 'ST-2099-014', name: 'Bro', teacher: 'Misty', enrolled: 30, start: '2026-12-14', row: 3, available: 30, active: true, course: 'IELTS', finished: 0 })]);
      let sb = page(); window.__ap3719(); const two = { tile: sb.querySelector('[data-go="left"]').textContent, units: sb.querySelector('.jy72 .top span').textContent, chip: sb.querySelectorAll('.chip')[1].textContent };
      sb.querySelector('button').click(); two.menu = (document.getElementById('pm3719') || {}).textContent || '';
      set([mk({ code: 'ST-2099-014', name: 'Bro', teacher: 'Pam', enrolled: 30, start: '2026-08-17', row: 2, available: 12, active: true })]);
      sb = page(); window.__ap3719(); const one = { tile: sb.querySelector('[data-go="left"]').textContent, oc: sb.querySelector('button').getAttribute('onclick') };
      return { two, one }; });
    const T = r.two; if(!/35 · 30/.test(T.tile) || !/Shared · IELTS/.test(T.tile)){ bad++; console.error('Two packages: Lessons Left tile ' + JSON.stringify(T.tile)); }
    if(!/across 2 packages/.test(T.units)){ bad++; console.error('Two packages: units line ' + JSON.stringify(T.units)); }
    if(/previous/.test(T.chip) || !/IELTS/.test(T.chip)){ bad++; console.error('Two packages: teacher chip ' + JSON.stringify(T.chip)); }
    if(!/Shared with Sis · 35 left/.test(T.menu) || !/IELTS · Misty · 30 left/.test(T.menu)){ bad++; console.error('Two packages: Lesson Summary menu ' + JSON.stringify(T.menu)); }
    if(!/Lessons Left30on the package/.test(r.one.tile) || !/INDPKG/.test(r.one.oc || '')){ bad++; console.error('Two packages: a one-package student was changed ' + JSON.stringify(r.one)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   Two packages: Lessons Left per package, IELTS teacher not "previous", units across both, Lesson Summary asks which; one-package students unchanged');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
