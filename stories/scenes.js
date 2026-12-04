/* 3329 · A cartoon scene for every page, drawn to match the sentence (Misty 14:45: "it can be in cartoons, animated … whatever is best").
   [pic, x%, y% from bottom, width%, flip, css] · pictures: Twemoji (CC BY 4.0) · props are drawn in scene.js */
(function(){
  const F = '1f468-200d-1f33e', M = '1f468', SH = '1f411', WO = '1f43a', MOON = '1f319', SUN = '2600', HOUSE = '1f3e0', ZZ = '1f4a4', EX = '2757', Q = '2753', SAY = '1f4ac',
    SAD = '1f622', WOW = '1f632', IDEA = '1f4a1', THINK = '1f914', SWEAT = '1f4a6', DASH = '1f4a8', SPARK = '2728', HAPPY = '1f60a', LAUGH = '1f923', SEED = '1f331', LEAF = '1f342',
    BOY = '1f466', GIRL = '1f467', KID = '1f9d2', RUN = '1f3c3', ROCK = '1faa8', HARE = '1f407', TORT = '1f422', LION = '1f981', MOUSE = '1f42d', GOAT = '1f410', TROLL = '1f9cc',
    OLDM = '1f474', OLDW = '1f475', DOG = '1f415', CAT = '1f408', SHOE = '1f45e', ELF = '1f9dd', FROG = '1f438', BIRD = '1f426', ELE = '1f418', CLOUD = '2601', TREE = '1f333',
    SCALE = '2696', HAMMER = '1f528', TIRED = '1f62b', PLEAD = '1f97a', STRONG = '1f4aa', PARTY = '1f389', HEART = '2764', RELIEF = '1f60c', CROWD = '1f465', SCREAM = '1f631';
  const seeds = (y, s) => [8, 22, 36, 50, 64, 78].map(x => [SEED, x + 4, y, s]);
  const SC = {
    'sheep-pen': [
      { bg: 'night', p: ['fence'], i: [[HOUSE, 2, 24, 18], [SH, 30, 22, 13], [SH, 48, 22, 13], [SH, 66, 22, 13], [ZZ, 60, 46, 7], [MOON, 80, 72, 11]] },
      { bg: 'morning', p: ['fenceHole'], i: [[M, 6, 6, 20], [Q, 22, 40, 7], [SH, 16, 22, 12], [SH, 66, 22, 12], [EX, 44, 46, 7], [SUN, 82, 72, 10]] },
      { bg: 'night', p: ['fenceHole'], i: [[WO, 36, 14, 22], [SH, 68, 22, 12], [SH, 82, 22, 12], [MOON, 8, 72, 11]] },
      { bg: 'day', p: ['fenceHole'], i: [[M, 8, 6, 22], [M, 66, 6, 22, 1], [SAY, 80, 50, 9], [SH, 34, 26, 10], [SUN, 84, 74, 9]] },
      { bg: 'morning', p: ['fenceHole'], i: [[M, 8, 6, 22], [SAD, 24, 42, 7], [SH, 66, 22, 12], [EX, 46, 46, 7], [SUN, 82, 72, 10]] },
      { bg: 'day', p: ['fenceFixed'], i: [[M, 4, 6, 22], [HAMMER, 22, 22, 8], [SH, 40, 22, 12], [SH, 56, 22, 12], [SH, 72, 22, 12], [SPARK, 48, 50, 8], [SUN, 84, 74, 9]] }],
    'pull-plants': [
      { bg: 'day', p: ['rows'], i: [[F, 4, 6, 22]].concat(seeds(8, 6).slice(2)).concat([[SUN, 84, 72, 10]]) },
      { bg: 'day', p: ['rows'], i: [[F, 70, 6, 22, 1], [THINK, 86, 42, 7]].concat(seeds(8, 6).slice(0, 4)).concat([[SUN, 10, 72, 10]]) },
      { bg: 'day', p: ['rows'], i: [[F, 40, 6, 24], [IDEA, 58, 44, 9]].concat(seeds(8, 6).slice(0, 2)).concat(seeds(8, 6).slice(4)) },
      { bg: 'dusk', p: ['rows'], i: [[F, 46, 6, 22], [SWEAT, 62, 40, 7], [SEED, 8, 12, 9], [SEED, 20, 12, 9], [SEED, 32, 12, 9], [SEED, 74, 8, 6], [SEED, 86, 8, 6], [SUN, 80, 56, 10]] },
      { bg: 'indoor', p: ['windowDay'], i: [[F, 34, 8, 26], [TIRED, 58, 48, 10], [SWEAT, 30, 50, 7]] },
      { bg: 'day', p: ['rows'], i: [[BOY, 66, 6, 20, 1], [WOW, 80, 44, 8], [LEAF, 8, 10, 8], [LEAF, 22, 8, 8], [LEAF, 36, 10, 8], [LEAF, 50, 8, 8]] }],
    'tree-stump': [
      { bg: 'day', p: ['rows', 'stump'], i: [[F, 6, 6, 22], [SEED, 74, 8, 7], [SEED, 86, 8, 7], [SUN, 84, 72, 10]] },
      { bg: 'day', p: ['stump'], i: [[HARE, 24, 16, 15], [DASH, 10, 22, 8], [EX, 56, 44, 7]] },
      { bg: 'day', p: ['stump'], i: [[F, 18, 6, 22], [HARE, 30, 34, 10, 0, 'transform:rotate(90deg)'], [HAPPY, 30, 54, 7], [SUN, 84, 72, 10]] },
      { bg: 'day', p: ['stump'], i: [[F, 64, 8, 20, 1], [ '1fab5', 8, 10, 14], [THINK, 78, 42, 7]] },
      { bg: 'night', p: ['stump'], i: [[F, 64, 8, 20, 1], [Q, 80, 42, 7], [MOON, 10, 72, 11], [ZZ, 30, 60, 6]] },
      { bg: 'day', p: ['stump'], i: [[F, 64, 8, 20, 1], [CROWD, 4, 6, 24], [LAUGH, 8, 46, 8], [LAUGH, 22, 52, 8], [LEAF, 40, 10, 6]] }],
    'frog-well': [
      { bg: 'day', p: ['wellInside'], i: [[FROG, 38, 4, 24], [CLOUD, 46, 66, 8]] },
      { bg: 'day', p: ['well'], i: [[BIRD, 50, 39, 13], [SUN, 82, 72, 10], [CLOUD, 10, 70, 12]] },
      { bg: 'day', p: ['well'], i: [[BIRD, 50, 39, 13], [SAY, 64, 56, 9], [FROG, 38, 30, 8, 0, 'opacity:.95'], [SUN, 82, 72, 10]] },
      { bg: 'day', p: ['wellInside'], i: [[FROG, 38, 4, 24], [SAY, 60, 28, 10]] },
      { bg: 'day', p: ['trees'], i: [[BIRD, 36, 46, 16], [CLOUD, 6, 70, 14], [CLOUD, 70, 76, 12], [SUN, 84, 56, 10], [SPARK, 56, 64, 7]] },
      { bg: 'day', p: ['well'], i: [[FROG, 40, 44, 16], [SPARK, 60, 62, 7], [BIRD, 72, 36, 12, 1], [SUN, 84, 74, 9]] }],
    'elephant': [
      { bg: 'day', i: [[M, 8, 6, 22], [ELE, 38, 10, 36], [SPARK, 70, 56, 8], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['wall'], i: [[ELE, 22, 8, 50], [M, 78, 6, 14]] },
      { bg: 'day', i: [[ELE, 4, 8, 36], [CROWD, 58, 6, 26], [SCALE, 58, 46, 9], [Q, 72, 50, 8]] },
      { bg: 'day', i: [[M, 6, 6, 22], [BOY, 34, 6, 18], [IDEA, 46, 40, 9], [ELE, 64, 8, 30, 1]] },
      { bg: 'water', p: ['river', 'boatLine'], i: [[ELE, 34, 34, 30], [SUN, 84, 74, 9]] },
      { bg: 'water', p: ['river', 'boatLine', 'stones'], i: [[SCALE, 80, 50, 10], [SPARK, 14, 58, 8], [BOY, 4, 40, 12]] }],
    'sima-guang': [
      { bg: 'day', p: ['wall', 'jar'], i: [[BOY, 6, 6, 17], [GIRL, 20, 6, 16], [KID, 70, 6, 16], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[KID, 42, 46, 14], [BOY, 8, 6, 16], [GIRL, 72, 6, 16]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[SWEAT, 46, 50, 10], [EX, 64, 54, 7], [SCREAM, 14, 40, 8], [GIRL, 8, 6, 16]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[RUN, 4, 6, 18, 1], [RUN, 76, 6, 18], [SCREAM, 22, 40, 7]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[BOY, 10, 6, 20], [ROCK, 28, 30, 9], [STRONG, 24, 46, 7]] },
      { bg: 'day', p: ['wall', 'jarBroken'], i: [[BOY, 8, 6, 20], [KID, 72, 6, 16], [RELIEF, 82, 40, 7], [SPARK, 50, 62, 8]] }],
    'tortoise-hare': [
      { bg: 'day', i: [[HARE, 16, 10, 18], [LAUGH, 30, 40, 8], [TORT, 60, 10, 18], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 20, 10, 18], [SAY, 34, 36, 9], [HARE, 46, 10, 16]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 4, 10, 12], [HARE, 56, 10, 18], [DASH, 44, 16, 8]] },
      { bg: 'day', p: ['trees', 'finish'], i: [[TREE, 22, 12, 22], [HARE, 40, 10, 18, 0, 'transform:rotate(-12deg)'], [ZZ, 54, 34, 8], [TORT, 4, 10, 10]] },
      { bg: 'dusk', p: ['finish'], i: [[TORT, 46, 10, 16], [HARE, 10, 10, 14, 0, 'transform:rotate(-12deg)'], [ZZ, 22, 30, 7]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 72, 10, 16], [SPARK, 78, 40, 8], [HARE, 10, 10, 14], [WOW, 22, 32, 7]] }],
    'lion-mouse': [
      { bg: 'day', p: ['trees'], i: [[LION, 22, 8, 36], [ZZ, 58, 44, 8], [MOUSE, 30, 44, 8]] },
      { bg: 'day', p: ['trees'], i: [[LION, 22, 8, 36], [MOUSE, 58, 26, 8], [EX, 66, 44, 7]] },
      { bg: 'day', i: [[MOUSE, 24, 10, 14], [PLEAD, 36, 34, 8], [LION, 56, 8, 30, 1]] },
      { bg: 'day', i: [[LION, 10, 8, 30], [LAUGH, 38, 46, 9], [MOUSE, 72, 8, 10, 1], [DASH, 84, 12, 7]] },
      { bg: 'day', p: ['trees', 'net'], i: [[LION, 30, 12, 34], [SAD, 62, 54, 8]] },
      { bg: 'day', p: ['trees', 'netCut'], i: [[LION, 26, 12, 34], [MOUSE, 64, 12, 10, 1], [HAPPY, 52, 54, 8], [SPARK, 76, 50, 7]] }],
    'billy-goats': [
      { bg: 'day', p: ['hill'], i: [[GOAT, 2, 8, 10], [GOAT, 12, 8, 13], [GOAT, 26, 8, 17], [SUN, 84, 76, 9]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[TROLL, 40, 4, 20], [GOAT, 2, 40, 10]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 40, 46, 10], [SAY, 50, 62, 7], [TROLL, 40, 4, 20]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 40, 46, 13], [TROLL, 40, 4, 20], [GOAT, 86, 40, 9]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 34, 46, 18], [STRONG, 52, 64, 7], [TROLL, 62, 2, 16, 0, 'transform:rotate(25deg)'], [SWEAT, 76, 14, 8]] },
      { bg: 'day', p: ['hill'], i: [[GOAT, 46, 36, 10], [GOAT, 60, 40, 13], [GOAT, 76, 38, 17], [SPARK, 60, 64, 8], [SUN, 10, 74, 9]] }],
    'turnip': [
      { bg: 'day', p: ['turnip'], i: [[OLDM, 40, 6, 22], [HAPPY, 58, 44, 7], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['turnip'], i: [[OLDM, 30, 6, 22, 1], [SWEAT, 50, 44, 7]] },
      { bg: 'day', p: ['turnip'], i: [[OLDM, 30, 6, 20, 1], [OLDW, 48, 6, 20, 1], [SWEAT, 64, 42, 7]] },
      { bg: 'day', p: ['turnip'], i: [[OLDM, 30, 6, 18, 1], [OLDW, 44, 6, 18, 1], [GIRL, 58, 6, 15, 1], [DOG, 72, 6, 12, 1], [CAT, 84, 6, 10, 1]] },
      { bg: 'day', p: ['turnip'], i: [[OLDM, 30, 6, 16, 1], [OLDW, 42, 6, 16, 1], [GIRL, 54, 6, 14, 1], [DOG, 66, 6, 11, 1], [CAT, 77, 6, 9, 1], [MOUSE, 87, 6, 7, 1]] },
      { bg: 'day', p: ['turnip:1'], i: [[OLDM, 36, 6, 16], [OLDW, 50, 6, 16], [GIRL, 64, 6, 14], [DOG, 76, 6, 10], [CAT, 86, 6, 8], [PARTY, 46, 54, 9]] }],
    'lion-hare': [
      { bg: 'day', p: ['trees'], i: [[LION, 32, 8, 32], [SAD, 76, 44, 7], [HARE, 80, 8, 10, 1]] },
      { bg: 'day', p: ['trees'], i: [[HARE, 34, 8, 16], [THINK, 50, 34, 8], [SUN, 84, 74, 9]] },
      { bg: 'day', i: [[LION, 50, 8, 30, 1], [SAY, 46, 50, 9], [HARE, 14, 8, 15], [SAY, 28, 32, 7]] },
      { bg: 'day', p: ['well'], i: [[HARE, 8, 8, 13], [LION, 70, 8, 26, 1]] },
      { bg: 'day', p: ['well'], i: [[LION, 34, 38, 24], [LION, 38, 18, 18, 0, 'transform:scaleY(-1);opacity:.45'], [WOW, 62, 60, 7]] },
      { bg: 'day', p: ['well'], i: [[SWEAT, 44, 38, 10], [HARE, 6, 8, 13], [HARE, 76, 8, 11, 1], [HAPPY, 20, 34, 7], [SPARK, 84, 48, 7]] }],
    'elves': [
      { bg: 'indoor', p: ['table', 'leather'], i: [[OLDM, 4, 8, 22]] },
      { bg: 'indoor', p: ['window', 'table', 'leather'], i: [[OLDM, 76, 8, 18, 1], [ZZ, 90, 40, 6], [MOON, 80, 74, 7]] },
      { bg: 'indoor', p: ['windowDay', 'table'], i: [[SHOE, 34, 31, 15], [SHOE, 52, 31, 15], [SPARK, 46, 50, 8], [OLDM, 4, 8, 20], [WOW, 20, 44, 7]] },
      { bg: 'indoor', p: ['windowDay', 'table'], i: [[SHOE, 22, 31, 12], [SHOE, 36, 31, 12], [SHOE, 50, 31, 12], [SHOE, 64, 31, 12], [OLDM, 2, 8, 18], [HAPPY, 16, 42, 7]] },
      { bg: 'indoor', p: ['window', 'table', 'leather'], i: [[ELF, 26, 31, 12], [ELF, 62, 31, 12, 1], [OLDM, 2, 8, 14], [OLDW, 14, 8, 13], [MOON, 80, 74, 7]] },
      { bg: 'indoor', p: ['windowDay', 'table', 'tinyClothes'], i: [[ELF, 6, 8, 13], [ELF, 82, 8, 13, 1], [HEART, 46, 56, 8], [OLDM, 64, 8, 14, 1]] }]
  };
  /* 3329b: the face-only pictures (man, boy, girl, grandpa, grandma) become full-body people standing on the ground */
  const BODY = { '1f468': ['1f9cd-200d-2642', .42], '1f468-200d-1f33e': ['1f9cd-200d-2642', .42], '1f474': ['1f9cd-200d-2642', .45], '1f475': ['1f9cd-200d-2640', .45],
    '1f466': ['1f9cd', .36], '1f9d2': ['1f9cd', .36], '1f467': ['1f9cd-200d-2640', .36], '1f465': ['1f9cd-200d-2640', .42], '1f3c3': ['1f3c3-200d-2642', .5] };
  Object.keys(SC).forEach(k => SC[k].forEach(sc => (sc.i || []).forEach(t => { const b = BODY[t[0]]; if(b){ t[0] = b[0]; t[3] = Math.round(t[3] * b[1] * 10) / 10; t[2] = Math.min(t[2], 10) + (t[2] > 20 ? t[2] - 10 : 0); } })));
  window.COE_SCENES = SC;
})();
