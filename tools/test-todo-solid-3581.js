// 3581 · To do stays still and in one style (Misty 12 Dec 18:19-18:21: colours changing, white space, "trial and error").
// Measured: cards stood loose in older styles for 9-15 s after opening and were re-coloured by older layers.
// Usage: node tools/test-todo-solid-3581.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  const has = (re, m) => { if(!re.test(s)) bad.push(m); };
  has(/<style id="css3581">/, 'the To do style sheet is gone');
  has(/html\.dk3544 body #app #v-mtoday > :is\(#fy2630,[^)]*#td-celebrate[^)]*\)\{display:none!important\}/, 'a loose card can show in its old style again');
  has(/\(function early\(\)\{ try\{ watch\(\); \}catch\(e\)\{\} if\(!mo\) setTimeout\(early, 50\); \}\)\(\);/, 'the desk waits for its 3 s timer again');
  has(/mo = new MutationObserver\(function\(M\)\{ if\(busy \|\| !mgr\(\)\) return;/, 'the watcher lost its management check');
  has(/else if\(nat > 40\)\{ if\(nat !== it\.__mh\)/, 'a card keeps old white space again');
  has(/\.dk-b \.chip:not\(#c3581\)\{background:#fff!important;border:1px solid #E4E2EC!important/, 'chips inside To do lost the one style');
  has(/\.dk-b \.btn\.teal:not\(#b3581\)/, 'buttons inside To do lost the one style');
  has(/const part = F && \(ns < F\.ns \* 0\.95 \|\| nd < F\.nd \* 0\.95\) && performance\.now\(\) < 30000;/, 'Celebrate can be drawn from part-loaded lists again (3582)');
  has(/#fy2630 > \.fyh:not\(:has\(button\)\)\{position:absolute!important/, 'For your decision repeats its heading again (3582)');
  has(/setTimeout\(early, MO \? 300 : 50\); \}\)\(\);   \/\* 3583/, 'Overview can be drawn without For your decision for a moment again (3583)');
  has(/localStorage\.setItem\('coe\.cmg3583', sv\)/, 'Coming up grows after opening again (3583)');
  has(/function whoHtml\(\)\{ if\(!W\) return ''; if\(!W\.length\) return '<div class="card x2178-empty" id="wa2609"/, 'Who asked? stays on checking when nothing is left (3584)');
  has(/el\.classList\.contains\('x-c'\)\)\{ if\(el\.hasAttribute\('title'\)\) el\.removeAttribute\('title'\); return; \}/, 'Overview Trends cards carry a big note again (3585)');
  if(/\.ovc \.x-c:hover/.test(s)) bad.push('Overview Trends cards change when pointed at again (3585)');
  has(/c\.dataset\.t8 = 1; if\(\/\(\^\|;\)\\s\*color\\s\*:\/\.test\(c\.getAttribute\('style'\) \|\| ''\)\) return;/, 'Birthday and New Book chips get re-coloured again (3586)');
  has(/if\(!el && r\[4\] === 'You' && !\(typeof isPres === 'function' && isPres\(\)\)\) return;/, "a President's list shows as checking on Celine's screen again (3587)");
  has(/who: 'Management' \}\);   \/\* 3587/, "Celine sees You on the President's items again (3587)");
  has(/Date\.now\(\) - T0 > 25000 && \(!cd \|\|/, 'an empty open row keeps white space again (3587)');
  has(/\.dk-b \.chip\.k3586-bday:not\(#c3586\)/, 'Celebrate chips can change colour again (3586)');
  has(/if\(!el && \(PRES\[r\[0\]\] \|\| \(TDAT && Date\.now\(\) - TDAT > 25000\)\)\)/, 'a list that removed its card keeps an old row that cannot open (3588)');
  if(/\['td-ref', 'routine'/.test(s)) bad.push('Package deadlines is back in the desk with nothing to open (3588)');
  if(/var REG = \[/.test(s)){ const ids = (s.match(/var REG = \[([^]*?)\];/) || [,''])[1].match(/\['([\w-]+)'/g) || [], css = (s.match(/#v-mtoday > :is\(([^)]*)\)\{display:none!important\}/) || [,''])[1];
    ids.map(x => x.slice(2, -1)).forEach(id => { if(css.indexOf('#' + id) < 0) bad.push('card ' + id + ' is in the desk but can still show loose'); }); }
  if(bad.length){ console.error('To do check: ' + bad.join(' · ')); return true; }
  console.log('To do check OK · cards only inside the desk · one style · no kept white space');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
