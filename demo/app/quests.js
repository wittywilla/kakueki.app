// Animated side quests. Each play() is a script: s draws, asks and remembers; the value returned is the ending.
// Japanese uses the course format: 食[た]べます. Lists marked "pick" change between visits, so no two trips are the same.
import { VENDING } from './vending-list.js';
import { ERRANDS } from './errands.js';
import { PEOPLE } from './people.js';
import { JOURNEYS } from './journey.js';
import { LIFE, LIFE_TRIPS } from './life-all.js';
import { ABROAD_QUESTS } from './abroad-quests.js';
import { MANNERS } from './manners-list.js';
import { OUTINGS } from './outing-list.js';
import { HEART } from './heart-list.js';
import { DAILY } from './daily.js';
import { STORIES } from './psa-sets.js';
import { FOOD } from './food-list.js';
import { GESTURES } from './gestures-list.js';
import { RIDES } from './ride-quests.js'; import { MORE_RIDES } from './ride-trips.js';
export const GOODS = {
  onigiri: ['お握[にぎ]り', 'rice ball', 160], sando: ['サンドイッチ', 'sandwich', 320], bento: ['お弁当[べんとう]', 'boxed lunch', 560], nikuman: ['肉[にく]まん', 'steamed pork bun', 180], melonpan: ['メロンパン', 'melon bread', 150],
  ocha: ['お茶[ちゃ]', 'green tea', 140], mizu: ['お水[みず]', 'water', 110], coffee: ['コーヒー', 'coffee', 130], purin: ['プリン', 'custard pudding', 180], ice: ['アイス', 'ice cream', 170], kasa: ['傘[かさ]', 'umbrella', 700],
  niku: ['豚肉[ぶたにく]', 'pork', 380], ninjin: ['人参[にんじん]', 'carrots', 150], tamanegi: ['玉[たま]ねぎ', 'onions', 180], jagaimo: ['じゃが芋[いも]', 'potatoes', 200], ruu: ['カレールー', 'curry roux', 250],
  tofu: ['豆腐[とうふ]', 'tofu', 90], hakusai: ['白菜[はくさい]', 'Chinese cabbage', 220], negi: ['ねぎ', 'long onions', 160], sakana: ['魚[さかな]', 'fish', 420], tamago: ['卵[たまご]', 'eggs', 260], gyunyu: ['牛乳[ぎゅうにゅう]', 'milk', 230], nori: ['海苔[のり]', 'seaweed', 300], gohan: ['ご飯[はん]', 'cooked rice', 200], ringo: ['りんご', 'apples', 280], choco: ['チョコレート', 'chocolate', 120],
};
const has = (b, k) => b.items.includes(k), name = k => GOODS[k][0], cap = t => t[0].toUpperCase() + t.slice(1);
// ---- pieces the trips are dealt from. s.vary deals each list like a pack of cards, so every version turns up before one repeats. ----
const SHOPS = {
  konbini: [
    { name: 'ミケマート 高円寺', band: '#2F9A63', scene: 'town', jp: '駅前[えきまえ] の コンビニ', en: 'the konbini by the station' },
    { name: 'ミケマート 海岸', band: '#2B7BB0', scene: 'sea', jp: '海[うみ] の 近[ちか]く の コンビニ', en: 'the konbini by the sea' },
    { name: 'ミケマート 山の駅', band: '#8A6A2F', scene: 'hill', jp: '山[やま] の コンビニ', en: 'the konbini in the hills' },
    { name: 'ミケマート 空港', band: '#6B5AA8', scene: 'sky', jp: '空港[くうこう] の コンビニ', en: 'the konbini at the airport' },
  ],
  supa: [
    { name: 'スーパー まるやま', band: '#C4402F', scene: 'town', jp: '家[いえ] の 近[ちか]く の スーパー', en: 'the supermarket near home' },
    { name: 'みなと市場', band: '#2B7BB0', scene: 'sea', jp: '海[うみ] の 近[ちか]く の スーパー', en: 'the supermarket by the harbor' },
    { name: 'さとやま青果', band: '#4F8A3C', scene: 'hill', jp: '山[やま] の 近[ちか]く の スーパー', en: 'the supermarket near the hills' },
    { name: '駅ビルマーケット', band: '#A8497A', scene: 'town', jp: '駅[えき] の 地下[ちか] の スーパー', en: 'the supermarket under the station' },
  ],
};
const TILLS = [{}, {}, {}, { only: 'cash' }, { only: 'cashless' }, { low: true }];
// Things that happen at a konbini till. Each may change the bill or the ending.
const TILL_TALK = {
  points: async s => {
    await s.say('店員', 'ポイント カード は お持[も]ちですか=:do you have (very polite)', 'Do you have a points card?'); const card = s.pick([true, false]);
    await s.blank(card ? 'You do have one. Finish the answer.' : "You don't have one. Finish the answer.", card ? 'はい 、 ＿＿ 。' : 'いえ 、 ＿＿ 。', card ? ['あります', 'います', 'です'] : ['ないです', 'いないです', 'だめです'], card ? 'あります' : 'ないです', card ? "Yes, I do.|います is for people and animals. A card takes あります." : "No, I don't.|いない is for people and animals. A card takes ない.");
  },
  chopsticks: async s => {
    await s.say('店員', 'お箸[はし] は 何膳[なんぜん]=:how many pairs お付[つ]けしますか=:shall I add (very polite)', 'How many pairs of chopsticks would you like?');
    await s.blank('There are two of you. Answer the clerk.', '＿＿ お願[ねが]いします 。', ['二膳[にぜん]', '二枚[にまい]', '二本[にほん]'], '二膳[にぜん]', 'Two pairs, please.|膳 counts pairs of chopsticks. 二本 would be two single sticks. If you forget, 二つ works too.');
  },
  hotsnack: async s => {
    const [n, ja, others] = s.pick([[1, '一[ひと]つ', ['一人[ひとり]', '一枚[いちまい]']], [2, '二[ふた]つ', ['二人[ふたり]', '二枚[にまい]']], [3, '三[みっ]つ', ['三人[さんにん]', '三枚[さんまい]']]]);
    await s.say('ミケ', 'いい 匂[にお]い です ね 。 肉[にく]まん も 食[た]べたい=食べる です 。', 'That smells good. I want a steamed bun too.');
    await s.blank(`Order ${n === 1 ? 'one steamed bun' : n + ' steamed buns'} from the case by the till.`, `肉[にく]まん を ＿＿ ください 。`, [ja, ...others], ja, `${n === 1 ? 'One steamed bun' : cap(['', '', 'two', 'three'][n]) + ' steamed buns'}, please.|つ counts most things you can hold when there's no special counter.`);
    await s.say('店員', 'かしこまりました=:certainly (very polite) 。 熱[あつ]い ので 気[き]をつけてください=:please be careful 。', "Certainly. It's hot, so please be careful."); return { cost: 180 * n, end: 'snack' };
  },
  coffee: async s => {
    const want = s.pick([{ jp: 'ホット', en: 'hot', no: 'アイス' }, { jp: 'アイス', en: 'iced', no: 'ホット' }]);
    await s.say('店員', 'コーヒー は ホット と アイス 、 どちら に なさいますか=:will you have (very polite)', 'Hot or iced coffee?');
    await s.blank(`You'd like it ${want.en}.`, `＿＿ の エム サイズ を お願[ねが]いします 。`, [want.jp, want.no, 'ハット'], want.jp, `A medium ${want.en} coffee, please.|Most konbini hand you a cup, and you fill it at the machine yourself.`);
    await s.say('店員', 'カップ を どうぞ 。 あちら の 機械[きかい] で お願[ねが]いします 。', "Here's your cup. Please use the machine over there."); return { cost: 130, end: 'coffee' };
  },
  parcel: async s => {
    await s.say('ミケ', 'すみません 、 この 荷物[にもつ] を 送[おく]りたい=送る です 。', "Excuse me, I'd like to send this parcel.");
    await s.say('店員', 'はい 。 ここ に 住所[じゅうしょ] と 名前[なまえ] を 書[か]いてください=書く 。', 'Of course. Please write the address and name here.');
    await s.choose('How do you ask when it arrives?', [{ jp: 'いつ 着[つ]きますか=着く', en: 'When will it arrive?', v: 1, tone: 'good' }, { jp: 'どこ に 着[つ]きますか=着く', en: 'Where will it arrive?', v: 2, tone: 'oops', note: 'どこ asks where. The clerk points at the address you just wrote.' }, { jp: 'だれ が 着[つ]きますか=着く', en: 'Who will arrive?', v: 3, tone: 'oops', note: 'だれ asks who. Nobody, the clerk hopes.' }]);
    await s.say('店員', 'あさって の 午前中[ごぜんちゅう]=:during the morning に 着[つ]きます=着く 。', "It'll arrive the morning after next."); return { cost: 900, end: 'parcel' };
  },
  receipt: async s => {
    await s.say('店員', 'レシート は ご利用[りよう]ですか=:will you use (very polite)', 'Would you like the receipt?');
    await s.choose("You don't need it.", [{ jp: 'いえ 、 大丈夫[だいじょうぶ] です 。', en: "No, I'm fine, thanks.", v: 1, tone: 'good' }, { jp: '要[い]りません=要る 。', en: "I don't need it.", v: 2, tone: 'okay', note: 'Correct, but a little blunt. 大丈夫です is softer.' }]);
  },
  toilet: async s => {
    await s.blank('You need the toilet. Ask politely.', 'すみません 、 トイレ を ＿＿ いい です か 。', ['借[か]りても', '買[か]っても', '書[か]いても'], '借[か]りても', "Excuse me, may I use your toilet?|借りる means borrow. In a shop you 'borrow' the toilet.");
    await s.say('店員', 'はい 、 どうぞ 。 奥[おく] の 右側[みぎがわ] です 。', "Yes, go ahead. It's at the back, on the right.");
  },
};
const FIND = { ocha: ['お茶[ちゃ]', 'the tea'], kasa: ['傘[かさ]', 'the umbrellas'], purin: ['プリン', 'the puddings'], tamago: ['卵[たまご]', 'the eggs'], nori: ['海苔[のり]', 'the seaweed'], gyunyu: ['牛乳[ぎゅうにゅう]', 'the milk'] };
const SPOTS = [['レジ の 前[まえ]', 'in front of the till', '前[まえ]'], ['入口[いりぐち] の 横[よこ]', 'beside the entrance', '横[よこ]'], ['棚[たな] の 上[うえ]', 'on top of the shelf', '上[うえ]'], ['一番[いちばん] 奥[おく]', 'right at the back', '奥[おく]']];
async function whereIs(s, keys) {
  const k = s.pick(keys), [w, en] = FIND[k], [spot, spotEn, key] = s.pick(SPOTS);
  await s.blank(`Ask where ${en} ${/milk|tea|seaweed/.test(en) ? 'is' : 'are'}.`, `すみません 、 ${w}=:${GOODS[k][1]} は ＿＿ です か 。`, ['どこ', 'いつ', 'だれ'], 'どこ', `Excuse me, where ${/milk|tea|seaweed/.test(en) ? 'is' : 'are'} ${en}?|どこ is where, いつ is when and だれ is who.`);
  await s.say('店員', `${spot} です 。`, `${cap(spotEn)}.`, { hideEn: true });
  await s.blank('Where did the clerk say?', `${w}=:${GOODS[k][1]} は ＿＿ に あります=ある 。`, [spot, ...s.shuffle(SPOTS.filter(x => x[2] !== key)).slice(0, 2).map(x => x[0])], spot, `${cap(en.replace(/^the /, ''))}: ${spotEn}.`);
}
const BAGS = async s => (await s.choose('What do you say?', [
  { jp: '大丈夫[だいじょうぶ] です 。', en: "I'm fine without.", v: 'no', tone: 'good', note: 'In a shop, 大丈夫です means "no, thank you".' },
  { jp: 'はい 、 一枚[いちまい] お願[ねが]いします 。', en: 'Yes, one please.', v: 'yes', tone: 'good', note: 'Flat things such as bags are counted with 枚. It adds 5 yen.' },
  { jp: '袋[ふくろ] です 。', en: 'It is a bag.', v: 'yes', tone: 'oops', note: 'That only tells the clerk what a bag is. The clerk gives you one, with great respect.' },
])) === 'yes';

// ---- the train trip ----
const DESTS = [
  { v: 'zoo', st: '上野[うえの]', en: 'Ueno', want: '動物園[どうぶつえん]', wantEn: 'the zoo', fare: 210, scene: 'town' }, { v: 'sea', st: '鎌倉[かまくら]', en: 'Kamakura', want: '海[うみ]', wantEn: 'the sea', fare: 940, scene: 'sea' },
  { v: 'books', st: '神保町[じんぼうちょう]', en: 'Jimbocho', want: '本屋[ほんや]', wantEn: 'the bookshops', fare: 180, scene: 'town' }, { v: 'hill', st: '高尾[たかお]', en: 'Takao', want: '山[やま]', wantEn: 'the mountains', fare: 580, scene: 'hill' },
  { v: 'temple', st: '浅草[あさくさ]', en: 'Asakusa', want: 'お寺[てら]', wantEn: 'the temple', fare: 250, scene: 'town' }, { v: 'tower', st: '押上[おしあげ]', en: 'Oshiage', want: '高[たか]い 塔[とう]=:tower', wantEn: 'the tall tower', fare: 320, scene: 'sky' },
  { v: 'food', st: '横浜[よこはま]', en: 'Yokohama', want: '中華街[ちゅうかがい]=:Chinatown', wantEn: 'Chinatown', fare: 490, scene: 'sea' }, { v: 'bath', st: '箱根[はこね]', en: 'Hakone', want: '温泉[おんせん]', wantEn: 'the hot springs', fare: 1270, scene: 'hill' },
];
export const FARES = DESTS.map(d => d.fare);
const OTHER = [['渋谷[しぶや]', 'Shibuya'], ['池袋[いけぶくろ]', 'Ikebukuro'], ['新宿[しんじゅく]', 'Shinjuku'], ['品川[しながわ]', 'Shinagawa']];
const TYPES = { local: ['各駅停車[かくえきていしゃ]', 'local', '各停'], semi: ['準急[じゅんきゅう]', 'semi-express', '準急'], express: ['急行[きゅうこう]', 'express', '急行'] };
export const TRAIN_TYPES = TYPES;
// Who's working at the station. They're all our own characters, and they each have a joke.
const CREW = [
  { id: 'penda', name: 'ペン田 係長', en: 'Section Chief Penda', jp: 'ペン田[だ] です 。 飛[と]べません=飛ぶ が 、 電車[でんしゃ] は 速[はや]い です よ 。', tr: "I'm Penda. I can't fly, but the trains are fast." },
  { id: 'penda', name: 'ペン田 係長', en: 'Section Chief Penda', jp: 'カード の 仕事[しごと] は しません=する 。 私[わたし] は 事務[じむ]=:office work です 。', tr: "I don't do cards. I'm in the office." },
  { id: 'ponkotsu', name: 'ポンコツ3号', en: 'Ponkotsu No. 3', jp: 'ポンコツ 3号[ごう] です 。 ピッ … あ 、 間違[まちが]えました=間違える 。', tr: 'I am Ponkotsu No. 3. Beep... oh, wrong beep.' },
  { id: 'ponkotsu', name: 'ポンコツ3号', en: 'Ponkotsu No. 3', jp: '私[わたし] は 新[あたら]しい ロボット です 。 昭和[しょうわ] から います=いる 。', tr: "I'm a brand-new robot. I've been here since the Shōwa era." },
  { id: 'maimai', name: 'マイマイ', en: 'Maimai the snail', jp: 'マイマイ=:snail です 。 急行[きゅうこう] が 大好[だいす]き です 。', tr: "I'm Maimai. I love express trains." },
  { id: 'maimai', name: 'マイマイ', en: 'Maimai the snail', jp: '急[いそ]いで=急ぐ 来[き]ました=来る 。 三日[みっか] かかりました=かかる 。', tr: 'I came in a hurry. It took three days.' },
  { id: 'tanuki', name: 'たぬき 駅長', en: 'Stationmaster Tanuki', jp: 'その 切符[きっぷ] 、 葉[は]っぱ=:leaf じゃない=:is not です よ ね 。', tr: "That ticket isn't a leaf, is it?" },
];
// Ways through the gates. Each says how you'll get out again at the other end.
const GATES = {
  tap: async s => { await s.act('gate'); return {}; },
  ticket: async (s, to) => {
    await s.say('ミケ', '今日[きょう] は 切符[きっぷ] を 買[か]います=買う 。', "Today I'm buying a paper ticket.");
    const paid = await s.ticket({ to: to.st, en: to.en, fare: to.fare, stops: s.shuffle(DESTS.filter(d => d !== to)).slice(0, 3) });
    if (s.chance(.4)) {
      await s.say('アナウンス', 'こちら は IC 専用[せんよう]=:only for です 。', 'This gate is for IC cards only.');
      await s.choose('Your paper ticket won\'t go in. What now?', [{ jp: 'となり の 改札[かいさつ] に 行[い]きます=行く 。', en: "I'll use the next gate.", v: 1, tone: 'good', note: 'Look for a gate with a ticket slot. More and more gates only take cards.' }, { jp: '切符[きっぷ] を 捨[す]てます=捨てる 。', en: "I'll throw the ticket away.", v: 2, tone: 'oops', note: "Keep it! You'll need it to get out, too. You find the right gate next to this one." }]);
    }
    await s.act('slot'); const kept = await s.choose('Your ticket pops out on the other side of the gate.', s.shuffle([{ jp: '切符[きっぷ] を 取[と]ります=取る 。', en: 'I take the ticket.', v: true, tone: 'good', note: "You'll need it again to get out." }, { jp: 'そのまま=:just as it is 行[い]きます=行く 。', en: 'I keep walking.', v: false, tone: 'oops', note: 'The ticket stays behind in the gate. That will matter later.' }]));
    return { ticket: true, kept, short: Math.max(0, to.fare - paid) };
  },
  low: async s => {
    s.balance(80); await s.act('stop'); await s.say('アナウンス', '残高[ざんだか]=:balance が 足[た]りません=足りる 。', "There isn't enough on your card.");
    const r = await s.choose('The gate closed in front of you. What now?', s.shuffle([{ jp: 'カード に チャージ します=する 。', en: "I'll top up my card.", v: 'charge', tone: 'good' }, { jp: '駅員[えきいん]さん に 聞[き]きます=聞く 。', en: "I'll ask the staff.", v: 'ask', tone: 'good' }, { jp: 'もう一度[いちど] タッチ します=する 。', en: "I'll tap again.", v: 'again', tone: 'oops', note: "Pin-pon! It closes again. The card still doesn't have enough on it." }]));
    if (r !== 'charge') { await s.say('ミケ', 'すみません 、 通[とお]れません=通る 。', "Excuse me, I can't get through."); await s.say('駅員', 'チャージ は あちら の 機械[きかい] で できます=できる よ 。', 'You can top up at the machine over there.'); }
    await s.charge(); await s.act('gate'); return {};
  },
  staff: async s => {
    await s.act('stop'); await s.say('駅員', 'どう しましたか=する', "What's the matter?");
    await s.blank('Tell the staff your card won\'t work.', 'カード が ＿＿ 。', ['使[つか]えません', '使[つか]いません', '作[つく]れません'], '使[つか]えません', "I can't use my card.|使えません is can't use. 使いません is don't use, which is a choice.");
    await s.say('駅員', '前[まえ] の 駅[えき] で 、 出[で]る 時[とき] に タッチ しましたか=する', 'Did you tap when you left the last station?');
    await s.choose("You forgot last time.", [{ jp: 'すみません 、 忘[わす]れました=忘れる 。', en: "Sorry, I forgot.", v: 1, tone: 'good' }, { jp: 'はい 、 忘[わす]れません=忘れる 。', en: "Yes, I won't forget.", v: 2, tone: 'oops', note: '忘れました is "I forgot". Staff work it out anyway.' }]);
    await s.say('駅員', '大丈夫[だいじょうぶ] です よ 。 直[なお]しました=直す 。 もう一度[いちど] タッチ してください=する 。', "No problem. I've fixed it. Please tap again."); await s.act('gate'); return {};
  },
  counter: async (s, to) => {
    await s.say('駅員', 'この 機械[きかい] は 今[いま] 使[つか]えません=使える 。 窓口[まどぐち]=:ticket counter へ どうぞ 。', "This machine isn't working right now. Please come to the counter.");
    await s.blank(`Buy one ticket to ${to.en}.`, `${to.st}=:${to.en} まで ＿＿ お願[ねが]いします 。`, ['一枚[いちまい]', '一人[ひとり]', '一本[いっぽん]'], '一枚[いちまい]', `One to ${to.en}, please.|Tickets are flat, so they're counted with 枚.`);
    await s.pay(to.fare, { who: '駅員', only: s.pick([undefined, 'cash']) }); await s.act('slot'); return { ticket: true, kept: true, short: 0 };
  },
};
// Things to do on the platform before the train.
const PLATFORM = {
  ask: async (s, to) => { await s.say('ミケ', `すみません 。 この 電車[でんしゃ] は ${to.st}=:${to.en} に 止[と]まりますか=止まる 。`, `Excuse me. Does this train stop at ${to.en}?`); await s.say('駅員', s.pick(['はい 、 止[と]まります=止まる よ 。', 'ええ 、 止[と]まります=止まる 。 三[みっ]つ目[め]=:the third one です 。']), 'Yes, it does.'); },
  time: async s => {
    const h = s.pick([9, 10, 11]), [m, r] = s.pick([['10分[ぷん]', '10'], ['15分[ふん]', '15'], ['20分[ぷん]', '20'], ['半[はん]', '30'], ['45分[ふん]', '45']]);
    await s.say('ミケ', 'すみません 、 次[つぎ] の 電車[でんしゃ] は 何時[なんじ] です か 。', 'Excuse me, what time is the next train?'); await s.say('駅員', `${h}時[じ]${m} です 。`, `At ${h}:${r}.`, { hideEn: true });
    const all = s.shuffle([['10分[ぷん]', '10'], ['15分[ふん]', '15'], ['20分[ぷん]', '20'], ['半[はん]', '30'], ['45分[ふん]', '45']].filter(x => x[1] !== r)).slice(0, 2); await s.blank('What time did they say?', '電車[でんしゃ] は ＿＿ に 来[き]ます=来る 。', [`${h}:${r}`, ...all.map(x => `${h}:${x[1]}`)], `${h}:${r}`, `The train comes at ${h}:${r}.|半 means half past.`);
  },
  delay: async s => {
    const n = s.pick(['5分[ふん]', '10分[ぷん]', '20分[ぷん]']); await s.say('アナウンス', `電車[でんしゃ] は ${n} 遅[おく]れて おります=:is (humble) 。 申[もう]し訳[わけ]ございません=:we are very sorry 。`, `The train is running ${n.split('分')[0]} minutes late. We're very sorry.`);
    await s.choose('What do you do?', [{ jp: 'ここ で 待[ま]ちます=待つ 。', en: "I'll wait here.", v: 1, tone: 'good' }, { jp: '友達[ともだち] に 連絡[れんらく] します=する 。', en: "I'll let my friend know.", v: 2, tone: 'good', note: 'For work or school, staff can also give you a 遅延証明書, a slip that says the train was late.' }, { jp: '歩[ある]いて 行[い]きます=行く 。', en: "I'll walk there.", v: 3, tone: 'okay', note: "It's a very long way. You turn back at the stairs." }]);
  },
  lunch: async s => {
    await s.say('ミケ', '駅[えき] の お弁当[べんとう] を 買[か]いましょう=買う 。', "Let's buy a station lunch."); await s.act('kiosk'); await s.say('店員', 'どれ に しますか=:will you have', 'Which one would you like?');
    await s.choose('Point to the one near the clerk.', [{ jp: 'それ を ください 。', en: 'That one, please.', v: 1, tone: 'good', note: 'それ is near the person you\'re talking to.' }, { jp: 'これ を ください 。', en: 'This one, please.', v: 2, tone: 'okay', note: 'これ is near you, so the clerk looks at your side of the counter first.' }]); await s.pay(s.pick([980, 1100, 1250])); await s.act('platform'); return 'lunch';
  },
  change: async (s, to) => {
    const [at, en] = s.pick([['新宿[しんじゅく]', 'Shinjuku'], ['品川[しながわ]', 'Shinagawa'], ['渋谷[しぶや]', 'Shibuya']]); await s.say('ミケ', `${to.st}=:${to.en} へ は どこ で 乗[の]り換[か]えますか=乗り換える`, `Where do I change for ${to.en}?`); await s.say('駅員', `${at}=:${en} で 乗[の]り換[か]えてください=乗り換える 。`, `Please change at ${en}.`, { hideEn: true });
    await s.blank('Where do you change?', '＿＿ で 乗[の]り換[か]えます=乗り換える 。', [at, ...[['新宿[しんじゅく]'], ['品川[しながわ]'], ['渋谷[しぶや]']].map(x => x[0]).filter(x => x !== at)], at, `I change at ${en}.`);
  },
};
const EXITS = [['北口[きたぐち]', 'the north exit'], ['南口[みなみぐち]', 'the south exit'], ['東口[ひがしぐち]', 'the east exit'], ['西口[にしぐち]', 'the west exit']];

const ALL = [
  {
    id: 'a-konbini', title: 'コンビニで お買[か]い物[もの]', en: 'A quick stop at the konbini', place: 'Four konbini, near and far', scene: 'konbini', icon: '買', level: 1,
    endings: {
      perfect: ['お買い物上手', 'Everything on the list', 'cheer', 'Mike got exactly what was needed. Smooth as a local.'],
      forgot: ['あれ？ 忘れた！', 'Something is missing', 'oops', 'Mike got home and opened the bag. Something from the list is still on the shelf.'],
      sweets: ['おやつの日', 'Dessert for dinner', 'love', 'The list was a suggestion. The sweets were a decision.'],
      melted: ['アイスが…', 'Warm ice cream', 'surprised', 'The hot lunch and the ice cream shared one bag. It is a drink now.'],
      wet: ['びしょびしょ', 'Soaked', 'oops', 'It was raining, and the umbrella stayed in the shop. Mike is now a very wet cat.'],
      exact: ['ぴったり賞', 'To the exact yen', 'proud', 'You paid the exact amount in coins. The clerk is quietly impressed.'],
      snack: ['ほかほか', 'Hot buns on the bench', 'love', 'The steamed buns never made it home. Neither did the paper they came in.'],
      coffee: ['コーヒーの時間', 'Coffee, your way', 'happy', 'You worked the machine by yourself. It smells wonderful, and so does Mike.'],
      parcel: ['荷物、出発！', 'Parcel on its way', 'proud', 'The parcel leaves tonight. You filled in a form in Japanese, and nobody had to help.'],
    },
    async play(s) {
      const shop = s.vary('konbini-shop', SHOPS.konbini), till = s.vary('konbini-till', TILLS); s.at(shop);
      const trip = s.vary('konbini-trip', [
        { jp: 'お腹[なか] が 空[す]きました=空く 。 昼[ひる]ご飯[はん] を 買[か]いましょう=買う 。', en: "I'm hungry. Let's buy lunch.", lists: [['bento', 'ocha'], ['onigiri', 'mizu'], ['sando', 'coffee'], ['bento', 'purin']] },
        { jp: '友達[ともだち] が うち に 来[き]ます=来る 。 甘[あま]い 物[もの] を 買[か]いましょう=買う 。', en: "A friend is coming over. Let's buy something sweet.", lists: [['purin', 'coffee'], ['melonpan', 'ocha'], ['ice', 'ocha']] },
        { jp: '雨[あめ] です 。 傘[かさ] が ありません=ある 。', en: "It's raining. I don't have an umbrella.", lists: [['kasa', 'nikuman'], ['kasa', 'onigiri']], rain: true },
        { jp: '今日[きょう] は とても 暑[あつ]い です 。 冷[つめ]たい 物[もの] が ほしい です 。', en: "It's very hot today. I want something cold.", lists: [['ice', 'mizu'], ['ocha', 'ice']] },
        { jp: '明日[あした] の 朝[あさ]ご飯[はん] を 買[か]います=買う 。', en: "I'm buying tomorrow's breakfast.", lists: [['melonpan', 'coffee'], ['sando', 'ocha'], ['onigiri', 'ocha']] },
      ]), list = s.pick(trip.lists);
      s.weather(trip.rain ? 'rain' : s.pick(['sun', 'evening']));
      await s.say('ミケ', `${shop.jp} に 来[き]ました=来る 。`, `Here we are at ${shop.en}.`); await s.say('ミケ', trip.jp, trip.en); await s.act('door');
      await s.say('店員', 'いらっしゃいませ 。', 'Welcome.');
      if (s.theme === 'where' || s.chance(.3)) await whereIs(s, list.filter(k => FIND[k]).length ? list.filter(k => FIND[k]) : ['ocha', 'purin']);
      const b = await s.shop({ list, shelf: ['onigiri', 'sando', 'bento', 'nikuman', 'melonpan', 'ocha', 'mizu', 'coffee', 'purin', 'ice', ...(trip.rain ? ['kasa'] : [])] });
      await s.act('counter'); await s.say('店員', '次[つぎ] の 方[かた]=:person (polite) 、 どうぞ 。', 'Next, please.'); await s.scan(b);
      let hot = false, extra = 0, end = null;
      if (has(b, 'bento')) { // the usual thing to have heated
        await s.say('店員', `${name('bento')}=:${GOODS.bento[1]} 、 温[あたた]めますか=:shall I heat it?`, `Shall I heat up the ${GOODS.bento[1]}?`);
        const r = await s.choose('What do you say?', [
          { jp: 'はい 、 お願[ねが]いします 。', en: 'Yes, please.', v: 'yes', tone: 'good' },
          { jp: 'いえ 、 大丈夫[だいじょうぶ] です 。', en: "No, I'm fine, thanks.", v: 'no', tone: 'good' },
          { jp: 'はい 、 元気[げんき] です 。', en: "Yes, I'm well.", v: 'odd', tone: 'oops', note: '元気です answers "How are you?" The clerk smiles and heats it anyway.' },
        ]);
        hot = r !== 'no'; if (hot) await s.act('microwave');
      }
      const first = { count: 'hotsnack', order: 'coffee', send: 'parcel', polite: 'toilet' }[s.theme] || s.vary('konbini-talk', ['points', 'hotsnack', 'coffee', 'parcel', 'toilet', 'chopsticks']);
      const r = await TILL_TALK[first](s); if (r) { extra += r.cost; end = r.end; }
      if (first !== 'points' && s.chance(.35)) await TILL_TALK.points(s);
      await s.say('店員', '袋[ふくろ] は ご利用[りよう]ですか=:will you use (very polite)', 'Would you like a bag?');
      const bag = await BAGS(s), paid = await s.pay(b.total + extra + (bag ? 5 : 0), till);
      if (s.chance(.3)) await TILL_TALK.receipt(s);
      await s.say('店員', 'ありがとうございました=ありがとうございます 。', 'Thank you very much.'); await s.act('leave'); await s.trash('wind');
      if (trip.rain && !has(b, 'kasa')) return 'wet';
      if (hot && has(b, 'ice')) return 'melted';
      if (list.some(k => !has(b, k))) return 'forgot';
      if (b.items.filter(k => ['purin', 'ice', 'melonpan'].includes(k)).length >= 3) return 'sweets';
      return paid === 'exact' ? 'exact' : end || 'perfect';
    },
  },
  {
    id: 'a-supa', title: 'スーパーで 晩[ばん]ご飯[はん]', en: 'Dinner from the supa', place: 'Four supermarkets around Tokyo', scene: 'supa', icon: '籠', level: 2,
    endings: {
      curry: ['カレーの夜', 'Curry night', 'cheer', 'The whole building can smell it. A neighbor asks for the recipe.'],
      nabe: ['あったか鍋', 'Hot pot weather', 'love', 'One pot, four bowls, no leftovers.'],
      breakfast: ['朝の定食', 'A proper breakfast', 'proud', 'Fish, eggs, rice and seaweed. Mike feels like an inn guest.'],
      picnic: ['おにぎり大会', 'A mountain of rice balls', 'cheer', 'You made twelve. Mike says he only had one. There are three left.'],
      cake: ['りんごのケーキ', 'Apple cake', 'love', 'It sank a little in the middle, so you filled the middle with chocolate.'],
      mystery: ['なぞの料理', 'Mystery stew', 'surprised', 'Some ingredients were missing, so Mike improvised. Nobody can say what this is.'],
      bargain: ['半額ハンター', 'Half-price hunter', 'proud', 'You heard the bell, found the sticker and still got everything. A true regular.'],
      over: ['お財布が軽い', 'A lighter wallet', 'oops', 'It all looked so good. The basket won and the budget lost.'],
      child: ['見つかった！', 'Found you!', 'love', 'The little one ran straight to their mom. She bowed so many times that Mike started bowing too.'],
    },
    async play(s) {
      const shop = s.vary('supa-shop', SHOPS.supa), till = s.vary('supa-till', TILLS); s.at(shop);
      const d = s.vary('supa-dish', [
        { v: 'curry', word: 'カレー', en: 'curry', list: ['niku', 'ninjin', 'tamanegi', 'jagaimo', 'ruu'] },
        { v: 'nabe', word: 'お鍋[なべ]', en: 'hot pot', list: ['tofu', 'hakusai', 'negi', 'niku'] },
        { v: 'breakfast', word: '朝[あさ]ご飯[はん]', en: 'breakfast', list: ['sakana', 'tamago', 'gohan', 'nori'] },
        { v: 'picnic', word: 'お握[にぎ]り', en: 'rice balls', list: ['gohan', 'nori', 'sakana'] },
        { v: 'cake', word: 'りんご の ケーキ', en: 'apple cake', list: ['ringo', 'tamago', 'gyunyu', 'choco'] },
      ]);
      const budget = s.pick([1500, 1700, 2000]); s.weather(s.pick(['evening', 'sun']));
      await s.say('ミケ', `${d.word} を 作[つく]りましょう=作る 。`, `Let's make ${d.en}.`); await s.say('ミケ', `${shop.jp} で 買[か]いましょう=買う 。`, `Let's shop at ${shop.en}.`);
      if (s.chance(.4)) await s.blank(`You have ${budget} yen. What is the word for the shop?`, `＿＿ で 材料[ざいりょう]=:ingredients を 買[か]います=買う 。`, ['スーパー', '図書館[としょかん]', '銀行[ぎんこう]'], 'スーパー', 'I buy the ingredients at the supermarket.|図書館 is a library and 銀行 is a bank.');
      await s.act('door');
      let sale = null, found = false; const shelf = ['niku', 'ninjin', 'tamanegi', 'jagaimo', 'ruu', 'tofu', 'hakusai', 'negi', 'sakana', 'tamago', 'gohan', 'nori', 'gyunyu', 'ringo', 'choco'];
      const event = { count: 'count', where: 'where', taste: 'taste', sale: 'sale', describe: 'child' }[s.theme] || s.vary('supa-event', ['sale', 'where', 'taste', 'child', 'sale', 'choose']);
      if (event === 'sale') {
        sale = s.pick(d.list.filter(k => GOODS[k][2] >= 150)); await s.act('sale');
        await s.say('店長', `ただ今[いま]=:right now から 、 ${name(sale)}=:${GOODS[sale][1]} が 半額[はんがく]=:half price です よ 。`, `Starting now, ${GOODS[sale][1]} half price!`);
        await s.blank('What did the staff just announce?', '半額[はんがく]=:half price は 、 ＿＿ と 同[おな]じ です 。', ['50% オフ', '20% オフ', '10% オフ'], '50% オフ', 'Half price is the same as 50% off.|半 is half, as in 半分. 額 is an amount of money.');
      } else if (event === 'where') await whereIs(s, d.list.filter(k => FIND[k]).length ? d.list.filter(k => FIND[k]) : ['tamago', 'gyunyu', 'nori']);
      else if (event === 'taste') {
        const [w, en] = s.pick([['りんご', 'apple'], ['豆腐[とうふ]', 'tofu'], ['魚[さかな]', 'fish']]); await s.say('店員', `こちら の ${w} 、 食[た]べて みて ください 。`, `Please try this ${en}.`);
        await s.choose('You try a piece. What do you say?', [{ jp: '美味[おい]しい です ね 。', en: 'This is delicious.', v: 1, tone: 'good' }, { jp: '少[すこ]し 甘[あま]い です ね 。', en: "It's a little sweet.", v: 2, tone: 'good', note: 'ね invites the other person to agree.' }, { jp: 'いただきました=いただく 。', en: 'I received it.', v: 3, tone: 'oops', note: "Before eating, say いただきます. Afterwards it's ごちそうさまでした." }]);
      } else if (event === 'child') {
        await s.act('lost'); await s.say('ミケ', 'あれ ？ 子供[こども] が 泣[な]いて います=いる 。', 'Oh? A child is crying.'); await s.say('子供', 'お母[かあ]さん が いません=いる 。', "I can't find my mom."); found = await s.choose('What do you do?', [{ jp: 'お母[かあ]さん は どこ です か 。', en: 'Where is your mom?', v: true, tone: 'good' }, { jp: '一緒[いっしょ] に お店[みせ] の 人[ひと] に 聞[き]きましょう=聞く 。', en: "Let's ask the staff together.", v: true, tone: 'good' }, { jp: '…', en: 'Keep shopping.', v: false, tone: 'okay', note: 'A member of staff has already seen them. Next time, try どうしましたか.' }]);
        if (found) { const [c, en] = s.pick([['赤[あか]い', 'red'], ['青[あお]い', 'blue'], ['白[しろ]い', 'white']]); await s.act('helper'); await s.say('店長', 'お母[かあ]さん は どんな 服[ふく] です か 。', 'What is your mom wearing?'); await s.act('hat', en); await s.blank(`She's wearing a ${en} hat.`, `＿＿ 帽子[ぼうし] を かぶって います=いる 。`, s.shuffle([['赤[あか]い'], ['青[あお]い'], ['白[しろ]い']]).map(x => x[0]), c, `She's wearing a ${en} hat.|Hats take かぶる, not 着る.`); await s.act('reunite'); } else { await s.act('helper'); await s.act('aisle'); }
      } else {
        const [a, en, bad] = s.pick([['大[おお]きい', 'bigger', '小[ちい]さい'], ['安[やす]い', 'cheaper', '高[たか]い'], ['新[あたら]しい', 'fresher', '古[ふる]い']]); await s.say('店員', 'こちら と こちら 、 どちら が いい です か 。', 'This one or this one, which would you like?'); await s.blank(`Ask for the ${en} one.`, `＿＿ 方[ほう]=:the one を ください 。`, [a, bad, 'きれい'], a, `The ${en} one, please.|方 picks one of two.`);
      }
      const b = await s.shop({ list: d.list, shelf, budget, sale });
      if (event === 'count' || (event !== 'where' && s.chance(.4))) {
        const [k, ok, bad] = s.pick([['ninjin', '三本[さんぼん]', ['三枚[さんまい]', '三人[さんにん]']], ['tamago', '六個[ろっこ]', ['六本[ろっぽん]', '六枚[ろくまい]']], ['sakana', '二匹[にひき]', ['二枚[にまい]', '二人[ふたり]']], ['ringo', '四個[よんこ]', ['四人[よにん]', '四枚[よんまい]']], ['negi', '二本[にほん]', ['二個[にこ]', '二人[ふたり]']]]);
        const what = { ninjin: 'three carrots', tamago: 'six eggs', sakana: 'two fish', ringo: 'four apples', negi: 'two long onions' }[k], why = ['ninjin', 'negi'].includes(k) ? '本 counts long things, such as carrots, bottles and umbrellas.' : k === 'sakana' ? '匹 counts small animals and fish.' : '個 counts small, compact things such as eggs and apples.';
        await s.say('店員', '何[なに] か お探[さが]しですか=:are you looking for (very polite)', 'Are you looking for something?'); await s.blank(`Ask for ${what}.`, `${name(k)}=:${GOODS[k][1]} を ＿＿ ください 。`, [ok, ...bad], ok, `${cap(what)}, please.|${why}`);
      }
      await s.act('counter'); await s.scan(b); await s.say('店長', '袋[ふくろ]=:bag は お持[も]ちですか=:do you have (very polite)', 'Do you have a shopping bag?');
      const bag = await s.choose('You brought your own bag. What do you say?', [
        { jp: 'はい 、 持[も]っています=持つ 。', en: 'Yes, I have one.', v: 'own', tone: 'good' },
        { jp: 'あ 、 あります=ある 。', en: 'Oh, I have one.', v: 'own', tone: 'good', note: 'Short and natural.' },
        { jp: '袋[ふくろ] を 買[か]いました=買う 。', en: 'I bought a bag.', v: 'buy', tone: 'okay', note: 'The clerk thinks you want one and adds 5 yen.' },
      ]);
      const total = b.total + (bag === 'buy' ? 5 : 0); await s.pay(total, { ...till, who: '店長' });
      await s.say('店長', 'またお越[こ]しくださいませ=:please come again 。', 'Please come again.'); await s.act('leave');
      if (d.list.some(k => !has(b, k))) return 'mystery'; if (total > budget) return 'over';
      return sale && has(b, sale) ? 'bargain' : found ? 'child' : d.v;
    },
  },
  {
    id: 'a-densha', title: '電車[でんしゃ]で お出[で]かけ', en: 'A day out by train', place: 'Eight places to go from Tokyo', scene: 'station', icon: '電', level: 1,
    endings: {
      zoo: ['動物園に到着', 'Panda day', 'love', 'You got off at the right stop. The panda is asleep. It is still perfect.'],
      sea: ['海だ！', 'Feet in the sea', 'cheer', 'Salt air, black kites overhead and very wet paws.'],
      books: ['本の街', 'Lost in the bookshops', 'proud', 'Three hours, five second-hand picture books, no regrets.'],
      hill: ['山のてっぺん', 'Top of the mountain', 'cheer', 'You walked up. Mike rode up in your bag and says it was exhausting.'],
      temple: ['大きなちょうちん', 'Under the great lantern', 'happy', 'You drew a fortune: 小吉, a little luck. Mike ate the rest of the rice crackers.'],
      tower: ['空の上', 'Above the clouds', 'surprised', 'The whole city, very small. Mike is sure he can see your house.'],
      food: ['おなかいっぱい', 'Full in Chinatown', 'love', 'One bun the size of your head. Then another, to be sure.'],
      bath: ['いい湯だな', 'A good soak', 'sleepy', 'Steam, cedar and a view of the valley. Mike minded your towel.'],
      kind: ['やさしい席', 'A kind seat', 'love', 'The grandmother told you about her cats all the way there, and gave you a mandarin orange.'],
      lunch: ['駅弁日和', 'Lunch with a view', 'cheer', 'Fields, a river, a tunnel, then fields again. The lunch was gone before the tunnel.'],
      asleep: ['終点です', 'End of the line', 'sleepy', 'The rocking was too cosy. The conductor wakes you gently at the last station.'],
      wrong: ['ここはどこ？', 'A town by accident', 'surprised', 'Wrong platform, wrong train, excellent ramen shop outside the station.'],
      past: ['通過します', 'Straight past it', 'oops', 'Your stop went by the window at full speed. You wave at it, and take the local back.'],
      lost: ['忘れ物センター', 'Lost and found', 'oops', 'Your bag traveled further than you did. Station staff have it, with a neat little label.'],
      noticket: ['切符がない！', 'No ticket, no exit', 'oops', 'The staff were kind about it, but you paid for that trip twice.'],
    },
    async play(s) {
      const to = s.vary('train-to', DESTS), crew = s.vary('train-crew', CREW); s.staff(crew); s.weather(s.pick(['sun', 'sun', 'evening', 'rain']));
      await s.say('ミケ', `今日[きょう] は ${to.want} へ 行[い]きたい=行く です 。`, `Today I want to go to ${to.wantEn}.`);
      await s.say('駅員', crew.jp, crew.tr);
      if (s.chance(.35)) await s.blank(`Say how you are going.`, '電車[でんしゃ] ＿＿ 行[い]きます=行く 。', ['で', 'を', 'が'], 'で', "I'm going by train.|で marks how you travel: 電車で, バスで. Walking is the exception: 歩いて.");
      const way = { ticket: 'ticket', charge: 'low', staff: 'staff' }[s.theme] || s.vary('train-gate', ['ticket', 'tap', 'low', 'staff', 'counter']), pass = await GATES[way](s, to);
      const event0 = { time: 'time', change: 'change', delay: 'delay' }[s.theme] || s.vary('train-platform', ['ask', 'lunch', 'time', 'delay', 'change', null]);
      const game = s.theme === 'types' || (!['time', 'change'].includes(s.theme) && s.vary('train-game', [true, false])); let lunch = false;
      if (game) {
        // One track, three kinds of train. Which of them stop where you're going?
        const last = s.pick(OTHER), reach = s.vary('train-reach', [1, 2, 1, 2, 3]); await s.act('platform');
        if (event0) lunch = (await PLATFORM[event0](s, to)) === 'lunch';
        const t = await s.trains({ to: to.st, en: to.en, end: last[0], endEn: last[1], reach });
        await s.act('ride'); if (!t.stops) { await s.say('車掌', `この 電車[でんしゃ] は ${TYPES[t.type][0]}=:${TYPES[t.type][1]} です 。 ${to.st}=:${to.en} に は 止[と]まりません=止まる 。`, `This is ${t.type === 'local' ? 'a' : t.type === 'semi' ? 'a' : 'an'} ${TYPES[t.type][1]} train. It doesn't stop at ${to.en}.`); await s.say('ミケ', 'あ ！ 降[お]りる 駅[えき] が … 。', 'Ah! There goes our stop.'); return 'past'; }
      } else {
        const others = s.shuffle(OTHER).slice(0, 2), trains = s.shuffle([{ to: to.st, en: to.en, right: true }, ...others.map(([a, b]) => ({ to: a, en: b }))]).map((t, i) => ({ ...t, track: i + 1 }));
        const track = trains.find(t => t.right).track, got = await s.board(trains, `You want ${to.en}. Which platform?`);
        if (got === track && event0) lunch = (await PLATFORM[event0](s, to)) === 'lunch';
        await s.act('train');
        if (s.chance(.4)) {
          await s.say('アナウンス', 'ドア が 閉[し]まります=閉まる 。 ご注意[ちゅうい]=:take care ください 。', 'The doors are closing. Please take care.');
          await s.choose('The doors are starting to close.', [
            { jp: '次[つぎ] の 電車[でんしゃ] を 待[ま]ちます=待つ 。', en: "I'll wait for the next one.", v: 'wait', tone: 'good', note: 'The next one comes in three minutes. Running for the doors is 駆け込み乗車, and every station asks you not to.' },
            { jp: '走[はし]ります=走る ！', en: "I'll run!", v: 'run', tone: 'okay', note: 'You made it, and the announcement was definitely about you. It is called 駆け込み乗車.' },
          ]);
        }
        await s.act('ride');
        if (got !== track) { await s.say('アナウンス', `次[つぎ] は 、 ${trains[got - 1].to}=:${trains[got - 1].en} です 。`, `Next stop, ${trains[got - 1].en}.`); await s.say('ミケ', 'あれ ？ 違[ちが]う 電車[でんしゃ] です 。', 'Huh? This is a different train.'); return 'wrong'; }
      }
      let kind = false; const event = s.vary('train-ride', ['granny', 'sleepy', 'rack', 'phone', 'crowd', 'visitor']);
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
        const nap = await s.choose('The seat is warm and the train is rocking.', [{ jp: '少[すこ]し 寝[ね]ます=寝る 。', en: "I'll sleep a little.", v: true, tone: 'okay' }, { jp: '音楽[おんがく] を 聞[き]きます=聞く 。', en: "I'll listen to music.", v: false, tone: 'good' }]);
        if (nap) { await s.act('nap'); await s.say('車掌', 'お客[きゃく]さん=:passenger 、 終点[しゅうてん]=:the last stop です よ 。', 'Excuse me, this is the last stop.'); return 'asleep'; }
      } else if (event === 'rack') await s.say('ミケ', 'かばん は 上[うえ] に 置[お]きました=置く 。', 'I put my bag up on the rack.');
      else if (event === 'phone') await s.choose('Your phone starts to ring, loudly.', [{ jp: 'すみません 、 後[あと] で かけます=かける 。', en: "Sorry, I'll call you back.", v: 1, tone: 'good', note: 'Whisper it and hang up. Phones stay on silent, which is called マナーモード.' }, { jp: 'もしもし ！ 元気[げんき] です か 。', en: 'Hello! How are you?', v: 2, tone: 'oops', note: 'The whole carriage now knows how your friend is. People don\'t take calls on trains.' }]);
      else if (event === 'crowd') await s.blank('The train is packed and you need to reach the door.', 'すみません 、 ＿＿ 。', ['降[お]ります', '乗[の]ります', '座[すわ]ります'], '降[お]ります', "Excuse me, I'm getting off.|降ります is all you need. People will make way.");
      else { await s.act('granny'); await s.say('おばあさん', `すみません 、 この 電車[でんしゃ] は ${to.st}=:${to.en} に 行[い]きますか=行く`, `Excuse me, does this train go to ${to.en}?`); await s.choose('You know this one!', [{ jp: 'はい 、 行[い]きます=行く よ 。', en: 'Yes, it does.', v: 1, tone: 'good', note: 'よ tells someone something they didn\'t know.' }, { jp: 'はい 、 行[い]きました=行く 。', en: 'Yes, it went.', v: 2, tone: 'oops', note: '行きました is the past. The train is still on its way.' }]); }
      const side = s.pick(['右[みぎ]', '左[ひだり]']), sideEn = side.startsWith('右') ? 'right' : 'left';
      await s.say('アナウンス', `次[つぎ] は 、 ${to.st}=:${to.en} 、 ${to.st}=:${to.en} 。 お出口[でぐち]=:exit は ${side} 側[がわ]=:side です 。`, `Next is ${to.en}. The exit is on the ${sideEn} side.`, { hideEn: true });
      await s.blank('Which side do the doors open?', 'お出口[でぐち]=:exit は ＿＿ 側[がわ]=:side です 。', ['右[みぎ]', '左[ひだり]'], side, `The exit is on the ${sideEn} side.|右 is right and 左 is left. Look inside: 右 has a mouth 口, 左 has 工.`);
      if (event === 'rack') {
        const took = await s.choose('The train is stopping. Anything else?', s.shuffle([{ jp: 'かばん を 取[と]ります=取る 。', en: 'I take my bag.', v: true, tone: 'good' }, { jp: 'すぐ 降[お]ります=降りる 。', en: 'I get straight off.', v: false, tone: 'oops', note: 'Your bag is waving from the luggage rack.' }]));
        if (!took) { await s.act('arrive'); await s.say('駅員', '忘[わす]れ物[もの] です か 。 大丈夫[だいじょうぶ] です よ 。', "Lost something? Don't worry."); return 'lost'; }
      }
      await s.trash('nobin'); s.at({ scene: to.scene }); await s.act('arrive'); await s.say('アナウンス', `${to.st}=:${to.en} です 。 ${to.st}=:${to.en} です 。`, `This is ${to.en}.`);
      // Getting out again
      if (s.chance(.5)) { const [ex, en] = s.pick(EXITS); await s.say('ミケ', `すみません 、 ${to.want} は どの 出口[でぐち] です か 。`, `Excuse me, which exit is it for ${to.wantEn}?`); await s.say('駅員', `${ex} です 。`, `${cap(en)}.`, { hideEn: true }); await s.blank('Which exit?', '＿＿ から 出[で]ます=出る 。', [ex, ...s.shuffle(EXITS.filter(x => x[0] !== ex)).slice(0, 2).map(x => x[0])], ex, `I leave by ${en}.|北 north, 南 south, 東 east, 西 west.`); }
      if (pass.ticket) {
        await s.act('exit');
        if (!pass.kept) { await s.say('駅員', '切符[きっぷ] は あります=ある か 。', 'Do you have your ticket?'); await s.blank('Explain what happened.', '切符[きっぷ] を ＿＿ 。', ['なくしました', '食[た]べました', '買[か]いません'], 'なくしました', 'I lost my ticket.|なくす is to lose something.'); await s.say('駅員', 'では 、 もう一度[いちど] お金[かね] を 払[はら]ってください=払う 。', "Then please pay the fare again."); await s.pay(to.fare, { who: '駅員' }); return 'noticket'; }
        if (pass.short) { await s.say('駅員', `あと ${pass.short}円[えん] です 。 精算[せいさん]=:fare adjustment を お願[ねが]いします 。`, `That's ${pass.short} yen more. Please pay the difference.`); await s.pay(pass.short, { who: '駅員', quiet: true }); }
      } else await s.out(to.fare);
      await s.say('ミケ', '着[つ]きました=着く ！', 'We made it!');
      return kind ? 'kind' : lunch ? 'lunch' : to.v;
    },
  },
  ...RIDES, ...MORE_RIDES, ...JOURNEYS, ...ERRANDS, ...PEOPLE, ...MANNERS, ...DAILY, ...STORIES, ...FOOD, ...GESTURES, ...OUTINGS, ...HEART, ...VENDING, ...ABROAD_QUESTS, ...LIFE,
];
// Lessons that lead straight into a trip, with the part that practices them.
export const TRIPS = {
  ...LIFE_TRIPS,
  'N5-03': ['a-supa', 'count', 'Ask for the right number of things'], 'N5-06': ['a-konbini', 'where', 'Ask where things are'], 'N5-07': ['a-densha', 'time', 'Ask when the next train comes'], 'N5-10': ['a-konbini', 'order', 'Order a coffee'], 'N5-12': ['a-supa', 'sale', 'Catch the half-price sale'], 'N5-13': ['a-supa', 'describe', 'Help a lost child'], 'N5-16': ['a-densha', 'types', 'Local or express? Pick your train'],
  'N5-19': ['a-supa', 'describe', 'Describe what someone is wearing'], 'N5-26': ['a-konbini', 'count', 'Order steamed buns by the number'], 'N5-27': ['a-supa', 'count', 'Use the right counter'], 'N5-30': ['a-densha', 'time', 'Hear the time of the next train'], 'N5-32': ['a-supa', 'describe', 'Describe what someone is wearing'], 'N5-33': ['a-konbini', 'order', 'Order a coffee'],
  'EK-01': ['a-konbini', 'send', 'Send a parcel from the konbini'], 'EK-02': ['a-supa', 'taste', 'Try a free sample'], 'EK-03': ['a-densha', 'ticket', 'Buy a paper ticket'], 'TK-06': ['a-densha', 'types', 'Local or express? Pick your train'], 'N4-04': ['a-densha', 'change', 'Find out where to change'], 'N4-09': ['a-konbini', 'polite', 'Ask a favour politely'], 'N4-26': ['a-densha', 'delay', "When the train's late"],
  'N5-18': ['a-clinic', 'sick', 'Tell the doctor what hurts'], 'N5-21': ['a-friends', 'fun', 'Have fun with friends'], 'N5-31': ['a-post', 'card', 'Buy stamps at the post office'], 'N5-34': ['a-koban', 'lost', 'Ask about something you lost'], 'N5-37': ['a-koban', 'way', 'Ask the way at the police box'], 'N5-08': ['a-hall', 'trash', 'Find out which day the rubbish goes out'], 'N5-11': ['a-manners', 'table', 'Good manners at the table'], 'N5-25': ['a-neighbours', 'visit', 'Greet the neighbors'], 'N5-14': ['a-friends', 'news', 'React to a friend\'s news'], 'N5-04': ['a-maps', 'way', 'Find your way with a map'], 'EK-04': ['a-maps', 'delay', 'Get around when there\'s a delay'], 'EK-05': ['a-shokudo', 'order', 'Order lunch at a diner'], 'EK-06': ['a-clinic', 'sick', 'See a doctor and pick up medicine'], 'TK-02': ['a-friends', 'news', 'React like a local'], 'TK-03': ['a-friends', 'plans', 'Make plans with a friend'], 'TK-04': ['a-office', 'drinks', 'Say no kindly'], 'TK-05': ['a-office', 'cowork', 'Help out at work'], 'N4-01': ['a-friends', 'plans', 'Make plans with a friend'], 'N4-02': ['a-office', 'first', 'Your first day at work'], 'N4-05': ['a-hall', 'library', 'Get a library card'], 'N4-07': ['a-clinic', 'sick', 'See a doctor'], 'N4-15': ['a-office', 'boss', 'Talk to your boss'], 'N4-16': ['a-office', 'phone', 'Answer the office phone'], 'N4-17': ['a-neighbours', 'small', 'Chat with a neighbor'], 'N4-21': ['a-office', 'leave', 'Take a day off'], 'N4-23': ['a-clinic', 'checkup', 'Go for a check-up'], 'N4-24': ['a-shokudo', 'machine', 'Buy a meal ticket'], 'N4-27': ['a-friends', 'gift', 'Give a birthday present'],
};

// How a price is read aloud, for amounts under 10,000 yen.
const D = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
export function yen(n) {
  const [a, b, c, d] = String(n).padStart(4, '0').split('').map(Number);
  const th = a ? ({ 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }[a] || D[a] + 'せん') : '', hu = b ? ({ 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[b] || D[b] + 'ひゃく') : '';
  return th + hu + (c ? (c === 1 ? '' : D[c]) + 'じゅう' : '') + (d === 4 ? 'よ' : D[d]) + 'えん';
}

export const QUESTS = ALL.filter(q => ["a-konbini","a-supa","a-densha","a-bus","a-tram","a-koban","a-shokudo","d-ramen","d-bakery","d-konbini","m-take","m-sign","g-hands","g-ok","v-buy","v-pay","k-remote","y-which","l-tap","l-shrine"].includes(q.id));
