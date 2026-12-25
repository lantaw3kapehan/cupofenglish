/* 3808: the student window for teachers */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("$('sheet').classList.add('wide');\nwindow._stuOpen = code; const k = 'coe.stu.' + code;", "if(!D.mgr && window.stu3808) return stu3808(code, s);\n$('sheet').classList.add('wide');\nwindow._stuOpen = code; const k = 'coe.stu.' + code;");
all("function stuRender(){\n", "function stuRender(){ if(window.stu3808 && !D.mgr) return stu3808.paint();\n");
all("function paintStu(code){ try{ if(typeof STU === 'undefined' || !STU || STU.code !== code) return;", "function paintStu(code){ try{ if(typeof STU === 'undefined' || !STU || STU.code !== code) return; if(window.stu3808 && stu3808.live()) return stu3808.paint();");
all("  function paint(){ try{ if(typeof STU === 'undefined' || !STU || !STU.code) return; const code = String(STU.code).toUpperCase();", "  function paint(){ try{ if(typeof STU === 'undefined' || !STU || !STU.code || window.stu3808 && stu3808.live()) return; const code = String(STU.code).toUpperCase();");
{ const a = '<i id="end3761" hidden></i>', d = path.join(__dirname, '3808'); if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => '<style id="css3808">\n' + fs.readFileSync(path.join(d, 'w.css'), 'utf8') + '</style>\n<script id="b3808">\n' + fs.readFileSync(path.join(d, 'w.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
