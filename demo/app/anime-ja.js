// The anime player's own words, in English and in easy Japanese, for anyone who has turned English off.
// The switch is the same one as on the other pages (kk-only-ja), so it's only chosen once. Every kanji has a reading.
import { toRomaji } from './kana.js';
import { parseTokens } from './text.js';
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
export const onlyJa = () => keep('kk-only-ja') === '1', setOnlyJa = on => keep('kk-only-ja', on ? '1' : '0');
// What to say: a pair, or something that makes a pair.
export const SAY = {
  tuning: ['Tuning in…', '準備[じゅんび] して います 。'], nosignal: ['No signal', '映[うつ]りません'], lost: ['This episode couldn\'t be loaded. Check your connection, then try again.', 'この アニメ を 開[ひら]けません でした 。 インターネット を 見[み]て 、 もう 一度[いちど] お願[ねが]い します 。'],
  retry: ['Try again', 'もう 一度[いちど]'], back: ['Back to Anime', 'アニメ の 棚[たな] に 戻[もど]る'], close: ['Close the anime', 'アニメ を 閉[と]じる'], shut: ['Close', '閉[と]じる'],
  on: ['Turn on the TV', 'テレビ を つける'], off: ['Turn the TV off', 'テレビ を 消[け]す'], isoff: ['The television is off.', 'テレビ は 消[き]えて います 。'], restart: ['Start again', '最初[さいしょ] から 見[み]る'], resume: ['Carry on watching', '続[つづ]き を 見[み]る'], from: (en, ja) => [`Carry on from “${en}”`, `「 ${ja} 」 の 続[つづ]き を 見[み]る`],
  nextscene: ['Next scene', '次[つぎ] の 場面[ばめん]'], lastscene: ['Scene before', '前[まえ] の 場面[ばめん]'], play: ['Play', '見[み]る'], pause: ['Pause', '止[と]める'], full: ['Full screen', '大[おお]きい 画面[がめん]'], prev: ['Line before', '前[まえ] の 言葉[ことば]'], next: ['Next line', '次[つぎ] の 言葉[ことば]'], hear: ['Hear that line again', 'もう 一度[いちど] 聞[き]く'],
  playing: ['Playing', '見[み]る とき の ボタン'], help: ['Help', '手伝[てつだ]い の ボタン'], subs: ['Subtitles', '字幕[じまく]'], english: ['English', '英語[えいご]'], natural: ['More natural English', '自然[しぜん] な 英語[えいご]'], script: ['Script', '台本[だいほん]'], chapters: ['Chapters', '章[しょう]'], romaji: ['Sounds in English letters', 'ローマ字[じ]'],
  nosubs: ['Subtitles are off. Listen closely!', '字幕[じまく] は ありません 。 よく 聞[き]いて ください 。'], nosubs2: ['Subtitles are off.', '字幕[じまく] は ありません 。'], ahead: ['NEXT TIME', '次回[じかい]'], recap: ['PREVIOUSLY', '前回[ぜんかい]'], skip: ['Skip', '飛[と]ばす'], episode: n => [`Episode ${n}`, `第[だい] ${n} 話[わ]`], announce: ['Announcement', '放送[ほうそう]'],
  think: [', thinking', '（ 心[こころ] の 中[なか] ）'], write: [', in writing', '（ 書[か]いた 言葉[ことば] ）'], phone: [', on the phone', '（ 電話[でんわ] ）'], whisper: [', whispering', '（ 小[ちい]さい 声[こえ] ）'],
  says: (en, ja) => [`What does ${en} say?`, `${ja} は 何[なん] と 言[い]います か 。`], writes: (en, ja) => [`What does ${en} write?`, `${ja} は 何[なん] と 書[か]きます か 。`], close1: ['Close! That isn\'t quite what they needed to hear.', 'おしい ！ 少[すこ]し 違[ちが]います 。'], meant: ['Is that what you meant?', '本当[ほんとう] に 、 そう 言[い]いたい です か 。'], other: ['Wait, I meant something else', ''], keep: ['Yes, go with it', ''],
  host: ['Ponkotsu No. 3, the robot, is hosting a quiz show.', 'ロボット の ポンコツ 3[さん] 号[ごう] が 、 クイズ を 出[だ]して います 。'], brake: ['Quick break with Ponkotsu', 'ポンコツ の クイズ'], show: (n, all) => [`Ponkotsu's quiz show · ${n} of ${all}`, `ポンコツ の クイズ ・ ${n} / ${all}`], right: ['That\'s right.', 'その とおり です 。'], wrong: ['Even the robot gets things wrong. Try again.', 'ロボット も 間違[まちが]えます 。 もう 一度[いちど] どうぞ 。'],
  skipcredits: ['Skip the credits', 'エンディング を 飛[と]ばす'],
  credits: ['The end credits. Everybody from this episode rides past in a train.', 'エンディング です 。 みんな が 電車[でんしゃ] に 乗[の]って います 。'],
  nextq: ['Next question', '次[つぎ] の 問題[もんだい]'], resume2: ['Back to the story', 'お話[はなし] に 戻[もど]る'], seeend: ['See your ending', '結末[けつまつ] を 見[み]る'], rewatch: ['Watch that bit again', 'そこ を もう 一度[いちど] 見[み]る'],
  good: ['Good ending', 'いい 結末[けつまつ]'], oops: ['Funny ending', '楽[たの]しい 結末[けつまつ]'], end: ['The end', '終[お]わり'], scenic: ['You took the scenic route.', '少[すこ]し 遠回[とおまわ]り しました ね 。'], just: ['You said it just right.', 'ちょうど いい 言葉[ことば] でした ！'],
  add1: ['Add to my reviews', '復習[ふくしゅう] に 入[い]れる'], added1: w => [`${w} is now in your reviews.`, `${w} を 復習[ふくしゅう] に 入[い]れました 。`], unsaved: ['You finished, but we couldn\'t save it. Check your connection.', '最後[さいご] まで 見[み]ました が 、 保存[ほぞん] できません でした 。 インターネット を 見[み]て ください 。'],
  meaning: ['', '英語[えいご] で 意味[いみ] を 見[み]る'], fromhere: ['Play from here', 'ここ から 見[み]る'], new: ['New to Japanese', 'はじめて'],
};
export const pair = (key, ...x) => (typeof SAY[key] === 'function' ? SAY[key](...x) : SAY[key]);
// The sounds of a line in English letters, for newcomers. Small words are written as they're said: は is wa, へ is e and を is o.
const SAID = { は: 'wa', へ: 'e', を: 'o', こんにちは: 'konnichiwa', こんばんは: 'konbanwa', じゃあ: 'jaa' }, MARKS = { '。': '.', '、': ',', '！': '!', '？': '?', '…': '…' };
export function romaji(src) {
  let out = ''; for (const t of parseTokens(src)) { if (t.punct) { out = out.trimEnd() + [...t.surface].map(c => MARKS[c] ?? '').join(''); continue; } out += (out ? ' ' : '') + (SAID[t.kana] || toRomaji(t.kana)); }
  return out.trim().replace(/^(…?)([a-z])|([.!?]…? )([a-z])/g, m => m.toUpperCase());
}
