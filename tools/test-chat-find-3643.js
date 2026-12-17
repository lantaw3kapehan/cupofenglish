// 3643 (President audit 17 Dec, P0-01): Team Chat › Direct › Find a person also matches team / designation, and a search with no match
// points to the pinned private management chat and names the group the message box still sends to.
module.exports = function(file){ const s = require('fs').readFileSync(file, 'utf8');
  const ok = /return \(\(g\.private \? 'private ' : ''\) \+ g\.name \+ ' ' \+ \(m\.team \|\| ''\) \+ ' ' \+ \(m\.des \|\| ''\)\)\.toLowerCase\(\)\.indexOf\(q\) > -1;/.test(s)
    && /your private management chat is pinned at the top of this list/.test(s)
    && /The message box still sends to ' \+ esc\(cur3643\)/.test(s);
  if(!ok){ console.error('BAD Team Chat person search (3643): role search or the no-match warning is missing'); return 1; }
  console.log('ok   Team Chat: Find a person matches roles; no match names the group the box still sends to'); return 0; };
// 3645: the private President–Operations chat (mm:) is shown, pinned, labelled Private, and the box says who can read each chat
const _o3643 = module.exports; module.exports = function(file){ let bad = _o3643(file); const fs = require('fs'), s = fs.readFileSync(file, 'utf8'), sv = fs.readFileSync(require('path').join(require('path').dirname(require('path').resolve(file)), 'server/coe-chat.ts'), 'utf8');
  const ok = /'<div id="chAc"><\/div>' \+ to3645\(\) \+ '<div class="ch-row">/.test(s) && /Everyone in CupOfEnglish management can read it\./.test(s) && /'Private chat\. Only ' \+ n \+ ' and you can see it\.'/.test(s) && /g2\.filter\(function\(g\)\{ return g\.private; \}\)/.test(s)
    && /const canSee = \(gid: string\) => gid\.startsWith\("mm:"\) \? \(mgmt && mmPair\(gid\)\.length === 2 && mmPair\(gid\)\.includes\(lc\(me\)\)/.test(sv) && /pv \? "New private message"/.test(sv);
  if(!ok){ bad++; console.error('BAD private management chat (3645): client or server part missing'); } else console.log('ok   private management chat: only the two see it, pinned, labelled; teachers told management reads their chat'); return bad; };
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html'));
