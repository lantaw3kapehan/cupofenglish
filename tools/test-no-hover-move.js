// 3387 (Misty 6 Dec 10:58): nothing may move when the mouse points at it ("not good for the eyes").
// Fails the release if any :hover rule in app.html or the class pages lifts, slides or grows something (transform: translate/scale).
// A shadow or colour change on hover is fine; movement is not.
const fs = require('fs'), path = require('path');
const TR = /transform\s*:\s*(?:translate[XY3d]?|scale[XY]?)\(/;
function scan(file){ const s = fs.readFileSync(file, 'utf8'), bad = []; let i = 0;
  for(;;){ const j = s.indexOf(':hover', i); if(j < 0) break; const k = s.indexOf('{', j); i = j + 6; if(k < 0 || k - j > 300) continue;
    const e = s.indexOf('}', k); if(e < 0 || s.slice(k + 1, e).includes('{')) continue;
    if(TR.test(s.slice(k + 1, e))) bad.push(file + ':' + (s.slice(0, j).split('\n').length) + ' · ' + s.slice(Math.max(0, j - 60), j + 6).split('}').pop().trim()); i = e; }
  return bad; }
module.exports = function(app){ const root = path.dirname(path.resolve(app)), files = [path.resolve(app)];
  for(const d of fs.readdirSync(root)){ if(/^(node_modules|brand|tools|server|\.git)$/.test(d)) continue; const p = path.join(root, d); if(!fs.statSync(p).isDirectory()) continue;
    for(const f of fs.readdirSync(p)) if(/\.(html|js)$/.test(f)) files.push(path.join(p, f)); }
  const bad = files.flatMap(scan); if(bad.length){ console.error('Hover movement found (things must not move when pointed at):\n  ' + bad.join('\n  ')); return 1; }
  console.log('Hover check OK · nothing moves when pointed at · ' + files.length + ' files'); return 0; };
