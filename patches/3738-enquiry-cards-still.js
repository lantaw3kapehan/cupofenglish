/* 3738 (Misty 22 Dec 10:03 "The words in the box still fades in and fades out", Trials › Enquiries message boxes): when anyone saves something, the open
   screen is drawn again (at most once a minute). Enquiries was drawn from nothing each time: its 12 buttons came out solid green with white words, were
   changed to white 120 ms later and faded for 120 ms, so the words vanished and came back. Now: the buttons are made in their final look, titles and button
   looks are finished in the same moment as the drawing, no button on this screen fades, and Enquiries goes through the one screen engine (3455), which
   keeps what is on screen when nothing changed. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
rep("<button class=\"btn teal sm\" style=\"flex:none\" onclick=\"' + fn + '\">' + btn + '</button></div>';\nel.innerHTML = '<div class=\"lead\"><h1>Enquiries</h1>",
    "<button class=\"btn teal sm x1101-sec\" style=\"flex:none\" onclick=\"' + fn + '\">' + btn + '</button></div>';\nel.innerHTML = '<div class=\"lead\"><h1>Enquiries</h1>");
rep("  var on = 0; function q(){ if(on) return; on = 1; requestAnimationFrame(function(){ on = 0; try{ if(document.body.classList.contains('is-mgr')) fix(document.getElementById('v-enquiry'));",
    "  /* 3738: labels and button looks are finished in the same moment as the drawing, so nothing changes after it is on screen */\n" +
    "  var r3738 = window.renderEnq; if(typeof r3738 === 'function') window.renderEnq = function(){ var r = r3738.apply(this, arguments); try{ if(document.body.classList.contains('is-mgr')) { fix(document.getElementById('v-enquiry')); if(window.enq2234) enq2234(document.getElementById('v-enquiry')); } if(typeof VIEW !== 'undefined' && VIEW === 'enquiry' && window.__p1102){ if(window.strip3738) strip3738('enquiry'); __p1102(); } }catch(e){} return r; };\n" +
    "  var on = 0; function q(){ if(on) return; on = 1; requestAnimationFrame(function(){ on = 0; try{ if(document.body.classList.contains('is-mgr')) fix(document.getElementById('v-enquiry'));");
rep("/* trial list: no letter circles (as the Students list), white rows with hairlines */",
    "body.is-mgr #app #v-enquiry .btn:not(#q1):not(#q2){transition:none!important}   /* 3738: the words never fade */\n/* trial list: no letter circles (as the Students list), white rows with hairlines */");
rep("renderActive: 'v-active', renderMyPay: 'v-mypay' };", "renderActive: 'v-active', renderMyPay: 'v-mypay', renderEnq: 'v-enquiry' };   /* 3738: Enquiries too */");
rep("  function run(){ try{ var r = document.getElementById('v-reports'); if(r && r.offsetParent) reports(r); var q = document.getElementById('v-enquiry');", "  window.enq2234 = enquiries;   /* 3738 */\n  function run(){ try{ var r = document.getElementById('v-reports'); if(r && r.offsetParent) reports(r); var q = document.getElementById('v-enquiry');");
rep("  function strip(v){ const el = $('v-' + v); if(!el || !isM()) return; const h = tabs(v);", "  window.strip3738 = strip;   /* 3738: the Trials | Enquiries tabs are drawn together with the screen */\n  function strip(v){ const el = $('v-' + v); if(!el || !isM()) return; const h = tabs(v);");
rep("const COE_V = 3118;", "const COE_V = 3119;");
fs.writeFileSync(f, s);
