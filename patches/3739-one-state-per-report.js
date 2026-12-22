/* 3739 (Misty 22 Dec 10:12 "OVERVIEW and TO DO still dont follow the right communication especially when they're being clicked, it doesnt moved").
   What happened that morning: at 10:11 she tapped Done on "Celine's questions"; that only hid the row for her. The two reports behind it stayed "waiting for
   you" and Celine was told nothing. In From Operations, a report she had acknowledged, started or answered stayed in the same waiting list and count.
   Now one report has one state, everywhere:
   · For your decision (Overview and To do) shows each waiting report itself, with Acknowledge · Resolved · Answer: the same action as in From Operations, and
     Celine sees it. The separate Done / Followed up on that row is gone.
   · the moment she taps, the report leaves "waiting for you" on both screens; acknowledged, in progress and answered ones move to one line,
     "Handled by you, still open". If the save fails it comes back, with the words she typed. A reopened report waits for her again.
   · an item opened from Overview stops under the top bar (it stopped behind it, so its title could not be seen).
   · Answer opens the From Operations card first (on a laptop it is folded away, so Answer led to a hidden card and nothing happened).
   · To do › Do next: when its last item is marked, the card goes (the redraw put the old copy back). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
/* ── From Operations: one state, shown at once ── */
rep("Date.now() - PDat < 20e3) return; PB = 1;\n    call({ op: 'deskday' }).then(function(r){ PB = 0; if(r && r.ok){ PD = r; PDat = Date.now(); ppaint(); } })",
    "Date.now() - PDat < 20e3) return; PB = 1;\n    call({ op: 'deskday' }).then(function(r){ PB = 0; if(r && r.ok){ PD = r; PDat = Date.now(); over3739(); ppaint(); try{ window.fyp3739 && fyp3739(); }catch(e){} } })");
rep("  function phtml(){ if(!PD) return ''; var d = PD.day || {}, who = PD.who || 'Operations', R = PD.reports || [], dec = R.filter(",
`  /* 3739: what she just tapped wins over an answer that was already on its way (15 s) */
  var OV3739 = {}, HOPEN3739 = 0, WAIT3739 = function(x){ return !x.state || x.state === 'waiting' || x.state === 'reopened'; };
  function over3739(){ (PD && PD.reports || []).forEach(function(x){ var o = OV3739[x.id]; if(!o) return; if(Date.now() - o.at > 15000 || (x.stateAt && Date.parse(x.stateAt) > o.at + 2000)){ delete OV3739[x.id]; return; } x.state = o.st; }); }
  window.rep3739 = function(){ return PD ? { all: PD.reports || [], waiting: (PD.reports || []).filter(WAIT3739), closed: function(id){ return !!(OV3739[id] && OV3739[id].st === 'resolved'); } } : null; };
  /* returns the way back, for a save that fails */
  window.set3739 = function(id, st, text){ var x = (PD && PD.reports || []).find(function(y){ return +y.id === +id; }), old = x && x.state, ta = document.getElementById('pa2360-' + id), typed = ta ? ta.value : '', n0 = x ? x.answers.length : 0;
    OV3739[id] = { st: st, at: Date.now() }; if(x){ x.state = st; if(text) x.answers = x.answers.concat([{ at: new Date().toISOString(), text: text, by: 'CupOfEnglish' }]); }
    var show = function(){ try{ var a = document.activeElement; if(a && a.closest && a.closest('#pd2360')) a.blur(); }catch(e){} ppaint(); try{ window.fyp3739 && fyp3739(); window.sidePaint3739 && sidePaint3739(); }catch(e){} }; show();
    return function(){ delete OV3739[id]; var y = (PD && PD.reports || []).find(function(z){ return +z.id === +id; }) || x; if(y){ y.state = old || 'waiting'; y.answers = y.answers.slice(0, n0); } show(); var t2 = document.getElementById('pa2360-' + id); if(t2 && typed) t2.value = typed; }; };
  window.hop3739 = function(d){ HOPEN3739 = d.open ? 1 : 0; };
  window.ans3739 = function(id){ try{ go('home'); }catch(e){} var n = 0; (function w(){ if(window.opsOpen3739) opsOpen3739(); var t = document.getElementById('pa2360-' + id); if(t && t.offsetParent){ t.scrollIntoView({ behavior: 'smooth', block: 'center' }); try{ t.focus({ preventScroll: true }); }catch(e){} return; } if(++n < 60) setTimeout(w, 100); })(); };
  function phtml(){ if(!PD) return ''; var d = PD.day || {}, who = PD.who || 'Operations', R0 = (PD.reports || []).filter(function(x){ return x.state !== 'resolved'; }), R = R0.filter(WAIT3739), HD = R0.filter(function(x){ return !WAIT3739(x); }), dec = R.filter(`);
rep("    R.forEach(function(x){ var last = x.answers[x.answers.length - 1];\n      h += '<div class=\"r2360\">'", "    var one3739 = function(x){ var h = '', last = x.answers[x.answers.length - 1];\n      h += '<div class=\"r2360\">'");
rep("(last ? 'Close' : 'Resolved') + '</button></div></div>'; });\n    /* 2375:",
`(last ? 'Close' : 'Resolved') + '</button></div></div>'; return h; };
    R.forEach(function(x){ h += one3739(x); });
    if(HD.length){ var cn = function(k, w){ var n = HD.filter(function(x){ return x.state === k; }).length; return n ? n + ' ' + w : ''; };
      h += '<details class="r2360 hd3739"' + (HOPEN3739 ? ' open' : '') + ' ontoggle="hop3739(this)"><summary style="cursor:pointer"><b>Handled by you, still open · ' + HD.length + '</b> <span class="small mute">' + [cn('ack', 'acknowledged'), cn('progress', 'in progress'), cn('answered', 'answered')].filter(Boolean).join(', ') + '</span></summary>' + HD.map(one3739).join('') + '</details>'; }
    /* 2375:`);
rep("    call({ op: 'answer', id: id, text: t, decision: dec, close: !!close || !!dec }).then(function(r){ if(!r || !r.ok) return say((r && r.error) || 'Not saved. Try again.');",
    "    var back = set3739(id, close || dec ? 'resolved' : 'answered', t);   /* 3739: it moves the moment she taps */\n    call({ op: 'answer', id: id, text: t, decision: dec, close: !!close || !!dec }).then(function(r){ if(!r || !r.ok){ back(); return say((r && r.error) || 'Not saved. Try again.'); }");
rep("dec === 'declined' ? 'Declined · she sees it now' : 'Sent to her ✓'); pload(true); }).catch(function(){ say('Not saved. Try again.'); }); };",
    "dec === 'declined' ? 'Declined · she sees it now' : 'Sent to her ✓'); pload(true); }).catch(function(){ back(); say('Not saved. Try again.'); }); };");
rep("if(busy[k]) return; busy[k] = 1;   /* a double tap sends once */\n    try{ const r = await",
    "if(busy[k]) return; busy[k] = 1;   /* a double tap sends once */\n    const back = st !== 'reopen' && isPres() && window.set3739 ? set3739(id, st) : null;   /* 3739 */\n    try{ const r = await");
rep("    }catch(e){ try{ toast(String(e.message || e)); }catch(x){} } finally{ setTimeout(() => { delete busy[k]; }, 1500); } };",
    "    }catch(e){ if(back) back(); try{ toast(/fetch|network/i.test(String(e.message || e)) ? 'Not saved. Check your internet and try again.' : String(e.message || e)); }catch(x){} } finally{ setTimeout(() => { delete busy[k]; }, 1500); } };");
/* ── For your decision: the reports themselves ── */
rep("    var ops = (PD && PD.ops) || []; if(ops.length) L.push({ k: 'ops', n: ops.length, t: 'Celine’s questions', s: ops.slice(0, 2).map(function(x){ return (x.urgent ? 'Urgent · ' : '') + x.title; }).join(' · '), go: \"go('home');setTimeout(function(){var p=document.getElementById('pd2360');if(p)p.scrollIntoView({behavior:'smooth',block:'start'});},300)\", b: 'Answer' });",
`    /* 3739: the same reports, in the same state, as From Operations */
    var R3 = window.rep3739 && rep3739(), ops = R3 ? R3.waiting.map(function(x){ return { id: x.id, title: x.where, note: x.what, type: x.type, urgent: x.urgent }; }) : [], known = {}; if(R3) R3.all.forEach(function(x){ known[x.id] = 1; });
    ((PD && PD.ops) || []).forEach(function(x){ if(known[x.id] || (R3 && R3.closed(x.id))) return; ops.push(x); if(Date.now() - ASK3739 > 20000){ ASK3739 = Date.now(); try{ pl2360(1); }catch(e){} } });
    ops.forEach(function(x){ L.push({ k: 'ops', rid: +x.id, n: 1, t: (/^System/.test(x.title || '') ? '' : 'Celine: ') + ({ decision: 'needs your decision', concern: 'concern', fyi: 'for your information' }[x.type] || 'problem in the app') + (x.urgent ? ', urgent' : ''), s: (x.title || '') + (x.note ? ' · ' + x.note : ''), type: x.type }); });`);
rep("  var LASTV = null;\n  function q(){ try{ return hmQueue()", "  var LASTV = null, ASK3739 = 0, T3739 = Date.now();\n  window.fyp3739 = function(){ paint(); };\n  function q(){ try{ return hmQueue()");
rep("L.forEach(function(x){ x.sig = (x.k === 'validity'", "L.forEach(function(x){ if(x.rid) return; x.sig = (x.k === 'validity'");
rep("if(!m || m.st !== 'followed' || L.some(function(x){ return x.k === k; })) return; L.push({ k: k, n: '\\u2192'", "if(!m || k === 'ops' || m.st !== 'followed' || L.some(function(x){ return x.k === k; })) return; L.push({ k: k, n: '\\u2192'");
rep("    var row = function(x, st){ var a = '\\'' + x.k + '\\''; return ",
`    var row = function(x, st){ var a = '\\'' + x.k + '\\'';
      if(x.rid) return '<div class="fyr" data-k="ops" data-rid="' + x.rid + '"><span class="fyn">1</span><span class="fyt"><b>' + E(x.t) + '</b><small>' + E(x.s) + '</small></span><span class="fyb"><button class="btn sm ghost" onclick="rst3656(' + x.rid + ',\\'ack\\')" title="Celine sees that you have read it">Acknowledge</button>'
        + (x.type === 'decision' ? '' : '<button class="btn sm ghost" onclick="pans2360(' + x.rid + ',\\'\\',1)" title="Closes it, and Celine sees Resolved">Resolved</button>') + '<button class="btn sm teal" onclick="ans3739(' + x.rid + ')">Answer</button></span></div>';   /* 3739 */
      return `);
rep("  function ready(){ var Q = q(); return !!PD && !!(Q.Q || Q.W); }",
    "  function ready(){ var Q = q(), r3 = !!(window.rep3739 && rep3739()); if(!r3 && PD && Date.now() - ASK3739 > 20000){ ASK3739 = Date.now(); try{ pl2360(1); }catch(e){} } return !!PD && !!(Q.Q || Q.W) && (r3 || Date.now() - T3739 > 15000); }   /* 3739: the reports' states first, so a handled one never shows for a moment */");
rep("  let S = null;   /* no id on purpose:", "  window.sidePaint3739 = () => paint(true);\n  window.opsOpen3739 = () => { if(on() && !H.classList.contains('ov3564o')){ H.classList.add('ov3564o'); paint(true); } };   /* 3739 */\n  let S = null;   /* no id on purpose:");
/* ── To do: opened item under the top bar · Do next goes with its last item ── */
rep("  window.dk3544go = function(k){ OPEN[k] = 1; keepOpen(); TAB = 'all'; FIND = '';",
    "  var bar3739 = function(){ try{ var hd = document.querySelector('header'), cs = hd && getComputedStyle(hd), h = hd && /sticky|fixed/.test(cs.position) ? hd.offsetHeight : 0; document.documentElement.style.setProperty('--bar3739', (h + 12) + 'px'); }catch(e){} };   /* 3739 */\n  window.dk3544go = function(k){ bar3739(); OPEN[k] = 1; keepOpen(); TAB = 'all'; FIND = '';");
rep("html.dk3544 #v-mtoday > .lead{display:none}", "html.dk3544 #v-mtoday > .lead{display:none}\n#v-mtoday .dk-it,#v-home #pd2360{scroll-margin-top:var(--bar3739,130px)}   /* 3739 */");
rep("if(rb.top < 70 || rb.top + Math.min(rb.height, vh * .6) > vh){ var sc = scroller(); var y = rb.top - 84;", "bar3739(); var tb = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--bar3739'), 10) || 84; if(rb.top < tb - 14 || rb.top + Math.min(rb.height, vh * .6) > vh){ var sc = scroller(); var y = rb.top - tb;");
rep("const rows = [...v.querySelectorAll('[data-focus]')]; if(!rows.length) return;", "const rows = [...v.querySelectorAll('[data-focus]')]; window.gone3739 = rows.length || !v.querySelector('#td-renew, #td-follow') ? '' : 'tdFocus'; if(!rows.length) return;   /* 3739: the lists are there and nothing is left to do now: the old copy is not put back */");
rep("  function putBack(v, L){ L.forEach(function(o){ var e = o.el; if(e.isConnected) return;", "  function putBack(v, L){ L.forEach(function(o){ var e = o.el; if(e.isConnected || (window.gone3739 && e.id === window.gone3739)) return;");
rep("before.forEach(function(o, i){ var el = o.el; if(el.isConnected || !el.id) return;", "before.forEach(function(o, i){ var el = o.el; if(el.isConnected || !el.id || (window.gone3739 && el.id === window.gone3739)) return;");
/* the lanes are put back whole after a redraw, with the old card inside: it is taken out there, and its row says All clear at once */
rep("      REG.forEach(function(r){ var loose = v.querySelector(':scope > #' + CSS.escape(r[0]))", "      if(window.gone3739) [].forEach.call(v.querySelectorAll('#' + window.gone3739), function(e){ e.remove(); });\n      REG.forEach(function(r){ var loose = v.querySelector(':scope > #' + CSS.escape(r[0]))");
rep("if(x.clear && it.__live){ if(!it.__clr0)", "if(x.clear && it.__live && x.k !== window.gone3739){ if(!it.__clr0)");
fs.writeFileSync(f, s);
