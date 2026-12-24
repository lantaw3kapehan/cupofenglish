// 3659 (Misty 17 Dec 16:57, Teacher Christian's Today: "if Management sent a message to the teacher… can it also show alongside the student's
// name? … more often than not they don't open Needs you"): a "Note for the next class" from management shows in full on that class's card,
// with a reply link. The message time comes as "YYYY-MM-DD HH:MM", which Safari cannot read, so it is also run in WebKit when installed.
// Synthetic data only. Usage: node tools/test-class-note-3659.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let pw; try{ pw = require('playwright'); }catch(e){ if(process.env.CI){ console.error('Class note check could not run'); return true; } console.log('Class note check skipped · playwright not installed here'); return false; }
  let bad = 0, ran = [];
  for(const kind of ['chromium', 'webkit']){
    let browser; try{ browser = await pw[kind].launch(); }catch(e){ if(kind === 'chromium'){ console.error('Class note: no browser'); return true; } continue; }
    try{
      const p = await browser.newPage({ viewport: { width: 1400, height: 900 } });
      await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
      await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
      await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
      const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), z = n => String(n).padStart(2, '0');
        const st = new Date(Date.now() + 124 * 6e4), today = (typeof ymdLocal === 'function') ? ymdLocal(new Date()) : new Date().toISOString().slice(0, 10);
        const a = new Date(Date.now() - 5 * 6e4), at = a.getFullYear() + '-' + z(a.getMonth() + 1) + '-' + z(a.getDate()) + ' ' + z(a.getHours()) + ':' + z(a.getMinutes());
        D = { mgr: false, me: { name: 'Sampleteacher' }, today, schedule: [{ id: 'c1', day: today, start: st.toISOString(), end: new Date(+st + 25 * 6e4).toISOString(), student: 'Sample', code: 'ST-2099-001' }], students: [{ code: 'ST-2099-001', name: 'Sample' }] };
        const root = { id: 'APP-1', role: 'mgmt', from: 'Celine', at, text: '📌 Sample (ST-2099-001) · Note for the next class\n\nLet Sample speak longer.', ack: '' };
        TMSG = { threads: [{ root, replies: [] }] };
        try{ render(); }catch(e){} await W(2500); try{ go('today'); renderToday(); }catch(e){} await W(1500);
        const ln = document.querySelector('#t80-today .pn .sy80 .hot'), nm = document.querySelector('#t80-today .c80 .nm'); return { line: ln ? ln.innerText.replace(/\s+/g, ' ') : null, link: !!(ln && /Got It or Reply/.test(ln.innerText)), row: nm ? nm.innerText.replace(/\s+/g, ' ') : '' }; });
      if(!/Note from Celine for this class Let Sample speak longer\./.test(r.line || '') || !r.link || !/Note$/.test(r.row)){ bad++; console.error('Class note (' + kind + '): the note is not on the class card · ' + JSON.stringify(r)); }
      ran.push(kind);
    } finally { await browser.close(); }
  }
  if(!bad) console.log('ok   a note for the next class shows in full on that class card with a reply link (' + ran.join(', ') + ')');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
