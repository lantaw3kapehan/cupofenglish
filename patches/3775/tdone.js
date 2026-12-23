/* 3775 (Misty 23 Dec 22:05 "go ahead"): teachers' Today: a request that is already done leaves the list by itself.
   Meeting ID: every class of that student on her schedule has one. Progress check: sent on or after the day it was asked. Only on this screen: no answer is written in the teacher's name. */
(function(){
  if(window.done3775) return; const MEET = /add the (Tencent )?Meeting ID/i, PC = /progress check\s*\(ST-/i, codes = s => [...new Set((String(s || '').match(/ST-\d{4}-\d{3}/gi) || []).map(x => x.toUpperCase()))];
  const has = c => { const L = (D.schedule || []).filter(x => x && !x.cancelled && String(x.code || '').toUpperCase() === c); if(!L.length) return false; const now = Date.now(), up = L.filter(x => Date.parse(x.end || x.start) > now), z = up.length ? up : L.slice(-1); return z.every(x => String(x.meet || '').replace(/\D/g, '').length >= 6); };
  const sent = (c, at) => !!(window.PCDONE && PCDONE[c]) || (D.students || []).concat(D.moved || []).some(s => s && s.code === c && s.lastCheck && String(s.lastCheck).slice(0, 10) >= String(at || '').slice(0, 10));
  window.done3775 = v => { try{ if(!v || !Array.isArray(v.threads) || !D || D.mgr) return v; v.threads.forEach(t => { const r = t && t.root; if(!r || r.role !== 'mgmt' || r.kind === 'memo' || r.ok3775 || /^📌\s*Task/.test(String(r.text || ''))) return; const x = String(r.text || ''), k = MEET.test(x) ? 'm' : PC.test(x) ? 'p' : ''; if(!k) return; const C = codes(x); if(!C.length || !C.every(c => k === 'm' ? has(c) : sent(c, r.at))) return;
      r.ok3775 = 1; r.need = false; if(!r.seen){ r.seen = 'done'; if(v.unread) v.unread--; } }); }catch(e){ console.warn('3775', e); } return v; };
  const rt = window.renderToday; if(typeof rt === 'function') window.renderToday = renderToday = function(){ try{ if(TMSG) done3775(TMSG); }catch(e){} return rt.apply(this, arguments); };
})();
