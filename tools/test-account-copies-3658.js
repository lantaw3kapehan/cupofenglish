// 3658 (Operations check 17 Dec 2026: Celine's Overview briefly showed the President's "From Operations · Celine" card and a second
// "From Teachers"): remembered screen copies belong to one account. Seeds the President's copies on the device, then opens as Operations.
// Synthetic data only. Usage: node tools/test-account-copies-3658.js app.html   (returns true when it FAILED)
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ if(process.env.CI){ console.error('Account copies check could not run'); return true; } console.log('Account copies check skipped · playwright not installed here'); return false; }
  const browser = await chromium.launch(); let bad = 0;
  try{
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    const errs = []; page.on('pageerror', e => { if(/3658|3455/.test(String(e.stack || e))) errs.push(String(e).slice(0, 200)); });
    const PRES = [{ id: 'pd2360', h: '<section id="pd2360"><b>From Operations · Celine</b> PRES-ONLY</section>', b: 'v-home' }, { id: 'fd1806', h: '<section id="fd1806">From Teachers COPY</section>' }];
    await page.addInitScript(P => { try{ if(sessionStorage.getItem('seeded3658')) return; sessionStorage.setItem('seeded3658', '1');
      localStorage.setItem('coe.token', 'x'); localStorage.setItem('coe.acct3658', 'misty.p');
      localStorage.setItem('coe.box3455.misty.p.v-home', JSON.stringify(P)); localStorage.setItem('coe.box3455.v-home', JSON.stringify(P));
      localStorage.setItem('coe.ec3447', JSON.stringify({ L: [], R: [] }));
      localStorage.setItem('coe.slot.misty.pd2360', 'PRES-ONLY'); localStorage.setItem('coe.m.msgs', JSON.stringify({ threads: [{ root: { text: 'PRES-ONLY' } }] })); localStorage.setItem('coe.lang', 'keep'); }catch(e){} }, PRES);
    await page.goto('file://' + path.resolve(file)); await page.waitForTimeout(2500);
    const r = await page.evaluate(async () => { const W = ms => new Promise(r => setTimeout(r, ms));
      try{ D = { mgr: true, pres: false, me: { name: 'Celine' }, today: '2026-12-17' }; }catch(e){ return { err: 'no D' }; }
      go('home'); await W(800); go('home'); await W(400);
      const keys = Object.keys(localStorage);
      const hit = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /PRES-ONLY/.test(e.textContent)).map(e => { let p = e; while(p && !p.id) p = p.parentElement; return (p ? p.id : '?') + ':' + e.textContent.slice(0, 60); }); window.__hit3658 = hit; return { hit, html: hit.some(h => !/^ec3447:/.test(h)), copies: document.querySelectorAll('[data-c3455]').length,
        left: keys.filter(k => /misty|^coe\.ec3447$|^coe\.box3455\.v-/.test(k) || (k === 'coe.m.msgs' && /PRES-ONLY/.test(localStorage.getItem(k) || ''))), lang: localStorage.getItem('coe.lang'), acct: localStorage.getItem('coe.acct3658'),
        own: keys.filter(k => /^coe\.box3455\.celine\.m\./.test(k)).length }; });
    if(r.err){ bad++; console.error('Account copies: ' + r.err); }
    else {
      if(r.html){ bad++; console.error('Account copies: the President\'s saved copy was shown to Operations · ' + r.hit.join(' | ')); }
      if(r.left.length){ bad++; console.error('Account copies: the President\'s copies are still on the device · ' + r.left.join(', ')); }
      if(r.acct !== 'celine.m'){ bad++; console.error('Account copies: device account not recorded · ' + r.acct); }
      if(r.lang !== 'keep'){ bad++; console.error('Account copies: a device setting was cleared'); }
    }
    // next load on the same device as Operations: the President's Overview list is gone too
    await page.reload(); await page.waitForTimeout(2000);
    const r2 = await page.evaluate(async () => { try{ D = { mgr: true, pres: false, me: { name: 'Celine' }, today: '2026-12-17' }; go('home'); }catch(e){} await new Promise(r => setTimeout(r, 800)); return [...document.querySelectorAll('[data-c3455]')].some(e => /PRES-ONLY|From Operations/.test(e.textContent)) || /PRES-ONLY/.test(Object.keys(localStorage).filter(k => /^coe\.(box3455|slot|m)\./.test(k)).map(k => localStorage.getItem(k)).join(' ')); });
    if(r2){ bad++; console.error('Account copies: after reopening, a saved copy of the President\'s screen still shows for Operations'); }
    // sign-out clears every copy
    const o = await page.evaluate(() => { try{ localStorage.setItem('coe.box3455.celine.m.v-home', '[]'); localStorage.setItem('coe.ec3447', '{}'); window.purge3658(); return Object.keys(localStorage).filter(k => /^coe\.(box3455|ec3447|slot\.)/.test(k)); }catch(e){ return ['err ' + e]; } });
    if(o.length){ bad++; console.error('Account copies: sign-out leaves copies · ' + o.join(', ')); }
    if(errs.length){ bad++; console.error('Account copies errors: ' + errs.join(' | ')); }
  } finally { await browser.close(); }
  if(!bad) console.log('ok   saved screen copies stay with their account: Operations never sees the President\'s copies; sign-out clears them; device settings kept');
  return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
