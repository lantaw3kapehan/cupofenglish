/* 3784: windows over the screens, management, in the look of the new screens (style only). */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<style id="css3784">\n' + fs.readFileSync(path.join(__dirname, '3784', 'win.css'), 'utf8') + '</style>\n' + a); fs.writeFileSync(f, s);
