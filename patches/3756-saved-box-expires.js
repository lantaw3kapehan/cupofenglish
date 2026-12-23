/* 3756 (Misty 23 Dec 10:05, Ara's Today: "the christmas is still showing … ensure that they are in one engine, so when we change one, it's for all"):
   the Christmas box was switched off for everyone on 14 Dec (3608), but a device keeps copies of the last boxes on a screen to open it fast (2363, 2366,
   2368 teachers, 2207 and 3455). A copy was put back, any other code that changed a word in it made it count as the real box, and it was saved again,
   on every opening, on that device only.
   One rule for all of them (copy3756): a new app version starts without old copies, and a copy is shown only if its own code drew the box in the last
   24 hours (a copy keeps the date of the box it came from). So a box taken off in an update is off on every device, for every account. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
/* the one rule, before every copy system */
all("(function(){\n  var RX = /^coe\\.(box3455", `/* 3756 · one rule for every saved screen copy (2207, 2363, 2366, 2368, 3455) */
(function(){
  var V = 0; try{ V = COE_V; }catch(e){}
  window.copy3756 = { v: V, day: function(el){ return (el && el.__d3756) || Date.now(); }, ok: function(x){ return !!x && x.v === V && x.d > Date.now() - 864e5; } };
  try{ if(localStorage.getItem('coe.copyV') !== String(V)){ Object.keys(localStorage).forEach(function(k){ if(/^coe\\.(box3455\\.|slot\\.|st2368\\.|homeLate$)/.test(k)) localStorage.removeItem(k); }); localStorage.setItem('coe.copyV', String(V)); } }catch(e){}
})();
(function(){
  var RX = /^coe\\.(box3455`, 1);
all("(box3455\\.|slot\\.|ec3447$", "(box3455\\.|slot\\.|st2368\\.|homeLate$|ec3447$", 1);
all("const KEYS = ['fd1806', 'x21c'], SK = 'coe.homeLate';", "const KEYS = ['fd1806'], SK = 'coe.homeLate';", 1);
/* 3455 */
all("out.push({ id: e.id, p: p === v ? '' : p.id, a: A, b: B, h:", "out.push({ id: e.id, v: copy3756.v, d: copy3756.day(e), p: p === v ? '' : p.id, a: A, b: B, h:", 1);
all("    L.slice().forEach(function(x){ if(document.getElementById(x.id)) return;", "    if(!L.every(copy3756.ok)){ L = MEM[memKey(vid)] = L.filter(copy3756.ok); try{ localStorage.setItem(memKey(vid), JSON.stringify(L)); }catch(e){} }\n    L.slice().forEach(function(x){ if(document.getElementById(x.id)) return;", 1);
all("el.setAttribute('data-c3455', '1'); el.inert = true; el.__h3455 = 1;", "el.setAttribute('data-c3455', '1'); el.inert = true; el.__h3455 = 1; el.__d3756 = x.d;", 1);
/* 2368 */
all("out.push({ k: k, a: prev === '^' ? '^' + i : prev, h: h });", "out.push({ k: k, a: prev === '^' ? '^' + i : prev, h: h, v: copy3756.v, d: copy3756.day(c) });", 1);
all("var L = JSON.parse(localStorage.getItem(SK(v.id)) || '[]'); if(!L.length) return;", "var L = JSON.parse(localStorage.getItem(SK(v.id)) || '[]').filter(copy3756.ok); if(!L.length) return;", 1);
all("n.setAttribute('data-c2368', Date.now());", "n.setAttribute('data-c2368', Date.now()); n.__d3756 = x.d;", 1);
fs.writeFileSync(f, s);
