// The demo's stand-in for a Kakueki server. It answers the app's requests inside the page, and keeps progress on this device only.
import { review } from './app/srv-fsrs.js';
import { progress } from './app/srv-progress.js';
import { strip, grade } from './app/srv-exam.js';
import { rowOf, shape } from './app/watched-rules.js';
import { CREDITS } from './app/cast.js';
import { EARN, SHOP, MILESTONES, GOAL, GOAL_POINTS } from './app/shop.js';

const KEY = 'kakueki-demo-2', DAY = 864e5, real = window.fetch.bind(window), pad = n => String(n).padStart(2, '0'), dayOf = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const file = async f => (await real(new URL('./app/' + f, import.meta.url))).json(); let content, exams, db;
// The first version of the demo came with made-up progress, so that's cleared away.
// The voice starts on. An earlier version of the demo switched it off for everyone, so that is undone once; after that, whatever the person chooses is kept.
try { localStorage.removeItem('kakueki-demo-1'); if (!localStorage.getItem('kk-demo-voice')) { localStorage.removeItem('kk-mute'); localStorage.setItem('kk-demo-voice', '1'); } } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch {} };
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };

// Everyone starts with nothing on record. Saying what you know already only marks those stops as known, the way the real app's level check does.
const KNOWS = { zero: () => false, hiragana: s => s.line === 'KANA' && s.items.every(id => content.items.find(i => i.id === id)?.script === 'hiragana'), kana: s => s.line === 'KANA', some: (s, n, half) => s.line === 'KANA' || (s.line === 'N5' && n < half), n5: s => ['KANA', 'N5'].includes(s.line) };
export const started = async () => { await files; return !!load(); };
export async function begin(level) {
  await files; const n5 = content.stations.filter(s => s.line === 'N5');
  db = { cards: {}, reviews: [], wallet: {}, journeys: {}, scenes: {}, writing: {}, exams: [], settings: { tour: true, level: 'N5', line: { zero: 'KANA', hiragana: 'KANA', n5: 'EK' }[level] || 'N5', course: content.course.version } };
  API.known({ items: content.stations.filter(s => KNOWS[level](s, n5.indexOf(s), n5.length / 2)).flatMap(s => s.items) }); save(); go();
}
const cards = () => Object.values(db.cards), credit = (k, n) => { if (!(k in db.wallet)) db.wallet[k] = n; };
const wallet = () => { const w = Object.entries(db.wallet), keys = p => w.filter(([k]) => p.test(k)).map(([k]) => k.split(':')[1]); return { points: db.reviews.length * EARN.answer + Object.keys(db.journeys).length * EARN.journey + db.exams.length * EARN.exam + w.reduce((a, [, n]) => a + n, 0), owned: keys(/^(buy|gift):/), goals: keys(/^goal:/), taps: keys(/^tap:/) }; };
const tap = day => { credit('tap:' + day, EARN.tap); const n = wallet().taps.length; for (const m of MILESTONES) if (n >= m.days) { credit('streak:' + m.days, m.points); if (m.gift) credit('gift:' + m.gift, 0); } };
class Fail extends Error { constructor(s, m) { super(m); this.status = s; } }
const API = {
  status: () => ({ user: { name: 'Guest' }, version: 'demo', signup: false, needsSetup: false }),
  content: () => content,
  state: () => ({ now: Date.now(), user: { name: 'Guest', owner: false }, settings: db.settings, cards: cards(), progress: progress(content, cards(), Date.now()), wallet: wallet(), recall: { n: db.reviews.length, ok: db.reviews.filter(r => r[2] > 1).length }, reviews: db.reviews, journeys: db.journeys, scenes: db.scenes, watched: shape(db.watched || []), courseError: null, writing: db.writing, exams: db.exams, examInfo: Object.fromEntries(['N5', 'N4', 'N3', 'N2', 'N1'].map(l => [l, (exams[l] || []).reduce((a, x) => { const p = (a[x.paper] ??= {}); p[x.section] = (p[x.section] || 0) + 1; return a; }, {})])) }),
  reviews(b) {
    const out = new Map(), now = Date.now(), target = Math.min(.97, Math.max(.75, +db.settings.retention || .9));
    for (const r of [...b.reviews].sort((x, y) => x.ts - y.ts)) { const k = r.item + '\n' + r.skill, c = db.cards[k], ts = Math.max(Math.min(now, r.ts || now), c?.last || 0); if (!content.items.some(i => i.id === r.item)) continue; db.reviews.push([ts, c ? 0 : 1, r.rating]); db.cards[k] = { item: r.item, skill: r.skill, ...review(c, r.rating, ts, target) }; out.set(k, db.cards[k]); }
    if (out.size && b.day) { tap(b.day); if (db.reviews.filter(r => dayOf(r[0]) === b.day).length >= GOAL) credit('goal:' + b.day, GOAL_POINTS); }
    return { cards: [...out.values()], wallet: wallet(), progress: progress(content, cards(), now) };
  },
  known(b) { const now = Date.now(); let n = 0; for (const i of b.items || []) if (!db.cards[i + '\nrecognise']) { db.cards[i + '\nrecognise'] = { item: i, skill: 'recognise', s: 20, d: 5, last: now, due: Math.round(now + (3 + Math.random() * 17) * DAY), reps: 1, lapses: 0, rating: 3 }; n++; } return { added: n }; },
  tap: b => { tap(b.day); return wallet(); },
  writing(b) { for (const { item, ...w } of b.rows || []) db.writing[item] = w; if (b.rows?.length && b.day) tap(b.day); return { wallet: wallet() }; },
  // What was watched, and how far: the real server's rules, kept on this device.
  watched(b) { const now = Date.now(), all = (db.watched ??= []), ids = new Set(); for (const r of (Array.isArray(b.rows) ? b.rows : []).map(r => rowOf(r, now)).filter(Boolean)) { ids.add(r.id); const k = all.findIndex(x => x.id === r.id && x.what === r.what); if (k < 0) all.push(r); else if (r.ts >= all[k].ts) all[k] = r; } return { now, watched: shape(all.filter(r => ids.has(r.id))) }; },
  scenes(b) { const s = (db.scenes[b.id] ??= {}); s[b.ending] = (s[b.ending] || 0) + 1; credit(`scene:${b.id}:${b.ending}`, EARN.ending); if (b.day) tap(b.day); return { scenes: db.scenes, wallet: wallet() }; },
  buy(b) { const t = SHOP.find(x => x.id === b.id), w = wallet(); if (t.days && !w.owned.includes(t.id)) throw new Fail(400, `You'll get this after studying for ${t.days} days.`); if (!w.owned.includes(t.id) && t.price) { if (w.points < t.price) throw new Fail(400, `You need ${t.price - w.points} more points.`); credit('buy:' + t.id, -t.price); } db.settings[t.type] = t.id; return { wallet: wallet(), settings: db.settings }; },
  settings: b => Object.assign(db.settings, b),
  journeys(b) { const j = db.journeys[b.id], better = !j || b.score * Math.max(j.total, 1) >= j.best * Math.max(b.total, 1); db.journeys[b.id] = { best: better ? b.score : j.best, total: better ? b.total : j.total, times: (j?.times || 0) + 1 }; return { ok: true }; },
  voices: () => ({ voices: [{ id: 0, name: 'Kakueki', credit: CREDITS, recorded: true }], listen: false }), // recorded: see tools/record-voice.mjs
  exam(b, url) { if (!b) return { questions: (exams[url.searchParams.get('level')] || []).map(strip) }; const ids = new Set(b.ids), r = grade(b.level, exams[b.level].filter(x => ids.has(x.id)), b.answers || {}); db.exams.unshift({ id: Date.now(), level: b.level, ts: Date.now(), seconds: b.seconds, right: r.right, count: r.count, estimate: r.estimate, missed: r.detail.filter(x => !x.ok).map(x => x.id) }); return r; },
  listening: async () => (await real(new URL('./listening/list.json', import.meta.url))).json(), // the speech model, in pieces: see tools/listening.mjs
  export: () => db,
};
const files = Promise.all([file('content.json'), file('exams.json')]).then(x => { [content, exams] = x; }); let go; const ready = new Promise(r => { go = r; }); files.then(() => { if ((db = load())) go(); });
window.fetch = async (input, init = {}) => {
  const url = new URL(typeof input === 'string' ? input : input.url, location.href);
  if (/^\/(anime|sounds)\//.test(url.pathname)) return real(new URL('./app' + url.pathname, import.meta.url), init);
  if (url.pathname.startsWith('/strokes/')) return real(new URL('./app' + url.pathname, import.meta.url));
  if (!url.pathname.startsWith('/api/')) return real(input, init);
  await ready; const name = url.pathname.slice(5), json = (x, status = 200) => new Response(JSON.stringify(x), { status, headers: { 'Content-Type': 'application/json' } });
  try { if (!Object.hasOwn(API, name)) throw new Fail(404, 'The demo leaves this out. The full app has it.'); const out = json(await API[name](init.body ? JSON.parse(init.body) : null, url)); if (init.body) save(); return out; } catch (e) { return json({ error: e.message }, e.status || 500); }
};
document.addEventListener('click', e => { const a = e.target.closest?.('a[href^="/api/export"]'); if (!a) return; e.preventDefault(); const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' })); l.download = 'kakueki-demo.json'; l.click(); }, true);
export const reset = () => { try { for (const k of Object.keys(localStorage)) if (k === KEY || k.startsWith('kk-')) localStorage.removeItem(k); } catch {} };
