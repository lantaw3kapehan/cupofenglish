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
  /* 3345 · the people and animals of the eight new stories */
  const CHU = { robe: '#7A5C9E', sash: '#E8C468', hair: 'top' }, BOYW = { shirt: '#4F86C6', pants: '#7A5C3E', hair: 'short', hairCol: '#6B4423' };
  const VA = { shirt: '#B5654A', pants: '#3B4A6B', hair: 'short', hairCol: '#4A3B2E', beard: 1 }, VB = { robe: '#7E9C5A', sash: '#F2F2F2', hair: 'scarf', scarf: '#E57373' };
  const TRAV = { robe: '#8B5A2B', sash: '#5E3A1A', hair: 'short', hairCol: '#6B4423' }, TRAV2 = { shirt: '#F2F2F2', pants: '#3B4A6B', hair: 'short', hairCol: '#6B4423' };
  const HORSE = '1f40e', COW = '1f404', SQUIR = '1f43f', TIGER = '1f405', FOX = '1f98a', PIG = '1f417', DEER = '1f98c', SWORD = '1f5e1', FISH = '1f41f',
    ANT = '1f41c', GRASSH = '1f997', GRAIN = '1f33e', FLOWER = '1f338', NOTE = '1f3b5', NOTES = '1f3b6', SNOWMAN = '26c4', SNOWF = '2744', APPLE = '1f34e',
    WIND = '1f32c', SUNF = '1f31e', COAT = '1f9e5', HEN = '1f414', CHICK = '1f424', DUCK = '1f986', SEED = '1f331', BREAD = '1f35e';
  const A = 17, K = 13, T = (say) => ({ say });   /* adult and child widths (%) */
  window.COE_SCENES = {
    /* 3345 · eight new stories (Misty 4 Dec 23:49) */
    'little-horse': [
      { bg: 'day', p: ['mill'], i: [[HORSE, 8, 6, 28, 1], [HORSE, 46, 6, 17, 1], ['1f33e', 52, 20, 6], [T('Please take this to the mill.'), 4, 58], [SUN, 84, 78, 8]] },
      { bg: 'day', p: ['riverR'], i: [[HORSE, 12, 6, 18, 1], ['1f33e', 18, 21, 6], [Q, 30, 46, 6], [T('Can I cross it?'), 30, 56], [SUN, 84, 78, 8]] },
      { bg: 'day', p: ['riverR'], i: [[COW, 50, 22, 26, 0, '', 'b'], [T('The water is shallow!'), 52, 66, 0, 1], [HORSE, 6, 6, 17, 1], ['1f33e', 12, 21, 6], [SUN, 84, 82, 8]] },
      { bg: 'day', p: ['riverR'], i: [[TREE, 18, 8, 26], [SQUIR, 26, 8, 10, 0, 'filter:sepia(1) saturate(2.6) hue-rotate(-18deg) brightness(.95)'], [T('Stop! It is very deep!'), 22, 56], [HORSE, 0, 6, 16, 1]] },
      { bg: 'day', p: [], i: [[HORSE, 50, 6, 28], [T('Think, and try it yourself.'), 40, 62, 0, 1], [HORSE, 14, 6, 17, 1], [HOUSE, 84, 26, 12], [SUN, 8, 78, 8]] },
      { bg: 'day', p: ['riverR', 'bank'], i: [[HORSE, 52, 22, 18, 1, '', 'b'], ['1f33e', 58, 37, 6, 0, '', 'b'], [T('I can do it!'), 50, 62]] }],
    'fox-tiger': [
      { bg: 'day', p: ['trees'], i: [[TIGER, 14, 8, 44, 1], [FOX, 66, 8, 18]] },
      { bg: 'day', p: ['trees'], i: [[TIGER, 4, 8, 40, 1], [Q, 30, 54, 6], [FOX, 60, 8, 18], [T('I am the boss of all the animals!'), 42, 58, 0, 1]] },
      { bg: 'day', p: ['trees'], i: [[TIGER, 4, 8, 40, 1], [FOX, 60, 8, 18], [T('Walk behind me and see!'), 46, 58, 0, 1]] },
      { bg: 'day', p: ['trees'], i: [[TIGER, 12, 8, 38, 1], [FOX, 62, 8, 17, 1]] },
      { bg: 'day', p: ['trees'], i: [[TIGER, 2, 8, 32, 1], [FOX, 36, 8, 14, 1], [PIG, 60, 8, 14, 1], [DEER, 72, 8, 16, 1], [HARE, 86, 8, 10, 1]] },
      { bg: 'day', p: ['trees'], i: [[TIGER, 4, 8, 40, 1], [Q, 28, 54, 6], [FOX, 60, 8, 18], [T('Hee hee!'), 64, 50, 0, 1]] }],
    'boat-sword': [
      { bg: 'water', p: ['river', 'boat'], i: [[P(CHU, 'stand', 'smile'), 40, 38, A - 3, 0, '', 'b'], [SUN, 84, 78, 8], [CLOUD, 10, 74, 12]] },
      { bg: 'water', p: ['river', 'boat'], i: [[P(CHU, 'point', 'wow'), 32, 38, A - 3, 0, '', 'b'], [SWORD, 62, 8, 8, 0, 'transform:rotate(150deg)'], [SWEAT, 70, 20, 7]] },
      { bg: 'water', p: ['river', 'boatMark'], i: [[P(CHU, 'point', 'smile'), 52, 38, A - 3, 0, '', 'b'], [T('My sword fell from here!'), 12, 80, 0, 1]] },
      { bg: 'water', p: ['river', 'bank', 'boatMark'], i: [[P(CHU, 'stand', 'smile'), 40, 38, A - 3, 0, '', 'b']] },
      { bg: 'water', p: ['river', 'bank', 'boatMark'], i: [[P(CHU, 'wave', 'calm'), 64, 4, A - 3], [{ draw: 'wave' }, 56, 0, 30], [Q, 78, 40, 6]] },
      { bg: 'water', p: ['river', 'bank', 'boatMark'], i: [[P(CHU, 'stand', 'sad'), 64, 4, A - 3], [{ draw: 'wave' }, 56, 0, 30], [T('Where is my sword?'), 52, 48, 0, 1], [SWORD, 4, 4, 7, 0, 'transform:rotate(150deg);opacity:.85']] }],
    'tadpoles': [
      { bg: 'water', p: ['pondDeep'], i: [[{ draw: 'tad0' }, 14, 30, 13], [{ draw: 'tad0' }, 36, 44, 12], [{ draw: 'tad0' }, 54, 22, 13], [{ draw: 'tad0' }, 72, 40, 12], [SUN, 84, 82, 8]] },
      { bg: 'water', p: ['pondDeep'], i: [[{ draw: 'tad2' }, 10, 26, 13], [{ draw: 'tad2' }, 26, 40, 12], [{ draw: 'tad2' }, 18, 12, 12], [FISH, 58, 22, 22, 1], [T('Your mother has four legs and a wide mouth.'), 34, 58, 0, 1]] },
      { bg: 'water', p: ['pondDeep'], i: [[{ draw: 'tad4' }, 10, 26, 13], [{ draw: 'tad4' }, 24, 40, 12], [T('Mother! Mother!'), 6, 58], [TORT, 58, 16, 24, 1], [T('I am not your mother.'), 50, 50, 0, 1]] },
      { bg: 'water', p: ['pondDeep'], i: [[TORT, 56, 16, 24, 1], [T('Big eyes and green clothes!'), 44, 50, 0, 1], [{ draw: 'tad4' }, 12, 30, 13], [{ draw: 'tad4' }, 28, 16, 12]] },
      { bg: 'water', p: ['pondDeep'], i: [[{ draw: 'lily' }, 52, 66, 40], [FROG, 60, 70, 20], [{ draw: 'tadShort' }, 14, 40, 12], [{ draw: 'tadShort' }, 30, 30, 11], [{ draw: 'tadShort' }, 22, 52, 11], [T('Mother! Mother!'), 8, 62]] },
      { bg: 'water', p: ['pondDeep'], i: [[{ draw: 'lily' }, 26, 56, 66], [FROG, 55, 60, 20], [FROG, 30, 60, 11], [FROG, 42, 60, 11, 1], [FROG, 78, 60, 11], [T('You are little frogs now!'), 6, 86], [HEART, 62, 84, 6]] }   /* 3369: the heart was cut off at the top and the frogs sat on each other */],
    'ant-grasshopper': [
      { bg: 'day', p: [], i: [[ANT, 22, 6, 20], [GRAIN, 36, 20, 9], [ANT, 50, 6, 18], [GRAIN, 62, 18, 8], [HOUSE, 78, 26, 14], ['1f33b', 8, 26, 8], [SUN, 84, 78, 9]] },
      { bg: 'day', p: [], i: [[GRASSH, 34, 8, 24], [NOTE, 60, 46, 7], [NOTES, 70, 58, 7], ['1f33b', 10, 26, 8], [SUN, 84, 78, 9]] },
      { bg: 'day', p: [], i: [[GRASSH, 8, 8, 22], [T('Come and play!'), 8, 52], [ANT, 64, 6, 20, 1], [GRAIN, 60, 22, 9], [T('I am saving food for winter.'), 46, 44, 0, 1], [SUN, 84, 80, 8]] },
      { bg: 'winter', p: ['snow'], i: [[SNOWMAN, 30, 18, 22], [SNOWF, 70, 64, 7], [SNOWF, 12, 70, 6], [SNOWF, 84, 40, 6]] },
      { bg: 'winter', p: ['snow'], i: [[HOUSE, 58, 30, 20], [ANT, 62, 6, 18], [GRAIN, 80, 8, 8], [APPLE, 88, 8, 7], [GRASSH, 6, 8, 22], [SNOWF, 26, 40, 6], [SNOWF, 4, 46, 5], [Q, 30, 58, 6]] },
      { bg: 'winter', p: ['snow'], i: [[GRASSH, 10, 8, 22], [T('Thank you!'), 8, 50], [ANT, 48, 6, 20, 1], [GRAIN, 40, 18, 9], [HEART, 46, 48, 7], [HOUSE, 74, 24, 18]] }],
    'cried-wolf': [
      { bg: 'day', p: ['hill'], i: [[SH, 58, 30, 11], [SH, 72, 32, 11], [SH, 86, 30, 10], [P(BOYW, 'sit', 'calm'), 14, 4, K + 2], [T('I am bored.'), 8, 50], [SUN, 84, 80, 8]] },
      { bg: 'day', p: ['hill'], i: [[SH, 70, 32, 11], [SH, 84, 30, 10], [P(BOYW, 'wave', 'wow'), 50, 20, K], [T('Wolf! Wolf!'), 44, 62], [P(VA, 'run', 'worry'), 4, 2, A], [P(VB, 'run', 'worry'), 20, 2, A]] },
      { bg: 'day', p: ['hill'], i: [[SH, 72, 32, 11], [SH, 86, 30, 10], [P(BOYW, 'stand', 'laugh'), 52, 20, K], [T('Ha ha!'), 50, 62], [P(VA, 'point', 'worry'), 8, 2, A], [P(VB, 'stand', 'worry'), 24, 2, A], [T('There is no wolf!'), 2, 56]] },
      { bg: 'morning', p: ['hill'], i: [[SH, 72, 32, 11], [SH, 86, 30, 10], [P(BOYW, 'wave', 'laugh'), 52, 20, K], [T('Wolf! Wolf!'), 46, 62], [P(VA, 'run', 'worry'), 6, 2, A], [P(VB, 'run', 'worry'), 22, 2, A], [Q, 16, 56, 6]] },
      { bg: 'dusk', p: ['hill'], i: [[SH, 76, 32, 10], [SH, 88, 30, 9], [WO, 56, 22, 20], [P(BOYW, 'wave', 'worry'), 26, 6, K], [T('Wolf! Wolf! Help!'), 20, 56], [HOUSE, 4, 30, 9]] },
      { bg: 'dusk', p: ['hill'], i: [[SH, 82, 34, 9, 1], [SH, 92, 30, 8, 1], [WO, 62, 22, 18, 1], [P(BOYW, 'stand', 'sad'), 34, 6, K], [P(VA, 'talk', 'calm'), 6, 2, A, 0], [T('Nobody believes someone who tells lies.'), 2, 58]] }],
    'wind-sun': [
      { bg: 'day', p: [], i: [[WIND, 6, 52, 24], [T('I am stronger!'), 6, 86], [SUNF, 70, 52, 22], [T('No, I am stronger!'), 56, 86, 0, 1], [CLOUD, 40, 70, 12]] },
      { bg: 'day', p: [], i: [[P(TRAV, 'stand', 'smile'), 42, 2, A], [SUNF, 74, 58, 18], [T('Who can make him take off his coat?'), 30, 84, 0, 1], [WIND, 4, 58, 18]] },
      { bg: 'day', p: [], i: [[WIND, 2, 50, 24], [LEAF, 70, 40, 6], [LEAF, 82, 28, 6], [P(TRAV, 'hug', 'worry'), 52, 2, A], [CLOUD, 60, 74, 14]] },
      { bg: 'day', p: [], i: [[WIND, 2, 50, 26], [P(TRAV, 'hug', 'worry'), 52, 2, A], [SWEAT, 66, 50, 6], [LEAF, 80, 34, 6]] },
      { bg: 'morning', p: [], i: [[SUNF, 66, 56, 26], [P(TRAV, 'stand', 'smile'), 30, 2, A]] },
      { bg: 'morning', p: [], i: [[SUNF, 70, 58, 22], [P(TRAV2, 'hold', 'laugh'), 30, 2, A], [COAT, 40, 20, 11, 0, 'filter:sepia(1) saturate(1.6) hue-rotate(-20deg) brightness(.72)'], [SWEAT, 26, 50, 6], [T('So hot!'), 14, 62], [PARTY, 82, 30, 9]] }],
    'red-hen': [
      { bg: 'day', p: [], i: [[HEN, 6, 8, 16], [GRAIN, 22, 6, 6], [T('Who will help me plant them?'), 4, 52], [CAT, 50, 8, 13], [DOG, 64, 8, 14], [DUCK, 80, 8, 13], [T('Not I!'), 64, 44, 0, 1]] },
      { bg: 'day', p: ['rows'], i: [[HEN, 8, 8, 16], [T('I will do it myself.'), 4, 52], [SEED, 40, 8, 7], [SEED, 54, 8, 7], [SEED, 68, 8, 7], [SEED, 82, 8, 7], [SUN, 84, 78, 8]] },
      { bg: 'day', p: [], i: [[GRAIN, 24, 6, 12], [GRAIN, 34, 6, 13], [GRAIN, 44, 6, 12], [HEN, 6, 8, 16], [T('Who will help me cut it?'), 4, 52], [CAT, 60, 8, 11], [DOG, 71, 8, 12], [DUCK, 84, 8, 11], [T('Not I!'), 64, 42, 0, 1]] },
      { bg: 'indoor', p: ['table'], i: [[HEN, 6, 6, 15], [T('Who will help me make bread?'), 4, 50], [GRAIN, 40, 34, 8], [BREAD, 52, 34, 10], [CAT, 72, 6, 10], [DOG, 82, 6, 11], [T('Not I!'), 70, 40, 0, 1]] },
      { bg: 'indoor', p: ['table'], i: [[BREAD, 42, 34, 16], [HEN, 6, 6, 15], [CAT, 66, 6, 10, 1], [DOG, 76, 6, 11, 1], [DUCK, 88, 6, 10, 1], [T('I will!'), 70, 42, 0, 1]] },
      { bg: 'indoor', p: ['table'], i: [[BREAD, 40, 34, 14], [HEN, 6, 6, 15], [T('No. I did all the work.'), 4, 50], [BREAD, 28, 6, 8], [CHICK, 20, 6, 7], [CHICK, 37, 6, 7, 1], [CHICK, 44, 6, 7, 1], [CAT, 70, 6, 10, 1], [DOG, 80, 6, 11, 1], [DUCK, 90, 6, 9, 1], [Q, 80, 40, 5]] }],
    'sheep-pen': [
      { bg: 'dusk', p: ['fence'], i: [[HOUSE, 78, 24, 16], [{ draw: 'sheepSleep' }, 24, 8, 15], [{ draw: 'sheepSleep' }, 42, 8, 15], [{ draw: 'sheepSleep' }, 60, 8, 15], [ZZ, 30, 22, 6], [ZZ, 66, 22, 6], [P(MAN, 'stand', 'smile'), 4, 2, A], [MOON, 84, 72, 9]] },
      { bg: 'morning', p: ['fenceHole'], i: [[SH, 62, 35, 11, 0, '', 'b'], [SH, 76, 35, 11, 0, '', 'b'], [P(MAN, 'point', 'worry'), 20, 2, A], [Q, 30, 52, 6], [SUN, 84, 74, 9]] },
      { bg: 'night', p: ['fenceHole'], i: [[SH, 62, 35, 11, 0, '', 'b'], [SH, 76, 35, 11, 0, '', 'b'], [{ draw: 'wolfTake' }, 30, 12, 26], [MOON, 8, 72, 10]] },
      { bg: 'day', p: ['fenceHole'], i: [[SH, 75, 35, 11, 0, '', 'b'], [SH, 87, 35, 11, 0, '', 'b'], [P(NEIGH, 'point', 'worry'), 60, 2, A, 1], [T('Fix the pen now!'), 52, 56, 0, 1], [P(MAN, 'talk', 'calm'), 10, 2, A], [T('Why fix it?'), 8, 54], [SUN, 84, 76, 8]] },
      { bg: 'morning', p: ['fenceHole'], i: [[SH, 70, 35, 11, 0, '', 'b'], [P(MAN, 'stand', 'sad'), 20, 2, A], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['fenceFixed'], i: [[SH, 70, 35, 11, 0, '', 'b'], [P(MAN, 'hammer', 'smile'), 23, 2, A], ['1f4a5', 37, 26, 7], [SUN, 84, 76, 8]] }],
    'pull-plants': [
      { bg: 'day', p: ['rows', 'seedRow'], i: [[P(FARM, 'stand', 'smile'), 6, 2, A], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['rows', 'seedRow', 'threeDays'], i: [[P(FARM, 'stand', 'worry'), 8, 2, A], [Q, 23, 41, 6]] },
      { bg: 'day', p: ['rows', 'seedRow'], i: [[P(FARM, 'point', 'smile'), 8, 2, A], [IDEA, 20, 58, 8], [T('I must help them grow!'), 26, 52]] },
      { bg: 'dusk', p: ['rows', 'tallPlants'], i: [[P(FARM, 'pull', 'worry'), 40, 2, A], [SWEAT, 52, 56, 6], [SUN, 82, 52, 9]] },
      { bg: 'indoor', p: ['windowDay'], i: [[P(FARM, 'sit', 'sleep'), 30, 4, A + 2], [SWEAT, 30, 62, 6], [T('I am so tired!'), 52, 62]] },
      { bg: 'day', p: ['rows', 'dryRows'], i: [[P(SON, 'run', 'wow'), 66, 2, K, 1], [LEAF, 20, 10, 6], [LEAF, 40, 8, 6]] }],
    'tree-stump': [
      { bg: 'day', p: ['rows', 'stump'], i: [[P(SONG, 'hold', 'smile'), 10, 2, A], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['stump'], i: [[HARE, 34, 14, 11, 0, 'transform:rotate(-90deg)'], ['1f4a5', 42, 30, 7], [P(SONG, 'stand', 'wow'), 78, 2, A, 1]] },
      { bg: 'day', p: ['stump'], i: [[P(SONG, 'carry', 'laugh'), 18, 2, A], [HARE, 27, 17, 9, 0, 'transform:rotate(90deg)'], [SUN, 84, 74, 9]] },
      { bg: 'day', p: ['stump', 'plough'], i: [[P(SONG, 'sit', 'smile'), 64, 4, A, 1]] },
      { bg: 'night', p: ['stump', 'plough'], i: [[P(SONG, 'sit', 'worry'), 64, 4, A, 1], [Q, 78, 52, 6], [MOON, 8, 72, 10]] },
      { bg: 'day', p: ['stump', 'dryRows'], i: [[P(SONG, 'sit', 'sad'), 64, 4, A, 1], [P(V1, 'point', 'laugh'), 2, 2, A], [P(V2, 'stand', 'laugh'), 16, 2, A], [P(V3, 'talk', 'laugh'), 30, 2, A]] }],
    'frog-well': [
      { bg: 'day', p: ['wellInside'], i: [[FROG, 38, 4, 24], [CLOUD, 46, 66, 8]] },
      { bg: 'day', p: ['well'], i: [[BIRD, 50, 39, 12], [SUN, 82, 72, 10], [CLOUD, 10, 70, 12]] },
      { bg: 'day', p: ['well'], i: [[BIRD, 50, 39, 12], [T('From the sky!'), 60, 58], [FROG, 38, 31, 8], [T('Where are you from?'), 16, 48], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['wellInside'], i: [[FROG, 38, 4, 24], [T('The sky is small!'), 56, 44]] },
      { bg: 'day', p: ['trees'], i: [[BIRD, 36, 46, 16], [T('The sky is very big!'), 30, 72], [CLOUD, 6, 70, 14], [CLOUD, 70, 76, 12], [SUN, 84, 56, 10]] },
      { bg: 'day', p: ['well'], i: [[FROG, 38, 31, 8], [Q, 41, 46, 5], [BIRD, 62, 30, 12, 1], [T('Jump out and look!'), 54, 52, 0, 1], [SUN, 84, 74, 9]] }],
    'elephant': [
      { bg: 'day', i: [[P(CAO, 'point', 'smile'), 6, 2, A], [ELE, 36, 8, 36], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['wall'], i: [[ELE, 18, 8, 50], [P(OFF1, 'stand', 'wow'), 76, 2, 9]] },
      { bg: 'day', i: [[ELE, 2, 8, 34], [P(OFF1, 'stand', 'worry'), 56, 2, A], [P(OFF2, 'talk', 'worry'), 72, 2, A, 1], [T('How heavy is it?'), 54, 60]] },
      { bg: 'day', i: [[P(CAO, 'stand', 'calm'), 4, 2, A], [P(CHONG, 'point', 'smile'), 30, 2, K], [IDEA, 32, 44, 7], [T('I have an idea!'), 38, 50], [ELE, 60, 8, 32, 1]] },
      { bg: 'water', p: ['river', 'boatLine'], i: [[ELE, 33, 34, 32], ['270f', 70, 34, 9], [SUN, 86, 76, 8]] },
      { bg: 'water', p: ['river', 'boatLine', 'stones'], i: [[SCALE, 80, 54, 9]] }],
    'sima-guang': [
      { bg: 'day', p: ['wall', 'jar'], i: [[P(BOY, 'run', 'laugh'), 4, 2, K], [P(KID2, 'wave', 'smile'), 18, 2, K], [P(SIMA, 'stand', 'smile'), 68, 2, K, 1], [P(KID3, 'run', 'laugh'), 82, 2, K, 1], [SUN, 86, 78, 8]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[P(BOY, 'wave', 'laugh'), 45, 44, 9], [P(KID2, 'stand', 'worry'), 14, 2, K], [P(SIMA, 'stand', 'worry'), 72, 2, K, 1]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[P(BOY, 'wave', 'wow'), 46, 37, 9, 0, '', 'b'], [T('Help!'), 56, 66], [SWEAT, 40, 56, 8], [P(KID2, 'stand', 'wow'), 14, 2, K], [P(SIMA, 'stand', 'wow'), 72, 2, K, 1]] },
      { bg: 'day', p: ['wall', 'jar'], i: [[P(KID2, 'run', 'worry'), 4, 2, K, 1], [P(KID3, 'run', 'worry'), 84, 2, K], [P(SIMA, 'stand', 'calm'), 60, 2, K, 1]] },
      { bg: 'day', p: ['wall', 'jarBroken'], i: [[P(SIMA, 'throw', 'calm'), 16, 2, K], ['1faa8', 34, 40, 6], ['1f4a5', 44, 30, 9], [SWEAT, 64, 40, 8]] },
      { bg: 'day', p: ['wall', 'jarBroken'], i: [[P(SIMA, 'stand', 'smile'), 14, 2, K], [P(BOY, 'stand', 'laugh'), 72, 2, K, 1], [SWEAT, 84, 46, 6]] }],
    'tortoise-hare': [
      { bg: 'day', i: [[HARE, 18, 10, 17], [T('You are so slow!'), 22, 46], [TORT, 58, 10, 17], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 18, 10, 17], [T("Let's have a race!"), 14, 40], [HARE, 44, 10, 16, 1]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 4, 10, 11, 1], [HARE, 56, 10, 17, 1]] },
      { bg: 'day', p: ['trees', 'finish'], i: [[TREE, 20, 12, 22], [{ draw: 'hareSleep' }, 34, 10, 34], [ZZ, 44, 30, 8], [TORT, 4, 10, 10, 1]] },
      { bg: 'dusk', p: ['finish'], i: [[TORT, 48, 10, 15, 1], [{ draw: 'hareSleep' }, 4, 10, 20], [ZZ, 4, 26, 7]] },
      { bg: 'day', p: ['finish'], i: [[TORT, 74, 10, 15, 1], [HARE, 10, 10, 13, 1]] }],
    'lion-mouse': [
      { bg: 'day', p: ['trees'], i: [[{ draw: 'lionSleep' }, 14, 10, 56], [ZZ, 14, 46, 8], [MOUSE, 24, 24, 8]] },
      { bg: 'day', p: ['trees'], i: [[LION, 14, 8, 36], [MOUSE, 52, 8, 12], [{ draw: 'paw' }, 44, 6, 20]] },
      { bg: 'day', i: [[MOUSE, 24, 10, 13, 1], [T('Please let me go!'), 14, 36], [LION, 56, 8, 30, 1]] },
      { bg: 'day', i: [[LION, 10, 8, 30], [T('Ha ha! Go!'), 30, 50], [MOUSE, 72, 8, 10, 1]] },
      { bg: 'day', p: ['trees', 'net'], i: [[LION, 30, 12, 34]] },
      { bg: 'day', p: ['trees', 'netCut'], i: [[LION, 26, 12, 34], [MOUSE, 64, 12, 10], [HEART, 56, 62, 6]] }],
    'billy-goats': [
      { bg: 'day', p: ['hill'], i: [[GOAT, 2, 8, 11], [GOAT, 14, 8, 14], [GOAT, 30, 8, 18], [SUN, 86, 78, 8]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[TROLL, 40, 4, 20], [GOAT, 2, 46, 14]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 40, 55, 14], [T("Don't eat me!"), 50, 74], [TROLL, 40, 4, 20]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 40, 55, 17], [TROLL, 40, 4, 20], [GOAT, 84, 46, 12]] },
      { bg: 'day', p: ['river', 'bridge'], i: [[GOAT, 36, 55, 22], [TROLL, 66, 2, 16, 0, 'transform:rotate(25deg)'], ['1f4a5', 60, 30, 9], [SWEAT, 80, 16, 8], [SWEAT, 62, 8, 7]] },
      { bg: 'day', p: ['hill'], i: [[GOAT, 46, 36, 11], [GOAT, 60, 40, 14], [GOAT, 76, 38, 18], [SUN, 10, 76, 8]] }],
    'turnip': [
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'point', 'smile'), 38, 2, A, 1], [SUN, 86, 76, 8]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 24, 2, A, 1], [SWEAT, 38, 58, 6]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 24, 2, A, 1], [P(GMA, 'tug', 'worry'), 37, 2, A, 1], [SWEAT, 52, 58, 6]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 24, 2, A, 1], [P(GMA, 'tug', 'worry'), 37, 2, A, 1], [P(GIRL, 'tug', 'worry'), 50, 2, K, 1], [DOG, 61, 4, 11, 1], [CAT, 73, 4, 9, 1]] },
      { bg: 'day', p: ['turnip'], i: [[P(GPA, 'tug', 'worry'), 25, 2, 12, 1], [P(GMA, 'tug', 'worry'), 35, 2, 12, 1], [P(GIRL, 'tug', 'worry'), 45, 2, 9, 1], [DOG, 54, 4, 10, 1], [CAT, 64, 4, 8, 1], [MOUSE, 72, 4, 9, 1]] },
      { bg: 'day', p: ['turnip:1'], i: [[P(GPA, 'wave', 'laugh'), 36, 2, 12], [P(GMA, 'wave', 'laugh'), 49, 2, 12], [P(GIRL, 'wave', 'laugh'), 62, 2, 9], [DOG, 72, 4, 10], [CAT, 83, 4, 8], [PARTY, 46, 66, 8]] }],
    'lion-hare': [
      { bg: 'day', p: ['trees'], i: [[LION, 30, 8, 32], [HARE, 78, 8, 10, 1]] },
      { bg: 'day', p: ['trees'], i: [[HARE, 36, 8, 15], [Q, 50, 34, 6], [SUN, 84, 76, 8]] },
      { bg: 'day', i: [[LION, 52, 8, 30, 1], [T('Why are you late?'), 50, 56, 0, 1], [HARE, 14, 8, 15], [T('Another lion stopped me!'), 4, 34]] },
      { bg: 'day', p: ['well'], i: [[HARE, 8, 8, 12], [T('This way!'), 4, 34], [LION, 70, 8, 26, 1], [T('Show me!'), 66, 50, 0, 1]] },
      { bg: 'day', p: ['waterView'], i: [[LION, 36, 30, 28, 0, 'opacity:.55;filter:blur(.6px)']] },
      { bg: 'day', p: ['well'], i: [[SWEAT, 44, 38, 10], [HARE, 6, 8, 12], [HARE, 76, 8, 10, 1], [HEART, 18, 40, 6]] }],
    'elves': [
      { bg: 'indoor', p: ['table', 'leather'], i: [[P(SHOEM, 'stand', 'worry'), 4, 2, A]] },
      { bg: 'indoor', p: ['window', 'table', 'leather'], i: [[{ draw: 'bedOld' }, 63, 3, 36], [ZZ, 68, 30, 6], [MOON, 80, 74, 6]] },
      { bg: 'indoor', p: ['windowDay', 'table'], i: [[SHOE, 34, 31, 14], [SHOE, 50, 31, 14], [P(SHOEM, 'point', 'wow'), 4, 2, A]] },
      { bg: 'indoor', p: ['windowDay', 'table'], i: [[SHOE, 22, 31, 11], [SHOE, 35, 31, 11], [SHOE, 48, 31, 11], [SHOE, 61, 31, 11], [P(SHOEM, 'wave', 'laugh'), 2, 2, A], [P(WIFE, 'stand', 'smile'), 84, 2, A, 1]] },
      { bg: 'indoor', p: ['window', 'table', 'leather'], i: [[P(ELFP, 'hammer', 'smile'), 30, 31, 8], [P(ELFP2, 'hold', 'smile'), 56, 31, 8, 1], [P(SHOEM, 'stand', 'wow'), 2, 2, 11], [P(WIFE, 'stand', 'wow'), 13, 2, 11], ['1fab4', 6, 2, 15], [MOON, 80, 74, 6]] },   /* 3603: they hid (behind the plant) and watched */
      { bg: 'indoor', p: ['windowDay', 'table', 'tinyClothes'], i: [[P(ELFP, 'wave', 'laugh'), 4, 2, 9], [P(ELFP2, 'wave', 'laugh'), 86, 2, 9, 1], [HEART, 46, 58, 7], [P(SHOEM, 'stand', 'smile'), 64, 2, 11, 1], [P(WIFE, 'stand', 'smile'), 18, 2, 11]] }]
  };
  window.COE_SCENES['elephant:r1'] = { bg: 'water', p: ['river', 'boat'], i: [[ELE, 33, 34, 32], [SUN, 86, 76, 8]] };

  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17;
    const BEN = { shirt: '#4F86C6', pants: '#3B4A6B', hair: 'short', hairCol: '#5A3E2B' }, MAY = { shirt: '#E07A9B', pants: '#6B5B95', hair: 'braids', hairCol: '#7A4E2D' };
    const LEO = { shirt: '#E8E6E1', pants: '#B8B4AE', hair: 'short', hairCol: '#3A2A1E' }, MIA = { shirt: '#F2F0EC', pants: '#C4BFB8', hair: 'braids', hairCol: '#3A2A1E' };
    const LEOh = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#3A2A1E' }, MIAh = { shirt: '#F2C14E', pants: '#7A4E2D', hair: 'braids', hairCol: '#3A2A1E' };
    const KITE = '1fa81', TREE = '1f333', BALL = '26bd', SUN = '2600', SPARK = '2728', HEART = '2764', SAD = '1f4a7', IDEA = '1f4a1', DASH = '1f4a8', MAP = '1f5fa', EARTH = '1f30d', FOOT = '1f463', ROCKET = '1f680', STAR = '2b50', Q = '2753', BOX = '1f4e6', ARROW = '2b06', SIGN = '1faa7';
    window.COE_SCENES['red-kite'] = [
      { bg: 'day', p: ['park'], i: [[P(BEN, 'hold', 'smile'), 22, 2, K], [P(MAY, 'stand', 'smile'), 6, 2, K], [{ draw: 'kiteR' }, 38, 30, 12], [TREE, 74, 14, 22], [SUN, 84, 78, 8]] },
      { bg: 'day', p: ['park'], i: [[{ draw: 'kiteR' }, 56, 72, 12], [WIND, 44, 62, 12], [P(BEN, 'hold', 'laugh'), 24, 2, K], [T('Look at my kite!', 'Ben', '#4F86C6'), 20, 46], [P(MAY, 'point', 'wow'), 6, 2, K], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['park'], i: [[TREE, 54, 14, 34], [{ draw: 'kiteR' }, 66, 50, 10], [P(BEN, 'stand', 'sad'), 24, 2, K], [T('I can’t get it.', 'Ben', '#4F86C6'), 16, 44], [P(MAY, 'stand', 'worry'), 6, 2, K]] },
      { bg: 'day', p: ['park'], i: [[TREE, 54, 14, 34], [{ draw: 'kiteR' }, 66, 50, 10], [BALL, 46, 44, 7], [P(MAY, 'throw', 'smile'), 24, 2, K], [P(BEN, 'stand', 'wow'), 6, 2, K]] },
      { bg: 'day', p: ['park'], i: [[TREE, 60, 14, 32], [{ draw: 'kiteR' }, 30, 28, 11], [P(BEN, 'hold', 'laugh'), 24, 2, K], [T('Thank you, May!', 'Ben', '#4F86C6'), 40, 62], [P(MAY, 'wave', 'laugh'), 6, 2, K], [BALL, 50, 4, 6]] },
      { bg: 'day', p: ['park'], i: [[{ draw: 'kiteR' }, 60, 70, 12], [P(BEN, 'hold', 'laugh'), 30, 2, K], [P(MAY, 'wave', 'laugh'), 14, 2, K], [HEART, 46, 48, 6], [TREE, 80, 14, 20], [SUN, 86, 80, 8]] }];
    window.COE_SCENES['moon-map'] = [
      { bg: 'indoor', p: ['attic'], i: [[BOX, 70, 6, 14], [MAP, 40, 30, 14], [SPARK, 52, 50, 7], [SPARK, 36, 48, 5], [P(LEOh, 'stand', 'wow'), 18, 2, K], [P(MIAh, 'point', 'wow'), 4, 2, K]] },
      { bg: 'space', p: ['moonGround'], i: [[EARTH, 70, 62, 16], [P(LEO, 'stand', 'wow'), 22, 2, K], [P(MIA, 'point', 'wow'), 6, 2, K], [T('Look! The Earth!', 'Mia', '#F2C14E'), 4, 46]] },
      { bg: 'space', p: ['moonGround'], i: [[EARTH, 78, 66, 12], [P(LEO, 'wave', 'laugh'), 40, 30, K], [ARROW, 54, 46, 6], [P(MIA, 'stand', 'wow'), 10, 2, K], [T('Less gravity!', 'Leo', '#3E9B8A'), 34, 72]] },
      { bg: 'space', p: ['moonGround'], i: [[FOOT, 44, 4, 9], [FOOT, 56, 8, 9], [P(MIA, 'point', 'wow'), 24, 2, K], [P(LEO, 'talk', 'smile'), 6, 2, K], [T('No wind, no rain!', 'Leo', '#3E9B8A'), 2, 46], [EARTH, 80, 66, 11]] },
      { bg: 'space', p: ['moonGround'], i: [[ROCKET, 62, 6, 18], [FOOT, 40, 4, 7], [P(LEO, 'point', 'wow'), 22, 2, K], [P(MIA, 'stand', 'smile'), 6, 2, K], [({ say: 'July 1969', sign: 1 }), 44, 30]] },
      { bg: 'indoor', p: ['attic'], i: [[MAP, 44, 30, 14], [SPARK, 56, 50, 7], [P(LEOh, 'stand', 'smile'), 20, 2, K], [P(MIAh, 'talk', 'laugh'), 4, 2, K], [T('Where shall we go next?', 'Mia', '#F2C14E'), 2, 46], [Q, 62, 52, 6]] }];
  })();

  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13;
    const TOM = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#5A3E2B' }, NINA = { shirt: '#E8A33B', pants: '#6B5B95', hair: 'braids', hairCol: '#2E2A33' }, SARA = { shirt: '#D9534F', pants: '#3B4A6B', hair: 'buns', hairCol: '#B07A45' };
    const BOOK = '1f4da', APPLE = '1f34e', SANDW = '1f96a', FORK = '1f374', BALL = '26bd', HEART = '2764', SPARK = '2728', Q = '2753', HOUSE = '1f3eb', SUN = '2600', DASH = '1f4a8';
    window.COE_SCENES['new-kid'] = [
      { bg: 'indoor', p: ['classroom'], i: [[BOOK, 44, 30, 9], [P(NINA, 'stand', 'calm'), 60, 2, K], [P(TOM, 'stand', 'wow'), 14, 2, K], [T('A new girl!', 'Tom', '#3E9B8A'), 8, 46]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(NINA, 'sit', 'worry'), 70, 4, K + 2], [Q, 34, 60, 6], [P(TOM, 'stand', 'worry'), 14, 2, K], [T('Maybe she is shy.', 'Tom', '#3E9B8A', 1), 6, 50]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[SANDW, 42, 34, 8], [APPLE, 54, 34, 6], [P(TOM, 'wave', 'smile'), 18, 2, K], [T('Come and sit with us!', 'Tom', '#3E9B8A'), 10, 48], [P(NINA, 'stand', 'calm'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[SANDW, 46, 34, 8], [SANDW, 54, 34, 8], [P(SARA, 'hold', 'smile'), 28, 2, K], [T('We can share.', 'Sara', '#D9534F'), 22, 48], [P(NINA, 'stand', 'smile'), 62, 2, K, 1], [P(TOM, 'stand', 'smile'), 8, 2, K]] },
      { bg: 'day', p: ['park'], i: [[BALL, 46, 40, 8], [P(NINA, 'run', 'laugh'), 60, 2, K, 1], [P(TOM, 'throw', 'laugh'), 22, 2, K], [P(SARA, 'wave', 'laugh'), 4, 2, K], [SUN, 86, 80, 8]] },
      { bg: 'dusk', p: [], i: [[HOUSE, 76, 20, 18], [P(NINA, 'wave', 'laugh'), 50, 2, K, 1], [T('Thank you! See you!', 'Nina', '#E8A33B'), 34, 48], [HEART, 40, 30, 6], [P(TOM, 'wave', 'smile'), 18, 2, K]] }];
  })();

  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17;
    const LILY = { shirt: '#E07A9B', pants: '#4B5B7A', hair: 'braids', hairCol: '#B07A45' }, BRO = { shirt: '#5FA35A', pants: '#3B4A6B', hair: 'short', hairCol: '#5A3E2B' };
    const SAM = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#2E2A33' }, EMMA = { shirt: '#D9534F', pants: '#6B5B95', hair: 'braids', hairCol: '#C98E52' }, JACK = { shirt: '#E8A33B', pants: '#3B4A6B', hair: 'top', hairCol: '#5A3E2B' }, TCH = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'short', hairCol: '#3A3A3A' };
    const LEOh = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#3A2A1E' }, MIAh = { shirt: '#F2C14E', pants: '#7A4E2D', hair: 'braids', hairCol: '#3A2A1E' };
    const ANA = { shirt: '#F2C14E', pants: '#5B6FB0', hair: 'buns', hairCol: '#3A2A1E' }, MUM = { robe: '#5B6FB0', sash: '#F2C14E', hair: 'scarf', scarf: '#E57373' };
    const DOG = '1f415', SHOE = '1f45f', BED = '1f6cf', DOOR = '1f6aa', FLOWER = '1f338', PANCAKE = '1f95e', SUN = '2600', Q = '2753', EX = '2757', HEART = '2764', SPARK = '2728', DASH = '1f4a8', ZZ = '1f4a4',
      ROBOT = '1f916', ROCKET = '1f680', BIRD = '1f426', PAINT = '1f3a8', SCISS = '2702', BOOM = '1f4a5', CRY = '1f4a7', TROPHY = '1f3c6', SCHOOL = '1f3eb', IDEA = '1f4a1', BOX = '1f4e6', MAP = '1f5fa',
      SLOTH = '1f9a5', PALM = '1f334', TREE = '1f333', PARROT = '1f99c', ANT = '1f41c', LEAF = '1f343', RAIN = '1f327', WAVE = '1f30a', DROP = '1f4a6', VASE = '1f3fa', SOFA = '1f6cb', BALL = '26bd';
    window.COE_SCENES['lost-shoe'] = [
      { bg: 'morning', p: ['bedroom'], i: [[P(LILY, 'stand', 'worry'), 18, 2, K], [SHOE, 46, 4, 8], [Q, 62, 20, 7], [T('Where is my shoe?', 'Lily', '#E07A9B'), 8, 46], [SUN, 84, 78, 8]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 54, 6, 30], [DOOR, 6, 6, 16], [P(LILY, 'point', 'worry'), 28, 2, K], [T('It isn’t here.', 'Lily', '#E07A9B'), 24, 48]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[PANCAKE, 52, 34, 9], [P(BRO, 'sit', 'calm'), 66, 4, K + 2, 1], [P(LILY, 'talk', 'worry'), 18, 2, K], [T('Where’s my shoe?', 'Lily', '#E07A9B'), 10, 48], [T('Sorry, I don’t know.', 'Brother', '#5FA35A'), 56, 50, 0, 1]] },
      { bg: 'day', p: ['park'], i: [[FLOWER, 70, 6, 8], [FLOWER, 82, 6, 7], [DOG, 48, 4, 18], [ZZ, 58, 30, 6], [P(LILY, 'stand', 'wow'), 12, 2, K], [SUN, 84, 78, 8]] },
      { bg: 'day', p: ['park'], i: [[DOG, 52, 4, 18], [SHOE, 70, 18, 7], [P(LILY, 'point', 'laugh'), 18, 2, K], [T('Max! That’s my shoe!', 'Lily', '#E07A9B'), 8, 46]] },
      { bg: 'day', p: ['park'], i: [[P(LILY, 'run', 'laugh'), 30, 2, K], [DOG, 54, 4, 16, 1], [TREE, 78, 14, 20], [HEART, 46, 50, 6], [SUN, 84, 80, 8]] }];
    window.COE_SCENES['bird-feeder'] = [
      { bg: 'indoor', p: ['classroom'], i: [[SCHOOL, 72, 30, 16], [P(SAM, 'stand', 'smile'), 6, 2, K], [P(EMMA, 'stand', 'smile'), 22, 2, K], [P(JACK, 'wave', 'laugh'), 38, 2, K], [T('Let’s be a team!', 'Jack', '#E8A33B'), 20, 50]] },
      { bg: 'indoor', p: ['classroom'], i: [[ROBOT, 24, 50, 9], [ROCKET, 44, 50, 9], [BIRD, 76, 52, 8], [P(EMMA, 'stand', 'smile'), 18, 2, K], [P(JACK, 'stand', 'smile'), 38, 2, K], [P(SAM, 'point', 'smile'), 62, 2, K, 1], [IDEA, 80, 30, 7]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[{ draw: 'feeder' }, 46, 34, 9], [SCISS, 30, 34, 7], [PAINT, 60, 34, 8], [P(JACK, 'stand', 'smile'), 2, 2, K], [P(SAM, 'hold', 'smile'), 15, 2, K], [{ draw: 'seeds' }, 33, 44, 6], [P(EMMA, 'stand', 'smile'), 76, 2, K, 1]] },   /* 3603: Sam puts in the bird food, so all three are there */
      { bg: 'indoor', p: ['classroom', 'table'], i: [[{ draw: 'feederBroken' }, 40, 3, 16], [P(EMMA, 'stand', 'sad'), 18, 2, K], [P(SAM, 'stand', 'worry'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[{ draw: 'feeder' }, 46, 34, 9], [P(SAM, 'talk', 'smile'), 18, 2, K], [T('Don’t worry. We can fix it.', 'Sam', '#3E9B8A'), 6, 50], [P(EMMA, 'stand', 'smile'), 72, 2, K, 1]] },
      { bg: 'day', p: [], i: [[{ draw: 'feeder' }, 66, 6, 8], [BIRD, 77, 30, 7, 1], [BIRD, 56, 42, 7], [TREE, 86, 12, 14], [P(TCH, 'stand', 'smile'), 2, 2, A - 2], [P(SAM, 'wave', 'laugh'), 18, 2, K], [P(EMMA, 'stand', 'laugh'), 31, 2, K], [P(JACK, 'wave', 'laugh'), 44, 2, K], [HEART, 40, 54, 6]] }];   /* 3603: the whole team */
    window.COE_SCENES['rainforest-map'] = [
      { bg: 'indoor', p: ['attic'], i: [[BOX, 70, 6, 14], [MAP, 40, 30, 14], [SPARK, 52, 50, 7], [P(MIAh, 'stand', 'wow'), 4, 2, K], [P(LEOh, 'point', 'wow'), 18, 2, K]] },
      { bg: 'day', p: ['jungle'], i: [[PALM, 70, 12, 24], [TREE, 84, 12, 18], [RAIN, 30, 70, 10], [RAIN, 54, 74, 9], [P(LEOh, 'stand', 'wow'), 20, 2, K], [P(MIAh, 'stand', 'wow'), 4, 2, K], [PARROT, 54, 40, 8]] },
      { bg: 'day', p: ['jungle'], i: [[TREE, 50, 12, 36], [SLOTH, 58, 30, 10], [P(MIAh, 'point', 'wow'), 22, 2, K], [T('Its fur looks green!', 'Mia', '#F2C14E'), 14, 48], [P(LEOh, 'stand', 'smile'), 6, 2, K]] },
      { bg: 'day', p: ['jungle'], i: [[ANT, 40, 4, 5], [LEAF, 44, 8, 5], [ANT, 52, 4, 5], [LEAF, 56, 8, 5], [ANT, 64, 4, 5], [LEAF, 68, 8, 5], [P(LEOh, 'talk', 'smile'), 6, 2, K], [T('They grow their food!', 'Leo', '#3E9B8A'), 2, 46], [PALM, 82, 12, 18]] },
      { bg: 'water', p: ['jungle', 'river'], i: [[WAVE, 50, 10, 8], [WAVE, 70, 12, 7], [P(LEOh, 'point', 'wow'), 20, 2, K], [P(MIAh, 'stand', 'wow'), 4, 2, K], [T('The Amazon River!', 'Leo', '#3E9B8A'), 12, 46], [PALM, 84, 22, 14]] },
      { bg: 'indoor', p: ['attic'], i: [[MAP, 44, 30, 14], [DROP, 34, 30, 5], [P(LEOh, 'stand', 'laugh'), 20, 2, K], [P(MIAh, 'talk', 'laugh'), 4, 2, K], [T('Somewhere cold next!', 'Mia', '#F2C14E'), 2, 48]] }];
    window.COE_SCENES['blue-vase'] = [
      { bg: 'indoor', p: ['livingRoom'], i: [[SOFA, 66, 6, 22], [{ draw: 'vaseBlue' }, 46, 6, 7], [BALL, 30, 30, 7], [P(ANA, 'throw', 'laugh'), 10, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[SOFA, 66, 6, 22], [{ draw: 'vaseBroken' }, 40, 4, 16], [BALL, 30, 4, 6], [P(ANA, 'stand', 'wow'), 10, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[SOFA, 62, 6, 24], [{ draw: 'vaseBroken' }, 48, 3, 12], [P(ANA, 'point', 'worry'), 26, 2, K], [T('Under the sofa?', 'Ana', '#C99A1E', 1), 14, 54]] },   /* 3595 (Misty 13 Dec): she is about to hide the pieces under the sofa */
      { bg: 'indoor', p: ['livingRoom'], i: [[P(ANA, 'hold', 'calm'), 26, 2, K], [{ draw: 'vaseBroken' }, 31, 15, 9], [IDEA, 40, 54, 7], [DOOR, 76, 6, 16]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(ANA, 'hold', 'sad'), 20, 2, K], [{ draw: 'vaseBroken' }, 25, 15, 9], [T('Mum, I’m sorry.', 'Ana', '#F2C14E'), 12, 48], [P(MUM, 'stand', 'calm'), 58, 2, A, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(MUM, 'hug', 'smile'), 40, 2, A], [P(ANA, 'stand', 'smile'), 26, 2, K], [HEART, 36, 56, 7], [T('Thank you for telling me the truth.', 'Mum', '#5B6FB0'), 50, 50, 0, 1]] }];
  })();
  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17, TN = 16;
    const DUCK = '1f986', BED = '1f6cf', DOOR = '1f6aa', BOX = '1f4e6', TEDDY = '1f9f8', BATH = '1f6c1', DROP = '1f4a6', Q = '2753', SPARK = '2728', HEART = '2764', SUN = '2600', CLOUD = '2601', ROSE = '1f339', FROG = '1f438', CAT = '1f408', TULIP = '1f337', SUNF = '1f33b',
      GIRAFFE = '1f992', MONKEY = '1f412', BANANA = '1f34c', CAP = '1f9e2', TREE = '1f333', RAIN = '1f327', CHAIR = '1fa91', MAP = '1f5fa', CAKE = '1f370', SHIP = '26f5', IDEA = '1f4a1', PLANE = '2708', CASE = '1f9f3', COFFEE = '2615', EX = '2757',
      SNOWF = '2744', FOX = '1f98a', PHONE = '1f4f1', BOOK = '1f4d6', ZZ = '1f4a4', MOON = '1f319', CLAP = '1f44f', MIC = '1f3a4', STAR = '2b50', DASH = '1f4a8';
    const ALEX = { shirt: '#5B8FC9', pants: '#4B5B7A', hair: 'short', hairCol: '#5A3E2B' }, DAD = { shirt: '#7FA65A', pants: '#4A3B2E', hair: 'short', hairCol: '#3A2A1E', beard: 1 };
    const FRED = { shirt: '#D9534F', pants: '#3B4A6B', hair: 'short', hairCol: '#B07A45' }, JANE = { shirt: '#8E5BA8', pants: '#4B5B7A', hair: 'braids', hairCol: '#5A3E2B' }, GMA = { robe: '#5B6FB0', sash: '#F2C14E', hair: 'scarf', scarf: '#E57373' };
    const HARRY = { shirt: '#E8A33B', pants: '#3B4A6B', hair: 'short', hairCol: '#2E2A33' }, MUM = { robe: '#E07A9B', sash: '#F2F2F2', hair: 'buns', hairCol: '#3A2A1E' }, PILOT = { shirt: '#F4F4F6', pants: '#3E4A5A', hair: 'buns', hairCol: '#2E2A33', wear: ['pilotcap'] };   /* 3594: she looks like a pilot */
    const LEOh = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#3A2A1E' }, MIAh = { shirt: '#F2C14E', pants: '#7A4E2D', hair: 'braids', hairCol: '#3A2A1E' }, LEOc = { shirt: '#C0392B', pants: '#4B5B7A', hair: 'short', hairCol: '#3A2A1E' }, MIAc = { shirt: '#5B8FC9', pants: '#7A4E2D', hair: 'braids', hairCol: '#3A2A1E' , wear: ['scarf'], scarfCol: '#E57373'};
    const KAI = { shirt: '#4F86C6', pants: '#2E3A4A', hair: 'short', hairCol: '#2E2A33' }, SIS = { shirt: '#E07A9B', pants: '#4B5B7A', hair: 'buns', hairCol: '#2E2A33' }, GPA = { shirt: '#C0392B', pants: '#3B4A6B', hair: 'bald', beard: 1 };
    const ZARA = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'braids', hairCol: '#2E2A33' }, BRO = { shirt: '#E8A33B', pants: '#3B4A6B', hair: 'short', hairCol: '#2E2A33' }, TCH = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'buns', hairCol: '#5A3E2B' }, KID1 = { shirt: '#D9534F', pants: '#3B4A6B', hair: 'short', hairCol: '#5A3E2B' }, KID2 = { shirt: '#7FA65A', pants: '#4B5B7A', hair: 'braids', hairCol: '#B07A45' };
    window.COE_SCENES['little-duck'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 54, 6, 34], [DOOR, 8, 6, 18], [BOX, 34, 6, 12], [Q, 40, 46, 10]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 34, 6, 38], [Q, 50, 52, 8]] },
      { bg: 'indoor', p: ['bedroom'], i: [[DOOR, 40, 6, 22], [Q, 66, 46, 8]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[BOX, 38, 6, 22], [TEDDY, 44, 30, 12], [Q, 68, 46, 8]] },
      { bg: 'indoor', p: ['bathroom'], i: [[BATH, 30, 6, 38], [DUCK, 44, 30, 12]] },
      { bg: 'indoor', p: ['bathroom'], i: [[BATH, 30, 6, 38], [DUCK, 44, 30, 12], [DROP, 34, 44, 6], [DROP, 62, 44, 6], [T('Quack, quack!', 'Baby Duck', '#F2C14E'), 50, 62]] }];
    window.COE_SCENES['garden-colours'] = [
      { bg: 'day', p: ['park'], i: [[ROSE, 40, 8, 20], [TULIP, 70, 6, 9], [SUN, 84, 80, 8]] },
      { bg: 'day', p: ['park'], i: [[SUN, 40, 56, 22], [ROSE, 74, 6, 8]] },
      { bg: 'water', p: ['river'], i: [[SUN, 86, 82, 7]] },
      { bg: 'day', p: ['park'], i: [[FROG, 40, 6, 22], [ROSE, 76, 6, 8], [SUN, 86, 80, 7]] },
      { bg: 'day', p: ['park'], i: [[CAT, 38, 6, 24], [SUNF, 76, 6, 10], [SUN, 86, 80, 7]] },
      { bg: 'day', p: ['park'], i: [[ROSE, 10, 6, 10], [FROG, 26, 6, 12], [CAT, 46, 6, 14], [SUNF, 70, 6, 9], [SUN, 84, 80, 9], [CLOUD, 40, 70, 12], [Q, 60, 46, 7]] }];
    window.COE_SCENES['zoo-hat'] = [
      { bg: 'day', p: ['zoo'], i: [[P(DAD, 'stand', 'smile'), 6, 2, A], [P(Object.assign({}, ALEX, { cap: '#4F86C6' }), 'wave', 'laugh'), 24, 2, K], [TREE, 74, 14, 20], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['zoo'], i: [[GIRAFFE, 52, 6, 30], [P(Object.assign({}, ALEX, { cap: '#4F86C6' }), 'point', 'wow'), 24, 2, K], [P(DAD, 'stand', 'smile'), 6, 2, A], [{ draw: 'zooFence' }, 34, 2, 66]] },
      { bg: 'day', p: ['zoo'], i: [[TREE, 60, 14, 28], [MONKEY, 56, 8, 14], [BANANA, 72, 14, 7], [P(Object.assign({}, ALEX, { cap: '#4F86C6' }), 'stand', 'laugh'), 24, 2, K], [P(DAD, 'stand', 'laugh'), 6, 2, A]] },
      { bg: 'day', p: ['zoo'], i: [[TREE, 60, 14, 28], [MONKEY, 56, 8, 14], [CAP, 60, 22, 7], [P(ALEX, 'point', 'wow'), 24, 2, K], [T('Where is my hat?', 'Alex', '#5B8FC9'), 30, 62], [P(DAD, 'stand', 'wow'), 4, 2, A]] },
      { bg: 'day', p: ['zoo'], i: [[TREE, 60, 14, 28], [MONKEY, 56, 8, 14], [CAP, 61, 26, 6], [P(ALEX, 'stand', 'laugh'), 24, 2, K], [P(DAD, 'stand', 'laugh'), 6, 2, A], [HEART, 44, 40, 5]] },
      { bg: 'day', p: ['zoo'], i: [[TREE, 64, 14, 26], [MONKEY, 60, 8, 14], [CAP, 46, 30, 6], [P(ALEX, 'hold', 'laugh'), 24, 2, K], [T('Thank you!', 'Alex', '#5B8FC9'), 20, 58], [P(DAD, 'stand', 'smile'), 4, 2, A]] }];
    window.COE_SCENES['pirate-ship'] = [
      { bg: 'indoor', p: ['livingRoom'], i: [[RAIN, 74, 66, 9], [P(FRED, 'stand', 'sad'), 20, 2, K], [P(JANE, 'stand', 'sad'), 40, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[RAIN, 74, 66, 9], [P(FRED, 'talk', 'worry'), 16, 2, K], [T('What can we do?', 'Fred', '#D9534F'), 6, 46], [P(JANE, 'point', 'laugh'), 50, 2, K, 1], [IDEA, 60, 40, 6]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[BOX, 24, 6, 14], [BOX, 38, 6, 13], [{ draw: 'blanket' }, 51, 6, 13], [CHAIR, 64, 6, 10], [CHAIR, 74, 6, 10], [P(FRED, 'hold', 'smile'), 4, 2, K], [P(JANE, 'hold', 'smile'), 86, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[MAP, 26, 22, 12], [P(FRED, 'hold', 'laugh'), 14, 2, K], [P(Object.assign({}, JANE, { wear: ['hat'], hatCol: '#2B2B33' }), 'stand', 'laugh'), 62, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[BOX, 22, 6, 14], [P(GMA, 'hold', 'smile'), 70, 2, A, 1], [CAKE, 68, 30, 8], [T('Are you hungry?', 'Grandma', '#5B6FB0'), 48, 54, 0, 1], [P(FRED, 'wave', 'laugh'), 4, 2, K], [P(JANE, 'wave', 'laugh'), 42, 2, K]] },   /* 3603: Jane is a pirate too */
      { bg: 'indoor', p: ['livingRoom'], i: [[BOX, 30, 6, 18], [BOX, 48, 6, 16], [SHIP, 40, 30, 10], [CAKE, 44, 20, 6], [P(FRED, 'sit', 'laugh'), 12, 4, K + 1], [P(JANE, 'sit', 'laugh'), 70, 4, K + 1, 1], [T('The best day!', 'Fred', '#D9534F'), 4, 46]] }];
    window.COE_SCENES['lost-bag'] = [
      /* 3594 (Misty 13 Dec "it says green bag but photo is blue bag"): Harry's bag is the green one on every page. Page 1 shows it beside him;
         page 2 ("I can't find my bag!") shows no bag at all, only the question; the blue suitcase is gone. */
      { bg: 'indoor', p: ['airport'], i: [[{ draw: 'greenBag' }, 54, 6, 8], [P(DAD, 'stand', 'smile'), 6, 2, A], [P(MUM, 'stand', 'smile'), 22, 2, A], [P(HARRY, 'stand', 'smile'), 40, 2, K]] },
      { bg: 'indoor', p: ['airport'], i: [[Q, 58, 30, 7], [P(HARRY, 'stand', 'wow'), 36, 2, K], [T('My bag!', 'Harry', '#E8A33B'), 30, 44], [P(MUM, 'stand', 'worry'), 8, 2, A]] },
      { bg: 'indoor', p: ['airport'], i: [[Q, 46, 30, 7], [P(HARRY, 'stand', 'sad'), 30, 2, K], [P(DAD, 'point', 'worry'), 6, 2, A], [P(MUM, 'stand', 'worry'), 64, 2, A, 1]] },
      { bg: 'indoor', p: ['airport'], i: [[P(PILOT, 'hold', 'smile'), 62, 2, A, 1], [{ draw: 'greenBag' }, 56, 22, 8], [T('Is this yours?', 'Pilot', '#3E4A5A'), 50, 52, 0, 1], [P(HARRY, 'stand', 'wow'), 20, 2, K]] },
      { bg: 'indoor', p: ['airport'], i: [[P(PILOT, 'talk', 'smile'), 62, 2, A, 1], [P(HARRY, 'hold', 'laugh'), 24, 2, K], [{ draw: 'greenBag' }, 36, 22, 8], [T('Thank you so much!', 'Harry', '#E8A33B'), 10, 46], [HEART, 48, 40, 5]] },
      { bg: 'day', p: [], i: [[PLANE, 54, 54, 16], [P(PILOT, 'point', 'smile'), 62, 2, A, 1], [P(HARRY, 'wave', 'laugh'), 24, 2, K], [{ draw: 'greenBag' }, 38, 4, 6], [STAR, 44, 40, 5], [SUN, 86, 82, 7]] }];
    window.COE_SCENES['arctic-map'] = [
      { bg: 'indoor', p: ['attic'], i: [[BOX, 70, 6, 14], [MAP, 40, 30, 14], [SPARK, 52, 50, 7], [P(MIAh, 'point', 'wow'), 4, 2, K], [P(LEOh, 'stand', 'wow'), 18, 2, K]] },
      { bg: 'polar', p: [], i: [[SNOWF, 30, 66, 6], [SNOWF, 60, 72, 5], [MOON, 82, 74, 8], [P(LEOc, 'stand', 'wow'), 22, 2, K], [P(MIAc, 'stand', 'wow'), 6, 2, K]] },
      { bg: 'polar', p: ['aurora'], i: [[P(MIAc, 'point', 'wow'), 6, 2, K], [T('The northern lights!', 'Mia', '#5B8FC9'), 2, 44], [P(LEOc, 'stand', 'smile'), 26, 2, K], [SNOWF, 80, 40, 5]] },
      { bg: 'polar', p: [], i: [[{ draw: 'polarBear' }, 56, 8, 30], [P(LEOc, 'talk', 'wow'), 22, 2, K], [T('Its skin is black!', 'Leo', '#C0392B'), 14, 44], [P(MIAc, 'stand', 'wow'), 4, 2, K]] },
      { bg: 'polar', p: [], i: [[FOX, 56, 6, 16, 0, 'filter:grayscale(1) brightness(1.9)'], [P(LEOc, 'point', 'smile'), 24, 2, K], [P(MIAc, 'stand', 'wow'), 6, 2, K], [SNOWF, 80, 46, 5]] },
      { bg: 'indoor', p: ['attic'], i: [[MAP, 44, 30, 14], [P(LEOh, 'stand', 'laugh'), 22, 2, K], [P(MIAh, 'hold', 'laugh'), 4, 2, K], ['1f9e3', 12, 14, 6], [T('I like warm places better!', 'Mia', '#F2C14E'), 2, 46]] }];   /* 3603: Mia has taken off her scarf */
  })();
  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17, TN = 16;
    const FISH = '1f41f', FISH2 = '1f420', FISH3 = '1f421', DROP = '1f4a6', WAVE = '1f30a', SUN = '2600', HEART = '2764', SAY = '1f4ac', MOON = '1f319', TEDDY = '1f9f8', BATH = '1f6c1', BRUSH = '1faa5', SHIRT = '1f455', BOOK = '1f4d6', BED = '1f6cf', ZZ = '1f4a4', STAR = '2b50',
      LAPTOP = '1f4bb', GAME = '1f3ae', PHONE = '1f4f1', WARN = '26a0', LOCK = '1f512', NO = '1f6ab', DOG = '1f415', PAW = '1f43e', BONE = '1f9b4', SPARK = '2728', BALL = '26bd', Q = '2753';
    const MUM = { robe: '#E07A9B', sash: '#F2F2F2', hair: 'buns', hairCol: '#3A2A1E' }, ELLA = { shirt: '#8E5BA8', pants: '#3B4A6B', hair: 'braids', hairCol: '#5A3E2B' }, EMUM = { robe: '#5B8FC9', sash: '#F2C14E', hair: 'short', hairCol: '#3A2A1E' };
    const NOAH = { shirt: '#D9534F', pants: '#3B4A6B', hair: 'short', hairCol: '#2E2A33' }, DADX = { shirt: '#7FA65A', pants: '#4A3B2E', hair: 'short', hairCol: '#3A2A1E', beard: 1 }, MUMX = { robe: '#E8A33B', sash: '#F2F2F2', hair: 'buns', hairCol: '#2E2A33' }, KIDX = { shirt: '#5B8FC9', pants: '#4B5B7A', hair: 'braids', hairCol: '#2E2A33' };
    window.COE_SCENES['count-fish'] = [
      { bg: 'water', p: ['river'], i: [[FISH2, 44, 10, 12], [SUN, 84, 80, 8]] },
      { bg: 'water', p: ['river'], i: [[FISH, 30, 10, 11], [FISH, 56, 12, 11, 1], [SUN, 84, 80, 8]] },
      { bg: 'water', p: ['river'], i: [[FISH, 20, 10, 10], [FISH2, 42, 14, 10], [FISH, 64, 10, 10, 1], [SUN, 84, 80, 8]] },
      { bg: 'water', p: ['river'], i: [[FISH, 12, 10, 9], [FISH2, 30, 14, 9], [FISH3, 50, 10, 9], [FISH, 70, 14, 9, 1], [DROP, 44, 34, 6]] },
      { bg: 'water', p: ['river'], i: [[FISH, 6, 10, 9], [FISH2, 22, 14, 9], [FISH3, 40, 10, 9], [FISH, 58, 14, 9, 1], [FISH2, 76, 10, 9, 1], [T('Hello!', 'Fish', '#5B8FC9'), 36, 40]] },
      { bg: 'water', p: ['river'], i: [[FISH, 6, 10, 9], [FISH2, 22, 14, 9], [FISH3, 40, 10, 9], [FISH, 58, 14, 9, 1], [FISH2, 76, 10, 9, 1], [STAR, 46, 44, 6], [SUN, 86, 80, 7]] }];
    window.COE_SCENES['teddy-night'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[MOON, 13, 66, 8], [BED, 46, 6, 38], [TEDDY, 24, 6, 14]] },
      { bg: 'indoor', p: ['bathroom'], i: [[BATH, 30, 6, 38], [TEDDY, 44, 30, 12], [DROP, 60, 56, 5]] },
      { bg: 'indoor', p: ['bathroom'], i: [[{ draw: 'teddyBrush' }, 38, 6, 22]] },
      { bg: 'indoor', p: ['bedroom'], i: [[{ draw: 'teddyPyjamas' }, 36, 6, 22], [MOON, 13, 66, 8]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 46, 6, 38], [TEDDY, 60, 22, 10], [P(MUM, 'hold', 'smile'), 20, 2, A], [BOOK, 34, 30, 7], [MOON, 13, 66, 8]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 40, 6, 42], [TEDDY, 56, 22, 11], [ZZ, 68, 40, 6], [T('Good night!', 'Mum', '#E07A9B'), 30, 64], [MOON, 13, 66, 8]] }];
  })();
  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17, TN = 16;
    const Q = '2753', SPARK = '2728', HEART = '2764', SUN = '2600', CLOUD = '2601', STAR = '2b50', EX = '2757', COW = '1f404', SHEEP = '1f411', DUCK = '1f986', PIG = '1f416', DOG = '1f415', CAT = '1f408', TREE = '1f333', FLOWER = '1f338',
      BANANA = '1f34c', APPLE = '1f34e', CARROT = '1f955', TOMATO = '1f345', DROP = '1f4a7', MAP = '1f5fa', BOX = '1f4e6', MAIL = '1f4e9', BOOKS = '1f4da', KEY = '1f511', CAKE = '1f370', PLANT = '1f331', CAMEL = '1f42a', WHALE = '1f40b', CORAL = '1fab8', FISH = '1f41f', FISH2 = '1f420', WAVE = '1f30a',
      LAPTOP = '1f4bb', CHART = '1f4ca', BAG = '1f392', SCHOOL = '1f3eb', DRUM = '1f941', NOTES = '1f3b5', PHONE = '1f4f1', TROPHY = '1f3c6', CLAP = '1f44f', MONITOR = '1f5a5';
    const TIM = { shirt: '#F2C14E', pants: '#4B5B7A', hair: 'short', hairCol: '#5A3E2B' }, JIM = { shirt: '#5B8FC9', pants: '#3B4A6B', hair: 'short', hairCol: '#2E2A33' }, JMUM = { robe: '#7FA65A', sash: '#F2F2F2', hair: 'buns', hairCol: '#3A2A1E' }, FRUITW = { robe: '#E8A33B', sash: '#D9534F', hair: 'scarf', scarf: '#5B8FC9' }, GIRLL = { shirt: '#E07A9B', pants: '#6B5B95', hair: 'braids', hairCol: '#B07A45' };
    const GREY = { robe: '#8E5BA8', sash: '#F2C14E', hair: 'buns', hairCol: '#3A3A3A' }, BETTY = { shirt: '#D9534F', pants: '#4B5B7A', hair: 'braids', hairCol: '#C98E52' }, ROB = { shirt: '#3E9B8A', pants: '#3B4A6B', hair: 'short', hairCol: '#2E2A33' }, KIDZ = { shirt: '#E8A33B', pants: '#4B5B7A', hair: 'short', hairCol: '#5A3E2B' };
    const LEOh = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#3A2A1E' }, MIAh = { shirt: '#F2C14E', pants: '#7A4E2D', hair: 'braids', hairCol: '#3A2A1E' }, LEOd = { shirt: '#F4F4F6', pants: '#C9A27A', hair: 'short', hairCol: '#3A2A1E' }, MIAd = { shirt: '#F4D3C4', pants: '#C9A27A', hair: 'braids', hairCol: '#3A2A1E' };
    const AVA = { shirt: '#8E5BA8', pants: '#3B4A6B', hair: 'braids', hairCol: '#2E2A33' }, DAN = { shirt: '#D9534F', pants: '#3B4A6B', hair: 'short', hairCol: '#5A3E2B' }, SOF = { shirt: '#E8A33B', pants: '#4B5B7A', hair: 'buns', hairCol: '#3A2A1E' }, RYAN = { shirt: '#6E8FB3', pants: '#2E3A4A', hair: 'short', hairCol: '#2E2A33' }, LEE = { robe: '#3E9B8A', sash: '#F2F2F2', hair: 'buns', hairCol: '#2E2A33' };
    const LENA = { shirt: '#5FA35A', pants: '#3B4A6B', hair: 'braids', hairCol: '#5A3E2B' }, TCHR = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'short', hairCol: '#3A3A3A' }, BAND1 = { shirt: '#E07A9B', pants: '#3B4A6B', hair: 'buns', hairCol: '#2E2A33' }, BAND2 = { shirt: '#E8A33B', pants: '#2E3A4A', hair: 'short', hairCol: '#2E2A33' };
    const RH = { draw: 'hatRed' }, BH = { draw: 'hatBlue' }, GH = { draw: 'hatGreen' };
    window.COE_SCENES['red-hat'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[P(Object.assign({}, TIM, { wear: ['hat'] }), 'stand', 'smile'), 30, 2, K], [STAR, 60, 30, 6]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(TIM, 'stand', 'worry'), 30, 2, K], [Q, 46, 46, 7]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[BH, 46, 8, 16], [P(TIM, 'point', 'calm'), 20, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[GH, 46, 8, 16], [P(TIM, 'point', 'calm'), 20, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[RH, 46, 8, 16], [P(TIM, 'point', 'wow'), 20, 2, K]] },
      { bg: 'day', p: ['park'], i: [[P(Object.assign({}, TIM, { wear: ['hat'] }), 'wave', 'laugh'), 30, 2, K], [HEART, 48, 44, 6], [SUN, 86, 80, 8]] }];
    window.COE_SCENES['farm-sounds'] = [
      { bg: 'day', p: ['fence'], i: [[COW, 34, 8, 26], [T('Moo!', 'Cow', '#8C6B4E'), 30, 52], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['fence'], i: [[SHEEP, 36, 8, 22], [T('Baa!', 'Sheep', '#9AA1AE'), 32, 46], [SUN, 86, 80, 8]] },
      { bg: 'water', p: ['river'], i: [[DUCK, 40, 12, 18], [T('Quack!', 'Duck', '#5FA35A'), 36, 46]] },
      { bg: 'day', p: ['fence'], i: [[PIG, 36, 8, 22], [T('Oink!', 'Pig', '#E07A9B'), 32, 44], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['park'], i: [[DOG, 36, 6, 20], [T('Woof!', 'Dog', '#B07A45'), 32, 44], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['park'], i: [[CAT, 40, 6, 20], [T('Meow!', 'Cat', '#E8A33B'), 34, 44], [SUN, 86, 80, 8]] }];
    window.COE_SCENES['market-puppy'] = [
      { bg: 'day', p: ['market'], i: [[BANANA, 18, 30, 7], [APPLE, 30, 30, 6], [CARROT, 42, 30, 6], [P(JMUM, 'stand', 'smile'), 66, 2, A, 1], [P(JIM, 'stand', 'smile'), 82, 2, K, 1]] },
      { bg: 'day', p: ['market'], i: [[BANANA, 18, 30, 7], [APPLE, 30, 30, 6], [CARROT, 42, 30, 6], [DOG, 28, 4, 10], [P(JIM, 'point', 'wow'), 62, 2, K, 1]] },
      { bg: 'day', p: ['market'], i: [[BANANA, 18, 30, 7], [APPLE, 30, 30, 6], [CARROT, 42, 30, 6], [DOG, 28, 4, 10], [P(JIM, 'talk', 'worry'), 70, 2, K, 1], [T('Where is your family?', 'Jim', '#5B8FC9'), 62, 46, 0, 1]] },
      { bg: 'day', p: ['market'], i: [[BANANA, 18, 30, 7], [APPLE, 30, 30, 6], [CARROT, 42, 30, 6], [DOG, 28, 4, 10], [DROP, 38, 6, 5], [P(FRUITW, 'stand', 'calm'), 2, 2, A], [P(JMUM, 'talk', 'calm'), 70, 2, A, 1], [T('Is this your puppy?', 'Mum', '#7FA65A'), 60, 68, 0, 1]] },
      { bg: 'day', p: ['market'], i: [[DOG, 40, 4, 10], [P(GIRLL, 'run', 'wow'), 72, 2, K, 1], [T('Lucky! There you are!', 'Girl', '#E07A9B'), 62, 44, 0, 1], [P(JIM, 'stand', 'wow'), 20, 2, K]] },
      { bg: 'day', p: ['market'], i: [[P(GIRLL, 'hold', 'laugh'), 56, 2, K, 1], [DOG, 46, 14, 8], [HEART, 46, 34, 5], [P(JIM, 'wave', 'laugh'), 20, 2, K], [T('Thank you!', 'Girl', '#E07A9B'), 64, 42, 0, 1]] }];
    window.COE_SCENES['school-treasure'] = [
      { bg: 'indoor', p: ['classroom'], i: [[MAIL, 38, 30, 7], [MAP, 47, 30, 9], [P(GREY, 'hold', 'smile'), 26, 2, A], [P(BETTY, 'stand', 'wow'), 62, 2, K, 1], [P(ROB, 'stand', 'wow'), 76, 2, K, 1]] },
      { bg: 'indoor', p: [], i: [[BOOKS, 46, 30, 12], [MAIL, 58, 46, 6], [P(BETTY, 'point', 'wow'), 22, 2, K], [P(ROB, 'run', 'laugh'), 70, 2, K, 1]] },
      { bg: 'day', p: ['park'], i: [['1f33f', 46, 6, 22], [KEY, 52, 7, 6], [P(BETTY, 'point', 'wow'), 26, 2, K], [T('A key!', 'Betty', '#D9534F'), 20, 46]] },
      { bg: 'indoor', p: [], i: [[BOX, 42, 4, 16], [CAKE, 46, 28, 8], [P(BETTY, 'wave', 'laugh'), 16, 2, K], [P(ROB, 'wave', 'laugh'), 72, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom'], i: [[CAKE, 46, 30, 10], [P(ROB, 'talk', 'laugh'), 20, 2, K], [T('We need 24 pieces!', 'Robert', '#3E9B8A'), 8, 46], [P(KIDZ, 'stand', 'laugh'), 70, 2, K, 1]] },
      { bg: 'day', p: ['park'], i: [[CAKE, 46, 12, 8], [P(BETTY, 'stand', 'laugh'), 26, 2, K], [P(ROB, 'stand', 'laugh'), 62, 2, K, 1], [HEART, 46, 34, 5], [SUN, 86, 80, 8]] }];
    window.COE_SCENES['egypt-map'] = [
      { bg: 'indoor', p: ['attic'], i: [[BOX, 70, 6, 14], [MAP, 40, 30, 14], [SPARK, 52, 50, 7], [P(MIAh, 'stand', 'wow'), 4, 2, K], [P(LEOh, 'point', 'wow'), 18, 2, K]] },
      { bg: 'morning', p: ['desert'], i: [[P(LEOd, 'point', 'wow'), 10, 2, K], [P(MIAd, 'stand', 'wow'), 24, 2, K], [CAMEL, 40, 6, 14], [SUN, 8, 80, 8]] },
      { bg: 'morning', p: ['desert'], i: [[P(LEOd, 'talk', 'smile'), 10, 2, K], [T('About 4,500 years old!', 'Leo', '#3E9B8A'), 2, 46], [P(MIAd, 'stand', 'wow'), 26, 2, K]] },
      { bg: 'morning', p: ['desert'], i: [[P(LEOd, 'point', 'wow'), 10, 2, K], [P(MIAd, 'stand', 'wow'), 24, 2, K], [T('Heavier than an elephant!', 'Leo', '#3E9B8A'), 2, 46]] },
      { bg: 'morning', p: ['desert'], i: [[P(MIAd, 'talk', 'laugh'), 10, 2, K], [T('As long as six buses!', 'Mia', '#F2C14E'), 2, 46], [P(LEOd, 'stand', 'smile'), 24, 2, K], [{ draw: 'sphinx' }, 46, 6, 40]] },
      { bg: 'indoor', p: ['attic'], i: [[MAP, 44, 30, 14], [P(MIAh, 'hold', 'laugh'), 4, 2, K], [P(LEOh, 'stand', 'laugh'), 20, 2, K], [T('Where next?', 'Leo', '#3E9B8A'), 22, 46]] }];
    window.COE_SCENES['ocean-map'] = [
      { bg: 'indoor', p: ['attic'], i: [[BOX, 70, 6, 14], [MAP, 40, 30, 14], [WAVE, 54, 50, 6], [P(MIAh, 'point', 'wow'), 4, 2, K], [P(LEOh, 'stand', 'wow'), 18, 2, K]] },
      { bg: 'indoor', p: ['porthole'], i: [[FISH, 58, 52, 8], [FISH2, 70, 40, 8, 1], [FISH, 62, 34, 7, 1], [P(LEOh, 'stand', 'wow'), 10, 2, K], [P(MIAh, 'point', 'wow'), 26, 2, K]] },
      { bg: 'indoor', p: ['porthole'], i: [[CORAL, 62, 28, 12], [FISH2, 74, 50, 7], [P(LEOh, 'talk', 'smile'), 10, 2, K], [P(MIAh, 'stand', 'wow'), 26, 2, K]] },
      { bg: 'indoor', p: ['porthole'], i: [[WHALE, 58, 40, 17], [P(LEOh, 'point', 'wow'), 10, 2, K], [P(MIAh, 'stand', 'wow'), 26, 2, K]] },
      { bg: 'indoor', p: ['porthole'], i: [[WHALE, 59, 42, 15, 1], [P(MIAh, 'talk', 'wow'), 10, 2, K], [T('Four tonnes a day!', 'Mia', '#F2C14E'), 2, 46], [P(LEOh, 'stand', 'wow'), 26, 2, K]] },
      { bg: 'indoor', p: ['attic'], i: [[MAP, 44, 30, 14], [WAVE, 26, 50, 5], [P(LEOh, 'stand', 'laugh'), 20, 2, K], [P(MIAh, 'talk', 'smile'), 4, 2, K]] }];
  })();
  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17;
    const SPARK = '2728', SUN = '2600', MAP = '1f5fa', BOX = '1f4e6', RICE = '1f33e', BOWL = '1f35a', TREE = '1f333', DROP = '1f4a7', HEART = '2764';
    const LEOh = { shirt: '#3E9B8A', pants: '#4B5B7A', hair: 'short', hairCol: '#3A2A1E' }, MIAh = { shirt: '#F2C14E', pants: '#7A4E2D', hair: 'braids', hairCol: '#3A2A1E' };
    const LEOt = { shirt: '#5B8FC9', pants: '#5A4A3A', hair: 'short', hairCol: '#3A2A1E' }, MIAt = { shirt: '#E07A9B', pants: '#5A4A3A', hair: 'braids', hairCol: '#3A2A1E' }, FARMER = { robe: '#C9734A', sash: '#F2C14E', hair: 'scarf', scarf: '#E8D9B0' };
    window.COE_SCENES['terraces-map'] = [
      { bg: 'indoor', p: ['attic'], i: [[BOX, 70, 6, 14], [MAP, 40, 30, 14], [SPARK, 52, 50, 7], [P(MIAh, 'point', 'wow'), 4, 2, K], [P(LEOh, 'stand', 'wow'), 18, 2, K]] },
      { bg: 'morning', p: ['terraces'], i: [[P(LEOt, 'point', 'wow'), 62, 2, K, 1], [P(MIAt, 'stand', 'wow'), 78, 2, K, 1], [SUN, 8, 80, 8]] },
      { bg: 'morning', p: ['terraces'], i: [[RICE, 46, 8, 10], [P(LEOt, 'talk', 'smile'), 62, 2, K, 1], [T('Rice terraces!', 'Leo', '#5B8FC9'), 4, 72], [P(MIAt, 'stand', 'wow'), 80, 2, K, 1]] },
      { bg: 'morning', p: ['terraces'], i: [[DROP, 40, 30, 6], [DROP, 30, 44, 5], [P(MIAt, 'talk', 'wow'), 62, 2, K, 1], [T('Where is the water from?', 'Mia', '#E07A9B'), 4, 72], [P(LEOt, 'stand', 'smile'), 80, 2, K, 1]] },
      { bg: 'morning', p: ['terraces'], i: [[P(FARMER, 'talk', 'smile'), 30, 2, A], [T('We fix the walls every year.', 'Farmer', '#C9734A'), 4, 74], [P(MIAt, 'stand', 'smile'), 76, 2, K, 1], [P(LEOt, 'stand', 'smile'), 88, 2, K, 1], [RICE, 56, 6, 9]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[BOWL, 46, 34, 9], [P(MIAh, 'sit', 'laugh'), 26, 4, K], [T('Thank you, farmers!', 'Mia', '#F2C14E'), 8, 52], [P(LEOh, 'sit', 'smile'), 64, 4, K, 1], [HEART, 50, 52, 5]] }];
  })();
  /* 3424 (Misty 7 Dec 18:12): TEENS stories are comic pages: 1–3 panels (scene, phone chat, caption boxes) with grown-up figures.
     Panel crops: 3 panels → the big left panel shows x 22–78% of its scene, the two right panels x 6–94%; 2 panels → x 25–75%; 1 panel → all. */
  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think });
    const C = (sc, cap, capB) => ({ sc, cap, capB }), CH = (t, n, m, typing, cap) => ({ chat: { t, n, m, typing }, cap }), pg = (...panels) => ({ panels });
    const PHONE = '1f4f1', LAPTOP = '1f4bb', BOOK = '1f4d6', BOOKS = '1f4da', ALARM = '23f0', GUITAR = '1f3b8', TEA = '1f9cb', CASH = '1f4b5', DOG = '1f415', BOWL = '1f963', DROP = '1f4a7', MIC = '1f3a4', TROPHY = '1f3c6', CHART = '1f4ca', CAM = '1f3a5',
      DRUM = '1f941', NOTES = '1f3b5', SCHOOL = '1f3eb', BAG = '1f392', GAME = '1f3ae', NO = '1f6ab', MSG = '1f4ac', NOTE = '1f4dd', MOON = '1f319', CITY = '1f307', BED = '1f6cf', ZZ = '1f4a4', HEART = '2764', CLAP = '1f44f', STAR = '2b50', BROOM = '1f9f9', HOUSE = '1f3e0', Q = '2753', EX = '2757', CAL = '1f4c5', PEN = '270f', RULER = '1f4d0';
    const KAI = { shirt: '#3E7CB1', pants: '#2E3A4A', hair: 'short', hood: 1 }, SIS = { shirt: '#E07A9B', pants: '#4A4458', hair: 'ponytail', hairCol: '#3A2A1E' }, GPA = { shirt: '#8C6B4E', pants: '#4A4A52', hair: 'short', hairCol: '#C9C9CF', glasses: 1 };
    const ZARA = { shirt: '#D9534F', pants: '#3B4A5E', hair: 'long', hairCol: '#3A2A1E', skin: '#C68E6B' }, BRO = { shirt: '#3E9B8A', pants: '#2E3A4A', hair: 'short', skin: '#C68E6B' }, MRSK = { shirt: '#6B5B95', pants: '#4A4458', hair: 'bun', glasses: 1 };
    const ELLA = { shirt: '#5FA35A', pants: '#3B4A5E', hair: 'long', hairCol: '#9C6B3C' }, MUM = { shirt: '#E8A33B', pants: '#4A4458', hair: 'bun', hairCol: '#5A3E2B' };
    const NOAH = { shirt: '#E8A33B', pants: '#2E3A4A', hair: 'curly', skin: '#A8714D', hood: 1 }, DADF = { shirt: '#5B8FC9', pants: '#3B4A5E', hair: 'short', hairCol: '#5A3E2B' }, GIRLF = { shirt: '#F2C14E', pants: '#6B5B95', hair: 'ponytail', hairCol: '#5A3E2B' };
    const AVA = { shirt: '#8E5BA8', pants: '#2E3A4A', hair: 'long', hood: 1 }, DAN = { shirt: '#D9534F', pants: '#3B4A5E', hair: 'short', hairCol: '#5A3E2B' }, SOF = { shirt: '#E8A33B', pants: '#4A4458', hair: 'bun', hairCol: '#3A2A1E', skin: '#D9A27E' }, RYAN = { shirt: '#6E8FB3', pants: '#2E3A4A', hair: 'short', glasses: 1 }, LEE = { shirt: '#3E9B8A', pants: '#4A4458', hair: 'bun', glasses: 1 };
    const LENA = { shirt: '#5FA35A', pants: '#3B4A5E', hair: 'ponytail', hairCol: '#5A3E2B', bag: '#D9534F' }, TCH = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'short', hairCol: '#3A3A3A', glasses: 1 }, BD1 = { shirt: '#E07A9B', pants: '#3B4A5E', hair: 'curly', skin: '#A8714D' }, BD2 = { shirt: '#E8A33B', pants: '#2E3A4A', hair: 'short' };
    const CHLOE = { shirt: '#B07AA8', pants: '#4A4458', hair: 'long', hairCol: '#C98E52', hood: 1 }, MARCUS = { shirt: '#3E9B8A', pants: '#2E3A4A', hair: 'curly', skin: '#8D5B3E' };
    const MARCO = { shirt: '#D9534F', pants: '#2E3A4A', hair: 'short', hairCol: '#3A2A1E' }, TAN = { shirt: '#3E9B8A', pants: '#3B4A5E', hair: 'bun', glasses: 1 }, CUST = { shirt: '#6B5B95', pants: '#4A4458', hair: 'long', hairCol: '#2E2A33' };
    const L = 22, R = 30, H = 26;   /* figure sizes: L in the big left panel, R in a small right panel, H in a two-panel page */
    window.COE_SCENES['phone-week'] = [
      pg(C({ bg: 'indoor', p: ['livingRoom'], i: [[P(KAI, 'phone', 'smile'), 40, 2, L]] }, 'Kai checked his phone more than 100 times a day.'),
        C({ bg: 'indoor', p: [], i: [[P(SIS, 'talk', 'smile'), 62, 2, R, 1], [T('One week. No social media!', 'Sister', '#E07A9B'), 8, 70]] }),
        C({ bg: 'indoor', p: [], i: [[P(KAI, 'stand', 'laugh'), 62, 2, R, 1], [T('Deal!', 'Kai', '#3E7CB1'), 30, 70]] })),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(KAI, 'stand', 'worry'), 40, 2, H]] }, 'Day 1'),
        C({ bg: 'indoor', p: [], i: [[P(KAI, 'think', 'worry'), 56, 2, 20, 1], [T('What am I missing?', 'Kai', '#3E7CB1', 1), 26, 78]] })),
      pg(C({ bg: 'indoor', p: ['livingRoom'], i: [[P(KAI, 'hold', 'calm'), 40, 2, H], [BOOK, 56, 30, 8]] }, 'Day 3'),
        C({ bg: 'indoor', p: ['window'], i: [[P(KAI, 'hold', 'wow'), 44, 2, H], [BOOK, 60, 30, 8]] }, 'Half the book in one afternoon!')),
      pg(C({ bg: 'indoor', p: ['kitchen', 'table'], i: [[P(GPA, 'talk', 'laugh'), 30, 2, 20], [P(KAI, 'stand', 'laugh'), 54, 2, 20, 1]] }, 'Grandpa’s funny stories at dinner'),
        C({ bg: 'dusk', p: [], i: [[CITY, 30, 20, 40], [P(KAI, 'stand', 'wow'), 52, 2, 18, 1]] }, 'The city at sunset')),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[{ draw: 'bedSleep' }, 14, 6, 70], [ZZ, 58, 54, 8], [MOON, 60, 76, 8]] }, 'He slept better…'),
        C({ bg: 'morning', p: ['park'], i: [[P(KAI, 'stand', 'smile'), 42, 2, H]] }, '…and felt calmer.')),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(KAI, 'sit', 'calm'), 34, 2, L], [BOOKS, 60, 30, 9]] }, 'Now he studies with his phone in another room.'),
        C({ bg: 'indoor', p: ['livingRoom'], i: [[PHONE, 46, 26, 9]] }),
        C({ bg: 'indoor', p: [], i: [[P(KAI, 'talk', 'smile'), 66, 2, R, 1], [T('It’s about choosing when.', 'Kai', '#3E7CB1'), 8, 70]] }))];
    window.COE_SCENES['speak-up'] = [
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(MRSK, 'talk', 'smile'), 30, 2, L], [P(ZARA, 'stand', 'worry'), 56, 2, L, 1]] }, 'A three-minute talk in English…'),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'stand', 'sad'), 34, 2, R]] }, 'Zara’s heart sank.', 1)),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(ZARA, 'sit', 'calm'), 36, 2, H], [NOTE, 60, 30, 7]] }, 'She wrote about Grandma’s village.'),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'stand', 'worry'), 56, 2, 20, 1], [T('My… favourite place…', 'Zara', '#D9534F'), 26, 78]] })),
      pg(C({ bg: 'indoor', p: ['livingRoom'], i: [[P(BRO, 'talk', 'smile'), 30, 2, L], [P(ZARA, 'stand', 'calm'), 54, 2, L, 1]] }),
        C({ bg: 'indoor', p: [], i: [[P(BRO, 'talk', 'smile'), 66, 2, R, 1], [T('Record yourself!', 'Brother', '#3E9B8A'), 10, 70]] }),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'phone', 'calm'), 44, 2, R]] }, 'Five times.', 1)),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(ZARA, 'talk', 'smile'), 40, 2, H]] }, 'Look up. Breathe slowly. Smile.'),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'phone', 'laugh'), 34, 2, H], [STAR, 66, 70, 6]] }, 'A little more confident each time.')),
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(ZARA, 'talk', 'worry'), 40, 2, L]] }, 'The big day'),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'think', 'worry'), 62, 2, R, 1], [T('…', 'Zara', '#D9534F', 1), 30, 70]] }, 'She forgot a word…', 1),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'talk', 'calm'), 44, 2, R]] }, '…took a breath and kept going.', 1)),
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(ZARA, 'stand', 'laugh'), 34, 2, L], [CLAP, 60, 40, 8], [CLAP, 64, 60, 6]] }),
        C({ bg: 'indoor', p: [], i: [[P(MRSK, 'talk', 'smile'), 66, 2, R, 1], [T('Great talk!', 'Ms Kim', '#6B5B95'), 16, 70]] }),
        C({ bg: 'indoor', p: [], i: [[P(ZARA, 'stand', 'laugh'), 34, 2, R], [HEART, 72, 66, 6]] }, 'What matters is that you kept going.', 1))];
    window.COE_SCENES['stranger-online'] = [
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(ELLA, 'sit', 'smile'), 34, 2, L], [GAME, 58, 30, 8]] }, 'Ella loved her online game.'),
        CH('StarKid99', 0, [['StarKid99', 'You are really good!'], ['StarKid99', 'Can we be friends?']], ''),
        C({ bg: 'indoor', p: [], i: [[P(ELLA, 'phone', 'smile'), 44, 2, R]] })),
      pg(CH('StarKid99', 0, [['StarKid99', 'great game tonight!'], ['me', 'thanks 🙂'], ['StarKid99', 'I’m 14 too. I live in your city.']], 'StarKid99', 'Every evening…'),
        C({ bg: 'indoor', p: ['bedroom'], i: [[P(ELLA, 'phone', 'smile'), 42, 2, H]] })),
      pg(CH('StarKid99', 0, [['StarKid99', 'What’s your school? Send a photo.'], ['StarKid99', 'Let’s meet at the mall on Saturday.'], ['StarKid99', 'Don’t tell your parents. It’s our secret.']], '', 'Two weeks later'),
        C({ bg: 'indoor', p: [], i: [[P(ELLA, 'phone', 'worry'), 34, 2, H]] })),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(ELLA, 'think', 'worry'), 42, 2, H]] }, 'A real friend wouldn’t ask for secrets.'),
        C({ bg: 'indoor', p: ['kitchen'], i: [[P(ELLA, 'phone', 'worry'), 30, 2, 20], [P(MUM, 'stand', 'calm'), 52, 2, 20, 1]] }, 'She showed her mum.')),
      pg(C({ bg: 'indoor', p: ['livingRoom'], i: [[P(MUM, 'talk', 'smile'), 32, 2, L], [P(ELLA, 'stand', 'calm'), 54, 2, L, 1]] }, 'Thank you for telling me.'),
        CH('StarKid99', 0, [['StarKid99', 'Don’t tell your parents.']], '', 'Blocked and reported'),
        C({ bg: 'indoor', p: [], i: [[NO, 42, 30, 16]] })),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(ELLA, 'sit', 'smile'), 34, 2, L], [GAME, 58, 30, 8]] }, 'The account was fake.'),
        C({ bg: 'indoor', p: [], i: [[P(ELLA, 'talk', 'smile'), 56, 2, 20, 1], [T('Tell an adult!', 'Ella', '#5FA35A'), 26, 78]] }))];
    window.COE_SCENES['shelter-dog'] = [
      pg(C({ bg: 'day', p: ['park'], i: [[P(NOAH, 'stand', 'sad'), 40, 2, L]] }, 'Ten hours of volunteer work?'),
        C({ bg: 'day', p: [], i: [[P(NOAH, 'walk', 'calm'), 44, 2, R]] }, 'He wanted to play football.', 1),
        C({ bg: 'day', p: [], i: [[HOUSE, 40, 10, 30]] }, 'The closest place: an animal shelter.', 1)),
      pg(C({ bg: 'indoor', p: [], i: [[P(NOAH, 'hold', 'tired'), 40, 2, H], [BROOM, 60, 6, 10]] }, 'Cleaning cages…'),
        C({ bg: 'indoor', p: [], i: [[BOWL, 44, 10, 12], [DROP, 50, 40, 5]] }, '…and filling water bowls.')),
      pg(C({ bg: 'indoor', p: ['fence'], i: [[DOG, 46, 8, 14]] }, 'Biscuit hid in the corner.'),
        C({ bg: 'indoor', p: [], i: [[P(NOAH, 'stand', 'worry'), 42, 2, H]] }, 'Nobody had adopted her for months.')),
      pg(C({ bg: 'indoor', p: [], i: [[P(NOAH, 'sit', 'calm'), 30, 2, L], [DOG, 56, 6, 12, 1]] }, 'Every Saturday, Noah sat and talked to her.'),
        C({ bg: 'indoor', p: [], i: [[DOG, 40, 6, 16, 1], [HEART, 58, 50, 6]] }, 'Slowly, she began to trust him.', 1),
        C({ bg: 'indoor', p: [], i: [[P(NOAH, 'stand', 'laugh'), 44, 2, R]] })),
      pg(C({ bg: 'indoor', p: [], i: [[P(DADF, 'stand', 'smile'), 26, 2, L], [P(GIRLF, 'hold', 'laugh'), 48, 2, 18], [DOG, 62, 6, 10, 1]] }, 'A family visited the shelter.'),
        C({ bg: 'day', p: ['park'], i: [[P(GIRLF, 'walk', 'laugh'), 30, 2, R], [DOG, 56, 4, 14, 1]] }, 'Biscuit had a home!', 1),
        C({ bg: 'indoor', p: [], i: [[P(NOAH, 'stand', 'smile'), 44, 2, R]] })),
      pg(C({ bg: 'indoor', p: [], i: [[P(NOAH, 'sit', 'smile'), 30, 2, H], [DOG, 54, 6, 12, 1]] }, 'He still goes every Saturday.'),
        C({ bg: 'indoor', p: [], i: [[P(NOAH, 'talk', 'smile'), 56, 2, 20, 1], [T('They helped me too.', 'Noah', '#E8A33B'), 26, 78]] }))];
    window.COE_SCENES['group-project'] = [
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(LEE, 'talk', 'smile'), 30, 2, L], [P(AVA, 'stand', 'smile'), 54, 2, L, 1]] }, 'A science project on recycling'),
        C({ bg: 'indoor', p: [], i: [[P(DAN, 'stand', 'laugh'), 20, 2, 20], [P(SOF, 'stand', 'laugh'), 44, 2, 20], [P(RYAN, 'stand', 'calm'), 68, 2, 20, 1]] }, 'Daniel, Sofia and quiet Ryan', 1),
        C({ bg: 'indoor', p: [], i: [[P(AVA, 'stand', 'laugh'), 44, 2, R]] })),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(AVA, 'sit', 'tired'), 32, 2, L], [LAPTOP, 58, 30, 10]] }, 'Late at night, Ava was still working…'),
        CH('Science project', 4, [['Daniel', 'Sorry, I’m really busy this week!'], ['Sofia', 'Ava, can you do the research?'], ['me', 'Again?']], 'Ryan'),
        C({ bg: 'indoor', p: [], i: [[P(AVA, 'think', 'tired'), 62, 2, R, 1], [T('Why am I doing everything?', 'Ava', '#8E5BA8', 1), 6, 70]] })),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(AVA, 'stand', 'angry'), 40, 2, H], [CAL, 60, 50, 8]] }, 'One week before the deadline'),
        C({ bg: 'indoor', p: [], i: [[P(AVA, 'think', 'calm'), 56, 2, 20, 1], [T('Talk to them first.', 'Ava', '#8E5BA8', 1), 26, 78]] })),
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(AVA, 'talk', 'calm'), 30, 2, L], [P(DAN, 'stand', 'worry'), 52, 2, L, 1]] }),
        C({ bg: 'indoor', p: [], i: [[P(AVA, 'talk', 'calm'), 66, 2, R, 1], [T('Let’s divide the work fairly.', 'Ava', '#8E5BA8'), 6, 70]] }),
        C({ bg: 'indoor', p: [], i: [[NOTE, 40, 20, 20], [PEN, 60, 30, 8]] }, 'A list: one part and one date each.', 1)),
      pg(C({ bg: 'indoor', p: [], i: [[P(RYAN, 'sit', 'smile'), 32, 2, L], [LAPTOP, 56, 30, 10]] }, 'Ryan designed brilliant slides.'),
        C({ bg: 'indoor', p: [], i: [[P(DAN, 'talk', 'smile'), 30, 2, R], [MIC, 52, 30, 6]] }, 'Daniel interviewed the cleaners.', 1),
        C({ bg: 'indoor', p: [], i: [[P(SOF, 'hold', 'smile'), 40, 2, R], [CAM, 58, 34, 8]] }, 'Sofia made a video.', 1)),
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[TROPHY, 44, 40, 10], [P(AVA, 'stand', 'laugh'), 26, 2, 18], [P(DAN, 'stand', 'laugh'), 58, 2, 18, 1]] }, 'The highest mark in the class!'),
        C({ bg: 'indoor', p: [], i: [[P(DAN, 'talk', 'smile'), 66, 2, R, 1], [T('Let’s plan from the start.', 'Daniel', '#D9534F'), 6, 70]] }),
        C({ bg: 'indoor', p: [], i: [[P(AVA, 'stand', 'smile'), 44, 2, R]] }, 'Speaking up changed everything.', 1))];
    window.COE_SCENES['new-school'] = [
      pg(C({ bg: 'morning', p: [], i: [[SCHOOL, 46, 26, 30], [P(LENA, 'stand', 'worry'), 28, 2, L]] }, 'First morning at a new school'),
        C({ bg: 'morning', p: [], i: [[P(LENA, 'hold', 'worry'), 44, 2, R], [BAG, 60, 30, 6]] }, 'She held her bag tightly.', 1),
        C({ bg: 'morning', p: [], i: [[P(BD2, 'walk', 'calm'), 20, 2, 18], [P(BD1, 'walk', 'smile'), 60, 2, 18, 1]] }, 'Everyone knew where to go.', 1)),
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(TCH, 'talk', 'smile'), 30, 2, L], [P(LENA, 'stand', 'worry'), 54, 2, L, 1]] }, 'This is Lena.'),
        C({ bg: 'indoor', p: [], i: [[P(LENA, 'stand', 'sad'), 44, 2, H]] }, 'Twenty faces turned to look at her.')),
      pg(C({ bg: 'indoor', p: ['kitchen', 'table'], i: [[P(LENA, 'phone', 'sad'), 42, 2, H]] }, 'At lunch, she sat alone.'),
        CH('Old friends', 5, [['Mia', 'Miss you, Lena!'], ['Jo', 'How’s the new school?'], ['me', 'It’s OK… I guess.']], '')),
      pg(C({ bg: 'indoor', p: [], i: [[NOTES, 40, 50, 10], [DRUM, 44, 10, 18]] }, 'A poster: the school band needs a drummer.'),
        C({ bg: 'indoor', p: [], i: [[P(LENA, 'think', 'wow'), 56, 2, 20, 1], [T('I can do this.', 'Lena', '#5FA35A', 1), 26, 78]] })),
      pg(C({ bg: 'indoor', p: [], i: [[DRUM, 40, 6, 22], [P(LENA, 'sit', 'laugh'), 26, 2, L], [NOTES, 54, 54, 8]] }, 'She played a rhythm she knew well.'),
        C({ bg: 'indoor', p: [], i: [[P(BD1, 'clap', 'laugh'), 24, 2, R], [P(BD2, 'clap', 'laugh'), 56, 2, R, 1]] }, 'Everyone cheered.', 1),
        C({ bg: 'indoor', p: [], i: [[P(LENA, 'stand', 'laugh'), 44, 2, R]] })),
      pg(C({ bg: 'dusk', p: [], i: [[DRUM, 40, 6, 16], [P(LENA, 'wave', 'laugh'), 26, 2, L], [STAR, 50, 66, 6]] }, 'A month later: the spring concert'),
        C({ bg: 'indoor', p: [], i: [[P(LENA, 'talk', 'smile'), 66, 2, R, 1], [T('The first step was the hardest.', 'Lena', '#5FA35A'), 6, 70]] }),
        C({ bg: 'morning', p: [], i: [[P(BD1, 'stand', 'smile'), 20, 2, 18], [P(LENA, 'stand', 'laugh'), 42, 2, 18], [P(BD2, 'stand', 'smile'), 64, 2, 18, 1]] }, 'New friends', 1))];
    window.COE_SCENES['exam-night'] = [
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(CHLOE, 'sit', 'worry'), 32, 2, L], [BOOKS, 58, 30, 10], [ALARM, 64, 62, 6]] }, 'Midnight. The maths exam is tomorrow.'),
        C({ bg: 'indoor', p: [], i: [[NOTE, 26, 30, 14], [NOTE, 50, 44, 12], [RULER, 64, 22, 10]] }, 'Notes she had never read', 1),
        C({ bg: 'indoor', p: [], i: [[P(CHLOE, 'stand', 'worry'), 44, 2, R]] })),
      pg(C({ bg: 'indoor', p: [], i: [[P(CHLOE, 'think', 'tired'), 36, 2, H], [Q, 66, 70, 6]] }, 'The numbers kept swimming…'),
        C({ bg: 'indoor', p: [], i: [[P(CHLOE, 'stand', 'sad'), 56, 2, 20, 1], [T('I can’t remember it!', 'Chloe', '#B07AA8', 1), 26, 78]] })),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[P(CHLOE, 'phone', 'wow'), 40, 2, H]] }, 'Bzzz…'),
        CH('Marcus', 0, [['Marcus', 'Still awake? Me too.'], ['Marcus', 'Revise together for 20 minutes, then sleep?'], ['me', 'Yes please!']], '')),
      pg(C({ bg: 'indoor', p: [], i: [[P(CHLOE, 'phone', 'calm'), 40, 2, L], [NOTE, 58, 30, 8]] }, 'Three topics. Test each other.'),
        CH('Marcus', 0, [['Marcus', 'Next time: a schedule two weeks before'], ['Marcus', 'with short breaks!'], ['me', 'Deal.']], ''),
        C({ bg: 'indoor', p: [], i: [[CAL, 40, 20, 20]] }, 'A plan', 1)),
      pg(C({ bg: 'indoor', p: ['bedroom'], i: [[BED, 26, 6, 46], [ZZ, 58, 46, 8], [MOON, 64, 70, 8]] }, '1 a.m.: sleep'),
        C({ bg: 'morning', p: ['kitchen', 'table'], i: [[P(CHLOE, 'sit', 'calm'), 34, 2, R], [BOWL, 56, 34, 8]] }, 'Breakfast', 1),
        C({ bg: 'indoor', p: ['classroom'], i: [[P(CHLOE, 'stand', 'calm'), 44, 2, R]] }, 'Three slow breaths', 1)),
      pg(C({ bg: 'indoor', p: ['classroom'], i: [[P(CHLOE, 'sit', 'smile'), 32, 2, L], [NOTE, 56, 30, 8], [PEN, 62, 40, 6]] }, 'Not easy… but she felt confident.'),
        C({ bg: 'indoor', p: [], i: [[P(CHLOE, 'stand', 'laugh'), 26, 2, 20], [P(MARCUS, 'stand', 'laugh'), 52, 2, 20, 1], [CAL, 74, 40, 8]] }, 'That weekend: a study plan', 1),
        C({ bg: 'indoor', p: [], i: [[P(MARCUS, 'talk', 'smile'), 66, 2, R, 1], [T('Little and often!', 'Marcus', '#3E9B8A'), 16, 70]] }))];
    window.COE_SCENES['first-job'] = [
      pg(C({ bg: 'indoor', p: [], i: [[GUITAR, 52, 20, 16], [P(MARCO, 'think', 'wow'), 28, 2, L]] }, 'Marco wanted a new guitar.'),
        C({ bg: 'indoor', p: [], i: [[TEA, 30, 20, 14], [TEA, 50, 20, 14], [TEA, 70, 20, 14]] }, 'A weekend job in a bubble tea shop', 1),
        C({ bg: 'indoor', p: [], i: [[P(MARCO, 'stand', 'laugh'), 44, 2, R], [CASH, 62, 40, 8]] })),
      pg(C({ bg: 'indoor', p: [], i: [[P(CUST, 'stand', 'calm'), 26, 2, 18], [P(DADF, 'stand', 'calm'), 44, 2, 18], [P(SOF, 'phone', 'calm'), 62, 2, 18, 1]] }, 'The first Saturday: a long line'),
        C({ bg: 'indoor', p: [], i: [[P(MARCO, 'hold', 'worry'), 34, 2, H], [TEA, 56, 30, 8], [Q, 66, 70, 6]] }, 'So many drinks and sizes!')),
      pg(C({ bg: 'indoor', p: [], i: [[P(MARCO, 'hold', 'calm'), 26, 2, L], [TEA, 46, 30, 8], [P(CUST, 'stand', 'calm'), 56, 2, L, 1]] }, 'No sugar, please.'),
        C({ bg: 'indoor', p: [], i: [[P(CUST, 'talk', 'angry'), 66, 2, R, 1], [T('This is far too sweet!', 'Customer', '#6B5B95'), 8, 70]] }),
        C({ bg: 'indoor', p: [], i: [[P(MARCO, 'stand', 'worry'), 44, 2, R]] }, 'Marco’s face went hot.', 1)),
      pg(C({ bg: 'indoor', p: [], i: [[P(TAN, 'talk', 'smile'), 30, 2, L], [P(MARCO, 'stand', 'worry'), 54, 2, L, 1]] }, 'Mrs Tan, the manager'),
        C({ bg: 'indoor', p: [], i: [[NOTE, 40, 20, 20]] }, 'Listen. Apologise. Make it again.', 1),
        C({ bg: 'indoor', p: [], i: [[P(MARCO, 'stand', 'calm'), 44, 2, R]] })),
      pg(C({ bg: 'indoor', p: [], i: [[P(MARCO, 'talk', 'calm'), 56, 2, 20, 1], [T('I’m really sorry!', 'Marco', '#D9534F'), 26, 78]] }),
        C({ bg: 'indoor', p: [], i: [[P(CUST, 'hold', 'smile'), 40, 2, H], [TEA, 58, 30, 8]] }, 'She even said thank you.')),
      pg(C({ bg: 'indoor', p: [], i: [[P(MARCO, 'hold', 'laugh'), 32, 2, L], [GUITAR, 52, 14, 16]] }, 'Three months later'),
        C({ bg: 'indoor', p: [], i: [[P(MARCO, 'talk', 'smile'), 64, 2, 26, 1], [T('I can fix a mistake now.', 'Marco', '#D9534F'), 8, 74]] }),
        C({ bg: 'indoor', p: [], i: [[CASH, 34, 30, 12], [HEART, 56, 40, 8]] }, 'Saved and earned', 1))];
  })();
  /* 3426 (Misty 7 Dec 19:43): Cuppy's Reading Course · 24 stories (Early Years, Starters, Movers, Flyers) */
  (function(){ const P = (o, pose, mood) => ({ o, pose, mood }), T = (say, n, c, think) => ({ say, n, c, think }), K = 13, A = 17, KS = 11;
    const DOG = '1f415', RED = '1f534', BLUE = '1f535', YEL = '1f7e1', APPLE = '1f34e', BANANA = '1f34c', BOWL = '1f963', TREE = '1f333', BIRD = '1f426', FLOWER = '1f338', SUN = '2600', CAKE = '1f382', BALLOON = '1f388', PARTY = '1f389', HEART = '2764', STAR = '2b50', SPARK = '2728', NOTES = '1f3b5', CLAP = '1f44f', DASH = '1f4a8', Q = '2753', EX = '2757',
      BIKE = '1f6b2', LIZ = '1f98e', GRAPE = '1f347', SHOE = '1f45f', BOX = '1f4e6', BED = '1f6cf', DOOR = '1f6aa', SHELL = '1f41a', ICE = '1f366', FISH = '1f41f', WAVE = '1f30a', HOUSE = '1f3e0', EGG = '1f95a', MILK = '1f95b', SLICE = '1f370', DROP = '1f4a6', TEDDY = '1f9f8', ROBOT = '1f916', KITE = '1fa81', DOLL = '1fa86', BOOKS = '1f4da', PIANO = '1f3b9', GUITAR = '1f3b8', PAGE = '1f4c4',
      RAIN = '1f327', CHAIR = '1fa91', TICKET = '1f39f', SAND = '1f96a', DRINK = '1f964', TV = '1f4fa', TEMP = '1f321', SOUP = '1f372', COMIC = '1f4d6', SCHOOL = '1f3eb', COW = '1f404', SHEEP = '1f411', HORSE = '1f40e', HEN = '1f414', TRACTOR = '1f69c', CAT = '1f408', TENT = '1f3aa',
      JAR = '1fad9', PLANT = '1fab4', CLOCK = '23f0', MEDAL = '1f948', TREX = '1f996', DINO = '1f995', BONE = '1f9b4', NOTE = '1f4d3', PENCIL = '270f', FRAME = '1f5bc', CAMP = '26fa', FIRE = '1f525', HOTDOG = '1f32d', TORCH = '1f526', OWL = '1f989', MAIL = '1f4e7', LANTERN = '1f3ee', DUMP = '1f95f', HONGBAO = '1f9e7', CAMERA = '1f4f8', PLANE = '2708', CASE = '1f9f3', INFO = '2139', MIC = '1f3a4', SNOWF = '2744', SNOWMAN = '26c4', HOT = '2615', MOON = '1f319', ZZ = '1f4a4';
    const LILY = { shirt: '#F2C14E', dress: 1, dots: '#FFFFFF', tights: '#E07A9B', shoes: '#C0392B', hair: 'pigtails', hairCol: '#5A3E2B', bow: '#E07A9B', skin: '#F1C7A0', lashes: 1 }, LMUM = { robe: '#5FA35A', sash: '#F2F2F2', hair: 'buns', hairCol: '#5A3E2B', skin: '#F1C7A0' }, LDAD = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'short', hairCol: '#5A3E2B', skin: '#F1C7A0', glasses: 1, beard: '#5A3E2B' }, BEN = { shirt: '#3E7CB1', stripes: '#F4F4F6', pants: '#3B4A6B', cap: '#D9534F', hairCol: '#5A3E2B', skin: '#F1C7A0', shoes: '#F4F4F6' }, LGMA = { robe: '#8E5BA8', sash: '#F2C14E', hair: 'buns', hairCol: '#C9C9CF' };
    const SAM = { shirt: '#3E9B8A', stripes: '#F2C14E', pants: '#2E3A4A', hair: 'spiky', hairCol: '#2E2A33', skin: '#C68A5E', shoes: '#E8A33B' }, KIM = { shirt: '#8E5BA8', dress: 1, tights: '#F4F4F6', shoes: '#C0392B', hair: 'bob', hairCol: '#1F1B24', band: '#E57373', skin: '#F6D7B8', lashes: 1 }, SDAD = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'short', hairCol: '#2E2A33' }, SMUM = { robe: '#E07A9B', sash: '#F2F2F2', hair: 'buns', hairCol: '#2E2A33' }, SGMA = { robe: '#C0392B', sash: '#F2F2F2', hair: 'buns', hairCol: '#C9C9CF' }, SHOPW = { robe: '#3E9B8A', sash: '#F2C14E', hair: 'buns', hairCol: '#5A3E2B' };
    const CHAR = { shirt: '#D9534F', pants: '#3B4A6B', overalls: '#4F86C6', hair: 'curly', hairCol: '#C8642B', skin: '#F7D9C2', freckles: 1, shoes: '#2E7D4F' }, DAISY = { shirt: '#E07A9B', dress: 1, dots: '#FFF3D6', tights: '#7A4E2D', hair: 'curly', hairCol: '#1F1B24', band: '#F2C14E', skin: '#8D5A3B', lashes: 1, shoes: '#F2C14E' }, CMUM = { robe: '#E8A33B', sash: '#F2F2F2', hair: 'buns', hairCol: '#B07A45' }, CDAD = { shirt: '#5B8FC9', pants: '#2E3A4A', hair: 'short', hairCol: '#7A5A3A', beard: 1 }, CGPA = { shirt: '#8C6B4E', pants: '#4A4A52', hair: 'bald', beard: 1 }, PAUL = { shirt: '#C0392B', pants: '#3B4A6B', hair: 'short', hairCol: '#7A5A3A', beard: 1 }, SWIMT = { robe: '#3E9B8A', sash: '#F2F2F2', hair: 'buns', hairCol: '#2E2A33' }, DOC = { shirt: '#F4F4F6', pants: '#3E4A5A', hair: 'short', hairCol: '#3A3A3A', glasses: 1 }, CLOWN = { shirt: '#F2C14E', pants: '#5B8FC9', hair: 'short', hairCol: '#D9534F' };
    const DSWIM = Object.assign({}, DAISY, { dress: 0, dots: 0, tights: 0, pants: '#8D5A3B', shoes: '#8D5A3B' });   /* 3437: at the pool Daisy wears a swimsuit, not her dress */
    const EMMA = { shirt: '#3E9B8A', pants: '#4F6FA3', hair: 'ponytail', hairCol: '#7A4E2D', bow: '#F2C14E', skin: '#F3CBA5', glasses: 1, lashes: 1, shoes: '#E07A9B' }, OLI = { shirt: '#F2C14E', stripes: '#E8A33B', pants: '#2E3A4A', hair: 'short', hairCol: '#1F1B24', skin: '#6B4226', shoes: '#D9534F' }, MAX = { shirt: '#F2C14E', pants: '#4B5B7A', hair: 'short', hairCol: '#2E2A33' }, ODAD = { shirt: '#7FA65A', pants: '#4A3B2E', hair: 'short', hairCol: '#2E2A33', beard: 1 }, OMUM = { robe: '#E07A9B', sash: '#F2F2F2', hair: 'buns', hairCol: '#2E2A33' }, GUIDE = { robe: '#6E8FB3', sash: '#F2C14E', hair: 'buns', hairCol: '#B07A45', glasses: 1 }, INFOW = { robe: '#D9534F', sash: '#F2F2F2', hair: 'buns', hairCol: '#3A2A1E' }, MRSB = { robe: '#8E5BA8', sash: '#F2F2F2', hair: 'buns', hairCol: '#D6D6DC', glasses: 1 }, TCH = { shirt: '#6E8FB3', pants: '#4A3B2E', hair: 'short', hairCol: '#3A3A3A' };
    const S = window.COE_SCENES;
    /* Early Years · Lily and Pip (few things on each page, big and clear) */
    S['rc-ey1'] = [
      { bg: 'day', p: ['park'], i: [[P(LILY, 'wave', 'laugh'), 36, 2, K + 5], [T('Hello!', 'Lily', '#E07A9B'), 60, 58], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['park'], i: [[DOG, 34, 6, 30], [T('Woof!', 'Pip', '#7A4E2D'), 74, 66], [P(LILY, 'wave', 'laugh'), 8, 2, K + 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LMUM, 'wave', 'laugh'), 36, 2, A + 6], [T('Hello!', 'Mum', '#5B8FC9'), 60, 44], [DOG, 74, 6, 10, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LDAD, 'wave', 'laugh'), 36, 2, A + 6], [T('Hello!', 'Dad', '#7FA65A'), 60, 44], [DOG, 74, 6, 10, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LGMA, 'wave', 'laugh'), 36, 2, A + 6], [T('Hello!', 'Grandma', '#8E5BA8'), 60, 44], [HEART, 24, 40, 7]] },
      { bg: 'day', p: ['park'], i: [[P(BEN, 'wave', 'laugh'), 40, 2, K + 5], [T('Hello!', 'Ben', '#E8A33B'), 64, 58], [DOG, 14, 6, 12]] }];
    /* Starters · Sam and Kim */
    S['rc-s1'] = [
      { bg: 'day', p: ['park'], i: [[P(SAM, 'point', 'laugh'), 10, 2, K], [BIKE, 30, 6, 22], [P(KIM, 'stand', 'wow'), 66, 2, K, 1]] },
      { bg: 'day', p: ['park'], i: [[P(KIM, 'talk', 'smile'), 10, 2, K], [T('Can I ride it?', 'Kim', '#C99A1E'), 2, 50], [BIKE, 36, 6, 18], [P(SAM, 'talk', 'laugh'), 64, 2, K, 1], [T('Yes, you can!', 'Sam', '#3E9B8A'), 58, 50, 0, 1]] },
      { bg: 'day', p: ['park'], i: [[BIKE, 30, 6, 22], [P(KIM, 'sit', 'laugh'), 33, 12, K], [TREE, 70, 14, 20]] },
      { bg: 'day', p: ['park'], i: [[TREE, 56, 14, 26], [BIKE, 40, 6, 18]] },
      { bg: 'day', p: ['park'], i: [[P(KIM, 'stand', 'sad'), 16, 2, K], [P(SAM, 'talk', 'smile'), 46, 2, K, 1], [T('Don’t worry!', 'Sam', '#3E9B8A'), 54, 52, 0, 1], [BIKE, 70, 6, 14]] },
      { bg: 'day', p: ['park'], i: [[BIKE, 14, 6, 18], [P(KIM, 'sit', 'laugh'), 17, 12, K], [P(SAM, 'wave', 'laugh'), 56, 2, K, 1], [STAR, 44, 50, 6], [SUN, 86, 80, 8]] }];
    S['rc-s2'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[P(KIM, 'hold', 'laugh'), 20, 2, K], [LIZ, 36, 22, 10], [BOX, 64, 6, 14]] },
      { bg: 'indoor', p: ['bedroom'], i: [[LIZ, 30, 10, 36]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(KIM, 'hold', 'smile'), 16, 2, K], [GRAPE, 30, 24, 7], [LIZ, 50, 6, 14, 1]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BOX, 40, 6, 20], [Q, 46, 34, 8], [P(KIM, 'stand', 'worry'), 14, 2, K]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 40, 6, 30], [DOOR, 4, 6, 16], [P(KIM, 'point', 'worry'), 24, 2, K], [Q, 76, 40, 6]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[SHOE, 40, 6, 14], [LIZ, 44, 14, 8], [P(SAM, 'point', 'laugh'), 16, 2, K], [T('Hello, Zip!', 'Sam', '#3E9B8A'), 4, 50], [P(KIM, 'wave', 'laugh'), 66, 2, K, 1]] }];
    S['rc-s3'] = [
      { bg: 'day', p: ['beach'], i: [[P(SDAD, 'stand', 'smile'), 8, 2, A], [P(SAM, 'wave', 'laugh'), 28, 2, K], [P(KIM, 'wave', 'laugh'), 44, 2, K], [WAVE, 70, 6, 14], [SUN, 86, 80, 8]] },
      { bg: 'water', p: ['river'], i: [[P(KIM, 'run', 'laugh'), 30, 4, K], [DROP, 50, 30, 6], [WAVE, 66, 6, 14], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['beach'], i: [[P(SAM, 'point', 'laugh'), 16, 2, K], [HOUSE, 40, 6, 22, 0, 'filter:sepia(1) saturate(1.4) brightness(.95)'], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['beach'], i: [[P(SDAD, 'hold', 'smile'), 20, 2, A], [SHELL, 36, 30, 8, 0, 'filter:sepia(1) hue-rotate(290deg) saturate(3.2) brightness(1.08)']] },
      { bg: 'water', p: ['river'], i: [[FISH, 24, 10, 11], [FISH, 46, 14, 11], [FISH, 68, 10, 11, 1], [SUN, 86, 80, 8]] },
      { bg: 'day', p: ['beach'], i: [[P(SDAD, 'hold', 'laugh'), 8, 2, A], [P(SAM, 'hold', 'laugh'), 32, 2, K], [ICE, 44, 24, 7], [P(KIM, 'hold', 'laugh'), 56, 2, K, 1], [ICE, 54, 24, 7], [SUN, 86, 80, 8]] }];
    S['rc-s4'] = [
      { bg: 'indoor', p: ['kitchen'], i: [[P(SGMA, 'wave', 'smile'), 8, 2, A], [P(SAM, 'stand', 'smile'), 36, 2, K], [P(KIM, 'stand', 'smile'), 54, 2, K]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[P(SGMA, 'talk', 'laugh'), 8, 2, A], [T('Let’s make a cake!', 'Grandma', '#C0392B'), 2, 56], [SLICE, 50, 30, 10], [P(KIM, 'wave', 'laugh'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[P(KIM, 'hold', 'smile'), 16, 2, K], [EGG, 38, 30, 6], [EGG, 46, 30, 6], [EGG, 54, 30, 6], [EGG, 62, 30, 6]] },
      { bg: 'indoor', p: ['kitchen'], i: [[P(SAM, 'stand', 'wow'), 16, 2, K], [MILK, 40, 6, 10], [DROP, 52, 6, 8, 0, 'filter:grayscale(1) brightness(1.55)'], [DROP, 60, 6, 6, 0, 'filter:grayscale(1) brightness(1.55)']] },
      { bg: 'indoor', p: ['kitchen'], i: [[P(SGMA, 'talk', 'smile'), 10, 2, A], [T('Don’t worry.', 'Grandma', '#C0392B'), 2, 56], [P(SAM, 'stand', 'smile'), 46, 2, K], [DROP, 64, 6, 6, 0, 'filter:grayscale(1) brightness(1.55)']] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[P(SGMA, 'stand', 'laugh'), 4, 2, A], [P(SAM, 'stand', 'laugh'), 26, 2, K], [SLICE, 48, 30, 12], [SPARK, 58, 50, 6], [P(KIM, 'stand', 'laugh'), 70, 2, K, 1]] }];
    S['rc-s5'] = [
      { bg: 'indoor', p: [], i: [[P(SMUM, 'stand', 'smile'), 10, 2, A], [P(KIM, 'hold', 'smile'), 34, 2, K], [TEDDY, 44, 22, 8], [BOOKS, 72, 6, 12]] },
      { bg: 'indoor', p: [], i: [[ROBOT, 20, 6, 14], [DOLL, 42, 6, 12], [KITE, 64, 30, 14]] },
      { bg: 'indoor', p: [], i: [[P(KIM, 'stand', 'sad'), 30, 2, K], [Q, 46, 44, 8], [ROBOT, 70, 6, 10]] },
      { bg: 'indoor', p: [], i: [[BOOKS, 50, 6, 18], [P(SMUM, 'point', 'worry'), 8, 2, A], [P(KIM, 'stand', 'worry'), 30, 2, K]] },
      { bg: 'indoor', p: [], i: [[P(SHOPW, 'hold', 'smile'), 60, 2, A, 1], [TEDDY, 58, 24, 8], [T('Is this your teddy?', 'Shop woman', '#3E9B8A'), 50, 56, 0, 1], [P(KIM, 'stand', 'wow'), 20, 2, K]] },
      { bg: 'indoor', p: [], i: [[P(KIM, 'hug', 'laugh'), 26, 2, K], [TEDDY, 32, 22, 8], [T('Thank you!', 'Kim', '#C99A1E'), 10, 54], [HEART, 48, 40, 6], [P(SHOPW, 'stand', 'smile'), 64, 2, A, 1]] }];
    S['rc-s6'] = [
      { bg: 'indoor', p: ['classroom'], i: [[STAR, 20, 60, 7], [STAR, 70, 64, 7], [P(SAM, 'wave', 'laugh'), 30, 2, K], [P(KIM, 'wave', 'laugh'), 50, 2, K]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(SAM, 'stand', 'laugh'), 16, 2, K], [P(TCH, 'stand', 'smile'), 40, 2, A], [NOTES, 30, 56, 8], [NOTES, 64, 50, 7]] },
      { bg: 'indoor', p: ['classroom'], i: [[PIANO, 40, 6, 22], [P(KIM, 'sit', 'smile'), 20, 4, K], [NOTES, 62, 50, 7]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(SAM, 'hold', 'worry'), 20, 2, K], [GUITAR, 30, 10, 12], [PAGE, 58, 30, 10], [Q, 66, 46, 6]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(KIM, 'point', 'smile'), 14, 2, K], [PAGE, 40, 30, 10], [P(SAM, 'hold', 'smile'), 60, 2, K, 1], [GUITAR, 58, 10, 10]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(SMUM, 'wave', 'laugh'), 6, 2, A], [P(SDAD, 'wave', 'laugh'), 24, 2, A], [CLAP, 44, 46, 7], [P(SAM, 'wave', 'laugh'), 56, 2, K], [P(KIM, 'wave', 'laugh'), 72, 2, K]] }];
    /* Movers · Charlie and Daisy */
    S['rc-m1'] = [
      { bg: 'indoor', p: ['livingRoom'], i: [[RAIN, 74, 66, 9], [P(CHAR, 'stand', 'sad'), 20, 2, K], [P(DAISY, 'stand', 'sad'), 40, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(DAISY, 'point', 'laugh'), 10, 2, K], [T('Let’s make a cinema!', 'Daisy', '#8E5BA8'), 2, 50], [P(CHAR, 'stand', 'wow'), 60, 2, K, 1], [RAIN, 76, 66, 8]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[CHAIR, 30, 6, 14], [CHAIR, 54, 6, 14], [{ draw: 'blanket' }, 24, 16, 26], [{ draw: 'blanket' }, 48, 16, 26, 0, 'filter:hue-rotate(160deg)'], [P(CHAR, 'hold', 'smile'), 8, 2, K], [P(DAISY, 'hold', 'smile'), 74, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom', 'table'], i: [[P(CHAR, 'sit', 'smile'), 20, 4, K], [TICKET, 44, 30, 8], [TICKET, 54, 30, 8], [TICKET, 64, 30, 8], [PENCIL, 76, 30, 6]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(CMUM, 'hold', 'smile'), 30, 2, A], [SAND, 44, 30, 8], [DRINK, 56, 30, 7], [P(DAISY, 'wave', 'laugh'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[TV, 42, 40, 20], [P(CMUM, 'sit', 'laugh'), 4, 4, A], [P(CDAD, 'sit', 'laugh'), 18, 4, A], [P(CGPA, 'sit', 'laugh'), 66, 4, A, 1], [P(CHAR, 'sit', 'laugh'), 32, 4, K], [P(DAISY, 'sit', 'laugh'), 52, 4, K, 1]] }];
    S['rc-m2'] = [
      { bg: 'water', p: ['pondDeep'], i: [[P(DSWIM, 'stand', 'worry'), 16, 2, K], [DROP, 34, 46, 5], [WAVE, 60, 6, 14]] },
      { bg: 'water', p: ['pondDeep'], i: [[P(Object.assign({}, CDAD, { shirt: CDAD.skin || '#F3CBA5', pants: '#3E7CB1', shoes: CDAD.skin || '#F3CBA5' }), 'stand', 'smile'), 8, 2, A], [P(DSWIM, 'stand', 'worry'), 30, 2, K], [WAVE, 62, 6, 14]] },
      { bg: 'water', p: ['pondDeep'], i: [[P(SWIMT, 'hug', 'smile'), 40, 2, A], [P(DSWIM, 'stand', 'worry'), 24, 2, K], [HEART, 36, 44, 5]] },
      { bg: 'water', p: ['pondDeep'], i: [[P(DSWIM, 'stand', 'smile'), 30, -14, K], [DROP, 34, 20, 5], [DROP, 40, 26, 4], [STAR, 52, 50, 6], [P(SWIMT, 'stand', 'smile'), 62, 2, A, 1]] },
      { bg: 'water', p: ['pondDeep'], i: [[P(DSWIM, 'run', 'laugh'), 30, 6, K], [DROP, 22, 10, 5], [DROP, 18, 18, 4]] },
      { bg: 'water', p: ['pondDeep'], i: [[P(DSWIM, 'wave', 'laugh'), 40, 2, K], [T('I can swim!', 'Daisy', '#8E5BA8'), 50, 54], [P(Object.assign({}, CDAD, { shirt: CDAD.skin || '#F3CBA5', pants: '#3E7CB1', shoes: CDAD.skin || '#F3CBA5' }), 'wave', 'laugh'), 8, 2, A], [CLAP, 30, 46, 5]] }];
    S['rc-m3'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 30, 6, 40], [P(CHAR, 'sit', 'sad'), 40, 14, K], [P(CMUM, 'stand', 'worry'), 72, 2, A, 1]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(CHAR, 'stand', 'sad'), 30, 2, K], [TEMP, 50, 40, 8], [DROP, 40, 50, 5]] },
      { bg: 'indoor', p: [], i: [[P(CMUM, 'stand', 'worry'), 6, 2, A], [P(CHAR, 'stand', 'sad'), 26, 2, K], [P(DOC, 'stand', 'smile'), 62, 2, A, 1]] },
      { bg: 'indoor', p: [], i: [[P(DOC, 'talk', 'smile'), 62, 2, A, 1], [T('Drink lots of water and sleep.', 'Doctor', '#3E4A5A'), 52, 56, 0, 1], [DRINK, 46, 20, 7], [P(CHAR, 'stand', 'sad'), 20, 2, K]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 20, 6, 40], [P(CHAR, 'sit', 'smile'), 30, 14, K], [P(DAISY, 'hold', 'smile'), 66, 2, K, 1], [SOUP, 62, 22, 8], [COMIC, 56, 36, 6]] },
      { bg: 'day', p: [], i: [[SCHOOL, 56, 6, 26], [P(CHAR, 'wave', 'laugh'), 22, 2, K], [SUN, 86, 82, 8], [STAR, 40, 50, 5]] }];
    S['rc-m4'] = [
      { bg: 'day', p: ['fence'], i: [[P(PAUL, 'wave', 'laugh'), 60, 2, A, 1], [P(CHAR, 'wave', 'laugh'), 14, 2, K], [P(DAISY, 'wave', 'laugh'), 32, 2, K], [SUN, 86, 82, 8]] },
      { bg: 'day', p: ['fence'], i: [[COW, 10, 6, 18], [SHEEP, 36, 6, 14], [HORSE, 58, 6, 20], [P(PAUL, 'point', 'smile'), 82, 2, A, 1]] },
      { bg: 'morning', p: ['fence'], i: [[HEN, 30, 6, 10], [HEN, 46, 6, 10, 1], [P(DAISY, 'throw', 'smile'), 8, 2, K], [P(CHAR, 'stand', 'smile'), 66, 2, K, 1]] },
      { bg: 'day', p: ['rows'], i: [[TRACTOR, 30, 6, 32], [P(CHAR, 'sit', 'laugh'), 40, 22, KS], [P(PAUL, 'wave', 'laugh'), 66, 2, A, 1]] },
      { bg: 'day', p: ['tallPlants'], i: [[CAT, 46, 6, 12, 0, 'filter:grayscale(1) brightness(1.9)'], [P(DAISY, 'point', 'wow'), 20, 2, K], [HEART, 56, 30, 5]] },
      { bg: 'dusk', p: ['fence'], i: [[P(DAISY, 'talk', 'smile'), 30, 2, K], [T('Can we come back next year?', 'Daisy', '#8E5BA8'), 4, 52], [P(PAUL, 'stand', 'laugh'), 62, 2, A, 1], [CAT, 46, 6, 8, 0, 'filter:grayscale(1) brightness(1.9)']] }];
    S['rc-m5'] = [
      { bg: 'day', p: ['park'], i: [[TREE, 44, 6, 44], [CAT, 54, 50, 8, 0, 'filter:grayscale(1) brightness(1.9)'], [P(DAISY, 'point', 'wow'), 14, 2, K]] },
      { bg: 'day', p: ['park'], i: [[TREE, 44, 6, 44], [CAT, 54, 50, 8, 0, 'filter:grayscale(1) brightness(1.9)'], [T('Meow!', 'Snowy', '#8E5BA8'), 70, 66], [P(DAISY, 'stand', 'sad'), 14, 2, K]] },
      { bg: 'day', p: ['park'], i: [[TREE, 54, 6, 40], [P(CHAR, 'point', 'worry'), 10, 2, K], [P(DAISY, 'stand', 'worry'), 30, 2, K]] },
      { bg: 'day', p: ['park'], i: [[TREE, 54, 6, 40], [BOX, 30, 6, 16], [P(CDAD, 'stand', 'smile'), 30, 16, A], [CAT, 62, 50, 7, 0, 'filter:grayscale(1) brightness(1.9)']] },
      { bg: 'day', p: ['park'], i: [[TREE, 54, 6, 40], [BOX, 30, 6, 16], [P(CDAD, 'hold', 'smile'), 30, 16, A], [CAT, 40, 40, 6, 0, 'filter:grayscale(1) brightness(1.9)'], [STAR, 22, 66, 5]] },
      { bg: 'indoor', p: ['kitchen'], i: [[CAT, 44, 6, 12, 0, 'filter:grayscale(1) brightness(1.9)'], [MILK, 58, 6, 8], [P(DAISY, 'talk', 'smile'), 16, 2, K], [T('Please don’t climb trees again!', 'Daisy', '#8E5BA8'), 4, 50], [HEART, 56, 32, 5]] }];
    S['rc-m6'] = [
      { bg: 'day', p: [], i: [[TENT, 40, 6, 34], [P(CMUM, 'stand', 'smile'), 4, 2, A], [P(CHAR, 'point', 'wow'), 20, 2, K], [P(DAISY, 'stand', 'wow'), 78, 2, K, 1]] },
      { bg: 'indoor', p: [], i: [[P(CLOWN, 'wave', 'laugh'), 40, 8, A], [RED, 47, 32, 3], [BIKE, 34, 2, 24], [STAR, 66, 60, 6], [STAR, 20, 66, 5]] },
      { bg: 'indoor', p: [], i: [[P(CLOWN, 'stand', 'wow'), 36, 2, A], [RED, 43, 26, 3], [RED, 20, 6, 6], [BLUE, 30, 6, 6], [YEL, 62, 6, 6], [CLAP, 76, 46, 6]] },
      { bg: 'indoor', p: [], i: [[P(CLOWN, 'point', 'smile'), 56, 2, A, 1], [RED, 61, 26, 3], [P(DAISY, 'stand', 'worry'), 20, 2, K], [Q, 36, 44, 6]] },
      { bg: 'indoor', p: [], i: [[P(DAISY, 'wave', 'smile'), 16, 2, K], [YEL, 40, 34, 5], [BLUE, 50, 40, 5], [P(CLOWN, 'stand', 'laugh'), 62, 2, A, 1], [RED, 65, 26, 3]] },
      { bg: 'indoor', p: [], i: [[P(DAISY, 'wave', 'laugh'), 30, 2, K], [RED, 34, 26, 3], [T('The best Sunday!', 'Daisy', '#8E5BA8'), 4, 52], [P(CLOWN, 'wave', 'laugh'), 62, 2, A, 1], [RED, 65, 26, 3]] }];
    /* Flyers · Emma and Oliver */
    S['rc-f1'] = [
      { bg: 'indoor', p: ['classroom'], i: [[P(EMMA, 'wave', 'wow'), 20, 2, K], [P(OLI, 'point', 'laugh'), 40, 2, K], [SCHOOL, 66, 26, 16]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(OLI, 'talk', 'laugh'), 10, 2, K], [T('Let’s invent a machine!', 'Oliver', '#3E9B8A'), 2, 52], [PLANT, 46, 30, 10], [P(EMMA, 'stand', 'smile'), 66, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[JAR, 30, 30, 9], [CLOCK, 44, 30, 8], [PAGE, 56, 30, 8], [PLANT, 68, 30, 9]] },
      { bg: 'indoor', p: ['classroom'], i: [[JAR, 40, 30, 9], [DROP, 50, 20, 6], [DROP, 30, 16, 5], [DROP, 60, 10, 5], [P(EMMA, 'stand', 'wow'), 8, 2, K], [P(OLI, 'stand', 'wow'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(EMMA, 'hold', 'smile'), 16, 2, K], [JAR, 40, 30, 9], [PLANT, 54, 30, 9], [P(OLI, 'point', 'smile'), 70, 2, K, 1], ['1f4a1', 30, 56, 6]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(EMMA, 'hold', 'laugh'), 20, 2, K], [MEDAL, 30, 24, 7], [T('Next time, first prize!', 'Emma', '#5B8FC9'), 4, 54], [P(OLI, 'wave', 'laugh'), 60, 2, K, 1], [CLAP, 50, 46, 5]] }];
    S['rc-f2'] = [
      { bg: 'indoor', p: [], i: [[P(TCH, 'stand', 'smile'), 6, 2, A], [P(EMMA, 'stand', 'smile'), 28, 2, K], [P(OLI, 'stand', 'smile'), 44, 2, K], [DINO, 64, 6, 26]] },
      { bg: 'indoor', p: [], i: [[P(GUIDE, 'point', 'smile'), 8, 2, A], [TREX, 40, 6, 40, 0, 'filter:grayscale(1) brightness(1.75) contrast(.85)'], [BONE, 30, 50, 6]] },
      { bg: 'indoor', p: [], i: [[P(GUIDE, 'talk', 'smile'), 8, 2, A], [T('Millions and millions of years!', 'Guide', '#6E8FB3'), 2, 58], [DINO, 50, 6, 36]] },
      { bg: 'indoor', p: [], i: [[TREX, 40, 6, 40], [P(OLI, 'point', 'wow'), 14, 2, K], [Q, 82, 52, 6]] },
      { bg: 'indoor', p: [], i: [[P(EMMA, 'sit', 'smile'), 24, 4, K], [NOTE, 44, 26, 9], [PENCIL, 54, 30, 5], [DINO, 66, 6, 22], [P(OLI, 'stand', 'wow'), 4, 2, K]] },
      { bg: 'indoor', p: ['classroom'], i: [[FRAME, 40, 40, 16], [DINO, 44, 44, 8], [P(OLI, 'talk', 'laugh'), 10, 2, K], [T('It’s better than a photo!', 'Oliver', '#3E9B8A'), 2, 52], [P(EMMA, 'stand', 'laugh'), 70, 2, K, 1]] }];
    S['rc-f3'] = [
      { bg: 'day', p: ['trees'], i: [[CAMP, 46, 6, 24], [P(ODAD, 'stand', 'smile'), 6, 2, A], [P(EMMA, 'wave', 'laugh'), 26, 2, K], [P(OLI, 'wave', 'laugh'), 76, 2, K, 1]] },
      { bg: 'day', p: ['riverR'], i: [[CAMP, 2, 6, 22], [P(ODAD, 'tug', 'smile'), 17, 2, A, 1], [SUN, 86, 82, 8]] },
      { bg: 'dusk', p: ['trees'], i: [[FIRE, 44, 6, 12], [HOTDOG, 46, 22, 7], [P(EMMA, 'sit', 'smile'), 20, 4, K], [P(OLI, 'sit', 'laugh'), 66, 4, K, 1]] },
      { bg: 'night', p: ['trees'], i: [[FIRE, 44, 6, 10], [P(EMMA, 'sit', 'worry'), 20, 4, K], [T('What was that?', 'Emma', '#5B8FC9', 1), 6, 50], [Q, 76, 60, 7], [MOON, 86, 82, 7]] },
      { bg: 'night', p: ['trees'], i: [[TREE, 60, 10, 30], [OWL, 66, 44, 10], [P(OLI, 'point', 'wow'), 16, 2, K], [TORCH, 34, 30, 6], [MOON, 86, 82, 7]] },
      { bg: 'night', p: ['trees'], i: [[OWL, 70, 50, 8], [P(ODAD, 'talk', 'laugh'), 8, 2, A], [P(EMMA, 'stand', 'laugh'), 30, 2, K], [P(OLI, 'stand', 'laugh'), 46, 2, K], [FIRE, 62, 6, 8], [MOON, 86, 82, 7]] }];
    S['rc-f4'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[P(EMMA, 'sit', 'smile'), 20, 4, K], ['1f4bb', 42, 24, 14], [MAIL, 62, 46, 7], [HEART, 70, 56, 5]] },
      { bg: 'indoor', p: ['bedroom'], i: [['1f4bb', 30, 24, 16], [MAIL, 50, 50, 8], [MAIL, 62, 58, 6]] },
      { bg: 'night', p: [], i: [[LANTERN, 20, 50, 10], [LANTERN, 70, 54, 10], [HOUSE, 40, 6, 24]] },
      { bg: 'indoor', p: ['table'], i: [[DUMP, 36, 30, 10], [DUMP, 48, 30, 10], [HONGBAO, 64, 30, 9], [LANTERN, 80, 56, 8]] },
      { bg: 'winter', p: ['snow'], i: [[CAMERA, 30, 40, 10], [HOUSE, 54, 6, 22], [SNOWF, 70, 60, 5], [SNOWF, 20, 66, 5]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(EMMA, 'talk', 'laugh'), 16, 2, K], [T('One day, I will visit you!', 'Emma', '#5B8FC9'), 2, 52], [PLANE, 60, 56, 12], [DUMP, 62, 30, 8]] }];
    S['rc-f5'] = [
      { bg: 'indoor', p: ['airport'], i: [[P(ODAD, 'stand', 'smile'), 6, 2, A], [P(OLI, 'stand', 'smile'), 26, 2, K], [P(MAX, 'stand', 'laugh'), 42, 2, KS], [CASE, 56, 6, 10], [PLANE, 70, 60, 12]] },
      { bg: 'indoor', p: ['airport'], i: [[CASE, 14, 6, 10], [CASE, 30, 6, 10], [CASE, 46, 6, 10], [CASE, 62, 6, 10], [P(OLI, 'stand', 'wow'), 76, 2, K, 1]] },
      { bg: 'indoor', p: ['airport'], i: [[P(ODAD, 'hold', 'calm'), 10, 2, A], [P(MAX, 'run', 'smile'), 60, 2, KS, 1]] },
      { bg: 'indoor', p: ['airport'], i: [[P(OLI, 'point', 'worry'), 20, 2, K], [INFO, 56, 40, 10], [Q, 40, 50, 6]] },
      { bg: 'indoor', p: ['airport'], i: [[P(INFOW, 'talk', 'smile'), 40, 2, A], [MIC, 52, 30, 6], [T('Max is here.', 'Information desk', '#D9534F'), 52, 56], [INFO, 20, 50, 8]] },
      { bg: 'indoor', p: ['airport'], i: [[P(INFOW, 'stand', 'smile'), 70, 2, A, 1], [P(MAX, 'hold', 'laugh'), 50, 2, KS], [ICE, 55, 24, 7], [P(OLI, 'talk', 'smile'), 20, 2, K], [T('Next time, hold my hand!', 'Oliver', '#3E9B8A'), 4, 52]] }];
    S['rc-f6'] = [
      { bg: 'indoor', p: ['windowDay'], i: [[P(EMMA, 'point', 'wow'), 40, 2, K], [SNOWF, 80, 66, 4], [SNOWF, 88, 58, 4]] },
      { bg: 'winter', p: ['snow'], i: [[SCHOOL, 40, 6, 26], [SNOWF, 20, 60, 6], [SNOWF, 76, 66, 5]] },
      { bg: 'winter', p: ['snow'], i: [[SNOWMAN, 40, 6, 22], ['1f9e3', 46, 15, 9], [P(EMMA, 'wave', 'laugh'), 16, 2, K], [P(OLI, 'point', 'laugh'), 70, 2, K, 1]] },   /* 3603: the scarf the words mention */
      { bg: 'winter', p: ['snow'], i: [[HOUSE, 60, 6, 26], [P(MRSB, 'tug', 'worry'), 40, 2, A, 1], [P(EMMA, 'stand', 'worry'), 6, 2, K], [P(OLI, 'stand', 'worry'), 20, 2, K]] },
      { bg: 'winter', p: ['snow'], i: [[P(OLI, 'tug', 'smile'), 20, 2, K], [P(EMMA, 'tug', 'smile'), 40, 2, K], [T('Let’s help her!', 'Oliver', '#3E9B8A'), 4, 52], [HOUSE, 66, 6, 22], [CLOCK, 80, 60, 6]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(MRSB, 'hold', 'smile'), 64, 2, A, 1], [HOT, 60, 26, 7], [P(EMMA, 'hold', 'laugh'), 20, 2, K], [HOT, 32, 24, 6], [P(OLI, 'hold', 'laugh'), 40, 2, K], [HEART, 52, 50, 5]] }];
    /* 3427 stories 7–12 */
    const BATH = '1f6c1', DUCK = '1f986', FROG = '1f438', CAR = '1f697', GIRAFFE = '1f992', ELEPHANT = '1f418', MONKEY = '1f412', CROC = '1f40a', FOOTBALL = '26bd', PRESENT = '1f381', DICE = '1f3b2', ROWBOAT = '26f5', ROD = '1f3a3', COAT = '1f9e5', CARROT = '1f955', TROPHY = '1f3c6', BUS = '1f68c', BUSSTOP = '1f68f', MAP = '1f5fa', CASTLE = '1f3f0', SEED = '1f331', POTATO = '1f954', LADDER = '1fa9c', BASKET = '1f9fa', BREAD = '1f35e', BIN = '1f5d1', DRESS = '1f457',
      SATURN = '1fa90', ROCKET = '1f680', HELMET = '26d1', MOONF = '1f315', EARTH = '1f30d', VIOLIN = '1f3bb', NEWS = '1f4f0', LAPTOP = '1f4bb', PHOTO = '1f4f7', PRINTER = '1f5a8', SKATE = '1f6f9', HOSP = '1f3e5', BANDAGE = '1fa79', CAMEL = '1f42a', CACTUS = '1f334', SHADES = '1f576', CARD = '1f48c', FLOWERS = '1f490', MEMO = '1f4dd', IDEA = '1f4a1', BOTTLE = '1f37e', SAD = '1f4a7';
    const MRG = { shirt: '#7A6A5A', pants: '#3B3B45', hair: 'bald', beard: 1 }, LUCY = { shirt: '#E8A33B', pants: '#4B5B7A', hair: 'braids', hairCol: '#C98E52' }, TOM = { shirt: '#6E8FB3', pants: '#3B4A6B', hair: 'short', hairCol: '#5A3E2B' }, FARMER = { shirt: '#5FA35A', pants: '#4A6FA5', hair: 'short', hairCol: '#7A5A3A', beard: '#7A5A3A' },
      DRIVER = { shirt: '#2F5D8A', pants: '#2E3A4A', hair: 'short', hairCol: '#3A3A3A' }, MUSIC = { robe: '#8E5BA8', sash: '#F2C14E', hair: 'buns', hairCol: '#3A2A1E' }, MRBROWN = { shirt: '#8C6B4E', pants: '#4A4A52', hair: 'grey', glasses: 1 }, NURSE = { robe: '#7FB6D9', sash: '#F2F2F2', hair: 'buns', hairCol: '#2E2A33' }, DOCF = { robe: '#F4F4F6', sash: '#7FB6D9', hair: 'buns', hairCol: '#5A3E2B', glasses: 1 }, MRST = { robe: '#3E9B8A', sash: '#F2C14E', hair: 'buns', hairCol: '#B07A45', glasses: 1 }, KIDA = { shirt: '#F2C14E', pants: '#4B5B7A', hair: 'short', hairCol: '#2E2A33' }, KIDB = { shirt: '#7FA65A', pants: '#3B4A6B', hair: 'braids', hairCol: '#5A3E2B' }, EMUM = { robe: '#5B8FC9', sash: '#F2F2F2', hair: 'buns', hairCol: '#5A3E2B' }, EDAD = { shirt: '#C0392B', pants: '#3B4A6B', hair: 'short', hairCol: '#5A3E2B', glasses: 1 };
    const GREY = 'filter:grayscale(1) brightness(1.55)', RH = { draw: 'hatRed' };
    S['rc-s7'] = [
      { bg: 'indoor', p: ['livingRoom'], i: [[P(KIM, 'stand', 'smile'), 14, 2, K], [ROBOT, 34, 40, 10], [P(SAM, 'talk', 'laugh'), 60, 2, K, 1], [T('Let’s make one!', 'Sam', '#3E9B8A'), 56, 50, 0, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[BOX, 30, 6, 26], [BOX, 60, 6, 12], [BOX, 74, 6, 12]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[{ draw: 'boxRobot' }, 38, 4, 22], [P(KIM, 'point', 'laugh'), 8, 2, K]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(KIM, 'hold', 'smile'), 10, 2, K], [{ draw: 'boxRobot' }, 38, 4, 22], [P(SAM, 'hold', 'smile'), 66, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[{ draw: 'boxRobot' }, 40, 4, 22], [P(KIM, 'talk', 'wow'), 10, 2, K], [T('Can the robot walk?', 'Kim', '#C99A1E'), 2, 54], [P(SAM, 'stand', 'laugh'), 68, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[{ draw: 'boxRobot' }, 40, 4, 24], [T('Hello, I’m Bob!', 'Bob', '#4F86C6'), 68, 50], [P(KIM, 'wave', 'laugh'), 10, 2, K]] }];
    S['rc-s8'] = [
      { bg: 'day', p: ['trees', 'zoo'], i: [[P(SMUM, 'stand', 'smile'), 8, 2, A], [P(SAM, 'wave', 'laugh'), 30, 2, K], [P(KIM, 'wave', 'laugh'), 46, 2, K], [GIRAFFE, 68, 6, 22]] },
      { bg: 'day', p: ['trees', 'zoo'], i: [[GIRAFFE, 40, 6, 36], [P(KIM, 'point', 'wow'), 10, 2, K], [{ draw: 'zooFence' }, 34, 2, 66]] },
      { bg: 'day', p: ['trees', 'zoo'], i: [[ELEPHANT, 40, 6, 40], [P(SAM, 'point', 'wow'), 8, 2, K], [{ draw: 'zooFence' }, 34, 2, 66]] },
      { bg: 'day', p: ['trees', 'zoo'], i: [[TREE, 30, 6, 46], [MONKEY, 30, 40, 9], [MONKEY, 46, 50, 9], [MONKEY, 58, 34, 9], [BANANA, 76, 20, 7]] },
      { bg: 'water', p: ['pondDeep'], i: [[CROC, 24, 14, 40], [{ draw: 'zooFence' }, 0, 2, 100], [P(SAM, 'stand', 'wow'), 78, 2, K, 1]] },
      { bg: 'day', p: ['trees', 'zoo'], i: [[P(KIM, 'talk', 'laugh'), 10, 2, K], [MONKEY, 24, 44, 8], [P(SAM, 'talk', 'laugh'), 70, 2, K, 1], [ELEPHANT, 40, 6, 22]] }];
    S['rc-s9'] = [
      { bg: 'day', p: ['fence'], i: [[P(SAM, 'run', 'laugh'), 14, 2, K], [FOOTBALL, 40, 6, 8], [P(KIM, 'stand', 'laugh'), 70, 2, K, 1]] },
      { bg: 'day', p: ['fence'], i: [[P(SAM, 'run', 'laugh'), 14, 2, K], [FOOTBALL, 50, 60, 7]] },
      { bg: 'day', p: ['fence'], i: [[HOUSE, 54, 6, 30], [FOOTBALL, 46, 10, 7], [P(SAM, 'stand', 'wow'), 10, 2, K]] },
      { bg: 'day', p: [], i: [[DOOR, 54, 6, 22], [P(MRG, 'hold', 'worry'), 30, 2, A], [FOOTBALL, 42, 26, 6]] },
      { bg: 'day', p: [], i: [[P(SAM, 'stand', 'sad'), 10, 2, K], [P(KIM, 'stand', 'sad'), 26, 2, K], [T('We’re sorry, Mr Green.', 'Sam and Kim', '#3E9B8A'), 4, 54], [P(MRG, 'stand', 'calm'), 64, 2, A, 1]] },
      { bg: 'day', p: ['park'], i: [[P(MRG, 'wave', 'laugh'), 10, 2, A], [FOOTBALL, 40, 40, 7], [P(SAM, 'run', 'laugh'), 56, 2, K], [P(KIM, 'wave', 'laugh'), 76, 2, K, 1]] }];
    S['rc-s10'] = [
      { bg: 'indoor', p: ['livingRoom'], i: [[P(KIM, 'wave', 'laugh'), 30, 2, K], [BALLOON, 14, 50, 8], [BALLOON, 66, 56, 8], [PARTY, 50, 50, 8]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(SAM, 'hold', 'smile'), 10, 2, K], [PRESENT, 22, 24, 8], [P(LUCY, 'hold', 'smile'), 30, 2, K], [PRESENT, 42, 24, 8], [P(KIM, 'wave', 'laugh'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(SAM, 'hold', 'smile'), 16, 2, K], [{ draw: 'greenBag' }, 30, 22, 9, 0, 'filter:hue-rotate(-115deg) saturate(1.6)'], [P(KIM, 'talk', 'laugh'), 62, 2, K, 1], [T('Thank you!', 'Kim', '#C99A1E'), 58, 52, 0, 1]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[DICE, 44, 10, 10], [P(LUCY, 'wave', 'laugh'), 20, 2, K], [STAR, 30, 50, 7], [P(SAM, 'stand', 'smile'), 62, 2, K, 1], [P(KIM, 'stand', 'smile'), 78, 2, K, 1]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[CAKE, 44, 30, 14], [P(KIDA, 'stand', 'wow'), 2, 2, K - 2], [P(LUCY, 'stand', 'wow'), 14, 2, K - 2], [P(KIM, 'stand', 'laugh'), 26, 2, K - 2], [P(SAM, 'stand', 'wow'), 64, 2, K - 2, 1], [P(KIDB, 'stand', 'wow'), 76, 2, K - 2, 1], [P(TOM, 'stand', 'wow'), 88, 2, K - 2, 1]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[P(KIM, 'hold', 'laugh'), 20, 2, K], [SLICE, 34, 30, 8], [SLICE, 50, 30, 7], [SLICE, 62, 30, 7], [P(SAM, 'stand', 'laugh'), 76, 2, K, 1], [HEART, 46, 50, 6]] }];
    S['rc-s11'] = [
      { bg: 'water', p: ['river'], i: [[ROWBOAT, 30, 8, 36], [P(SDAD, 'sit', 'smile'), 36, 18, KS], [P(SAM, 'sit', 'smile'), 50, 18, KS - 2], [SUN, 86, 80, 8]] },
      { bg: 'water', p: ['river'], i: [[ROWBOAT, 30, 8, 36], [ROD, 56, 30, 12], [CLOCK, 74, 60, 7], [P(SDAD, 'sit', 'calm'), 33, 18, KS], [P(SAM, 'sit', 'calm'), 44, 18, KS - 2]] },
      { bg: 'water', p: ['river'], i: [[ROWBOAT, 30, 8, 36], [P(SDAD, 'sit', 'calm'), 33, 18, KS], [P(SAM, 'sit', 'sad'), 44, 18, KS - 2], [T('No fish!', 'Sam', '#3E9B8A'), 60, 62]] },
      { bg: 'water', p: ['river'], i: [[ROWBOAT, 30, 8, 36], [ROD, 56, 30, 12], [P(SDAD, 'sit', 'wow'), 33, 18, KS], [P(SAM, 'sit', 'wow'), 44, 18, KS - 2], [T('Dad! Help me!', 'Sam', '#3E9B8A'), 4, 58]] },
      { bg: 'water', p: ['river'], i: [[ROWBOAT, 26, 8, 36], [P(SDAD, 'tug', 'worry'), 30, 18, KS], [P(SAM, 'tug', 'worry'), 44, 18, KS - 2], [DROP, 70, 20, 6]] },
      { bg: 'water', p: ['river'], i: [[ROWBOAT, 26, 8, 36], [FISH, 64, 14, 18], [PHOTO, 46, 44, 8], [P(SAM, 'sit', 'laugh'), 36, 18, KS - 2], [STAR, 80, 50, 6]] }];
    S['rc-s12'] = [
      { bg: 'indoor', p: ['windowDay'], i: [[P(KIM, 'point', 'wow'), 40, 2, K], [P(SAM, 'stand', 'wow'), 24, 2, K], [SNOWF, 80, 66, 4], [SNOWF, 88, 58, 4]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(Object.assign({}, KIM, { dress: 0, shirt: '#5B8FC9', pants: '#3B4A6B', wear: ['hat', 'scarf'], hatCol: '#D9534F' }), 'stand', 'smile'), 36, 2, K + 4], [SNOWF, 76, 70, 4]] },
      { bg: 'winter', p: ['snow'], i: [[P(SAM, 'throw', 'laugh'), 14, 2, K], [{ draw: 'snowball' }, 40, 36, 5], [P(SDAD, 'stand', 'laugh'), 66, 2, A, 1], [{ draw: 'snowball' }, 70, 24, 4], [P(KIM, 'throw', 'laugh'), 46, 2, K]] },
      { bg: 'winter', p: ['snow'], i: [[SNOWMAN, 40, 6, 26], [P(SAM, 'point', 'laugh'), 10, 2, K], [P(KIM, 'stand', 'laugh'), 70, 2, K, 1]] },
      { bg: 'winter', p: ['snow'], i: [[SNOWMAN, 40, 6, 26], [CARROT, 47, 25, 6], [RH, 44, 37, 11], [P(KIM, 'hold', 'laugh'), 16, 2, K]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[P(SMUM, 'talk', 'smile'), 6, 2, A], [T('Come in! It’s cold.', 'Mum', '#E07A9B'), 2, 58], [MILK, 40, 30, 7], [SLICE, 52, 30, 8], [P(SAM, 'stand', 'laugh'), 66, 2, K, 1], [P(KIM, 'stand', 'laugh'), 82, 2, K, 1]] }];
    S['rc-m7'] = [
      { bg: 'day', p: ['finish'], i: [[P(CHAR, 'run', 'smile'), 20, 2, K], [P(TOM, 'run', 'smile'), 40, 2, K], [SUN, 86, 82, 8]] },
      { bg: 'day', p: ['finish'], i: [[P(CHAR, 'run', 'laugh'), 50, 2, K], [P(TOM, 'run', 'smile'), 20, 2, K]] },
      { bg: 'day', p: ['finish'], i: [[P(TOM, 'sit', 'sad'), 26, 4, K], [T('Ow! My leg hurts!', 'Tom', '#6E8FB3'), 4, 52], [P(CHAR, 'stand', 'worry'), 60, 2, K, 1], [SAD, 44, 40, 5]] },
      { bg: 'day', p: ['finish'], i: [[P(CHAR, 'tug', 'smile'), 30, 2, K], [P(TOM, 'stand', 'worry'), 50, 2, K, 1], [HEART, 46, 46, 5]] },
      { bg: 'day', p: ['finish'], i: [[P(CHAR, 'hug', 'smile'), 40, 2, K], [P(TOM, 'stand', 'smile'), 54, 2, K], [CLAP, 14, 46, 7], [CLAP, 80, 46, 7]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(CHAR, 'hold', 'laugh'), 30, 2, K], [STAR, 38, 30, 10], [P(KIDA, 'wave', 'laugh'), 56, 2, K, 1], [P(TOM, 'wave', 'laugh'), 72, 2, K, 1], [T('You’re the best friend!', 'Tom', '#6E8FB3'), 52, 54, 0, 1]] }];
    S['rc-m8'] = [
      { bg: 'day', p: [], i: [[BUS, 52, 6, 34], [P(CGPA, 'stand', 'smile'), 4, 2, A], [P(CHAR, 'wave', 'laugh'), 22, 2, K], [P(DAISY, 'wave', 'laugh'), 36, 2, K]] },
      { bg: 'day', p: [], i: [[BUSSTOP, 60, 6, 20], [P(CGPA, 'hold', 'smile'), 30, 2, A], [TICKET, 44, 30, 6], [TICKET, 50, 34, 6], [TICKET, 56, 30, 6]] },
      { bg: 'day', p: ['river', 'bridge', 'busWin'], i: [[CASTLE, 70, 40, 16], [CAR, 34, 40, 10], [CAR, 50, 40, 9, 1], [P(DAISY, 'point', 'wow'), 6, 0, K - 2]] },
      { bg: 'indoor', p: [], i: [[MAP, 40, 30, 16], [P(CHAR, 'hold', 'smile'), 20, 2, K], [T('The third stop!', 'Charlie', '#D9534F'), 54, 56]] },
      { bg: 'indoor', p: [], i: [[P(CGPA, 'sit', 'sleep'), 40, 4, A], [ZZ, 62, 44, 7], [P(DAISY, 'talk', 'wow'), 14, 2, K], [T('Wake up, Grandpa!', 'Daisy', '#8E5BA8'), 2, 54]] },
      { bg: 'day', p: [], i: [[BUS, 4, 6, 34], [P(DRIVER, 'wave', 'smile'), 26, 10, KS], [P(CHAR, 'wave', 'laugh'), 50, 2, K], [P(DAISY, 'wave', 'laugh'), 64, 2, K], [P(CGPA, 'stand', 'laugh'), 78, 2, A, 1]] }];
    S['rc-m9'] = [
      { bg: 'day', p: ['rows'], i: [[P(CGPA, 'point', 'smile'), 8, 2, A], [CARROT, 44, 8, 8], [POTATO, 60, 8, 8], [SUN, 86, 82, 8]] },
      { bg: 'morning', p: ['rows'], i: [[P(DAISY, 'hold', 'smile'), 20, 2, K], [SEED, 40, 6, 7], [SEED, 54, 6, 7]] },
      { bg: 'day', p: ['seedRow'], i: [[P(DAISY, 'hold', 'smile'), 20, 2, K], [DROP, 38, 26, 6], [DROP, 44, 18, 5], [SUN, 86, 82, 8], [T('Grow, little seeds!', 'Daisy', '#8E5BA8'), 50, 54]] },
      { bg: 'day', p: ['rows'], i: [['1f331', 30, 6, 8], ['1f331', 48, 6, 8], ['1f331', 66, 6, 8]] },   /* 3603: small green leaves coming up */
      { bg: 'day', p: ['rows'], i: [[P(CHAR, 'hold', 'laugh'), 14, 2, K], [CARROT, 28, 24, 8], [P(DAISY, 'hold', 'laugh'), 56, 2, K, 1], [POTATO, 54, 24, 8], [BASKET, 76, 6, 12]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[SOUP, 46, 30, 12], [P(CGPA, 'sit', 'laugh'), 10, 4, A], [P(SGMA, 'hold', 'smile'), 30, 2, A], [P(DAISY, 'sit', 'laugh'), 66, 4, K, 1]] }];
    S['rc-m10'] = [
      { bg: 'day', p: ['hill'], i: [[P(CHAR, 'hold', 'laugh'), 20, 2, K], [{ draw: 'kiteRY' }, 34, 44, 12], [P(DAISY, 'stand', 'laugh'), 50, 2, K], [WIND, 70, 60, 12]] },
      { bg: 'day', p: ['hill'], i: [[{ draw: 'kiteRY' }, 50, 62, 14], [P(CHAR, 'hold', 'laugh'), 20, 2, K], [WIND, 76, 66, 12]] },
      { bg: 'day', p: ['hill'], i: [[TREE, 60, 22, 16], [TREE, 74, 24, 18], [TREE, 88, 22, 15], [{ draw: 'kiteRY' }, 72, 66, 10], [WIND, 50, 66, 12], [P(CHAR, 'stand', 'wow'), 20, 2, K]] },   /* 3440: the kite flies over the trees, as the sentence says */
      { bg: 'day', p: ['trees'], i: [[P(CHAR, 'run', 'worry'), 20, 2, K], [P(DAISY, 'run', 'worry'), 44, 2, K], [Q, 70, 50, 7]] },
      { bg: 'day', p: ['fence'], i: [[TREE, 50, 6, 40], [{ draw: 'kiteRY' }, 60, 50, 8], [LADDER, 44, 6, 18], [P(FARMER, 'point', 'smile'), 20, 2, A]] },
      { bg: 'day', p: ['fence'], i: [[P(FARMER, 'hold', 'laugh'), 50, 2, A, 1], [{ draw: 'kiteRY' }, 48, 30, 10], [P(CHAR, 'wave', 'laugh'), 14, 2, K], [P(DAISY, 'stand', 'laugh'), 30, 2, K]] }];
    S['rc-m11'] = [
      { bg: 'day', p: ['riverR'], i: [[BASKET, 24, 6, 9], [P(CMUM, 'sit', 'smile'), 0, 4, A - 2], [P(CHAR, 'sit', 'laugh'), 12, 4, K - 2], [P(DAISY, 'sit', 'laugh'), 30, 4, K - 2, 1], [DUCK, 70, 14, 8]] },
      { bg: 'day', p: ['park'], i: [[SAND, 30, 10, 10], [APPLE, 44, 10, 8], [BANANA, 54, 10, 8], [DRINK, 66, 10, 8]] },
      { bg: 'day', p: ['riverR'], i: [[DUCK, 52, 12, 12], [DUCK, 70, 14, 10], [P(DAISY, 'hold', 'smile'), 14, 2, K], [BREAD, 26, 26, 7], [T('Can we give them our bread?', 'Daisy', '#8E5BA8'), 4, 58]] },
      { bg: 'day', p: ['riverR'], i: [[DUCK, 56, 12, 12], [P(CDAD, 'talk', 'smile'), 10, 2, A], [T('Give them these seeds.', 'Dad', '#5B8FC9'), 2, 58], [{ draw: 'seeds' }, 32, 24, 7]] },
      { bg: 'day', p: ['park'], i: [[BOTTLE, 40, 6, 7], [PAGE, 54, 6, 7], [BOTTLE, 66, 6, 6, 1], [P(CHAR, 'point', 'worry'), 14, 2, K]] },
      { bg: 'day', p: ['riverR'], i: [[P(CHAR, 'hold', 'laugh'), 4, 2, K], [BIN, 16, 20, 8], [P(DAISY, 'wave', 'laugh'), 22, 2, K, 1], [SPARK, 60, 50, 6], [DUCK, 72, 14, 9, 1]] }];
    S['rc-m12'] = [
      { bg: 'indoor', p: ['livingRoom'], i: [[P(DAISY, 'wave', 'laugh'), 40, 2, K], [NOTES, 26, 56, 8], [NOTES, 60, 60, 7]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(CMUM, 'hold', 'smile'), 20, 2, A], [DRESS, 40, 30, 12, 0, 'filter:hue-rotate(10deg)'], [P(DAISY, 'stand', 'wow'), 64, 2, K, 1]] },
      { bg: 'indoor', p: [], i: [[P(DAISY, 'stand', 'worry'), 40, 2, K], [T('I don’t know the dance!', 'Daisy', '#8E5BA8', 1), 54, 54], [Q, 30, 44, 6]] },
      { bg: 'indoor', p: [], i: [[P(CHAR, 'talk', 'smile'), 20, 2, K], [T('You can do it!', 'Charlie', '#D9534F'), 4, 52], [P(DAISY, 'stand', 'smile'), 60, 2, K, 1], [HEART, 46, 40, 5]] },
      { bg: 'indoor', p: ['stage'], i: [[P(Object.assign({}, DAISY, { shirt: '#5B8FC9' }), 'wave', 'laugh'), 42, 14, K + 3], [NOTES, 24, 60, 8], [NOTES, 66, 62, 8]] },
      { bg: 'indoor', p: [], i: [[P(CMUM, 'wave', 'laugh'), 6, 2, A], [P(CDAD, 'wave', 'laugh'), 24, 2, A], [CLAP, 44, 46, 7], [FLOWERS, 58, 22, 8], [P(Object.assign({}, DAISY, { shirt: '#5B8FC9' }), 'hold', 'laugh'), 64, 2, K, 1]] }];
    S['rc-f7'] = [
      { bg: 'space', p: [], i: [[P(EMUM, 'stand', 'smile'), 6, 2, A], [P(EMMA, 'point', 'wow'), 28, 2, K], [P(OLI, 'stand', 'wow'), 44, 2, K], [ROCKET, 70, 6, 20]] },
      { bg: 'space', p: [], i: [[SUN, 2, 44, 16], ['1f7e4', 22, 56, 4], [YEL, 29, 56, 5], [EARTH, 37, 56, 5], [RED, 45, 56, 4], ['1f7e0', 52, 50, 13], [SATURN, 67, 52, 11], [BLUE, 80, 56, 7], [BLUE, 89, 56, 6, 0, 'filter:hue-rotate(20deg) brightness(.85)']] },
      { bg: 'space', p: [], i: [[P(OLI, 'talk', 'wow'), 10, 2, K], [T('Which planet is the biggest?', 'Oliver', '#3E9B8A'), 2, 54], ['1f7e0', 62, 40, 24], [T('Jupiter!', 'Guide', '#6E8FB3'), 52, 74]] },
      { bg: 'indoor', p: [], i: [[ROCKET, 44, 6, 26], [P(EMMA, 'stand', 'wow'), 14, 2, K], [P(OLI, 'point', 'wow'), 74, 2, K, 1]] },
      { bg: 'indoor', p: [], i: [[P(Object.assign({}, EMMA, { wear: ['helmet'] }), 'stand', 'laugh'), 40, 2, K + 2], [P(OLI, 'wave', 'laugh'), 64, 2, K, 1]] },
      { bg: 'space', p: ['moonGround'], i: [[EARTH, 74, 66, 12], [P(EMMA, 'talk', 'smile'), 20, 2, K], [T('One day, I want to go there!', 'Emma', '#3E9B8A'), 4, 54], [STAR, 52, 78, 5]] }];
    S['rc-f8'] = [
      { bg: 'indoor', p: ['bedroom'], i: [[P(OLI, 'hold', 'smile'), 30, 2, K], [VIOLIN, 42, 22, 10], [NOTES, 60, 50, 6]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(OLI, 'hold', 'worry'), 20, 2, K], [VIOLIN, 32, 22, 10], [CAT, 66, 6, 12]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(OLI, 'hold', 'calm'), 24, 2, K], [VIOLIN, 36, 22, 10], [CLOCK, 66, 56, 8], [NOTES, 52, 50, 6]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(OLI, 'stand', 'sad'), 24, 2, K], [VIOLIN, 36, 22, 9], [SAD, 40, 50, 5], [P(MUSIC, 'stand', 'smile'), 62, 2, A, 1]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(MUSIC, 'talk', 'smile'), 62, 2, A, 1], [T('Just keep playing.', 'Teacher', '#8E5BA8'), 50, 58, 0, 1], [P(OLI, 'stand', 'smile'), 24, 2, K], [HEART, 46, 42, 5]] },
      { bg: 'night', p: [], i: [[P(OLI, 'hold', 'laugh'), 20, 2, K], [VIOLIN, 32, 22, 9], [P(KIDA, 'hold', 'smile'), 40, 2, K], [GUITAR, 52, 10, 10], [P(EMMA, 'wave', 'laugh'), 76, 2, K, 1], [CLAP, 70, 50, 6]] }];
    S['rc-f9'] = [
      { bg: 'indoor', p: ['classroom'], i: [[NEWS, 42, 30, 14], [P(EMMA, 'point', 'laugh'), 16, 2, K], [P(OLI, 'stand', 'smile'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(EMMA, 'talk', 'smile'), 20, 2, K], [P(MRBROWN, 'stand', 'smile'), 60, 2, A, 1], [MIC, 40, 30, 6]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(EMMA, 'sit', 'smile'), 20, 4, K], [NOTE, 44, 30, 10], [PENCIL, 56, 34, 5], [Q, 66, 50, 6]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(MRBROWN, 'talk', 'laugh'), 16, 2, A], [T('There were no computers then!', 'Mr Brown', '#8C6B4E'), 4, 58], [LAPTOP, 62, 10, 12], ['1f6ab', 66, 20, 10]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(EMMA, 'sit', 'smile'), 14, 4, K], [LAPTOP, 36, 30, 12], [P(OLI, 'hold', 'laugh'), 66, 2, K, 1], [PHOTO, 64, 24, 8]] },
      { bg: 'indoor', p: ['classroom'], i: [[PRINTER, 14, 6, 14], [NEWS, 34, 20, 10], [FRAME, 56, 44, 14], [P(MRBROWN, 'point', 'laugh'), 74, 2, A, 1]] }];
    S['rc-f10'] = [
      { bg: 'day', p: ['park'], i: [[SKATE, 36, 6, 12], [P(OLI, 'run', 'wow'), 34, 10, K]] },
      { bg: 'day', p: [], i: [[HOSP, 54, 6, 30], [P(ODAD, 'stand', 'worry'), 8, 2, A], [P(OLI, 'stand', 'sad'), 28, 2, K]] },
      { bg: 'indoor', p: [], i: [[BONE, 50, 40, 14], [P(DOCF, 'point', 'calm'), 18, 2, A], [P(OLI, 'stand', 'sad'), 74, 2, K, 1]] },
      { bg: 'indoor', p: [], i: [[P(NURSE, 'point', 'smile'), 16, 2, A], [P(Object.assign({}, OLI, { wear: ['cast'] }), 'hold', 'smile'), 50, 2, K + 2, 1], [T('Six weeks.', 'Nurse', '#3E7CB1'), 4, 58]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(Object.assign({}, OLI, { wear: ['cast'] }), 'talk', 'smile'), 16, 2, K], [P(EMMA, 'sit', 'smile'), 54, 4, K, 1], [NOTE, 38, 30, 9], [PENCIL, 46, 34, 5]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(Object.assign({}, OLI, { wear: ['cast'] }), 'hold', 'laugh'), 40, 2, K + 2], [PENCIL, 32, 26, 5], [P(KIDA, 'point', 'laugh'), 14, 2, K], [P(EMMA, 'point', 'laugh'), 66, 2, K, 1], [HELMET, 84, 50, 7]] }];
    S['rc-f11'] = [
      { bg: 'morning', p: ['dunes'], i: [[P(EDAD, 'stand', 'smile'), 6, 2, A], [P(EMUM, 'stand', 'smile'), 22, 2, A], [P(EMMA, 'wave', 'laugh'), 40, 2, K], [CACTUS, 74, 6, 10], [SUN, 86, 82, 9]] },
      { bg: 'morning', p: ['dunes'], i: [[P(Object.assign({}, EDAD, { wear: ['hat', 'sunglasses'], hatCol: '#E8C468' }), 'stand', 'smile'), 10, 2, A], [P(Object.assign({}, EMUM, { wear: ['hat', 'sunglasses'], hatCol: '#E07A9B' }), 'stand', 'smile'), 28, 2, A], [P(Object.assign({}, EMMA, { glasses: 0, wear: ['hat', 'sunglasses'], hatCol: '#F2C14E' }), 'wave', 'laugh'), 48, 2, K + 2], [SUN, 78, 70, 16]] },
      { bg: 'morning', p: ['dunes'], i: [[CAMEL, 16, 6, 32], [P(Object.assign({}, EMMA, { glasses: 0, wear: ['hat', 'sunglasses'], hatCol: '#F2C14E' }), 'wave', 'laugh'), 25, 22, K - 3], [P(Object.assign({}, EDAD, { wear: ['hat', 'sunglasses'], hatCol: '#E8C468' }), 'stand', 'smile'), 62, 16, K + 1], [CAMEL, 52, 6, 30], [SUN, 86, 82, 8]] },
      { bg: 'morning', p: ['dunes'], i: [[CAMEL, 46, 6, 30], [P(GUIDE, 'talk', 'smile'), 10, 2, A], [T('Camels can walk for days without water.', 'Guide', '#6E8FB3'), 2, 60]] },
      { bg: 'morning', p: ['dunes'], i: [[P(EMMA, 'hold', 'laugh'), 30, 2, K], [{ draw: 'waterBottle' }, 42, 30, 5], [SUN, 80, 70, 12], [DROP, 50, 44, 5]] },
      { bg: 'night', p: ['dunes'], i: [[STAR, 14, 74, 5], [STAR, 30, 82, 4], [STAR, 46, 70, 5], [STAR, 62, 80, 4], [STAR, 78, 72, 5], [MOON, 88, 84, 7], [P(EMMA, 'point', 'wow'), 30, 2, K], [P(EDAD, 'stand', 'wow'), 10, 2, A]] }];
    S['rc-f12'] = [
      { bg: 'indoor', p: ['classroom'], i: [[P(EMMA, 'stand', 'smile'), 20, 2, K], [P(OLI, 'stand', 'smile'), 36, 2, K], [SCHOOL, 64, 40, 14]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(EMMA, 'talk', 'smile'), 10, 2, K], [T('Let’s make a card!', 'Emma', '#3E9B8A'), 2, 52], [CARD, 50, 30, 10], [P(OLI, 'stand', 'laugh'), 70, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(OLI, 'sit', 'smile'), 14, 4, K], [CARD, 40, 30, 10], [PENCIL, 52, 34, 5], [P(KIDA, 'stand', 'smile'), 66, 2, K, 1], [P(KIDB, 'stand', 'smile'), 80, 2, K, 1]] },
      { bg: 'indoor', p: ['classroom', 'table'], i: [[P(EMMA, 'sit', 'smile'), 14, 4, K], [FRAME, 40, 40, 14], [SNOWMAN, 44, 44, 4], [TREX, 50, 44, 4], [PENCIL, 60, 34, 5]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(MRST, 'hold', 'smile'), 40, 2, A], [CARD, 52, 30, 8], [SAD, 46, 58, 4], [HEART, 60, 56, 5]] },
      { bg: 'indoor', p: ['classroom'], i: [[P(MRST, 'talk', 'smile'), 40, 2, A], [T('I will remember you all.', 'Mrs Taylor', '#3E9B8A'), 30, 60], [P(EMMA, 'wave', 'laugh'), 10, 2, K], [P(OLI, 'wave', 'laugh'), 24, 2, K], [P(KIDA, 'wave', 'laugh'), 64, 2, K, 1], [P(KIDB, 'wave', 'laugh'), 80, 2, K, 1]] }];
    /* 3432 (Misty 22:02): Early Years rewritten for zero-level children · one big thing per page, the picture shows exactly the word */
    { const GPAL = { shirt: '#8C6B4E', pants: '#4A4A52', hair: 'bald', beard: 1 }, CAR = '1f697', FROGE = '1f438', COWE = '1f404', SHEEPE = '1f411', DUCKE = '1f986', HORSEE = '1f40e', HENE = '1f414', CATE = '1f408', RICE = '1f35a', EGGE = '1f95a', MILKE = '1f95b', SLICEE = '1f370', BATHE = '1f6c1', CHAIRE = '1fa91', MOONE = '1f319', BRUSH = '1faa5', BOOKE = '1f4d6', EYES = '1f440', NOSE = '1f443', MOUTH = '1f444', EAR = '1f442', BALLE = '26bd', DOLLE = '1fa86', ZZE = '1f4a4', DROPE = '1f4a6';
        /* 3433: bigger main picture (x1.35, kept on the page) and the sunny burst on every Early Years course page */
    const BIG = L => L.map(sc => { const it = sc.i.map(x => { const o = x[0]; if(typeof o !== 'string' || x[3] < 14) return x; const w = Math.min(60, x[3] * 1.35), nx = Math.max(2, Math.min(98 - w, x[1] - (w - x[3]) / 2)); const y = x[2]; return [o, nx, y, w].concat(x.slice(4)); }); return Object.assign({}, sc, { p: (sc.p || []).concat(['burst']), i: it }); });
    S['rc-ey1'] = BIG(S['rc-ey1']);
    /* 3435 Starters: the main picture a little bigger (no sunny burst, that is for ages 2–6) */
    S.__bigS = L => L.map(sc => Object.assign({}, sc, { i: sc.i.map(x => { if(x[3] < 12 || typeof x[0] !== 'string') return x; const w = Math.min(54, x[3] * 1.18), nx = Math.max(2, Math.min(98 - w, x[1] - (w - x[3]) / 2)); return [x[0], nx, x[2], w].concat(x.slice(4)); }) }));
    S['rc-ey2'] = BIG([
      { bg: 'day', p: ['park'], i: [[BALLE, 38, 8, 24], [DOG, 70, 6, 14, 1]] },
      { bg: 'day', p: ['park'], i: [[CAR, 30, 6, 40]] },
      { bg: 'day', p: ['park'], i: [[KITE, 40, 46, 26], [P(LILY, 'point', 'laugh'), 12, 2, K + 3]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[ROBOT, 36, 6, 28]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[DOLLE, 38, 6, 24], [HEART, 66, 44, 7]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[DOG, 36, 44, 24], [BOX, 30, 4, 36]] }]);   /* 3439: Pip pops up out of the box (was standing on it) */
    S['rc-ey3'] = BIG([
      { bg: 'day', p: [], i: [[APPLE, 36, 16, 28], [RED, 74, 58, 9]] },
      { bg: 'day', p: ['park'], i: [[CAR, 28, 6, 42, 0, 'filter:hue-rotate(210deg)'], [BLUE, 80, 62, 9]] },
      { bg: 'day', p: [], i: [[BANANA, 34, 16, 30], [YEL, 76, 58, 9]] },
      { bg: 'water', p: ['pondDeep'], i: [[FROGE, 36, 10, 28]] },
      { bg: 'day', p: ['park'], i: [[FLOWER, 38, 8, 26], ['1fa77', 78, 60, 9]] },
      { bg: 'day', p: ['park'], i: [[DOG, 32, 6, 32], [HEART, 70, 44, 8]] }]);
    S['rc-ey4'] = BIG([
      { bg: 'day', p: ['fence'], i: [[COWE, 26, 6, 40], [T('Moo!', 'Cow', '#3B3B45'), 68, 56]] },
      { bg: 'day', p: ['fence'], i: [[SHEEPE, 30, 6, 32], [T('Baa!', 'Sheep', '#7A6A5A'), 72, 60]] },
      { bg: 'water', p: ['pondDeep'], i: [[DUCKE, 34, 10, 26], [T('Quack!', 'Duck', '#C99A1E'), 66, 48]] },
      { bg: 'day', p: ['fence'], i: [[HORSEE, 24, 6, 42], [T('Neigh!', 'Horse', '#7A4E2D'), 78, 68]] },
      { bg: 'day', p: ['fence'], i: [[HENE, 36, 6, 22], [T('Cluck!', 'Chicken', '#C0392B'), 64, 44]] },
      { bg: 'day', p: ['fence'], i: [[DOG, 32, 6, 28], [T('Woof!', 'Pip', '#7A4E2D'), 66, 48]] }]);
    S['rc-ey5'] = BIG([
      { bg: 'day', p: ['park'], i: [[BIRD, 40, 46, 20], [P(LILY, 'point', 'wow'), 10, 2, K + 3]] },
      { bg: 'day', p: ['park'], i: [[TREE, 34, 8, 44], [P(LILY, 'point', 'wow'), 8, 2, K + 3]] },
      { bg: 'day', p: ['park'], i: [[FLOWER, 42, 8, 24], [P(LILY, 'point', 'wow'), 12, 2, K + 3]] },
      { bg: 'day', p: ['park'], i: [[CATE, 44, 6, 22], [P(LILY, 'point', 'wow'), 12, 2, K + 3]] },
      { bg: 'day', p: ['park'], i: [[SUN, 46, 52, 26], [P(LILY, 'point', 'wow'), 12, 2, K + 3]] },
      { bg: 'day', p: ['park'], i: [[DOG, 46, 6, 22], [P(LILY, 'wave', 'laugh'), 14, 2, K + 3], [HEART, 40, 44, 7]] }]);
    S['rc-ey6'] = BIG([
      { bg: 'indoor', p: ['kitchen'], i: [[APPLE, 46, 16, 22], [P(LILY, 'hold', 'laugh'), 12, 2, K + 3]] },
      { bg: 'indoor', p: ['kitchen'], i: [[BANANA, 46, 16, 22], [P(LILY, 'hold', 'laugh'), 12, 2, K + 3]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[RICE, 46, 30, 18], [P(LILY, 'sit', 'laugh'), 16, 4, K + 3]] },
      { bg: 'indoor', p: ['kitchen'], i: [[EGGE, 46, 16, 20], [P(LILY, 'hold', 'laugh'), 12, 2, K + 3]] },
      { bg: 'indoor', p: ['kitchen'], i: [[MILKE, 46, 16, 18], [P(LILY, 'hold', 'laugh'), 12, 2, K + 3]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[SLICEE, 44, 30, 20], [P(LILY, 'stand', 'laugh'), 14, 2, K + 3], [HEART, 72, 54, 7]] }]);
    S['rc-ey7'] = BIG([
      { bg: 'day', p: ['park'], i: [[DOG, 36, 6, 24, 0, 'transform:rotate(-8deg)'], [WIND, 16, 18, 10]] },
      { bg: 'day', p: ['park'], i: [[DOG, 36, 36, 24, 0, 'transform:rotate(-14deg)'], [STAR, 70, 56, 7]] },
      { bg: 'water', p: ['pondDeep'], i: [[DOG, 36, -10, 24], [DROPE, 26, 20, 6], [DROPE, 64, 20, 6]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[{ draw: 'dogSit' }, 36, 6, 30]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 30, 6, 40], [{ draw: 'dogLie' }, 38, 20, 24], [ZZE, 66, 44, 8]] },
      { bg: 'day', p: ['park'], i: [[P(LILY, 'wave', 'laugh'), 24, 22, K + 4], [DOG, 52, 30, 18, 0, 'transform:rotate(-14deg)'], [STAR, 76, 60, 7]] }]);
    S['rc-ey8'] = BIG([
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LMUM, 'wave', 'smile'), 40, 2, A + 6], [P(LILY, 'point', 'laugh'), 12, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LDAD, 'wave', 'smile'), 40, 2, A + 6], [P(LILY, 'point', 'laugh'), 12, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LGMA, 'wave', 'smile'), 40, 2, A + 6], [P(LILY, 'point', 'laugh'), 12, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(GPAL, 'wave', 'smile'), 40, 2, A + 6], [P(LILY, 'point', 'laugh'), 12, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(BEN, 'wave', 'laugh'), 42, 2, K + 6], [P(LILY, 'point', 'laugh'), 12, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[DOG, 42, 6, 24], [P(LILY, 'hug', 'laugh'), 14, 2, K + 2], [HEART, 70, 46, 7]] }]);
    S['rc-ey9'] = BIG([
      { bg: 'indoor', p: ['livingRoom'], i: [[BOX, 38, 6, 26], [Q, 70, 46, 9], [P(LILY, 'stand', 'worry'), 10, 2, K + 2]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 34, 6, 42], [Q, 84, 62, 9], [P(LILY, 'stand', 'worry'), 8, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[DOOR, 40, 6, 22], [Q, 70, 46, 9], [P(LILY, 'stand', 'worry'), 12, 2, K + 2]] },
      { bg: 'indoor', p: ['bathroom'], i: [[BATHE, 34, 6, 40], [Q, 78, 46, 9], [P(LILY, 'stand', 'worry'), 8, 2, K + 2]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LILY, 'stand', 'sad'), 36, 2, K + 5], [Q, 60, 50, 10]] },
      { bg: 'day', p: ['park'], i: [[DOG, 46, 6, 22], [FLOWER, 74, 6, 9], [P(LILY, 'wave', 'laugh'), 14, 2, K + 3], [HEART, 40, 44, 7]] }]);
    S['rc-ey10'] = BIG([
      { bg: 'day', p: [], i: [[P(LILY, 'point', 'smile'), 36, 2, K + 14]] },
      { bg: 'day', p: [], i: [[EYES, 36, 22, 28]] },
      { bg: 'day', p: [], i: [[NOSE, 38, 20, 24]] },
      { bg: 'day', p: [], i: [[MOUTH, 38, 22, 24]] },
      { bg: 'day', p: [], i: [[EAR, 38, 18, 24]] },
      { bg: 'day', p: ['park'], i: [[P(LILY, 'wave', 'laugh'), 36, 2, K + 10]] }]);
    S['rc-ey11'] = BIG([
      { bg: 'indoor', p: ['livingRoom'], i: [[DOG, 38, 6, 22], [PARTY, 70, 48, 10], [BALLOON, 12, 48, 8]] },
      { bg: 'indoor', p: ['kitchen', 'table'], i: [[CAKE, 40, 30, 22]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[BALLOON, 24, 46, 14], [BALLOON, 44, 52, 14, 0, 'filter:hue-rotate(200deg)'], [BALLOON, 64, 46, 14, 0, 'filter:hue-rotate(100deg)']] },
      { bg: 'day', p: ['park'], i: [[BALLE, 46, 8, 16], [DOG, 20, 6, 20]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[P(LMUM, 'stand', 'laugh'), 6, 2, A], [P(LDAD, 'stand', 'laugh'), 22, 2, A], [P(LILY, 'stand', 'laugh'), 42, 2, K], [CAKE, 56, 6, 12], [DOG, 74, 6, 12, 1], [NOTES, 34, 60, 8]] },
      { bg: 'indoor', p: ['livingRoom'], i: [[DOG, 36, 6, 26], [T('Woof!', 'Pip', '#7A4E2D'), 66, 50], [HEART, 24, 44, 7]] }]);
    S['rc-ey12'] = BIG([
      { bg: 'night', p: [], i: [[MOONE, 40, 50, 22], [HOUSE, 12, 6, 18]] },
      { bg: 'indoor', p: ['bathroom'], i: [[P(Object.assign({}, LILY, { dress: 0, dots: 0, tights: 0, shirt: '#F1C7A0', pants: '#F1C7A0', shoes: '#F1C7A0' }), 'wave', 'laugh'), 42, 26, K + 2], [BATHE, 30, 6, 42], [DROPE, 32, 40, 6], [DROPE, 64, 40, 6]] },
      { bg: 'indoor', p: ['bathroom'], i: [[P(LILY, 'brush', 'smile'), 34, 2, K + 6]] },
      { bg: 'indoor', p: ['bedroom'], i: [[P(LMUM, 'hold', 'smile'), 26, 2, A + 4], [BOOKE, 46, 34, 12]] },
      { bg: 'indoor', p: ['bedroom'], i: [[BED, 30, 6, 44], [{ draw: 'dogLie' }, 40, 22, 26], [ZZE, 70, 46, 8]] },
      { bg: 'night', p: [], i: [[HOUSE, 36, 6, 30], [MOONE, 78, 70, 10], [ZZE, 62, 40, 8]] }]); }
    for(let n = 1; n <= 12; n++) if(S['rc-s' + n]) S['rc-s' + n] = S.__bigS(S['rc-s' + n]); delete S.__bigS;
  })();
})();
