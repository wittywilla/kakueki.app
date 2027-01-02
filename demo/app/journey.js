// Finding your way with a made-up maps app, and how to behave once you're there. Same format as quests.js.
const G = 'good', K = 'okay', X = 'oops';
const TOWNS = [['上野[うえの]', 'Ueno', '動物園[どうぶつえん]', 'the zoo'], ['浅草[あさくさ]', 'Asakusa', 'お寺[てら]', 'the temple'], ['横浜[よこはま]', 'Yokohama', '港[みなと]', 'the harbour'], ['鎌倉[かまくら]', 'Kamakura', '海[うみ]', 'the sea'], ['吉祥寺[きちじょうじ]', 'Kichijōji', '公園[こうえん]', 'the park']];
const HOLD = [['強風[きょうふう]', 'strong winds'], ['大雪[おおゆき]', 'heavy snow'], ['車両[しゃりょう] 点検[てんけん]', 'a train inspection']];
const SIGNS = { exit: ['exit', '北口[きたぐち]', 'North exit'], exit2: ['exit', '南口[みなみぐち]', 'South exit'], lift: ['info', 'エレベーター', 'Lift'], loo: ['info', 'お手洗[てあら]い', 'Toilets'], ticket: ['info', 'きっぷ うりば', 'Tickets'], stop: ['stop', '止[と]まれ', 'Stop'], closed: ['no', '通行[つうこう] 止[ど]め', 'Road closed'], works: ['warn', '工事中[こうじちゅう]', 'Roadworks'], bus: ['street', 'バス のりば', 'Bus stop'], crossing: ['street', '歩行者[ほこうしゃ] 専用[せんよう]', 'Pedestrians only'], noenter: ['no', '立入[たちいり] 禁止[きんし]', 'Keep out'], smoke: ['no', '禁煙[きんえん]', 'No smoking'] };
const sign = (s, prompt, right, wrong) => s.signs({ prompt, signs: s.shuffle([right, ...wrong]).map(k => [...SIGNS[k], k]), answer: right });
const at = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;

const maps = {
  id: 'a-maps', title: 'ミケマップで 行[い]こう', en: 'Travel with Mike Maps', place: 'Your phone, the platform and the streets', scene: 'station', icon: '図', level: 1,
  endings: {
    ontime: ['時間ぴったり', 'Right on time', 'proud', 'You left on the 10:12 and got there on the dot. Mike has taken a screenshot.'],
    next: ['次の電車で', 'The next one will do', 'happy', 'The doors closed on your nose. Four minutes later, another train came. This is Tokyo.'],
    delay: ['遅れても大丈夫', 'Late, and nobody minds', 'happy', 'You read the notice, sent a message and changed your route. That\'s advanced travelling.'],
    detour: ['いい回り道', 'A very good detour', 'love', 'It took longer, and you found a bakery. The app didn\'t know about the bakery.'],
    signs: ['看板マスター', 'Reader of signs', 'cheer', 'Road closed, north exit, keep out: you didn\'t need the English once.'],
  },
  async play(s) {
    const to = s.vary('maps-to', TOWNS), [st, stEn, sight, sightEn] = to, plot = { time: 'next', delay: 'delay', way: 'signs' }[s.theme] || s.vary('maps-plot', ['ontime', 'next', 'delay', 'signs']); let miss = 0; s.going(st);
    const base = 600 + s.pick([0, 4, 7, 12]);
    await s.say('ミケ', `今日[きょう] は ${sight} に 行[い]きたい です 。`, `Today I want to go to ${sightEn}.`); await s.say('ミケ', '携帯[けいたい] で 調[しら]べましょう=調べる 。', "Let's look it up on my phone.");
    if (!await s.phone({ title: ['目的地[もくてきち]', 'Destination'], prompt: `Search for ${stEn}. The switch changes the app between Japanese and English.`, clock: at(base), rows: s.shuffle([to, ...s.shuffle(TOWNS.filter(x => x !== to)).slice(0, 2)]).map(x => ({ jp: `${x[0]} 駅[えき]`, en: `${x[1]} Station`, v: x[1] })), answer: stEn })) miss++;
    // Three ways to go. Each is best at one thing.
    const [t1, t2, t3] = [32, 42, 55], routes = [{ v: 'fast', dep: base + 12, take: t1, change: 2, yen: 640 }, { v: 'easy', dep: base + 9, take: t2, change: 0, yen: 560 }, { v: 'cheap', dep: base + 6, take: t3, change: 1, yen: 390 }], want = s.vary('maps-want', [['fast', 'You want the quickest way there.', '一番[いちばん] 早[はや]い 行[い]き方[かた] は どれ です か 。', 'Which is the fastest way?'], ['easy', 'You have a big suitcase, so you don\'t want to change trains.', '乗[の]り換[か]え が ない 行[い]き方[かた] は どれ です か 。', 'Which way has no changes?'], ['cheap', 'You want to spend as little as you can.', '一番[いちばん] 安[やす]い 行[い]き方[かた] は どれ です か 。', 'Which is the cheapest way?']]);
    await s.say('ミケ', want[2], want[3]);
    if (!await s.phone({ title: [`${st} まで`, `To ${stEn}`], prompt: want[1], clock: at(base), rows: s.shuffle(routes).map(r => ({ jp: `${at(r.dep)} 発[はつ] 、 ${at(r.dep + r.take)} 着[ちゃく]`, en: `Leaves ${at(r.dep)}, arrives ${at(r.dep + r.take)}`, tags: [[`${r.take}分[ふん]`, `${r.take} min`], [r.change ? `乗[の]り換[か]え ${r.change}回[かい]` : '乗[の]り換[か]え なし', r.change ? `${r.change} change${r.change > 1 ? 's' : ''}` : 'No changes'], [`${r.yen}円[えん]`, `¥${r.yen}`]], v: r.v })), answer: want[0], note: '発 is when it leaves, 着 is when it arrives, and 乗り換え is changing trains.' })) miss++;
    const route = routes.find(r => r.v === want[0]), track = s.pick([1, 2, 3, 4]); let now = route.dep - 2, dep = route.dep;
    if (plot === 'signs' || s.chance(.4)) { if (!await sign(s, 'You need a ticket for the first bit. Which sign do you follow?', 'ticket', ['loo', 'lift'])) miss++; }
    await s.act('gate');
    if (plot === 'next') {
      await s.act('missed'); await s.say('ミケ', 'あ 、 行[い]って しまいました … 。', "Oh, it's gone..."); now = dep + 1; const gaps = [4, 9, 17], list = [{ d: dep, gone: true }, ...gaps.map(g => ({ d: dep + g }))];
      if (!await s.phone({ title: [`${track}番線[ばんせん] の 時刻[じこく]`, `Platform ${track} times`], prompt: `It's ${at(now)}. When is the next train?`, clock: at(now), rows: list.map(x => ({ jp: `${at(x.d)} ${st} 行[い]き`, en: `${at(x.d)} for ${stEn}`, tags: x.gone ? [['発車[はっしゃ] しました', 'Departed']] : [[`あと ${x.d - now}分[${[2, 5, 7, 9].includes((x.d - now) % 10) ? 'ふん' : 'ぷん'}]`, `In ${x.d - now} min`]], v: x.d })), answer: dep + 4, note: 'あと tells you how much is left.' })) miss++;
      await s.blank('Ask someone, just to be sure.', '次[つぎ] の 電車[でんしゃ] は ＿＿ です か 。', ['何時[なんじ]', '何人[なんにん]', '何階[なんがい]'], '何時[なんじ]', 'What time is the next train?|何時 what time, 何人 how many people, 何階 which floor.'); dep += 4;
    } else if (plot === 'delay') {
      const [w, wEn] = s.vary('maps-why', HOLD), late = s.pick([[10, '十分[じゅっぷん]'], [15, '十五分[じゅうごふん]'], [30, '三十分[さんじゅっぷん]']]); await s.say('アナウンス', `${w} の ため 、 電車[でんしゃ] が ${late[1]} ほど 遅[おく]れて おります=:is (humble) 。`, `Because of ${wEn}, trains are running about ${late[0]} minutes late.`, { hideEn: true });
      await s.blank('How late is the train?', '電車[でんしゃ] は ＿＿ ぐらい 遅[おく]れて います=いる 。', ['十分[じゅっぷん]', '十五分[じゅうごふん]', '三十分[さんじゅっぷん]'], late[1], `The train is about ${late[0]} minutes late.|…のため gives the reason, here ${wEn}.`);
      const go = await s.phone({ title: ['運行[うんこう] 情報[じょうほう]', 'Service updates'], prompt: 'Find a line that\'s running normally.', clock: at(now), rows: s.shuffle([{ jp: 'みどり 線[せん]', en: 'Green Line', tags: [[`約[やく] ${late[0]}分[${late[0] === 15 ? 'ふん' : 'ぷん'}] 遅[おく]れ`, `About ${late[0]} min late`]], v: 'late' }, { jp: 'あお 線[せん]', en: 'Blue Line', tags: [['平常[へいじょう] 運転[うんてん]', 'Running normally']], v: 'ok' }, { jp: 'き 線[せん]', en: 'Yellow Line', tags: [['運転[うんてん] 見合[みあ]わせ', 'Not running']], v: 'off' }]), answer: 'ok', note: '平常運転 is normal service. 見合わせ means it has stopped for now.' }); if (!go) miss++;
      await s.choose('Your friend is waiting. Send a message.', [{ jp: `ごめん 、 電車[でんしゃ] が 遅[おく]れて いる 。 ${late[1]} ぐらい 待[ま]って 。`, en: `Sorry, the train is late. Give me about ${late[0]} minutes.`, v: 1, tone: G }, { jp: '電車[でんしゃ] が 遅[おく]れて いる から 、 先[さき] に 入[はい]って いて 。', en: 'The train is late, so go in without me.', v: 1, tone: G }, { jp: 'もう 着[つ]いた よ 。', en: "I'm already there.", v: 0, tone: X, note: 'You\'re still on the platform!' }]);
    } else await s.say('ミケ', `${track}番線[ばんせん]=:platform number で 待[ま]ちます=待つ 。`, `I'll wait on platform ${track}.`);
    await s.act('train'); await s.act('ride');
    if (s.chance(.5)) { await s.phone({ title: ['乗車中[じょうしゃちゅう]', 'On board'], prompt: `How many more stops to ${stEn}?`, clock: at(dep + 15), rows: s.shuffle([[1, '一[ひと]つ'], [3, '三[みっ]つ'], [5, '五[いつ]つ']]).map(([n, ja]) => ({ jp: `あと ${ja} の 駅[えき]`, en: `${n} more stop${n > 1 ? 's' : ''}`, v: n })), answer: 3, dots: 3, note: 'Count the dots that are still empty.' }); }
    await s.act('arrive'); const [d, dEn] = s.pick([['北口[きたぐち]', 'exit'], ['南口[みなみぐち]', 'exit2']]); await s.say('ミケ', `${sight} は ${d} です ね 。`, `${sightEn[0].toUpperCase() + sightEn.slice(1)} is by the ${dEn === 'exit' ? 'north' : 'south'} exit.`, { hideEn: true }); if (!await sign(s, 'Which way out?', dEn, [dEn === 'exit' ? 'exit2' : 'exit', 'lift'])) miss++;
    await s.act('street'); await s.trash('full'); const [n, nEn] = s.pick([['一[ひと]つ目[め]', 'first'], ['二[ふた]つ目[め]', 'second']]), [r, rEn] = s.pick([['右[みぎ]', 'right'], ['左[ひだり]', 'left']]);
    if (!await s.street({ prompt: `Follow the app and tap ${sightEn}.`, line: ['アナウンス', `${n} の 角[かど] を ${r} に 曲[ま]がって ください 。`, `Turn ${rEn} at the ${nEn} corner.`], answer: (nEn === 'first' ? '1' : '2') + rEn[0] })) miss++;
    if (plot === 'signs' || s.chance(.4)) {
      const [k, bad, q] = s.vary('maps-sign', [['closed', ['bus', 'crossing'], 'One of these means you have to go another way. Which?'], ['noenter', ['bus', 'loo'], 'Which sign tells you not to go in?'], ['crossing', ['closed', 'stop'], 'Which street is only for people on foot?'], ['bus', ['works', 'smoke'], 'You\'re tired. Where can you catch a bus?'], ['stop', ['bus', 'crossing'], 'Which sign tells drivers and cyclists to stop?']]); if (!await sign(s, q, k, bad)) miss++;
      if (k === 'closed') await s.choose('The road is closed. What now?', [{ jp: '別[べつ] の 道[みち] を 探[さが]します 。', en: 'Look for another way.', v: 1, tone: G }, { jp: '人[ひと] に 道[みち] を 聞[き]きます 。', en: 'Ask someone the way.', v: 1, tone: G }, { jp: '入[はい]って みます 。', en: 'Try going in.', v: 0, tone: X, note: '通行止め means nobody gets through, not even a small cat.' }]);
    }
    await s.say('ミケ', '着[つ]きました=着く ！ 地図[ちず] が 読[よ]めました=読める 。', 'We made it! I could read the map.'); return miss > 2 ? 'detour' : plot;
  },
};

// Etiquette. Every answer says why, because the reason is what makes it stick.
const MANNERS = {
  train: ['quiet', '電車[でんしゃ] で', 'On the train', [
    ['Your phone rings on the train.', ['出[で]ないで 、 後[あと] で かけます 。', "Don't answer, and call back later.", G, 'People keep calls off the train. Phones are set to silent, which is called マナーモード.'], ['小[ちい]さい 声[こえ] で 話[はな]します 。', 'Talk quietly.', K, 'Better than loudly, but most people let it ring out and send a message.'], ['大[おお]きい 声[こえ] で 話[はな]します 。', 'Talk loudly.', X, 'The whole carriage now knows about your weekend.']],
    ['The train is packed and you have a big rucksack.', ['前[まえ] に 持[も]ちます 。', 'Wear it on your front.', G, 'On your back it bumps people you can\'t see.'], ['棚[たな] に 置[お]きます 。', 'Put it on the rack.', G, 'That\'s what it\'s for. Don\'t forget it when you get off!'], ['席[せき] に 置[お]きます 。', 'Put it on a seat.', X, 'Seats are for people, especially when it\'s full.']],
    ['Doors open. Lots of people want to get off.', ['ドア の 横[よこ] で 待[ま]ちます 。', 'Wait beside the doors.', G, 'People getting off go first. The marks on the platform show where to stand.'], ['先[さき] に 乗[の]ります 。', 'Get on first.', X, 'Now nobody can move, including you.']],
    ['You\'re by the doors, and people behind you need to get off.', ['一度[いちど] 降[お]りて 、 また 乗[の]ります 。', 'Step off, then get back on.', G, 'Everyone by the doors does this, and you\'ll be let back on first.'], ['動[うご]きません 。', "Don't move.", X, 'You\'ve become a very soft wall.']],
    ['You\'re in a priority seat. Someone with a stick gets on.', ['どうぞ 、 座[すわ]って ください 。', 'Please, have a seat.', G, '優先席 is for older people, pregnant people, people with small children and anyone who finds it hard to stand. Not every reason can be seen.'], ['次[つぎ] で 降[お]ります から 、 どうぞ 。', "I'm getting off at the next stop, so please.", G, 'A kind way to make it easy to accept.'], ['寝[ね]て いる ふり を します 。', 'Pretend to be asleep.', X, 'Your ears are twitching. Everyone can tell.']],
    ['You\'re hungry, and this is a crowded commuter train.', ['降[お]りて から 食[た]べます 。', 'Eat after getting off.', G, 'On long-distance trains, a 駅弁 is part of the fun. On commuter trains, people wait.'], ['カレー を 食[た]べます 。', 'Eat curry.', X, 'Now everybody is hungry, and somebody\'s coat is yellow.']] ]],
  street: ['tidy', '町[まち] で', 'Around town', [
    ['You finish a drink, and there\'s no bin anywhere.', ['家[いえ] に 持[も]って 帰[かえ]ります 。', 'Take it home.', G, 'Public bins are rare, so people carry a small bag for rubbish.'], ['自動[じどう] 販売機[はんばいき] の 横[よこ] の 箱[はこ] に 入[い]れます 。', 'Put it in the box by a vending machine.', G, 'Those boxes are for bottles and cans only.'], ['道[みち] に 置[お]きます 。', 'Leave it on the street.', X, 'Someone else has to pick it up.']],
    ['There\'s a line of people at the ramen shop.', ['一番[いちばん] 後[うし]ろ に 並[なら]びます 。', 'Join the end of the queue.', G, 'Some long queues have a sign that says 最後尾: the end is here.'], ['ここ が 最後[さいご] です か 。', 'Is this the end of the queue?', G, 'Always a good question.'], ['友達[ともだち] を 五人[ごにん] 呼[よ]びます 。', 'Call five friends to join you.', X, 'The people behind you counted on one bowl, not six.']],
    ['You\'re on a long escalator.', ['手[て]すり を 持[も]って 、 止[と]まって 乗[の]ります 。', 'Hold the handrail and stand still.', G, 'Railways ask everyone to stand still. You\'ll also see people leave one side free: the right in Tokyo, the left in Osaka.'], ['走[はし]って 上[あ]がります 。', 'Run up.', X, 'Escalators are easy to fall on. The stairs are right there.']],
    ['You\'d love a photo of someone in a beautiful kimono.', ['写真[しゃしん] を 撮[と]って も いい です か 。', 'May I take a photo?', G, 'Ask first, always. Most people will be happy that you did.'], ['黙[だま]って 撮[と]ります 。', 'Take it without a word.', X, 'It\'s their picture as well. Ask first.']],
    ['Your food was wonderful. Do you leave a tip?', ['チップ は 置[お]きません 。', "Don't leave a tip.", G, 'There\'s no tipping. ごちそうさまでした is what the cook wants to hear.'], ['お金[かね] を テーブル に 置[お]きます 。', 'Leave money on the table.', K, 'They\'ll run after you, sure that you forgot it.']],
    ['You have a cold, and you have to go out.', ['マスク を します 。', 'Wear a mask.', G, 'It protects the people around you.'], ['咳[せき] を する 時[とき] 、 口[くち] を 押[お]さえます 。', 'Cover your mouth when you cough.', G, 'Use a sleeve or a tissue.'], ['大[おお]きい 声[こえ] で 歌[うた]います 。', 'Sing loudly.', X, 'Get well first. Encore later.']] ]],
  table: ['chopsticks', '食事[しょくじ] の 時[とき]', 'At the table', [
    ['You\'re taking a break from your rice. Where do your chopsticks go?', ['箸置[はしお]き に 置[お]きます 。', 'On the chopstick rest.', G, 'No rest? Lay them across the edge of a small dish.'], ['ご飯[はん] に 立[た]てます 。', 'Standing up in the rice.', X, 'That\'s how rice is offered at funerals, so it upsets people.']],
    ['Your friend wants to try your dumpling.', ['お皿[さら] に 置[お]きます 。', 'Put it on their plate.', G, 'Easy and polite.'], ['箸[はし] から 箸[はし] へ 渡[わた]します 。', 'Pass it from chopsticks to chopsticks.', X, 'That\'s done with bones after a cremation, so never with food.']],
    ['Your noodles are very hot.', ['音[おと] を 立[た]てて 食[た]べて も いい です 。', "It's fine to slurp.", G, 'It cools the noodles, and nobody minds. You don\'t have to, though.'], ['怒[おこ]ります 。', 'Get angry.', X, 'At soup? Blow on it. ふーふー.']],
    ['A hot, damp towel arrives before the meal.', ['手[て] を 拭[ふ]きます 。', 'Wipe your hands.', G, 'It\'s called おしぼり. Fold it up again afterwards.'], ['テーブル を 拭[ふ]きます 。', 'Wipe the table.', K, 'Helpful, but it\'s for your hands.'], ['家[いえ] に 持[も]って 帰[かえ]ります 。', 'Take it home.', X, 'They counted them.']],
    ['Everybody has a glass, and nobody is drinking.', ['「 乾杯[かんぱい] 」 を 待[ま]ちます 。', 'Wait for "kanpai".', G, 'The first sip is together. Pour for others, and someone will pour for you.'], ['全部[ぜんぶ] 飲[の]みます 。', 'Drink it all.', X, 'Now you have nothing to toast with.']] ]],
  visit: ['guest', '神社[じんじゃ] や 温泉[おんせん] で', 'Shrines, homes and hot springs', [
    ['You\'re at the hot spring. The bath looks wonderful.', ['先[さき] に 体[からだ] を 洗[あら]います 。', 'Wash first.', G, 'The bath is for soaking, so everyone gets in clean.'], ['すぐ に 飛[と]び込[こ]みます 。', 'Jump straight in.', X, 'A wave goes over six people who were asleep.']],
    ['You have a small towel in the hot spring.', ['頭[あたま] の 上[うえ] に 置[お]きます 。', 'Put it on your head.', G, 'Towels stay out of the water. On your head is practical, and very stylish.'], ['お湯[ゆ] の 中[なか] で 洗[あら]います 。', 'Wash it in the bath.', X, 'Everyone shares that water.']],
    ['You walk up to the shrine gate.', ['少[すこ]し お辞儀[じぎ] を します 。', 'Give a small bow.', G, 'Then walk a little to one side. The middle of the path is for the gods.'], ['真[ま]ん中[なか] を 走[はし]ります 。', 'Run down the middle.', X, 'That\'s the path for the gods. Keep to the side, and take your time.']],
    ['You\'re in front of the shrine. How do you pray?', ['二回[にかい] お辞儀[じぎ] 、 二回[にかい] 拍手[はくしゅ] 、 一回[いっかい] お辞儀[じぎ] 。', 'Two bows, two claps, one bow.', G, 'That\'s the usual way at shrines. At temples, put your hands together without clapping.'], ['静[しず]か に 手[て] を 合[あ]わせます 。', 'Quietly put your hands together.', G, 'Nobody will mind. This is also how it\'s done at temples.'], ['大[おお]きい 声[こえ] で 「 こんにちは 」 。', 'Shout "hello".', X, 'They heard you the first time.']],
    ['You\'re visiting a home, and there are slippers by the door. The next room has tatami.', ['畳[たたみ] の 前[まえ] で スリッパ を 脱[ぬ]ぎます 。', 'Take the slippers off before the tatami.', G, 'Only socks or bare feet on tatami. The toilet has its own slippers, too.'], ['スリッパ の まま 入[はい]ります 。', 'Walk in with slippers on.', X, 'Tatami is soft straw, and slippers damage it.']],
    ['A business contact hands you their card.', ['両手[りょうて] で もらいます 。', 'Take it with both hands.', G, 'Read it, then keep it on the table while you talk.'], ['ポケット に すぐ 入[い]れます 。', 'Put it straight in your pocket.', X, 'It feels like putting the person away. Look at it first.']] ]],
};
const manners = {
  id: 'a-manners', title: 'マナー、これで いい？', en: 'Is this how you do it?', place: 'Trains, streets, tables and hot springs', scene: 'park', icon: '礼', level: 1,
  endings: {
    quiet: ['静かな車内', 'A peaceful carriage', 'happy', 'Bag in front, phone on silent, and a seat given up with a smile.'],
    tidy: ['きれいな町', 'A tidy town', 'proud', 'Your pocket is full of rubbish, and the street isn\'t.'],
    chopsticks: ['箸の達人', 'Chopstick champion', 'cheer', 'The grandmother at the next table gives you a nod. High praise.'],
    guest: ['また来てね', 'The perfect guest', 'love', 'Clean, quiet and shoeless. You\'re welcome back any time.'],
    learning: ['勉強になりました', 'Well, now you know', 'think', 'Nobody expects you to know it all. People notice that you\'re trying.'],
  },
  async play(s) {
    const place = { train: 'train', table: 'table', visit: 'visit', street: 'street' }[s.theme] || s.vary('manners', Object.keys(MANNERS)), [end, ja, en, all] = MANNERS[place]; let off = 0;
    await s.act({ train: 'aboard', street: 'street', table: 'diner', visit: 'shrine' }[place]); await s.say('ミケ', `${ja} 、 どう しましょう か 。`, `${en}: what should we do?`);
    for (const [q, ...o] of s.shuffle(all).slice(0, 4)) { const tone = await s.choose(q, o.map(([jp, e, tone, note]) => ({ jp, en: e, tone, note, v: tone }))); off += tone === X ? 1 : tone === K ? .5 : 0; }
    await s.blank('Someone is kind enough to help you. What do you say?', '＿＿ 。 助[たす]かりました 。', s.pick([['ありがとうございます', 'いただきます', 'いらっしゃいませ'], ['ありがとうございます', 'ごちそうさま', 'ただいま']]), 'ありがとうございます', 'Thank you. That was a big help.|Kindness first. The rest is detail.'); return off >= 1.5 ? 'learning' : end;
  },
};
export const JOURNEYS = [maps, manners];
