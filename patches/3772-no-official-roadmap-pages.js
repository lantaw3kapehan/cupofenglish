/* 3772 (Misty 23 Dec 18:51 "yes remove since it's already in the app"): Course Plan no longer shows "Official roadmap pages" (11 COE-RM pictures that are not in Drive: "Picture not found").
   The plan picture, its message and Copy/Save stay. Its loading code is gone too, so nothing asks Drive for them. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
all(`(CP.ad || CP.ie ? '' : '<h3 style="margin:18px 0 6px">Official roadmap pages</h3><div class="mute small">Send after the plan picture.</div><div id="cpRm" style="margin-top:8px"></div>'));`, `'');`, 1);
all("cpDraw(); cpRm();", "cpDraw();", 2);
all("let CP = null; const RMC = {};", "let CP = null;", 1);
const i = s.indexOf("async function rmBlob(n)"), j = s.indexOf("const toPng = b =>", i); if(i < 0 || j < 0 || j - i > 3500) throw new Error('loader'); s = s.slice(0, i) + s.slice(j);
const p = s.indexOf("window.rmCopy = async function(n)"), q = s.indexOf("window.cpText = async function", p); if(p < 0 || q < 0 || q - p > 500) throw new Error('buttons'); s = s.slice(0, p) + s.slice(q);
all(", 'cpText', 'rmCopy', 'rmSave'].forEach", ", 'cpText'].forEach", 1);
all('COE_V = 3135', 'COE_V = 3136', 1);
fs.writeFileSync(f, s);
