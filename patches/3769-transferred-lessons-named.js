/* 3769 (found 23 Dec while checking all 221 summaries): Cheery (ST-2025-040) has 22.5 lessons transferred in (Packages › transfer, from the old sheet). The summary for the
   parent counted them in the total (60) and never named them ("33 + 4.5 carried"), and the check said "safe to share". The picture names them now, and the check also
   adds up the parts: bought + carried + free + transferred… must be the package total. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const i = s.indexOf('function lsHtml(code){'), z = s.indexOf('\n\n', i); let h = s.slice(i, z); if(i < 0 || z < 0) throw new Error('lsHtml');
const one = (a, b) => { const n = h.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 120)); h = h.split(a).join(b); };
one("const MZ = ['一','二'", "const tf69 = (v => v && Math.abs(enrolled + carry + inc + gf - total) >= 0.05 ? v : 0)(C.transfer != null ? n1(+o[C.transfer] || 0) : 0);   /* 3769: lessons moved in or out */\nconst MZ = ['一','二'");
one("carried over · 结转</div>` : ''}", "carried over · 结转</div>` : ''}${tf69 ? `<div style=\"font-size:12px;font-weight:400\">${tf69 > 0 ? '+ ' + tf69 + ' transferred in · 转入' : '− ' + (-tf69) + ' transferred out · 转出'}</div>` : ''}");
one("${carry || inc || rt || gf ? ' (' + enrolled + (carry ? ' + ' + carry + ' carried' : '')", "${carry || inc || rt || gf || tf69 ? ' (' + enrolled + (carry ? ' + ' + carry + ' carried' : '') + (tf69 > 0 ? ' + ' + tf69 + ' transferred in' : tf69 < 0 ? ' − ' + (-tf69) + ' transferred out' : '')");
s = s.slice(0, i) + h + s.slice(z);
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("    if(months) add(eq(sum, isNaN(total) ? X : total)", "    { const pm = txt.match(/Current package total \\(([^)]*)\\)/); if(pm){ const ps = r1((pm[1].replace(/\\s+/g, '').match(/[+−-]?[\\d.]+/g) || []).reduce((a, x) => a + parseFloat(x.replace('−', '-')), 0)); if(!eq(ps, Y)) add(false, 'The parts add up to ' + ps + ' (' + pm[1] + '), but the package total is ' + r1(Y)); } }   /* 3769 */\n    if(months) add(eq(sum, isNaN(total) ? X : total)", 1);
fs.writeFileSync(f, s);
