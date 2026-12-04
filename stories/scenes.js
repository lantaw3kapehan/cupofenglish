/* 3330 · A cartoon scene for every page, drawn to act out the sentence (Misty 14:59/15:01).
   People are our own cartoon characters (scene.js person): every character in a story has its own look, so the neighbour never looks like the man;
   poses show the action (hammer, pull, talk, point, throw, run, sit). Animals and small signs: Twemoji (CC BY 4.0).
   Item: [pic | {o, pose, mood}, x%, y% from bottom, width%, flip, css, 'b' = behind the fence/props] */
(function(){
  const P = (o, pose, mood) => ({ o, pose, mood });
  const SH = '1f411', WO = '1f43a', MOON = '1f319', SUN = '2600', HOUSE = '1f3e0', ZZ = '1f4a4', EX = '2757', Q = '2753', SAY = '1f4ac', IDEA = '1f4a1', SWEAT = '1f4a6', DASH = '1f4a8',
    SPARK = '2728', LEAF = '1f342', HARE = '1f407', TORT = '1f422', LION = '1f981', MOUSE = '1f42d', GOAT = '1f410', TROLL = '1f9cc', DOG = '1f415', CAT = '1f408', SHOE = '1f45e', ELF = '1f9dd',
    FROG = '1f438', BIRD = '1f426', ELE = '1f418', CLOUD = '2601', TREE = '1f333', SCALE = '2696', PARTY = '1f389', HEART = '2764';
  /* the people of each story */
  const MAN = { robe: '#4F86C6', sash: '#F2C14E', hair: 'top' }, NEIGH = { robe: '#D9822B', sash: '#7A4E2D', hair: 'straw', beard: '#3A3A3A' };
  const FARM = { shirt: '#7FA65A', pants: '#5B4636', hair: 'straw' }, SON = { shirt: '#E0A33B', pants: '#4B5B7A', hair: 'buns' };
  const SONG = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'top' }, V1 = { robe: '#B5654A', sash: '#E8C468', hair: 'short' }, V2 = { robe: '#7E9C5A', sash: '#F2F2F2', hair: 'scarf', scarf: '#8E5BA8' }, V3 = { shirt: '#C9A227', pants: '#5B4636', hair: 'straw', beard: 1 };
  const CAO = { robe: '#B03A2E', sash: '#E8C468', hair: 'official', beard: '#2E2A33' }, CHONG = { robe: '#E8B33B', sash: '#C0392B', hair: 'buns' }, OFF1 = { robe: '#3F6E9E', sash: '#9AB8D6', hair: 'official' }, OFF2 = { robe: '#5A7D4A', sash: '#E8C468', hair: 'official', beard: 1 };
  const SIMA = { robe: '#3F6E9E', sash: '#F2C14E', hair: 'buns' }, BOY = { robe: '#5FA35A', sash: '#F2F2F2', hair: 'top' }, KID2 = { robe: '#E07A9B', sash: '#F2C14E', hair: 'braids' }, KID3 = { robe: '#E8A33B', sash: '#7A4E2D', hair: 'short' };
  const GPA = { shirt: '#C0392B', pants: '#3B4A6B', hair: 'bald', beard: 1 }, GMA = { robe: '#5B6FB0', sash: '#F2C14E', hair: 'scarf', scarf: '#E57373' }, GIRL = { robe: '#E8B33B', sash: '#C0392B', hair: 'braids', hairCol: '#B07A45' };
  const ELFP = { shirt: '#3E9B5A', pants: '#7A4E2D', hair: 'elf', hairCol: '#C98E52' }, ELFP2 = { shirt: '#D9534F', pants: '#3B4A6B', hair: 'elf', hairCol: '#2E2A33' };
  const SHOEM = { shirt: '#7A5C3E', pants: '#3B4A6B', apron: '#C9A27A', hair: 'grey', beard: 1 }, WIFE = { robe: '#7C9CC9', sash: '#F2F2F2', hair: 'scarf', scarf: '#F2F2F2' };
  const A = 17, K = 13, T = (say) => ({ say });   /* adult and child widths (%) */
  window.COE_SCENES = {
    'sheep-pen': [
      { bg: 'dusk', p: ['fence'], i: [[HOUSE, 78, 24, 16], [{ draw: 'sheepSleep' }, 24, 8, 15], [{ draw: 'sheepSleep' }, 42, 8, 15], [{ draw: 'sheepSleep' }, 60, 8, 15], [ZZ, 30, 22, 6], [ZZ, 66, 22, 6], [P(MAN, 'stand', 'smile'), 4, 2, A], [MOON, 84, 72, 9]] },
      { bg: 'morning', p: ['fenceHole'], i: [[SH, 14, 31, 11, 0, '', 'b'], [SH, 62, 31, 11, 0, '', 'b'], [SH, 76, 31, 11, 0, '', 'b'], [P(MAN, 'point', 'worry'), 20, 2, A], [Q, 30, 52, 6], [EX, 46, 46, 6], [SUN, 84, 74, 9]] },
      { bg: 'night', p: ['fenceHole'], i: [[SH, 62, 31, 11, 0, '', 'b'], [SH, 76, 31, 11, 0, '', 'b'], [WO, 37, 16, 20], [MOON, 8, 72, 10]] },
      { bg: 'day', p: ['fenceHole'], i: [[SH, 64, 31, 11, 0, '', 'b'], [SH, 78, 31, 11, 0, '', 'b'], [P(NEIGH, 'point', 'worry'), 60, 2, A, 1], [T('Fix the pen now!'), 52, 56, 0, 1], [P(MAN, 'talk', 'calm'), 10, 2, A], [T('Why fix it?'), 8, 54], [SUN, 84, 76, 8]] },
      { bg: 'morning', p: ['fenceHole'], i: [[SH, 70, 31, 11, 0, '', 'b'], [P(MAN, 'stand', 'sad'), 20, 2, A], [EX, 46, 46, 6], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['fenceFixed'], i: [[SH, 62, 31, 11, 0, '', 'b'], [SH, 76, 31, 11, 0, '', 'b'], [P(MAN, 'hammer', 'smile'), 23, 2, A], ['1f4a5', 37, 26, 7], [SPARK, 48, 52, 7], [SUN, 84, 76, 8]] }],
    'pull-plants': [
      { bg: 'day', p: ['rows', 'seedRow'], i: [[P(FARM, 'stand', 'smile'), 6, 2, A], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['rows', 'seedRow', 'threeDays'], i: [[P(FARM, 'stand', 'worry'), 8, 2, A], [Q, 20, 56, 6]] },
      { bg: 'day', p: ['rows', 'seedRow'], i: [[P(FARM, 'point', 'smile'), 8, 2, A], [IDEA, 20, 58, 8], [T('I must help them grow!'), 26, 52]] },
      { bg: 'dusk', p: ['rows', 'tallPlants'], i: [[P(FARM, 'pull', 'worry'), 40, 2, A], [SWEAT, 52, 56, 6], [SUN, 82, 52, 9]] },
      { bg: 'indoor', p: ['windowDay'], i: [[P(FARM, 'sit', 'sleep'), 30, 4, A + 2], [SWEAT, 30, 62, 6], [T('I am so tired!'), 46, 56]] },
      { bg: 'day', p: ['rows', 'dryRows'], i: [[P(SON, 'run', 'wow'), 66, 2, K, 1], [EX, 80, 46, 6], [LEAF, 20, 10, 6], [LEAF, 40, 8, 6]] }],
    'tree-stump': [
      { bg: 'day', p: ['rows', 'stump'], i: [[P(SONG, 'hold', 'smile'), 10, 2, A], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['stump'], i: [[HARE, 34, 14, 11, 0, 'transform:rotate(-90deg)'], ['1f4a5', 42, 30, 7], [DASH, 22, 18, 7], [EX, 52, 48, 6], [P(SONG, 'stand', 'wow'), 78, 2, A, 1]] },
      { bg: 'day', p: ['stump'], i: [[P(SONG, 'carry', 'laugh'), 18, 2, A], [HARE, 27, 17, 9, 0, 'transform:rotate(90deg)'], [SPARK, 34, 62, 6], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['stump', 'plough'], i: [[P(SONG, 'sit', 'smile'), 64, 4, A, 1]] },
      { bg: 'night', p: ['stump', 'plough'], i: [[P(SONG, 'sit', 'worry'), 64, 4, A, 1], [Q, 78, 52, 6], [MOON, 8, 72, 10]] },
      { bg: 'day', p: ['stump', 'dryRows'], i: [[P(SONG, 'sit', 'sad'), 64, 4, A, 1], [P(V1, 'point', 'laugh'), 2, 2, A], [P(V2, 'stand', 'laugh'), 16, 2, A], [P(V3, 'talk', 'laugh'), 30, 2, A]] }],
    'frog-well': [
      { bg: 'day', p: ['wellInside'], i: [[FROG, 38, 4, 24], [CLOUD, 46, 66, 8]] },
      { bg: 'day', p: ['well'], i: [[BIRD, 50, 39, 12], [SUN, 82, 72, 10], [CLOUD, 10, 70, 12]] },
      { bg: 'day', p: ['well'], i: [[BIRD, 50, 39, 12], [T('From the sky!'), 60, 58], [FROG, 38, 31, 8], [T('Where are you from?'), 16, 48], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['wellInside'], i: [[FROG, 38, 4, 24], [T('The sky is small!'), 52, 32]] },
      { bg: 'day', p: ['trees'], i: [[BIRD, 36, 46, 16], [T('The sky is very big!'), 50, 58], [CLOUD, 6, 70, 14], [CLOUD, 70, 76, 12], [SUN, 84, 56, 10], [SPARK, 56, 64, 7]] },
      { bg: 'day', p: ['well'], i: [[FROG, 38, 31, 8], [Q, 41, 46, 5], [BIRD, 62, 30, 12, 1], [T('Jump out and look!'), 54, 52, 0, 1], [SUN, 84, 74, 9]] }],
    'elephant': [
      { bg: 'day', i: [[P(CAO, 'point', 'smile'), 6, 2, A], [ELE, 36, 8, 36], [SPARK, 70, 58, 8], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['wall'], i: [[ELE, 18, 8, 50], [P(OFF1, 'stand', 'wow'), 76, 2, 9]] },
      { bg: 'day', i: [[ELE, 2, 8, 34], [P(OFF1, 'stand', 'worry'), 56, 2, A], [P(OFF2, 'talk', 'worry'), 72, 2, A, 1], [T('How heavy is it?'), 54, 60]] },
      { bg: 'day', i: [[P(CAO, 'stand', 'calm'), 4, 2, A], [P(CHONG, 'point', 'smile'), 30, 2, K], [IDEA, 32, 44, 7], [T('I have an idea!'), 38, 50], [ELE, 60, 8, 32, 1]] },
      { bg: 'water', p: ['river', 'boatLine'], i: [[ELE, 33, 34, 32], ['270f', 70, 34, 9], [SUN, 86, 76, 8]] },
      { bg: 'water', p: ['river', 'boatLine', 'stones'], i: [[SCALE, 80, 54, 9], [SPARK, 14, 60, 8]] }],
    'sima-guang': [
      { bg: 'day', p: ['wall', 'jar'], i: [[P(BOY, 'run', 'laugh'), 4, 2, K], [P(KID2, 'wave', 'smile'), 18, 2, K], [P(SIMA, 'stand', 'smile'), 68, 2, K, 1], [P(KID3, 'run', 'laugh'), 82, 2, K, 1], [SUN, 86, 78, 8]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[P(BOY, 'wave', 'laugh'), 45, 44, 9], [P(KID2, 'stand', 'worry'), 14, 2, K], [P(SIMA, 'stand', 'worry'), 72, 2, K, 1]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[P(BOY, 'wave', 'wow'), 46, 37, 9, 0, '', 'b'], [T('Help!'), 56, 66], [SWEAT, 40, 56, 8], [EX, 62, 58, 6], [P(KID2, 'stand', 'wow'), 14, 2, K], [P(SIMA, 'stand', 'wow'), 72, 2, K, 1]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[P(KID2, 'run', 'wow'), 4, 2, K, 1], [P(KID3, 'run', 'wow'), 84, 2, K], [P(SIMA, 'stand', 'calm'), 68, 2, K, 1]] },
      { bg: 'day', p: ['wall', 'jarBroken'], i: [[P(SIMA, 'throw', 'calm'), 16, 2, K], ['1faa8', 34, 40, 6], ['1f4a5', 44, 30, 9], [SWEAT, 64, 40, 8]] },
      { bg: 'day', p: ['wall', 'jarBroken'], i: [[P(SIMA, 'stand', 'smile'), 14, 2, K], [P(BOY, 'stand', 'laugh'), 72, 2, K, 1], [SWEAT, 84, 46, 6], [SPARK, 50, 62, 8]] }],
    'tortoise-hare': [
      { bg: 'day', i: [[HARE, 18, 10, 17], [T('You are so slow!'), 22, 46], [TORT, 58, 10, 17], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 18, 10, 17], [T("Let's have a race!"), 14, 40], [HARE, 44, 10, 16, 1]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 4, 10, 11, 1], [HARE, 56, 10, 17, 1], [DASH, 44, 16, 7]] },
      { bg: 'day', p: ['trees', 'finish'], i: [[TREE, 20, 12, 22], [{ draw: 'hareSleep' }, 34, 10, 34], [ZZ, 44, 30, 8], [TORT, 4, 10, 10, 1]] },
      { bg: 'dusk', p: ['finish'], i: [[TORT, 48, 10, 15, 1], [DASH, 40, 14, 6], [{ draw: 'hareSleep' }, 4, 10, 20], [ZZ, 4, 26, 7]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 74, 10, 15, 1], [SPARK, 80, 42, 8], [HARE, 10, 10, 13, 1], [EX, 22, 36, 6]] }],
    'lion-mouse': [
      { bg: 'day', p: ['trees'], i: [[{ draw: 'lionSleep' }, 14, 10, 56], [ZZ, 14, 46, 8], [MOUSE, 24, 24, 8], [DASH, 33, 26, 5]] },
      { bg: 'day', p: ['trees'], i: [[LION, 14, 8, 36], [MOUSE, 52, 8, 12], [{ draw: 'paw' }, 44, 6, 20], [EX, 64, 40, 6]] },
      { bg: 'day', i: [[MOUSE, 24, 10, 13], [T('Please let me go!'), 14, 36], [LION, 56, 8, 30, 1]] },
      { bg: 'day', i: [[LION, 10, 8, 30], [T('Ha ha! Go!'), 30, 50], [MOUSE, 72, 8, 10, 1], [DASH, 84, 12, 6]] },
      { bg: 'day', p: ['trees', 'net'], i: [[LION, 30, 12, 34]] },
      { bg: 'day', p: ['trees', 'netCut'], i: [[LION, 26, 12, 34], [MOUSE, 64, 12, 10, 1], [SPARK, 76, 50, 7], [HEART, 56, 62, 6]] }],
    'billy-goats': [
      { bg: 'day', p: ['hill'], i: [[GOAT, 2, 8, 11], [GOAT, 14, 8, 14], [GOAT, 30, 8, 18], [SUN, 86, 78, 8]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[TROLL, 40, 4, 20], [GOAT, 2, 46, 14]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 40, 55, 14], [T("Don't eat me!"), 50, 74], [TROLL, 40, 4, 20]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 40, 55, 17], [TROLL, 40, 4, 20], [GOAT, 84, 46, 12]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 36, 55, 22], [TROLL, 66, 2, 16, 0, 'transform:rotate(25deg)'], ['1f4a5', 60, 30, 9], [SWEAT, 80, 16, 8], [SWEAT, 62, 8, 7]] },
      { bg: 'day', p: ['hill'], i: [[GOAT, 46, 36, 11], [GOAT, 60, 40, 14], [GOAT, 76, 38, 18], [SPARK, 60, 66, 8], [SUN, 10, 76, 8]] }],
    'turnip': [
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'point', 'smile'), 38, 2, A, 1], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 24, 2, A, 1], [SWEAT, 38, 58, 6]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 24, 2, A, 1], [P(GMA, 'tug', 'worry'), 37, 2, A, 1], [SWEAT, 52, 58, 6]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 24, 2, A, 1], [P(GMA, 'tug', 'worry'), 37, 2, A, 1], [P(GIRL, 'tug', 'worry'), 50, 2, K, 1], [DOG, 61, 4, 11, 1], [CAT, 73, 4, 9, 1]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 25, 2, 12, 1], [P(GMA, 'tug', 'worry'), 35, 2, 12, 1], [P(GIRL, 'tug', 'worry'), 45, 2, 9, 1], [DOG, 54, 4, 10, 1], [CAT, 64, 4, 8, 1], [MOUSE, 72, 4, 9, 1], [EX, 76, 18, 5]] },
      { bg: 'day', p: ['turnip:1'], i: [[P(GPA, 'wave', 'laugh'), 36, 2, 12], [P(GMA, 'wave', 'laugh'), 49, 2, 12], [P(GIRL, 'wave', 'laugh'), 62, 2, 9], [DOG, 72, 4, 10], [CAT, 83, 4, 8], [PARTY, 46, 66, 8]] }],
    'lion-hare': [
      { bg: 'day', p: ['trees'], i: [[LION, 30, 8, 32], [HARE, 78, 8, 10, 1], [EX, 84, 32, 5]] },
      { bg: 'day', p: ['trees'], i: [[HARE, 36, 8, 15], [Q, 50, 34, 6], [SUN, 84, 76, 8]] },
      { bg: 'day', i: [[LION, 52, 8, 30, 1], [T('Why are you late?'), 50, 56, 0, 1], [HARE, 14, 8, 15], [T('Another lion stopped me!'), 4, 34]] },
      { bg: 'day', p: ['well'], i: [[HARE, 8, 8, 12], [T('This way!'), 4, 34], [LION, 70, 8, 26, 1], [T('Show me!'), 66, 50, 0, 1]] },
      { bg: 'day', p: ['waterView'], i: [[LION, 36, 30, 28, 0, 'opacity:.55;filter:blur(.6px)'], [EX, 74, 66, 6]] },
      { bg: 'day', p: ['well'], i: [[SWEAT, 44, 38, 10], [HARE, 6, 8, 12], [HARE, 76, 8, 10, 1], [SPARK, 84, 48, 7], [HEART, 18, 40, 6]] }],
    'elves': [
      { bg: 'indoor', p: ['table', 'leather'], i: [[P(SHOEM, 'stand', 'worry'), 4, 2, A]] },
      { bg: 'indoor', p: ['window', 'table', 'leather'], i: [[{ draw: 'bedOld' }, 63, 3, 36], [ZZ, 68, 30, 6], [MOON, 80, 74, 6]] },
      { bg: 'indoor', p: ['windowDay', 'table'], i: [[SHOE, 34, 31, 14], [SHOE, 50, 31, 14], [SPARK, 46, 52, 7], [P(SHOEM, 'point', 'wow'), 4, 2, A]] },
      { bg: 'indoor', p: ['windowDay', 'table'], i: [[SHOE, 22, 31, 11], [SHOE, 35, 31, 11], [SHOE, 48, 31, 11], [SHOE, 61, 31, 11], [P(SHOEM, 'wave', 'laugh'), 2, 2, A], [P(WIFE, 'stand', 'smile'), 84, 2, A, 1]] },
      { bg: 'indoor', p: ['window', 'table', 'leather'], i: [[P(ELFP, 'hammer', 'smile'), 30, 31, 8], [P(ELFP2, 'hold', 'smile'), 56, 31, 8, 1], [P(SHOEM, 'stand', 'wow'), 2, 2, 11], [P(WIFE, 'stand', 'wow'), 14, 2, 11], [MOON, 80, 74, 6]] },
      { bg: 'indoor', p: ['windowDay', 'table', 'tinyClothes'], i: [[P(ELFP, 'wave', 'laugh'), 4, 2, 9], [P(ELFP2, 'wave', 'laugh'), 86, 2, 9, 1], [HEART, 46, 58, 7], [P(SHOEM, 'stand', 'smile'), 64, 2, 11, 1], [P(WIFE, 'stand', 'smile'), 18, 2, 11]] }]
  };
  window.COE_SCENES['elephant:r1'] = { bg: 'water', p: ['river', 'boat'], i: [[ELE, 33, 34, 32], [SUN, 86, 76, 8]] };
})();
