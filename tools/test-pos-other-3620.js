// 3620 (Teacher Witty 15 Dec): a class note about another book (full name or short code) never gives the new book its unit/page
module.exports = function(file){ const s = require('fs').readFileSync(file, 'utf8'); const i = s.indexOf('window.pos2836.other = function'); const j = s.indexOf('</script>', i);
  const window = { pos2836: {} }; eval(s.slice(i, j)); const o = window.pos2836.other; let bad = 0;
  [['Oxford Discover 2 · Unit 10 · SB p. 1 · WB p. 78','ReadingExplorerFoundations',true],['Oxford Discover 2 · Unit 10','OxfordDiscover2',false],['OD2 U10','OD2',false],['Oxford Discover 1 · Unit 3','OD2',true],['Reading Explorer Foundations · Unit 9','REF',false],['Reading Explorer Foundations · Unit 9','ReadingExplorer1',true],['Read aloud p.5','REF',false],['Unit 4 · p. 12','REF',false],['Oxford Discover Futures 1 · U2','OD1',true],['Pathways 2 · Unit 1','PW2',false]]
  .forEach(([a, b, e]) => { if(o(a, b) !== e){ bad++; console.error('BAD other book', a, '|', b); } });
  if(!bad) console.log('ok   another book\'s note never sets the unit (10 cases)'); return bad; };
// 3621 (Teacher Pam 15 Dec): automatic "wrong video removed" messages never count in the Final warning
const _o3620 = module.exports; module.exports = function(file){ let bad = _o3620(file); const s = require('fs').readFileSync(file, 'utf8');
  const i = s.indexOf('const vid3621 = '); const j = s.indexOf('\n', i); let f = null; try{ f = eval(s.slice(i + 'const vid3621 = '.length, j).replace(/;\s*$/, '')); }catch(e){}
  const ok = f && f({ root: { id: 'AUTO-VIDRM-PAM-3b0b57ac' } }) && f({ root: { body: 'Hello, Teacher Pam. The video you uploaded for David on Mon 07 Dec, 22:00 was the wrong file' } }) && !f({ root: { id: 'M1', body: 'Please send the progress check' } }) && /filter\(t => !mid3612\(t\) && !vid3621\(t\)\)/.test(s);
  if(!ok){ bad++; console.error('BAD Final warning still counts the automatic wrong-video message'); } else console.log('ok   automatic wrong-video messages stay out of the Final warning'); return bad; };
// 3622 (Misty 15 Dec): a progress check management asked for shows on the student (class card, Rest of today, My students), and Needs you keeps a separator
const _o3622 = module.exports; module.exports = function(file){ let bad = _o3622(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /id="b3622"/.test(s) && /label: 'Progress check due · asked '/.test(s) && /#tv2 \.fc\[data-id\]/.test(s) && /#v-students \.c504/.test(s) && /qt3622\.textContent\.trim\(\) \+ \(qs3622/.test(s);
  if(!ok){ bad++; console.error('BAD student chips (3622) missing'); } else console.log('ok   student chips: progress check on the class card, the list and My students'); return bad; };
// 3623 (Misty 15 Dec): Notify teacher on the management student card, read back on the teacher's student chips
const _o3623 = module.exports; module.exports = function(file){ let bad = _o3623(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /onclick="nt3623\('\$\{esc\(code\)\}'\)">Notify teacher<\/button>/.test(s) && /id="b3623"/.test(s) && /api\('mgmtMsgSend', TOKEN, to, text, C\.k !== 'note', null\)/.test(s) && /Monthly feedback\|Homework or class note\|Class video\|Note for the next class/.test(s);
  if(!ok){ bad++; console.error('BAD Notify teacher (3623) missing'); } else console.log('ok   Notify teacher: the button, the message and the teacher chip'); return bad; };
// 3625 (Misty 15 Dec): "CupOfEnglish fault · Operations" cancels as CupOfEnglish and adds the two pay lines after the Undo window
const _o3625 = module.exports; module.exports = function(file){ let bad = _o3625(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /\['opsfault', 'CupOfEnglish fault · Operations'\]/.test(s) && /f\.by = window\._ceWho === 'opsfault' \? 'company'/.test(s) && /if\(ops3625 && window\.opsPay3625\) opsPay3625\(before, f\);/.test(s) && /field: 'less', how: 'add', value: amt, label: 'Operations penalty · '/.test(s) && /setTimeout\(r, 12000\)/.test(s);
  if(!ok){ bad++; console.error('BAD CupOfEnglish fault · Operations (3625) missing'); } else console.log('ok   CupOfEnglish fault · Operations: cancel as CupOfEnglish, teacher + and Operations − after Undo'); return bad; };
// 3627 (Teacher Julia's freezes): the book reader and the board open unconnected (own thread); the reader closes an older reader itself
const _o3627 = module.exports; module.exports = function(file){ let bad = _o3627(file); const fs = require('fs'), s = fs.readFileSync(file, 'utf8'), r = fs.readFileSync(require('path').join(require('path').dirname(file), 'reader/index.html'), 'utf8');
  const ok = /window\.open\('reader\/\?' \+ q\.toString\(\), '_blank', 'noopener'\)/.test(s) && /window\.open\(u, '_blank', 'noopener'\)/.test(s) && !/window\.open\('reader\/\?' \+ q\.toString\(\), 'coeReader'\)/.test(s) && /id="r3627"/.test(r) && /d.key === key/.test(r);
  if(!ok){ bad++; console.error('BAD book reader opens connected to the app again (3627)'); } else console.log('ok   book reader and board open on their own thread; one reader tab'); return bad; };
// 3629: a saved class note closes that student's book tabs (after the class), drawings saved
const _o3629 = module.exports; module.exports = function(file){ let bad = _o3629(file); const fs = require('fs'), s = fs.readFileSync(file, 'utf8'), r = fs.readFileSync(require('path').join(require('path').dirname(file), 'reader/index.html'), 'utf8');
  const ok = /id="b3629"/.test(s) && /fn === 'saveNote' && r && r\.ok\) done\(arguments\[2\]\)/.test(s) && /d\.noteSaved && who/.test(r);
  if(!ok){ bad++; console.error('BAD saved note no longer closes the book tabs (3629)'); } else console.log('ok   a saved class note closes that student\'s book tabs after the class'); return bad; };
// 3631 (Misty 16 Dec): Gift lessons on the management student card, shown as its own line on the Lesson Summary and the Lessons Left picture
const _o3631 = module.exports; module.exports = function(file){ let bad = _o3631(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /onclick="gift3631\('\$\{esc\(code\)\}'\)">Gift lessons<\/button>/.test(s) && /id="b3631"/.test(s) && /functions\/v1\/coe-gift/.test(s)
    && /\(gf \? ' \+ ' \+ gf \+ ' complimentary' : ''\)/.test(s) && /\+ \$\{gf\} complimentary · 赠送/.test(s) && /\(gf \? ' \+ ' \+ gf \+ ' complimentary' : ''\) \+ ' = ' \+ tt/.test(s);
  let sumOk = false; try{ const i = s.indexOf('id="b3631"'); sumOk = /fn\.sum = function\(code, start\)/.test(s.slice(i, i + 6000)); }catch(e){}
  if(!ok || !sumOk){ bad++; console.error('BAD Gift lessons (3631) missing or not on the Lesson Summary / Lessons Left'); } else console.log('ok   Gift lessons: the button, the save, and the complimentary line on both pictures'); return bad; };
// 3631b: the Lesson Summary's "numbers agree" check counts the complimentary lessons (Gaby 16 Dec: 4.5 + 33 − 13.5 ≠ 25)
const _o3631b = module.exports; module.exports = function(file){ let bad = _o3631b(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = (s.match(/R\.split\(gAdd3631\(R\.fromRows\(k\.rows\), code, k\)/g) || []).length === 2 && /globalThis\.gAdd3631 = function\(s, code, k\)/.test(s);
  if(!ok){ bad++; console.error('BAD Lesson Summary check no longer counts gift lessons (3631b)'); } else console.log('ok   Lesson Summary check counts gift lessons'); return bad; };
// 3631c: quick reasons save as written (the app title-cases button labels; the reason comes from data-r)
const _o3631c = module.exports; module.exports = function(file){ let bad = _o3631c(file); const s = require('fs').readFileSync(file, 'utf8');
  if(!/onclick="gift3631w\(this\.dataset\.r,1\)"/.test(s)){ bad++; console.error('BAD Gift lessons quick reasons take the title-cased label (3631c)'); } else console.log('ok   Gift lessons quick reasons save in sentence case'); return bad; };
// 3632 (Grace ST-2024-050): the Lesson Summary check counts a helper row (Dezza on IELTS) only on the package that started the same day
const _o3632 = module.exports; module.exports = function(file){ let bad = _o3632(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /const elsewhere3632 = x => \{ if\(owners3632\.length < 2\) return false;/.test(s) && /\(x\[C\.enrolled\] === '' \|\| x\[C\.enrolled\] == null\) && !elsewhere3632\(x\)/.test(s);
  if(!ok){ bad++; console.error('BAD Lesson Summary check counts another package\'s teacher again (3632)'); } else console.log('ok   Lesson Summary check: a second teacher counts only on its own package'); return bad; };
// 3634 (Julia check 16 Dec): Colours / "No longer with you" are added as the screen draws (not by the 1-second timer); Pay never shows a section twice
const _o3634 = module.exports; module.exports = function(file){ let bad = _o3634(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /new MutationObserver\(soon\)\.observe\(el, \{ childList: true, subtree: true \}\)/.test(s) && /\['v-tsched', 'v-students'\]\.forEach/.test(s) && /id="b3634"/.test(s) && /window\.payDedupe3634 = run/.test(s);
  if(!ok){ bad++; console.error('BAD moving-screen fixes (3634) missing'); } else console.log('ok   Schedule and Students draw their extra buttons at once; Pay shows each section once'); return bad; };
// 3634b: Growth banners go under the score card from the start (no 118 px jump)
const _o3634b = module.exports; module.exports = function(file){ let bad = _o3634b(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /\(v\.querySelector\(':scope > #txGrow'\) \|\| v\.querySelector\(':scope > #kxCard'\) \|\| lead\)\.insertAdjacentHTML\('afterend', cheer\('cg3365g'/.test(s) && /let at = \(card\.parentNode\.querySelector\(':scope > #txGrow'\) \|\| card\);/.test(s);
  if(!ok){ bad++; console.error('BAD Growth banners jump again (3634b)'); } else console.log('ok   Growth banners drawn under the score card'); return bad; };
// 3634c: Pay boxes go straight to their final place (Total earned right; estimate, My bonuses, Perfect Attendance, Punctuality on the left)
const _o3634c = module.exports; module.exports = function(file){ let bad = _o3634c(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /function order\(v\)\{ var w = v\.querySelector\(':scope>\.p1110'\)/.test(s) && /try\{ dedupe\(v\); \}catch\(e\)\{\} try\{ order\(v\); \}catch\(e\)\{\}/.test(s);
  if(!ok){ bad++; console.error('BAD Pay boxes move after opening again (3634c)'); } else console.log('ok   Pay boxes drawn in their final place'); return bad; };
// 3635 (freezes, 16 Dec): no style rule may pair :has() with an "any element except" target (each one made every small change restyle the whole page, ~19 ms on a fast laptop)
const _o3635 = module.exports; module.exports = function(file){ let bad = _o3635(file); const s = require('fs').readFileSync(file, 'utf8');
  const rules = (s.match(/[^{}<>]*:has\([^{}]*\{/g) || []).map(x => x.replace(/\{$/, '')).flatMap(x => x.split(','));
  const worst = rules.filter(sel => /:has\(/.test(sel) && /(>|\s)\s*\*?(:not\([^)]*\))+\s*$/.test(sel.trim()));
  const ok = !worst.length && /id="b3635"/.test(s) && s.indexOf('.cls.x:has(.cxo){') < 0 && s.indexOf('.cls.x:has(.cxo)>') < 0 && s.indexOf('div:first-child:has(> h3){') < 0 && s.indexOf('div:first-child:has(> h3) >') < 0 && /if\(gap < 2000 \|\| document\.hidden \|\| !document\.hasFocus\(\) \|\| away3635 >= prev - 50\) return;/.test(s) && /'long-animation-frame'/.test(s);
  if(!ok){ bad++; console.error('BAD freeze fixes (3635) missing or a costly style rule is back: ' + worst.slice(0, 3).join(' | ')); } else console.log('ok   no whole-page restyle rules; the freeze report ignores time in other windows and names the busy code'); return bad; };
// 3635b: Notices · no counters or banner on top (Needs you says it); chat pictures keep their space
const _o3635b = module.exports; module.exports = function(file){ let bad = _o3635b(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = s.indexOf("tile('reply', nW, 'to acknowledge'") < 0 && /return dropLine\(v, 'cl3370n'\);   \/\* 3635/.test(s) && /\['saved', '★ Saved', nS\]/.test(s) && /#v-chat \.ch-bub img:is\(\[alt="Picture"\],\[alt="Time-in picture"\]\)\{[^}]*aspect-ratio:4\/3/.test(s);
  if(!ok){ bad++; console.error('BAD Notices tidy or chat picture space (3635b) missing'); } else console.log('ok   Notices: Needs you only; chat pictures keep their space'); return bad; };
// 3636 (Kat waived, still showing): the Lates refresh can never get stuck, and the short memory never shares a read that has waited 20 s
const _o3636 = module.exports; module.exports = function(file){ let bad = _o3636(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /if\(busy && Date\.now\(\) - busyAt > 20000\) busy = 0;/.test(s) && /op: 'overview', token: TOKEN \}\), signal: ac\.signal \}\)/.test(s) && /if\(FLY\[k\] && Date\.now\(\) - \(FLY\[k\]\.t0 \|\| 0\) < 20000\)/.test(s) && /f\.t0 = Date\.now\(\); FLY\[k\] = f;/.test(s);
  if(!ok){ bad++; console.error('BAD Lates refresh can get stuck again (3636)'); } else console.log('ok   Lates refresh never stuck; a hung read is not shared'); return bad; };
// 3637 (Julia 7.7 s to load saved copies): every saved copy is dated when used, removed after 14 days unused, all together kept under 20 M characters; daily size report
const _o3637 = module.exports; module.exports = function(file){ let bad = _o3637(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /function lruTouch\(k\)\{ if\(!BIGK\.test\(k\)\) return;/.test(s) && /if\(op==='get'\)\{ if\(k in MEM\)\{ lruTouch\(k\); return MEM\[k\]; \} return null; \}/.test(s) && /if\(tot > 20e6\)/.test(s) && /else if\(now - lru\[k\] > 14\)\{ del\.push\(k\); delete lru\[k\]; \}/.test(s) && /fn: \('store:'/.test(s);
  if(!ok){ bad++; console.error('BAD saved copies can pile up again (3637)'); } else console.log('ok   saved copies: dated, 14-day limit, 20 M cap, daily size report'); return bad; };
// 3638: book/video pre-downloads keep their pieces as Blobs (not one big Uint8Array in memory) and run one at a time
const _o3638 = module.exports; module.exports = function(file){ let bad = _o3638(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = !/var out = new Uint8Array\(n\)/.test(s) && (s.match(/await bkLock3638\(\)/g) || []).length === 2 && (s.match(/bkUnlock3638\(\); \}/g) || []).length === 2 && /window\.bkLock3638 = window\.bkLock3638/.test(s);
  if(!ok){ bad++; console.error('BAD book/video pre-downloads hold whole files in memory again (3638)'); } else console.log('ok   book/video pre-downloads: pieces as Blobs, one at a time'); return bad; };
// 3639: a page last seen in the background and then closed is not reported as frozen
const _o3639 = module.exports; module.exports = function(file){ let bad = _o3639(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /bg: document\.hidden \? 1 : 0/.test(s) && /!\(p\.bg && !\(p\.lag > 1500\)\)/.test(s) && /if\(document\.hidden\) hbSave\(false\); \}\);   \/\* 3639/.test(s);
  if(!ok){ bad++; console.error('BAD background tabs counted as frozen again (3639)'); } else console.log('ok   background tabs not counted as frozen'); return bad; };
// 3639b: page-watcher loop reports name the real watcher (not the shared wrapper)
const _o3639b = module.exports; module.exports = function(file){ let bad = _o3639b(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /w\.toString = function\(\)\{ return String\(cb\); \};/.test(s); if(!ok){ bad++; console.error('BAD loop reports lost the watcher name (3639)'); } else console.log('ok   loop reports name the real watcher'); return bad; };
// 3640: management screens hidden 2 minutes are set aside off the page and come back on open (management only)
const _o3640 = module.exports; module.exports = function(file){ let bad = _o3640(file); const s = require('fs').readFileSync(file, 'utf8');
  const i = s.indexOf('<script id="b3640">'), last = s.lastIndexOf('window.go = ');
  const ok = i > 0 && last > i && /!D\.mgr/.test(s.slice(i, i + 3000)) && /if\(el && !el\.firstChild\) el\.appendChild\(f\)/.test(s.slice(i, i + 3000)) && !/window\.go = /.test(s.slice(s.indexOf('</script>', i)));
  if(!ok){ bad++; console.error('BAD hidden management screens no longer set aside, or another screen switch was added after it (3640)'); } else console.log('ok   hidden management screens set aside after 2 minutes, back on open'); return bad; };
// 3641: management student page minimal — name in Inter, no repeated stickers/milestone/New Student banner/milestone chips
const _o3641 = module.exports; module.exports = function(file){ let bad = _o3641(file); const s = require('fs').readFileSync(file, 'utf8');
  const i = s.indexOf('<style id="css3641">'), c = i > 0 ? s.slice(i, s.indexOf('</style>', i)) : '';
  const ok = /\.nm2956\{background:none!important;color:#2B2253!important;font-family:Inter/.test(c) && /\.ov72 \.nd89\{display:none!important\}/.test(c) && /\.gl78\{display:none!important\}/.test(c) && /\.lv78, body\.is-mgr #sheetBody \.shero h1 \.tn78\{display:none!important\}/.test(c) && i > s.indexOf('<style id="css3075">');
  if(!ok){ bad++; console.error('BAD management student page lost its minimal header (3641)'); } else console.log('ok   management student page: minimal header, app font, no repeats'); return bad; };
// 3641b: a student opened from its address waits for the students list (management) or redraws when it arrives
const _o3641b = module.exports; module.exports = function(file){ let bad = _o3641b(file); const s = require('fs').readFileSync(file, 'utf8');
  const ok = /\(!D\.mgr \|\| listIn\(\) \|\| Date\.now\(\) - t0 > 8000\)/.test(s) && /if\(D\.mgr && !listIn\(\)\)\{ const t1 = Date\.now\(\), again = /.test(s);
  if(!ok){ bad++; console.error('BAD a student opened from its address can draw half-empty again (3641)'); } else console.log('ok   student opened from its address waits for the list'); return bad; };
// 3641c: a management student page drawn before its list row arrived is drawn again when the row arrives
const _o3641c = module.exports; module.exports = function(file){ let bad = _o3641c(file); const s = require('fs').readFileSync(file, 'utf8');
  const i = s.indexOf('<script id="b3641">'), c = i > 0 ? s.slice(i, s.indexOf('</script>', i)) : '';
  const ok = /STU\.s = x; stuRender\(\);/.test(c) && /D\.mgr && !row\(\)/.test(c) && /STU\.cls = L; stuRender\(\);/.test(c) && /el\.classList\.remove\('ld1594'\);/.test(s) && /shwk:not\(\.ld1594\) \.sl'\)\.length; \/\* 3641e/.test(s);
  if(!ok){ bad++; console.error('BAD a student page opened early can stay half-empty again (3641c)'); } else console.log('ok   student page opened early fills in when the list arrives'); return bad; };
