// Who made the voices, and the terms that come with the recordings. Everything here is part of the app, so it can be read with no connection.
import { h, add, jp } from './core.js';
import { onlyJa } from './anime-ja.js';
import { CREDITS } from './cast.js';
import { LINE, ENGINE, TERMS, namesOf } from './voice-terms.js';
const both = ([en, ja]) => [!onlyJa() && h('p', en), h('p', { class: onlyJa() ? '' : 'vcja', lang: 'ja' }, jp(ja))], word = (en, ja) => (onlyJa() ? h('span', { lang: 'ja' }, jp(ja)) : en);
const out = (href, text) => h('a', { href, target: '_blank', rel: 'noopener' }, text, h('span.vh', ' (opens in a new tab)')), day = d => new Date(d + 'T12:00:00').toLocaleDateString(onlyJa() ? 'ja-JP' : 'en-US', { dateStyle: 'long' });
// For wherever the voice can be downloaded or is being used: the line, the credits and the way to every voice's terms.
export const voiceTermsNote = (credits = CREDITS) => h('div.voiceterms', both(LINE), h('p', h('a', { href: '#/credits/voices' }, word('Every voice and its terms', '声[こえ] と 規約[きやく] の 一覧[いちらん]'))), credits && h('p.credits', h('small', word('Made with ', ''), credits.split(', ').flatMap((c, i) => [i ? ', ' : '', h('span.vcname', c)]), word('', ' で 作[つく]りました'))));
const entry = (title, t, pages) => h('li', h('h3', { lang: 'ja' }, title), both(t.says), h('p', pages.map((p, i) => [i ? ' · ' : '', out(p, [word('Terms', '規約[きやく]'), pages.length > 1 ? ` ${i + 1}` : '', h('span.vh', ': ' + title)])]), ' · ', h('small', word('Read on ', '読[よ]んだ 日[ひ] ： '), h('time', { datetime: t.read }, day(t.read)))));
export function voiceCredits(page) {
  add(page, h('h1', word('Who made the voices', '声[こえ] を 作[つく]った 人[ひと] たち')), both(LINE),
    both(['This is a short summary, so you can read it offline. The makers\' own pages are what counts, and they can change. Many of them also ban insults, crime, politics and religion.', 'これ は 短[みじか]い まとめ です 。 インターネット が なくて も 読[よ]めます 。 正[ただ]しい 規約[きやく] は 、 作[つく]った 人[ひと] の ページ に あります 。 変[か]わる こと も あります 。 悪口[わるくち] 、 犯罪[はんざい] 、 政治[せいじ] 、 宗教[しゅうきょう] に は 使[つか]えない 声[こえ] が 多[おお]い です 。']),
    both(['One recording may have only some of these voices.', '一[ひと]つ の 録音[ろくおん] に 、 ここ に ある 声[こえ] が 全部[ぜんぶ] 入[はい]って いる と は 限[かぎ]りません 。']),
    both(['The recordings aren\'t under the license of Kakueki\'s lessons and pictures.', '録音[ろくおん] の ライセンス は 、 この アプリ の レッスン や 絵[え] と は 違[ちが]います 。']),
    h('div.panel', h('ul.credits.vclist', entry('VOICEVOX', ENGINE, [ENGINE.page]), TERMS.map(t => entry(namesOf(t).map(n => 'VOICEVOX:' + n).join('、'), t, t.pages)))));
}
