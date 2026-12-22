// 3751: Course Books: Business Partner says "A2 Coursebook" / "A2 Workbook" on the parents' picture and in the edit sheet; other books keep "Student Book". Usage: node tools/test-book-covers-3751.js app.html
const path = require('path');
module.exports = async function(file){
  let chromium; try{ ({ chromium } = require('playwright')); }catch(e){ console.log('Course Books check skipped'); return false; }
  const b = await chromium.launch(); let bad = 0; const need = (ok, m) => { if(!ok){ bad++; console.error('Course Books: ' + m); } };
  try{ const p = await b.newPage({ viewport: { width: 1366, height: 900 } }); await p.route('**/*', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    const pic = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="140" height="195"><rect width="140" height="195" fill="#d66"/></svg>');
    await p.addInitScript(pic => { try{ localStorage.setItem('coe.token', 'x'.repeat(40)); const r = (code, title) => ({ code, title, search_cn: 'words ' + title, sb_cover: pic, wb_cover: pic });
      localStorage.setItem('coe.bbuy', JSON.stringify([r('businesspartnera2', 'Business Partner A2'), r('businesspartnera2p', 'Business Partner A2+'), r('od2', 'Oxford Discover 2')])); }catch(e){} }, pic);
    await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(2000);
    for(const [code, sb, wb] of [['businesspartnera2', 'A2 Coursebook', 'A2 Workbook'], ['businesspartnera2p', 'A2+ Coursebook', 'A2+ Workbook'], ['od2', 'Student Book', 'Workbook']]){
      const r = await p.evaluate(async code => { const W = ms => new Promise(r => setTimeout(r, ms)), T = [], o = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function(t){ T.push(String(t)); return o.apply(this, arguments); };
        D = { mgr: true, me: { name: 'Test' }, today: '2099-01-01', schedule: [], students: [] }; await bbOpen(code, 'Test', ''); await W(1200); CanvasRenderingContext2D.prototype.fillText = o; const btn = document.body.innerText; bbEdit(); await W(300); return { T, btn, sheet: document.body.innerText }; }, code);
      need(r.T.includes(sb + ' / 学生用书') && r.T.includes(wb + ' / 练习册'), code + ' picture says ' + JSON.stringify(r.T.filter(t => /学生用书|练习册/.test(t))));
      need(new RegExp('copy ' + sb.replace('+', '\\+') + ' cover', 'i').test(r.btn), code + ': copy button'); need(r.sheet.toLowerCase().includes((sb + ' / 学生用书').toLowerCase()), code + ': edit sheet'); }
  } finally { await b.close(); } if(!bad) console.log('ok   Course Books: Business Partner covers are called Coursebook and Workbook with their level'); return bad > 0;
};
if(require.main === module) module.exports(process.argv[2] || 'app.html').then(f => process.exit(f ? 1 : 0));
