// The stamp book's own words, in English and in easy Japanese. Every kanji has a reading. The switch is the same one as everywhere else (kk-only-ja).
import { h, jp } from './core.js';
import { plain } from './text.js';
import { onlyJa } from './anime-ja.js';
import { QUESTS } from './quests.js';
import { ANIME } from './anime-list.js';
import { PLACE_STAMPS } from './stamp-places.js';
import { LINE } from './stamp-list.js';
import { bare, isOwnId } from './stamp-format.js';
const n_ = n => n.toLocaleString('en'), s = (n, one, many = one + 's') => `${n_(n)} ${n === 1 ? one : many}`;
export const WORDS = {
  toread: ['Read', '読[よ]む'], book: ['Stamp book', 'スタンプ 帳[ちょう]'], cover: ['Cover', '表紙[ひょうし]'], frontpage: ['Front page', '最初[さいしょ] の ページ'], find: ['Find a stamp', 'スタンプ を 探[さが]す'], parts: ['Parts of the book', '本[ほん] の 中[なか]'],
  inside: n => [n ? `${s(n, 'stamp')} inside.` : 'Empty for now, and every stop on the map has a stamp for it.', n ? `スタンプ が ${n_(n)} 個[こ] あります 。` : 'まだ スタンプ は ありません 。 地図[ちず] の 駅[えき] で もらえます 。'],
  open: ['Open the book', '本[ほん] を 開[ひら]く'], change: ['Change the cover', '表紙[ひょうし] を 変[か]える'], nameon: ['Name on the cover', '表紙[ひょうし] の 名前[なまえ]'], save: ['Save', '保存[ほぞん]'], shut: ['Close', '閉[と]じる'], onlyja: ['Japanese only', '日本語[にほんご] だけ'],
  navy: ['Night train', '夜[よる] の 電車[でんしゃ]'], red: ['Red lacquer', '赤[あか]い うるし'], green: ['Pine', '松[まつ]'], plum: ['Plum', '梅[うめ]'], gold: ['Mustard', 'からし'], teal: ['Sea', '海[うみ]'],
  newest: ['Newest', '新[あたら]しい スタンプ'], contents: ['Contents', 'もくじ'], first: ['Your first stamp will land here.', '最初[さいしょ] の スタンプ は ここ に 押[お]します 。'], first2: ['Finish a lesson, read a story or try a side quest, and it’s yours.', 'レッスン や 物語[ものがたり] が 終[お]わる と 、 もらえます 。'], map: ['Go to the map', '地図[ちず] へ'],
  of: (a, b) => [`${n_(a)} of ${n_(b)}`, `${n_(a)} / ${n_(b)}`], total: (a, b) => [`${n_(a)} of ${n_(b)} stamps`, `スタンプ ${n_(b)} 個[こ] の 中[なか] で ${n_(a)} 個[こ]`], waiting: ['Every page is waiting for its first stamp.', 'どの ページ も 最初[さいしょ] の スタンプ を 待[ま]って います 。'],
  special: ['Special stamps', '特別[とくべつ] な スタンプ'], special2: (a, b) => [`Silver, gold, shimmering ink and rainbow foil. ${a ? `You have ${a} of ${b}.` : `There are ${b} to find.`}`, a ? `銀[ぎん] 、 金[きん] 、 虹色[にじいろ] 。 ${b} 個[こ] の 中[なか] で ${a} 個[こ] あります 。` : `銀[ぎん] 、 金[きん] 、 虹色[にじいろ] 。 ${b} 個[こ] あります 。`],
  specialabout: ['Printed in silver, gold, shimmering ink or rainbow foil. They take more work, or a little curiosity.', '銀[ぎん] や 金[きん] や 虹色[にじいろ] の スタンプ です 。 たくさん がんばる と もらえます 。'], findabout: ['Search every stamp in the book.', '全部[ぜんぶ] の スタンプ の 中[なか] から 探[さが]します 。'],
  have: (a, b) => [`You have ${n_(a)} of ${n_(b)}.`, `${n_(b)} 個[こ] の 中[なか] で ${n_(a)} 個[こ] あります 。`], secrets: n => [`And ${n === 1 ? 'a surprise' : n + ' surprises'}.`, `ひみつ の スタンプ も ${n} 個[こ] あります 。`],
  show: ['Show', '見[み]せる もの'], all: ['All', '全部[ぜんぶ]'], got: ['Collected', 'もらった'], not: ['Still to find', 'まだ'], jump: ['Jump to', '行[い]く ところ'], input: ['A name, a word or a line', '名前[なまえ] や 言葉[ことば]'], found: n => [n ? `${n_(n)} found` : 'None found', n ? `${n_(n)} 個[こ] 見[み]つかりました` : '見[み]つかりません でした'],
  none: ['No stamp by that name. Try another word, in English or Japanese.', 'その 名前[なまえ] の スタンプ は ありません 。 ほか の 言葉[ことば] で 探[さが]して ください 。'], nonegot: ['Nothing here yet. Choose All to see what you could find.', 'まだ ありません 。 「 全部[ぜんぶ] 」 を 選[えら]ぶ と 、 ほか の スタンプ が 見[み]えます 。'], nonenot: ['You’ve found every one of these!', '全部[ぜんぶ] あつめました ！'], nonesecret: ['There are only surprises here so far.', 'ここ に は ひみつ の スタンプ だけ あります 。'], nonehere: ['Nothing here yet.', 'まだ ありません 。'],
  back: ['Back', '前[まえ]'], next: ['Next', '次[つぎ]'], page: (a, n) => [`Page ${a} of ${n}`, `${a} / ${n} ページ`], pages: (a, b, n) => [`Pages ${a} and ${b} of ${n}`, `${a} ・ ${b} / ${n} ページ`], leaf: (g, a, n) => [`${g}, page ${a} of ${n}`, `${g} 、 ${a} / ${n} ページ`],
  secret: ['A surprise', 'ひみつ'], secretsay: ['A secret stamp, still to be found.', 'ひみつ の スタンプ 。 まだ ありません 。'], secret1: ['A secret stamp', 'ひみつ の スタンプ'], secret2: g => [`One of the endings of “${g}”. Which one is for you to find out.`, `「 ${g} 」 の 終[お]わり方[かた] の 一[ひと]つ です 。`], secret3: ['This one is a surprise. It turns up when you least expect it.', 'いつ もらえる か は 、 ひみつ です 。'],
  collected: d => [`Collected ${d}.`, `${d} に もらいました 。`], tocollect: ['Still to collect.', 'まだ ありません 。'], howgot: ['How it’s earned', 'もらい方[かた]'], howto: ['How to earn it', 'もらい方[かた]'], toget: ['To earn these', 'もらい方[かた]'], owner: ['The owner of the server gives this one', 'サーバー の 人[ひと] が くれます'], train: ['Best train here', '一番[いちばん] 速[はや]かった 電車[でんしゃ]'], from: n => [`From ${n}.`, `${n} の スタンプ`], words: ['Words in this stamp', 'この スタンプ の 言葉[ことば]'], hear: ['Hear it', '聞[き]く'], hearname: ['Hear the name', '名前[なまえ] を 聞[き]く'],
  silver: ['Silver ink', '銀[ぎん] の インク'], goldink: ['Gold ink', '金[きん] の インク'], shimmer: ['Shimmering ink', 'きらきら の インク'], foil: ['Rainbow foil', '虹色[にじいろ] の 箔[はく]'],
  take: ['Take me there', 'そこ へ 行[い]く'], tolines: ['Go to this stop', 'この 駅[えき] へ'], toquests: ['Go to this quest', 'この クエスト へ'], totalks: ['Go to this conversation', 'この 会話[かいわ] へ'], tostories: ['Go to this story', 'この 物語[ものがたり] へ'], toradio: ['Listen to this programme', 'この ラジオ を 聞[き]く'], tonews: ['Open the newspaper', '新聞[しんぶん] を 読[よ]む'], tomanga: ['Read this manga', 'この 漫画[まんが] を 読[よ]む'], toanime: ['Watch this episode', 'この 話[はなし] を 見[み]る'], toseries: ['Go to this series', 'この アニメ へ'], toplaces: ['Go to the map of Japan', '日本[にほん] の 地図[ちず] へ'], tostation: ['Go to My Station', '私[わたし] の 駅[えき] へ'], totests: ['Go to the tests', 'テスト へ'], toexpress: ['Go to the map', '地図[ちず] へ'], todaily: ['Take a look', '見[み]て みる'], todays: ['See your study days', '勉強[べんきょう] した 日[ひ] を 見[み]る'],
  ep: n => [`Episode ${n}`, `第[だい] ${n} 話[わ]`], season: n => [`Season ${n}`, `シーズン ${n}`], series: ['The whole series', 'シリーズ 全部[ぜんぶ]'],
  seen: (a, n) => [`${a} of ${n} episodes finished`, `全[ぜん] ${n} 話[わ] の 中[なか] で ${a} 話[わ] 見[み]ました`],
  more: (out, a) => [a >= out ? 'You’ve finished everything that’s out. More episodes are still coming, and this stamp waits for the last one.' : `${s(out, 'episode')} ${out === 1 ? 'is' : 'are'} out so far, and more are still coming. This stamp waits for the last one.`, a >= out ? '今[いま] ある 話[はなし] は 全部[ぜんぶ] 見[み]ました 。 新[あたら]しい 話[はなし] も 来[き]ます 。 最後[さいご] の 話[はなし] まで 見[み]る と もらえます 。' : `今[いま] は ${out} 話[わ] あります 。 新[あたら]しい 話[はなし] も 来[き]ます 。 最後[さいご] の 話[はなし] まで 見[み]る と もらえます 。`],
  allout: ['Every episode is out. Finish them all for this stamp.', '話[はなし] は 全部[ぜんぶ] あります 。 全部[ぜんぶ] 見[み]る と もらえます 。'], wholeseries: ['You finished the whole series!', 'シリーズ を 全部[ぜんぶ] 見[み]ました ！'], wholeseason: ['You finished the whole season!', 'シーズン を 全部[ぜんぶ] 見[み]ました ！'],
  newstamp: ['New stamp!', '新[あたら]しい スタンプ ！'], hadstamp: ['You already have this stamp', 'この スタンプ は もう あります'], later: ['We couldn’t reach the server. Your stamp will come once you’re back online.', 'インターネット に つながって いません 。 スタンプ は 後[あと] で 来[き]ます 。'], pressing: ['Your stamp is on its way…', 'スタンプ を 押[お]して います …'], trouble: ['We couldn’t save this ending, so there’s no stamp yet. Watch the end once more to try again.', '保存[ほぞん] できません でした 。 もう 一度[いちど] 最後[さいご] を 見[み]て ください 。'],
};
export const pairOf = (k, ...x) => (typeof WORDS[k] === 'function' ? WORDS[k](...x) : WORDS[k]);
// W: for the page. P: plain text, for labels.
export const W = (k, ...x) => { const [en, ja] = pairOf(k, ...x); return onlyJa() ? jp(ja) : en; }, P = (k, ...x) => { const [en, ja] = pairOf(k, ...x); return onlyJa() ? plain(ja) : en; };

// The names and descriptions of the parts of the book.
const PART = {
  lines: ['レッスン', '駅[えき] の レッスン が 終[お]わる と もらえます 。'], quests: ['クエスト', '終[お]わり方[かた] は いくつ も あります 。 一[ひと]つ ずつ スタンプ が あります 。'], talks: ['会話[かいわ]', '会話[かいわ] を した スタンプ です 。'], stories: ['物語[ものがたり]', '物語[ものがたり] を 最後[さいご] まで 読[よ]む と もらえます 。'], radio: ['ラジオ', 'ラジオ を 聞[き]く と もらえます 。'], news: ['新聞[しんぶん]', '新聞[しんぶん] を 読[よ]む と もらえます 。'],
  manga: ['漫画[まんが]', '漫画[まんが] を 最後[さいご] まで 読[よ]む と もらえます 。'], anime: ['アニメ', '一話[いちわ] に 一[ひと]つ 。 シリーズ を 全部[ぜんぶ] 見[み]る と 、 虹色[にじいろ] の スタンプ が もらえます 。'], tests: ['テスト', 'テスト を する と もらえます 。'], station: ['私[わたし] の 駅[えき]', '駅[えき] の みんな から もらいます 。'], places: ['日本[にほん] 一周[いっしゅう]', '日本[にほん] の いろいろ な 所[ところ] に 行[い]く と もらえます 。'], express: ['急行[きゅうこう] チャレンジ', '自分[じぶん] と 競争[きょうそう] する と もらえます 。'], daily: ['毎日[まいにち]', '勉強[べんきょう] を 続[つづ]ける と もらえます 。'], days: ['特別[とくべつ] な 日[ひ]', '一年[いちねん] に 一度[いちど] の 日[ひ] に 勉強[べんきょう] する と もらえます 。 来年[らいねん] も できます 。'], own: ['この サーバー', 'サーバー の 人[ひと] が 作[つく]りました 。'],
};
export const partName = p => (onlyJa() && (p.id !== 'own' || p.name === 'This server') && PART[p.id] ? jp(PART[p.id][0]) : p.name), partAbout = p => (onlyJa() && PART[p.id] ? jp(PART[p.id][1]) : p.about), partPlain = p => (onlyJa() && (p.id !== 'own' || p.name === 'This server') && PART[p.id] ? plain(PART[p.id][0]) : p.name);

// The heading a stamp is under, in Japanese. Without one it stays as it is, such as the name of a server.
const GROUP = { 'Whole lines': '全線[ぜんせん]', 'Reading quests': '読[よ]む クエスト', 'Practice tests': '練習[れんしゅう] テスト', 'Graded tests': '時間[じかん] を 計[はか]る テスト', 'Days of study': '勉強[べんきょう] した 日[ひ]', 'Words and letters': '言葉[ことば] と 文字[もじ]', 'January to March': '一月[いちがつ] から 三月[さんがつ]', 'April to June': '四月[しがつ] から 六月[ろくがつ]', 'July to September': '七月[しちがつ] から 九月[くがつ]', 'October to December': '十月[じゅうがつ] から 十二月[じゅうにがつ]', Regions: '地方[ちほう]' };
let groups = null; const curly = t => t.replace(/'/g, '’');
const groupJa = g => { groups ??= new Map([...Object.values(LINE).map(([ja, en]) => [en, ja]), ...QUESTS.map(q => [curly(q.en), q.title]), ...ANIME.map(a => [curly(a.show), a.showJa]), ...PLACE_STAMPS.filter(p => p.id.startsWith('place:region:')).map(p => [p.en, p.ja]), ...Object.entries(GROUP)]); return groups.get(g); };
export const groupName = g => (onlyJa() && groupJa(g) ? jp(groupJa(g)) : g), groupPlain = g => (onlyJa() && groupJa(g) ? plain(groupJa(g)) : g);

// How to get one, in Japanese. null: only the English is known, such as an owner's own words.
const EXPRESS = { rapid: '快速[かいそく] の 速[はや]さ で レッスン を 終[お]わる', express: '急行[きゅうこう] の 速[はや]さ で レッスン を 終[お]わる', limited: '特急[とっきゅう] の 速[はや]さ で レッスン を 終[お]わる', bullet: '新幹線[しんかんせん] の 速[はや]さ で レッスン を 終[お]わる', clean: '一度[いちど] も まちがえない で 終[お]わる', ghost: '自分[じぶん] の 一番[いちばん] いい 時間[じかん] に 勝[か]つ', line: '一[ひと]つ の 線[せん] を 全部[ぜんぶ] 走[はし]る', calm: '急[いそ]がない で 、 ゆっくり 終[お]わる' };
// Days with a reading of their own, such as 3日. The reading goes over the number too, so ruby() below puts it there.
const YOMI = { 1: 'ついたち', 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか', 6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか', 14: 'じゅうよっか', 20: 'はつか', 24: 'にじゅうよっか' }, dayJa = d => `${d}日[${YOMI[d] || 'にち'}]`;
function howJa(s) {
  const e = s.earn || {}; if (isOwnId(s.id)) return null;
  if (e.when === 'season') return s.id.startsWith('s:series:') ? 'この アニメ を 最初[さいしょ] から 最後[さいご] の 話[はなし] まで 全部[ぜんぶ] 見[み]る' : 'この シーズン の 話[はなし] を 全部[ぜんぶ] 見[み]る';
  if (e.when === 'stop') return 'この 駅[えき] の 問題[もんだい] に 全部[ぜんぶ] 一回[いっかい] 答[こた]える'; if (e.when === 'line') return 'この 線[せん] の 駅[えき] の スタンプ を 全部[ぜんぶ] 集[あつ]める';
  if (e.when === 'days') return `${n_(e.n)} 日[にち] 勉強[べんきょう] する 。 続[つづ]けて で なくて も いい です`; if (e.when === 'words') return `言葉[ことば] や 文字[もじ] に ${n_(e.n)} 個[こ] 出会[であ]う`; if (e.when === 'writing') return `${e.set === 'hiragana' ? 'ひらがな' : 'カタカナ'} を 全部[ぜんぶ] 、 見[み]ない で 一回[いっかい] 書[か]く`;
  if (e.when === 'date') { const [m, d] = e.on.split('-').slice(-2).map(Number); return `${m}月[がつ] ${dayJa(d)} に 勉強[べんきょう] する 。 何年[なんねん] でも いい です`; }
  if (e.when === 'exam') return `${e.level} の 練習[れんしゅう] テスト ${e.result === 'pass' ? 'に 合格[ごうかく] する' : 'を 最後[さいご] まで する'}`; if (e.when === 'graded') return `${e.level === 'ALL' ? '全部[ぜんぶ] の レベル' : e.level} の テスト を 時間[じかん] を 計[はか]って ${{ finish: '最後[さいご] まで する', pass: '合格[ごうかく] する', top: '一番[いちばん] いい 成績[せいせき] で 合格[ごうかく] する' }[e.stamp]}`;
  if (e.when === 'met') return s.id === 'place:japan' ? '四十七[よんじゅうなな] の 都道府県[とどうふけん] に 全部[ぜんぶ] 出会[であ]う' : s.id.startsWith('place:region:') ? 'この 地方[ちほう] の 県[けん] に 全部[ぜんぶ] 出会[であ]う' : '「 日本[にほん] 一周[いっしゅう] 」 で ここ に 出会[であ]う';
  if (s.section === 'express') return EXPRESS[s.id.slice(10)] || null;
  return { quests: '最後[さいご] まで する 。 終[お]わり方[かた] は いくつ も あります', talks: '会話[かいわ] を 聞[き]いて 、 自分[じぶん] も 話[はな]す', stories: 'この 物語[ものがたり] を 最後[さいご] まで 読[よ]む', radio: 'この ラジオ を 聞[き]く', news: 'この 記事[きじ] を 一[ひと]つ 読[よ]む', manga: 'この 漫画[まんが] を 最後[さいご] まで 読[よ]む', anime: 'この 話[はなし] を 最後[さいご] まで 見[み]る 。 どちら の 終[お]わり でも いい です' }[s.section] || null;
}
const SAME = { anime: 'Watch it to the end. Either ending counts' };
// why: the hint. short: for a whole page of them, where "this one" is enough.
export const howTo = (s, did) => { const ja = onlyJa() && howJa(s); return ja ? [ruby(ja), plain(ja)] : [did || s.how || pairOf('owner')[0], did || s.how || pairOf('owner')[0]]; };
export const hint = s => { const ja = onlyJa() && howJa(s); return ja || (s.section === 'anime' && s.earn.when === 'scene' && SAME.anime) || s.how || ''; };
export const ruby = t => { if (!/\[[^\]]+\]/.test(t)) return t; const [, a, d, r, b] = /^([^]*?)(\d+日)\[((?!にち)[^\]]+)\]([^]*)$/.exec(t) || []; return d ? [a && jp(a), h('ruby', d, h('rt', r)), b && jp(b)] : jp(t); };
const MONTHS = { day: 'numeric', month: 'long', year: 'numeric' };
export const dateOf = ts => { const d = new Date(ts); return onlyJa() ? `${d.getFullYear()}年[ねん] ${d.getMonth() + 1}月[がつ] ${dayJa(d.getDate())}` : d.toLocaleDateString('en-US', MONTHS); };
export const jaName = s => jp(s.kana && !/\[/.test(s.ja) ? `${s.ja}[${s.kana}]` : s.ja), jaPlain = s => bare(s.ja);
export { onlyJa };
export const only = again => h('button.btn.quiet.bookja', { type: 'button', 'aria-pressed': String(onlyJa()), onclick: again }, h('span', { lang: 'ja' }, jp(WORDS.onlyja[1])), !onlyJa() && h('small', WORDS.onlyja[0]));
