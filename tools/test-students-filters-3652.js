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
      const seg = () => [...document.querySelectorAll('#v-students .seg button')].map(b => b.textContent.trim());
      const sh = () => { const e = document.querySelector('#v-students .sh3652'); return e && !e.hidden ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
      const vis = () => [...document.querySelectorAll('#v-students .c504')].filter(c => getComputedStyle(c).display !== 'none').length;
      out.all = { seg: seg(), sh: sh(), vis: vis() };
      const lb = [...document.querySelectorAll('#v-students .seg button')].find(b => /^Ending soon/.test(b.textContent)); if(lb) lb.click(); await W(1200); out.low = { seg: seg(), sh: sh(), vis: vis() };
      const nb = [...document.querySelectorAll('#v-students .seg button')].find(b => /^No class note yet/.test(b.textContent)); if(nb) nb.click(); await W(1200); out.nonote = { seg: seg(), sh: sh(), vis: vis() };
      document.querySelector('#v-students .seg button').click(); await W(1200); out.back = { seg: seg(), sh: sh(), vis: vis() };
      const q = document.getElementById('sq'); if(q){ q.value = '小明'; q.dispatchEvent(new Event('input', { bubbles: true })); } await W(1200); out.search = { seg: seg(), sh: sh(), vis: vis() };
      const q2 = document.getElementById('sq'); if(q2){ q2.value = 'zzzz-no-such'; q2.dispatchEvent(new Event('input', { bubbles: true })); } if(false){ q.value = 'zzzz-no-such'; q.dispatchEvent(new Event('input', { bubbles: true })); } await W(1200); out.none = { seg: seg(), sh: sh(), vis: vis(), sqn: document.querySelectorAll('#sq').length, kids: [...document.getElementById('v-students').children].map(k => k.className || k.tagName).join(','), L: [...document.querySelectorAll('#v-students .sl2793 .L > *')].map(k => k.className || k.tagName).join(','), q: (document.getElementById('sq') || {}).value, txt: (document.querySelector('#v-students .empty') || {}).textContent || '' };
      return out; });
    const want = s => s.seg.some(x => x === 'All · 29') && s.seg.some(x => x === 'Class later today · 9') && s.seg.some(x => x === 'No class note yet · 5');
    if(!want(r.all) || r.all.vis !== 29 || r.all.sh){ bad++; console.error('Students: All → ' + JSON.stringify(r.all)); }
    if(!want(r.low) || r.low.vis !== 3 || !/^Showing 3 of 29/.test(r.low.sh)){ bad++; console.error('Students: Ending soon → ' + JSON.stringify(r.low)); }
    if(!want(r.nonote) || r.nonote.vis !== 5 || !/^Showing 5 of 29 · no class note yet/.test(r.nonote.sh)){ bad++; console.error('Students: Ending soon → No class note yet → ' + JSON.stringify(r.nonote)); }
    if(!want(r.none) || r.none.vis !== 0 || !/^Showing 0 of 29\. No students match/.test(r.none.sh)){ bad++; console.error('Students: no results → ' + JSON.stringify(r.none)); }
    if(!want(r.back) || r.back.vis !== 29 || r.back.sh){ bad++; console.error('Students: back to All → ' + JSON.stringify(r.back)); }
    if(!want(r.search) || r.search.vis !== 1 || !/^Showing 1 of 29/.test(r.search.sh)){ bad++; console.error('Students: search 小明 → ' + JSON.stringify(r.search)); }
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
