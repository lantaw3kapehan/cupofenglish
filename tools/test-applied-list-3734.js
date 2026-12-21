// 3734 (Misty 21 Dec 11:16, "All jobs have failed" email): a change file that is not listed in patches/applied.txt is applied a second time by GitHub, fails, and emails Misty.
const fs = require('fs'), path = require('path'), d = path.join(__dirname, '..', 'patches');
module.exports = function(){ const L = new Set(fs.readFileSync(path.join(d, 'applied.txt'), 'utf8').split(/\r?\n/)), bad = fs.readdirSync(d).filter(f => /\.js$/.test(f) && !L.has('patches/' + f));
  bad.forEach(f => console.error('Not listed in patches/applied.txt: patches/' + f)); if(!bad.length) console.log('Change list OK · every change file is recorded as applied'); return bad.length > 0; };
if(require.main === module) process.exit(module.exports() ? 1 : 0);
