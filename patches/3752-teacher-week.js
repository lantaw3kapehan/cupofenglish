/* 3752 (Misty 22 Dec 16:54, teacher Schedule › Calendar: "this design … can it be better please"): the week is redrawn.
   Every class shows its time, student and book in words (the book colour is only the bar on the left); cancelled classes step back; two or more empty hours
   fold into one thin line; days are plain white (holidays and the Sunday bonus are said once, in the day's header, with the bonus total); classes at the same time sit side by side.
   Same data, same tap (meeting ID), same title text on every class. Month view and List unchanged. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
const i0 = s.indexOf("  function week(t){\n    const E0 = t.events, today = ymd(new Date()), now = Date.now(), PX = 46;"), i1 = s.indexOf("\n  function month(t){\n    const E0 = t.events, today = ymd(new Date()), f = new Date(t.from", i0);
if(i0 < 0 || i1 < 0) throw new Error('week() not found');
const W = `  /* 3752 */
  const BK52 = { REF: 'RE F', TheAlphabet: 'OPW1', ShortVowels: 'OPW2', ShorVowels: 'OPW2', LongVowels: 'OPW3', ConsonantBlends: 'OPW4', LetterBlends: 'OPW5', RazAa: 'Raz aa', RazBb: 'Raz bb', WondersGK: 'WK', WondersG1: 'W1', WondersG2: 'W2', DKEnglish: 'DK', DKEnglish2: 'DK2', IELTSSpeaking: 'IELTS', IELTSWriting: 'IELTS', AcademicWriting: 'Writing', Freetalk: 'Talk', RoaldDahl: 'Dahl', BusinessEnglish: 'BE', DailyEnglish: 'Daily' };   /* the short names the team uses; the full name is on longer classes and in the title */
  const bk52 = b => String(b || '').split(',').pop().trim(), sh52 = b => { const k = bk52(b); let m; return BK52[k] || ((m = /^BusinessPartner([ABC][12])(P?)$/i.exec(k)) ? 'BP ' + m[1].toUpperCase() + (m[2] ? '+' : '') : (m = /^Pathways(\\d)$/i.exec(k)) ? 'PW' + m[1] : (m = /^DKEnglishLevel(\\d)$/i.exec(k)) ? 'DK' + m[1] : (m = /^Raz([A-Z])$/i.exec(k)) ? 'Raz ' + m[1] : k); }, fl52 = b => { const k = bk52(b); return window.bookLabel ? bookLabel(k) : k; };
  function week(t){
    const E0 = t.events, today = ymd(new Date()), nowT = Date.now(), PX = 56, teach = !(typeof D !== 'undefined' && D && D.mgr);
    let h0 = 8, h1 = 22; const en = e => Math.max(hm(e.start) + .35, hm(e.end) || hm(e.start) + .5);
    if(E0.length){ h0 = Math.min(...E0.map(e => Math.floor(hm(e.start)))); h1 = Math.max(...E0.map(e => Math.ceil(en(e)))); }
    h0 = Math.max(0, Math.min(h0, 17)); h1 = Math.min(24, Math.max(h1, h0 + 4));
    const used = h => E0.some(e => hm(e.start) < h + 1 && en(e) > h), seg = [];   /* hours → rows; two or more empty hours in every day fold into one line */
    for(let h = h0; h < h1; ){ let g = h; while(g < h1 && !used(g)) g++; if(E0.length && g - h >= 2){ seg.push([h, g, 40, 1]); h = g; } else { seg.push([h, h + 1, PX, 0]); h++; } }
    let y0 = 8; seg.forEach(x => { x.push(y0); y0 += x[2]; }); const H = y0 + 8;
    const Y = v => { const x = seg.find(q => v <= q[1]) || seg[seg.length - 1]; return x[4] + Math.min(1, Math.max(0, (v - x[0]) / (x[1] - x[0]))) * x[2]; }, hh = h => String(h).padStart(2, '0') + ':00';
    const days = []; for(let k = 0; k < 7; k++){ const d = new Date(t.from + 'T12:00:00'); d.setDate(d.getDate() + k); days.push(d); }
    let hd = '<div class="w52h w52z"></div>', cols = '', lines = '', tcol = '<div class="w52t" style="height:' + H + 'px">';
    seg.forEach(x => { if(x[3]){ lines += '<i class="g" style="top:' + x[4] + 'px;height:' + x[2] + 'px"></i>'; tcol += '<span class="g" style="top:' + (x[4] + x[2] * .42) + 'px" title="No classes from ' + hh(x[0]) + ' to ' + hh(x[1]) + '">' + hh(x[0]).slice(0, 2) + '–' + hh(x[1]).slice(0, 2) + '</span>'; }
      else { lines += '<i style="top:' + x[4] + 'px"></i>'; tcol += '<span style="top:' + x[4] + 'px">' + hh(x[0]) + '</span>'; } }); tcol += '</div>';
    const nowY = hm(nowT);
    days.forEach(d => { const y = ymd(d), c = cnOn(y), td = y === today, L = E0.filter(e => e.day === y).sort((a, b) => new Date(a.start) - new Date(b.start)), live = L.filter(e => !e.cancelled), sb = window.sbDay56 && sbDay56(y), amt = sb && window.sbAmt56 ? live.reduce((a, e) => a + (sbAmt56(e) || 0), 0) : 0;
      hd += '<div class="w52h' + (td ? ' td' : y < today ? ' past' : '') + '"><div class="a"><b>' + d.getDate() + '</b><span>' + (td ? 'Today' : d.toLocaleDateString('en-GB', { weekday: 'short' })) + '' + (d.getDate() === 1 ? ', ' + d.toLocaleDateString('en-GB', { month: 'short' }) : '') + '<small>' + (live.length ? live.length + (live.length === 1 ? ' class' : ' classes') : 'No classes') + '</small></span></div>' +
        (c ? '<div class="n k-' + c.k + '" title="' + E(c.n) + '">' + E(short(c.n)) + '</div>' : '') + (sb ? '<div class="n sb" title="Sunday bonus for every class you complete">Bonus' + (amt ? ' ₱' + amt : '') + '</div>' : '') + '</div>';
      const G = []; let end = -1; L.forEach(e => { const a = hm(e.start), b = en(e); if(a >= end - .01) G.push([]); G[G.length - 1].push(e); end = Math.max(a >= end - .01 ? 0 : end, b); });   /* the same time twice (a cancelled class and the one booked over it): side by side */
      const ev = G.map(g => g.map((e, i) => { const a = hm(e.start), b = en(e), top = Y(a) + 1, ht = Math.max(25, Y(b) - Y(a) - 1), two = ht > 38, cc = col(e), nm = e.student || e.title || '';
        const st = e.cancelled ? ' cx' : (nowT >= new Date(e.start) && nowT < new Date(e.end)) ? ' on' : new Date(e.end) < nowT ? ' fin' : '';
        const ok = teach && e.code && !e.cancelled && new Date(e.end || e.start) > nowT && typeof window.m38Sheet === 'function', mt = e.meet || (E0.find(x => x.code === e.code && x.meet) || {}).meet, amt1 = sb && !e.cancelled && window.sbAmt56 ? sbAmt56(e) : 0;
        const tag = e.cancelled ? '✕' : e.type || '', full = [fl52(e.book).replace('Explorer Foundations', 'Explorer F'), e.type && !e.cancelled ? e.type : ''].filter(Boolean).join(', ');
        return '<div class="w52e nobk2603' + st + (two ? ' two' : '') + (ok ? ' tap' : '') + (g.length > 1 ? ' half' : '') + '"' + (ok ? ' role="button" tabindex="0" onclick="m38Sheet(\\'' + E(e.code) + '\\')" onkeydown="if(event.key===\\'Enter\\')this.click()"' : '') + ' style="top:' + top + 'px;height:' + ht + 'px;--c:' + cc + (g.length > 1 ? ';left:calc(' + (100 * i / g.length) + '% + 2px);width:calc(' + (100 / g.length) + '% - ' + (i ? 4 : 3) + 'px);right:auto' : '') + '" title="' + (ok ? (mt ? 'Meeting ID ' + E(mt) + ' · tap to edit · ' : 'No meeting ID · tap to add · ') : '') + E(tm(e.start) + '–' + tm(e.end) + ' · ' + nm + (e.code ? ' · ' + e.code : '') + (e.book ? ' · ' + fl52(e.book) : '') + (e.type ? ' · ' + e.type : '') + (amt1 ? ' · Sunday bonus ₱' + amt1 : '') + (e.cancelled ? ' · cancelled' : '')) + '">' +
          '<div class="w5r"><span class="w5t">' + tm(e.start) + '</span><b>' + E(nm) + '</b>' + (two ? '' : '<span class="w5k' + (e.type && !e.cancelled ? ' tr' : '') + '">' + E(tag === 'Trial' ? 'TC' : tag || sh52(e.book)) + '</span>') + '</div>' + (two ? '<div class="w5b">' + E(e.cancelled ? 'Cancelled' : full) + '</div>' : '') + (ok && !mt ? '<u>+ ID</u>' : '') + '</div>'; }).join('')).join('');
      cols += '<div class="w52c' + (td ? ' td' : y < today ? ' past' : '') + '" style="height:' + H + 'px">' + lines + ev + (td && nowY > h0 && nowY < h1 ? '<div class="w52n" style="top:' + Y(nowY) + 'px"></div>' : '') + '</div>'; });
    return '<div class="w52"><div class="w52w">' + hd + tcol + cols + '</div></div>';
  }`;
s = s.slice(0, i0) + W + s.slice(i1);
const CSS = `<style id="s3752">/* 3752 · teacher week */
#v-tsched .w52{margin:14px 0 18px;background:#fff;border:1px solid #E3E1EC;border-radius:16px;overflow-x:auto;-webkit-overflow-scrolling:touch}
#v-tsched .w52w{display:grid;grid-template-columns:50px repeat(7,minmax(128px,1fr));min-width:946px}
#v-tsched .w52h{padding:12px 8px 10px;border-bottom:1px solid #E3E1EC;border-left:1px solid #F0EFF5;box-sizing:border-box;min-width:0}
#v-tsched .w52z,#v-tsched .w52t{position:sticky;left:0;z-index:3;background:#fff;border-left:0}
#v-tsched .w52h .a{display:flex;align-items:center;gap:8px;min-width:0}
#v-tsched .w52h .a b{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;font-size:18px;font-weight:700;color:#1E1B3A;background:#F4F3F8;font-variant-numeric:tabular-nums}
#v-tsched .w52h .a span{font-size:14px;font-weight:600;line-height:1.2;color:#1E1B3A;text-transform:none;letter-spacing:0}
#v-tsched .w52h .a small{display:block;font-size:12px;font-weight:500;color:#5E5A76}
#v-tsched .w52h.td .a b{background:#0E6F68;color:#fff}#v-tsched .w52h.td .a span{color:#0E6F68}
#v-tsched .w52h .n{margin-top:8px;display:inline-block;max-width:100%;box-sizing:border-box;border:1px solid #DDDAE6;border-radius:999px;background:#fff;padding:2px 9px;font-size:12px;font-weight:600;line-height:17px;color:#0E6F68;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:top}
#v-tsched .w52h .n.k-h{color:#A4402A}#v-tsched .w52h .n.k-x{color:#4A3FA8}#v-tsched .w52h .n.sb{color:#8A5A12}
#v-tsched .w52t{position:sticky;height:100%}
#v-tsched .w52t span{position:absolute;right:6px;transform:translateY(-50%);font-size:12px;color:#5E5A76;font-variant-numeric:tabular-nums}
#v-tsched .w52t span.g{color:#6B6783;font-size:11.5px}
#v-tsched .w52c{position:relative;border-left:1px solid #F0EFF5}
#v-tsched .w52c>i{position:absolute;left:0;right:0;height:1px;background:#F0EFF5}
#v-tsched .w52c>i.g{background:#F7F6FA;border-top:1px solid #F0EFF5;box-sizing:border-box}
#v-tsched .w52e{position:absolute;left:2px;right:2px;box-sizing:border-box;border:1px solid #DDDAE6;border-left:4px solid var(--c);border-radius:8px;background:#fff;padding:0 5px;overflow:hidden;display:flex;flex-direction:column;justify-content:center;color:#1E1B3A;font-size:12.5px;line-height:18px}
#v-tsched .w52e .w5r{display:flex;flex-wrap:wrap;align-content:flex-start;align-items:center;gap:0 4px;min-width:0;height:20px;line-height:20px;overflow:hidden;flex:none;margin:-4px 0}/* a name is never cut for the book: a short name that does not fit drops to the next, hidden line */
#v-tsched .w52e .w5t{flex:none;font-size:11.5px;letter-spacing:-.01em;color:#4A4666;font-variant-numeric:tabular-nums}
#v-tsched .w52e b{flex:0 1 auto;max-width:calc(100% - 38px);font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#v-tsched .w52e .w5k{margin-left:auto;flex:0 0 auto;font-size:11.5px;letter-spacing:-.01em;color:#5E5A76;white-space:nowrap}
#v-tsched .w52e .w5k.tr{color:#B0306E;font-weight:600;flex:none}
#v-tsched .w52e .w5b{margin-top:4px;font-size:12px;line-height:16px;color:#5E5A76;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#v-tsched .w52e.half .w5t,#v-tsched .w52e.half .w5k{display:none}#v-tsched .w52e.half b{max-width:100%}
#v-tsched .w52e .w5r:has(.tr){flex-wrap:nowrap}#v-tsched .w52e .w5r:has(.tr) b{min-width:0;max-width:none}
#v-tsched .w52e.tap{cursor:pointer}#v-tsched .w52e.tap:hover{border-color:#B9B4CB;border-left-color:var(--c);background:#FAFAFC}#v-tsched .w52e.tap:focus-visible{outline:2px solid #0E6F68;outline-offset:1px}
#v-tsched .w52e.on{border-color:#0E6F68;border-left-color:var(--c);box-shadow:0 0 0 1px #0E6F68}
#v-tsched .w52e.fin{background:#FAFAFC;border-left-color:color-mix(in srgb,var(--c) 45%,#fff)}#v-tsched .w52e.fin b{color:#5E5A76;font-weight:600}
#v-tsched .w52e.cx{background:transparent;border:1px dashed #DDDAE6;padding-left:7px}#v-tsched .w52e.cx b,#v-tsched .w52e.cx .w5t{color:#6B6783;font-weight:500;text-decoration:line-through}#v-tsched .w52e.cx .w5k,#v-tsched .w52e.cx .w5b{color:#6B6783}
#v-tsched .w52e u{position:absolute;right:3px;bottom:2px;text-decoration:none;font-size:11px;line-height:17px;font-weight:700;color:#A3471A;background:#FCEFE6;border-radius:6px;padding:0 5px}
#v-tsched .w52e:not(.two):has(u) .w5k{display:none}
#v-tsched .w52n{position:absolute;left:0;right:0;height:2px;margin-top:-1px;background:#C0392B;z-index:2;pointer-events:none}#v-tsched .w52n::before{content:'';position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:#C0392B}
/* the week's holidays are in the day headers: the China dates card becomes one quiet line (its notes and "See All Dates" stay) */
#v-tsched:has(.w52) .cn95{flex-flow:row wrap;align-items:center;gap:8px 10px;padding:10px 14px}
#v-tsched:has(.w52) .cn95>div:first-child{order:9;margin-left:auto}#v-tsched:has(.w52) .cn95 h3{display:none}
#v-tsched:has(.w52) .cn95 .it{flex-flow:row wrap;gap:2px 8px;align-items:baseline;background:#fff;border:1px solid #DDDAE6;border-radius:12px;padding:5px 12px}
#v-tsched:has(.w52) .cn95 .k-i b{color:#0E6F68}
</style>
`;
all('<script id="x2201">', CSS + '<script id="x2201">', 1);
all('const COE_V = 3125;', 'const COE_V = 3126;', 1); fs.writeFileSync(f, s);
