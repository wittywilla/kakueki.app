// How people pay at a machine: what the signs say, what each thing in a wallet can do, and the game "Will it take this?".
// Every machine is described the way makeMachine in vending-machine.js takes it: { coins, bills, ways, down }. The signs are worked out from that, so they're never wrong about the machine they're on.
import { ITEMS, WAYS } from './vending-machine.js';
const P = (en, ja) => ({ en, ja });
const S = (ids, hot) => ids.split(' ').map(id => ({ id, hot: hot.split(' ').includes(id) }));
const ok = (ja, en) => ({ t: [ja, en], ok: 1 }), no = (ja, en, e2, j2) => ({ t: [ja, en], note: P(e2, j2) });

// The mixes. Real machines vary just as much. None has a slot to put a card in: drink machines read cards by touch. Meal ticket machines can have one (TICKETS in vending-talks.js).
export const MIX = {
  coins: { bills: '', ways: [] }, cash: { ways: [] }, old: { bills: 'old', ways: [] }, ic: { ways: ['ic'] }, icE: { ways: ['ic', 'emoney'] }, oldE: { bills: 'old', ways: ['ic', 'emoney'] }, oldIc: { bills: 'old', ways: ['ic'] }, noBill: { bills: '', ways: ['ic', 'emoney'] },
  touch: { ways: ['ic', 'emoney', 'tap'] }, full: { ways: ['ic', 'emoney', 'tap', 'qr'] }, scan: { ways: ['scan'] }, app: { ways: ['app'] }, oldApp: { bills: 'old', ways: ['app'] },
  cashless: { coins: false, bills: '', ways: ['ic', 'emoney', 'tap', 'qr'] }, tapOnly: { coins: false, bills: '', ways: ['tap'] }, codeOnly: { coins: false, bills: '', ways: ['qr'] }, down: { ways: ['ic', 'emoney'], down: true },
};
export const mix = id => ({ coins: true, bills: 'both', down: false, ...MIX[id] });
// One line for each sign on the machine. cash: about coins and bills. way: one of WAYS, with its mark.
const WAY = {
  ic: P('Transit IC cards', '交通系[こうつうけい] IC カード'), emoney: P('Other e-money cards', '電子[でんし]マネー'), tap: P('Contactless credit cards', 'クレジット カード の タッチ 決済[けっさい]'), chip: P('Credit cards you insert', 'クレジット カード を 挿入[そうにゅう]'),
  qr: P('Payment codes: show yours to the camera', 'コード 決済[けっさい] （ 画面[がめん] を 見[み]せる ）'), scan: P('Payment codes: scan the sticker with your phone', 'コード 決済[けっさい] （ スマホ で 読[よ]み取[と]る ）'), app: P('The maker\'s own app', '専用[せんよう] アプリ'),
};
const HOW = {
  cashless: P('Cashless only. There\'s nowhere to put money in.', 'お金[かね] を 入[い]れる 所[ところ] が ありません 。'), coins: P('Coins only. There\'s no bill slot.', 'お札[さつ] を 入[い]れる 所[ところ] が ありません 。'), nobill: P('Coins are fine, but there\'s no bill slot.', 'お札[さつ] を 入[い]れる 所[ところ] が ありません 。'), cash: P('Cash only. There\'s no card reader.', 'カード を タッチ する 所[ところ] が ありません 。'),
  old: P('The new bills don\'t work, only the older 1,000-yen bill.', '古[ふる]い 千円札[せんえんさつ] だけ 、 使[つか]えます=使える 。'), fresh: P('The new bills work too, but only 1,000-yen ones.', '新[あたら]しい お札[さつ] も 使[つか]えます=使える 。 千円札[せんえんさつ] だけ です 。'), down: P('There\'s a reader, but it\'s dark and has a note on it. Cash only for now.', 'タッチ する 所[ところ] は 、 今[いま] 、 使[つか]えません=使える 。'), out: P('Out of change. Use the exact amount.', 'お釣[つ]り が ありません 。 ちょうど の お金[かね] を 入[い]れて ください 。'),
};
export function signsOf({ coins = true, bills = 'both', ways = [], down = false, noChange = false }) {
  const on = down ? [] : ways, out = [], add = (sign, how, kind) => out.push({ sign, how: HOW[how], kind });
  if (!coins && !bills) add('キャッシュレス 専用[せんよう]', 'cashless', 'cash'); else if (down) add('調整中[ちょうせいちゅう] ・ 現金[げんきん] のみ', 'down', 'cash'); else if (!on.length) bills ? add('現金[げんきん] のみ', 'cash', 'cash') : add('硬貨[こうか] のみ', 'coins', 'cash'); else if (!bills) add('お札[さつ] は 使[つか]えません=使える', 'nobill', 'cash');
  if (bills === 'old') add('新紙幣[しんしへい] は 使[つか]えません=使える', 'old', 'cash'); else if (bills) add('新紙幣[しんしへい] 対応[たいおう]', 'fresh', 'cash'); if (noChange) add('つり銭[せん] 切[ぎ]れ', 'out', 'cash');
  for (const w of WAYS) if (on.includes(w)) out.push({ sign: WAY[w].ja, how: WAY[w], kind: w }); return out;
}
// The same signs in one short line, for an answer button: [Japanese, English].
const SHORT = { ic: ['交通系[こうつうけい] IC', 'transit IC'], emoney: ['電子[でんし]マネー', 'e-money'], tap: ['カード の タッチ 決済[けっさい]', 'contactless cards'], chip: ['カード 挿入[そうにゅう]', 'cards you insert'], qr: ['コード 決済[けっさい] （ 見[み]せる ）', 'code (show)'], scan: ['コード 決済[けっさい] （ 読[よ]み取[と]る ）', 'code (scan)'], app: ['専用[せんよう] アプリ', 'maker\'s app'] };
const CASH = { 'キャッシュレス 専用[せんよう]': 'Cashless only', '硬貨[こうか] のみ': 'Coins only', '現金[げんきん] のみ': 'Cash only' };
export function signLine(x) {
  const ja = [], en = [], coins = x.coins !== false, bills = x.bills ?? 'both', ways = x.down ? [] : x.ways;
  if (!coins && !bills) { ja.push('キャッシュレス 専用[せんよう]'); } else if (!ways.length) ja.push(bills ? '現金[げんきん] のみ' : '硬貨[こうか] のみ'); else if (!bills) { ja.push('お札[さつ] は 使[つか]えません=使える'); en.push('No bills'); }
  if (CASH[ja[0]]) en.push(CASH[ja[0]]); if (bills) { ja.push(bills === 'old' ? '新紙幣[しんしへい] は 使[つか]えません=使える' : '新紙幣[しんしへい] 対応[たいおう]'); en.push(bills === 'old' ? 'no new bills' : 'new bills OK'); }
  for (const w of ways) { ja.push(SHORT[w][0]); en.push(SHORT[w][1]); } return [ja.join(' ・ '), en.join(', ').replace(/^./, c => c.toUpperCase())];
}

// What people have with them. Cash first, then what's in ITEMS.
export const HAVE = {
  coin: P('A 500-yen coin', '500円玉[えんだま]'), bill: P('An older 1,000-yen bill', '前[まえ] の 千円札[せんえんさつ]'), fresh: P('A new 1,000-yen bill', '新[あたら]しい 千円札[せんえんさつ]'), ic: P('Transit IC card', '交通系[こうつうけい] IC カード'), emoney: P('E-money card', '電子[でんし]マネー の カード'),
  credit: P('Credit card with the contactless mark', 'タッチ マーク の ある クレジット カード'), plain: P('Credit card with no contactless mark', 'タッチ マーク の ない クレジット カード'), qr: P('Phone with a code payment app', 'コード 決済[けっさい] の アプリ が ある スマホ'), app: P('Phone with the maker\'s app', '専用[せんよう] アプリ の スマホ'), abroad: P('Phone bought outside Japan', '海外[かいがい] で 買[か]った=買う スマホ'),
};
// Short names, for the buttons below the machine.
export const TAG = { ic: P('IC card', 'IC カード'), emoney: P('E-money', '電子[でんし]マネー'), credit: P('Contactless card', 'タッチ できる=できる カード'), plain: P('No contactless', 'タッチ できない=できる カード'), qr: P('Payment app', 'コード 決済[けっさい]'), app: P('Maker\'s app', '専用[せんよう] アプリ'), abroad: P('Overseas phone', '海外[かいがい] の スマホ') };
export const takesIt = (x, id) => { const coins = x.coins !== false, bills = x.bills ?? 'both'; return id === 'coin' ? coins : id === 'bill' ? !!bills : id === 'fresh' ? bills === 'both' : !x.down && ITEMS[id].some(w => x.ways.includes(w)); };
// Why a machine won't take what you have, in words that point back to its signs.
export function whyNot(x, have) {
  const coins = x.coins !== false, bills = x.bills ?? 'both', id = have.find(h => h !== 'abroad') || have[0];
  if (!coins && !bills && ['coin', 'bill', 'fresh'].includes(id)) return P('キャッシュレス専用 means cashless only. There\'s no slot for coins or bills.', '「 キャッシュレス 専用[せんよう] 」 の 機械[きかい] で 、 お金[かね] を 入[い]れる 所[ところ] が ありません 。');
  if (!coins && !bills && id === 'plain') return P('There\'s no slot for coins, and your card has no contactless mark, so it can\'t be touched.', 'お金[かね] を 入[い]れる 所[ところ] が ありません 。 この カード は 、 タッチ も できません=できる 。');
  if (id === 'bill' || (id === 'fresh' && !bills)) return P('There\'s no bill slot on this one, so only coins go in.', 'この 機械[きかい] に は 、 お札[さつ] を 入[い]れる 所[ところ] が ありません 。');
  if (id === 'fresh') return P('新紙幣は使えません: this one doesn\'t take the new bills. Yours would slide back out.', '「 新紙幣[しんしへい] は 使[つか]えません=使える 」 と あります 。 新[あたら]しい お札[さつ] は 戻[もど]って きます=くる 。');
  if (!x.ways.length || x.down) return P('This one only takes cash. There\'s no reader to touch.', 'この 機械[きかい] は 、 現金[げんきん] だけ です 。');
  return { ic: P('The IC mark isn\'t on this one. A reader doesn\'t take every card.', '「 IC 」 の マーク が ありません 。 タッチ する 所[ところ] が あって も 、 全部[ぜんぶ] の カード が 使[つか]える わけ で は ありません 。'), emoney: P('It has a reader, but not the e-money mark. A reader doesn\'t take every card.', '電子[でんし]マネー の マーク が ありません 。 タッチ する 所[ところ] が あって も 、 全部[ぜんぶ] の カード が 使[つか]える わけ で は ありません 。'), credit: P('There\'s no credit card mark on this one.', 'クレジット カード の マーク が ありません 。'),
    plain: P('Your card has no contactless mark, and this machine only reads cards by touch.', 'この カード は タッチ できません=できる 。 この 機械[きかい] に は 、 カード を 入[い]れる 所[ところ] が ありません 。'), qr: P('There\'s no code payment mark on this one.', 'コード 決済[けっさい] の マーク が ありません 。'), app: P('Your app only works with machines that show its own mark.', '専用[せんよう] アプリ の マーク が ありません 。'), abroad: P('Your phone can\'t talk to this kind of reader.', 'この スマホ は 、 ここ で は 使[つか]えません=使える 。') }[id];
}

// ---- Will it take this? ----
// pick: you have these things, and one of three machines takes one of them. try: a machine you can really use. what: something comes up, and you choose what to do.
const A = 'mizu ocha orange cola black cocoa corn milktea', B = 'black cocoa corn milktea';
const pick = (have, ask, is, ...others) => ({ type: 'pick', have, ask, is, others }), what = (sign, text, ask, opts) => ({ type: 'what', sign, text, ask, opts });
const use = (on, want, goal, purse, items, path) => ({ type: 'try', mix: on, slots: S(A, B), want, goal, purse, items, path }), DO = P('What do you do?', 'どう します か 。');
export const PAY = {
  NEW: [
    pick(['coin'], P('You have one 500-yen coin. Which machine can you use?', '500円玉[えんだま] が 一枚[いちまい] あります 。 どの 機械[きかい] が いい です か 。'), 'coins', 'cashless', 'tapOnly'),
    use('coins', 'mizu', P('Look at the signs. Then buy a water for 110 yen.', '機械[きかい] を 見[み]て ください 。 それから 、 110円[えん] の 水[みず] を 買[か]って ください 。'), [1000, 100, 10], [], [['in', 100], ['in', 10], ['press'], ['take']]),
    pick(['ic'], P('You only have a transit IC card. Which machine can you use?', 'IC カード だけ あります 。 どの 機械[きかい] が いい です か 。'), 'ic', 'coins', 'cash'),
    use('cashless', 'ocha', P('Buy a green tea. How can you pay here?', '緑茶[りょくちゃ] を 買[か]って ください 。 何[なに] で 払[はら]います=払う か 。'), [100, 100], ['ic'], [['press'], ['use', 'ic'], ['take']]),
    what(['paper', ['硬貨のみ']], null, P('What can you use here?', 'ここ で 何[なに] が 使[つか]えます=使える か 。'), [ok('100円[えん]', 'A 100-yen coin'), no('1000円[えん] の お札[さつ]', 'A 1,000-yen bill', '硬貨 means coins. のみ means "only".', '「 硬貨[こうか] のみ 」 は 、 「 硬貨[こうか] だけ 」 です 。'), no('カード', 'A card', '硬貨 means coins. のみ means "only".', '「 硬貨[こうか] のみ 」 は 、 「 硬貨[こうか] だけ 」 です 。')]),
  ],
  N5: [
    pick(['bill'], P('You have one older 1,000-yen bill. Which machine can you use?', '前[まえ] の 千円札[せんえんさつ] が 一枚[いちまい] あります 。 どの 機械[きかい] が 使[つか]えます=使える か 。'), 'cash', 'coins', 'noBill'),
    use('noBill', 'cola', P('Buy a cola. You have a bill and a card.', 'コーラ を 買[か]って ください 。 お札[さつ] と カード が あります 。'), [1000], ['ic'], [['press'], ['use', 'ic'], ['take']]),
    pick(['qr'], P('You have no cash, but your phone has an app that pays with codes. Which machine can you use?', '現金[げんきん] が ありません 。 スマホ に 、 コード 決済[けっさい] の アプリ が あります 。 どの 機械[きかい] が 使[つか]えます=使える か 。'), 'scan', 'icE', 'cash'),
    use('scan', 'cocoa', P('You only have 6 yen in coins. Buy a hot cocoa another way.', '財布[さいふ] に は 6円[えん] だけ です 。 ほか の 方法[ほうほう] で 、 温[あたた]かい ココア を 買[か]って ください 。'), [5, 1], ['qr'], [['scan', 'qr'], ['take']]),
    what(['paper', ['千円札のみ']], P('You have one 5,000-yen bill, and nothing else.', '持[も]って いる の は 、 五千円札[ごせんえんさつ] だけ です 。'), DO, [ok('コンビニ で 何[なに]か 買[か]って 、 お釣[つ]り を もらう', 'Buy something at a convenience store and use the change'), no('五千円札[ごせんえんさつ] を 入[い]れる', 'Put in the 5,000-yen bill', '千円札のみ means only 1,000-yen bills. Yours would come back.', '「 千円札[せんえんさつ] のみ 」 な ので 、 五千円札[ごせんえんさつ] は 戻[もど]って きます=くる 。'), no('機械[きかい] の 前[まえ] で 待[ま]つ', 'Wait in front of the machine', 'The machine won\'t change its mind.', '待[ま]って も 、 使[つか]えません=使える 。')]),
  ],
  N4: [
    pick(['fresh'], P('You only have a new 1,000-yen bill. Which machine can you use?', '新[あたら]しい 千円札[せんえんさつ] しか ありません 。 どの 機械[きかい] なら 使[つか]えます=使える か 。'), 'cash', 'old', 'coins'),
    use('old', 'orange', P('Buy an orange juice. Look at the sign by the bill slot first.', 'オレンジ ジュース を 買[か]って ください 。 先[さき] に 、 お札[さつ] を 入[い]れる 所[ところ] の シール を 見[み]て ください 。'), [['new', 1000], 100, 50], [], [['in', 100], ['in', 50], ['press'], ['take'], ['change']]),
    pick(['credit'], P('You want to pay with a contactless credit card. Which machine can you use?', 'クレジット カード の タッチ 決済[けっさい] で 払[はら]いたい=払う です 。 どの 機械[きかい] が 使[つか]えます=使える か 。'), 'touch', 'icE', 'old'),
    use('touch', 'black', P('You have two credit cards. Use the one that works here, and buy a black coffee.', 'クレジット カード が 二枚[にまい] あります 。 ここ で 使[つか]える 方[ほう] で 、 ブラック コーヒー を 買[か]って ください 。'), [], ['plain', 'credit'], [['press'], ['use', 'credit'], ['take']]),
    what(['paper', ['調整中', '現金のみ']], P('You were going to pay with a card. This note is on the reader, and the reader is dark.', 'カード で 払[はら]う つもり でした が 、 タッチ する 所[ところ] に この 紙[かみ] が はって あります 。'), DO, [ok('お金[かね] を 入[い]れて 買[か]う', 'Pay with cash'), no('カード を 何回[なんかい]も タッチ する', 'Touch the card again and again', '調整中 means it\'s out of use for now.', '「 調整中[ちょうせいちゅう] 」 は 、 「 今[いま] 、 使[つか]えません=使える 」 と いう 意味[いみ] です 。'), no('ほか の カード を タッチ する', 'Touch a different card', 'The reader itself is off, so no card will work.', 'どの カード でも 使[つか]えません=使える 。')]),
  ],
  N3: [
    pick(['emoney'], P('You have an e-money card that isn\'t a transit card. Which machine takes it?', '交通系[こうつうけい] で は ない 、 電子[でんし]マネー の カード を 持[も]って います 。 どの 機械[きかい] なら 使[つか]えます=使える か 。'), 'touch', 'ic', 'tapOnly'),
    use('down', 'corn', P('Buy a hot corn soup. Is the reader lit?', '温[あたた]かい コーンスープ を 買[か]って ください 。 読[よ]み取[と]り機[き] の ランプ は ついて います か 。'), [100, 50], ['ic'], [['in', 100], ['in', 50], ['press'], ['take'], ['change']]),
    pick(['abroad', 'coin'], P('You have a phone bought outside Japan and a 500-yen coin. Which machine will work?', '海外[かいがい] で 買[か]った=買う スマホ と 、 500円玉[えんだま] を 持[も]って います 。 どの 機械[きかい] なら 買[か]えます=買える か 。'), 'noBill', 'cashless', 'codeOnly'),
    use('ic', 'milktea', P('Two cards, one reader. Check the marks, then buy a hot milk tea.', 'カード が 二枚[にまい] あります 。 マーク を 確[たし]かめて=確かめる から 、 温[あたた]かい ミルクティー を 買[か]って ください 。'), [], ['credit', 'ic'], [['press'], ['use', 'ic'], ['take']]),
    what(['paper', ['このカードは', '使えません']], P('The mark on the reader matches your overseas card, but this is what the screen says.', '海外[かいがい] の カード です 。 機械[きかい] に 同[おな]じ マーク が ある のに 、 画面[がめん] に こう 出[で]ました=出る 。'), DO, [ok('現金[げんきん] で 払[はら]う か 、 別[べつ] の 機械[きかい] を 探[さが]す', 'Pay with cash, or look for another machine'), no('カード が 壊[こわ]れて いる と 考[かんが]えて 、 捨[す]てる', 'Decide the card is broken and throw it away', 'Please don\'t! Some machines just can\'t read cards from abroad.', '捨[す]てないで=捨てる ください 。 海外[かいがい] の カード を 読[よ]み取[と]れない=読み取れる 機械[きかい] も あります 。'), no('使[つか]える まで 、 強[つよ]く 押[お]しつける', 'Press it harder until it works', 'The machine has read it and said no. Pressing won\'t help.', '機械[きかい] は もう 断[ことわ]って います 。 押[お]して も 変[か]わりません=変わる 。')]),
  ],
  N2: [
    pick(['plain', 'coin'], P('Your credit card has no contactless mark, and you have a single 500-yen coin. Which machine lets you pay?', 'お手持[ても]ち の クレジット カード に は 、 タッチ 決済[けっさい] の マーク が ありません 。 ほか に は 、 500円玉[えんだま] が 一枚[いちまい] あります 。 どの 機械[きかい] なら 支払[しはら]えます=支払える か 。'), 'touch', 'cashless', 'tapOnly'),
    use('full', 'cocoa', P('Buy a hot cocoa. You have a card with no contactless mark, and a code payment app.', '温[あたた]かい ココア を 購入[こうにゅう] して ください 。 持[も]って いる の は 、 タッチ 非対応[ひたいおう] の カード と 、 コード 決済[けっさい] の アプリ です 。'), [], ['plain', 'qr'], [['press'], ['use', 'qr'], ['take']]),
    pick(['app'], P('You\'ve put a drink maker\'s own app on your phone. Which machine does it work with?', 'ある 飲料[いんりょう] メーカー の 専用[せんよう] アプリ を 入[い]れました=入れる 。 対応[たいおう] して いる 機械[きかい] は どれ です か 。'), 'app', 'full', 'scan'),
    use('oldApp', 'mizu', P('All you have in cash is a new bill. Find the way to pay that works, and buy a water.', '現金[げんきん] は 新[あたら]しい 千円札[せんえんさつ] だけ です 。 利用[りよう] できる=できる 方法[ほうほう] を 見[み]つけて 、 水[みず] を 購入[こうにゅう] して ください 。'), [['new', 1000]], ['app'], [['press'], ['use', 'app'], ['take']]),
    what(['paper', ['つり銭切れ']], P('You only have a 1,000-yen bill. There\'s a small shop next door.', '手元[てもと] に は 千円札[せんえんさつ] しか なく 、 隣[となり] に 小[ちい]さな 店[みせ] が あります 。'), P('How do you ask at the shop?', '店[みせ] の 人[ひと] に 、 どう 頼[たの]みます=頼む か 。'), [ok('すみません が 、 両替[りょうがえ] を お願[ねが]い できます=できる か 。', 'Excuse me, could you change this for me, please?'), no('両替[りょうがえ] して くれて=くれる 当然[とうぜん] です よ ね 。', 'You\'ll change this, of course.', 'A shop doesn\'t have to give change, so ask as a favor.', '店[みせ] に 両替[りょうがえ] の 義務[ぎむ] は ない の で 、 丁寧[ていねい] に 頼[たの]みましょう=頼む 。'), no('お釣[つ]り は 結構[けっこう] です 。', 'Keep the change.', 'That\'s for turning change down. You need some.', '「 結構[けっこう] です 」 は 、 ここ で は 断[ことわ]る 言葉[ことば] です 。')]),
  ],
  N1: [
    pick(['fresh', 'emoney'], P('You have a new bill and an e-money card that isn\'t a transit card. Which machine takes either of them?', '手元[てもと] に ある の は 、 新紙幣[しんしへい] の 千円札[せんえんさつ] と 、 交通系[こうつうけい] 以外[いがい] の 電子[でんし]マネー 。 いずれ か が 使[つか]える 機械[きかい] は どれ です か 。'), 'oldE', 'oldIc', 'tapOnly'),
    use('tapOnly', 'black', P('Buy a black coffee. Use the signs to work out how you can pay.', 'ブラック コーヒー を 購入[こうにゅう] して ください 。 何[なに] が 使[つか]える か は 、 表示[ひょうじ] から 判断[はんだん] して ください 。'), [500, 100], ['ic', 'credit'], [['press'], ['use', 'credit'], ['take']]),
    pick(['abroad', 'fresh'], P('You have a phone bought outside Japan and a new bill. Which machine can you count on?', '海外[かいがい] で 購入[こうにゅう] した=する スマホ と 新紙幣[しんしへい] が 手元[てもと] に あります 。 確実[かくじつ] に 買[か]える の は どれ です か 。'), 'cash', 'oldE', 'cashless'),
    use('oldIc', 'corn', P('Buy a corn soup. The reader doesn\'t take everything that looks as if it should fit.', 'コーンスープ を 購入[こうにゅう] して ください 。 読[よ]み取[と]り機[き] が あって も 、 すべて の カード に 対応[たいおう] して いる と は 限[かぎ]りません=限る 。'), [['new', 1000]], ['emoney', 'ic'], [['press'], ['use', 'ic'], ['take']]),
    what(['paper', ['海外発行のカードは', 'ご利用いただけない', '場合がございます']], P('You have a card issued outside Japan, with a mark that\'s on the reader.', '手元[てもと] に ある の は 、 読[よ]み取[と]り機[き] と 同[おな]じ マーク の 付[つ]いた=付く 、 海外[かいがい] 発行[はっこう] の カード です 。'), P('What does the sign tell you?', 'この 表示[ひょうじ] から わかる の は どれ です か 。'), [ok('使[つか]える 可能性[かのうせい] は ある が 、 ほか の 支払[しはら]い 方法[ほうほう] も 用意[ようい] した=する 方[ほう] が よい 。', 'It might work, but have another way to pay ready.'), no('海外[かいがい] 発行[はっこう] の カード は 一切[いっさい] 使[つか]えない=使える 。', 'No overseas cards work at all.', '場合がございます: it happens sometimes, not always.', '「 場合[ばあい] が ございます 」 は 、 必[かなら]ず そう なる と いう 意味[いみ] で は ありません 。'), no('マーク が 同[おな]じ なら 、 必[かなら]ず 使[つか]える 。', 'If the mark matches, it will always work.', 'That\'s exactly what the sign is warning you about.', 'マーク が 同[おな]じ でも 使[つか]えない=使える こと が ある 、 と いう 注意[ちゅうい] です 。')]),
  ],
};
