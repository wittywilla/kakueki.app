// Animated side quests. Each play() is a script: s draws, asks and remembers; the value returned is the ending.
// Japanese uses the course format: 食[た]べます. Lists marked "pick" change between visits, so no two trips are the same.
export const GOODS = {
  onigiri: ['お握[にぎ]り', 'rice ball', 160], sando: ['サンドイッチ', 'sandwich', 320], bento: ['お弁当[べんとう]', 'boxed lunch', 560], nikuman: ['肉[にく]まん', 'steamed pork bun', 180], melonpan: ['メロンパン', 'melon bread', 150],
  ocha: ['お茶[ちゃ]', 'green tea', 140], mizu: ['お水[みず]', 'water', 110], coffee: ['コーヒー', 'coffee', 130], purin: ['プリン', 'custard pudding', 180], ice: ['アイス', 'ice cream', 170], kasa: ['傘[かさ]', 'umbrella', 700],
  niku: ['豚肉[ぶたにく]', 'pork', 380], ninjin: ['人参[にんじん]', 'carrots', 150], tamanegi: ['玉[たま]ねぎ', 'onions', 180], jagaimo: ['じゃが芋[いも]', 'potatoes', 200], ruu: ['カレールー', 'curry roux', 250],
  tofu: ['豆腐[とうふ]', 'tofu', 90], hakusai: ['白菜[はくさい]', 'Chinese cabbage', 220], negi: ['ねぎ', 'long onions', 160], sakana: ['魚[さかな]', 'fish', 420], tamago: ['卵[たまご]', 'eggs', 260], gyunyu: ['牛乳[ぎゅうにゅう]', 'milk', 230], nori: ['海苔[のり]', 'seaweed', 300], gohan: ['ご飯[はん]', 'cooked rice', 200], ringo: ['りんご', 'apples', 280], choco: ['チョコレート', 'chocolate', 120],
};
const has = (b, k) => b.items.includes(k), name = k => GOODS[k][0];

export const QUESTS = [
  {
    id: 'a-konbini', title: 'コンビニで お買[か]い物[もの]', en: 'A quick stop at the konbini', place: 'Konbini, Koenji', scene: 'konbini', icon: '買', level: 1,
    endings: {
      perfect: ['お買い物上手', 'Everything on the list', 'cheer', 'Mike got exactly what was needed. Smooth as a local.'],
      forgot: ['あれ？ 忘れた！', 'Something is missing', 'oops', 'Mike got home and opened the bag. Something from the list is still on the shelf.'],
      sweets: ['おやつの日', 'Dessert for dinner', 'love', 'The list was a suggestion. The sweets were a decision.'],
      melted: ['アイスが…', 'Warm ice cream', 'surprised', 'The hot lunch and the ice cream shared one bag. It is a drink now.'],
      wet: ['びしょびしょ', 'Soaked', 'oops', 'It was raining, and the umbrella stayed in the shop. Mike is now a very wet cat.'],
      exact: ['ぴったり賞', 'To the exact yen', 'proud', 'You paid the exact amount in coins. The clerk is quietly impressed.'],
    },
    async play(s) {
      const trip = s.pick([
        { jp: 'お腹[なか] が 空[す]きました=空く 。 昼[ひる]ご飯[はん] を 買[か]いましょう=買う 。', en: "I'm hungry. Let's buy lunch.", list: s.pick([['bento', 'ocha'], ['onigiri', 'mizu'], ['sando', 'coffee']]) },
        { jp: '友達[ともだち] が うち に 来[き]ます=来る 。 甘[あま]い 物[もの] を 買[か]いましょう=買う 。', en: "A friend is coming over. Let's buy something sweet.", list: s.pick([['purin', 'coffee'], ['melonpan', 'ocha']]) },
        { jp: '雨[あめ] です 。 傘[かさ] が ありません=ある 。', en: "It's raining. I don't have an umbrella.", list: ['kasa', s.pick(['nikuman', 'onigiri'])], rain: true },
      ]);
      s.weather(trip.rain ? 'rain' : 'sun');
      await s.say('ミケ', trip.jp, trip.en);
      await s.act('door');
      await s.say('店員', 'いらっしゃいませ 。', 'Welcome.');
      const b = await s.shop({ list: trip.list, shelf: ['onigiri', 'sando', 'bento', 'nikuman', 'melonpan', 'ocha', 'mizu', 'coffee', 'purin', 'ice', ...(trip.rain ? ['kasa'] : [])] });
      await s.act('counter');
      await s.say('店員', '次[つぎ] の 方[かた]=:person (polite) 、 どうぞ 。', 'Next, please.');
      await s.scan(b);
      let hot = false;
      const warm = ['bento', 'onigiri', 'sando'].find(k => has(b, k));
      if (warm && warm !== 'sando') {
        await s.say('店員', `${name(warm)}=:${GOODS[warm][1]} 、 温[あたた]めますか=:shall I heat it?`, `Shall I heat up the ${GOODS[warm][1]}?`);
        const r = await s.choose('What do you say?', [
          { jp: 'はい 、 お願[ねが]いします 。', en: 'Yes, please.', v: 'yes', tone: 'good' },
          { jp: 'いえ 、 大丈夫[だいじょうぶ] です 。', en: "No, I'm fine, thanks.", v: 'no', tone: 'good' },
          { jp: 'はい 、 元気[げんき] です 。', en: "Yes, I'm well.", v: 'odd', tone: 'oops', note: '元気です answers "How are you?" The clerk smiles and heats it anyway.' },
        ]);
        hot = r !== 'no'; if (hot) await s.act('microwave');
      }
      if (s.chance(.6)) {
        await s.say('店員', 'ポイント カード は お持[も]ちですか=:do you have (very polite)', 'Do you have a points card?');
        const card = s.pick([true, false]);
        await s.blank(card ? 'You do have one. Finish the answer.' : "You don't have one. Finish the answer.", card ? 'はい 、 ＿＿ 。' : 'いえ 、 ＿＿ 。', card ? ['あります', 'います', 'です'] : ['ないです', 'いないです', 'だめです'], card ? 'あります' : 'ないです', card ? "Yes, I do.|います is for people and animals. A card takes あります." : "No, I don't.|いないです is for people and animals. A card takes ないです.");
      }
      await s.say('店員', '袋[ふくろ] は ご利用[りよう]ですか=:will you use (very polite)', 'Would you like a bag?');
      const bag = await s.choose('What do you say?', [
        { jp: '大丈夫[だいじょうぶ] です 。', en: "I'm fine without.", v: 'no', tone: 'good', note: 'In a shop, 大丈夫です means "no, thank you".' },
        { jp: 'はい 、 一枚[いちまい] お願[ねが]いします 。', en: 'Yes, one please.', v: 'yes', tone: 'good', note: 'Flat things such as bags are counted with 枚. It adds 5 yen.' },
        { jp: '袋[ふくろ] です 。', en: 'It is a bag.', v: 'yes', tone: 'oops', note: 'That only tells the clerk what a bag is. The clerk gives you one, with great respect.' },
      ]);
      const paid = await s.pay(b.total + (bag === 'yes' ? 5 : 0));
      await s.say('店員', 'ありがとうございました=ありがとうございます 。', 'Thank you very much.');
      await s.act('leave');
      if (trip.rain && !has(b, 'kasa')) return 'wet';
      if (hot && has(b, 'ice')) return 'melted';
      if (trip.list.some(k => !has(b, k))) return 'forgot';
      if (b.items.filter(k => ['purin', 'ice', 'melonpan'].includes(k)).length >= 3) return 'sweets';
      return paid === 'exact' ? 'exact' : 'perfect';
    },
  },
  {
    id: 'a-supa', title: 'スーパーで 晩[ばん]ご飯[はん]', en: 'Dinner from the supa', place: 'Supermarket, Sangenjaya', scene: 'supa', icon: '籠', level: 2,
    endings: {
      curry: ['カレーの夜', 'Curry night', 'cheer', 'The whole building can smell it. A neighbour asks for the recipe.'],
      nabe: ['あったか鍋', 'Hot pot weather', 'love', 'One pot, four bowls, no leftovers.'],
      breakfast: ['朝の定食', 'A proper breakfast', 'proud', 'Fish, eggs, rice and seaweed. Mike feels like an inn guest.'],
      mystery: ['なぞの料理', 'Mystery stew', 'surprised', 'Some ingredients were missing, so Mike improvised. Nobody can say what this is.'],
      bargain: ['半額ハンター', 'Half-price hunter', 'proud', 'You heard the bell, found the sticker and still got everything. A true regular.'],
      over: ['お財布が軽い', 'A lighter wallet', 'oops', 'It all looked so good. The basket won and the budget lost.'],
    },
    async play(s) {
      const d = s.pick([
        { v: 'curry', word: 'カレー', en: 'curry', list: ['niku', 'ninjin', 'tamanegi', 'jagaimo', 'ruu'] },
        { v: 'nabe', word: 'お鍋[なべ]', en: 'hot pot', list: ['tofu', 'hakusai', 'negi', 'niku'] },
        { v: 'breakfast', word: '朝[あさ]ご飯[はん]', en: 'breakfast', list: ['sakana', 'tamago', 'gohan', 'nori'] },
      ]);
      const budget = 1700; s.weather('evening');
      await s.say('ミケ', `${d.word} を 作[つく]りましょう=作る 。`, `Let's make ${d.en}.`);
      await s.blank(`You have ${budget} yen. What is the word for the shop?`, `＿＿ で 材料[ざいりょう]=:ingredients を 買[か]います=買う 。`, ['スーパー', '図書館[としょかん]', '銀行[ぎんこう]'], 'スーパー', 'I buy the ingredients at the supermarket.|図書館 is a library and 銀行 is a bank.');
      await s.act('door');
      let sale = null; const shelf = ['niku', 'ninjin', 'tamanegi', 'jagaimo', 'ruu', 'tofu', 'hakusai', 'negi', 'sakana', 'tamago', 'gohan', 'nori', 'gyunyu', 'ringo', 'choco'];
      if (s.chance(.55)) {
        sale = s.pick(d.list.filter(k => GOODS[k][2] >= 150)); await s.act('sale');
        await s.say('店員', `ただ今[いま]=:right now から 、 ${name(sale)}=:${GOODS[sale][1]} が 半額[はんがく]=:half price です よ 。`, `Starting now, ${GOODS[sale][1]} half price!`);
        await s.blank('What did the staff just announce?', '半額[はんがく]=:half price は 、 ＿＿ と 同[おな]じ です 。', ['50% オフ', '20% オフ', '10% オフ'], '50% オフ', 'Half price is the same as 50% off.|半 is half, as in 半分. 額 is an amount of money.');
      }
      const b = await s.shop({ list: d.list, shelf, budget, sale });
      if (s.chance(.6)) {
        const [k, ok, bad] = s.pick([['ninjin', '三本[さんぼん]', ['三枚[さんまい]', '三人[さんにん]']], ['tamago', '六個[ろっこ]', ['六本[ろっぽん]', '六枚[ろくまい]']], ['sakana', '二匹[にひき]', ['二枚[にまい]', '二人[ふたり]']]]);
        await s.say('店員', '何[なに] か お探[さが]しですか=:are you looking for (very polite)', 'Are you looking for something?');
        await s.blank(`Ask for ${k === 'ninjin' ? 'three carrots' : k === 'tamago' ? 'six eggs' : 'two fish'}.`, `${name(k)}=:${GOODS[k][1]} を ＿＿ ください 。`, [ok, ...bad], ok, `${GOODS[k][1][0].toUpperCase() + GOODS[k][1].slice(1)}, please.|${k === 'ninjin' ? '本 counts long things, such as carrots, bottles and umbrellas.' : k === 'tamago' ? '個 counts small, compact things such as eggs.' : '匹 counts small animals and fish.'}`);
      }
      await s.act('counter');
      await s.scan(b);
      await s.say('店員', 'レジ袋[ぶくろ]=:plastic bag は お持[も]ちですか=:do you have (very polite)', 'Do you have a shopping bag?');
      const bag = await s.choose('You brought your own bag. What do you say?', [
        { jp: 'はい 、 持[も]っています=持つ 。', en: 'Yes, I have one.', v: 'own', tone: 'good' },
        { jp: 'あ 、 あります=ある 。', en: 'Oh, I have one.', v: 'own', tone: 'good', note: 'Short and natural.' },
        { jp: '袋[ふくろ] を 買[か]いました=買う 。', en: 'I bought a bag.', v: 'buy', tone: 'okay', note: 'The clerk thinks you want one and adds 5 yen.' },
      ]);
      const total = b.total + (bag === 'buy' ? 5 : 0);
      await s.pay(total);
      await s.say('店員', 'またお越[こ]しくださいませ=:please come again 。', 'Please come again.');
      await s.act('leave');
      if (d.list.some(k => !has(b, k))) return 'mystery';
      if (total > budget) return 'over';
      return sale && has(b, sale) ? 'bargain' : d.v;
    },
  },
  {
    id: 'a-densha', title: '電車[でんしゃ]で お出[で]かけ', en: 'A day out by train', place: 'Platform and train, Tokyo', scene: 'station', icon: '電', level: 1,
    endings: {
      zoo: ['動物園に到着', 'Panda day', 'love', 'You got off at the right stop. The panda is asleep. It is still perfect.'],
      sea: ['海だ！', 'Feet in the sea', 'cheer', 'Salt air, black kites overhead and very wet paws.'],
      books: ['本の街', 'Lost in the bookshops', 'proud', 'Three hours, five second-hand picture books, no regrets.'],
      kind: ['やさしい席', 'A kind seat', 'love', 'The grandmother told you about her cats all the way there, and gave you a mandarin orange.'],
      asleep: ['終点です', 'End of the line', 'sleepy', 'The rocking was too cosy. The conductor wakes you gently at the last station.'],
      wrong: ['ここはどこ？', 'A town by accident', 'surprised', 'Wrong platform, wrong train, excellent ramen shop outside the station.'],
      lost: ['忘れ物センター', 'Lost and found', 'oops', 'Your bag travelled further than you did. Station staff have it, with a neat little label.'],
    },
    async play(s) {
      const to = s.pick([{ v: 'zoo', st: '上野[うえの]', en: 'Ueno', want: '動物園[どうぶつえん]', wantEn: 'the zoo' }, { v: 'sea', st: '鎌倉[かまくら]', en: 'Kamakura', want: '海[うみ]', wantEn: 'the sea' }, { v: 'books', st: '神保町[じんぼうちょう]', en: 'Jimbocho', want: '本屋[ほんや]', wantEn: 'the bookshops' }]);
      const others = [['渋谷[しぶや]', 'Shibuya'], ['池袋[いけぶくろ]', 'Ikebukuro'], ['横浜[よこはま]', 'Yokohama']];
      s.weather('sun');
      await s.say('ミケ', `今日[きょう] は ${to.want} へ 行[い]きたい=行く です 。`, `Today I want to go to ${to.wantEn}.`);
      await s.blank(`Say how you are going.`, '電車[でんしゃ] ＿＿ 行[い]きます=行く 。', ['で', 'を', 'が'], 'で', "I'm going by train.|で marks how you travel: 電車で, バスで. Walking is the exception: 歩いて.");
      await s.act('gate');
      const trains = s.shuffle([{ to: to.st, en: to.en, right: true }, ...s.shuffle(others).slice(0, 2).map(([a, b]) => ({ to: a, en: b }))]).map((t, i) => ({ ...t, track: i + 1 }));
      const track = trains.find(t => t.right).track, got = await s.board(trains, `You want ${to.en}. Which platform?`);
      if (got === track) {
        await s.say('ミケ', `すみません 。 この 電車[でんしゃ] は ${to.st}=:${to.en} に 止[と]まりますか=止まる 。`, `Excuse me. Does this train stop at ${to.en}?`);
        await s.say('駅員', s.pick(['はい 、 止[と]まります=止まる よ 。', 'ええ 、 止[と]まります=止まる 。 三[みっ]つ目[め]=:the third one です 。']), 'Yes, it does.');
      }
      await s.act('train');
      if (s.chance(.5)) {
        await s.say('アナウンス', 'ドア が 閉[し]まります=閉まる 。 ご注意[ちゅうい]=:take care ください 。', 'The doors are closing. Please take care.');
        await s.choose('The doors are starting to close.', [
          { jp: '次[つぎ] の 電車[でんしゃ] を 待[ま]ちます=待つ 。', en: "I'll wait for the next one.", v: 'wait', tone: 'good', note: 'The next one comes in three minutes. Running for the doors is 駆け込み乗車, and every station asks you not to.' },
          { jp: '走[はし]ります=走る ！', en: "I'll run!", v: 'run', tone: 'okay', note: 'You made it, and the announcement was definitely about you. It is called 駆け込み乗車.' },
        ]);
      }
      await s.act('ride');
      if (got !== track) { await s.say('アナウンス', `次[つぎ] は 、 ${trains[got - 1].to}=:${trains[got - 1].en} です 。`, `Next stop, ${trains[got - 1].en}.`); await s.say('ミケ', 'あれ ？ 違[ちが]う 電車[でんしゃ] です 。', 'Huh? This is a different train.'); return 'wrong'; }
      let kind = false;
      const event = s.pick(['granny', 'sleepy', 'rack']);
      if (event === 'granny') {
        await s.act('granny');
        kind = await s.choose('A grandmother gets on. All the seats are taken.', [
          { jp: 'どうぞ 、 座[すわ]ってください=座る 。', en: 'Please, have a seat.', v: true, tone: 'good' },
          { jp: '次[つぎ] で 降[お]ります=降りる ので 、 どうぞ 。', en: "I'm getting off at the next stop, so please.", v: true, tone: 'good', note: 'A gentle white lie that makes it easy to accept.' },
          { jp: '…', en: 'Look at your phone.', v: false, tone: 'okay', note: 'Someone else stood up. Next time you will know what to say: どうぞ.' },
        ]);
        if (kind) await s.say('おばあさん', 'まあ 、 ありがとう 。 優[やさ]しい 猫[ねこ]さん=:Mr or Ms Cat ね 。', 'Oh, thank you. What a kind cat.');
      } else if (event === 'sleepy') {
        await s.act('sleepy');
        const nap = await s.choose('The seat is warm and the train is rocking.', [
          { jp: '少[すこ]し 寝[ね]ます=寝る 。', en: "I'll sleep a little.", v: true, tone: 'okay' },
          { jp: '音楽[おんがく] を 聞[き]きます=聞く 。', en: "I'll listen to music.", v: false, tone: 'good' },
        ]);
        if (nap) { await s.act('nap'); await s.say('車掌', 'お客[きゃく]さん=:passenger 、 終点[しゅうてん]=:the last stop です よ 。', 'Excuse me, this is the last stop.'); return 'asleep'; }
      } else {
        await s.say('ミケ', 'かばん は 上[うえ] に 置[お]きました=置く 。', 'I put my bag up on the rack.');
      }
      const side = s.pick(['右[みぎ]', '左[ひだり]']), sideEn = side.startsWith('右') ? 'right' : 'left';
      await s.say('アナウンス', `次[つぎ] は 、 ${to.st}=:${to.en} 、 ${to.st}=:${to.en} 。 お出口[でぐち]=:exit は ${side} 側[がわ]=:side です 。`, `Next is ${to.en}. The exit is on the ${sideEn} side.`, { hideEn: true });
      await s.blank('Which side do the doors open?', 'お出口[でぐち]=:exit は ＿＿ 側[がわ]=:side です 。', ['右[みぎ]', '左[ひだり]'], side, `The exit is on the ${sideEn} side.|右 is right and 左 is left. Look inside: 右 has a mouth 口, 左 has 工.`);
      if (event === 'rack') {
        const took = await s.choose('The train is stopping. Anything else?', s.shuffle([
          { jp: 'かばん を 取[と]ります=取る 。', en: 'I take my bag.', v: true, tone: 'good' },
          { jp: 'すぐ 降[お]ります=降りる 。', en: 'I get straight off.', v: false, tone: 'oops', note: 'Your bag is waving from the luggage rack.' },
        ]));
        if (!took) { await s.act('arrive'); await s.say('駅員', '忘[わす]れ物[もの] です か 。 大丈夫[だいじょうぶ] です よ 。', "Lost something? Don't worry."); return 'lost'; }
      }
      await s.act('arrive');
      await s.say('アナウンス', `${to.st}=:${to.en} です 。 ${to.st}=:${to.en} です 。`, `This is ${to.en}.`);
      await s.say('ミケ', '着[つ]きました=着く ！', 'We made it!');
      return kind ? 'kind' : to.v;
    },
  },
];

// How a price is read aloud, for amounts under 10,000 yen.
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
export function yen(n) {
  const [a, b, c, d] = String(n).padStart(4, '0').split('').map(Number);
  const th = a ? ({ 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }[a] || D[a] + 'せん') : '', hu = b ? ({ 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[b] || D[b] + 'ひゃく') : '';
  return th + hu + (c ? (c === 1 ? '' : D[c]) + 'じゅう' : '') + (d === 4 ? 'よ' : D[d]) + 'えん';
}
