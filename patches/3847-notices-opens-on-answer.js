/* 3847 (found 30 Dec 18:56): Notices opened on an empty Waiting while Answer had a line, because the draft memo and the messages arrive a moment later. In the first 10 seconds, until a tab or a line is chosen, it follows to Answer. */
const fs = require('fs'), f = process.argv[2]; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' x ' + a.slice(0, 90)); s = s.split(a).join(b); };
one("if(FN.indexOf(F) < 0) F = IT.Answer.length ? 'Answer' : 'Waiting'; set(q('.ft')", "if(FN.indexOf(F) < 0){ F = IT.Answer.length ? 'Answer' : 'Waiting'; FA = F === 'Waiting' ? Date.now() : 0; } else if(FA && F === 'Waiting' && IT.Answer.length && Date.now() - FA < 1e4){ F = 'Answer'; SEL = ''; FA = 0; } set(q('.ft')");
one("  let MK = G(() => JSON.parse(localStorage.getItem('coe.ntcmk')", "  let FA = 0, MK = G(() => JSON.parse(localStorage.getItem('coe.ntcmk')");
one("  const pick = (id, op) => { SEL = id; MENU = 0;", "  const pick = (id, op) => { SEL = id; MENU = 0; FA = 0;");
one("  const A = { sel: d => pick(d.r), f: d => { F = d.n;", "  const A = { sel: d => pick(d.r), f: d => { FA = 0; F = d.n;");
one('const COE_V = 3182;', 'const COE_V = 3183;');
fs.writeFileSync(f, s);
