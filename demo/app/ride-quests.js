// Getting around by bus. Every trip picks a different kind of bus, so which door, when to pay and where to tap have to be worked out again.
// Each level is its own story with its own language: a first bus ever, asking the way, tickets and top-ups, a skipped stop, a storm, a complaint.
// Same format as quests.js. How each kind of bus works is in ride-rules.js. L(english, japanese) is for what the learner reads.
import { BUSES, L, fareTo, fareBoard, steps } from './ride-rules.js';
import { plain } from './text.js';
import { SPOT } from './ride-art.js';
// One choice: what you say, what it means, how it lands, and why, in both languages.
export const O = (jp, en, tone, noteEn, noteJa, v = 0) => ({ jp, en, tone, v, note: noteEn && L(noteEn, noteJa) });
export const STOPS = [['市役所前[しやくしょまえ]', 'the city hall', 'City Hall'], ['病院前[びょういんまえ]', 'the hospital', 'Hospital'], ['中央公園[ちゅうおうこうえん]', 'the big park', 'Central Park'], ['図書館前[としょかんまえ]', 'the library', 'Library'], ['小学校前[しょうがっこうまえ]', 'the elementary school', 'Elementary School'], ['温泉入口[おんせんいりぐち]', 'the hot spring', 'Hot Spring'], ['港町[みなとまち]', 'the harbor', 'Harbor Town'], ['商店街[しょうてんがい]', 'the shopping street', 'Shopping Street'], ['美術館前[びじゅつかんまえ]', 'the art museum', 'Art Museum'], ['大橋[おおはし]', 'the big bridge', 'Big Bridge']];
export const stop = x => `${x[0]}=:${x[2]}`;
// How a stop is announced. Recorded voices say the name twice, drivers keep it short, and some buses only show it. At higher levels, y is a place on another line and z is the stop after, which have to be told apart from x.
export const CALLS = {
  easy: [x => [`次[つぎ] は 、 ${stop(x)} です 。`, `Next is ${x[2]}.`]],
  recorded: [x => [`次[つぎ] は 、 ${stop(x)} 、 ${stop(x)} です 。`, `Next is ${x[2]}, ${x[2]}.`], x => [`次[つぎ] は 、 ${stop(x)} です 。 お降[お]り=:getting off の 方[かた] は 、 ボタン で お知[し]らせ=:letting us know ください 。`, `Next is ${x[2]}. If you're getting off, please press the button.`], x => [`まもなく=:soon 、 ${stop(x)} 、 ${stop(x)} です 。`, `We'll soon be at ${x[2]}, ${x[2]}.`]],
  driver: [x => [`次[つぎ] 、 ${stop(x)} です 。`, `${x[2]} next.`], x => [`次[つぎ] は ${stop(x)} 。 降[お]りる 方[かた] 、 いらっしゃいます か 。`, `${x[2]} next. Is anyone getting off?`], x => [`はい 、 まもなく=:soon ${stop(x)} です よ 。`, `Right, ${x[2]} coming up.`]],
  screen: [x => [`次[つぎ] は 　 ${stop(x)}`, `Next: ${x[2]}`]],
  formal: [
    (x, y) => [`次[つぎ] は 、 ${stop(x)} でございます=:is (very polite) 。 ${stop(y)} 方面[ほうめん]=:direction へ お越[こ]し=:going (polite) の 方[かた] は 、 こちら で お乗[の]り換[か]え=:changing ください 。`, `Next is ${x[2]}. Passengers for ${y[2]}, please change here.`],
    x => [`まもなく=:soon 、 ${stop(x)} に 到着[とうちゃく] いたします=:do (humble) 。 お降[お]り=:getting off の 際[さい] は 、 お忘[わす]れ物[もの]=:things left behind の ない よう 、 ご注意[ちゅうい]=:take care ください 。`, `We will shortly arrive at ${x[2]}. Please make sure you have everything with you as you leave.`],
    (x, y, z) => [`道路[どうろ] 混雑[こんざつ]=:congestion の ため 、 到着[とうちゃく] が 遅[おく]れて=遅れる おります=:is (humble) 。 次[つぎ] は 、 ${stop(x)} 、 その 次[つぎ] は 、 ${stop(z)} に 停車[ていしゃ]=:stopping いたします=:do (humble) 。`, `We're running late because of heavy traffic. The next stop is ${x[2]}, followed by ${z[2]}.`],
  ],
};
const DOORS = { front: { v: 'front', kind: 'front', ja: '前[まえ] の ドア', en: 'Front door', at: SPOT.outFront }, mid: { v: 'mid', kind: 'mid', ja: '後[うし]ろの ドア', en: 'Back door', at: SPOT.outMid } };
const READER = { v: 'door', kind: 'reader', ja: 'ドア の 横[よこ]', en: 'The reader beside the door', at: SPOT.inMid }, BOX = { v: 'box', kind: 'box', ja: '運賃箱[うんちんばこ]', en: 'The fare box, by the driver', at: SPOT.inFront }, TICKET = { v: 'ticket', kind: 'ticket', ja: '整理券[せいりけん]', en: 'The ticket machine', at: SPOT.inMid }, CHANGE = { v: 'change', kind: 'change', ja: '両替[りょうがえ]', en: 'The change machine, on the fare box', at: SPOT.inFront }, NONE = { v: 'none', kind: 'sit', ja: '座[すわ]る', en: 'Just find a seat', at: SPOT.seat };

// What changes with the level. buses: which kinds turn up. calls: how stops are announced. stops: the furthest yours can be.
const PLAN = {
  NEW: { buses: ['city'], card: true, calls: 'easy', stops: [2], events: ['hello'] }, N5: { buses: ['city', 'temple', 'small'], stops: [2, 3], events: ['seat', 'ask', null] }, N4: { buses: ['country', 'temple'], stops: [2, 3], events: ['tell', 'stand', 'seat'] },
  N3: { buses: ['cash', 'country'], stops: [3], events: ['skip', 'late'] }, N2: { buses: ['country', 'city'], calls: 'formal', stops: [2, 3], events: ['pram', 'storm'] }, N1: { buses: ['city', 'temple'], calls: 'formal', stops: [2, 3], events: [null] },
};
// How each story opens: what Mike says about where you're going.
const OPEN = {
  NEW: g => [['バス で 行[い]きます=行く 。', "We're going by bus."], [`${stop(g)} で 降[お]ります=降りる 。`, `We get off at ${g[2]}.`]],
  N5: g => [['今日[きょう] は バス で 行[い]きましょう=行く 。', "Let's go by bus today."], [`${stop(g)} で 降[お]ります=降りる 。`, `We're getting off at ${g[2]}.`]],
  N4: g => [[`${stop(g)} に 行[い]きたい=行く ので 、 この バス に 乗[の]ろう=乗る と 思[おも]います=思う 。`, `I want to go to ${g[2]}, so I think we'll take this bus.`]],
  N3: g => [[`${stop(g)} まで は 、 電車[でんしゃ] より バス の 方[ほう] が 近[ちか]くて=近い 便利[べんり] らしい です よ 。`, `I hear the bus is closer and handier than the train for ${g[2]}.`]],
  N2: g => [[`天気[てんき] が 怪[あや]しい=:uncertain です ね 。 ${stop(g)} まで 、 無事[ぶじ]に=:safely 着[つ]ける=着く と いい んです が 。`, `The weather doesn't look good. I hope we get to ${g[2]} all right.`]],
  N1: g => [[`今度[こんど] こそ 、 ${stop(g)} まで 無事[ぶじ]に=:safely たどり着[つ]きたい=:want to make it です ね 。`, `This time I'd really like us to make it to ${g[2]}.`]],
};
const HELD = { card: { NEW: ['カード が あります 。', 'I have a card.'], N5: ['カード を 持[も]って=持つ います 。', 'I have my card.'], N3: ['カード の 残高[ざんだか]=:balance は 、 まだ ある はず です 。', 'There should still be money on the card.'] }, cash: { N5: ['今日[きょう] は 、 お金[かね] で 払[はら]います=払う 。', "We'll pay in cash today."], N3: ['小銭[こぜに]=:small change も 用意[ようい] して=する おきました=:did in advance 。', 'I got some small change ready, too.'] } };

const bus = {
  id: 'a-bus', title: 'バスで 行[い]こう', en: 'Get on the bus', place: 'Five kinds of bus, and a different story at each level', scene: 'bus', icon: '運', level: 1,
  levels: {
    NEW: L('Your very first bus. Mike shows you the door, the card reader and the button, one thing at a time.', '初[はじ]めて の バス です 。 ミケ と 一緒[いっしょ] に 乗[の]りましょう=乗る 。'),
    N5: L('One price for everyone, but some buses want it when you get on and some when you get off.', 'バス に よって=:depending on 、 先[さき] に 払[はら]います=払う 。 後[あと] で 払[はら]う バス も あります 。'),
    N4: L('A bus where the price grows as you go. Take a number, or tap twice, and ask the driver for help.', '遠[とお]く まで 行[い]く と 、 高[たか]く なる バス です 。 整理券[せいりけん] を 取[と]りましょう=取る 。'),
    N3: L('A country bus with a chatty driver, no recorded voice, and a stop that\'s closed today.', '運転手[うんてんしゅ]さん が 話[はな]す バス です 。 今日[きょう] は 、 止[と]まらない=止まる バス停[てい] が あります 。'),
    N2: L('A storm is coming. Read the notice, follow the formal announcements and help someone on board.', '強[つよ]い 風[かぜ] の 日[ひ] です 。 お知[し]らせ を 読[よ]んで=読む 、 乗[の]る バス を 決[き]めましょう=決める 。'),
    N1: L('The bus drove straight past you. Call the office, be firm and polite, then try again.', 'バス が 止[と]まって=止まる くれませんでした 。 電話[でんわ] で 、 丁寧[ていねい] に 伝[つた]えましょう=伝える 。'),
  },
  endings: {
    first: ['はじめてのバス', 'Your first bus', 'cheer', 'Door, card, seat, button, thank you. That\'s all there is to it, and now you know it.', 'ドア 、 カード 、 ボタン 。 全部[ぜんぶ] できました=できる ね 。'],
    smooth: ['ぴったり到着', 'Right where you wanted', 'proud', 'Right door, right button, right stop. Mike tried to thank the button as well.', 'いい ドア 、 いい ボタン 、 いい バス停[てい] でした 。'],
    twice: ['ピッ、そしてピッ', 'Beep on, beep off', 'cheer', 'One tap to get on and one to get off, and the bus worked out the rest.', '乗[の]る とき と 降[お]りる とき 、 二回[にかい] ピッ と しました=する 。'],
    ticket: ['整理券マスター', 'Master of the little ticket', 'proud', 'You took a number, found it on the board and paid just that. It feels a little like bingo.', '番号[ばんごう] を 見[み]て=見る 、 正[ただ]しく=正しい 払[はら]いました=払う 。 ビンゴ=:bingo みたい です ね 。'],
    exact: ['小銭の音', 'The sound of coins', 'happy', 'No card, no trouble. The coins rattled down the fare box, and the driver gave you a nod.', 'カード が なくて も 、 大丈夫[だいじょうぶ] です 。 小銭[こぜに]=:small change の いい 音[おと] が しました=する 。'],
    quiet: ['静かなバス', 'The quiet little bus', 'sleepy', 'No announcements at all, only words on a screen, and you still got off in the right place.', '声[こえ] は ありません でした 。 でも 、 画面[がめん]=:screen を 見[み]て=見る 、 降[お]りました=降りる 。'],
    helped: ['みんな親切', 'Everyone was so kind', 'love', 'You got a little mixed up, and half the bus helped. Somebody gave Mike a piece of candy.', '少[すこ]し 迷[まよ]いました=迷う が 、 みんな が 助[たす]けて=助ける くれました 。'],
    seat: ['どうぞ、どうぞ', 'No, please, have my seat', 'love', 'You stood the rest of the way and made someone\'s morning.', '席[せき] を どうぞ 。 とても 喜[よろこ]んで=喜ぶ くれました 。'],
    early: ['一つ手前で', 'One stop too soon', 'surprised', 'You got off early, and the walk went past a bakery. Mike says that was the plan.', '早[はや]く=早い 降[お]りました=降りる 。 でも 、 パン屋[や]さん を 見[み]つけました=見つける 。'],
    past: ['あら、通り過ぎた', 'Oh, was that it?', 'oops', 'Your stop went by. The next one had a sunny bench and three cats, so nobody minded walking back.', 'バス停[てい] を 過[す]ぎました=過ぎる 。 次[つぎ] の バス停[てい] に は 、 猫[ねこ] が 三匹[さんびき] いました 。'],
    detour: ['工事中につき', 'One stop further on', 'proud', 'Your stop was closed, the driver said so once, and you caught it. Nobody else did at first.', 'バス停[てい] が 使[つか]えません=使える でした 。 でも 、 運転手[うんてんしゅ]さん の 話[はなし] を よく 聞[き]きました=聞く 。'],
    storm: ['嵐の前に', 'Ahead of the storm', 'proud', 'You read the notice, took the right bus and got in just before the rain.', 'お知[し]らせ を 読[よ]んで=読む 、 雨[あめ] の 前[まえ] に 着[つ]きました=着く 。'],
    heard: ['伝わりました', 'They listened', 'proud', 'Firm, fair and polite. The next bus stopped, opened its doors, and the driver bowed.', '丁寧[ていねい] に 伝[つた]えた=伝える ので 、 きちんと 聞[き]いて=聞く もらえました=もらえる 。'],
  },
  async play(s) {
    const lv = PLAN[s.lv] ? s.lv : 'N5', plan = PLAN[lv], key = { country: 'country', cash: 'cash', screen: 'small' }[s.theme] || s.vary('bus-kind-' + lv, plan.buses.length > 1 ? plan.buses : [...plan.buses, ...plan.buses]), b = BUSES[key], card = plan.card || (b.tap ? s.vary('bus-pays-' + key, [true, false]) : false), way = steps(b, card);
    const line = s.shuffle(STOPS).slice(0, 7), on = s.pick([2, 3, 4]), no = s.pick(['3', '5', '12', '21', '46']), said = plan.calls || b.said, call = CALLS[said], driver = said === 'driver', voice = driver ? '運転手' : 'アナウンス', easy = lv === 'NEW';
    let many = s.pick(plan.stops), goal = line[many - 1], muddles = 0, kind = false, moved = false; const miss = ok => { if (!ok) muddles++; return ok; }, out = way.off === 'none' ? SPOT.inMid : SPOT.inFront, off = way.off === 'none' ? SPOT.outMid : SPOT.outFront, wait = b.door === 'front' ? SPOT.waitFront : SPOT.waitMid;
    s.at({ ...b, no, to: plain(line[5][0]) }); s.weather(lv === 'N2' ? 'evening' : s.pick(['sun', 'sun', 'evening'])); s.going(goal[0]); await s.scene('go-bus', { stand: wait, ms: 100 });
    if (lv === 'N1') miss(await this.complain(s, line));
    if (lv === 'N2') miss(await this.warning(s, line, goal));
    for (const [jp, en] of OPEN[lv](goal)) await s.say('ミケ', jp, en);
    await s.say('ミケ', ...(card ? HELD.card[lv] || HELD.card[lv < 'N4' ? 'N3' : 'N5'] : HELD.cash[lv] || HELD.cash[lv < 'N4' ? 'N3' : 'N5']));
    await s.scene('go-bus', { stand: wait, cls: 'coming', text: L('Here comes the bus.', 'バス が 来[き]ました=来る 。'), fx: 'bus-go', ms: 2300 });
    await s.scene('go-bus', { cls: 'standing open', text: L('The doors open.', 'ドア が 開[あ]きました=開く 。'), fx: 'bus-door', ms: 700 });
    if (easy) await s.signs({ prompt: L('Two signs on the bus. Which one means "way in"?', '乗[の]る ドア は どちら です か 。'), signs: s.shuffle([['busin', '入口[いりぐち]', 'Way in', 'in'], ['busout', '出口[でぐち]', 'Way out', 'out']]), answer: 'in' });
    miss(await s.tap({ prompt: L('Which door do you get on by? Look for 入口 on the bus.', '入口[いりぐち] は どこ です か 。'), answer: b.door,
      good: b.door === 'front' ? L('入口 is the way in. On buses like this, you get on at the front and off at the back.', '入口[いりぐち] は 、 乗[の]る ところ です 。 前[まえ] から 乗[の]って=乗る 、 後[うし]ろ から 降[お]ります=降りる 。') : L('入口 is the way in. On buses like this, you get on at the back and off at the front.', '入口[いりぐち] は 、 乗[の]る ところ です 。 後[うし]ろ から 乗[の]って=乗る 、 前[まえ] から 降[お]ります=降りる 。'),
      spots: [{ ...DOORS.front, note: L('That one says 出口, the way out. Two penguins are getting off, so you step aside and bow to each other.', 'そこ は 出口[でぐち] です 。 ペンギン=:penguin が 二人[ふたり] 、 降[お]ります=降りる 。') }, { ...DOORS.mid, note: L('That one says 出口, the way out. Someone with a very large leek is getting off. You let them pass.', 'そこ は 出口[でぐち] です 。 大[おお]きい ねぎ を 持[も]った=持つ 人[ひと] が 降[お]ります=降りる 。') }] }));
    await s.scene('go-busin', { cls: 'open', stand: b.door === 'mid' ? SPOT.inMid : SPOT.inFront, text: L('You climb aboard.', 'バス に 乗[の]りました=乗る 。'), fx: 'footsteps', ms: 700 });
    const event = s.vary('bus-event-' + lv, plan.events.length > 1 ? plan.events : [plan.events[0], plan.events[0]]); if (event === 'hello') await this.hello(s);
    await this.board(s, { b, key, card, way, miss, no: on });
    await s.scene('go-busin', { cls: 'moving', stand: SPOT.seat, bed: 'bus-ride', fx: 'bus-door', ms: 500 });
    await s.say('運転手', ...(easy ? ['はい 、 行[い]きます=行く よ 。', 'Right, off we go.'] : s.pick([['発車[はっしゃ]=:setting off します=する 。 おつかまり=:holding on ください 。', 'We\'re setting off. Please hold on.'], ['はい 、 発車[はっしゃ]=:setting off します=する 。 ご注意[ちゅうい]=:take care ください 。', 'Right, we\'re setting off. Take care, please.']])));
    for (let i = 0; i < 5; i++) {
      const x = line[i], [ja, en] = s.pick(call)(x, line[6], line[i + 1]), press = await s.stopcall({ who: voice, line: ja, en, sign: plain(x[0]), goal: goal[0], goalEn: goal[2], how: said });
      if (press && i < many - 1) { if (await this.early(s, x) === 'off') { await s.scene('go-busoff', { cls: 'going', stand: off, stop: plain(x[0]), fx: 'bus-go', bed: 'evening', ms: 900 }); return 'early'; } muddles++; }
      else if (press) break;
      else if (i === many - 1) { await this.missed(s, { b, card, way, miss, on, out, off, i: i + 1, line, goal }); return 'past'; }
      if (!i && event && this[event] && event !== 'hello') {
        const r = await this[event](s, { b, line, goal, many, voice, miss });
        if (event === 'skip') { moved = r; many++; goal = line[many - 1]; s.going(goal[0]); } else if (r) kind = true;
      }
    }
    if (said === 'screen') await s.scene('go-busin', { cls: 'moving pressed', text: L('The screen says 止まります: the bus will stop.', '画面[がめん]=:screen に 、 「 止[と]まります=止まる 」 と 出[で]ました=出る 。'), next: '止まります', ms: 1400 });
    else await s.say(voice, '次[つぎ] 、 止[と]まります=止まる 。', 'Stopping at the next stop.');
    if (event === 'stand') await this.up(s);
    await s.scene('go-busin', { cls: 'pressed open', stand: out, text: L('The bus stops, and the doors open.', 'バス が 止[と]まって=止まる 、 ドア が 開[あ]きました=開く 。'), fx: 'bus-door', ms: 700 });
    await this.pay(s, { b, card, way, miss, on, i: many - 1, at: goal });
    await s.say('運転手', 'ありがとうございました 。', 'Thank you.');
    if (easy) await s.choose(L('The driver thanked you. What do you say?', '何[なに] と 言[い]います=言う か 。'), [O('ありがとうございました 。', 'Thank you.', 'good', 'Lots of people thank the driver as they get off. The driver will be pleased.', '降[お]りる とき に 言[い]う と 、 運転手[うんてんしゅ]さん は 喜[よろこ]びます=喜ぶ 。'), O('いただきます 。', 'Let\'s eat!', 'oops', 'That\'s for before a meal. The driver checks their paws for crumbs.', 'それ は 、 ご飯[はん] の 前[まえ] に 言[い]います=言う 。')]);
    await s.scene('go-busoff', { cls: 'going', stand: off, stop: plain(goal[0]), fx: 'bus-go', bed: 'evening', ms: 900 });
    if (kind) return 'seat'; if (muddles > 1) return 'helped'; if (easy) return 'first'; if (lv === 'N1') return 'heard'; if (event === 'storm') return 'storm'; if (moved) return 'detour';
    return key === 'small' ? 'quiet' : key === 'cash' ? 'exact' : key === 'country' ? (card ? 'twice' : 'ticket') : 'smooth';
  },
  async hello(s) { await s.say('運転手', 'おはようございます 。', 'Good morning.'); await s.choose(L('The driver said good morning. What do you say back?', '何[なに] と 言[い]います=言う か 。'), [O('おはようございます 。', 'Good morning.', 'good', 'Just say it back. A small nod is fine, too.', '同[おな]じ 言葉[ことば] で 答[こた]えます=答える 。'), O('おやすみなさい 。', 'Good night.', 'oops', 'That\'s for bedtime. The driver looks at the sun, then at you.', 'それ は 、 寝[ね]る 前[まえ] に 言[い]います=言う 。')]); },
  // What happens at the door, which depends on the bus and on how you're paying.
  async board(s, { b, key, card, way, miss, no }) {
    if (way.on === 'tap') {
      const box = b.door === 'front'; miss(await s.tap({ prompt: L('You have your card. Where do you tap it?', 'カード を どこ に タッチ します=する か 。'), card: true, fare: box ? b.yen : 0, answer: box ? 'box' : 'door',
        good: box ? L(`You pay as you get on, so the reader is on the fare box. It's ${b.yen} yen however far you go.`, `乗[の]る とき に 払[はら]います=払う 。 どこ まで 行[い]って=行く も 、 ${b.yen}円[えん] です 。`) : L('This tap tells the bus where you got on. You\'ll tap again at the front when you get off.', '乗[の]る とき に 一回[いっかい] 、 降[お]りる とき に もう 一回[いっかい] 、 タッチ します=する 。'),
        spots: box ? [{ ...CHANGE, note: L('The change machine hums politely at your card. It only eats coins and bills.', 'それ は 、 お金[かね] を 細[こま]かく=細かい する 機械[きかい] です 。') }, BOX, { ...NONE, note: L('The driver gives a small cough. On this bus, you pay as you get on.', '運転手[うんてんしゅ]さん が 「 お客[きゃく]さん 」 と 言[い]いました=言う 。 先[さき] に 払[はら]います=払う 。') }] : [READER, { ...TICKET, note: L('The machine sticks out a little paper tongue. That ticket is for people paying cash.', '整理券[せいりけん] は 、 お金[かね] で 払[はら]う 人[ひと] の もの です 。') }, { ...NONE, note: L('The person behind you points at the reader by the door. The bus needs to know where you got on.', '後[うし]ろ の 人[ひと] が 、 ドア の 横[よこ] を 指[さ]しました=指す 。') }] }));
    } else if (way.on === 'ticket') {
      miss(await s.tap({ prompt: L('You\'re paying in cash. What do you do as you get on?', 'お金[かね] で 払[はら]います=払う 。 乗[の]る とき 、 何[なに] を します=する か 。'), answer: 'ticket', good: L(`You take a numbered ticket, 整理券. Yours says ${no}. It shows where you got on, so keep it safe.`, `整理券[せいりけん] は ${no}番[ばん] です 。 どこ で 乗[の]った=乗る か 、 分[わ]かります=分かる 。`),
        spots: [b.tap ? { ...READER, note: L('You hold a 100-yen coin to the reader. Nothing happens, but it was worth a try.', 'お金[かね] で タッチ しました=する が 、 何[なに]も 起[お]きません=起きる 。') } : { ...READER, kind: 'touch', ja: 'カード', en: 'Your card', note: L('There\'s a small sign: カードは使えません. This bus doesn\'t take cards at all. Plenty of country buses don\'t.', 'この バス で は 、 カード が 使[つか]えません=使える 。') }, TICKET, { ...NONE, note: L('A grandmother taps your arm and points at the little orange machine. Without a ticket, you might pay from the very first stop.', 'おばあさん が 、 小[ちい]さい 機械[きかい] を 指[さ]しました=指す 。 整理券[せいりけん] が ない と 、 高[たか]く なります=なる 。') }] }));
    } else if (way.on === 'pay') {
      await s.say('運転手', ...(key === 'small' ? ['おはようございます 。 どこ まで 乗[の]って=乗る も 、 百円[ひゃくえん] です よ 。', 'Good morning. It\'s 100 yen, however far you go.'] : [`${b.yen}円[えん] です 。 先[さき] に お願[ねが]いします=:please 。`, `That's ${b.yen} yen. You pay first, please.`]));
      await this.coins(s, b.yen, miss, b);
    } else miss(await s.tap({ prompt: L('You\'re on. What do you do now?', '乗[の]りました=乗る 。 次[つぎ] に 、 何[なに] を します=する か 。'), card, answer: 'none', good: L('Nothing yet. It\'s one price, and you pay when you get off, so just find a seat.', 'まだ 払[はら]いません=払う 。 この バス は 、 降[お]りる とき に 払[はら]います=払う 。'), hint: card ? L('Press what you\'d do. You can try your card on things, too.', '絵[え] を 押[お]してください=押す 。 カード も 使[つか]えます=使える 。') : undefined,
      spots: [{ ...BOX, note: L('The driver smiles. "あとでいいですよ。" You pay at the end on this bus.', '「 後[あと] で いい です よ 。 」 と 運転手[うんてんしゅ]さん が 言[い]いました=言う 。') }, NONE, { ...CHANGE, note: L('You could, but there\'s a line behind you. There\'s time for that at the next stop.', '後[うし]ろ に 人[ひと] が います 。 次[つぎ] の バス停[てい] で 両替[りょうがえ] しましょう=する 。') }] }));
  },
  // With only a 1,000-yen bill: some fare boxes give change, and the driver says so. Others don't, and the bill goes in the change machine first.
  async coins(s, yen, miss, { tap, change }) {
    const bill = s.vary('bus-note', [true, false]);
    if (bill && change) {
      await s.say('運転手', '千円札[せんえんさつ] は 、 そのまま 入[い]れてください=入れる 。 おつり が 出[で]ます=出る 。', 'Just put your 1,000-yen bill in. You get change.');
      miss(await s.tap({ prompt: L(`You only have a 1,000-yen bill, and it's ${yen} yen. Where does the bill go?`, `${yen}円[えん] です 。 千円札[せんえんさつ] を どこ に 入[い]れます=入れる か 。`), answer: 'box', good: L(`In it goes, and ${1000 - yen} yen comes back. This box gives change from a 1,000-yen bill. Many others don't.`, `おつり は ${1000 - yen}円[えん] です 。 おつり が 出[で]ない=出る バス も 多[おお]い です 。`), spots: [BOX, { ...CHANGE, note: L('The driver points at the fare box. This one gives change, so there\'s no need to break the bill first.', '運転手[うんてんしゅ]さん が 運賃箱[うんちんばこ] を 指[さ]しました=指す 。 おつり が 出[で]ます=出る 。') }] })); return;
    }
    if (bill) miss(await s.tap({ prompt: L(`You only have a 1,000-yen bill, and it's ${yen} yen. This box gives no change. What first?`, `${yen}円[えん] です 。 でも 、 千円札[せんえんさつ]=:1,000-yen bill しか ありません 。 この バス は 、 おつり が 出[で]ません=出る 。 先[さき] に 何[なに] を します=する か 。`), answer: 'change', good: L('You get a handful of mixed coins back, tens included, and now you can pay the exact fare. Do this while the bus is standing still.', '小銭[こぜに]=:small change に なりました=なる 。 バス が 止[と]まって=止まる いる とき に 両替[りょうがえ] します=する 。'), spots: [{ ...BOX, kind: tap ? 'box' : 'cashbox', note: L('The driver covers the slot with a paw. This fare box doesn\'t give change, so that would be an expensive ride.', '運転手[うんてんしゅ]さん が 止[と]めました=止める 。 おつり は 出[で]ません=出る 。') }, CHANGE] }));
    await s.coins(yen, L('Drop the exact fare in the fare box.', 'ちょうど の お金[かね] を 入[い]れてください=入れる 。'), { label: L('Put it in the box', '入[い]れる') });
  },
  async pay(s, { b, card, way, miss, on, i, at }) {
    if (way.off === 'none') return; const yen = b.fare === 'far' ? fareTo(on, on + i + 1) : b.yen;
    if (way.off === 'tap') return miss(await s.tap({ prompt: L('You\'re at the front, ready to get off. Where do you tap?', '降[お]ります=降りる 。 カード を どこ に タッチ します=する か 。'), card: true, fare: yen, answer: 'box', good: b.tap === 'twice' ? L(`The second tap. It works out how far you came and takes ${yen} yen.`, `二回目[にかいめ] の タッチ です 。 ${yen}円[えん] でした 。`) : L(`One tap as you leave, and ${yen} yen goes from your card.`, `降[お]りる とき に 、 一回[いっかい] だけ タッチ します=する 。 ${yen}円[えん] です 。`),
      spots: [{ ...CHANGE, note: L('The change machine has no idea what to do with a card. It gives you nothing, very politely.', 'それ は 両替[りょうがえ] の 機械[きかい] です 。 カード は 入[はい]りません=入る 。') }, BOX, { ...NONE, kind: 'off', ja: '降[お]りる', en: 'Just get off', at: SPOT.inFront, note: L('"お客さん、カード、カード！" The driver waves. Everyone has done this once.', '「 お客[きゃく]さん 、 カード 、 カード ！ 」 と 言[い]われました=言う 。') }] }));
    if (b.fare === 'far') miss(await s.fareboard({ no: on, board: fareBoard(on + i + 1), at })); await this.coins(s, yen, miss, b);
  },
  async missed(s, { b, card, way, miss, on, out, off, i, line, goal }) {
    await s.scene('go-busin', { cls: 'moving', text: L(`${goal[2]} goes past the window.`, `${stop(goal)} を 過[す]ぎました=過ぎる 。`), face: 'surprised', ms: 1300 }); await s.say('ミケ', 'あ 、 今[いま] の は … 。', 'Ah, wasn\'t that…?');
    await s.scene('go-busin', { cls: 'pressed open', stand: out, next: plain(line[i][0]), text: L('You get off at the next stop instead.', '次[つぎ] の バス停[てい] で 降[お]ります=降りる 。'), fx: 'bus-door', ms: 900 }); await this.pay(s, { b, card, way, miss, on, i, at: line[i] });
    await s.scene('go-busoff', { cls: 'going', stand: off, stop: plain(line[i][0]), fx: 'bus-go', bed: 'evening', ms: 900 });
  },
  async early(s, x) {
    await s.say('ミケ', `あれ ？ 次[つぎ] は ${stop(x)} です よ 。`, `Huh? The next one is ${x[2]}.`);
    return s.choose(L('You pressed the button a little too soon. The bus is slowing down.', 'ボタン を 早[はや]く=早い 押[お]して=押す しまいました 。 どう します=する か 。'), [
      O('すみません 、 間違[まちが]えました=間違える 。', 'Sorry, I made a mistake.', 'good', 'The driver says "はい、大丈夫ですよ" and carries on. It happens every day.', '「 はい 、 大丈夫[だいじょうぶ] です よ 。 」 よく ある こと です 。', 'stay'),
      O('ここ で 降[お]りて=降りる 、 歩[ある]きます=歩く 。', "I'll get off here and walk.", 'okay', "Why not? It's only a stop or two.", '近[ちか]い から 、 歩[ある]いて=歩く も 行[い]けます=行ける 。', 'off'),
    ]);
  },
  async seat(s) {
    await s.scene('go-busin', { cls: 'moving', stand: SPOT.priority, holds: 'stick', riders: ['rabbit', 'bear', '', 'shiba'], ms: 700, text: L('Someone with a walking stick gets on, and the seats are full.', '杖[つえ]=:walking stick を 持[も]った=持つ 人[ひと] が 乗[の]りました=乗る 。 席[せき] が ありません 。') });
    const r = await s.choose(L('You\'re sitting in a 優先席, a priority seat.', '優先席[ゆうせんせき]=:priority seat に 座[すわ]って=座る います 。'), [
      O('どうぞ 、 座[すわ]ってください=座る 。', 'Please, have a seat.', 'good', 'Short and friendly, with a small gesture at the seat.', '短[みじか]くて=短い 、 いい 言[い]い方[かた]=:way of saying it です 。', 'yes'),
      O('次[つぎ] で 降[お]ります=降りる から 、 どうぞ 。', "I'm getting off soon, so please.", 'good', 'A kind little fib. It makes it easy to say yes.', 'これ なら 、 相手[あいて] も 座[すわ]りやすい=:easy to sit です 。', 'yes'),
      O('いい 天気[てんき] です ね 。', "Nice weather, isn't it?", 'oops', 'They agree, and keep standing. Somebody else gives up their seat.', '「 そう です ね 。 」 でも 、 まだ 立[た]って=立つ います 。', ''),
    ]);
    await s.scene('go-busin', r ? { cls: 'moving', stand: SPOT.inMid, riders: ['rabbit', 'bear', 'shiba'], ms: 700, text: L('They sit down with a happy sigh.', 'うれしそう=:looking happy に 座[すわ]りました=座る 。') } : { cls: 'moving', stand: SPOT.priority, riders: ['shiba', 'bear', ''], ms: 700, text: L('The rabbit stands up instead.', 'うさぎ=:rabbit さん が 席[せき] を 譲[ゆず]りました=譲る 。') });
    return !!r;
  },
  async ask(s, { goal }) {
    await s.blank(L('You want to be sure. Ask the driver while the bus is standing.', '運転手[うんてんしゅ]さん に 聞[き]きましょう=聞く 。'), `すみません 。 この バス は ${stop(goal)} ＿＿ 行[い]きます=行く か 。`, ['まで', 'から', 'より'], 'まで', L(`Does this bus go as far as ${goal[2]}?|まで marks how far something goes.`, '「 まで 」 は 、 終[お]わり の 場所[ばしょ] です 。'));
    await s.say('運転手', ...s.pick([['はい 、 行[い]きます=行く よ 。', 'Yes, it does.'], ['はい 。 ボタン を 押[お]してください=押す ね 。', 'Yes. Press the button, please.']]));
  },
  async tell(s, { goal }) {
    await s.choose(L('You don\'t know this area. Ask the driver to tell you when you get there.', '初[はじ]めて の 町[まち] です 。 着[つ]いたら=着く 教[おし]えて=教える ほしい です 。'), [
      O(`${stop(goal)} に 着[つ]いたら=着く 、 教[おし]えて=教える もらえません か 。`, `Could you let me know when we get to ${goal[2]}?`, 'good', 'もらえませんか asks politely for a favor. Ask at a stop, not while the driver is driving.', '「 もらえません か 」 は 、 丁寧[ていねい] に 頼[たの]む 言葉[ことば] です 。'),
      O(`${stop(goal)} を 教[おし]えなさい=教える 。`, `Tell me ${goal[2]}.`, 'oops', 'なさい is how a parent talks to a child. The driver says "はい、先生！" and laughs.', '「 なさい 」 は 、 親[おや] が 子供[こども] に 使[つか]います=使う 。'),
      O(`${stop(goal)} は 、 知[し]って=知る います か 。`, `Do you know ${goal[2]}?`, 'okay', 'The driver does know it, of course. They guess what you mean.', '運転手[うんてんしゅ]さん は 、 もちろん 知[し]って=知る います 。'),
    ]);
    await s.say('運転手', 'いい です よ 。 近[ちか]く なったら=なる 言[い]います=言う ね 。 でも 、 ボタン も 押[お]してください=押す 。', "Sure. I'll say when we're close. Press the button as well, though.");
  },
  async stand(s, { voice }) { await s.say(voice, 'バス が 止[と]まる まで 、 席[せき] を 立[た]たないで=立つ ください 。', "Please don't leave your seat until the bus stops."); },
  async up(s) {
    await s.choose(L('The bus is still moving. What do you do?', 'バス は まだ 動[うご]いて=動く います 。 どう します=する か 。'), [
      O('止[と]まる まで 、 座[すわ]って=座る います 。', "I'll stay sitting until it stops.", 'good', "That's right. The driver waits for you, so there's no need to hurry.", '運転手[うんてんしゅ]さん は 待[ま]って=待つ くれます 。 急[いそ]がなくて=急ぐ も いい です 。'),
      O('すぐ に 立[た]ちます=立つ 。', "I'll get up right away.", 'okay', 'You end up hugging a pole, and the bear beside you. Next time, stay sitting.', '危[あぶ]ない です 。 次[つぎ] は 、 座[すわ]って=座る 待[ま]ちましょう=待つ 。'),
    ]);
  },
  // Your stop is closed, and the driver says so once. The next one along is yours now.
  async skip(s, { line, goal, many, miss }) {
    const to = line[many]; await s.say('運転手', `えー 、 この 先[さき] 工事[こうじ] を やって=やる いまして 、 ${stop(goal)} に は 止[と]まれない=:can't stop んです 。 一[ひと]つ 先[さき] の ${stop(to)} で 降[お]りて=降りる もらえます か 。`, `Um, there's road work up ahead, so I can't stop at ${goal[2]}. Could you get off one further on, at ${to[2]}?`, { hideEn: true });
    const got = await s.choose(L('Where will you get off now?', 'どこ で 降[お]ります=降りる か 。'), [
      O(`${stop(to)} で 降[お]ります=降りる 。`, `At ${to[2]}.`, 'good', '一つ先 means "one further on". Your stop has changed.', '「 一[ひと]つ 先[さき] 」 は 、 次[つぎ] の 一[ひと]つ と いう 意味[いみ] です 。', 1),
      O(`やっぱり=:after all ${stop(goal)} で 降[お]ります=降りる 。`, `At ${goal[2]} after all.`, 'okay', `止まれない means the bus can't stop there. The driver says it again, slowly: ${to[2]}.`, 'そこ に は 止[と]まれません=:can\'t stop 。 運転手[うんてんしゅ]さん が もう 一度[いちど] 言[い]って=言う くれました 。', 0),
    ]); miss(!!got); return true;
  },
  async late(s, { voice }) {
    await s.say(voice, 'すみません 、 事故[じこ] の 影響[えいきょう] で 道[みち] が 混[こ]んで=混む いて 、 十分[じゅっぷん] ほど 遅[おく]れて=遅れる います 。', "Sorry, the road's busy because of an accident, and we're about ten minutes late.", { hideEn: true });
    await s.choose(L('You\'re meeting a friend. What do you write to them?', '友達[ともだち] が 待[ま]って=待つ います 。 何[なに] と 送[おく]ります=送る か 。'), [
      O('道[みち] が 混[こ]んで=混む いて 、 十分[じゅっぷん] くらい 遅[おく]れそう=遅れる 。 ごめん ね 。', "The traffic's bad, so I'll be about ten minutes late. Sorry!", 'good', 'The reason, how long, and a sorry: everything they need.', '理由[りゆう] と 時間[じかん] が 分[わ]かる ので 、 いい です ね 。'),
      O('バス が 事故[じこ] に 遭[あ]った=:met with (an accident) 。', 'My bus was in an accident.', 'oops', "Your friend panics. The accident was somewhere else, and your bus is only stuck behind it.", '事故[じこ] は 、 この バス では ありません 。 友達[ともだち] が 心配[しんぱい] します=する 。'),
      O('十分[じゅっぷん] 前[まえ] に 着[つ]いた=着く よ 。', 'I got there ten minutes ago.', 'oops', 'Now your friend is looking for you behind every lamppost.', 'まだ 着[つ]いて=着く いません 。'),
    ]);
  },
  // N2: the notice at the stop, before anything moves.
  async warning(s, line, goal) {
    const end = line[6]; return s.notice({ rows: [['強風[きょうふう]=:strong winds に 伴[ともな]う 運行[うんこう]=:service の お知[し]らせ', 'Service notice: strong winds'], [`${stop(end)} 方面[ほうめん]=:direction の 便[びん]=:service は 、 風[かぜ] が 収[おさ]まる=:die down まで 、 運休[うんきゅう]=:not running いたします=:do (humble) 。`, `Services toward ${end[2]} are suspended until the wind dies down.`], [`${stop(goal)} を 経由[けいゆ]=:going via する 便[びん]=:service は 、 通常[つうじょう] どおり=:as usual 運行[うんこう]=:running して=する おります=:is (humble) 。`, `Services via ${goal[2]} are running as normal.`]],
      prompt: L(`You're going to ${goal[1]}. What does the notice say?`, `${stop(goal)} へ 行[い]きたい=行く です 。 お知[し]らせ に は 、 何[なん] と 書[か]いて=書く あります か 。`), answer: 'ok', good: L('運休 means not running, and 通常どおり means as usual. Your bus is fine.', '「 運休[うんきゅう] 」 は 休[やす]み 、 「 通常[つうじょう] どおり 」 は いつも と 同[おな]じ です 。'),
      options: s.shuffle([[`${stop(goal)} まで は 、 いつも どおり 走[はし]って=走る いる 。`, `Buses run as usual as far as ${goal[2]}.`, 'ok'], ['すべて の バス が 止[と]まって=止まる いる 。', 'All buses have stopped.', 'all'], [`${stop(end)} まで は 行[い]ける=行ける が 、 遅[おく]れて=遅れる いる 。`, `They go to ${end[2]}, but late.`, 'late']]) });
  },
  async storm(s, { voice }) {
    await s.say(voice, '台風[たいふう] 接近[せっきん]=:approach の ため 、 この 便[びん]=:service を もちまして=:with this 、 本日[ほんじつ] の 運行[うんこう]=:service を 終了[しゅうりょう] いたします=:do (humble) 。', 'Because of the approaching typhoon, this will be the last service today.', { hideEn: true });
    await s.choose(L('What does that mean for you?', 'つまり 、 どう いう こと です か 。'), [
      O('これ が 今日[きょう] の 最後[さいご] の バス だ 。', 'This is the last bus today.', 'good', 'をもちまして marks the point where something ends. So no buses back tonight.', '「 を もちまして 」 は 、 「 これ で 終[お]わり 」 と いう 意味[いみ] です 。'),
      O('この バス は 、 ここ で 止[と]まって=止まる しまう 。', 'This bus is going to stop right here.', 'oops', 'This one keeps going. It\'s the ones after it that won\'t run.', 'この バス は 走[はし]ります=走る 。 この 後[あと] の バス が ありません 。'),
      O('台風[たいふう] が 終[お]わった=終わる 。', 'The typhoon is over.', 'oops', '接近 means it\'s coming closer. Mike\'s cap comes down low.', '「 接近[せっきん] 」 は 、 近[ちか]づいて=近づく いる こと です 。'),
    ]);
  },
  async pram(s, { voice }) {
    await s.scene('go-busin', { cls: 'moving', holds: 'pram', riders: ['rabbit', '', 'bear', 'shiba'], ms: 700, text: L('Someone gets on with a baby in a stroller and two bags.', 'ベビーカー=:stroller の 人[ひと] が 乗[の]って=乗る きました 。 荷物[にもつ] も 多[おお]い です 。') });
    await s.say(voice, 'ベビーカー=:stroller や 車[くるま]いす=:wheelchair を ご利用[りよう]=:using (polite) の お客様[きゃくさま] に 、 場所[ばしょ] を お譲[ゆず]り=:giving up ください 。', 'Please make room for passengers with strollers and wheelchairs.');
    return !!(await s.choose(L('What do you say?', '何[なん] と 声[こえ] を かけます=かける か 。'), [
      O('よろしければ 、 お荷物[にもつ] お持[も]ち しましょう か 。', 'I can hold your bags, if you like.', 'good', 'よろしければ leaves them free to say no, and お持ちしましょうか is a humble offer.', '「 よろしければ 」 が ある と 、 断[ことわ]りやすい=:easy to refuse です 。', 1),
      O('荷物[にもつ] 、 持[も]って=持つ あげます 。', "I'll hold your bags for you.", 'okay', 'Kind, but てあげます sounds like you\'re doing them a big favor. ましょうか is softer.', '「 て あげます 」 は 、 少[すこ]し 偉[えら]そう=:high and mighty に 聞[き]こえます=聞こえる 。', 1),
      O('大変[たいへん] そう です ね 。', 'That looks like hard work.', 'okay', 'True, and they smile. An actual hand would be even nicer.', '気持[きも]ち は 伝[つた]わります=伝わる 。 手伝[てつだ]う と もっと いい です ね 。', 0),
    ]));
  },
  // N1: the bus went past. Call the office, say what happened, and keep everyone's dignity.
  async complain(s, line) {
    await s.scene('go-bus', { text: L('You were waiting at the stop, and the 10:15 drove right past.', 'バス停[てい] で 待[ま]って=待つ いた のに 、 十時[じゅうじ] 十五分[じゅうごふん] の バス は 止[と]まらず に 行[い]って=行く しまいました 。'), face: 'surprised', ms: 2200 });
    await s.say('電話', 'お電話[でんわ] ありがとうございます 。 バス 営業所[えいぎょうしょ]=:office でございます=:is (very polite) 。', 'Thank you for calling. This is the bus office.'); let ok = true; const c = v => { if (v !== 2) ok = false; };
    c(await s.choose(L('How do you begin?', 'どう 切[き]り出[だ]します=:bring it up か 。'), [
      O('恐[おそ]れ入[い]ります=:excuse me (very polite) 。 十時[じゅうじ] 十五分[じゅうごふん] の バス の 件[けん] で 、 お電話[でんわ] いたしました=:did (humble) 。', 'Excuse me. I\'m calling about the 10:15 bus.', 'good', 'You say what it\'s about before you say what went wrong, so they can look it up.', 'まず 用件[ようけん]=:what it\'s about を 伝[つた]える と 、 話[はなし] が 早[はや]い です 。', 2),
      O('バス が 止[と]まらなかった=止まる んです けど 。', "The bus didn't stop, actually.", 'okay', 'Clear, but it lands as an accusation. Naming the matter first, with の件で, is calmer.', '少[すこ]し 責[せ]める=:blame 感[かん]じ に なります=なる 。', 1),
      O('ちょっと 、 どう なって=なる る の ！', "Hey, what's going on over there!", 'oops', 'The line goes very quiet. They\'ll still help, but everyone\'s shoulders are up now.', '怒[おこ]る と 、 相手[あいて] は 話[はな]しにくく=:hard to talk なります=なる 。', 0),
    ]));
    await s.say('電話', 'さようでございます=:I see (very polite) か 。 どちら の 停留所[ていりゅうじょ] で お待[ま]ち=:waiting (polite) でした か 。', 'I see. Which stop were you waiting at?');
    if (!(await s.blank(L('Say it about yourself, humbly.', '自分[じぶん] の こと を 、 丁寧[ていねい] に 言[い]いましょう=言う 。'), `${stop(line[0])} で 、 ずっと ＿＿ が 、 バス は 止[と]まりません=止まる でした 。`, ['待[ま]って おりました', 'お待[ま]ち でした', '待[ま]たれて いました'], '待[ま]って おりました', L('I was waiting there the whole time, but the bus didn\'t stop.|おります is the humble いる, for yourself. お待ち and 待たれる would raise yourself up.', '「 おります 」 は 自分[じぶん] に 使[つか]います=使う 。 「 お待[ま]ち 」 は 相手[あいて] に 使[つか]います=使う 。')))) ok = false;
    await s.say('電話', '確認[かくにん] いたしました=:did (humble) ところ 、 乗務員[じょうむいん]=:driver が お客様[きゃくさま] に 気[き]づかず=気づく 、 通過[つうか] して=する しまった とのこと です 。 誠[まこと] に 申[もう]し訳[わけ]ございません=:we are very sorry 。', 'I checked, and the driver didn\'t notice you and drove past. We are very sorry.', { hideEn: true });
    c(await s.choose(L('They\'ve admitted it and said sorry. How do you close?', '謝[あやま]って=謝る もらいました 。 どう 締[し]めくくります=:finish か 。'), [
      O('事情[じじょう] は 分[わ]かりました=分かる 。 今後[こんご] 、 気[き] を つけて=つける いただける と 助[たす]かります=助かる 。', 'I understand. It would help if you could take care in the future.', 'good', 'いただけると助かります asks for change without an order. It\'s firm, and nobody loses face.', '相手[あいて] を 責[せ]めず=:without blaming に 、 お願[ねが]い を はっきり 伝[つた]えて=伝える います 。', 2),
      O('もう いい です 。', "Forget it.", 'okay', 'It ends the call, but it sounds hurt, and nothing will change.', '怒[おこ]って=怒る いる よう に 聞[き]こえます=聞こえる 。', 1),
      O('土下座[どげざ]=:bowing on the ground して=する ください 。', 'Get on your knees and apologize.', 'oops', 'Demanding that is never all right, and can even be a crime. Mike hides behind the bus schedule.', 'それ は やりすぎ=:going too far です 。 犯罪[はんざい] に なる こと も あります 。', 0),
    ]));
    await s.say('電話', '貴重[きちょう] な ご意見[いけん] 、 ありがとうございます 。 次[つぎ] の 便[びん]=:service に は 、 必[かなら]ず お乗[の]り いただけます=:you can (polite) 。', "Thank you for telling us. You'll definitely be able to board the next one."); return ok;
  },
};
export const RIDES = [bus];
