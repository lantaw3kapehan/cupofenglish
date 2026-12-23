/* 3777 (Misty 23 Dec 23:56 "YES ADD MOCK, also on schedule indicate it's a MOCK CLASS"). A class can be marked as a mock test: in the class window, or as Class type while adding a class (Misty 24 Dec 00:17 "in CLASS TYPE there should be MOCK as option").
   · The class keeps its title and book and gets the type MOCK CLASS, which every schedule shows (management and the teacher).
   · A mock test of the package (30 lessons: 2, 60 lessons: 5) uses no lesson; the database adds its lesson back (coe_inc_db), so Lessons Left agrees everywhere. */
(function(){
  if(window.isMock3777) return; const up = s => String(s || '').trim().toUpperCase(), I = c => /ielts/i.test(String((c && c.title) || '') + ' ' + String((c && c.book) || ''));
  const cd = e => up((e && e.code) || (String((e && e.title) || '').match(/ST-\d{4}-\d{3}/i) || [''])[0]);   /* the student page's classes carry the code in the title only */
  const is = window.isMock3777 = c => !!c && c.type === 'MOCK CLASS', mgr = () => typeof D !== 'undefined' && !!D && !!D.mgr;
  const post = b => fetch(FAST_URL + '-desk', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, cache: 'no-store', body: JSON.stringify(Object.assign({ token: TOKEN, op: 'mock' }, b)) }).then(r => r.json()).then(r => { if(!r || r.ok === false || !r.by) throw r; keep(r); return r; });
  let F = null, at = 0, busy = 0; const keep = r => { const was = JSON.stringify(F); F = r.by; at = Date.now(); if(was !== JSON.stringify(F)) try{ ping3767(); }catch(e){} };
  const facts = code => { if(mgr() && TOKEN && !busy && Date.now() - at > 6e4){ at = Date.now(); busy = post({}).catch(() => 0).then(() => { busy = 0; }); } return (F || {})[up(code)] || null; };
  const dM = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Asia/Manila' });
  /* "Mock tests: 1 of 2 used, next 10 Jan" */
  window.mockW3777 = code => { const f = facts(code); return f ? 'Mock tests: ' + f.used + (f.of ? ' of ' + f.of : '') + ' used' + (f.next ? ', next ' + dM(f.next) : '') : ''; };
  /* the lessons that mock tests gave back, for the words on Lesson Summary; only for the package shown */
  window.mockU3777 = (code, course) => { if(course && !/ielts/i.test(course)) return 0; const f = facts(code); return f ? +f.u || 0 : 0; };
  const fresh = code => { try{ Object.keys(SCC).forEach(k => { SCC[k]._t = 0; }); }catch(e){} try{ delete CLSM[code]; }catch(e){} };
  const paint = () => { try{ ping3767(1); }catch(e){} try{ if(VIEW === 'sch') renderSchedule(); }catch(e){} };
  window.mockSet3777 = async function(b){ const e = window.__m77; if(!e || b.disabled) return; const on = !is(e), t = b.textContent; b.disabled = true; b.textContent = 'Saving…';
    try{ await post({ code: cd(e), starts: [new Date(e.start).toISOString()], on }); e.type = on ? 'MOCK CLASS' : ''; try{ ((window.HIST84 && HIST84[cd(e)]) || []).forEach(x => { if(x.id === e.id && x.start === e.start) x.type = e.type; }); }catch(x){} fresh(cd(e)); closeSheet(); toast(on ? 'Saved. It is now a MOCK CLASS on every schedule.' : 'Saved. It is a regular class again.'); paint(); }
    catch(x){ b.disabled = false; b.textContent = t; toast((x && (x.error || x.msg)) || 'Not saved. Check your internet and try again.'); } };
  function win(e){ const body = document.getElementById('sheetBody'), mv = document.getElementById('ceMv'); if(!body || !mv || document.getElementById('mk77')) return; if(!mgr() || !e || e.cancelled || !cd(e) || !I(e) || /-(TC|SC)$/i.test(String(e.title || '').trim())) return; window.__m77 = e;
    const w = window.mockW3777(cd(e)), d = document.createElement('div'); d.id = 'mk77'; d.style.marginTop = '10px'; d.innerHTML = (is(e) ? '<div style="font:600 15px/1.5 Inter,sans-serif;color:#6B3FA0;margin-bottom:8px">MOCK CLASS</div>' : '') + '<button type="button" class="btn ghost block" onclick="mockSet3777(this)">' + (is(e) ? 'Make It a Regular Class' : 'Make It a Mock Class') + '</button><div class="small mute" style="margin-top:6px">' + (w ? w + '. ' : '') + 'A mock test of the package uses no lesson.</div>'; mv.parentNode.insertBefore(d, mv); if(!w && busy) busy.then(() => { const t = window.mockW3777(cd(e)), m = d.querySelector('.mute'); if(t && m) m.textContent = t + '. A mock test of the package uses no lesson.'; }); }
  const ce = window.classEdit; if(typeof ce === 'function'){ const w = async function(i, src){ let e = null; try{ e = evList(src || '')[i]; }catch(x){} const r = await ce.apply(this, arguments); try{ win(e); }catch(x){ console.warn('3777', x); } return r; }; window.classEdit = w; try{ classEdit = w; }catch(x){} }
  const a0 = api; /* a new class: Class type, Mock Test (MK); saved as a regular class, then marked */
  api = window.api = function(fn, tok, f){ if(fn !== 'addClass') return a0.apply(this, arguments); const mk = !!(f && f.mock); if(mk){ f = arguments[2] = Object.assign({}, f); delete f.mock; } return a0.apply(this, arguments).then(r => { if(!mk || !r || !r.ok) return r;
      const hh = String(f.time).padStart(5, '0'), S = (r.dates && r.dates.length ? r.dates : [r.date || f.date]).map(x => new Date(x + 'T' + hh + ':00+08:00').toISOString()); r.mock = 1;
      return post({ code: up(f.code), starts: S, on: true }).then(() => { fresh(up(f.code)); paint(); return r; }, x => { r.mock = 0; setTimeout(() => openSheet('<h1>Class Added, Not Marked</h1><p>The class is saved, but it is not marked as a mock class yet. Open the class and choose Make It a Mock Class.</p>'), 600); return r; }); }); };
})();
