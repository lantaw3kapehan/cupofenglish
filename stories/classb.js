/* 3436 (Misty 7 Dec, "I like it" to the Class B mock): the 30 classes of each Reading Course level.
   Every story has two classes: A reads the story (the story pages), B uses it (Speak & Create for Starters, Movers and Flyers;
   Play & Say for Early Years). After stories 3, 6, 9 and 12 comes a review class; then the level check and the certificate.
   Each class is 25 minutes in 5 steps, on the same class screen and bar as the story. Loaded before Story Time's own script:
   everything here runs later, from Story Time's draw(), plan() and the Reading Course tab. */
window.RCB = (function(){
  const KIND = { A: ['Story', '#13636B'], B: ['Speak & Create', '#8E5BA8'], P: ['Play & Say', '#D9822B'], R: ['Review', '#2F7D4F'], C: ['Level check', '#B7791F'], Z: ['Celebrate', '#C2416B'] };
  let CM = null;
  const pic = c => '../games/pics/' + c + '.svg';
  const wp = w => (window.COE_SCENE && COE_SCENE.wordPic && COE_SCENE.wordPic(w)) || '';
  const h = s => esc(s);
  const blank = (t, cls) => h(t).replace(/_{2,}/g, '<input class="cb-in ' + (cls || '') + '" size="6" aria-label="the child’s word">');
  const sc = (s, k) => (window.COE_SCENES && COE_SCENES[s.id] && COE_SCENES[s.id][k]) ? (COE_SCENE.one && COE_SCENES[s.id][k].panels ? COE_SCENE.one(COE_SCENES[s.id][k]) : COE_SCENE.html(COE_SCENES[s.id][k])) : '';
  const rk = s => (RP[s.id] || [0, 2, 5]).map(k => typeof k === 'number' ? k : 0);
  const ss = n => { let x = n; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };   /* a fixed shuffle: the same class looks the same each time */
  const mix = (a, seed) => { const r = ss(seed), o = a.slice(); for(let i = o.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  const seedOf = id => String(id).split('').reduce((a, c) => a + c.charCodeAt(0), 7);
  const toast = (k, a, b) => { try{ if(window.CoeCuppy) CoeCuppy.toast(k, a, b); }catch(e){} };

  /* the 30 classes of a level, in order (the same order as stories/rc-index.json) */
  function seq(lv){ const C = rcList(lv), Q = [];
    C.forEach((s, i) => { Q.push({ id: s.id, k: 'A', s, t: s.t }); Q.push({ id: s.id + '-b', k: lv === 'ey' ? 'P' : 'B', s, t: (lv === 'ey' ? 'Play & Say' : 'Speak & Create') + ' · ' + s.t });
      if((i + 1) % 3 === 0){ const r = (i + 1) / 3; Q.push({ id: 'rc-' + lv + '-r' + r, k: 'R', r, set: C.slice(i - 2, i + 1), s: C[i - 2], t: 'Review ' + r + ' · Stories ' + (i - 1) + '–' + (i + 1) }); } });
    if(C.length){ Q.push({ id: 'rc-' + lv + '-check', k: 'C', set: C, s: C[0], t: 'Level check' }); Q.push({ id: 'rc-' + lv + '-cert', k: 'Z', set: C, s: C[C.length - 1], t: 'Celebrate · certificate' }); }
    Q.forEach((x, i) => { x.n = i + 1; x.lv = lv; }); return Q; }
  const on = () => !!(CM && CM.s === S && CM.k !== 'A');
  function item(){ if(on()) return CM; if(!S || !S.course) return null; return seq(S.course[0]).find(x => x.id === S.id) || null; }
  function go(it){ if(!it) return; CM = it.k === 'A' ? null : Object.assign({}, it, { st: {} }); S = it.s; if(rcStu && !stu()) $('stu').value = rcStu.student; plan(); }

  /* a quiz that works for picture answers and word answers */
  function quiz(Qs, key){ return '<div class="cb-qz" data-k="' + key + '">' + Qs.map((q, i) => { const P = isPic(q[1][0]);
      return '<div class="qz' + (P ? ' p' : '') + '" data-i="' + i + '"><p><b>' + (i + 1) + '</b>' + h(q[0]) + (P && q[3] ? ' <button type="button" class="cb-say" data-w="' + h(q[3]) + '" title="Hear the word">🔊</button>' : '') + '</p><div class="qo">'
        + mix(q[1].map((o, j) => j), seedOf(q[0])).map(j => '<button type="button" class="qb" data-j="' + j + '">' + (P ? '<img src="' + pic(q[1][j]) + '" alt="">' : h(q[1][j])) + '</button>').join('') + '</div></div>'; }).join('') + '</div>'; }
  function quizWire(Qs, key, done){ const box = document.querySelector('.cb-qz[data-k="' + key + '"]'); if(!box) return; const R = CM.st[key] = CM.st[key] || {};
    box.querySelectorAll('.qz').forEach(it => { const i = +it.dataset.i; if(R[i] != null){ it.classList.add('done'); it.querySelector('.qb[data-j="' + Qs[i][2] + '"]').classList.add('ok'); } });
    box.querySelectorAll('.cb-say').forEach(b => b.onclick = () => say(b.dataset.w));
    box.querySelectorAll('.qb').forEach(b => b.onclick = () => { const it = b.closest('.qz'), i = +it.dataset.i, q = Qs[i]; if(it.classList.contains('done')) return;
      if(+b.dataset.j === q[2]){ b.classList.add('ok'); it.classList.add('done'); if(R[i] == null) R[i] = it.classList.contains('miss') ? 0 : 1; const n = Object.keys(R).length; qzFx(n === Qs.length ? 'done' : 'yes'); toast(n === Qs.length ? 'cheer' : 'happy', n === Qs.length ? 'All done!' : ['Well done!', 'Great!', 'Correct!'][n % 3], ''); if(done) done(); }
      else { it.classList.add('miss'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); qzFx('no'); toast('again', 'Try again!', ''); } }); }

  /* stars the teacher gives (1 to 3) */
  const stars = (key, lab) => '<div class="cb-stars" data-k="' + key + '">' + (lab ? '<span>' + h(lab) + '</span>' : '') + [1, 2, 3].map(n => '<button type="button" data-n="' + n + '" aria-label="' + n + ' stars">★</button>').join('') + '</div>';
  function starsWire(){ document.querySelectorAll('.cb-stars').forEach(b => { const k = b.dataset.k, paint = () => b.querySelectorAll('button').forEach(x => x.classList.toggle('on', +x.dataset.n <= (CM.st[k] || 0)));
    paint(); b.querySelectorAll('button').forEach(x => x.onclick = () => { CM.st[k] = +x.dataset.n === CM.st[k] ? 0 : +x.dataset.n; paint(); if(CM.st[k]) toast('happy', CM.st[k] === 3 ? 'Super!' : 'Good!', CM.st[k] + ' ★'); }); }); }
  /* yes / not yet marks the teacher gives */
  const mark = (key, i) => '<span class="cb-mk" data-k="' + key + '" data-i="' + i + '"><button type="button" data-v="1" title="Said it">✓</button><button type="button" data-v="0" title="Not yet">✗</button></span>';
  function markWire(){ document.querySelectorAll('.cb-mk').forEach(m => { const k = m.dataset.k, i = m.dataset.i, R = CM.st[k] = CM.st[k] || {}, paint = () => m.querySelectorAll('button').forEach(x => x.classList.toggle('on', R[i] != null && +x.dataset.v === R[i]));
    paint(); m.querySelectorAll('button').forEach(x => x.onclick = () => { R[i] = +x.dataset.v; paint(); if(R[i]) qzFx('yes'); }); }); }
  /* tap to show (a sentence under a picture, a word under a cover) */
  function peekWire(){ document.querySelectorAll('[data-peek]').forEach(b => { const k = 'pk:' + b.dataset.peek; if(CM.st[k]) b.classList.add('open'); b.onclick = e => { if(e.target.closest('input,button.cb-say')) return; b.classList.toggle('open'); CM.st[k] = b.classList.contains('open'); if(b.dataset.w && CM.st[k]) say(b.dataset.w); }; }); }
  /* the child's words typed by the teacher stay while the class is open */
  function inWire(){ document.querySelectorAll('.cb-in,.cb-ta').forEach((x, i) => { const k = 'in:' + pi + ':' + i; if(CM.st[k] != null) x.value = CM.st[k]; x.oninput = () => { CM.st[k] = x.value;
    if(x.classList.contains('yt')) document.querySelectorAll('.cb-in.yt').forEach((y, j) => { if(y !== x){ y.value = x.value; CM.st['in:' + pi + ':' + [...document.querySelectorAll('.cb-in,.cb-ta')].indexOf(y)] = x.value; } }); }; }); }
  const card = (img, body, cls, peek, w) => '<div class="cb-card ' + (cls || '') + '"' + (peek ? ' data-peek="' + h(peek) + '"' : '') + (w ? ' data-w="' + h(w) + '"' : '') + '>' + img + '<div class="cb-ct">' + body + '</div></div>';
  const im = c => '<img class="cb-pic" src="' + pic(c) + '" alt="">';
  /* 3439 (Misty 8 Dec: "these are suitable?"): people and actions show the story's own picture (Lily's mum, not an emoji face); words with no picture (see, like, my) are left out of the picture games */
  const STORYPIC = { hello: 1, mum: 1, dad: 1, grandma: 1, grandpa: 1, brother: 1, run: 1, jump: 1, swim: 1, happy: 1, birthday: 1, night: 1, bath: 1, teeth: 1 }, NOPIC = { see: 1, like: 1, can: 1, this: 1, my: 1, where: 1 };
  const pageOf = (s, w) => s ? s.pages.findIndex(p => new RegExp('\\*' + w + '\\*', 'i').test(p.en)) : -1;
  const wordCard = (w, peek, s) => { const k = STORYPIC[w] ? pageOf(s, w) : -1, p = wp(w); return card(k >= 0 ? '<span class="cb-sc">' + sc(s, k) + '</span>' : p ? '<img class="cb-pic" src="' + p + '" alt="">' : '<span class="cb-nopic">' + h(w.slice(0, 1).toUpperCase()) + '</span>', '<b class="cb-w">' + h(w) + '</b>', 'wd' + (peek ? ' peek' : ''), peek, w); };
  /* the words of a picture game: this story's picture words, topped up to 4 from the stories before it (a quick review) */
  function picWords(s){ const out = []; const add = (x, w) => { if(!NOPIC[w] && !out.some(o => o[0] === w) && (STORYPIC[w] ? pageOf(x, w) >= 0 : wp(w))) out.push([w, x]); };
    s.words.forEach(w => add(s, w[0])); const C = rcList('ey'); for(let i = C.indexOf(s) - 1; i >= 0 && out.length < 4; i--) C[i].words.forEach(w => { if(out.length < 4) add(C[i], w[0]); }); return out; }
  const bigRow = n => '<div class="cb-row six big' + (n <= 4 ? ' r1' : '') + '" style="grid-template-columns:repeat(' + (n === 4 ? 4 : Math.min(3, n)) + ',minmax(0,1fr))">';
  const retell = s => '<div class="cb-row three">' + rk(s).map((k, i) => card('<span class="cb-sc">' + sc(s, k) + '</span>', '<span class="cb-hid">' + h(s.retell[i] || '') + '</span>', 'sca peek', s.id + ':rt' + i)).join('') + '</div>';
  const tip = t => '<p class="cb-tip">' + t + '</p>';

  /* ---------- the five steps of each kind of class ---------- */
  function stepsB(s){ const c = s.cb || {}, P = s.pat || ['', ''];
    return [
      { t: 'Remember the story', zh: '回忆故事', m: 3, p: 'Three pictures from the story. The child tells what happens; tap a picture to show the sentence.',
        html: () => tip('Look at the pictures. Ask: <b>What happens?</b> The child tells you. Tap a picture to show the sentence.') + retell(s) },
      { t: 'Word → phrase → sentence', zh: '词 → 短语 → 句子', m: 5, p: 'Build up from one word to a phrase to a sentence. Then the child builds their own.',
        html: () => { const p = wp(c.lad[0]); return '<div class="cb-two"><div class="cb-lad">' + (p ? '<img class="cb-pic big" src="' + p + '" alt="">' : '') + '<ol><li class="r1">' + h(c.lad[0]) + '</li><li class="r2">' + h(c.lad[1]) + '</li><li class="r3">' + h(c.lad[2]) + '</li></ol></div>'
          + '<div class="cb-lad you"><h3>Your turn · 轮到你了</h3>' + im(c.your[0]) + '<ol><li class="r1">' + h(c.your[1]) + '</li><li class="r2">' + blank(c.your[2], 'yt') + '</li><li class="r3">' + blank(c.your[3], 'yt') + '</li></ol></div></div>' + tip('The child says each line, a bit longer each time. Type the child’s word in the gap: it fills both lines.'); } },
      { t: 'Say it!', zh: '说一说', m: 6, p: 'The key sentence of the story, then four picture cards: the child changes the sentence to match each picture.',
        html: () => '<div class="cb-pat"><b>' + h(P[0]) + '</b><small>' + h(P[1]) + '</small></div><div class="cb-row four">' + c.swap.map((x, i) => card(im(x[0]), '<span class="cb-hid">' + h(x[1]) + '</span>', 'peek', s.id + ':sw' + i)).join('') + '</div>' + tip('Show a picture. The child says the new sentence first; tap the card to check.') },
      { t: 'Change the story', zh: '改编故事', m: 6, p: 'Three what-if cards. The child picks one and tells a new ending; the teacher writes it down.',
        html: () => '<div class="cb-row three">' + c.what.map(x => card(im(x[0]), '<b class="cb-q">' + h(x[1]) + '</b>', 'what')).join('') + '</div><label class="cb-lab">Our new ending · 我们的新结局</label><textarea class="cb-ta" rows="2" placeholder="Type what the child says"></textarea>' },
      { t: 'My sentence', zh: '我的句子', m: 5, p: 'A sentence about the child’s own life. Give stars, then copy the picture for the parents.',
        html: () => '<div class="cb-me">' + blank(c.me) + '</div>' + stars('me', 'Stars for today') + tip('The child finishes the sentence about themselves. Type their words in the gaps, then <b>Copy Picture</b> for the parents.') + '<button class="b bp cb-copy" type="button">Copy Picture for the parents</button>' } ]; }

  function stepsP(s){ const W = s.words.map(w => w[0]), ch = s.chant || [];
    return [
      { t: 'Peek-a-boo cards', zh: '躲猫猫卡片', m: 4, p: 'Each word is hidden under Cuppy. Tap to peek: the child says the word.',
        html: () => { const G = picWords(s); return bigRow(G.length) + G.map((x, i) => wordCard(x[0], s.id + ':pk' + i, x[1])).join('') + '</div>' + tip('Say: <b>Peek-a-boo!</b> Tap a card. The child says the word with you.'); } },
      { t: 'Cuppy says', zh: 'Cuppy 说', m: 6, p: 'Do the actions from the story together. Tap each one when it is done.',
        /* 3439 (Misty 8 Dec: "for a 2-6 y/o this maybe small"): one action at a time, as big as a story page */
        html: () => { const i = CM.st.cs || 0, p = s.pages[i], D = CM.st.csd || {};
          return '<div class="cb-one"><span class="cb-sc">' + sc(s, i) + '</span><div class="cb-oneT"><img class="cb-cup1" src="../games/cuppy/sticker-talk.png" alt=""><b>' + h(p.ask) + '</b>'
            + '<div class="cb-bt"><button type="button" class="b cb-csb"' + (i ? '' : ' disabled') + '>‹</button><button type="button" class="b bp cb-csn">' + (D[i] ? '✓ Done' : 'Done ✓') + (i < s.pages.length - 1 ? ' · next ›' : '') + '</button></div>'
            + '<div class="cb-csd">' + s.pages.map((_, j) => '<button type="button" data-j="' + j + '" class="' + (j === i ? 'on ' : '') + (D[j] ? 'ok' : '') + '">' + (D[j] ? '★' : j + 1) + '</button>').join('') + '</div></div></div>'; },
        wire: () => { const N = s.pages.length, D = CM.st.csd = CM.st.csd || {}, go = j => { CM.st.cs = Math.max(0, Math.min(N - 1, j)); draw(); };
          const n = document.querySelector('.cb-csn'), b = document.querySelector('.cb-csb');
          if(n) n.onclick = () => { const i = CM.st.cs || 0; D[i] = 1; qzFx(Object.keys(D).length === N ? 'done' : 'yes'); toast(Object.keys(D).length === N ? 'cheer' : 'happy', Object.keys(D).length === N ? 'All done!' : 'Well done!', ''); go(i + 1); };
          if(b) b.onclick = () => go((CM.st.cs || 0) - 1);
          document.querySelectorAll('.cb-csd button').forEach(x => x.onclick = () => go(+x.dataset.j)); } },
      { t: 'Chant and clap', zh: '拍手唱一唱', m: 5, p: 'Say the chant, clapping on each dot. Say it slowly, then fast!',
        html: () => '<div class="cb-chant">' + ch.map(l => '<p>' + l.split(/\s+/).map(x => '<span>' + h(x) + '<i></i></span>').join(' ') + '</p>').join('') + '</div><div class="cb-bt"><button class="b bp cb-clap" type="button">Clap along ▶</button><button class="b cb-clap f" type="button">Fast! ▶▶</button></div>' },
      { t: 'Find it!', zh: '找一找', m: 6, p: 'The teacher says a word; the child points to the picture (or taps it).',
        html: () => '<div class="cb-bt"><button class="b bp cb-find" type="button">Say a word 🔊</button><span class="cb-fd" id="cbFd"></span></div>' + (G => bigRow(G.length) + mix(G, seedOf(s.id)).map(x => wordCard(x[0], '', x[1]).replace('class="cb-card wd', 'data-f="' + h(x[0]) + '" class="cb-card wd f')).join(''))(picWords(s)) + '</div>' },
      { t: 'Sticker time', zh: '贴纸时间', m: 4, p: 'Tap each word the child can say: it gets a star sticker. Copy the picture for the parents.',
        html: () => '<div class="cb-row six">' + W.map((w, i) => wordCard(w, '', NOPIC[w] ? null : s).replace('class="cb-card wd', 'data-st="' + i + '" class="cb-card wd st')).join('') + '</div><p class="cb-tip" id="cbSt"></p><button class="b bp cb-copy" type="button">Copy Picture for the parents</button>' } ]; }

  function stepsR(it){ const T = it.set, ey = it.lv === 'ey', W = []; T.forEach(s => s.words.forEach(w => { if(W.indexOf(w[0]) < 0) W.push(w[0]); }));
    const which = mix(T.map((s, i) => ({ s, k: [1, 3, 4][i] })), seedOf(it.id)), Qs = []; T.forEach(s => (s.quiz || []).slice(0, 2).forEach(q => Qs.push(q)));
    return [
      { t: 'Word race', zh: '单词比赛', m: 5, p: 'All the words from the three stories. The child says each one; mark ✓ or ✗.',
        html: () => '<div class="cb-row wr">' + W.map((w, i) => '<div class="cb-chip">' + (wp(w) ? '<img src="' + wp(w) + '" alt="">' : '') + '<b>' + h(w) + '</b>' + mark('wr', i) + '</div>').join('') + '</div>' },
      { t: 'Which story?', zh: '哪个故事？', m: 5, p: 'A picture from each story. The child says which story it comes from.',
        html: () => '<div class="cb-row three">' + which.map((x, i) => card('<span class="cb-sc">' + sc(x.s, x.k) + '</span>', '<div class="cb-ws" data-a="' + x.s.id + '">' + T.map(y => '<button type="button" class="qb" data-id="' + y.id + '">' + h(y.t) + '</button>').join('') + '</div>', 'sca')).join('') + '</div>' },
      { t: ey ? 'Chant again' : 'Say it again', zh: ey ? '再唱一次' : '再说一次', m: 5, p: ey ? 'The three chants, with claps.' : 'The key sentence of each story. The child says it, then changes one word.',
        html: () => '<div class="cb-row three">' + T.map(s => card('<span class="cb-sc">' + sc(s, 0) + '</span>', ey ? '<div class="cb-chant sm">' + (s.chant || []).map(l => '<p>' + h(l) + '</p>').join('') + '</div>' : '<b class="cb-q">' + h((s.pat || [''])[0]) + '</b><small class="cb-zh">' + h((s.pat || ['', ''])[1]) + '</small>', 'sca')).join('') + '</div>' },
      { t: ey ? 'Listen and tap' : 'Quick check', zh: ey ? '听一听，点一点' : '小测验', m: 6, p: 'Two questions from each story.', html: () => quiz(Qs, 'rq'), wire: () => quizWire(Qs, 'rq') },
      { t: 'Retell your favourite', zh: '讲讲你最喜欢的', m: 4, p: 'The child chooses a story and retells it with the pictures.',
        html: () => '<div class="cb-bt">' + T.map(s => '<button type="button" class="b cb-fav' + (CM.st.fav === s.id ? ' bp' : '') + '" data-id="' + s.id + '">' + h(s.t) + '</button>').join('') + '</div>' + (CM.st.fav ? retell(T.find(s => s.id === CM.st.fav)) : tip('Which story do you like best? Tap it.')) } ]; }

  function stepsC(it){ const T = it.set, ey = it.lv === 'ey', r = ss(seedOf(it.id)), W = [], Qs = [];
    T.forEach((s, i) => { const w = s.words[Math.floor(r() * s.words.length)][0]; if(i % 1 === 0 && W.indexOf(w) < 0 && W.length < 10) W.push(w); });
    [1, 3, 5, 7, 9, 11].forEach(i => { const s = T[i % T.length]; if(s && s.quiz && s.quiz.length) Qs.push(s.quiz[Math.floor(r() * s.quiz.length)]); });
    const RD = [T[3], T[9]].filter(Boolean).map(s => ({ s, k: 2 })), SP = ey ? [T[1], T[6], T[10]].filter(Boolean).map(s => s.pages[2].ask) : [T[2], T[7], T[11]].filter(Boolean).map(s => s.cb ? s.cb.me : '');
    return [
      { t: 'Words', zh: '单词', m: 6, p: 'Ten words from the level. The child says each one; mark ✓ or ✗.',
        html: () => '<div class="cb-row wr">' + W.map((w, i) => '<div class="cb-chip">' + (wp(w) ? '<img src="' + wp(w) + '" alt=""><b class="cb-hid on">' + h(w) + '</b>' : '<b>' + h(w) + '</b>') + mark('cw', i) + '</div>').join('') + '</div>' + tip(ey ? 'Point to the picture. The child says the word.' : 'The child says the word. For a picture, say it before you look at the word.') },
      { t: ey ? 'Look and say' : 'Read a page', zh: ey ? '看一看，说一说' : '读一页', m: 6, p: ey ? 'Two pictures from the stories. The child says what they see.' : 'Two pages from the stories. The child reads; give stars.',
        html: () => '<div class="cb-row ' + (ey ? 'two' : 'one') + '">' + RD.map((x, i) => card('<span class="cb-sc">' + sc(x.s, x.k) + '</span>', (ey ? '' : '<div class="cb-rd">' + wd(x.s.pages[x.k].en) + '</div>') + stars('rd' + i), 'sca' + (ey ? '' : ' hz'))).join('') + '</div>' },
      { t: ey ? 'Listen and tap' : 'Listen and answer', zh: ey ? '听一听，点一点' : '听一听，答一答', m: 6, p: 'Six questions from across the level. The first try counts.', html: () => quiz(Qs, 'cq'), wire: () => quizWire(Qs, 'cq') },
      { t: ey ? 'Cuppy says' : 'Speak', zh: ey ? 'Cuppy 说' : '说一说', m: 5, p: ey ? 'Three actions. Mark ✓ when the child does it.' : 'Three sentences about the child’s own life. Give stars.',
        html: () => '<div class="cb-sp">' + SP.map((x, i) => '<div class="cb-spi"><b>' + (i + 1) + '</b>' + (ey ? '<span>' + h(x) + '</span>' + mark('sp', i) : '<span>' + blank(x) + '</span>' + stars('sp' + i)) + '</div>').join('') + '</div>' },
      { t: 'Result', zh: '结果', m: 2, p: 'The score for each part. The child is ready for the certificate at 60% or more.', html: () => result(it, W.length, Qs.length, RD.length, SP.length, ey) } ]; }

  function score(it, nw, nq, nr, ns, ey){ const st = CM.st, sum = o => Object.values(o || {}).reduce((a, b) => a + (+b || 0), 0);
    const P = [['Words', sum(st.cw), nw], [ey ? 'Look and say' : 'Reading', [...Array(nr)].reduce((a, _, i) => a + (st['rd' + i] || 0), 0), nr * 3], ['Questions', sum(st.cq), nq],
      [ey ? 'Actions' : 'Speaking', ey ? sum(st.sp) : [...Array(ns)].reduce((a, _, i) => a + (st['sp' + i] || 0), 0), ey ? ns : ns * 3]];
    const got = P.reduce((a, p) => a + p[1], 0), all = P.reduce((a, p) => a + p[2], 0); return { P, pc: all ? Math.round(got / all * 100) : 0 }; }
  function result(it, nw, nq, nr, ns, ey){ const R = score(it, nw, nq, nr, ns, ey), ok = R.pc >= 60, l = RCL.find(x => x[0] === it.lv);
    try{ if(rcStu) localStorage.setItem('coe.rc.chk.' + rcStu.code + '.' + it.lv, JSON.stringify({ pc: R.pc, at: Date.now() })); }catch(e){}
    return '<div class="cb-res"><div class="cb-pc' + (ok ? ' ok' : '') + '">' + R.pc + '%</div><div><h3>' + (ok ? 'Ready for the certificate! · 可以领证书了！' : 'Practise a little more · 再练一练') + '</h3><table>' + R.P.map(p => '<tr><td>' + h(p[0]) + '</td><td><b>' + p[1] + '</b> of ' + p[2] + '</td></tr>').join('') + '</table>'
      + tip(ok ? 'Next class: the certificate for ' + h(l[1]) + '.' : 'Tip: open the review classes again for the stories the child found hard, then try the check again.') + '</div></div>'; }

  function stepsZ(it){ const T = it.set, l = RCL.find(x => x[0] === it.lv);
    return [
      { t: 'Look back', zh: '回顾', m: 5, p: 'All the stories of the level. The child points to the one they like best.',
        html: () => '<div class="cb-row six sm">' + T.map(s => '<button type="button" class="cb-cv' + (CM.st.fav === s.id ? ' on' : '') + '" data-id="' + s.id + '"><span class="cb-sc">' + sc(s, 0) + '</span><b>' + s.course[1] + ' · ' + h(s.t) + '</b></button>').join('') + '</div>' + tip('Ask: <b>Which story do you like best? Why?</b> Tap it.') },
      { t: 'Show what you know', zh: '展示一下', m: 8, p: 'The child retells the story they like best, with the pictures.',
        html: () => { const s = T.find(x => x.id === CM.st.fav) || T[0]; return '<h3 class="cb-h3">' + h(s.t) + '</h3>' + retell(s); } },
      { t: 'Certificate', zh: '证书', m: 12, p: 'The certificate with the child’s name. Copy the picture for the parents.',
        html: () => '<div class="cb-cw"><img class="cb-certimg" id="cbCert" alt="Certificate"><button class="b bp" id="cbCertCp" type="button">Copy the certificate for the parents</button></div>',
        wire: () => certWire(it, l) } ]; }
  /* 3440 (Misty 8 Dec: "can it also follow our milestone template? but aligned with Cuppy's Program"): the same layout as the app's Learning
     Milestone Certificate (cream paper, one thin line in the level colour, the official logo, Presented to, the name, the level, a two-line
     message in English then Chinese, the shared closing, the cup badge, the date and Misty's signature). Copy copies the certificate only. */
  const LVC = { ey: { col: '#D9822B', zh: '启蒙级', age: 'Early Years (ages 2–6)', title: 'Little Reader', tzh: '小小阅读者',
      en: 'You listened, pointed, sang and said your first English words with a big smile.', z: '你认真听、开心指、快乐唱，还勇敢地说出了第一批英语单词。' },
    s: { col: '#13A3AD', zh: '入门级', age: 'Starters · Pre-A1', title: 'Story Starter', tzh: '故事小达人',
      en: 'You read twelve stories and learned to say your own sentences about them.', z: '你读完了十二个故事，还学会了用自己的句子来表达。' },
    m: { col: '#8E5BA8', zh: '进阶级', age: 'Movers · A1', title: 'Story Explorer', tzh: '故事探索者',
      en: 'You read twelve stories, retold them in your own words, and even changed their endings.', z: '你读完了十二个故事，能用自己的话复述，还能改编故事的结局。' },
    f: { col: '#2F7D4F', zh: '提高级', age: 'Flyers · A2', title: 'Confident Reader', tzh: '自信阅读者',
      en: 'You read twelve longer stories and shared your own ideas in clear English.', z: '你读完了十二个更长的故事，并能用清楚的英语表达自己的想法。' } };
  const CLOSE = ['Thank you for being a valued part of our learning community.', '感谢你成为一杯英语学习社群中珍贵的一员。'];
  const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const loadImg = u => new Promise(ok => { if(!u) return ok(null); const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = u; });
  let SIG;   /* Misty's saved signature, as on the milestone certificates (left out if this computer can't read it) */
  async function sig(){ if(SIG !== undefined) return SIG; SIG = null; try{ if(!TOKEN) return null;
      const r = await (await fetch('https://rlxkiahqjsabopmuhern.supabase.co/functions/v1/coe', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ op: 'docs', token: TOKEN, keys: ['sys:memosig'] }) })).json();
      const d = r && r.ok && r.docs && r.docs['sys:memosig'], m = d && d.data, src = m && (m.misty || (m.t && m.t.misty)); if(src) SIG = await loadImg(src); }catch(e){} return SIG; }
  const wrapT = (x, t, w) => { const cjk = /[　-鿿＀-￯]/.test(t), parts = cjk ? [...t] : t.split(' '), out = []; let cur = '';
    parts.forEach(pt => { const nx = cur ? (cjk ? cur + pt : cur + ' ' + pt) : pt; if(x.measureText(nx).width > w && cur){ out.push(cur); cur = pt; } else cur = nx; }); if(cur) out.push(cur); return out; };
  async function certCanvas(it){ const L = LVC[it.lv], col = L.col, W = 1600, H = 1130, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const name = (rcStu && rcStu.student) || stu() || 'Our Star Reader', d = new Date();
    let pc = null; try{ const o = JSON.parse(localStorage.getItem('coe.rc.chk.' + (rcStu ? rcStu.code : '') + '.' + it.lv) || 'null'); if(o) pc = o.pc; }catch(e){}
    try{ await document.fonts.load('400 60px "COE Card Fredoka"'); await document.fonts.load('600 30px Inter'); }catch(e){}
    const F = 'Inter, "PingFang SC", "Microsoft YaHei", sans-serif', B = '"COE Card Fredoka", "Fredoka One", Fredoka, Inter, sans-serif';
    x.fillStyle = '#FFFDF8'; x.fillRect(0, 0, W, H); x.fillStyle = col; x.globalAlpha = .05; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
    x.strokeStyle = col; x.lineWidth = 4; x.strokeRect(40, 40, W - 80, H - 80);
    const logo = await loadImg('../reader/logo.png'), cup = await loadImg('../cup.png'), sg = await sig(); x.textAlign = 'center';
    if(logo){ const lw = 360, lh = Math.round(logo.height * lw / logo.width); x.imageSmoothingQuality = 'high'; x.drawImage(logo, W / 2 - lw / 2, 88, lw, lh); }
    const T1 = (t, f, cl, y) => { x.font = f + ' ' + (/\bB$/.test(f) ? B : F); x.fillStyle = cl; x.fillText(t, W / 2, y); };
    x.font = '400 56px ' + B; x.fillStyle = '#2B2253'; x.fillText('Reading Course Certificate', W / 2, 268); T1('分级绘本阅读证书', '500 26px', '#6F6B85', 306);
    T1('Presented to', '400 24px', '#6F6B85', 350); T1('颁发给', '400 22px', '#8C88A3', 380);
    x.font = '400 80px ' + B; x.fillStyle = col; x.fillText(name, W / 2, 458);
    x.strokeStyle = '#E2DFEA'; x.lineWidth = 2; x.beginPath(); x.moveTo(W / 2 - 330, 500); x.lineTo(W / 2 + 330, 500); x.stroke();
    T1('Cuppy’s Reading Course · ' + L.age, '600 22px', '#6F6B85', 538); T1('Cuppy 分级绘本阅读 · ' + L.zh, '500 20px', '#8C88A3', 566);
    T1(L.title, '700 30px', col, 608); T1(L.tzh, '600 24px', col, 640);
    let y = 686; x.font = 'italic 400 22px ' + F;
    ['Congratulations on finishing Cuppy’s Reading Course · ' + L.age.split(' (')[0] + '!', L.en].forEach(t => wrapT(x, t, 1220).forEach(l => { T1(l, 'italic 400 22px', '#2B2253', y); y += 31; }));
    y += 8; x.font = '400 21px ' + F; wrapT(x, '祝贺' + (rcStu && rcStu.student ? name + '同学' : '你') + '完成Cuppy分级绘本阅读·' + L.zh + '！' + L.z, 1220).forEach(l => { T1(l, '400 21px', '#4C4868', y); y += 31; });
    y += 10; T1(CLOSE[0], '500 20px', '#6F6B85', y); T1(CLOSE[1], '400 19px', '#8C88A3', y + 28);
    const by = Math.max(y + 86, 906); x.beginPath(); x.arc(W / 2, by, 40, 0, Math.PI * 2); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 5; x.strokeStyle = col; x.stroke();
    if(cup){ const t = document.createElement('canvas'); t.width = 46; t.height = 53; const g = t.getContext('2d'); g.drawImage(cup, 0, 0, 46, 53); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 46, 53); x.drawImage(t, W / 2 - 23, by - 28); }
    T1(L.title + ' Badge', '700 22px', col, by + 70); T1(L.tzh + '徽章', '600 20px', col, by + 98);
    x.strokeStyle = '#CFCBDA'; x.lineWidth = 2; x.beginPath(); x.moveTo(W - 440, 978); x.lineTo(W - 150, 978); x.stroke(); x.beginPath(); x.moveTo(150, 978); x.lineTo(440, 978); x.stroke();
    if(sg){ const S = 6, c2 = document.createElement('canvas'); c2.width = sg.width * S; c2.height = sg.height * S; const g = c2.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c2.width, c2.height); g.imageSmoothingQuality = 'high'; try{ g.filter = 'blur(' + (S * .5) + 'px)'; }catch(e){} g.drawImage(sg, 0, 0, c2.width, c2.height); try{ g.filter = 'none'; }catch(e){}
      const dd = g.getImageData(0, 0, c2.width, c2.height), a = dd.data, sm = (e0, e1, v) => { const t = Math.max(0, Math.min(1, (v - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
      for(let i = 0; i < a.length; i += 4){ const lum = a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11, dk = (255 - lum) / 255; a[i] = 26; a[i + 1] = 35; a[i + 2] = 92; a[i + 3] = Math.round(255 * sm(.2, .45, dk)); }
      g.putImageData(dd, 0, 0); const sh = 104, sw = Math.min(310, c2.width * sh / c2.height); x.save(); x.translate(W - 295, 978 - sh / 2 + 4); x.rotate(-0.05); x.drawImage(c2, -sw / 2, -sh / 2, sw, sh); x.restore(); }
    x.textAlign = 'left'; x.fillStyle = '#2B2253'; x.font = '600 24px ' + F; x.fillText(d.getDate() + ' ' + MN[d.getMonth()] + ' ' + d.getFullYear(), 150, 1012);
    x.fillStyle = '#8C88A3'; x.font = '400 20px ' + F; x.fillText('12 stories · 30 classes' + (pc != null ? ' · level check ' + pc + '%' : ''), 150, 1042);
    x.textAlign = 'right'; x.fillStyle = '#2B2253'; x.font = '600 24px ' + F; x.fillText('Misty Dagyapen', W - 150, 1012); x.fillStyle = '#8C88A3'; x.font = '400 20px ' + F; x.fillText('President, CupOfEnglish', W - 150, 1042);
    return c; }
  async function certWire(it){ const im = $('cbCert'), b = $('cbCertCp'); if(!im) return; const cv = certCanvas(it); try{ im.src = (await cv).toDataURL('image/png'); }catch(e){}
    if(b) b.onclick = async () => { const r = await CoeCopy.pic(cv, { name: 'Certificate ' + ((rcStu && rcStu.student) || '') }); toast(r === 'copied' ? 'cheer' : 'think', CoeCopy.say(r), ''); }; }

  function steps(){ return !CM ? [] : CM.k === 'B' ? stepsB(CM.s) : CM.k === 'P' ? stepsP(CM.s) : CM.k === 'R' ? stepsR(CM) : CM.k === 'C' ? stepsC(CM) : CM.k === 'Z' ? stepsZ(CM) : []; }

  /* ---------- the class screen ---------- */
  let CLAP = 0;
  function draw(){ const P = steps(), N = P.length; if(pi >= N) pi = N - 1; const x = P[pi], last = pi === N - 1, K = KIND[CM.k];
    $('tm').textContent = 'Step ' + (pi + 1) + ' of ' + N + ' · ' + x.t + ' · ' + x.m + ' min'; $('pgU').style.width = Math.round((pi + 1) / N * 100) + '%';
    $('dots').innerHTML = P.map((_, i) => '<i class="' + (i === pi ? 'on' : '') + '"></i>').join('');
    $('bk').disabled = pi === 0; $('nx').style.visibility = last ? 'hidden' : ''; $('nx').textContent = pi === N - 2 ? 'Finish ✓' : 'Next ›'; $('ct7').textContent = 'Step ' + (pi + 1) + ' of ' + N; $('nm').textContent = CM.t;
    clearInterval(CLAP);
    $('stage').innerHTML = '<div class="cb" style="width:100%">' + (last ? rcEnd() : '') + '<div class="cb-hd"><span class="cb-k" style="background:' + K[1] + '">' + h(K[0]) + '</span><h2>' + h(x.t) + ' <small>' + h(x.zh || '') + '</small></h2><span class="cb-tt">' + h(CM.k === 'B' || CM.k === 'P' ? CM.s.t : CM.t) + '</span></div><div class="cb-bd">' + x.html() + '</div></div>';
    if(x.wire) x.wire(); peekWire(); starsWire(); markWire(); inWire(); if(last) rcWire();
    document.querySelectorAll('.cb .cb-say').forEach(b => b.onclick = () => say(b.dataset.w));
    document.querySelectorAll('.cb-copy').forEach(b => b.onclick = () => { copyMenu(); $('cp1').click(); });
    document.querySelectorAll('.cb-fav,.cb-cv').forEach(b => b.onclick = () => { CM.st.fav = b.dataset.id; draw(); });
    document.querySelectorAll('.cb-ws').forEach(w => w.querySelectorAll('.qb').forEach(b => b.onclick = () => { if(w.classList.contains('done')) return; if(b.dataset.id === w.dataset.a){ b.classList.add('ok'); w.classList.add('done'); qzFx('yes'); toast('happy', 'Yes!', ''); } else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); qzFx('no'); } }));
    document.querySelectorAll('.cb-clap').forEach(b => b.onclick = () => { clearInterval(CLAP); const S2 = [...document.querySelectorAll('.cb-chant span')]; let i = 0; S2.forEach(y => y.classList.remove('on'));
      CLAP = setInterval(() => { S2.forEach(y => y.classList.remove('on')); if(i >= S2.length){ clearInterval(CLAP); return; } S2[i++].classList.add('on'); }, b.classList.contains('f') ? 380 : 720); });
    const fb = document.querySelector('.cb-find'); if(fb){ const F = CM.st.found = CM.st.found || {}; let tg = CM.st.tg || '';
      const paint = () => { document.querySelectorAll('[data-f]').forEach(c => c.classList.toggle('ok', !!F[c.dataset.f])); $('cbFd').textContent = tg ? 'Find: ' + tg : Object.keys(F).length ? Object.keys(F).length + ' found' : ''; };
      fb.onclick = () => { const left = [...document.querySelectorAll('[data-f]')].map(c => c.dataset.f).filter(w => !F[w]); if(!left.length){ toast('cheer', 'All found!', ''); return; } tg = CM.st.tg = left[Math.floor(Math.random() * left.length)]; say(tg); paint(); };
      document.querySelectorAll('[data-f]').forEach(c => c.onclick = () => { if(!tg) return; if(c.dataset.f === tg){ F[tg] = 1; tg = CM.st.tg = ''; qzFx('yes'); toast('happy', 'You found it!', ''); } else { c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); qzFx('no'); } paint(); }); paint(); }
    const stk = document.querySelectorAll('[data-st]'); if(stk.length){ const G = CM.st.stk = CM.st.stk || {}; const paint = () => { stk.forEach(c => c.classList.toggle('got', !!G[c.dataset.st])); const n = Object.keys(G).filter(k => G[k]).length; $('cbSt').textContent = n ? (rcStu ? rcStu.student : 'The child') + ' can say ' + n + ' of ' + stk.length + ' words! ★' : 'Tap each word the child can say.'; };
      stk.forEach(c => c.onclick = () => { G[c.dataset.st] = !G[c.dataset.st]; if(G[c.dataset.st]){ say(c.querySelector('.cb-w').textContent); qzFx('yes'); } paint(); }); paint(); }
    ink(); }

  /* the Reading Course tab: the 30 classes in order */
  function grid(lv){ const Q = seq(lv), nx = rcStu ? Q.find(x => !rcDone[x.id]) : null;
    return Q.map(x => { const d = rcDone[x.id], isN = nx && nx.id === x.id, K = KIND[x.k], s = x.s;
      const ph = x.k === 'A' || x.k === 'B' || x.k === 'P' ? (window.COE_SCENES && COE_SCENES[s.id] ? (COE_SCENE.one || COE_SCENE.html)(COE_SCENES[s.id][x.k === 'A' ? 0 : 5] || COE_SCENES[s.id][0]) : '')
        : '<span class="cb-big" style="--kc:' + K[1] + '"><img src="../games/cuppy/' + (x.k === 'Z' ? 'sticker-happy' : x.k === 'C' ? 'sticker-think' : 'sticker-talk') + '.png' + (x.k === 'C' ? '?v=2' : '') + '" alt=""></span>';
      const sub = x.k === 'A' ? 'Read the story' : x.k === 'B' ? 'Words, phrases, sentences, a new ending' : x.k === 'P' ? 'Peek-a-boo, actions, chant, find it' : x.k === 'R' ? x.set.map(y => y.t).join(' · ') : x.k === 'C' ? 'Words, reading, questions, speaking' : 'Look back, retell, certificate';
      return '<button class="card rcc cb-g' + (d ? ' done' : '') + (isN ? ' next' : '') + (x.k !== 'A' ? ' k' + x.k : '') + '" data-q="' + x.id + '"><span class="ph">' + ph + '<b class="rcno">' + x.n + '</b><span class="cb-kb" style="background:' + K[1] + '">' + h(K[0]) + '</span>' + (d ? '<span class="rctk">✓ Done · ' + esc(rcDay(d)) + '</span>' : isN ? '<span class="rctk nx">Next</span>' : '') + '</span><span class="tx"><span class="t">' + h(x.k === 'B' || x.k === 'P' || x.k === 'A' ? s.t : x.t) + '</span><span class="src" style="font-size:12px">Class ' + x.n + ' of ' + Q.length + '</span><span class="ls"><span>' + h(sub) + '</span><span class="m">25 min</span></span></span></button>'; }).join(''); }

  /* 3441 (Misty 8 Dec: "improve our visual ... layout"): the Reading Course as a path. Each story is one card with its two classes
     (read it, then use it); the review closes each set of three; the level check and the certificate end the level. 30 classes, 12 cards. */
  function path(lv){ const Q = seq(lv), nx = rcStu ? Q.find(x => !rcDone[x.id]) : null, done = Q.filter(x => rcDone[x.id]).length, K = KIND;
    const cls = x => { const d = rcDone[x.id], isN = nx && nx.id === x.id;
      return '<span role="button" tabindex="0" class="rp-c' + (d ? ' done' : '') + (isN ? ' next' : '') + '" data-q="' + x.id + '"><b>' + (d ? '✓' : x.n) + '</b><span>' + h(x.k === 'A' ? 'Read the story' : K[x.k][0]) + '</span>' + (d ? '<small>' + esc(rcDay(d)) + '</small>' : isN ? '<small>Next</small>' : '') + '</span>'; };
    const card = (a, b) => { const s = a.s, P = window.COE_SCENES && COE_SCENES[s.id];
      return '<div class="rp-s' + (rcDone[a.id] && rcDone[b.id] ? ' fin' : '') + '"><span class="rp-cv">' + (P ? (COE_SCENE.one || COE_SCENE.html)(typeof coverOf === 'function' ? coverOf(s) : P[0]) : '') + '<i>Story ' + s.course[1] + '</i></span><div class="rp-tx"><h4>' + h(s.t) + '</h4><p>' + h(s.words.slice(0, 4).map(w => w[0]).join(' · ')) + '</p><div class="rp-cs">' + cls(a) + cls(b) + '</div></div></div>'; };
    const bar = (x, txt) => { const d = rcDone[x.id], isN = nx && nx.id === x.id;
      return '<div class="rp-b k' + x.k + (d ? ' done' : '') + (isN ? ' next' : '') + '" role="button" tabindex="0" data-q="' + x.id + '"><img src="../games/cuppy/' + (x.k === 'Z' ? 'sticker-happy' : x.k === 'C' ? 'sticker-think' : 'sticker-talk') + '.png' + (x.k === 'C' ? '?v=2' : '') + '" alt=""><b>' + (d ? '✓' : x.n) + '</b><div><strong>' + h(x.t) + '</strong><span>' + h(txt) + '</span></div>' + (d ? '<em>Done · ' + esc(rcDay(d)) + '</em>' : isN ? '<em class="n">Next</em>' : '<em class="m">25 min</em>') + '</div>'; };
    let o = '<div class="rp-pr"><div class="rp-pb"><u style="width:' + Math.round(done / Q.length * 100) + '%"></u></div><span>' + (rcStu ? h(rcStu.student) + ': ' + done + ' of ' + Q.length + ' classes done' : '30 classes · choose a student to keep the ticks') + '</span></div>';
    for(let u = 0; u < 4; u++){ const part = Q.filter(x => x.s && x.s.course && x.k !== 'R' && x.k !== 'C' && x.k !== 'Z' && Math.floor((x.s.course[1] - 1) / 3) === u), R = Q.find(x => x.k === 'R' && x.r === u + 1);
      o += '<div class="rp-u"><h5>Part ' + (u + 1) + ' · Stories ' + (u * 3 + 1) + '–' + (u * 3 + 3) + '</h5><div class="rp-g">';
      for(let i = 0; i < part.length; i += 2) o += card(part[i], part[i + 1]);
      o += '</div>' + (R ? bar(R, 'Words, pictures and questions from ' + R.set.map(y => y.t).join(', ')) : '') + '</div>'; }
    const C = Q.find(x => x.k === 'C'), Z = Q.find(x => x.k === 'Z');
    return '<div class="rp">' + o + '<div class="rp-u end">' + bar(C, 'Words, reading, questions and speaking · 60% to pass') + bar(Z, 'Look back, retell the favourite story, and the certificate') + '</div></div>'; }
  const css = document.createElement('style'); css.textContent = ''
    + '.cb{display:flex;flex-direction:column;gap:14px;padding:16px 40px 20px;overflow-y:auto;overflow-x:hidden;align-self:stretch;min-height:0;box-sizing:border-box}'
    + '.cb .rcend{margin:0}.cb-hd{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.cb-hd h2{margin:0;font:400 clamp(28px,2.6vw,44px)/1.15 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-hd h2 small{font:600 .5em/1 inherit;color:#6B6880;margin-left:6px;font-family:inherit}'
    + '.cb-k{color:#fff;font-weight:700;font-size:14px;border-radius:999px;padding:5px 12px}.cb-tt{margin-left:auto;color:#6B6880;font-size:15px}'
    + '.cb>*,.cb-bd>*,.cb-card>*,.cb-ct>*{flex:none}.cb-bd{display:flex;flex-direction:column;gap:14px}.cb-tip{margin:0;color:#4A4560;font-size:clamp(15px,1.15vw,19px)}'
    + '.cb-row{display:grid;gap:clamp(10px,1.2vw,20px)}.cb-row.three{grid-template-columns:repeat(3,minmax(0,1fr))}.cb-row.four{grid-template-columns:repeat(4,minmax(0,1fr))}.cb-row.two{grid-template-columns:repeat(2,minmax(0,1fr))}.cb-row.six{grid-template-columns:repeat(auto-fill,minmax(clamp(150px,13vw,220px),1fr))}.cb-row.six.sm{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}'
    + '.cb-card{position:relative;background:#fff;border:2px solid #ECE9F3;border-radius:22px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;cursor:default}.cb-card[data-peek],.cb-card[data-f],.cb-card[data-st]{cursor:pointer}'
    + '.cb-pic{width:clamp(80px,7.5vw,140px);height:clamp(80px,7.5vw,140px);object-fit:contain}.cb-pic.big{width:clamp(110px,10vw,180px);height:clamp(110px,10vw,180px)}.cb-nopic{width:clamp(80px,7.5vw,140px);height:clamp(80px,7.5vw,140px);display:flex;align-items:center;justify-content:center;font:400 clamp(48px,4.5vw,84px) "COE Card Fredoka","Fredoka One",sans-serif;color:#D9822B;background:#FFF6D8;border-radius:20px}'
    + '.cb-sc{display:block;width:100%;aspect-ratio:4/3;border-radius:14px;overflow:hidden;position:relative}.cb-sc>*{width:100%;height:100%}.cb-sc .sayb{display:none}'
    + '.cb-ct{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%}.cb-w{font:400 clamp(24px,2.1vw,38px)/1.1 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-q{font:400 clamp(19px,1.55vw,28px)/1.25 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-zh{color:#6B6880;font-size:15px}'
    + '.cb-hid{font:400 clamp(19px,1.55vw,28px)/1.25 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253;visibility:hidden}.cb-card.open .cb-hid,.cb-hid.on{visibility:visible}.cb-card.peek:not(.open)::after{content:"Tap";position:absolute;right:10px;bottom:8px;font-size:12px;color:#8A86A0}'
    + '.cb-card.wd.peek:not(.open) .cb-pic,.cb-card.wd.peek:not(.open) .cb-nopic,.cb-card.wd.peek:not(.open) .cb-w{visibility:hidden}.cb-card.wd.peek:not(.open){background:#FFF6D8 url(../games/cuppy/sticker-happy.png) center 30%/58% no-repeat;border-color:#F2C14E}'
    + '.cb-card.act.open{border-color:#2F7D4F;background:#F2FAF5}.cb-card.act .cb-hid{visibility:visible}.cb-cup{width:44px;height:44px;position:absolute;left:8px;top:8px}'
    + '.cb-card.ok{border-color:#2F7D4F;background:#F2FAF5}.cb-card.no{animation:qzShake .4s}.cb-card.st.got{border-color:#F2C14E;background:#FFFBF0}.cb-card.st.got::before{content:"★";position:absolute;right:10px;top:6px;font-size:34px;color:#F2B01E}'
    + '.cb-two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(14px,2vw,30px)}.cb-lad{background:#fff;border:2px solid #ECE9F3;border-radius:22px;padding:16px 20px;display:flex;flex-direction:column;align-items:center}.cb-lad.you{border-color:#D9C6E6;background:#FBF7FD}.cb-lad h3{margin:0 0 6px;color:#8E5BA8;font-size:18px}'
    + '.cb-lad ol{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center;font-family:"COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-lad .r1{font-size:clamp(28px,2.4vw,44px)}.cb-lad .r2{font-size:clamp(26px,2.2vw,40px)}.cb-lad .r3{font-size:clamp(24px,2vw,36px);background:#FFE9A8;border-radius:12px;padding:2px 12px}'
    + '.cb-in{font:inherit;color:#8E5BA8;border:0;border-bottom:3px dashed #B48BCB;background:transparent;width:5.5em;text-align:center;padding:0 2px}.cb-in:focus{outline:none;border-bottom-style:solid}'
    + '.cb-pat{background:#F2FAF5;border:2px solid #CFEBDB;border-radius:22px;padding:14px 20px;display:flex;flex-direction:column}.cb-pat b{font:400 clamp(30px,2.8vw,50px)/1.2 "COE Card Fredoka","Fredoka One",sans-serif;color:#1F5F45}.cb-pat small{color:#4A6B5C;font-size:17px}'
    + '.cb-lab{font-weight:700;color:#2B2253}.cb-ta{font:400 clamp(22px,1.8vw,32px)/1.3 "COE Card Fredoka","Fredoka One",sans-serif;border:2px solid #D9C6E6;border-radius:16px;padding:10px 14px;resize:vertical;color:#2B2253}'
    + '.cb-me{font:400 clamp(34px,3.2vw,58px)/1.35 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253;background:#fff;border:2px solid #ECE9F3;border-radius:22px;padding:18px 24px}'
    + '.cb-stars{display:flex;align-items:center;gap:6px}.cb-stars span{font-weight:700;margin-right:8px;color:#2B2253}.cb-stars button{font-size:clamp(30px,2.6vw,46px);line-height:1;border:0;background:none;color:#DAD6E4;cursor:pointer;padding:0 2px}.cb-stars button.on{color:#F2B01E}'
    + '.cb-copy{align-self:flex-start}.cb-bt{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.cb-fd{font:400 clamp(24px,2vw,36px) "COE Card Fredoka","Fredoka One",sans-serif;color:#8E5BA8}'
    + '.cb-chant{background:#FFFBF0;border:2px solid #F2C14E;border-radius:22px;padding:14px 22px}.cb-chant p{margin:6px 0;font:400 clamp(34px,3.2vw,58px)/1.3 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-chant span{display:inline-flex;flex-direction:column;align-items:center;border-radius:12px;padding:0 6px;transition:background .15s}.cb-chant span i{width:12px;height:12px;border-radius:50%;background:#F2C14E}.cb-chant span.on{background:#FFE9A8}.cb-chant span.on i{background:#D9822B;transform:scale(1.5)}'
    + '.cb-chant.sm{padding:8px 12px;width:100%;box-sizing:border-box}.cb-chant.sm p{font-size:clamp(18px,1.5vw,26px);margin:2px 0}'
    + '.cb-row.wr{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}.cb-chip{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #ECE9F3;border-radius:16px;padding:8px 10px}.cb-chip img{width:46px;height:46px}.cb-chip b{flex:1;font:400 clamp(19px,1.5vw,26px) "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}'
    + '.cb-mk{display:flex;gap:4px}.cb-mk button{width:34px;height:34px;border-radius:50%;border:1px solid #DAD6E4;background:#fff;cursor:pointer;font-size:16px;color:#8A86A0}.cb-mk button[data-v="1"].on{background:#2F7D4F;color:#fff;border-color:#2F7D4F}.cb-mk button[data-v="0"].on{background:#C2416B;color:#fff;border-color:#C2416B}'
    + '.cb-ws{display:flex;flex-direction:column;gap:6px;width:100%}.cb-ws .qb,.cb-qz .qb{border:2px solid #E4E2EC;background:#fff;border-radius:14px;padding:8px 12px;font:inherit;font-size:clamp(15px,1.2vw,19px);cursor:pointer;color:#2B2253}.cb-ws .qb.ok,.cb-qz .qb.ok{border-color:#2F7D4F;background:#E5F5EC}.cb-ws .qb.no,.cb-qz .qb.no{animation:qzShake .4s;border-color:#E3A1B5}'
    + '.cb-qz{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px}.cb-qz .qz{background:#fff;border:2px solid #ECE9F3;border-radius:20px;padding:12px 16px}.cb-qz .qz p{margin:0 0 10px;font-size:clamp(17px,1.35vw,22px);color:#2B2253}.cb-qz .qz p b{display:inline-flex;width:28px;height:28px;border-radius:50%;background:#13636B;color:#fff;align-items:center;justify-content:center;margin-right:8px;font-size:15px}.cb-qz .qo{display:flex;gap:10px;flex-wrap:wrap}.cb-qz .qz.p .qb{width:clamp(76px,6.4vw,110px);height:clamp(76px,6.4vw,110px);padding:8px}.cb-qz .qz.p .qb img{width:100%;height:100%}.cb-qz .qz.done{border-color:#CFEBDB}.cb-say{border:1px solid #E4E2EC;background:#fff;border-radius:999px;padding:1px 9px;cursor:pointer}'
    + '.cb-sp{display:flex;flex-direction:column;gap:12px}.cb-spi{display:flex;align-items:center;gap:14px;background:#fff;border:2px solid #ECE9F3;border-radius:18px;padding:10px 16px;font:400 clamp(22px,1.9vw,34px)/1.3 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-spi>b{width:36px;height:36px;border-radius:50%;background:#B7791F;color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}.cb-spi>span{flex:1}'
    + '.cb-rd{font:400 clamp(22px,1.9vw,34px)/1.3 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253;text-align:left}.cb-rd .w{background:#FFE9A8;border-radius:6px;padding:0 4px}'
    + '.cb-row.one{grid-template-columns:1fr}.cb-card.hz{flex-direction:row;align-items:center;gap:22px;text-align:left}.cb-card.hz .cb-ct{align-items:flex-start;flex:1}.cb-card.hz .cb-sc{width:min(30vw,26vh*1.333);flex:none}'
    + '.cb-res{display:flex;gap:28px;align-items:center;background:#fff;border:2px solid #ECE9F3;border-radius:22px;padding:20px 26px}.cb-pc{font:400 clamp(60px,6vw,110px)/1 "COE Card Fredoka","Fredoka One",sans-serif;color:#B7791F}.cb-pc.ok{color:#2F7D4F}.cb-res h3{margin:0 0 10px;font-size:clamp(22px,1.8vw,30px);color:#2B2253}.cb-res table{font-size:18px;border-collapse:collapse;margin-bottom:10px}.cb-res td{padding:4px 18px 4px 0}'
    + '.cb-cv{border:2px solid #ECE9F3;background:#fff;border-radius:18px;padding:8px;cursor:pointer;display:flex;flex-direction:column;gap:6px;font:inherit;color:#2B2253;text-align:left}.cb-cv.on{border-color:#C2416B;background:#FFF3F7}.cb-h3{margin:0;font:400 clamp(26px,2.2vw,40px) "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}'
    + '.cb-cert{position:relative;align-self:center;width:min(760px,100%);box-sizing:border-box;background:#FFFDF6;border:10px double #F2C14E;border-radius:26px;padding:14px 30px 12px;text-align:center;color:#2B2253}.cb-cert .cb-logo{height:46px}.cb-cert .k{margin:6px 0 0;letter-spacing:.14em;text-transform:uppercase;color:#B7791F;font-weight:700}.cb-cert h2{margin:6px 0 2px;font:400 clamp(34px,3.2vw,56px)/1.1 "COE Card Fredoka","Fredoka One",sans-serif;color:#C2416B}.cb-cert h3{margin:4px 0;font:400 clamp(24px,2.2vw,36px) "COE Card Fredoka","Fredoka One",sans-serif}.cb-cert p{margin:2px 0;font-size:17px}.cb-cert .zh{color:#6B6880}.cb-cert .tl{margin-top:6px;color:#13636B;font-weight:600}.cb-cf{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:10px;color:#6B6880}.cb-cf img{width:52px;height:52px}'
    + '.cb-cw{display:flex;align-items:flex-end;justify-content:center;gap:18px}.cb-certimg{height:min(51vh,44vw);width:auto;border-radius:6px;box-shadow:0 8px 24px rgba(43,34,83,.14)}'
    + '.cb-card.wd .cb-sc{width:auto;height:clamp(80px,7.5vw,140px)}.cb-row.big .cb-card.wd .cb-sc{height:min(12vw,17vh)}.cb-card.wd.peek:not(.open) .cb-sc{visibility:hidden}'
    + '.cb-row.big.r1 .cb-card.wd .cb-sc{height:min(15vw,34vh)}.cb-row.big.r1 .cb-pic,.cb-row.big.r1 .cb-nopic{width:min(15vw,30vh);height:min(15vw,30vh)}'
    + '.cb-one{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(18px,2.4vw,44px);align-items:center}.cb-one>.cb-sc{border-radius:24px;box-shadow:0 6px 0 #E4E2EC}.cb-oneT{display:flex;flex-direction:column;gap:clamp(14px,2vh,26px);align-items:flex-start}.cb-oneT>b{font:400 clamp(40px,4.2vw,80px)/1.15 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.cb-cup1{width:clamp(70px,6vw,110px);height:auto}.cb-oneT .b{font-size:clamp(18px,1.5vw,26px);padding:12px 22px}.cb-csd{display:flex;gap:8px;flex-wrap:wrap}.cb-csd button{width:clamp(38px,3vw,52px);height:clamp(38px,3vw,52px);border-radius:50%;border:2px solid #E4E2EC;background:#fff;font:700 clamp(16px,1.3vw,22px) inherit;color:#6B6880;cursor:pointer}.cb-csd button.on{border-color:#D9822B;color:#D9822B}.cb-csd button.ok{background:#FFF3D0;color:#F2B01E;border-color:#F2C14E}'
    + '.cb-g .cb-kb{position:absolute;left:10px;bottom:10px;color:#fff;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px}.cb-big{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--kc) 14%,#fff)}.cb-big img{height:70%}'
    + '.cb-row.big{grid-template-columns:repeat(3,minmax(0,1fr))}.cb-row.big .cb-pic,.cb-row.big .cb-nopic{width:min(12vw,17vh);height:min(12vw,17vh)}.cb-row.big .cb-w{font-size:clamp(30px,2.6vw,46px)}'
    + '.rp{grid-column:1/-1;display:flex;flex-direction:column;gap:22px}.rp-pr{display:flex;align-items:center;gap:14px;color:#5A5570;font-weight:600}.rp-pb{flex:1;max-width:420px;height:10px;border-radius:99px;background:#ECEAF2;overflow:hidden}.rp-pb u{display:block;height:100%;background:#2F9E6E;border-radius:99px}'
    + '.rp-u{display:flex;flex-direction:column;gap:12px}.rp-u h5{margin:0;font:700 13px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#00757F}'
    + '.rp-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}'
    + '.rp-s{background:#fff;border:1px solid #E7E5EF;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 2px 0 #ECEAF2}.rp-s.fin{border-color:#BFE5CE}'
    + '.rp-cv{position:relative;display:block;aspect-ratio:4/3;background:#F3F1F8}.rp-cv>.scn{position:absolute;inset:0;width:100%;height:100%;max-height:none;border-radius:0;box-shadow:none}.rp-cv i{position:absolute;left:12px;top:12px;z-index:2;font-style:normal;background:rgba(255,255,255,.94);border-radius:999px;padding:4px 11px;font-size:12px;font-weight:700;color:#2B2253}'
    + '.rp-tx{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px}.rp-tx h4{margin:0;font:400 22px/1.2 "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.rp-tx p{margin:0;font-size:13.5px;color:#8A86A0}'
    + '.rp-cs{display:flex;flex-direction:column;gap:8px;margin-top:6px}.rp-c{display:flex;align-items:center;gap:10px;border:1px solid #E4E2EC;border-radius:14px;padding:8px 12px;cursor:pointer;font-weight:600;color:#2B2253;background:#FBFAFD}.rp-c:hover{border-color:#13636B;background:#F2FAFA}'
    + '.rp-c b{width:28px;height:28px;border-radius:50%;background:#13636B;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex:none}.rp-c span{flex:1}.rp-c small{font-size:12px;color:#8A86A0;font-weight:600}'
    + '.rp-c.done{background:#F2FAF5;border-color:#CFEBDB}.rp-c.done b{background:#2F9E6E}.rp-c.next{border-color:#F2C14E;background:#FFFBEE;box-shadow:0 0 0 3px #FFF3D6}.rp-c.next small{color:#8A5A00}'
    + '.rp-b{display:flex;align-items:center;gap:14px;border-radius:20px;padding:12px 18px;cursor:pointer;border:1px solid #E4E2EC;background:#fff}.rp-b:hover{border-color:#13636B}.rp-b img{width:52px;height:52px;object-fit:contain}'
    + '.rp-b>b{width:34px;height:34px;border-radius:50%;color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px;flex:none;background:#2F7D4F}.rp-b.kC>b{background:#B7791F}.rp-b.kZ>b{background:#C2416B}'
    + '.rp-b>div{flex:1;display:flex;flex-direction:column}.rp-b strong{font:400 20px "COE Card Fredoka","Fredoka One",sans-serif;color:#2B2253}.rp-b>div span{font-size:13.5px;color:#6B6880}'
    + '.rp-b em{font-style:normal;font-weight:700;font-size:13px;border-radius:999px;padding:4px 12px;background:#E5F6EC;color:#1F7A45}.rp-b em.n{background:#FFF3D6;color:#8A5A00}.rp-b em.m{background:#F1F0F6;color:#6B6880}'
    + '.rp-b.kR{background:#F4FAF6}.rp-b.kC{background:#FFF9EC}.rp-b.kZ{background:#FFF4F7}.rp-b.next{box-shadow:0 0 0 3px #FFF3D6;border-color:#F2C14E}.rp-u.end{flex-direction:row;gap:18px;width:100%}.rp-u.end .rp-b{flex:1 1 0}'
    + '@media(max-width:900px){.rp-g{grid-template-columns:1fr 1fr}.rp-u.end{flex-direction:column}}'
    + '@media(max-width:900px){.cb-row.three,.cb-row.four,.cb-two{grid-template-columns:1fr 1fr}}';
  document.head.appendChild(css);
  return { seq, on, item, go, draw, steps, grid, path, kind: KIND, cur: () => CM };
})();
