// 3579 · Trials: the chip holder .ch33 is not a chip (Misty 12 Dec 17:53, "BOXES in TRIALS screen still looks like this?").
// It must never get the chip outline again (a box around the Enrolled and source boxes); the source chip wears the standard outline.
// Usage: node tools/test-no-box-in-box-3579.js app.html   (returns true when it FAILED)
module.exports = function(file){
  const s = require('fs').readFileSync(file, 'utf8'), bad = [];
  const m = s.match(/#app :is\(#v-astudents,#v-trials,#v-teachers,#v-assess\) :is\(([^)]*)\):not\(#a2942\):not\(#b2942\)\{background:#fff!important;border:1px solid #E4E2EC!important\}/);
  if(!m) bad.push('the shared chip outline rule is gone'); else { if(/\.ch33\b/.test(m[1])) bad.push('the chip holder .ch33 is outlined again (box in a box)'); if(!/\.sa-src\b/.test(m[1])) bad.push('the source chip lost the standard outline'); }
  if(!/#app #v-trials \.ch33:not\(#a3579\)\{background:transparent!important;border:0!important/.test(s)) bad.push('the chip holder rule is gone');
  if(bad.length){ console.error('Box-in-box check: ' + bad.join(' · ')); return true; }
  console.log('Box-in-box check OK · Trials chip holder has no outline · source chip outlined like Enrolled');
  return false;
};
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html') ? 1 : 0);
