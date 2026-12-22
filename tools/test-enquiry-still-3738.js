// 3738: Trials › Enquiries stays still when the app refreshes the open screen. The buttons never change look or fade, and when nothing changed the
// same boxes stay on screen. A real change (a new enquiry) still shows. Usage: node tools/test-enquiry-still-3738.js app.html  (true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Enquiries still check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Enquiries: ' + m); } };
  try{ const p = await b.newPage({ viewport: { width: 1440, height: 900 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1500);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
      const T = new Date().toISOString().slice(0, 16).replace('T', ' ');
      const row = (i, st, at) => ({ id: 'E' + i, name: 'Sample ' + i, st, at: at || T, up: at || T, prog: 'Kids & teens', src: 'WeChat' });
      let ROWS = [row(1, 'New'), row(2, 'New', '2026-12-01 10:00'), row(3, 'Enrolled'), row(4, 'Trial booked')];
      const a0 = window.api; window.api = function(n){ if(n === 'mgmtEnqList') return Promise.resolve({ ok: true, rows: JSON.parse(JSON.stringify(ROWS)) }); return a0.apply(this, arguments); };
      try{ api = window.api; }catch(e){}
      D = { mgr: true, pres: true, me: { name: 'Test' }, today: T.slice(0, 10) }; document.body.classList.add('is-mgr'); document.getElementById('app').classList.remove('hide');
      go('enquiry'); await W(4500); enqF('every'); await W(3000);
      const v = document.getElementById('v-enquiry'), L = [], cards = () => [...v.querySelectorAll('.eq2-t > button')], first = cards()[0], price = [...v.querySelectorAll('#enqBox .btn')].length;
      const look = () => [...v.querySelectorAll('.btn')].map(x => { const c = getComputedStyle(x); return x.textContent.trim() + '|' + c.color + '|' + c.backgroundColor; }).join('\n');
      const rest = look(); let fades = 0; v.addEventListener('transitionrun', () => fades++, true);
      let on = 1, frames = 0, odd = ''; (function f(){ if(!on) return; frames++; const n = look(); if(n !== rest && !odd){ const A = rest.split('\n'), B = n.split('\n'); odd = B.find((x, i) => x !== A[i]) || 'count'; } requestAnimationFrame(f); })();
      for(let i = 0; i < 3; i++){ window.__live3186 = 1; try{ go('enquiry'); } finally { window.__live3186 = 0; } await W(1700); }
      on = 0; const same = cards()[0] === first, kept = first.isConnected;
      ROWS = ROWS.concat([row(5, 'New')]); go('enquiry'); await W(2500);
      return { n: cards().length, price, frames, odd, fades, same, kept, added: /Sample 5/.test(v.textContent), rest: rest.split('\n').slice(-3) }; });
    need(r.n === 12, '12 message boxes expected, ' + r.n); need(r.price > 8, 'sample enquiries not drawn'); need(r.frames > 20, 'not watched long enough');
    need(!r.odd, 'a button changed its look during a refresh · ' + r.odd); need(!r.fades, r.fades + ' fades during a refresh'); need(r.same && r.kept, 'the boxes were redrawn although nothing changed'); need(r.added, 'a new enquiry did not show');
    if(bad) console.error(JSON.stringify(r));
  } finally { await b.close(); }
  if(!bad) console.log('ok   Enquiries: the message boxes stay still on a refresh, no fading; a new enquiry still shows');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
