/* 3783 (Misty 24 Dec 11:54, 3): the detailed records of Teachers open one at a time, alone, in the new look; no old page. Same data and buttons. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
all("pa: ['payroll', ['#pa1946m'], 'Perfect Attendance'] };", `pa: ['payroll', ['#pa1946m'], 'Perfect Attendance'],
    tmap: ['teachers', ['.tm41', '.mp43'], 'Team Map'], tacc: ['teachers', ['#as40'], 'Team and Access'], trec: ['teachers', ['#ttBody'], 'Teacher Record'], tareas: ['perf', ['.dm52', '.pf-head', '.pf-row', '#p1120adm'], 'All Areas'], tlad: ['perf', ['#v-perf>.sec'], 'Rank Ladder'],
    ttrn: ['train', ['.tq-l', '.tx-card'], 'Training Records'], tlv: ['leave', ['.lv3124', '.lv3-bars', '.ty55', '#v-leave>h2:has(+.lv3-bars)'], 'Leave Records'], tcas: ['actions', ['.cs524', '.wh524'], 'Six Months'] };`, 1);
all("O.v === 'payroll' ? 'Finance' : 'To Do')", "O.v === 'payroll' ? 'Finance' : O.v === 'home' || O.v === 'mtoday' ? 'To Do' : 'Teachers')", 1);
all("else if(O.v === 'payroll') full3762('payroll'); else {", "else if(O.v !== 'home') full3762(O.v); else {", 1);
all("['Team Map and Full Records', 'old', 'teachers']", "['Team Map', 'one', 'tmap'], ['Team and Access', 'one', 'tacc']", 1);
all("['All Areas and Rank Ladder', 'old', 'perf']", "['All Areas', 'one', 'tareas'], ['Rank Ladder', 'one', 'tlad']", 1);
all("['All Training Records', 'old', 'train']", "['Training Records', 'one', 'ttrn']", 1);
all("['Leave Records by Type', 'old', 'leave']", "['Leave Records', 'one', 'tlv']", 1);
all("['Six Months and Charts', 'old', 'actions']", "['Six Months', 'one', 'tcas']", 1);
all("old: d => full3762(d.n),", "one: d => { one3775(d.n); },", 1);
all("window.full3762 && D && D.mgr ? full3762('teachers') : go('teachers');", "window.one3775 && D && D.mgr ? one3775('trec') : go('teachers');", 1);
all('<i id="end3761" hidden></i>', `<style id="css3783">
#app:not(#z1):not(#z2):not(#z3) :is(#v-teachers,#v-perf,#v-train,#v-leave,#v-actions,#v-payroll).one75{padding-top:0!important}
#app:not(#z1):not(#z2):not(#z3) :is(#v-teachers,#v-perf,#v-train,#v-leave,#v-actions).one75>:not(.p75):not(.t75):not(.hd75){display:none!important}
#app:not(#z1):not(#z2) :is(#v-teachers,#v-perf,#v-train,#v-leave,#v-actions).one75 .t75{border:0!important;background:none!important;padding:0!important;box-shadow:none!important;margin:0 0 26px!important}
#app:not(#z1):not(#z2) #v-perf.one75 :is(.pf-row,.pf-head).t75{margin:0!important;border-top:1px solid #E8E6EF!important;border-radius:0!important;padding:14px 8px!important}
#app:not(#z1):not(#z2) :is(#v-teachers,#v-perf,#v-train,#v-leave,#v-actions).one75 .t75 .card{border:1px solid #E8E6EF!important;border-radius:14px!important;box-shadow:none!important;background:#fff!important}
</style>
<i id="end3761" hidden></i>`, 1);
fs.writeFileSync(f, s);
