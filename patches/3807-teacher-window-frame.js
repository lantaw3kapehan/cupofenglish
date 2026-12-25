/* 3807: one frame for every window a teacher opens (style only), and words in place of dots under a window's title */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); const rd = x => fs.readFileSync(path.join(__dirname, '3807', x), 'utf8');
s = s.replace(a, () => '<style id="css3807">\n' + rd('w.css') + '</style>\n<script id="b3807">\n' + rd('w.js') + '</script>\n' + a);
fs.writeFileSync(f, s);
