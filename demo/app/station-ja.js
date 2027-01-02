// My Station's own words in Japanese, for anyone who has turned English off, and the sounds in English letters for anyone who's just starting.
// The switch is the same one as on the other pages (kk-only-ja), so it's only chosen once. Everything here is kept easy enough for N5, with a reading on every kanji.
import { toRomaji, toHira } from './kana.js';
import { parseTokens } from './text.js';
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
export const onlyJa = () => keep('kk-only-ja') === '1', setOnlyJa = on => keep('kk-only-ja', on ? '1' : '0');
export const chosenLevel = () => keep('kk-ride-level'), chooseLevel = l => keep('kk-ride-level', l); // shared with the other pages too

export const LEVEL_NAMES = { NEW: ['はじめて', 'New to Japanese'] };
export const WORDS = {
  title: '私[わたし] の 駅[えき]', level: 'レベル', here: '今[いま] 、 駅[えき] に いる 人[ひと]', out: '今[いま] 、 いない 人[ひと]', chat: '話[はな]す', later: '今[いま] は いい', leave: '終[お]わる', bye: 'また ね ！', english: '英語[えいご] で 見[み]る', close: '閉[と]じる',
  last: '今日[きょう] の 電車[でんしゃ] は 終[お]わりました 。 明日[あした] は 、 五時[ごじ] すぎ から です 。', none: 'まだ 誰[だれ] も 話[はな]せません 。 一度[いちど] インターネット に つないで ください 。', view: '駅[えき] の 絵[え]', said: '話[はな]した こと', say: '何[なん] と 言[い]います か 。', you: 'あなた',
  learned: 'この 言葉[ことば] は もう 覚[おぼ]えました 。', waiting: 'この 言葉[ことば] は もう 復習[ふくしゅう] に 入[はい]って います 。', addOne: '復習[ふくしゅう] に 入[い]れる', onlyHere: '今[いま] は 、 覚[おぼ]えなくて も 大丈夫[だいじょうぶ] です 。',
  tutor: '先生[せんせい] と も 勉強[べんきょう] しましょう', tutor1: 'ここ の 日本語[にほんご] は AI が 書[か]きました 。 日本語[にほんご] を 話[はな]して 育[そだ]った 人[ひと] は 、 まだ 確認[かくにん] して いません 。 間違[まちが]い や 、 自然[しぜん] で は ない ところ が ある かも しれません 。', tutor2: 'この レベル から は 、 先生[せんせい] と も 一緒[いっしょ] に 勉強[べんきょう] する の が おすすめ です 。',
};
export const addJa = n => `新[あたら]しい 言葉[ことば] を 復習[ふくしゅう] に 入[い]れる （${n}）`, addedJa = n => `復習[ふくしゅう] に 入[い]れました （${n}） 。`, calledJa = who => `${who} が 手[て] を 振[ふ]って います 。`;
const DAYS = ['日曜日[にちようび]', '月曜日[げつようび]', '火曜日[かようび]', '水曜日[すいようび]', '木曜日[もくようび]', '金曜日[きんようび]', '土曜日[どようび]'];
export const whenJa = (d, time) => { const hr = d.getHours(); return `${DAYS[d.getDay()]} の ${hr < 4 || hr >= 19 ? '夜[よる]' : hr < 11 ? '朝[あさ]' : hr < 16 ? '昼[ひる]' : '夕方[ゆうがた]'} 、 ${time}`; };
const KIND = { local: '各停[かくてい]', semi: '準急[じゅんきゅう]', express: '急行[きゅうこう]' };
export const trainsJa = list => `次[つぎ] の 電車[でんしゃ] は 、 ${list.map(([kind, to, at]) => `${at || '今[いま]'} の ${KIND[kind]} 、 ${to}行[ゆ]き`).join(' と 、 ')} です 。`;
const AWAY = { train: '電車[でんしゃ] で 出[で]かけて います', home: '家[いえ] に います', diner: '食堂[しょくどう] に います', office: '駅長室[えきちょうしつ] に います' };
export const awayJa = (who, off, back) => `${who} は ${AWAY[off]} 。 ${back === 'soon' ? 'もう すぐ 戻[もど]ります 。' : back ? `${back} ごろ 戻[もど]ります 。` : '明日[あした] 戻[もど]ります 。'}`;

// ---- what everybody's doing ----
const FOOD = { onigiri: 'おにぎり', sakana: '焼[や]き魚[ざかな]', coffee: 'コーヒー', sando: 'サンドイッチ', purin: 'プリン', bento: 'お弁当[べんとう]', nikuman: '肉[にく]まん', melonpan: 'メロンパン', ocha: 'お茶[ちゃ]', mizu: '水[みず]', gyunyu: '牛乳[ぎゅうにゅう]', ice: 'アイス', hakusai: '白菜[はくさい]' };
const PLACE = { bench: 'ホーム の ベンチ', townbench: '外[そと] の ベンチ', table: '売店[ばいてん]', kiosk: '売店[ばいてん]', counter: '売店[ばいてん]', vending: '自動販売機[じどうはんばいき] の 横[よこ]', platform: 'ホーム', door: 'ホーム', gates: '改札[かいさつ] の 近[ちか]く', plug: '改札[かいさつ] の 近[ちか]く', board: '電車[でんしゃ] の 案内[あんない] の 前[まえ]', tree: '木[き] の 下[した]', street: '駅[えき] の 前[まえ]', cushion: '駅[えき] の 前[まえ]', dinerfront: '食堂[しょくどう] の 前[まえ]', diner: '食堂[しょくどう] の 前[まえ]', garden: '花[はな] の 横[よこ]', home: 'アパート の 前[まえ]', office: '駅長室[えきちょうしつ] の 前[まえ]' };
const TO = { home: '家[いえ] に 帰[かえ]って います', diner: '食堂[しょくどう] に 入[はい]ります', office: '駅長室[えきちょうしつ] に 入[はい]ります', kiosk: '売店[ばいてん] に 行[い]きます', counter: '売店[ばいてん] に 行[い]きます', bench: 'ベンチ に 行[い]きます', townbench: 'ベンチ に 行[い]きます', vending: '飲[の]み物[もの] を 買[か]い に 行[い]きます', board: '電車[でんしゃ] の 時間[じかん] を 見[み] に 行[い]きます', gates: '改札[かいさつ] に 行[い]きます', tree: '木[き] の 方[ほう] へ 歩[ある]いて います' };
const DOES = { wait: '電車[でんしゃ] を 待[ま]って います', watch: '電車[でんしゃ] を 見[み]て います', sleep: '駅[えき] の 前[まえ] で 、 よく 寝[ね]て います', sunbathe: '暖[あたた]かい 所[ところ] で 寝[ね]て います', charge: '充電[じゅうでん] して います', order: '売店[ばいてん] で 選[えら]んで います', vend: '飲[の]み物[もの] を 選[えら]んで います', board: '電車[でんしゃ] の 時間[じかん] を 見[み]て います', greet: '改札[かいさつ] で あいさつ して います', tickets: '改札[かいさつ] で 切符[きっぷ] を 見[み]て います', point: '安全[あんぜん] を 確認[かくにん] して います', tree: '木[き] を 見[み]て います', play: '外[そと] で 遊[あそ]んで います', garden: '花[はな] に 水[みず] を あげて います', front: '食堂[しょくどう] の 前[まえ] で 休[やす]んで います', towntalk: '町[まち] を 見[み]て います', stretch: '体[からだ] を 伸[の]ばして います', serve: '売店[ばいてん] で 働[はたら]いて います', tidy: '売店[ばいてん] を 片付[かたづ]けて います', cook: '売店[ばいてん] で 食[た]べ物[もの] を 温[あたた]めて います' };
const THERE = { sit: '座[すわ]って います', nap: '昼寝[ひるね] を して います', read: '本[ほん] を 読[よ]んで います', phone: 'スマホ を 見[み]て います', music: '音楽[おんがく] を 聞[き]いて います', sweep: '掃除[そうじ] を して います', knit: '編[あ]み物[もの] を して います' };
export function doingJa(s, names = {}) {
  const at = `${PLACE[s.at] || '駅[えき]'} で `;
  if (s.off) return AWAY[s.off]; if (s.do === 'walk') return s.onto !== undefined ? '電車[でんしゃ] に 乗[の]ります' : s.offof !== undefined ? '電車[でんしゃ] を 降[お]ります' : TO[s.at] || '散歩[さんぽ] して います';
  if (s.do === 'eat' || s.do === 'drink') return `${at}${FOOD[s.food] || (s.do === 'eat' ? 'おやつ' : '飲[の]み物[もの]')} を ${s.do === 'eat' ? '食[た]べて' : '飲[の]んで'} います`;
  if (s.do === 'chat') return `${at}${names[s.with] || '友[とも]だち'} と 話[はな]して います`; if (s.do === 'join') return s.ja || 'みんな と 楽[たの]しんで います';
  return DOES[s.do] || at + (THERE[s.do] || '立[た]って います');
}

// ---- the sounds in English letters ----
// Only for newcomers, and only while English is on. Small words are written as they're said: は is wa, へ is e and を is o.
const SAID = { は: 'wa', へ: 'e', を: 'o', こんにちは: 'konnichiwa', こんばんは: 'konbanwa', じゃあ: 'jaa' }, MARKS = { '。': '.', '、': ',', '！': '!', '？': '?', '…': '…', '「': '“', '」': '”' };
const NAMES = new Set(['みけ', 'ぺんだ', 'ぽんこつ', 'まいまい', 'みみ', 'くまだ', 'あかり', 'さとう', 'なお', 'はるこ', 'はる', 'そら', 'かくえき']), big = s => s[0].toUpperCase() + s.slice(1);
const spell = kana => { const san = kana.length > 3 && kana.endsWith('さん') ? kana.slice(0, -2) : kana, name = NAMES.has(toHira(san)); return SAID[kana] || (name ? big(toRomaji(san)) + (san === kana ? '' : '-san') : toRomaji(kana)); };
export function romaji(jp) {
  let out = '', open = true; for (const t of parseTokens(jp)) { if (t.punct) { const m = [...t.surface].map(c => MARKS[c] ?? '').join(''); if (m === '“') { out += ' “'; open = true; } else out = out.trimEnd() + m; continue; } out += (out && !(open && out.endsWith('“')) ? ' ' : '') + spell(t.kana); open = false; }
  return out.trim().replace(/….$/, '…').replace(/([.!?])…/g, '$1 …').replace(/^[“…]*[a-z]|[.!?](?: …)? +“?[a-z]/g, m => m.toUpperCase());
}
