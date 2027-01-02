// Stamps for places in Japan: one for each prefecture, one for each region, and one for the whole country. docs/STAMPS.md explains the format.
// Each prefecture's own outline is the main picture, with something it's known for. All drawn for Kakueki: none of them copies a real station stamp, a crest or a mascot.
import { REGION, pieces } from './japan-art.js';
const f1 = n => +n.toFixed(1), area = p => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(a / 2); };
// Outlines made to fit a stamp: 26 across or down, whichever is longer, around their own middle. Small islands far from the rest are left out, and so are Tokyo's, which are too far down for the rest to be seen.
function outline(ns) {
  const rings = ns.flatMap(n => { const own = pieces(n), big = area(own[0].pts); return own.filter((r, i) => !i || (![13, 47].includes(n) && r.frame === own[0].frame && area(r.pts) > big * .02)); }).map(r => r.pts), all = rings.flat(), xs = all.map(p => p[0]), ys = all.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = 26 / Math.max(x1 - x0, y1 - y0);
  const d = rings.map(r => { let last; return 'M' + r.map(([x, y]) => `${f1((x - (x0 + x1) / 2) * k)} ${f1((y - (y0 + y1) / 2) * k)}`).filter(s => s !== last && (last = s)).join('L') + 'z'; }).join('');
  return `<path d="${d}" fill="var(--stamp-paper,#FFFBF0)" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/><path d="${d}" fill="currentColor" fill-opacity=".2"/>`;
}
const two = n => String(n).padStart(2, '0');
// number | id | name | English | pictures | the word under it | its reading | what it means
const LIST = `1|hokkaido|北海道[ほっかいどう]|Hokkaido|snow|雪|ゆき|snow
2|aomori|青森県[あおもりけん]|Aomori|apple|りんご||apple
3|iwate|岩手県[いわてけん]|Iwate|kettle|鉄器|てっき|ironware
4|miyagi|宮城県[みやぎけん]|Miyagi|wishes|七夕|たなばた|the Star Festival
5|akita|秋田県[あきたけん]|Akita|lamp|竿燈|かんとう|poles of lanterns
6|yamagata|山形県[やまがたけん]|Yamagata|shogi|将棋|しょうぎ|shogi
7|fukushima|福島県[ふくしまけん]|Fukushima|castle|会津|あいづ|Aizu, an old castle town here
8|ibaraki|茨城県[いばらきけん]|Ibaraki|flower|れんこん||lotus root
9|tochigi|栃木県[とちぎけん]|Tochigi|drops|滝|たき|waterfall
10|gunma|群馬県[ぐんまけん]|Gunma|steam|温泉|おんせん|hot spring
11|saitama|埼玉県[さいたまけん]|Saitama|dolls|人形|にんぎょう|doll
12|chiba|千葉県[ちばけん]|Chiba|plane|空港|くうこう|airport
13|tokyo|東京都[とうきょうと]|Tokyo|city|首都|しゅと|capital
14|kanagawa|神奈川県[かながわけん]|Kanagawa|ship|港|みなと|harbor
15|niigata|新潟県[にいがたけん]|Niigata|rice|お米|おこめ|rice
16|toyama|富山県[とやまけん]|Toyama|hill|立山|たてやま|Tateyama, a mountain here
17|ishikawa|石川県[いしかわけん]|Ishikawa|bowl|漆器|しっき|lacquerware
18|fukui|福井県[ふくいけん]|Fukui|glasses|めがね||glasses
19|yamanashi|山梨県[やまなしけん]|Yamanashi|fuji|富士山|ふじさん|Mount Fuji
20|nagano|長野県[ながのけん]|Nagano|hill snow|高原|こうげん|highland
21|gifu|岐阜県[ぎふけん]|Gifu|house|合掌造り|がっしょうづくり|steep thatched houses
22|shizuoka|静岡県[しずおかけん]|Shizuoka|tea|お茶|おちゃ|tea
23|aichi|愛知県[あいちけん]|Aichi|car|自動車|じどうしゃ|car
24|mie|三重県[みえけん]|Mie|torii|伊勢|いせ|Ise, home of a great shrine
25|shiga|滋賀県[しがけん]|Shiga|waves|琵琶湖|びわこ|Lake Biwa
26|kyoto|京都府[きょうとふ]|Kyoto|maple|古都|こと|old capital
27|osaka|大阪府[おおさかふ]|Osaka|dango|たこ焼き|たこやき|takoyaki
28|hyogo|兵庫県[ひょうごけん]|Hyogo|castle|姫路城|ひめじじょう|Himeji Castle
29|nara|奈良県[ならけん]|Nara|tree|お寺|おてら|temple
30|wakayama|和歌山県[わかやまけん]|Wakayama|plum|梅|うめ|plum
31|tottori|鳥取県[とっとりけん]|Tottori|sun|砂丘|さきゅう|sand dune
32|shimane|島根県[しまねけん]|Shimane|torii|出雲|いずも|Izumo, home of a great shrine
33|okayama|岡山県[おかやまけん]|Okayama|bridge|大橋|おおはし|great bridge
34|hiroshima|広島県[ひろしまけん]|Hiroshima|crane|平和|へいわ|peace
35|yamaguchi|山口県[やまぐちけん]|Yamaguchi|fish|ふぐ||pufferfish
36|tokushima|徳島県[とくしまけん]|Tokushima|waves|うず潮|うずしお|whirlpool
37|kagawa|香川県[かがわけん]|Kagawa|ramen|うどん||udon
38|ehime|愛媛県[えひめけん]|Ehime|steam|道後温泉|どうごおんせん|Dogo hot spring
39|kochi|高知県[こうちけん]|Kochi|fish|かつお||bonito
40|fukuoka|福岡県[ふくおかけん]|Fukuoka|lamp|祭り|まつり|festival
41|saga|佐賀県[さがけん]|Saga|balloon|気球|ききゅう|hot-air balloon
42|nagasaki|長崎県[ながさきけん]|Nagasaki|ship|出島|でじま|Dejima, an old trading island
43|kumamoto|熊本県[くまもとけん]|Kumamoto|melon|すいか||watermelon
44|oita|大分県[おおいたけん]|Oita|steam|別府|べっぷ|Beppu, a hot spring town
45|miyazaki|宮崎県[みやざきけん]|Miyazaki|sun|日向|ひゅうが|Hyuga, the old name of this land
46|kagoshima|鹿児島県[かごしまけん]|Kagoshima|rocket|ロケット||rocket
47|okinawa|沖縄県[おきなわけん]|Okinawa|sunflower|南国|なんごく|a warm southern land`.split('\n').map(l => l.split('|'));
const REGIONS = [['hokkaido', '北海道地方[ほっかいどうちほう]', 'Hokkaido region'], ['tohoku', '東北地方[とうほくちほう]', 'Tohoku region'], ['kanto', '関東地方[かんとうちほう]', 'Kanto region'], ['chubu', '中部地方[ちゅうぶちほう]', 'Chubu region'], ['kansai', '近畿地方[きんきちほう]', 'Kinki region (Kansai)'], ['chugoku', '中国地方[ちゅうごくちほう]', 'Chugoku region'], ['shikoku', '四国地方[しこくちほう]', 'Shikoku region'], ['kyushu', '九州地方[きゅうしゅうちほう]', 'Kyushu region']];
const INK = { hokkaido: ['#0B6291', '#B3352B'], tohoku: ['#C2410C', '#1F7A4A'], kanto: ['#8A5A00', '#2B4A9B'], chubu: ['#1F7A4A', '#C2410C'], kansai: ['#0F6E6E', '#B02F63'], chugoku: ['#2B4A9B', '#8A5A00'], shikoku: ['#6B4A9E', '#4D7C0F'], kyushu: ['#B02F63', '#0F6E6E'] }, SHAPE = ['round', 'scallop', 'octagon', 'soft', 'flower', 'hexagon', 'plum', 'wavy'], BORDER = ['double', 'single', 'beads', 'rails', 'dotted'];
const bare = s => s.replace(/\[[^\]]*\]/g, ''), from = '#/places', id = (_, x) => 'pl:' + x;
// The picture sits where the outline leaves the most room, so the shape can still be told at a glance.
const SIDE = [[70, 64], [30, 64], [69, 36], [31, 36]];
const roomy = n => { const r = pieces(n)[0].pts, xs = r.map(p => p[0]), ys = r.map(p => p[1]), x0 = Math.min(...xs), w = Math.max(...xs) - x0, y0 = Math.min(...ys), t = Math.max(...ys) - y0, k = Math.max(w, t), c = ([sx, sy]) => r.filter(([x, y]) => Math.hypot((x - x0 - w / 2) / k * 52 + 50 - sx, (y - y0 - t / 2) / k * 52 + 50 - sy) < 15).length; return [...SIDE].sort((a, b) => c(a) - c(b))[0]; };
export const PLACE_STAMPS = [
  ...LIST.map(([n, key, ja, en, pics, word, read, mean]) => { const region = Object.keys(REGION).find(r => REGION[r].includes(+n)), [ink, ink2] = INK[region], spot = roomy(+n); return { id: 'place:' + key, section: 'places', group: REGIONS.find(r => r[0] === region)[2], ja, en, how: `Meet ${en} on the journey around Japan`, words: [[read ? ruby(word, read) : word, mean]], from, earn: { when: 'met', of: [id(0, key)] },
    design: { shape: SHAPE[+n % 8], border: BORDER[+n % 5], ink, ink2, parts: [{ part: 'pref-' + two(n), x: 50, y: 50, size: 200 }, ...pics.split(' ').map((part, i) => ({ part, x: i ? 100 - spot[0] : spot[0], y: i ? 100 - spot[1] : spot[1], size: i ? 62 : 84, ink: 2 }))], top: bare(ja), bottom: en.toUpperCase() } }; }),
  ...REGIONS.map(([r, ja, en]) => ({ id: 'place:region:' + r, section: 'places', group: 'Regions', ja, en, how: `Meet every prefecture in ${en.replace(/ region.*/, '')}`, from, earn: { when: 'met', of: LIST.filter(l => REGION[r].includes(+l[0])).map(l => id(0, l[1])) }, design: { shape: 'sun', border: 'double', ink: INK[r][0], ink2: INK[r][1], finish: 'silver', parts: [{ part: 'region-' + r, x: 50, y: 50, size: 210 }], top: bare(ja), bottom: r === 'kansai' ? 'KINKI' : r.toUpperCase() } })),
  { id: 'place:japan', section: 'places', group: 'Regions', ja: '日本一周[にほんいっしゅう]', en: 'All the way around Japan', how: 'Meet all 47 prefectures', words: [['一周[いっしゅう]', 'once around']], from, earn: { when: 'met', of: LIST.map(l => id(0, l[1])) }, design: { shape: 'scallop', border: 'rails', ink: '#B3352B', ink2: '#0B6291', finish: 'gold', parts: [{ part: 'japan', x: 50, y: 49, size: 215 }, { part: 'train', x: 31, y: 36, size: 88, ink: 2 }], top: '日本一周', bottom: 'ALL 47' } },
];
// A word such as たこ焼き with its reading over the kanji only.
function ruby(w, r) { const runs = w.match(/[一-鿿々]+|[^一-鿿々]+/g), kanji = /[一-鿿]/, m = new RegExp('^' + runs.map(x => (kanji.test(x) ? '(.+)' : x)).join('') + '$').exec(r); let n = 0; return runs.map(x => (kanji.test(x) ? `${x}[${m[++n]}]` : x)).join(''); }
const later = ns => { let art; return () => art ??= outline(ns); };
export const PLACE_PARTS = { ...Object.fromEntries(LIST.map(([n, , , en]) => ['pref-' + two(n), [en, 'Map of Japan', later([+n])]])), ...Object.fromEntries(REGIONS.map(([r, , en]) => ['region-' + r, [en, 'Map of Japan', later(r === 'kyushu' ? REGION[r].slice(0, 7) : REGION[r])]])), japan: ['Japan', 'Map of Japan', later(Array.from({ length: 46 }, (_, i) => i + 1))] };
