// The overall test: short rounds of language, reading and listening that get harder or easier, to find the JLPT level someone would probably pass now.
// This also says how every kind of graded test is begun, continued and marked. It runs on phones too, so it only imports exam.js.
import { PASS, TESTS, HEARD, passes, pick, draw, unitsOf, playable, begin, secondsFor, ranOut, timeLeft, mark, grade, live, givenOf, saved, taken, pointsFor, stampFor, rewardFor, standing, standings, limit, sheetOf, seenIn, keep, brief, lookBack, latelyOf, secondsOf, gradedInfo } from './srv-exam.js';
export const ORDER = ['N5', 'N4', 'N3', 'N2', 'N1'], SKILLS = ['language', 'reading', 'listening'], ALL = 'ALL';
// ---- What the answers say ----
// Ability is counted in half levels: 2 is N5, 4 is N4 and so on up to 10 for N1. 0 is a beginner, and 13 is well past N1.
const STEPS = 14, NEAR = .5, sum = a => a.reduce((n, x) => n + x, 0), steps = [...Array(STEPS).keys()];
// The chance of knowing an answer, from how many half levels someone is above the question. Right at a level's own number, someone knows two answers in five and guesses the rest, which just about passes.
export const KNOW = Array.from({ length: 2 * STEPS }, (_, i) => Math.round(1000 / (1 + Math.exp(.4 - .7 * (i - STEPS)))) / 1000);
const right = (at, level, options) => 1 / options + (1 - 1 / options) * KNOW[at - 2 * (level + 1) + STEPS];
const READS = new Set(['short-passage', 'mid-passage', 'long-passage', 'integrated-reading', 'info-search']);
// How many of each level's 180 marks each section is worth, then what each ability would probably score.
const split = ORDER.map(l => { const n = [0, 0, 0]; for (const [t, c] of Object.entries(TESTS[l].full)) n[HEARD.has(t) ? 2 : READS.has(t) ? 1 : 0] += c; return PASS[l].combined ? [120 * n[0] / (n[0] + n[1]), 120 * n[1] / (n[0] + n[1]), 60] : [60, 60, 60]; });
const marks = split.map((w, l) => w.map(x => steps.map(at => x * right(at, l, 4)))), ok = ORDER.map((l, n) => steps.map(a => steps.map(b => steps.map(c => passes(l, [marks[n][0][a], marks[n][1][b], marks[n][2][c]])))));
// Someone's three sections are likely to be near each other: each half level away from what they have in common is half as likely.
const pull = steps.map(mid => { const r = steps.map(at => NEAR ** Math.abs(at - mid)), t = sum(r); return r.map(x => x / t); });
// seen: [{ section, level, options, ok }], with section and level as places in SKILLS and ORDER. Before any answers, every ability is equally likely.
// pass: the chance of passing each level. score: the likely score at each. skills: each section's ability. share: the part of each level's questions each section would get right.
export function estimate(seen) {
  const like = SKILLS.map((_, s) => steps.map(at => seen.reduce((p, q) => (q.section === s ? p * (q.ok ? right(at, q.level, q.options) : 1 - right(at, q.level, q.options)) : p), 1)));
  const pass = ORDER.map(() => 0), score = ORDER.map(() => 0), by = SKILLS.map(() => steps.map(() => 0)); let all = 0;
  for (const mid of steps) {
    const w = like.map(r => r.map((x, at) => x * pull[mid][at]));
    for (const a of steps) for (const b of steps) { const ab = w[0][a] * w[1][b]; for (const c of steps) { const p = ab * w[2][c]; all += p; by[0][a] += p; by[1][b] += p; by[2][c] += p; for (let l = 0; l < 5; l++) { if (ok[l][a][b][c]) pass[l] += p; score[l] += p * (marks[l][0][a] + marks[l][1][b] + marks[l][2][c]); } } }
  }
  return { pass: pass.map(x => x / all), score: score.map(x => x / all), skills: by.map(r => sum(r.map((x, at) => x * at)) / all), share: by.map(r => ORDER.map((_, l) => sum(r.map((x, at) => x * right(at, l, 4))) / all)) };
}
// The highest level with at least an even chance of passing, or -1 for not yet N5, and how likely it is that it's neither lower nor higher.
export const levelOf = e => { let at = -1; e.pass.forEach((p, l) => { if (p >= .5) at = l; }); return { at, sure: Math.min(at < 0 ? 1 : e.pass[at], at > 3 ? 1 : 1 - e.pass[at + 1]) }; };

// ---- The rounds ----
// min and max: how many rounds. It ends early once it's this sure, or as soon as N5 looks out of reach, so a beginner isn't kept at it. At first that takes a low chance of N5, and once the fewest rounds are done, anything under even.
export const PLAN = { short: { min: 2, max: 5, sure: .85 }, full: { min: 3, max: 8, sure: .92 } }, KIND = .3, LATER = .5;
const WORDS = [[['kanji-reading', 'orthography'], 1], [['context', 'paraphrase', 'usage', 'word-formation'], 1], [['grammar'], 1], [['grammar', 'composition', 'text-grammar'], 1]], READ = [[['short-passage'], 2], [['info-search', 'mid-passage', 'integrated-reading'], 2], [['mid-passage', 'long-passage'], 3]], LISTEN = [[['task', 'point'], 1], [['gist', 'utterance', 'integrated-listening', 'task', 'point'], 1], [['quick-response'], 1]];
// The next round's questions. levels: each section's level, as places in ORDER. If a kind runs out, another from the same section takes its place.
export function round(levels, n, used, pools, how) {
  const taken = new Set(used.map(x => x.id)), near = everything(pools).filter(q => taken.has(q.id)), out = [], parts = [WORDS, [READ[n % 3]], LISTEN], any = [WORDS.flatMap(x => x[0]), [...READS], [...HEARD]];
  parts.forEach((slots, s) => {
    const units = unitsOf(pools[ORDER[levels[s]]]), of = types => types.flatMap(t => units.get(t) || []).filter(u => !u.qs.some(q => taken.has(q.id))), add = (types, need) => { const got = pick(of(types), need, { ...how, near }); for (const x of got) { taken.add(x.id); out.push(x); } return got.length; };
    for (const [types, need] of slots) { const got = add([...new Set(types)], need); if (got < need) add([...new Set(any[s])], need - got); }
  });
  return out;
}
const places = pools => { const m = new Map(); ORDER.forEach((l, n) => (pools[l] || []).forEach(q => m.set(q.id, n))); return m; };
const seconds = (items, pools) => { const at = places(pools); return sum(ORDER.map((l, n) => secondsFor(l, items.filter(x => at.get(x.id) === n), pools[l]))); };
const everything = pools => ORDER.flatMap(l => pools[l] || []);
// A sitting of this test also has rounds: [{ levels, count }], and from: where the round being taken starts. from picks the first round's level: 0, 2 or 4.
export function beginAll(body, { pools, how, ...o }) { const at = [2, 4].includes(body.start) ? body.start : 0, levels = [at, at, at], items = round(levels, 0, [], pools, how), s = begin(body, { ...o, level: ALL, items, seconds: seconds(items, pools) }); return { ...s, from: 0, rounds: [{ levels, count: items.length }] }; }
// The answers that count. A blank counts as not known, except after the last answer of a round that wasn't finished: those weren't reached.
function counted(s, pools, done) { const all = live(s.items, everything(pools)); if (done) return all; let end = all.length; while (end > 0 && s.items.indexOf(all[end - 1][0]) >= s.from && s.answers[all[end - 1][0].id] === undefined) end--; return all.slice(0, end); }
const said = (s, all, pools) => { const at = places(pools), given = givenOf(s, all); return all.map(([x, q]) => ({ section: SKILLS.indexOf(q.section), level: at.get(x.id), options: q.options.length, ok: given[x.id] === q.answer })); };
// After a round: another one, or the end and why. end: sure, rounds (as many as there are), or kind (N5 is still ahead).
export function nextRound(s, pools, how) {
  const e = estimate(said(s, counted(s, pools, true), pools)), { min, max, sure } = PLAN[s.length], n = s.rounds.length; if (e.pass[0] < (n < min ? KIND : LATER)) return { end: 'kind' }; if (n >= max) return { end: 'rounds' }; if (n >= min && levelOf(e).sure >= sure) return { end: 'sure' };
  // each section moves by itself, and never climbs more than two levels at once
  const was = s.rounds[n - 1].levels, levels = e.skills.map((x, i) => Math.max(0, Math.min(4, was[i] + 2, Math.round(x / 2) - 1))), items = round(levels, n, s.items, pools, how); if (!items.length) return { end: 'rounds' };
  return { sitting: { ...s, from: s.items.length, at: 0, items: [...s.items, ...items], limit: s.limit + Math.round(seconds(items, pools) * s.extra), rounds: [...s.rounds, { levels, count: items.length }] } };
}
const LEAST = 9, tidy = x => Math.round(x * 100);
// end: why it stopped. Besides nextRound's, time (it ran out) or left (they chose to stop).
export function markAll(s, pools, { lately = { points: 0, bonus: 0 }, now, end = 'left' } = {}) {
  const all = counted(s, pools, !['left', 'time'].includes(end)), r = grade('N5', all.map(([, q]) => q), givenOf(s, all)), how = taken(s, all, now), e = all.length >= LEAST ? estimate(said(s, all, pools)) : null, { at, sure } = e ? levelOf(e) : { at: -1, sure: 0 };
  const stamp = e && end !== 'left' ? stampFor({ ...how, count: all.length }) : null, won = rewardFor(stamp, pointsFor(how.answered, lately.points), lately), need = l => PASS[ORDER[l]].total;
  return { ...saved(r, all), estimate: null, points: won.points, graded: { ...how, out: end === 'time', grade: null, low: null, high: null, sure: sure >= .8, stamp, bonus: won.bonus },
    overall: { level: at < 0 ? null : ORDER[at], known: !!e, end, rounds: s.rounds.length, pass: e ? e.pass.map(tidy) : [], score: e ? e.score.map(x => Math.round(x)) : [], skills: e ? e.share.map(x => { let l = -1; x.forEach((v, n) => { if (v >= need(n) / 180) l = n; }); return l < 0 ? null : ORDER[l]; }) : [] } };
}
// What a whole test can come to, for the page that offers it. Every level needs questions in all three sections.
export function overallInfo(pools) {
  if (!ORDER.every(l => pools[l] && SKILLS.every(s => pools[l].filter(q => q.section === s).length >= 9))) return {};
  const time = (l, n) => limit(l, [WORDS, [READ[n % 3]], LISTEN].flat().reduce((a, [[t], c]) => ({ ...a, [t]: (a[t] || 0) + c }), {})), to = (l, n) => sum([...Array(n).keys()].map(i => time(l, i)));
  return Object.fromEntries(Object.entries(PLAN).map(([k, p]) => [k, { count: sum([...Array(p.max).keys()].map(n => 7 + READ[n % 3][1])), least: 9 * p.min, quick: to('N5', p.min), seconds: to('N1', p.max), rounds: p.max }]));
}

// ---- One way in for the server and the phone ----
// how: { seen, hear, rnd } for the draw. ctx: { id, now, was }.
export const TEST = {
  has: level => level === ALL || Object.hasOwn(TESTS, String(level)), pool: (level, pools) => (level === ALL ? everything(pools) : pools[level]),
  start: (body, pools, how, ctx) => { if (body.level === ALL) return beginAll(body, { pools, how, ...ctx }); const items = draw(body.level, body.length, pools[body.level], how); return begin(body, { ...ctx, level: body.level, items, seconds: secondsFor(body.level, items, pools[body.level]) }); },
  // ctx: { lately, now, end }
  mark: (s, pools, ctx) => (s.level === ALL ? markAll(s, pools, { ...ctx, end: ctx.end || (ranOut(s, ctx.now) ? 'time' : 'left') }) : mark(s, pools[s.level], ctx)),
  // rows: [{ id, level, ts, result }] for the graded tests, oldest first
  standings: (rows, sittings) => { const all = rows.map(({ id, level, ts, result: r }) => ({ id, level, ts, grade: r.graded.grade, score: r.estimate?.score ?? null, stamp: r.graded.stamp, ...(r.overall && { reached: r.overall.level, known: r.overall.known, rank: r.overall.known ? ORDER.indexOf(r.overall.level) * 1000 + sum(r.overall.score) : -9999 }) })); return { ...standings(ORDER, all, sittings), [ALL]: standing(all.filter(r => r.level === ALL), sittings.find(s => s.level === ALL), (a, b) => a.rank > b.rank) }; },
};

// ---- What each request does ----
// The server and the phone both call this, and only differ in how they keep things. Nothing here touches a database: it says what to keep.
// env: { pools, info, now, id, was: the unfinished test, rows(): every saved result, oldest first, hear }. Comes back with reply, and maybe sitting (keep it), or row (save it and forget the sitting). reply can need the row's new id. error: [status, words].
const GONE = [410, 'That test isn\'t open any more. It may have been finished or replaced on another device.'];
export function graded(action, body, env) {
  const { pools, now, was } = env, level = String(body.level); if (!TEST.has(level) || !(level === ALL ? env.info[ALL]?.short : pools[level])) return { error: [404, 'No questions for that level yet.'] };
  const qs = TEST.pool(level, pools), sheet = s => sheetOf(s, qs, now), hear = env.hear && qs.some(q => HEARD.has(q.type) && env.hear(q)) ? env.hear : null /* with no voice at all, everything is read */, how = s => ({ hear, seen: seenIn(env.rows().filter(r => level === ALL || r.level === level || r.level === ALL), s) });
  if (action === 'list') return { reply: { level, going: was ? sheet(was) : null, past: env.rows().filter(r => r.level === level && r.result.graded).map(brief) } };
  if (action === 'start') { if (!Object.hasOwn(env.info[level] || {}, String(body.length))) return { error: [400, 'There aren\'t enough questions for that yet.'] };
    if (hear && !(level === ALL ? overallInfo : p => gradedInfo(level, p[level]))(Object.fromEntries(Object.entries(pools).map(([l, p]) => [l, playable(p, hear)])))[body.length]) return { error: [400, 'Too few of the listening questions have a voice here. Choose "Read them instead" to take this test.'] };
    const sitting = TEST.start({ ...body, level }, pools, how(was), { id: env.id, now, was }); return { sitting, reply: sheet(sitting) }; }
  const done = action !== 'save' && body.id && env.rows().find(r => r.level === level && r.result.graded?.id === body.id); if (done) return { reply: lookBack(done, qs) }; // sent twice, because the first reply never arrived
  if (!was || was.id !== body.id) return { error: GONE }; if (action === 'next' && (!was.rounds || was.rounds.length !== body.round)) return { reply: sheet(was) }; const s = keep(was, body, now);
  if (action === 'save') return { sitting: s, reply: { ok: true, clock: timeLeft(s, now), timer: s.timer } };
  let end; if (action === 'next' && !ranOut(s, now)) { const n = nextRound(s, pools, how(null)); if (n.sitting) return { sitting: n.sitting, reply: sheet(n.sitting) }; end = n.end; }
  if (!end && !Object.keys(s.answers).length) return { error: [400, 'Answer at least one question first.'] };
  const row = { level, ts: now, seconds: secondsOf(s, now), result: TEST.mark(s, pools, { now, end, lately: latelyOf(env.rows(), now) }) }; return { row, reply: id => lookBack({ ...row, id }, qs) };
}
export const gradedInfoOf = pools => ({ ...Object.fromEntries(ORDER.map(l => [l, gradedInfo(l, pools[l])])), [ALL]: overallInfo(pools) });
