// 3643 (President audit 17 Dec, P0-01): Team Chat › Direct › Find a person also matches team / designation, and a search with no match
// says that management accounts have no private thread with each other and names the group the message box still sends to.
module.exports = function(file){ const s = require('fs').readFileSync(file, 'utf8');
  const ok = /return \(g\.name \+ ' ' \+ \(m\.team \|\| ''\) \+ ' ' \+ \(m\.des \|\| ''\)\)\.toLowerCase\(\)\.indexOf\(q\) > -1;/.test(s)
    && /management accounts \(Operations included\) share these chats and have no private thread with each other yet/.test(s)
    && /The message box still sends to ' \+ esc\(cur3643\)/.test(s);
  if(!ok){ console.error('BAD Team Chat person search (3643): role search or the no-match warning is missing'); return 1; }
  console.log('ok   Team Chat: Find a person matches roles; no match names the group the box still sends to'); return 0; };
if(require.main === module) process.exit(module.exports(process.argv[2] || 'app.html'));
