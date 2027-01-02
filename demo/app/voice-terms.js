// Whose voices are in the recordings, and on what terms. The app, CREDITS.md, docs/VOICES.md and docs/RELEASE-NOTES.md all take it from here:
// run scripts/people-docs.js after changing it. Every voice in CAST (cast.js) needs a page that somebody has read, and the day they read it.
import { CAST } from './cast.js';
// The one line that goes wherever the voice file can be downloaded, in English and in easy Japanese. Every kanji has a reading.
export const LINE = ['The recordings belong to the makers of each voice. Anybody who gets the file has to follow their terms.', '録音[ろくおん] は 、 それぞれ の 声[こえ] を 作[つく]った 人[ひと] たち の もの です 。 ファイル を もらった 人[ひと] は 、 その 規約[きやく] を 守[まも]らなければ なりません 。'];
export const ENGINE = { page: 'https://voicevox.hiroshiba.jp/term/', read: '2027-01-01', says: ['Any use, with a credit. If you let other people use the sound, they have to follow the same terms, and the terms of each voice.', '自由[じゆう]に 使[つか]えます 。 クレジット が 必要[ひつよう] です 。 ほか の 人[ひと] に 音声[おんせい] を 使[つか]わせる とき は 、 その 人[ひと] も この 規約[きやく] と 、 それぞれ の 声[こえ] の 規約[きやく] を 守[まも]らなければ なりません 。'] };
const ANY = ['Any use, with a credit.', '自由[じゆう]に 使[つか]えます 。 クレジット が 必要[ひつよう] です 。'];
const PASS = ['You can share the sound as material if the people who get it have to follow the same terms.', 'もらう 人[ひと] が 同[おな]じ 規約[きやく] を 守[まも]る なら 、 音声[おんせい] を 素材[そざい] と して 配[くば]れます 。'];
const UNSAID = ['It doesn\'t say whether recorded clips can be shared as a separate file.', '録音[ろくおん] を 別[べつ] の ファイル で 配[くば]って いい か どうか は 、 書[か]いて ありません 。'];
const NO_AI = ['No training AI on it.', 'AI の 学習[がくしゅう] に は 使[つか]えません 。'], NO_RESALE = ['You need permission to sell recordings for other people to broadcast or post.', 'ほか の 人[ひと] が 放送[ほうそう] や 投稿[とうこう] に 使[つか]う 音声[おんせい] を 売[う]る に は 、 許可[きょか] が 必要[ひつよう] です 。'], NO_ADULT = ['Nothing for adults only.', '成人[せいじん] 向[む]け の もの に は 使[つか]えません 。'];
const say = (...parts) => [parts.map(p => p[0]).join(' '), parts.map(p => p[1]).join(' ')];
// of: the letters in CAST. pages: every page of the makers' that was read. read: the day, as year-month-day. says: a short summary, in English and easy Japanese.
export const TERMS = [
  { of: 'HSBUC', by: 'VirVox Project', pages: ['https://virvoxproject.com/guideline/voicevox'], read: '2027-01-01', says: say(ANY, PASS, NO_AI, NO_RESALE) },
  { of: 'W', by: 'WhiteCUL', pages: ['https://www.whitecul.net/guideline/'], read: '2027-01-01', says: say(ANY, PASS, NO_AI, NO_RESALE) },
  { of: 'O', by: 'SAYO', pages: ['https://316soramegu.wixsite.com/sayo-official/guideline', 'https://316soramegu.wixsite.com/sayo-official/question'], read: '2027-01-01', says: say(ANY, PASS) },
  { of: 'V', by: 'ブイブイ・コバコ', pages: ['https://vv-cobaco.com/terms'], read: '2027-01-01', says: say(ANY, PASS) },
  { of: 'MD', by: '櫻歌ミコ', pages: ['https://voicevox35miko.studio.site/rule'], read: '2027-01-01', says: say(ANY, ['You can publish, share or sell works that contain the voice. It doesn\'t mention a file of nothing but clips.', '声[こえ] が 入[はい]った 作品[さくひん] は 、 公開[こうかい] したり 、 配[くば]ったり 、 売[う]ったり できます 。 録音[ろくおん] だけ の ファイル に ついて は 、 書[か]いて ありません 。']) },
  { of: 'L', by: 'CANON', pages: ['https://www.canon-voice.com/terms/'], read: '2027-01-01', says: ['Any use, and the voice can be passed on. VOICEVOX\'s terms come first, and they ask for a credit.', '自由[じゆう]に 使[つか]えます 。 ほか の 人[ひと] に 配[くば]る こと も できます 。 VOICEVOX の 規約[きやく] が 先[さき] なので 、 クレジット が 必要[ひつよう] です 。'] },
  { of: 'nGPAQEZ', by: '東北ずん子・ずんだもんプロジェクト', pages: ['https://zunko.jp/con_ongen_kiyaku.html', 'https://zunko.jp/guideline.html', 'https://zunko.jp/guideline_qa.html'], read: '2027-01-01', says: say(ANY, ['In an app, the credit can go on a page about the app. Selling the voice by itself isn\'t allowed.', 'アプリ で は 、 紹介[しょうかい] の ページ など に 書[か]きます 。 声[こえ] だけ を 売[う]る こと は できません 。'], UNSAID) },
  { of: 'Y', by: '満別花丸', pages: ['https://100hanamaru.wixsite.com/manbetsu-hanamaru/rule'], read: '2027-01-01', says: say(ANY, ['Original characters are fine.', '自分[じぶん] で 作[つく]った キャラクター の 声[こえ] に も 使[つか]えます 。'], UNSAID) },
  { of: 'I', by: '冥鳴ひまり', pages: ['https://www.meimeihimari.com/terms-of-use'], read: '2027-01-01', says: say(ANY, UNSAID) },
  { of: 'F', by: 'あめはれくりにっく', pages: ['https://amehau.com/rules/amehare-hau-rule'], read: '2027-01-01', says: say(ANY, NO_ADULT, ['No voice-changer models made from it.', 'ボイスチェンジャー の モデル は 作[つく]れません 。'], UNSAID) },
  { of: 'K', by: '銃口會', pages: ['https://frontier.creatia.cc/fanclubs/413/posts/4507'], read: '2027-01-01', says: say(ANY, UNSAID) },
  { of: 'J', by: 'ちび式じい', pages: ['https://docs.google.com/presentation/d/1AcD8zXkfzKFf2ertHwWRwJuQXjNnijMxhz7AJzEkaI4'], read: '2027-01-01', says: say(ANY, NO_ADULT, ['Ask first before training AI on it.', 'AI の 学習[がくしゅう] に 使[つか]う 前[まえ] に 、 連絡[れんらく] が 必要[ひつよう] です 。'], UNSAID) },
  { of: 'R', by: 'LitMus9', pages: ['https://litmus9.com/voicebank/'], read: '2027-01-01', says: say(ANY, NO_AI, ['Copies of the site\'s own content can\'t be passed on.', 'サイト に ある もの を コピー して 配[くば]る こと は できません 。'], UNSAID) },
  { of: 'T', by: '春日部つむぎ', pages: ['https://tsumugi-official.studio.site/rule', 'https://tsumugi-official.studio.site/rule2'], read: '2027-01-01', says: say(ANY, ['Apps and games are fine. Passing copies on isn\'t allowed, and it doesn\'t say whether that covers recorded clips.', 'アプリ や ゲーム に も 使[つか]えます 。 二次配布[にじはいふ] は できません が 、 録音[ろくおん] も それ に 入[はい]る か どうか は 、 書[か]いて ありません 。']) },
];
// The names in a row, once each (櫻歌ミコ has two letters).
export const namesOf = t => [...new Set([...t.of].map(k => CAST[k][1]))];
// What's missing, in words, for the tests and for whoever adds a voice.
export function missing(cast = CAST, terms = TERMS) {
  const out = [], day = d => /^\d{4}-\d\d-\d\d$/.test(d || '') && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d), web = p => /^https:\/\/[^\s/]+\.[^\s/]+\//.test(p);
  for (const [k, [, name]] of Object.entries(cast)) { const t = terms.filter(x => x.of.includes(k)); if (t.length !== 1) { out.push(`${k} (${name}) has ${t.length ? 'more than one entry' : 'no terms'} in client/voice-terms.js`); continue; } if (!t[0].pages?.length || !t[0].pages.every(web)) out.push(`${k} (${name}) has no link to its terms`); if (!day(t[0].read)) out.push(`${k} (${name}) has no date when its terms were read`); if (!t[0].says?.[0] || !t[0].says?.[1]) out.push(`${k} (${name}) has no summary in both languages`); }
  for (const t of terms) for (const k of t.of) if (!cast[k]) out.push(`${k} has terms, but isn't in CAST`); return out;
}
