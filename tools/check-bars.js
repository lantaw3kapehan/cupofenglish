#!/usr/bin/env node
/* 3354 (Misty 5 Dec): the class bars must keep working. Every button on the Books, Speaking and Story Time bars acts on something in
   its page; this check fails the commit if one of those disappears, so a change to a page can never quietly break a bar button.
   (5 Dec: the Speaking bar had hidden the old row that held Teacher notes; this check now names every target.)
   Run: node tools/check-bars.js   (the pre-commit hook runs it whenever a tool page changes) */
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(R, f), 'utf8');
const bad = [];
const need = (file, what, test) => { if(!test) bad.push(file + ': ' + what); };
const shared = ['ui/coebar.css', 'ui/coebar.js'];
shared.forEach(f => need(f, 'missing', fs.existsSync(path.join(R, f))));
const css = fs.existsSync(path.join(R, 'ui/coebar.css')) ? read('ui/coebar.css') : '';
['.coebar{', '.coebar > .lv', '.coebar > .pr', '.coebar > .cp', '.coebar > .ic', '.coebar-menu', 'a-books', 'a-speak', 'a-story', '.coebar.tight'].forEach(k => need('ui/coebar.css', 'rule ' + k, css.includes(k)));

/* Books: the class bar's buttons and the code that runs them */
{ const f = 'reader/index.html', s = read(f);
  need(f, 'loads ../ui/coebar.css', s.includes('../ui/coebar.css')); need(f, 'loads ../ui/coebar.js', s.includes('../ui/coebar.js'));
  need(f, 'class bar is .coebar.a-books', /id="pill"[^>]*|class="pill coebar a-books"/.test(s) && s.includes('class="pill coebar a-books"'));
  ['px', 'pboard', 'pstyle', 'pnew', 'pgames', 'pquiz', 'pzo', 'pz', 'pzi', 'pfs', 'pcopy', 'pp', 'pn'].forEach(id => {
    need(f, 'button #' + id, s.includes('id="' + id + '"')); need(f, 'click handler for #' + id, new RegExp("\\$\\('" + id + "'\\)\\.onclick").test(s)); });
  need(f, 'count #pg2', s.includes('id="pg2"'));
  need(f, 'Translate added to the class bar', s.includes("$('pill').insertBefore(coeTr.button(''), $('pboard'))"));
  need(f, 'top bar folds to fit', s.includes("classList.add('ico')")); }

/* Speaking: every page button the bar presses must still be drawn by the page */
{ const f = 'talk/index.html', s = read(f), b = read('talk/bar3346.js');
  need(f, 'loads ../ui/coebar.css', s.includes('../ui/coebar.css')); need(f, 'loads bar3346.js', /bar3346\.js\?v=/.test(s));
  need('talk/bar3346.js', 'bar uses the shared look', b.includes("className = 'coebar a-speak'"));
  [['bX', 'Close'], ['kB', 'Back'], ['kN', 'Next'], ['kNotes', 'Teacher notes'], ['kShot', 'Copy this screen'], ['bCopyP', 'Copy picture (Talk of the Day)'], ['kPic', 'Copy picture (Free Talk/IELTS)']].forEach(([id, n]) => {
    need(f, n + ': the page draws #' + id, s.includes('id="' + id + '"')); need('talk/bar3346.js', n + ': the bar presses #' + id, b.includes("'#" + id + "'") || b.includes("$('#" + id + "')")); });
  need(f, 'Board: the page adds #kBd / #kBd2', s.includes("'kBd'") || s.includes('kBd2') || s.includes('id="kBd"'));
  need(f, 'step count in .knav .sub', s.includes('<div class="knav">') && s.includes('<span class="sub"'));
  need('homework/tr.js', 'Translate buttons carry data-ctr', read('homework/tr.js').includes('dataset.ctr'));
  need('homework/look.js', 'Look up buttons carry data-clk', read('homework/look.js').includes('dataset.clk') || read('homework/look.js').includes('data-clk')); }

/* Story Time */
{ const f = 'stories/index.html', s = read(f);
  need(f, 'loads ../ui/coebar.css', s.includes('../ui/coebar.css'));
  need(f, 'bar is .coebar.a-story', s.includes('class="cbar coebar a-story"'));
  ['lb', 'fs', 'cp', 'bk', 'nx'].forEach(id => { need(f, 'button #' + id, s.includes('id="' + id + '"')); need(f, 'click handler for #' + id, new RegExp("\\$\\('" + id + "'\\)\\.onclick|getElementById\\('" + id + "'\\)").test(s)); });
  need(f, 'count #ct7', s.includes('id="ct7"')); }

/* 3404: ONE drawing engine (ui/ink.js) for every class screen, Books included: no screen keeps its own toolbar or engine,
   talk/ink.js only loads ui/ink.js, and every class screen loads the fade + key letters (spot.js) */
{ const ink = read('ui/ink.js'), rd = read('reader/index.html'), old = read('talk/ink.js');
  ['hand', 'pen', 'hl', 'text', 'erase', 'shape'].forEach(t => need('ui/ink.js', 'tool ' + t, ink.includes("'" + t + "'")));
  ['arrow', 'line', 'rect', 'ellipse', 'tick', 'star', 'heart'].forEach(k => need('ui/ink.js', 'shape ' + k, ink.includes("['" + k + "',")));
  ['#1F6FEB', '#D7263D', '#1E9E5A'].forEach(c => need('ui/ink.js', 'colour ' + c, ink.includes(c)));
  need('ui/ink.js', 'Hide drawings', ink.includes('data-a="eye"')); need('ui/ink.js', 'Undo · Redo caption', ink.includes('Undo · Redo'));
  ['drawTo(', 'fixed', 'onGoto', 'keys(pre)'].forEach(w => need('ui/ink.js', 'page mode for Books: ' + w, ink.includes(w)));
  need('talk/ink.js', 'only loads ui/ink.js', old.length < 600 && old.includes('ui/ink.js'));
  need('reader/index.html', 'Books loads ../ui/ink.js', rd.includes('src="../ui/ink.js'));
  need('reader/index.html', 'Books draws with CoeInk.page', rd.includes("CoeInk.page($('wrap')"));
  need('reader/index.html', 'Books has no toolbar or engine of its own', !rd.includes('id="tools"') && !rd.includes('function drawInk') && !rd.includes('id="ink"'));
  ['talk/index.html', 'stories/index.html', 'games/index.html', 'games/quiz.html', 'games/teen.html', 'homework/writing.html'].forEach(f => need(f, 'loads ../ui/ink.js', read(f).includes('ui/ink.js')));
  ['reader/index.html', 'talk/index.html', 'stories/index.html', 'games/index.html', 'games/quiz.html', 'games/teen.html', 'homework/writing.html'].forEach(f => need(f, 'loads spot.js (fade + key letters)', read(f).includes('spot.js'))); }

/* Class Games (3357) */
{ const f = 'games/index.html', s = read(f);
  need(f, 'loads ../ui/coebar.css', s.includes('../ui/coebar.css')); need(f, 'bar is .coebar.a-games', s.includes('cbar coebar a-games'));
  ['cX', 'cG', 'cHn', 'cB', 'cVc', 'cFs', 'cCp', 'cP', 'cGm', 'cNx'].forEach(id => { need(f, 'button #' + id, s.includes('id="' + id + '"')); need(f, 'click handler for #' + id, s.includes("$('" + id + "').onclick") || s.includes("$('" + id + "')")); });
  need(f, 'Board opens (no broken call)', !/encodeURIComponent[a-z]/.test(s));
  need(f, 'no hover-only labels (.cbar .t opacity 0)', !s.includes('.cbar .t{opacity:0')); }

/* After-Class Quiz (3358) */
{ const f = 'games/quiz.html', s = read(f);
  need(f, 'loads ../ui/coebar.css', s.includes('../ui/coebar.css')); need(f, 'bar is .coebar.a-games', s.includes('cbar coebar a-games'));
  ['cBk', 'cNew', 'cFs', 'cCp'].forEach(id => { need(f, 'button #' + id, s.includes('id="' + id + '"')); need(f, 'click handler for #' + id, s.includes("$('" + id + "').onclick")); });
  need(f, 'question count #cQ', s.includes('id="cQ"')); }

/* Class Games for teens (3403) */
{ const f = 'games/teen.html', s = read(f);
  need(f, 'loads ../ui/coebar.css', s.includes('../ui/coebar.css')); need(f, 'bar is .coebar.a-games', s.includes('cbar coebar a-games')); need(f, 'loads ink.js', s.includes('../ui/ink.js'));
  ['cBk', 'cU', 'cRw', 'cVc', 'cFs'].forEach(id => { need(f, 'button #' + id, s.includes('id="' + id + '"')); need(f, 'handler for #' + id, s.includes("$('" + id + "').on")); });
  need('reader/index.html', 'Games opens teen.html for Reading Explorer, Pathways, DK English', read('reader/index.html').includes('../games/teen.html?')); }

/* Writing correction class view (3358): the bar runs the page's own buttons, so they must stay */
{ const f = 'homework/writing.html', s = read(f);
  need(f, 'loads ../ui/coebar.css and coebar.js', s.includes('../ui/coebar.css') && s.includes('../ui/coebar.js'));
  need(f, 'class bar built (a-write)', s.includes("bar.className = 'coebar a-write'"));
  ['bFs', 'ed', 'count', 'tcCard'].forEach(id => need(f, '#' + id + ' exists', s.includes('id="' + id + '"')));
  need(f, '#bSnap (Copy picture) is created', s.includes("sb.id = 'bSnap'")); need(f, 'Translate button added to the top row', s.includes('coeTr.button(b.className)')); }

/* 3513 (Misty 11:33 "one check of every class screen"): every class screen gets Say it simply, Picture and the left-the-screen count (ui/simple.js, loaded by homework/tr.js or directly) */
{ const tr = read('homework/tr.js'); need('homework/tr.js', 'loads ui/simple.js', /simple\.js\?v=/.test(tr));
  ['reader/index.html', 'talk/index.html', 'stories/index.html', 'homework/writing.html'].forEach(f => need(f, 'loads tr.js (Say it simply · Picture)', /tr\.js\?v=/.test(read(f))));
  ['games/index.html', 'games/quiz.html', 'games/teen.html'].forEach(f => need(f, 'loads ui/simple.js (Say it simply · Picture)', /simple\.js\?v=/.test(read(f))));
  const sm = read('ui/simple.js'); need('ui/simple.js', 'in-app time is not counted as away (3513)', sm.includes("'coe.vt'")); need('app.html', 'adds to the on-screen counter (3513)', read('app.html').includes('id="x3513"')); }

/* 3589 (13 Dec): the calmer bar watches body's class; setting a class there, even one it already has, wakes the watcher again and froze the class page.
   Inside calm() every class set on body or the bar must first check it is not there yet. */
{ const cb = read('ui/coebar.js'), i = cb.indexOf('function calm(bar)'), j = cb.indexOf('function penWatch()'), body = i > 0 && j > i ? cb.slice(i, j) : '';
  need('ui/coebar.js', 'calm() found', !!body);
  for(const m of body.matchAll(/(document\.body|bar)\.classList\.add\('([\w-]+)'\)/g)){ const pre = body.slice(Math.max(0, m.index - 80), m.index);
    need('ui/coebar.js', 'calm() sets "' + m[2] + '" only when missing (no watcher loop)', pre.includes(m[1] + ".classList.contains('" + m[2] + "')")); }
  need('ui/coebar.js', 'calm() no unguarded hidden = false/true', !/[^=!]\s(?:pen|mo)\.hidden = (?:false|true|!)/.test(body.replace(/if\((?:pen|mo)\.hidden(?: !== \w+)?\)\s*(?:pen|mo)\.hidden = [^;]+;|if\(pen && !pen\.hidden\) pen\.hidden = true;/g, ''))); }

need('reader/index.html', 'Books wall clock joins the header row when the stars are there (3589, no overlap)', read('reader/index.html').includes('body.present header:has(> .cso-h) > .clk{position:static') && read('reader/index.html').includes('body:not(.present) header > .cso-h{display:none}'));

{ const cb = read('ui/coebar.js'); need('ui/coebar.js', 'More has one Zoom row (− Fit +) that stays open while pressed (3589, Misty 13 Dec 10:56)', /'#pz', 'Zoom'/.test(cb) && /dataset\.k !== undefined[\s\S]{0,400}return; \}/.test(cb) && cb.indexOf("'#pzo', 'Zoom out', '', '', 'hide'") > 0); }

need('reader/index.html', 'pinch or Ctrl + wheel zooms the book page (3589)', /addEventListener\('wheel'[\s\S]{0,200}preventDefault\(\)/.test(read('reader/index.html')));

if(bad.length){ console.error('Class bars check FAILED:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log('Class bars check OK · Books, Speaking, Story Time, Class Games, Quiz, Writing · drawing tools the same everywhere');
