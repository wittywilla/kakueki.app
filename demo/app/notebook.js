// The stamp book: a cover, a front page, and a part for everything stamps come from. Only the open pages are drawn, so it stays quick with hundreds of stamps.
import { h, fill, add, go, S, jp, sayBtn, sheet, saveSettings } from './core.js';
import { bare } from './stamp-format.js';
import { lines } from './stamps.js';
import { sfx } from './sound.js';
import { mike } from './mascot.js';
import { plain } from './text.js';
import { setOnlyJa } from './anime-ja.js';
import { everySeries } from './anime-shelf.js';
import { allStamps, bookName, episodeOf, find, have, hidden, newest, placeOf, print, sections, seriesOf, special } from './my-stamps.js';
import { W, P, dateOf, groupName, groupPlain, hint, howTo, jaName, only, onlyJa, partAbout, partName, partPlain, ruby } from './notebook-words.js';

const COVERS = ['navy', 'red', 'green', 'plum', 'gold', 'teal'], FINISH = { silver: 'silver', gold: 'goldink', shimmer: 'shimmer', foil: 'foil' };
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches, cat = (mood, size) => { const m = mike(mood, size); if (onlyJa()) m.setAttribute?.('aria-hidden', 'true'); return m; };
// How much fits: how many pages lie open, and how many stamps are on each.
const fits = () => { const w = innerWidth, two = w >= 1100; return { two, per: w < 600 ? 6 : w >= 2200 ? 12 : 9, across: w < 600 ? 2 : w >= 2200 ? 4 : 3 }; };
let filter = 'all', words = '', stopLast = null;
const mine = () => (onlyJa() ? ruby(bookName(true)) : bookName()), minePlain = () => (onlyJa() ? plain(bookName(true)) : bookName());
const window_ = (...x) => { const close = sheet(...x), b = document.querySelector('#sheet-root .sheet-in')?.lastChild; if (onlyJa() && b) fill(b, W('shut')); return close; };

export function notebook(page, part = '', arg = '') {
  stopLast?.(); stopLast = null; page.classList.add('notebook'); page.lang = onlyJa() ? 'ja' : 'en';
  // Changes the language and draws the same place again.
  page.again = () => { setOnlyJa(!onlyJa()); stopLast?.(); stopLast = null; page.replaceChildren(); notebook(page, ...location.hash.split('/').slice(2).slice(0, 2)); page.querySelector('.bookja')?.focus({ preventScroll: true }); };
  if (part === '') return cover(page); if (part === 'see') { const s = find(decodeURIComponent(arg)); if (!s) return go('#/stamps/front'); return open(page, placeOf(s), s.id, true); }
  if (part === 'front') return front(page); if (part === 'find' || part === 'special' || sections().some(s => s.id === part)) return open(page, part, arg); go('#/stamps');
}

function cover(page) {
  const n = allStamps().filter(s => have(s.id)).length, design = COVERS.includes(S.settings.bookCover) ? S.settings.bookCover : 'navy';
  const book = h('a.cover3', { href: '#/stamps/front', 'data-cover': design, 'aria-label': P('open') + (onlyJa() ? '' : `: ${bookName()}`), onclick: e => { sfx('page-turn'); if (still()) return; e.preventDefault(); book.classList.add('opening'); setTimeout(() => go('#/stamps/front'), 420); } },
    h('span.coverpages'), h('span.coverfront', h('span.covertitle', { lang: 'ja' }, 'スタンプ', h('ruby', '帳', h('rt', 'ちょう'))), h('span.coverart', mike('conductor', 120)), h('span.covername', h('span.bookname', mine())), h('small', 'KAKUEKI'), h('i.corner.c1'), h('i.corner.c2')), h('span.coverband'), h('span.ribbon'));
  add(page, ways(page), h('h1.vh', minePlain()), h('div.coverwrap', book, h('div.coverside', h('p.lead', W('inside', n)), h('a.btn.main.wide', { href: '#/stamps/front' }, W('open')), h('button.btn.quiet.wide', { type: 'button', onclick: change }, W('change')))));
  function change() {
    const input = h('input.type', { maxlength: 40, value: S.settings.bookName || '', placeholder: minePlain(), 'aria-label': P('nameon') }); let pick = design;
    const swatches = h('div.covers', { role: 'group', 'aria-label': P('cover') }, COVERS.map(k => h('button', { type: 'button', 'data-cover': k, 'aria-pressed': String(k === design), onclick: e => { pick = k; swatches.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, h('i'), h('span', W(k)))));
    const close = window_(P('change'), h('h2', W('change')), h('label.field', h('strong', W('nameon')), input), swatches, h('button.btn.main.wide', { type: 'button', onclick: async () => { await saveSettings({ bookName: input.value.replace(/\s+/g, ' ').trim(), bookCover: pick }); close(); go('#/stamps'); } }, W('save')));
  }
}

const tabs = (now, parts) => h('nav.booktabs', { 'aria-label': P('parts') }, [['front', '表', W('frontpage')], ...parts.map(p => [p.id, p.jp, partName(p)]), ['find', '探', W('find')]].map(([id, k, t], i) => h('a', { href: '#/stamps/' + id, 'data-part': id, 'data-dye': i % 8, 'aria-current': now === id ? 'page' : null }, h('b', { lang: 'ja', 'aria-hidden': 'true' }, k), h('span', t))));
const showTab = page => { const a = page.querySelector('.booktabs [aria-current]'), nav = a?.parentNode; if (nav && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2; };
// The way out of the book, in the top left corner of every page of it, and then the way back a page.
const ways = (page, back) => h('div.bookways', h('span.bookback', h('a.backlink', { href: '#/library' }, W('toread')), back), only(page.again));
const bar = (got, of) => h('span.fillbar', { 'aria-hidden': 'true' }, h('i', { style: `width:${of ? got / of * 100 : 0}%` }));
// The boards, the thread and the ribbon. They're only there to be looked at.
const binding = () => [h('span.boards', { 'aria-hidden': 'true' }), h('span.thread', { 'aria-hidden': 'true' }), h('span.ribbon', { 'aria-hidden': 'true' })];
const cover_ = () => (COVERS.includes(S.settings.bookCover) ? S.settings.bookCover : 'navy');

function front(page) {
  const parts = sections(), all = allStamps(), got = all.filter(s => have(s.id)), last = newest(fits().two ? 9 : 6), rare = all.filter(special), rareGot = rare.filter(s => have(s.id)).length;
  const left = h('section.leaf.left', h('h2', h('span', W('newest'))), last.length ? h('ul.prints', last.map(s => cell(s))) : h('div.nostamps', cat('happy', 110), h('p', h('strong', W('first'))), h('p', W('first2')), h('a.btn.main', { href: '#/' }, W('map'))));
  const right = h('section.leaf.right', h('h2', h('span', W('contents'))), h('ol.contents', parts.map(p => h('li', h('a', { href: '#/stamps/' + p.id }, h('b', { lang: 'ja', 'aria-hidden': 'true' }, p.jp), h('span', partName(p)), h('small', W('of', p.got, p.list.length)), bar(p.got, p.list.length))))),
    rare.length > 0 && h('a.rarelink', { href: '#/stamps/special' }, h('span.rareart', ['foil', 'shimmer', 'gold', 'silver'].map(k => rare.find(s => s.design.finish === k && have(s.id)) || rare.find(s => s.design.finish === k && !s.secret)).filter(Boolean).slice(0, 3).map(s => print(s, { got: !!have(s.id) }))), h('span', h('strong', W('special')), h('small', W('special2', rareGot, rare.length)))));
  add(page, h('div.bookhead', ways(page, h('a.backlink', { href: '#/stamps' }, W('cover'))), h('h1', mine()), h('p.muted', got.length ? W('total', got.length, all.length) : W('waiting'))), h('div.book3', { 'data-cover': cover_(), 'data-dye': 0 }, tabs('front', parts), h('div.bookin', h('div.spread.fronts', binding(), left, right)))); setTimeout(() => showTab(page));
}

// The fastest train caught at a stop, in any of its lessons, or on a whole line. -1 is a race that was finished without one.
const bestTrain = scope => { const e = S.data.express || {}, st = S.content.stations.find(x => x.id === scope); return Math.max(-1, ...(st ? (st.lessons || []).map((_, n) => `${st.id}/${n}`) : [scope]).map(k => e[k]?.tier ?? -1)); };
// What a stamp is called before someone has it. An episode's title could give the story away, so until then it's only a number.
const veil = s => { if (have(s.id)) return null; if (hidden(s)) return ['secret']; const e = episodeOf(s), x = seriesOf(s); return e ? ['ep', e.n] : x?.season ? ['season', x.season] : null; };
const nameOf = s => { const v = veil(s); return v ? W(...v) : onlyJa() && s.ja ? jaName(s) : s.en; }, namePlain = s => { const v = veil(s); return v ? P(...v) : onlyJa() && s.ja ? bare(s.ja) : s.en; };
const crooked = s => { const n = lines.seed(s.id); return `--tilt:${n % 13 - 6}deg;--dx:${(n >>> 4) % 9 - 4}%;--dy:${(n >>> 7) % 7 - 3}%;--wx:${(n >>> 3) % 200}px;--wy:${(n >>> 9) % 200}px;--ink2:${.88 + (n >>> 5) % 11 / 100}`; };
const saying = s => { const ts = have(s.id), sp = special(s) ? ` ${P(FINISH[s.design.finish])}.` : '', x = seriesOf(s), dot = onlyJa() ? ' 。 ' : '. '; return ts ? `${namePlain(s)}${dot}${plain(P('collected', dateOf(ts)))}${sp}` : hidden(s) ? P('secretsay') : `${namePlain(s)}${dot}${P('tocollect')} ${x ? `${P('seen', x.done, x.n)}${dot}` : ''}${howTo(s)[1]}${dot}${sp}`; };
// One place on a page. Pressed a little crooked and never quite evenly, and always the same way for the same stamp. tip: how to get it, unless the whole page says so.
function cell(s, mark, tip) {
  const ts = have(s.id), sp = special(s);
  return h('li', h('button.place' + (ts ? '.got' : '') + (mark === s.id ? '.marked' : ''), { type: 'button', style: crooked(s), 'data-id': s.id, 'data-finish': ts ? s.design.finish : null, 'aria-label': saying(s), onclick: () => look(s) }, print(s, { got: !!ts }), h('span.pname', nameOf(s)), ts ? h('small.pdate', ruby(dateOf(ts))) : [sp && h('small.pfinish', W(FINISH[s.design.finish])), tip && !hidden(s) && h('small.ptip', ruby(hint(s)))]));
}
// A series has a place of its own at the top of its first page, with how far along someone is.
function shelf(x, seasons, mark) {
  const p = seriesOf(x), ts = have(x.id), line = q => [h('p', W('seen', q.done, q.n)), bar(q.done, q.n)];
  return h('div.whole' + (ts ? '.got' : ''), h('button.place' + (ts ? '.got' : '') + (mark === x.id ? '.marked' : ''), { type: 'button', style: crooked(x), 'data-id': x.id, 'data-finish': ts ? x.design.finish : null, 'aria-label': saying(x), onclick: () => look(x) }, print(x, { got: !!ts, big: true })),
    h('div.wholetext', h('h3', ts ? W('wholeseries') : W('series')), ts ? h('p.pdate', ruby(dateOf(ts))) : [line(p), h('p.pmore', p.out < p.n ? W('more', p.out, p.done) : W('allout'))],
      seasons.length > 0 && h('ul.seasons', seasons.map(s => { const q = seriesOf(s), got = have(s.id); return h('li', h('button' + (mark === s.id ? '.marked' : ''), { type: 'button', 'data-id': s.id, 'aria-label': saying(s), onclick: () => look(s) }, print(s, { got: !!got }), h('span', h('b', nameOf(s)), h('small', got ? ruby(dateOf(got)) : W('of', q.done, q.n))))); }))));
}
const trains = ['快速[かいそく]|The Rapid', '急行[きゅうこう]|The Express', '特急[とっきゅう]|The Limited Express', '新幹線[しんかんせん]|The Bullet Train'];
function look(s) {
  const ja = onlyJa(), ts = have(s.id), secret = hidden(s), sp = special(s), x = seriesOf(s), scope = s.earn?.when === 'stop' ? S.content.stations.find(x => '#/station/' + x.id === s.from)?.id : s.earn?.when === 'line' ? 'line:' + s.earn.id : null, train = ts && scope && trains[bestTrain(scope)]?.split('|')[ja ? 0 : 1], quest = s.section === 'quests' && s.from;
  const link = s.from && (!secret || quest) && h('a.btn.main.wide', { href: s.from }, W(x ? 'toseries' : s.earn?.when === 'line' ? 'map' : { lines: 1, quests: 1, talks: 1, stories: 1, radio: 1, news: 1, manga: 1, anime: 1, places: 1, station: 1, tests: 1, express: 1, daily: 1, days: 1 }[s.section] ? 'to' + s.section : 'take'));
  window_(secret ? P('secret1') : namePlain(s), h('div.bigpress' + (ts ? '' : '.empty') + (x?.whole ? '.whole' : ''), { 'data-finish': ts ? s.design.finish : null, style: `--tilt:${lines.seed(s.id) % 9 - 4}deg` }, print(s, { got: !!ts, big: true })),
    secret ? [h('h2', W('secret1')), h('p', quest ? (ja ? jp(`「 ${groupPlain(s.group)} 」 の 終[お]わり方[かた] の 一[ひと]つ です 。`) : W('secret2', s.group)) : W('secret3'))] : [veil(s) ? [h('h2', nameOf(s)), h('p.muted', groupName(s.group))] : [s.ja && h('p.stampname', jaName(s), sayBtn(bare(s.ja), P('hearname'))), (!ja || !s.ja) && h('h2', s.en)], sp && h('p.finishtag', { 'data-finish': s.design.finish }, W(FINISH[s.design.finish])),
      ts && !ja ? h('p', s.story) : null, h('p', h('strong', W(ts ? 'howgot' : 'howto'), ja ? '： ' : ': '), howTo(s, ts && s.did)[0], ja ? '。' : '.'), x && !ts && [h('p', W('seen', x.done, x.n), ja ? '。' : '.'), bar(x.done, x.n), h('p', x.out < x.n ? W('more', x.out, x.done) : W('allout'))], train && h('p', h('strong', W('train'), ja ? '： ' : ': '), ruby(train), ja ? '' : '.'), ts && h('p.muted', ja ? ruby(`${dateOf(ts)} に もらいました 。`) : `Collected on ${dateOf(ts)}.`), s.server && h('p.muted', ja ? `${s.server}` : `From ${s.server}.`),
      ts && s.words?.length > 0 && h('section', h('h3', W('words')), h('ul.swords', s.words.map(([w, en]) => h('li', jp(w), h('span', !ja && en), sayBtn(bare(w), P('hear'))))))], link);
}

// A part of the book, the special stamps, or what a search found. at: a page number, or the id of a stamp to open at.
function open(page, part, at, see) {
  const parts = sections(), sec = parts.find(p => p.id === part), special1 = part === 'special', search = part === 'find', anime = part === 'anime';
  const pool = search ? allStamps() : special1 ? allStamps().filter(special) : sec.list, where = new Map(parts.map(p => [p.id, p])); let size = fits(), first = 0, leaves = [], stamp = see ? at : null, turning = [];
  if (search) filter = 'all'; const book = h('div.spread'), nav = h('div.turner'), jump = h('div.groups'), note = h('p.muted', { role: 'status' });
  const heading = g => (search || special1 ? partName(where.get(g)) : groupName(g)), headPlain = g => (search || special1 ? partPlain(where.get(g)) : groupPlain(g));
  const passes = s => filter === 'all' || (filter === 'got') === !!have(s.id);
  const hits = () => { const q = words.trim().toLowerCase().replace(/'/g, '’'); return pool.filter(s => passes(s) && (!search || !q || (!hidden(s) && [...(veil(s) ? [namePlain(s)] : [s.en, s.ja && bare(s.ja), s.kana, s.ja?.replace(/[^\[\]]*?\[([^\]]*)\]/g, '$1'), ...(s.words || []).flat()]), s.group, groupPlain(s.group), where.get(placeOf(s))?.name].some(x => x?.toLowerCase().includes(q))))); };
  function lay() {
    const by = new Map(); for (const s of hits()) { const g = search || special1 ? placeOf(s) : s.group || sec.name; if (!by.has(g)) by.set(g, []); by.get(g).push(s); }
    const LEVEL = ['N5', 'N4', 'N3', 'N2', 'N1'], order = [...by]; if (order.every(([g]) => LEVEL.includes(g))) order.sort((a, b) => LEVEL.indexOf(a[0]) - LEVEL.indexOf(b[0]));
    if (anime) { const at = new Map(everySeries().map((s, i) => [s.eps[0].show.replace(/'/g, '’'), i])); order.sort((a, b) => (at.get(a[0]) ?? 999) - (at.get(b[0]) ?? 999)); }
    leaves = []; for (const [g, list] of order) {
      list.sort((a, b) => hidden(a) - hidden(b)); const whole = anime && sec.list.find(s => s.group === g && seriesOf(s)?.whole), own = whole ? sec.list.filter(s => s.group === g) : list, seasons = whole ? own.filter(s => seriesOf(s)?.season) : [], cells = whole ? list.filter(s => !seriesOf(s)) : list, room = whole ? size.per - size.across : size.per;
      const n = 1 + Math.max(0, Math.ceil((cells.length - room) / size.per)); for (let i = 0; i < n; i++) { const some = i ? cells.slice(room + (i - 1) * size.per, room + i * size.per) : cells.slice(0, room), extra = !i && whole ? [whole, ...seasons] : []; leaves.push({ g, list: some, whole: !i && whole, seasons, at: i, n, got: own.filter(s => have(s.id)).length, of: own.length, ids: new Set([...extra, ...some].map(s => s.id)), top: (some[0] || whole).id }); }
    }
    fill(jump, by.size > 1 && h('label', h('span', W('jump')), h('select', { 'aria-label': P('jump'), onchange: e => turn(leaves.findIndex(l => l.g === e.target.value), true) }, order.map(([g]) => h('option', { value: g }, headPlain(g)))))); fill(note, search && words.trim() ? W('found', hits().length) : '');
  }
  // When everything still to find on a page is found the same way, the page says it once.
  const leaf = (l, side) => { if (!l) return h('section.leaf.blank.' + side, { 'aria-hidden': 'true' }); const open_ = l.list.filter(s => !have(s.id) && !hidden(s)), tips = new Set(open_.map(hint)), one = open_.length > 1 && tips.size === 1 && [...tips][0];
    return h('section.leaf.' + side, { 'aria-label': P('leaf', headPlain(l.g), l.at + 1, l.n) }, h('h2', h('span', heading(l.g)), h('small', W('of', l.got, l.of))), l.whole && shelf(l.whole, l.seasons, stamp), one && h('p.pagetip', h('b', W('toget'), onlyJa() ? '： ' : ': '), ruby(one), onlyJa() ? '。' : '.'), h('ul.prints', { style: `--across:${size.across}` }, l.list.map(s => cell(s, stamp, !one))), h('span.folio', { 'aria-hidden': 'true' }, leaves.indexOf(l) + 1)); };
  const step = () => (size.two ? 2 : 1), pages = () => [leaf(leaves[first], 'left'), size.two && leaf(leaves[first + 1], 'right')].filter(Boolean);
  function draw() {
    for (const t of turning.splice(0)) clearTimeout(t);
    first = Math.max(0, Math.min(first, leaves.length - 1)); if (size.two) first -= first % 2; if (!leaves.length) { fill(book, binding(), h('section.leaf.left.alone', h('div.nostamps', cat('think', 110), h('p', W(search ? 'none' : filter === 'got' ? 'nonegot' : filter === 'not' ? 'nonenot' : S.data.ownStamps?.secret ? 'nonesecret' : 'nonehere'))))); fill(nav); return; }
    const last = Math.min(leaves.length, first + step()), more = last < leaves.length, b = (d, t, off) => h('button.btn', { type: 'button', 'data-step': d, disabled: off, onclick: () => turn(first + d * step()) }, d < 0 && h('span', { 'aria-hidden': 'true' }, '‹ '), W(t), d > 0 && h('span', { 'aria-hidden': 'true' }, ' ›'));
    fill(book, binding(), pages(), more && h('span.dogear', { 'aria-hidden': 'true', onclick: () => turn(first + step()) }));
    fill(nav, leaves.length > step() && [b(-1, 'back', first === 0), h('span', { role: 'status' }, last - first > 1 ? W('pages', first + 1, last, leaves.length) : W('page', first + 1, leaves.length)), b(1, 'next', !more)]); const s = jump.querySelector('select'); if (s) s.value = leaves[first].g;
  }
  // A page is lifted, goes over, and lands. Going on, the right page turns and its back is the new left one; going back, the other way round. With one page open, it goes over the spine.
  function flip(old, dir) {
    const now = [...book.querySelectorAll('.leaf')], copy = (el, ...cls) => { const c = el.cloneNode(true); c.classList.remove('marked'); c.classList.add('turning', ...cls); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('button').forEach(b => { b.disabled = true; b.removeAttribute('data-id'); }); return c; };
    const made = size.two ? (dir > 0 ? [copy(old[0], 'under', 'l'), copy(old[1] || old[0], 'up', 'r'), copy(now[0], 'down', 'l')] : [copy(old[1] || old[0], 'under', 'r'), copy(old[0], 'up', 'l'), copy(now[1] || now[0], 'down', 'r')]) : dir > 0 ? [copy(old[0], 'up', 'single')] : [copy(old[0], 'under', 'single'), copy(now[0], 'down', 'single')];
    book.append(...made); turning.push(setTimeout(() => made.forEach(m => m.remove()), 640));
  }
  function turn(to, quiet) {
    to = Math.max(0, Math.min(to, leaves.length - 1)); if (size.two) to -= to % 2; if (to === first) return; const on = document.activeElement?.dataset?.step, dir = to > first ? 1 : -1, old = [...book.querySelectorAll('.leaf:not(.turning)')]; first = to; stamp = null; sfx('page-turn');
    draw(); if (!still() && old.length) flip(old, dir);
    if (on && !quiet) (nav.querySelector(`[data-step="${on}"]:not(:disabled)`) || nav.querySelector('button:not(:disabled)'))?.focus({ preventScroll: true });
    if (!search) history.replaceState(null, '', `#/stamps/${part}/${first + 1}`);
  }
  const chips = h('div.chips', { role: 'group', 'aria-label': P('show') }, ['all', 'got', 'not'].map(k => h('button', { type: 'button', 'aria-pressed': String(filter === k), onclick: e => { filter = k; chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); first = 0; lay(); draw(); } }, W(k))));
  const input = search && h('input.type', { type: 'search', value: words, placeholder: P('input'), 'aria-label': P('find'), oninput: () => { words = input.value; first = 0; lay(); draw(); } });
  const got = pool.filter(s => have(s.id)).length, secrets = part === 'own' && S.data.ownStamps?.secret;
  add(page, h('div.bookhead', ways(page, h('a.backlink', { href: '#/stamps/front' }, W('frontpage'))), h('h1', search ? W('find') : special1 ? W('special') : partName(sec)), h('p.muted', search ? W('findabout') : special1 ? W('specialabout') : partAbout(sec), !search && [' ', W('have', got, pool.length)], secrets > 0 && [' ', W('secrets', secrets)])), h('div.bookbar', input, chips, jump, note), h('div.book3', { 'data-cover': cover_(), 'data-dye': (search ? parts.length + 1 : special1 ? 2 : parts.indexOf(sec) + 1) % 8 }, tabs(part, parts), h('div.bookin', book, nav)));
  lay(); if (see) first = Math.max(0, leaves.findIndex(l => l.ids.has(at))); else if (/^\d+$/.test(at)) first = at - 1; if (!see && at === '' && !search) filter === 'all' || chips.firstChild.click(); if (see && filter !== 'all' && !leaves.some(l => l.ids.has(at))) chips.firstChild.click(), first = Math.max(0, leaves.findIndex(l => l.ids.has(at)));
  draw(); setTimeout(() => { showTab(page); if (see) page.querySelector('.marked')?.scrollIntoView({ block: 'center' }); if (search && matchMedia('(pointer:fine)').matches) input.focus(); });

  // Arrow keys and swipes turn the page too. The buttons always can.
  const key = e => { if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; const to = { ArrowRight: first + step(), ArrowLeft: first - step(), Home: 0, End: leaves.length - 1 }[e.key]; if (to === undefined || to < 0 || to >= leaves.length || (e.target.closest?.('nav'))) return; e.preventDefault(); turn(to); };
  let from = null; book.addEventListener('touchstart', e => { from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  book.addEventListener('touchend', e => { if (!from) return; const t = e.changedTouches[0], x = t.clientX - from[0], y = t.clientY - from[1]; from = null; if (Math.abs(x) > 50 && Math.abs(x) > 2 * Math.abs(y)) { const to = first + (x < 0 ? 1 : -1) * step(); if (to >= 0 && to < leaves.length) turn(to); } }, { passive: true });
  const resize = () => { const n = fits(); if (n.two === size.two && n.per === size.per) return; const top = leaves[first]?.top; size = n; lay(); first = Math.max(0, leaves.findIndex(l => l.ids.has(top))); draw(); };
  addEventListener('keydown', key); addEventListener('resize', resize); const stop = () => { removeEventListener('keydown', key); removeEventListener('resize', resize); removeEventListener('hashchange', stop); }; stopLast = stop; setTimeout(() => addEventListener('hashchange', stop));
}
