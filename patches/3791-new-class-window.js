/* 3791: New Class and Change Class in the new look (patches/3791/form.js, form.css). */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("open: e => win(e), move:", "open: e => win(e).then(() => { if(!e.cancelled && window.tab91) tab91('mo'); }), move:");
all("'This and every later ' + me.wd + ' ' + me.hm + ' · ' + cnt('series')", "'This and Every Later ' + me.wd + ' ' + me.hm + ' (' + cnt('series') + ')'"); all("'All her classes, every day, from ' + dd(S.e.start) + ' · ' + cnt('all')", "'All Classes From ' + dd(S.e.start) + ' (' + cnt('all') + ')'");
all('<span class="mute small">(required · counts for Perfect Attendance)</span>', '<span class="mute small">(required)</span>');
all('const COE_V = 3148;', 'const COE_V = 3149;');
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); const r = x => fs.readFileSync(path.join(__dirname, '3791', x), 'utf8'); s = s.replace(a, () => '<style id="css3791">\n' + r('form.css') + '</style>\n<script id="b3791">\n' + r('form.js') + '</script>\n' + a); }
fs.writeFileSync(f, s);
