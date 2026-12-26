/* 3820 (Misty 26 Dec 14:33–14:46): teacher Schedule › Week.
   1. "what's this 2-15 mean": folded empty hours say "No classes, 12:00–15:00" inside the band (it was "12–15", cut off in the time column).
   2. "if it's today it should have a background color": today's column has a soft background and a dark teal line on top.
   3. "a fixed highlight for our peak hours": Mon–Fri 18:00–21:30, Sat 08:00–12:00 and 17:00–22:00, Sun 08:00–12:00 and 17:00–21:30. The calendar always shows 08:00–22:00; peak hours never fold.
   4. "make it Monday to Sunday": This Week and Next Week are calendar weeks; the days already taught this week stay in view.
   6. "this open slots can be integrated there so it's not redundant": the times parents can still book stand in the same calendar. The My Open Times window is gone; My Teaching Hours, on the key line, keeps the hours.
   5. An ID of a trial (or of a class already taught) is never shown for another class of the student: with past days in view it would have come back. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
/* 1 */
all(`tcol += '<span class="g" style="top:' + (x[4] + x[2] * .42) + 'px" title="No classes from ' + hh(x[0]) + ' to ' + hh(x[1]) + '">' + hh(x[0]).slice(0, 2) + '–' + hh(x[1]).slice(0, 2) + '</span>'; }`,
    `fold17 += '<span class="f17" style="top:' + (x[4] + x[2] / 2) + 'px">No classes, ' + hh(x[0]) + '–' + hh(x[1]) + '</span>'; }`);
all(`    seg.forEach(x => { if(x[3]){ lines += '<i class="g"`, `    const ti17 = days.findIndex(d => ymd(d) === today), at17 = ti17 === 0 || ti17 === 1 ? ti17 + 1 : 0; let fold17 = '';   /* 3820: the words stand in a day beside today, so the red "now" line never runs through them */\n    seg.forEach(x => { if(x[3]){ lines += '<i class="g"`);
all(`    days.forEach(d => { const y = ymd(d), c = cnOn(y), td = y === today, L = E0`, `    days.forEach((d, i17) => { const y = ymd(d), c = cnOn(y), td = y === today, L = E0`);
/* 3 */
all(`  function week(t){\n`, `  const PK17 = [[[8, 12], [17, 21.5]], [[18, 21.5]], [[18, 21.5]], [[18, 21.5]], [[18, 21.5]], [[18, 21.5]], [[8, 12], [17, 22]]];   /* 3820: peak hours by weekday, Sunday first */\n  function week(t){\n`);
all(`    h0 = Math.max(0, Math.min(h0, 17)); h1 = Math.min(24, Math.max(h1, h0 + 4));\n    const used = h => E0.some(`, `    h0 = Math.max(0, Math.min(h0, 8)); h1 = Math.min(24, Math.max(h1, 22));\n    const used = h => PK17.some(p => p.some(q => q[0] < h + 1 && q[1] > h)) || E0.some(`);
all(`style="height:' + H + 'px">' + lines + ev + (td`, `style="height:' + H + 'px">' + PK17[d.getDay()].map(q => '<i class="p17" style="top:' + Y(q[0]) + 'px;height:' + (Y(q[1]) - Y(q[0])) + 'px"></i>').join('') + lines + (i17 === at17 ? fold17 : '') + ev + (td`);
all(`' cancelled' : '') + '</span></div><div class="cal80">'`, `' cancelled' : '') + '</span></div>' + (T === 'Week' ? '<div class="k17"><span><i class="t"></i>Today</span><span title="Monday to Friday 18:00–21:30. Saturday 08:00–12:00 and 17:00–22:00. Sunday 08:00–12:00 and 17:00–21:30."><i></i>Peak Hours</span></div>' : '') + '<div class="cal80">'`);
/* 4 */
all(`if(k === 'week'){ from = ymdLocal(d); days = 7; }\nelse if(k === 'next'){ const x = new Date(); x.setDate(x.getDate() + 7); from = ymdLocal(x); days = 7; }`, `if(k === 'week' || k === 'next'){ from = mon17(k === 'next' ? 1 : 0); days = 7; }   /* 3820: Monday to Sunday */`);
all(`async function tsOpen(k){\n`, `function mon17(w){ const x = new Date(); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7 + 7 * (w || 0)); return ymdLocal(x); }   /* the Monday of this week, or of w weeks later */\nasync function tsOpen(k){\n`);
all(`var from = ymdLocal(new Date()), k = 'coe.ts.week.' + from;`, `var from = mon17(0), k = 'coe.ts.week.' + from;`);
all(`const RG = { week: 'Next 7 Days', next: 'Following 7 Days',`, `const RG = { week: 'This Week', next: 'Next Week',`);
all(`if(T !== 'Leave' && (f || !TS || TS.k !== k)) tsOpen(k);`, `if(T !== 'Leave' && (f || !TS || TS.k !== k || (k === 'week' || k === 'next') && TS.from !== mon17(k === 'next' ? 1 : 0))) tsOpen(k);`);
all(`SEL = o.find(d => d > day()) || o[0]; const nx`, `SEL = o.find(d => d > day()) || (TS.k === 'next' ? o[0] : o[5]); const nx`);
all(`const f = ymd(), z = Math.round((t(y + 'T12:00:00') - t(f + 'T12:00:00')) / 864e5);`, `const f = mon17(0), z = Math.round((t(y + 'T12:00:00') - t(f + 'T12:00:00')) / 864e5);`);
all(`toast('Open this day in Day when it is within the next two weeks.')`, `toast('Day shows this week and next week.')`);
/* 5 */
all(`e.meet || (E0.find(x => x.code === e.code && x.meet) || {}).meet`, `e.meet || (E0.find(x => x.code === e.code && x.meet && !x.type && !x.cancelled && new Date(x.end) > nowT) || {}).meet`);
/* 6 */
all(`  const PK17 = [`, `  let AV17 = null, avAt17 = 0, avB17 = 0; try{ AV17 = kept('tav'); }catch(e){}
  function loadAv17(){ if(Date.now() - avB17 < 20e3 || (AV17 && Date.now() - avAt17 < 5 * 6e4) || typeof api !== 'function' || typeof D === 'undefined' || !D || D.mgr) return; avB17 = Date.now(); const who = (D.me && D.me.name) || '';
    Promise.resolve(api('tAvail', TOKEN, 21)).then(r => { if(!r || !r.ok || who !== ((D && D.me && D.me.name) || '')) return; const was = JSON.stringify(AV17 && [AV17.days, AV17.busy, AV17.from]); AV17 = r; avAt17 = Date.now(); try{ keep('tav', r); }catch(e){} if(document.querySelector('.h17')) hours17(); if(was !== JSON.stringify([r.days, r.busy, r.from])){ window.avV17 = (window.avV17 || 0) + 1; try{ tsPaint(); }catch(e){} } }).catch(() => {}); }
  const onLv17 = y => { try{ return !!(TLV && (TLV.rows || []).some(r => r.status === 'Approved' && r.from <= y && r.to >= y && !/some/i.test(r.part || ''))); }catch(e){ return false; } };
  /* the open half-hours of a day, by the one engine that also serves management (avDay): her teaching hours minus her classes, from two hours ahead. Runs that touch become one block */
  function open17(d, L){ if(typeof D === 'undefined' || !D || D.mgr || !AV17 || !AV17.days || onLv17(ymd(d))) return []; const was = AVD, o = []; let T = [];
    try{ AVD = { ro: true, name: (D.me && D.me.name) || '', days: AV17.days, busy: AV17.busy || [], from: AV17.from, len: 25 }; const z = new Date(d); z.setHours(0, 0, 0, 0); T = avDay(z); }catch(e){} finally{ AVD = was; }
    T.slice().sort((a, b) => a - b).forEach(x => { if(L.some(e => !e.cancelled && +new Date(e.start) < x + 25 * 6e4 && +new Date(e.end) > x)) return; const l = o[o.length - 1]; if(l && x <= l[1]) l[1] = Math.max(l[1], x + 30 * 6e4); else o.push([x, x + 30 * 6e4]); });
    return o.map(x => [hm(x[0]), hm(x[1]) || 24]); }
  window.hours17 = () => { loadAv17(); const W = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], A = (AV17 && AV17.days) || []; openSheet('<div class="d62s h17"><h1>My Teaching Hours</h1><div class="m">' + (A.some(Boolean) ? 'Parents can book you in these hours when you have no class.' : AV17 ? 'Management has not set your teaching hours yet.' : 'Loading your hours…') + '</div><dl>' + (A.some(Boolean) ? W.map((w, i) => '<dt>' + w + '</dt><dd>' + E(!A[i] ? 'Day off' : A[i] === 'full' ? 'Fully booked' : A[i].split(',').map(x => x.trim()).filter(Boolean).sort().map(x => x.replace('-', '–')).join(', ')) + '</dd>').join('') : '') + '</dl><div class="m">Need a change? Send a message to management.</div></div>'); };
  const PK17 = [`);
all(`today = ymd(new Date()), nowT = Date.now(), PX = 56, teach`, `today = ymd(new Date()), OP17 = {}, nowT = Date.now(), PX = 56, teach`);
all(`    let h0 = 8, h1 = 22; const en = e =>`, `    loadAv17(); for(let k = 0; k < 7; k++){ const d = new Date(t.from + 'T12:00:00'); d.setDate(d.getDate() + k); OP17[ymd(d)] = open17(d, E0.filter(e => e.day === ymd(d))); } const op17 = Object.values(OP17).flat();
    let h0 = 8, h1 = 22; const en = e =>`);
all(`    h0 = Math.max(0, Math.min(h0, 8)); h1 = Math.min(24, Math.max(h1, 22));\n    const used = h => `, `    h0 = Math.max(0, Math.min(h0, 8, ...op17.map(q => Math.floor(q[0])))); h1 = Math.min(24, Math.max(h1, 22, ...op17.map(q => Math.ceil(q[1]))));\n    const used = h => op17.some(q => q[0] < h + 1 && q[1] > h) || `);
all(`+ (i17 === at17 ? fold17 : '') + ev`, `+ (i17 === at17 ? fold17 : '') + free17(L, y) + ev`);
all(`      const ev = G.map(g => g.map((e, i) => {`, `      const ev = G.map(g => g.map((e, i) => { const re17 = e.cancelled && OP17[y].some(q => q[0] < en(e) && q[1] > hm(e.start));   /* a cancelled class whose time parents can book again says so */`);
all(`const tag = e.cancelled ? '✕' : e.type || ''`, `const tag = e.cancelled ? (re17 ? 'Open' : '✕') : e.type || ''`);
all(`E(e.cancelled ? 'Cancelled' : full)`, `E(e.cancelled ? (re17 ? 'Cancelled, open again' : 'Cancelled') : full)`);
all(`    const nowY = hm(nowT);\n`, `    const nowY = hm(nowT), hs17 = v => String(Math.floor(v)).padStart(2, '0') + ':' + String(Math.round(v % 1 * 60)).padStart(2, '0');
    const free17 = (L, y) => { const B = L.map(e => [hm(e.start), en(e)]), out = []; OP17[y].forEach(q => { let a = null; for(let v = q[0]; v < q[1] + .01; v += .5){ const ok = v < q[1] - .01 && !B.some(b => b[0] < v + .49 && b[1] > v + .01); if(ok && a == null) a = v; if(!ok && a != null){ out.push([a, v]); a = null; } } });
      return out.map(q => '<div class="o17" style="top:' + (Y(q[0]) + 1) + 'px;height:' + Math.max(25, Y(q[1]) - Y(q[0]) - 3) + 'px" title="Parents can book ' + hs17(q[0]) + '–' + hs17(q[1]) + '"><span class="w5t">' + hs17(q[0]) + (q[1] - q[0] > .6 ? '–' + hs17(q[1]) : '') + '</span> <b>Open</b></div>').join(''); };\n`);
all(`X('My Open Times', 'tAvOpen()') + X('Request Leave'`, `X('Request Leave'`);
all(`Peak Hours</span></div>'`, `Peak Hours</span><span title="Your teaching hours without a class. Parents can book these times."><i class="o"></i>Open for Booking</span>' + X('My Teaching Hours', 'hours17()', 'lk') + '</div>'`);
all(`G(() => sess3794.ver()), JSON.stringify(leaves()`, `G(() => sess3794.ver()), window.avV17 || 0, JSON.stringify(leaves()`);
/* phone: the week opens on today, and stays where she slides it */
all(`    return '<div class="w52"><div class="w52w">' + hd + tcol + cols + '</div></div>';`, `    setTimeout(() => { const w = [...document.querySelectorAll('.w52')].find(x => x.offsetParent), td = w && w.querySelector('.w52h.td'); if(!w || w.dataset.at17 || w.scrollWidth <= w.clientWidth + 2) return; w.dataset.at17 = 1; const k = t.from; w.scrollLeft = SL17.k === k ? SL17.x : td ? td.getBoundingClientRect().left - w.getBoundingClientRect().left + w.scrollLeft - 51 : 0; w.addEventListener('scroll', () => { SL17 = { k: k, x: w.scrollLeft }; }, { passive: true }); }, 0);
    return '<div class="w52"><div class="w52w">' + hd + tcol + cols + '</div></div>';`);
all(`  let AV17 = null, avAt17`, `  let SL17 = {}, AV17 = null, avAt17`);
/* Misty 26 Dec 17:01 "Pathways, Business Partner, DK English those are for adult learners": one colour of their own, in the one shared list (teacher, management and the Book Colours key) */
all(`const BOOKC = [['W1'`, `const BOOKC = [['Adult Courses',/^(PATHWAYS|BUSINESS|DK|DAILYENGLISH|MARKETLEADER)/,'#7B5240'],['W1'`);
/* 2 and the looks */
const P = ':is(#v-tsched,#t80-tsched)';
all(P + ' .w52t span.g{color:#6B6783;font-size:11.5px}',
    P + ' .w52c>.f17{position:absolute;left:8px;z-index:3;transform:translateY(-50%);white-space:nowrap;pointer-events:none;color:#5E5A76;font-size:13px;line-height:18px;font-weight:500;font-variant-numeric:tabular-nums}/* 3820 */\n' +
    P + ' .w52h.td{background:#F3F1F9;box-shadow:inset 0 3px 0 #0E6F68}' + P + ' .w52c.td{background:#F6F4FB}' + P + ' .w52c.td>i{background:#E7E3F0}' + P + ' .w52c.td>i.g{background:#EEEBF6;border-top-color:#E7E3F0}\n' +
    P + ' .w52c>i.p17,' + P + ' .w52c.td>i.p17{background:#E1F5F4;border-top:1px solid #BDE0DB;border-bottom:1px solid #BDE0DB;box-sizing:border-box}' + P + ' .w52c.td>i.p17{background:#D3EFEC}\n' +
    P + ' .o17{position:absolute;left:2px;right:2px;box-sizing:border-box;border:1px solid #D5E3E0;border-radius:8px;background:rgba(255,255,255,.55);padding:2px 2px 0 8px;display:flex;align-items:flex-start;gap:4px;white-space:nowrap;overflow:hidden;color:#3F7F78;font-size:12.5px;line-height:18px;cursor:default}' + P + ' .o17 .w5t{flex:none;font-size:11.5px;letter-spacing:-.01em}' + P + ' .o17 b{flex:none;font-weight:600;color:#0E6F68}' + P + ' .w52e{z-index:1}' + P + ' .w52c>.w52n{z-index:0}' + P + ' .o17 span{font-variant-numeric:tabular-nums}\n' +
    P + ' .k17{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0 -4px;font-size:14px;line-height:20px;color:#4A4666}' + P + ' .k17 span{display:inline-flex;align-items:center;gap:8px}' + P + ' .k17 i{width:16px;height:16px;border-radius:5px;box-sizing:border-box;background:#E1F5F4;border:1px solid #8CC5BE}' + P + ' .k17 i.t{background:#F3F1F9;border:1px solid #CFC9E0;border-top:3px solid #0E6F68}' + P + ' .k17 i.o{background:#fff;border:1px solid #A9C6C1}');
/* Misty 26 Dec 16:58 "B is okay": classes in the full colour of their book, like Deadlines; white words, or dark ones where white would be hard to read. Open times are quiet words with a thin line for their length; today has a frame */
all(`  const PK17 = [`, `  const ink17 = c => { const m = /^#?([0-9a-f]{6})$/i.exec(String(c || '')); if(!m) return ['#6B6783', '#fff']; const n = parseInt(m[1], 16), v = [n >> 16, (n >> 8) & 255, n & 255]; if(Math.max(...v) - Math.min(...v) < 30) return ['#5F5B7D', '#fff'];   /* a book without its own colour: slate, never the grey of a finished class */
    const mix = v.map((x, i) => Math.round(x * .9 + [30, 27, 58][i] * .1)), lum = a => { const q = a.map(x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * q[0] + .7152 * q[1] + .0722 * q[2]; }, w = 1.05 / (lum(mix) + .05); return w >= 4.5 ? ['rgb(' + mix.join() + ')', '#fff'] : ['#' + m[1], '#1E1B3A']; };
  const PK17 = [`);
all(`px;--c:' + cc + (g.length`, `px;--c:' + cc + ';--b17:' + ink17(cc)[0] + ';--i17:' + ink17(cc)[1] + (g.length`);
all('<i id="end3761" hidden></i>', '<style id="css3820">/* 3820 */\n' + [
  '.w52e:not(.cx){border:0;background:var(--b17);border-radius:7px;padding-left:9px;color:var(--i17)}',
  '.w52e:not(.cx) b,Q.w52e:not(.cx) .w5t,Q.w52e:not(.cx) .w5k,Q.w52e:not(.cx) .w5k.tr,Q.w52e:not(.cx) .w5b{color:var(--i17)}',
  '.w52e.tap:not(.cx):hover{background:var(--b17)}',
  '.w52e.fin:not(.cx),Q.w52e.fin.tap:not(.cx):hover{background:#EAE8F0}', '.w52e.fin:not(.cx) b,Q.w52e.fin:not(.cx) .w5t,Q.w52e.fin:not(.cx) .w5k,Q.w52e.fin:not(.cx) .w5b{color:#5E5A76}',
  '.w52e.on:not(.cx){box-shadow:0 0 0 2px #fff,0 0 0 4px #0E6F68}',
  '.w52h.td{background:#EAF3F1;box-shadow:inset 0 3px 0 #0E6F68,inset 1.5px 0 0 #0E6F68,inset -1.5px 0 0 #0E6F68}', '.w52c.td{background:#fff}', '.w52c.td::after{content:"";position:absolute;inset:0;border:solid #0E6F68;border-width:0 1.5px;pointer-events:none;z-index:0}',
  '.w52c.td>i:not(.p17):not(.g){background:#F0EFF5}', '.w52c>i.g,Q.w52c.td>i.g{background:#FAFAFC;border-top-color:#F0EFF5}', '.w52c>i.p17,Q.w52c.td>i.p17{background:#E6F6F5;border:0}',
  '.o17{left:6px;border:0;border-left:2px solid #A9D2CC;border-radius:0;background:none;padding-left:6px;color:#4E7772}', '.o17 b{font-weight:500;color:#2F6E67}',
  '.k17 i.t{background:#EAF3F1;border:1.5px solid #0E6F68;border-top-width:3px}', '.k17 i:not(.t):not(.o){background:#E6F6F5;border-color:#8CC5BE}', '.k17 i.o{width:0;border:0;border-left:3px solid #A9D2CC;border-radius:0}'
].map(x => (P + ' ' + x).split('Q.').join(P + ' .')).join('\n') + '</style>\n<i id="end3761" hidden></i>');
all('COE_V = 3168', 'COE_V = 3169');
fs.writeFileSync(f, s);
