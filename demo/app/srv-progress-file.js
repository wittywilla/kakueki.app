// Adding what someone learned somewhere else, such as in the website's demo, from a file. It only ever adds, and it brings what they know, not what they've won.
// The server, the app with everything inside and the demo all use this file, so they always agree. server/PROGRESS-FILE.md describes it exactly.
import { LEVELS } from './srv-content.js';
import { FORMAT, markOf, readBackup } from './srv-carried.js';

export const MOST_BYTES = 32e6, DEMO_BYTES = 5e6, DEEPEST = 12, KEEP = 3;
const DAY = 86400000, TABLES = ['cards', 'writing', 'journeys', 'scenes'], PLACE = ['level', 'line', 'start'], HELP = { furigana: ['smart', 'always', 'never'], romaji: [true, false], kanjiKana: [true, false] };
const thing = v => !!v && typeof v === 'object' && !Array.isArray(v), idOf = { cards: c => c.item + '\n' + c.skill, writing: w => w.item, journeys: j => j.id, scenes: s => s.id + '\n' + s.ending };
const WHY = {
  other: 'This isn\'t a progress file from Kakueki, so nothing has changed.', damaged: 'This file is damaged or has been edited, so nothing has changed. Try another copy of it.',
  newer: 'This file is from a newer version of Kakueki than this one, so it can\'t be read here yet. Nothing has changed.',
};
const size = n => `${Math.round(n / 1e6)} MB`;
export const tooBig = most => `This file is too big. Progress files can be up to ${size(most)} here. Nothing has changed.`;

// How many brackets are open at once, without reading the file as anything yet.
function depth(text) { let n = 0, most = 0, quoted = false; for (let i = 0; i < text.length; i++) { const c = text.charCodeAt(i); if (quoted) { if (c === 92) i++; else if (c === 34) quoted = false; } else if (c === 34) quoted = true; else if (c === 123 || c === 91) { if (++n > most) most = n; } else if (c === 125 || c === 93) n--; } return most; }
// The first demos saved everything just as they kept it in the browser.
function early(f) {
  const rows = (o, name) => Object.entries(o).map(([k, v]) => (thing(v) ? { ...v, [name]: k } : null)); if (!['cards', 'writing', 'journeys', 'scenes', 'wallet'].every(k => thing(f[k])) || !Array.isArray(f.exams)) return f;
  return { app: 'Kakueki', format: FORMAT, from: 'demo', settings: f.settings, cards: Object.values(f.cards), reviews: f.reviews, writing: rows(f.writing, 'item'), journeys: rows(f.journeys, 'id').map(j => j && { last: 0, ...j }), scenes: f.scenes, exams: f.exams, wallet: [] };
}

// Reads a file, or throws fail(message, code). Nothing in it is trusted, and one bad row refuses all of it.
export function readProgress(text, fail, most = MOST_BYTES) {
  const no = code => fail(code === 'big' ? tooBig(most) : WHY[code] || WHY.damaged, code); if (typeof text !== 'string') throw no('other');
  if (text.length > most || new TextEncoder().encode(text).length > most) throw no('big'); if (depth(text) > DEEPEST) throw no('damaged');
  let f; try { f = JSON.parse(text); } catch { throw no(/^\s*\{\s*"(app|exported|cards)"/.test(text) ? 'damaged' : 'other'); } if (!thing(f) || !Object.hasOwn(f, 'cards')) throw no('other'); if (thing(f.cards)) f = early(f);
  // Answers, test results and points are only counted, so nobody can bring in ones they didn't earn.
  const many = k => (Array.isArray(f[k]) ? f[k].length : 0), also = { answers: many('reviews'), tests: many('exams'), shop: many('wallet') > 0 }; if (['reviews', 'exams', 'wallet'].some(k => f[k] !== undefined && !Array.isArray(f[k]))) throw no('damaged');
  const got = readBackup({ ...f, reviews: [], exams: [], wallet: [] }, (_, code) => no(code)), { cards, writing, journeys, scenes } = got.rows;
  if (!cards.every(c => c.s <= 36500 && c.reps >= 1 && c.reps <= 1e6 && c.lapses <= c.reps)) throw no('damaged');
  return { from: f.from === 'demo' ? 'demo' : 'kakueki', exported: got.exported && !isNaN(Date.parse(got.exported)) ? new Date(got.exported).toISOString() : null, rows: { cards, writing, journeys, scenes }, settings: got.settings, also };
}

// "I already know this" was never an answer. It starts with a strong memory that the first real answer corrects.
const guess = c => c.reps === 1 && c.s >= 20;
// Which memory knows more about someone: the one with real answers, and then the one with more answers that is also the stronger. Anything else stays as it is here.
const informed = (mine, theirs) => !guess(theirs) && (guess(mine) || (theirs.reps > mine.reps && theirs.s > mine.s));
const learned = cards => new Set(cards.map(c => c.item));

// mine: { cards, writing, journeys, scenes, settings }. course: { kind(id), story(id), ending(id, name), stops: [{ id, line, items }] }.
// Gives back only the rows to write, how each of them was before, and a summary. It changes nothing itself.
export function addProgress(mine, file, course, { moves = new Map(), now = Date.now() } = {}) {
  const to = id => { const b = moves.get(id); return b && b !== '-' ? b : id; }, past = ts => Math.min(Math.round(ts), now), put = {}, was = {}, left = {}, kept = {}, fresh = {}, better = {};
  const came = {
    cards: file.rows.cards.map(c => { const last = past(c.last), wait = Math.min(Math.max(0, c.due - c.last), Math.max(125, 3.5 * c.s) * DAY); return { ...c, item: to(c.item), last, due: Math.round(last + wait) }; }),
    writing: file.rows.writing.map(w => ({ ...w, item: to(w.item), ts: past(w.ts) })), journeys: file.rows.journeys.map(j => ({ ...j, id: to('j:' + j.id).slice(2), best: Math.min(j.best, j.total), last: past(j.last) })), scenes: file.rows.scenes.map(s => ({ ...s, id: to('s:' + s.id).slice(2), last: now })),
  };
  const here = { cards: c => !!course.kind(c.item), writing: w => ['kana', 'kanji'].includes(course.kind(w.item)), journeys: j => course.story(j.id), scenes: s => course.ending(s.id, s.ending) };
  const wins = { cards: informed, writing: (a, b) => b.stage > a.stage, journeys: () => false, scenes: () => false }, name = { cards: c => c.item, writing: w => w.item, journeys: j => 'j:' + j.id, scenes: s => 's:' + s.id };
  for (const n of TABLES) {
    const all = new Map(mine[n].map(r => [idOf[n](r), r])), first = new Map(all), know = new Set(mine[n].map(name[n])), out = new Set(), same = new Set(), add = new Set(), up = new Set();
    for (const r of came[n]) { if (!here[n](r)) { out.add(name[n](r)); continue; } const k = idOf[n](r), had = all.get(k); if (!had || wins[n](had, r)) { all.set(k, had && n === 'writing' ? { ...r, tries: Math.max(had.tries, r.tries) } : r); (know.has(name[n](r)) ? up : add).add(name[n](r)); } else same.add(name[n](r)); }
    const rows = [...all].filter(([k, r]) => first.get(k) !== r); put[n] = rows.map(([, r]) => r); was[n] = rows.map(([k]) => first.get(k)).filter(Boolean);
    for (const x of add) up.delete(x); for (const x of [...add, ...up]) same.delete(x); left[n] = out.size; fresh[n] = add.size; better[n] = up.size; kept[n] = same.size;
  }
  // A place on the map is only taken when nothing is chosen here yet. start is the first word or character of a stop, not the stop's own id.
  const ok = { level: v => LEVELS.includes(v), line: v => course.stops.some(s => s.line === v), start: v => typeof v === 'string' && course.stops.some(s => s.items.includes(to(v))), ...Object.fromEntries(Object.entries(HELP).map(([k, l]) => [k, v => l.includes(v)])) }, settings = {};
  for (const k of [...PLACE, ...Object.keys(HELP)]) if (mine.settings[k] === undefined && Object.hasOwn(file.settings, k) && ok[k](file.settings[k])) settings[k] = k === 'start' ? to(file.settings[k]) : file.settings[k];
  const before = learned(mine.cards), after = new Set([...before, ...put.cards.map(c => c.item)]), done = set => course.stops.filter(s => s.items.length && s.items.every(i => set.has(i))).length, count = o => ({ words: o.cards, writing: o.writing, stories: o.journeys + o.scenes });
  const changes = TABLES.some(n => put[n].length > 0);
  return { put, was, settings: changes ? settings : {}, marks: ['writing', 'journeys', 'scenes'].flatMap(n => put[n].map(markOf[n])),
    summary: { from: file.from, exported: file.exported, new: count(fresh), better: count(better), same: count(kept), left: { ...count(left), ...file.also }, stops: { before: done(before), after: done(after) }, changes } };
}

// What's kept so that it can be undone: each row as it was before, and as it was written.
export const noteOf = (id, ts, add, marked = []) => ({ id, ts, from: add.summary.from, new: add.summary.new, better: add.summary.better, put: add.put, was: add.was, settings: add.settings, marks: add.marks.filter(m => !new Set(marked).has(m)) });
const alike = (a, b) => !!a && Object.keys(b).every(k => a[k] === b[k]);
// Takes one of those back. Anything studied since then stays, because it's no longer the row that the file wrote.
export function undoProgress(mine, note) {
  const put = {}, drop = {}, settings = { ...mine.settings }; let stay = 0;
  for (const n of TABLES) { const now = new Map(mine[n].map(r => [idOf[n](r), r])), was = new Map(note.was[n].map(r => [idOf[n](r), r])); put[n] = []; drop[n] = []; for (const r of note.put[n]) { const k = idOf[n](r); if (!alike(now.get(k), r)) { if (now.has(k)) stay++; } else if (was.has(k)) put[n].push(was.get(k)); else drop[n].push(r); } }
  for (const [k, v] of Object.entries(note.settings)) if (settings[k] === v) delete settings[k];
  const gone = new Set(['writing', 'journeys', 'scenes'].flatMap(n => [...put[n], ...drop[n]].map(markOf[n]))); return { put, drop, settings, marks: note.marks.filter(m => gone.has(m)), stay };
}

// The file the demo saves. It's an ordinary export with the parts that only count for something in one place left empty.
export const progressFile = ({ version, settings, cards, writing, journeys, scenes }, now = Date.now()) => ({
  app: 'Kakueki', format: FORMAT, from: 'demo', version, exported: new Date(now).toISOString(), settings: Object.fromEntries([...PLACE, ...Object.keys(HELP)].filter(k => settings[k] !== undefined).map(k => [k, settings[k]])),
  cards, reviews: [], journeys, exams: [], scenes, writing, wallet: [],
});
