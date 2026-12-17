// 3669 (teacher audit T14): Give homework, Check homework and Writing correction open with the student's code and name in the address,
// then move them out of the address bar and history at once; the page still knows the student, and a reload keeps it.
// Synthetic data only. Usage: node tools/test-hw-url-3669.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Homework address check could not run'); return true; } console.log('Homework address check skipped · playwright not installed here'); return false; }
  const dir = path.dirname(path.resolve(file)); let bad = 0; const seen = [];
  /* 3670 (T25): Class Games and the After-Class Quiz save stars and points only for a student confirmed from the class list */
  const g = require('fs').readFileSync(dir + '/games/index.html', 'utf8'), q = require('fs').readFileSync(dir + '/games/quiz.html', 'utf8');
  if(!/if\(!\/\^ST-\\d\{4\}-\\d\{3\}\$\/i\.test\(code\)\) return;/.test(g)){ bad++; console.error('Games: stars are saved for a typed name (no confirmed student)'); }
  if(!/function save\(\)\{ if\(!WHO \|\| !\/\^ST-/.test(q)){ bad++; console.error('Quiz: points are saved for a typed name (no confirmed student)'); }
  const b = await chromium.launch();
  try{
    for(const pg of ['give.html', 'writing.html', 'index.html']){
      const p = await b.newPage(); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      await p.goto('file://' + dir + '/homework/' + pg + '?code=ST-2099-001&n=Sample%20Kid'); await p.waitForTimeout(800);
      const look = () => p.evaluate(() => { const k = (location.search.match(/[?&]k=([a-z0-9]+)/) || [])[1], s = k ? sessionStorage.getItem('coe.hwq.' + k) || '' : '', P = new URLSearchParams(s), stu = document.getElementById('stu'); return { url: location.href, q: [P.get('code'), P.get('n')], stu: stu ? stu.value : null }; });
      const a = await look();
      await p.reload(); await p.waitForTimeout(600);
      const c = await look();
      if(/ST-2099-001|Sample/.test(a.url) || !/[?&]k=[a-z0-9]+/.test(a.url)){ bad++; console.error('Homework address: ' + pg + ' still shows the student in the address · ' + a.url.replace(/^.*homework/, 'homework')); }
      if(!a.q || a.q[0] !== 'ST-2099-001' || a.q[1] !== 'Sample Kid'){ bad++; console.error('Homework address: ' + pg + ' lost the student · ' + JSON.stringify(a.q)); }
      if(!c.q || c.q[0] !== 'ST-2099-001' || (c.stu !== null && c.stu !== 'Sample Kid')){ bad++; console.error('Homework address: ' + pg + ' lost the student after a reload · ' + JSON.stringify(c.q)); }
      seen.push(pg); await p.close();
    }
  } finally { await b.close(); }
  if(!bad) console.log('ok   games and quiz save only for a confirmed student · homework pages: the student\'s code and name leave the address at once and survive a reload (' + seen.join(', ') + ')');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
