/* 3733 (Misty 21 Dec 10:54): "late cancellation proof isn't showing in the options" when a teacher uploads a picture instead of the class video.
   Teachers picked Other and typed it each time. For a picture it is now the first choice, and it needs no typed explanation. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b, m = 1) => { const n = s.split(a).length - 1; if(n !== m) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
rep("'Phone or laptop clock is wrong', 'Other'];\n", "'Phone or laptop clock is wrong', 'Other'], LATEC = 'Late cancellation by the parent (proof attached)';   /* 3733 · under 60 characters: the server keeps 60 */\n");
rep("const reasonForm = (pre) => '", "const reasonForm = (pre, img) => '");
rep("    REASONS.map((r, i) => '<label", "    (img ? [LATEC].concat(REASONS) : REASONS).map((r, i) => '<label");
rep("if(n.trim().length < 5){ toast('Write a short explanation'); return null; } return { why: r.value, note: n.trim() }; };",
    "if(r.value !== LATEC && n.trim().length < 5){ toast('Write a short explanation'); return null; } return { why: r.value, note: n.trim() }; };\n"
  + "  document.addEventListener('change', e => { if(e.target && e.target.name === 'vcr'){ const t = document.getElementById('vcN'); if(t) t.placeholder = e.target.value === LATEC ? 'Add a note, such as what time the parent told us (optional)' : 'Explain what happened (required)'; } });");
rep("management reviews it under the contract.</div></div>' + reasonForm() +", "management reviews it under the contract.</div></div>' + reasonForm(null, img) +");
rep("' + reasonForm(x) +", "' + reasonForm(x, x.flags.some(f => f.k === 'proof')) +");
fs.writeFileSync(f, s);
