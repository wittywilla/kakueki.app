// The demo's stand-in for a Kakueki server. It answers the app's requests inside the page, and keeps progress on this device only.
import { review } from './app/srv-fsrs.js';
import { progress } from './app/srv-progress.js';
import { strip, grade } from './app/srv-exam.js';
import { rowOf, shape } from './app/watched-rules.js';
import { CREDITS } from './app/cast.js';
import { MANGA } from './app/manga-data.js';
import { QUESTS } from './app/quests.js';
import { addProgress, DEMO_BYTES, KEEP, noteOf, progressFile, readProgress, undoProgress } from './app/srv-progress-file.js';
import { catalogue } from './app/stamp-list.js';
import { earned } from './app/stamp-rules.js';
import { EARN, SHOP, MILESTONES, GOAL, GOAL_POINTS } from './app/shop.js';

const KEY = 'kakueki-demo-2', DAY = 864e5, real = window.fetch.bind(window), pad = n => String(n).padStart(2, '0'), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const file = async f => (await real(new URL('./app/' + f, import.meta.url))).json(); let content, exams, db;
// The first version of the demo came with made-up progress, so that's cleared away.
// The voice starts on. An earlier version of the demo switched it off for everyone, so that is undone once; after that, whatever the person chooses is kept.
try { localStorage.removeItem('kakueki-demo-1'); if (!localStorage.getItem('kk-demo-voice')) { localStorage.removeItem('kk-mute'); localStorage.setItem('kk-demo-voice', '1'); } } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch { return false; } };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };

// Everyone starts with nothing on record. Saying what you know already only marks those stops as known, the way the real app's level check does.
const KNOWS = { zero: () => false, file: () => false, hiragana: s => s.line === 'KANA' && s.items.every(id => content.items.find(i => i.id === id)?.script === 'hiragana'), kana: s => s.line === 'KANA', some: (s, n, half) => s.line === 'KANA' || (s.line === 'N5' && n < half), n5: s => ['KANA', 'N5'].includes(s.line) };
export const started = async () => { await files; return !!load(); };
export async function begin(level) {
  await files; const n5 = content.stations.filter(s => s.line === 'N5');
  db = { cards: {}, reviews: [], wallet: {}, journeys: {}, scenes: {}, writing: {}, exams: [], settings: { tour: true, course: content.course.version, ...(level !== 'file' && { level: 'N5', line: { zero: 'KANA', hiragana: 'KANA', n5: 'EK' }[level] || 'N5' }) } };
  API.known({ items: content.stations.filter(s => KNOWS[level](s, n5.indexOf(s), n5.length / 2)).flatMap(s => s.items) }); save(); go();
}
// What came from a progress file and hasn't been done here yet gives no points, the same as on a server.
const marks = () => db.brought || [], done = mark => { if (db.brought) db.brought = db.brought.filter(m => m !== mark); };
const cards = () => Object.values(db.cards), credit = (k, n) => { if (!(k in db.wallet)) db.wallet[k] = n; };
const wallet = () => { const w = Object.entries(db.wallet), keys = p => w.filter(([k]) => p.test(k)).map(([k]) => k.split(':')[1]); return { points: db.reviews.length * EARN.answer + Object.keys(db.journeys).filter(id => !marks().includes('j:' + id)).length * EARN.journey + db.exams.length * EARN.exam + w.reduce((a, [, n]) => a + n, 0), owned: keys(/^(buy|gift):/), goals: keys(/^goal:/), taps: keys(/^tap:/) }; };
const tap = day => { credit('tap:' + day, EARN.tap); const n = wallet().taps.length; for (const m of MILESTONES) if (n >= m.days) { credit('streak:' + m.days, m.points); if (m.gift) credit('gift:' + m.gift, 0); } };
class Fail extends Error { constructor(s, m) { super(m); this.status = s; } }

// Saving and loading progress as a file. The reading, the checks and the adding are the app's own: app/srv-progress-file.js. Nothing leaves this page.
const ends = id => { const q = QUESTS.find(x => x.id === id), m = MANGA.find(x => x.id === id); return q ? Object.keys(q.endings) : m ? (m.pick ? m.pick.options.map(o => o.end) : ['read']) : ['talks', 'radio', 'news', 'briefs'].some(k => content.spoken[k]?.some(x => x.id === id)) ? ['done'] : []; };
const course = () => ({ stops: content.stations, kind: id => content.items.find(i => i.id === id)?.kind, story: id => content.journeys.some(j => j.id === id), ending: (id, e) => ends(id).includes(e) });
const rows = () => ({ cards: cards(), writing: Object.entries(db.writing).map(([item, w]) => ({ item, ...w })), journeys: Object.entries(db.journeys).map(([id, j]) => ({ id, last: 0, ...j })), scenes: Object.entries(db.scenes).flatMap(([id, e]) => Object.entries(e).map(([ending, times]) => ({ id, ending, times }))), settings: db.settings });
const put = p => { for (const c of p.cards) db.cards[c.item + '\n' + c.skill] = c; for (const { item, ...w } of p.writing) db.writing[item] = w; for (const { id, ...j } of p.journeys) db.journeys[id] = j; for (const s of p.scenes) (db.scenes[s.id] ??= {})[s.ending] = s.times; };
const drop = p => { for (const c of p.cards) delete db.cards[c.item + '\n' + c.skill]; for (const w of p.writing) delete db.writing[w.item]; for (const j of p.journeys) delete db.journeys[j.id]; for (const s of p.scenes) { delete db.scenes[s.id]?.[s.ending]; if (!Object.keys(db.scenes[s.id] || {}).length) delete db.scenes[s.id]; } };
const lastLoad = () => { const n = db.loads?.[0]; return n ? { id: n.id, ts: n.ts, from: n.from, new: n.new, better: n.better } : null; }, refuse = m => new Fail(400, m);
// All of it or none of it: if the browser has no room, everything goes back to how it was.
const whole = change => { const was = structuredClone(db); try { const r = change(); if (!save()) throw new Fail(507, 'This browser doesn\'t have room to keep that, so nothing has changed.'); return r; } catch (e) { db = was; throw e; } };
function loadFile(b) {
  const file = readProgress(b.file, refuse, DEMO_BYTES), add = addProgress(rows(), file, course()); if (b.check) return add.summary; if (db.loads?.some(n => n.id === b.id)) return { ok: true, again: true, last: lastLoad() }; if (!add.summary.changes) return { ok: true, summary: add.summary, last: lastLoad() };
  // A scene has no time of its own in the demo, so it's left out of what's compared when undoing.
  const note = noteOf(b.id, Date.now(), { ...add, put: { ...add.put, scenes: add.put.scenes.map(({ last, ...s }) => s) } }, marks());
  return whole(() => { put(add.put); Object.assign(db.settings, add.settings); db.brought = [...new Set([...marks(), ...add.marks])]; db.loads = [note, ...(db.loads || [])].slice(0, KEEP); return { ok: true, summary: add.summary, last: lastLoad() }; });
}
function undoLoad(b) {
  const n = db.loads?.[0]; if (!n || n.id !== b.id) throw new Fail(404, 'There\'s nothing to undo here any more.'); const back = undoProgress(rows(), n);
  return whole(() => { drop(back.drop); put(back.put); db.settings = back.settings; db.brought = marks().filter(m => !back.marks.includes(m)); db.loads = db.loads.slice(1); return { ok: true, stayed: back.stay, last: lastLoad() }; });
}
// Stamps, by the app's own rules. They're worked out from what's been done here, and kept, so none is ever lost. What came from a file earns none until it's done again.
function press() {
  const from = new Set(marks()), have = new Map(Object.entries(db.stamps ??= {})); db.met ??= Object.fromEntries(cards().filter(c => c.s !== 20).map(c => [c.item, c.last]));
  const got = earned(catalogue(content), {
    scenes: () => Object.entries(db.scenes).flatMap(([id, e]) => Object.keys(e).filter(x => !from.has(`s:${id}:${x}`)).map(ending => ({ id, ending }))), journeys: () => Object.entries(db.journeys).filter(([id]) => !from.has('j:' + id)).map(([id, j]) => ({ id, last: j.last })),
    exams: () => db.exams.map(({ level, ts, estimate }) => ({ level, ts, result: { estimate } })), writing: () => Object.entries(db.writing).filter(([item]) => !from.has('w:' + item)).map(([item, w]) => ({ item, ...w })), days: () => wallet().taps, met: () => new Map(Object.entries(db.met)),
  }, have, content); for (const r of got) db.stamps[r.id] = r.ts; return got;
}
const EARNS = new Set(['reviews', 'tap', 'writing', 'scenes', 'journeys', 'exam']);
// Before there's any progress here at all: is this a file that can be loaded? Gives back what's wrong, or nothing.
export const wrongWith = async text => { await files; try { readProgress(text, refuse, DEMO_BYTES); return null; } catch (e) { return e.message; } };
const API = {
  status: () => ({ user: { name: 'Guest' }, version: 'demo', signup: false, needsSetup: false }),
  content: () => content,
  state: () => press() && ({ now: Date.now(), stamps: db.stamps, ownStamps: { server: null, name: '', list: [], secret: 0 }, user: { name: 'Guest', owner: false, demo: '/#shuuten' }, // demo: where the full app is
    settings: db.settings, cards: cards(), progress: progress(content, cards(), Date.now()), wallet: wallet(), recall: { n: db.reviews.length, ok: db.reviews.filter(r => r[2] > 1).length }, reviews: db.reviews, journeys: db.journeys, scenes: db.scenes, watched: shape(db.watched || []), courseError: null, writing: db.writing, exams: db.exams, examInfo: Object.fromEntries(['N5', 'N4', 'N3', 'N2', 'N1'].map(l => [l, (exams[l] || []).reduce((a, x) => { const p = (a[x.paper] ??= {}); p[x.section] = (p[x.section] || 0) + 1; return a; }, {})])) }),
  reviews(b) {
    const out = new Map(), now = Date.now(), target = Math.min(.97, Math.max(.75, +db.settings.retention || .9));
    for (const r of [...b.reviews].sort((x, y) => x.ts - y.ts)) { const k = r.item + '\n' + r.skill, c = db.cards[k], ts = Math.max(Math.min(now, r.ts || now), c?.last || 0); if (!content.items.some(i => i.id === r.item)) continue; db.reviews.push([ts, c ? 0 : 1, r.rating]); db.cards[k] = { item: r.item, skill: r.skill, ...review(c, r.rating, ts, target) }; db.met ??= {}; db.met[r.item] ??= ts; out.set(k, db.cards[k]); }
    if (out.size && b.day) { tap(b.day); if (db.reviews.filter(r => dayOf(r[0]) === b.day).length >= GOAL) credit('goal:' + b.day, GOAL_POINTS); }
    return { cards: [...out.values()], wallet: wallet(), progress: progress(content, cards(), now) };
  },
  known(b) { const now = Date.now(); let n = 0; for (const i of b.items || []) if (!db.cards[i + '\nrecognise']) { db.cards[i + '\nrecognise'] = { item: i, skill: 'recognise', s: 20, d: 5, last: now, due: Math.round(now + (3 + Math.random() * 17) * DAY), reps: 1, lapses: 0, rating: 3 }; n++; } return { added: n }; },
  tap: b => { tap(b.day); return wallet(); },
  writing(b) { for (const { item, ...w } of b.rows || []) { db.writing[item] = w; done('w:' + item); } if (b.rows?.length && b.day) tap(b.day); return { wallet: wallet() }; },
  // What was watched, and how far: the real server's rules, kept on this device.
  watched(b) { const now = Date.now(), all = (db.watched ??= []), ids = new Set(); for (const r of (Array.isArray(b.rows) ? b.rows : []).map(r => rowOf(r, now)).filter(Boolean)) { ids.add(r.id); const k = all.findIndex(x => x.id === r.id && x.what === r.what); if (k < 0) all.push(r); else if (r.ts >= all[k].ts) all[k] = r; } return { now, watched: shape(all.filter(r => ids.has(r.id))) }; },
  scenes(b) { const s = (db.scenes[b.id] ??= {}); s[b.ending] = (s[b.ending] || 0) + 1; done(`s:${b.id}:${b.ending}`); credit(`scene:${b.id}:${b.ending}`, EARN.ending); if (b.day) tap(b.day); return { scenes: db.scenes, wallet: wallet() }; },
  buy(b) { const t = SHOP.find(x => x.id === b.id), w = wallet(); if (t.days && !w.owned.includes(t.id)) throw new Fail(400, `You'll get this after studying for ${t.days} days.`); if (!w.owned.includes(t.id) && t.price) { if (w.points < t.price) throw new Fail(400, `You need ${t.price - w.points} more points.`); credit('buy:' + t.id, -t.price); } db.settings[t.type] = t.id; return { wallet: wallet(), settings: db.settings }; },
  settings: b => Object.assign(db.settings, b),
  journeys(b) { const j = db.journeys[b.id], better = !j || b.score * Math.max(j.total, 1) >= j.best * Math.max(b.total, 1); db.journeys[b.id] = { best: better ? b.score : j.best, total: better ? b.total : j.total, times: (j?.times || 0) + 1, last: Date.now() }; done('j:' + b.id); return { ok: true }; },
  voices: () => ({ voices: [{ id: 0, name: 'Kakueki', credit: CREDITS, recorded: true }], listen: false }), // recorded: see tools/record-voice.mjs
  exam(b, url) { if (!b) return { questions: (exams[url.searchParams.get('level')] || []).map(strip) }; const ids = new Set(b.ids), r = grade(b.level, exams[b.level].filter(x => ids.has(x.id)), b.answers || {}); db.exams.unshift({ id: Date.now(), level: b.level, ts: Date.now(), seconds: b.seconds, right: r.right, count: r.count, estimate: r.estimate, missed: r.detail.filter(x => !x.ok).map(x => x.id) }); return r; },
  listening: async () => (await real(new URL('./listening/list.json', import.meta.url))).json(), // the speech model, in pieces: see tools/listening.mjs
  export: () => progressFile({ version: 'demo', ...rows(), scenes: db.scenes }),
  load: b => (b ? loadFile(b) : { last: lastLoad() }),
  'load/undo': undoLoad,
};
const files = Promise.all([file('content.json'), file('exams.json')]).then(x => { [content, exams] = x; }); let go; const ready = new Promise(r => { go = r; }); files.then(() => { if ((db = load())) go(); });
window.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === 'string' ? input : input.url, location.href);
  if (/^\/(anime|sounds)\//.test(url.pathname)) return real(new URL('./app' + url.pathname, import.meta.url), init);
  if (url.pathname.startsWith('/strokes/')) return real(new URL('./app' + url.pathname, import.meta.url));
  if (!url.pathname.startsWith('/api/')) return real(input, init);
  await ready; const name = url.pathname.slice(5), json = (x, status = 200) => new Response(JSON.stringify(x), { status, headers: { 'Content-Type': 'application/json' } });
  try { if (!Object.hasOwn(API, name)) throw new Fail(404, 'The demo leaves this out. The full app has it.'); const got = await API[name](init.body ? JSON.parse(init.body) : null, url), newStamps = init.body && EARNS.has(name) ? press() : []; if (init.body) save(); return json(newStamps.length ? { ...got, newStamps } : got); } catch (e) { return json({ error: e.message }, e.status || 500); }
};
export const reset = () => { try { for (const k of Object.keys(localStorage)) if (k === KEY || k.startsWith('kk-')) localStorage.removeItem(k); } catch {} };
