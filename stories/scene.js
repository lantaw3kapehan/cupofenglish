/* 3329 · Story scenes (Misty 14:44: "I hope the sentences can match the photos!").
   Each story page is drawn as a simple picture that shows exactly what the sentence says,
   made from the same picture set as Class Games (Twemoji, CC BY 4.0) on a plain background.
   A scene: { bg: 'day'|'morning'|'dusk'|'night'|'indoor'|'water'|'grass', p: [props], i: [[pic, x%, y%(from bottom), size%, flip, extra css]] } */
(function(){
  const PIC = '../games/pics/';
  const BG = {
    day: 'linear-gradient(#BFE6FF 0%,#E8F6FF 62%)', morning: 'linear-gradient(#FFE3C2 0%,#FFF4E2 62%)', dusk: 'linear-gradient(#F6B98B 0%,#FCE2C8 62%)',
    night: 'linear-gradient(#1F2A55 0%,#3B4A80 62%)', indoor: 'linear-gradient(#F3E6D3 0%,#F9F1E6 70%)', water: 'linear-gradient(#BFE6FF 0%,#E8F6FF 55%)', winter: 'linear-gradient(#C9D8E6 0%,#EEF3F8 62%)', space: 'linear-gradient(#2A2530 0%,#4A4252 70%)'
  };
  const FLAT = { day: '#D3EEFF', morning: '#FFEBD2', dusk: '#F9CDA9', night: '#2B3868', indoor: '#F6ECDD', water: '#D3EEFF', winter: '#DDE7F0', space: '#3A3440' };   /* plain colour under each sky, so copies (which draw flat colours) keep the sky */
  const GROUND = { day: '#9FD37B', morning: '#A9D684', dusk: '#B5C27A', night: '#3E6B4A', indoor: '#C9A27A', water: '#9FD37B', winter: '#F6F9FC', space: '#C9C6C2' };
  const svg = (w, h, body, css) => '<svg class="sp" viewBox="0 0 ' + w + ' ' + h + '" style="' + css + '" aria-hidden="true">' + body + '</svg>';
  /* props drawn in plain shapes */
  const P = {
    fence: () => svg(400, 60, '<g fill="#B07A45" stroke="#7A5230" stroke-width="2">' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => '<rect x="' + (k * 55 + 6) + '" y="4" width="12" height="54" rx="3"/>').join('') + '<rect x="0" y="14" width="400" height="9" rx="3"/><rect x="0" y="36" width="400" height="9" rx="3"/></g>', 'left:4%;bottom:20%;width:92%'),
    fenceHole: () => svg(400, 60, '<g fill="#B07A45" stroke="#7A5230" stroke-width="2">' + [0, 1, 2, 4, 5, 6, 7].map(k => '<rect x="' + (k * 55 + 6) + '" y="4" width="12" height="54" rx="3"/>').join('') + '<rect x="0" y="14" width="150" height="9" rx="3"/><rect x="0" y="36" width="150" height="9" rx="3"/><rect x="215" y="14" width="185" height="9" rx="3"/><rect x="215" y="36" width="185" height="9" rx="3"/></g><path d="M150 12l14 6-10 8 12 8-16 6M215 12l-12 7 9 7-11 9 14 6" stroke="#7A5230" stroke-width="3" fill="none"/>', 'left:4%;bottom:20%;width:92%'),
    fenceFixed: () => svg(400, 60, '<g fill="#B07A45" stroke="#7A5230" stroke-width="2">' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => '<rect x="' + (k * 55 + 6) + '" y="2" width="14" height="56" rx="3"/>').join('') + '<rect x="0" y="12" width="400" height="11" rx="3"/><rect x="0" y="34" width="400" height="11" rx="3"/></g><rect x="150" y="10" width="66" height="38" rx="4" fill="#C98E52" stroke="#7A5230" stroke-width="2"/><g fill="#5E5E6A">' + [[158, 17], [208, 17], [158, 41], [208, 41]].map(n => '<circle cx="' + n[0] + '" cy="' + n[1] + '" r="2.6"/>').join('') + '</g>', 'left:4%;bottom:20%;width:92%'),
    rows: () => svg(400, 70, '<g fill="#6DAA4A">' + [0, 1, 2].map(r => '<rect x="0" y="' + (r * 24 + 4) + '" width="400" height="10" rx="5" opacity=".55"/>').join('') + '</g>', 'left:0;bottom:4%;width:100%'),
    stump: () => svg(120, 70, '<path d="M14 66V22h92v44z" fill="#9C6B3C"/><ellipse cx="60" cy="22" rx="46" ry="14" fill="#E2B77C" stroke="#9C6B3C" stroke-width="4"/><ellipse cx="60" cy="22" rx="26" ry="7" fill="none" stroke="#B88A55" stroke-width="3"/><path d="M14 66l-12 4M106 66l12 4" stroke="#9C6B3C" stroke-width="8" stroke-linecap="round"/>', 'left:44%;bottom:16%;width:18%'),
    well: () => svg(160, 120, '<rect x="14" y="40" width="132" height="76" rx="10" fill="#A9A9B5" stroke="#7D7D8A" stroke-width="4"/><path d="M14 64h132M14 90h132M58 40v24M102 40v24M36 64v26M80 64v26M124 64v26M58 90v26M102 90v26" stroke="#7D7D8A" stroke-width="3"/><ellipse cx="80" cy="40" rx="66" ry="16" fill="#555A70" stroke="#7D7D8A" stroke-width="4"/>', 'left:30%;bottom:10%;width:40%'),
    wellInside: () => '<div class="sp" style="left:0;top:0;right:0;bottom:0;background:radial-gradient(circle at 50% 30%, transparent 0 21%, #6E6A78 21.5% 23%, #8B8796 23% 100%)"></div>',
    river: () => '<div class="sp" style="left:0;right:0;bottom:0;height:38%;background:linear-gradient(#7FC4E8,#4FA3D1);background-color:#66B3DC"></div>',
    boat: () => svg(300, 90, '<path d="M6 20h288l-36 64H42z" fill="#A66A3A" stroke="#6E4422" stroke-width="4"/><path d="M6 20h288" stroke="#6E4422" stroke-width="6"/>', 'left:14%;bottom:18%;width:72%'),
    boatLine: () => svg(300, 90, '<path d="M6 20h288l-36 64H42z" fill="#A66A3A" stroke="#6E4422" stroke-width="4"/><path d="M6 20h288" stroke="#6E4422" stroke-width="6"/><path d="M22 44h256" stroke="#E53935" stroke-width="6" stroke-dasharray="14 8"/>', 'left:14%;bottom:18%;width:72%'),
    stones: () => svg(200, 60, '<g fill="#9A9AA6" stroke="#6F6F7A" stroke-width="3">' + [[20, 40, 18], [56, 44, 20], [94, 40, 19], [132, 44, 18], [170, 40, 17], [40, 20, 16], [78, 20, 17], [116, 20, 16], [152, 22, 15], [96, 4, 14]].map(s => '<ellipse cx="' + s[0] + '" cy="' + (s[1] + 10) + '" rx="' + s[2] + '" ry="' + (s[2] * .72) + '"/>').join('') + '</g>', 'left:30%;bottom:36%;width:40%'),
    wall: () => '<div class="sp" style="left:0;right:0;bottom:24%;height:30%;background:repeating-linear-gradient(90deg,#C8C2B4 0 46px,#B6AF9F 46px 48px),#C8C2B4;opacity:.9"></div>',
    jar: () => svg(140, 170, '<path d="M50 10h40v14c30 10 44 40 42 78-2 44-26 64-62 64S6 146 6 102c-2-38 12-68 44-78z" fill="#B5652E" stroke="#7E4119" stroke-width="5"/><ellipse cx="70" cy="12" rx="22" ry="7" fill="#4B87C2" stroke="#7E4119" stroke-width="4"/><path d="M24 90q46 14 92 0" stroke="#7E4119" stroke-width="4" fill="none" opacity=".6"/>', 'left:40%;bottom:14%;width:22%'),
    jarBroken: () => svg(200, 150, '<path d="M20 140l18-60 22 30 10-50 24 40 20-46 18 52 28-26 16 60z" fill="#B5652E" stroke="#7E4119" stroke-width="5"/><path d="M0 146c40-20 160-20 200 0" fill="#6FB3E0" opacity=".85"/><path d="M30 120q-20-30-10-60M170 120q20-30 8-58M100 60q0-30 10-50" stroke="#4B9CD3" stroke-width="7" fill="none" stroke-linecap="round"/>', 'left:32%;bottom:12%;width:36%'),
    bridge: () => svg(400, 120, '<path d="M0 70q200-70 400 0v14q-200-70-400 0z" fill="#B07A45" stroke="#7A5230" stroke-width="3"/><path d="M40 52v-30M120 30v-24M200 22v-24M280 30v-24M360 52v-30" stroke="#7A5230" stroke-width="7"/><path d="M40 24q80-26 160-28t160 28" stroke="#7A5230" stroke-width="5" fill="none"/>', 'left:0;bottom:30%;width:100%'),
    hill: () => '<div class="sp" style="right:-10%;bottom:20%;width:70%;height:45%;border-radius:50% 50% 0 0;background:#86C766"></div>',
    turnip: (big) => svg(160, 200, '<path d="M60 70q-30-40-10-64M80 66q0-44 14-62M98 70q30-40 18-64" stroke="#4F9A3A" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M80 66c46 0 72 34 66 72-6 36-34 58-66 58s-60-22-66-58c-6-38 20-72 66-72z" fill="#F6F0F7" stroke="#B486C6" stroke-width="5"/><path d="M22 110c20-24 96-24 116 0" fill="#B486C6" opacity=".55"/><path d="M80 196v4" stroke="#B486C6" stroke-width="5"/>', 'left:' + (big ? '8%' : '10%') + ';bottom:' + (big ? '30%' : '14%') + ';width:' + (big ? '28%' : '22%')),
    net: () => svg(200, 200, '<g stroke="#5C4A33" stroke-width="4" fill="none">' + [0, 1, 2, 3, 4, 5, 6].map(k => '<path d="M' + (k * 32) + ' 0L' + (k * 32 - 60) + ' 200"/><path d="M' + (k * 32 - 60) + ' 0L' + (k * 32) + ' 200"/>').join('') + '</g>', 'left:22%;bottom:12%;width:56%'),
    netCut: () => svg(200, 200, '<g stroke="#5C4A33" stroke-width="4" fill="none" opacity=".8">' + [0, 1, 2].map(k => '<path d="M' + (k * 32) + ' 120L' + (k * 32 - 30) + ' 200"/>').join('') + '<path d="M140 140l40 60M160 130l30 70"/></g>', 'left:22%;bottom:12%;width:56%'),
    lines: () => '',
    trees: () => svg(400, 120, '<g fill="#3F8F4E">' + [[30, 60], [90, 50], [330, 56], [380, 64]].map(t => '<path d="M' + t[0] + ' ' + (110 - t[1]) + 'l30 ' + t[1] + 'h-60z"/>').join('') + '</g>', 'left:0;bottom:22%;width:100%'),
    table: () => svg(300, 110, '<rect x="10" y="10" width="280" height="22" rx="6" fill="#9C6B3C"/><rect x="30" y="30" width="16" height="78" fill="#7A5230"/><rect x="254" y="30" width="16" height="78" fill="#7A5230"/>', 'left:18%;bottom:10%;width:64%'),
    leather: () => svg(120, 60, '<path d="M6 10q54-14 108 0l-6 44q-48 10-96 0z" fill="#8B5A2B" stroke="#5E3A1A" stroke-width="3"/><path d="M30 20v28M60 18v32M90 20v28" stroke="#5E3A1A" stroke-width="2" stroke-dasharray="5 4"/>', 'left:36%;bottom:31%;width:24%'),
    tinyClothes: () => svg(160, 70, '<path d="M10 20l16-12h20l16 12-10 10v34H20V30z" fill="#E57373"/><path d="M96 20l16-12h20l16 12-10 10v34h-32V30z" fill="#64B5F6"/>', 'left:32%;bottom:31%;width:30%'),
    window: () => '<div class="sp" style="right:8%;top:10%;width:18%;height:26%;border-radius:10px;background:#1F2A55;border:8px solid #9C6B3C"></div>',
    windowDay: () => '<div class="sp" style="right:8%;top:10%;width:18%;height:26%;border-radius:10px;background:#BFE6FF;border:8px solid #9C6B3C"></div>',
    finish: () => svg(60, 200, '<rect x="6" y="20" width="8" height="180" fill="#6B6880"/><path d="M14 20h40v26H14z" fill="#fff" stroke="#6B6880" stroke-width="2"/><path d="M14 20h10v13H14zM34 20h10v13H34zM24 33h10v13H24zM44 33h10v13H44z" fill="#2F2752"/>', 'right:6%;bottom:16%;width:7%'),
    sweat: () => '',
    /* 3345 · props for the 8 new stories */
    riverR: () => '<div class="sp" style="left:36%;right:0;bottom:0;height:34%;border-radius:40px 0 0 0;background:linear-gradient(#8FD0EE,#4FA3D1);background-color:#6BB8DE"></div>',
    pondDeep: () => '<div class="sp" style="left:0;right:0;bottom:0;height:72%;background:linear-gradient(#8FD0EE,#4FA3D1);background-color:#6BB8DE"></div>',
    boatMark: () => svg(300, 90, '<path d="M6 20h288l-36 64H42z" fill="#A66A3A" stroke="#6E4422" stroke-width="4"/><path d="M6 20h288" stroke="#6E4422" stroke-width="6"/><path d="M196 30l10 22M206 30l-10 22" stroke="#D9342B" stroke-width="5" stroke-linecap="round"/>', 'left:14%;bottom:18%;width:72%'),
    bank: () => svg(400, 60, '<path d="M250 60q40-46 150-50v50z" fill="#86C766"/><g fill="#3F8F4E"><path d="M330 22l14-30 14 30z"/><path d="M362 20l12-26 12 26z"/></g>', 'left:0;bottom:30%;width:100%'),
    mill: () => svg(140, 150, '<rect x="20" y="60" width="100" height="86" rx="6" fill="#E8D3B0" stroke="#9C6B3C" stroke-width="4"/><path d="M10 64l60-48 60 48z" fill="#B5654A"/><rect x="58" y="104" width="26" height="42" rx="4" fill="#9C6B3C"/><circle cx="118" cy="104" r="28" fill="none" stroke="#7A5230" stroke-width="6"/><path d="M118 76v56M90 104h56M98 84l40 40M138 84l-40 40" stroke="#7A5230" stroke-width="4"/>', 'right:4%;bottom:26%;width:20%'),
    snow: () => '<div class="sp nol" style="left:0;right:0;top:0;bottom:0;background-image:radial-gradient(#fff 1.4px,transparent 1.6px),radial-gradient(#fff 1px,transparent 1.2px);background-size:38px 38px,23px 23px;background-position:0 0,11px 17px;opacity:.9"></div>',
    plough: () => svg(160, 80, '<path d="M10 20l110 30" stroke="#8A5A2B" stroke-width="9" stroke-linecap="round"/><path d="M110 46l30 26h-34z" fill="#6E6E78"/><path d="M118 50v-34" stroke="#8A5A2B" stroke-width="7" stroke-linecap="round"/>', 'left:6%;bottom:12%;width:22%'),
    waterView: () => '<div class="sp" style="left:0;top:0;right:0;bottom:0;background:radial-gradient(circle at 50% 50%, #3E7FB8 0 34%, #6E6A78 34.5% 37%, #8B8796 37% 100%);background-color:#8B8796"></div>',
    dryRows: () => svg(400, 70, '<g stroke="#A3803F" stroke-width="5" fill="none" stroke-linecap="round">' + [30, 90, 150, 210, 270, 330, 380].map(x => '<path d="M' + x + ' 60q2-22 12-30M' + x + ' 60q-4-18-14-22"/>').join('') + '</g>', 'left:0;bottom:6%;width:100%'),
    tallPlants: () => svg(400, 90, '<g stroke="#5E9E3A" stroke-width="5" fill="none" stroke-linecap="round">' + [30, 90, 150, 210, 270, 330, 380].map(x => '<path d="M' + x + ' 88v-56"/><path d="M' + x + ' 50q-14-10-18 2M' + x + ' 42q14-12 18 0" fill="#6DBB46" stroke="none"/>').join('') + '</g>', 'left:0;bottom:8%;width:100%'),
    seedRow: () => svg(400, 60, '<g>' + [24, 72, 120, 168, 216, 264, 312, 360].map(x => '<path d="M' + x + ' 58v-26" stroke="#4E8F2E" stroke-width="5" stroke-linecap="round"/><path d="M' + x + ' 38q-22-14-26 4q14 6 26-4M' + x + ' 32q22-16 26 2q-14 8-26-2" fill="#5DB33C"/>').join('') + '</g>', 'left:0;bottom:8%;width:100%'),
    /* 3355 (Misty 5 Dec 13:52): three little calendar pages in the open sky (below the clouds, clear of them), in the clean cartoon style:
       a red top that says DAY, a big number, a dark outline like the people and animals */
    threeDays: () => '<div class="sp nol" style="left:40%;top:30%;display:flex;gap:4%;width:44%">' + [1, 2, 3].map(n => '<div style="flex:1;background:#fff;border:.45cqw solid #2B2450;border-radius:1.4cqw;overflow:hidden;text-align:center;box-shadow:0 .5cqw 0 rgba(43,36,80,.18)"><div style="background:#E0533D;border-bottom:.45cqw solid #2B2450;color:#fff;font:700 1.9cqw/1 sans-serif;letter-spacing:.14em;padding:.7cqw 0 .6cqw">DAY</div><div style="font:700 6cqw/1.15 Fredoka,\'COE Card Fredoka\',sans-serif;color:#2B2450;padding:.2cqw 0 .5cqw">' + n + '</div></div>').join('') + '</div>',
  };
  /* 3329c (Misty 14:52: "more creative, animated or cartoon"): every picture pops in, then moves in its own way */
  const ANIM = { '1f4a4': 'a-zz', '2728': 'a-tw', '2b50': 'a-tw', '2757': 'a-shake', '2753': 'a-shake', '1f4a8': 'a-dash', '2601': 'a-drift', '2600': 'a-sun', '1f319': 'a-sun', '1f4a6': 'a-drop',
    '1f407': 'a-hop', '1f43a': 'a-sneak', '1f426': 'a-fly', '1f438': 'a-hop', '1f410': 'a-hop', '1f42d': 'a-hop', '1f411': 'a-bob', '1f4a1': 'a-tw', '2764': 'a-beat', '1f389': 'a-beat', '1faa8': 'a-throw', '1f4ac': 'a-pop2', '1f528': 'a-hammer', '2696': 'a-tilt', '1f4a5': 'a-bang' };

  /* 3330 · our own cartoon people (Misty 14:59: the neighbour must not look like the man; "it doesn't look like he's fixing").
     o: { robe|shirt, pants, sash, hair: top|buns|short|official|straw|scarf|grey|braids|bald, hairCol, skin, beard, apron, kid }
     pose: stand|talk|point|hammer|pull|run|throw|hold|sit|sleep|wave|carry · mood: smile|worry|sad|wow|sleep|laugh|calm */
  function person(o, pose, mood){ o = o || {}; pose = pose || 'stand'; mood = mood || 'smile'; const tug = pose === 'tug'; if(tug) pose = 'pull';
    const S = o.skin || '#F3CBA5', HC = o.hairCol || '#2E2A33', robe = !!o.robe, top = o.robe || o.shirt || '#4F86C6', pants = o.pants || '#3B4A6B';
    const ang = { stand: [-14, 14], talk: [-14, 62], point: [-14, 92], hammer: [-14, 92], pull: [70, 80], run: [-40, 55], throw: [-14, 160], hold: [55, 60], sit: [20, 30], hug: [70, -86], sleep: [-14, 14], wave: [-14, 165], carry: [60, 65] }[pose] || [-14, 14];
    const arm = (x, y, a, front) => { const r = a * Math.PI / 180, L = 50, ex = x + Math.sin(r) * L, ey = y + Math.cos(r) * L;
      const ln = 'M' + x + ' ' + y + 'L' + ex.toFixed(1) + ' ' + ey.toFixed(1);
      let h = '<path d="' + ln + '" stroke="rgba(0,0,0,.28)" stroke-width="19" stroke-linecap="round"/><path d="' + ln + '" stroke="' + top + '" stroke-width="15" stroke-linecap="round"/><circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="7.5" fill="' + S + '"/>';
      if(front && pose === 'hammer'){ const ux = Math.cos(r), uy = -Math.sin(r), hx = ex + ux * 30, hy = ey + uy * 30, dx = Math.sin(r), dy = Math.cos(r);
        h += '<path d="M' + ex.toFixed(1) + ' ' + ey.toFixed(1) + 'L' + hx.toFixed(1) + ' ' + hy.toFixed(1) + '" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/>'
          + '<path d="M' + (hx - dx * 6).toFixed(1) + ' ' + (hy - dy * 6).toFixed(1) + 'L' + (hx + dx * 16).toFixed(1) + ' ' + (hy + dy * 16).toFixed(1) + '" stroke="#5E5E6A" stroke-width="13" stroke-linecap="round"/>'; }
      if(front && pose === 'throw') h += '<ellipse cx="' + ex.toFixed(1) + '" cy="' + (ey - 8).toFixed(1) + '" rx="11" ry="9" fill="#9A9AA6" stroke="#6F6F7A" stroke-width="3"/>';
      if(front && pose === 'pull' && !tug) h += '<g transform="translate(' + (ex + 4).toFixed(1) + ' ' + (ey + 2).toFixed(1) + ')"><path d="M0 0v34" stroke="#5E9E3A" stroke-width="4"/><path d="M0 8q-14-6-16 4q10 4 16-4M0 4q14-8 18 2q-10 6-18-2" fill="#6DBB46"/></g>';
      return h; };
    let legs;
    if(pose === 'run') legs = '<path d="M54 160L36 222M66 160L88 216" stroke="' + pants + '" stroke-width="15" stroke-linecap="round"/><ellipse cx="32" cy="226" rx="11" ry="6" fill="#2B2B33"/><ellipse cx="93" cy="219" rx="11" ry="6" fill="#2B2B33"/>';
    else if(pose === 'sit') legs = '<rect x="34" y="158" width="44" height="10" rx="4" fill="#9C6B3C"/><path d="M40 168v58M72 168v58" stroke="#7A5230" stroke-width="7" stroke-linecap="round"/>' + '<path d="M54 160L94 166L96 214M66 160L104 164L106 212" stroke="' + pants + '" stroke-width="15" stroke-linecap="round"/><ellipse cx="100" cy="219" rx="11" ry="6" fill="#2B2B33"/><ellipse cx="110" cy="217" rx="11" ry="6" fill="#2B2B33"/>';
    else legs = '<path d="M52 160v58M68 160v58" stroke="' + pants + '" stroke-width="15" stroke-linecap="round"/><ellipse cx="49" cy="224" rx="11" ry="6" fill="#2B2B33"/><ellipse cx="71" cy="224" rx="11" ry="6" fill="#2B2B33"/>';
    let body = robe ? '<path d="M36 96q0-16 24-16t24 16l10 112q-34 8-68 0z" fill="' + top + '" stroke="rgba(0,0,0,.28)" stroke-width="3" stroke-linejoin="round"/><path d="M60 82l-12 34M60 82l12 34" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none"/><rect x="37" y="126" width="46" height="10" rx="4" fill="' + (o.sash || '#F2C14E') + '"/>'
      : '<rect x="36" y="80" width="48" height="78" rx="16" fill="' + top + '" stroke="rgba(0,0,0,.28)" stroke-width="3"/>';
    if(o.apron) body += '<path d="M42 110h36v46H42z" fill="' + o.apron + '"/>';
    const lean = pose === 'pull' ? ' transform="rotate(-10 60 220)"' : pose === 'run' ? ' transform="rotate(8 60 220)"' : '';
    let hair = '';
    const hh = {
      top: '<path d="M34 50q0-30 26-30t26 30q-8-14-26-14t-26 14z" fill="' + HC + '"/><circle cx="60" cy="20" r="9" fill="' + HC + '"/><rect x="54" y="24" width="12" height="4" fill="#C0392B"/>',
      buns: '<path d="M34 50q0-30 26-30t26 30q-8-12-26-12t-26 12z" fill="' + HC + '"/><circle cx="38" cy="28" r="10" fill="' + HC + '"/><circle cx="82" cy="28" r="10" fill="' + HC + '"/>',
      short: '<path d="M33 52q-2-34 27-34t27 34q-6-16-27-16t-27 16z" fill="' + HC + '"/>',
      official: '<path d="M34 50q0-30 26-30t26 30q-8-14-26-14t-26 14z" fill="' + HC + '"/><path d="M38 26h44v-12H38z" fill="#1F1F28"/><path d="M38 20h-18v6h18M82 20h18v6H82" fill="#1F1F28"/>',
      straw: '<path d="M33 52q-2-34 27-34t27 34q-6-16-27-16t-27 16z" fill="' + HC + '"/><path d="M14 36L60 6l46 30z" fill="#E8C468" stroke="#B8922E" stroke-width="3"/>',
      scarf: '<path d="M30 58q0-40 30-40t30 40q-6-18-30-18t-30 18z" fill="' + (o.scarf || '#D9534F') + '"/><path d="M30 58q-4 16 6 22M90 58q4 16-6 22" stroke="' + (o.scarf || '#D9534F') + '" stroke-width="8" fill="none" stroke-linecap="round"/>',
      grey: '<path d="M33 52q-2-34 27-34t27 34q-6-16-27-16t-27 16z" fill="#C9C9CF"/>',
      braids: '<path d="M33 52q-2-34 27-34t27 34q-6-16-27-16t-27 16z" fill="' + HC + '"/><path d="M34 56q-6 24 2 40M86 56q6 24-2 40" stroke="' + HC + '" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="36" cy="98" r="5" fill="#E57373"/><circle cx="84" cy="98" r="5" fill="#E57373"/>',
      elf: '<path d="M30 46L58 -30L90 46q-30-12-60 0z" fill="#3E9B5A"/><circle cx="58" cy="-30" r="7" fill="#F2C14E"/><path d="M32 52l-14-10l10 16M88 52l14-10l-10 16" fill="' + S + '"/>',
      bald: '<path d="M34 54q-2-10 6-16M86 54q2-10-6-16" stroke="#C9C9CF" stroke-width="7" fill="none" stroke-linecap="round"/>'
    };
    hair = hh[o.hair || 'short'] || hh.short;
    const E = { smile: '<circle cx="51" cy="54" r="3.4" fill="#2E2A33"/><circle cx="69" cy="54" r="3.4" fill="#2E2A33"/><path d="M52 64q8 7 16 0" stroke="#2E2A33" stroke-width="3" fill="none" stroke-linecap="round"/>',
      calm: '<circle cx="51" cy="54" r="3.4" fill="#2E2A33"/><circle cx="69" cy="54" r="3.4" fill="#2E2A33"/><path d="M54 66h12" stroke="#2E2A33" stroke-width="3" stroke-linecap="round"/>',
      worry: '<path d="M45 49l10-4M75 49l-10-4" stroke="#2E2A33" stroke-width="3" stroke-linecap="round"/><circle cx="51" cy="55" r="3.4" fill="#2E2A33"/><circle cx="69" cy="55" r="3.4" fill="#2E2A33"/><path d="M53 68q7-6 14 0" stroke="#2E2A33" stroke-width="3" fill="none" stroke-linecap="round"/>',
      sad: '<path d="M45 47l10-3M75 47l-10-3" stroke="#2E2A33" stroke-width="3" stroke-linecap="round"/><circle cx="51" cy="55" r="3.4" fill="#2E2A33"/><circle cx="69" cy="55" r="3.4" fill="#2E2A33"/><path d="M53 69q7-6 14 0" stroke="#2E2A33" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M47 60q-3 6 0 9q3-3 0-9z" fill="#5DADE2"/>',
      wow: '<circle cx="51" cy="53" r="4" fill="#2E2A33"/><circle cx="69" cy="53" r="4" fill="#2E2A33"/><ellipse cx="60" cy="67" rx="5" ry="6" fill="#2E2A33"/>',
      sleep: '<path d="M46 55q5 4 10 0M64 55q5 4 10 0" stroke="#2E2A33" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M55 66h10" stroke="#2E2A33" stroke-width="3" stroke-linecap="round"/>',
      laugh: '<path d="M46 54q5-5 10 0M64 54q5-5 10 0" stroke="#2E2A33" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 62h20q-2 12-10 12t-10-12z" fill="#2E2A33"/>' };
    const face = (E[mood] || E.smile) + '<circle cx="44" cy="62" r="4" fill="#F4A3A3" opacity=".7"/><circle cx="76" cy="62" r="4" fill="#F4A3A3" opacity=".7"/>' + (o.beard ? '<path d="M44 68q16 22 32 0q-4 14-16 16q-12-2-16-16z" fill="' + (o.beard === 1 ? '#C9C9CF' : o.beard) + '"/>' : '');
    const frontArmCls = pose === 'hammer' ? ' class="pa-ham"' : pose === 'talk' ? ' class="pa-talk"' : pose === 'wave' ? ' class="pa-talk"' : '';
    return '<svg viewBox="0 -40 120 272" class="cperson' + (pose === 'pull' ? ' pp-pull' : '') + '" aria-hidden="true"><g' + lean + '>' + legs + '<g>' + arm(44, 90, ang[0], 0) + '</g>' + body + '<rect x="53" y="72" width="14" height="12" fill="' + S + '"/><circle cx="60" cy="54" r="26" fill="' + S + '"/>' + face + hair + '<g' + frontArmCls + ' style="transform-origin:76px 90px">' + arm(76, 90, ang[1], 1) + '</g></g></svg>'; }


  /* 3347 (Misty 5 Dec 11:59–12:00): Story Time follows our CLEAN CARTOON style — bold dark outlines, flat bright colours,
     every animal drawn in full (no face-only emoji), for every story now and every story added later. */
  const INK = '#2B2253', ok = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const legs4 = (xs, y, h, col) => xs.map(x => '<rect x="' + x + '" y="' + y + '" width="5.5" height="' + h + '" rx="2.75" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>').join('');
  const CART = {   /* all face LEFT except the lion (faces right); flip in a scene turns them round */
    sheepC: () => '<svg viewBox="0 0 100 100" class="cperson">' + legs4([30, 42, 58, 70], 70, 24, '#3A3346')
      + '<g fill="#fff" ' + ok + '>' + [[36, 58, 13], [50, 50, 14], [65, 52, 13], [76, 62, 12], [62, 70, 13], [44, 70, 13]].map(c => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>').join('') + '</g><ellipse cx="56" cy="62" rx="22" ry="12" fill="#fff"/>'
      + '<ellipse cx="22" cy="56" rx="11" ry="13" fill="#3A3346" ' + ok + '/><ellipse cx="29" cy="45" rx="6" ry="3.4" fill="#3A3346" ' + ok + ' transform="rotate(25 29 45)"/><circle cx="18" cy="53" r="2.6" fill="#fff"/><circle cx="17.4" cy="53" r="1.3" fill="' + INK + '"/><path d="M14 62q4 3 8 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    wolfC: () => '<svg viewBox="0 0 100 100" class="cperson"><path d="M82 58q16-6 14-24q-8 10-18 14z" fill="#7C8594" ' + ok + '/>' + legs4([30, 42, 60, 72], 68, 24, '#7C8594')
      + '<ellipse cx="54" cy="60" rx="30" ry="15" fill="#8E97A6" ' + ok + '/><path d="M36 70q16 6 34 0" stroke="#D9DDE4" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<path d="M30 52q-6-16-2-24l10 10z" fill="#7C8594" ' + ok + '/><path d="M14 46l-10 10q4 6 14 4z" fill="#B9C0CB" ' + ok + '/><path d="M32 40q-16-4-22 10q2 12 16 12q12 0 14-10z" fill="#8E97A6" ' + ok + '/>'
      + '<path d="M18 30l4 12 8-6z" fill="#7C8594" ' + ok + '/><circle cx="20" cy="48" r="2.4" fill="' + INK + '"/><circle cx="5" cy="55" r="2.6" fill="' + INK + '"/><path d="M8 60q5 3 10 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    wolfTake: () => '<svg viewBox="0 0 120 100" class="cperson">' + CART.wolfC().replace('<svg viewBox="0 0 100 100" class="cperson">', '<g transform="translate(20 0)">').replace('</svg>', '</g>')
      + '<g transform="translate(-2 30) scale(.42)">' + CART.sheepC().replace('<svg viewBox="0 0 100 100" class="cperson">', '').replace('</svg>', '') + '</g></svg>',
    foxC: () => '<svg viewBox="0 0 100 100" class="cperson"><path d="M76 58q22 2 22-20q-10 4-14 0q-8 8-14 12z" fill="#F08A2C" ' + ok + '/><path d="M93 41q4-2 5-3q0 8-6 12z" fill="#fff" ' + ok + '/>' + legs4([34, 44, 60, 70], 68, 22, '#5A3A2A')
      + '<ellipse cx="54" cy="60" rx="26" ry="13" fill="#F08A2C" ' + ok + '/><path d="M38 68q14 5 30 0" stroke="#FFF3E0" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<path d="M34 42q-14-2-26 10q8 10 22 8q10-2 10-12z" fill="#F08A2C" ' + ok + '/><path d="M8 52q8 8 20 6l-4-6z" fill="#fff" ' + ok + '/><path d="M24 40l2-16 10 12z" fill="#F08A2C" ' + ok + '/><path d="M33 42l6-14 6 14z" fill="#F08A2C" ' + ok + '/>'
      + '<circle cx="22" cy="46" r="2.4" fill="' + INK + '"/><circle cx="7" cy="52" r="2.4" fill="' + INK + '"/></svg>',
    lionC: () => '<svg viewBox="0 0 100 100" class="cperson"><path d="M20 60q-14 0-16-16" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M20 60q-14 0-16-16" stroke="#E2A43B" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="4" cy="42" r="5" fill="#9A5418" ' + ok + '/>'
      + legs4([24, 34, 54, 64], 66, 28, '#E2A43B') + '<ellipse cx="46" cy="60" rx="28" ry="15" fill="#F0B64C" ' + ok + '/>'
      + '<circle cx="76" cy="44" r="21" fill="#B5651D" ' + ok + '/><circle cx="79" cy="46" r="13" fill="#F6C65E" ' + ok + '/><circle cx="72" cy="31" r="4" fill="#F6C65E" ' + ok + '/><circle cx="87" cy="33" r="4" fill="#F6C65E" ' + ok + '/>'
      + '<circle cx="75" cy="44" r="2" fill="' + INK + '"/><circle cx="84" cy="44" r="2" fill="' + INK + '"/><path d="M78 50h5l-2.5 3z" fill="#7A3E12"/><path d="M80.5 53q-3 3-6 1M80.5 53q3 3 6 1" stroke="#7A3E12" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
    mouseC: () => '<svg viewBox="0 0 100 100" class="cperson"><path d="M74 78q22 4 22-14q0-10-8-8" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M74 78q22 4 22-14q0-10-8-8" stroke="#F2A7B8" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      + '<ellipse cx="54" cy="76" rx="24" ry="16" fill="#A9B0BC" ' + ok + '/><ellipse cx="44" cy="92" rx="6" ry="3.5" fill="#F2A7B8" ' + ok + '/><ellipse cx="64" cy="92" rx="6" ry="3.5" fill="#F2A7B8" ' + ok + '/>'
      + '<circle cx="38" cy="54" r="12" fill="#A9B0BC" ' + ok + '/><circle cx="38" cy="54" r="6" fill="#F2A7B8"/><path d="M32 66q-14 2-22 10q8 6 20 4q8-2 10-10z" fill="#A9B0BC" ' + ok + '/>'
      + '<circle cx="10" cy="76" r="3" fill="#E56B8A" ' + ok + '/><circle cx="24" cy="68" r="2.4" fill="' + INK + '"/><path d="M14 78l-10 4M14 76l-10-2" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/></svg>',
    frogC: () => '<svg viewBox="0 0 100 100" class="cperson"><ellipse cx="50" cy="72" rx="34" ry="22" fill="#6CB84A" ' + ok + '/><ellipse cx="50" cy="80" rx="22" ry="12" fill="#CFE9A8"/>'
      + '<path d="M18 86q-12 4-14 10h18M82 86q12 4 14 10H78" fill="#6CB84A" ' + ok + '/><path d="M34 92h-8M66 92h8" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
      + '<circle cx="32" cy="48" r="12" fill="#6CB84A" ' + ok + '/><circle cx="68" cy="48" r="12" fill="#6CB84A" ' + ok + '/><circle cx="32" cy="47" r="6.5" fill="#fff"/><circle cx="68" cy="47" r="6.5" fill="#fff"/><circle cx="33" cy="48" r="3.4" fill="' + INK + '"/><circle cx="67" cy="48" r="3.4" fill="' + INK + '"/>'
      + '<path d="M34 68q16 12 32 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="26" cy="66" r="4" fill="#F4A3A3" opacity=".6"/><circle cx="74" cy="66" r="4" fill="#F4A3A3" opacity=".6"/></svg>',
    boarC: () => '<svg viewBox="0 0 100 100" class="cperson"><path d="M80 56q12-2 12-12" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>' + legs4([32, 42, 62, 72], 70, 22, '#5A3A2A')
      + '<ellipse cx="56" cy="60" rx="30" ry="18" fill="#9A6A4A" ' + ok + '/><path d="M40 44q16-10 34-2" stroke="#6E4A33" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<path d="M34 46q-18 0-26 14q2 10 14 10h12q10-4 10-14z" fill="#9A6A4A" ' + ok + '/><ellipse cx="10" cy="62" rx="6" ry="7" fill="#E9A3A0" ' + ok + '/><path d="M30 46l4-12 8 10z" fill="#7E5236" ' + ok + '/>'
      + '<path d="M18 66q-6 2-6-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="24" cy="54" r="2.4" fill="' + INK + '"/></svg>',
    deerC: () => '<svg viewBox="0 0 100 100" class="cperson">' + legs4([34, 44, 62, 72], 62, 32, '#B07A45')
      + '<ellipse cx="56" cy="58" rx="26" ry="13" fill="#C98E52" ' + ok + '/><circle cx="80" cy="52" r="5" fill="#fff" ' + ok + '/><g fill="#fff"><circle cx="50" cy="54" r="2"/><circle cx="60" cy="52" r="2"/><circle cx="66" cy="58" r="2"/></g>'
      + '<path d="M34 54q-4-16 0-24l10 2q0 12-2 22z" fill="#C98E52" ' + ok + '/><path d="M36 30q-14 0-22 8q2 8 14 8q10 0 12-8z" fill="#C98E52" ' + ok + '/><circle cx="14" cy="40" r="2.6" fill="' + INK + '"/><circle cx="28" cy="35" r="2.2" fill="' + INK + '"/>'
      + '<path d="M38 28q-2-14 6-22M40 18l8-4M34 26q-8-10-4-20M32 16l-6-4" stroke="#7A5230" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M40 30l8-4-2 8z" fill="#C98E52" ' + ok + '/></svg>'
  };
  const SWAP = { '1f417': 'boarC', '1f98c': 'deerC', '1f411': 'sheepC', '1f43a': 'wolfC', '1f98a': 'foxC', '1f981': 'lionC', '1f42d': 'mouseC', '1f438': 'frogC' };
  /* sky and ground in the cartoon style: puffy clouds and a rolling hill with a dark line on top */
  const CLOUD_P = ['M20 40q-2-14 14-14q6-14 24-8q10-10 24 0q16-2 14 14q8 8-4 12H24q-10-2-4-4z', 'M170 30q-2-10 10-10q5-10 18-6q8-8 18 0q12-2 10 10q6 6-3 9H174q-8-1-4-3z', 'M300 44q-2-12 12-12q5-12 20-7q8-8 20 0q14-2 12 12q7 7-3 10H304q-9-2-4-3z'];
  /* 3369 (Misty 5 Dec 17:07 "layout covering the other is evident"): a background cloud is left out when a bubble, the sun or anything else
     on the page would sit on it. Boxes in % of the picture (left, top, right, bottom); the clouds are at the top 4–22%. */
  const CLOUD_BOX = [[3, 6.5, 30, 22], [40.5, 7, 60, 18], [73, 10.5, 95.5, 23]];
  const itemBox = t => { const [c, x, y, s] = t; if(c && c.say){ const w = String(c.say).length * 1.45 + 4, h = 8; return [x, 100 - y - h, x + w, 100 - y]; }
    const w = +s || 0, h = w * 4 / 3; return [x, 100 - y - h, x + w, 100 - y]; };
  const hits = (a, b) => a[0] < b[2] - 1 && a[2] > b[0] + 1 && a[1] < b[3] - 1 && a[3] > b[1] + 1;
  const CLOUDS_FOR = sc => { const B = (sc.i || []).map(itemBox); const keep = CLOUD_P.filter((p, k) => !B.some(b => hits(b, CLOUD_BOX[k])));
    return keep.length ? svg(400, 60, '<g fill="#fff">' + keep.map(d => '<path d="' + d + '"/>').join('') + '</g>', 'left:0;top:4%;width:100%;opacity:.95') : ''; };
  const HILL = (col, line) => '<svg class="sp nol" viewBox="0 0 400 120" preserveAspectRatio="none" style="left:0;right:0;bottom:0;width:100%;height:33%" aria-hidden="true"><path d="M0 26Q70 4 150 18T300 14T400 20V120H0Z" fill="' + col + '"/><path d="M0 26Q70 4 150 18T300 14T400 20" fill="none" stroke="' + line + '" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>';

  /* 3333 · drawn sleepers (Misty 15:24: "if sleeping ensure they really are sleeping") — eyes closed, lying down */
  const EYEZ = (x, y) => '<path d="M' + (x - 7) + ' ' + y + 'q7 6 14 0" stroke="#2E2A33" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  const DRAW = {
    hareSleep: () => '<svg viewBox="0 0 200 104" class="cperson"><ellipse cx="112" cy="74" rx="62" ry="27" fill="#A9B0BC"/><ellipse cx="112" cy="82" rx="46" ry="14" fill="#C3C8D1"/><circle cx="174" cy="64" r="11" fill="#fff"/>'
      + '<g transform="rotate(-8 80 50)"><ellipse cx="92" cy="48" rx="34" ry="9" fill="#A9B0BC"/><ellipse cx="94" cy="48" rx="26" ry="4.5" fill="#F2A7B8"/></g><g transform="rotate(4 80 58)"><ellipse cx="96" cy="58" rx="32" ry="8" fill="#9AA1AE"/></g>'
      + '<circle cx="54" cy="74" r="25" fill="#A9B0BC"/>' + EYEZ(46, 72) + '<circle cx="31" cy="80" r="4" fill="#F2A7B8"/><circle cx="58" cy="84" r="5" fill="#F4A3A3" opacity=".6"/><ellipse cx="44" cy="99" rx="14" ry="5" fill="#C3C8D1"/></svg>',
    lionSleep: () => '<svg viewBox="0 0 230 124" class="cperson"><path d="M190 92q30-4 30-30" stroke="#D38E2C" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="221" cy="58" r="8" fill="#9A5418"/>'
      + '<ellipse cx="136" cy="90" rx="72" ry="30" fill="#E8A93B"/><ellipse cx="150" cy="116" rx="20" ry="7" fill="#E8A93B"/><ellipse cx="96" cy="116" rx="22" ry="7" fill="#F2BE5C"/>'
      + '<circle cx="64" cy="80" r="42" fill="#B5651D"/><circle cx="34" cy="50" r="9" fill="#F2BE5C"/><circle cx="92" cy="50" r="9" fill="#F2BE5C"/><circle cx="62" cy="84" r="28" fill="#F2BE5C"/>'
      + EYEZ(50, 78) + EYEZ(74, 78) + '<path d="M56 90h12l-6 7z" fill="#7A3E12"/><path d="M62 97q-6 6-12 2M62 97q6 6 12 2" stroke="#7A3E12" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
    sheepSleep: () => '<svg viewBox="0 0 150 90" class="cperson"><g fill="#F4F4F6" stroke="#D9D9E0" stroke-width="2">' + [[50, 50], [72, 40], [96, 42], [116, 54], [104, 68], [78, 70], [56, 66]].map(c => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="22"/>').join('') + '</g>'
      + '<ellipse cx="30" cy="62" rx="20" ry="16" fill="#4A4A55"/><ellipse cx="22" cy="50" rx="9" ry="5" fill="#4A4A55" transform="rotate(30 22 50)"/><path d="M16 60q6 5 12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="86" rx="12" ry="4" fill="#4A4A55"/><ellipse cx="100" cy="86" rx="12" ry="4" fill="#4A4A55"/></svg>',
    paw: () => '<svg viewBox="0 0 120 80" class="cperson"><path d="M0 40q30-26 70-18q44 8 46 34q0 18-30 20H20q-20 0-20-36z" fill="#E8A93B" stroke="#B5651D" stroke-width="3"/><g fill="#F7D79A">' + [[62, 70], [80, 68], [98, 62]].map(c => '<ellipse cx="' + c[0] + '" cy="' + c[1] + '" rx="8" ry="6"/>').join('') + '</g></svg>',
    tad0: () => '<svg viewBox="0 0 90 40" class="cperson"><path d="M30 20q30-14 58 2q-28 2-58 6z" fill="#3E3A44"/><ellipse cx="24" cy="21" rx="20" ry="15" fill="#3E3A44"/><circle cx="14" cy="16" r="3" fill="#fff"/></svg>',
    tad2: () => '<svg viewBox="0 0 90 46" class="cperson"><path d="M30 20q30-14 58 2q-28 2-58 6z" fill="#3E3A44"/><path d="M36 30l8 12h6M30 32l4 12h6" stroke="#3E3A44" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="21" rx="20" ry="15" fill="#3E3A44"/><circle cx="14" cy="16" r="3" fill="#fff"/></svg>',
    tad4: () => '<svg viewBox="0 0 90 46" class="cperson"><path d="M32 20q26-12 50 2q-24 2-50 6z" fill="#4E6A3A"/><path d="M36 30l8 12h6M30 32l4 12h6M12 32l-6 10h-6M18 34l-2 10h-5" stroke="#4E6A3A" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="21" rx="20" ry="15" fill="#4E6A3A"/><circle cx="14" cy="15" r="4" fill="#fff"/><circle cx="14" cy="15" r="2" fill="#222"/></svg>',
    tadShort: () => '<svg viewBox="0 0 70 46" class="cperson"><path d="M34 22q12-6 22 2q-12 2-22 4z" fill="#5E9E3A"/><path d="M36 30l8 12h6M30 32l4 12h6M12 32l-6 10h-6M18 34l-2 10h-5" stroke="#5E9E3A" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="22" rx="20" ry="15" fill="#5E9E3A"/><circle cx="14" cy="13" r="5" fill="#fff"/><circle cx="14" cy="13" r="2.4" fill="#222"/></svg>',
    wave: () => '<svg viewBox="0 0 200 80" class="cperson" preserveAspectRatio="none"><path d="M0 14q25-14 50 0t50 0 50 0 50 0V80H0z" fill="#6BB8DE"/><path d="M0 14q25-14 50 0t50 0 50 0 50 0" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/></svg>',
    lily: () => '<svg viewBox="0 0 200 60" class="cperson"><path d="M100 30L196 22q4 30-96 34Q4 56 4 30q0-26 96-26q40 0 66 6z" fill="#4FA34A" stroke="#2F7A34" stroke-width="3"/><path d="M100 30L40 14M100 30l-50 18M100 30l40 22" stroke="#2F7A34" stroke-width="2" opacity=".5"/></svg>',
    bedOld: () => '<svg viewBox="0 0 260 150" class="cperson"><rect x="10" y="40" width="16" height="104" rx="5" fill="#8A5A2B"/><rect x="234" y="80" width="16" height="64" rx="5" fill="#8A5A2B"/><rect x="16" y="96" width="230" height="22" rx="6" fill="#9C6B3C"/>'
      + '<rect x="26" y="82" width="214" height="20" rx="8" fill="#F2F2F2"/><ellipse cx="62" cy="74" rx="32" ry="15" fill="#fff" stroke="#DADAE2" stroke-width="2"/>'
      + '<circle cx="64" cy="58" r="22" fill="#F3CBA5"/><path d="M42 52q2-22 22-22t22 22q-6-10-22-10t-22 10z" fill="#C9C9CF"/>' + EYEZ(56, 58) + EYEZ(72, 58) + '<path d="M50 66q14 18 28 0q-4 12-14 13q-10-1-14-13z" fill="#C9C9CF"/>'
      + '<path d="M84 64q70-14 156 4v32H84z" fill="#7C9CC9"/><path d="M84 74q70-12 156 4" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/></svg>'
  };
  function html(sc){ if(!sc) return ''; const bg = sc.bg || 'day';
    let h = '<div class="scn ct" style="background:' + (BG[bg] || BG.day) + ';background-color:' + (FLAT[bg] || FLAT.day) + '">';
    if(['day', 'morning', 'water', 'winter', 'dusk'].includes(bg) && !(sc.p || []).some(k => /^(wellInside|waterView|pondDeep)$/.test(k))) h += CLOUDS_FOR(sc);
    if(bg !== 'indoor' || sc.ground) h += bg === 'indoor' ? '<div class="sp" style="left:0;right:0;bottom:0;height:22%;background:' + GROUND.indoor + '"></div>' : HILL(GROUND[bg] || GROUND.day, bg === 'night' ? '#1B2347' : INK);
    else h += '<div class="sp" style="left:0;right:0;bottom:0;height:22%;background:' + GROUND.indoor + '"></div>';
    const IT = (sc.i || []).map((t, k) => [t, k]), back = IT.filter(z => z[0][6] === 'b'), front = IT.filter(z => z[0][6] !== 'b');
    const one = (t, k) => { const [c, x, y, s, flip, css] = t, an = ANIM[c] || 'a-bob';
      if(c && c.say){ h += '<span class="sw a-say" style="left:' + x + '%;bottom:' + y + '%;--d:' + (k * .12 + .3) + 's"><span class="si sayb' + (flip ? ' sayr' : '') + '">' + String(c.say).replace(/[<>&]/g, '') + '</span></span>'; return; }
      if(typeof c === 'string' && SWAP[c]) return one([{ draw: SWAP[c], an }, x, y, s, flip, css], k);
      if(c && c.draw && (DRAW[c.draw] || CART[c.draw])){ h += '<span class="sw ' + (c.an || 'a-breathe') + '" style="left:' + x + '%;bottom:' + y + '%;width:' + s + '%;--d:' + (k * .12) + 's"><span class="si" style="display:block;transform-origin:50% 100%;' + (flip ? 'transform:scaleX(-1);' : '') + (css || '') + '">' + (DRAW[c.draw] || CART[c.draw])() + '</span></span>'; return; }
      if(c && typeof c === 'object'){ h += '<span class="sw a-person" style="left:' + x + '%;bottom:' + y + '%;width:' + s + '%;--d:' + (k * .12) + 's"><span class="si" style="display:block;' + (flip ? 'transform:scaleX(-1);' : '') + (css || '') + '">' + person(c.o, c.pose, c.mood) + '</span></span>'; return; }
      h += '<span class="sw ' + an + '" style="left:' + x + '%;bottom:' + y + '%;width:' + s + '%;--d:' + (k * .12) + 's"><img class="si" alt="" src="' + PIC + c + '.svg" style="position:static;width:100%;' + (flip ? 'transform:scaleX(-1);' : '') + (css || '') + '"></span>'; };
    back.forEach(z => one(z[0], z[1]));
    (sc.p || []).forEach(k => { const a = String(k).split(':'), f = P[a[0]]; if(f) h += f(a[1]); });
    /* 3373: a night star steps aside when the moon or anything else on the page sits on it (same rule as the clouds) */
    if(bg === 'night' || bg === 'space') [[12, 82, 2.4], [30, 90, 1.8], [46, 78, 2.2], [62, 88, 1.6], [92, 64, 2]].filter(t => !(sc.i || []).map(itemBox).some(b => hits(b, itemBox([1, t[0], t[1], t[2]])))).forEach((t, k) => h += '<span class="sw a-tw" style="left:' + t[0] + '%;bottom:' + t[1] + '%;width:' + t[2] + '%;--d:' + (k * .4) + 's"><img class="si" alt="" src="' + PIC + '2b50.svg" style="position:static;width:100%"></span>');
    front.forEach(z => one(z[0], z[1]));
    return h + '</div>'; }
  const CSS = '.scn{container-type:inline-size}.scn .sw{position:absolute;display:block;animation:popin .55s cubic-bezier(.3,1.6,.5,1) both;animation-delay:var(--d,0s)}.scn .sw>.si{display:block;filter:drop-shadow(0 4px 3px rgba(0,0,0,.14))}'
    + '.scn .sw>.si{animation:var(--an) var(--t,3s) ease-in-out infinite;animation-delay:calc(var(--d,0s) + .55s)}'
    + '.scn .cperson{display:block;width:100%;height:auto;overflow:visible}.a-person{--an:bob;--t:3.4s}.pa-ham{animation:ham .8s ease-in-out infinite}.pa-talk{animation:talk 1.6s ease-in-out infinite}.pp-pull{animation:pull 1.4s ease-in-out infinite}'
    + '@keyframes ham{0%,100%{rotate:-30deg}45%{rotate:22deg}55%{rotate:22deg}}@keyframes talk{0%,100%{rotate:0deg}50%{rotate:-14deg}}@keyframes pull{0%,100%{translate:0 0}50%{translate:-5px 0}}'
    + '.a-say{--an:none}.scn .sayb{display:block;position:relative;background:#fff;border:3px solid #2F2752;border-radius:16px;padding:.35em .7em;font:400 2.6cqw/1.15 \'COE Card Fredoka\',\'Fredoka One\',sans-serif;color:#2F2752;white-space:nowrap;width:max-content;box-shadow:0 4px 0 rgba(47,39,82,.12)}'   /* 3408: the bubble grows with its words (text ran out of it) */
    + '.scn .sayb::after{content:"";position:absolute;left:18%;bottom:-12px;border:9px solid transparent;border-top-color:#2F2752;border-bottom:0}.scn .sayb.sayr::after{left:auto;right:18%}'
    + '.a-bob{--an:bob}.a-zz{--an:zz;--t:2.4s}.a-tw{--an:tw;--t:1.8s}.a-shake{--an:shake;--t:1.6s}.a-dash{--an:dash;--t:1.2s}.a-drift{--an:drift;--t:9s}.a-sun{--an:sun;--t:6s}.a-drop{--an:drop;--t:1.4s}'
    + '.a-hop{--an:hop;--t:1.6s}.a-sneak{--an:sneak;--t:2.6s}.a-fly{--an:fly;--t:2.2s}.a-beat{--an:beat;--t:1.2s}.a-throw{--an:throw;--t:1.8s}.a-pop2{--an:pop2;--t:2.4s}.a-hammer{--an:hammer;--t:.9s}.a-tilt{--an:tilt;--t:2s}.a-bang{--an:bang;--t:.8s}.a-breathe{--an:breathe;--t:3.2s}'
    + '@keyframes popin{0%{opacity:0;transform:scale(.3) translateY(20px)}100%{opacity:1;transform:none}}'
    + '@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -5px}}@keyframes zz{0%{translate:0 0;opacity:0}30%{opacity:1}100%{translate:8px -26px;opacity:0}}@keyframes tw{0%,100%{scale:1;opacity:1}50%{scale:.6;opacity:.5}}'
    + '@keyframes shake{0%,60%,100%{rotate:0deg}70%{rotate:-14deg}80%{rotate:12deg}90%{rotate:-6deg}}@keyframes dash{0%{translate:0 0;opacity:1}100%{translate:-20px 0;opacity:0}}@keyframes drift{0%,100%{translate:0 0}50%{translate:22px 0}}'
    + '@keyframes sun{0%,100%{scale:1;rotate:0deg}50%{scale:1.08;rotate:12deg}}@keyframes drop{0%{translate:0 -6px;opacity:0}40%{opacity:1}100%{translate:0 10px;opacity:0}}@keyframes hop{0%,100%{translate:0 0}40%{translate:0 -14px}60%{translate:0 -14px}}'
    + '@keyframes sneak{0%,100%{translate:0 0}50%{translate:10px 2px}}@keyframes fly{0%,100%{translate:0 0;rotate:0deg}50%{translate:6px -10px;rotate:-6deg}}@keyframes beat{0%,100%{scale:1}50%{scale:1.18}}'
    + '@keyframes throw{0%{translate:-20px 10px;rotate:0deg}60%{translate:18px -12px;rotate:220deg}100%{translate:-20px 10px;rotate:360deg}}@keyframes pop2{0%,100%{scale:1}10%{scale:1.15}20%{scale:1}}@keyframes hammer{0%,100%{rotate:0deg}50%{rotate:-35deg}}@keyframes breathe{0%,100%{scale:1 1}50%{scale:1.015 1.05}}@keyframes bang{0%,40%{scale:.2;opacity:0}50%{scale:1.15;opacity:1}75%{scale:.9;opacity:.8}100%{scale:.3;opacity:0}}@keyframes tilt{0%,100%{rotate:-6deg}50%{rotate:6deg}}'
    + '@media (prefers-reduced-motion:reduce){.scn .sw,.scn .sw>.si{animation:none}}'
    + '.scn{position:relative;width:100%;aspect-ratio:4/3;max-height:calc(100vh - 240px);border-radius:26px;overflow:hidden;box-shadow:0 8px 0 #E6E3EE}.scn .sp{position:absolute;display:block}.scn>.si{position:absolute;height:auto}'
    + 'body.fsm .scn{max-height:calc(100vh - 215px)}'
    /* 3347 · clean cartoon: one dark outline around every person, animal, object and prop */
    + '.scn.ct .sw>.si,.scn.ct .sp:not(.nol){filter:drop-shadow(1.6px 0 0 #2B2253) drop-shadow(-1.6px 0 0 #2B2253) drop-shadow(0 1.6px 0 #2B2253) drop-shadow(0 -1.6px 0 #2B2253) drop-shadow(0 4px 2px rgba(0,0,0,.12))}'
    + '.scn.ct .a-say .si{filter:none}';
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  window.COE_SCENE = { html };
})();
