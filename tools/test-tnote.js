// 3562 · "For the teacher" notes: teacher next-class note + Got it, a small icon on rows, the student-page card, To do, nothing loops
const { chromium } = require('playwright');
module.exports = async (file, shots) => {
  const notes = [{ id: 1, code: 'ST-2026-125', kind: 'parent', tags: ['nohw', 'speak'], body: 'Please let him talk more in class. He is shy at school.', ver: 1, got: false, need: ['christian', 'kat'], check_on: '2027-03-11', due: false },
                 { id: 2, code: 'ST-2026-125', kind: 'mgmt', tags: [], body: 'Start each class with a 3-minute review of last class words.', ver: 1, by: 'Misty', got: false, need: ['christian'], check_on: '2026-12-01', due: true }];
  const b = await chromium.launch(), bad = [];
  for (const mode of ['teacher', 'mgmt']) {
    const p = await b.newPage({ viewport: { width: 1366, height: 900 } }); let gotCalls = 0;
    await p.route('**/*', r => { const u = r.request().url();
      if (u.startsWith('file:')) return r.continue();
      if (/coe-tnote/.test(u)) { const q = JSON.parse(r.request().postData() || '{}'); if (q.op === 'got') gotCalls++;
        return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(q.op === 'all' ? { ok: true, notes: notes.map(n => Object.assign({}, n, { got: ['christian'] })), sugg: [{ id: 9, code: 'ST-2026-125', teacher: 'mayi', body: 'More reading, fewer games' }] } : q.op === 'mine' ? { ok: true, notes } : { ok: true }) }); }
      return r.abort(); });
    await p.goto('file://' + require('path').resolve(file), { waitUntil: 'load' }).catch(() => {});
    await p.waitForTimeout(500);
    const r = await p.evaluate(async (mode) => {
      try { TOKEN = 'tok3562tok3562tok'; } catch (e) {}
      try { D = Object.assign(D || {}, { mgr: mode === 'mgmt', schedule: [{ id: 'c1', code: 'ST-2026-125', student: 'Abner' }, { id: 'c2', code: 'ST-2026-001', student: 'Lucy' }] }); } catch (e) { return { err: 'D ' + e.message }; }
      await tnLoad();
      const put = (id, html) => { let el = document.getElementById(id); if (!el) { el = document.createElement('div'); el.id = id; document.body.appendChild(el); } el.innerHTML = html; el.style.cssText = 'display:block!important;font-family:Inter,sans-serif;padding:20px;max-width:760px;background:#fff'; return el; };
      [...document.body.children].forEach(c => { if (c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE') c.style.display = 'none'; });
      const root = mode === 'teacher'
        ? put('v-today', '<div class="fc" data-id="c1"><div class="top"><span class="np big" data-s="ST-2026-125">Abner</span> <span>18:00 · Oxford Discover 1</span></div><div class="acts"><button>Class brief</button> <button>Open book</button></div></div><table><tr data-id="c1"><td class="n"><span class="np" data-s="ST-2026-125">Abner</span></td></tr><tr data-id="c2"><td class="n"><span class="np" data-s="ST-2026-001">Lucy</span></td></tr></table>')
        : put('sheetBody', '<div class="tabs">Overview · Progress</div><div class="ov72">Coming Classes …</div>');
      let p0 = root.parentElement; while (p0 && p0 !== document.body) { p0.style.display = 'block'; p0 = p0.parentElement; }
      if (mode === 'mgmt') { try { STU = { code: 'ST-2026-125', name: 'Abner' }; } catch (e) {} }
      await new Promise(z => setTimeout(z, 50)); 
      await new Promise(z => setTimeout(z, 300)); let muts = 0; const mo = new MutationObserver(m => { muts += m.length; }); mo.observe(root, { childList: true, subtree: true, attributes: true, characterData: true });
      await new Promise(z => setTimeout(z, 1500)); mo.disconnect();
      const o = { muts };
      if (mode === 'teacher') { const fc = document.querySelector('.fc .tn3562'); o.focusNote = fc ? fc.innerText : ''; o.gotBtn = !!document.querySelector('.fc .tng'); o.icons = document.querySelectorAll('tr .tni3562').length; o.lucyIcon = !!document.querySelector('tr[data-id="c2"] .tni3562'); o.newDot = !!document.querySelector('.tni3562.nw'); o.noHw = tnNoHw('ST-2026-125'); await new Promise(z => setTimeout(z, 3200)); o.wrapped = !!(window.classBrief && window.classBrief.__3562 && window.noteSheet && window.noteSheet.__3562); }
      else { const c = document.querySelector('.tn3562m'); o.card = c ? c.textContent : ''; o.beforeOv = !!(c && c.nextElementSibling && c.nextElementSibling.classList.contains('ov72')); }
      if (window.__shot3562) {} const sh = document.createElement('div'); sh.id = 'shot3562'; sh.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#F3F5F6;padding:24px;font-family:Inter,system-ui,sans-serif;overflow:auto'; const cp = root.cloneNode(true); cp.removeAttribute('id'); cp.style.cssText = 'display:block;background:#fff;border-radius:18px;padding:20px;max-width:700px;font-size:15px'; sh.appendChild(cp); document.body.appendChild(sh);
      return o;
    }, mode);
    if (process.env.TN_DEBUG) console.log(mode, JSON.stringify(r)); if (r.err) bad.push(mode + ': ' + r.err);
    if (r.muts > 20) bad.push(mode + ': ' + r.muts + ' changes in 1.5 s at rest (should settle)');
    if (mode === 'teacher') {
      if (!/Parent asks: No homework · Focus on speaking/.test(r.focusNote || '') || !/From management: Start each class/.test(r.focusNote || '')) bad.push('teacher: next-class note missing or wrong: ' + JSON.stringify(r.focusNote));
      if (!r.gotBtn) bad.push('teacher: no Got it button on a new note');
      if (r.icons !== 1 || r.lucyIcon) bad.push('teacher: row icon should be on Abner only (icons ' + r.icons + ')');
      if (!r.newDot) bad.push('teacher: new note not marked on the icon');
      if (!r.noHw) bad.push('teacher: tnNoHw false for a No homework note');
      if (!r.wrapped) bad.push('teacher: Class brief / class note do not show the note and the Parent asked something link');
      if (r.gotBtn) await p.evaluate(() => document.querySelector('.fc .tng').click()); await p.waitForTimeout(300); if (gotCalls !== 2) bad.push('teacher: Got it sent ' + gotCalls + ' of 2');
      if (shots) await p.screenshot({ path: shots + '/tn-teacher.png', clip: { x: 0, y: 0, width: 700, height: 360 } });
    } else {
      if (!/For the teacher/.test(r.card || '') || !/Christian ✓/.test(r.card || '') || !/Kat · not yet/.test(r.card || '')) bad.push('mgmt: student-page card wrong: ' + JSON.stringify(r.card));
      if (!r.beforeOv) bad.push('mgmt: card is not at the top of Overview');
      await p.evaluate(() => { const x = document.getElementById('shot3562'); if (x) x.remove(); tnEdit(1); }); await p.waitForTimeout(200);
      await p.evaluate(() => { const root = document.getElementById('sheetBody'), sh = document.createElement('div'); sh.id = 'shot3562'; sh.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#F3F5F6;padding:24px;font-family:Inter,system-ui,sans-serif;overflow:auto'; const cp = root.cloneNode(true); cp.removeAttribute('id'); cp.style.cssText = 'display:block;background:#fff;border-radius:18px;padding:20px;max-width:720px;font-size:15px'; sh.appendChild(cp); document.body.appendChild(sh); });
      const f = await p.evaluate(() => { const r = document.getElementById('sheetBody'); return { chips: r.querySelectorAll('.tnc').length, on: r.querySelectorAll('.tnc.on').length, date: (r.querySelector('#tnD') || {}).value }; });
      if (f.chips !== 8 || f.on !== 2 || f.date !== '2027-03-11') bad.push('mgmt: edit form ' + JSON.stringify(f));
      if (shots) await p.screenshot({ path: shots + '/tn-mgmt.png', clip: { x: 0, y: 0, width: 800, height: 640 } });
    }
    await p.close();
  }
  await b.close();
  bad.forEach(x => console.error('For the teacher: ' + x));
  if (!bad.length) console.log('For the teacher OK · next-class note + Got it, icon on that student only, student-page card, edit form, settles at rest');
  return bad.length;
};
