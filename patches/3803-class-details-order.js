/* 3803: details of a class and a student in order of importance (Today, Schedule, Students) */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html', d = path.join(__dirname, '3803'), rd = n => fs.readFileSync(path.join(d, n), 'utf8'); let s = fs.readFileSync(f, 'utf8');
const cut = (a, b, t) => { const i = s.indexOf(a), k = s.indexOf(b, i); if(i < 0 || k < 0 || s.indexOf(a, i + 1) > -1) throw new Error('not once: ' + a); s = s.slice(0, i) + t + s.slice(k); };
cut('  function cpanel(o, live){', '  const H = document.documentElement, MYV80', rd('c.js')); cut('  function sp(s){ const own', '  const S3 = scr81(', rd('s.js'));
{ const a = '<style id="css3801">'; if(s.split(a).length !== 2) throw new Error('css'); s = s.replace(a, () => '<style id="css3803">\n' + rd('c.css') + '</style>\n' + a); }
fs.writeFileSync(f, s);
