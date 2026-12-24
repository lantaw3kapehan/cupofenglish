/* 3801: the teacher's Notices in the frame of Today, Schedule and Students */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("COE_V = 3153", "COE_V = 3154");
{ const a = '<i id="end3761" hidden></i>', d = path.join(__dirname, '3801'); if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => '<style id="css3801">\n' + fs.readFileSync(path.join(d, 'n.css'), 'utf8') + '</style>\n<script id="b3801">\n' + fs.readFileSync(path.join(d, 'n.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
