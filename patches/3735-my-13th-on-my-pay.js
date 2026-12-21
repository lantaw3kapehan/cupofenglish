/* 3735 (Misty 21 Dec 11:37 "you can make Celine's 13th month show now on her PAY"): the person's own 13th month was only a small button on Payroll;
   it is now a card at the top of My pay, once the President has switched it on. The server decides (coe-13th op "mine": own row only). */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
rep("call({ op: 'mine' }).then(d => { MY.d = d && d.ok ? d : null; put(); }).catch(() => {}); }catch(x){} }\n",
"call({ op: 'mine' }).then(d => { MY.d = d && d.ok ? d : null; put(); card3735(); }).catch(() => {}); }catch(x){} }\n"
+ "  /* 3735 · the same breakdown as a card at the top of My pay (Celine opens My pay, not Payroll) */\n"
+ "  const day3735 = x => { const t = new Date(String(x).slice(0, 10) + 'T12:00:00'); return isNaN(t) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };\n"
+ "  function card3735(){ try{ const v = document.getElementById('v-mypay'), d = MY.d && MY.d.shown && MY.d.me, ld = v && v.querySelector(':scope > .lead'); let c = v && v.querySelector('.my13'); if(!d || !ld || pres()){ if(c) c.remove(); return; }\n"
+ "    const h = '<div class=\"tx\"><span>My 13th Month Pay ' + MY.d.year + (d.estimated ? ' (estimate)' : '') + '</span><b class=\"num\">' + P(d.pay) + '</b><em>' + (d.paid_on ? 'Paid on ' + e(day3735(d.paid_on)) + '.' : 'Not paid yet.') + ' Counted from December ' + (MY.d.year - 1) + ' to November ' + MY.d.year + '.</em></div><button type=\"button\" class=\"btn ghost\" onclick=\"t2062my()\">See Breakdown</button>';\n"
+ "    if(!c){ c = document.createElement('div'); c.className = 'card my13'; ld.after(c); } if(c.__h !== h){ c.__h = h; c.innerHTML = h; } }catch(x){} }\n"
+ "  function my3735(){ try{ if(typeof D === 'undefined' || !D || !D.mgr || pres() || typeof TOKEN === 'undefined' || !TOKEN) return; card3735(); if(Date.now() - MY.at < 10 * 60e3) return; MY.at = Date.now();\n"
+ "    call({ op: 'mine' }).then(d => { MY.d = d && d.ok ? d : null; card3735(); }).catch(() => { MY.at = 0; }); }catch(x){} }\n"
+ "  const rm = window.renderMyPay; if(typeof rm === 'function') window.renderMyPay = function(){ const x = rm.apply(this, arguments); my3735(); return x; };\n"
+ "  setTimeout(my3735, 3500);   /* asked once after opening, so the card is ready when My pay opens */\n");
rep("' ÷ 12' + (d.paid_on ? ' · paid ' + e(d.paid_on) : '') + '</span>", "' ÷ 12' + (d.paid_on ? ' · paid on ' + e(day3735(d.paid_on)) : '') + '</span>");
rep(".t13 .hero{border-radius:16px;background:#1F2A44;color:#fff;", ".t13 .hero{border-radius:16px;background:#F3F7F6;border:1px solid #DCE8E5;color:#2B2253;");
rep("letter-spacing:.2px}.t13 .hero span{font-size:12.5px;color:#C9CEE0}'", "letter-spacing:.2px}.t13 .hero span{font-size:13px;color:#5E5A76}'\n    + '#v-mypay .my13{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:14px;padding:16px 18px}#v-mypay .my13 span{display:block;font-size:14px;font-weight:600;color:#2B2253}#v-mypay .my13 b{display:block;font-size:28px;color:#0E6F68;margin:2px 0}#v-mypay .my13 em{display:block;font-style:normal;font-size:13.5px;color:#5E5A76}'");
fs.writeFileSync(f, s);
