// The living picture on My Station: the street, the gates, the kiosk, the platform, the trains and everybody in it.
// It's told what's happening (station-life.js) and only draws it. Walks and trains are handed to the browser as one smooth move each, so a slow phone has nothing to work out in between.
// It wakes only when somebody starts or stops something, and not at all while it's out of sight.
import { h } from './core.js';
import { diorama } from './diorama.js';
import { colourTrain, FRIENDS } from './train.js';
import { KINDS } from './art.js';
import { mike } from './mascot.js';
import { react, REACTIONS } from './react.js';
import { portrait, held, poseOf, PEOPLE } from './station-people.js';
import { PLACES, WIDTH, WHO, TRAIN, SPOTS, DOORS, dayPlan, dayKey, clock, segAt, spotOf, trainAt, nextTrains, rejoin } from './station-life.js';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const r = (x, y, w, tall, cls, rx = 0) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${tall}" rx="${rx}"/>`, p = (d, cls) => `<path class="${cls}" d="${d}"/>`, c = (x, y, q, cls) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${q}"/>`;
const t = (x, y, s, size, cls) => `<text class="${cls}" x="${x}" y="${y}" font-size="${size}" text-anchor="middle" lang="ja">${s}</text>`, each = (l, f) => l.map(f).join('');
const svg = (cls, kids) => `<svg class="${cls}" viewBox="0 0 ${WIDTH} 400" aria-hidden="true" focusable="false">${kids}</svg>`;
export const DEST = { 1: ['うみねこ', 'Umineko'], [-1]: ['こもれび', 'Komorebi'] }; // two made-up places, one each way
const TREE = 'M0-150Q36-156 44-124Q74-110 60-78Q54-50 22-56Q0-42-22-56Q-54-50-60-78Q-74-110-44-124Q-36-156 0-150z';
const BARE = 'M0-60V-132M0-66Q-20-84-46-92M-22-80L-34-112M0-84Q22-98 44-104M20-96L32-128M0-104Q-12-118-22-138M0-112Q10-124 16-144M34-101L58-88M-36-90L-56-78';
const tree = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${shade(0, 0, 34)}${p('M-8 0L-5-70H5L8 0z', 'sn-trunk')}<g class="sn-tree">${p(TREE, 'sn-crown')}${each([[-26, -98], [16, -122], [30, -80], [-6, -74]], ([x, y]) => c(x, y, 6, 'sn-bloom'))}</g><g class="sn-bare">${p(BARE, 'sn-branch')}${p('M-46-95L-28-88M-14-79L-4-71M6-91L40-107M-34-115L-30-106M20-99L30-103M40-103L55-93M-22-141L-17-132', 'sn-snow')}</g></g>`;
const lamp = x => `${shade(x, 325, 15)}${r(x - 3, 190, 6, 134, 'sn-iron', 3)}${r(x - 11, 170, 22, 26, 'sn-lamp', 9)}${r(x - 9, 320, 18, 6, 'sn-iron', 2)}`;
// What's in the pots goes with the season: tulips, sunflowers (the flats are named after them), cosmos, then pansies.
const ring = (x, y, n, far, a, b, cls) => each(Array.from({ length: n }, (_, i) => i * 360 / n), q => `<ellipse class="${cls}" cx="${x}" cy="${y - far}" rx="${a}" ry="${b}" transform="rotate(${q} ${x} ${y})"/>`);
const FLOWERS = {
  spring: (x, y) => p(`M${x - 4.5} ${y - 5}l2.3 2.5L${x} ${y - 6}l2.2 3.500l2.3-2.5v5q0 5-4.5 5t-4.5-5z`, 'sn-tulip'),
  summer: (x, y) => ring(x, y, 10, 4.6, 1.7, 2.8, 'sn-sunny') + c(x, y, 3.2, 'sn-seeds'),
  autumn: (x, y, i) => ring(x, y, 8, 3.4, 1.8, 2.8, i === 1 ? 'sn-cosmos pale' : 'sn-cosmos') + c(x, y, 1.7, 'sn-eye'),
  winter: (x, y, i) => ring(x, y, 5, 2.5, 2.5, 2.6, i === 1 ? 'sn-pansy gold' : 'sn-pansy') + c(x, y, 1.5, 'sn-seeds'),
};
const pot = (x, y) => shade(x, y, 13) + each(Object.keys(FLOWERS), s => `<g class="sn-in-${s}">${each([-8, 0, 8], (d, i) => { const low = s === 'winter' ? 7 : 0, top = y - 25 - (d ? 0 : 4) + low; return p(`M${x + d * .8} ${y - 13}L${x + d} ${top + 2}`, 'sn-stem') + FLOWERS[s](x + d, top, i); })}</g>`) + p(`M${x - 11} ${y - 14}h22l-3 14h-16z`, 'sn-pot');
const bench = (x, w) => shade(x + w / 2, 335, w / 2 + 4) + r(x, 292, w, 9, 'sn-wood', 3) + r(x, 304, w, 7, 'sn-wood', 3) + r(x - 4, 317, w + 8, 8, 'sn-wood2', 3) + r(x + 6, 300, 5, 36, 'sn-iron') + r(x + w - 11, 300, 5, 36, 'sn-iron');
const shade = (x, y, w) => `<ellipse class="sn-shade" cx="${x}" cy="${y}" rx="${w}" ry="${(3 + w / 24).toFixed(1)}"/>`; // what everything casts on the ground
const windows = (xs, ys, w, tall) => each(xs, x => each(ys, y => r(x, y, w, tall, 'sn-win', 3) + p(`M${x + w / 2} ${y}v${tall}`, 'sn-bar')));

// Behind the train: only the rails.
const BACK = r(-1200, 286, 4900, 30, 'sn-bed') + r(-1200, 296, 4900, 4, 'sn-rail') + r(-1200, 302, 4900, 3, 'sn-rail');
// In front of it: ground, buildings, platform. The gap between the kiosk and the far end is where the train shows.
const flats = r(40, 166, 200, 160, 'sn-wall', 5) + p('M28 170L140 116L252 170z', 'sn-roof1') + windows([62, 186], [188], 34, 34) + windows([62, 186], [252], 34, 34) + r(122, 186, 34, 34, 'sn-win', 3) + r(30, 234, 220, 5, 'sn-trim') + r(118, 260, 40, 66, 'sn-door', 4) + c(150, 294, 2.5, 'sn-knob') + r(104, 246, 68, 11, 'sn-sign', 3) + t(138, 255, 'コーポひまわり', 8.5, 'sn-ink') + pot(212, 330) + pot(64, 334) + pot(188, 328);
const diner = r(300, 196, 206, 130, 'sn-wall2', 5) + p('M288 200H518L500 168H306z', 'sn-roof2') + r(320, 246, 64, 46, 'sn-win', 4) + p('M352 246v46M320 269h64', 'sn-bar') + r(396, 250, 44, 76, 'sn-dark', 3) + each([0, 1, 2, 3], i => p(`M${397 + i * 10.7} 250h10v26q-5 3-10 0z`, 'sn-noren')) + r(456, 288, 30, 38, 'sn-board', 3) + t(471, 303, '本日の', 8, 'sn-lit') + t(471, 317, '定食', 11, 'sn-lit');
const house = r(738, 176, 286, 150, 'sn-wall', 5) + p('M722 180H1040L1014 138H748z', 'sn-roof3') + r(858, 92, 46, 48, 'sn-wall', 5) + p('M850 96L881 66L912 96z', 'sn-roof3') + c(881, 116, 17, 'sn-clock') + '<g class="sn-hands" transform="translate(881 116)"><path class="sn-hour" d="M0 1V-9"/><path class="sn-min" d="M0 1V-13"/></g>'
  + r(744, 258, 40, 68, 'sn-door', 4) + c(776, 294, 2.5, 'sn-knob') + r(742, 242, 44, 12, 'sn-sign', 3) + t(764, 251.5, '駅長室', 9, 'sn-ink') + r(806, 214, 206, 112, 'sn-hall', 4) + each([858, 908, 946], x => r(x, 286, 15, 40, 'sn-gate', 4) + r(x + 2, 289, 11, 7, 'sn-pad', 2)) + `<g class="sn-flaps">${r(873, 300, 16, 8, 'sn-flap', 2) + r(892, 300, 16, 8, 'sn-flap', 2)}</g>` + r(976, 262, 26, 10, 'sn-plug', 3) + p('M989 272q0 16 16 20', 'sn-cord')
  // Pine and bamboo on both sides of the way in, for the first week of the year.
  + `<g class="sn-pines">${each([795, 1012], x => p(`M${x - 7} 312v-26l5 -6v32zM${x + 2} 312v-26l5 -6v32z`, 'sn-bamboo') + p(`M${x - 2.5} 312v-36l5 -7v43z`, 'sn-bamboo') + c(x - 7, 306, 5, 'sn-pine') + c(x + 7, 306, 5, 'sn-pine') + c(x, 303, 5, 'sn-pine') + r(x - 9, 308, 18, 18, 'sn-straw', 2) + r(x - 9, 315, 18, 3, 'sn-tie'))}</g>`;
const kiosk = r(1078, 232, 128, 96, 'sn-wall2', 4) + each([0, 1], k => r(1086, 250 + k * 24, 112, 4, 'sn-wood') + each([0, 1, 2, 3, 4, 5, 6], i => r(1090 + i * 15.4, 238 + k * 24, 10, 12, 'sn-g' + (i + k * 2) % 5, 2)));
const KIOSK_FRONT = r(1072, 306, 140, 40, 'sn-counter', 4) + r(1066, 300, 152, 9, 'sn-wood2', 3) + r(1113, 315, 42, 18, 'sn-sign', 2) + t(1134, 328, 'おにぎり', 9.5, 'sn-ink') + r(1160, 315, 42, 18, 'sn-sign', 2) + t(1181, 328, '肉まん', 10.5, 'sn-ink') + each([0, 1, 2, 3, 4, 5, 6, 7], i => p(`M${1070 + i * 18} 206h18L${1060 + (i + 1) * 20.5} 234q-10.25 9-20.5 0z`, i % 2 ? 'sn-canvas' : 'sn-roof2')) + r(1062, 234, 5, 110, 'sn-iron') + r(1216, 234, 5, 110, 'sn-iron') + r(1168, 274, 38, 26, 'sn-steamer', 4) + each([1178, 1187, 1196], x => p(`M${x - 5.5} 296q0-9 5.5-9t5.5 9z`, 'sn-bun')) + r(1166, 295, 42, 5, 'sn-iron', 2) + `<g class="sn-steam">${p('M1180 271q-4-5 0-10t0-9M1194 271q-4-5 0-10t0-9', 'sn-puff')}</g>`;
const machine = `<g transform="translate(-136 0)">${shade(1533, 328, 30) + r(1510, 236, 46, 92, 'sn-red', 5) + r(1515, 243, 36, 42, 'sn-glassy', 3) + each([0, 1], k => each([0, 1, 2, 3], i => r(1518 + i * 8.2, 248 + k * 18, 5.5, 13, 'sn-g' + (i + k) % 5, 2))) + r(1517, 304, 32, 13, 'sn-dark', 2) + r(1543, 290, 7, 9, 'sn-dark', 1)}</g>`;
const roof = p('M1044 150H2290L2282 136H1052z', 'sn-roof4') + r(1044, 150, 1246, 6, 'sn-trim') + each([1300, 2020, 2226], x => shade(x + 5.5, 326, 15) + r(x, 156, 11, 170, 'sn-post') + r(x - 4, 321, 19, 6, 'sn-post', 2) + p(`M${x - 22} 156h55l-22 22h-11z`, 'sn-post')) + each([1500, 1740, 1965], x => r(x - 1, 156, 2, 12, 'sn-iron') + r(x - 22, 168, 44, 8, 'sn-lamp', 4));
const nameboard = `<g transform="translate(435 0)">${r(1634, 156, 4, 12, 'sn-iron') + r(1738, 156, 4, 12, 'sn-iron') + r(1616, 165, 144, 52, 'sn-plate', 6) + t(1688, 188, 'かくえき', 19, 'sn-ink') + r(1616, 195, 144, 7, 'sn-line') + t(1650, 213, '‹ こもれび', 9, 'sn-ink') + t(1727, 213, 'うみねこ ›', 9, 'sn-ink')}</g>`;
// Lit signs, which stay readable at night.
const SIGNS = nameboard + r(806, 190, 206, 22, 'sn-night', 4) + t(909, 207, '各駅  かくえき', 15, 'sn-lit') + r(318, 204, 170, 24, 'sn-board', 4) + t(403, 222, '食堂 ひだまり', 16, 'sn-lit');
const FRONT = r(-1200, 310, 2270, 100, 'sn-street') + r(-1200, 310, 2270, 5, 'sn-kerb') + p('M-1200 376H1060M-1200 378H1060', 'sn-seam') + r(1060, 310, 2700, 100, 'sn-plat') + r(1060, 315, 2700, 6, 'sn-yellow') + r(1060, 308, 2700, 4, 'sn-kerb') + p('M1060 378H3700', 'sn-seam')
  + tree(-120, 330, 1.1) + tree(-420, 332, .9) + tree(-760, 330, 1.15) + flats + diner + tree(566, 332, 1.02) + bench(580, 110) + lamp(706) + lamp(268) + shade(786, 340, 27) + p('M764 334q2-5 8-4q14-3 28 0q6-1 8 4q1 6-5 7q-17 3-34 0q-6-1-5-7z', 'sn-cushion') + p('M769 336q17 3 34 0', 'sn-fold') + house + kiosk + shade(1268, 347, 20) + r(1264, 318, 8, 29, 'sn-iron') + `<ellipse class="sn-wood2" cx="1268" cy="316" rx="19" ry="5.5"/>` + roof + bench(1438, 126) + machine + bench(1712, 126) + lamp(2330) + tree(2470, 330, .95) + tree(2760, 332, 1.1) + tree(3100, 330, .9);

// Lit windows and lamplight, drawn over the night but behind the people, so that they stand out against it.
const LIT = each([62, 186], x => each([188, 252], y => r(x, y, 34, 34, 'sn-glow', 3) + p(`M${x + 17} ${y}v34`, 'sn-bar'))) + r(320, 246, 64, 46, 'sn-glow', 4) + p('M352 246v46M320 269h64', 'sn-bar') + r(806, 214, 206, 112, 'sn-glow soft', 4) + r(1086, 234, 112, 66, 'sn-glow soft', 3) + r(1379, 243, 36, 42, 'sn-glow soft', 3) + each([[257, 170], [695, 170], [2319, 170]], ([x, y]) => r(x, y, 22, 26, 'sn-glow', 9)) + each([1478, 1718, 1943], x => r(x, 168, 44, 8, 'sn-glow', 4));
const GLOW = '<defs><radialGradient id="st-glow"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".85"/><stop offset=".25" stop-color="#FFE08A" stop-opacity=".38"/><stop offset="1" stop-color="#FFD873" stop-opacity="0"/></radialGradient><clipPath id="st-under"><path d="M-1200-400H1044V156H2290V-400H3700V400H-1200z"/></clipPath><clipPath id="st-inside"><path d="M722 180H1046V234H1400V400H722z"/></clipPath></defs>' + [[268, 184, 105], [706, 184, 105], [1500, 176, 135], [1740, 176, 135], [1965, 176, 135], [2330, 184, 105], [1142, 262, 105], [1397, 264, 60], [909, 250, 120], [352, 269, 70]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="url(#st-glow)" ${[909, 1142].includes(x) ? 'clip-path="url(#st-inside)"' : y === 176 ? 'clip-path="url(#st-under)"' : ''}/>`).join('');
// The train's own light: its windows, its open doors and the lamp at the front. Same shape as colourTrain().
const TRAINLIT = `<svg viewBox="0 12 558 140" aria-hidden="true">${each([[19, 53], [192, 53], [276, 53]], ([x, w]) => r(x, 44, w, 46, 'sn-cabin', 9))}${p('M455 47H478Q506 52 520 84Q521 88 516 88H455z', 'sn-cabin')}${each([107, 344], x => r(x + 3, 47, 43, 73, 'sn-cabin door', 1))}<circle cx="539" cy="100" r="34" fill="url(#st-glow)"/>${c(539, 100, 5, 'sn-glow')}</svg>`;
// When it gets light and dark through the year, in hours: first light, day, dusk, night. About right for Tokyo.
const SUN = { spring: [4.9, 6, 17.3, 18.7], summer: [4.4, 5.4, 18, 19.3], autumn: [5.4, 6.5, 16.2, 17.6], winter: [6.2, 7.3, 16, 17.3] };
export const lightAt = (season, hr) => { const [a, b, c, d] = SUN[season]; return hr < a || hr >= d ? 'night' : hr < b ? 'dawn' : hr < c ? 'day' : 'dusk'; };
// Where the sun or moon is: across from the east on the left, and down from the top, in percent.
export const orbAt = (season, hr) => { const [a, , , d] = SUN[season], up = hr >= a && hr < d, t = up ? (hr - a) / (d - a) : ((hr - d + 24) % 24) / (24 - d + a); return { x: up ? 8 + 84 * t : 42 + 50 * t, /* the moon keeps clear of the clock tower */ y: up ? 47 - 39 * Math.sin(Math.PI * t) : 10 - 4 * Math.sin(Math.PI * t) }; };
const SEATED = new Set(['bench', 'townbench']), ASLEEP = new Set(['nap', 'sleep', 'sunbathe', 'charge']), MOOD = { point: 'conductor', eat: 'yum', drink: 'yum', sleep: 'sleepy', sunbathe: 'sleepy', nap: 'sleepy', greet: 'wave', board: 'think' };
const FX = { nap: '<b class="st-zz"><i>z</i><i>z</i></b>', music: '<b class="st-zz"><i>♪</i><i>♪</i></b>', chat: '<b class="st-dots"><i></i><i></i><i></i></b>' }; FX.sleep = FX.sunbathe = FX.charge = FX.nap;
const KIND_OF = { mimi: 'rabbit', haruko: 'rabbit', kumada: 'bear', penda: 'penguin', sato: 'shiba', haru: 'shiba', sora: 'shiba', nao: 'tanuki', akari: 'redpanda' };
const clean = el => { for (const x of el.querySelectorAll('[id]')) x.removeAttribute('id'); };

// things are decorations: [{ place, w, h, svg }], place being an id from PLACES and svg one of the app's own drawings. extras are activities to join, as in station-life.js.
// onTap(id) when somebody is tapped. onChange() whenever anyone starts something new. onTrain('in', 'stop' or 'shut') at the moment a train comes, stops or closes its doors.
export function stationScene({ line = 'N5', onTap, onChange, onTrain, things = [], extras = [] }) {
  const sky = diorama(line, '.st-sky', 3), train = h('div.st-train', { hidden: true }), cabin = h('div.st-train.st-cabin', { hidden: true }), board = h('div.st-next', { lang: 'ja' }), dark = h('i.st-dark'), fall = h('div.st-fall'), stage = h('div.st-stage'), world = h('div.st-world', { 'aria-hidden': 'true' }, sky, fall, stage);
  const view = h('div.st-view', { role: 'region', tabindex: 0, 'aria-label': 'Picture of the station. Use the arrow keys to look along it' }, world);
  const art = s => { const e = h('div.st-layer'); e.innerHTML = s; return e.firstChild; }; // only this file's own drawings
  const back = art(svg('st-back', BACK)), front = art(svg('st-front', FRONT)), kioskFront = art(svg('st-kiosk', KIOSK_FRONT));
  const folk = new Map(WHO.map(id => { const body = h('span.st-body'), el = h('button.st-who', { type: 'button', tabindex: -1, 'data-who': id, hidden: true, onclick: () => onTap?.(id) }, body); return [id, { id, el, body, shown: null, mood: null, seg: null }]; }));
  stage.append(back, train, front, board, kioskFront, ...[...folk.values()].map(f => f.el)); world.append(dark); cabin.innerHTML = TRAINLIT; stage.append(art(svg('st-lights', LIT + GLOW)), cabin, art(svg('st-signs', SIGNS)));
  for (const o of things) { const p = PLACES.find(p => p.id === o.place); if (!p) continue; const q = Math.min(1, p.w / o.w), e = h('div.st-thing', { style: `left:calc(var(--k)*${p.x - o.w * q / 2}px);top:calc(var(--k)*${p.kind === 'sky' ? p.y : p.y - o.h * q}px);width:calc(var(--k)*${o.w * q}px);z-index:${p.kind === 'counter' ? 342 : ['street', 'platform'].includes(p.kind) ? p.y : 8}` }); e.innerHTML = o.svg; clean(e); stage.append(e); }
  let k = 1, day = null, timer = 0, awake = false, live = true, over = new Map(), trainNow = null, heard = '', held1 = null, slow = calm();
  const when = () => new Date(), minute = () => clock(when());
  const today = () => { const key = dayKey(when()); if (day?.key !== key) { day = dayPlan(key, extras); over.clear(); world.dataset.season = day.season; world.classList.toggle('newyear', /-01-0[1-7]$/.test(key)); drop(); } return day; };
  // Petals, leaves or snow, depending on the month. A handful is enough.
  const drop = () => { fall.replaceChildren(...(day.season === 'summer' ? [] : Array.from({ length: 12 }, (_, i) => h('i', { style: `left:${(i * 8.37 + 3) % 100}%;animation-delay:-${(i * 2.9) % 17}s;animation-duration:${13 + i * 1.7 % 7}s` })))); };
  // What someone's really doing. Anyone who stopped to talk is a little behind, and catches up.
  const plan = (id, m) => { const o = over.get(id); if (o) { if (o.hold) return o.hold; const s = o.steps.length && m < o.steps.at(-1).to ? segAt(o.steps, m) : null; if (s) return s; over.delete(id); } return segAt(today().people[id], m); };
  const place = (f, x, y) => `translate(${(x * k).toFixed(1)}px,${(y * k).toFixed(1)}px)`;
  const dress = (f, s) => {
    const left = s.do === 'walk' && s.x2 < s.x, mood = f.id === 'mike' ? MOOD[s.do] || 'happy' : f.id === 'maimai' ? String(left) : poseOf(s, f.id);
    if (f.mood !== mood) { f.mood = mood; if (f.id === 'mike') { const m = mike(mood, 100); m.removeAttribute('role'); m.removeAttribute('aria-label'); m.style.width = ''; f.body.replaceChildren(m); } else { f.body.innerHTML = portrait(f.id, left, mood || undefined); clean(f.body); } f.hand = null; }
    const hand = held(s, f.id) + (FX[s.do] || ''); if (f.hand !== hand) { f.hand = hand; f.body.querySelector('.st-hold')?.remove(); if (hand) { const e = h('span.st-hold'); e.innerHTML = (held(s, f.id) ? `<span class="st-item" data-do="${s.do}">${held(s, f.id)}</span>` : '') + (FX[s.do] || ''); f.body.append(e); } }
    f.el.dataset.at = s.at || ''; f.el.className = 'st-who' + (s.do === 'walk' ? ' walking' : '') + (SEATED.has(s.at) && s.do !== 'walk' && s.y < 340 ? ' seated' : '') + (ASLEEP.has(s.do) ? ' dozing' : '') + (held(s, f.id) ? ' holding' : '') + (held1 === f.id ? ' talking' : '');
  };
  // Nobody waves or claps with their hands full: they smile instead.
  const respond = (id, name) => react(folk.get(id).body, REACTIONS[name]?.paws && held(plan(id, minute()), id) ? 'happy' : name);
  function put(f, m) {
    const s = plan(f.id, m); if (f.seg === s && f.k === k) return false; const first = !f.seg; f.seg = s; f.k = k; f.move?.cancel(); f.move = null;
    if (s.off) { f.el.classList.add('gone'); f.el.hidden = slow || first; if (!f.el.hidden) setTimeout(() => f.seg === s && (f.el.hidden = true), 350); return true; }
    f.el.hidden = false; dress(f, s); let at = spotOf(s, m); if (slow && s.do === 'walk') at = s.onto !== undefined ? { x: s.x, y: s.y } : { x: s.x2, y: s.y2 }; // without movement, people are simply where they're going
    f.el.style.zIndex = Math.round(Math.max(at.y, s.do === 'walk' ? Math.min(s.y2, 400) : 0)); f.el.style.transform = place(f, at.x, at.y);
    if (s.do === 'walk' && !slow) { const ms = (s.to - m) * 60000; if (ms > 60) { f.move = f.el.animate([{ transform: place(f, at.x, at.y) }, { transform: place(f, s.x2, s.y2) }], { duration: ms, fill: 'forwards' }); f.el.style.transform = place(f, s.x2, s.y2); } }
    return true;
  }
  // Passengers never look like anybody who's at the station while the train is, or they'd seem to be in two places.
  const riders = T => { const about = new Set(WHO.filter(id => [T.arr - .15, T.arr + .4, T.dep + .15].some(m => !segAt(day.people[id], m).off)).map(id => KIND_OF[id])), l = [...new Set([...FRIENDS, 'redpanda'])].filter(k => !about.has(k)); return [0, 1, 2, 3].map(i => l[i + T.n % 2] || null); };
  function rails(m) {
    const T = trainAt(today(), m); if (!T) { train.hidden = cabin.hidden = true; trainNow = null; return; }
    if (trainNow?.n !== T.n) { train.innerHTML = colourTrain(KINDS[T.kind][0], { dark: true, riders: riders(T) }) + '<i class="st-gap a"></i><i class="st-gap b"></i>'; trainNow = { n: T.n }; train.dataset.dir = cabin.dataset.dir = T.dir; }
    train.hidden = cabin.hidden = false; const stage1 = m < T.arr ? 'in' : m < T.dep ? 'stop' : 'out'; train.classList.toggle('open', stage1 === 'stop' && m < T.dep - .04); cabin.classList.toggle('open', train.classList.contains('open')); train.classList.toggle('rolling', stage1 !== 'stop' && !slow); if (trainNow.stage === stage1 && trainNow.k === k) return; Object.assign(trainNow, { stage: stage1, k });
    for (const e of [train, cabin]) e.getAnimations().forEach(a => a.cancel()); if (stage1 === 'stop') return; if (slow) { train.hidden = cabin.hidden = true; return; }
    const far = (TRAIN.w + (T.dir > 0) * TRAIN.x + (T.dir < 0) * (WIDTH - TRAIN.x - TRAIN.w) + 300 + Math.max(0, world.clientWidth / k - WIDTH) / 2) * k, gone = Math.max(0, stage1 === 'in' ? m - (T.arr - .15) : m - T.dep) * 60000;
    for (const e of [train, cabin]) { const a = e.animate(stage1 === 'in' ? [{ transform: `translateX(${-far * T.dir}px)` }, { transform: 'none' }] : [{ transform: 'none' }, { transform: `translateX(${far * T.dir}px)` }], { duration: 9000, easing: stage1 === 'in' ? 'cubic-bezier(.1,.55,.35,1)' : 'cubic-bezier(.6,0,.9,.5)', fill: 'both' }); a.currentTime = gone; }
  }
  // Told once for each train, and only as it happens: not on opening the page halfway through, and not again after a change of size.
  function listen(m) {
    const T = trainAt(today(), m); if (!T) return; const [what, at] = m < T.arr ? ['in', T.arr - .15] : m < T.dep - .04 ? ['stop', T.arr] : m < T.dep ? ['shut', T.dep - .04] : []; if (!what || heard === T.n + what) return;
    heard = T.n + what; if (m - at < (slow ? .2 : .04) && !(slow && what !== 'stop')) onTrain?.(what);
  }
  function show(d = when()) {
    const m = clock(d), hr = d.getHours() + d.getMinutes() / 60, tm = lightAt(day.season, hr), orb = orbAt(day.season, hr); world.style.setProperty('--ox', orb.x.toFixed(1) + '%'); world.style.setProperty('--oy', orb.y.toFixed(1) + '%'); if (world.dataset.time !== tm) world.dataset.time = sky.dataset.time = tm;
    const [hour, min] = [front.querySelector('.sn-hour'), front.querySelector('.sn-min')]; hour.setAttribute('transform', `rotate(${(hr % 12) * 30})`); min.setAttribute('transform', `rotate(${d.getMinutes() * 6})`);
    const next = nextTrains(today(), m, 2), key = next.map(T => T.n).join(); if (board.dataset.key !== key) { board.dataset.key = key; board.replaceChildren(...(next.length ? next.map(T => h('span', h('b', { style: `background:${KINDS[T.kind][0]}` }, KINDS[T.kind][1]), h('i', timeText(T.arr)), h('em', DEST[T.dir][0]))) : [h('span', h('em', '本日の運転は終了'))])); }
  }
  // Move everything to now, then sleep until the next thing happens.
  function tick() {
    clearTimeout(timer); if (!live || !awake) return; const m = minute(); today(); show(); rails(m); listen(m); let changed = false; for (const f of folk.values()) if (put(f, m)) changed = true; if (changed) onChange?.();
    let next = m + 1; for (const f of folk.values()) { const s = f.seg; if (s.to > m && s.to < next) next = s.to; } for (const T of day.trains) for (const x of [T.arr - .15, T.arr, T.dep - .04, T.dep, T.dep + .15]) if (x > m && x < next) next = x;
    timer = setTimeout(tick, slow ? 8000 : Math.max(40, (next - m) * 60000 + 15));
  }
  const again = () => { for (const f of folk.values()) f.seg = null; if (trainNow) trainNow.stage = null; tick(); };
  function size() { const tall = view.clientHeight, wide = view.clientWidth, n = wide > 1700 && wide / tall > 4.5 ? Math.max(wide / WIDTH, tall / 470) : tall / 346; /* very wide screens see the whole station, with more sky */ if (!tall || Math.abs(n - k) < .002 && world.style.width) return; const mid = (view.scrollLeft + view.clientWidth / 2 - stage.offsetLeft) / k; k = n; world.style.setProperty('--k', k); world.style.width = `max(100%,${WIDTH * k}px)`; const who = held1 && plan(held1, minute()); look(who && !who.off ? spotOf(who, minute()).x : started ? mid : lively(), false); if (awake) again(); }
  const look = (x, smooth = true) => view.scrollTo({ left: stage.offsetLeft + x * k - view.clientWidth / 2, behavior: smooth && !slow ? 'smooth' : 'auto' });
  // The busiest part, to open on.
  let started = false; const lively = () => { started = true; const m = minute(), xs = WHO.map(id => plan(id, m)).filter(s => !s.off).map(s => spotOf(s, m).x), w = view.clientWidth / k || 350; return xs.reduce((a, x) => { const n = xs.filter(y => Math.abs(y - x) < w / 2 - 30).length; return n > a[1] ? [x, n] : a; }, [1000, 0])[0]; };
  const wake = () => { const on = live && !document.hidden && inView; if (on === awake) return; awake = on; world.classList.toggle('asleep', !on); if (on) again(); else { clearTimeout(timer); for (const f of folk.values()) { f.move?.cancel(); f.move = null; } } }; let inView = true;
  const eye = new IntersectionObserver(es => { inView = es.at(-1).isIntersecting; wake(); }), fit = new ResizeObserver(size), less = matchMedia('(prefers-reduced-motion: reduce)'), lessNow = () => { slow = less.matches; again(); };
  document.addEventListener('visibilitychange', wake); less.addEventListener('change', lessNow); eye.observe(view); fit.observe(view);
  // While a problem report is open everything stands still. Afterwards, everyone is where they should be by now.
  const afterHold = e => { if (!e.detail && awake) again(); }; addEventListener('kk-hold', afterHold);
  const start = () => { size(); wake(); tick(); };
  return {
    el: view, start, look, minute, day: today, react: respond,
    now: id => plan(id, minute()), here: () => { const m = minute(); return WHO.filter(id => !plan(id, m).off); },
    see: id => { const m = minute(), s = plan(id, m); if (!s.off) look(spotOf(s, m).x); },
    visible: id => { const m = minute(), s = plan(id, m); if (s.off) return false; const x = stage.offsetLeft + spotOf(s, m).x * k - view.scrollLeft; return x > 30 && x < view.clientWidth - 30; },
    // Someone who's being talked to stays where they are. Afterwards they pick up their day again, a little late.
    hold(id) { const m = minute(), s = plan(id, m); if (s.off) return null; const at = spotOf(s, m), sit = s.do !== 'walk'; held1 = id; over.set(id, { hold: { ...s, do: sit ? (ASLEEP.has(s.do) || s.do === 'chat' ? 'stand' : s.do) : 'stand', x: at.x, y: at.y, from: m, to: Infinity, at: s.at, food: s.food } }); tick(); return s; },
    release() { const id = held1; if (!id) return; held1 = null; const o = over.get(id), m = minute(); if (!o?.hold) return; const steps = rejoin(today(), id, o.hold, m + .03); steps.unshift({ ...o.hold, from: m, to: steps[0]?.from ?? m + .03 }); over.set(id, { steps }); tick(); },
    wave(id, on) { folk.get(id).el.classList.toggle('st-hi', on); if (on) respond(id, 'wave'); },
    stop() { live = false; awake = false; clearTimeout(timer); removeEventListener('kk-hold', afterHold); eye.disconnect(); fit.disconnect(); document.removeEventListener('visibilitychange', wake); less.removeEventListener('change', lessNow); },
  };
}
export const timeText = m => `${(m / 60 | 0) % 24}:${String(m % 60 | 0).padStart(2, '0')}`;
export { SPOTS, DOORS, PEOPLE };
