// What the notices (psa.js) and the trash stories (litter.js) share: levels, Japanese only, and the box that says what the rule is and where it comes from.
// Everything the app says is a pair, { en, ja }, so it can all be in Japanese at every level.
import { h, fill, S, setting, jp, sheet, sayBtn, known } from './core.js';
import { plain } from './text.js';
import { wordHelp } from './quest-words.js';
import { KINDS, ADVICE } from './psa-facts.js';
import { FACTS, VOICES } from './psa-sets.js';
import { ROLE } from './cast.js';
export const LEVELS = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'];
export const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'Beginner'], N4: ['N4', 'Upper beginner'], N3: ['N3', 'Intermediate'], N2: ['N2', 'Upper intermediate'], N1: ['N1', 'Advanced'] };
export const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
// The same switch as in the other activities, so it's only chosen once.
export const onlyJa = () => keep('kk-only-ja') === '1';
export const level = () => { const k = keep('kk-litter-level'), mine = setting('level'); return LEVELS.includes(k) ? k : mine === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(mine) ? mine : 'N5'; };
export const easyAt = lv => LEVELS.indexOf(lv) < 3;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const art = (cls, code) => { const el = h('div.' + cls); el.innerHTML = code; return el; }; // only ever our own drawings

// What this person has been shown, and when. Kept on this device only. Names starting with ~ aren't notices: they keep small things from coming up too often.
const where = () => 'kk-psa-' + (S.user?.name || '').toLowerCase();
export const past = () => { try { return JSON.parse(keep(where())) || {}; } catch { return {}; } };
// English with Japanese words in it. The Japanese is written with readings, such as 手伝[てつだ]います, and shows them above the kanji.
export const mixed = text => text.split(/((?:[一-龯々ぁ-ゖァ-ヺー〜]|\[[^\]]+\])+)/).map((x, i) => (i % 2 ? h('span.pnja', { lang: 'ja' }, jp(x)) : x));
export const note = (id, what) => { const all = past(); all[id] = { ...all[id], [what]: Date.now() }; keep(where(), JSON.stringify(all)); };

// What the app itself says.
export const SAY = {
  start: ['Start', '始[はじ]める'], next: ['Next', '次[つぎ]へ'], skip: ['Skip', 'とばす'], close: ['Close', '閉[と]じる'], english: ['English', '英語[えいご]'],
  level: ['Level', 'レベル'], only: ['Japanese only', '日本語[にほんご]だけ'], source: ['Where this comes from', '出典[しゅってん]'], checked: ['Checked', '確認[かくにん]した 日[ひ]'],
  play: ['Play', '再生[さいせい]'], pause: ['Pause', '止[と]める'], replay: ['Play it again', 'もう 一度[いちど] 見[み]る'], hear: ['Listen', '聞[き]く'],
  near: ['Not quite. Try again.', 'おしい ！ もう 一度[いちど] 、 どうぞ 。'], yes: ['That\'s right.', 'そうです ！'],
  page: ['Town notices', '町[まち]の お知[し]らせ'], about: ['Posters, announcements and short ads from around town. They turn up by themselves while you study, and the ones you\'ve seen are kept here.', '町[まち]の ポスターや 放送[ほうそう]です 。 勉強[べんきょう]の 途中[とちゅう]で 出[で]て きます 。 見[み]た ものは 、 ここに 残[のこ]ります 。'],
  notyet: ['Not seen yet', 'まだ 見[み]て いません'], see: ['Look at one now', '今[いま] 、 一[ひと]つ 見[み]る'], extra: ['Only if you\'d like', '見[み]たい 人[ひと]だけ'], extraAbout: ['These don\'t count towards anything.', '見[み]なくても 大丈夫[だいじょうぶ]です 。'], storiesAbout: ['You decide what happens. Nothing here ever costs you points, streaks or stamps, so look around as much as you like.', 'どう するか 、 自分[じぶん]で 決[き]めます 。 ポイントや スタンプは 減[へ]りません 。 何回[なんかい]でも どうぞ 。'],
  found: ['endings found', '見[み]つけた 結末[けつまつ]'], unknown: ['Not found yet', 'まだ です'], back: ['Back to the notices', 'お知[し]らせに 戻[もど]る'], home: ['Side quests', 'クエスト'],
  happened: ['What happened', '何[なに]が あったか'], why: ['Why it matters', 'どうして だめか'], rule: ['The rule', 'ルール'], instead: ['What to do instead', 'どう すれば いいか'], say: ['What to say', '何[なん]と 言[い]うか'],
  mend: ['Make it right', '直[なお]しに 行[い]く'], again: ['Go back and choose again', '戻[もど]って 、 もう 一度[いちど] 選[えら]ぶ'], sorry: ['What will you say?', '何[なん]と 言[い]いますか 。'], what: ['What will you do?', 'どう しますか 。'],
  once: ['Play it again', 'もう 一度[いちど] やる'], got: ['New stamp!', '新[あたら]しい スタンプ ！'], had: ['You have this stamp already', 'この スタンプは もう あります'], rest: ['Every ending', '全部[ぜんぶ]の 結末[けつまつ]'],
};
// Turns pairs, keys of SAY and lines into what this learner should see.
export function tongue({ ja = onlyJa(), lv = level(), en = lv === 'NEW' } = {}) {
  const k = { ja, lv, en };
  const tap = info => sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), !ja && h('p.cue', info.en), sayBtn(info.word));
  k.J = (src, o = {}) => jp(src, { tap: o.tap === false ? undefined : tap, more: t => { const e = wordHelp(t.surface); return e && { word: t.surface, kana: t.kana, en: e }; } });
  k.t = (x, o) => (typeof x === 'string' ? k.t({ en: SAY[x][0], ja: SAY[x][1] }, { tap: false }) : ja ? k.J(k.easy(x), o) : mixed(x.en));
  k.easy = x => (easyAt(lv) ? x.ja : x.full || x.ja);
  k.say = x => (ja ? plain(SAY[x][1]) : SAY[x][0]);
  k.tr = text => !ja && h('p.tr', { hidden: !k.en }, mixed(text));
  k.flip = root => { const b = h('button.btn.quiet', { type: 'button', 'aria-pressed': String(k.en), onclick: () => { k.en = !k.en; b.setAttribute('aria-pressed', String(k.en)); root().querySelectorAll('.tr').forEach(x => (x.hidden = !k.en)); } }, 'English'); return ja ? null : b; };
  return k;
}
// Level and language. `redraw` is called after a change.
export function picker(redraw) {
  const lv = level(), ja = onlyJa(), box = h('div.pnpick'), set = (k, v) => { const at = [...box.querySelectorAll('button')].indexOf(document.activeElement); keep(k, v); redraw(); document.querySelectorAll('.pnpick button')[at]?.focus({ preventScroll: true }); };
  return fill(box, h('div.pnlvls', { role: 'group', 'aria-label': ja ? 'レベル' : 'Level' }, LEVELS.map(x => h('button.btn', { type: 'button', 'aria-pressed': String(x === lv), 'aria-label': ja ? NAMES[x][0] : NAMES[x].join(', '), onclick: () => set('kk-litter-level', x) }, h('b', { lang: 'ja' }, NAMES[x][0]), !ja && h('small', NAMES[x][1])))),
    h('button.pnonly', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => set('kk-only-ja', ja ? '0' : '1') }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', { lang: 'ja' }, jp(SAY.only[1])), !ja && h('small', 'Japanese only'))));
}
// Who reads a line out. Nobody means the usual narrator.
export const voiceOf = who => VOICES[who] || ROLE[who];
// A rule or a fact: what kind it is, the place it's about, and the official page it came from.
export function factCard(id, k) {
  const x = FACTS[id], kind = KINDS[x.kind];
  return h('aside.pnfact', { 'data-kind': x.kind }, h('p.pnkind', h('i', { 'aria-hidden': 'true' }, kind.mark), h('b', k.ja ? k.J(kind.ja, { tap: false }) : kind.en), h('span', k.ja ? k.J(x.place[1], { tap: false }) : x.place[0])),
    h('p', k.ja ? k.J(k.easy(x)) : mixed(x.en)), h('p.pnsrc', h('a', { href: x.src[1], target: '_blank', rel: 'noopener noreferrer' }, mixed(x.src[0])), ' ', h('span', k.ja ? h('span', k.J('確認[かくにん]', { tap: false }), ' ' + x.on) : `Checked ${x.on}`)));
}
export const advice = k => h('p.pnsoft.pnadvice', k.t(ADVICE));
