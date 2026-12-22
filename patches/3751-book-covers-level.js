/* 3751 (Misty 22 Dec 15:48, David's Course Books picture: "it should be A2 Coursebook, A2 Workbook"): Business Partner's two books are called Coursebook and Workbook with their level, as on the covers.
   Other books keep "Student Book". The wrong A2+ cover was the server's matching (coe-books coverFiles, fixed on its own); this is only the words. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const all = (a, b, k) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a); s = s.split(a).join(b); };
all("  const rowOf = code => (BB || []).find(x => x.code === key(code));\n  const mgr = () =>", "  const rowOf = code => (BB || []).find(x => x.code === key(code));\n  const lab3751 = (r, side) => { const m = /^Business Partner ([ABC][12]\\+?)$/i.exec(String((r && r.title) || '').trim()); return m ? m[1].toUpperCase() + (side === 'wb' ? ' Workbook' : ' Coursebook') : side === 'wb' ? 'Workbook' : 'Student Book'; };   /* 3751 */\n  const mgr = () =>", 1);
all("cov('sb', 'Student Book / 学生用书') + (r.wb_cover || M ? cov('wb', 'Workbook / 练习册') : '')", "cov('sb', lab3751(r, 'sb') + ' / 学生用书') + (r.wb_cover || M ? cov('wb', lab3751(r, 'wb') + ' / 练习册') : '')", 1);
all("if(two){ put(sb, W / 2 - 236, 'Student Book / 学生用书'); put(wb, W / 2 + 236, 'Workbook / 练习册'); } else put(sb, W / 2, 'Student Book / 学生用书');", "if(two){ put(sb, W / 2 - 236, lab3751(r, 'sb') + ' / 学生用书'); put(wb, W / 2 + 236, lab3751(r, 'wb') + ' / 练习册'); } else put(sb, W / 2, lab3751(r, 'sb') + ' / 学生用书');", 1);
all(">Copy Student Book cover</button>'", ">Copy ' + lab3751(r, 'sb') + ' cover</button>'", 1);
all(">Copy Workbook cover</button>'", ">Copy ' + lab3751(r, 'wb') + ' cover</button>'", 1);
all("(side === 'wb' ? '-Workbook' : '-Student-Book')", "(side === 'wb' ? '-Workbook' : /^Business Partner /.test(r.title || '') ? '-Coursebook' : '-Student-Book')", 1);
all('const COE_V = 3124;', 'const COE_V = 3125;', 1); fs.writeFileSync(f, s);
