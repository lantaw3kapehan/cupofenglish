/* 3749 (Misty 22 Dec 14:41 "the tools for text for BUSINESS PARTNER should follow the rule for DK and Pathways, since the text is too big"): typed notes on Business Partner pages follow
   the 3596 rule (the size of the book's own print; 70 % of the usual size on a scanned page). Also its short codes (BA2 …) and the older BusinessEnglish code. */
const fs = require('fs'), R = process.argv[3] || require('path').join(__dirname, '..', 'reader', 'index.html'); let h = fs.readFileSync(R, 'utf8');
const a = "!/^(RE|DK|PATH|PW)/i.test(String(BOOK || ''))", b = "!/^(RE|DK|PATH|PW|BUSINESS|B[ABC][12]P?$)/i.test(String(BOOK || ''))";
if(!h.includes(b)){ if(h.split(a).length !== 2) throw new Error('text rule'); h = h.replace(a, () => b); fs.writeFileSync(R, h); }
