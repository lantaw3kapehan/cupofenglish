// 3558 · with Google switched off, a call that falls through to the old Google door fails at once (no 15 s of retries)
const { chromium } = require('playwright');
module.exports = async (file) => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await p.goto('file://' + require('path').resolve(file), { waitUntil: 'load' }).catch(() => {});
  await p.waitForTimeout(800);
  const r = await p.evaluate(async () => {
    if (typeof apiNow !== 'function') return { err: 'apiNow missing' };
    try { TOKEN = 'tok3558'; } catch (e) {}
    const t = performance.now(); let msg = '';
    // a save-type call (safe = 4 tries) that only the old Google door handles
    try { await Promise.race([apiNow('zzNoSuchSave3558', 'tok3558', {}), new Promise((_, j) => setTimeout(() => j(new Error('still waiting')), 6000))]); }
    catch (e) { msg = String(e && e.message || e); }
    return { ms: Math.round(performance.now() - t), msg };
  });
  await b.close(); const out = [];
  // 3560: payment-confirmation email goes to the database sender, never to Google
  const src = require('fs').readFileSync(file, 'utf8');
  if (/api(Now)?\(\s*'mailInvoice'/.test(src)) out.push('payment-confirmation email still calls Google (mailInvoice)');
  if (/api(Now)?\(\s*'mgmtVid(FlagSet|Remove)'/.test(src)) out.push('video check still sends a copy to Google (mgmtVidFlagSet / mgmtVidRemove)');   // 3563
  if (!/functions\/v1\/coe-mail/.test(src)) out.push('payment-confirmation email does not use coe-mail');
  if (r.err) out.push(r.err); else if (r.ms > 2500 || /still waiting/.test(r.msg)) out.push('a refused Google call took ' + r.ms + ' ms (' + r.msg.slice(0, 60) + ')');
  out.forEach(x => console.error('Google-off speed: ' + x));
  if (!out.length) console.log('Google-off speed OK · a refused Google call ends in ' + r.ms + ' ms');
  return out.length;
};
