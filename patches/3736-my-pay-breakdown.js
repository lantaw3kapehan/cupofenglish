/* 3736 (Misty 21 Dec 12:50, Celine's My pay: "here she does not see the breakdown of her current pay?"): the month card showed only base, bonus and
   deductions as totals. It now lists every line, from the person's own payslip (coe-payedit op "myslip", the same lines as Payroll).
   Tapping a month in History shows the same list; government contributions paid by CupOfEnglish are no longer shown as taken off. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
const at = s.indexOf('<style id="st2058">'); if(at < 0 || s.indexOf('<style id="st2058">', at + 5) > -1) throw new Error('st2058');
s = s.slice(0, at) + `<style id="s3736">
.pb3736{width:100%;border-collapse:collapse;margin-top:14px;font-size:14px;background:transparent}
.pb3736 td{padding:7px 0;border-top:1px solid #F1EFF6;vertical-align:top;color:#2B2253;text-align:left}
.pb3736 td.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;padding-left:16px}
.pb3736 td small{display:block;font-size:13px;color:#5E5A76}
.pb3736 tr.h td{font-size:13px;font-weight:600;color:#5E5A76;padding-top:12px}
.pb3736 tr.h:first-child td{border-top:0;padding-top:0}
.pb3736 td.m{color:#A8431F}.pb3736 td.p{color:#1D6B49}
.pb3736 tr.t td{font-weight:700;border-top:2px solid #E4E1EC}
</style>
<script id="b3736">
(function(){ if(window.__b3736) return; window.__b3736 = 1;
  const URL = 'https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe-payedit', S = {}, BUSY = {};
  const E = x => String(x == null ? '' : x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const P = n => '₱' + (Math.round((+n || 0) * 100) / 100).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), r2 = n => Math.round((+n || 0) * 100) / 100;
  const day = d => { const t = new Date(String(d).slice(0, 10) + 'T12:00:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); };
  const staff = () => { try{ return typeof D !== 'undefined' && D && D.mgr && !(typeof isPres === 'function' && isPres()) && typeof TOKEN !== 'undefined' && !!TOKEN; }catch(e){ return false; } };
  const same = (a, b) => Math.abs((+a || 0) - (+b || 0)) < 0.011;
  const fits = (x, p) => x && x.row && same(x.row.net, p.net) && same(x.row.base, p.base) && same(x.row.deduct, p.deduct);   /* never lines from another state of the pay */
  function get(m, done){ if(BUSY[m] || (S[m] && Date.now() - S[m].at < 20000)) return; BUSY[m] = 1;
    fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ token: TOKEN, op: 'myslip', month: m }) }).then(r => r.json()).then(x => { BUSY[m] = 0; S[m] = { at: Date.now(), x: x && x.ok ? x : null }; done(); }).catch(() => { BUSY[m] = 0; }); }
  /* the lines of one month; what the lines do not explain is shown as "Other", so they always add up to the total */
  function table(x, p){ const row = x.row, d = x.days, L = [], cs = x.cases || [], ed = row.edited || [], LT = {}; ((typeof MYP !== 'undefined' && MYP && MYP.lates) || []).forEach(l => { LT[String(l.day).slice(0, 10)] = l; });
    const line = (a, b, v, k) => L.push('<tr><td>' + E(a) + (b ? '<small>' + E(b) + '</small>' : '') + '</td><td class="n' + (k ? ' ' + k : '') + '">' + (k === 'm' ? '−' : k === 'p' ? '+' : '') + P(v) + '</td></tr>'), head = t => L.push('<tr class="h"><td colspan="2">' + t + '</td></tr>');
    head('Base pay'); let left = r2(row.base);
    if(d && d.n && d.rate){ const full = r2(d.full * d.rate), hol = r2(d.holPay), part = r2(left - full - hol);
      if(part >= -0.01){ if(d.full) line(d.full + ' full day' + (d.full === 1 ? '' : 's'), P(d.rate) + ' a day', full); const n = d.n - d.full; if(n > 0 && part > 0) line(n + ' part day' + (n === 1 ? '' : 's'), 'Paid by the hours worked', part); if(hol > 0) line('Holiday pay', d.hol + ' holiday' + (d.hol === 1 ? '' : 's') + ' worked', hol); left = n > 0 || Math.abs(part) < 0.011 ? 0 : part; } }
    if(Math.abs(left) > 0.01) line(d && d.n ? 'Other base pay' : 'Base pay', '', left);
    if(+row.lesson_pay) line('Lesson pay', '', row.lesson_pay);
    const more = [], less = []; if(x.sun && +x.sun.amount) more.push(['Sunday class incentive', '', +x.sun.amount]);
    cs.forEach(c => { if(+c.incentive) more.push([c.subject || c.type, day(c.day), +c.incentive]);
      if(+c.deduction){ const lt = /^Late arrival/.test(c.subject || ''), l = LT[c.day]; less.push(lt ? ['Late time-in', day(c.day) + (l ? ', ' + l.mins + ' minute' + (+l.mins === 1 ? '' : 's') + ' late' : '') + (l && !String(l.decision || '').trim() ? '. Waiting for Management to decide.' : ''), +c.deduction] : [c.subject || c.type, day(c.day), +c.deduction]); } });
    ed.forEach(e => { const q = String(e.label || '').split(' · '), v = Math.abs(+e.value || 0); if(v) (e.field === 'extra' ? more : less).push([q[0] || (e.field === 'extra' ? 'Extra' : 'Deduction'), q.slice(1).join(', '), v]); });
    const rest = (A, t) => { const o = r2((+t || 0) - A.reduce((a, z) => a + z[2], 0)); if(Math.abs(o) > 0.01) A.push(['Other', '', o]); };
    rest(more, row.bonus); rest(less, row.deduct);
    if(more.length){ head('Bonus'); more.forEach(z => line(z[0], z[1], z[2], 'p')); }
    head('Deductions'); if(less.length) less.forEach(z => line(z[0], z[1], z[2], 'm')); else L.push('<tr><td>None this month</td><td class="n">₱0.00</td></tr>');
    const gov = r2(r2(row.base) + r2(row.lesson_pay) + r2(row.bonus) - r2(row.deduct) - r2(row.net)); if(gov > 0.01) line(same(gov, (+row.sss || 0) + (+row.pagibig || 0) + (+row.philhealth || 0)) ? 'Government contributions' : 'Other', '', gov, 'm');
    return '<table class="pb3736">' + L.join('') + '<tr class="t"><td>' + (p.status === 'Paid' ? 'Net pay' : 'Net pay so far') + '</td><td class="n">' + P(row.net) + '</td></tr></table>'; }
  function draw(){ try{ if(!staff() || typeof MYP === 'undefined' || !MYP) return; const v = document.getElementById('v-mypay'), p = (MYP.pay || []).find(z => z.m === MYP.month); if(!v || !p) return;
      const card = [...v.querySelectorAll('.card')].find(c => c.querySelector('.stats') && /so far/.test(c.textContent)); if(!card) return; const o = S[p.m], ok = o && fits(o.x, p); let t = card.querySelector('.pb3736');
      if(!ok){ if(t) t.remove(); get(p.m, draw); return; }
      if(!t){ card.querySelector('.stats').insertAdjacentHTML('afterend', table(o.x, p)); card.querySelectorAll('.small.mute').forEach(n => { n.innerHTML = n.innerHTML.replace(/ Other deductions: [^ ]+\\. Tap a month below for the full breakdown\\.| Tap a month below for the full breakdown\\./, ' Tap a month below to see its breakdown.'); }); } }catch(e){ console.warn('3736', e); } }
  const r0 = window.renderMyPay; if(typeof r0 === 'function') window.renderMyPay = function(){ const r = r0.apply(this, arguments); draw(); return r; };
  const s0 = window.paySheet; if(typeof s0 === 'function') window.paySheet = function(p){ const r = s0.apply(this, arguments); try{ if(!staff() || !p || !/^\\d{4}-\\d{2}$/.test(p.m || '')) return r; const b = document.getElementById('sheetBody'), t = b && b.querySelector('table'); if(!t) return r;
      const paid = p.m >= '2026-09' && MYP && MYP.govEmployer && same(r2(p.base) + r2(p.lessonPay) + r2(p.bonus) - r2(p.deduct), p.net);   /* CupOfEnglish pays them from September 2026; earlier months say nothing about who paid */
      const gv = [...t.rows].find(x => /^\\s*Gov /.test(x.textContent)); if(gv && paid) gv.innerHTML = '<td>Government contributions<div class="small mute">Paid by CupOfEnglish, not taken from your pay</div></td><td class="num">' + P(p.gov) + '</td>';
      const put = () => { const o = S[p.m]; if(o && fits(o.x, p) && t.isConnected){ t.insertAdjacentHTML('afterend', table(o.x, p)); if(gv && +p.gov) t.nextElementSibling.insertAdjacentHTML('afterend', '<div class="small mute" style="margin-top:10px">Government contributions (SSS, Pag-IBIG, PhilHealth and BIR): ' + P(p.gov) + (paid ? ', paid by CupOfEnglish and not taken from your pay.' : ' for that month.') + '</div>'); t.remove(); return true; } };
      if(!put()) get(p.m, put); }catch(e){} return r; };
  setTimeout(() => { if(staff() && typeof MYP !== 'undefined' && MYP && MYP.has) get(MYP.month, draw); }, 4500);   /* ready before My pay opens */
})();
</script>
` + s.slice(at);
fs.writeFileSync(f, s);
