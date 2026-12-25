/* 3814 (Misty 25 Dec 23:31, Speaking Activities, Class Games, Story Time and Guides like the new screens): the pages themselves are talk/, games/, stories/, guides/ with ui/pick.css; here only the frame around Speaking Activities for teachers: no box in a box, same title place as the other screens. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
all('<i id="end3761" hidden></i>', '<style id="css3814">/* 3814: Speaking Activities stands in the teacher\'s page without a box */\nbody:not(.is-mgr) #app #v-talk iframe{border:0!important;border-radius:0!important;background:transparent!important;margin-top:8px}</style>\n<i id="end3761" hidden></i>');
all('COE_V = 3161', 'COE_V = 3162');
fs.writeFileSync(f, s);
