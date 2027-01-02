// The games on the map of Japan. They only ask about places that have been met, and nothing here is against a clock.
import { S, h, fill, shuffle, pick, noteGame, speak, silent, toast } from './core.js';
import { play, summary } from './learn.js';
import { arena } from './games.js';
import { sfx } from './sound.js';
import { G, Q, VIEWS, W, about, aboutJa, ask, asked, board, both, clueQ, describe, describeJa, level, marked, met, my, nameA, nameQ, neighbours, numOf, others, places, prefOf, onlyJa, prefs, regionOf, say, silhouette, spotOf } from './geo-ask.js';
import { NEIGHBOURS, japan } from './japan-art.js';
import { hereLine, officeLine } from './geo-lines.js';

const again = fn => h('button.btn.main.wide', { onclick: fn }, W('Play again', 'もう 一度[いちど]')), mine = t => shuffle(places(t).filter(met)), calm = () => { try { return localStorage.getItem('kk-untimed') === '1'; } catch { return false; } };
const note = (p, ok) => noteGame(p.id, 'recognise', ok, 'game');
// The heading of a game in both languages, and what its closing button is called.
const named = (en, ja) => { const t = document.querySelector('.player .gname'); if (t) fill(t, W(en, ja)); if (onlyJa()) document.querySelector('.player .x')?.setAttribute('aria-label', say('', `${ja} を やめる`)); };
// A game made of ordinary questions.
function round(title, jaTitle, jpTitle, steps, fn, tell) {
  play({ title, words: W, steps: steps.filter(Boolean).map(q => ({ ...q, kind: q.kind || 'place', fixed: true })), back: '#/places', rate: false, retry: false, source: 'game', onDone: list => { for (const r of list) if (!r.almost) note(r.item, !r.misses); const t = tell?.(list) || [title, jaTitle]; summary({ title: W(...t), jpTitle, words: W, list, more: [again(fn)], back: '#/places' }); } }); named(title, jaTitle);
}
const find = () => round('Find it', '探[さが]す', 'どこ？', mine(['pref', 'region', 'city', 'sea', 'bay', 'mountain', 'island', 'lake', 'river', 'strait', 'plain', 'peninsula', 'climate']).slice(0, my().round).map(p => G.placeFind(p) || G.placeName(p)), find);

// Clues go from hard to easy. Each one taken is worth a little less, and a guess can come at any time.
function clues() {
  const took = new Map(), from = my().clues, steps = mine('pref').slice(0, 5).map(p => { let n = from; const opts = shuffle([p, ...others(p, Math.max(3, my().choices - 1))]), ol = h('ol.gclues', p.clues.slice(0, n).map(c => h('li', clueQ(c)))), rest = k => W(` ${k} left`, `あと ${k}`), left = h('span', rest(4 - n)), more = h('button.btn', { type: 'button', onclick: () => { if (n >= 4 || more.closest('.q')?.querySelector('.opt.ok')) return; took.set(p.id, n + 1); ol.append(h('li', clueQ(p.clues[n++]))); fill(left, rest(4 - n)); if (n === 4) { more.disabled = true; } } }, W('Another clue', 'ヒント を もう 一[ひと]つ'), ' ', left);
    return { item: p, look: 'geo', skill: 'recognise', kind: 'placeClue', title: asked('clue', 'Which prefecture is it?'), prompt: ask(h('div', { role: 'status' }, ol), more), options: opts.map(o => ({ node: nameA(o), ok: o === p, item: o })), grid: true, answer: both(p), answerJa: marked(p), whyJa: g => [g?.item && g.item !== p ? `それ は ${marked(g.item)} です 。` : '', aboutJa(p)], after: p.word, why: g => [g?.item && g.item !== p ? `It isn't ${g.item.en}. Another clue might help.` : '', about(p)] }; });
  round('Guess from clues', 'ヒント で 当[あ]てる', 'ヒント', steps, clues, list => { const spare = list.filter(r => !r.misses && !r.almost).reduce((n, r) => n + 4 - (took.get(r.item.id) || 1), 0); return spare > 0 ? [`Guess from clues: ${spare} ${spare === 1 ? 'clue' : 'clues'} to spare`, `使[つか]わなかった ヒント： ${spare}`] : null; });
}

// Where are you? Worked out from something you hear.
const spoken = src => src.replace(/\[[^\]]*\]| /g, '');
function here() {
  const deep = ['N3', 'N2', 'N1'].includes(level()), steps = mine(['pref', 'city']).filter(p => met(prefOf(numOf(p)))).slice(0, my().round).map(p => {
    const home = prefOf(numOf(p)), q = G.placeFind(home), city = p === home ? S.items.get(p.capital) : p, office = deep && city?.capital, [src, en] = office ? officeLine(city) : hereLine(p), text = spoken(src), words = h('p.sentence.said', { role: 'status' }), show = e => { if (!words.childNodes.length) words.append(...Q(en, src).flat()); const b = e?.target || document.querySelector('.q.geo .gread'); if (b) { if (e) { words.tabIndex = -1; words.focus(); } b.remove(); } };
    return { ...q, item: p, title: p.type === 'city' || office ? asked('here', 'Which prefecture are you in?') : asked('sky', 'Where is the forecast for?'), prompt: ask(h('div.row', !silent() && h('button.btn', { type: 'button', onclick: () => hear() }, W('Play again', 'もう 一度[いちど] 聞[き]く')), !silent() && h('button.btn.quiet.gread', { type: 'button', onclick: show }, W('Read it instead', '文字[もじ] で 読[よ]む'))), words), play: () => hear(), answer: both(home), answerJa: marked(home), whyJa: g => [g?.item && g.item !== home ? `それ は ${marked(g.item)} です 。` : '', `${src}${p === home && !office ? '' : ` ${marked(city)} は 、 ${marked(home)} に あります 。`}`], after: null, why: g => [g?.item && g.item !== home ? `That's ${both(g.item)}.` : '', `${en} ${p === home && !office ? '' : `${city.en} is in ${both(home)}.`}`] };
    async function hear() { if (silent() || await speak(text) === false) show(); } // with no sound, or no recording yet, it's there to read
  });
  round('I\'m here', '今[いま] 、 どこ ？', 'ここは？', steps, here);
}
const next = () => round('Next door', 'となり', 'となり', mine('pref').filter(p => neighbours(numOf(p)).length).slice(0, my().round).map(G.placeNear), next);
const names = () => round('Read the name', '名前[なまえ] を 読[よ]む', '読み方', mine().map(G.placeRead).filter(Boolean).slice(0, my().round), names);
function quick() {
  const from = Date.now(), timed = prefs().timed && !calm(), kinds = my().kinds.filter(k => k !== 'placeMean' || !onlyJa());
  round('Quick round', 'さくっと', 'さくっと', mine().slice(0, my().round).map((p, i) => { for (const k of [kinds[i % kinds.length], ...shuffle(kinds)]) { const q = G[k](p); if (q) return { ...q, kind: k }; } return null; }), quick, () => { if (!timed) return null; const s = Math.round((Date.now() - from) / 1000); const t = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; return [`Quick round: ${t}`, `さくっと ${t}`]; });
}

// ---- fit the shape ----
// One piece at a time. It can be dragged, or the place it goes can be pressed.
function shape() {
  const r = pick(Object.keys(VIEWS).filter(v => v !== 'all' && v !== 'north' && v !== 'hokkaido' && places('pref').filter(p => met(p) && regionOf(numOf(p)) === v).length > 2)); if (!r) return toast(say('Meet three prefectures in one region first.', '先[さき] に 、 一[ひと]つ の 地方[ちほう] で 三[みっ]つ の 県[けん] を 見[み]て ください 。'));
  const g = arena('Fit the shape', '#/places'), set = places('pref').filter(p => regionOf(numOf(p)) === r), order = shuffle(set.filter(met)), done = new Set(), list = [], msg = h('p.gmsg', { role: 'status' }), b = board(r, set, { paint: n => (set.some(p => numOf(p) === n) ? 'empty' : 'dim') });
  const chips = set.map((p, i) => h('button.opt', { type: 'button', onclick: () => put(p) }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', h('span.jsay', W(describe(p, r, set), describeJa(p, r, set))), h('b.jname', W(p.en, marked(p)))))), piece = h('div.gpiece', { 'aria-hidden': 'true' }), name = h('p.gname2'), hint = h('button.btn.quiet', { type: 'button', onclick: () => fill(name, nameQ(order[0])) }, W('Show its name', '名前[なまえ] を 見[み]る')); let misses = 0;
  const showNext = () => { misses = 0; fill(name); g.score(`${done.size}/${list.length + order.length}`); if (!order.length) return end(); piece.innerHTML = silhouette(numOf(order[0])); piece.style.transform = ''; };
  const end = () => { const b2 = h('button.btn.main.wide', { onclick: () => { g.quit(); summary({ title: W('Fit the shape', '形[かたち] を 合[あ]わせる'), jpTitle: 'ぴったり', words: W, list, more: [again(shape)], back: '#/places' }); } }, W('See how you did', '結果[けっか] を 見[み]る')); sfx('finished'); piece.replaceChildren(); hint.hidden = true; fill(g.foot, b2); b2.focus({ preventScroll: true }); };
  const seen = el => el.scrollIntoView({ block: 'nearest' }); // the list can be longer than the screen
  const put = p => {
    const want = order[0]; if (!want || done.has(p)) return;
    if (p !== want) { misses++; sfx('put-down'); sfx('near'); fill(msg, '△ ', W(`That spot is ${p.en}. This piece goes here: ${describe(want, r, set)}.`, `そこ は ${marked(p)} です 。 この 形[かたち] は 、 ${describeJa(want, r, set)} です 。`)); seen(msg); return; }
    order.shift(); done.add(p); list.push({ item: p, misses }); note(p, !misses); sfx('snap'); sfx('good'); speak(p.word); const i = set.indexOf(p); chips[i].disabled = true; chips[i].classList.add('ok'); chips[i].append(h('span.mark', { 'aria-hidden': 'true' }, '✓')); b.repaint(n => (done.has(prefOf(n)) ? 'got' : set.some(x => numOf(x) === n) ? 'empty' : 'dim')); fill(msg, '✓ ', W(both(p), marked(p))); showNext(); seen(piece);
  };
  let from = null; piece.addEventListener('pointerdown', e => { if (!order.length) return; from = [e.clientX, e.clientY]; piece.setPointerCapture(e.pointerId); piece.classList.add('held'); sfx('pick-up'); });
  piece.addEventListener('pointermove', e => { if (from) piece.style.transform = `translate(${e.clientX - from[0]}px,${e.clientY - from[1]}px)`; });
  const drop = e => { if (!from) return; const far = Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 24; from = null; piece.classList.remove('held'); piece.style.transform = ''; if (e.type !== 'pointerup' || !far) return sfx('put-down'); const el = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.closest?.('.jchip,[data-p]') && !piece.contains(x)); (el?.closest('.jchip') || el)?.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  piece.addEventListener('pointerup', drop); piece.addEventListener('pointercancel', drop); g.keys = n => chips[n - 1]?.click();
  fill(g.stage, h('div.q.gshape', h('h1.qtitle', h('span', asked('piece', 'Where does this piece go?'))), ask(h('div.gpiecebox', piece, h('div', name, hint)))(), b.lay(chips), msg)); named('Fit the shape', '形[かたち] を 合[あ]わせる'); showNext();
}

// ---- plan a route ----
// How many borders there are to cross at least, or 0 when there's no way over land.
export function steps(a, b) { const far = new Map([[a, 0]]), q = [a]; while (q.length) { const n = q.shift(); if (n === b) return far.get(n); for (const k of NEIGHBOURS[n] || []) if (!far.has(k)) { far.set(k, far.get(n) + 1); q.push(k); } } return 0; }
function route() {
  const g = arena('Plan a route', '#/places'), all = mine('pref').map(numOf), apart = ([lo, hi]) => all.flatMap(a => all.filter(b => { const d = steps(a, b); return d >= lo && d <= hi; }).map(b => [a, b])), fits = apart(my().route), pairs = shuffle(fits.length ? fits : apart([2, 8])).slice(0, 3), list = []; let n = 0; if (!pairs.length) { g.quit(); location.hash = '#/places'; return toast(say('Meet a few more prefectures first.', '先[さき] に 、 もう 少[すこ]し 県[けん] を 見[み]て ください 。')); }
  const go1 = () => {
    const [a, b] = pairs[n], path = [a], least = steps(a, b), from = prefOf(a), to = prefOf(b), pts = [a, b].map(k => spotOf(prefOf(k))), pad = 70, x0 = Math.min(...pts.map(p => p[0])) - pad, y0 = Math.min(...pts.map(p => p[1])) - pad, view = [x0, y0, Math.max(...pts.map(p => p[0])) + pad - x0, Math.max(...pts.map(p => p[1])) + pad - y0], pic = h('div.jboard.still', { 'aria-hidden': 'true' }), box = h('div.opts.grid'), msg = h('p.gmsg', { role: 'status' });
    const draw = () => { const line = path.map(k => spotOf(prefOf(k))), flag = spotOf(to), k = view[2] / 330; pic.innerHTML = japan({ view, paint: m => (path.includes(m) ? 'here' : m === b ? 'goal' : 'dim'), over: `<path class="jroute done" d="${line.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('')}"/><circle class="jdot" cx="${line.at(-1)[0]}" cy="${line.at(-1)[1]}" r="${5 * k}"/><path class="jflag" transform="translate(${flag.join(' ')}) scale(${k})" d="M0 0V-26L16-20L0-14"/>` }); };
    const paint = () => { draw(); const now = path.at(-1); if (now === b) return arrived(); fill(msg, path.length > 1 ? Q(`You're in ${prefOf(now).en}.`, `今[いま] 、 ${marked(prefOf(now))} に います 。`) : ''); const bs = neighbours(now).map((k, i) => h('button.opt', { type: 'button', onclick: () => { path.push(k); sfx('pick'); paint(); } }, h('span.key', { 'aria-hidden': 'true' }, i + 1), h('span', nameA(prefOf(k))))); fill(box, bs, path.length > 1 && h('button.btn.quiet', { type: 'button', onclick: () => { path.pop(); paint(); } }, W('Back one', '一[ひと]つ 戻[もど]る'))); g.keys = k => bs[k - 1]?.click(); if (path.length > 1) bs[0]?.focus({ preventScroll: true }); };
    const arrived = () => { const c = path.length - 1; list.push({ item: to, misses: 0 }); g.score(`${++n}/${pairs.length}`); sfx('good'); fill(box); g.keys = null; fill(msg, '✓ ', W(`You made it! You crossed ${c} ${c === 1 ? 'border' : 'borders'}.${c > least ? ` It can be done in ${least}.` : ' There\'s no shorter way.'}`, `着[つ]きました ！ 県境[けんざかい] を ${c} 回[かい] 越[こ]えました 。 ${c > least ? `${least} 回[かい] で も 行[い]けます 。` : 'いちばん 短[みじか]い 道[みち] です 。'}`)); const b2 = h('button.btn.main.wide', { onclick: () => { fill(g.foot); if (n < pairs.length) return go1(); g.quit(); summary({ title: W('Plan a route', '道[みち] を 考[かんが]える'), jpTitle: '到着', words: W, list, more: [again(route)], back: '#/places' }); } }, n < pairs.length ? W('Next trip', '次[つぎ] の 旅[たび]') : W('Done', '終[お]わり')); fill(g.foot, h('p.gwent', W(path.map(k => prefOf(k).en).join(' → '), path.map(k => marked(prefOf(k))).join(' → '))), b2); b2.focus({ preventScroll: true }); };
    fill(g.stage, h('div.q.geo', h('h1.qtitle', h('span', asked('route', `Go from ${from.en} to ${to.en} over land`, marked(from), marked(to)))), ask(pic, h('p.muted.gnext', Q('Which prefecture next?', '次[つぎ] は どこ です か 。')), msg, box)())); paint();
  };
  named('Plan a route', '道[みち] を 考[かんが]える'); go1();
}
export const MODES = [
  { id: 'quick', ja: ['さくっと', 'いろいろな 問題[もんだい] を 少[すこ]し'], jp: '速', title: 'Quick round', text: 'A few questions, a bit of everything', types: undefined, need: 4, what: 'places', play: quick },
  { id: 'find', ja: ['探[さが]す', '地図[ちず] の 正[ただ]しい 場所[ばしょ] を 押[お]す'], jp: '探', title: 'Find it', text: 'Press the right spot on the map', types: undefined, need: 4, what: 'places', play: find },
  { id: 'shape', ja: ['形[かたち] を 合[あ]わせる', '県[けん] を 正[ただ]しい 場所[ばしょ] に 入[い]れる'], jp: '形', title: 'Fit the shape', text: 'Put each prefecture where it goes', types: 'pref', need: 5, what: 'prefectures', play: shape },
  { id: 'clues', ja: ['ヒント で 当[あ]てる', 'ヒント は だんだん やさしく なります'], jp: '謎', title: 'Guess from clues', text: 'Each clue is easier than the last', types: 'pref', need: 4, what: 'prefectures', play: clues },
  { id: 'here', ja: ['今[いま] 、 どこ ？', '聞[き]いて 、 場所[ばしょ] を 考[かんが]える'], jp: '声', title: 'I\'m here', text: 'Work out where you are from what you hear', types: 'pref', need: 4, what: 'prefectures', play: here },
  { id: 'next', ja: ['となり', 'となり に ある の は どこ ？'], jp: '隣', title: 'Next door', text: 'Which prefectures share a border?', types: 'pref', need: 4, what: 'prefectures', play: next },
  { id: 'route', ja: ['道[みち] を 考[かんが]える', 'となり の 県[けん] へ 進[すす]んで 、 目的地[もくてきち] まで 行[い]く'], jp: '線', title: 'Plan a route', text: 'Cross the country one border at a time', types: 'pref', need: 6, what: 'prefectures', play: route },
  { id: 'names', ja: ['名前[なまえ] を 読[よ]む', '地名[ちめい] の 読[よ]み方[かた] は おもしろい です'], jp: '読', title: 'Read the name', text: 'Place names are full of surprises', types: undefined, need: 4, what: 'places', play: names },
];
export { clues, here, route, shape };
