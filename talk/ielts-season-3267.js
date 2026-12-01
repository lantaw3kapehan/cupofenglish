/* 3267 (Misty 1 Dec 14:19): IELTS Speaking Latest — current-season sets (Sep–Dec 2026), shown first in IELTS Speaking under "Latest".
   Topics follow the kinds of themes in this season; all wording is original CupOfEnglish (no copied exam material).
   Same lesson template as ielts-2542.js: Part 1 A–R–E · Part 2 P–P–F · Part 3 P–R–E–L. Refresh: January 2027 (Jan–Apr season). */
(function(){
  const q1 = (q, ph, a, r, e) => ({ q, ph, m: [a, r, e] });
  const card = (task, points, explain, ppf, ph) => ({ task, points, explain, ppf, ph });
  const q3 = (q, ph, p, r, e, l) => ({ q, ph, m: [p, r, e, l] });
  const K = window.KITS = window.KITS || {};
  K.ieltsSeason = { name: 'Sep–Dec 2026', next: 'January 2027' };
  const S = [
    { id: 's26c-help', cat: 'season', theme: 'Helping others', zh: '帮助他人',
      p1: [{ t: 'Gifts', q: [
        q1('Do you like giving gifts?', ['I really enjoy…', 'the look on their face', 'something thoughtful'], 'Yes, [[I really enjoy]] it.', 'I like choosing [[something thoughtful]] for each person.', 'Last month I gave my cousin a notebook with her name on it, and I loved [[the look on her face]].'),
        q1('What was the last gift you received?', ['The last thing I got was…', 'It came in handy', 'from a close friend'], '[[The last thing I got was]] a water bottle.', 'It was [[from a close friend]] who knows I forget to drink water.', 'I take it to class every day, so [[it has come in handy]].'),
        q1('Is it hard to choose gifts for people?', ['It depends on…', 'play it safe', 'ask around'], '[[It depends on]] the person.', 'For close friends it is easy, but for older relatives I usually [[play it safe]].', 'For my grandfather\'s birthday I had to [[ask around]] before I chose some tea.')
      ] }, { t: 'Borrowing', q: [
        q1('Do you often borrow things from friends?', ['not very often', 'only when I have to', 'pay it back'], '[[Not very often]].', 'I prefer to have my own things, so I borrow [[only when I have to]].', 'Last week I borrowed a charger from a classmate and gave it back the next morning.'),
        q1('What do you do if someone doesn\'t return something?', ['remind them politely', 'It\'s not a big deal', 'awkward'], 'I would [[remind them politely]].', 'It can feel [[awkward]], but most people simply forget.', 'If it\'s something small, like a pen, [[it\'s not a big deal]] to me.'),
        q1('Do you lend money to friends?', ['a small amount', 'I\'m careful about…', 'it can damage a friendship'], 'Only [[a small amount]].', '[[I\'m careful about]] money because [[it can damage a friendship]].', 'Once I lent a friend money for a taxi, and she paid me back that night.')
      ] }],
      p2: [
        card('Describe a time you helped someone you did not know.', ['when and where it happened', 'who the person was', 'how you helped'], 'and explain how you felt about it.',
          ['what happened that day', 'how you feel about it now', 'whether you would do it again'], ['I happened to be…', 'They looked a bit lost', 'I offered to…', 'It only took a few minutes', 'It made my day']),
        card('Describe a person who often helps others.', ['who this person is', 'how you know them', 'what they do to help'], 'and explain why you think they help others.',
          ['how you met', 'what they do now', 'what you hope to learn from them'], ['goes out of their way', 'never expects anything back', 'a good listener', 'I look up to…'])
      ],
      p3: [
        q3('Why do some people help strangers and others don\'t?', ['in a hurry', 'feel responsible', 'upbringing'], 'It often depends on the situation.', 'People who are [[in a hurry]] may not notice, and some don\'t [[feel responsible]].', 'For example, on a busy train fewer people offer their seats.', 'Our [[upbringing]] also plays a big part.'),
        q3('Should schools teach children to volunteer?', ['hands-on', 'sense of community', 'compulsory'], 'Yes, I think they should.', 'Volunteering is [[hands-on]] learning and builds a [[sense of community]].', 'My school had a clean-up day each spring, and many students loved it.', 'But it shouldn\'t feel [[compulsory]], or it loses its meaning.'),
        q3('Is it the government\'s job or the public\'s job to help people in need?', ['both have a role', 'safety net', 'local level'], 'I think [[both have a role]].', 'The government provides a [[safety net]], but neighbours notice problems first.', 'During floods, local volunteers often arrive before official help.', 'So help works best when both work together at a [[local level]].'),
        q3('Has technology made it easier to help others?', ['donate online', 'spread the word', 'face to face'], 'In many ways, yes.', 'People can [[donate online]] in seconds and [[spread the word]] quickly.', 'A fundraiser for a sick child in my city raised a lot of money in one day.', 'Still, some kinds of help have to happen [[face to face]].')
      ] },
    { id: 's26c-skill', cat: 'season', theme: 'Skills and patience', zh: '技能与耐心',
      p1: [{ t: 'Puzzles', q: [
        q1('Do you like doing puzzles?', ['I\'m into…', 'keeps my mind sharp', 'when I\'m bored'], 'Yes, [[I\'m into]] word puzzles.', 'They [[keep my mind sharp]].', 'I usually do one on my phone [[when I\'m bored]] on the bus.'),
        q1('Did you do puzzles as a child?', ['jigsaw puzzles', 'my parents encouraged me', 'piece by piece'], 'Yes, I did a lot of [[jigsaw puzzles]].', '[[My parents encouraged me]] because they thought it was good for patience.', 'I remember building a big map of the world [[piece by piece]] one winter.'),
        q1('Are puzzles good for older people?', ['stay active', 'memory', 'social'], 'I think so.', 'They help older people\'s minds [[stay active]] and support [[memory]].', 'My grandmother does crosswords with her friends, so it\'s [[social]] too.')
      ] }, { t: 'Waiting', q: [
        q1('Are you a patient person?', ['fairly patient', 'lose my patience', 'it depends'], 'I\'m [[fairly patient]].', 'But I [[lose my patience]] when I\'m hungry!', 'Yesterday I waited twenty minutes for a delivery and stayed calm.'),
        q1('What do you do while you are waiting?', ['scroll through', 'listen to podcasts', 'people-watch'], 'I usually [[listen to podcasts]].', 'It turns waiting time into learning time.', 'Sometimes I just [[people-watch]] at the station, which is quite interesting.'),
        q1('Where do people wait a lot in your city?', ['queue up', 'rush hour', 'popular restaurants'], 'People [[queue up]] a lot at [[popular restaurants]].', 'Some places don\'t take bookings.', 'At [[rush hour]], people also wait a long time for the metro.')
      ] }],
      p2: [
        card('Describe a skill that took you a long time to learn.', ['what the skill is', 'when you started learning it', 'how you learned it'], 'and explain why it took so long.',
          ['how you started', 'how good you are now', 'what you want to do with it next'], ['I struggled with…', 'trial and error', 'I nearly gave up', 'It finally clicked', 'I\'m still working on…']),
        card('Describe a time you had to wait for something important.', ['what you waited for', 'how long you waited', 'what you did while waiting'], 'and explain how you felt.',
          ['what happened', 'how you see it now', 'whether you would wait again'], ['I was on edge', 'It felt like forever', 'to pass the time', 'It was worth the wait'])
      ],
      p3: [
        q3('Why do people give up when learning new skills?', ['quick results', 'lose motivation', 'realistic goals'], 'Many people expect [[quick results]].', 'When progress is slow, they [[lose motivation]].', 'A friend of mine quit guitar after two weeks because her fingers hurt.', 'Setting [[realistic goals]] can help people keep going.'),
        q3('Are young people today less patient than before?', ['instant', 'on demand', 'generalise'], 'In some ways, yes.', 'They grow up with [[instant]] messages and videos [[on demand]].', 'My younger brother skips a video if it doesn\'t start in a second.', 'But we shouldn\'t [[generalise]]; many young people practise sports for years.'),
        q3('Which is more important for success: talent or practice?', ['natural ability', 'consistent effort', 'in the long run'], 'I believe practice matters more.', '[[Natural ability]] helps at the start, but [[consistent effort]] builds real skill.', 'Many top athletes were not the best in their school team.', 'So [[in the long run]], hard work usually wins.'),
        q3('Should children learn practical skills like cooking at school?', ['life skills', 'independent', 'packed timetable'], 'Yes, I think so.', 'These are [[life skills]] that make young people more [[independent]].', 'Students who move away for university often can\'t cook at all.', 'The challenge is fitting them into a [[packed timetable]].')
      ] },
    { id: 's26c-web', cat: 'season', theme: 'Websites and apps', zh: '网站与应用',
      p1: [{ t: 'Phone apps', q: [
        q1('Which app do you use most?', ['I spend most time on…', 'keep in touch', 'out of habit'], '[[I spend most time on]] WeChat.', 'I use it to [[keep in touch]] with friends and family.', 'I also open it [[out of habit]] as soon as I wake up.'),
        q1('Have you deleted any apps recently?', ['take up space', 'distracting', 'clear out'], 'Yes, I [[cleared out]] a few last month.', 'Some were too [[distracting]] and others just [[took up space]].', 'I deleted a game because I played it for hours before exams.'),
        q1('Do you pay for any apps?', ['free version', 'worth it', 'subscription'], 'Only one.', 'Most [[free versions]] are good enough for me.', 'I pay a small [[subscription]] for a music app because it\'s [[worth it]].')
      ] }, { t: 'Noise', q: [
        q1('Is your home quiet or noisy?', ['fairly quiet', 'traffic', 'thin walls'], 'It\'s [[fairly quiet]].', 'We live away from the main road, so there isn\'t much [[traffic]].', 'Sometimes I hear my neighbour\'s TV because of the [[thin walls]].'),
        q1('Can you study with background noise?', ['I need silence', 'soft music', 'concentrate'], 'Not really — [[I need silence]] to [[concentrate]].', 'Noise breaks my focus.', 'If it\'s noisy, I put on [[soft music]] with no words.'),
        q1('What noises do you like?', ['the sound of rain', 'relaxing', 'birds singing'], 'I love [[the sound of rain]].', 'It\'s very [[relaxing]] at night.', 'In the morning I also like hearing [[birds singing]] outside my window.')
      ] }],
      p2: [
        card('Describe a website or app you use to learn something.', ['what it is', 'how you found it', 'what you learn from it'], 'and explain why you find it useful.',
          ['how you started using it', 'how you use it now', 'how you might use it in future'], ['I came across it…', 'user-friendly', 'bite-sized lessons', 'It keeps me on track', 'I\'d recommend it to…']),
        card('Describe a time you found something useful online.', ['what you were looking for', 'how you found it', 'what it was'], 'and explain how it helped you.',
          ['what you needed', 'how it helps you now', 'whether you will look again'], ['I was searching for…', 'by chance', 'a step-by-step guide', 'It saved me a lot of time'])
      ],
      p3: [
        q3('How can people tell if information online is reliable?', ['check the source', 'compare', 'too good to be true'], 'People should [[check the source]] first.', 'Anyone can post online, so not everything is accurate.', 'My classmate believed a health tip that turned out to be an advert.', 'It helps to [[compare]] sites, and be careful with anything [[too good to be true]].'),
        q3('Will apps replace teachers in the future?', ['personal touch', 'support', 'motivate'], 'I don\'t think so.', 'Apps are useful, but they lack a [[personal touch]].', 'An app can mark grammar, but a teacher notices when a student is worried.', 'Teachers will use apps as [[support]], but they\'ll still [[motivate]] learners.'),
        q3('Do people spend too much time on their phones?', ['screen time', 'on the other hand', 'balance'], 'Generally, yes.', 'Long [[screen time]] can affect sleep and focus.', 'In restaurants you often see families all looking at phones.', '[[On the other hand]], phones help us work and learn, so the key is [[balance]].'),
        q3('Should children have their own phones?', ['age-appropriate', 'safety', 'parental controls'], 'It depends on their age.', 'A phone helps with [[safety]] when children travel alone.', 'My neighbour\'s son uses a simple phone just to call home.', 'With [[parental controls]], an [[age-appropriate]] phone can be fine.')
      ] },
    { id: 's26c-elder', cat: 'season', theme: 'Older people and the past', zh: '长辈与过去',
      p1: [{ t: 'Old photos', q: [
        q1('Do you keep old photos?', ['on my phone', 'photo album', 'bring back memories'], 'Yes, mostly [[on my phone]].', 'They [[bring back memories]].', 'My family also has a [[photo album]] from my parents\' wedding.'),
        q1('Do you like looking at old photos of yourself?', ['embarrassing', 'funny', 'see how I\'ve changed'], 'Yes, even if some are [[embarrassing]]!', 'It\'s interesting to [[see how I\'ve changed]].', 'There\'s a [[funny]] one of me with very short hair at age five.'),
        q1('Do older people in your family tell you stories?', ['when they were young', 'hard times', 'I could listen for hours'], 'Yes, my grandparents often do.', 'They talk about life [[when they were young]], including [[hard times]].', 'My grandfather\'s stories about his village are so vivid [[I could listen for hours]].')
      ] }, { t: 'Shoes', q: [
        q1('What kind of shoes do you usually wear?', ['comfortable', 'trainers', 'for walking'], 'I usually wear [[trainers]].', 'They\'re [[comfortable]] and good [[for walking]].', 'I walk about two kilometres to school each day.'),
        q1('Have you ever bought shoes that didn\'t fit?', ['too tight', 'exchange them', 'online'], 'Yes, I bought a pair [[online]].', 'They were [[too tight]].', 'Luckily I could [[exchange them]] for a bigger size.'),
        q1('Do you spend a lot of money on shoes?', ['not much', 'last a long time', 'good quality'], '[[Not much]], but I buy [[good quality]].', 'Good shoes [[last a long time]].', 'My current pair is three years old and still fine.')
      ] }],
      p2: [
        card('Describe an interesting older person you know.', ['who this person is', 'how you know them', 'what they are like'], 'and explain why you find them interesting.',
          ['what they did in the past', 'what they do now', 'what you want to ask them in future'], ['full of energy', 'has seen a lot', 'a great sense of humour', 'I admire the way…', 'young at heart']),
        card('Describe an old object your family has kept for a long time.', ['what it is', 'where it came from', 'where it is kept'], 'and explain why your family keeps it.',
          ['how your family got it', 'how it is used now', 'who will keep it in future'], ['passed down', 'sentimental value', 'It reminds us of…', 'We would never sell it'])
      ],
      p3: [
        q3('What can young people learn from older people?', ['life experience', 'patience', 'value'], 'Young people can learn a lot.', 'Older people have [[life experience]] that books can\'t give.', 'My grandmother taught me how to save money without feeling poor.', 'They also show us the [[value]] of [[patience]].'),
        q3('Do older people find it hard to use modern technology?', ['adapt', 'step by step', 'confidence'], 'Some do, but many [[adapt]].', 'New apps change quickly, which can be confusing.', 'My grandfather learned to video-call us [[step by step]].', 'With patient help, they gain [[confidence]].'),
        q3('Is it better for older people to live with their families or alone?', ['independence', 'company', 'cultural'], 'It depends on the person.', 'Living with family gives [[company]] and support, but some value their [[independence]].', 'In China it\'s common for grandparents to help raise grandchildren.', 'There are also [[cultural]] differences between countries.'),
        q3('Why do people keep old things?', ['memories', 'clutter', 'history'], 'Mostly for [[memories]].', 'Objects connect us to people and moments.', 'My mum still keeps my first school bag.', 'But too much can become [[clutter]], so people keep what tells their [[history]].')
      ] },
    { id: 's26c-place', cat: 'season', theme: 'Places with a view', zh: '风景之地',
      p1: [{ t: 'Plants', q: [
        q1('Do you have plants at home?', ['a few', 'easy to look after', 'brighten up'], 'Yes, [[a few]].', 'They [[brighten up]] the room and are [[easy to look after]].', 'I have a small cactus on my desk that I water once a week.'),
        q1('Did you grow plants as a child?', ['science project', 'beans', 'watched them grow'], 'Yes, for a [[science project]].', 'We grew [[beans]] in a cup.', 'I [[watched them grow]] every morning before school.'),
        q1('Would you like to have a garden?', ['one day', 'fresh vegetables', 'space'], 'Yes, [[one day]].', 'I\'d love to grow [[fresh vegetables]].', 'Right now our flat doesn\'t have enough [[space]].')
      ] }, { t: 'The sky', q: [
        q1('Do you often look at the sky?', ['at sunset', 'clear night', 'stars'], 'Sometimes, especially [[at sunset]].', 'The colours are beautiful.', 'On a [[clear night]] in the countryside I can see many [[stars]].'),
        q1('Do you like taking photos of the sky?', ['change every day', 'share them', 'on my phone'], 'Yes, I take a lot [[on my phone]].', 'The clouds [[change every day]].', 'I often [[share them]] with my friends in our group chat.'),
        q1('Is it easy to see stars where you live?', ['light pollution', 'hardly ever', 'in the countryside'], 'No, [[hardly ever]].', 'There is too much [[light pollution]] in the city.', 'I only see many stars when I visit my grandparents [[in the countryside]].')
      ] }],
      p2: [
        card('Describe a place with a beautiful view.', ['where it is', 'when you went there', 'what you could see'], 'and explain why the view was special.',
          ['when you visited', 'how you remember it now', 'whether you will go back'], ['It took my breath away', 'as far as the eye can see', 'at the top of…', 'I took loads of photos', 'I\'d love to go back']),
        card('Describe a park or garden you enjoyed visiting.', ['where it is', 'who you went with', 'what you did there'], 'and explain why you enjoyed it.',
          ['your visit', 'how often you go now', 'how it might change'], ['well looked after', 'a peaceful spot', 'We had a picnic', 'It was in full bloom'])
      ],
      p3: [
        q3('Why do tourists like places with good views?', ['photos', 'escape', 'unforgettable'], 'Views make a trip [[unforgettable]].', 'People want to [[escape]] busy cities and see nature.', 'Mountains near my city are packed every holiday.', 'And of course, people want great [[photos]] to share.'),
        q3('Should famous natural places limit the number of visitors?', ['protect', 'book in advance', 'fair'], 'Yes, I think so.', 'Too many visitors can damage the area, so limits [[protect]] it.', 'Some national parks now ask visitors to [[book in advance]].', 'It should be [[fair]], with prices that everyone can afford.'),
        q3('How important are green spaces in cities?', ['mental health', 'clean the air', 'community'], 'They\'re very important.', 'Parks support [[mental health]] and help [[clean the air]].', 'After a new park opened near my home, many more people went walking.', 'They also bring the [[community]] together.'),
        q3('Will people travel less in future to protect the environment?', ['carbon footprint', 'closer to home', 'unlikely'], 'Some people will.', 'More people know about their [[carbon footprint]].', 'My friends now often choose trips [[closer to home]] by train.', 'But overall, it\'s [[unlikely]] that people will stop travelling.')
      ] },
    { id: 's26c-work', cat: 'season', theme: 'Good at their job', zh: '工作出色的人',
      p1: [{ t: 'Weekends', q: [
        q1('What do you usually do at weekends?', ['catch up on', 'sleep in', 'hang out'], 'I usually [[sleep in]] on Saturday.', 'Then I [[catch up on]] homework.', 'On Sunday I [[hang out]] with friends at a café.'),
        q1('Do you prefer busy or relaxing weekends?', ['recharge', 'a mix of both', 'plans'], 'I like [[a mix of both]].', 'I need time to [[recharge]], but I also like having [[plans]].', 'Last weekend I went hiking on Saturday and rested on Sunday.'),
        q1('How were your weekends different as a child?', ['playing outside', 'extra classes', 'more free time'], 'I had [[more free time]].', 'Now I have [[extra classes]].', 'As a child I spent hours [[playing outside]] with neighbours.')
      ] }, { t: 'Sharing', q: [
        q1('Did your parents teach you to share?', ['take turns', 'siblings', 'fair'], 'Yes, especially with my [[siblings]].', 'They wanted us to be [[fair]].', 'We had to [[take turns]] on the computer.'),
        q1('What things do you share with friends?', ['snacks', 'notes', 'tips'], 'Mostly [[snacks]] and [[notes]].', 'It helps all of us.', 'Before exams we share study [[tips]] in a group chat.'),
        q1('Is there anything you don\'t like to share?', ['personal', 'my phone', 'private'], 'Yes, [[my phone]].', 'There are [[personal]] messages on it.', 'I think everyone needs some [[private]] things.')
      ] }],
      p2: [
        card('Describe a person who is very good at their job.', ['who this person is', 'what job they do', 'how you know them'], 'and explain why you think they are good at it.',
          ['how they started', 'what they do now', 'where their career might go'], ['really knows their stuff', 'goes the extra mile', 'calm under pressure', 'I\'ve learned a lot from…', 'a role model']),
        card('Describe a job you would like to try for one day.', ['what the job is', 'where you would do it', 'what you would do'], 'and explain why you would like to try it.',
          ['how you got interested', 'what you know about it now', 'whether you might do it in future'], ['I\'ve always wondered…', 'behind the scenes', 'hands-on', 'It would be eye-opening'])
      ],
      p3: [
        q3('What makes someone good at their job?', ['skills', 'attitude', 'keep learning'], 'Both [[skills]] and [[attitude]].', 'Skills get you the job, but attitude helps you grow.', 'The best nurse I met explained everything kindly, even when she was busy.', 'Good workers also [[keep learning]].'),
        q3('Is it better to stay in one job or change jobs often?', ['experience', 'loyal', 'opportunities'], 'It depends on the stage of life.', 'Changing jobs early gives varied [[experience]].', 'My cousin tried three jobs before finding one she loves.', 'Later, staying can be good if there are [[opportunities]] to grow.'),
        q3('Should people be paid according to how hard they work?', ['in theory', 'measure', 'responsibility'], '[[In theory]], yes.', 'But it\'s hard to [[measure]] effort fairly.', 'A cleaner works very hard but is often paid little.', 'Pay usually reflects skills and [[responsibility]] too.'),
        q3('How will jobs change because of AI?', ['routine tasks', 'new roles', 'adapt'], 'Many jobs will change.', 'AI can do [[routine tasks]], so some jobs will shrink.', 'Translators now use AI and then check the result.', 'There will also be [[new roles]], so workers will need to [[adapt]].')
      ] }
  ];
  if(Array.isArray(K.ielts2) && !K.ielts2.some(t => t.cat === 'season')) K.ielts2.unshift.apply(K.ielts2, S);
})();
