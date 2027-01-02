// Shanai Bunko (stories), Tochū Gesha (side quests) and the stamp book.
import { h, add, fill, go, S, $app, api, card, known, record, speak, hush, jp, lookup, sheet, toast, unsaved, wordFace, sayBtn, pct, PARTICLES, helpAt, speedBtn, silent } from './core.js';
import { parseTokens, plain, hasJapanese } from './text.js';
import { questTiles, stampBook, stampPic, stampTotals } from './scenes.js';
import { howEarned } from './stamps.js';
import { expressStamps, expressTotals } from './express.js';
import { mangaTiles } from './manga.js';
import { animePage } from './anime-library.js';
import { onlyJa } from './anime-ja.js';
import { W, TABS_JA } from './anime-words.js';
import { mike } from './mascot.js';
import { everyone } from './react.js';
import { talkShelves, talkTotal } from './talks.js';
import { radioShelves } from './radio.js';
import { newsShelves } from './news.js';
const lineTexts = j => Object.values(j.scenes).flatMap(s => s.steps.flatMap(x => x.jp !== undefined ? [x.jp] : x.choices ? x.choices.map(c => c.jp) : [])).filter(hasJapanese);
export function wordsIn(j) {
  const m = new Map(); for (const t of lineTexts(j)) for (const k of parseTokens(t)) { if (k.punct || k.gloss || PARTICLES.has(k.surface)) continue; const v = S.byWord.get(k.lemma); if (v) m.set(v.id, v); } return [...m.values()];
}
export const readable = j => { const w = wordsIn(j); return w.length ? w.filter(v => known(v.id)).length / w.length : 0; };
const done = id => S.data.journeys[id];
const who = { 店員: '店', お母さん: '母' };
// A stamp names a place, so times such as "19:45" and "Friday night" are passed over.
const placeOf = j => { const p = j.place.split(',').map(s => s.trim()); return p.filter(s => !/^[\d:]+$|\b(night|morning|noon|evening)$/i.test(s)).at(-1) || p[0]; };
// How much read-along help a text gets: by its place among those of the same kind and level.
// Within a level, fewer different words means easier. A later part of a series never comes before an earlier one.
const ranks = new Map();
export function rank(j) {
  if (ranks.has(j)) return ranks.get(j);
  const prev = S.content.journeys.find(x => x.next === j.id && x.kind === j.kind), own = j.level * 1000 + wordsIn(j).length, r = prev && prev !== j ? Math.max(own, rank(prev) + .01) : own; ranks.set(j, r); return r;
}
export const helpFor = j => { const like = S.content.journeys.filter(x => x.kind === j.kind && x.level === j.level).sort((a, b) => rank(a) - rank(b)); return helpAt(like.indexOf(j), like.length); };
const TABS = [['stories', 'Stories'], ['talks', 'Conversations'], ['radio', 'Radio'], ['news', 'Newspaper'], ['manga', 'Manga'], ['anime', 'Anime'], ['quests', 'Side quests'], ['stamps', 'Stamps']];
const tabsFor = (tab, ja) => h('nav.subtabs', { 'aria-label': 'Library' }, TABS.map(([id, t]) => h('a', { href: '#/library/' + id, 'aria-current': tab === id ? 'page' : null }, ja ? jp(TABS_JA[id]) : t)));
// The top of the anime page. It's built again when the language changes.
const animeTop = () => [h('header.phero.awhero', h('div', h('h1', W('title')), h('p.muted', W('intro'))), mike('love', 84)), tabsFor('anime', onlyJa())];
export function libraryPage(page, tab = 'stories', where) {
  if (tab === 'anime') return animePage(page, animeTop, where);
  const js = S.content.journeys, stories = js.filter(j => j.kind === 'story').sort((a, b) => rank(a) - rank(b)), quests = js.filter(j => j.kind === 'quest').sort((a, b) => rank(a) - rank(b));
  const cardOf = j => { const r = readable(j); return h('a.book', { href: '#/read/' + j.id, 'data-level': j.level }, h('span.cover', { lang: 'ja', 'aria-hidden': 'true' }, j.kana), h('span', h('strong', { lang: 'ja' }, j.title), h('span', j.en), h('small', j.place), h('span.know', h('i', { style: `width:${r * 100}%` })), h('small', helpFor(j) === 'word' && h('b.lit', 'Words light up'), `You know ${pct(r)} of the words${done(j.id) ? ' · Finished' : ''}`))); };
  const tabs = tabsFor(tab);
  const intro = { stories: ['車内文庫', 'Stories', 'Read real stories from day one. Stuck on a word? Just tap it.', 'happy', 'Shanai Bunko'], quests: ['途中下車', 'Side quests', 'Hop off the train and get things done in Japanese. Every ending has its own stamp.', 'surprised', 'Tochū Gesha'], manga: ['漫画', 'Manga', 'Silly comics, from two panels to a whole story. Tap any word to look it up, even the sound effects.', 'love', 'Manga'], stamps: ['スタンプ帳', 'Stamp book', `${quests.filter(q => done(q.id)).length + stampTotals()[0] + expressTotals()[0]} of ${quests.length + stampTotals()[1] + expressTotals()[1]} collected. Each picture shows how you earned it.`, 'cheer', 'Sutanpu-chō'] }[tab] || { talks: ['駅の会話', 'Conversations', `Listen, read, then take your part. You can handle ${talkTotal()[0]} of ${talkTotal()[1]} situations so far.`, 'happy', 'Eki no kaiwa'], radio: ['駅前ラジオ', 'Ekimae Radio', 'Short programmes from a tiny studio by the station. Listen first, and read only when you want to.', 'wave', 'Ekimae Rajio'], news: ['駅前新聞', 'Newspaper', 'Short articles on eight topics, each at every level. Read one, answer a few questions, then say what you think.', 'think', 'Ekimae Shimbun'] }[tab];
  fill(page, h('header.phero', h('div', h('p.kicker', h('span', { lang: 'ja' }, intro[0]), ' ' + intro[4]), h('h1', intro[1]), h('p.muted', intro[2])), mike(intro[3], 104)), tabs,
    tab === 'stamps' ? [...stampBook(), expressStamps(), h('section.stampset', h('h2', 'Reading quests ', h('small', `${quests.filter(q => done(q.id)).length} of ${quests.length}`)), h('ul.stamps', quests.map(q => { const d = done(q.id); return h('li', h('a.stamp' + (d ? '.got' : ''), { href: '#/read/' + q.id, 'aria-label': d ? `${q.en}. ${howEarned('read', q.id)}. ${d.best} of ${d.total} right.` : `${q.en}, not stamped yet` }, stampPic('read', q.id, !!d), h('b', { lang: 'ja' }, q.kana), h('span', d ? q.en : placeOf(q)), d && h('small', d.best === d.total ? 'Perfect' : `${d.best} of ${d.total}`))); })))] : tab === 'manga' ? mangaTiles() : tab === 'talks' ? talkShelves() : tab === 'radio' ? radioShelves() : tab === 'news' ? newsShelves() : [tab === 'quests' && h('section', h('h2', 'Animated quests'), h('p.muted', 'Shop, catch trains and see how things turn out. There\'s more than one ending, so go back as often as you like.'), h('div.tiles', questTiles())), tab === 'quests' && h('h2', 'Reading quests'), h('div.books', (tab === 'quests' ? quests : stories).map(cardOf))]);
}
export function tapWord(info) {
  const id = info.item?.id, c = id && card(id);
  const close = sheet(info.word, h('div.big' + (info.word.length > 6 ? '.long' : ''), { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), h('p.cue', info.en), sayBtn(info.word), info.grammar && h('p.note', info.grammar.body),
    id ? (c ? h('p.muted', known(id) ? 'You\'ve learned this word.' : 'This word is already in your reviews.') : h('button.btn.main.wide', { onclick: () => { record([{ item: id, skill: 'recognise', rating: 1, source: 'story' }]); toast(`${info.word} is now in your reviews.`); close(); } }, 'Add to my reviews')) : !info.grammar && h('p.muted', 'This one\'s just for the story. No need to learn it yet.'));
  speak(info.word);
}
export function reader(id) {
  const j = S.content.journeys.find(x => x.id === id); if (!j) return void (go('#/library'));
  document.body.classList.add('playing'); let live = true, scene = j.scenes[j.order[0]], at = 0, right = 0, asked = 0, showEn = false;
  const stage = h('main.stage.tale', { tabindex: -1 }), log = h('div.story'), foot = h('footer.foot'), quit = () => { live = false; hush(); removeEventListener('hashchange', quit); removeEventListener('keydown', key); document.body.classList.remove('playing'); };
  setTimeout(() => live && addEventListener('hashchange', quit)); add(stage, h('header.title', h('h1', { lang: 'ja' }, j.title), h('p.muted', `${j.en} · ${j.place}`)), log);
  const key = e => { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest?.('button,a,dialog')) { e.preventDefault(); foot.querySelector('.main')?.click(); } }; addEventListener('keydown', key);
  const mode = helpFor(j), along = el => ({ el, mode }), back = '#/library/' + (j.kind === 'quest' ? 'quests' : 'stories');
  fill($app(), h('div.player', h('header.phead', h('button.x', { 'aria-label': 'Close the story', onclick: () => { quit(); go(back); } }, '×'), h('strong.gname', j.kind === 'quest' ? 'Side quest' : 'Story'), !silent() && speedBtn(), h('button.btn.quiet', { 'aria-pressed': 'false', onclick: e => { showEn = !showEn; e.currentTarget.setAttribute('aria-pressed', String(showEn)); log.classList.toggle('en', showEn); } }, 'English')), stage, foot));
  const reveal = el => { add(log, el); el.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const line = s => { const ja = hasJapanese(s.jp), en = h('p.tr', s.en), text = ja && h('p.sentence', jp(s.jp, { tap: tapWord })); return h('div.line' + (s.who ? '.talk' : ''), s.who && h('span.who', { lang: 'ja' }, s.who), ja ? h('div.lrow', text, sayBtn(plain(s.jp), 'Play audio', () => along(text))) : h('p.mission', s.jp), ja && s.en && en); };
  function next() {
    if (!live) return; const s = scene.steps[at++]; if (!s) return end();
    if (s.go) { scene = j.scenes[s.go]; at = 0; return next(); }
    if (s.choices) return ask(s);
    const el = line(s); reveal(el); if (hasJapanese(s.jp)) speak(plain(s.jp), { pitch: s.who ? 1.15 : 1, ...along(el.querySelector('.sentence')) }); fill(foot, h('button.btn.main.wide', { onclick: next }, 'Next'));
  }
  function ask(s) {
    const judged = s.choices.some(c => c.grade !== 'good') ; if (judged) asked++;
    const box = h('div.ask', h('p.cue', s.ask)), bs = (judged ? [...s.choices].sort(() => Math.random() - .5) : s.choices).map(c => { const b = h('button.opt', { onclick: () => {
      bs.forEach(x => (x.disabled = true)); b.classList.add(c.grade === 'oops' ? 'no' : 'ok'); if (judged && c.grade === 'good') right++;
      const best = s.choices.find(x => x.grade === 'good'); if (hasJapanese(c.jp)) speak(plain(c.jp), along(b));
      if (judged || c.note) add(box, h('div.react', { role: 'status' }, mike(c.grade === 'good' ? 'cheer' : c.grade === 'okay' ? 'think' : 'oops', 64), h('div', h('strong', c.grade === 'good' ? 'ばっちり！' : c.grade === 'okay' ? 'That works, but…' : [h('span', { lang: 'ja' }, 'おしい！'), ' Not quite']), c.note && h('p', c.note), c.grade !== 'good' && hasJapanese(best.jp) && h('p', 'More natural: ', jp(best.jp))))), everyone(box, c.grade === 'good' ? 'right' : 'almost');
      const on = () => { scene = j.scenes[c.go]; at = 0; next(); }; fill(foot, h('button.btn.main.wide', { onclick: on }, 'Continue')); box.scrollIntoView({ block: 'end' });
    } }, h('span', hasJapanese(c.jp) ? jp(c.jp) : c.jp, hasJapanese(c.jp) && h('span.tr', c.en))); return b; });
    add(box, h('div.opts', bs)); fill(foot, ); reveal(box);
  }
  async function end() {
    quit(); const first = !done(id); try { await api('journeys', { id, score: right, total: asked }); S.data = { ...S.data, ...(await api('state')) }; } catch { unsaved(); }
    const ws = wordsIn(j), fresh = ws.filter(v => !card(v.id)), nx = j.next && S.content.journeys.find(x => x.id === j.next);
    fill($app(), h('main.page.finish', j.kind === 'quest' ? h('div.stamped', mike('cheer', 130), h('div.slam', stampPic('read', j.id))) : mike(asked && right === asked ? 'love' : 'cheer', 150), h('h1', j.kind === 'quest' ? (first ? 'New stamp!' : 'Quest cleared') : 'You read the whole thing!'), h('p.lead', asked ? `You got ${right} of ${asked} spot on.` : ''), j.kind === 'quest' && h('p', h('strong', 'How you earned it: '), howEarned('read', j.id) + '.'), h('p', `You just read ${ws.length} different Japanese words. You had already learned ${ws.filter(v => known(v.id)).length} of them.`),
      h('div.stack', nx && h('a.btn.main.wide', { href: '#/read/' + nx.id }, `Side quest: ${nx.en}`), fresh.length > 0 && h('button.btn.wide', { onclick: e => { record(fresh.slice(0, 10).map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); e.currentTarget.replaceWith(h('p.muted', `${Math.min(10, fresh.length)} words added to your reviews.`)); } }, `Add ${Math.min(10, fresh.length)} new words to my reviews`), h('a.btn.wide', { href: back }, 'Back to the library')))); scrollTo(0, 0);
  }
  next();
}
