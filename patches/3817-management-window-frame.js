/* 3817: one frame for every window management opens (style, and a tidy pass that changes no word, field or save) */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); const rd = x => fs.readFileSync(path.join(__dirname, '3817', x), 'utf8');
s = s.replace(a, () => '<style id="css3817">\n' + rd('w.css') + '</style>\n<script id="b3817">\n' + rd('w.js') + '</script>\n' + a);
const v = s.split('COE_V = 3165').length - 1; if(v !== 1) throw new Error(v + ' versions'); s = s.replace('COE_V = 3165', 'COE_V = 3166');
fs.writeFileSync(f, s);
