/* 3731 (Misty 21 Dec 10:24): Today's next-class card · Details opens with one click and stays open; its buttons never move */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
rep("return !k || k.parentNode === tr.firstElementChild; });   /* 3538:", "return !k || k.parentNode === tr.firstElementChild; }) && fxOk3731(box, focus, C);   /* 3538:");
rep("  function build(){ try{\n    if(typeof D === 'undefined' || !D || D.mgr){ document.body.classList.remove('tv2')",
"  /* 3731 (Misty 21 Dec 10:24 \"DETAILS you need to click twice\"): the next-class card's open Details was emptied when the app redrew the class card, and was only refilled up to a minute later (3538 guarded the table rows, not this card) */\n"
+ "  function fxOk3731(box, focus, C){ if(!FOCUS_OPEN || !focus) return true; const k = C.get(focus.id), fx = box.querySelector('.fc [data-fx]'); return !k || !!(fx && k.parentNode === fx); }\n"
+ "  function build(){ try{\n    if(typeof D === 'undefined' || !D || D.mgr){ document.body.classList.remove('tv2')");
rep("(card ? '<button type=\"button\" class=\"b2 lk\" data-a=\"more\">' + (FOCUS_OPEN ? 'Hide details' : 'Details') + '</button>' : '')",
    "(card || HX3538[focus.id] ? '<button type=\"button\" class=\"b2 lk\" data-a=\"more\" aria-expanded=\"' + !!FOCUS_OPEN + '\">Details</button>' : '')");
rep("(FOCUS_OPEN && card ? '<div class=\"fx\" data-fx=\"1\"></div>' : '')",
    "(FOCUS_OPEN && (card || HX3538[focus.id]) ? '<div class=\"fx\" data-fx=\"1\">' + (card ? '' : '<div class=\"hx3538\" style=\"height:' + HX3538[focus.id] + 'px\"></div>') + '</div>' : '')");
rep("if(card && fx){ home(card); fx.appendChild(card); } }",
    "if(card && fx){ home(card); const ph = fx.querySelector('.hx3538'); if(ph) ph.remove(); fx.appendChild(card); [].forEach.call(fx.querySelectorAll(':scope > .cls'), x => { if(x !== card) x.remove(); }); const hh = card.offsetHeight; if(hh) HX3538[focus.id] = hh; } }");
rep("[...bx.querySelectorAll('tr.ex > td')].some(", "[...bx.querySelectorAll('tr.ex > td, .fc > .fx')].some(");
/* the full book name from the first frame ("IELTSSpeaking" became "IELTS Speaking" a moment later, which pushed the buttons down a line on a phone) */
rep("return { col, book, unitTxt: ut, unitShort: us, last, st: steps(card), trial: c.type === 'Trial' }; }", "const bt = window.bookText3050 || (x => x); return { col, book: bt(book), unitTxt: ut, unitShort: us, last: bt(last), st: steps(card), trial: c.type === 'Trial' }; }   /* 3731: full book names as the card is drawn */");
/* the redraw leaves alone what did not change and what other parts of the app added (note from Celine, "due" chips, note icon, button colours); before, each minute took them off and they came back a moment later */
rep("if(box.__h3388 && box.firstChild) morph3388(box, h); else box.innerHTML = h; box.__h3388 = 1;",
    "if(box.__h3388 && box.firstChild) morph3388(box, h, box.__p3731); else box.innerHTML = h; box.__h3388 = 1; box.__p3731 = h;");
const a = s.indexOf("  function morph3388(el, html){"), z = s.indexOf("  /* 2790 (Misty 13:46): students whose classes", a); if(a < 0 || z < 0) throw new Error('morph3388');
s = s.slice(0, a) + `  function morph3388(el, html, was){ const t = document.createElement('div'), w = document.createElement('div'); t.innerHTML = html; w.innerHTML = was || ''; sync(el, t, was ? w : null);
    function own(x){ return !(x.nodeType === 1 && x.matches('.nt3659,.tn3562,.sc3622,.tni3562')); }   /* 3731: added by other parts of the app, which keep them up to date themselves */
    function same(a, b){ if(a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) return false; if(a.nodeType !== 1) return true; return a.getAttribute('data-id') === b.getAttribute('data-id') && a.getAttribute('data-ex') === b.getAttribute('data-ex') && a.getAttribute('data-a') === b.getAttribute('data-a'); }
    function attrs(a, b, p){ for(const x of [...(p || a).attributes]) if(!b.hasAttribute(x.name) && x.name !== 'open') a.removeAttribute(x.name);
      for(const x of [...b.attributes]) if(a.getAttribute(x.name) !== x.value && !(p && x.name !== 'open' && p.getAttribute(x.name) === x.value)) a.setAttribute(x.name, x.value); }
    function sync(a, b, p){ const A = [...a.childNodes].filter(own), B = [...b.childNodes], P = p ? [...p.childNodes] : null, ok = P && P.length === A.length;
      for(let i = 0; i < B.length; i++){ const o = A[i], n = B[i], q = ok && P[i] && same(P[i], n) ? P[i] : null;
        if(!o){ a.appendChild(n.cloneNode(true)); continue; }
        if(!same(o, n)){ a.replaceChild(n.cloneNode(true), o); continue; }
        if(o.nodeType === 3 || o.nodeType === 8){ if(o.nodeValue !== n.nodeValue && !(q && q.nodeValue === n.nodeValue)) o.nodeValue = n.nodeValue; continue; }
        attrs(o, n, q); sync(o, n, q); }
      for(let i = A.length - 1; i >= B.length; i--) if(A[i].parentNode === a) a.removeChild(A[i]); } }
` + s.slice(z);
/* a press that lands while the screen is redrawn still counts as one click */
rep("  document.addEventListener('click', e => { const box = e.target.closest && e.target.closest('#tv2'); if(!box) return;\n    const a = e.target.closest('[data-a]'), s = e.target.closest('[data-s]');",
"  let DN3731 = null; document.addEventListener('pointerdown', e => { const a = e.target.closest && e.target.closest('#tv2 [data-a]'); DN3731 = a ? { a, k: key3731(a) } : null; }, true);\n"
+ "  function key3731(a){ const o = a.closest('.fc, tr[data-id]'); return a.dataset.a + '|' + (o ? o.dataset.id : ''); }\n"
+ "  document.addEventListener('pointerup', e => { const d = DN3731; DN3731 = null; if(!d || d.a.isConnected) return; const u = document.elementFromPoint(e.clientX, e.clientY), b = u && u.closest('#tv2 [data-a]'); if(b && key3731(b) === d.k) b.click(); }, true);   /* 3731: the button was redrawn between press and release, so the browser sends no click */\n"
+ "  document.addEventListener('click', e => { const box = e.target.closest && e.target.closest('#tv2'); if(!box) return;\n    const a = e.target.closest('[data-a]'), s = e.target.closest('[data-s]');");
rep("body.tv2 #v-today > #talk2425{display:none!important}\n", `body.tv2 #v-today > #talk2425{display:none!important}
/* 3731 · the next-class buttons keep their place: "Details" keeps its word and width (an arrow turns), and the buttons sit on the name's line, so a note or a longer line below never pushes them */
#tv2 .fc .top{align-items:flex-start}#tv2 .fc .acts{min-height:52px}
#tv2 .fc .b2.lk::after{content:"";position:static!important;flex:none;width:7px;height:7px;margin:-4px 2px 0 9px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}
#tv2 .fc .b2.lk[aria-expanded="true"]::after{transform:rotate(-135deg);margin-top:4px}
#tv2 td.a .b2.s{min-width:66px}#tv2 .fc .tp.big small{font-size:12px}
`);
fs.writeFileSync(f, s);
