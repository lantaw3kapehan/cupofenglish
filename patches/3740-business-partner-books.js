/* 3740 (Misty 22 Dec 11:00 "business partner isnt here as an option", Mr. David → Business Partner A2): the book lists (Change Book, change teacher, + Class) had
   no Business Partner and no DK English. All seven levels in the Drive folder are added (A1, A2, A2+, B1, B1+, B2, B2+) and DK English 1–4, in one shared list.
   Oxford Discover and Reading Explorer books sit in their own groups again (they had fallen under "Other"). Library rows are in coe_book_map. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b, k = 1) => { const n = s.split(a).length - 1; if(n !== k) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.split(a).join(b); };
const NEW = ['DKEnglishLevel1', 'DKEnglishLevel2', 'DKEnglishLevel3', 'DKEnglishLevel4', 'BusinessPartnerA1', 'BusinessPartnerA2', 'BusinessPartnerA2P', 'BusinessPartnerB1', 'BusinessPartnerB1P', 'BusinessPartnerB2', 'BusinessPartnerB2P'], q = NEW.map(x => "'" + x + "'").join(', ');
rep("'Pathways1', 'Pathways2', 'TheAlphabet',", "'Pathways1', 'Pathways2', " + q + ", 'TheAlphabet',", 4);
rep("DKEnglishLevel2: 'DK English Level 2',", "DKEnglishLevel2: 'DK English Level 2', DKEnglishLevel3: 'DK English Level 3', DKEnglishLevel4: 'DK English Level 4', BusinessPartnerA1: 'Business Partner A1', BusinessPartnerA2: 'Business Partner A2', BusinessPartnerA2P: 'Business Partner A2+', BusinessPartnerB1: 'Business Partner B1', BusinessPartnerB1P: 'Business Partner B1+', BusinessPartnerB2: 'Business Partner B2', BusinessPartnerB2P: 'Business Partner B2+',");
rep("['Raz-Kids', /raz/i], ['Wonders', /wonders/i], ['IELTS and Free Talk',", "['DK English', /^dk english/i], ['Business Partner', /^business/i], ['Raz-Kids', /raz/i], ['Wonders', /wonders/i], ['Reading Course', /^reading course/i], ['IELTS and Free Talk',");
rep("bs.forEach(b => { const t = nt(b); b.textContent = NAME[t] || t; });", "bs.forEach(b => { const t = nt(b); b.textContent = NAME[t] || (window.bookLabel ? bookLabel(t) : t); });   /* 3740: full names first, so each book finds its group */");
rep("['ReadingEY', 'ReadingStarters', 'ReadingMovers', 'ReadingFlyers'].forEach(add);", "['ReadingEY', 'ReadingStarters', 'ReadingMovers', 'ReadingFlyers', " + q + "].forEach(add);");
rep("    ['ReadingEY', 'ReadingStarters', 'ReadingMovers', 'ReadingFlyers'].forEach(b => { const k = K(b);", "    ['ReadingEY', 'ReadingStarters', 'ReadingMovers', 'ReadingFlyers', " + q + "].forEach(b => { const k = K(b);");
rep("[/^B([ABC]\\dP?)$/, 'Business Partner '],", "[/^B([ABC]\\dP?)$/, 'Business Partner '], [/^BUSINESSPARTNER([ABC]\\dP?)$/, 'Business Partner '],");
fs.writeFileSync(f, s);
