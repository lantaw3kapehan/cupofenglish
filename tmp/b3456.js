
/* 3456 (Misty 8 Dec 14:52–14:55, mock approved): New / Edit student › "How did they find us?" is one tap. "Referred by a student" needs the
   student picked from the list (no typing "Referral" or "Yoyo's mom" that the engine cannot credit), with the referrer's free lessons (1 by
   default) and Date recommended next to it. The referrer's package gets the lessons once the new student has paid (coe_inc_db › coe_stu_paid).
   Saves into the same DATABASE fields as before: SOURCE "ST-2025-069 – Jinyu", free lessons, Date recommended. */
(function(){ if(window.__b3456) return; window.__b3456 = 1;
  var KINDS = [['coe', 'CupOfEnglish'], ['ref', 'Referred by a student'], ['pt', 'Partner'], ['WeChat', 'WeChat'], ['小红书', '小红书'], ['Website', 'Website'], ['Other', 'Other']];
  var E = function(x){ return String(x == null ? '' : x).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function(id){ return document.getElementById(id); };
  function people(){ var M = {};
    try{ if(typeof AT !== 'undefined' && AT && AT.cols){ var C = {}; AT.cols.forEach(function(c, i){ C[c] = i; });
      AT.rows.forEach(function(r){ var code = String(r[C.code] || '').toUpperCase(); if(!/^ST-\d{4}-\d{3}$/.test(code)) return; var st = String(r[C.start] || '');
        var o = M[code] || (M[code] = { code: code, en: String(r[C.name] || ''), cn: String(r[C.cn] || ''), t: '', left: null, st: '' });
        if(r[C.enrolled] !== '' && st >= o.st){ o.st = st; o.t = String(r[C.teacher] || ''); o.left = r[C.available]; } }); } }catch(e){}
    try{ ((typeof DB !== 'undefined' && DB && DB.rows) || []).forEach(function(r){ var code = String(r[0] || '').trim().toUpperCase(); if(!/^ST-\d{4}-\d{3}$/.test(code)) return;
      var o = M[code] || (M[code] = { code: code, en: '', cn: '', t: '', left: null, st: '' }); if(!o.en) o.en = String(r[2] || '').trim(); if(!o.cn) o.cn = String(r[1] || '').trim(); }); }catch(e){}
    return M; }
  function kindOf(v){ v = String(v || '').trim(); if(!v) return '';
    if(/^ST-\d{4}-\d{3}/i.test(v)) return 'ref'; if(/^(COE|CupOfEnglish)\b/i.test(v)) return 'coe';
    for(var i = 3; i < KINDS.length; i++) if(v.toLowerCase() === KINDS[i][0].toLowerCase()) return KINDS[i][0];
    try{ if(window.coeSrcKind && coeSrcKind(v) === 'pt') return 'pt'; }catch(e){} return 'Other'; }
  function setup(b){ var src = b.querySelector('#sSrc'); if(!src || b.querySelector('#src3456')) return;
    var lab = src.previousElementSibling && src.previousElementSibling.tagName === 'LABEL' ? src.previousElementSibling : null;
    var fr = $('sFr'), rc = $('sRc'), frBox = fr && fr.closest('.grow'), rcBox = rc && rc.closest('.grow'), frHome = frBox && frBox.parentNode, rcHome = rcBox && rcBox.parentNode;
    var w = document.createElement('div'); w.id = 'src3456';
    w.innerHTML = '<label>How did they find us?</label><div class="seg" id="srcK3456" style="flex-wrap:wrap;margin-top:0">' + KINDS.map(function(k){ return '<button type="button" data-k="' + E(k[0]) + '">' + E(k[1]) + '</button>'; }).join('') + '</div>'
      + '<div id="ref3456" class="hide" style="margin-top:8px"><label>Referred by <span style="color:#B4513B">*</span></label>'
      + '<input id="refQ3456" class="in-t" placeholder="Name or code, e.g. Jinyu or ST-2025-069" autocomplete="off"><div id="refL3456" class="card hide" style="padding:4px;margin-top:4px;max-height:220px;overflow:auto"></div>'
      + '<div id="refP3456" class="card hide" style="margin-top:6px;padding:10px 12px"></div>'
      + '<div class="row" id="refF3456" style="gap:10px;align-items:flex-start;margin-top:4px"></div>'
      + '<div id="refOk3456" class="small hide" style="margin-top:8px;background:#E8F6EE;color:#1E6B45;border-radius:10px;padding:8px 12px"></div></div>';
    (lab || src).before(w); if(lab) lab.classList.add('hide');
    var K = kindOf(src.value), P = null, all = null;
    try{ if(!(typeof AT !== 'undefined' && AT && AT.cols) && typeof api === 'function' && typeof TOKEN !== 'undefined' && TOKEN) api('mgmtActive', TOKEN).then(function(v){ if(v && v.cols){ AT = v; all = null; if(P && b.isConnected){ var np = people()[P.code]; if(np){ P = np; showP(); } } } }).catch(function(){}); }catch(e){}
    var pickedFromValue = function(){ var m = String(src.value || '').match(/^(ST-\d{4}-\d{3})/i); if(!m) return null; all = all || people(); return all[m[1].toUpperCase()] || { code: m[1].toUpperCase(), en: String(src.value).replace(/^ST-\d{4}-\d{3}\s*[–-]?\s*/i, ''), cn: '', t: '', left: null }; };
    function me(){ var t = (b.querySelector('.mute.small') || {}).textContent || ''; var m = t.match(/ST-\d{4}-\d{3}/i); return m ? m[0].toUpperCase() : ''; }
    function nm(){ return (($('sEn') || {}).value || ($('sCn') || {}).value || 'the new student').trim(); }
    function okLine(){ var o = $('refOk3456'); if(!o) return; if(!P){ o.classList.add('hide'); return; } var n = +((fr || {}).value || 0);
      o.classList.remove('hide'); o.innerHTML = n > 0 ? '✓ Once ' + E(nm()) + ' has paid, <b>' + E(P.en || P.code) + '’s package gets +' + n + ' free lesson' + (n > 1 ? 's' : '') + '</b>' + (P.left != null && P.left !== '' ? ' (' + E(P.left) + ' → ' + (Math.round((+P.left + n) * 10) / 10) + ' left)' : '') + ', shown as a referral on the lesson summary.' : 'No free lessons for ' + E(P.en || P.code) + ' (set to 0).'; }
    function showP(){ var p = $('refP3456'), q = $('refQ3456'); if(!P){ p.classList.add('hide'); q.classList.remove('hide'); okLine(); return; }
      q.classList.add('hide'); p.classList.remove('hide');
      p.innerHTML = '<div class="row" style="gap:10px;align-items:center"><div class="grow"><b>' + E(P.en || P.code) + (P.cn ? ' ' + E(P.cn) : '') + ' · ' + E(P.code) + '</b><div class="small mute">' + (P.t ? 'Teacher ' + E(P.t) : 'No current package') + (P.left != null && P.left !== '' ? ' · ' + E(P.left) + ' lessons left' : '') + '</div></div><button type="button" class="btn sm ghost" id="refC3456">Change</button></div>';
      $('refC3456').onclick = function(){ P = null; src.value = ''; showP(); setTimeout(function(){ q.focus(); }, 30); };
      src.value = P.code + ' – ' + (P.en || P.cn || ''); okLine(); }
    function moveFields(on){ var f = $('refF3456'); if(!f || !frBox || !rcBox) return;
      if(on){ if(frBox.parentNode !== f){ f.appendChild(frBox); f.appendChild(rcBox); var l1 = frBox.querySelector('label'), l2 = rcBox.querySelector('label'); if(l1) l1.textContent = 'Free lessons for the referrer'; if(l2) l2.textContent = 'Date recommended'; }
        if(fr && String(fr.value).trim() === '') fr.value = '1';
        if(rc && !rc.value){ var fc = ($('sFc') || {}).value; var d = new Date(Date.now() + 8 * 36e5); rc.value = fc || d.toISOString().slice(0, 10); } }
      else if(frBox.parentNode === f){ frHome.appendChild(frBox); rcHome.insertBefore(rcBox, rcHome.firstChild); var l1b = frBox.querySelector('label'); if(l1b) l1b.textContent = 'Free lessons'; } }
    function paint(){ b.querySelectorAll('#srcK3456 button').forEach(function(x){ x.classList.toggle('on', x.dataset.k === K); });
      var ref = K === 'ref'; $('ref3456').classList.toggle('hide', !ref);
      var free = K === 'pt' || K === 'Other'; src.classList.toggle('hide', !free); if(lab) lab.classList.toggle('hide', !free);
      if(lab && free) lab.innerHTML = K === 'pt' ? 'Partner <span class="mute small">· e.g. Jinan – Dr. Rose</span>' : 'Where from <span class="mute small">· type it</span>';
      if(free && lab){ lab.classList.remove('hide'); w.after(lab); lab.after(src); }
      moveFields(ref); if(ref){ if(!P) P = pickedFromValue(); showP(); } }
    b.querySelectorAll('#srcK3456 button').forEach(function(x){ x.onclick = function(){ var k = x.dataset.k; if(K === k) return; var was = K; K = k;
      if(k === 'coe') src.value = /^(COE|CupOfEnglish)\b/i.test(src.value) ? src.value : 'CupOfEnglish';
      else if(k === 'ref'){ if(was !== 'ref'){ src.value = ''; P = null; } }
      else if(k === 'pt' || k === 'Other'){ if(was !== k) src.value = ''; setTimeout(function(){ src.focus(); }, 30); }
      else src.value = k;
      paint(); }; });
    var q = $('refQ3456'), L = $('refL3456');
    q.oninput = function(){ all = all || people(); var t = q.value.trim().toLowerCase(), mine = me();
      var R = t.length < 1 ? [] : Object.keys(all).map(function(c){ return all[c]; }).filter(function(o){ return o.code !== mine && (o.code + ' ' + o.en + ' ' + o.cn).toLowerCase().indexOf(t) >= 0; })
        .sort(function(a, z){ return (z.left != null ? 1 : 0) - (a.left != null ? 1 : 0) || a.en.localeCompare(z.en); }).slice(0, 12);
      L.classList.toggle('hide', !R.length);
      L.innerHTML = R.map(function(o){ return '<div class="opt3456" data-c="' + E(o.code) + '" style="padding:7px 10px;border-radius:8px;cursor:pointer">' + E(o.en || o.code) + (o.cn ? ' ' + E(o.cn) : '') + ' · ' + E(o.code) + (o.t ? ' <span class="small mute">· Teacher ' + E(o.t) + '</span>' : '') + '</div>'; }).join('');
      L.querySelectorAll('.opt3456').forEach(function(d){ d.onmouseenter = function(){ d.style.background = '#F1EFF8'; }; d.onmouseleave = function(){ d.style.background = ''; };
        d.onclick = function(){ P = all[d.dataset.c]; L.classList.add('hide'); q.value = ''; showP(); }; }); };
    if(fr) fr.addEventListener('input', okLine); ['sEn', 'sCn'].forEach(function(id){ var x = $(id); if(x) x.addEventListener('input', okLine); });
    /* saving: a referral needs the student picked */
    var go = $('sGo'); if(go) go.addEventListener('click', function(ev){ if(K !== 'ref') return; var bad = !P ? 'Pick the student who referred them' : (P.code === me() ? 'A student can’t refer themselves' : '');
      if(bad){ ev.stopImmediatePropagation(); ev.preventDefault(); try{ toast(bad); }catch(e){} var qq = $('refQ3456'); if(qq && !qq.classList.contains('hide')) qq.focus(); } }, true);
    paint(); }
  new MutationObserver(function(){ var b = $('sheetBody'); if(b && b.querySelector('#sSrc') && !b.querySelector('#src3456')) try{ setup(b); }catch(e){ console.warn('3456', e); } })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
