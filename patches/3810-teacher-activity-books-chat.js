/* 3810: the teacher's Activity Log and Books in the new frame; Team Chat in the same look */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== (k || 1)) throw new Error(n + ' matches for: ' + a.slice(0, 120)); s = s.split(a).join(b); };
/* each part lends its own data and rules; none of them change */
all("  window.ah2895 = { open:", "  window.ah2895 = { st: () => S, summ, trial: isTrial, tOf, open:");
all("  window.actLog = (name, day) => load(name || '', day || today());", "  window.al3810 = { st: () => ST, load, res, what, map, hms };\n  window.actLog = (name, day) => load(name || '', day || today());");
all("  window.actLogPage = function(){ try{ if(typeof D === 'undefined' || !D || D.mgr) return orig && orig();", "  window.actLogPage = function(){ try{ if(window.t80a && typeof D !== 'undefined' && D && !D.mgr) return t80a.ping(); if(typeof D === 'undefined' || !D || D.mgr) return orig && orig();");
all("  function renderBooks(){ if(window.bkLib2) return bkLib2(LIB, LQ);", "  window.bk3810 = Object.assign(window.bk3810 || {}, { lib: () => LIB, load: () => loadBooks() });\n  function renderBooks(){ if(window.t80a && typeof D !== 'undefined' && D && !D.mgr){ window._bkL = LIB; return t80a.ping(); } if(window.bkLib2) return bkLib2(LIB, LQ);");
{ const a = "  const tint = c => c + '24';", n = s.split(a).length - 1; if(n < 1) throw new Error('tint'); const i = s.lastIndexOf(a); s = s.slice(0, i) + "  window.bk3810 = Object.assign(window.bk3810 || {}, { sty, face, stages: STAGES, key: okey });\n" + s.slice(i); }
all("  window.bkRuleHtml = box;", "  window.bkRuleHtml = box; window.bk3810 = Object.assign(window.bk3810 || {}, { rule: TXT });");
all("(isMgr() ? 'Groups' : 'GROUPS')", "'Groups'"); all("(isMgr() ? 'Direct' : 'DIRECT')", "'Direct'");
all("var dd = d.length > 18 ? d.slice(0, 17) + '\\u2026' : d;", "var mx = isMgr() ? 18 : 30, dd = d.length > mx ? d.slice(0, mx - 1) + '\\u2026' : d;   /* 3810: teachers read the whole title */");
all("[/^business/, '#8E24AA', 'Business Partner', 3, 2]", "[/^(business|b[abc]\\d)/, '#8E24AA', 'Business Partner', 3, 2]");   /* the real codes are ba1 to bb2p: they stood under Kids, for management too */
all("COE_V = 3159", "COE_V = 3160");
{ const a = '<i id="end3761" hidden></i>', d = path.join(__dirname, '3810'); if(s.split(a).length !== 2) throw new Error('end'); s = s.replace(a, () => '<style id="css3810">\n' + fs.readFileSync(path.join(d, 'a.css'), 'utf8') + '</style>\n<script id="b3810">\n' + fs.readFileSync(path.join(d, 'a.js'), 'utf8') + '</script>\n' + a); }
fs.writeFileSync(f, s);
