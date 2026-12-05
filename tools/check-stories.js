// 3347 (Misty 5 Dec 12:00): every Story Time picture follows our CLEAN CARTOON style, now and for every story added later.
// Run: node tools/check-stories.js  → fails if a scene uses a face-only animal emoji that has no drawn full-body version,
// or a scene points to a drawing that does not exist.
const fs = require('fs'), vm = require('vm');
const scene = fs.readFileSync(__dirname + '/../stories/scene.js', 'utf8'), scenes = fs.readFileSync(__dirname + '/../stories/scenes.js', 'utf8');
const swap = (scene.match(/const SWAP = \{([^}]*)\}/) || [])[1] || '';
const swapped = new Set([...swap.matchAll(/'([0-9a-f-]+)'/g)].map(m => m[1]));
const drawn = new Set([...scene.matchAll(/^\s{4}(\w+): \(\) =>/gm)].map(m => m[1]));
// Twemoji animal FACES (head only): never show these as a story character
const FACES = ['1f42d','1f439','1f430','1f98a','1f43b','1f43c','1f428','1f42f','1f981','1f42e','1f437','1f438','1f435','1f436','1f431','1f43a','1f984','1f434','1f417','1f43d','1f98c'];
const win = {}; vm.runInNewContext(scenes, { window: win });
let bad = [];
for(const [id, pages] of Object.entries(win.COE_SCENES || {})) [].concat(pages || []).forEach((p, i) => (p.i || []).forEach(t => {
  const c = t[0];
  if(typeof c === 'string' && FACES.includes(c) && !swapped.has(c)) bad.push(id + ' page ' + (i + 1) + ': face-only emoji ' + c + ' — draw a full-body cartoon and add it to SWAP in stories/scene.js');
  if(c && typeof c === 'object' && c.draw && !drawn.has(c.draw)) bad.push(id + ' page ' + (i + 1) + ': drawing "' + c.draw + '" does not exist');
}));
if(bad.length){ console.error('Story Time clean-cartoon check FAILED:\n' + bad.join('\n')); process.exit(1); }
console.log('Story Time clean-cartoon check OK · ' + Object.keys(win.COE_SCENES || {}).length + ' stories');
