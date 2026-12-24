/* 3782 (Misty 24 Dec 11:54, 2 and 5): Walk-in Test and Database lists in the new look. The scoring page of a walk-in is the same page. */
const fs = require('fs'), path = require('path'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 140)); s = s.split(a).join(typeof b === 'function' ? b() : b); };
const R = n => fs.readFileSync(path.join(__dirname, '3782', n), 'utf8');
all("v === 'mgrowth' || v === 'forecast' ? 'gro' : v) : v; if(!on())", "v === 'mgrowth' || v === 'forecast' ? 'gro' : v === 'assess' ? 'wal' : v === 'db' ? 'dat' : v) : v; if(!on())", 1);
all("v === 'gro' ? 'mgrowth' : v; const f", "v === 'gro' ? 'mgrowth' : v === 'wal' ? 'assess' : v === 'dat' ? 'db' : v; const f", 1);
all("(window.__tab81 = 'Forecast', 'gro') : v; };", "(window.__tab81 = 'Forecast', 'gro') : v === 'assess' ? 'wal' : v === 'db' ? 'dat' : v; };", 1);
all("VIEW === 'gro' ? 'mgrowth' : ''; if(m)", "VIEW === 'gro' ? 'mgrowth' : VIEW === 'wal' ? 'assess' : VIEW === 'dat' ? 'db' : ''; if(m)", 1);
all("'ntc','fin','gro'];", "'ntc','fin','gro','wal','dat'];", 1);
all('<div id="v-gro" class="hide"></div>', '<div id="v-gro" class="hide"></div>\n<div id="v-wal" class="hide"></div>\n<div id="v-dat" class="hide"></div>', 1);
all("|ntc|fin|gro|", "|ntc|fin|gro|wal|dat|", 1);
all("gro: 'mgrowth' };", "gro: 'mgrowth', wal: 'assess', dat: 'database' };", 1);
all("fin: 'payroll', gro: 'mgrowth',", "fin: 'payroll', gro: 'mgrowth', wal: 'assess', dat: 'astudents',", 1);
all("fin: 'finov', gro: 'mgrowth' }[C[i]]", "fin: 'finov', gro: 'mgrowth', wal: 'assess', dat: 'db' }[C[i]]", 1);
/* the walk-in list is the new one; a test opens on its own scoring page, and Back returns to the list */
all("  async function loadList(){ try{", "  window.wal3782 = { list: () => S.list, load: () => loadList() }; const page82 = () => { S.op82 = 1; setTimeout(() => { S.op82 = 0; }, 400); if(typeof D !== 'undefined' && D && D.mgr && window.rest3765 && rest3765('assess')) full3762('assess'); };\n  async function loadList(){ try{", 1);
all("  function paintList(){ const L = S.list;", "  function paintList(){ if(window.nv3762 && nv3762('assess', 1) !== 'assess'){ if(VIEW === 'assess' && !S.op82) go('assess'); return; } const L = S.list;", 1);
all("S.a = r.a; S.tab = 'speak'; (S.list = S.list || []).unshift(r.a); paint(); }", "S.a = r.a; S.tab = 'speak'; (S.list = S.list || []).unshift(r.a); if(document.querySelector('#sheet.on .nw82')) closeSheet(); page82(); paint(); }", 1);
all("  async function open(id){ try{ LK.q = null;", "  async function open(id){ page82(); try{ LK.q = null;", 1);
all("function renderDb(){\nif(!DB) return;", "function renderDb(){\nif(!DB) return; if(window.rest3765 && rest3765('db')){ const s = window.at81 && at81('dat'); if(s) s.ping(); return; }", 1);
all('<i id="end3761" hidden></i>', () => '<style id="css3782">\n#v-wal,#v-dat{--dt:#0E6F68;--dl:#E8E6EF;--di:#2B2450;--dm:#5E5A76;color:var(--di)}.nw82 label{display:block;font:600 14px/1.4 Inter,sans-serif;color:#2B2450;margin:14px 0 6px}.d62s.nw82 select{width:100%;height:44px;font:400 16px Inter,sans-serif;border:1px solid #CFCBDB;border-radius:10px;background:#fff;padding:0 10px;color:#2B2450;margin:0}#v-dat .pn .ac{margin:14px 0 2px}\n</style>\n<script id="b3782">\n' + R('wal.js') + '</script>\n<i id="end3761" hidden></i>', 1);
fs.writeFileSync(f, s);
