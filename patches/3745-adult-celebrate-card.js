/* 3745 (Misty 22 Dec 13:12, Mr. David's New Book card: "for adults why A1 yle still"): the Celebrate picture and its level message named the children's Cambridge exam for everyone.
   Adults: from A2 up the IELTS band (same words as cefrPlain, rule of 22 Oct); A1 and Pre-A1 say what the level means, since "below IELTS 3.5" does not belong on a congratulation card.
   Young learners: unchanged, English and Chinese. */
const fs = require('fs'), f = process.argv[2] || 'app.html'; let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { const n = s.split(a).length - 1; if(n !== 1) throw new Error(n + ' matches for: ' + a.slice(0, 90)); s = s.replace(a, () => b); };
rep("  const cefrOf = v => { const m = up(v)", `  /* 3745: the plain-words line under the level, [English, Chinese] */
  const AD0 = { 'PRE-A1': ['Pre-A1 means first words and short phrases.', '欧标Pre-A1：能听懂和使用基础单词与短句。'], A1: ['A1 means simple, everyday English.', '欧标A1：能进行简单的日常英语交流。'] };
  const isAd = x => { try{ return typeof isAdult === 'function' && !!isAdult(x.code); }catch(z){ return false; } };
  const lvLine = window.celLevel3745 = (l, ad) => { if(ad){ if(AD0[l]) return AD0[l]; const p = window.cefrPlain && cefrPlain(l, true); return p ? [p.en, p.zh] : null; }
    return LVX[l] ? [LD(l) + ' is the level of ' + LVX[l][0] + '.', '欧标' + LD(l) + ' 相当于' + LVX[l][1] + '水平。'] : null; };
  const lvEnX = (l, ad) => ad && LVN[l] ? LD(l) + ' ' + LVN[l][0] : lvEn(l), lvZhX = (l, ad) => ad && LVN[l] ? '欧标' + LD(l) + ' ' + LVN[l][1] : lvZh(l);
  const cefrOf = v => { const m = up(v)`);
rep("from ${lvEn(x.from)} to ${lvEn(x.to)}.", "from ${lvEnX(x.from, isAd(x))} to ${lvEnX(x.to, isAd(x))}.");
rep("英语水平从${lvZh(x.from)}提升到${lvZh(x.to)}", "英语水平从${lvZhX(x.from, isAd(x))}提升到${lvZhX(x.to, isAd(x))}");
rep("if(l && LVX[l]){ c.fillStyle = MUTE; fit(LD(l) + ' is the level of ' + LVX[l][0] + '.', 18, F, IW); c.fillText(LD(l) + ' is the level of ' + LVX[l][0] + '.', MX, 754); fit('欧标' + LD(l) + ' 相当于' + LVX[l][1] + '水平。', 18, F, IW); c.fillText('欧标' + LD(l) + ' 相当于' + LVX[l][1] + '水平。', MX, 778); }",
 "const ln = l ? lvLine(l, isAd(x)) : null; if(ln){ c.fillStyle = MUTE; fit(ln[0], 18, F, IW); c.fillText(ln[0], MX, 754); fit(ln[1], 18, F, IW); c.fillText(ln[1], MX, 778); }");
rep('const COE_V = 3121;', 'const COE_V = 3122;'); fs.writeFileSync(f, s);
