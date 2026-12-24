// 3771: management: a screen's address opens that screen, in a new tab and after a refresh (it went to Overview from 3131 to 3134). Synthetic. Usage: node tools/test-address-3771.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Address check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const WANT = { overview: 'ovw', todo: 'desk', schedule: 'sch', deadlines: 'mcal', mcal: 'mcal', payroll: 'fin', finance: 'fin', expenses: 'fin', gov: 'fin', sales: 'fin', wallets: 'fin', mgrowth: 'gro', forecast: 'gro', database: 'dat', families: 'fmr', leave: 'tea', performance: 'tea', train: 'tea', actions: 'tea', reports: 'prp', assess: 'wal', talk: 'talk', messages: 'ntc', monitor: 'mnt', students: 'stl', trials: 'tri', enquiries: 'tri', teachers: 'tea', chat: 'chat' };
  try{ for(const nav of ['navigate', 'reload']) for(const h of Object.keys(WANT)) for(const mgr of h === 'overview' ? [true, false] : [true]){ const p = await b.newPage({ viewport: { width: 1366, height: 900 }, timezoneId: 'Asia/Manila' });
    await p.route('**/*', r => /^(file|data|blob):/.test(r.request().url()) ? r.continue() : /functions\/v1/.test(r.request().url()) ? r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }) : r.abort());
    await p.addInitScript(nav => { window.__new3762 = 1; window.__noStop2025 = 1; const o = performance.getEntriesByType.bind(performance); performance.getEntriesByType = t => t === 'navigation' ? [{ type: nav }] : o(t); try{ localStorage.setItem('coe.token', 'x'.repeat(40)); sessionStorage.setItem('coe.view', 'ovw'); }catch(e){} }, nav);
    await p.goto('file://' + path.resolve(file) + '#' + h); await p.waitForTimeout(900);
    await p.evaluate(mgr => { window.api = api = () => new Promise(() => 0); D = { mgr: mgr, pres: mgr, me: { name: mgr ? 'CupOfEnglish' : 'Sample', role: mgr ? 'President' : '' }, today: '', schedule: [], students: [], special: [] }; try{ render(); }catch(e){ console.log(e.message); } }, mgr); await p.waitForTimeout(4500);
    const v = await p.evaluate(() => VIEW), hid = await p.evaluate(() => document.documentElement.classList.contains('b1505w')), w = mgr ? WANT[h] : 'today'; if(w && v !== w){ bad++; console.error('Address: #' + h + ' (' + nav + (mgr ? '' : ', teacher') + ') opens ' + v + ', not ' + w); } if(!w && v === 'ovw'){ bad++; console.error('Address: #' + h + ' (' + nav + ') opens Overview'); } if(hid){ bad++; console.error('Address: #' + h + ' stays on Opening…'); }
    await Promise.race([p.close(), new Promise(y => setTimeout(y, 1500))]); }
  }catch(e){ bad++; console.error('Address: ' + e.message.slice(0, 300)); } finally { await b.close(); }
  if(!bad) console.log('ok   Addresses: every management screen opens at its own address, also after a refresh'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
