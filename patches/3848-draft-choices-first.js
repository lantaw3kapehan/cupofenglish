/* 3848: a draft memo is long, so its choices come before the text (on a laptop they were hidden below it). */
const fs = require('fs'), f = process.argv[2]; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.split(a).join(b); };
one("h += '<div class=\"m\">' + E(x.u) + '</div><div class=\"bd74\">' + E(x.text) + '</div>'; else if(x.kd === 'leave')", "h += '<div class=\"m\">' + E(x.u) + '</div>' + chs(x) + '<div class=\"bd74\">' + E(x.text) + '</div>'; else if(x.kd === 'leave')");
one("</div>'; h += chs(x);\n", "</div>'; if(x.kd !== 'draft') h += chs(x);\n");
one('const COE_V = 3183;', 'const COE_V = 3184;');
fs.writeFileSync(f, s);
