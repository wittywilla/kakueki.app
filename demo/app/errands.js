// Everyday errands: the police box, the konbini machine, the post office, a clinic, the ward office and a diner. Same format as quests.js.
// Besides talking, these use a touchscreen (s.screen), a paper form (s.form), a street map (s.street), a shelf of lost things (s.find) and a keypad (s.number).
const thanks = (s, who) => s.choose('What do you say as you leave?', [
  { jp: 'ありがとうございました 。', en: 'Thank you very much.', v: 1, tone: 'good' },
  { jp: 'どうも 。', en: 'Thanks.', v: 1, tone: 'okay', note: 'Fine with friends. ありがとうございました is warmer when someone has helped you.' },
  { jp: 'いただきます 。', en: 'Said before eating.', v: 0, tone: 'oops', note: `いただきます is for before a meal, so ${who} looks around for the food.` },
]);
const COLOURS = [['黒[くろ]い', 'black', '#2E3A43'], ['赤[あか]い', 'red', '#D9483B'], ['青[あお]い', 'blue', '#3F7FC1'], ['白[しろ]い', 'white', '#F4F4F0'], ['黄色[きいろ]い', 'yellow', '#F2C14E']];
const THINGS = [['kasa', '傘[かさ]', 'umbrella'], ['kaban', '鞄[かばん]', 'bag'], ['saifu', '財布[さいふ]', 'wallet'], ['keitai', '携帯[けいたい]', 'phone'], ['boushi', '帽子[ぼうし]', 'hat']];
const WHERE = [['電車[でんしゃ] の 中[なか]', 'on the train'], ['公園[こうえん]', 'in the park'], ['駅[えき]', 'at the station'], ['喫茶店[きっさてん]', 'at the coffee shop']];
const WHEN = [['今朝[けさ]', 'this morning'], ['昨日[きのう]', 'yesterday'], ['さっき', 'a little while ago']];
const PLACES = [['郵便局[ゆうびんきょく]', 'the post office'], ['病院[びょういん]', 'the hospital'], ['図書館[としょかん]', 'the library'], ['銀行[ぎんこう]', 'the bank'], ['映画館[えいがかん]', 'the cinema']];
const NUMBERS = [['七[なな]', 7], ['十二[じゅうに]', 12], ['二十四[にじゅうよん]', 24], ['三十八[さんじゅうはち]', 38], ['四十六[よんじゅうろく]', 46], ['百三[ひゃくさん]', 103]];
const three = (s, all, x) => s.shuffle([x, ...s.shuffle(all.filter(y => y !== x)).slice(0, 2)]);
const called = async (s, who) => { const [ja, n] = s.vary('called', NUMBERS); return s.number({ prompt: 'Listen for the number they call, and type it in.', line: [who, `番号[ばんごう] ${ja}番[ばん] の 方[かた] 、 どうぞ 。`, `Number ${n}, please.`], answer: n }); };

const koban = {
  id: 'a-koban', title: '交番[こうばん]で', en: 'At the police box', place: 'The police box by the station', scene: 'koban', icon: '交', level: 1,
  endings: {
    found: ['見つかった！', 'Found it!', 'love', 'It was on the shelf all along, with a little tag on it.'],
    waiting: ['連絡を待つ', 'They\'ll call you', 'happy', 'Your report is filed. Two days later the phone rings: somebody handed it in.'],
    arrived: ['迷わず到着', 'Straight there', 'proud', 'Two turns, no phone, no map. You could give directions yourself now.'],
    lost: ['また交番', 'Back at the police box', 'oops', 'You took a scenic route and came out exactly where you started. The officer waves.'],
    honest: ['いい人だ', 'An honest soul', 'proud', 'The owner came in crying and left smiling. They sent a box of mandarins.'],
    kitten: ['迷子の子猫', 'The lost kitten', 'love', 'The kitten went home. Mike pretends not to miss it.'],
    bike: ['自転車、発見', 'Bicycle located', 'cheer', 'It hadn\'t been stolen. It was parked one street over, exactly where you left it.'],
  },
  async play(s) {
    const job = { lost: 'lost', way: 'way' }[s.theme] || s.vary('koban', ['lost', 'way', 'hand', 'kitten', 'bike', 'lost', 'way']);
    await s.say('お巡りさん', s.pick(['こんにちは 。 どう しました か 。', 'はい 、 どう しました か 。']), 'Hello. What happened?');
    if (job === 'way') {
      const [ja, en] = s.vary('koban-way', PLACES), [n, nEn] = s.pick([['一[ひと]つ目[め]', 'first'], ['二[ふた]つ目[め]', 'second']]), [d, dEn] = s.pick([['右[みぎ]', 'right'], ['左[ひだり]', 'left']]), [k, kEn] = s.pick([['角[かど]', 'corner'], ['信号[しんごう]', 'traffic light']]);
      await s.blank(`Ask the way to ${en}.`, `すみません 、 ${ja} は ＿＿ です か 。`, ['どこ', 'だれ', 'いくら'], 'どこ', `Excuse me, where is ${en}?|どこ where, だれ who, いくら how much.`);
      const ok = await s.street({ prompt: `Follow the directions and tap ${en}.`, line: ['お巡りさん', `この 道[みち] を まっすぐ 行[い]って 、 ${n} の ${k} を ${d} に 曲[ま]がって ください 。`, `Go straight along this road and turn ${dEn} at the ${nEn} ${kEn}.`], answer: (nEn === 'first' ? '1' : '2') + dEn[0], lights: kEn !== 'corner' });
      if (s.chance(.5)) { await s.choose('You want to be sure it isn\'t far.', [{ jp: '歩[ある]いて 何分[なんぷん] です か 。', en: 'How many minutes on foot?', v: 1, tone: 'good' }, { jp: '近[ちか]い です か 。', en: 'Is it close?', v: 1, tone: 'good' }, { jp: '何時[なんじ] です か 。', en: 'What time is it?', v: 0, tone: 'oops', note: '何時 asks for the time on the clock. 何分 asks how many minutes.' }]); await s.say('お巡りさん', '歩[ある]いて 五分[ごふん] ぐらい です よ 。', "It's about five minutes on foot."); }
      await thanks(s, 'the officer'); return ok ? 'arrived' : 'lost';
    }
    if (job === 'kitten') {
      await s.choose('You found a kitten outside. How do you begin?', [{ jp: '子猫[こねこ] を 見[み]つけました 。', en: 'I found a kitten.', v: 1, tone: 'good' }, { jp: '子猫[こねこ] が 迷子[まいご] です 。', en: 'A kitten is lost.', v: 1, tone: 'good' }, { jp: '子猫[こねこ] を ください 。', en: 'One kitten, please.', v: 0, tone: 'oops', note: 'ください asks for something. The officer has no kittens to give.' }]);
      const [c, en] = s.pick(COLOURS.filter(x => ['black', 'white'].includes(x[1]))), [w, wEn] = s.pick(WHERE.filter(x => /park|station/.test(x[1])));
      await s.say('お巡りさん', 'どこ に いました か 。', 'Where was it?'); await s.blank(`It was ${wEn}.`, `${w} ＿＿ いました 。`, ['に', 'を', 'へ'], 'に', `It was ${wEn}.|に marks where something is.`);
      await s.form({ prompt: 'Fill in the poster for the kitten.', facts: [`A ${en} kitten`, `Found ${wEn} today`], rows: [['色[いろ]', 'Colour', COLOURS.filter(x => ['black', 'white', 'red'].includes(x[1])).map(x => x[0].replace('い', '')), c.replace('い', '')], ['場所[ばしょ]', 'Place', three(s, WHERE, WHERE.find(x => x[0] === w)).map(x => x[0]), w], ['日[ひ]', 'Day', ['今日[きょう]', '昨日[きのう]', '明日[あした]'], '今日[きょう]']] });
      await s.say('お巡りさん', '飼[か]い主[ぬし] が 来[き]ました よ ！', 'The owner is here!'); return 'kitten';
    }
    if (job === 'bike') {
      await s.blank('Your bicycle is gone. Say so.', '自転車[じてんしゃ] が ＿＿ 。', ['ありません', 'います', 'おいしいです'], 'ありません', "My bicycle isn't there.|ある and ありません are for things. いる is for people and animals.");
      const [c, en] = s.pick(COLOURS), [w, wEn] = s.pick(WHEN); await s.say('お巡りさん', '何色[なにいろ] の 自転車[じてんしゃ] です か 。', 'What colour is your bicycle?');
      await s.blank(`It's ${en}.`, `＿＿ 自転車[じてんしゃ] です 。`, three(s, COLOURS, COLOURS.find(x => x[0] === c)).map(x => x[0]), c, `It's a ${en} bicycle.|Colours like this go straight before the noun.`);
      await s.form({ prompt: 'Fill in the report.', facts: [`A ${en} bicycle`, `Last seen ${wEn}, at the station`], rows: [['物[もの]', 'Item', ['自転車[じてんしゃ]', '自動車[じどうしゃ]', '電車[でんしゃ]'], '自転車[じてんしゃ]'], ['いつ', 'When', WHEN.map(x => x[0]), w], ['場所[ばしょ]', 'Place', ['駅[えき]', '公園[こうえん]', '学校[がっこう]'], '駅[えき]']] });
      await s.say('お巡りさん', 'あ 、 あの 自転車[じてんしゃ] です か 。', 'Oh, is it that one over there?'); await s.choose('It is. What do you say?', [{ jp: 'あ 、 あれ です ！ すみません 。', en: "Oh, that's it! Sorry.", v: 1, tone: 'good' }, { jp: 'はい 、 私[わたし] の です 。', en: "Yes, that's mine.", v: 1, tone: 'good' }, { jp: 'いいえ 、 これ です 。', en: 'No, this one.', v: 0, tone: 'okay', note: 'これ is for something in your hands. The bicycle is over there, so say あれ.' }]); return 'bike';
    }
    const [k, item, itemEn] = s.vary('koban-item', THINGS), [c, cEn] = s.pick(COLOURS), [p, pEn] = s.pick(WHERE), [w, wEn] = s.pick(WHEN);
    if (job === 'hand') {
      await s.blank(`You found a ${itemEn}. Hand it in.`, `${item} を ＿＿ 。`, ['拾[ひろ]いました', '買[か]いました', '食[た]べました'], '拾[ひろ]いました', `I found this ${itemEn}.|拾う is to pick something up. Its opposite is 落とす, to drop.`);
      await s.say('お巡りさん', 'どこ で 拾[ひろ]いました か 。', 'Where did you find it?'); await s.blank(`You found it ${pEn}.`, `${p} ＿＿ 拾[ひろ]いました 。`, ['で', 'を', 'が'], 'で', `I found it ${pEn}.|で marks where an action happens.`);
      await s.form({ prompt: 'Fill in the slip.', facts: [`A ${cEn} ${itemEn}`, `Found ${pEn}, ${wEn}`], rows: [['物[もの]', 'Item', three(s, THINGS, THINGS.find(x => x[0] === k)).map(x => x[1]), item], ['いつ', 'When', WHEN.map(x => x[0]), w], ['場所[ばしょ]', 'Place', three(s, WHERE, WHERE.find(x => x[0] === p)).map(x => x[0]), p]] });
      await s.say('お巡りさん', '届[とど]けて くれて 、 ありがとうございます 。', 'Thank you for bringing it in.'); return 'honest';
    }
    await s.blank(`You lost your ${itemEn}. Tell the officer.`, `${item} を ＿＿ 。`, ['なくしました', '見[み]ました', '洗[あら]いました'], 'なくしました', `I lost my ${itemEn}.|なくす is to lose something.`);
    await s.say('お巡りさん', `どんな ${item} です か 。`, `What kind of ${itemEn} is it?`); await s.blank(`It's ${cEn}.`, `＿＿ ${item} です 。`, three(s, COLOURS, COLOURS.find(x => x[0] === c)).map(x => x[0]), c, `It's a ${cEn} ${itemEn}.|どんな asks what something is like.`);
    await s.say('お巡りさん', 'いつ 、 どこ で なくしました か 。', 'When and where did you lose it?');
    await s.form({ prompt: 'Fill in the lost property form.', facts: [`A ${cEn} ${itemEn}`, `Lost ${pEn}, ${wEn}`], rows: [['物[もの]', 'Item', three(s, THINGS, THINGS.find(x => x[0] === k)).map(x => x[1]), item], ['いつ', 'When', WHEN.map(x => x[0]), w], ['場所[ばしょ]', 'Place', three(s, WHERE, WHERE.find(x => x[0] === p)).map(x => x[0]), p]] });
    if (s.chance(.35)) { await s.say('お巡りさん', 'まだ 届[とど]いて いません 。 見[み]つかったら 、 電話[でんわ] します 。', "It hasn't been handed in yet. We'll call you if it turns up."); await thanks(s, 'the officer'); return 'waiting'; }
    const others = s.shuffle(COLOURS.flatMap(x => THINGS.map(y => [y[0], x[2], `${x[1]} ${y[2]}`])).filter(x => x[2] !== `${cEn} ${itemEn}`)), same = others.filter(x => x[0] === k).slice(0, 2), rest = others.filter(x => x[0] !== k).slice(0, 3), mine = [k, COLOURS.find(x => x[0] === c)[2], `${cEn} ${itemEn}`];
    await s.find({ prompt: 'Which one is it?', line: ['お巡りさん', `${c} ${item} です ね 。 この 中[なか] に あります か 。`, `A ${cEn} ${itemEn}. Is it one of these?`], things: s.shuffle([mine, ...same, ...rest]), answer: mine });
    await s.choose('That\'s yours. What do you say?', [{ jp: 'それ です ！ ありがとうございます 。', en: "That's it! Thank you.", v: 1, tone: 'good' }, { jp: '私[わたし] の です 。 よかった 。', en: "It's mine. What a relief.", v: 1, tone: 'good' }, { jp: 'いくら です か 。', en: 'How much is it?', v: 0, tone: 'oops', note: "It's already yours, so there's nothing to pay." }]); return 'found';
  },
};

const copier = {
  id: 'a-copy', title: 'コンビニの 機械[きかい]', en: 'The konbini machine', place: 'It copies, prints, faxes and sells tickets', scene: 'copier', icon: '刷', level: 1,
  endings: {
    copied: ['きれいなコピー', 'A clean copy', 'proud', 'Straight, sharp and the right size. You only had to press each button once.'],
    printed: ['写真ができた', 'Fresh prints', 'love', 'The photo is still warm. It\'s Mike asleep on a train, obviously.'],
    faxed: ['ファックス送信', 'Fax sent', 'cheer', 'Yes, people still do this. Yes, it was important.'],
    ticket: ['ライブへ！', 'See you at the show', 'cheer', 'Front half, left side. The band is four cats and a drum machine.'],
    scan: ['スキャン完了', 'Scanned and saved', 'happy', 'The form is on your phone, and it\'s even the right way up.'],
    helped: ['店員さん、ありがとう', 'Saved by the clerk', 'love', 'The clerk pressed two buttons and it worked. They do this ten times a day.'],
    jam: ['紙が…', 'Paper jam', 'surprised', 'It wasn\'t your fault. It was a bit your fault.'],
  },
  async play(s) {
    const job = { print: 'printed', ticket: 'ticket' }[s.theme] || s.vary('copier', ['copied', 'printed', 'faxed', 'ticket', 'scan']); let slips = 0;
    const press = async o => { if (!await s.screen({ ...o, line: ['アナウンス', ...o.line] })) slips++; }, back = ['戻[もど]る', 'Back', 'back'];
    const why = { copied: ['この 紙[かみ] を コピー します 。', "I'm going to copy this paper."], printed: ['写真[しゃしん] を プリント します 。', "I'm going to print a photo."], faxed: ['会社[かいしゃ] に ファックス を 送[おく]ります 。', "I'm going to send a fax to the office."], ticket: ['ライブ の チケット を もらいます 。', "I'm going to pick up my concert tickets."], scan: ['この 紙[かみ] を スキャン します 。', "I'm going to scan this paper."] }[job];
    await s.say('ミケ', ...why);
    const menu = [['コピー', 'Copy', 'copied'], ['プリント', 'Print', 'printed'], ['ファックス', 'Fax', 'faxed'], ['チケット', 'Tickets', 'ticket'], ['スキャン', 'Scan', 'scan']];
    await press({ goal: why[1], line: ['メニュー を 選[えら]んで ください 。', 'Please choose from the menu.'], keys: menu, answer: job });
    let cost = 10;
    if (job === 'copied' || job === 'printed') {
      const colour = s.chance(.5), n = s.pick([1, 2, 3]), size = s.pick(['A4', 'A3']);
      if (job === 'printed') await press({ goal: 'The photo is on your phone.', line: ['写真[しゃしん] は どこ に あります か 。', 'Where is the photo?'], keys: [['スマホ', 'Smartphone', 1], ['USB メモリー', 'USB stick', 2], ['カード', 'Card', 3], back], answer: 1 });
      await press({ goal: colour ? 'You want it in colour.' : 'You want it in black and white.', line: ['色[いろ] を 選[えら]んで ください 。', 'Please choose the colour.'], keys: [['カラー', 'Colour', true], ['白黒[しろくろ]', 'Black and white', false], back], answer: colour });
      if (job === 'copied') await press({ goal: `You need ${size} paper.`, line: ['用紙[ようし] サイズ を 選[えら]んで ください 。', 'Please choose the paper size.'], keys: [['A4', 'A4', 'A4'], ['A3', 'A3', 'A3'], ['葉書[はがき]', 'Postcard', 'p'], back], answer: size });
      await press({ goal: `You need ${n} cop${n > 1 ? 'ies' : 'y'}.`, line: ['何枚[なんまい] です か 。', 'How many sheets?'], keys: [['一枚[いちまい]', '1 sheet', 1], ['二枚[にまい]', '2 sheets', 2], ['三枚[さんまい]', '3 sheets', 3], ['四枚[よんまい]', '4 sheets', 4]], answer: n });
      cost = (colour ? 50 : 10) * n;
    } else if (job === 'faxed') {
      await press({ goal: 'The office is in Japan.', line: ['送[おく]り先[さき] を 選[えら]んで ください 。', 'Please choose where to send it.'], keys: [['国内[こくない]', 'Within Japan', 1], ['海外[かいがい]', 'Overseas', 2], back], answer: 1 });
      await press({ goal: 'You have one sheet, and the writing is on one side.', line: ['紙[かみ] を 置[お]いて ください 。 片面[かためん] です か 、 両面[りょうめん] です か 。', 'Please place the paper. One side or both sides?'], keys: [['片面[かためん]', 'One side', 1], ['両面[りょうめん]', 'Both sides', 2], back], answer: 1 });
      await press({ goal: "You've checked the number, and it's right.", line: ['番号[ばんごう] は 正[ただ]しい です か 。', 'Is the number correct?'], keys: [['はい', 'Yes', 1], ['いいえ', 'No', 2]], answer: 1 }); cost = 50;
    } else if (job === 'ticket') {
      await press({ goal: 'You already booked and paid online.', line: ['予約[よやく] は あります か 。', 'Do you have a booking?'], keys: [['予約[よやく] した チケット', 'Tickets I booked', 1], ['新[あたら]しく 買[か]う', 'Buy new ones', 2], back], answer: 1 });
      const [ja, n] = s.vary('copier-code', [['さん ご きゅう', 359], ['よん ゼロ に', 402], ['なな いち はち', 718], ['に ろく よん', 264]]);
      if (!await s.number({ prompt: 'The code is read out in your confirmation. Type it in.', line: ['アナウンス', `予約[よやく] 番号[ばんごう] は 、 ${ja} です 。`, `Your booking number is ${n}.`], answer: n })) slips++;
      await s.say('アナウンス', 'レシート を レジ に 持[も]って行[い]って ください 。', 'Please take the slip to the till.'); await s.act('clerk'); await s.blank('Give the slip to the clerk.', 'チケット を ＿＿ 。', ['お願[ねが]いします', 'いただきます', 'おやすみなさい'], 'お願[ねが]いします', "I'd like my tickets, please.|お願いします works whenever you hand something over."); await s.say('店員', 'こちら に サイン を お願[ねが]いします 。', 'Please sign here.'); return slips > 2 ? 'helped' : 'ticket';
    } else {
      await press({ goal: 'You want it on your phone.', line: ['どこ に 保存[ほぞん] します か 。', 'Where would you like to save it?'], keys: [['スマホ', 'Smartphone', 1], ['USB メモリー', 'USB stick', 2], back], answer: 1 });
      await press({ goal: 'Go ahead and start.', line: ['始[はじ]めます か 。', 'Shall we begin?'], keys: [['スタート', 'Start', 1], ['やり直[なお]す', 'Start over', 2], ['やめる', 'Cancel', 3]], answer: 1 }); cost = 30;
    }
    await s.coins(cost, `Put ${cost} yen in the machine.`, { label: 'Start' }); await s.act('print');
    if (s.chance(.22)) {
      await s.say('アナウンス', '紙[かみ] が 詰[つ]まりました 。', 'The paper is jammed.');
      const r = await s.choose('What do you do?', [{ jp: 'すみません 、 紙[かみ] が 出[で]ません 。', en: "Excuse me, the paper won't come out.", v: 'helped', tone: 'good' }, { jp: 'すみません 、 手伝[てつだ]って ください 。', en: 'Excuse me, please help me.', v: 'helped', tone: 'good' }, { jp: 'えい ！', en: 'Give it a good pull.', v: 'jam', tone: 'okay', note: 'Now there are two pieces of paper. Next time, ask the clerk: すみません！' }]);
      if (r === 'helped') { await s.act('clerk'); await s.say('店員', 'はい 、 これ で 大丈夫[だいじょうぶ] です 。', "There, it's fine now."); } return r;
    }
    await s.say('アナウンス', 'お忘[わす]れ物[もの] に ご注意[ちゅうい] ください 。', 'Please take all your belongings.'); if (s.chance(.5)) await s.blank('Your original is still under the lid. What do you do?', 'ふた を 開[あ]けて 、 紙[かみ] を ＿＿ 。', ['取[と]ります', '食[た]べます', '着[き]ます'], '取[と]ります', 'I open the lid and take the paper.|Everyone forgets the original once.'); return job;
  },
};

const post = {
  id: 'a-post', title: '郵便局[ゆうびんきょく]へ', en: 'A trip to the post office', place: 'The post office, just before closing', scene: 'post', icon: '郵', level: 1,
  endings: {
    abroad: ['海を越えて', 'Across the sea', 'cheer', 'It took nine days and collected three stamps. Your friend cried a bit.'],
    postcard: ['季節の葉書', 'A card for the season', 'love', 'You picked the stamp with the persimmons. Excellent choice.'],
    pickup: ['やっと受け取った', 'Finally, the parcel', 'proud', 'You missed the delivery twice. It was socks.'],
    moved: ['新しい住所', 'New address', 'happy', 'For a whole year, your letters will know where to find you.'],
    cash: ['お金をおろす', 'Cash in hand', 'happy', 'The machine said thank you. You said thank you back. Everyone does it.'],
    slow: ['船便でした', 'It went by ship', 'surprised', 'It\'s the cheapest way. It should be there by summer.'],
  },
  async play(s) {
    const job = { send: 'abroad', card: 'postcard' }[s.theme] || s.vary('post', ['abroad', 'postcard', 'pickup', 'moved', 'cash']);
    if (job === 'cash') {
      await s.say('ミケ', 'お金[かね] を おろします 。', "I'm going to take out some money."); const n = s.pick([3000, 5000, 9000]), ways = [['お引[ひ]き出[だ]し', 'Withdraw', 1], ['お預[あず]け入[い]れ', 'Deposit', 2], ['残高[ざんだか] 照会[しょうかい]', 'Check balance', 3], ['お振[ふ]り込[こ]み', 'Bank transfer', 4]];
      await s.screen({ goal: 'You want to take out cash.', line: ['アナウンス', 'ご希望[きぼう] の お取引[とりひき] を 選[えら]んで ください 。', 'Please choose what you would like to do.'], keys: ways, answer: 1 });
      await s.screen({ goal: `You want ${n} yen.`, line: ['アナウンス', '金額[きんがく] を 選[えら]んで ください 。', 'Please choose the amount.'], keys: [['三千円[さんぜんえん]', '3,000 yen', 3000], ['五千円[ごせんえん]', '5,000 yen', 5000], ['九千円[きゅうせんえん]', '9,000 yen', 9000], ['取[と]り消[け]し', 'Cancel', 0]], answer: n });
      await s.blank('The machine beeps. What do you have to do?', 'カード を ＿＿ ください 。', ['お取[と]り', 'お食[た]べ', 'お飲[の]み'], 'お取[と]り', 'Please take your card.|お…ください is a very polite way to ask.'); return 'cash';
    }
    await called(s, '郵便局員'); await s.say('郵便局員', 'お待[ま]たせ しました 。 ご用件[ようけん] は 何[なん] でしょう か 。', 'Thank you for waiting. What can I do for you today?');
    if (job === 'pickup') {
      await s.choose('You have a slip that says you missed a delivery.', [{ jp: '荷物[にもつ] を 取[と]り に 来[き]ました 。', en: "I've come to pick up a parcel.", v: 1, tone: 'good' }, { jp: 'これ 、 お願[ねが]いします 。', en: 'This, please.', v: 1, tone: 'good', note: 'With the slip in your hand, that\'s all you need.' }, { jp: '荷物[にもつ] を 送[おく]り に 来[き]ました 。', en: "I've come to send a parcel.", v: 0, tone: 'oops', note: '送る is to send. To pick something up, use 取りに来ました.' }]);
      await s.say('郵便局員', '身分[みぶん] 証明書[しょうめいしょ] は お持[も]ち です か 。', 'Do you have any ID?'); await s.choose('What do you show?', [{ jp: 'はい 、 在留[ざいりゅう] カード です 。', en: 'Yes, my residence card.', v: 1, tone: 'good' }, { jp: 'はい 、 パスポート です 。', en: 'Yes, my passport.', v: 1, tone: 'good' }, { jp: 'はい 、 ポイント カード です 。', en: 'Yes, my points card.', v: 0, tone: 'oops', note: "It has your name on it, but so does your lunchbox. They'll need photo ID." }]);
      await s.say('郵便局員', 'こちら に お名前[なまえ] を お願[ねが]いします 。', 'Your name here, please.'); await thanks(s, 'the clerk'); return 'pickup';
    }
    if (job === 'moved') {
      await s.blank('Say why you came.', '先週[せんしゅう] 、 ＿＿ 。', ['引[ひ]っ越[こ]しました', '帰[かえ]りました', '寝[ね]ました'], '引[ひ]っ越[こ]しました', 'I moved last week.|引っ越す is to move house.'); await s.say('郵便局員', 'では 、 この 紙[かみ] に 書[か]いて ください 。', 'Then please fill in this form.');
      await s.form({ prompt: 'Fill in the change of address form.', facts: ['Two people are moving', 'From April 1', 'New place: 5 Sakura-machi'], rows: [['人数[にんずう]', 'Number of people', ['一人[ひとり]', '二人[ふたり]', '三人[さんにん]'], '二人[ふたり]'], ['いつ から', 'From when', ['四月[しがつ] 一日[ついたち]', '七月[しちがつ] 一日[ついたち]', '四月[しがつ] 八日[ようか]'], '四月[しがつ] 一日[ついたち]'], ['新[あたら]しい 住所[じゅうしょ]', 'New address', ['桜町[さくらまち] 5', '北町[きたまち] 5', '桜町[さくらまち] 9'], '桜町[さくらまち] 5']] });
      await s.say('郵便局員', '一年間[いちねんかん] 、 新[あたら]しい 住所[じゅうしょ] に 届[とど]きます 。', 'Your mail will go to the new address for a year.'); return 'moved';
    }
    if (job === 'postcard') {
      const n = s.pick([['二枚[にまい]', 2, 'two'], ['三枚[さんまい]', 3, 'three'], ['五枚[ごまい]', 5, 'five']]); await s.blank(`Ask for ${n[2]} 85-yen stamps.`, `85円[えん] の 切手[きって] を ＿＿ ください 。`, [n[0], '三人[さんにん]', '四匹[よんひき]'], n[0], `${n[2][0].toUpperCase() + n[2].slice(1)} 85-yen stamps, please.|枚 counts flat things: stamps, tickets, plates and shirts.`);
      await s.say('郵便局員', '記念[きねん] 切手[きって] も あります よ 。', 'We have special-edition stamps, too.'); await s.choose('They\'re lovely. What do you say?', [{ jp: 'わあ 、 きれい です ね 。 それ を ください 。', en: "Wow, they're pretty. I'll take those.", v: 1, tone: 'good' }, { jp: '普通[ふつう] の で 大丈夫[だいじょうぶ] です 。', en: 'Ordinary ones are fine.', v: 1, tone: 'good' }, { jp: '切手[きって] は きれい じゃない です 。', en: "Stamps aren't pretty.", v: 0, tone: 'oops', note: 'That came out a little harsh. To say no kindly, use 大丈夫です.' }]);
      await s.pay(85 * n[1], { who: '郵便局員' }); return 'postcard';
    }
    const [place, en] = s.pick([['アメリカ', 'America'], ['フランス', 'France'], ['オーストラリア', 'Australia'], ['韓国[かんこく]', 'Korea']]); await s.blank(`This parcel is going to ${en}.`, `この 荷物[にもつ] を ${place} ＿＿ 送[おく]りたい です 。`, ['へ', 'を', 'が'], 'へ', `I'd like to send this parcel to ${en}.|へ (said え) points to where something is going.`);
    await s.say('郵便局員', '中[なか] は 何[なん] です か 。', "What's inside?"); await s.form({ prompt: 'Fill in the customs form.', facts: ['A book and some sweets', 'It\'s a present', `Going to ${en}`], rows: [['中身[なかみ]', 'Contents', ['本[ほん] と お菓子[かし]', '本[ほん] と 靴[くつ]', '服[ふく] と お菓子[かし]'], '本[ほん] と お菓子[かし]'], ['種類[しゅるい]', 'Type', ['贈[おく]り物[もの]', '仕事[しごと] の 物[もの]', '返品[へんぴん]'], '贈[おく]り物[もの]'], ['国[くに]', 'Country', s.shuffle([place, 'ブラジル', 'ドイツ']), place]] });
    await s.say('郵便局員', '航空便[こうくうびん] と 船便[ふなびん] 、 どちら が いい です か 。', 'Airmail or by ship, which would you like?'); const way = await s.choose('You want it to get there next week.', [{ jp: '航空便[こうくうびん] で お願[ねが]いします 。', en: 'By air, please.', v: 'air', tone: 'good' }, { jp: '速[はや]い 方[ほう] で お願[ねが]いします 。', en: 'The faster one, please.', v: 'air', tone: 'good' }, { jp: '船便[ふなびん] で お願[ねが]いします 。', en: 'By ship, please.', v: 'ship', tone: 'okay', note: '船 is a ship. It costs less, but takes two or three months.' }]);
    await s.pay(way === 'air' ? s.pick([2150, 3400]) : 1800, { who: '郵便局員' }); return way === 'air' ? 'abroad' : 'slow';
  },
};

const BODY = [['頭[あたま]', 'head'], ['お腹[なか]', 'stomach'], ['喉[のど]', 'throat'], ['歯[は]', 'tooth'], ['足[あし]', 'leg']];
const clinic = {
  id: 'a-clinic', title: '病院[びょういん] と 薬局[やっきょく]', en: 'The clinic and the pharmacy', place: 'A small clinic, with a pharmacy next door', scene: 'clinic', icon: '医', level: 2,
  endings: {
    rest: ['ゆっくり休もう', 'Doctor\'s orders: rest', 'sleepy', 'Three days of rice porridge and naps. Mike volunteered to help with the naps.'],
    cured: ['すっかり元気', 'All better', 'cheer', 'You took every pill at exactly the right time. The pharmacist would be proud.'],
    mixed: ['食前？食後？', 'Before or after food?', 'surprised', 'You took it before breakfast instead of after. Your stomach had opinions.'],
    checkup: ['健康そのもの', 'Perfectly healthy', 'proud', 'Everything was normal. The eye chart was the hardest bit.'],
    wrong: ['違う病院', 'The wrong kind of clinic', 'oops', 'They were very kind about it. The one you needed was upstairs.'],
  },
  async play(s) {
    const job = { checkup: 'checkup', sick: 'sick' }[s.theme] || s.vary('clinic', ['sick', 'sick', 'checkup']);
    await s.say('受付', 'こんにちは 。 今日[きょう] は どう されました か 。', 'Hello. What brings you here today?');
    if (job === 'checkup') {
      await s.blank('You\'re here for a check-up.', '健康[けんこう] 診断[しんだん] に ＿＿ 。', ['来[き]ました', '寝[ね]ました', '飲[の]みました'], '来[き]ました', "I've come for a check-up.|…に来ました says why you came."); await s.say('受付', '朝[あさ]ご飯[はん] は 食[た]べました か 。', 'Did you eat breakfast?');
      await s.choose('You were told not to eat, and you didn\'t.', [{ jp: 'いいえ 、 食[た]べて いません 。', en: "No, I haven't eaten.", v: 1, tone: 'good' }, { jp: 'いいえ 、 何[なに] も 食[た]べて いません 。', en: "No, I haven't eaten anything.", v: 1, tone: 'good' }, { jp: 'はい 、 食[た]べて いません 。', en: "Yes, I haven't eaten.", v: 0, tone: 'okay', note: "They'll understand, but after a question like this, いいえ is clearer." }]);
      await called(s, '受付'); await s.say('先生', '目[め] を 閉[と]じて 、 口[くち] を 開[あ]けて ください 。', 'Close your eyes and open your mouth, please.'); await s.blank('What do you do with your mouth?', '口[くち] を ＿＿ 。', ['開[あ]けます', '閉[と]じます', '洗[あら]います'], '開[あ]けます', 'I open my mouth.|開ける is to open. 閉じる is to close, for eyes and books too.');
      await s.say('先生', '息[いき] を 吸[す]って … はい 、 止[と]めて 。', 'Breathe in... and hold it.'); await s.choose('What does the doctor want now?', [{ jp: '息[いき] を 止[と]めます 。', en: 'Hold my breath.', v: 1, tone: 'good' }, { jp: '息[いき] を 吐[は]きます 。', en: 'Breathe out.', v: 0, tone: 'okay', note: 'Not yet. 止めて means stop. For breathing out, listen for 吐いて.' }, { jp: '歌[うた] を 歌[うた]います 。', en: 'Sing a song.', v: 0, tone: 'oops', note: 'A lovely idea, but the X-ray will be blurry.' }]); await s.say('先生', 'はい 、 全部[ぜんぶ] 問題[もんだい] ありません 。', 'Right, no problems at all.'); return 'checkup';
    }
    const [b, en] = s.vary('clinic-body', BODY), [w, wEn] = s.pick([['昨日[きのう]', 'yesterday'], ['今朝[けさ]', 'this morning'], ['先週[せんしゅう]', 'last week']]);
    await s.blank(`Your ${en} hurts.`, `${b} が ＿＿ です 。`, ['痛[いた]い', '甘[あま]い', '広[ひろ]い'], '痛[いた]い', `My ${en} hurts.|The part that hurts takes が.`);
    if (en === 'tooth') { const r = await s.choose('They look puzzled. This clinic is for colds and stomachs.', [{ jp: '歯医者[はいしゃ] は どこ です か 。', en: 'Where is the dentist?', v: 'wrong', tone: 'good' }, { jp: '頭[あたま] も 痛[いた]い です 。', en: 'My head hurts, too.', v: 'stay', tone: 'okay', note: 'They can help with that. For the tooth, look for 歯医者.' }]); if (r === 'wrong') { await s.say('受付', '歯医者[はいしゃ] は 二階[にかい] です よ 。', 'The dentist is on the second floor.'); return 'wrong'; } }
    const fever = s.chance(.5);
    await s.form({ prompt: 'Fill in the questionnaire.', facts: [`Your ${en} hurts`, `It started ${wEn}`, fever ? 'You have a fever' : "You don't have a fever", 'No allergies'], rows: [['どこ が 痛[いた]い です か', 'Where does it hurt?', three(s, BODY, BODY.find(x => x[0] === b)).map(x => x[0]), b], ['いつ から です か', 'Since when?', ['昨日[きのう]', '今朝[けさ]', '先週[せんしゅう]'], w], ['熱[ねつ]', 'Fever', ['あり', 'なし'], fever ? 'あり' : 'なし'], ['アレルギー', 'Allergies', ['あり', 'なし'], 'なし']] });
    await called(s, '受付'); await s.say('先生', 'いつ から 痛[いた]い です か 。', 'How long has it hurt?'); await s.blank(`Since ${wEn}.`, `${w} ＿＿ 痛[いた]い です 。`, ['から', 'まで', 'より'], 'から', `It's hurt since ${wEn}.|から since, まで until, より than.`);
    await s.say('先生', '薬[くすり] を 出[だ]します 。 お大事[だいじ] に 。', "I'll give you some medicine. Take care of yourself."); await s.act('pharmacy');
    const [m, mEn] = s.vary('clinic-when', [['食後[しょくご]', 'after meals'], ['食前[しょくぜん]', 'before meals'], ['寝[ね]る 前[まえ]', 'before bed']]), times = mEn === 'before bed' ? ['一日[いちにち] 一回[いっかい]', 'once a day'] : ['一日[いちにち] 三回[さんかい]', 'three times a day'];
    await s.say('薬剤師', `この 薬[くすり] は 、 ${times[0]} 、 ${m} に 飲[の]んで ください 。`, `Take this medicine ${times[1]}, ${mEn}.`, { hideEn: true });
    const ok = await s.blank('When do you take it?', `薬[くすり] は ＿＿ に 飲[の]みます 。`, ['食後[しょくご]', '食前[しょくぜん]', '寝[ね]る 前[まえ]'], m, `I take the medicine ${mEn}.|食 is eating: 食前 is before a meal, 食後 is after. Medicine is something you 飲む, even pills.`);
    await s.pay(s.pick([680, 940, 1250]), { who: '受付' }); return !ok ? 'mixed' : fever ? 'rest' : 'cured';
  },
};

const hall = {
  id: 'a-hall', title: '区役所[くやくしょ]で', en: 'At the ward office', place: 'The ward office, second floor', scene: 'hall', icon: '役', level: 2,
  endings: {
    settled: ['ようこそ、この町へ', 'Welcome to the neighbourhood', 'cheer', 'You\'re official. You also got a rubbish calendar, which matters more than you think.'],
    library: ['本の虫', 'A card for the library', 'love', 'Ten books at once, for two weeks. Mike has already sat on three of them.'],
    papers: ['書類、完了', 'Papers in order', 'proud', 'One sheet, one stamp, twelve minutes. A new record.'],
    window: ['窓口めぐり', 'A tour of the counters', 'surprised', 'Counter 3 sent you to 7, and 7 sent you to 5. You\'ve now met everyone.'],
    trash: ['分別マスター', 'Sorting master', 'proud', 'Paper on Tuesday, plastic on Friday. You never have to hide a bag again.'],
  },
  async play(s) {
    const job = { trash: 'trash', library: 'library' }[s.theme] || s.vary('hall', ['settled', 'library', 'papers', 'trash']); let astray = 0;
    const COUNTERS = [['住所[じゅうしょ] 変更[へんこう]', 'Change of address', 'settled'], ['図書館[としょかん] カード', 'Library cards', 'library'], ['証明書[しょうめいしょ]', 'Certificates', 'papers'], ['ごみ', 'Rubbish', 'trash'], ['保険[ほけん]', 'Insurance', 'x']];
    const goal = { settled: 'You\'ve just moved here.', library: 'You want to borrow books.', papers: 'You need a certificate that shows your address.', trash: 'You don\'t know which day to put your rubbish out.' }[job];
    if (!await s.screen({ goal: `${goal} Take a number.`, line: ['アナウンス', 'ご用件[ようけん] を 選[えら]んで ください 。', 'Please choose what you need.'], keys: COUNTERS, answer: job })) astray++;
    if (!await called(s, '受付')) astray++;
    if (job === 'trash') {
      await s.blank('Ask about burnable rubbish.', '燃[も]える ごみ は ＿＿ です か 。', ['何曜日[なんようび]', '何歳[なんさい]', '何人[なんにん]'], '何曜日[なんようび]', 'What day is burnable rubbish?|曜日 is a day of the week.'); const [d, dEn, no] = s.vary('hall-day', [['月曜日[げつようび] と 木曜日[もくようび]', 'Monday and Thursday', ['火曜日[かようび] と 金曜日[きんようび]', '水曜日[すいようび] と 土曜日[どようび]']], ['火曜日[かようび] と 金曜日[きんようび]', 'Tuesday and Friday', ['月曜日[げつようび] と 木曜日[もくようび]', '水曜日[すいようび] と 土曜日[どようび]']]]);
      await s.say('受付', `${d} です 。 朝[あさ] 八時[はちじ] まで に 出[だ]して ください 。`, `${dEn}. Please put it out by eight in the morning.`, { hideEn: true }); await s.blank('Which days?', '燃[も]える ごみ は ＿＿ です 。', [d, ...no], d, `Burnable rubbish is on ${dEn}.|月 moon, 火 fire, 水 water, 木 tree, 金 gold, 土 earth.`);
      const [x, xEn, kind] = s.pick([['ペットボトル', 'a plastic bottle', '資源[しげん]'], ['新聞[しんぶん]', 'a newspaper', '資源[しげん]'], ['魚[さかな] の 骨[ほね]', 'fish bones', '燃[も]える']]); await s.blank(`Where does ${xEn} go?`, `${x} は ＿＿ ごみ です 。`, ['資源[しげん]', '燃[も]える', '大[おお]きい'], kind, `${xEn[0].toUpperCase() + xEn.slice(1)} is ${kind[0] === '資' ? 'recycling' : 'burnable'}.|資源 is a resource: things that get used again.`); return astray ? 'window' : 'trash';
    }
    if (job === 'library') {
      await s.blank('Ask for a library card.', '図書館[としょかん] の カード を ＿＿ です 。', ['作[つく]りたい', '食[た]べたい', '忘[わす]れたい'], '作[つく]りたい', "I'd like to get a library card.|Cards and accounts are things you 作る, make."); await s.say('受付', '一人[ひとり] 十冊[じゅっさつ] まで 、 二週間[にしゅうかん] 借[か]りられます 。', 'You can borrow up to ten books for two weeks.', { hideEn: true });
      await s.blank('How long can you keep them?', '＿＿ 借[か]りられます 。', ['二週間[にしゅうかん]', '二日間[ふつかかん]', '二年間[にねんかん]'], '二週間[にしゅうかん]', 'You can borrow them for two weeks.|冊 counts books, and 週間 counts weeks.');
    } else {
      await s.choose('Explain why you\'re here.', job === 'settled' ? [{ jp: '先週[せんしゅう] 引[ひ]っ越[こ]して 来[き]ました 。', en: 'I moved here last week.', v: 1, tone: 'good' }, { jp: '住所[じゅうしょ] を 変[か]えたい です 。', en: "I'd like to change my address.", v: 1, tone: 'good' }, { jp: '住所[じゅうしょ] が 嫌[きら]い です 。', en: "I don't like my address.", v: 0, tone: 'oops', note: 'They nod with sympathy. For changing it, say 変えたいです.' }] : [{ jp: '住民票[じゅうみんひょう] を 一枚[いちまい] お願[ねが]いします 。', en: 'One residence certificate, please.', v: 1, tone: 'good' }, { jp: '住民票[じゅうみんひょう] が 必要[ひつよう] です 。', en: 'I need a residence certificate.', v: 1, tone: 'good' }, { jp: '住民票[じゅうみんひょう] を 一匹[いっぴき] ください 。', en: 'One certificate (counted like a cat), please.', v: 0, tone: 'oops', note: '匹 is for small animals. Paper takes 枚.' }]);
    }
    const [y, yEn] = s.pick([['学生[がくせい]', 'student'], ['会社員[かいしゃいん]', 'office worker'], ['教師[きょうし]', 'teacher']]);
    if (!await s.form({ prompt: 'Fill in the application.', facts: ['You\'re applying yourself', `You're ${/^o/.test(yEn) ? 'an' : 'a'} ${yEn}`, 'Born in May'], rows: [['申請[しんせい] する 人[ひと]', 'Applicant', ['本人[ほんにん]', '家族[かぞく]', '友達[ともだち]'], '本人[ほんにん]'], ['職業[しょくぎょう]', 'Occupation', ['学生[がくせい]', '会社員[かいしゃいん]', '教師[きょうし]'], y], ['生[う]まれた 月[つき]', 'Month of birth', ['三月[さんがつ]', '五月[ごがつ]', '九月[くがつ]'], '五月[ごがつ]']] })) astray++;
    if (job === 'papers') await s.pay(300, { who: '受付' }); else await s.say('受付', 'はい 、 これ で 終[お]わり です 。', "All right, that's everything."); return astray > 1 ? 'window' : job;
  },
};

const MEALS = [['ラーメン', 'ramen', 780], ['カレーライス', 'curry and rice', 720], ['親子丼[おやこどん]', 'chicken and egg on rice', 850], ['天[てん]ぷら うどん', 'udon with tempura', 880], ['焼[や]き魚[ざかな] 定食[ていしょく]', 'grilled fish set meal', 950]];
const diner = {
  id: 'a-shokudo', title: '食堂[しょくどう]で お昼[ひる]', en: 'Lunch at the diner', place: 'Six tables, one cook, no English menu', scene: 'diner', icon: '食', level: 1,
  endings: {
    full: ['ごちそうさま！', 'That hit the spot', 'love', 'You drank the last of the broth. The cook saw, and nodded.'],
    seconds: ['おかわり！', 'Seconds', 'cheer', 'Extra rice is free here. You found out. They may change the rule.'],
    regular: ['いつもの？', 'The usual?', 'proud', 'The owner told you which dish they eat at home. That\'s how regulars are made.'],
    surprise: ['頼んでないけど…', 'Not what you ordered', 'surprised', 'It wasn\'t what you meant to order. It was the best thing on the menu.'],
    safe: ['抜きでお願い', 'Made just for you', 'happy', 'They made it fresh without the thing you can\'t eat. No fuss at all.'],
  },
  async play(s) {
    const n = s.pick([['一人[ひとり]', 'one'], ['二人[ふたり]', 'two'], ['三人[さんにん]', 'three']]), [m, mEn, price] = s.vary('diner-meal', MEALS), machine = s.theme === 'machine' || (s.theme !== 'order' && s.vary('diner-how', [true, false]));
    await s.say('店主', 'いらっしゃい ！ 何名[なんめい] 様[さま] です か 。', 'Welcome! How many people?'); await s.blank(`There ${n[1] === 'one' ? 'is' : 'are'} ${n[1]} of you.`, `＿＿ です 。`, ['一人[ひとり]', '二人[ふたり]', '三人[さんにん]'], n[0], `${n[1][0].toUpperCase() + n[1].slice(1)}, please.|People have their own counter: 一人, 二人, then 三人.`);
    let ok = true;
    if (machine) {
      await s.say('店主', '先[さき] に 食券[しょっけん] を 買[か]って ください 。', 'Please buy a meal ticket first.'); ok = await s.screen({ goal: `You want ${mEn}.`, line: ['アナウンス', 'メニュー を 選[えら]んで ください 。', 'Please choose from the menu.'], keys: MEALS.map(x => [x[0], x[1], x[0]]), answer: m, price: Object.fromEntries(MEALS.map(x => [x[0], x[2]])) }); await s.coins(price, `Put ${price} yen in the machine.`, { label: 'Buy the ticket' });
      if (s.chance(.5)) await s.choose('You give the ticket to the owner.', [{ jp: 'お願[ねが]いします 。', en: 'Here you are, please.', v: 1, tone: 'good' }, { jp: '大盛[おおも]り で お願[ねが]いします 。', en: 'A large portion, please.', v: 1, tone: 'good' }, { jp: 'これ は 切符[きっぷ] です 。', en: 'This is a train ticket.', v: 0, tone: 'okay', note: 'A meal ticket is 食券. The owner checks it for a platform number.' }]);
    } else {
      const free = s.chance(.45); await s.say('店主', 'ご注文[ちゅうもん] は お決[き]まり です か 。', 'Are you ready to order?');
      if (free) {
        const [f, fEn] = s.vary('diner-free', [['卵[たまご]', 'egg'], ['海老[えび]', 'shrimp'], ['肉[にく]', 'meat']]); await s.blank(`You can't eat ${fEn}. Ask about it.`, `これ に ${f} が ＿＿ か 。`, ['入[はい]って います', '乗[の]って います', '住[す]んで います'], '入[はい]って います', `Is there any ${fEn} in this?|入っている means it's in there.`); await s.say('店主', 'はい 、 入[はい]って います 。 抜[ぬ]き ましょう か 。', 'Yes, there is. Shall I leave it out?');
        await s.choose('What do you say?', [{ jp: `はい 、 ${f} 抜[ぬ]き で お願[ねが]いします 。`, en: `Yes, without the ${fEn}, please.`, v: 1, tone: 'good' }, { jp: '助[たす]かります 。 アレルギー な ので 。', en: "That would help. I'm allergic.", v: 1, tone: 'good' }, { jp: `はい 、 ${f} を たくさん 。`, en: `Yes, lots of ${fEn}.`, v: 0, tone: 'oops', note: 'The opposite of what you need! 抜き means without.' }]); await s.pay(price, { who: '店主' }); return 'safe';
      }
      const ask = await s.choose('You\'d like some help choosing.', [{ jp: 'おすすめ は 何[なん] です か 。', en: 'What do you recommend?', v: 'tip', tone: 'good' }, { jp: `${m} を お願[ねが]いします 。`, en: `The ${mEn}, please.`, v: 'order', tone: 'good' }, { jp: '何[なに] が 好[す]き です か 。', en: 'What do you like?', v: 'tip', tone: 'okay', note: 'The owner laughs and tells you. おすすめは？ is the usual question.' }]);
      if (ask === 'tip') { await s.say('店主', `今日[きょう] は ${m} が おいしい です よ 。`, `The ${mEn} is good today.`); await s.blank('That sounds good.', `じゃあ 、 それ ＿＿ お願[ねが]いします 。`, ['で', 'が', 'へ'], 'で', "Then I'll have that, please.|で picks one from the choices."); await s.pay(price, { who: '店主' }); return 'regular'; }
    }
    await s.act('meal'); await s.choose('Your food is here. What do you say?', [{ jp: 'いただきます 。', en: 'Said before eating.', v: 1, tone: 'good' }, { jp: 'わあ 、 おいしそう ！', en: 'Wow, that looks delicious!', v: 1, tone: 'good' }, { jp: 'ごちそうさま 。', en: 'Said after eating.', v: 0, tone: 'oops', note: "That's for after the meal. The owner reaches to take your bowl away." }]);
    const more = s.chance(.4) && await s.choose('Your rice is gone. Rice is free here.', [{ jp: 'すみません 、 ご飯[はん] の おかわり を お願[ねが]いします 。', en: 'Excuse me, more rice, please.', v: true, tone: 'good' }, { jp: 'もう お腹[なか] が いっぱい です 。', en: "I'm full.", v: false, tone: 'good' }]);
    if (!machine) await s.pay(price, { who: '店主' }); await s.blank('You leave, full and happy.', '＿＿ 。 おいしかった です 。', ['ごちそうさまでした', 'ただいま', 'いらっしゃいませ'], 'ごちそうさまでした', 'Thank you for the meal. It was delicious.|Say it to the cook on your way out.'); return !ok ? 'surprise' : more ? 'seconds' : 'full';
  },
};
export const ERRANDS = [koban, copier, diner, post, clinic, hall];
