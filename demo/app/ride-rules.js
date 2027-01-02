// How getting around works: which door, when to pay, where to tap, and what it costs. Plain facts and sums, with nothing drawn here.
// Real systems differ from town to town, so these are patterns, never a particular company.
//
// Everything a learner reads comes twice: in English, and in Japanese simple enough for the level. See LEVELS.
export const L = (en, ja) => ({ en, ja });
// Each journey has its own story at each level. Newcomers get plenty of English, and anyone can turn it all off.
export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
// door: where you get on. pay: 'on' or 'off', when you pay. fare: 'flat' or 'far' (it grows with distance).
// change: the fare box gives change from a 1,000-yen bill. Without it, bills go in the change machine first.
// tap: 'once' where you pay, 'twice' getting on and off, or null when cards don't work. ticket: you take a numbered ticket if you pay cash.
export const BUSES = {
  city: { door: 'front', pay: 'on', fare: 'flat', yen: 210, tap: 'once', change: true, ticket: false, sign: '前[まえ]のり ・ 先払[さきばら]い', signEn: 'Get on at the front, pay first', paint: '#2F9A63', said: 'recorded' },
  temple: { door: 'mid', pay: 'off', fare: 'flat', yen: 230, tap: 'once', ticket: false, sign: '後[うし]ろのり ・ 後払[あとばら]い', signEn: 'Get on at the back, pay later', paint: '#A8497A', said: 'recorded' },
  country: { door: 'mid', pay: 'off', fare: 'far', tap: 'twice', ticket: true, sign: '後[うし]ろのり ・ 現金[げんきん] は 整理券[せいりけん] ・ IC は タッチ', signEn: 'Get on at the back. Cash: take a ticket. IC card: tap', paint: '#2B7BB0', said: 'driver' },
  cash: { door: 'mid', pay: 'off', fare: 'far', tap: null, ticket: true, sign: '後[うし]ろのり ・ 整理券[せいりけん] ・ 現金[げんきん] のみ', signEn: 'Get on at the back, take a ticket. Cash only', paint: '#C4702F', said: 'driver' },
  small: { door: 'front', pay: 'on', fare: 'flat', yen: 100, tap: null, ticket: false, sign: '前[まえ]のり ・ 先払[さきばら]い ・ 百円[ひゃくえん]', signEn: 'Get on at the front, pay first, 100 yen', paint: '#D9912B', said: 'screen' },
};
export const TRAMS = {
  flat: { door: 'mid', pay: 'off', fare: 'flat', yen: 180, tap: 'once', ticket: false, paint: '#3E8E5A' },
  first: { door: 'front', pay: 'on', fare: 'flat', yen: 170, tap: 'once', ticket: false, paint: '#A8497A' },
  far: { door: 'mid', pay: 'off', fare: 'far', tap: 'twice', ticket: true, paint: '#2B7BB0' },
};
// The fare from stop `from` to stop `at`, counted along the line from 1. It never goes down as you go further.
export const fareTo = (from, at) => 160 + Math.max(0, at - from - 1) * 40 + Math.floor(Math.max(0, at - from) / 3) * 10;
// The board at the front of the bus: one box for every ticket number given out so far.
export const fareBoard = at => Array.from({ length: Math.max(0, at - 1) }, (_, i) => ({ no: i + 1, yen: fareTo(i + 1, at) }));
// Half for children, rounded up to the next ten, as most buses do.
export const childFare = yen => Math.ceil(yen / 20) * 10;
// What someone has to do at each end. Used by the trip, the game and the tests, so they can't disagree.
export function steps(way, card) {
  const tap = card && way.tap;
  return { on: way.pay === 'on' ? (tap ? 'tap' : 'pay') : tap === 'twice' ? 'tap' : way.ticket && !tap ? 'ticket' : 'none', off: way.pay === 'on' ? 'none' : tap ? 'tap' : 'pay' };
}
// Airline rules for bags, checked on official pages in January 2027. They change, so the app always says to check.
// cabin: with you. hold: in the checked bag. no: neither.
export const BAG = {
  // An umbrella and a laptop may go either way, so they never come up as a question with one right answer. See EITHER.
  battery: ['モバイル バッテリー', 'power bank', 'cabin', 'A power bank never goes in a checked bag. Keep it with you, where you can see it.', '預[あず]けて=預ける は いけません 。 自分[じぶん] で 持[も]って=持つ いましょう 。'],
  scissors: ['はさみ', 'scissors', 'hold', 'Blades go in the checked bag.', '切[き]る 物[もの] は 預[あず]けます=預ける 。'],
  knife: ['ナイフ', 'knife', 'hold', 'Blades go in the checked bag.', '切[き]る 物[もの] は 預[あず]けます=預ける 。'],
  passport: ['パスポート', 'passport', 'cabin', 'You need it on the way, so keep it with you.', '途中[とちゅう] で 使[つか]います=使う 。 自分[じぶん] で 持[も]って=持つ いましょう 。'],
  laptop: ['ノート パソコン', 'laptop', 'cabin', 'Keep things with batteries with you. At security, you may be asked to take it out.', '電池[でんち] が ある 物[もの] は 、 自分[じぶん] で 持[も]って=持つ いましょう 。'],
  medicine: ['薬[くすり]', 'medicine', 'cabin', 'Keep medicine with you, in case your bag is late.', '大切[たいせつ] な 物[もの] は 、 自分[じぶん] で 持[も]って=持つ いましょう 。'],
  wallet: ['財布[さいふ]', 'wallet', 'cabin', 'Money and valuables stay with you.', '大切[たいせつ] な 物[もの] は 、 自分[じぶん] で 持[も]って=持つ いましょう 。'],
  fireworks: ['花火[はなび]', 'fireworks', 'no', "Fireworks can't fly at all.", '花火[はなび] は 、 飛行機[ひこうき] に 持[も]って=持つ 行[い]けません=行く 。'],
  gas: ['キャンプ の ガス', 'camping gas', 'no', "Camping gas can't fly at all.", 'ガス は 、 飛行機[ひこうき] に 持[も]って=持つ 行[い]けません=行く 。'],
  shampoo: ['大[おお]きい シャンプー', 'big bottle of shampoo', 'hold', 'On international flights, liquids with you have to be in containers of 100 ml or less.', '国際線[こくさいせん] で は 、 大[おお]きい シャンプー は 預[あず]けます=預ける 。'],
  bat: ['野球[やきゅう] の バット', 'baseball bat', 'hold', 'Long, hard things go in the checked bag.', '長[なが]くて=長い 硬[かた]い 物[もの] は 預[あず]けます=預ける 。'],
  umbrella: ['傘[かさ]', 'umbrella', 'cabin', 'An ordinary umbrella can come with you.', '普通[ふつう] の 傘[かさ] は 、 持[も]って=持つ いて も いい です 。'],
};
export const EITHER = ['umbrella', 'laptop'];
// When the story card runs low: what the driver says, and two ways to answer. Either way, 1,000 yen goes on and the trip carries on.
export const LOW = {
  say: ['残高[ざんだか]=:balance が 足[た]りない=足りる よう です 。 ここ で チャージ=:top up できます=できる よ 。', "It looks like there isn't enough on your card. You can top it up here."],
  ask: (has, fare) => L(`Your card has ${has} yen, and the fare is ${fare} yen. What do you say?`, `残高[ざんだか]=:balance は ${has}円[えん] 、 運賃[うんちん]=:fare は ${fare}円[えん] です 。 何[なん] と 言[い]います=言う か 。`),
  replies: [
    { jp: '千円[せんえん] 、 チャージ=:top-up を お願[ねが]いします 。', en: 'A 1,000-yen top-up, please.', tone: 'good', v: 1, note: L("A 1,000-yen bill goes in the fare box, and the driver does the rest. Ask while the bus is standing still. On a lot of buses, that's the only bill it takes.", '止[と]まって=止まる いる とき に 頼[たの]みます=頼む 。 千円札[せんえんさつ]=:1,000-yen bill だけ 使[つか]える=使える バス が 多[おお]い です 。') },
    { jp: 'カード 、 がんばって=頑張る 。', en: 'You can do it, card.', tone: 'oops', v: 0, note: L('The card does its best. The driver smiles and helps you add 1,000 yen.', 'カード は がんばりました=頑張る 。 でも 、 お金[かね] が 足[た]りません=足りる 。 運転手[うんてんしゅ]さん が 手伝[てつだ]って=手伝う くれました 。') },
  ],
};
