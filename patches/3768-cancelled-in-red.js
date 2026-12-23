/* 3768 (Misty 23 Dec 16:43 "can CANCELLED there be in color too? like also the messages of parent or reason … and so with screens that relates to it"):
   a cancelled class is red, and says who asked and why on the line itself. One reader of the reason (cx3768) for Schedule, Monitor and the student page.
   The details box: the buttons stay in view at the bottom (they were cut off when the reason was long). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("  window.late3764 = ci =>", `  /* why a class was cancelled: who asked, the words, the English, who wrote it. short = one line for a list */
  window.cx3768 = w => { const S = cxSplit(w); let r = S.r, en = '', k = r.indexOf(' · EN: '); if(k > -1){ en = r.slice(k + 7); r = r.slice(0, k); } const a = cxWho2293(r), b = cxWho2293(en), W = { parent: 'Parent asked', teacher: 'Teacher asked', company: 'CupOfEnglish', force: 'Force majeure' }[a.k || b.k] || '';
    const cl = t => String(t || '').replace(/^\\s*(@(Teacher|Coordinator)\\s+\\S+\\s*(\\|\\s*(Operations Coordinator|运营协调员)\\s*)?|@CupOfEnglish\\s*(一杯英语)?\\s*)+/i, '').replace(/ · /g, ', ').trim(); const t = cl(a.r), e = cl(b.r); return { who: W, t: t, en: e && e !== t ? e : '', by: S.by.replace(' · ', ', '), short: [W, e || t].filter(Boolean).join(': ') }; };
  window.cxBox3768 = w => { const x = cx3768(w); return '<div class="cx68"><b>Cancelled' + (x.who ? ', ' + E(x.who.charAt(0) === 'C' ? 'by CupOfEnglish' : x.who.charAt(0).toLowerCase() + x.who.slice(1)) : '') + '</b>' + (x.t ? '<p>' + E(x.t) + '</p>' : '<p>No reason was written.</p>') + (x.en ? '<p>English: ' + E(x.en) + '</p>' : '') + (x.by ? '<small>Saved by ' + E(x.by) + '</small>' : '') + '</div>'; };
  window.late3764 = ci =>`, 1);
/* Schedule */
all("function state(e){ if(e.cancelled) return ['m', 'Cancelled'];", "function state(e){ if(e.cancelled) return ['cx', 'Cancelled'];", 1);
all(`'</div><span class="m">' + E(['Teacher ' + T(e.teacher), book(e.book)].filter(x => x && x !== 'Teacher ').join(', ')) + '</span></div>`, `'</div><span class="m"' + (e.cancelled ? ' title="' + E(cx3768(e.why).short) + '"' : '') + '>' + E(['Teacher ' + T(e.teacher), e.cancelled ? '' : book(e.book)].filter(x => x && x !== 'Teacher ').join(', ')) + (e.cancelled && cx3768(e.why).short ? '. <span class="red">' + E(cx3768(e.why).short) + '</span>' : '') + '</span></div>`, 1);
all("(e.cancelled ? '#CFCBDB' : bookCol(e.book)) + '\"><span class=\"n\"><b>'", "(e.cancelled ? '#B42318' : bookCol(e.book)) + '\"><span class=\"n\"><b>'", 1);
all(`add('Status', '<span class="' + s[0] + '">' + E(s[1]) + '</span>'); if(e.cancelled) add('Why', e.why ? cxWhy(e.why) : 'No reason was written.');`, `if(!e.cancelled) add('Status', '<span class="' + s[0] + '">' + E(s[1]) + '</span>');`, 1);
all(`(e.type ? ', ' + e.type : '')) + '</div><dl>' + r.join('')`, `(e.type ? ', ' + e.type : '')) + '</div>' + (e.cancelled ? cxBox3768(e.why) : '') + '<dl>' + r.join('')`, 1);
all(`(e.cancelled ? ', cancelled' : ''))`, `(e.cancelled ? ', cancelled. ' + cx3768(e.why).short : ''))`, 1);
/* Monitor */
{ const n = s.split("const M2 = c => c.cancelled ? ['m', 'Cancelled'] : 0;").length - 1; if(n) all("const M2 = c => c.cancelled ? ['m', 'Cancelled'] : 0;", "const M2 = c => c.cancelled ? ['red', 'Cancelled'] : 0;", 1); }
all(`const s = c.cancelled ? '<span class="m">Cancelled</span>' :`, `const s = c.cancelled ? '<span class="cx">Cancelled</span>' :`, 1);
/* student page */
all(`(x ? (why ? ', ' + why.charAt(0).toLowerCase() + why.slice(1) : '') : bk(c) ? ', ' + bk(c) : ''));`, `(x ? '' : bk(c) ? ', ' + bk(c) : '')) + (x ? '<span class="red">' + E(cx3768(c.why).short || why || 'No reason was written') + '</span>' : '');`, 1);
all(`B('Proof for the Parent', 'proof', 'lk', ' data-n="' + i + '"') : '<span class="' + (x ? 'm' :`, `'<span class="r67"><span class="cx">Cancelled</span>' + B('Proof', 'proof', 'lk', ' data-n="' + i + '"') + '</span>' : '<span class="' + (x ? 'cx' :`, 1);
all('<style id="css3767">\n', `<style id="css3768">
/* 3768: cancelled = one red, everywhere */
.d62 .cx,.d62s .cx{display:inline-block;background:#FBEAE7;color:#B42318;font-weight:600;font-size:13.5px;line-height:20px;padding:2px 10px;border-radius:11px;white-space:nowrap}
.s64 .c .st.cx{justify-self:start;font-size:13.5px}.s64 .c .m .red{color:#B42318}.s64 .c.x .nm b{color:#5E5A76}
.cx68{background:#FBEAE7;color:#8E1C12;border-radius:10px;padding:12px 14px;font-size:15px;line-height:1.5;margin-top:14px}.cx68 b{font-weight:600}.cx68 p{margin:4px 0 0;color:#2B2450;overflow-wrap:anywhere}.cx68 small{display:block;margin-top:6px;font-size:13px;color:#5E5A76}
.s64 .tk64>button.cx{display:block;border-radius:7px;background:#FBEAE7;border:1px solid #E3A79E;color:#B42318;font-weight:500;line-height:normal;padding:0 6px}
.d62 .pn .ac{position:sticky;bottom:-20px;background:#fff;padding:12px 0 20px;margin-bottom:-20px;z-index:2}
</style>
<style id="css3767">
`, 1);
/* (Misty 23 Dec 16:48 "can it show Copy 10-min reminder instead? so it's easier to know what we're copying") the button and the status name the reminder */
all("if(s && sent(e, s)) return ['m', 'Reminded'];", "if(s && sent(e, s)) return ['m', s === '10m' ? '10-min sent' : 'Early sent'];", 1);
all("return due(e) ? B('Copy Reminder', 'rem', 'b', d) : '<span></span>'; }", "return due(e) ? B(stage(e) === '10m' ? 'Copy 10-Min Reminder' : 'Copy Early Reminder', 'rem', 'b', d) : '<span></span>'; }", 1);
all("copy(scRemindText(e), 'Reminder');", "copy(scRemindText(e), s === '10m' ? '10-minute reminder' : 'Early reminder');", 1);
all(".s64 .c{display:grid;grid-template-columns:52px 5px minmax(0,1fr) 116px 136px;", ".s64 .c{display:grid;grid-template-columns:52px 5px minmax(0,1fr) 104px 168px;", 1);
/* Schedule's validity word: "review needed" was shown for a few seconds before the decisions had loaded (Arvin: exception approved) */
all("window.vnState3764 = v => st2588(v);", "window.vnState3764 = v => { const s = st2588(v); return VR === null ? { k: 'none', t: 'checking the decision' } : s; };", 1);
all("VR = m; document.querySelectorAll('.vn').forEach(x => x.remove()); paint();", "VR = m; document.querySelectorAll('.vn').forEach(x => x.remove()); paint(); try{ if(window.day3764 && VIEW === 'sch') day3764.paint(); }catch(e){}", 1);
fs.writeFileSync(f, s);
