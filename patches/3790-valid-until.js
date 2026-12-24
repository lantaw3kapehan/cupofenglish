/* 3790 (Misty 24 Dec 17:02 Nico, 17:08 Emma): Valid Until on Students and the student page. An approved extension shows as "Extended" (or its new date), not a red "Ended"; it waits for the decisions instead of showing red first.
   A student with several packages: the running one, and when none is running the one bought last, never simply the first line (Emma showed the old package of Teacher Julia). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("r = o.act || o.rows[0]; o.r = r;", "r = o.act || o.rows.filter(x => x[C.enrolled] !== '' && x[C.enrolled] != null).sort((a, b) => String(b[C.start] || '').localeCompare(String(a[C.start] || '')))[0] || o.rows[0]; o.r = r;", 2);
all("const d = it.on && it.o && String(it.o.deadline || '').slice(0, 10); if(!/^\\d{4}-\\d\\d-\\d\\d$/.test(d || '')) return null; const n = Math.round((Date.parse(d) - Date.parse(today())) / 864e5);",
 "let d = it.on && it.o && String(it.o.deadline || '').slice(0, 10); if(!/^\\d{4}-\\d\\d-\\d\\d$/.test(d || '')) return null; const d0 = d; let n = Math.round((Date.parse(d) - Date.parse(today())) / 864e5);\n    if(n < 0 && window.vr2588Rows){ if(!vr2588Ready()){ if(Date.now() - VT90 > 8000){ VT90 = Date.now(); try{ vr2588Reload(); }catch(e){} } setTimeout(ping, 1200); return { d: d0, n: n, t: '…', c: '' }; } const R = vr2588Rows(up(it.s.code), d).filter(x => x.kind !== 'review')[0], nd = R && String(R.new_date || '').slice(0, 10);\n      if(R && R.kind === 'exception') return { d: d0, n: n, t: 'Extended', c: 'grn90', x: 1 }; if(nd && /^(extend|date_error)$/.test(R.kind)){ d = nd; n = Math.round((Date.parse(d) - Date.parse(today())) / 864e5); } }");
all("return { d: d, n: n, t: n < 0 ? 'Ended ' + dY(d)", "return { d: d0, n: n, t: n < 0 ? 'Ended ' + dY(d)");
all("  const valid = it => {", "  let VT90 = 0; const valid = it => {");
all("(v.n < 0 ? v.t : 'Valid until ' + dY(v.d))", "(v.n < 0 ? v.t : 'Valid until ' + (/^\\d/.test(v.t) ? v.t : dY(v.d)))");
all("vr = ' ' + B(E(w || 'Review'), 'val', 'lk',", "vr = ' ' + B(E(v.x ? 'Details' : w || 'Review'), 'val', 'lk',");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<style id="css3790">.d62 .grn90{color:#0E6F68}</style>\n' + a); }
all('const COE_V = 3147;', 'const COE_V = 3148;');
fs.writeFileSync(f, s);
