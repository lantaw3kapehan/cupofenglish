// 3552 · a weekly class shares one id across its weeks: the class picture / cancel proof must show the week that was tapped
// (Ethel, 11 Dec: Sunday 13 Dec 16:00–16:50 showed "Sunday 1 November · 19:00–19:25", the series' first week)
const { chromium } = require('playwright');
module.exports = async (file) => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await p.goto('file://' + require('path').resolve(file), { waitUntil: 'domcontentloaded' }).catch(() => {});
  await p.waitForTimeout(500);
  const r = await p.evaluate(() => {
    const out = [];
    if (typeof proofPick3552 !== 'function') return ['proofPick3552 missing'];
    const day = 864e5, now = Date.now(), iso = t => new Date(t).toISOString();
    const L = [
      { id: 'kel', start: iso(now - 40 * day), end: iso(now - 40 * day + 25 * 6e4), cancelled: false },
      { id: 'kel', start: iso(now - 33 * day), end: iso(now - 33 * day + 25 * 6e4), cancelled: true },
      { id: 'kel', start: iso(now + 2 * day), end: iso(now + 2 * day + 50 * 6e4), cancelled: false },
      { id: 'kel', start: iso(now + 9 * day), end: iso(now + 9 * day + 50 * 6e4), cancelled: false }];
    const want = L[2], k = 'kel@' + new Date(want.start).getTime();
    if (proofPick3552(L, k) !== want) out.push('id+start did not pick the tapped week');
    if (proofPick3552(L, 'kel') !== L[2]) out.push('id alone did not pick the nearest coming week');
    if (proofPick3552(L, 'kel', x => x.cancelled) !== L[1]) out.push('cancel proof did not pick the cancelled week');
    const src = String(cxClassProof);
    if (!/proofPick3552/.test(src)) out.push('cxClassProof does not use proofPick3552');
    return out;
  });
  const html = require('fs').readFileSync(file, 'utf8');
  const bare = (html.match(/cxClassProof\('\$\{esc\(String\(e\.id != null \? e\.id \)\)\}/g) || []).length + (html.match(/cxProof\('\$\{esc\(e\.id\)\}'\)/g) || []).length;
  if (bare) r.push(bare + ' picture button(s) name a weekly class by id alone');
  await b.close();
  r.forEach(x => console.error('Class picture week: ' + x));
  if (!r.length) console.log('Class picture week OK · a weekly class shows the week that was tapped');
  return r.length;
};
