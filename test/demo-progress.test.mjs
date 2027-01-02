// The demo's own server, run outside a browser: saving and loading progress, with the demo's limits.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const DAY = 864e5, disk = async u => new Response(readFileSync(fileURLToPath(u))); let count = 0, full = false;
// Each call is a new browser, with a storage of its own.
async function browser(kept = {}, level = 'zero') {
  const store = new Map(Object.entries(kept)), sent = []; globalThis.localStorage = new Proxy({ getItem: k => store.get(k) ?? null, setItem: (k, v) => { if (full) throw new Error('full'); store.set(k, String(v)); }, removeItem: k => store.delete(k) }, {}); globalThis.location = { href: 'https://kakueki.app/demo/' }; globalThis.document = { addEventListener() {} };
  globalThis.window = { fetch: async (u, o) => { if (!String(u).startsWith('file:')) sent.push(String(u)); return disk(u, o); } }; const demo = await import('../demo/server.js?' + ++count), web = window.fetch, mine = globalThis.localStorage; if (!await demo.started()) await demo.begin(level);
  const ask = async (path, body) => { globalThis.localStorage = mine; const r = await web('https://kakueki.app/api/' + path, body ? { method: 'POST', body: JSON.stringify(body) } : {}); return { status: r.status, body: await r.json() }; }; return { ask, demo, sent, store };
}
const state = async b => { const { now, progress, ...s } = (await b.ask('state')).body; return s; }, tidy = s => ({ ...s, cards: [...s.cards].sort((a, b) => (a.item + a.skill < b.item + b.skill ? -1 : 1)) });
async function studied() {
  const b = await browser(), c = (await b.ask('content')).body, kana = c.stations[0].items, story = c.journeys[0].id, talk = c.spoken.talks[0].id, day = new Date().toISOString().slice(0, 10), now = Date.now();
  await b.ask('reviews', { reviews: kana.map((item, i) => ({ id: 'r' + i, item, skill: 'recognise', rating: 3, ts: now - i })), day }); await b.ask('writing', { rows: [{ item: kana[0], stage: 2, clean: 1, tries: 5, ts: now }], day }); await b.ask('journeys', { id: story, score: 3, total: 4 }); await b.ask('scenes', { id: talk, ending: 'done', day }); await b.ask('settings', { line: 'N5' }); return { b, c, kana, story, talk };
}
test('from one browser to another: everything learned arrives, once, and can be undone', async () => {
  const { b, kana, story, talk } = await studied(), text = JSON.stringify((await b.ask('export')).body), from = await state(b); assert.ok(!/Guest|hat|wallet":\[\{/.test(text)); assert.deepEqual(JSON.parse(text).reviews, []);
  const n = await browser({}, 'file'); assert.equal(await n.demo.wrongWith(text), null); const was = await state(n), look = (await n.ask('load', { file: text, check: true })).body; assert.deepEqual(look.new, { words: kana.length, writing: 1, stories: 2 }); assert.equal(look.stops.after, 1); assert.deepEqual(await state(n), was);
  await n.ask('load', { id: 'demo-load-1', file: text }); const s = await state(n); assert.deepEqual(tidy(s).cards, tidy(from).cards); assert.equal(s.writing[kana[0]].stage, 2); assert.equal(s.journeys[story].best, 3); assert.equal(s.scenes[talk].done, 1); assert.equal(s.settings.line, 'N5'); assert.equal(s.wallet.points, 0);
  assert.equal((await n.ask('load', { id: 'demo-load-2', file: text })).body.summary.changes, false); assert.deepEqual(await state(n), s); await n.ask('journeys', { id: story, score: 1, total: 4 }); assert.equal((await state(n)).wallet.points, 30, 'done here, so it counts here');
  assert.equal((await n.ask('load/undo', { id: 'demo-load-1' })).body.stayed, 1); const back = await state(n); assert.deepEqual([back.cards, back.writing, back.scenes, back.settings, Object.keys(back.journeys)], [[], {}, {}, was.settings, [story]]); assert.deepEqual([...b.sent, ...n.sent], [], 'nothing leaves the page');
});
test('a file from a full server brings only what the demo has, and says what stays behind', async () => {
  const b = await browser({}, 'file'), c = (await b.ask('content')).body, now = Date.now(), card = item => ({ item, skill: 'recognise', s: 9, d: 5, last: now - DAY, due: now + DAY, reps: 3, lapses: 0, rating: 3 }), file = { app: 'Kakueki', format: 1, version: '9', exported: new Date(now).toISOString(), settings: { level: 'N1', line: 'N1', hat: 'crown' }, cards: [card(c.stations[0].items[0]), card('v:経済:けいざい'), card('v:政治:せいじ')], reviews: [{ id: 'a' }], journeys: [{ id: 'elsewhere', best: 1, total: 1, times: 1, last: now }], exams: [{}], scenes: { 'manga-n1-x': { read: 1 } }, writing: [], wallet: [{ key: 'buy:crown' }] };
  const r = (await b.ask('load', { id: 'demo-load-3', file: JSON.stringify(file) })).body.summary; assert.deepEqual(r.new, { words: 1, writing: 0, stories: 0 }); assert.deepEqual(r.left, { words: 2, writing: 0, stories: 2, answers: 1, tests: 1, shop: true }); const s = await state(b); assert.deepEqual([s.cards.length, s.settings.line, s.settings.hat, s.wallet.owned, s.exams], [1, undefined, undefined, [], []]);
});
test('wrong, edited and big files change nothing, and neither does a full browser', async () => {
  const { b } = await studied(), text = JSON.stringify((await b.ask('export')).body), n = await browser(), was = await state(n), bad = [['hello', /isn't a progress file/], [text.slice(0, -4), /damaged or has been edited/], [text.replace('"format":1', '"format":2'), /newer version/], [text.replace(/"s":[\d.]+/, '"s":-1'), /damaged/], [text + ' '.repeat(5e6), /up to 5 MB/]];
  for (const [file, why] of bad) { const r = await n.ask('load', { id: 'demo-load-4', file }); assert.equal(r.status, 400); assert.match(r.body.error, why); assert.match(await n.demo.wrongWith(file), why); } assert.deepEqual(await state(n), was);
  full = true; const r = await n.ask('load', { id: 'demo-load-5', file: text }); full = false; assert.equal(r.status, 507); assert.match(r.body.error, /room/); assert.deepEqual(await state(n), was);
});
test('progress from before this could be saved still opens, and the old kind of file still loads', async () => {
  const { b, story } = await studied(), old = JSON.parse(b.store.get('kakueki-demo-2')); for (const j of Object.values(old.journeys)) delete j.last; const again = await browser({ 'kakueki-demo-2': JSON.stringify(old) }), from = await state(again); assert.equal(from.journeys[story].best, 3);
  for (const text of [JSON.stringify((await again.ask('export')).body), JSON.stringify(old, null, 2)]) { const n = await browser({}, 'file'); await n.ask('load', { id: 'demo-load-6', file: text }); const s = await state(n); assert.equal(s.cards.length, from.cards.length); assert.equal(s.journeys[story].best, 3); }
});
