// Games built from one stop's own words, so every stop has its own version of each.
// To add one: { id, name, jp, about, fits(items), play(items, title, back) }. It must work by keyboard, with a screen reader, without sound and without a time limit.
// Right and wrong are always said in words and with a mark (✓ ✗), never by colour alone. Nothing here runs on a clock.
import { here } from './where.js';
import { h, fill, S, shuffle, pick, speak, say, noteGame, face, jp } from './core.js';
import { arena } from './games.js';
import { sfx } from './sound.js';
import { summary } from './learn.js';
import { hasKanji, plain } from './text.js';
const means = i => i.en || i.romaji, again = f => h('button.btn.main.wide', { onclick: f }, 'Play again');
const read = i => h('div.big' + (face(i).length > 7 ? '.long' : ''), { lang: 'ja' }, face(i), i.kana && i.kana !== face(i) && h('span.reading', i.kana));
// Said the way lessons say it: a kanji by its reading. A grammar point has nothing to say on its own.
const hear = i => say(i) && speak(say(i));
const words = items => items.filter(i => i.kind !== 'grammar'), single = items => items.filter((i, k, a) => a.findIndex(x => means(x) === means(i) || face(x) === face(i)) === k);
// The little line along the top: one dot for each question, filled when it went well, crossed when it didn't, and a train on the one being asked.
const dots = (list, total) => here({ step: Math.min(list.length + 1, total), of: total }) || h('div.gline', { role: 'img', 'aria-label': `Question ${Math.min(list.length + 1, total)} of ${total}` }, Array.from({ length: total }, (_, k) => h('i' + (k < list.length ? (list[k].misses ? '.miss' : '.hit') : k === list.length ? '.now' : ''))));
// A first miss turns yellow and leaves the other choices open.
const nearly = (b, msg) => { b.disabled = true; b.classList.add('near'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); fill(msg, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right.'), ' Try again.'); };
const verdict = (ok, ...rest) => [h('strong', { class: ok ? 'good' : 'bad' }, ok ? '✓ せいかい！' : '✗ Not quite.'), ' ', ...rest];
const onward = (g, f, last) => { const b = h('button.btn.main.wide', { onclick: f }, last ? 'See how you did' : 'Next'); fill(g.foot, b); b.focus({ preventScroll: true }); };
const done = (g, title, jpTitle, list, replay, back, line) => { g.quit(); summary({ title, jpTitle, line, list, more: [again(replay)], back }); };
const keyed = (k, ...kids) => [h('span.key', { 'aria-hidden': 'true' }, k), h('span', ...kids)];

// Is this ticket right? A word and a meaning that may or may not belong together.
function tickets(items, title, back) {
  const g = arena('Ticket check', back), set = shuffle(items).slice(0, 12), list = []; let right = 0;
  const round = () => {
    const i = set[list.length]; if (!i) return done(g, `${title}: ${right} of ${set.length}`, '改札', list, () => tickets(items, title, back), back);
    const others = items.filter(x => means(x) !== means(i)), good = Math.random() < .5 || !others.length, shown = good ? i : pick(others), msg = h('div.gmsg', { role: 'status' });
    const say = yes => { const ok = yes === good; if (ok) { right++; sfx('good'); } g.score(right); list.push({ item: i, skill: 'recognise', misses: ok ? 0 : 1 }); noteGame(i.id, 'recognise', ok, 'game'); hear(i); bs.forEach(b => (b.disabled = true)); ticket.classList.add(good ? 'valid' : 'void');
      fill(msg, verdict(ok, h('span', { lang: 'ja' }, face(i)), ` means "${means(i)}".`)); onward(g, round, list.length === set.length); };
    const bs = [h('button.opt', { onclick: () => say(true) }, keyed(1, h('span', { lang: 'ja' }, 'はい'), ' Yes, they match')), h('button.opt', { onclick: () => say(false) }, keyed(2, h('span', { lang: 'ja' }, 'いいえ'), " No, they don't"))];
    const ticket = h('div.ticket', read(i), h('p.cue', means(shown)));
    fill(g.stage, h('div.q', dots(list, set.length), h('h1.qtitle', 'Do these two match?'), ticket, h('div.opts', bs), msg)); fill(g.foot); g.keys = k => bs[k - 1]?.click();
  }; round();
}
// Put the sounds of a word in order.
const small = /[ゃゅょぁぃぅぇぉャュョァィゥェォ]/, beats = s => [...s].reduce((a, c) => { if (small.test(c) && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []);
const spellable = i => i.kana && beats(i.kana).length >= 2 && beats(i.kana).length <= 9;
function spell(items, title, back) {
  const g = arena('Load the cars', back), set = shuffle(items.filter(spellable)).slice(0, 8), list = []; let right = 0, undo;
  const key = e => { if (e.key === 'Backspace') { e.preventDefault(); undo?.(); } }; addEventListener('keydown', key); g.off(() => removeEventListener('keydown', key));
  const round = () => {
    const i = set[list.length]; if (!i) return done(g, `${title}: ${right} of ${set.length}`, '積み込み', list, () => spell(items, title, back), back);
    const goal = beats(i.kana); let tiles; do tiles = shuffle(goal.map((t, k) => ({ t, k }))); while (new Set(goal).size > 1 && tiles.map(x => x.t).join('') === i.kana);
    const put = [], line = h('div.spelling', { lang: 'ja', role: 'status', 'aria-label': 'Your answer' }), msg = h('div.gmsg', { role: 'status' }); let misses = 0, over = false;
    const draw = () => { fill(line, put.length ? put.map(x => h('span', x.t)) : h('span.muted', { lang: 'en' }, 'Pick the sounds in the right order')); bs.forEach((b, k) => (b.disabled = over || put.includes(tiles[k]))); };
    const bs = tiles.map((x, k) => h('button.tilekey', { lang: 'ja', onclick: () => { put.push(x); draw(); if (put.length === goal.length) check(); } }, x.t, k < 9 && h('span.key', { 'aria-hidden': 'true', lang: 'en' }, k + 1)));
    undo = () => { if (!over && put.length) { put.pop(); draw(); } };
    const check = () => { const ok = put.map(x => x.t).join('') === i.kana;
      if (!ok) { misses++; put.length = 0; draw(); fill(msg, h('strong.bad', '✗ Not quite.'), misses > 1 ? [' It goes ', h('b', { lang: 'ja' }, i.kana), '. Have one more go.'] : [' It starts with ', h('b', { lang: 'ja' }, goal[0]), '.']); return; }
      over = true; if (!misses) right++; g.score(right); list.push({ item: i, skill: 'produce', misses: misses ? 1 : 0 }); noteGame(i.id, 'produce', !misses, 'game'); sfx('good'); hear(i); draw(); line.classList.add('set');
      fill(msg, h('strong.good', '✓ できた！'), ' ', hasKanji(face(i)) && h('span', { lang: 'ja' }, `${face(i)}（${i.kana}）`)); onward(g, round, list.length === set.length); };
    fill(g.stage, h('div.q', dots(list, set.length), h('h1.qtitle', 'Spell it in Japanese'), h('p.cue', i.en), line, h('div.tilekeys', bs), msg)); fill(g.foot, h('button.btn.quiet', { onclick: undo }, 'Undo')); g.keys = k => bs[k - 1]?.click(); draw();
  }; round();
}
// Which sign is it? A sound or a meaning, and four signs to choose from. For kana this is the other way round from Kana rush, and there's no clock.
function signs(items, title, back) {
  const pool = single(items), g = arena('Platform signs', back), set = shuffle(pool).slice(0, 10), list = []; let right = 0;
  const round = () => {
    const i = set[list.length]; if (!i) return done(g, `${title}: ${right} of ${set.length}`, '標識', list, () => signs(items, title, back), back);
    const kana = i.kind === 'kana', opts = shuffle([i, ...shuffle(pool.filter(x => x !== i && (x.kind === 'kana') === kana)).slice(0, 3)]), msg = h('div.gmsg', { role: 'status' });
    let again = false; const choose = (o, k) => { if (bs[k].disabled) return; const ok = o === i; if (!ok && !again && bs.length > 2) { again = true; return nearly(bs[k], msg); } if (ok) sfx('good'); if (ok && !again) right++; g.score(right); list.push({ item: i, skill: 'recognise', misses: ok ? 0 : 1, almost: ok && again }); if (!ok || !again) noteGame(i.id, 'recognise', ok, 'game'); hear(i);
      bs.forEach((b, j) => { b.disabled = true; if (opts[j] === i) { b.classList.add('ok'); b.append(h('span.mark', '✓')); } }); if (!ok) { bs[k].classList.add('no'); bs[k].append(h('span.mark', '✗')); }
      fill(msg, verdict(ok, h('span', { lang: 'ja' }, face(i)), kana ? ` is "${means(i)}".` : ` means "${means(i)}".`, !ok && [' You picked ', h('span', { lang: 'ja' }, face(o)), `, which is "${means(o)}".`])); onward(g, round, list.length === set.length); };
    const bs = opts.map((o, k) => h('button.opt.signopt', { onclick: () => choose(o, k) }, h('span.key', { 'aria-hidden': 'true' }, k + 1), h('span.kbig', { lang: 'ja' }, face(o))));
    fill(g.stage, h('div.q', dots(list, set.length), h('h1.qtitle', kana ? 'Which sign makes this sound?' : 'Which sign means this?'), h('p.cue.asked', kana ? `"${i.romaji}"` : means(i)), h('div.opts.grid', bs), msg)); fill(g.foot); g.keys = k => bs[k - 1]?.click();
  }; round();
}
// Mind the gap: a sentence from the stop's grammar with one piece missing.
const holed = e => /\{[^}]+\}/.test(e.jp) && e.wrong?.length, gapped = items => items.filter(i => i.kind === 'grammar').flatMap(i => (i.examples || []).filter(holed).map(e => ({ i, e })));
function gaps(items, title, back) {
  const all = shuffle(gapped(items)), first = all.filter((x, k) => all.findIndex(y => y.i === x.i) === k), set = [...first, ...all.filter(x => !first.includes(x))].slice(0, 8), g = arena('Mind the gap', back), list = []; let right = 0;
  const round = () => {
    const x = set[list.length]; if (!x) return done(g, `${title}: ${right} of ${set.length}`, 'すき間', list, () => gaps(items, title, back), back);
    const { i, e } = x, ans = /\{([^}]+)\}/.exec(e.jp)[1], [a, b] = e.jp.split(/\{[^}]+\}/), opts = shuffle([ans, ...shuffle(e.wrong.filter(w => w !== ans)).slice(0, 3)]), gap = h('span.gap', { 'aria-label': 'gap' }, ' '), msg = h('div.gmsg', { role: 'status' });
    let again = false; const choose = (o, k) => { if (bs[k].disabled) return; const ok = o === ans; if (!ok && !again && bs.length > 2) { again = true; return nearly(bs[k], msg); } if (ok) sfx('good'); if (ok && !again) right++; g.score(right); list.push({ item: i, skill: 'recognise', misses: ok ? 0 : 1, almost: ok && again }); if (!ok || !again) noteGame(i.id, 'recognise', ok, 'game'); speak(plain(e.jp.replace(/[{}]/g, '')));
      bs.forEach((bt, j) => { bt.disabled = true; if (opts[j] === ans) { bt.classList.add('ok'); bt.append(h('span.mark', '✓')); } }); if (!ok) { bs[k].classList.add('no'); bs[k].append(h('span.mark', '✗')); }
      gap.removeAttribute('aria-label'); gap.classList.add('filled'); fill(gap, jp(ans)); fill(msg, verdict(ok, h('span', { lang: 'ja' }, i.title), `: ${i.en}`)); onward(g, round, list.length === set.length); };
    const bs = opts.map((o, k) => h('button.opt', { onclick: () => choose(o, k) }, h('span.key', { 'aria-hidden': 'true' }, k + 1), jp(o)));
    fill(g.stage, h('div.q', dots(list, set.length), h('h1.qtitle', 'Which piece fills the gap?'), h('p.sentence', jp(a), gap, jp(b)), h('p.muted', e.en), h('div.opts.grid', bs), msg)); fill(g.foot); g.keys = k => bs[k - 1]?.click();
  }; round();
}
// Lost and found: cards face down, each word somewhere and its meaning somewhere else. Cards that don't match stay up until the next one is picked, so nobody is rushed.
function lost(items, title, back) {
  const set = shuffle(single(words(items))).slice(0, 6), g = arena('Lost and found', back), cards = shuffle(set.flatMap(i => [{ i, ja: true }, { i, ja: false }])), seen = new Set(), missed = new Set(); let open = [], stale = [], found = 0, turns = 0;
  const text = c => (c.ja ? face(c.i) : means(c.i)), msg = h('div.gmsg', { role: 'status' }, 'Turn over two cards to find a pair.'), turnsEl = h('p.muted', 'No turns yet');
  const paint = () => bs.forEach((b, k) => { const c = cards[k], up = c.done || open.includes(k) || stale.includes(k); b.className = 'lostcard' + (c.done ? ' done' : up ? ' up' : '') + (stale.includes(k) ? ' stale' : '');
    b.setAttribute('aria-label', up ? `Card ${k + 1}: ${text(c)}${c.done ? ', matched' : ''}` : `Card ${k + 1}, face down`); if (c.done) b.setAttribute('aria-disabled', 'true');
    fill(b, up ? h('span', { lang: c.ja ? 'ja' : null, class: c.ja ? 'jp' : '' }, text(c)) : h('span.lostback', { 'aria-hidden': 'true' }, k + 1), c.done && h('span.mark', { 'aria-hidden': 'true' }, '✓')); });
  const flip = k => { const c = cards[k]; if (c.done || open.includes(k)) return; stale = []; open.push(k);
    if (open.length < 2) { fill(msg, `Card ${k + 1}: `, h('span', { lang: c.ja ? 'ja' : null }, text(c))); return paint(); }
    const [a, b] = open.map(n => cards[n]); turns++; turnsEl.textContent = turns === 1 ? '1 turn' : `${turns} turns`;
    if (a.i === b.i) { a.done = b.done = true; found++; g.score(found); noteGame(a.i.id, 'recognise', !missed.has(a.i), 'game'); sfx('good'); hear(a.i); open = []; fill(msg, h('strong.good', '✓ A pair!'), ' ', h('span', { lang: 'ja' }, face(a.i)), ` means "${means(a.i)}".`);
      if (found === set.length) onward(g, () => done(g, `${title}: every pair in ${turns} turns`, '忘れ物', set.map(i => ({ item: i, skill: 'recognise', misses: missed.has(i) ? 1 : 0 })), () => lost(items, title, back), back), true); }
    else { if (open.every(n => seen.has(n))) for (const x of [a.i, b.i]) missed.add(x); fill(msg, h('strong.bad', '✗ Not a pair.'), ` Card ${k + 1}: `, h('span', { lang: c.ja ? 'ja' : null }, text(c)), '. Both stay up until you pick another card.'); stale = open; open = []; }
    for (const n of stale) seen.add(n); paint(); };
  const bs = cards.map((c, k) => h('button', { onclick: () => flip(k) })), grid = h('div.lostgrid', bs);
  // Arrow keys move around the grid, as well as Tab.
  grid.addEventListener('keydown', e => { const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length, at = bs.indexOf(document.activeElement), to = at + ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key] || 0); if (at >= 0 && to !== at && bs[to]) { e.preventDefault(); bs[to].focus(); } });
  fill(g.stage, h('div.q', h('h1.qtitle', 'Match each word to its meaning'), grid, msg, turnsEl)); fill(g.foot); g.keys = k => bs[k - 1]?.click(); paint();
}
export const STOP_GAMES = [
  { id: 'tickets', name: 'Ticket check', jp: '札', about: 'Do the word and the meaning match?', fits: x => words(x).length >= 2, play: (x, ...a) => tickets(words(x), ...a) },
  { id: 'signs', name: 'Platform signs', jp: '標', about: 'Find the sign that says it', fits: x => single(x).length >= 4, play: signs },
  { id: 'gaps', name: 'Mind the gap', jp: '間', about: 'Pick the piece that fits the sentence', fits: x => gapped(x).length >= 3, play: gaps },
  { id: 'lost', name: 'Lost and found', jp: '忘', about: 'Turn over cards to find the pairs', fits: x => single(words(x)).length >= 3, play: lost },
  { id: 'spell', name: 'Load the cars', jp: '積', about: 'Put the sounds in order', fits: x => x.filter(spellable).length >= 4, play: spell },
];
export function playStopGame(stop, id) { const g = STOP_GAMES.find(x => x.id === id), items = stop.items.map(i => S.items.get(i)); if (g?.fits(items)) g.play(items, stop.name, '#/station/' + stop.id); else location.hash = '#/station/' + stop.id; }
