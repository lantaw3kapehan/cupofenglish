/* 3329 · Story scenes (Misty 14:44: "I hope the sentences can match the photos!").
   Each story page is drawn as a simple picture that shows exactly what the sentence says,
   made from the same picture set as Class Games (Twemoji, CC BY 4.0) on a plain background.
   A scene: { bg: 'day'|'morning'|'dusk'|'night'|'indoor'|'water'|'grass', p: [props], i: [[pic, x%, y%(from bottom), size%, flip, extra css]] } */
(function(){
  const PIC = '../games/pics/';
  const BG = {
    day: 'linear-gradient(#BFE6FF 0%,#E8F6FF 62%)', morning: 'linear-gradient(#FFE3C2 0%,#FFF4E2 62%)', dusk: 'linear-gradient(#F6B98B 0%,#FCE2C8 62%)',
    night: 'linear-gradient(#1F2A55 0%,#3B4A80 62%)', indoor: 'linear-gradient(#F3E6D3 0%,#F9F1E6 70%)', water: 'linear-gradient(#BFE6FF 0%,#E8F6FF 55%)'
  };
  const FLAT = { day: '#D3EEFF', morning: '#FFEBD2', dusk: '#F9CDA9', night: '#2B3868', indoor: '#F6ECDD', water: '#D3EEFF' };   /* plain colour under each sky, so copies (which draw flat colours) keep the sky */
  const GROUND = { day: '#9FD37B', morning: '#A9D684', dusk: '#B5C27A', night: '#3E6B4A', indoor: '#C9A27A', water: '#9FD37B' };
  const svg = (w, h, body, css) => '<svg class="sp" viewBox="0 0 ' + w + ' ' + h + '" style="' + css + '" aria-hidden="true">' + body + '</svg>';
  /* props drawn in plain shapes */
  const P = {
    fence: () => svg(400, 60, '<g fill="#B07A45" stroke="#7A5230" stroke-width="2">' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => '<rect x="' + (k * 55 + 6) + '" y="4" width="12" height="54" rx="3"/>').join('') + '<rect x="0" y="14" width="400" height="9" rx="3"/><rect x="0" y="36" width="400" height="9" rx="3"/></g>', 'left:4%;bottom:20%;width:92%'),
    fenceHole: () => svg(400, 60, '<g fill="#B07A45" stroke="#7A5230" stroke-width="2">' + [0, 1, 2, 4, 5, 6, 7].map(k => '<rect x="' + (k * 55 + 6) + '" y="4" width="12" height="54" rx="3"/>').join('') + '<rect x="0" y="14" width="150" height="9" rx="3"/><rect x="0" y="36" width="150" height="9" rx="3"/><rect x="215" y="14" width="185" height="9" rx="3"/><rect x="215" y="36" width="185" height="9" rx="3"/></g><path d="M150 12l14 6-10 8 12 8-16 6M215 12l-12 7 9 7-11 9 14 6" stroke="#7A5230" stroke-width="3" fill="none"/>', 'left:4%;bottom:20%;width:92%'),
    fenceFixed: () => svg(400, 60, '<g fill="#B07A45" stroke="#7A5230" stroke-width="2">' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => '<rect x="' + (k * 55 + 6) + '" y="2" width="14" height="56" rx="3"/>').join('') + '<rect x="0" y="12" width="400" height="11" rx="3"/><rect x="0" y="34" width="400" height="11" rx="3"/></g><rect x="150" y="10" width="66" height="38" rx="4" fill="#C98E52" stroke="#7A5230" stroke-width="2"/>', 'left:4%;bottom:20%;width:92%'),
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
    sweat: () => ''
  };
  /* 3329c (Misty 14:52: "more creative, animated or cartoon"): every picture pops in, then moves in its own way */
  const ANIM = { '1f4a4': 'a-zz', '2728': 'a-tw', '2b50': 'a-tw', '2757': 'a-shake', '2753': 'a-shake', '1f4a8': 'a-dash', '2601': 'a-drift', '2600': 'a-sun', '1f319': 'a-sun', '1f4a6': 'a-drop',
    '1f407': 'a-hop', '1f43a': 'a-sneak', '1f426': 'a-fly', '1f438': 'a-hop', '1f410': 'a-hop', '1f42d': 'a-hop', '1f411': 'a-bob', '1f4a1': 'a-tw', '2764': 'a-beat', '1f389': 'a-beat', '1faa8': 'a-throw', '1f4ac': 'a-pop2', '1f528': 'a-hammer', '2696': 'a-tilt' };
  function html(sc){ if(!sc) return ''; const bg = sc.bg || 'day';
    let h = '<div class="scn" style="background:' + (BG[bg] || BG.day) + ';background-color:' + (FLAT[bg] || FLAT.day) + '">';
    if(bg !== 'indoor' || sc.ground) h += '<div class="sp" style="left:0;right:0;bottom:0;height:' + (bg === 'indoor' ? 22 : 30) + '%;background:' + (GROUND[bg] || GROUND.day) + '"></div>';
    else h += '<div class="sp" style="left:0;right:0;bottom:0;height:22%;background:' + GROUND.indoor + '"></div>';
    (sc.p || []).forEach(k => { const a = String(k).split(':'), f = P[a[0]]; if(f) h += f(a[1]); });
    if(bg === 'night') [[12, 82, 2.4], [30, 90, 1.8], [46, 78, 2.2], [62, 88, 1.6], [92, 64, 2]].forEach((t, k) => h += '<span class="sw a-tw" style="left:' + t[0] + '%;bottom:' + t[1] + '%;width:' + t[2] + '%;--d:' + (k * .4) + 's"><img class="si" alt="" src="' + PIC + '2b50.svg" style="position:static;width:100%"></span>');
    (sc.i || []).forEach((t, k) => { const [c, x, y, s, flip, css] = t, an = ANIM[c] || 'a-bob';
      h += '<span class="sw ' + an + '" style="left:' + x + '%;bottom:' + y + '%;width:' + s + '%;--d:' + (k * .12) + 's"><img class="si" alt="" src="' + PIC + c + '.svg" style="position:static;width:100%;' + (flip ? 'transform:scaleX(-1);' : '') + (css || '') + '"></span>'; });
    return h + '</div>'; }
  const CSS = '.scn .sw{position:absolute;display:block;animation:popin .55s cubic-bezier(.3,1.6,.5,1) both;animation-delay:var(--d,0s)}.scn .sw>.si{display:block;filter:drop-shadow(0 4px 3px rgba(0,0,0,.14))}'
    + '.scn .sw>.si{animation:var(--an) var(--t,3s) ease-in-out infinite;animation-delay:calc(var(--d,0s) + .55s)}'
    + '.a-bob{--an:bob}.a-zz{--an:zz;--t:2.4s}.a-tw{--an:tw;--t:1.8s}.a-shake{--an:shake;--t:1.6s}.a-dash{--an:dash;--t:1.2s}.a-drift{--an:drift;--t:9s}.a-sun{--an:sun;--t:6s}.a-drop{--an:drop;--t:1.4s}'
    + '.a-hop{--an:hop;--t:1.6s}.a-sneak{--an:sneak;--t:2.6s}.a-fly{--an:fly;--t:2.2s}.a-beat{--an:beat;--t:1.2s}.a-throw{--an:throw;--t:1.8s}.a-pop2{--an:pop2;--t:2.4s}.a-hammer{--an:hammer;--t:.9s}.a-tilt{--an:tilt;--t:2s}'
    + '@keyframes popin{0%{opacity:0;transform:scale(.3) translateY(20px)}100%{opacity:1;transform:none}}'
    + '@keyframes bob{0%,100%{translate:0 0}50%{translate:0 -5px}}@keyframes zz{0%{translate:0 0;opacity:0}30%{opacity:1}100%{translate:8px -26px;opacity:0}}@keyframes tw{0%,100%{scale:1;opacity:1}50%{scale:.6;opacity:.5}}'
    + '@keyframes shake{0%,60%,100%{rotate:0deg}70%{rotate:-14deg}80%{rotate:12deg}90%{rotate:-6deg}}@keyframes dash{0%{translate:0 0;opacity:1}100%{translate:-20px 0;opacity:0}}@keyframes drift{0%,100%{translate:0 0}50%{translate:22px 0}}'
    + '@keyframes sun{0%,100%{scale:1;rotate:0deg}50%{scale:1.08;rotate:12deg}}@keyframes drop{0%{translate:0 -6px;opacity:0}40%{opacity:1}100%{translate:0 10px;opacity:0}}@keyframes hop{0%,100%{translate:0 0}40%{translate:0 -14px}60%{translate:0 -14px}}'
    + '@keyframes sneak{0%,100%{translate:0 0}50%{translate:10px 2px}}@keyframes fly{0%,100%{translate:0 0;rotate:0deg}50%{translate:6px -10px;rotate:-6deg}}@keyframes beat{0%,100%{scale:1}50%{scale:1.18}}'
    + '@keyframes throw{0%{translate:-20px 10px;rotate:0deg}60%{translate:18px -12px;rotate:220deg}100%{translate:-20px 10px;rotate:360deg}}@keyframes pop2{0%,100%{scale:1}10%{scale:1.15}20%{scale:1}}@keyframes hammer{0%,100%{rotate:0deg}50%{rotate:-35deg}}@keyframes tilt{0%,100%{rotate:-6deg}50%{rotate:6deg}}'
    + '@media (prefers-reduced-motion:reduce){.scn .sw,.scn .sw>.si{animation:none}}'
    + '.scn{position:relative;width:100%;aspect-ratio:4/3;max-height:calc(100vh - 240px);border-radius:26px;overflow:hidden;box-shadow:0 8px 0 #E6E3EE}.scn .sp{position:absolute;display:block}.scn>.si{position:absolute;height:auto}'
    + 'body.fsm .scn{max-height:calc(100vh - 215px)}';
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  window.COE_SCENE = { html };
})();
