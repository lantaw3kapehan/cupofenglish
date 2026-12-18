// Teacher audit 17 Dec 2026, second batch (source checks; the Today steps are also drawn in a page):
// T20 Growth names the evaluation month · T12 the rolling Schedule spans are named "Next 7 days" / "Following 7 days" ·
// T07 steps carry full names, a tick or ! (not colour alone) and one legend; Today controls get 36 px touch areas ·
// T24 each contract "Read" names its document · T13 My open times says China time is the same clock as Philippine time.
// Usage: node tools/test-teacher-audit-3665.js app.html   (returns true when it FAILED)
const fs = require('fs'), path = require('path');
module.exports = async function(file){
  const s = fs.readFileSync(file, 'utf8'); let bad = 0; const need = (re, msg) => { if(!re.test(s)){ bad++; console.error('Teacher audit batch 2: ' + msg); } };
  need(/'Latest published evaluation · ' \+ qm/, 'T20 Growth does not name the evaluation month');
  need(/\['week','Next 7 days'\],\['next','Following 7 days'\]/, 'T12 Schedule still says This week / Next week for rolling spans');
  need(/aria-label="' \+ T\[i\] \+ ': ' \+ w \+ '"/, 'T07 steps have no full names for screen readers');
  need(/h \+= .<div class="lg3667"/, 'T07 no legend under the Today tables');
  need(/#v-today \.b2\{min-height:36px\}/, 'T07 Today buttons under 36 px');
  need(/aria-label="' \+ e\(\(need \? 'Read and sign ' : 'Read '\) \+ d\.title/, 'T24 Read does not name its document');
  need(/China time 北京时间 \(UTC\+8, the same clock as Philippine time\)/, 'T13 My open times does not explain the time zone');
  need(/Needs you · ' \+ cnt \+ \(cnt === 1 \? ' task' : ' tasks'\) \+ ' to do/, 'T05 Today Needs you has no unit');
  need(/'Class sound on this device · ' \+/, 'T09 the class sound line does not name the device and next alert');
  need(/3680 \(teacher audit T15\)/, 'T15 book cards still show raw file counts');
  if(/<div class="n">\$\{x\.n\} file/.test(s)){ bad++; console.error('Teacher audit: T15 a book card still shows its file count'); }
  need(/tell us at least 4 hours before each lesson \(Addendum No\. 1, 2\.9\)/, 'T13 Leave still shows the motivational line instead of the notice rule');
  need(/#v-growth \.jp510\{position:sticky/, 'T20 Growth section shortcuts do not stay at the top');
  need(/'Version ' \+ d\.version : '', d\.published_at \? 'published '/, 'T24 contract documents do not show version and date');
  { const gj = require('fs').readFileSync(require('path').join(require('path').dirname(require('path').resolve(file)), 'guides/guides.js'), 'utf8'), gi = require('fs').readFileSync(require('path').join(require('path').dirname(require('path').resolve(file)), 'guides/index.html'), 'utf8');
    if((gj.match(/,app:'/g) || []).length < 10 || !/Go to this screen ›/.test(gi) || !/window\.goApp3688=/.test(gi)){ bad++; console.error('Teacher audit: T23 guides do not link to their screens'); } }
  need(/const wv3689 = ti\.status === 'Late' && \/\^\(Waived\|Excused\)\/i/, 'T02 Today does not show a waived late time-in');
  need(/h\.className = 'yr3674'/, 'T18 Pay history is not grouped by year');
  need(/✓ with a time means done · late and missing are written out/, 'T19 Activity log still says "only green is done"');
  need(/'Top rank reached\.', open0 \? 'Your rank comes from your teaching\. Trainings unlock books and courses/, 'T22 Trainings still says every rank reached above an open training');
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(!bad) console.log('ok   teacher audit batch 2 (source only)'); return bad > 0; }
  const b = await chromium.launch();
  try{ const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), today = (typeof ymdLocal === 'function') ? ymdLocal(new Date()) : new Date().toISOString().slice(0, 10);
      const mk = (h, nm, code) => { const st = new Date(); st.setHours(h, 0, 0, 0); return { id: 'c' + h, day: today, start: st.toISOString(), end: new Date(+st + 25 * 6e4).toISOString(), student: nm, code, meet: '1' }; };
      D = { mgr: false, me: { name: 'Sampleteacher' }, today, schedule: [mk(22, 'Ann', 'ST-2099-001'), mk(23, 'Ben', 'ST-2099-002')], students: [] };
      try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(800);
      return { legends: document.querySelectorAll('#tv2 .lg3667').length, labels: [...document.querySelectorAll('#tv2 .st span')].map(x => x.getAttribute('aria-label')).slice(0, 4) }; });
    if(r.legends > 1){ bad++; console.error('Teacher audit batch 2: T07 legend shown ' + r.legends + ' times'); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   teacher audit batch 2: T20 evaluation month, T12 7-day spans, T07 step names + one legend + 36 px, T24 named Read, T13 time zone');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
