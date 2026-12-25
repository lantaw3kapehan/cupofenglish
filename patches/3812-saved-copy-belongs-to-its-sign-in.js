/* 3812 (25 Dec 21:41): Celine signed in as Teacher Jen on her laptop; her other tab reloaded and went on showing the management screens from the copy saved on the computer (the server refused every request).
   root cause: the saved copy (coe.data) did not say whose sign-in it was, and an open tab could write it again after the change. Now each copy carries the end of the sign-in that saved it; a copy of another sign-in is thrown away before anything is drawn. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
all("store('set', KEY_D, JSON.stringify(D))", "keepD3812()", s.split("store('set', KEY_D, JSON.stringify(D))").length - 1);
all("function boot(){                         \n", "function keepD3812(){ store('set', 'coe.data.tk', String(TOKEN || '').slice(-12)); store('set', KEY_D, JSON.stringify(D)); }   /* 3812: the saved copy and whose sign-in it is */\nfunction boot(){                         \n");
all("const cached = store('get', KEY_D);", "let cached = store('get', KEY_D); { const t = store('get', 'coe.data.tk'); if(cached && t && t !== String(TOKEN).slice(-12)){ store('del', KEY_D); store('del', 'coe.data.tk'); cached = null; D = null; } }   /* 3812 */");
all("store('del', KEY_T); store('del', KEY_D);", "store('del', KEY_T); store('del', KEY_D); store('del', 'coe.data.tk');");
fs.writeFileSync(f, s);
