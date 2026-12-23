/* 3755 (Celine 22 Dec 21:50, Candy & Kerry "Not safe to share"; Misty 23 Dec 09:48 "fix the root cause", "also with others"):
   the shared Lesson Summary added only the package owner's carried / transferred lessons, while Lessons remaining counts those of every row
   (Una & Levin 0.5, Peter & Erica 2.5, Lindy & Mia 4). And the Ops Desk list read each child's own summary, never the shared one, so nobody was warned.
   1. the shared total counts the carried and transferred lessons of every child and teacher on the package, as Lessons remaining does;
   2. the Ops Desk list reads the shared summary for a shared package, also when only the sibling still has classes. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
all("enrolled = +o[C.enrolled] || 0, carry = +o[C.carry] || 0, trf = C.transfer != null ? +o[C.transfer] || 0 : 0, inc =", "enrolled = +o[C.enrolled] || 0, carry = shSum3755(G, C, 'carry'), trf = shSum3755(G, C, 'transfer'), /* 3755: every row's, as Lessons remaining */ inc =", 1);
all("const tot = (+o[C.enrolled] || 0) + (+o[C.carry] || 0) + (C.transfer != null ? +o[C.transfer] || 0 : 0) + (C.incentive", "const tot = (+o[C.enrolled] || 0) + shSum3755(G, C, 'carry') + shSum3755(G, C, 'transfer') + (C.incentive", 1);
all("function shLeft(G, C){", "function shSum3755(G, C, k){ return C[k] == null ? 0 : Math.round([...new Set([G.owner].concat(G.members))].reduce((a, x) => a + (+x[C[k]] || 0), 0) * 10) / 10; }\nfunction shLeft(G, C){", 1);
all("try{ h = lsHtml(code) || ''; }catch(x){ return null; } if(!h) return null;", "try{ h = (typeof shHtml === 'function' && shHtml(code)) || lsHtml(code) || ''; }catch(x){ return null; } if(!h) return null;   /* 3755: what Copy Picture sends */", 1);
all("if(!r[C.active] || r[C.enrolled] === '' || seen[code]) return; seen[code] = 1;\n        const p = one(code);", "if(r[C.enrolled] === '' || seen[code] || !(r[C.active] || (+r[C.available] > 0 && AT.rows.some(x => x[C.active] && String(x[C.shared] || '').toUpperCase().indexOf(code) > -1)))) return; seen[code] = 1;   /* 3755: Peter's own row is off, Erica still uses the package */\n        const p = one(code);", 1);
all("    left_below_zero: x => [", "    hidden_left: x => [ ['Open student', 'go:stu'], ['Checked', 'note:other'] ],\n    left_below_zero: x => [", 1);
all('const COE_V = 3127;', 'const COE_V = 3128;', 1); fs.writeFileSync(f, s);
