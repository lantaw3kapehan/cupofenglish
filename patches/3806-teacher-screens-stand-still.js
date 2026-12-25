/* 3806 (Misty 25 Dec 14:01 "the screens still adjust at first especially when moving screen to screen … fixed for once"). Measured frame by frame, with a visible
   scroll bar and a slow laptop. What moved, and the cause cured at its source:
   1 Today alone had its own page width (class "tw"), so on a wide window the page and the header jumped up to 120 px sideways: every teacher screen now has that one width.
   2 The "More" part of the left menu opened and closed by itself 0.15 to 0.6 s after a screen changed: it now opens in the same moment, and closes only when the teacher closes it.
   3 The left menu grew 10 px wider or narrower with its scroll bar: its place is always kept.
   4 The first visit to a screen was an empty page until its parts were in place (2833): its title stands there from the first moment.
   5 Titles of the older screens started 20 px lower: same place as the new ones.
   6 The first Schedule of a day was empty while it loaded: it is fetched quietly after the app opens. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all("document.body.classList.toggle('tw', !!(D && !D.mgr && v === 'today' && innerWidth >= 1100)); return r; };", "tw3806(); return r; };\nfunction tw3806(){ document.body.classList.toggle('tw', !!(typeof D !== 'undefined' && D && !D.mgr && innerWidth >= 1100)); } addEventListener('resize', tw3806);");
all("  function paint(){ try{ var b = document.body; if(!b || !b.classList.contains('role-t')) return; var n = document.getElementById('navIn'); if(!n) return;\n    var m = document.getElementById('nm3611');", "  function paint(){ try{ var b = document.body; if(!b || !b.classList.contains('role-t')) return; var n = document.getElementById('navIn'); if(!n) return; if(inF()) stay = 1;\n    var m = document.getElementById('nm3611');");
all("(function(){ var F = ['growth', 'qa', 'train', 'guides', 'contract', 'act'], open = 0;", "(function(){ var F = ['growth', 'qa', 'train', 'guides', 'contract', 'act'], open = 0, stay = 0;   /* 3806: stay · opened by a screen inside it, it stays open until the teacher closes it */");
all("m.onclick = function(){ open = open ? 0 : 1; try{", "m.onclick = function(){ open = open || stay ? 0 : 1; stay = 0; try{");
all("var on = open || inF(); b.classList.toggle('nm3611o', !!on);", "var on = open || stay; b.classList.toggle('nm3611o', !!on);");
all("var gw = function(){ var r = g0.apply(this, arguments); setTimeout(paint, 0); return r; };", "var gw = function(){ var r = g0.apply(this, arguments); paint(); return r; };");
all("  function hold(el){ if(!el || seen[el.id]) return; seen[el.id] = 1; el.classList.add('h2833');", "  function hold(el){ if(!el || seen[el.id]) return; seen[el.id] = 1; try{ var nt = !(D && D.mgr) && NAV_T.find(function(x){ return 'v-' + x[0] === el.id; }); if(nt) el.setAttribute('data-t06', nt[1]); }catch(e){} el.classList.add('h2833');");
all("COE_V = 3157", "COE_V = 3158");
{ const a = '<i id="end3761" hidden></i>'; if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => `<style id="css3806">
@media(min-width:900px){body.role-t nav{scrollbar-gutter:stable}}
body.role-t main.wrap{position:relative}body.role-t [id^="v-"].h2833[data-t06]::before{content:attr(data-t06);visibility:visible;position:absolute;left:var(--x06,32px);top:8px;font:400 30px/1.2 "Fredoka One",Fredoka,sans-serif;color:#2B2450}
body.role-t #v-act>.al-page:first-child,body.role-t #v-contract>.ct:first-child{padding-top:8px!important}body.role-t #v-more>.lead:not(#q1):not(#q2){margin-top:0!important;padding-top:8px!important}body.role-t #v-more .lead h1{margin-top:0!important}
.s80 h1 small[data-rk]{min-height:1.5em}
@media(max-width:640px){body.role-t [id^="v-"].h2833[data-t06]::before{font-size:24px;left:16px}}
</style>
<script id="b3806">
(function(){ /* the first Schedule of the day is on this device before it is opened */
  setTimeout(function(){ try{ if(typeof D === 'undefined' || !D || D.mgr || !TOKEN || VIEW === 'tsched' || (typeof TS !== 'undefined' && TS)) return; var from = ymdLocal(new Date()), k = 'coe.ts.week.' + from; if(store('get', k)) return; api('tSchedule', TOKEN, from, 7).then(function(r){ if(r && r.events && !store('get', k)) store('set', k, JSON.stringify(r)); }).catch(function(){}); }catch(e){} }, 7000);
  try{ tw3806(); }catch(e){}
})();
</script>
` + a); }
fs.writeFileSync(f, s);
