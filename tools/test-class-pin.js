// 3553 · the class sheet acts on the class it opened, even if the list refreshed underneath (live updates)
const { chromium } = require('playwright');
module.exports = async (file) => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  await p.goto('file://' + require('path').resolve(file), { waitUntil: 'load' }).catch(() => {});
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const out = [];
    if (typeof evPin3553 !== 'function') return ['evPin3553 missing'];
    if (!/evPin3553/.test(String(window.sendEdit))) out.push('sendEdit does not resolve through the pinned class');
    const A = { id: 'kel', start: '2026-12-13T08:00:00.000Z' }, A2 = { id: 'kel', start: '2026-12-20T08:00:00.000Z' }, B = { id: 'nsm', start: '2026-12-11T10:00:00.000Z' };
    SC = { events: [A, B, A2] };
    window.PIN3553 = null; try { Promise.resolve(classEdit(1, '')).catch(() => 0); } catch (e) {}   // 3777: by what it does, not by its text (a later script may wrap it)
    if (!window.PIN3553 || window.PIN3553.k !== 'nsm@' + new Date(B.start).getTime()) out.push('classEdit does not pin the class it opens');
    window.PIN3553 = { src: '', i: 0, k: 'kel@' + new Date(A.start).getTime() };
    if (evPin3553(0, '') !== 0) out.push('same list: wrong index');
    SC.events = [B, A2, A];   // refreshed, reordered
    if (evPin3553(0, '') !== 2) out.push('reordered list: did not follow the opened class');
    window.PIN3553 = { src: '', i: 0, k: 'kel@' + new Date(A.start).getTime() };
    SC.events = [B, A2];      // the opened class is gone
    if (evPin3553(0, '') !== -1) out.push('missing class: did not stop');
    return out;
  });
  await b.close();
  r.forEach(x => console.error('Class pin: ' + x));
  if (!r.length) console.log('Class pin OK · Move / Cancel act on the class that was opened, even after a refresh');
  return r.length;
};
