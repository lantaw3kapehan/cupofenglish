// 3347 (Misty 5 Dec 12:00): every Story Time picture follows our CLEAN CARTOON style, now and for every story added later.
// Run: node tools/check-stories.js  → fails if a scene uses a face-only animal emoji that has no drawn full-body version,
// or a scene points to a drawing that does not exist.
const fs = require('fs'), vm = require('vm');
const scene = fs.readFileSync(__dirname + '/../stories/scene.js', 'utf8'), scenes = fs.readFileSync(__dirname + '/../stories/scenes.js', 'utf8');
/* 3411: every Story Time file must load: a broken file blanks the whole Story Time screen */
['scene.js', 'scenes.js', 'stories.js'].forEach(f => { try{ new vm.Script(fs.readFileSync(__dirname + '/../stories/' + f, 'utf8'), { filename: f }); }catch(e){ console.log('Story Time file does not load: stories/' + f + ' · ' + e.message); process.exit(1); } });
/* 3411 (Misty 7 Dec): in the Chinese lines, people's names are written in English, the same as in the English line */
{ const w = {}; vm.runInNewContext(fs.readFileSync(__dirname + '/../stories/stories.js', 'utf8'), { window: w }); const badN = [];
  w.COE_STORIES.list.filter(s => s.own).forEach(s => s.pages.forEach((pg, i) => { (pg.en.match(/\b[A-Z][a-z]+\b/g) || []).filter(n => /^(Ben|May|Leo|Mia|Tom|Nina|Sara|Lily|Max|Sam|Emma|Jack|Ana|Alex|Fred|Jane|Harry|Kai|Zara|Teddy|Ella|Noah|Biscuit|Tim|Jim|Lucky|Betty|Robert|Ava|Daniel|Sofia|Ryan|Lena|Chloe|Marcus|Marco|Tan|Kai|Zara)$/.test(n)).forEach(n => { if(pg.zh.indexOf(n) < 0) badN.push(s.id + ' p' + (i + 1) + ' ' + n); }); }));
  if(badN.length){ console.log('Names must stay in English in the Chinese line: ' + badN.join(', ')); process.exit(1); } }
const swap = (scene.match(/const SWAP = \{([^}]*)\}/) || [])[1] || '';
const swapped = new Set([...swap.matchAll(/'([0-9a-f-]+)'/g)].map(m => m[1]));
const drawn = new Set([...scene.matchAll(/^\s{4}(\w+): \(\) =>/gm)].map(m => m[1]));
// Twemoji animal FACES (head only): never show these as a story character
const FACES = ['1f42d','1f439','1f430','1f98a','1f43b','1f43c','1f428','1f42f','1f981','1f42e','1f437','1f438','1f435','1f436','1f431','1f43a','1f984','1f434','1f417','1f43d','1f98c'];
const win = {}; vm.runInNewContext(scenes, { window: win });
let bad = [];
for(const [id, pages] of Object.entries(win.COE_SCENES || {})) [].concat(pages || []).forEach((p, i) => (p.panels ? p.panels.flatMap(x => (x.sc && x.sc.i) || []) : (p.i || [])).forEach(t => {
  const c = t[0];
  if(typeof c === 'string' && FACES.includes(c) && !swapped.has(c)) bad.push(id + ' page ' + (i + 1) + ': face-only emoji ' + c + ' — draw a full-body cartoon and add it to SWAP in stories/scene.js');
  if(c && typeof c === 'object' && c.draw && !drawn.has(c.draw)) bad.push(id + ' page ' + (i + 1) + ': drawing "' + c.draw + '" does not exist');
}));
/* 3424 (Misty 7 Dec: "whatever will be built, it will be our template moving forward"): every Teens story is drawn as comic pages */
{ const w2 = {}; vm.runInNewContext(fs.readFileSync(__dirname + '/../stories/stories.js', 'utf8'), { window: w2 });
  w2.COE_STORIES.list.filter(s => s.own && s.lv && s.lv[0] === 'Teens').forEach(s => { const sc = (win.COE_SCENES || {})[s.id] || [];
    s.pages.forEach((p, i) => { if(!sc[i] || !sc[i].panels) bad.push(s.id + ' page ' + (i + 1) + ': a Teens story page must be a comic page (panels), the Teens picture style'); }); }); }
/* 3428 (Misty 21:21): every page has at least one highlighted word (*word*), so the reader always has a word to learn */
{ const w2 = {}; vm.runInNewContext(fs.readFileSync(__dirname + '/../stories/stories.js', 'utf8'), { window: w2 });
  (w2.COE_STORIES.list || []).forEach(s => s.pages.forEach((p, i) => { if(!/\*[^*]+\*/.test(String(p.en || ''))) bad.push(s.id + ' page ' + (i + 1) + ': no highlighted word — star one word on every page (*word*)'); })); }
if(bad.length){ console.error('Story Time clean-cartoon check FAILED:\n' + bad.join('\n')); process.exit(1); }
console.log('Story Time clean-cartoon check OK · ' + Object.keys(win.COE_SCENES || {}).length + ' stories');
