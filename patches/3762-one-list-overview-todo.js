/* 3762 (Misty 23 Dec 13:47–13:52): new Overview and To Do for management, from one list worked out in the database (coe_desk_list, coe-desk).
   The two old screens stay in the app and run only while they are opened by name (All Lists, More Numbers). Teachers: no change (every rule asks D.mgr).
   A renewal reminder without a reply comes back after 7 days (was 3) everywhere. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); const p = s.split(a); s = p.join(typeof b === "function" ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3762', n), 'utf8');
all("VIEW = v; tab1505.set('coe.view', v);", "if(window.nv3762) v = nv3762(v);   /* 3762: Overview and To do open the new screens */\nVIEW = v; tab1505.set('coe.view', v);", 1);
all("document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v===v || !!(sec && b.dataset.v==='more')));\nwindow.scrollTo(0,0);\n}", "document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v===v || !!(sec && b.dataset.v==='more')));\nif(window.on3762) on3762();\nwindow.scrollTo(0,0);\n}", 1);
all("'actions','db','more','active','mtoday','mypay','tsched','leave','chat'];", "'actions','db','more','active','mtoday','mypay','tsched','leave','chat','ovw','desk'];", 1);
all('<div id="v-mtoday" class="hide"></div>', '<div id="v-mtoday" class="hide"></div>\n<div id="v-ovw" class="hide"></div>\n<div id="v-desk" class="hide"></div>', 1);
all("const MGMT_ONLY1997 = /^(mcal|", "const MGMT_ONLY1997 = /^(ovw|desk|mcal|", 1);
all("mypay: 'my-pay', active: 'active-students' };\n  const HV = {}", "mypay: 'my-pay', active: 'active-students', ovw: 'overview', desk: 'todo' };\n  const HV = {}", 1);
all("if(!FROMPOP && isView(v) && coeHV() !== v) history.pushState", "if(!FROMPOP && isView(v) && coeHV() !== v && coeH(coeHV()) !== coeH(v)) history.pushState", 1);
all("const SUB = { team: 'monitor', reports: 'astudents',", "const SUB = { ovw: 'home', desk: 'mtoday', team: 'monitor', reports: 'astudents',", 1);
all("window.dk3544go = function(k){ bar3739();", "window.dk3544go = function(k){ window.__full3762 = 'mtoday'; bar3739();", 1);
all("again = ag >= 3 && x.lv !== 'closed'", "again = ag >= 7 && x.lv !== 'closed'", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3762">\n' + R('desk.css') + '</style>\n<script id="b3762">\n' + R('desk.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3130', 'COE_V = 3131', 1);
fs.writeFileSync(f, s);
