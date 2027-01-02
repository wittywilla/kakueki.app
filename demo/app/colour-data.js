// Everything Colour trains can say and paint. No page is needed here, so the tests and the voice list read the same thing.
// Japanese is written as in the course: spaces between words, and 漢字[かんじ] on every kanji. Sources for names and shades: docs/COLOURS.md.
import { apart } from './colour-eye.js';
import { plain } from './text.js';
export const LEVELS = ['KANA', 'N5', 'N4', 'N3', 'N2', 'N1'];
const at = l => LEVELS.indexOf(l);

// key: [shade, English, Japanese before a noun, kin]. Two paints that share kin could both answer to one word, so they never meet by chance.
export const PAINT = {
  red: ['#C93A32', 'red', '赤[あか]い', 'red'], blue: ['#1E6FC4', 'blue', '青[あお]い', 'blue'], green: ['#23894F', 'green', '緑[みどり] の', 'green'], yellow: ['#F0BE2C', 'yellow', '黄色[きいろ]い', 'yellow'],
  white: ['#FFFFFF', 'white', '白[しろ]い', 'white'], black: ['#23272B', 'black', '黒[くろ]い', 'black'], brown: ['#80512F', 'brown', '茶色[ちゃいろ] の', 'brown'],
  grey: ['#868B8E', 'gray', '灰色[はいいろ] の', 'grey'], purple: ['#8A45B0', 'purple', '紫[むらさき] の', 'purple'], pink: ['#F09AB0', 'pink', 'ピンク の', 'pink'], orange: ['#F5821F', 'orange', 'オレンジ の', 'orange'],
  sky: ['#A3D3EE', 'light blue', '水色[みずいろ] の', 'blue'], navy: ['#2A3563', 'navy blue', '紺色[こんいろ] の', 'blue black'], lime: ['#B2CC33', 'yellow-green', '黄緑[きみどり] の', 'green yellow'],
  beige: ['#DCC6A2', 'beige', 'ベージュ の', 'brown yellow white'], gold: ['#C79A1E', 'gold', '金色[きんいろ] の', 'yellow brown'], silver: ['#C3CACF', 'silver', '銀色[ぎんいろ] の', 'grey white'],
  paleblue: ['#A9CDF2', 'pale blue', '薄[うす]い 青[あお] の', 'blue'], deepblue: ['#1D3E94', 'deep blue', '濃[こ]い 青[あお] の', 'blue'], palegreen: ['#B5E0B4', 'pale green', '薄[うす]い 緑[みどり] の', 'green'], deepgreen: ['#14532F', 'deep green', '濃[こ]い 緑[みどり] の', 'green'],
  palepurple: ['#D3BDEB', 'pale purple', '薄[うす]い 紫[むらさき] の', 'purple'], deeppurple: ['#4C2472', 'deep purple', '濃[こ]い 紫[むらさき] の', 'purple'], palepink: ['#F9D5E0', 'pale pink', '薄[うす]い ピンク の', 'pink white'], deeppink: ['#DD2F78', 'deep pink', '濃[こ]い ピンク の', 'pink red'],
  lightgreen: ['#6CCB6A', 'bright green', '明[あか]るい 緑[みどり] の', 'green'], darkgreen: ['#1B4A33', 'dark green', '暗[くら]い 緑[みどり] の', 'green'], lightblue: ['#4FA8F0', 'bright blue', '明[あか]るい 青[あお] の', 'blue'], darkblue: ['#1B2F66', 'dark blue', '暗[くら]い 青[あお] の', 'blue black'],
  truered: ['#DE1F26', 'bright red', '真[ま]っ赤[か] な', 'red'], trueblue: ['#0B52D6', 'vivid blue', '真[ま]っ青[さお] な', 'blue'], trueblack: ['#101214', 'pitch-black', '真[ま]っ黒[くろ] な', 'black'],
  bluish: ['#7F9FBD', 'bluish', '青[あお]っぽい', 'blue grey'], whitish: ['#F1ECE2', 'whitish', '白[しろ]っぽい', 'white brown yellow grey'],
  showy: ['#F52D8E', 'bright pink', '鮮[あざ]やか な ピンク の', 'pink red'], plain: ['#7B7468', 'grayish brown', '灰色[はいいろ] っぽい 茶色[ちゃいろ] の', 'brown grey'], magenta: ['#A52C78', 'reddish purple', '赤紫[あかむらさき] の', 'purple red pink'],
  matcha: ['#B3B872', 'matcha green', '抹茶色[まっちゃいろ] の', 'green yellow'], sakura: ['#FBD6E2', 'cherry-blossom pink', '桜色[さくらいろ] の', 'pink white'], ai: ['#274A78', 'indigo', '藍色[あいいろ] の', 'blue'], shu: ['#EB5A3C', 'vermilion', '朱色[しゅいろ] の', 'red orange'],
  yamabuki: ['#F8A80A', 'golden yellow', '山吹色[やまぶきいろ] の', 'yellow orange'], fuji: ['#A9A4DC', 'wisteria purple', '藤色[ふじいろ] の', 'purple blue'], akane: ['#A32A3A', 'madder red', '茜色[あかねいろ] の', 'red'],
  gunjo: ['#414FA3', 'ultramarine', '群青色[ぐんじょういろ] の', 'blue purple'], enji: ['#9E2C44', 'deep crimson', '臙脂色[えんじいろ] の', 'red'], uguisu: ['#7A7A42', 'bush-warbler green', '鶯色[うぐいすいろ] の', 'green brown'], azuki: ['#94594F', 'red-bean brown', '小豆色[あずきいろ] の', 'red brown'],
};
export const hex = k => PAINT[k][0];
const kin = k => PAINT[k][3].split(' ');
const related = (a, b) => kin(a).some(x => kin(b).includes(x));

// The words themselves. as: how the word joins a noun. item: the word and reading in the course, for review.
const W = (group, level, paint, item, as, more) => ({ id: paint, group, level, paint, item, as, attr: PAINT[paint][2], en: PAINT[paint][1], ...more });
const from = (en, ja) => ({ from: { en, ja } });
export const WORDS = [
  W('basic', 'KANA', 'red', ['赤い', 'あかい'], 'i'), W('basic', 'KANA', 'blue', ['青い', 'あおい'], 'i'), W('basic', 'KANA', 'green', ['緑', 'みどり'], 'no'), W('basic', 'KANA', 'yellow', ['黄色い', 'きいろい'], 'i'), W('basic', 'KANA', 'white', ['白い', 'しろい'], 'i'), W('basic', 'KANA', 'black', ['黒い', 'くろい'], 'i'), W('basic', 'KANA', 'brown', ['茶色', 'ちゃいろ'], 'no'),
  W('everyday', 'KANA', 'pink', ['ピンク', 'ピンク'], 'no'), W('everyday', 'KANA', 'orange', ['オレンジ', 'オレンジ'], 'no'), W('everyday', 'KANA', 'purple', ['紫', 'むらさき'], 'no'), W('everyday', 'KANA', 'grey', ['灰色', 'はいいろ'], 'no'), W('everyday', 'KANA', 'sky', ['水色', 'みずいろ'], 'no'),
  W('everyday', 'N4', 'navy', ['紺色', 'こんいろ'], 'no'), W('everyday', 'N5', 'lime', ['黄緑', 'きみどり'], 'no'), W('everyday', 'N3', 'beige', ['ベージュ', 'ベージュ'], 'no'), W('everyday', 'N4', 'gold', ['金色', 'きんいろ'], 'no'), W('everyday', 'N4', 'silver', ['銀色', 'ぎんいろ'], 'no'),
  ...[['paleblue', 'deepblue'], ['palegreen', 'deepgreen'], ['palepurple', 'deeppurple'], ['palepink', 'deeppink']].flatMap(([a, b]) => [W('shades', 'N4', a, ['薄い', 'うすい'], 'no', { beside: [b] }), W('shades', 'N4', b, ['濃い', 'こい'], 'no', { beside: [a] })]),
  ...[['lightgreen', 'darkgreen'], ['lightblue', 'darkblue']].flatMap(([a, b]) => [W('shades', 'N4', a, ['明るい', 'あかるい'], 'no', { beside: [b] }), W('shades', 'N4', b, ['暗い', 'くらい'], 'no', { beside: [a] })]),
  W('shades', 'N4', 'truered', ['真っ赤', 'まっか'], 'na', { beside: ['palepink'] }), W('shades', 'N4', 'trueblue', ['真っ青', 'まっさお'], 'na', { beside: ['paleblue'] }), W('shades', 'N4', 'trueblack', ['真っ黒', 'まっくろ'], 'na', { beside: ['silver'] }),
  W('shades', 'N3', 'bluish', ['青っぽい', 'あおっぽい'], 'i'), W('shades', 'N3', 'whitish', null, 'i'),
  W('shades', 'N3', 'showy', ['派手', 'はで'], 'na', { attr: '派手[はで] な 色[いろ] の', en: 'bright, showy', only: ['grey', 'plain', 'navy', 'beige', 'brown'] }), W('shades', 'N3', 'plain', ['地味', 'じみ'], 'na', { attr: '地味[じみ] な 色[いろ] の', en: 'plain, subdued', only: ['showy', 'yellow', 'trueblue', 'orange'] }),
  W('old', 'N3', 'matcha', ['抹茶色', 'まっちゃいろ'], 'no', from('The soft yellow-green of matcha, powdered green tea.', '抹茶[まっちゃ] の 粉[こな] の 色[いろ] です 。')), W('old', 'N3', 'sakura', ['桜色', 'さくらいろ'], 'no', from('The very pale pink of cherry blossom petals.', '桜[さくら] の 花[はな]びら の 色[いろ] です 。')),
  W('old', 'N2', 'ai', ['藍色', 'あいいろ'], 'no', from('Named after 藍, the indigo plant. Its leaves make the blue dye.', '青[あお]い 染料[せんりょう] に なる 植物[しょくぶつ] 、 藍[あい] から 来[き]た 名前[なまえ] です 。')), W('old', 'N2', 'shu', ['朱色', 'しゅいろ'], 'no', from('The color of a red pigment first made from the mineral cinnabar.', '辰砂[しんしゃ] と いう 赤[あか]い 鉱物[こうぶつ] の 顔料[がんりょう] の 色[いろ] です 。')),
  W('old', 'N2', 'yamabuki', ['山吹色', 'やまぶきいろ'], 'no', from('The color of yamabuki flowers, between yellow and orange.', '黄色[きいろ] と オレンジ の 間[あいだ] の 、 山吹[やまぶき] の 花[はな] の 色[いろ] です 。')), W('old', 'N2', 'fuji', ['藤色', 'ふじいろ'], 'no', from('The soft bluish purple of wisteria flowers.', '藤[ふじ] の 花[はな] の 、 青[あお]みがかった 薄[うす]い 紫[むらさき] です 。')),
  W('old', 'N1', 'akane', ['茜色', 'あかねいろ'], 'no', from('A deep red dyed with the root of the madder plant, 茜.', '茜[あかね] と いう 植物[しょくぶつ] の 根[ね] で 染[そ]めた 、 深[ふか]い 赤[あか] です 。')), W('old', 'N1', 'gunjo', ['群青色', 'ぐんじょういろ'], 'no', from('The color of a blue pigment first made from the mineral azurite.', '藍銅鉱[らんどうこう] と いう 鉱物[こうぶつ] から 作[つく]った 青[あお]い 顔料[がんりょう] の 色[いろ] です 。')),
  W('old', 'N1', 'enji', ['臙脂色', 'えんじいろ'], 'no', from('An old red dye that came from China. Today it\'s often written えんじ色.', '中国[ちゅうごく] から 伝[つた]わった 赤[あか]い 染料[せんりょう] の 色[いろ] です 。')), W('old', 'N1', 'uguisu', ['鶯色', 'うぐいすいろ'], 'no', from('The brownish green of a bush warbler\'s feathers. Many people picture the brighter mejiro, a different bird.', '鶯[うぐいす] の 羽[はね] の 、 茶色[ちゃいろ] っぽい 緑[みどり] です 。')),
  W('old', 'N1', 'azuki', ['小豆色', 'あずきいろ'], 'no', from('The reddish brown of azuki beans.', '小豆[あずき] の 豆[まめ] の 、 赤[あか]みがかった 茶色[ちゃいろ] です 。')),
];
export const word = id => WORDS.find(w => w.id === id);

// How an announcement names the train at each level.
const CATCH = {
  KANA: c => `${c} 電車[でんしゃ] に 乗[の]って ください 。`, N5: c => `${c} 電車[でんしゃ] に 乗[の]って ください 。`, N4: c => `${c} 電車[でんしゃ] が 来[き]たら 、 乗[の]って ください 。`,
  N3: c => `まもなく 、 ${c} 電車[でんしゃ] が 参[まい]ります 。`, N2: c => `本日[ほんじつ] は 、 ${c} 車両[しゃりょう] で 運転[うんてん] いたします 。`, N1: c => `${c} 車体[しゃたい] が 目印[めじるし] の 列車[れっしゃ] に ご乗車[じょうしゃ] ください 。`,
};
const CATCH_EN = { KANA: c => `Get on the ${c} train.`, N5: c => `Get on the ${c} train.`, N4: c => `When the ${c} train comes, get on.`, N3: c => `The ${c} train will be arriving soon.`, N2: c => `Today's service is running with ${/^[aeiou]/.test(c) ? 'an' : 'a'} ${c} train.`, N1: c => `Please board the train you can recognize by its ${c} body.` };
// Lines written one by one: [group, level, Japanese, English, the right train, the others, words for review, why, why in Japanese]. white+red is a white train with a red line.
const ride = '電車[でんしゃ] に 乗[の]って ください 。';
export const LINES = [
  ['two', 'N4', `赤[あか]い 線[せん] の 入[はい]った 白[しろ]い ${ride}`, 'Get on the white train with a red line.', 'white+red', ['red+white', 'white+blue'], ['red', 'white'], 'The train is the last thing named. Everything before it describes it: a white train, which has a red line in it.', '最後[さいご] の 「 白[しろ]い 電車[でんしゃ] 」 が 中心[ちゅうしん] です 。 その 前[まえ] は 説明[せつめい] です 。'],
  ['two', 'N4', `青[あお]い 線[せん] の 入[はい]った 黄色[きいろ]い ${ride}`, 'Get on the yellow train with a blue line.', 'yellow+blue', ['blue+yellow', 'yellow+red'], ['blue', 'yellow'], 'Blue belongs to the line, and yellow to the train.', '線[せん] が 青[あお] で 、 電車[でんしゃ] が 黄色[きいろ] です 。'],
  ['two', 'N4', `白[しろ]い 線[せん] の 入[はい]った 緑[みどり] の ${ride}`, 'Get on the green train with a white line.', 'green+white', ['white+green', 'black+white'], ['white', 'green'], 'White belongs to the line, and green to the train.', '線[せん] が 白[しろ] で 、 電車[でんしゃ] が 緑[みどり] です 。'],
  ['two', 'N4', `黄色[きいろ]い 線[せん] の 入[はい]った 黒[くろ]い ${ride}`, 'Get on the black train with a yellow line.', 'black+yellow', ['yellow+black', 'black+white'], ['yellow', 'black'], 'Yellow belongs to the line, and black to the train.', '線[せん] が 黄色[きいろ] で 、 電車[でんしゃ] が 黒[くろ] です 。'],
  ['two', 'N3', `窓[まど] の 下[した] に 赤[あか]い 線[せん] が 入[はい]った 、 灰色[はいいろ] の 電車[でんしゃ] が 参[まい]ります 。`, 'A gray train with a red line below its windows is arriving.', 'grey+red', ['red+grey', 'grey+white'], ['red', 'grey'], 'Inside a description, の and が are both fine: 線の入った, 線が入った.', '「 線[せん] の 入[はい]った 」 と 「 線[せん] が 入[はい]った 」 は 同[おな]じ 意味[いみ] です 。'],
  ['two', 'N3', `白[しろ] と オレンジ の 二色[にしょく] の ${ride}`, 'Get on the train in two colors, white and orange.', 'white+orange', ['white+blue', 'black+orange'], ['white', 'orange'], '二色 is read にしょく: two colors.', '「 二色[にしょく] 」 は 二[ふた]つ の 色[いろ] の こと です 。'],
  ['two', 'N2', `紺色[こんいろ] の 車体[しゃたい] に 黄色[きいろ] の 帯[おび] を 巻[ま]いた 列車[れっしゃ] が 参[まい]ります 。`, 'The train arriving has a navy body with a yellow band.', 'navy+yellow', ['yellow+navy', 'navy+white'], ['navy', 'yellow'], '帯 is a kimono sash. On a train it\'s the colored band along the side.', '「 帯[おび] 」 は 、 ここ で は 電車[でんしゃ] の 横[よこ] に 引[ひ]いた 太[ふと]い 線[せん] の こと です 。'],
  ['two', 'N1', `淡[あわ]い 紫[むらさき] を 基調[きちょう] に 、 濃紺[のうこん] の 帯[おび] を あしらった 車両[しゃりょう] です 。`, 'This train is mainly pale purple, set off with a navy band.', 'palepurple+navy', ['navy+palepurple', 'palepurple+white'], ['purple', 'navy'], '〜を基調に names the main color. あしらう is to add something as decoration.', '「 基調[きちょう] 」 は 中心[ちゅうしん] に なる 色[いろ] 、 「 あしらう 」 は 飾[かざ]り と して 加[くわ]える こと です 。'],
  ['which', 'N5', '赤[あか]い 電車[でんしゃ] じゃ ありません 。 青[あお]い 電車[でんしゃ] です 。', 'It\'s not the red train. It\'s the blue one.', 'blue', ['red', 'white'], ['blue', 'red'], 'じゃありません says what it isn\'t. Wait for です.', '「 じゃ ありません 」 は 「 ちがいます 」 です 。'],
  ['which', 'N5', '白[しろ]い 電車[でんしゃ] じゃ ありません 。 黒[くろ]い 電車[でんしゃ] です 。', 'It\'s not the white train. It\'s the black one.', 'black', ['white', 'yellow'], ['black', 'white'], 'じゃありません says what it isn\'t. Wait for です.', '「 じゃ ありません 」 は 「 ちがいます 」 です 。'],
  ['which', 'N5', 'ピンク の 電車[でんしゃ] じゃ ありません 。 緑[みどり] の 電車[でんしゃ] です 。', 'It\'s not the pink train. It\'s the green one.', 'green', ['pink', 'black'], ['green', 'pink'], 'じゃありません says what it isn\'t. Wait for です.', '「 じゃ ありません 」 は 「 ちがいます 」 です 。'],
  ['which', 'N4', `青[あお]くない ほう の ${ride}`, 'Get on the one that isn\'t blue.', 'yellow', ['blue'], ['blue'], '青くない is the negative of 青い, and ほう picks one of two.', '「 青[あお]くない 」 は 「 青[あお]い 」 の 否定[ひてい] の 形[かたち] です 。 「 ほう 」 は 二[ふた]つ から 選[えら]ぶ とき に 使[つか]います 。'],
  ['which', 'N4', `白[しろ]くない ほう の ${ride}`, 'Get on the one that isn\'t white.', 'green', ['white'], ['white'], '白くない is the negative of 白い, and ほう picks one of two.', '「 白[しろ]くない 」 は 「 白[しろ]い 」 の 否定[ひてい] の 形[かたち] です 。 「 ほう 」 は 二[ふた]つ から 選[えら]ぶ とき に 使[つか]います 。'],
  ['which', 'N4', `薄[うす]い ほう の 青[あお]い ${ride}`, 'Get on the paler of the blue trains.', 'paleblue', ['deepblue', 'orange'], ['paleblue', 'blue'], '薄いほう is the paler one of the two.', '青[あお]い 電車[でんしゃ] は 二本[にほん] あります 。 薄[うす]い ほう は こちら です 。'],
  ['which', 'N3', `赤[あか]く も 青[あお]く も ない ${ride}`, 'Get on the train that\'s neither red nor blue.', 'yellow', ['red', 'blue'], ['red', 'blue'], '〜くも〜くもない rules out both.', '「 AくもBくもない 」 は 、 Aでも Bでも ない と いう 意味[いみ] です 。'],
  ['which', 'N3', `二本[にほん] の 緑[みどり] の 電車[でんしゃ] の うち 、 濃[こ]い ほう に 乗[の]って ください 。`, 'Of the two green trains, get on the deeper one.', 'deepgreen', ['palegreen', 'orange'], ['deepgreen', 'green'], '〜のうち narrows it down to a group first.', '「 のうち 」 は 、 その 中[なか] で と いう 意味[いみ] です 。'],
  ['which', 'N3', `空[そら] の 色[いろ] に 一番[いちばん] 近[ちか]い ${ride}`, 'Get on the train closest to the color of the sky.', 'sky', ['orange', 'black'], ['sky'], '〜に近い is "close to". A clear daytime sky is meant.', '晴[は]れた 昼[ひる] の 空[そら] の 色[いろ] です 。'],
  ['which', 'N2', `赤[あか] と いう より 、 むしろ オレンジ に 近[ちか]い 電車[でんしゃ] が 参[まい]ります 。`, 'The train arriving is closer to orange than to red.', 'orange', ['red', 'white'], ['orange', 'red'], 'AというよりむしろB: not so much A as B.', '「 AというよりむしろB 」 は 、 Aより Bと 言[い]った ほう が 正[ただ]しい と いう 意味[いみ] です 。'],
  ['which', 'N2', `派手[はで] な 色[いろ] は 避[さ]けて 、 落[お]ち着[つ]いた 色[いろ] の ${ride}`, 'Avoid the bright, showy colors and get on the train in a calm one.', 'navy', ['showy', 'yellow'], ['showy'], '落ち着いた色 is a calm, restful color.', '「 落[お]ち着[つ]いた 色[いろ] 」 は 、 静[しず]か な 感[かん]じ の 色[いろ] です 。'],
  ['which', 'N2', `黒[くろ] と 見間違[みまちが]える ほど 濃[こ]い 紺色[こんいろ] の 列車[れっしゃ] が 参[まい]ります 。`, 'The train arriving is a navy so deep you could mistake it for black.', 'darkblue', ['paleblue', 'orange'], ['navy', 'deepblue'], '〜ほど gives the degree: deep enough to be mistaken for black.', '「 ほど 」 は 程度[ていど] を 表[あらわ]します 。'],
  ['which', 'N1', `華[はな]やかさ は ない もの の 、 深[ふか]み の ある 緑[みどり] の 車体[しゃたい] です 。`, 'It isn\'t showy, but the green of its body has depth.', 'deepgreen', ['palegreen', 'showy'], ['green', 'deepgreen'], 'ものの admits one thing, then makes its point.', '「 ものの 」 は 「 けれども 」 と 同[おな]じ 意味[いみ] で 、 硬[かた]い 言[い]い 方[かた] です 。'],
  ['which', 'N1', `鮮[あざ]やか と いう より は 、 くすんだ 色合[いろあ]い の 車体[しゃたい] です 。`, 'Its color is muted rather than vivid.', 'plain', ['yellow', 'trueblue'], ['plain'], 'くすむ is to be dull, with the brightness gone.', '「 くすむ 」 は 、 明[あか]るさ や 鮮[あざ]やかさ が なくなる こと です 。'],
  ['which', 'N1', `赤[あか] とも 紫[むらさき] とも つかない 色[いろ] の 列車[れっしゃ] が 参[まい]ります 。`, 'The train arriving is in a color that could be red or purple.', 'magenta', ['yellow', 'sky'], ['red', 'purple'], 'AともBともつかない: impossible to call it either one.', '「 AともBともつかない 」 は 、 どちら と も 決[き]められない と いう 意味[いみ] です 。'],
  ['ao', 'N4', `青[あお]りんご と 同[おな]じ 色[いろ] の ${ride}`, 'Get on the train that\'s the same color as a green apple.', 'lime', ['trueblue', 'white'], ['blue', 'lime'], '青りんご is a green apple. In many words 青 covers green too.', '青[あお]りんご は 緑[みどり] の りんご です 。 昔[むかし] から 、 緑[みどり] も 「 青[あお] 」 と 言[い]います 。'],
  ['ao', 'N4', `青[あお]のり と 同[おな]じ 色[いろ] の ${ride}`, 'Get on the train that\'s the same color as aonori seaweed.', 'deepgreen', ['lightblue', 'yellow'], ['blue', 'green'], 'Aonori, the flakes on takoyaki, is green. In many words 青 covers green too.', 'たこ焼[や]き に かける 青[あお]のり は 、 緑色[みどりいろ] です 。'],
  ['ao', 'N3', `夏[なつ] の 青葉[あおば] と 同[おな]じ 色[いろ] の 電車[でんしゃ] が 参[まい]ります 。`, 'The train arriving is the same color as summer leaves.', 'green', ['deepblue', 'yellow'], ['blue', 'green'], '青葉 are fresh green leaves. A green traffic light is called 青 as well.', '「 青葉[あおば] 」 は 緑[みどり] の 葉[は] です 。 信号[しんごう] の 緑[みどり] も 「 青[あお] 」 と 言[い]います 。'],
  ['ao', 'N2', `青々[あおあお] と した 芝生[しばふ] を 思[おも]わせる 色[いろ] の 列車[れっしゃ] が 参[まい]ります 。`, 'The train arriving is in a color that brings a lush lawn to mind.', 'lightgreen', ['deepblue', 'white'], ['blue', 'green'], '青々とした is said of fresh, green plants.', '「 青々[あおあお] と した 」 は 、 草[くさ] や 葉[は] が 生[い]き生[い]き と した 緑[みどり] の 様子[ようす] です 。'],
];
// Expressions. You hear what it means, see it with the colour missing, and catch the train in that colour.
// [level, sentence, what goes in the gap, train, others, meaning you hear, English of the sentence, note, word for review]
export const SAYINGS = [
  ['N2', 'それ は ＿＿ な 嘘[うそ] だ 。', '真[ま]っ赤[か]', 'red', ['blue', 'white'], '誰[だれ] が 見[み]て も 明[あき]らか な 嘘[うそ] の こと です 。', 'That\'s an outright lie.', '赤 here means "clear, complete", not the color.', ['真っ赤な嘘', 'まっかなうそ']],
  ['N2', '顔[かお] が ＿＿ よ 。', '青[あお]い', 'blue', ['yellow', 'black'], '具合[ぐあい] が 悪[わる]そう で 、 顔[かお] に 血[ち] の 気[け] が ない こと です 。', 'You look pale.', 'Where English says pale or white, Japanese says 青い.', ['青ざめる', 'あおざめる']],
  ['N2', 'あの 人[ひと] は ＿＿ の 他人[たにん] です 。', '赤[あか]', 'red', ['blue', 'yellow'], '自分[じぶん] と は 何[なん] の 関係[かんけい] も ない 人[ひと] の こと です 。', 'That person is a complete stranger.', '赤 here means "clear, complete", as in 真っ赤な嘘.', ['赤の他人', 'あかのたにん']],
  ['N2', '客席[きゃくせき] から ＿＿ 声[こえ] が 上[あ]がった 。', '黄色[きいろ]い', 'yellow', ['black', 'blue'], '主[おも] に 女性[じょせい] や 子供[こども] の 、 高[たか]く 響[ひび]く 声[こえ] の こと です 。', 'Shrill cheers rose from the audience.', 'Mostly said of excited fans. It can sound a little dismissive.', null],
  ['N2', '周[まわ]り の 人[ひと] に ＿＿ 目[め] で 見[み]られた 。', '白[しろ]い', 'white', ['red', 'black'], '冷[つめ]たく 、 悪[わる]い 感情[かんじょう] の こもった 目[め] で 見[み]る こと です 。', 'People around me gave me cold looks.', 'It\'s about contempt, not surprise.', null],
  ['N2', '隣[となり] の 芝生[しばふ] は ＿＿ 。', '青[あお]い', 'blue', ['red', 'yellow'], '他人[たにん] の もの は 何[なん] でも 良[よ]く 見[み]える と いう こと です 。', 'The grass is always greener on the other side.', 'From the English saying. The grass is green, and green plants are 青い.', null],
  ['N2', '頭[あたま] の 中[なか] が ＿＿ に なった 。', '真[ま]っ白[しろ]', 'white', ['black', 'red'], '緊張[きんちょう] や 驚[おどろ]き で 、 何[なに] も 考[かんが]えられなく なる こと です 。', 'My mind went blank.', 'The page is white: there\'s nothing on it.', ['真っ白', 'まっしろ']],
  ['N1', '私[わたし] の 目[め] の ＿＿ うち は 許[ゆる]さない 。', '黒[くろ]い', 'black', ['white', 'yellow'], '自分[じぶん] が 生[い]きて いる 間[あいだ] と いう こと です 。', 'Not as long as I live.', 'The black is the dark part of the eye.', null],
  ['N1', '彼[かれ] は 腹[はら] の ＿＿ 人間[にんげん] だ 。', '黒[くろ]い', 'black', ['white', 'red'], '心[こころ] の 中[なか] で 悪[わる]い こと を 企[たくら]んで いる こと です 。', 'He\'s a schemer.', '腹 is where true feelings are kept. 腹黒い is one word with the same meaning.', ['腹黒い', 'はらぐろい']],
  ['N1', '彼女[かのじょ] は チーム の ＿＿ 一点[いってん] だ 。', '紅[こう]', 'red', ['blue', 'yellow'], '大勢[おおぜい] の 男性[だんせい] の 中[なか] に いる 、 ただ 一人[ひとり] の 女性[じょせい] の こと です 。', 'She\'s the only woman on the team.', 'From a Chinese poem: one spot of crimson in a sea of green. Some people find it dated.', null],
  ['N1', '私[わたし] など 、 まだまだ ＿＿ 二才[にさい] です 。', '青[あお]', 'blue', ['red', 'black'], '若[わか]くて 経験[けいけん] の 足[た]りない 男性[だんせい] の こと です 。', 'I\'m still wet behind the ears.', '青 stands for unripe. Say it of yourself: said of others, it\'s an insult.', null],
  ['N1', '新[あたら]しい 部長[ぶちょう] と して 、 彼女[かのじょ] に ＿＿ 羽[は] の 矢[や] が 立[た]った 。', '白[しら]', 'white', ['black', 'red'], '大勢[おおぜい] の 中[なか] から 、 特[とく] に 選[えら]ばれる こと です 。', 'She was singled out to be the new department head.', 'Read しらは. In old tales a white-feathered arrow marked the house a god had chosen.', null],
  ['N1', '＿＿ に 交[まじ]われば 赤[あか]く なる 。', '朱[しゅ]', 'shu', ['blue', 'white'], '人[ひと] は 付[つ]き合[あ]う 相手[あいて] の 影響[えいきょう] を 受[う]ける と いう こと です 。', 'You become like the company you keep.', 'Even a touch of vermilion turns things red. It\'s usually a warning.', ['朱色', 'しゅいろ']],
  ['N1', 'その 知[し]らせ は ＿＿ 天[てん] の 霹靂[へきれき] だった 。', '青[せい]', 'blue', ['red', 'yellow'], '全[まった]く 予想[よそう] して いなかった 、 突然[とつぜん] の 出来事[できごと] の こと です 。', 'The news was a bolt from the blue.', 'Thunder from a clear blue sky. English has the same picture.', null],
  ['N1', '駅前[えきまえ] は ＿＿ 山[やま] の 人[ひと]だかり だった 。', '黒[くろ]', 'black', ['white', 'yellow'], '大勢[おおぜい] の 人[ひと] が 一[いっ]か所[しょ] に 集[あつ]まって いる こと です 。', 'There was a huge crowd in front of the station.', 'It describes a sea of dark heads, seen from a distance.', null],
];

export const GROUPS = [
  { id: 'basic', from: 'KANA', en: 'First colors', ja: '初[はじ]めて の 色[いろ]', eg: '赤[あか]い ・ 青[あお]い' }, { id: 'everyday', from: 'KANA', en: 'More everyday colors', ja: '毎日[まいにち] の 色[いろ]', eg: '紫[むらさき] ・ 水色[みずいろ]' },
  { id: 'which', from: 'N5', en: 'Not that one', ja: 'どちら です か', eg: '青[あお]くない ほう' }, { id: 'shades', from: 'N4', en: 'Shades', ja: '薄[うす]い 色[いろ] ・ 濃[こ]い 色[いろ]', eg: '薄[うす]い ・ 真[ま]っ赤[か]' },
  { id: 'two', from: 'N4', en: 'Two colors', ja: '二[ふた]つ の 色[いろ]', eg: '赤[あか]い 線[せん] の 入[はい]った…' }, { id: 'ao', from: 'N4', en: 'When 青 is green', ja: '緑[みどり] の 「 青[あお] 」', eg: '青[あお]りんご' },
  { id: 'old', from: 'N3', en: 'Traditional colors', ja: '伝統色[でんとうしょく]', eg: '抹茶色[まっちゃいろ] ・ 藍色[あいいろ]' }, { id: 'say', from: 'N2', en: 'Expressions', ja: '色[いろ] の 慣用句[かんようく]', eg: '真[ま]っ赤[か] な 嘘[うそ]' },
];
// What's switched on when someone hasn't chosen.
export const USUAL = { KANA: ['basic'], N5: ['basic', 'everyday', 'which'], N4: ['everyday', 'which', 'shades', 'two', 'ao'], N3: ['which', 'shades', 'two', 'ao', 'old'], N2: ['which', 'two', 'ao', 'old', 'say'], N1: ['which', 'two', 'old', 'say'] };
USUAL.MIX = GROUPS.map(g => g.id);
export const groupsAt = level => GROUPS.filter(g => level === 'MIX' || at(g.from) <= at(level));

// ---- trains ----
export const train = key => { const [body, line] = key.split('+'), b = PAINT[body], l = PAINT[line]; return { key, body, line, en: l ? `${b[1]} train with a ${l[1]} line` : `${b[1]} train`, ja: `${l ? `${l[2]} 線[せん] の 入[はい]った ` : ''}${b[2]} 電車[でんしゃ]` }; };
// Two trains can be told apart when their bodies can, or when the bodies are the same and the lines can.
export const tellApart = (a, b) => { const [x, l] = a.split('+'), [y, m] = b.split('+'); return apart(hex(x), hex(y)) || (x === y && !!l && !!m && apart(hex(l), hex(m))); };
const shuffled = (a, rand) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rand() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Who may stand beside this word's train: nothing that could go by the same name, and nothing that looks too much like it.
export const beside = (w, groups) => (w.only || WORDS.filter(x => x.id !== w.id && !x.only && (groups.includes(x.group) || x.group === 'basic')).map(x => x.paint)).filter(p => (w.only || !related(p, w.paint)) && tellApart(p, w.paint));
function others(w, groups, rand) {
  const first = (w.beside || []).filter(p => tellApart(p, w.paint)).slice(0, 1), pool = shuffled(beside(w, groups), rand);
  for (const a of first.length ? first : pool) for (const b of pool) if (a !== b && tellApart(a, b)) return [a, b];
  throw new Error('Nothing to put beside ' + w.id);
}
const JOIN = {
  i: w => [`${plain(w.attr)} is an い-adjective, so it goes straight before the noun.`, `「 ${w.attr} 」 は い 形容詞[けいようし] です 。 名詞[めいし] の すぐ 前[まえ] に 置[お]きます 。`],
  no: w => [`${plain(w.attr).replace(/の$/, '')} is a noun, so it needs の before another noun.`, `「 ${w.attr.replace(/ の$/, '')} 」 は 名詞[めいし] です 。 次[つぎ] の 名詞[めいし] の 前[まえ] に 「 の 」 が 要[い]ります 。`],
  na: w => [`${plain(w.attr).replace(/な.*$/, '')} takes な before a noun.`, `「 ${w.attr.replace(/ な.*$/, '')} 」 は な 形容詞[けいようし] です 。 名詞[めいし] の 前[まえ] に 「 な 」 が 要[い]ります 。`],
};
export const join = w => { const [en, ja] = JOIN[w.as](w); return { en, ja }; };
export function wordRound(w, level, groups, rand = Math.random) {
  const line = CATCH[level](w.attr), why = w.from ? { en: w.from.en + ' Shades vary, so this is about the color.', ja: w.from.ja } : level === 'KANA' ? null : join(w);
  return { kind: 'word', group: w.group, level, id: w.id, line, en: CATCH_EN[level](w.en), goal: w.paint, trains: shuffled([w.paint, ...others(w, groups, rand)], rand), words: [w.id], why };
}
const lineRound = ([group, level, line, en, goal, rest, words, why, whyJa], rand) => ({ kind: group, group, level, id: line, line, en, goal, trains: shuffled([goal, ...rest], rand), words, why: { en: why, ja: whyJa } });
const sayRound = ([level, src, gap, goal, rest, meaning, en, note, item], rand) => ({ kind: 'say', group: 'say', level, id: src, line: meaning, gap: src, full: src.replace('＿＿ ', gap + ' ').replace('＿＿', gap), fits: gap, en, goal, trains: shuffled([goal, ...rest], rand), words: [], item, why: { en: note, ja: meaning } });
// Everything one group can ask at a level. Harder levels look back one level, so nothing learned is dropped.
export function asks(group, level, groups = [group], rand = Math.random) {
  const near = l => at(l) <= at(level) && (at(l) >= at(level) - 1);
  if (group === 'say') return SAYINGS.filter(s => near(s[0])).map(s => () => sayRound(s, rand));
  const words = WORDS.filter(w => w.group === group && at(w.level) <= at(level)); if (words.length) return words.map(w => () => wordRound(w, level, groups, rand));
  const mine = LINES.filter(l => l[0] === group && near(l[1])); return (mine.length ? mine : LINES.filter(l => l[0] === group && at(l[1]) <= at(level))).map(l => () => lineRound(l, rand));
}
// A game: the chosen groups take turns, and nothing comes twice while there's something new. A mix climbs from N5 to N1.
export function game({ level, groups, n = 12, rand = Math.random }) {
  const out = [], used = new Set();
  for (let i = 0; i < n; i++) {
    const l = level === 'MIX' ? LEVELS[1 + Math.floor(i * 5 / n)] : level, here = groupsAt(l).map(g => g.id).filter(g => groups.includes(g)), able = here.length ? here : [USUAL[l][0]];
    const count = g => out.filter(r => r.group === g).length, order = shuffled(able, rand).sort((a, b) => count(a) - count(b)); let r;
    for (const g of order) { r = shuffled(asks(g, l, able, rand), rand).map(f => f()).find(x => !used.has(x.id)); if (r) break; }
    r ||= shuffled(asks(order[0], l, able, rand), rand)[0](); used.add(r.id); out.push(r);
  }
  return out;
}
// Every line the game can say, for the recording list.
export const spoken = () => [...WORDS.flatMap(w => LEVELS.filter(l => at(l) >= at(w.level)).map(l => CATCH[l](w.attr))), ...LINES.map(l => l[2]), ...SAYINGS.flatMap(s => [s[5], sayRound(s, () => 0).full]), ...WORDS.map(w => w.attr.replace(/ の$/, ''))].filter((x, i, a) => a.indexOf(x) === i);
