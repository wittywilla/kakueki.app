// Finds where someone belongs in the course. Kana is learned sign by sign, so it's known up to some stop and not after it. Words, kanji and grammar fade out
// slowly instead, and each at its own point, so each has its own belief about where that is. Every question is the one that would narrow its belief the most.
export const LINE_ORDER = ['KANA', 'N5', 'N4', 'N3', 'N2', 'N1'];
export const stopsOf = content => LINE_ORDER.flatMap(l => content.stations.filter(s => s.line === l && !s.own)); // an owner's own stop says nothing about someone's level
export const KINDS = { c: 'kana', v: 'vocab', k: 'kanji', g: 'grammar' }, kindOf = id => KINDS[id[0]];
const WORDS = ['vocab', 'grammar', 'kanji'], TURNS = ['vocab', 'grammar', 'vocab', 'kanji'], LUCK = .25, ENOUGH = .5, DAY = 86400000;
const recall = (s, days) => Math.pow(1 + 19 / 81 * Math.max(0, days) / s, -.5);
// Counted as known by an earlier placement and never answered since. A first answer can't be this strong, so it's easy to tell.
export const assumed = c => c.reps === 1 && c.s >= 20;
const norm = a => { const m = Math.max(...a), p = a.map(x => Math.exp(x - m)), t = p.reduce((x, y) => x + y, 0); return p.map(x => x / t); };
// The chance of knowing something at `stop` when what you know runs out at `at`.
const know = (stop, at, kana) => .03 + .90 / (1 + Math.exp((stop - at + .5) / (at <= kana || stop < kana ? .6 : 5)));

// cardOf gives what's already remembered. guess is the stop someone says they've reached: a hint that a few answers can overrule.
export function begin(stops, cardOf = () => null, now = Date.now(), guess = null) {
  const n = stops.length + 25, kana = stops.filter(s => s.line === 'KANA').length, K = stops.map((_, i) => Float64Array.from({ length: n }, (_, at) => know(i, at, kana))), had = stops.findLastIndex(s => s.items.filter(cardOf).length * 2 >= s.items.length);
  if (guess === null && had >= 0) guess = had + 1; const wide = guess !== null && guess <= kana ? 8 : 25;
  // Without a hint, earlier is likelier: starting too easy costs minutes, starting too hard costs the learner.
  const first = Array.from({ length: n }, (_, at) => guess === null ? -at / 60 : Math.log(.25 / n + .75 * Math.exp(-((at - guess) ** 2) / 2 / wide ** 2) / wide / 2.5)), m = { stops, kana, K, log: Object.fromEntries(WORDS.map(k => [k, first.slice()])), history: false, asked: [], used: new Set() };
  stops.forEach((s, i) => { for (const kind of i < kana ? ['kana'] : WORDS) {
    const all = s.items.filter(id => kindOf(id) === kind); let yes = 0, seen = 0; for (const id of all) { const c = cardOf(id); if (c && !assumed(c)) { seen++; if (c.rating > 1) yes += recall(c.s, (now - c.last) / DAY); } }
    if (seen) { m.history = true; add(m, i, kind, 2 * seen / all.length, yes / seen); } // a whole stop counts as about two answers
  } });
  return m;
}
// yes is how much of it was known, from 0 to 1. One kind says something about the others, but less.
function add(m, stop, kind, weight, yes, luck = 0) { for (const k of WORDS) { const w = weight * (kind === 'kana' || kind === k ? 1 : .6), L = m.log[k], p = m.K[stop]; for (let at = 0; at < L.length; at++) { const r = p[at] + (1 - p[at]) * luck; L[at] += w * (yes * Math.log(r) + (1 - yes) * Math.log(1 - r)); } } }
export const belief = (m, kind = 'vocab') => norm(m.log[kind]);
// result: 'right', 'wrong' or 'unsure'. A right answer may be a lucky one in four.
// Missing a word by ear says less about whether it's known.
export function answer(m, stop, id, result, ear = false) { add(m, stop, kindOf(id), ear ? .5 : 1, +(result === 'right'), LUCK); m.asked.push({ stop, id, result, ear }); m.used.add(id); return m; }
// What to ask next: { stop, kind }, or null when there's nothing left. ok says whether an item makes a fair question.
export function nextToAsk(m, ok = () => true) {
  const near = i => m.asked.filter(a => Math.abs(a.stop - i) < 2).length;
  for (let turn = 0; turn < TURNS.length; turn++) {
    const kind = TURNS[(m.asked.length + turn) % TURNS.length], P = belief(m, kind); let best = null, sum = 0, from = 0, to = 0;
    P.forEach((p, at) => { if (sum < .01) from = at; if (sum < .99) to = at; sum += p; }); // only stops near the doubt can settle it
    for (let i = Math.max(0, from - 12); i < Math.min(m.stops.length, to + 12); i++) {
      const k = i < m.kana ? 'kana' : kind, p = m.K[i]; let after = 0;
      for (const right of [1, 0]) { let a = 0, b = 0, c = 0; for (let at = 0; at < P.length; at++) { const q = p[at] + (1 - p[at]) * LUCK, x = P[at] * (right ? q : 1 - q); a += x; b += x * at; c += x * at * at; } if (a > 0) after += c - b * b / a; }
      after *= 1 + near(i) * .06; if ((!best || after < best.after) && m.stops[i].items.some(id => kindOf(id) === k && !m.used.has(id) && ok(id))) best = { after, stop: i, kind: k };
    }
    if (best) return { stop: best.stop, kind: best.kind };
  }
  return null;
}
// How likely each kind is to be known at each stop.
const shares = m => Object.fromEntries(WORDS.map(k => { const P = belief(m, k); return [k, m.K.map(p => p.reduce((t, x, at) => t + x * P[at], 0))]; }));
// The place to start: the first stop where, over the next few, less than about two thirds is likely to be known.
export function verdict(m) {
  const S = shares(m), here = m.stops.map((s, i) => s.items.reduce((t, id) => t + (S[kindOf(id)] || S.vocab)[i], 0) / s.items.length), P = belief(m), n = m.stops.length; let at = 0;
  const ahead = i => { const a = here.slice(i, i < m.kana ? i + 1 : i + 5); return a.reduce((t, x) => t + x, 0) / a.length; }; while (at < n - 1 && ahead(at) >= ENOUGH) at++;
  // Never skip ahead on luck alone: the answers on the way there have to look far more like someone who knows things than someone who picks at random.
  const proof = i => m.asked.reduce((t, a) => { if (a.stop >= i) return t; const p = (S[kindOf(a.id)] || S.vocab)[a.stop], r = p + (1 - p) * LUCK; return t + (a.result === 'right' ? Math.log(r / LUCK) : Math.log((1 - r) / (1 - LUCK))); }, 0);
  const half = i => { const a = m.asked.filter(x => x.stop < i); return i <= m.kana || a.filter(x => x.result === 'right').length * 2 > a.length; };
  if (!m.history) while (at > 0 && (proof(at) < Math.min(3, at) + at / 60 || !half(at))) at--;
  const mid = P.reduce((t, p, i) => t + p * i, 0), sure = P.reduce((t, p, i) => t + (Math.abs(i - mid) <= (mid <= m.kana ? 1.5 : 6) ? p : 0), 0);
  return { at, sure };
}
// Someone who's still getting nearly everything right gets a few more questions, so a slow start doesn't hold them back.
export const settled = (m, min = 10, max = 25) => { const n = m.asked.length, more = n < max + 8 && m.asked.slice(-6).filter(a => a.result === 'right').length > 4; return (n >= max && !more) || (n >= min && verdict(m).sure >= .8); };
// What can fairly be counted as known if someone starts at `at`. Anything missed, and anything of a kind that looks shaky around there, stays open.
export function likely(m, at, need = .7) {
  const S = shares(m), miss = new Set(m.asked.filter(a => a.result !== 'right').map(a => a.id));
  const shaky = (i, kind) => { let n = 0; for (const a of m.asked) if (Math.abs(a.stop - i) <= 2 && kindOf(a.id) === kind) n += a.result === 'right' ? -1 : 1; return n > 0; };
  return m.stops.slice(0, at).flatMap((s, i) => { const ok = {}; return s.items.filter(id => { const k = kindOf(id); return !miss.has(id) && (ok[k] ??= (S[k] || S.vocab)[i] >= need && !shaky(i, k)); }); });
}
