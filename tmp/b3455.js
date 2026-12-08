
/* 3455 · one screen engine (Misty 8 Dec 14:13: "the screen still auto adjusts and keeps showing twice … can it also use one-engine so this
   do not happen repeatedly"). Measured on Misty's Overview at 1440 px: opening it redrew the whole screen 24 times in 21 s, because every
   piece of data that arrived (renewals, trial follow-ups, fixes, messages, contracts …) called renderHome on its own, and a timer called
   it again every 4 s. 3391 put boxes back after each redraw; it did not stop the redraws. Now every screen draw goes through one gate:
   · a screen that is not drawn yet, or that you just tapped/typed on or saved, draws at once (actions stay instant);
   · otherwise calls that come close together are joined into one draw (at most one per 1.2 s, the latest one wins);
   · after a draw, if the screen shows exactly the same thing as before (same words, same bars and pictures), the boxes already on screen
     stay as they were, with their folded rows and scroll, so nothing moves;
   · a screen in a hidden tab or a hidden pane waits and draws once when it is shown again. */
(function(){ if(window.__b3455) return; window.__b3455 = 1;
  var MAP = { renderHome: 'v-home', renderMToday: 'v-mtoday', renderAStudents: 'v-astudents', renderSchedule: 'v-schedule', renderMsgs: 'v-msgs',
    renderTeachers: 'v-teachers', renderPayroll: 'v-payroll', renderMoney: 'v-money', renderPerf: 'v-perf', renderActions: 'v-actions', renderMore: 'v-more',
    renderToday: 'v-today', renderStudents: 'v-students', renderPay: 'v-pay', renderReports: 'v-reports', renderLeave: 'v-leave', renderDb: 'v-db',
    renderActive: 'v-active', renderMyPay: 'v-mypay' };
  var GAP = 1200, INPUT = 0, IN = 0, ST = {}, STAT = window.__s3455 = { calls: 0, drawn: 0, joined: 0, same: 0 };
  ['pointerdown', 'keydown', 'change'].forEach(function(e){ document.addEventListener(e, function(){ INPUT = Date.now(); }, true); });
  var acted = function(){ var w = 0; try{ w = window.SB_LASTW || 0; }catch(e){} return Date.now() - INPUT < 1500 || Date.now() - w < 5000; };
  var shown = function(v){ return !document.hidden && v.isConnected && !v.classList.contains('hide') && v.getClientRects().length > 0; };
  function sig(v){ var a = [v.textContent.replace(/\s+/g, ' ')];
    v.querySelectorAll('[style], img, canvas, svg [d], svg [points], input, select, textarea, details').forEach(function(e){
      a.push(e.tagName + (e.getAttribute('style') || '') + (e.getAttribute('src') || '') + (e.getAttribute('d') || '') + (e.getAttribute('points') || '') + (e.value != null ? '=' + e.value : '') + (e.open ? 'o' : '')); });
    return a.join('\u0001'); }
  /* boxes with an id (at any depth) that are on screen before a redraw: if the redraw does not make them, they go back into the same place;
     if it leaves an empty place for one (its own code fills it a moment later), the filled one stays until that code updates it */
  function pathOf(v, el){ var P = []; for(var n = el; n && n !== v; n = n.parentElement){ if(n.id){ P.unshift({ id: n.id }); break; }
      var k = 0, c = (n.className && typeof n.className === 'string') ? n.className.split(' ')[0] : ''; for(var q = n.previousElementSibling; q; q = q.previousElementSibling) if(q.tagName === n.tagName && ((typeof q.className === 'string' ? q.className.split(' ')[0] : '') === c)) k++;
      P.unshift({ t: n.tagName, c: c, k: k }); }
    return P; }
  function walk(v, P){ var n = v; for(var i = 0; i < P.length && n; i++){ var p = P[i]; if(p.id){ n = document.getElementById(p.id); if(n && !v.contains(n)) n = null; continue; }
      var k = -1, hit = null; for(var q = n.firstElementChild; q; q = q.nextElementSibling){ if(q.tagName === p.t && ((typeof q.className === 'string' ? q.className.split(' ')[0] : '') === p.c)){ k++; if(k === p.k){ hit = q; break; } } } n = hit; }
    return n; }
  function keepList(v){ var L = [];
    v.querySelectorAll('[id]').forEach(function(e){ if(e.__h3455 || !e.textContent.trim()) return; for(var q = e.parentElement; q && q !== v; q = q.parentElement) if(q.id) return;
      var A = []; for(var s = e.previousElementSibling; s && A.length < 6; s = s.previousElementSibling) if(s.id) A.push(s.id);
      var idx = 0; for(var s2 = e.previousElementSibling; s2; s2 = s2.previousElementSibling) idx++;
      L.push({ el: e, par: pathOf(v, e.parentElement === v ? v : e.parentElement), top: e.parentElement === v, A: A, idx: idx }); });
    return L; }
  /* HTML the redraw itself wrote: a box whose id is in it belongs to the redraw (it may leave it out on purpose), so it is not put back */
  var WR = [];
  (function(){ var P = Element.prototype; ['innerHTML', 'outerHTML'].forEach(function(k){ var d = Object.getOwnPropertyDescriptor(P, k); if(!d || !d.set) return;
      Object.defineProperty(P, k, { configurable: true, enumerable: d.enumerable, get: d.get, set: function(x){ if(IN && WR.length < 400) WR.push(String(x)); return d.set.call(this, x); } }); });
    var ia = P.insertAdjacentHTML; P.insertAdjacentHTML = function(w, x){ if(IN && WR.length < 400) WR.push(String(x)); return ia.call(this, w, x); }; })();
  var madeByRedraw = function(id){ var a = 'id="' + id + '"', b = "id='" + id + "'", c = 'id=' + id + ' '; for(var i = 0; i < WR.length; i++){ var w = WR[i]; if(w.indexOf(a) >= 0 || w.indexOf(b) >= 0 || w.indexOf(c) >= 0) return true; } return false; };
  function putBack(v, L){ L.forEach(function(o){ var e = o.el; if(e.isConnected) return; var nw = document.getElementById(e.id);
      if(!nw && madeByRedraw(e.id)) return;
      if(nw){ if(v.contains(nw) && nw.tagName === e.tagName && !nw.textContent.trim()) nw.replaceWith(e); return; }
      var par = o.top ? v : walk(v, o.par); if(!par) return;
      for(var i = 0; i < o.A.length; i++){ var a = document.getElementById(o.A[i]); if(a && a.parentElement === par){ a.after(e); return; } }
      var at = par.children[o.idx]; if(at) par.insertBefore(e, at); else par.appendChild(e); }); }
  function draw(name, f, self, args){ var v = document.getElementById(MAP[name]), st = ST[name];
    if(!v || !v.firstChild){ st.at = Date.now(); STAT.drawn++; var r0 = f.apply(self, args); st.open = 1; return r0; }
    st.open = Date.now() - (st.shownAt || 0) > 3000;   /* the screen is being opened (not a redraw of the screen you are looking at) */
    var y = window.scrollY, before = sig(v), old = [].slice.call(v.childNodes), r;
    var kept = keepList(v); WR = [];
    IN++; try{ r = f.apply(self, args); } finally { IN--; }
    st.at = Date.now();
    QUIET++; try{ putBack(v, kept); }catch(e){} QUIET--; WR = [];
    try{ if(sig(v) === before){ v.replaceChildren.apply(v, old); STAT.same++; } else STAT.drawn++; }catch(e){ STAT.drawn++; }
    if(Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
    if(shown(v)) st.shownAt = Date.now();
    return r; }
  function wrap(name){ var f = window[name]; if(typeof f !== 'function' || f.__g3455) return;
    if(!ST[name]) ST[name] = { at: 0, t: 0, self: null, args: null }; ST[name].f = f;
    var g = function gate3455(){ STAT.calls++; var st = ST[name];
      if(IN) return f.apply(this, arguments);   /* a draw already going through the gate (another layer wrapped around this one) */
      var v = document.getElementById(MAP[name]);
      if(!v || !v.firstChild || acted() || (shown(v) && Date.now() - st.at >= GAP)){ clearTimeout(st.t); st.t = 0; return draw(name, f, this, arguments); }
      st.self = this; st.args = arguments; STAT.joined++;
      if(!st.t){ var go = function(){ st.t = 0; var vv = document.getElementById(MAP[name]); if(vv && !shown(vv) && vv.firstChild){ st.wait = 1; return; } try{ draw(name, f, st.self, st.args || []); }catch(e){ console.warn('3455', name, e); } };
        st.t = setTimeout(go, Math.max(60, GAP - (Date.now() - st.at))); }
    };
    g.__g3455 = 1; try{ Object.keys(f).forEach(function(k){ if(!(k in g)) g[k] = f[k]; }); }catch(e){}
    window[name] = g; }
  document.addEventListener('visibilitychange', function(){ if(document.hidden) return; Object.keys(ST).forEach(function(n){ var st = ST[n]; if(!st.wait) return; st.wait = 0;
    var v = document.getElementById(MAP[n]); if(v && shown(v)) try{ draw(n, st.f, st.self, st.args || []); }catch(e){} }); });
  /* box memory: boxes that other parts of the app add to a screen after their own data arrives (Package numbers to check, Christmas card,
     From Operations …) are remembered per screen; when the screen is drawn and such a box is not there yet, its last copy is shown in its
     last place at once (not clickable until the fresh one comes), and the fresh copy takes its place when it arrives. A remembered box that
     does not come back within 20 s is taken away (its own code decided it is not needed now). */
  var MEM = {}, HOLD = [], BOXID = /^[A-Za-z][\w-]{2,40}$/, QUIET = 0;
  function live(e){ e.removeAttribute('data-c3455'); e.inert = false; e.__h3455 = 0; HOLD = HOLD.filter(function(o){ return o.el !== e; }); }
  /* a shown copy is confirmed when its own code looks it up to update it (it may then write nothing, because the copy already says the same) */
  var gEBI = Document.prototype.getElementById;
  Document.prototype.getElementById = function(id){ var e = gEBI.call(this, id); if(e && e.__h3455 && !IN && !QUIET) live(e); return e; };
  var memKey = function(id){ return 'coe.box3455.' + id; };
  function boxes(v){ var out = []; v.querySelectorAll('[id]').forEach(function(e){ if(!BOXID.test(e.id) || e.hasAttribute('data-c3455')) return;
      var p = e.parentElement; if(!p || (p !== v && !p.id)) return; for(var q = p; q && q !== v; q = q.parentElement){ if(q.id && BOXID.test(q.id) && q !== p) return; }
      if(e.getBoundingClientRect().height < 8) return; var A = [], B = [], q;
      for(q = e.previousElementSibling; q && A.length < 8; q = q.previousElementSibling) if(q.id) A.push(q.id);
      for(q = e.nextElementSibling; q && B.length < 8; q = q.nextElementSibling) if(q.id) B.push(q.id);
      out.push({ id: e.id, p: p === v ? '' : p.id, a: A, b: B, h: e.outerHTML.length < 60000 ? e.outerHTML : '' }); });
    return out; }
  function remember(vid){ QUIET++; try{ remember0(vid); } finally { QUIET--; } }
  function remember0(vid){ var v = document.getElementById(vid); if(!v || !shown(v) || !v.firstChild) return; var L = boxes(v).filter(function(x){ return x.h; });
    (MEM[vid] || []).forEach(function(x){ if(HOLD.some(function(o){ return o.id === x.id; }) && !L.some(function(y){ return y.id === x.id; })) L.push(x); });
    MEM[vid] = L; try{ localStorage.setItem(memKey(vid), JSON.stringify(L)); }catch(e){} }
  function fill(vid){ QUIET++; try{ fill0(vid); } finally { QUIET--; } }
  function fill0(vid){ var v = document.getElementById(vid); if(!v || !v.firstChild) return; var L = MEM[vid];
    if(!L){ try{ L = MEM[vid] = JSON.parse(localStorage.getItem(memKey(vid)) || '[]'); }catch(e){ L = MEM[vid] = []; } }
    L.forEach(function(x){ if(document.getElementById(x.id)) return; var par = x.p ? document.getElementById(x.p) : v; if(!par || !v.contains(par)) return;
      var near = function(L){ L = Array.isArray(L) ? L : (L ? [L] : []); for(var i = 0; i < L.length; i++){ var n = document.getElementById(L[i]); if(n && n.parentElement === par) return n; } return null; };
      var a = near(x.a), b = near(x.b), T = document.createElement('template'); T.innerHTML = x.h;
      var el = T.content.firstElementChild; if(!el) return; el.setAttribute('data-c3455', '1'); el.inert = true; el.__h3455 = 1;
      if(a) a.after(el); else if(b) b.before(el); else if(!x.a || !x.a.length) par.prepend(el); else if(!x.b || !x.b.length) par.append(el); else return;
      HOLD.push({ el: el, id: x.id, at: Date.now() }); }); }
  new MutationObserver(function(recs){ if(!HOLD.length) return; var now = Date.now();
    HOLD = HOLD.filter(function(o){ if(!o.el.isConnected) return false;
      /* its own code wrote into the shown copy (box.innerHTML = …): it is the fresh box now */
      for(var i = 0; i < recs.length; i++){ var t = recs[i].target; if(t === o.el || o.el.contains(t)){ o.el.removeAttribute('data-c3455'); o.el.inert = false; o.el.__h3455 = 0; return false; } }
      var all = document.querySelectorAll('[id="' + o.id + '"]'), fresh = null; all.forEach(function(e){ if(e !== o.el && !e.hasAttribute('data-c3455')) fresh = e; });
      if(fresh){ var y = window.scrollY; o.el.replaceWith(fresh); if(Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y); return false; }
      if(now - o.at > 20000){ o.el.remove(); return false; } return true; }); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(function(){ HOLD = HOLD.filter(function(o){ if(o.el.isConnected && Date.now() - o.at > 20000){ o.el.remove(); return false; } return o.el.isConnected; }); }, 5000);
  var drawn0 = draw; draw = function(name){ var r = drawn0.apply(this, arguments); try{ if(ST[name].open) fill(MAP[name]); }catch(e){} return r; };   /* last copies only when a screen opens, never after a change you made */
  setInterval(function(){ Object.keys(MAP).forEach(function(n){ try{ remember(MAP[n]); }catch(e){} }); }, 8000);
  setInterval(function(){ Object.keys(ST).forEach(function(n){ var v = document.getElementById(MAP[n]); if(v && shown(v)) ST[n].shownAt = Date.now(); }); }, 1000);
  document.addEventListener('visibilitychange', function(){ if(document.hidden) Object.keys(MAP).forEach(function(n){ try{ remember(MAP[n]); }catch(e){} }); });
  var all = function(){ Object.keys(MAP).forEach(wrap); };
  all(); window.addEventListener('load', function(){ all(); setTimeout(all, 0); }); setTimeout(all, 3000); setTimeout(all, 15000); setInterval(all, 30000);
})();
