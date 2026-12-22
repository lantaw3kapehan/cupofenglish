/* 3746 (Misty 22 Dec 12:39 and 13:13, Business Partner A2 "still looks pixelated, clearer on the Google Drive"): the file is the same as Drive's (same bytes), each page one picture
   905 dots wide, drawn over twice that size in class. The PDF engine enlarged it with the browser's rough method, and past 1.33 × the screen's own density it turned smoothing off
   (blocks: ordinary laptops, zoom). Now: every picture is enlarged with the best smoothing, and a page that is one enlarged picture is sharpened a little.
   Pages with real text and pages already sharp enough are not touched. */
const fs = require('fs'), path = require('path'), R = process.argv[3] || path.join(__dirname, '..', 'reader', 'index.html'); let h = fs.readFileSync(R, 'utf8');
if(!h.includes('clear3746')){ const rep = (a, b, k = 1) => { const n = h.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 80)); h = h.split(a).join(b); };
rep("async function render(){ if(!doc) return;", `/* 3746: clear pages from small page pictures (see patches/3746) */
function clear3746(g){ try{ Object.defineProperty(g, 'imageSmoothingEnabled', { configurable: true, get(){ return true; }, set(){} }); g.imageSmoothingQuality = 'high';
    const D = g.drawImage; g.drawImage = function(im){ try{ const a = arguments, m = g.getTransform(), n = a.length, sw = n > 5 ? a[3] : im.width, dw = n > 5 ? a[7] : n > 3 ? a[3] : im.width, dh = n > 5 ? a[8] : n > 4 ? a[4] : im.height;
        const W = Math.abs(dw) * Math.hypot(m.a, m.b), H = Math.abs(dh) * Math.hypot(m.c, m.d); g.imageSmoothingQuality = 'high'; if(W * H > g.canvas.width * g.canvas.height * 0.6) g.__big = Math.max(g.__big || 0, W / sw); }catch(e){} return D.apply(g, arguments); }; }catch(e){} return g; }
function sharp3746(g){ const x = g.__big || 0, c = g.canvas, W = c.width, H = c.height; if(!(x > 1.2) || W * H > 9e6) return false;
  try{ const b = document.createElement('canvas'); b.width = W; b.height = H; const q = b.getContext('2d', { willReadFrequently: true }); if(!('filter' in q)) return false; q.filter = 'blur(' + Math.min(2.4, 0.72 * x).toFixed(2) + 'px)'; q.drawImage(c, 0, 0);
    const A = g.getImageData(0, 0, W, H), a = A.data, B = q.getImageData(0, 0, W, H).data, k = Math.min(1.1, 0.5 * x);
    for(let i = 0; i < a.length; i += 4){ a[i] += k * (a[i] - B[i]); a[i + 1] += k * (a[i + 1] - B[i + 1]); a[i + 2] += k * (a[i + 2] - B[i + 2]); } g.putImageData(A, 0, 0); return true; }catch(e){ return false; } }
async function render(){ if(!doc) return;`);
rep("const t = TASK = p.render({ canvasContext: off.getContext('2d'), viewport: vp }); let ok = true; await t.promise.catch(() => { ok = false; }); if(TASK === t) TASK = null;\n    if(!ok || rendering !== my) return; src = off; }",
  "const g0 = clear3746(off.getContext('2d')), t = TASK = p.render({ canvasContext: g0, viewport: vp }); let ok = true; await t.promise.catch(() => { ok = false; }); if(TASK === t) TASK = null;\n    if(!ok || rendering !== my) return; sharp3746(g0); src = off; }");
rep("cv.width = vp.width; cv.height = vp.height; await p.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;", "cv.width = vp.width; cv.height = vp.height; const g1 = clear3746(cv.getContext('2d')); await p.render({ canvasContext: g1, viewport: vp }).promise; sharp3746(g1);");
rep("await p.render({ canvasContext: sg, viewport: vp }).promise;", "clear3746(sg); await p.render({ canvasContext: sg, viewport: vp }).promise; sharp3746(sg);");
rep("await G.p.render({ canvasContext: g, viewport:", "clear3746(g); await G.p.render({ canvasContext: g, viewport:");
fs.writeFileSync(R, h); }
