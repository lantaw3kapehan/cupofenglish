/* 3844 (Misty 30 Dec 16:03, Dr. Spring's page: "real data should be shown"): 3755 (23 Dec) moved a small sum into its own function. The partner and parent pages run exactly
   pkgGroup / shGroup / shLeft / lsRows / lsHtml / shHtml of this file on the server and did not have it, so every shared package showed "Being checked" (核对中) for a week.
   The sum now lives inside the two functions that use it. tools/test-portal-summary-3844.js runs the server's own loader on every release. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const one = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(b); };
const fn = "function shSum3755(G, C, k){ return C[k] == null ? 0 : Math.round([...new Set([G.owner].concat(G.members))].reduce((a, x) => a + (+x[C[k]] || 0), 0) * 10) / 10; }\n";
const loc = "const shSum3755 = (G, C, k) => C[k] == null ? 0 : Math.round([...new Set([G.owner].concat(G.members))].reduce((a, x) => a + (+x[C[k]] || 0), 0) * 10) / 10;   /* 3844: inside, the partner and parent pages take this function as it is */ ";
one(fn, ''); one("function shLeft(G, C){ const o = G.owner,", "function shLeft(G, C){ " + loc + "const o = G.owner,"); one("function shHtml(code){ const S = shGroup(code); if(!S) return '';", "function shHtml(code){ " + loc + "const S = shGroup(code); if(!S) return '';");
one('const COE_V = 3179;', 'const COE_V = 3180;');
fs.writeFileSync(f, s);
