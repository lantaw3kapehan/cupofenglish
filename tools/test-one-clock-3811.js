// 3811: in class one "n min left" only: beside the time on Books, Story Time and Speaking. The tap-to-wrap-up clock stays; when it is not on screen the page's own clock says the minutes again. Synthetic. Usage: node tools/test-one-clock-3811.js [ignored] [picture folder]   (true when it FAILED)
const path = require('path'), http = require('http'), fs = require('fs'), R = path.join(__dirname, '..');
module.exports = async function(file, shots){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('One clock check skipped'); return false; }
  const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const srv = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); r.end(e ? '' : d); }); }); await new Promise(y => srv.listen(0, y));
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('One clock: ' + m); } };
  try{ for(const w of [1366, 1024]) for(const pg of ['reader/index.html?book=OD1&code=ST-2099-001', 'stories/index.html?code=ST-2099-001', 'talk/index.html?code=ST-2099-001']){
    const p = await b.newPage({ viewport: { width: w, height: 760 } }), n = pg.split('/')[0] + ' ' + w, now = Date.now(), iso = m => new Date(now + m * 6e4).toISOString();
    await p.route('**/*', r => { const u = r.request().url(); if(u.startsWith('http://localhost')) return r.continue(); if(!/functions\/v1/.test(u)) return r.abort(); let q = {}; try{ q = JSON.parse(r.request().postData() || '{}'); }catch(e){} return r.fulfill({ contentType: 'application/json', body: JSON.stringify(q.fn === 'classNow' ? { ok: true, code: 'ST-2099-001', student: 'Mina', start: iso(-20), end: iso(39) } : { ok: true, none: true }) }); });
    if(process.env.SAY) p.on('pageerror', e => console.log(n, 'ERR', (e.stack || e.message).slice(0, 220)));
    await p.addInitScript(([a, z]) => { localStorage.setItem('coe.token', 'x'.repeat(40)); localStorage.setItem('coe.today.cls', JSON.stringify({ d: '', cls: [[a, z]] })); }, [now - 20 * 6e4, now + 39 * 6e4]);
    await p.goto('http://localhost:' + srv.address().port + '/' + pg); await p.waitForTimeout(2500); if(!/stories/.test(pg)) await p.evaluate(() => document.body.classList.add('present')); 
    await p.evaluate(() => { document.querySelectorAll('.coebar').forEach(e => { if(!e.getClientRects().length) e.style.setProperty('display', 'flex', 'important'); }); }); await p.waitForTimeout(2500);
    const see = () => p.evaluate(() => { const v = e => e.getClientRects().length > 0 && e.getBoundingClientRect().width > 0; return { left: [...document.querySelectorAll('.cso-clk,#clkL,.coe-clk > span')].filter(e => v(e) && /min left/.test(e.textContent)).length, chip: [...document.querySelectorAll('.cso-clk')].filter(v).length, time: [...document.querySelectorAll('#clkT,.coe-clk > b')].filter(e => v(e) && /^\d\d:\d\d$/.test(e.textContent)).length }; });
    let s = await see(); if(shots) await p.screenshot({ path: shots + '/clock-' + n.replace(' ', '-') + '.png' }); if(process.env.SAY) console.log(n, JSON.stringify(s)); need(s.left <= 1, n + ' says the minutes ' + s.left + ' times'); if(/reader/.test(pg)) need(s.chip === 1 && s.time === 1 && s.left === 1, n + ' ' + JSON.stringify(s));
    if(s.chip && s.time){ await p.evaluate(() => { const c = document.createElement('style'); c.textContent = '.cso-clk{display:none!important}'; document.head.appendChild(c); }); await p.waitForTimeout(1300); s = await see(); need(s.left === 1, n + ' without the wrap-up clock the minutes are gone: ' + JSON.stringify(s)); }
    await p.close(); }
  }catch(e){ bad++; console.error('One clock: ' + e.message.slice(0, 500)); } finally { await b.close(); srv.close(); }
  if(!bad) console.log('ok   One clock in class: the minutes left are said once, beside the time now'); return bad > 0; };
if(require.main === module) module.exports(process.argv[2], process.argv[3]).then(x => process.exit(x ? 1 : 0));
