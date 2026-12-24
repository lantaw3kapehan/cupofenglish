/* 3786: the parent's Lesson Summary in one design, single and shared (picture, saved picture, PDF, and the window shows the same). The checks keep reading the counted summary (DOCV.rows). */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("return key === 'SHPKG' ? String(rows || '') : _dhSh.apply(this, arguments); };", "return key === 'SHPKG' ? (window.lsFace3786 ? lsFace3786(String(rows || '')) : String(rows || '')) : _dhSh.apply(this, arguments); };");
all("if(tw > 828) box.style.width = (tw + 72) + 'px'; }", "if(tw > 828 || t.classList.contains('f86')) box.style.width = (tw + 72) + 'px'; }", 2);
all("const cv = await h(box, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });\nconst blob = await new Promise(r => cv.toBlob(r, 'image/png')); const name = 'CupOfEnglish-' + String(DOCV.nm", "const cv = await h(box, { scale: box.querySelector('.f86') ? 3 : 2, backgroundColor: '#ffffff', useCORS: true, logging: false });\nconst blob = await new Promise(r => cv.toBlob(r, 'image/png')); const name = 'CupOfEnglish-' + String(DOCV.nm");
all("const c = check(code); LAST = c ?", "const c = check(code, window.lsSrc3786 && lsSrc3786()); LAST = c ?");
all("const R = await window.rec2527(code, sb); if(!R) return;", "const R = await window.rec2527(code, window.lsSrc3786 ? lsSrc3786() : sb); if(!R) return;");
all("window.sv2527 = (function(){ var SV = {}; try{ if(!/SHARED LESSON SUMMARY/.test(sb.textContent)) sb.querySelectorAll('tr')", "window.sv2527 = (function(){ var SV = {}, s86 = window.lsSrc3786 ? lsSrc3786() : sb; try{ if(!/SHARED LESSON SUMMARY/.test(s86.textContent)) s86.querySelectorAll('tr')");
/* a summary that is held by the older check could still be copied */
all("{ LAST = null; return; }   /* the older check already holds it */", "{ LAST = null; sb.querySelectorAll(BTN).forEach(b => { b.disabled = true; b.title = 'The numbers do not agree yet'; }); return; }   /* the older check already holds it */");
/* Nico (24 Dec): 35 bought and nothing added, but the summary said 50. The parts were compared with the total only when more than one was named, so it passed as safe. */
all("    if(months) add(eq(sum, isNaN(total) ? X : total),", "    try{ const f = (el || document.getElementById('docP') || sb).querySelector('table.sd'), M = f && !f.classList.contains('f86') && window.lsRead3786 ? lsRead3786(f.outerHTML) : null; if(M && M.parts.length === 1 && !M.over && M.enrolled > 0 && !eq(M.enrolled, Y)) add(false, 'The package has ' + r1(M.enrolled) + ' lessons, but the package total is ' + r1(Y)); }catch(x){}\n    if(months) add(eq(sum, isNaN(total) ? X : total),");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<script id="b3786">\n' + fs.readFileSync(path.join(__dirname, '3786', 'face.js'), 'utf8') + '</script>\n' + a); }
all('const COE_V = 3145;', 'const COE_V = 3146;');
fs.writeFileSync(f, s);
