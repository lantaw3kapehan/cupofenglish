// 3559 · management lists and the night report ask the database a second time before the old (switched-off) Google door
const { chromium } = require('playwright');
module.exports = async (file) => {
  const b = await chromium.launch(); const p = await b.newPage(); const hits = { lists: 0, night: 0 }, google = { n: 0 };
  await p.route('**/*', r => { const u = r.request().url();
    if (u.startsWith('file:')) return r.continue();
    if (/script\.google\.com/.test(u)) { google.n++; return r.abort(); }
    const k = /coe-lists$/.test(u) ? 'lists' : /coe-night$/.test(u) ? 'night' : null;
    if (k) { hits[k]++; return hits[k] === 1 ? r.fulfill({ status: 503, body: 'busy' })
      : r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, data: k === 'night' ? { ok: true, night: 1 } : { ok: true, list: [1] } }) }); }
    return r.abort(); });
  await p.goto('file://' + require('path').resolve(file), { waitUntil: 'load' }).catch(() => {});
  await p.waitForTimeout(800);
  const r = await p.evaluate(async () => {
    try { TOKEN = 'tok3559'; } catch (e) {}
    const out = {};
    for (const [fn, args] of [['mgmtPayReady', ['tok3559']], ['mgmtNight', ['tok3559', '2026-12-10']]]) {
      const t = performance.now();
      try { const x = await Promise.race([api(fn, ...args), new Promise((_, j) => setTimeout(() => j(new Error('slow')), 5000))]); out[fn] = { ok: !!x, ms: Math.round(performance.now() - t) }; }
      catch (e) { out[fn] = { err: String(e && e.message || e).slice(0, 80), ms: Math.round(performance.now() - t) }; }
    }
    return out;
  });
  await b.close(); const bad = [];
  for (const k in r) if (!r[k].ok) bad.push(k + ': ' + (r[k].err || 'no answer'));
  if (google.n) bad.push('went to Google ' + google.n + ' time(s) after one database hiccup');
  bad.forEach(x => console.error('Database twice: ' + x));
  if (!bad.length) console.log('Database twice OK · one hiccup is retried in the database (' + Object.values(r).map(x => x.ms + ' ms').join(', ') + ')');
  return bad.length;
};
