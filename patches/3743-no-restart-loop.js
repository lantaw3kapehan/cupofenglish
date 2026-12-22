/* 3743 (Misty 22 Dec 12:36 "on teacher's access, the loading is continues"): Pam's screen restarted every 2.6 s from 12:35:46 to 12:37:25 (saved copy 3092). A browser used for both
   management and a teacher keeps two saved copies, but one shared note "a newer version is saved" (coe.newV, written by management only). The teacher copy read it, restarted to
   use it, opened its own old copy again, and so on. Teachers already do not restart by themselves (3041), but the first three timers were set before that rule loads.
   app: a teacher's screen ignores that note, and the timers follow the current rule. index.html (reaches old saved copies too): the note is removed for a teacher before the copy
   opens, and 4 openings within 20 seconds stop the loop: the newest version is downloaded instead. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
rep("function newerSaved(){ try{ const nv = ", "function newerSaved(){ try{ if(isTeachDev3725()) return false; }catch(e){}   /* 3743 */\n  try{ const nv = ");
rep("setTimeout(applyUpdate, 2500); setTimeout(applyUpdate, 8000); setTimeout(applyUpdate, 20000);", "[2500, 8000, 20000].forEach(ms => setTimeout(() => applyUpdate(), ms));   /* 3743: the rule in force when it runs, not when it was set */");
fs.writeFileSync(f, s);
const I = require('path').join(__dirname, '..', 'index.html'); let h = fs.readFileSync(I, 'utf8');
if(!h.includes('3743')){ const a = "    if (!have) return boot(null);\n"; if(h.split(a).length !== 2) throw new Error('index'); h = h.replace(a, () => a + `    /* 3743 (22 Dec, Pam's screen kept loading): the note "newer version saved" belongs to management's copy; a teacher's older copy restarted on it for ever. */
    var loop = false; try {
      var d3 = JSON.parse(localStorage.getItem('coe.data') || 'null'); if (d3 && d3.me && !d3.mgr) localStorage.removeItem('coe.newV');
      var now3 = Date.now(), op = (JSON.parse(sessionStorage.getItem('coe.opens') || '[]') || []).filter(function (t) { return now3 - t < 20000; }); op.push(now3);
      loop = op.length >= 4; sessionStorage.setItem('coe.opens', JSON.stringify(loop ? [] : op)); if (loop) localStorage.removeItem('coe.newV');
    } catch (e) {}
    if (loop) return boot(have, 8000);
`); fs.writeFileSync(I, h); }
