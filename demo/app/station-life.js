// What everybody at My Station does all day. No drawing and no clock of its own: give it a date and it works out the whole day, the same way every time,
// so it doesn't matter when the page was opened, or whether it was open at all. station.js shows it. Imports nothing, so it's easy to test.
//
//   const day = dayPlan('2027-01-01');      everyone's day, from four in the morning until four the next
//   whereIs(day, 'mimi', 745)               what Mimi is doing at 12:25: { do, at, x, y, … }, or { off: 'train' } when they're away
//   rejoin(day, 'mimi', { x, y }, 747)      how someone who stopped to talk gets back to their day
//
// Times are minutes since midnight, so a day runs from 240 to 1680. Places are in the units of the picture, 2400 across.
export const WIDTH = 2400, START = 240, END = 1680;

// ---- the place ----
// Where someone can stand or sit: [across, down, what it's called]. Further down is nearer to you.
const S = (at, ...list) => list.map(([x, y]) => ({ x, y, at }));
export const SPOTS = {
  bench: S('bench', [1470, 332], [1532, 332], [1743, 332], [1807, 332]), townbench: S('townbench', [608, 334], [670, 334]),
  table: S('table', [1296, 346], [1238, 354]), order: S('kiosk', [1080, 348]), counter: S('counter', [1142, 322]), vending: S('vending', [1354, 342]),
  platform: S('platform', [1596, 352], [1870, 352], [2128, 350], [2190, 358]),
  edge: S('platform', [1662, 340], [1934, 340], [2064, 340]), gates: S('gates', [838, 350], [900, 362]), booth: S('gates', [960, 334]), board: S('board', [1020, 344]),
  tree: S('tree', [544, 350], [734, 352]), street: S('street', [264, 352], [480, 358]), dinerfront: S('dinerfront', [376, 344]), garden: S('garden', [202, 342]), plug: S('plug', [1010, 336]), cushion: S('cushion', [786, 338]),
};
export const DOORS = { home: { x: 138, y: 326 }, diner: { x: 418, y: 326 }, office: { x: 764, y: 326 } };
// Where decorations can stand, clear of everybody's spots and every door. x is the middle and y the bottom edge (for the sky, the top), and w is the most they can be across.
export const PLACES = [
  { id: 'street-1', kind: 'street', x: 320, y: 352, w: 56 }, { id: 'street-2', kind: 'street', x: 60, y: 352, w: 56 }, { id: 'wall-1', kind: 'wall', x: 764, y: 236, w: 50 }, { id: 'wall-2', kind: 'wall', x: 985, y: 262, w: 44 },
  { id: 'counter-1', kind: 'counter', x: 1106, y: 302, w: 28 }, { id: 'sky-1', kind: 'sky', x: 1335, y: 156, w: 60 }, { id: 'sky-2', kind: 'sky', x: 1640, y: 156, w: 60 }, { id: 'sky-3', kind: 'sky', x: 1900, y: 156, w: 60 },
  { id: 'platform-1', kind: 'platform', x: 2000, y: 330, w: 50 }, { id: 'platform-2', kind: 'platform', x: 2255, y: 330, w: 60 }, { id: 'event', kind: 'platform', x: 2340, y: 336, w: 110 },
];
// Something extra that people can join, such as a noodle counter or a small concert: { id, place, from, to, en }. Its place is one of PLACES, from and to are minutes of the day, and en finishes "Mimi is …".
// Two or three people at a time stand by it. Give the list to dayPlan, and whoever has time drops in.
const BESIDE = { 'street-1': [264, 376], event: [2252, 2190] };

// Trains are 670 long and stop here. The doors swap ends with the way the train is going.
export const TRAIN = { x: 1440, w: 670, y: 310 }, trainDoors = dir => (dir > 0 ? [158, 443] : [227, 512]).map(d => TRAIN.x + d);

// ---- chance that's the same every time ----
export function dice(text) { let a = 2166136261; for (const c of text) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const between = (r, a, b) => a + r() * (b - a), one = (r, l) => l[r() * l.length | 0];
function weighted(r, table) { let n = table.reduce((a, [, w]) => a + w, 0) * r(); for (const [k, w] of table) if ((n -= w) < 0) return k; return table.at(-1)[0]; }

// ---- the clock ----
export const clock = d => { const m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60 + d.getMilliseconds() / 60000; return m < START ? m + 1440 : m; };
// The small hours still belong to the day before.
export const dayKey = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() - (d.getHours() < 4 ? 1 : 0), 12); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
export const seasonOf = key => { const m = +key.slice(5, 7); return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter'; };
export const partOf = m => (m < 300 || m >= 1320 ? 'night' : m < 660 ? 'morning' : m < 1020 ? 'day' : 'evening');
const weekday = key => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d, 12).getDay(); };

// ---- trains ----
// One track, with trains going each way in turn. They stop for most of a minute.
export const DWELL = .8;
export function timetable(key) {
  const r = dice('trains' + key), out = []; let m = 311 + r() * 3, n = 0;
  while (m < 1455) {
    const h = m / 60 | 0, gap = h < 6 || h >= 22 ? [8, 11] : h < 9 || (h >= 17 && h < 20) ? [3.2, 4.4] : [4.4, 6.4];
    out.push({ n, arr: m, dep: m + DWELL, dir: n % 2 ? -1 : 1, kind: n % 5 === 2 ? 'express' : n % 5 === 4 ? 'semi' : 'local' }); n++; m += between(r, ...gap);
  }
  return out;
}

// ---- who lives here ----
// speed is units a second. home is where they spend the night. Everything else about them is in station-people.js.
const SPEED = { mike: 46, penda: 34, ponkotsu: 26, maimai: 7, mimi: 62, kumada: 38, akari: 48, sato: 50, nao: 46, haruko: 26, haru: 54, sora: 66 };
export const WHO = Object.keys(SPEED);
// What each thing is done with: [the places for it, shortest, longest]. A list of places is tried in order.
const DO = {
  sit: [['bench', 'townbench'], 2, 7], nap: [['bench'], 4, 11], read: [['bench', 'townbench'], 3, 9], stand: [['platform'], .7, 2.5], watch: [['edge', 'platform'], 1.5, 5], phone: [['platform', 'bench'], 1, 4], music: [['bench', 'platform'], 2, 6],
  eat: [['table', 'bench', 'townbench'], 2.5, 6], drink: [['bench', 'table', 'townbench'], 2, 5], order: [['order'], .4, .9], vend: [['vending'], .3, .6], board: [['board'], .5, 1.4], greet: [['gates'], 1.5, 5], tickets: [['booth'], 3, 9], point: [['edge'], .8, 2],
  sweep: [['gates', 'platform', 'street'], 1, 3.5], stroll: [['street', 'tree'], .6, 2], tree: [['tree'], 1, 4], play: [['tree', 'street'], .6, 2.2], garden: [['garden'], 2, 6], front: [['dinerfront'], 1.5, 4], towntalk: [['townbench', 'street'], 2, 5], charge: [['plug'], 5, 14], sunbathe: [['cushion'], 6, 18], knit: [['townbench', 'bench'], 4, 9], stretch: [['tree', 'platform'], .6, 1.5],
};
const QUIET = new Set(['sit', 'read', 'stand', 'watch', 'phone', 'eat', 'drink', 'tree', 'greet', 'tickets', 'garden', 'front', 'knit', 'sweep', 'play', 'music']); // what someone may look up from to have a chat
// What each person likes to buy, by season where it matters.
const FOOD = { mike: ['onigiri', 'sakana'], penda: ['coffee', 'sando'], mimi: ['purin', 'sando'], kumada: ['bento', 'nikuman', 'onigiri', 'melonpan'], akari: ['coffee', 'onigiri'], sato: ['coffee', 'sando'], haruko: ['ocha'], haru: ['melonpan', 'nikuman'], sora: ['gyunyu', 'melonpan'], maimai: ['hakusai'], nao: ['coffee'] };
const DRINKS = new Set(['coffee', 'ocha', 'mizu', 'gyunyu']);
const snack = (id, r, season, m) => { const l = [...(FOOD[id] || ['ocha'])]; if (season === 'summer' && m > 660 && ['haru', 'sora', 'mimi', 'kumada'].includes(id)) l.push('ice', 'ice'); if (season === 'winter' && ['haru', 'mimi', 'sato', 'akari'].includes(id)) l.push('nikuman'); return one(r, l); };

// The fixed points of a day. { at, go } leaves, by a door or by train, until back. { at, stay, to } keeps to one place. Between them they do what they like.
function routine(id, r, off, season) {
  const a = (x, y) => between(r, x, y), done = Infinity, hot = season === 'summer';
  switch (id) {
    case 'mike': return { from: 'cushion', plan: [{ at: 240, stay: 'sleep', to: a(296, 303) }, { at: a(700, 730), go: 'diner', back: a(745, 765) }, { at: a(1120, 1140), go: 'office', back: a(1160, 1180) }, { at: a(1462, 1466), stay: 'sleep', to: END }],
      like: m => (m < 330 ? [['sweep', 3], ['greet', 2]] : m < 570 ? [['greet', 5], ['point', 3], ['sweep', 1], ['buy', m > 420 ? 1 : 0]] : m < 840 ? [['greet', 2], ['point', 2], ['sweep', 2], ['stroll', 1], ['buy', 1]] : m < 960 ? [['sunbathe', 4], ['sit', 1], ['point', 1]] : m < 1260 ? [['greet', 4], ['point', 3], ['board', 1], ['buy', 1]] : [['point', 2], ['sweep', 2], ['sit', 2], ['greet', 2]]) };
    case 'penda': return off ? { from: 'away', plan: [{ at: 240, go: 'train', back: a(640, 740) }, { at: a(850, 960), go: 'train', back: done }], like: () => [['read', 3], ['watch', 3], ['buy', 2], ['sit', 2]] }
      : { from: 'away', plan: [{ at: 240, go: 'train', back: a(455, 475) }, { at: a(492, 505), go: 'office', back: a(615, 635) }, { at: a(646, 655), go: 'office', back: a(722, 735) }, { at: a(775, 785), go: 'office', back: a(900, 915) }, { at: a(928, 938), go: 'office', back: a(1095, 1150) }, { at: a(1175, 1230), go: 'train', back: done }], like: m => [['buy', 4], ['sit', 2], ['read', 1], ['watch', 1], ['board', 1]] };
    case 'ponkotsu': return { from: 'plug', plan: [{ at: 240, stay: 'charge', to: a(305, 312) }, { at: a(1470, 1474), stay: 'charge', to: END }], like: m => [['tickets', 7], ['sweep', 2], ['board', 1], ['point', 1], ['charge', m > 760 && m < 860 ? 4 : .4]] };
    case 'maimai': return { from: 'away', plan: [{ at: 240, go: 'train', back: a(380, 440) }, ...(r() < .4 ? [{ at: a(660, 760), go: 'train', only: 'express', back: a(900, 960) }] : []), { at: a(1170, 1260), go: 'train', only: 'express', back: done }], like: () => [['watch', 6], ['nap', 1]] };
    case 'mimi': return { from: 'away', plan: [{ at: 240, go: 'train', back: a(366, 376) }, { at: a(388, 392), stay: 'shop', to: a(896, 902) }, { at: a(985, 1080), go: 'train', back: done }], like: () => [['buy', 2], ['towntalk', 2], ['phone', 2], ['stroll', 1], ['sit', 1], ['watch', 1], ['tree', 1]] };
    case 'kumada': return { from: 'home', plan: [{ at: 240, go: 'home', back: a(600, 680) }, { at: a(770, 800), go: 'diner', back: a(830, 850) }, { at: a(882, 888), stay: 'shop', to: a(1290, 1296) }, { at: a(1310, 1330), go: 'home', back: done }], like: m => [['buy', 4], ['knit', 4], ['tree', 1], ['stretch', 1], ['sit', 1], ['garden', 1]] };
    case 'akari': return { from: 'away', plan: [{ at: 240, go: 'train', back: a(428, 440) }, { at: a(462, 474), go: 'train', back: a(640, 655) }, { at: a(700, 715), go: 'train', back: a(852, 872) }, { at: a(905, 920), go: 'train', back: a(1085, 1105) }, ...(r() < .5 ? [{ at: a(1140, 1160), go: 'train', back: a(1290, 1310) }, { at: a(1335, 1360), go: 'train', back: done }] : [{ at: a(1140, 1160), go: 'train', back: done }])], like: () => [['buy', 3], ['watch', 3], ['stretch', 1], ['sit', 2], ['board', 1], ['stroll', .5]] };
    case 'sato': { const eve = { at: a(1288, 1291), go: 'home', back: done }; return off ? { from: 'home', plan: [{ at: 240, go: 'home', back: a(560, 600) }, { at: a(660, 690), go: 'home', back: a(800, 830) }, { at: a(900, 950), go: 'diner', back: 1283 }, eve], like: () => [['garden', 3], ['stroll', 2], ['tree', 2], ['towntalk', 2], ['read', 1], ['buy', 1]] }
      : { from: 'home', plan: [{ at: 240, go: 'home', back: a(448, 456) }, { at: a(474, 484), go: 'train', back: a(1080, 1115) }, { at: a(1128, 1140), go: 'diner', back: 1283 }, eve], like: () => [['buy', 3], ['phone', 2], ['board', 1], ['stand', 2], ['sit', 1]] }; }
    case 'nao': return { from: 'home', plan: [{ at: 240, go: 'home', back: a(530, 545) }, { at: a(562, 575), go: 'diner', back: a(640, 648) }, { at: a(660, 668), go: 'diner', back: a(860, 875) }, { at: a(925, 940), go: 'diner', back: a(1010, 1018) }, { at: a(1030, 1040), go: 'diner', back: 1282 }, { at: a(1288, 1291), go: 'home', back: done }], like: m => [['front', m > 1200 ? 9 : 4], ['garden', 1], ['buy', m < 1200 ? 1 : 0], ['stroll', 1], ['towntalk', 1]] };
    case 'haruko': return { from: 'home', plan: [{ at: 240, go: 'home', back: a(375, 395) }, { at: a(480, 500), go: 'home', back: a(560, 590) }, { at: a(625, 640), go: 'train', back: a(790, 820) }, { at: a(850, 865), go: hot ? 'diner' : 'home', back: a(930, 950) }, { at: a(1010, 1040), go: 'home', back: done }], like: m => [['garden', 3], ['sit', 2], ['tree', 3], ['stroll', 2], ['buy', 2], ['towntalk', 2]] };
    case 'haru': return off ? { from: 'home', plan: [{ at: 240, go: 'home', back: a(660, 720) }, { at: a(770, 800), go: 'train', back: a(1020, 1080) }, { at: a(1230, 1290), go: 'home', back: done }], like: () => [['music', 3], ['buy', 3], ['phone', 2], ['sit', 1], ['stroll', 1]] }
      : { from: 'home', plan: [{ at: 240, go: 'home', back: a(470, 486) }, { at: a(488, 496), go: 'train', back: a(965, 1010) }, { at: a(1120, 1180), go: 'home', back: done }], like: () => [['music', 3], ['buy', 3], ['phone', 2], ['sit', 1], ['stroll', 1], ['towntalk', 1]] };
    default: return off ? { from: 'home', plan: [{ at: 240, go: 'home', back: a(540, 580) }, { at: a(690, 715), go: 'home', back: a(780, 810) }, { at: a(1015, 1019), go: 'home', back: done }], like: () => [['play', 6], ['tree', 2], ['buy', 1], ['watch', 2], ['sweep', .5]] }
      : { from: 'home', plan: [{ at: 240, go: 'home', back: a(436, 444) }, { at: a(450, 458), go: 'train', back: a(905, 920) }, { at: a(1015, 1019), go: 'home', back: done }], like: () => [['play', 6], ['tree', 2], ['buy', 1], ['watch', 2], ['towntalk', 1]] };
  }
}

const far = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 1.5), walkTime = (id, a, b) => (far(a, b) > 1 ? Math.max(.012, far(a, b) / SPEED[id] / 60) : 0);
const ROOM = 57; // how much space someone takes up, so that every face can be seen and tapped

// ---- a whole day ----
// Everyone is moved on in turn, always whoever is free first, so each choice can see where the others already are.
const kept = new Map();
export function dayPlan(date, extras = []) {
  const key = date, name = date + JSON.stringify(extras); if (kept.has(name)) return kept.get(name); if (kept.size > 60) kept.clear();
  const season = seasonOf(key), off = [0, 6].includes(weekday(key)) || /-(01-0[1-3]|12-(29|3[01]))$/.test(key), trains = timetable(key).map(t => ({ ...t, got: 0, board: 0 })), people = {}; let booked = [];
  const free = (p, from, to, me) => !booked.some(b => b.id !== me && b.from < to && b.to > from && Math.abs(b.x - p.x) < ROOM);
  const all = WHO.map(id => {
    const r = dice(`${id} ${key}`), { from, plan, like } = routine(id, r, off, season), q = { id, r, plan, like, segs: [], free: START, next: [], met: {} };
    Object.assign(q, from === 'away' ? { x: trainDoors(1)[0], y: TRAIN.y } : DOORS[from] || SPOTS[from][0]); people[id] = q; return q;
  });
  const put = (q, seg) => { if (seg.to > seg.from) q.segs.push(seg); q.free = Math.max(q.free, seg.to); };
  const walk = (q, to, t, more = {}) => { const ms = walkTime(q.id, q, to); if (far(q, to) > 1) put(q, { do: 'walk', from: t, to: t + ms, x: q.x, y: q.y, x2: to.x, y2: to.y, at: to.at, ...more }); q.x = to.x; q.y = to.y; q.at = to.at; return Math.max(t, q.free); };
  const stay = (q, what, t, to, more = {}) => { put(q, { do: what, from: t, to, x: q.x, y: q.y, at: q.at, ...more }); booked.push({ id: q.id, x: q.x, y: q.y, from: t, to }); };
  // The best free spot of a kind: near, but not always the nearest.
  const spot = (q, kinds, t, ms) => { for (const k of kinds) { const l = SPOTS[k].filter(s => { const w = t + walkTime(q.id, q, s); return free(s, w, w + ms, q.id); }).map(s => [s, far(q, s) * between(q.r, .7, 1.6)]).sort((a, b) => a[1] - b[1]); if (l.length) return l[0][0]; } return null; };
  // Until there's something else to do. Somewhere with room, so nobody stands on anybody.
  const linger = (q, t, to) => { const here = free(q, t, to, q.id) && q.y > 328 && SPOTS[q.at] !== SPOTS.order && !Object.values(DOORS).some(d => Math.abs(d.x - q.x) < 30), s = here ? null : spot(q, q.x < 900 ? ['street', 'tree', 'gates', 'platform'] : ['platform', 'gates', 'street'], t, to - t); if (s) t = walk(q, s, t); stay(q, 'stand', t, Math.max(t + .05, to)); };

  // Leaving by train: wait on the platform, get on through a door, and come back on another train.
  function ride(q, o) {
    const dir = q.r() < .5 ? 1 : -1, fast = o.only; let t = q.free;
    if (o.at === START) return arrive(q, o, t); // they live down the line, and the day starts without them
    for (const T of trains) {
      if (T.arr < t + .15 || (fast && T.kind !== fast) || (!fast && T.dir !== dir && T.arr < 1380)) continue;
      const doors = trainDoors(T.dir), door = doors[T.board % 2], marks = SPOTS.platform.concat(SPOTS.edge).filter(s => Math.abs(s.x - door) < (q.id === 'maimai' ? 75 : 130)).sort((a, b) => Math.abs(a.x - door) - Math.abs(b.x - door)), m = marks.find(s => { const w = t + walkTime(q.id, q, s); return w < T.arr && free(s, w, T.arr + .6, q.id); });
      if (!m) continue; const go = T.arr + .16 + T.board * .05, on = go + walkTime(q.id, m, { x: door, y: TRAIN.y }); if (on > T.dep - .06) continue;
      T.board++; if (T.arr - t > 9) { // plenty of time for something else first
        const ms = T.arr - t - 1 - walkTime(q.id, q, m) * 1.5; if (ms > 2 && q.id !== 'maimai') { const s = spot(q, ['bench'], t, ms); if (s && T.arr - 1 - walkTime(q.id, s, m) > t + walkTime(q.id, q, s)) { t = walk(q, s, t); stay(q, 'sit', t, T.arr - .8 - walkTime(q.id, s, m)); t = q.free; } }
      }
      t = walk(q, m, t); stay(q, 'wait', t, go, { train: T.n }); walk(q, { x: door, y: TRAIN.y, at: 'door' }, go, { onto: T.n }); return arrive(q, o, q.free, T.dir);
    }
    Object.assign(q, { plan: [] }); leave(q, { go: 'office', back: Infinity }); // the last train has gone, and the station has a spare futon
  }
  function arrive(q, o, t, dir = 0) {
    const T = trains.find(x => x.arr >= o.back && x.dir !== dir && x.got < 6); if (!T) return put(q, { off: 'train', from: t, to: END, x: q.x, y: q.y });
    const door = trainDoors(T.dir)[T.got % 2], out = T.arr + .15 + T.got++ * .06; put(q, { off: 'train', from: t, to: out, x: q.x, y: q.y, back: T.n }); Object.assign(q, { x: door, y: TRAIN.y, at: 'door' });
    const s = spot(q, ['platform'], out, .3) || SPOTS.platform[3]; walk(q, s, out, { offof: T.n });
  }
  function leave(q, o) { const d = DOORS[o.go]; let t = q.free; if (o.at !== START) t = walk(q, { ...d, at: o.go }, t, { to: q.free + walkTime(q.id, q, d) }); else Object.assign(q, d); const back = o.back === Infinity ? END : Math.max(t + 1, Math.min(END, o.back)); put(q, { off: o.go, from: t, to: back, x: d.x, y: d.y }); q.at = o.go; }
  // Keeping the kiosk, or a night's sleep.
  function settle(q, o) {
    const s = o.stay === 'shop' ? SPOTS.counter[0] : SPOTS[o.stay === 'charge' ? 'plug' : 'cushion'][0]; let t = q.free;
    if (o.stay === 'shop') { const busy = booked.find(b => b.x === s.x && b.y === s.y && b.to > t && b.id !== q.id); if (busy && busy.to > t + walkTime(q.id, q, s)) { linger(q, t, busy.to - walkTime(q.id, q, s) + .1); t = q.free; } }
    t = walk(q, s, t); if (o.stay !== 'shop') return stay(q, o.stay, t, Math.max(t + .1, o.to));
    booked.push({ id: q.id, x: s.x, y: s.y, from: t, to: o.to }); while (t < o.to - .01) { const e = Math.min(o.to, t + between(q.r, 2, 7)); put(q, { do: weighted(q.r, [['serve', 5], ['tidy', 2], ['cook', 2]]), from: t, to: e, x: s.x, y: s.y, at: 'counter' }); t = e; }
  }
  const open = t => booked.some(b => b.x === SPOTS.counter[0].x && b.y === SPOTS.counter[0].y && b.from <= t && b.to > t + 2);

  // A chat with somebody who's only sitting or standing about. They stop what they're doing when the other one arrives.
  function chat(q, t, until) {
    const list = all.filter(p => p !== q && p.segs.length).map(p => [p, p.segs.at(-1)]).filter(([p, s]) => QUIET.has(s.do) && s.from <= t && s.to > t + 1.5 && p.id !== 'maimai' && Math.abs(s.x - q.x) < 700 && t - (q.met[p.id] ?? -99) > 35);
    for (const [p, s] of list.sort(() => q.r() - .5)) for (const side of q.r() < .5 ? [-60, 60] : [60, -60]) {
      const to = { x: s.x + side, y: Math.max(342, s.y + 2), at: s.at }, w = t + walkTime(q.id, q, to); if (w > s.to - .6 || !free(to, w, w + 4, q.id)) continue;
      const end = Math.min(until, w + between(q.r, 1.2, 4), (p.plan[0]?.at ?? END) + .5); if (end < w + .6) continue;
      if (!free(s, s.from, end, p.id)) continue; const b = booked[booked.findLastIndex(b => b.id === p.id && b.x === s.x && b.from === s.from)]; walk(q, to, t); stay(q, 'chat', w, end, { with: p.id });
      q.met[p.id] = p.met[q.id] = t; s.to = w; if (b) b.to = w; Object.assign(p, { free: w }); stay(p, 'chat', w, end, { with: q.id, was: s.do, food: s.food }); return true;
    } return false;
  }
  // Activities somebody has put out. Each person goes once in a while, never twice in a row.
  const joining = (q, t) => extras.filter(x => BESIDE[x.place] && t > x.from && t < x.to - 5 && q.id !== 'maimai' && t - (q.joined ?? -99) > 60).map(x => [{ join: x }, 4]);
  function join(q, x, t, until) {
    const s = BESIDE[x.place].map(n => ({ x: n, y: 352, at: x.place })).find(s => { const w = t + walkTime(q.id, q, s); return w + 3 < Math.min(until, x.to) && free(s, w, w + 8, q.id); }); q.joined = t; if (!s) return linger(q, t, Math.min(until, t + 1));
    t = walk(q, s, t); stay(q, 'join', t, Math.min(until, x.to, t + between(q.r, 3, 8)), { en: x.en });
  }
  function idle(q, t, until) {
    if (until - t < .4) return linger(q, t, until);
    const todo = q.next.shift(); let what = todo?.do || (q.id !== 'maimai' && q.r() < .17 && chat(q, t, until) ? null : weighted(q.r, [...q.like(t), ...joining(q, t)])); if (!what) return; if (what.join) return join(q, what.join, t, until);
    if (what === 'buy') { const s = SPOTS.order[0], w = t + walkTime(q.id, q, s); if (until - t < 6 || (q.ate && t - q.ate < 50)) what = 'sit'; else if (!open(w)) what = 'vend'; else if (!free(s, w, w + 1, q.id)) return linger(q, t, Math.min(until, t + .8)); else what = 'order'; }
    const food = todo?.food || (what === 'order' ? snack(q.id, q.r, season, t) : what === 'vend' ? one(q.r, ['ocha', 'coffee', 'mizu']) : undefined), [places, a, b] = DO[what]; let ms = between(q.r, a, b);
    const s = spot(q, q.id === 'maimai' ? ['edge', 'platform'] : places, t, ms); if (!s || walkTime(q.id, q, s) > until - t - .3) return linger(q, t, Math.min(until, t + between(q.r, .6, 1.6)));
    t = walk(q, s, t); ms = Math.min(ms, until - t); stay(q, what, t, t + Math.max(.1, ms), { food: what === 'eat' || what === 'drink' ? food : undefined });
    if (what === 'order' || what === 'vend') { q.ate = t; q.next.push({ do: DRINKS.has(food) ? 'drink' : 'eat', food }); }
  }
  for (let n = 0; n < 20000; n++) {
    const q = all.reduce((a, b) => (b.free < a.free ? b : a)); if (q.free >= END) break; if (n % 40 === 39) booked = booked.filter(b => b.to > q.free - 1);
    const o = q.plan[0], t = q.free; if (o && t >= o.at - .01) { q.plan.shift(); q.next = []; if (o.stay) settle(q, o); else if (o.go === 'train') ride(q, o); else leave(q, o); } else idle(q, t, o ? o.at : END);
  }
  for (const q of all) { const last = q.segs.at(-1); if (last.to > END) last.to = END; }
  const day = { key, season, off, trains: trains.map(({ got, board, ...t }) => t), people: Object.fromEntries(all.map(q => [q.id, q.segs])) }; kept.set(name, day); return day;
}

// ---- asking about a moment ----
export function segAt(segs, m) { let a = 0, b = segs.length - 1; while (a < b) { const k = a + b + 1 >> 1; if (segs[k].from <= m) a = k; else b = k - 1; } return segs[a]; }
export const spotOf = (s, m) => { if (s.do !== 'walk') return { x: s.x, y: s.y }; const k = Math.max(0, Math.min(1, (m - s.from) / (s.to - s.from))); return { x: s.x + (s.x2 - s.x) * k, y: s.y + (s.y2 - s.y) * k }; };
export const whereIs = (day, id, m) => { const s = segAt(day.people[id], m); return { ...s, ...spotOf(s, m) }; };
// What a train is doing: null when none is near. near says how long it takes to roll in and out.
export const trainAt = (day, m, near = .15) => day.trains.find(t => m >= t.arr - near && m <= t.dep + near) || null;
// The next train each way after now, for the board.
export const nextTrains = (day, m, n = 3) => day.trains.filter(t => t.dep > m).slice(0, n);

// Someone who stopped to talk is a little behind. This gives the steps that bring them back into their own day, without skipping a door or a train. None at all means they're already where they should be.
export function rejoin(day, id, here, m) {
  const out = [], plan = day.people[id]; let at = { x: here.x, y: here.y }, t = m;
  const go = (to, more) => { const e = t + walkTime(id, at, to); if (e > t) out.push({ do: 'walk', from: t, to: e, x: at.x, y: at.y, x2: to.x, y2: to.y, ...more }); at = { x: to.x, y: to.y }; t = e; };
  for (const s of plan) {
    if (s.to <= t) continue;
    if (s.off === 'train') {
      for (const T of day.trains) { if (T.arr < t || T.dep > s.to) continue; const door = trainDoors(T.dir)[0], mark = { x: door + 30, y: 344, at: 'platform' }, go1 = T.arr + .2; if (t + walkTime(id, at, mark) > T.arr || go1 + walkTime(id, mark, { x: door, y: TRAIN.y }) > T.dep - .05) continue; go(mark); out.push({ do: 'wait', from: t, to: go1, ...mark, train: T.n }); t = go1; go({ x: door, y: TRAIN.y }, { at: 'door', onto: T.n }); out.push({ off: 'train', from: t, to: s.to, x: s.x, y: s.y }); return out; }
      out.push({ do: 'stand', from: t, to: s.to, ...at, at: 'platform' }); t = s.to; continue; // no train would get them there and back, so they stay
    }
    if (s.off) { const d = DOORS[s.off], w = walkTime(id, at, d); if (t + w >= s.to - .2) continue; go(d, { at: s.off }); out.push({ off: s.off, from: t, to: s.to, x: d.x, y: d.y }); return out; }
    if (s.do === 'walk') continue; const w = walkTime(id, at, s); if (t + w >= s.to - .05) continue; go(s, { at: s.at }); if (t < s.from) { out.push({ ...s, from: t, to: s.to }); t = s.to; } return out;
  }
  if (t < END) out.push({ do: 'stand', from: t, to: END, ...at, at: 'platform' }); return out;
}
