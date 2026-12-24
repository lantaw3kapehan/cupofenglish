/* 3794: interviews, trainings and coachings in Schedule (form, timeline, day list, window), the teacher's Today and Schedule, To Do */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* Teachers timeline */
all("OS = window.slots3792 ? slots3792(SC_T) : []; if(!L.length && !OS.length)", "OS = window.slots3792 ? slots3792(SC_T) : [], SE = window.sess3794 ? sess3794.rows(SC_T) : []; if(!L.length && !OS.length && !SE.length)");
all("...L.map(e => min(e.start)), ...OS.map(o => min(o.t)))", "...L.map(e => min(e.start)), ...OS.map(o => min(o.t)), ...SE.map(o => min(o.t)))");
all("...OS.map(o => min(o.t) + 25))", "...OS.map(o => min(o.t) + 25), ...SE.map(o => min(o.t) + o.m))");
all("L.map(e => T(e.teacher)).concat(OS.map(o => T(o.n))))].sort().map(t =>", "L.map(e => T(e.teacher)).concat(OS.map(o => T(o.n)), SE.map(o => T(o.n))))].sort().map(t =>");
all("+ OS.filter(o => T(o.n) === t).map(o => '<button type=\"button\" class=\"op92\"", "+ SE.filter(o => T(o.n) === t).map(o => sess3794.bar(o, pc(min(o.t)), (o.m / W * 100).toFixed(3))).join('') + OS.filter(o => T(o.n) === t).map(o => '<button type=\"button\" class=\"op92\"");
/* Day */
all("const OD = SC_T && F === 'All' && window.slots3792 ? slots3792(SC_T) : [],", "const OD = SC_T && F === 'All' && window.slots3792 ? slots3792(SC_T) : [], SD = F === 'All' && window.sess3794 ? sess3794.day(SC_T).filter(x => SC_OFF || foldOpen || +new Date(x.start) + x.mins * 6e4 > Date.now() - 36e5) : [],");
all(".concat(OD.map(o => HM(o.t).slice(0, 2))))].sort();", ".concat(OD.map(o => HM(o.t).slice(0, 2)), SD.map(o => HM(o.start).slice(0, 2))))].sort();");
all(".map(o => [o.t, slotLine3792(o)])).sort(", ".map(o => [o.t, slotLine3792(o)]), SD.filter(o => HM(o.start).slice(0, 2) === h).map(o => [+new Date(o.start), sess3794.line(o)])).sort(");
/* the teacher filter also knows a teacher who has only an interview or a training that day */
all("names = [...new Set(all.map(e => e.teacher).concat(day() && window.slots3792", "names = [...new Set(all.map(e => e.teacher).concat(day() && window.sess3794 ? sess3794.rows('').map(o => o.n).filter(n => !all.some(e => T(e.teacher) === T(n))) : [], day() && window.slots3792");
/* an open slot is not open when there is an interview or a training */
all("+new Date(e.start) < a + 15e5 && +new Date(e.end) > a)) L.push(", "+new Date(e.start) < a + 15e5 && +new Date(e.end) > a) && !(window.sess3794 && sess3794.busy(t.name, a, a + 15e5))) L.push(");
all("Math.floor(Date.now() / 6e4)].join(); if(TM.k !== k)", "Math.floor(Date.now() / 6e4), window.sess3794 ? sess3794.ver() : 0].join(); if(TM.k !== k)");
all("COE_V = 3150", "COE_V = 3151");
{ const a = '<i id="end3761" hidden></i>', n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' ends'); s = s.replace(a, () => '<style id="css3794">\n' + fs.readFileSync(path.join(__dirname, '3794', 'x.css'), 'utf8') + '</style>\n<script id="b3794">\n' + fs.readFileSync(path.join(__dirname, '3794', 'x.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
