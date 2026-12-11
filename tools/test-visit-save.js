// 3557 · a class visit saves to the database and finishes there (Google is off): no 15 s wait, no false "Weak signal"
const { chromium } = require('playwright');
module.exports = async (file) => {
  const b = await chromium.launch(); const p = await b.newPage(); let google = 0, db = 0;
  await p.route('**/*', r => { const u = r.request().url();
    if (u.startsWith('file:')) return r.continue();
    if (/script\.google\.com/.test(u)) { google++; return r.abort(); }
    if (/functions\/v1\/coe[^/]*-mgmt/.test(u) && /mgmtMonRow/.test(r.request().postData() || '')) { db++; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, data: { ok: true } }) }); }
    return r.abort(); });
  await p.goto('file://' + require('path').resolve(file), { waitUntil: 'load' }).catch(() => {});
  await p.waitForTimeout(800);
  const r = await p.evaluate(async () => {
    try { TOKEN = 'tok3557'; } catch (e) {}
    try { D = Object.assign(D || {}, { mgr: true, me: { name: 'Celine' } }); } catch (e) { return { err: 'D: ' + e.message }; }
    const t = performance.now();
    try { const x = await Promise.race([api('mgmtMonitor', TOKEN, { eventId: 'ev1', teacher: 'Rose', date: '2026-12-11', time: '20:30', code: 'ST-1', student: 'Leon' }), new Promise((_, j) => setTimeout(() => j(new Error('slow')), 3000))]);
      return { ok: !!(x && x.ok), ms: Math.round(performance.now() - t), off: !!window.__goff3147 };
    } catch (e) { return { err: e.message, ms: Math.round(performance.now() - t) }; }
  });
  await b.close(); const out = [];
  if (r.err) out.push('visit save failed: ' + r.err + (r.ms ? ' after ' + r.ms + ' ms' : ''));
  else { if (!r.ok) out.push('visit save did not report ok'); if (r.ms > 2000) out.push('visit save took ' + r.ms + ' ms'); }
  if (google) out.push('visit save tried Google ' + google + ' time(s)');
  if (!db) out.push('visit save never reached the database');
  out.forEach(x => console.error('Class visit save: ' + x));
  if (!out.length) console.log('Class visit save OK · database only, ' + r.ms + ' ms');
  return out.length;
};
