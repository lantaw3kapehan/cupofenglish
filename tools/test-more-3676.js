// 3676 (teacher audit T26): the phone More sheet lists every screen on the teacher's side menu; a screen More does not group yet is
// added under "Other". Synthetic. Usage: node tools/test-more-3676.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('More check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0;
  try{ const p = await b.newPage({ viewport: { width: 390, height: 844 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    await p.addInitScript(() => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); }catch(e){} });
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1200);
    const r = await p.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms)); const today = (typeof ymdLocal === 'function') ? ymdLocal(new Date()) : new Date().toISOString().slice(0, 10);
      D = { mgr: false, me: { name: 'Sampleteacher' }, today, schedule: [], students: [] }; try{ render(); }catch(e){} await W(2500);
      const n = document.querySelector('#navIn'); if(!n) return { err: 'no nav' };
      n.insertAdjacentHTML('beforeend', '<button data-v="zz3676" class="ni"><span class="nl">New Screen</span></button>');
      const side = [...n.querySelectorAll(':scope > [data-v]')].map(e => e.dataset.v).filter(v => !/^(t3650|today$|tsched$|students$|tinbox$|chat$)/.test(v));
      t3650more(); await W(300); const sh = document.querySelector('.s3650'); const got = sh ? [...sh.querySelectorAll('.r3650')].map(b => (b.getAttribute('onclick') || '').match(/t3650go\('([^']+)'\)/)).filter(Boolean).map(m => m[1]) : [];
      return { missing: side.filter(v => got.indexOf(v) < 0), other: sh ? /Other/.test(sh.textContent) && /New Screen/.test(sh.textContent) : false }; });
    if(r.err || r.missing.length || !r.other){ bad++; console.error('More: ' + JSON.stringify(r)); }
  } finally { await b.close(); }
  if(!bad) console.log('ok   phone More lists every side-menu screen (a new one appears under Other)');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
