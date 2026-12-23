/* 3770 (Misty 23 Dec 16:53 "scrolling these below to see what needs to be reminded … what if we didnt scroll down, then the eyes wont see it"):
   a reminder that is due is always in view. (1) A bar on Schedule, fixed height, that stays at the top while scrolling: the most urgent class with its button, one at a time;
   after Copy it waits for Next, so a double tap never copies the wrong student. (2) A count on Schedule in the menu on every screen, red when a 10-minute reminder waits.
   Both read the rule that already decides what is due (scStage, scSent). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("stage = e => SC_OFF ? '' : scStage(e),", "stage = e => scStage(e),", 1);   /* scStage already answers only for today's classes */
all("<div class=\"wk\"></div><div class=\"br\"><div class=\"tabs vw\">", "<div class=\"wk\"></div><div class=\"rb70\"></div><div class=\"br\"><div class=\"tabs vw\">", 1);
all("set(q('.wk'), strip());", "set(q('.wk'), strip()); bar70();", 1);
all("  /* ================= Monitor ================= */\n", `  /* ---- the reminder bar and the count in the menu (3770) ---- */
  let BR = null, askAt = 0; const evs70 = () => { const c = SC && SC.date === ymd() ? SC : (typeof SCC !== 'undefined' && SCC[ymd()]) || kept('sched.' + ymd()); return c && c.date === ymd() && Array.isArray(c.events) ? c.events : null; };
  const due70 = () => (evs70() || []).filter(e => !early(e) && due(e)).sort((a, b) => st(a) - st(b) || T(a.teacher).localeCompare(T(b.teacher)));
  const many = L => { const n = [...new Set(L.map(e => e.student || e.title))]; return n.length < 3 ? n.join(' and ') : n.slice(0, 2).join(', ') + ' and ' + (n.length - 2) + ' more'; };
  function next70(){ const now = Date.now(), A = []; (evs70() || []).forEach(e => { if(e.cancelled || early(e)) return; [[180, '2h'], [20, '10m']].forEach(z => { const t = st(e) - z[0] * 6e4; if(t > now && !sent(e, z[1])) A.push([t, z[1], e]); }); }); if(!A.length) return 'Every reminder for today has been sent.'; const t = Math.min(...A.map(z => z[0])), L = A.filter(z => z[0] === t); return 'Next: ' + (L[0][1] === '10m' ? '10-minute' : 'early') + ' reminder at ' + HM(t) + ' for ' + many(L.map(z => z[2])) + '.'; }
  function bar70(){ const el = $i('v-sch') && $i('v-sch').querySelector('.rb70'); if(!el) return; const hd = $i('hd'), tp = ((hd && hd.offsetHeight) || 64) + 6 + 'px'; if(el.style.top !== tp) el.style.top = tp; const L = due70(); if(BR && (Date.now() - BR.at > 18e4 || !(MINE[BR.id] || BR.saved))) BR = null; if(BR && !P[BR.id]) BR.saved = 1;
    let c = '', h; if(!evs70()) h = '<span class="ct">…</span><div class="w"><b>Loading today\\'s reminders</b><span class="m">&nbsp;</span></div>';
    else if(BR){ c = ' ok'; h = '<span class="ct">✓</span><div class="w"><b>Copied for ' + E(BR.n) + '</b><span class="m">Paste it in WeChat' + (BR.c ? ' (' + E(BR.c) + ')' : '') + (L.length ? ', then tap Next.' : '.') + '</span></div>' + (P[BR.id] && !P[BR.id].f ? B('Undo', 'un', 'lk', ' data-k="' + E(BR.id) + '"') : '') + B(L.length ? 'Next, ' + L.length + ' left' : 'Done', 'rbn', 'b'); }
    else if(L.length){ const e = L[0], g = stage(e) === '10m', m = Math.ceil((st(e) - Date.now()) / 6e4); c = g ? ' now' : ' soon'; h = '<span class="ct n">' + L.length + '</span><div class="w"><b>' + E((e.student || e.title) + ', ' + HM(e.start) + ', Teacher ' + T(e.teacher)) + '</b><span class="m">' + E(m > 90 ? 'Starts in ' + Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m > 0 ? 'Starts in ' + m + ' min' : 'Started ' + (m ? -m + ' min ago' : 'now')) + (L.length > 1 ? '. ' + (L.length - 1) + ' more to remind.' : '.') + '</span></div>' + (L.length > 1 ? B('See All', 'rball', 'lk') : '') + B(g ? 'Copy 10-Min Reminder' : 'Copy Early Reminder', 'rb', 'b p', ' data-k="' + E(key(e)) + '"'); }
    else { c = ' none'; h = '<span class="ct">✓</span><div class="w"><b>No reminder is due now</b><span class="m">' + E(next70()) + '</span></div>'; }
    const cn = 'rb70' + c; if(el.className !== cn) el.className = cn; set(el, h); }
  function count70(){ if(!on()) return; const b = document.querySelector('nav [data-v="schedule"]'); if(!b) return; const L = due70(), hot = L.some(e => stage(e) === '10m'); let i = b.querySelector('.dk70'); if(!L.length){ if(i) i.remove(); return; } if(!i){ i = document.createElement('i'); i.className = 'dot dk70'; b.appendChild(i); } if(i.textContent !== String(L.length)) i.textContent = L.length; const t = hot ? 'A 10-minute reminder is waiting' : 'Reminders to send'; if(i.title !== t){ i.title = t; i.classList.toggle('hot', hot); } }
  setInterval(() => { try{ if(document.hidden || !on()) return; if(VIEW !== 'sch' && Date.now() - askAt > 18e4){ askAt = Date.now(); const c = SCC[ymd()]; if(!c || Date.now() - (c._t || 0) > 6e5) schedGet(ymd()).then(count70, () => 0); if(!remFresh()) Promise.resolve(remLoad()).then(count70); } if(VIEW === 'sch') bar70(); count70(); }catch(e){} }, 1e4);
  window.rb3770 = { due: due70, count: count70 };

  /* ================= Monitor ================= */
`, 1);
all("else if(a === 'fold'){ foldOpen = !foldOpen; paint(); }", "else if(a === 'fold'){ foldOpen = !foldOpen; paint(); } else if(a === 'rb'){ const e = (evs70() || []).find(x => key(x) === d.k), s = e && stage(e); if(s && due(e)){ BR = { id: 'rem:' + scRemKey(e, s), n: e.student || e.title, c: e.code, at: Date.now() }; remind(e); } paint(); count70(); } else if(a === 'rbn'){ BR = null; paint(); } else if(a === 'rball'){ F = 'To Remind'; SC_BY = 'time'; tidy(); if(SC_OFF) loadSchedule(-SC_OFF, true); paint(); }", 1);
all('<style id="css3768">\n', `<style id="css3770">
/* 3770: the reminder bar: always the same height, always in view */
.s64 .rb70{position:sticky;z-index:25;display:flex;gap:14px;align-items:center;height:68px;margin:0 0 16px;padding:0 14px;border-radius:14px;border:1px solid #E8E6EF;background:#fff;box-shadow:0 4px 14px rgba(43,36,80,.07)}
.s64 .rb70 .ct{flex:none;min-width:40px;height:40px;border-radius:10px;display:grid;place-content:center;font-weight:600;font-size:18px;background:#EDECF2;color:#5E5A76}.s64 .rb70.now{background:#FDF1EF;border-color:#E3A79E}.d62.s64 .rb70.now .ct{background:#B42318;color:#fff}.s64 .rb70.soon{background:#EEF6F5;border-color:#A9CFCB}.d62.s64 .rb70.soon .ct{background:#0E6F68;color:#fff}.s64 .rb70.ok .ct,.s64 .rb70.none .ct{background:#E6F3ED;color:#1C7A55}
.s64 .rb70 .w{flex:1;min-width:0}.s64 .rb70 .w>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s64 .rb70 b{font-weight:600}.s64 .rb70>button{flex:none}
#v-sch .s64 .dayv .pn{top:152px}
html body nav:not(#z1):not(#z2):not(#z3) .dot.dk70.hot:not(#z4):not(#z5){background:#B42318!important;color:#fff!important}
@media(max-width:640px){#v-sch .d62.s64 .c button.b{padding:0 5px;font-size:13px;letter-spacing:-.01em}.s64 .rb70{height:84px;gap:10px;padding:0 10px}.s64 .rb70 .ct{min-width:34px;height:34px;font-size:16px}.s64 .rb70 .w>*{white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.3;font-size:14.5px}.s64 .rb70 .w .m{font-size:13px;-webkit-line-clamp:1}.d62.s64 .rb70 button.b{white-space:normal;max-width:104px;padding:4px 8px;font-size:13.5px;line-height:17px;min-height:46px}.s64 .rb70 [data-a="rball"]{display:none}}
</style>
<style id="css3768">
`, 1);
fs.writeFileSync(f, s);
