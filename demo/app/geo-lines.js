// The lines someone might hear on the way around Japan. The games say them, and scripts/voice-lines.js lists them for recording.
import { hasKanji } from './text.js';
import { toHira } from './kana.js';
// 青森県 as 青森県[あおもりけん], and サロマ湖 as サロマ湖[こ]: kana in a name needs no reading.
export function marked(p) {
  const runs = p.word.match(/[㐀-鿿々ヶ]+|[^㐀-鿿々ヶ]+/g), m = new RegExp('^' + runs.map(r => (hasKanji(r) ? '(.+)' : toHira(r).replace(/ー/g, '.'))).join('') + '$').exec(p.kana); let n = 0;
  return m ? runs.map(r => (hasKanji(r) ? `${r}[${m[++n]}]` : r)).join('') : p.word;
}
const SKY = [['晴[は]れる でしょう', 'will be sunny'], ['くもり でしょう', 'will be cloudy'], ['雨[あめ] が 降[ふ]る でしょう', 'will rain']];
// On a train, a stop is just its name: 札幌, never 札幌市.
const stop = p => (/[都府県市区]$/.test(p.word) ? marked({ word: p.word.slice(0, -1), kana: p.kana.slice(0, -1) }) : marked(p));
export const hereLine = p => (p.type === 'city' ? [`まもなく 、 ${stop(p)} です 。`, `We'll soon be arriving at ${p.en}.`] : [`明日[あした] の ${marked(p)} は 、 ${SKY[p.in[0] % 3][0]} 。`, `It ${SKY[p.in[0] % 3][1]} in ${p.en} tomorrow.`]);
export const OFFICE = n => (n === 1 ? '道庁[どうちょう]' : n === 13 ? '都庁[とちょう]' : n === 26 || n === 27 ? '府庁[ふちょう]' : '県庁[けんちょう]');
// From N3, a guide says where the prefecture's office is, and the prefecture has to be worked out.
export const officeLine = city => [`${OFFICE(city.in[0])} は 、 ${marked(city)} に あります 。`, `The prefecture's government office is in ${city.en}.`];

// ---- levels ----
export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
// What each level is like: the languages it starts with, how many questions and choices, which kinds of question, and how far apart a route's ends can be.
export const LEVEL = {
  NEW: { name: ['はじめて', 'New to Japanese'], q: 'en', a: 'en', round: 5, choices: 3, clues: 2, route: [2, 2], kinds: ['placeFind', 'placeName', 'placeMean', 'placeHear'], en: 'Short rounds in English, with three choices. You hear and see each name in Japanese as you go.', ja: '短[みじか]い です 。 答[こた]え は 三[みっ]つ から 選[えら]びます 。' },
  N5: { name: ['N5', 'Beginner'], q: 'easy', a: 'en', round: 6, choices: 4, clues: 2, route: [2, 3], kinds: ['placeFind', 'placeName', 'placeHear', 'placeMean', 'placeClue'], en: 'Questions in easy Japanese with every reading, and answers in English.', ja: 'やさしい 日本語[にほんご] です 。 漢字[かんじ] に 読[よ]み方[かた] が あります 。' },
  N4: { name: ['N4', 'Upper beginner'], q: 'easy', a: 'easy', round: 8, choices: 4, clues: 1, route: [2, 4], kinds: ['placeFind', 'placeName', 'placeClue', 'placeRead', 'placeHear', 'placeMean'], en: 'Everything in easy Japanese, and you start reading the names yourself.', ja: '質問[しつもん] も 答[こた]え も やさしい 日本語[にほんご] です 。 名前[なまえ] を 読[よ]む 問題[もんだい] も あります 。' },
  N3: { name: ['N3', 'Intermediate'], q: 'easy', a: 'ja', round: 8, choices: 4, clues: 1, route: [3, 5], kinds: ['placeFind', 'placeClue', 'placeRead', 'placeCapital', 'placeName', 'placeHear', 'placeNear'], en: 'Longer questions, answers without extra help, and capitals and neighbors too.', ja: '質問[しつもん] が 少[すこ]し 長[なが]く なります 。 県庁所在地[けんちょうしょざいち] や となり の 県[けん] も 出[で]ます 。' },
  N2: { name: ['N2', 'Upper intermediate'], q: 'ja', a: 'ja', round: 10, choices: 5, clues: 1, route: [4, 6], kinds: ['placeClue', 'placeFind', 'placeRead', 'placeCapital', 'placeNear', 'placeHear', 'placeName'], en: 'Questions worded like a textbook, all in natural Japanese, with five choices.', ja: '教科書[きょうかしょ] の ような 自然[しぜん]な 日本語[にほんご] で 、 五[いつ]つ の 中[なか] から 選[えら]びます 。' },
  N1: { name: ['N1', 'Advanced'], q: 'ja', a: 'ja', round: 10, choices: 6, clues: 1, route: [5, 8], kinds: ['placeClue', 'placeRead', 'placeNear', 'placeCapital', 'placeHear', 'placeFind'], en: 'Worded like an exam, with six choices and the longest routes.', ja: '試験[しけん] の ような 硬[かた]い 表現[ひょうげん] で 出題[しゅつだい]されます 。 選択肢[せんたくし] は 六[むっ]つ です 。' },
};
// How each question is asked at each level, from new to Japanese up to N1. x and y are names with their readings.
export const ASKED = {
  find: [x => `${x} は どこ ？`, x => `${x} は どこ です か 。`, x => `${x} は どこ に あります か 。`, x => `${x} の 場所[ばしょ] を 選[えら]んで ください 。`, x => `地図[ちず] の 中[なか] から ${x} を 見[み]つけて ください 。`, x => `${x} の 位置[いち] を 地図上[ちずじょう] で 示[しめ]して ください 。`],
  name: [() => 'ここ は どこ ？', () => 'ここ は どこ です か 。', () => 'しるし の ところ は どこ です か 。', () => 'しるし が ある 場所[ばしょ] の 名前[なまえ] は 何[なん] です か 。', () => '地図[ちず] に 示[しめ]された 場所[ばしょ] は どこ です か 。', () => '地図上[ちずじょう] に 示[しめ]された 場所[ばしょ] の 名称[めいしょう] を 選[えら]んで ください 。'],
  clue: [() => 'どこ ？', () => 'どこ の こと です か 。', () => 'これ は どこ の 話[はなし] です か 。', () => 'ヒント に 合[あ]う 場所[ばしょ] は どこ です か 。', () => '次[つぎ] の 説明[せつめい] に 当[あ]てはまる 場所[ばしょ] は どこ です か 。', () => '次[つぎ] の 記述[きじゅつ] に 該当[がいとう]する 場所[ばしょ] を 選[えら]んで ください 。'],
  read: [() => 'どう 読[よ]む ？', () => 'どう 読[よ]みます か 。', () => 'この 名前[なまえ] は どう 読[よ]みます か 。', () => '正[ただ]しい 読[よ]み方[かた] は どれ です か 。', () => 'この 地名[ちめい] の 正[ただ]しい 読[よ]み方[かた] を 選[えら]んで ください 。', () => '次[つぎ] の 地名[ちめい] の 読[よ]み と して 適切[てきせつ]な もの を 選[えら]んで ください 。'],
  mean: [x => `これ は ${x} で どれ ？`, x => `これ は ${x} で どれ です か 。`, x => `この 場所[ばしょ] は ${x} で どれ です か 。`, x => `この 場所[ばしょ] の 名前[なまえ] は 、 ${x} で どれ です か 。`, x => `この 場所[ばしょ] の ${x} で の 名前[なまえ] を 選[えら]んで ください 。`, x => `この 地名[ちめい] を ${x} で 表[あらわ]した もの を 選[えら]んで ください 。`],
  weather: [x => `${x} は どの あたり ？`, x => `${x} は どの あたり です か 。`, x => `${x} の ところ は どこ です か 。`, x => `${x} が 見[み]られる の は どの あたり です か 。`, x => `${x} に 当[あ]たる 地域[ちいき] を 選[えら]んで ください 。`, x => `${x} に 該当[がいとう]する 地域[ちいき] を 地図上[ちずじょう] で 示[しめ]して ください 。`],
  hear: [() => 'どこ と 言[い]った ？', () => 'どこ と 言[い]いました か 。', () => 'どこ の 名前[なまえ] が 聞[き]こえました か 。', () => '聞[き]こえた 地名[ちめい] は どれ です か 。', () => '音声[おんせい] を 聞[き]いて 、 地名[ちめい] を 選[えら]んで ください 。', () => '音声[おんせい] で 読[よ]み上[あ]げられた 地名[ちめい] を 選[えら]んで ください 。'],
  capital: [(x, y) => `${x} の ${y} は どこ ？`, (x, y) => `${x} の ${y} は どこ です か 。`, (x, y) => `${x} の ${y} は どこ に あります か 。`, (x, y) => `${x} の ${y} が ある まち は どこ です か 。`, (x, y) => `${x} の ${y} が 置[お]かれて いる 都市[とし] は どこ です か 。`, (x, y) => `${x} の ${y} 所在地[しょざいち] を 選[えら]んで ください 。`],
  near: [x => `${x} の となり は どこ ？`, x => `${x} の となり は どこ です か 。`, x => `${x} の となり に ある の は どこ です か 。`, x => `${x} と 隣[とな]り合[あ]って いる の は どこ です か 。`, x => `${x} と 接[せっ]して いる の は どこ です か 。`, x => `${x} に 隣接[りんせつ]する 都道府県[とどうふけん] を 選[えら]んで ください 。`],
  here: [() => '今[いま] 、 どこ ？', () => '今[いま] 、 どこ に います か 。', () => 'あなた は 今[いま] 、 どこ に います か 。', () => 'アナウンス を 聞[き]いて 、 今[いま] いる 都道府県[とどうふけん] を 選[えら]んで ください 。', () => 'アナウンス の 内容[ないよう] から 、 現在地[げんざいち] を 選[えら]んで ください 。', () => '車内放送[しゃないほうそう] から 、 現在地[げんざいち] を 判断[はんだん]して ください 。'],
  sky: [() => 'どこ の 天気[てんき] ？', () => 'どこ の 天気[てんき] です か 。', () => 'どこ の 天気予報[てんきよほう] です か 。', () => '今[いま] の 天気予報[てんきよほう] は 、 どこ に ついて の もの です か 。', () => '天気予報[てんきよほう] を 聞[き]いて 、 当[あ]てはまる 地域[ちいき] を 選[えら]んで ください 。', () => '気象情報[きしょうじょうほう] の 対象[たいしょう] と なって いる 地域[ちいき] を 選[えら]んで ください 。'],
  piece: [() => 'どこ に 入[はい]る ？', () => 'この 形[かたち] は どこ です か 。', () => 'この 形[かたち] は どこ に 入[はい]ります か 。', () => 'この ピース に 合[あ]う 場所[ばしょ] は どこ です か 。', () => 'この ピース が 当[あ]てはまる 場所[ばしょ] を 選[えら]んで ください 。', () => '地図[ちず] の 空白[くうはく] の うち 、 この ピース が 当[あ]てはまる 場所[ばしょ] を 選[えら]んで ください 。'],
  route: [(x, y) => `${x} から ${y} へ 行[い]こう 。`, (x, y) => `${x} から ${y} へ 行[い]きましょう 。`, (x, y) => `${x} から ${y} まで 、 となり へ 、 となり へ と 進[すす]んで ください 。`, (x, y) => `${x} から ${y} まで 、 陸[りく] を 通[とお]って 行[い]く 道[みち] を 考[かんが]えて ください 。`, (x, y) => `${x} から ${y} まで 、 陸[りく] だけ を 通[とお]る 経路[けいろ] を 選[えら]んで ください 。`, (x, y) => `${x} から ${y} まで の 、 陸路[りくろ] に よる 最短経路[さいたんけいろ] を 示[しめ]して ください 。`],
};
