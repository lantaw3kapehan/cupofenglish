/* 3750 (Misty 22 Dec 14:55 "part 2 CANNOT BE SHARED on SCREEN?", Iris's online trial): with a Speaking Activities set chosen (2691) every "Show student" button was left out, because the
   student screen (assess/) only knew the standard questions. The buttons are back; the app sends the words of the chosen question or cue card (notes.sx, as KET / PET do)
   and the student screen shows exactly those. The standard questions work as before. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b, k = 1) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
rep("(KQ2691() ? '' : showB('a' + (i + 1)))", "showB('a' + (i + 1))"); rep("(KQ2691() ? '' : showB('b'))", "showB('b')"); rep("(KQ2691() ? '' : showB('c' + (i + 1)))", "showB('c' + (i + 1))");
rep("put('notes.sx', sxOf(k));", "put('notes.sx', kqSx3750(k) || sxOf(k));");
rep("  function show(k){ put('notes.show', k);", `  /* 3750 · the words of the chosen class set, for the student screen */
  function kqSx3750(k){ if(CAMX() || !KQ2691()) return ''; k = String(k || ''); if(k === 'b') return 'Part 2 · Individual long turn\\n' + CUE.t + '\\n\\n' + CUE.say.map(x => '• ' + x).join('\\n') + (CUE.end ? '\\n\\n' + CUE.end : '');
    const m = /^([ac])(\\d+)$/.exec(k), q = m && (m[1] === 'a' ? Q_A : Q_C)[+m[2] - 1]; return q ? (m[1] === 'a' ? 'Part 1 · Introduction and interview' : 'Part 3 · Discussion') + '\\n' + q : ''; }
  window.__sx3750 = kqSx3750;
  function show(k){ put('notes.show', k);`);
/* another set while a question is on the student screen: that screen goes blank, never the wrong question */
rep("  function setKq2691(id){ if(!id){", "  function setKq2691(id){ if(/^[abc]\\d*$/.test(((S.a && S.a.notes) || {}).show || '')) show('');\n    if(!id){");
rep("/^a\\d$/.test(k) ? 'Part 1 · question '", "/^a\\d+$/.test(k) ? 'Part 1 · question '"); rep("/^c\\d$/.test(k) ? 'Part 3 · question '", "/^c\\d+$/.test(k) ? 'Part 3 · question '");
rep('const COE_V = 3123;', 'const COE_V = 3124;'); fs.writeFileSync(f, s);
const P = path.join(__dirname, '..', 'assess', 'index.html'); let h = fs.readFileSync(P, 'utf8');
if(!h.includes('3750')){ const r2 = (a, b) => { if(h.split(a).length !== 2) throw new Error('assess: ' + a.slice(0, 80)); h = h.replace(a, () => b); };
  r2("    else if(k === 'hi') mid = '<div class=\"part\">English Proficiency Assessment</div>", `    else if(!X && r.sx && /^([ac]\\d+|b)$/.test(k)){ var L5 = String(r.sx).split('\\n'), h5 = L5.shift(), p5 = L5.join('\\n').trim().split('\\n\\n');   /* 3750: the class set the assessor chose */
      mid = '<div class="part">' + E(h5) + '</div>' + (k === 'b' ? '<div class="cue"><b>' + E(p5[0]) + '</b>You should say:<ul>' + String(p5[1] || '').split('\\n').filter(Boolean).map(function(o){ return '<li>' + E(o.replace(/^•\\s*/, '')) + '</li>'; }).join('') + '</ul>' + E(p5[2] || '') + '<div style="margin-top:12px;font-size:.8em;color:var(--mute)">1 minute to prepare (you may make notes) · then speak for 1–2 minutes</div></div>' : '<div class="qq">' + E(p5.join(' ')) + '</div>'); }
    else if(k === 'hi') mid = '<div class="part">English Proficiency Assessment</div>`); 
  r2('.scr{min-height:calc(100vh - 32px);', '.scr{min-height:calc(100vh - 84px);');   /* the page around it (16 + 28 above, 24 + 16 below) made the screen 52 px taller than its window */
  fs.writeFileSync(P, h); }
