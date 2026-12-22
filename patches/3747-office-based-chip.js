/* 3747 (Misty 22 Dec 13:45, her Today: "the exclamation point here is off"): 1. on a teacher's Today, "#tv2 .chip i" (made for the round colour dots) squeezed the !, ✓ and ◷ of a chip
   into an 8 px box, so the sign hung low and far from its words. 2. "Office-based 13:20" is not a problem: every status except "On time" was drawn red with a !; Office-based is now teal, without a sign. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a); s = s.split(a).join(b); };
all("${ci.status==='On time'?'green':'red'}", "${ci.status==='On time'?'green':ci.status==='Office-based'?'teal':'red'}", +process.env.CI || 3);
all("${D.timeIn.status==='On time'?'green':'red'}", "${D.timeIn.status==='On time'?'green':D.timeIn.status==='Office-based'?'teal':'red'}", 1);
all("#tv2 .chip i{width:8px;height:8px;border-radius:50%;display:inline-block}", "#tv2 .chip i{width:8px;height:8px;border-radius:50%;display:inline-block}\n#tv2 .chip i.i1101{width:auto;height:auto;border-radius:0;margin:0 -2px 0 0;line-height:1;background:none}   /* 3747 */", 1);
all('const COE_V = 3122;', 'const COE_V = 3123;', 1); fs.writeFileSync(f, s);
