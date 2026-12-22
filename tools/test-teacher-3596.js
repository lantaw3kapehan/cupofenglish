// 3596 · teacher problems (Misty 14 Dec 2026): each fix stays fixed.
module.exports = function(file){
  const fs = require('fs'), path = require('path'), s = fs.readFileSync(file, 'utf8'), bad = [];
  const rd = fs.readFileSync(path.join(path.dirname(file), 'reader/index.html'), 'utf8');
  // 1 · a book reopens on THIS student's page, and class notes take only this student's book record
  if(!/function pgKey3596\(id\)\{ return 'coe\.reader\.pg\.' \+ id \+ \(STU3596 \? '\|' \+ STU3596 : ''\); \}/.test(rd)) bad.push('reader: page memory is not per student');
  if(/localStorage\.(get|set)Item\('coe\.reader\.pg\.' \+ (id|FID)\b/.test(rd)) bad.push('reader: a per-file (any student) page memory is back');
  if(!/if\(o\.code && o\.code !== sc3596\) o = \{\}; o\.code = sc3596;/.test(rd)) bad.push('reader: "where the class ended" record does not name the student');
  if(!/if\(o && o\.code && o\.code !== String\(code\)\.toUpperCase\(\)\) continue;/.test(s)) bad.push('class notes: another student\'s book record can fill this note');
  // 5 · meeting ID box shows only her own ID · reminders follow Celine's shift and show first on Today
  if(!/const known = code => \{ const me = me3596\(\)/.test(s)) bad.push('meeting ID: box can show another teacher\'s ID');
  if(!/const OPS_SHIFT = \{ 0: \['10:00', '19:00'\], 1: \['13:00', '22:00'\], 2: \['13:00', '22:00'\], 3: null, 4: \['13:00', '22:00'\], 5: \['13:00', '22:00'\], 6: \['13:00', '22:00'\] \};/.test(s)) bad.push('reminders: Ops shift table changed or missing');
  if(!/id="rem3596"/.test(s) || !/getElementById\('rem3596'\)/.test(s)) bad.push('reminders: "Remind the Parents" no longer kept first on Today');
  // 6 · note text follows the book print on RE, DK English, Pathways
  if(!/function ts3596\(w, h\)\{ const base = tsFor\(w, h\); try\{ if\(!\/\^\(RE\|DK\|PATH\|PW\|BUSINESS\|B\[ABC\]\[12\]P\?\$\)\/i\.test/.test(rd) || !/ts: ts3596\(c\.width, c\.height\)/.test(rd)) bad.push('reader: book-sized note text missing');
  // 8 · no bell or notification sound in a class
  if(!/teaching = inClass3596\(live, now\);/.test(s) || !/if\(window\.__inClass3596\) hush = true;/.test(s)) bad.push('class sound: can ring during a class');
  // 4 · video upload is gentle during a class
  if(!/if\(inCls990 && t1 && window\.__pace3596\) await window\.__pace3596\(Date\.now\(\) - t1, 1048576\);/.test(s)) bad.push('video: full-speed upload during a class');
  bad.forEach(b => console.error('Teacher 3596 check: ' + b));
  if(!bad.length) console.log('Teacher 3596 check OK · own page per student, own meeting ID, reminders by shift, book-sized notes, quiet in class, gentle upload');
  return bad.length > 0;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
