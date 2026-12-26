/* 3818 (Misty 26 Dec 13:36 "the copy picture for the parent, can the photo appear so we can preview it as well, like before?"): on the student page, Copy Picture and Save Picture first show the picture itself, with Copy Picture, Save Picture and PDF above it.
   What is seen is the very picture that is copied (made once). It takes the place of the browser's "Share this Lesson Summary?" box; who and when are still recorded, at the first copy, save or PDF. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
/* docPic('make') only makes the picture; docPicOut sends the one that is ready */
{ const h = "async function docPic(save){", i = s.indexOf(h), m = 'DOCPIC = { blob, name };', a = s.indexOf(m, i), e = "toast('Picture saved');", z = s.indexOf(e, a); if(i < 0 || a < 0 || z < 0 || z - i > 4000) throw new Error('docPic');
  const tail = s.slice(a + m.length, z + e.length); if(!/^\s*if\(!save\)\{ try\{ await navigator\.clipboard/.test(tail)) throw new Error('docPic tail');
  s = s.slice(0, i) + 'async function docPicOut(save){ const { blob, name } = DOCPIC;' + tail + ' }\n' + s.slice(i, a + m.length) + " if(save === 'make') return DOCPIC; await docPicOut(save);" + s.slice(z + e.length); }
all("window.lsShare3767 = (c, what) => ask(c, what);", "window.lsShare3767 = (c, what, seen) => ask(c, what, seen);");
all("function ask(LAST, what){ if(!confirm(", "function ask(LAST, what, seen){ if(!seen && !confirm(");
all("return k === 'f' ? docPrint() : docPic(k === 's' ? 1 : 0); }", "return k === 'f' ? docPrint() : docPic(k === 's' ? 1 : 0); }\n" + String.raw`  /* 3818: the picture first */
  let PV17 = null;
  async function preview17(){ const z = LSC, c = PG; if(!z.h || (z.st !== 'ok' && z.st !== 'open')) return toast('The numbers do not agree yet.'); const t = z.sh ? 'Shared lesson summary' : 'Lesson summary', me = PV17 = { z: z, c: c, pic: null, u: '' }; DOCV = { key: 'SHPKG', nm: t, rows: z.h, title: t, pick: c, pick2: undefined };
    openSheet('<div class="d62s pv17"><h1>' + (z.sh ? 'Shared Lesson Summary' : 'Lesson Summary') + '</h1><div class="m">' + E(nmOf()) + '. ' + (z.c ? E(num(z.c.X)) + ' of ' + E(num(z.c.Y)) + ' lessons used, ' + E(num(z.c.Z)) + ' left. ' : '') + 'This is the picture the parent gets. Your name and the time are recorded when you copy, save or print it.</div><div class="ac"><button type="button" class="b p" data-p17="c" disabled>Copy Picture</button><button type="button" class="b" data-p17="s" disabled>Save Picture</button><button type="button" class="b" data-p17="f">PDF</button></div><div class="im17" role="status">Making the picture…</div></div>'); $i('sheet').classList.add('wide');
    const q = document.querySelector('#sheetBody .pv17'); let r = null; try{ r = await docPic('make'); }catch(e){} if(PV17 !== me || !q || !q.isConnected) return; const o = q.querySelector('.im17');
    if(!r || !r.blob){ o.innerHTML = '<p>The picture could not be made. Check your internet and try again.</p><button type="button" class="b" data-p17="r">Try Again</button>'; return; }
    me.pic = r; me.u = URL.createObjectURL(r.blob); o.removeAttribute('role'); o.innerHTML = '<img alt="Lesson summary picture for the parent" src="' + me.u + '">'; q.querySelectorAll('[data-p17][disabled]').forEach(b => { b.disabled = false; }); }
  document.addEventListener('click', async ev => { const b = ev.target.closest && ev.target.closest('[data-p17]'), me = PV17; if(!b || !me) return; const k = b.dataset.p17, z = me.z; if(k === 'r') return preview17();
    if(LSC !== z && PG === me.c && LSC.h && LSC.h !== z.h){ toast('The numbers have changed. Here is the new picture.'); return preview17(); }
    if(z.c && !z.shared){ z.shared = 1; lsShare3767(Object.assign({}, z.c, { code: me.c }), k === 'f' ? 'PDF' : k === 's' ? 'Save picture' : 'Copy picture', 1); }
    if(k === 'f') return docPrint(); DOCPIC = me.pic; b.disabled = true; try{ await docPicOut(k === 's' ? 1 : 0); }catch(e){ toast('Not copied. Try Save Picture.'); } b.disabled = false; });
  { const c0 = window.closeSheet; if(typeof c0 === 'function') window.closeSheet = closeSheet = function(){ const r = c0.apply(this, arguments); if(PV17){ if(PV17.u) URL.revokeObjectURL(PV17.u); PV17 = null; } return r; }; }`);
all("lsc: () => share('c'), lss: () => share('s'),", "lsc: () => preview17(), lss: () => preview17(),");
all('<i id="end3761" hidden></i>', '<style id="css3818">.pv17 h1{margin:0 0 4px;padding-right:44px}.pv17 .im17{margin-top:16px;min-height:300px;color:#5E5A76}.pv17 .im17 img{display:block;width:100%;max-width:600px;height:auto;margin:0 auto;border:1px solid #E8E6EF;border-radius:10px}</style>\n<i id="end3761" hidden></i>');
all('COE_V = 3166', 'COE_V = 3167');
fs.writeFileSync(f, s);
