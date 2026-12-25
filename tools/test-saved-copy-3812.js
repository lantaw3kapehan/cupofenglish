// 3812: the saved copy belongs to its sign-in: another person's sign-in never sees it, the same sign-in opens from it at once. Synthetic. Usage: node tools/test-saved-copy-3812.js app.html   (true when it FAILED)
const path = require('path');
module.exports = async function(file){ let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Saved copy check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Saved copy: ' + m); } };
  try{ for(const [n, tk, mode, mgr, keep] of [['another sign-in, tab on management', 'M'.repeat(12), 'mgmt', true, false], ['same management sign-in', 'J'.repeat(12), 'mgmt', true, true], ['copy from before this version', '', 'mgmt', true, true], ['same teacher sign-in', 'J'.repeat(12), 'teacher', false, true], ['another teacher', 'M'.repeat(12), 'teacher', false, false]]){
    const p = await b.newPage(); await p.route('**/*', r => /^(file|data|blob):/.test(r.request().url()) ? r.continue() : r.abort());
    await p.addInitScript(([tk, mode, mgr]) => { if(sessionStorage.x) return; sessionStorage.x = 1; localStorage.setItem('coe.token', 'x'.repeat(28) + 'J'.repeat(12)); localStorage.setItem('coe.mode', mode); if(tk) localStorage.setItem('coe.data.tk', tk); localStorage.setItem('coe.data', JSON.stringify({ mgr, me: { name: 'Old Person', role: 'x' }, today: '2026-12-25', schedule: [], students: [], teachers: [], moved: [], special: [] })); }, [tk, mode, mgr]);
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(3500); const r = await p.evaluate(() => ({ d: !!D && D.me.name, s: localStorage.getItem('coe.data') })); need(keep ? r.d === 'Old Person' : !r.d && !(r.s || '').includes('Old Person'), n + ': ' + JSON.stringify(r));
    if(keep){ const t = await p.evaluate(() => { keepD3812(); return localStorage.getItem('coe.data.tk'); }); need(t === 'J'.repeat(12), n + ' not marked: ' + t); } await p.close(); }
  }catch(e){ bad++; console.error('Saved copy: ' + e.message.slice(0, 400)); } finally { await b.close(); }
  if(!bad) console.log('ok   The saved copy belongs to its sign-in: never shown to another person, opens at once for the same one'); return bad > 0; };
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(x => process.exit(x ? 1 : 0));
