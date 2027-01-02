// Progress on its way from one Kakueki to another: reading the file, and combining two lots of it without losing or doubling anything.
// A server uses this, and so does the app that carries everything, so both always agree. server/JOINING.md describes it exactly.
import { LEVELS } from './srv-content.js';
import { SHOP, EARN, MILESTONES, GOAL, GOAL_POINTS } from './shop.js';
import { TIERS, LINE_TIMES, RUN_POINTS, RUNS_A_DAY } from './express-rules.js';
import { rowOf, MOST_WATCHED } from './watched-rules.js';
export const FORMAT = 1;
const str = (v, max = 200) => typeof v === 'string' && v.length > 0 && v.length <= max, num = Number.isFinite, int = (v, lo = 0, hi = 1e9) => Number.isInteger(v) && v >= lo && v <= hi, thing = v => !!v && typeof v === 'object' && !Array.isArray(v), time = v => num(v) && v >= 0 && v < 8.64e15, skill = v => v === 'recognise' || v === 'produce', orNull = (v, ok) => v === null || ok(v);
const part = p => thing(p) && str(p.name) && num(p.score) && num(p.max) && num(p.min), estimate = e => thing(e) && num(e.score) && num(e.need) && typeof e.pass === 'boolean' && Array.isArray(e.parts) && e.parts.every(part);
const OK = {
  cards: c => str(c.item) && skill(c.skill) && num(c.s) && c.s > 0 && num(c.d) && c.d >= 1 && c.d <= 10 && time(c.last) && time(c.due) && int(c.reps) && int(c.lapses) && int(c.rating, 1, 4),
  reviews: r => str(r.id, 64) && str(r.item) && skill(r.skill) && int(r.rating, 1, 4) && time(r.ts) && orNull(r.gap, g => num(g) && g >= 0) && orNull(r.source, s => typeof s === 'string' && s.length <= 20),
  journeys: j => str(j.id) && int(j.best, 0, 99) && int(j.total, 0, 99) && int(j.times, 1) && time(j.last),
  scenes: s => str(s.id) && str(s.ending) && int(s.times, 1),
  watched: w => time(w.ts) && !!rowOf(w, Infinity),
  writing: w => str(w.item) && int(w.stage, 0, 3) && int(w.clean, 0, 99) && int(w.tries, 0, 1e6) && time(w.ts),
  wallet: w => str(w.key) && /^(tap|goal|streak|gift|buy|scene|express):./.test(w.key) && int(w.amount, -1e6, 1e6) && time(w.ts),
  express: x => str(x.scope, 60) && int(x.tier, -1, 3) && int(x.runs, 1) && time(x.last) && ['even', 'final', 'par', 'board'].every(k => orNull(x[k], int)) && orNull(x.splits, s => Array.isArray(s) && s.length > 0 && s.length < 50 && s.every(n => int(n))) && (x.even === null) === (x.splits === null) && (x.even === null || (x.final !== null && x.par > 0)),
  exams: e => LEVELS.includes(e.level) && time(e.ts) && int(e.seconds, -2147483648, 2147483647) && thing(e.result) && int(e.result.right) && int(e.result.count) && orNull(e.result.estimate, estimate) && Array.isArray(e.result.detail) && e.result.detail.every(d => thing(d) && str(d.id) && typeof d.ok === 'boolean'),
};
export const FIELDS = { cards: 'item skill s d last due reps lapses rating', reviews: 'id item skill rating ts gap source', journeys: 'id best total times last', scenes: 'id ending times last', watched: 'id what v ts', writing: 'item stage clean tries ts', wallet: 'key amount ts', express: 'scope tier even final par splits board runs last', exams: 'id level ts seconds result' };
export const ID = { cards: r => r.item + '\n' + r.skill, reviews: r => r.id, journeys: r => r.id, scenes: r => r.id + '\n' + r.ending, watched: r => r.id + '\n' + r.what, writing: r => r.item, wallet: r => r.key, express: r => r.scope, exams: r => r.id };
// More than anyone could need, and little enough that a made-up file can't fill a server.
export const MOST = { cards: 60000, reviews: 500000, journeys: 5000, scenes: 5000, watched: MOST_WATCHED, writing: 20000, wallet: 40000, express: 5000, exams: 5000 };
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
  let exams; try { exams = f.exams.map((e, i) => ({ ...e, id: i + 1, result: JSON.parse(e.result) })); } catch { throw broken(); }
  if (!readMarks(f.brought)) throw broken();
  const scenes = []; for (const [id, ends] of Object.entries(f.scenes)) { if (!thing(ends)) throw broken(); for (const [ending, times] of Object.entries(ends)) scenes.push({ id, ending, times, last: 0 }); }
  const raw = { cards: f.cards, reviews: f.reviews, journeys: f.journeys, scenes, watched: f.watched || [], writing: f.writing, express: f.express || [], exams, wallet: own ? f.wallet : [] }, rows = {};
  for (const [n, list] of Object.entries(raw)) {
    if (list.length > MOST[n]) throw fail('There\'s more in this file than Kakueki can take in, so nothing has changed.', 'big');
    if (!list.every(r => thing(r) && OK[n](r)) || new Set(list.map(ID[n])).size !== list.length) throw broken();
    rows[n] = list.map(r => Object.fromEntries(FIELDS[n].split(' ').map(k => [k, r[k]])));
  }
  const days = new Map(); if (!own) for (const r of rows.reviews) { const d = dayOf(r.ts); days.set(d, (days.get(d) || 0) + 1); }
  return { rows, stamps: { stamps: f.stamps, stampPictures: f.stampPictures }, brought: f.brought || [], settings: f.settings, exported: typeof f.exported === 'string' ? f.exported : null, wallet: own, days: [...days.keys()], goals: [...days].filter(([, n]) => n >= GOAL).map(([d]) => d) };
}

// ---- combining ----
export const KNOWN = { furigana: 'string', course: 'number', courseAsked: 'number', follow: 'string', typing: 'string', speaking: 'string', theme: 'string', romaji: 'boolean', goal: 'number', retention: 'number', vox: 'number', level: 'string', line: 'string', voice: 'string', rate: 'number', kanjiKana: 'boolean', tour: 'boolean', lessons: 'string', bookName: 'string', bookCover: 'string', express: 'boolean', expressBoard: 'boolean', expressClock: 'boolean', expressPace: 'number', path: 'string' };
export const allowed = body => Object.entries(body).filter(([k, v]) => Object.hasOwn(KNOWN, k) && KNOWN[k] === typeof v && String(v).length < 200);
// Which of two rows stays: the first of these that differs decides, and the higher one wins. So the order they come in never matters.
const RANK = {
  cards: c => [c.s, c.last, c.due, c.reps, c.lapses, c.rating, c.d], writing: w => [w.stage, w.ts, w.clean, w.tries], exams: () => [], reviews: () => [], wallet: () => [],
  journeys: j => [j.best / Math.max(j.total, 1), j.total, j.best], scenes: () => [], watched: w => [w.ts], express: x => [-(x.even ?? Infinity), x.tier],
};
const beats = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
// A challenge keeps the best time and the best train of the two. a is what's here: a leaderboard only takes times its own server measured.
const join = (n, a, b) => { const top = beats(RANK[n](b), RANK[n](a)) ? b : a; if (n === 'express') return { ...top, tier: Math.max(a.tier, b.tier), board: a.board, runs: Math.max(a.runs, b.runs), last: Math.max(a.last, b.last) }; return n === 'journeys' || n === 'scenes' ? { ...top, times: Math.max(a.times, b.times), last: Math.max(a.last, b.last) } : top; };
// A practice test has no name of its own that two devices agree on. When it was finished and how long it took will do.
const keyOf = (n, r) => (n === 'exams' ? `${r.level}\n${r.ts}\n${r.seconds}` : ID[n](r));
// What a wallet row is worth here. The file's own amounts aren't believed, apart from things this version has never heard of, which can only ever cost points.
function worth(key, amount) {
  const [kind, a] = key.split(':'); if (kind === 'tap') return EARN.tap; if (kind === 'goal') return GOAL_POINTS; if (kind === 'scene') return EARN.ending; if (kind === 'gift') return 0;
  if (kind === 'express') return a === 'day' ? RUN_POINTS : (TIERS.find(t => key.endsWith(':' + t.id))?.points || 0) * (a === 'line' ? LINE_TIMES : 1);
  if (kind === 'streak') return MILESTONES.find(m => String(m.days) === a)?.points ?? 0; const thing = SHOP.find(x => x.id === a); return thing ? -(thing.price || 0) : Math.min(0, amount);
}
const realDay = (key, now) => { const d = key.slice(key.indexOf(':') + 1), t = Date.parse(d + 'T12:00:00Z'); return /^\d{4}-\d\d-\d\d$/.test(d) && new Date(t || 0).toISOString().slice(0, 10) === d && t < now + 1.6 * 86400000; };
// Points for a challenge need the challenge itself, and a day has only so many.
const raced = (key, rows, now) => { const day = /^express:day:([\d-]+):(\d+)$/.exec(key); if (day) return realDay('tap:' + day[1], now) && day[2] >= 1 && day[2] <= RUNS_A_DAY; const t = TIERS.findIndex(t => key.endsWith(':' + t.id)); return t >= 0 && rows.some(x => x.tier >= t && key === `express:${x.scope}:${TIERS[t].id}`); };
const unearned = ({ journeys, brought = [] }) => { const b = new Set(brought); return b.size && journeys.filter(j => b.has(markOf.journeys(j))).length; };
export const pointsOf = rows => rows.reviews.length * EARN.answer + (rows.journeys.length - unearned(rows)) * EARN.journey + rows.exams.length * EARN.exam + rows.wallet.reduce((n, w) => n + w.amount, 0);

// mine: what's here. theirs: what readBackup made of the file. moves: this course's renames. Gives back everything there should be afterwards, and changes nothing itself.
export function combine(mine, theirs, { moves = new Map(), now = Date.now() } = {}) {
  const to = id => { const b = moves.get(id); return b && b !== '-' ? b : id; }, out = {}, came = {}, past = ts => Math.min(ts, now);
  came.cards = theirs.rows.cards.map(c => ({ ...c, item: to(c.item), last: past(c.last) })); came.reviews = theirs.rows.reviews.map(r => ({ ...r, item: to(r.item), ts: past(r.ts) })); came.writing = theirs.rows.writing.map(w => ({ ...w, item: to(w.item), ts: past(w.ts) }));
  came.journeys = theirs.rows.journeys.map(j => ({ ...j, id: to('j:' + j.id).slice(2), last: past(j.last) })); came.scenes = theirs.rows.scenes.map(s => ({ ...s, id: to('s:' + s.id).slice(2), last: past(s.last) })); came.watched = theirs.rows.watched.map(w => ({ ...w, ts: past(w.ts) })); came.express = theirs.rows.express.map(x => ({ ...x, board: null, last: past(x.last) })); came.exams = theirs.rows.exams.map(e => ({ ...e, ts: past(e.ts) }));
  for (const [n, rows] of Object.entries(came)) { const all = new Map(mine[n].map(r => [keyOf(n, r), r])); for (const r of rows) { const k = keyOf(n, r), had = all.get(k); all.set(k, had ? join(n, had, r) : r); } out[n] = [...all.values()]; }
  if (out.exams.length > mine.exams.length) { let id = mine.exams.reduce((n, e) => Math.max(n, e.id), 0); const old = new Set(mine.exams); out.exams = out.exams.map(e => (old.has(e) ? e : { ...e, id: ++id })); }
  // Something done on either side counts as done. For writing it's the row that stays that says where it came from.
  const here = new Set(mine.brought), there = new Set(theirs.brought); out.brought = [];
  for (const n of MARKED) { const m = new Map(mine[n].map(r => [markOf[n](r), r])), t = new Map(came[n].map((r, i) => [markOf[n](r), there.has(markOf[n](theirs.rows[n][i]))])); for (const r of out[n]) { const k = markOf[n](r), a = m.has(k) ? here.has(k) : null, b = t.get(k) ?? null; if (a === null ? b : b === null ? a : n === 'writing' ? (r === m.get(k) ? a : b) : a && b) out.brought.push(k); } }
  const purse = new Map(mine.wallet.map(w => [w.key, w])), put = (key, amount, ts) => { if (!purse.has(key)) purse.set(key, { key, amount, ts: past(ts) }); }, bought = [];
  if (theirs.wallet) for (const w of theirs.rows.wallet) if (w.key.startsWith('buy:')) bought.push(w); else if (w.key.startsWith('express:') ? raced(w.key, came.express, now) : !/^(tap|goal):/.test(w.key) || realDay(w.key, now)) put(w.key, worth(w.key, w.amount), w.ts);
  if (!theirs.wallet) { for (const d of theirs.days) put('tap:' + d, EARN.tap, now); for (const d of theirs.goals) put('goal:' + d, GOAL_POINTS, now); for (const s of came.scenes) if (s.id !== 'express') put(`scene:${s.id}:${s.ending}`, EARN.ending, now); for (const x of came.express) for (const t of TIERS.slice(0, x.tier + 1)) { const k = `express:${x.scope}:${t.id}`; put(k, worth(k), now); } }
  const days = [...purse.keys()].filter(k => k.startsWith('tap:')).length; for (const m of MILESTONES) if (days >= m.days) { put('streak:' + m.days, m.points, now); if (m.gift) put('gift:' + m.gift, 0, now); }
  // Something bought on the other side costs what it cost, but never more points than there are. Points both sides had earned together may have been spent twice.
  out.wallet = [...purse.values()]; let left = pointsOf(out); for (const w of bought.sort((a, b) => a.ts - b.ts || (a.key < b.key ? -1 : 1))) if (!purse.has(w.key)) { const cost = Math.min(-worth(w.key, w.amount), Math.max(0, left)); left -= cost; put(w.key, cost ? -cost : 0, w.ts); }
  out.wallet = [...purse.values()]; return out;
}
export const nothing = () => ({ cards: [], reviews: [], journeys: [], scenes: [], watched: [], writing: [], wallet: [], express: [], exams: [], brought: [] });
// Settings: what's here stays, and the other side fills the gaps. In a replacement it's the other way round. A hat or a card design needs to be owned.
export function settle(mine, theirs, wallet, replace) {
  const own = new Set(wallet.filter(w => /^(buy|gift):/.test(w.key)).map(w => w.key.split(':')[1])), other = Object.fromEntries(allowed(theirs)), worn = {}; delete other.course; delete other.courseAsked; delete other.lessons;
  for (const x of SHOP) if (theirs[x.type] === x.id && (x.price === 0 || own.has(x.id))) worn[x.type] = x.id; Object.assign(other, worn);
  const all = replace ? { ...mine, ...other } : { ...other, ...mine }; for (const t of ['hat', 'design']) if (all[t] && !SHOP.some(x => x.type === t && x.id === all[t] && (x.price === 0 || own.has(x.id)))) delete all[t]; return all;
}
// A few numbers to show someone before they choose.
export const sum = rows => ({ words: rows.cards.filter(c => c.skill === 'recognise').length, answers: rows.reviews.length, days: rows.wallet.filter(w => w.key.startsWith('tap:')).length, points: pointsOf(rows), last: Math.max(0, rows.cards.reduce((n, c) => Math.max(n, c.last), 0), rows.writing.reduce((n, w) => Math.max(n, w.ts), 0), rows.exams.reduce((n, e) => Math.max(n, e.ts), 0)) || null });
export const some = rows => ['cards', 'reviews', 'journeys', 'scenes', 'watched', 'writing', 'express', 'exams', 'wallet'].some(n => rows[n].length > 0);
