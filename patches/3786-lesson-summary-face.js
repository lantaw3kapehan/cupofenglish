/* 3786: the parent's Lesson Summary in one design, single and shared (picture, saved picture, PDF, and the window shows the same). The checks keep reading the counted summary (DOCV.rows). */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("return key === 'SHPKG' ? String(rows || '') : _dhSh.apply(this, arguments); };", "return key === 'SHPKG' ? (window.lsFace3786 ? lsFace3786(String(rows || '')) : String(rows || '')) : _dhSh.apply(this, arguments); };");
all("if(tw > 828) box.style.width = (tw + 72) + 'px'; }", "if(tw > 828 || t.classList.contains('f86')) box.style.width = (tw + 72) + 'px'; }", 2);
all("const cv = await h(box, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });\nconst blob = await new Promise(r => cv.toBlob(r, 'image/png')); const name = 'CupOfEnglish-' + String(DOCV.nm", "const cv = await h(box, { scale: box.querySelector('.f86') ? 3 : 2, backgroundColor: '#ffffff', useCORS: true, logging: false });\nconst blob = await new Promise(r => cv.toBlob(r, 'image/png')); const name = 'CupOfEnglish-' + String(DOCV.nm");
all("const c = check(code); LAST = c ?", "const c = check(code, window.lsSrc3786 && lsSrc3786()); LAST = c ?");
all("const R = await window.rec2527(code, sb); if(!R) return;", "const R = await window.rec2527(code, window.lsSrc3786 ? lsSrc3786() : sb); if(!R) return;");
all("window.sv2527 = (function(){ var SV = {}; try{ if(!/SHARED LESSON SUMMARY/.test(sb.textContent)) sb.querySelectorAll('tr')", "window.sv2527 = (function(){ var SV = {}, s86 = window.lsSrc3786 ? lsSrc3786() : sb; try{ if(!/SHARED LESSON SUMMARY/.test(s86.textContent)) s86.querySelectorAll('tr')");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<script id="b3786">\n' + fs.readFileSync(path.join(__dirname, '3786', 'face.js'), 'utf8') + '</script>\n' + a); }
all('const COE_V = 3145;', 'const COE_V = 3146;');
fs.writeFileSync(f, s);
