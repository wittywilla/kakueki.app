// Progress on its way from one Kakueki to another: reading the file, and combining two lots of it without losing or doubling anything.
// A server uses this, and so does the app that carries everything, so both always agree. server/JOINING.md describes it exactly.
import { LEVELS } from './srv-content.js';
import { review } from './srv-fsrs.js';
import { ALL } from './srv-overall.js';
import { SHOP, WORN, EARN, MILESTONES, GOAL, GOAL_POINTS } from './shop.js';
import { TIERS, LINE_TIMES, RUN_POINTS, RUNS_A_DAY } from './express-rules.js';
import { rowOf, MOST_WATCHED } from './watched-rules.js';
export const FORMAT = 1;
const str = (v, max = 200) => typeof v === 'string' && v.length > 0 && v.length <= max, num = Number.isFinite, int = (v, lo = 0, hi = 1e9) => Number.isInteger(v) && v >= lo && v <= hi, thing = v => !!v && typeof v === 'object' && !Array.isArray(v), time = v => num(v) && v >= 0 && v < 8.64e15, skill = v => v === 'recognise' || v === 'produce', orNull = (v, ok) => v === null || ok(v);
const part = p => thing(p) && str(p.name) && num(p.score) && num(p.max) && num(p.min), estimate = e => thing(e) && num(e.score) && num(e.need) && typeof e.pass === 'boolean' && Array.isArray(e.parts) && e.parts.every(part);
// A graded test's result has more to it. The overall test's level is ALL.
const LETTERS = ['A', 'B', 'C', 'D', 'E', null], graded = g => thing(g) && str(g.id, 64) && ['full', 'short'].includes(g.length) && ['on', 'off', 'over'].includes(g.timer) && [1, 1.5, 2].includes(g.extra) && typeof g.out === 'boolean' && [null, 'finish', 'pass', 'top'].includes(g.stamp) && int(g.bonus, 0, 20) && LETTERS.includes(g.grade) && num(g.started) && ['read', 'heard', 'answered'].every(k => int(g[k])) && ['low', 'high'].every(k => orNull(g[k], int)) && Array.isArray(g.left) && g.left.every(x => str(x));
const order = o => Array.isArray(o) && o.length > 1 && o.length < 9 && o.every(n => int(n, 0, o.length - 1)) && new Set(o).size === o.length, test = r => r.graded === undefined || (graded(r.graded) && int(r.points, 0, 40) && r.points >= r.graded.bonus && r.detail.every(d => order(d.order) && int(d.answer, 0, d.order.length - 1) && orNull(d.given, n => int(n, 0, d.order.length - 1))));
const level = l => l === null || LEVELS.includes(l), overall = o => thing(o) && level(o.level) && typeof o.known === 'boolean' && ['sure', 'rounds', 'kind', 'time', 'left'].includes(o.end) && int(o.rounds, 1, 99) && ['pass', 'score'].every(k => Array.isArray(o[k]) && [0, 5].includes(o[k].length) && o[k].every(n => int(n, 0, 180))) && Array.isArray(o.skills) && [0, 3].includes(o.skills.length) && o.skills.every(level);
const OK = {
  cards: c => str(c.item) && skill(c.skill) && num(c.s) && c.s > 0 && num(c.d) && c.d >= 1 && c.d <= 10 && time(c.last) && time(c.due) && int(c.reps) && int(c.lapses) && int(c.rating, 1, 4),
  reviews: r => str(r.id, 64) && str(r.item) && skill(r.skill) && int(r.rating, 1, 4) && time(r.ts) && orNull(r.gap, g => num(g) && g >= 0) && orNull(r.source, s => typeof s === 'string' && s.length <= 20),
  journeys: j => str(j.id) && int(j.best, 0, 99) && int(j.total, 0, 99) && int(j.times, 1) && time(j.last),
  scenes: s => str(s.id) && str(s.ending) && int(s.times, 1),
  watched: w => time(w.ts) && !!rowOf(w, Infinity),
  writing: w => str(w.item) && int(w.stage, 0, 3) && int(w.clean, 0, 99) && int(w.tries, 0, 1e6) && time(w.ts),
  wallet: w => str(w.key) && /^(tap|goal|streak|gift|buy|scene|express):./.test(w.key) && int(w.amount, -1e6, 1e6) && time(w.ts),
  express: x => str(x.scope, 60) && int(x.tier, -1, 3) && int(x.runs, 1) && time(x.last) && ['even', 'final', 'par', 'board'].every(k => orNull(x[k], int)) && orNull(x.splits, s => Array.isArray(s) && s.length > 0 && s.length < 50 && s.every(n => int(n))) && (x.even === null) === (x.splits === null) && (x.even === null || (x.final !== null && x.par > 0)),
  rooms: r => str(r.place, 20) && typeof r.name === 'string' && r.name.length <= 40 && thing(r.look) && Array.isArray(r.things) && r.things.length <= 300 && time(r.ts),
  exams: e => [...LEVELS, ALL].includes(e.level) && time(e.ts) && int(e.seconds, -2147483648, 2147483647) && thing(e.result) && int(e.result.right) && int(e.result.count) && orNull(e.result.estimate, estimate) && Array.isArray(e.result.detail) && e.result.detail.every(d => thing(d) && str(d.id) && typeof d.ok === 'boolean') && test(e.result) && (e.result.points === undefined || int(e.result.points, 0, 40)) && (e.level === ALL) === (e.result.overall !== undefined) && (e.level !== ALL || overall(e.result.overall)),
};
export const FIELDS = { cards: 'item skill s d last due reps lapses rating', reviews: 'id item skill rating ts gap source', journeys: 'id best total times last', scenes: 'id ending times last', watched: 'id what v ts', writing: 'item stage clean tries ts', wallet: 'key amount ts', express: 'scope tier even final par splits board runs last', rooms: 'place name look things ts', exams: 'id level ts seconds result' };
export const ID = { cards: r => r.item + '\n' + r.skill, reviews: r => r.id, journeys: r => r.id, scenes: r => r.id + '\n' + r.ending, watched: r => r.id + '\n' + r.what, writing: r => r.item, wallet: r => r.key, express: r => r.scope, rooms: r => r.place, exams: r => r.id };
// More than anyone could need, and little enough that a made-up file can't fill a server.
export const MOST = { cards: 60000, reviews: 500000, journeys: 5000, scenes: 5000, watched: MOST_WATCHED, writing: 20000, wallet: 40000, express: 5000, rooms: 50, exams: 5000 };
// Things that came from a progress file (progress-file.js) and haven't been done here yet. They give no points and no stamps, wherever they're taken next.
export const markOf = { writing: w => 'w:' + w.item, journeys: j => 'j:' + j.id, scenes: s => 's:' + s.id + ':' + s.ending };
const MARKED = Object.keys(markOf), readMarks = list => list === undefined || (Array.isArray(list) && list.length <= 30000 && list.every(m => str(m, 410) && /^[wjs]:./.test(m)));
const dayOf = ts => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export function readBackup(text, fail) {
  const broken = () => fail('This file is damaged, so nothing has changed. Try another copy of it.', 'damaged'), other = () => fail('This isn\'t a file from Export my data, so nothing has changed.', 'other');
  let f = text; if (!thing(text)) try { f = JSON.parse(text); } catch { throw /^\s*\{\s*"(app|exported)"/.test(text) ? broken() : other(); }
  if (!thing(f) || !['cards', 'reviews', 'settings'].every(k => Object.hasOwn(f, k))) throw other();
  if (f.format !== undefined && f.format !== FORMAT) throw int(f.format) && f.format > FORMAT ? fail('This file is from a newer version of Kakueki. Update the app, then try again.', 'newer') : broken();
  const own = f.app !== undefined; // a server's file has no wallet: its points are worked out again from what was studied
  if (!thing(f.settings) || !thing(f.scenes) || (own && !Array.isArray(f.wallet)) || !['cards', 'reviews', 'journeys', 'exams', 'writing'].every(k => Array.isArray(f[k]) && f[k].every(thing))) throw broken();
  if (!['watched', 'express'].every(k => f[k] === undefined || Array.isArray(f[k]))) throw broken(); // older files have neither
  if (f.express !== undefined && !Array.isArray(f.express)) throw broken(); // files from before there were challenges don't have it
  if (f.rooms !== undefined && !Array.isArray(f.rooms)) throw broken(); // nor do files from before My Room
  let exams; try { exams = f.exams.map((e, i) => ({ ...e, id: i + 1, result: JSON.parse(e.result) })); } catch { throw broken(); }
  if (!readMarks(f.brought)) throw broken();
  const scenes = []; for (const [id, ends] of Object.entries(f.scenes)) { if (!thing(ends)) throw broken(); for (const [ending, times] of Object.entries(ends)) scenes.push({ id, ending, times, last: 0 }); }
  const raw = { cards: f.cards, reviews: f.reviews, journeys: f.journeys, scenes, watched: f.watched || [], writing: f.writing, express: f.express || [], rooms: f.rooms || [], exams, wallet: own ? f.wallet : [] }, rows = {};
  for (const [n, list] of Object.entries(raw)) {
    if (list.length > MOST[n]) throw fail('There\'s more in this file than Kakueki can take in, so nothing has changed.', 'big');
    if (!list.every(r => thing(r) && OK[n](r)) || new Set(list.map(ID[n])).size !== list.length) throw broken();
    rows[n] = list.map(r => Object.fromEntries(FIELDS[n].split(' ').map(k => [k, r[k]])));
  }
  const days = new Map(); if (!own) for (const r of rows.reviews) { const d = dayOf(r.ts); days.set(d, (days.get(d) || 0) + 1); }
  return { rows, brought: f.brought || [], stamps: { stamps: f.stamps, stampPictures: f.stampPictures }, broken, settings: f.settings, exported: typeof f.exported === 'string' ? f.exported : null, wallet: own, days: [...days.keys()], goals: [...days].filter(([, n]) => n >= GOAL).map(([d]) => d) };
}

// ---- combining ----
export const KNOWN = { furigana: 'string', course: 'number', courseAsked: 'number', start: 'string', follow: 'string', typing: 'string', speaking: 'string', theme: 'string', serverLook: 'string', romaji: 'boolean', goal: 'number', retention: 'number', vox: 'number', level: 'string', line: 'string', voice: 'string', rate: 'number', kanjiKana: 'boolean', tour: 'boolean', bookName: 'string', bookCover: 'string', express: 'boolean', expressBoard: 'boolean', expressClock: 'boolean', expressPace: 'number', lessons: 'string', bookName: 'string', bookCover: 'string', express: 'boolean', expressBoard: 'boolean', expressClock: 'boolean', expressPace: 'number', path: 'string' };
export const allowed = body => Object.entries(body).filter(([k, v]) => Object.hasOwn(KNOWN, k) && KNOWN[k] === typeof v && String(v).length < 200);
// Which of two rows stays: the first of these that differs decides, and the higher one wins. So the order they come in never matters.
const RANK = {
  cards: c => [c.s, c.last, c.due, c.reps, c.lapses, c.rating, c.d], writing: w => [w.stage, w.ts, w.clean, w.tries], exams: () => [], reviews: () => [], wallet: () => [],
  rooms: r => [r.ts, JSON.stringify([r.name, r.look, r.things])], // the newest arrangement
  journeys: j => [j.best / Math.max(j.total, 1), j.total, j.best], scenes: () => [], watched: w => [w.ts], express: x => [-(x.even ?? Infinity), x.tier],
};
const quicker = (a, b) => b.even !== null && (a.even === null || b.even < a.even || (b.even === a.even && (b.par > a.par || (b.par === a.par && JSON.stringify(b.splits) > JSON.stringify(a.splits)))));
const beats = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
// A challenge keeps the best time and the best train of the two. a is what's here: a leaderboard only takes times its own server measured.
const join = (n, a, b) => {
  if (n === 'express') { const f = quicker(a, b) ? b : a; return { scope: a.scope, tier: Math.max(a.tier, b.tier), even: f.even, final: f.final, par: f.par, splits: f.splits, board: a.board, runs: Math.max(a.runs, b.runs), last: Math.max(a.last, b.last) }; }
  const top = beats(RANK[n](b), RANK[n](a)) ? b : a; if (n === 'express') return { ...top, tier: Math.max(a.tier, b.tier), board: a.board, runs: Math.max(a.runs, b.runs), last: Math.max(a.last, b.last) }; return n === 'journeys' || n === 'scenes' ? { ...top, times: Math.max(a.times, b.times), last: Math.max(a.last, b.last) } : top; };
// A practice test has no name of its own that two devices agree on. When it was finished and how long it took will do.
const keyOf = (n, r) => (n === 'exams' ? `${r.level}\n${r.ts}\n${r.seconds}` : ID[n](r));
// What a wallet row is worth here. The file's own amounts aren't believed, apart from things this version has never heard of, which can only ever cost points.
function worth(key, amount) {
  const [kind, a] = key.split(':'), last = key.slice(key.lastIndexOf(':') + 1); if (kind === 'express') return a === 'day' ? (last >= 1 && last <= RUNS_A_DAY ? RUN_POINTS : 0) : (TIERS.find(t => t.id === last)?.points ?? 0) * (a === 'line' ? LINE_TIMES : 1);
  if (kind === 'tap') return EARN.tap; if (kind === 'goal') return GOAL_POINTS; if (kind === 'scene') return EARN.ending; if (kind === 'gift') return 0;
  if (kind === 'express') return a === 'day' ? RUN_POINTS : (TIERS.find(t => key.endsWith(':' + t.id))?.points || 0) * (a === 'line' ? LINE_TIMES : 1);
  if (kind === 'streak') return MILESTONES.find(m => String(m.days) === a)?.points ?? 0; const thing = SHOP.find(x => x.id === a); return thing ? -(thing.price || 0) : Math.min(0, amount);
}
const realDay = (key, now) => { const d = key.replace(/^(tap|goal|express:day):|:\d+$/g, ''), t = Date.parse(d + 'T12:00:00Z'); return /^\d{4}-\d\d-\d\d$/.test(d) && new Date(t || 0).toISOString().slice(0, 10) === d && t < now + 1.6 * 86400000; };
// Points for a challenge need the challenge itself, and a day has only so many.
const raced = (key, rows, now) => { const day = /^express:day:([\d-]+):(\d+)$/.exec(key); if (day) return realDay('tap:' + day[1], now) && day[2] >= 1 && day[2] <= RUNS_A_DAY; const t = TIERS.findIndex(t => key.endsWith(':' + t.id)); return t >= 0 && rows.some(x => x.tier >= t && key === `express:${x.scope}:${TIERS[t].id}`); };
const unearned = ({ journeys, brought = [] }) => { const b = new Set(brought); return b.size && journeys.filter(j => b.has(markOf.journeys(j))).length; };
export const pointsOf = rows => rows.reviews.length * EARN.answer + (rows.journeys.length - unearned(rows)) * EARN.journey + rows.exams.reduce((n, e) => n + (e.result.points ?? EARN.exam), 0) + rows.wallet.reduce((n, w) => n + w.amount, 0);

// mine: what's here. theirs: what readBackup made of the file. moves: this course's renames. Gives back everything there should be afterwards, and changes nothing itself.
export function combine(mine, theirs, { moves = new Map(), now = Date.now() } = {}) {
  const to = id => { const b = moves.get(id); return b && b !== '-' ? b : id; }, out = {}, came = {}, past = ts => Math.min(ts, now);
  came.cards = theirs.rows.cards.map(c => ({ ...c, item: to(c.item), last: past(c.last) })); came.reviews = theirs.rows.reviews.map(r => ({ ...r, item: to(r.item), ts: past(r.ts) })); came.writing = theirs.rows.writing.map(w => ({ ...w, item: to(w.item), ts: past(w.ts) }));
  came.journeys = theirs.rows.journeys.map(j => ({ ...j, id: to('j:' + j.id).slice(2), last: past(j.last) })); came.scenes = theirs.rows.scenes.map(s => ({ ...s, id: to('s:' + s.id).slice(2), last: past(s.last) })); came.watched = theirs.rows.watched.map(w => ({ ...w, ts: past(w.ts) })); came.express = theirs.rows.express.map(x => ({ ...x, last: past(x.last), board: null })); /* a place on a leaderboard is only ever won on that server */ came.rooms = theirs.rows.rooms.map(r => ({ ...r, ts: past(r.ts) })); came.exams = theirs.rows.exams.map(e => ({ ...e, ts: past(e.ts) }));
  for (const [n, rows] of Object.entries(came)) { const all = new Map(mine[n].map(r => [keyOf(n, r), r])); for (const r of rows) { const k = keyOf(n, r), had = all.get(k); all.set(k, had ? join(n, had, r) : r); } out[n] = [...all.values()]; }
  if (out.exams.length > mine.exams.length) { let id = mine.exams.reduce((n, e) => Math.max(n, e.id), 0); const old = new Set(mine.exams); out.exams = out.exams.map(e => (old.has(e) ? e : { ...e, id: ++id })); }
  // Something done on either side counts as done. For writing it's the row that stays that says where it came from.
  const here = new Set(mine.brought), there = new Set(theirs.brought); out.brought = [];
  for (const n of MARKED) { const m = new Map(mine[n].map(r => [markOf[n](r), r])), t = new Map(came[n].map((r, i) => [markOf[n](r), there.has(markOf[n](theirs.rows[n][i]))])); for (const r of out[n]) { const k = markOf[n](r), a = m.has(k) ? here.has(k) : null, b = t.get(k) ?? null; if (a === null ? b : b === null ? a : n === 'writing' ? (r === m.get(k) ? a : b) : a && b) out.brought.push(k); } }
  const purse = new Map(mine.wallet.map(w => [w.key, w])), put = (key, amount, ts) => { if (!purse.has(key)) purse.set(key, { key, amount, ts: past(ts) }); }, bought = [];
  if (theirs.wallet) for (const w of theirs.rows.wallet) if (w.key.startsWith('buy:')) bought.push(w); else if (w.key.startsWith('express:') ? raced(w.key, came.express, now) : !/^(tap|goal|express:day):/.test(w.key) || realDay(w.key, now)) put(w.key, worth(w.key, w.amount), w.ts);
  if (!theirs.wallet) { for (const d of theirs.days) put('tap:' + d, EARN.tap, now); for (const d of theirs.goals) put('goal:' + d, GOAL_POINTS, now); for (const s of came.scenes) if (s.id !== 'express') put(`scene:${s.id}:${s.ending}`, EARN.ending, now); for (const x of came.express) for (const t of TIERS.slice(0, x.tier + 1)) { const k = `express:${x.scope}:${t.id}`; put(k, worth(k), now); } }
  const days = [...purse.keys()].filter(k => k.startsWith('tap:')).length; for (const m of MILESTONES) if (days >= m.days) { put('streak:' + m.days, m.points, now); if (m.gift) put('gift:' + m.gift, 0, now); }
  // Something bought on the other side costs what it cost, but never more points than there are. Points both sides had earned together may have been spent twice.
  out.wallet = [...purse.values()]; let left = pointsOf(out); for (const w of bought.sort((a, b) => a.ts - b.ts || (a.key < b.key ? -1 : 1))) if (!purse.has(w.key)) { const cost = Math.min(-worth(w.key, w.amount), Math.max(0, left)); left -= cost; put(w.key, cost ? -cost : 0, w.ts); }
  out.wallet = [...purse.values()]; return out;
}
export const nothing = () => ({ cards: [], reviews: [], journeys: [], scenes: [], watched: [], writing: [], wallet: [], express: [], rooms: [], exams: [], brought: [] });
// Settings: what's here stays, and the other side fills the gaps. In a replacement it's the other way round. Anything Mike wears, or the card has, needs to be owned.
export function settle(mine, theirs, wallet, replace) {
  const own = new Set(wallet.filter(w => /^(buy|gift):/.test(w.key)).map(w => w.key.split(':')[1])), other = Object.fromEntries(allowed(theirs)), worn = {}; delete other.course; delete other.courseAsked; delete other.lessons;
  for (const x of SHOP) if (WORN.includes(x.type) && theirs[x.type] === x.id && (x.price === 0 || own.has(x.id))) worn[x.type] = x.id; Object.assign(other, worn);
  const all = replace ? { ...mine, ...other } : { ...other, ...mine }; for (const t of WORN) if (all[t] && !SHOP.some(x => x.type === t && x.id === all[t] && (x.price === 0 || own.has(x.id)))) delete all[t]; return all;
}
// A few numbers to show someone before they choose. lessons: the course's lessons, each a list of what it teaches.
export const sum = (rows, lessons = [], met = new Set(rows.cards.filter(c => c.skill === 'recognise').map(c => c.item))) => ({ lessons: lessons.filter(l => l.length && l.every(i => met.has(i))).length, words: rows.cards.filter(c => c.skill === 'recognise').length, answers: rows.reviews.length, days: rows.wallet.filter(w => w.key.startsWith('tap:')).length, points: pointsOf(rows), last: Math.max(0, rows.cards.reduce((n, c) => Math.max(n, c.last), 0), rows.writing.reduce((n, w) => Math.max(n, w.ts), 0), rows.exams.reduce((n, e) => Math.max(n, e.ts), 0)) || null });
export const some = rows => ['cards', 'reviews', 'journeys', 'scenes', 'watched', 'writing', 'express', 'exams', 'rooms', 'wallet'].some(n => rows[n].length > 0);

// ---- syncing (server/SYNCING.md) ----
// What a device can send: the names of the routes that save it. Those in ONCE would count twice if they arrived twice, so their ids are remembered.
export const KINDS = new Set(['reviews', 'known', 'tap', 'writing', 'scenes', 'journeys', 'exam', 'buy', 'room', 'settings', 'express/finish', 'watched']), ONCE = new Set(['scenes', 'journeys', 'exam', 'express/finish']);
export const sound = (table, row) => thing(row) && OK[table](row);
// A name for something this course doesn't have. It may be a lesson from another version, or one the owner switched off.
export const named = v => str(v) && !/[\u0000-\u001f]/.test(v);
// Answers that come in after another device has already answered the same card later. had: those already saved. new: the ones coming in. Gives back the card, and the rows that are new or whose gap has changed.
export function rework(card, had, fresh, target) {
  const order = (a, b) => a.ts - b.ts || (a.id < b.id ? -1 : 1), all = [...had, ...fresh].sort(order), is = new Set(fresh), whole = card.reps === had.length; let c = whole ? null : card;
  const rows = all.map((r, i) => ({ ...r, gap: i ? (r.ts - all[i - 1].ts) / 86400000 : is.has(r) ? null : r.gap })).filter((r, i) => is.has(all[i]) || r.gap !== all[i].gap);
  // All its answers are here, so the memory can be worked out again in the right order. Otherwise an older answer only counts as one more.
  for (const r of whole ? all : fresh.slice().sort(order)) c = !c || r.ts >= c.last ? review(c, r.rating, r.ts, target) : { ...c, reps: c.reps + 1, lapses: c.lapses + (r.rating === 1 ? 1 : 0) };
  return { card: c, rows };
}
