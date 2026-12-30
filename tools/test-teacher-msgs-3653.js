// 3653 / 3654 (teacher audit 17 Dec, T04–T05): a teacher's new message says who gets it before sending ("Operations + Management" or
// "Management only", and the Send button repeats it); the server mapping was read on 17 Dec (Management only → to "President", which
// Operations' lists leave out, coe.ts mgmtMsgs). Notices: "Needs you" says how many conversations, unread messages and acknowledgements;
// the menu badge says "N messages need you", the same count as Needs You (3845). Synthetic data. Usage: node tools/test-teacher-msgs-3653.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Teacher messages check could not run'); return true; } console.log('Teacher messages check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)), out = {};
      D = { mgr: false, me: { name: 'Testteacher' }, today: ymdLocal(new Date()), students: [], schedule: [] }; try{ render(); }catch(e){} await W(2500);
      tMsgNew(); await W(200); out.opts = [...document.querySelectorAll('#tmTo button')].map(b => b.textContent); out.send0 = ($('tmRB') || {}).textContent; out.note0 = ($('tmToN') || {}).textContent;
      tmTo(document.querySelector('#tmTo button[data-p="1"]')); out.send1 = ($('tmRB') || {}).textContent; out.note1 = ($('tmToN') || {}).textContent;
      tmTo(document.querySelector('#tmTo button[data-p="ops"]')); out.send2 = ($('tmRB') || {}).textContent; out.note2 = ($('tmToN') || {}).textContent;
      /* what Send passes: '' / true / 'ops' (3655) */ const sent = []; const a0 = window.api; window.api = function(fn){ if(fn === 'tMsgSend'){ sent.push(arguments[4]); return Promise.resolve({ ok: true, note: 'x' }); } return a0.apply(this, arguments); }; try{ api = window.api; }catch(e){}
      for(const k of ['', '1', 'ops']){ tMsgNew(); await W(100); $('tmR').value = 'Test ' + k; tmTo(document.querySelector('#tmTo button[data-p="' + k + '"]')); await tMsgSend(''); await W(100); } out.sent = sent; window.api = a0; try{ api = a0; closeSheet(); }catch(e){}
      const now = new Date().toISOString(), m = (id, need, seen) => ({ root: { id, role: 'mgmt', text: 'Notice ' + id, need, ack: '', seen: seen ? now : '', at: now }, replies: [], lastAt: now });
      TMSG = { unread: 9 /* 3845: the badge counts what the screen lists, not this */, threads: [m('A', true, false), m('B', false, false), m('C', true, true), m('D', false, true)] };
      try{ go('tinbox'); renderTInbox(); tInboxBadge(); }catch(e){ out.err = String(e); } await W(300);
      out.nd = ((document.querySelector('#v-tinbox .g508.nd') || {}).textContent || '').replace(/\s+/g, ' ').trim();
      const d = document.getElementById('dTMsg'); out.badge = d ? d.title : null;
      return out; });
    if(JSON.stringify(r.opts) !== JSON.stringify(['Operations + Management', 'Management only', 'Operations only']) || r.send2 !== 'Send to Operations only' || !/not management/.test(r.note2 || '') || JSON.stringify(r.sent) !== JSON.stringify([false, true, 'ops']) || r.send0 !== 'Send to Operations + Management' || r.send1 !== 'Send to Management only' || !/not Operations/.test(r.note1 || '')){ bad++; console.error('Teacher message recipients: ' + JSON.stringify(r)); }
    if(!/^Needs you · 3 conversations · 2 unread messages · 2 awaiting your acknowledgement$/.test(r.nd || '')){ bad++; console.error('Notices Needs you line: ' + r.nd + (r.err ? ' · ' + r.err : '')); }
    const sv = require('fs').readFileSync(require('path').join(path.dirname(path.resolve(file)), 'server/coe.ts'), 'utf8'), so = require('fs').readFileSync(require('path').join(path.dirname(path.resolve(file)), 'server/coe-ops.ts'), 'utf8');
    if(!/t\.root\.to === "Operations" && pres\)/.test(sv) || !/\.filter\(\(x: any\) => x\.to !== "Operations"\)/.test(so)){ bad++; console.error('Operations only: the server lists do not leave it out for the President'); }
    if(r.badge !== '3 messages need you'){ bad++; console.error('Notices menu badge title: ' + r.badge); }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   teacher messages: recipients named before Send; Needs you counts by kind; badge counts Needs You');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
