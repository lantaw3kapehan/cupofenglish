// Word-level check: every word in a level-claimed Cuppy's Story must be on the Cambridge
// young learners wordlist for that level (or a lower one).
// Allowed besides the list: people's and place names (capitalised mid-sentence), numbers,
// the story's own taught words (its *starred* words and its word list), and the small
// ALLOW list below (each entry has a reason).
// Usage: node tools/check-words.js        (exits 1 on any miss)
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const L = JSON.parse(fs.readFileSync(path.join(__dirname, 'wordlists/yle.json'), 'utf8'));
const w = { window: {} }; vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(root, 'stories/stories.js'), 'utf8'), w);
w.window.COE_SCENES = {}; try { vm.runInContext(fs.readFileSync(path.join(root, 'stories/scenes.js'), 'utf8'), w); } catch (e) { console.log('scenes.js did not load: ' + e.message); process.exit(1); }
const bubbles = id => (w.window.COE_SCENES[id] || []).flatMap((sc, i) => (sc.panels ? sc.panels.flatMap(x => (x.sc && x.sc.i) || []) : (sc.i || [])).filter(it => it && it[0] && it[0].say).map(it => ['picture ' + (i + 1), it[0].say])
  .concat((sc.panels || []).flatMap(x => [x.cap].concat(x.chat ? (x.chat.m || []).map(m => m[1]) : [])).filter(Boolean).map(t => ['picture ' + (i + 1), t])));
const levels = { 'Pre A1': ['S'], 'A1': ['S', 'M'], 'A2': ['S', 'M', 'F'] };
// Grammar words the lists take for granted (pronoun forms, auxiliaries, contractions' parts).
const BASE = 'let i me my mine you your yours he him his she her hers it its we us our ours they them their theirs myself yourself himself herself itself ourselves themselves this that these those am is are was were be been being do does did done have has had having will would can could shall should must may might not no yes a an the and or but so if of to in on at by for with from up down out off over under into onto than then there here what who whom whose which where when why how all some any every each one ones s t d ll re ve n\'t';
const IRR = { went: 'go', gone: 'go', ate: 'eat', eaten: 'eat', saw: 'see', seen: 'see', came: 'come', took: 'take', taken: 'take', gave: 'give', given: 'give', made: 'make', said: 'say', got: 'get', found: 'find', thought: 'think', told: 'tell', knew: 'know', known: 'know', ran: 'run', sat: 'sit', stood: 'stand', felt: 'feel', left: 'leave', put: 'put', let: 'let', began: 'begin', begun: 'begin', brought: 'bring', bought: 'buy', caught: 'catch', taught: 'teach', drew: 'draw', drawn: 'draw', drank: 'drink', drove: 'drive', driven: 'drive', fell: 'fall', fallen: 'fall', flew: 'fly', flown: 'fly', forgot: 'forget', forgotten: 'forget', grew: 'grow', grown: 'grow', heard: 'hear', held: 'hold', hid: 'hide', hidden: 'hide', kept: 'keep', lost: 'lose', met: 'meet', paid: 'pay', read: 'read', rode: 'ride', ridden: 'ride', rang: 'ring', sang: 'sing', sung: 'sing', sent: 'send', slept: 'sleep', spoke: 'speak', spoken: 'speak', spent: 'spend', swam: 'swim', threw: 'throw', thrown: 'throw', understood: 'understand', woke: 'wake', woken: 'wake', won: 'win', wore: 'wear', worn: 'wear', wrote: 'write', written: 'write', broke: 'break', broken: 'break', chose: 'choose', built: 'build', became: 'become', dug: 'dig', fed: 'feed', hung: 'hang', hit: 'hit', hurt: 'hurt', lit: 'light', meant: 'mean', shook: 'shake', shut: 'shut', stuck: 'stick', swept: 'sweep', tore: 'tear', better: 'good', best: 'good', worse: 'bad', worst: 'bad', children: 'child', men: 'man', women: 'woman', feet: 'foot', teeth: 'tooth', mice: 'mouse', people: 'person', sheep: 'sheep', fish: 'fish', geese: 'goose', knives: 'knife', leaves: 'leaf', wolves: 'wolf', shelves: 'shelf' };
// Each needs a reason. Keep this list short.
const ALLOW = {
  mum: 'British spelling of mom (list has mum)', ok: 'OK, spoken', oh: 'interjection', wow: 'interjection', hooray: 'interjection',
  moo: 'animal sound', baa: 'animal sound', quack: 'animal sound', oink: 'animal sound', woof: 'animal sound', meow: 'animal sound', whoosh: 'sound word', splash: 'sound word', bang: 'sound word',
};
const forms = t => {
  const c = [t]; if (IRR[t]) c.push(IRR[t]);
  const add = (s, r = '') => { if (t.endsWith(s) && t.length > s.length + 1) { const b = t.slice(0, -s.length) + r; c.push(b, b + 'e'); if (/(.)\1$/.test(b)) c.push(b.slice(0, -1)); } };
  add('s'); add('es'); add('ies', 'y'); add('ed'); add('d'); add('ied', 'y'); add('ing'); add('er'); add('est'); add('ier', 'y'); add('iest', 'y'); add('ly'); add('ily', 'y'); add("'s"); add('’s');
  return c;
};
const base = new Set(BASE.split(' '));
let bad = 0, checked = 0;
for (const s of w.window.COE_STORIES.list.filter(x => x.own)) {
  const lv = levels[s.lv[1]]; if (!lv || !/YLE|Early/.test(s.lv[0])) continue; checked++;
  const ok = new Set([...base, ...Object.keys(ALLOW)]); lv.forEach(k => L[k].forEach(x => { ok.add(x); x.split(/[\s/-]/).forEach(y => ok.add(y)); }));
  const NUM = { S: 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty', M: 'thirty forty fifty sixty seventy eighty ninety hundred first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth', F: 'thousand twenty-first thirtieth fortieth fiftieth' };
  lv.forEach(k => NUM[k].split(' ').forEach(x => ok.add(x)));
  // names: a capitalised word that is on no list and never written in lower case in this story
  const all = JSON.stringify([s.pages, s.qs, s.retell, s.quiz, s.lesson, s.t, bubbles(s.id)]), names = new Set();
  for (const m of all.matchAll(/\b([A-Z][a-z]+)\b/g)) { const t = m[1].toLowerCase(); if (!lv.some(k => L[k].includes(t)) && !base.has(t) && !new RegExp('\\b' + t + '\\b').test(all)) names.add(t); }
  const taught = new Set((s.topic || []).map(x => x.toLowerCase())); (s.words || []).forEach(p => String(p[0]).toLowerCase().split(/\s+/).forEach(x => taught.add(x)));
  const texts = [];
  s.pages.forEach((p, i) => { String(p.en).replace(/\*([^*]+)\*/g, (m, x) => x.toLowerCase().split(/\s+/).forEach(y => taught.add(y))); texts.push(['page ' + (i + 1), p.en]); if (p.ask) texts.push(['ask ' + (i + 1), p.ask]); });
  (s.qs || []).forEach((q, i) => texts.push(['question ' + (i + 1), q]));
  (s.retell || []).forEach((q, i) => texts.push(['retell ' + (i + 1), q]));
  if(s.cb){ const c = s.cb; texts.push(['class B', [c.lad.join(' '), c.your.slice(1).join(' ').replace(/_+/g, ''), c.swap.map(x => x[1]).join(' '), c.what.map(x => x[1]).join(' '), String(c.me).replace(/_+/g, '')].join(' ')]); }   /* 3436 */
  if(s.pat) texts.push(['key sentence', s.pat[0]]);
  if(s.chant) texts.push(['chant', s.chant.join(' ')]);
  (s.quiz || []).forEach((q, i) => texts.push(['quiz ' + (i + 1), q[0] + ' ' + q[1].filter(o => !/^[0-9a-f]{2,5}(-[0-9a-f]{2,5})*$/.test(o)).join(' ')]));   /* 3432: picture-quiz options are picture codes, not words */
  if (s.lesson) texts.push(['lesson', s.lesson[0]]);
  texts.push(['title', String(s.t).toLowerCase()]); texts.push(...bubbles(s.id));
  const miss = {};
  for (const [where, raw] of texts) {
    const txt = String(raw).replace(/\*/g, '');
    // capitalised words not at a sentence start are names
    const toks = txt.split(/(?<=[.!?“”"]\s*)|\s+/);
    let start = true;
    for (const m of txt.matchAll(/([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ’']*)|([.!?:“”"])/g)) {
      if (m[2]) { start = true; continue; }
      const word = m[1]; const t = word.toLowerCase().replace(/[’']$/, '');
      const isName = /^[A-Z]/.test(word) && !start && t !== 'i';
      start = false;
      if (isName || names.has(t.replace(/[’']s$/, ''))) continue;
      if (/^[A-Z]/.test(word) && /^[A-Z]/.test(word.slice(1))) continue; // acronyms
      const short = { 'won’t': 'will', "won't": 'will', 'can’t': 'can', "can't": 'can' }[t] || t.replace(/n[’']t$/, '').replace(/[’'](s|ll|re|ve|d|m)$/, '');
      const fs2 = forms(t).concat(forms(short));
      if (fs2.some(f => ok.has(f) || taught.has(f))) continue;
      (miss[t] = miss[t] || []).push(where);
    }
  }
  const k = Object.keys(miss);
  if (k.length) { bad += k.length; console.log(`${s.id} (${s.lv.join(' ')}): ` + k.map(x => `${x} [${[...new Set(miss[x])].slice(0, 3).join(', ')}]`).join('; ')); }
}
console.log(bad ? `Word-level check: ${bad} word(s) above level in ${checked} stories` : `Word-level check OK · ${checked} stories on the Cambridge lists`);
process.exit(bad ? 1 : 0);
