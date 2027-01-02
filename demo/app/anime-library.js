// The anime part of the library: one big card for what to watch next, then a level, a series and an episode. The player is anime.js.
import { h, fill, add, S, jp, setting } from './core.js';
import { plain, parseTokens } from './text.js';
import { toHira, normKana } from './kana.js';
import { ANIME } from './anime-list.js';
import { thumb } from './anime.js';
import { parseStories } from './story-text.js';
import { onlyJa, setOnlyJa } from './anime-ja.js';
import { mark, isWatched, placeIn, stateOf } from './watched.js';
import { W, P, pairOf } from './anime-words.js';
import { LEVELS, seriesIn, everySeries, seriesOf, seriesState, hardness, nextOf, upNext, anyOrder, seriesBefore, finishedSeries, storyOf } from './anime-shelf.js';
const HOME = '#/library/anime', MANY = 24, icon = { play: 'M8 5v14l11-7z', tick: 'M9.5 18 3.8 12.3l2.1-2.1 3.6 3.6 8.6-8.6 2.1 2.1z', part: 'M12 3a9 9 0 1 0 9 9h-9z',
  line: 'M3.5 8a4 4 0 0 1 3.9 3h1.2a3.5 3.5 0 0 1 6.8 0h1.2a4 4 0 1 1 0 2h-1.2a3.5 3.5 0 0 1-6.8 0H7.4A4 4 0 1 1 3.5 8z', loose: 'M4 3h6v6H4zM14 5h6v6h-6zM3 13h6v6H3zM13 15h6v6h-6z' };
const svg = d => { const s = h('span.awicon', { 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`; return s; };
// Pressing Play here starts the episode straight away. Opening its address by itself shows the television, switched off.
// ask: it was picked from a list, so if it's too early in a story to watch it, the television says so first.
let begin = null; export const startSoon = (id, fresh, ask) => { begin = { id, fresh: !!fresh, ask: !!ask }; }, takeStart = id => { const b = begin?.id === id ? begin : null; begin = null; return b; };
export const playLink = (tag, a, attrs = {}, ...kids) => h(tag, { href: '#/anime/' + a.id, ...attrs, onclick: e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) startSoon(a.id, attrs['data-fresh'], attrs['data-ask']); } }, ...kids);
// Pictures are heavy, so each one is drawn only when it's about to be seen.
const eye = globalThis.IntersectionObserver && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eye.unobserve(e.target); e.target.draw?.(); } }), { rootMargin: '300px' });
const picture = (a, cls = '') => { const p = h('span.awart' + cls, { 'aria-hidden': 'true' }); p.draw = () => { p.draw = null; p.innerHTML = thumb(a); }; eye ? eye.observe(p) : p.draw(); return p; };
// What a series is about and its seasons. The list of episodes doesn't hold them, so they're read once, when they're first needed.
let about = null; const told = () => about ??= fetch('/anime/series.txt').then(r => { if (!r.ok) throw new Error(); return r.text(); }).then(x => new Map(parseStories(x).series.map(s => [s.id, s]))).catch(() => { about = null; return new Map(); });
const startLevel = () => (!S.cards.size || setting('level') === 'KANA' ? 'NEW' : LEVELS.includes(setting('level')) ? setting('level') : 'N5');
const names = (ja, en, tag = 'strong') => [h(tag + '.awja', { lang: 'ja' }, jp(ja)), !onlyJa() && h('span.awen', en)];
const levelName = l => (l === 'NEW' ? W('NEW') : l), minsLeft = a => Math.max(1, Math.round(a.mins * (1 - (placeIn(a.id)?.pct || 0) / 100)));
const bar = pct => h('span.awbar', { 'aria-hidden': 'true' }, h('i', { style: `width:${pct}%` }));
const sign = s => { const k = hardness(s.at); return k && h('span.awhard', { class: 'awhard is-' + k }, h('span.awdots', { 'aria-hidden': 'true' }, [1, 2, 3, 4].map(n => h('i', { class: n <= ['easy', 'medium', 'tricky', 'hard'].indexOf(k) + 1 ? 'on' : '' }))), W(k)); };
// Whether its episodes go in order, in words and with a small picture: stops on a line, or loose tiles.
const way = s => { const any = anyOrder(s.id); return h('span.awway', svg(icon[any ? 'loose' : 'line']), W(any ? 'anyorder' : 'inorder')); };
// The series to watch before this one. A link of its own, because a card is a link already.
const before = s => { const b = seriesBefore(s), a = b?.eps[0]; return b && h('a.awfirst', { href: `${HOME}/${b.id}` }, finishedSeries(b) && svg(icon.tick), h('span', W(finishedSeries(b) ? 'follows' : 'first', a.show, a.showJa))); };
// What an episode is called in a sentence. Where the order doesn't matter, it goes by its title, because a number would look like an order.
const call = a => (anyOrder(a.series) ? (onlyJa() ? jp(a.title) : a.en) : W('ep', a.n)), callP = a => (anyOrder(a.series) ? (onlyJa() ? plain(a.title) : a.en) : P('ep', a.n)), playWords = (a, on) => (anyOrder(a.series) ? W(on ? 'contone' : 'playone', a.en, a.title) : W(on ? 'contep' : 'startep', a.n));
const howMany = s => s.eps.filter(a => isWatched(a.id)).length;

// The message after marking, with its Undo. It's placed right after the button that was pressed, so it's the next thing on a keyboard, and it stays until the next change.
function marker(redraw) {
  const say = h('p.vh', { role: 'status' }); let box = null;
  const put = (k, x, undo, near) => { box?.remove(); box = h('div.awundo', h('span', W(k, ...x)), undo && h('button.btn', { type: 'button', onclick: () => { undo(); redraw(); put('undone', [], null, near); near.focus({ preventScroll: true }); } }, W('undo'))); near.after(box); say.textContent = ''; setTimeout(() => (say.textContent = P(k, ...x)), 60); if (!undo) { const mine = box; setTimeout(() => mine.remove(), 4000); } };
  return { say, set: (ids, on, near) => { const undo = mark(ids, on); redraw(); put(on ? 'marked' : 'unmarked', [ids.length], undo, near); } };
}
// The little line that says how far someone is. It always has words, never only a color.
const stateLine = a => { const k = stateOf(a.id), p = placeIn(a.id); return h('span.awstate', { class: 'awstate is-' + k }, k !== 'new' && svg(icon[k === 'watched' ? 'tick' : 'part']), k === 'part' ? W('part', p.pct) : W(k)); };

export function animePage(page, tab, where) {
  const s = where && !LEVELS.includes(where) && seriesOf(where); return s ? seriesPage(page, s) : shelf(page, tab, LEVELS.includes(where) ? where : null);
}
const onlySwitch = again => h('button.btn.quiet.awonly', { type: 'button', 'aria-pressed': String(onlyJa()), onclick: () => { setOnlyJa(!onlyJa()); again(); page_()?.querySelector('.awonly')?.focus({ preventScroll: true }); } }, h('span', { lang: 'ja' }, jp(pairOf('onlyja')[1])), !onlyJa() && h('small', pairOf('onlyja')[0])), page_ = () => document.querySelector('.page');

// ---------- The shelf ----------
function shelf(page, head, chosen) {
  const next = upNext(startLevel()), level = chosen || next?.a.level || startLevel(), levels = LEVELS.filter(l => seriesIn(l).length), list = h('div.awlist'), count = h('p.muted', { role: 'status' }); let show = 'all', limit = MANY;
  const input = h('input.type.awfind', { type: 'search', 'aria-label': P('search'), placeholder: P('search'), autocomplete: 'off', oninput: () => { clearTimeout(input.t); input.t = setTimeout(() => { limit = MANY; draw(); }, 120); } });
  const chips = h('div.awchips', { role: 'group', 'aria-label': P('show') }, [['all', 'all'], ['new', 'fnew'], ['part', 'fpart'], ['watched', 'fdone']].map(([v, k]) => h('button.chip', { type: 'button', 'data-show': v, 'aria-pressed': String(v === show), onclick: () => { show = v; limit = MANY; chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.show === v))); draw(); } }, W(k))));
  const title = h('h2.awh'), more = (n, all) => all > n && h('button.btn.wide', { type: 'button', onclick: () => { limit += MANY; draw(); list.querySelectorAll('a')[n]?.focus(); } }, W('more', Math.min(MANY, all - n)));
  function draw() {
    const q = input.value.trim(); for (const l of nav.querySelectorAll('a')) l.toggleAttribute('data-dim', !!q);
    if (!q) { const all = seriesIn(level), got = all.filter(s => show === 'all' || seriesState(s) === show); fill(title, levelName(level), h('small', W('order'))); count.textContent = show === 'all' ? '' : P('found', got.length); return void fill(list, got.length ? h('ul.awseries', got.slice(0, limit).map(s => h('li', seriesCard(s, level), before(s)))) : h('p', W('none')), more(limit, got.length)); }
    const hit = finder(q), ss = everySeries().filter(s => hit(s.eps[0].show, s.eps[0].showJa) && (show === 'all' || seriesState(s) === show)), es = ANIME.filter(a => hit(a.en, a.title) && (show === 'all' || stateOf(a.id) === show)), n = ss.length + es.length;
    fill(title, W('found', n)); count.textContent = P('found', n);
    fill(list, ss.length > 0 && [h('h3', W('hseries')), h('ul.awseries', ss.slice(0, limit).map(s => h('li', seriesCard(s, null), before(s))))], es.length > 0 && [h('h3', W('heps')), h('ul.awseries', es.slice(0, limit).map(a => h('li', episodeCard(a))))], more(limit, Math.max(ss.length, es.length)));
  }
  const nav = h('nav.awlevels', { 'aria-label': P('level') }, levels.map(l => h('a', { href: `${HOME}/${l}`, 'data-line': l === 'NEW' ? 'KANA' : l, 'aria-current': l === level ? 'page' : null }, levelName(l))));
  fill(page, head(), nextCard(next), nav, h('div.awtools', input, chips), title, count, list, onlySwitch(() => { shelf(page, head, chosen); })); draw();
}
// The big card at the top. All of it is one link, so it can be pressed anywhere.
function nextCard(next) {
  if (!next) return h('section.awnext.awdone', h('div.awtext', h('h2', W('alldone')), h('p', W('alldone2'))));
  const { a, why } = next, p = placeIn(a.id);
  return h('section.awnext', { 'aria-label': P(why) }, playLink('a.awbig', a, {}, picture(a), h('span.awtext', h('span.awwhy', W(why)), names(a.title, a.en), h('span.awmeta', onlyJa() ? jp(a.showJa) : a.show, !anyOrder(a.series) && h('span', W('ep', a.n)), h('span', p ? W('left', minsLeft(a)) : W('mins', a.mins))), p && bar(p.pct), h('span.btn.main.awgo', svg(icon.play), h('span', playWords(a, p))))));
}
// here: the level it's listed under, or null in a search.
function seriesCard(s, here) {
  const a = s.eps[0], n = howMany(s), k = seriesState(s), line = h('span.awabout'); if (!onlyJa()) told().then(m => (line.textContent = m.get(s.id)?.about || ''));
  return h('a.awcard', { href: `${HOME}/${s.id}` }, picture(a), h('span.awtext', names(a.showJa, a.show), h('span.awmeta', here !== s.level && h('b', levelName(s.level)), here && here !== s.level ? h('span', W('introep', s.eps.find(x => x.level === here).n)) : sign(s), h('span', W('episodes', s.eps.length))), way(s), line, h('span.awstate', { class: 'awstate is-' + k }, k !== 'new' && svg(icon[k === 'watched' ? 'tick' : 'part']), W('count', n, s.eps.length)), n > 0 && bar(n / s.eps.length * 100)));
}
const episodeCard = a => playLink('a.awcard', a, { 'data-ask': true }, picture(a), h('span.awtext', names(a.title, a.en), h('span.awmeta', onlyJa() ? jp(a.showJa) : a.show, !anyOrder(a.series) && h('span', W('ep', a.n)), h('span', W('mins', a.mins))), stateLine(a)));
// Finds by English, by Japanese as it's written, or by its sounds in kana or English letters.
function finder(q) { const low = q.toLowerCase(), k = toHira(normKana(low)), kana = k.length > 1 && /^[ぁ-ゖー]+$/.test(k) ? k : null; return (en, ja) => en.toLowerCase().includes(low) || plain(ja).toLowerCase().includes(low) || !!kana && toHira(parseTokens(ja).filter(t => !t.punct).map(t => t.kana).join('')).includes(kana); }

// ---------- One series ----------
function seriesPage(page, s) {
  const a = s.eps[0], any = anyOrder(s.id), story = storyOf(s), go_ = h('div.awgoes'), state = h('div.awsofar'), all = h('div.awall'), rows = [], words = h('div.awwords'), eps = h('div.aweps'), m = marker(() => redraw());
  const redraw = () => {
    const next = nextOf(s, startLevel()), { a: n, why } = next, got = howMany(s); fill(go_, playLink('a.btn.main.awgo', n, why === 'again' ? { 'data-fresh': true } : {}, svg(icon.play), h('span', playWords(n, why === 'continue'))));
    fill(state, h('span', W('count', got, s.eps.length)), bar(got / s.eps.length * 100)); allOn.hidden = got === s.eps.length; allOff.hidden = got === 0; rows.forEach(f => f(next));
  };
  const bulk = on => h('button.btn.quiet', { type: 'button', onclick: e => { const b = e.currentTarget, other = on ? allOff : allOn; m.set(s.eps.map(x => x.id), on, all); if (b.hidden) other.focus({ preventScroll: true }); } }, W(on ? 'markall' : 'unmarkall')), allOn = bulk(true), allOff = bulk(false); all.tabIndex = -1; add(all, allOn, allOff);
  const row = x => {
    const stop = !any && story.includes(x), link = playLink('a.awplay', x, { 'data-ask': true }), dot = stop && h('span.awstop', { 'aria-hidden': 'true' }), li = h('li.awrow', { id: 'ep-' + x.id }), b = h('button.btn.awmark', { type: 'button', onclick: () => m.set([x.id], !isWatched(x.id), b) }), restart = playLink('a.awagain', x, { 'data-fresh': true, 'aria-label': `${P('againep')}: ${callP(x)}` }, W('againep')), pic = picture(x), text = h('span.awtext'); add(link, h('span.awshot', pic, svg(icon.play)), text);
    rows.push(next => { const flag = !any && next.a === x && { starthere: 'starthere', continue: 'continue', nextep: 'watchnext', missed: 'watchnext' }[next.why]; li.classList.toggle('is-next', !!flag); li.classList.toggle('is-seen', isWatched(x.id)); flag ? link.setAttribute('aria-current', 'step') : link.removeAttribute('aria-current'); if (dot) fill(dot, String(x.n), isWatched(x.id) && svg(icon.tick));
      const on = isWatched(x.id), p = placeIn(x.id), k = on ? 'unmark' : 'mark'; fill(text, flag && h('span.awflag', W(flag)), !any && h('span.awnum', W('ep', x.n)), names(x.title, x.en), h('span.awmeta', h('span', p ? W('left', minsLeft(x)) : W('mins', x.mins)), stateLine(x)), p && bar(p.pct)); fill(b, W(k)); b.setAttribute('aria-label', `${P(k)}: ${callP(x)}`); restart.hidden = !p; }); add(li, dot, link, h('div.awacts', restart, b)); return li;
  };
  // In order: a line with a stop for each episode. In any order: loose tiles. An introduction for newcomers stands apart from both.
  const intro = s.eps.filter(x => !story.includes(x)), list = (title, xs) => xs.length > 0 && [h(title ? 'h3' : 'h3.vh', title || W('heps')), h(any ? 'ul.awrows.awloose' : xs === intro ? 'ul.awrows' : 'ol.awrows.awline', { role: 'list', start: any || xs === intro ? null : xs[0].n }, xs.map(row))], opening = () => list(W('fornew'), intro);
  fill(eps, opening(), list(null, story)); fill(page, h('a.backlink', { href: `${HOME}/${s.level}` }, W('back', s.level)), h('section.awhead', picture(a), h('div.awtext', h('h1', h('span.awja', { lang: 'ja' }, jp(a.showJa)), !onlyJa() && h('span.awen', a.show)), h('p.awmeta', h('b', levelName(s.level)), sign(s), h('span', W('episodes', s.eps.length))), h('p.awhow', way(s), before(s)), words, state, go_)), h('div.awbar2', h('h2', W('heps')), all), eps, h('p.muted', W('marking')), onlySwitch(() => seriesPage(page, s)), m.say); redraw();
  // Seasons and the description come a moment later, or not at all without a connection the first time.
  told().then(t => { const x = t.get(s.id); if (!x || !page.contains(eps)) return; fill(words, x.about && (onlyJa() ? h('button.btn.quiet', { type: 'button', onclick: e => e.currentTarget.replaceWith(h('p', { lang: 'en' }, x.about)) }, W('about')) : h('p', x.about)));
    let first = -Infinity, end = 1; const parts = (x.seasons || []).map(v => { end += v.count; const xs = story.filter(e => e.n >= first && e.n < end); first = end; return [v, xs]; }).filter(([, xs]) => xs.length), rest = story.filter(e => e.n >= first);
    if (parts.length) { const had = eps.contains(document.activeElement); if (!had) { rows.length = 0; fill(eps, opening(), parts.map(([v, xs]) => list(W('season', v.n, v.en, v.jp), xs)), rest.length > 0 && list(null, rest)); redraw(); } } if (x.seasons && s.eps.at(-1).n < end - 1) add(eps, h('p.awsoon', W('soon'))); });
}
