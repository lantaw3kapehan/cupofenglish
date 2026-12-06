/* 3391 (Misty 6 Dec 11:51: "in management screens all screens also jump, auto move and adjust, especially Overview, To do, Students ·
   why do we always come back to previous concerns"). Measured on Misty's Overview: opening it redrew the whole screen 4–5 times in
   3 seconds, and each redraw first removed the boxes that other parts of the app add (From Operations, Deadlines, Christmas card,
   Lates …) and put them back a moment later, so the page dropped by up to 480 px and came back.
   Fix at the shared layer, for every management screen, instead of one box at a time:
   · when a screen is redrawn, a box that was there before and that the redraw did not make goes straight back into its place
     (its own code still updates or removes it as before, in place), so nothing below it moves;
   · if that box's own code then adds a fresh copy, the fresh copy takes the old one's place;
   · the scroll position is kept through the redraw. */
(function(){ if(window.__b3391) return; window.__b3391 = 1;
  var NAMES = { renderHome: 'v-home', renderMToday: 'v-mtoday', renderAStudents: 'v-astudents', renderSchedule: 'v-schedule', renderMsgs: 'v-msgs',
    renderTeachers: 'v-teachers', renderPayroll: 'v-payroll', renderMoney: 'v-money', renderPerf: 'v-perf', renderActions: 'v-actions', renderMore: 'v-more' };
  var mgr = function(){ try{ return typeof D !== 'undefined' && D && D.mgr; }catch(e){ return false; } };
  var STALE = [];   /* boxes put back: replaced by a fresh copy with the same id when one arrives */
  function keepBoxes(v, before, y){
    var kids = [].slice.call(v.children), back = 0;
    before.forEach(function(o, i){ var el = o.el; if(el.isConnected || !el.id) return; var fr = document.getElementById(el.id);
      /* the redraw made the same box again (same words): the one already on screen stays, with its folded rows and marks, so it does not open and close again */
      if(fr){ if(v.contains(fr) && fr.tagName === el.tagName && fr.textContent === el.textContent){ fr.replaceWith(el); back++; } return; }
      var prev = null; for(var j = i - 1; j >= 0; j--){ var p = before[j].el; if(p.isConnected && p.parentNode === v){ prev = p; break; } if(before[j].id){ var q = document.getElementById(before[j].id); if(q && q.parentNode === v){ prev = q; break; } } }
      if(prev) prev.after(el); else v.insertBefore(el, v.firstChild);
      el.setAttribute('data-s3391', '1'); STALE.push({ el: el, at: Date.now() }); back++; });
    if(Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y);
    return back; }
  /* a fresh copy of a box that was put back: it takes the old one's place */
  new MutationObserver(function(L){ if(!STALE.length) return; var now = Date.now();
    STALE = STALE.filter(function(s){ return s.el.isConnected && now - s.at < 15000; });
    STALE.forEach(function(s){ var id = s.el.id, all = document.querySelectorAll('[id="' + id.replace(/"/g, '') + '"]'); if(all.length < 2) return;
      var fresh = [].slice.call(all).find(function(x){ return x !== s.el; }); if(!fresh) return; var y = window.scrollY;
      s.el.replaceWith(fresh); if(Math.abs(window.scrollY - y) > 2) window.scrollTo(0, y); s.el = fresh; s.at = 0; });
    STALE = STALE.filter(function(s){ return s.at; }); }).observe(document.documentElement, { childList: true, subtree: true });
  function wrap(name){ var f = window[name]; if(typeof f !== 'function' || f.__s3391) return;
    var w = function(){ var v = document.getElementById(NAMES[name]);
      if(!mgr() || !v || !v.firstElementChild) return f.apply(this, arguments);
      var y = window.scrollY, before = [].slice.call(v.children).map(function(el){ return { el: el, id: el.id || '' }; });
      var r = f.apply(this, arguments);
      try{ keepBoxes(v, before, y); }catch(e){}
      if(r && typeof r.then === 'function') r.then(function(){ try{ keepBoxes(v, before, y); }catch(e){} }, function(){});
      return r; };
    w.__s3391 = 1; try{ Object.keys(f).forEach(function(k){ if(!(k in w)) w[k] = f[k]; }); }catch(e){}
    window[name] = w; }
  /* wrapped last, and again if a later part of the app wraps a render after this one */
  var all = function(){ Object.keys(NAMES).forEach(wrap); };
  all(); setTimeout(all, 3000); setTimeout(all, 15000); setInterval(all, 60000);
})();

/* 3391b · the cause behind most repeats: many boxes are redrawn every few seconds with "if the box's HTML differs, replace it". The
   browser never writes HTML back exactly as it was given (quotes, &amp;, spacing), so the test was always true and the box was
   rebuilt on every tick (To do · "First month to check" every 3 s; Overview · "From Operations"). One rule for the whole app:
   writing HTML that would give exactly what is already on the screen changes nothing. */
(function(){ if(window.__b3391b) return; window.__b3391b = 1;
  var P = Element.prototype, dO = Object.getOwnPropertyDescriptor(P, 'outerHTML'), dI = Object.getOwnPropertyDescriptor(P, 'innerHTML');
  if(!dO || !dI || !dO.set || !dI.set) return;
  var T = document.createElement('template'), inApp = function(el){ try{ return el.isConnected && !!el.closest('#app, #sheet, #sheetBody'); }catch(e){ return false; } };
  var sameOuter = function(el, v){ try{ dI.set.call(T, String(v)); var c = T.content; return c.childNodes.length === 1 && c.firstChild.nodeType === 1 && dO.get.call(c.firstChild) === dO.get.call(el); }catch(e){ return false; } };
  /* the same HTML written again (other parts may have folded or marked the box since): nothing to redraw · marksOnly kept for reference */
  var marksOnly = function(el, v){ try{ dI.set.call(T, v); var c = T.content.firstElementChild; return !!c && T.content.childNodes.length === 1 && c.tagName === el.tagName && c.textContent === el.textContent && c.getElementsByTagName('*').length === el.getElementsByTagName('*').length; }catch(e){ return false; } };
  var sameInner = function(el, v){ try{ if(/^(TABLE|TBODY|THEAD|TR|SELECT|COLGROUP)$/.test(el.tagName)) return false; dI.set.call(T, String(v)); return dI.get.call(T) === dI.get.call(el); }catch(e){ return false; } };
  Object.defineProperty(P, 'outerHTML', { configurable: true, enumerable: dO.enumerable, get: dO.get, set: function(v){ v = String(v); if(inApp(this) && (this.__s3391 === v || sameOuter(this, v))) return; var p = this.parentNode, nx = this.nextSibling, r = dO.set.call(this, v);
    try{ var n = nx ? nx.previousSibling : p && p.lastChild; if(n && n.nodeType === 1) n.__s3391 = v; }catch(e){} return r; } });   /* the last HTML written is kept: other parts of the app add marks to a box afterwards, so the box on screen never equals it again */
  Object.defineProperty(P, 'innerHTML', { configurable: true, enumerable: dI.enumerable, get: dI.get, set: function(v){ if(this.firstChild && inApp(this) && sameInner(this, v)) return; return dI.set.call(this, v); } });
})();
