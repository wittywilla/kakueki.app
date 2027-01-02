// The end credits of an episode: everybody who was in it, as if they were real actors, then the jobs they did "behind the scenes", then the real voices.
import { h, jp } from './core.js'; import { CAST } from './cast.js'; import { parseTokens } from './text.js';
const two = (en, ja) => [h('span.tv-en', en), h('span.tv-ja', jp(ja))];
// Jobs nobody had. The same episode always has the same ones.
export const JOBS = [
  ['Director', '監督[かんとく]'], ['Camera', 'カメラ'], ['Snacks', 'おやつ'], ['Music', '音楽[おんがく]'], ['Naps', '昼寝[ひるね]'], ['Tea', 'お茶[ちゃ]'], ['Tickets', '切符[きっぷ]'], ['Cleaning up', '掃除[そうじ]'], ['Weather', '天気[てんき]'],
  ['Hats', '帽子[ぼうし]'], ['Lost and found', '忘[わす]れ物[もの]'], ['Watching the clock', '時計[とけい]'], ['Lights', '電気[でんき]'], ['Carrying things', '荷物[にもつ]'], ['Saying good morning', 'あいさつ'],
];
// Everybody who's seen or heard in these scenes, in the order of the cast list. Somebody who's only talked about isn't in it.
export function featured(m, scenes) {
  const seen = new Set(), faces = new Set(); for (const x of scenes) for (const t of x.steps) { if (t.who) seen.add(t.who); if (t.t === 'fig') faces.add(t.name); }
  const all = Object.entries(m.cast || {}), named = all.filter(([ja]) => seen.has(ja)), used = new Set(named.map(([, c]) => c.figure));
  return all.filter(([ja, c]) => seen.has(ja) || faces.has(c.figure) && !used.has(c.figure)).map(([ja, c]) => ({ ja, ...c }));
}
// Names that no line of their own episode says with a reading.
const READ = { 黒田: '黒田[くろだ]', 西村: '西村[にしむら]', 掃除の人: '掃除[そうじ] の 人[ひと]', 社長: '社長[しゃちょう]', 花江: '花江[はなえ]', 藤田: '藤田[ふじた]', 堀: '堀[ほり]', 音羽: '音羽[おとは]', 松本: '松本[まつもと]', お父さん: 'お父[とう]さん', 船長: '船長[せんちょう]', 森コーチ: '森[もり]コーチ', 社長: '社長[しゃちょう]', 小さいメイ: '小[ちい]さいメイ', お客さん: 'お客[きゃく]さん', 相川: '相川[あいかわ]', 田辺: '田辺[たなべ]', 原田: '原田[はらだ]', 清: '清[きよし]', 山本: '山本[やまもと]', 若手: '若手[わかて]', 井口: '井口[いぐち]', 冬木: '冬木[ふゆき]', 大槻: '大槻[おおつき]', 戸倉: '戸倉[とくら]', 榊: '榊[さかき]', 水野: '水野[みずの]', 丸橋: '丸橋[まるはし]', 店員: '店員[てんいん]', 真鍋: '真鍋[まなべ]', 九条: '九条[くじょう]', 瓜生: '瓜生[うりゅう]', 静江: '静江[しずえ]', 江本: '江本[えもと]', 浜: '浜[はま]', 真山: '真山[まやま]', 綾瀬: '綾瀬[あやせ]', 久保田: '久保田[くぼた]', 富沢: '富沢[とみざわ]', 山根: '山根[やまね]', 弓削: '弓削[ゆげ]', 千歳: '千歳[ちとせ]', 森: '森[もり]', 配達員: '配達員[はいたついん]', 柴崎: '柴崎[しばさき]', 照子: '照子[てるこ]', 穂積: '穂積[ほづみ]', 西尾: '西尾[にしお]', 大河原: '大河原[おおがわら]', 沢渡: '沢渡[さわたり]', 白瀬: '白瀬[しらせ]', 千佳: '千佳[ちか]', 課長: '課長[かちょう]', 野村: '野村[のむら]', 岡崎: '岡崎[おかざき]', 日野: '日野[ひの]', 雨宮: '雨宮[あまみや]', 風見: '風見[かざみ]', 内田: '内田[うちだ]', 坂東: '坂東[ばんどう]', 深見: '深見[ふかみ]', 石丸: '石丸[いしまる]', 保護者A: '保護者[ほごしゃ] A', 保護者B: '保護者[ほごしゃ] B', ポンコツ3号: 'ポンコツ 3号[さんごう]', ペン田: 'ペン田[だ]', 駅員: '駅員[えきいん]', 車掌: '車掌[しゃしょう]', 子供: '子供[こども]', 運転士: '運転士[うんてんし]', 作業員: '作業員[さぎょういん]', 会社員: '会社員[かいしゃいん]', 業者: '業者[ぎょうしゃ]', 母: '母[はは]', 客: '客[きゃく]', 別の客: '別[べつ] の 客[きゃく]', 園長: '園長[えんちょう]', カイ先生: 'カイ 先生[せんせい]', 男の人: '男[おとこ] の 人[ひと]', 女の人: '女[おんな] の 人[ひと]', 手袋さん: '手袋[てぶくろ] さん', 運転手さん: '運転手[うんてんしゅ] さん', 部長さん: '部長[ぶちょう] さん', 若い源: '若[わか]い 源[げん]', 月島: '月島[つきしま]', 佐々木: '佐々木[ささき]', 田所: '田所[たどころ]', 岡田: '岡田[おかだ]', 青木: '青木[あおき]', 林: '林[はやし]', 大神: '大神[おおがみ]', 黒川: '黒川[くろかわ]', 花井: '花井[はない]', 大森: '大森[おおもり]', 柴田: '柴田[しばた]', 久田: '久田[ひさだ]', 杉森: '杉森[すぎもり]', 久世: '久世[くぜ]', 星野: '星野[ほしの]', 浜野: '浜野[はまの]', 立川: '立川[たちかわ]', 小川: '小川[おがわ]', 西: '西[にし]', 向井: '向井[むかい]', 太田さん: '太田[おおた] さん', 古賀さん: '古賀[こが] さん', 男の子: '男[おとこ] の 子[こ]', 監視員: '監視員[かんしいん]', 白田: '白田[しろた]', 黒田: '黒田[くろだ]', 駅長さん: '駅長[えきちょう]さん', ホシロ先生: 'ホシロ 先生[せんせい]', プリヤ先生: 'プリヤ 先生[せんせい]', お父さん: 'お父[とう]さん', お母さん: 'お母[かあ]さん', ポンのお父さん: 'ポン の お父[とう]さん', 朝比奈: '朝比奈[あさひな]', 葛城: '葛城[かつらぎ]', 静香: '静香[しずか]', 新井: '新井[あらい]', 早見: '早見[はやみ]', 峰岸: '峰岸[みねぎし]', 遠山: '遠山[とおやま]', 岸: '岸[きし]', 小林: '小林[こばやし]', 岩田: '岩田[いわた]', 戸田: '戸田[とだ]', 颯太: '颯太[そうた]', 江口: '江口[えぐち]', 永瀬: '永瀬[ながせ]', 職員: '職員[しょくいん]', 笠井: '笠井[かさい]', 結城: '結城[ゆうき]', 凛: '凛[りん]', 三崎: '三崎[みさき]', 魚屋さん: '魚屋[さかなや] さん' };
// How each name is read, taken from the episode's own lines. A name such as 園長[えんちょう]さん counts for 園長 too.
export const knownName = n => Object.hasOwn(READ, n);
export function readings(m, scenes) {
  const out = {}, names = Object.keys(m.cast || {}).filter(n => /[一-龥々]/.test(n)); if (!names.length) return out;
  for (const x of scenes) for (const t of x.steps) { if (!t.jp) continue; const w = parseTokens(t.jp).filter(k => !k.punct); w.forEach((k, i) => { for (const n of names) { if (out[n]) continue; let s = '', r = ''; for (let j = i; j < w.length && s.length < n.length; j++) { s += w[j].surface; r += `${w[j].surface}${/[一-龥々]/.test(w[j].surface) ? `[${w[j].kana}]` : ''} `; } if (s === n) out[n] = r.trim(); } }); }
  return out;
}
const split = (x, n) => { const pages = Math.ceil(x.length / n), each = Math.ceil(x.length / pages); return Array.from({ length: pages || 0 }, (_, i) => x.slice(i * each, (i + 1) * each)); };
// The pages, each with how long it stays. A small screen gets fewer names at a time.
export function creditPages(m, people, id, read = {}, small = false, tiny = false) {
  const who = (p, en) => [h('b', { lang: 'ja' }, jp(read[p.ja] || READ[p.ja] || p.ja)), en && h('small.tv-en', p.en)], line = (k, v) => h('li', h('span', k), h('i', { 'aria-hidden': 'true' }), h('span', v)), per = small ? 2 : 4, ms = n => 1300 + n * 750;
  let n = [...id].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7); const left = [...JOBS], jobs = people.slice(0, per).map(p => { const [j] = left.splice(n % left.length, 1); n = (Math.imul(n, 1103515245) + 12345) >>> 0; return [j, p]; });
  const voices = [...new Set(people.filter(p => CAST[p.voice]).map(p => CAST[p.voice][1]))];
  return [
    ...split(people, per).map(x => ({ ms: ms(x.length), el: h('div.tvroll', h('h2', two('Cast', '出[で]た 人[ひと]')), h('ul', x.map(p => tiny ? h('li.alone', h('span', who(p, true))) : line(who(p, true), two('as themself', '本人[ほんにん]'))))) })),
    ...split(jobs, tiny ? 1 : per).map(x => ({ ms: ms(x.length), el: h('div.tvroll', h('h2', two('Crew', '手伝[てつだ]った 人[ひと]')), h('ul', x.map(([[en, ja], p]) => tiny ? h('li.alone.over', h('span', two(en, ja)), h('span', who(p))) : line(two(en, ja), who(p))))) })),
    ...split(voices, tiny ? 2 : small ? 4 : 8).map(x => ({ ms: 2400, el: h('div.tvroll.tvvoices', h('h2', two('Voices', '声[こえ]')), h('p', x.map(v => h('span', 'VOICEVOX:' + v)))) })),
  ];
}
