// Pass marks follow the published JLPT rules: an overall mark out of 180 plus a minimum in each scored section.
const RULES = {
  N5: { total: 80, combined: true }, N4: { total: 90, combined: true },
  N3: { total: 95 }, N2: { total: 90 }, N1: { total: 100 },
};
export const PASS = RULES;
// Whether marks for language, reading and listening would pass a level: the total, and the minimum in each scored part.
export const passes = (level, [l, r, a]) => l + r + a >= RULES[level].total && (RULES[level].combined ? l + r >= 38 : l >= 19 && r >= 19) && a >= 19;
export const strip = q => { const { answer, explain, ...rest } = q; return rest; };
export function grade(level, questions, answers) {
  const sections = {}, detail = [];
  for (const q of questions) {
    const given = Number.isInteger(answers[q.id]) ? answers[q.id] : null, ok = given === q.answer;
    const s = (sections[q.section] ??= { right: 0, count: 0 }); s.count++; if (ok) s.right++;
    detail.push({ id: q.id, given, answer: q.answer, ok, explain: q.explain });
  }
  // Real scores are scaled statistically; a straight percentage is only a rough stand-in.
  const share = id => (sections[id] ? sections[id].right / sections[id].count : null);
  let estimate = null;
  const l = share('language'), r = share('reading'), a = share('listening'), rule = RULES[level];
  if (l !== null && r !== null && a !== null && questions.length >= 20) {
    const parts = rule.combined
      ? [{ name: 'Language and reading', score: Math.round(120 * (sections.language.right + sections.reading.right) / (sections.language.count + sections.reading.count)), max: 120, min: 38 }, { name: 'Listening', score: Math.round(60 * a), max: 60, min: 19 }]
      : [{ name: 'Language', score: Math.round(60 * l), max: 60, min: 19 }, { name: 'Reading', score: Math.round(60 * r), max: 60, min: 19 }, { name: 'Listening', score: Math.round(60 * a), max: 60, min: 19 }];
    const score = parts.reduce((x, p) => x + p.score, 0);
    estimate = { parts, score, need: rule.total, pass: score >= rule.total && parts.every(p => p.score >= p.min) };
  }
  return { sections, right: detail.filter(d => d.ok).length, count: detail.length, detail, estimate };
}
// ---- What's in a level's questions ----
// The first two files of a level are its practice papers. Any after that (n5-3.json and on) only feed the graded tests.
export const practice = qs => (qs || []).filter(q => q.paper);
export const paperInfo = qs => practice(qs).reduce((a, q) => { const p = (a[q.paper] ??= {}); p[q.section] = (p[q.section] || 0) + 1; return a; }, {});

// ---- Graded tests ----
// How many questions of each type, in the order they're asked. full follows the real test. short leaves out the longest texts.
// time: the real test's minutes for its written part and for listening. A timed test gets its share of them.
export const TESTS = {
  N5: { time: [60, 30], full: { 'kanji-reading': 7, orthography: 5, context: 6, paraphrase: 3, grammar: 9, composition: 4, 'text-grammar': 4, 'short-passage': 3, 'mid-passage': 2, 'info-search': 1, task: 7, point: 6, utterance: 5, 'quick-response': 6 },
    short: { 'kanji-reading': 3, orthography: 2, context: 3, paraphrase: 1, grammar: 4, composition: 2, 'short-passage': 3, 'info-search': 2, task: 3, point: 2, utterance: 2, 'quick-response': 3 } },
  N4: { time: [80, 35], full: { 'kanji-reading': 6, orthography: 4, context: 7, paraphrase: 4, usage: 4, grammar: 10, composition: 3, 'text-grammar': 4, 'short-passage': 3, 'mid-passage': 3, 'info-search': 2, task: 6, point: 5, utterance: 4, 'quick-response': 6 },
    short: { 'kanji-reading': 2, orthography: 2, context: 2, paraphrase: 1, usage: 1, grammar: 4, composition: 2, 'short-passage': 3, 'mid-passage': 3, task: 3, point: 2, utterance: 2, 'quick-response': 3 } },
  N3: { time: [100, 40], full: { 'kanji-reading': 6, orthography: 5, context: 8, paraphrase: 4, usage: 4, grammar: 10, composition: 4, 'text-grammar': 4, 'short-passage': 3, 'mid-passage': 6, 'long-passage': 3, 'info-search': 2, task: 5, point: 5, gist: 3, utterance: 3, 'quick-response': 6 },
    short: { 'kanji-reading': 2, orthography: 2, context: 3, paraphrase: 1, usage: 1, grammar: 4, composition: 1, 'short-passage': 2, 'mid-passage': 3, 'info-search': 2, task: 2, point: 2, gist: 1, utterance: 2, 'quick-response': 3 } },
  N2: { time: [105, 50], full: { 'kanji-reading': 5, orthography: 5, 'word-formation': 3, context: 6, paraphrase: 4, usage: 4, grammar: 11, composition: 4, 'text-grammar': 4, 'short-passage': 4, 'mid-passage': 6, 'integrated-reading': 2, 'long-passage': 3, 'info-search': 2, task: 4, point: 5, gist: 4, 'quick-response': 10, 'integrated-listening': 4 },
    short: { 'kanji-reading': 2, orthography: 1, 'word-formation': 1, context: 2, paraphrase: 1, usage: 1, grammar: 4, composition: 2, 'short-passage': 2, 'mid-passage': 3, 'info-search': 2, task: 2, point: 2, gist: 2, 'quick-response': 3, 'integrated-listening': 2 } },
  N1: { time: [110, 55], full: { 'kanji-reading': 6, context: 6, paraphrase: 6, usage: 5, grammar: 9, composition: 4, 'text-grammar': 4, 'short-passage': 4, 'mid-passage': 6, 'long-passage': 6, 'integrated-reading': 2, 'info-search': 2, task: 5, point: 5, gist: 5, 'quick-response': 11, 'integrated-listening': 4 },
    short: { 'kanji-reading': 2, context: 3, paraphrase: 2, usage: 1, grammar: 4, composition: 2, 'short-passage': 2, 'mid-passage': 3, 'info-search': 2, task: 2, point: 2, gist: 2, 'quick-response': 3, 'integrated-listening': 2 } },
};
export const HEARD = new Set(['task', 'point', 'gist', 'utterance', 'quick-response', 'integrated-listening']), COUNT = ['いち', 'に', 'さん', 'よん'];
const split = counts => Object.entries(counts).reduce((a, [t, n]) => { a[HEARD.has(t) ? 1 : 0] += n; return a; }, [0, 0]), sum = (a, f) => a.reduce((n, x) => n + f(x), 0), squash = s => s.replace(/\s/g, '');
export const limit = (level, counts) => { const [w, l] = split(counts), [fw, fl] = split(TESTS[level].full), [tw, tl] = TESTS[level].time; return Math.round(60 * (tw * w / fw + tl * l / fl)); };
// Everything a listening question says aloud, and who says it. Lines over 400 characters can't be said.
export const spoken = q => [...(q.script || []).map(l => [l.text, l.voice]), ...(q.spokenOptions ? q.options.map((o, i) => [`${COUNT[i]}。${o}`, '']) : [])];

// Questions about the same text or conversation make one unit, which is used whole or not at all.
export function unitsOf(qs) {
  const types = new Map();
  for (const q of qs) {
    const share = q.passage || (q.script?.length > 1 && JSON.stringify(q.script.slice(0, -1))) || q.id; if (!types.has(q.type)) types.set(q.type, new Map());
    const of = types.get(q.type); if (!of.has(share)) of.set(share, { share, qs: [] }); of.get(share).qs.push(q);
  }
  for (const [t, of] of types) types.set(t, [...of.values()].map(u => ({ qs: u.qs, size: (u.qs[0].passage || '').length + sum(u.qs, q => q.stem.length + q.options.join('').length + sum(q.script || [], l => l.text.length)) })));
  return types;
}
const mix = (list, rnd) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// For each place in the list, the totals that can be made from there to the end, up to need.
function totals(list, need) { const out = Array(list.length + 1); out[list.length] = new Set([0]); for (let i = list.length; i--;) out[i] = new Set([...out[i + 1], ...[...out[i + 1]].map(n => n + list[i].qs.length).filter(n => n <= need)]); return out; }
// The first units in the list that still add up to exactly what's needed.
function take(list, need, can) { const out = []; list.forEach((u, i) => { const n = u.qs.length; if (need && n <= need && can[i + 1].has(need - n)) { out.push(u); need -= n; } }); return out; }
// What a question is mostly made of: pairs of letters from its text, or from what's said without "choose the best reply", and the word it asks about.
const makeup = new WeakMap(), plain = s => s.replace(/<[^>]+>/g, '').replace(/[^\p{sc=Han}\p{sc=Hira}\p{sc=Kana}ー]/gu, '');
function made(q) {
  if (!makeup.has(q)) {
    const said = (q.script || []).map(l => l.text).filter(t => !/返事|へんじ|えらんで|選んで/.test(t)).join(''), t = plain(q.passage || said || q.stem), mark = /<u>(.*?)<\/u>/.exec(q.stem)?.[1];
    makeup.set(q, { pairs: new Set([...Array(Math.max(0, t.length - 1)).keys()].map(i => t.slice(i, i + 2))), word: ['kanji-reading', 'paraphrase', 'usage'].includes(q.type) ? mark : ['orthography', 'context'].includes(q.type) ? q.options[q.answer] : null });
  }
  return makeup.get(q);
}
// Two questions are too alike for one test when they ask about the same word, or share at least 6 in 10 of their letter pairs: 5 * 2 * shared >= 3 * (pairs in one + pairs in the other).
export function alike(a, b) {
  const x = made(a), y = made(b), all = x.pairs.size + y.pairs.size; if (x.word && x.word === y.word) return true; if (!x.pairs.size || !y.pairs.size || 10 * Math.min(x.pairs.size, y.pairs.size) < 3 * all) return false;
  let same = 0; for (const p of x.pairs) if (y.pairs.has(p)) same++; return 10 * same >= 3 * all;
}
// Units are used in order of rank: never seen, then the longest ago. Only as many ranks are opened as it takes to fill the need.
// near: questions already in this test. A unit too like one of them is the last resort, after every other.
export function choose(units, need, rank, rnd, near = []) {
  const twin = new Map(units.map(u => [u, near.some(q => alike(q, u.qs[0]))])), last = rank; rank = u => twin.get(u) * 1e15 + last(u);
  const all = totals(units, need)[0]; if (!all.has(need)) need = Math.max(...all); if (!need) return [];
  const usual = need * sum(units, u => u.size) / sum(units, u => u.qs.length); let best = null;
  // Of six tries, the one with the fewest questions too like another in the test, then the fewest seen before, then the one closest to the usual amount to read or hear. So no test is much heavier than another.
  for (let t = 0; t < 6; t++) {
    const list = mix(units, rnd).sort((a, b) => rank(a) - rank(b));
    for (let end = 1; end <= list.length; end++) {
      if (end < list.length && rank(list[end]) === rank(list[end - 1])) continue; const open = list.slice(0, end), can = totals(open, need); if (!can[0].has(need)) continue;
      const got = take(open, need, can), seen = sum(got, u => (last(u) ? u.qs.length : 0)), off = Math.abs(sum(got, u => u.size) - usual), twins = sum(got, (u, i) => twin.get(u) + got.slice(0, i).filter(x => alike(x.qs[0], u.qs[0])).length), now = [twins, seen, off], n = best ? now.findIndex((x, i) => x !== best.now[i]) : 0; if (!best || (n >= 0 && now[n] < best.now[n])) best = { got, now }; break;
    }
  }
  return best.got;
}
// An explanation that says "the last one" counts on the order the options were written in.
const ORDINAL = /\bthe (?:first|second|third|fourth|last)\b(?! (?:paragraph|speaker|kanji|day|train|half)\b)|\b(?:option|answer|number) \d/i;
// The sentence a ★ question makes, as the order of its pieces.
function solved(q) { const [a, b] = q.stem.split('＿＿ ＿＿ ★ ＿＿'), say = squash(q.explain); for (let n = 0; n < 256; n++) { const p = [n >> 6, n >> 4 & 3, n >> 2 & 3, n & 3]; if (new Set(p).size === 4 && say.includes(squash(a + p.map(i => q.options[i]).join('') + (b || '')))) return p; } return null; }
// Where each option goes: shown[i] is the question's option order[i]. Recorded options say their own number, so those stay put.
function orderOf(q, rnd) {
  const own = q.options.map((_, i) => i); if (q.spokenOptions || ORDINAL.test(q.explain)) return own;
  const order = mix(own, rnd); if (q.type === 'composition' && String(solved(q)) === String(order)) order.push(order.shift()); return order; // never the finished sentence, in order
}
// seen: when each question last came up. hear: whether a question can be played, or null when everything is read instead. Ones that can't be played are left out.
export function draw(level, length, qs, how = {}) { const units = unitsOf(qs), near = []; return Object.entries(TESTS[level][length]).flatMap(([type, need]) => pick(units.get(type) || [], need, { ...how, near })); }
export const playable = (qs, hear) => (hear ? qs.filter(q => !HEARD.has(q.type) || hear(q)) : qs);
export function pick(units, need, { seen = new Map(), hear = null, rnd = Math.random, near = [] } = {}) {
  const got = choose(units.filter(u => playable(u.qs, hear).length === u.qs.length), need, u => Math.max(...u.qs.map(q => seen.get(q.id) || 0)), rnd, near); near.push(...got.map(u => u.qs[0]));
  return got.flatMap(u => u.qs.map(q => ({ id: q.id, order: orderOf(q, rnd), ...(HEARD.has(q.type) && !hear && { written: true }) })));
}
// Which lengths a level has enough questions for: at least nine in ten of each section.
export function gradedInfo(level, qs) {
  const units = unitsOf(qs || []), out = {};
  for (const length of ['short', 'full']) {
    const want = {}, have = {}, counts = {}; for (const [type, need] of Object.entries(TESTS[level][length])) { const list = units.get(type) || [], s = HEARD.has(type) ? 'l' : /passage|reading$|search/.test(type) && type !== 'kanji-reading' ? 'r' : 'w', n = Math.max(...totals(list, need)[0]); counts[type] = n; want[s] = (want[s] || 0) + need; have[s] = (have[s] || 0) + n; }
    if (Object.keys(want).every(s => have[s] * 10 >= want[s] * 9)) out[length] = { count: sum(Object.values(counts), n => n), seconds: limit(level, counts), listen: limit(level, Object.fromEntries(Object.entries(counts).filter(([t]) => HEARD.has(t)))) };
  }
  return out;
}

// A sitting: { id, level, length, timer, extra, limit, sound, started, items, answers, read, at, spent, left }. Answers are places on the screen, not in the file.
// timer: on, off, or over for one that began timed and went on without the clock. A timed test's clock runs from when it was drawn, by the server's own time, and never stops. extra: 1, or 1.5 or 2 times as long for anyone who needs it.
const whole = (v, max) => (Number.isFinite(v) ? Math.max(0, Math.min(max, Math.floor(v))) : 0), GRACE = 20000; // for answers on their way when time runs out
export const begin = (body, { id, level, now, items, was, seconds = 0 }) => { const timer = body.timer === 'on' ? 'on' : 'off', extra = timer === 'on' && [1.5, 2].includes(body.extra) ? body.extra : 1; return { id, level, length: body.length, timer, extra, limit: Math.round(seconds * extra), sound: body.sound === 'read' ? 'read' : 'hear', started: now, items, answers: {}, read: [], at: 0, spent: 0, left: was ? [...new Set([...was.left, ...Object.keys(was.answers)])] : [] }; };
export const secondsFor = (level, items, qs) => { const of = new Map(qs.map(q => [q.id, q])), counts = {}; for (const x of items) { const t = of.get(x.id).type; counts[t] = (counts[t] || 0) + 1; } return limit(level, counts); };
// Seconds left on a timed test's clock, or null when there isn't one.
export const timeLeft = (s, now) => (s.timer === 'on' ? Math.max(0, Math.ceil(s.limit - (now - s.started) / 1000)) : null);
export const ranOut = (s, now) => timeLeft(s, now + 3000) === 0; // the page hands it in just as its own clock ends
// Each answer is saved by itself, so a second device or a late message never wipes out the others. New answers after time has run out are kept too, but then it's no longer a timed test.
export function keep(s, body, now = s.started) {
  const answers = { ...s.answers }, from = s.from || 0, ids = new Map(s.items.slice(from).map(x => [x.id, x])), sent = body.answers && typeof body.answers === 'object' ? body.answers : {}; let fresh = false;
  for (const [id, n] of Object.entries(sent)) if (ids.has(id) && Number.isInteger(n) && n >= 0 && n < ids.get(id).order.length) { fresh ||= answers[id] !== n; answers[id] = n; }
  const late = s.timer === 'on' && fresh && now > s.started + s.limit * 1000 + GRACE;
  return { ...s, answers, read: [...new Set([...s.read, ...(Array.isArray(body.read) ? body.read : []).filter(id => ids.has(id))])], at: Number.isInteger(body.at) ? whole(body.at, ids.size - 1) : s.at, spent: Math.max(s.spent, whole(body.spent, 1e6)), timer: s.timer === 'on' && (late || body.timer === 'over') ? 'over' : s.timer };
}
// Only questions that are still in the course, and still have the same number of options.
export const live = (items, qs) => { const by = new Map(qs.map(q => [q.id, q])); return items.map(x => [x, by.get(x.id)]).filter(([x, q]) => q && q.options.length === x.order.length); };
export function sheetOf(s, qs, now = s.started) {
  const { items, left, from, rounds, ...rest } = s;
  return { ...rest, clock: timeLeft(s, now), ...(rounds && { round: rounds.length }), questions: live(items.slice(from || 0), qs).map(([x, q]) => { const { paper, ...open } = strip(q); return { ...open, options: x.order.map(i => q.options[i]), ...(x.written && { written: true }) }; }) };
}
// A to C would pass, and D and E wouldn't yet. A is at least halfway from the pass mark to full marks, B a fifth of the way. D is within 20 points, or only held back by one section.
export const letter = ({ score, need, pass }) => (pass ? (2 * (score - need) >= 180 - need ? 'A' : 5 * (score - need) >= 180 - need ? 'B' : 'C') : score >= need - 20 ? 'D' : 'E');
// How far the score could easily have moved with other questions of the same kind: about 8 times in 10 it stays in this range.
export function range({ parts, score, need, pass }, counts) {
  const vars = parts.map((p, i) => { const r = (counts[i].right + 1) / (counts[i].count + 2); return p.max * p.max * r * (1 - r) / counts[i].count; }), give = v => Math.round(1.28 * Math.sqrt(v)), all = give(sum(vars, v => v)), low = Math.max(0, score - all), high = Math.min(180, score + all);
  const sure = pass ? low >= need && parts.every((p, i) => p.score - give(vars[i]) >= p.min) : high < need || parts.some((p, i) => p.score + give(vars[i]) < p.min); return { low, high, sure };
}
// Points: one for every two answers, up to 20 in any 20 hours. lately: what graded tests already earned in that time.
export const pointsFor = (answered, lately) => Math.max(0, Math.min(Math.floor(answered / 2), 20 - lately));
// Finishing against the clock, with at least half of it answered, earns a stamp: one for finishing, a better one for a pass, and the best for an A. The first in any 20 hours earns extra points as well.
export const stampFor = ({ timer, answered, count, pass, grade }) => (timer !== 'on' || answered * 2 < count ? null : grade === 'A' ? 'top' : pass ? 'pass' : 'finish');
export const BONUS = { finish: 10, pass: 15, top: 20 }, rewardFor = (stamp, points, lately) => { const bonus = stamp && !lately.bonus ? BONUS[stamp] : 0; return { points: points + bonus, bonus }; };
// What graded tests have earned in the last 20 hours. rows: [{ ts, result }]
export const latelyOf = (rows, now) => rows.filter(r => r.result.graded && r.ts > now - 20 * 3600e3).reduce((a, { result: r }) => ({ points: a.points + r.points - r.graded.bonus, bonus: a.bonus + r.graded.bonus }), { points: 0, bonus: 0 });
// What's saved about how a test was taken. out: time ran out before the end.
export const taken = (s, all, now = s.started) => { const heard = all.filter(([, q]) => q.section === 'listening').map(([x]) => x), answered = all.filter(([x]) => s.answers[x.id] !== undefined).length; return { id: s.id, length: s.length, timer: s.timer, extra: s.extra, out: answered < all.length && ranOut(s, now), sound: s.sound, read: heard.filter(x => x.written || s.read.includes(x.id)).length, heard: heard.length, answered, started: s.started, left: s.left }; };
export const givenOf = (s, all) => Object.fromEntries(all.filter(([x]) => s.answers[x.id] !== undefined).map(([x]) => [x.id, x.order[s.answers[x.id]]]));
export const secondsOf = (s, now) => (s.timer === 'on' ? Math.min(s.limit, Math.floor((now - s.started) / 1000)) : s.spent);
export const saved = (r, all) => { const orders = new Map(all.map(([x]) => [x.id, x.order])); return { ...r, detail: r.detail.map(({ explain, ...d }) => ({ ...d, order: orders.get(d.id) })) }; };
export function mark(s, qs, { lately = { points: 0, bonus: 0 }, now } = {}) {
  const all = live(s.items, qs), r = grade(s.level, all.map(([, q]) => q), givenOf(s, all)), e = r.estimate, c = r.sections, how = taken(s, all, now);
  const counts = e && (e.parts.length === 2 ? [{ right: c.language.right + c.reading.right, count: c.language.count + c.reading.count }, c.listening] : [c.language, c.reading, c.listening]), letters = e && letter(e), stamp = stampFor({ ...how, count: all.length, pass: e?.pass, grade: letters }), won = rewardFor(stamp, pointsFor(how.answered, lately.points), lately);
  return { ...saved(r, all), points: won.points, graded: { ...how, grade: letters, ...(e ? range(e, counts) : { low: null, high: null, sure: false }), stamp, bonus: won.bonus } };
}
// One line of history, from a saved result.
export const brief = ({ id, ts, seconds, result: r }) => ({ id, ts, seconds, right: r.right, count: r.count, score: r.estimate?.score ?? null, need: r.estimate?.need ?? null, pass: r.estimate?.pass ?? null, grade: r.graded.grade, low: r.graded.low, high: r.graded.high, length: r.graded.length, timer: r.graded.timer, extra: r.graded.extra, out: r.graded.out, answered: r.graded.answered, read: r.graded.read, stamp: r.graded.stamp, ...(r.overall && { overall: r.overall }) });
// A saved result with its questions as they were asked. The reasons come from the course as it is today.
export function lookBack(row, qs) {
  const by = new Map(qs.map(q => [q.id, q])), { detail, ...r } = row.result; const { left, ...graded } = r.graded;
  return { id: row.id, level: row.level, ts: row.ts, seconds: row.seconds, ...r, graded, questions: detail.map(d => { const q = by.get(d.id), at = i => (i === null ? null : d.order.indexOf(i)); if (!q || q.options.length !== d.order.length) return { id: d.id, ok: d.ok, gone: true }; const { paper, ...rest } = q; return { ...rest, options: d.order.map(i => q.options[i]), answer: at(d.answer), given: at(d.given), ok: d.ok }; }) };
}
// When each question last came up, in any earlier test or practice at this level.
export function seenIn(results, was) {
  const seen = new Map(), put = (id, ts) => seen.set(id, Math.max(ts, seen.get(id) || 0));
  for (const { ts, result: r } of results) { for (const d of r.detail) put(d.id, ts); for (const id of r.graded?.left || []) put(id, r.graded.started); }
  if (was) for (const id of [...was.left, ...Object.keys(was.answers)]) put(id, was.started); return seen;
}
// For the Tests page: each test's best, latest, unfinished one and stamps. rows are in the order they were taken, and better(a, b) says whether a beats b.
const STAMPS = ['finish', 'pass', 'top'];
export function standing(rows, s, better = (a, b) => a.score > b.score) {
  const by = x => x && { id: x.id, ts: x.ts, grade: x.grade, score: x.score, ...(x.reached !== undefined && { reached: x.reached }) }, top = STAMPS.indexOf(rows.reduce((a, r) => (STAMPS.indexOf(r.stamp) > STAMPS.indexOf(a) ? r.stamp : a), null));
  return { times: rows.length, best: by(rows.reduce((a, b) => (!a || better(b, a) ? b : a), null)), last: by(rows[rows.length - 1]) || null, stamps: STAMPS.slice(0, top + 1), going: s ? { answered: Object.keys(s.answers).length, count: s.items.length, length: s.length, ...(s.rounds && { round: s.rounds.length }) } : null };
}
export const standings = (levels, rows, sittings) => Object.fromEntries(levels.map(l => [l, standing(rows.filter(r => r.level === l), sittings.find(x => x.level === l))]));
