// 3720–3723 (Misty 19 Dec "management can fix that itself"): change a late decision, put held classes back, close a package / remove an
// old sheet adjustment, renew the right package, a wallet check that already includes the day's payments. Usage: node tools/test-mgmtfix-3720.js app.html
const path = require('path'), fs = require('fs');
module.exports = async function(file){
  const s = fs.readFileSync(file, 'utf8'); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Management fixes: ' + m); } };
  need(/op: 'heldback', code, why/.test(s) && /Put back on the schedule/.test(s), 'no Put back on the schedule');
  need(/id="wlInc" checked/.test(s) && /incl: F\.kind === 'check'/.test(s), 'wallet check has no "already includes" tick');
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(!bad) console.log('ok   Management fixes (source only)'); return bad > 0; }
  const b = await chromium.launch();
  try{ const p = await b.newPage(); const seen = [];
    await p.route('**/*', r => { const u = r.request().url(); if(/coe-ops/.test(u)){ seen.push(r.request().postData()); return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, note: 'Excused · ₱100', caseId: 'OAR-2099-002' }) }); } return u.startsWith('file:') ? r.continue() : r.abort(); });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); try{ TOKEN = 'x'.repeat(40); }catch(e){} D = { mgr: true, pres: true, me: { name: 'Test' } };
      window.confirm = () => true; window.api = async () => ({ rows: [] }); window.keep = () => {}; window.renderActions = () => {};
      AC = { rows: [{ id: 'OAR-2099-001', subject: 'Teacher Late to Class', when: '19-Dec-2026', employee: 'April', condition: 'Unexcused', amount: '300', demerit: '8' }] };
      caseView('OAR-2099-001'); const box = (document.getElementById('crBox') || {}).textContent || '';
      document.getElementById('crWhy').value = 'reason accepted'; await caseRedo('OAR-2099-001', 'Excused'); await W(300);
      const cols2 = ['row', 'code', 'name', 'teacher', 'enrolled', 'start', 'available', 'active', 'carry', 'transfer', 'incentive', 'deadline', 'months', 'course'];
      AT = { cols: cols2, months: [], rows: [[116, 'ST-2099-001', 'Emma', 'Julia', 35, '2026-01-28', 30.5, true, '', '', '', '2026-09-30', [], 'RazV']] };
      const ph = pkfHtml(116);
      let rp = ''; try{ RPS = { cls: [{ start: new Date(Date.now() + 864e5).toISOString(), title: 'ST-2099-001-Emma-RE2-Pam', teacher: 'Pam', cancelled: false }] }; window.renPaidSheet = (c, n, t) => { rp = 'picked ' + t; };
        window.RP_ROW = {}; document.body.insertAdjacentHTML('beforeend', '<div id="rpH"></div>');
        rp2249('ST-2099-001', 'Emma', 'Julia', false, { teacher: 'Julia', row: 116, alts: [{ row: 116, course: 'RazV, RE2', teacher: 'Julia', active: true, left: 30.5 }, { row: 304, course: 'RE2', teacher: 'Pam', active: true, left: 3 }] }); }catch(e){ rp = 'err ' + e.message; }
      return { box, ph: /pkfUnadj/.test(ph) && /pkfClose/.test(ph), rp }; });
    need(/Change the decision/.test(r.box) && /Excused/.test(r.box) && /No class/.test(r.box), 'late case has no Change the decision ' + JSON.stringify(r.box.slice(0, 120)));
    need(seen.some(x => /"op":"caseredo"/.test(x) && /"cond":"Excused"/.test(x) && /reason accepted/.test(x)), 'Change the decision did not send caseredo');
    need(r.ph, 'Fix this package has no Remove old sheet adjustment / Close this package');
    need(/picked Pam/.test(r.rp), 'renewal did not pick the package whose teacher has the next classes (' + r.rp + ')');
  } finally { await b.close(); }
  if(!bad) console.log('ok   Management fixes: change a late decision, put held classes back, close a package / remove an old adjustment, renew the right package, wallet check includes the day');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
