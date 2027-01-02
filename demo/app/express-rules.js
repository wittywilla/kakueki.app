// The rules of an Express challenge: which questions are asked, how long they should take, and what a run is worth.
// The page, the server and the phone app all use this file, so they always agree. Times are whole milliseconds. docs/EXPRESS.md explains the rules in words.
import { normKana } from './kana.js';
import { parseTokens, plain, hasKanji } from './text.js';
import { clash, sameSentence } from './near.js';

// pct: how much of the par time you may use. right: the share of answers that must be right. Toughest last.
export const TIERS = [
  { id: 'rapid', jp: '快速', kana: 'かいそく', name: 'Rapid', pct: 250, right: 70, points: 5 },
  { id: 'express', jp: '急行', kana: 'きゅうこう', name: 'Express', pct: 140, right: 80, points: 5 },
  { id: 'limited', jp: '特急', kana: 'とっきゅう', name: 'Limited Express', pct: 80, right: 90, points: 10 },
  { id: 'bullet', jp: '新幹線', kana: 'しんかんせん', name: 'Bullet Train', pct: 40, right: 100, points: 15 },
];
export const RUN_POINTS = 3, RUNS_A_DAY = 3, LINE_TIMES = 2; // a whole line is worth twice as much
export const STAMPS = ['rapid', 'express', 'limited', 'bullet', 'clean', 'ghost', 'line', 'calm'];
export const PACES = [1, 1.5, 2], LINE_COUNT = 20, LINE_NEEDS = 3;
// Par: time to think, to read, and to answer. Typing on a phone takes longer than on a keyboard, and both take longer than a tap.
const THINK = 1400, JP = 120, EN = 35, CHOICE = .6, TAP = 500, TILE = 900;
const TYPE = { keys: { start: 600, kana: 500, letter: 250 }, touch: { start: 1200, kana: 750, letter: 380 } };
const STREAK = 3, FLOOR = 300, EVEN = 5000;

const word = i => i.word || i.phrase || '', len = s => [...String(s || '')].length, big = i => i.kind === 'vocab' || i.kind === 'phrase';
const ROMAJI = { ji: ['zi', 'di'], zu: ['du'], wo: ['o'], shi: ['si'], chi: ['ti'], tsu: ['tu'], fu: ['hu'], n: ['nn'] };
const clean = e => e.jp.replace(/[{}]/g, ''), gapOf = e => plain(/\{([^}]+)\}/.exec(e.jp)[1]), tilesOf = e => parseTokens(clean(e)).filter(t => !t.punct).map(t => t.surface);
const LABEL = { meaning: i => i.en, hear: i => i.en, choose: i => i.en, sound: i => i.romaji, sign: i => i.romaji, kmean: i => i.en, kpick: i => i.en };
export const TYPED = ['read', 'write', 'type'];
export const skillOf = (q, item) => (big(item) && (q.f === 'choose' || q.f === 'write') ? 'produce' : 'recognise');

// ---- par ----
export function parOf(q, items, input = 'keys') {
  const i = items.get(q.i), t = TYPE[input] || TYPE.keys, picks = f => q.o.reduce((n, o) => n + f(items.get(o)), 0) * CHOICE, jp = s => len(s) * JP, en = s => len(s) * EN; let ms = THINK;
  if (q.f === 'meaning') ms += jp(word(i)) + picks(x => en(x.en)) + TAP; else if (q.f === 'hear') ms += picks(x => en(x.en)) + TAP; else if (q.f === 'choose') ms += en(i.en) + picks(x => jp(word(x))) + TAP;
  else if (q.f === 'read') ms += jp(i.word) + t.start + len(i.kana) * t.kana; else if (q.f === 'write') ms += en(i.en) + t.start + len(i.kana) * t.kana;
  else if (q.f === 'sound') ms += jp(i.char) + picks(x => en(x.romaji)) + TAP; else if (q.f === 'sign') ms += en(i.romaji) + picks(x => jp(x.char)) + TAP; else if (q.f === 'type') ms += jp(i.char) + t.start + len(i.romaji) * t.letter;
  else if (q.f === 'kmean') ms += jp(i.char) + picks(x => en(x.en)) + TAP; else if (q.f === 'kpick') ms += en(i.en) + picks(x => jp(x.char)) + TAP;
  else { const e = i.examples[q.e]; ms += en(e.en) + (q.f === 'gap' ? jp(plain(e.jp)) + q.o.reduce((n, o) => n + jp(o), 0) * CHOICE + TAP : tilesOf(e).length * TILE); }
  return Math.round(ms);
}

// ---- what to ask ----
const shuffle = (a, rnd) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const countFor = (scope, n) => (scope.startsWith('line:') ? LINE_COUNT : Math.min(14, Math.max(8, Math.round(n * 1.6))));
// Everything a challenge may ask about, or null while there's nothing to race on. Words added since the learner's course version don't close a finished lesson.
// met(id): has this learner studied it? fresh(id): was it added after the version they're on?
export function poolOf(scope, content, met, fresh = () => false) {
  const done = ids => ids.some(met) && ids.every(id => met(id) || fresh(id)); let ids;
  if (String(scope).startsWith('line:')) { const ls = content.stations.filter(s => s.line === scope.slice(5)).flatMap(s => s.lessons).filter(done); if (ls.length < LINE_NEEDS) return null; ids = ls.flat(); }
  else { const at = String(scope).lastIndexOf('/'), st = content.stations.find(s => s.id === scope.slice(0, at)), n = scope.slice(at + 1); ids = st && /^\d+$/.test(n) && st.lessons[+n]; if (!ids || !done(ids)) return null; }
  ids = [...new Set(ids)].filter(met); return ids.length < 3 ? null : ids;
}
// The three ways a question is answered: by choosing, by listening and choosing, and by typing or building.
const WAYS = { vocab: [['meaning', 'choose'], ['hear'], ['read', 'write']], phrase: [['meaning', 'choose'], ['hear'], ['write']], kana: [['sound', 'sign'], [], ['type']], kanji: [['kmean', 'kpick'], [], []], grammar: [['gap'], [], ['order']] };
const fair = (f, a, b) => b.id !== a.id && b.kind === a.kind && b.script === a.script && LABEL[f](b) && LABEL[f](b) !== LABEL[f](a) && (a.kind === 'kana' || !clash(a, b)) && (!/^(hear|choose)$/.test(f) || (b.kana !== a.kana && word(b) !== word(a)));
function make(f, i, { items, mates, kin, rnd, typing }) {
  if (f === 'read' && !hasKanji(i.word || '')) return null; if ((f === 'read' || f === 'write') && (len(i.kana) > 10 || /[〜～]/.test(word(i)))) return null;
  if (TYPED.includes(f)) return typing ? { f, i: i.id } : null;
  if (i.kind === 'grammar') {
    const ok = i.examples.map((e, n) => n).filter(n => { const t = tilesOf(i.examples[n]); return f === 'gap' || (t.length > 2 && t.length < 8 && new Set(t).size === t.length && !/、/.test(i.examples[n].jp)); }); if (!ok.length) return null; const e = ok[rnd() * ok.length | 0], x = i.examples[e];
    return f === 'order' ? { f, i: i.id, e } : { f, i: i.id, e, o: shuffle([gapOf(x), ...new Set(x.wrong.map(plain).filter(w => w !== gapOf(x)))], rnd) };
  }
  // Wrong choices are things from the same lessons first, then things already studied, so the answer never stands out as the only familiar one.
  const out = [i], take = list => { for (const b of shuffle(list, rnd)) { if (out.length > 3) return; if (fair(f, i, b) && out.every(o => o === b ? false : o === i || (LABEL[f](o) !== LABEL[f](b) && word(o) + (o.char || '') !== word(b) + (b.char || '')))) out.push(b); } };
  take(mates.map(id => items.get(id)).filter(b => b.kind === i.kind)); if (out.length < 4) { const all = kin(i); take(all.filter(x => x.met).map(x => x.item)); if (out.length < 4) take(all.filter(x => i.kind !== 'kana' || x.item.row === i.row).map(x => x.item)); } return out.length < 3 ? null : { f, i: i.id, o: shuffle(out, rnd).map(x => x.id) };
}
const akin = (a, b) => a.en === b.en || (!!a.char && word(b).includes(a.char)) || (!!b.char && word(a).includes(b.char));
// A fresh mix each time, but always with the same share of typing and listening, so times can be compared.
export function draw({ scope, pool, items, content, met, hear = false, typing = true, rnd = Math.random }) {
  const n = countFor(scope, pool.length), cache = new Map(), kin = i => { const k = `${i.kind} ${i.level} ${i.script}`; if (!cache.has(k)) cache.set(k, content.items.filter(x => x.kind === i.kind && x.level === i.level && x.script === i.script).map(item => ({ item, met: met(item.id) }))); return cache.get(k); };
  const seats = (k, off) => new Set(Array.from({ length: k }, (_, j) => Math.floor((j + off) * n / k))), typed = seats(Math.floor(n / 4), .7), heard = hear ? seats(Math.floor(n / 5), .2) : new Set(), out = [], used = new Set(), ctx = { items, mates: pool, kin, rnd, typing };
  let bag = []; const next = () => { if (!bag.length) { bag = shuffle(pool, rnd); if (bag[0] === out[out.length - 1]?.i) bag.push(bag.shift()); } return items.get(bag.shift()); };
  for (let s = 0, tries = 0; out.length < n && tries < n * 9; tries++) {
    // The word 何 and the kanji 何 don't follow each other: one would give the other away.
    let i = next(); if (out.length && bag.length && akin(i, items.get(out[out.length - 1].i))) { bag.unshift(i.id); i = next(); } const ways = WAYS[i.kind], w = typed.has(s) ? 2 : heard.has(s) ? 1 : 0, list = [...new Set([...shuffle(ways[w], rnd), ...shuffle(ways[0], rnd), ...(w === 2 ? [] : ways[2])])], key = q => `${q.i} ${q.f} ${q.e ?? ''}`;
    const all = list.map(f => make(f, i, ctx)).filter(Boolean), q = all.find(x => !used.has(key(x))) || all[0]; if (!q) continue; used.add(key(q)); out.push(q); s++;
  }
  return out;
}
// Questions drawn on a device without a connection are looked over before they count.
export function sound(questions, { scope, pool, items }) {
  const can = new Set(pool), seen = new Map(); if (!Array.isArray(questions) || questions.length !== countFor(scope, pool.length)) return false;
  return questions.every(q => {
    const i = q && items.get(q.i); if (!i || !can.has(q.i) || !WAYS[i.kind]?.flat().includes(q.f)) return false; seen.set(q.i, (seen.get(q.i) || 0) + 1); if (seen.get(q.i) > Math.ceil(questions.length / pool.length) + 1) return false;
    if (i.kind === 'grammar') { const e = Number.isInteger(q.e) && i.examples[q.e]; return !!e && (q.f === 'order' || (Array.isArray(q.o) && q.o.length > 2 && q.o.includes(gapOf(e)) && q.o.every(o => o === gapOf(e) || e.wrong.map(plain).includes(o)) && new Set(q.o).size === q.o.length)); }
    return TYPED.includes(q.f) || (Array.isArray(q.o) && q.o.length > 2 && q.o.length < 5 && q.o.includes(q.i) && new Set(q.o).size === q.o.length && q.o.every(o => o === q.i || (items.has(o) && fair(q.f, i, items.get(o)))));
  });
}

// ---- was it right? ----
export const accepts = (q, i, items) => (q.f === 'type' ? [i.romaji, ...(ROMAJI[i.romaji] || [])] : q.f === 'read' ? [i.kana] : [...items.values()].filter(x => x.kind === i.kind && x.en === i.en).flatMap(x => [word(x), x.kana]));
export function isRight(q, given, items) {
  const i = items.get(q.i); if (given === null || given === undefined) return false;
  if (q.f === 'order') return Array.isArray(given) && given.length < 30 && given.every(x => typeof x === 'string') && !!sameSentence(tilesOf(i.examples[q.e]), given);
  if (typeof given !== 'string' || given.length > 200) return false; if (q.f === 'gap') return given === gapOf(i.examples[q.e]);
  return q.f === 'type' ? accepts(q, i, items).includes(given.trim().toLowerCase()) : TYPED.includes(q.f) ? accepts(q, i, items).some(a => given === a || normKana(given) === normKana(a)) : given === q.i;
}

// ---- what a run comes to ----
// answers: [{ g: what was given, or null; ms: time on the clock; slip: true if it took a second go }]. Every miss adds twice that question's par.
// From the third right answer in a row, each takes a tenth of its par off, but never more than a quarter of the time it took.
export function settle(questions, answers, items, input) {
  let row = 0, longest = 0, right = 0, slips = 0, used = 0, bonus = 0, added = 0, par = 0, at = 0; const each = [], splits = [];
  questions.forEach((q, n) => {
    const a = answers[n] || {}, p = parOf(q, items, input), ms = Math.round(Math.min(600000, Math.max(0, Number.isFinite(a.ms) ? a.ms : 0))), ok = isRight(q, a.g, items), slip = ok && !!a.slip; par += p; used += ms; if (ok) right++; if (slip) slips++;
    row = ok && !slip ? row + 1 : 0; longest = Math.max(longest, row); const plus = ok ? 0 : p * 2, less = row >= STREAK ? Math.floor(Math.min(p / 10, ms / 4)) : 0; added += plus; bonus += less; at += ms + plus - less; splits.push(at); each.push({ ok, slip, ms, par: p, plus, less });
  });
  return { n: questions.length, right, slips, longest, used, added, bonus, final: at, par, splits, each };
}
export const limitOf = (tier, par, pace = 1) => Math.round(par * TIERS[tier].pct * pace / 100);
// The best tier a finished run reaches: 0 to 3, or -1. Nobody reads and answers in under 0.3 seconds a question, so a run like that has no time.
export const tierOf = (r, pace = 1) => { if (r.used < r.n * FLOOR) return -1; for (let t = TIERS.length - 1; t >= 0; t--) if (r.final <= limitOf(t, r.par, pace) && r.right * 100 >= r.n * TIERS[t].right) return t; return -1; };
// Two mixes are never quite the same length, so times are compared as if every question had a par of five seconds.
export const evenOf = r => Math.round(r.final * r.n * EVEN / r.par);
// The leaderboard needs the whole run to fit the server's own clock, with room for listening and for reading what was missed.
export const roomFor = (questions, r) => 8000 + r.n * 1500 + (r.n - r.right) * 20000 + questions.filter(q => q.f === 'hear').length * 15000;

// Everything that follows from a finish. run: { scope, questions, input, pace, started }, with started null when it was drawn without a connection.
// best: what was kept from earlier runs, or null. The caller saves `keep`, and gives points for `tiers` and stamps for `stamps`, each once.
export function decide(run, body, best, items, now) {
  const r = settle(run.questions, Array.isArray(body.answers) ? body.answers : [], items, run.input), timed = body.clock !== 'off' && r.used >= r.n * FLOOR, tier = timed ? tierOf(r, run.pace) : -1, even = timed ? evenOf(r) : null, line = run.scope.startsWith('line:');
  const had = best?.even ?? null, beat = timed && had !== null && even < had, gone = run.started === null ? null : now - run.started, clear = timed && gone !== null && gone >= 0 && gone <= r.used + roomFor(run.questions, r) && gone >= r.used - 3000;
  const stamps = [...TIERS.slice(0, tier + 1).map(t => t.id), timed && tier >= 0 && r.right === r.n && !r.slips && 'clean', beat && 'ghost', line && tier >= 0 && 'line', !timed && body.clock === 'off' && 'calm'].filter(Boolean);
  const top = timed && (had === null || beat), keep = { scope: run.scope, tier: Math.max(best?.tier ?? -1, tier), even: top ? even : had, final: top ? r.final : best?.final ?? null, par: top ? r.par : best?.par ?? null, splits: top ? r.splits : best?.splits ?? null, board: clear && tier >= 0 ? Math.min(even, best?.board ?? Infinity) : best?.board ?? null, runs: (best?.runs || 0) + 1, last: now };
  const { each, splits, ...sum } = r; return { result: { scope: run.scope, ...sum, splits, timed, tier, even, beat, first: timed && had === null, marks: each.map(e => (e.slip ? 2 : e.ok ? 1 : 0)) }, keep, stamps, tiers: TIERS.slice(0, tier + 1).map(t => ({ id: t.id, points: t.points * (line ? LINE_TIMES : 1) })) };
}
export const INPUTS = ['keys', 'touch'];
// What the learner asked for, with anything odd put right.
export const askOf = b => ({ scope: String(b?.scope || '').slice(0, 60), input: INPUTS.includes(b?.input) ? b.input : 'keys', pace: PACES.includes(b?.pace) ? b.pace : 1, hear: b?.hear === true, typing: b?.typing !== false });
