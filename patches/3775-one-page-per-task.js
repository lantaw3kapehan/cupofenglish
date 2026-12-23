/* 3775 (Misty 23 Dec 21:38 and 22:05): the old Overview and To Do no longer open as a page; done requests leave the teachers' Today. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3775', n), 'utf8');
all(`<div><button type="button" class="b nw" data-nw></button><span class="m n" data-up></span></div></div>';`, `<div><button type="button" class="b nw" data-nw></button><span class="m n" data-up></span><span data-m75></span></div></div>';`, 1);
all(`      + '<div style="margin-top:26px;border-top:1px solid var(--dl);padding-top:10px"><button type="button" class="lk" data-full="home">More Numbers: business, packages, quality and Operations</button></div></div>';`, `      + '</div>';`, 1);
all(`<div style="margin-top:22px;border-top:1px solid var(--dl);padding-top:10px;display:flex;gap:22px;flex-wrap:wrap"><button type="button" class="lk" data-full="mtoday">All Lists: the full renewal, trial and check lists</button>' + (pres() ? '' : '<button type="button" class="lk" data-desk="1">Operations Desk</button>') + '</div></div>';`, `</div>';`, 1);
all("else if(z.list) full3762('mtoday', z.list);", "else if(z.list){ if(!one3775(z.list)) full3762('mtoday', z.list); }", 1);
all("{ full3762('home'); let n = 0; const iv = setInterval(() => { const c = $i('ec3447'); if((c && c.offsetParent) || ++n > 40){ clearInterval(iv); if(c) c.scrollIntoView({ block: 'start' }); } }, 150); }", "one3775('pkg')", 1);
all("else if(d.desk){ if(pres()){ full3762('home'); setTimeout(() => { try{ opsOpen3739(); const c = $i('pd2360'); if(c) c.scrollIntoView({ block: 'start' }); }catch(e){} }, 900); } else full3762('mtoday'); }", "else if(d.desk) one3775(pres() ? 'ops' : 'desk');", 1);
all("mark(); badge(); }catch(e){ console.error('3762', e); } }", "mark(); badge(); if(window.menu3775) menu3775(); }catch(e){ console.error('3762', e); } }", 1);
all("swr('tmsgs', () => api('tMsgs', TOKEN), v => TMSG = v,", "swr('tmsgs', () => api('tMsgs', TOKEN), v => TMSG = window.done3775 ? done3775(v) : v,", 1);
all("it.classList.add('open'); it.scrollIntoView({ block: 'start', behavior: 'smooth' });", "it.classList.add('open'); if(!(window.one3775 && one3775.is())) it.scrollIntoView({ block: 'start', behavior: 'smooth' });", 1);
/* a student with two or more records: the birthday is read from the record that has one (Sunny ST-2025-011 was never on the old list) */
all("const R = {}; (X.rows || []).forEach(r => { const c = up(r[0]); if(/^ST-/.test(c) && !R[c]) R[c] = r; });", "const R = {}, RB = {}; (X.rows || []).forEach(r => { const c = up(r[0]); if(!/^ST-/.test(c)) return; if(!R[c]) R[c] = r; if(!RB[c] && birthYmd(r[5])) RB[c] = r; });", 1);
all("const b = r && birthYmd(r[5]); if(b){", "const b = RB[c] && birthYmd(RB[c][5]); if(b){", 1);
/* birthdays: Picture, Copy Message, Mark as Sent and Skip are on the line and in the panel, like every other line */
all("  const acts = x => { const f = A[x.act]; if(f) return f(x);", `  A.bday = x => { const z = x.k.split(':'), mk = skip => post2({ action: 'cel_mark', k: 'B|' + z[1] + '|' + z[2], kind: 'bday', code: z[1], name: x.t, detail: 'birthday', skip: !!skip }).then(() => { if(window.cel3775) cel3775('marked', z[1], skip); }); return { main: ['Make Picture', () => cel3775('celPic', z[1]), { nav: 1 }], more: [['Copy Message', () => cel3775('celCopy', z[1]), { nav: 1 }], ['Mark as Sent', null, { done: 'Birthday wish sent.', back: day(300), save: () => mk(0) }], ['Skip', null, { done: 'Skipped.', back: day(300), save: () => mk(1) }], ['Open Student', () => openStudent(x.code), { nav: 1 }]], note: () => 'Send the picture and the message in the class WeChat group, then tap Mark as Sent.' }; };
  const post2 = b => fetch(FAST_URL + '-notice', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(Object.assign({ token: TOKEN }, b)) }).then(r => r.json()).then(r => { if(!r || !r.ok) throw r; return r; });
  const acts = x => { const f = /^bday:/.test(x.k) ? A.bday : A[x.act]; if(f) return f(x);`, 1);
all("  window.celCopy = function(i){ const x = ITEMS[i]; if(!x) return;", `  window.cel3775 = async function(fn, code, skip){ const at0 = () => (ITEMS || []).findIndex(z => z.kind === 'bday' && z.code === code);
    if(fn === 'marked'){ const i = at0(); if(i > -1){ const x = ITEMS[i]; if(CEL && CEL.marks) CEL.marks.unshift({ k: x.k, kind: x.kind, code: x.code, skipped: !!skip, at: new Date().toISOString(), by: (D.me || {}).name || '' }); } return; }
    if(at0() < 0 && (!CEL || !students() || !dbx())){ toast('Getting the student’s details…'); for(let n = 0; n < 40 && (busy || !CEL || !students() || !dbx()); n++){ if(!busy) await load(1); else await new Promise(y => setTimeout(y, 250)); } }
    if(at0() < 0){ const L = build(); if(L) ITEMS = L; } const i = at0(); if(i < 0) return toast('This birthday did not load. Try again.'); return window[fn](i); };
  window.celCopy = function(i){ const x = ITEMS[i]; if(!x) return;`, 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3775">\n' + R('one.css') + '</style>\n<script id="b3775">\n' + R('one.js') + '</script>\n<script id="t3775">\n' + R('tdone.js') + '</script>\n<i id="end3761" hidden></i>', 1);
all('COE_V = 3138', 'COE_V = 3139', 1);
fs.writeFileSync(f, s);
