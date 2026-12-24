// 3652 (teacher audit 17 Dec, T03): My students filter counts come from the whole roster, not the rows on screen.
// 29 synthetic learners (3 ending soon, 9 with a class later today, 5 without a class note): All → Ending soon keeps "All · 29" and
// "Class later today · 9", shows "Showing 3 of 29"; the filters are one at a time; search narrows the shown count only; no results says so.
// Usage: node tools/test-students-filters-3652.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Students filter check could not run'); return true; } console.log('Students filter check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200))); p.on('console', m => { if(m.type() === 'error' && !/Failed to load|ERR_/.test(m.text())) errs.push(m.text().slice(0, 200)); });
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const today = ymdLocal(new Date()), S = [], C = [];
      for(let i = 1; i <= 29; i++){ const code = 'ST-2099-' + String(i).padStart(3, '0');
        S.push({ code, name: 'Learner' + String.fromCharCode(64 + ((i - 1) % 26) + 1) + i, cn: i === 4 ? '小明' : '', book: 'OD2', left: i <= 3 ? 2 : 20, note: i > 24 ? null : { ended: 'Unit 2 · p. 14', date: today } });
        if(i >= 2 && i <= 10){ const st = new Date(); st.setHours(23, 30, 0, 0); C.push({ id: 'c' + i, day: today, code, start: st.toISOString(), end: new Date(+st + 25 * 6e4).toISOString(), student: 'x' }); } }
      D = { mgr: false, me: { name: 'Testteacher' }, today, students: S, schedule: C, moved: [{ code: 'ST-2099-099', name: 'Former' }] };
      try{ render(); }catch(e){} await W(2500); try{ go('students'); STU_FILTER = 'all'; renderStudents(); }catch(e){} await W(400);
      const R = () => document.getElementById('t80-students'), chips = () => [...R().querySelectorAll('.t79 button')], go80 = async n => { await W(2300); chips().find(b => b.textContent.startsWith(n)).click(); await W(500); };   /* 3800: the teachers' new Students */
      const now80 = () => ({ seg: chips().map(b => b.textContent), on: (chips().find(b => b.classList.contains('on')) || {}).textContent, vis: R().querySelectorAll('.l73').length, txt: (R().querySelector('.em') || {}).textContent || '' }), find = async v => { const q = R().querySelector('[data-q81]'); q.value = v; q.dispatchEvent(new Event('input', { bubbles: true })); await W(600); };
      await W(600); out.all = now80(); await go80('Ending Soon'); out.low = now80(); await go80('No Class Note Yet'); out.nonote = now80(); await go80('Class Later Today'); out.later = now80(); await go80('All'); out.back = now80(); await find('小明'); out.search = now80(); await find('zzzz-no-such'); out.none = now80();
      return out; });
    const want = s => ['All 29', 'Class Later Today 9', 'Ending Soon 3', 'No Class Note Yet 5', 'No Longer With You 1'].every(x => s.seg.includes(x));
    for(const [k, n, on] of [['all', 29, 'All'], ['low', 3, 'Ending Soon'], ['nonote', 5, 'No Class Note Yet'], ['later', 9, 'Class Later Today'], ['back', 29, 'All'], ['search', 1, 'All'], ['none', 0, 'All']]) if(!want(r[k]) || r[k].vis !== n || !r[k].on.startsWith(on) || (k === 'none' && r[k].txt !== 'Nobody with this name.')){ bad++; console.error('Students: ' + k + ' → ' + JSON.stringify(r[k])); }
    if(bad && errs.length) console.error('Students errors: ' + errs.slice(0, 5).join(' | '));
  } finally { await browser.close(); }
  if(!bad) console.log('ok   My students: counts from the whole roster (All 29, later today 9, no note 5) through Ending soon, No class note yet, back to All, search and no results');
  return bad > 0;
};
// 3652b: the Students menu badge says what it counts and opens that list
const _o3652 = module.exports; module.exports = async function(file){ let f = await _o3652(file); const s = require('fs').readFileSync(file, 'utf8');
  if(!/var txt = n \+ ' report' \+ \(\+n === 1 \? '' : 's'\) \+ ' to write';/.test(s) || !/closest\('#navIn \.n1112'\) && typeof setFilter === 'function'\) setTimeout\(function\(\)\{ try\{ setFilter\('due'\)/.test(s)){ console.error('BAD Students badge (3652b): label or opening the list missing'); f = true; }
  else console.log('ok   Students badge: "N reports to write", opens those students'); return f; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
