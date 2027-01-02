// The living picture of My Room. It's told what's in the room and draws it: the view and the trains at the back, then the house, then everything that's been put somewhere, then Mike.
// The stage is always 1400 by 640 units and scaled as a whole. Past its edges the house runs on, for very wide screens.
// Only transform and opacity ever move, and nothing moves while the room is out of sight.
import { h } from './core.js';
import { mike } from './mascot.js';
import { animal } from './art.js';
import { react } from './react.js';
import { colourTrain, FRIENDS } from './train.js';
import { many, r, p, c, e, ln, P, R, INK } from './room-draw.js';
import { THINGS, thingOf, hangs } from './things.js';
import { WIDE, TALL, LOOKS, RAILS, railOf, boxOf, depth, inRoom } from './room-rules.js';
import { roomOf } from './house.js';
import ART from './house-art.js';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- pictures, a file for each theme ----
const FILES = { first: () => import('./room-art-first.js'), home: () => import('./room-art-home.js'), food: () => import('./room-art-food.js'), year: () => import('./room-art-year.js'), green: () => import('./room-art-green.js'), play: () => import('./room-art-play.js'), looks: () => import('./room-looks.js') };
const files = new Map(), art = new Map();
export async function loadArt(ids) {
  const need = new Set(ids.filter(id => !art.has(id)).map(id => thingOf(id)?.art || 'first'));
  await Promise.all([...need].map(f => files.get(f) || files.set(f, FILES[f]().then(m => { for (const [k, v] of Object.entries(m.default)) art.set(k, v); }).catch(err => { files.delete(f); throw err; })).get(f)));
}
export const drawn = id => art.get(id) || '';
// One thing as a small picture, for lists. Hanging things are drawn from the top down.
export function picture(id, cls = 'rm-pic') {
  const t = thingOf(id), up = hangs(t), m = 8, s = h('span.' + cls, { 'aria-hidden': 'true' });
  s.innerHTML = `<svg viewBox="${-t.w / 2 - m} ${up ? -m : -t.h - m} ${t.w + m * 2} ${t.h + m * 2}" stroke-linecap="round">${drawn(id)}</svg>`; return s; // only ever our own drawings
}

// ---- the clock ----
export const seasonNow = (d = new Date()) => ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][d.getMonth()];
export const timeNow = (d = new Date()) => { const x = d.getHours() + d.getMinutes() / 60; return x < 5 || x >= 19 ? 'night' : x < 7 ? 'dawn' : x >= 16.5 ? 'dusk' : 'day'; };
// The weather is made up, but it's the same all morning or all afternoon, and it suits the season.
export function weatherNow(d = new Date()) { const n = Math.imul(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(), 2654435761) >>> (d.getHours() < 12 ? 8 : 12) & 255, s = seasonNow(d); return n < (s === 'summer' ? 60 : 40) ? (s === 'winter' ? 'snow' : 'rain') : n < 100 ? 'cloud' : 'clear'; }

// ---- outside ----
const X0 = -1300, X1 = 2700, SPAN = X1 - X0;
const tree = (x, y, k, kind) => `<g transform="translate(${x} ${y}) scale(${k})" class="rm-tree ${kind}"><path class="rm-trunk" d="M-7 0L-4-58H4L7 0z"/><path class="rm-crown" d="M0-128Q32-132 38-104Q66-90 52-62Q48-40 18-46Q0-34-18-46Q-48-40-52-62Q-66-90-38-104Q-32-132 0-128z"/><g class="rm-bloom"><circle cx="-22" cy="-84" r="5"/><circle cx="14" cy="-104" r="5"/><circle cx="26" cy="-68" r="5"/><circle cx="-4" cy="-64" r="5"/></g></g>`;
const ridge = (y, step, tall, cls, seed) => { let d = `M${X0} 330V${y}`; for (let x = X0, i = 0; x < X1; x += step, i++) d += `q${step / 2} ${-tall * (.6 + ((i * 7 + seed) % 5) / 6)} ${step} 0`; return `<path class="${cls}" d="${d}V330z"/>`; };
const VIEW = () => ridge(232, 380, 120, 'rm-far', 1) + ridge(246, 250, 66, 'rm-hill', 3)
  + many(13, i => { const x = X0 + 130 + i * 305; return i % 3 === 2 ? '' : `<g transform="translate(${x} 250)"><path class="rm-house" d="M-20 0v-22h40V0z"/><path class="rm-roof" d="M-27-20L0-40 27-20z"/><rect class="rm-pane" x="-8" y="-16" width="9" height="9" rx="1.5"/></g>`; });
const TRACK = `<path class="rm-bank" d="M${X0} 330V284H${X1}V330z"/><path class="rm-rail" d="M${X0} 281h${SPAN}v5H${X0}z"/>` + many(SPAN / 40, i => `<rect class="rm-sleeper" x="${X0 + i * 40}" y="286" width="20" height="4"/>`);
const GARDEN = `<path class="rm-hedge" d="M${X0} 318V298${many(SPAN / 50, () => 'q25-13 50 0')}V318z"/><path class="rm-lawn" d="M${X0} 312h${SPAN}v78H${X0}z"/><path class="rm-lawn2" d="M${X0} 338Q${X0 + 1000} 322 ${X0 + 2000} 338T${X1} 334V390H${X0}z"/>`
  + [[700, 352, 30], [782, 370, 36], [872, 356, 30], [958, 371, 34]].map(([x, y, w]) => `<ellipse class="rm-stone" cx="${x}" cy="${y}" rx="${w}" ry="7"/>`).join('');
const poles = many(8, i => `<path class="rm-pole" d="M${X0 + 240 + i * 520} 284V150m-22 10h44"/>`) + `<path class="rm-wire" d="M${X0} 168${many(8, () => 'q260 22 520 0')}"/>`;

// ---- the house ----
// Twelve mats. No four corners ever meet, and the mats in front of the alcove lie along it: both are how it's really done. Every mat is as wide as half its length.
export const MATS = ['AABBCDDE', 'FGGHCIIE', 'FJJHKKLL'];
function mats() {
  const u = WIDE / 8, t = (TALL - 392) / 3, seen = new Set(), out = []; MATS.forEach((row, y) => [...row].forEach((m, x) => { if (seen.has(m)) return; seen.add(m); const long = row[x + 1] === m, X = x * u, Y = 392 + y * t, w = long ? u * 2 : u, d = long ? t : t * 2;
    // The rushes run across the mat, and the cloth edging is only on the two long sides.
    out.push(`<g><rect class="rm-mat${long ? '' : ' b'}" x="${X}" y="${Y}" width="${w}" height="${d}"/><path class="rm-rush" d="${long ? many(w / 7 | 0, i => `M${X + 4 + i * 7} ${Y}v${d}`) : many(d / 5 | 0, i => `M${X} ${Y + 3 + i * 5}h${w}`)}"/><path class="rm-heri" d="${long ? `M${X} ${Y}h${w}v5h${-w}zM${X} ${Y + d - 5}h${w}v5h${-w}z` : `M${X} ${Y}h7v${d}h-7zM${X + w - 7} ${Y}h7v${d}h-7z`}"/><path class="rm-join" d="M${X} ${Y}h${w}v${d}h${-w}z"/></g>`); })); return out.join('');
}
const post = (x, w = 16, y = 40, b = 392) => `<rect class="rm-post" x="${x - w / 2}" y="${y}" width="${w}" height="${b - y}"/><path class="rm-grain" d="M${x - 2} ${y + 8}v${b - y - 16}"/>`;
const shoji = (x, w = 92) => `<rect class="rm-paper" x="${x}" y="100" width="${w}" height="288"/><path class="rm-kumiko" d="${[1, 2].map(i => `M${x + w * i / 3} 104v214`).join('')}${many(5, i => `M${x + 4} ${104 + (i + 1) * 36}h${w - 8}`)}"/><rect class="rm-board" x="${x + 4}" y="322" width="${w - 8}" height="60"/><rect class="rm-sash" x="${x + 2}" y="100" width="${w - 4}" height="286"/>`;
const fusuma = (x, w, i) => `<rect class="rm-fusuma" x="${x}" y="100" width="${w}" height="290"/><path class="rm-paint" d="M${x + 6} ${330 - i % 2 * 16}q${w / 4}-40 ${w / 2}-16t${w / 2 - 12}-14v60q${-w / 4} 22 ${-w / 2} 8t${-w / 2 + 12} 6z"/><rect class="rm-lacquer" x="${x}" y="100" width="${w}" height="290"/><circle class="rm-pull" cx="${i % 2 ? x + 16 : x + w - 16}" cy="256" r="7"/>`;
// Past the left edge there's a hallway and a wooden floor. Past the right edge the veranda turns the corner and the garden goes on.
const LEFT = `<rect class="rm-hall" x="-1300" y="40" width="1300" height="352"/><rect class="rm-floor" x="-1300" y="392" width="1300" height="250"/><path class="rm-seam" d="${many(6, i => `M-1300 ${424 + i * 38}H-8`)}${many(18, i => `M${-1260 + i * 72} ${386 + (i % 6) * 38 + 38}v-38`)}"/>` + many(6, i => fusuma(-1268 + i * 206, 198, i)) + `<path class="rm-beam" d="M-1300 84H0v16H-1300z"/>` + [-1276, -650, -26].map(x => post(x, 14)).join('');
const RIGHT = `<rect class="rm-deck" x="1408" y="376" width="1300" height="266"/><path class="rm-seam" d="${many(7, i => `M1408 ${410 + i * 34}H2700`)}"/>` + [1640, 2080, 2520].map(x => post(x, 15, 40, 380)).join('') + `<path class="rm-beam" d="M1400 78H2700v14H1400z"/>`;
const wall = (x, w, y = 40, tall = 352) => `<rect class="rm-wall" x="${x}" y="${y}" width="${w}" height="${tall}"/>`;
const ALCOVE = `<rect class="rm-wall deep" x="22" y="120" width="290" height="254"/><path class="rm-dim" d="M22 120h290v26H22zM22 120h16v254H22z"/><rect class="rm-deckwood" x="22" y="356" width="290" height="22"/><path class="rm-grain" d="M40 364h120M180 370h110M60 372h60"/><rect class="rm-sill" x="18" y="376" width="300" height="18" rx="2"/><path class="rm-gloss" d="M26 380h282"/>`
  + `<rect class="rm-wall" x="316" y="120" width="210" height="272"/><path class="rm-dim" d="M330 120h196v20H330z"/>`
  + `<rect class="rm-box" x="330" y="108" width="196" height="46"/><path class="rm-boxline" d="M428 108v46"/><circle class="rm-pull" cx="418" cy="131" r="4"/><circle class="rm-pull" cx="438" cy="131" r="4"/>`
  + `<rect class="rm-deckwood" x="406" y="224" width="120" height="9"/><rect class="rm-deckwood" x="322" y="268" width="118" height="9"/><rect class="rm-deckwood" x="414" y="232" width="7" height="38"/>`
  + `<rect class="rm-deckwood" x="322" y="346" width="204" height="9"/><rect class="rm-box" x="330" y="355" width="194" height="38"/><path class="rm-boxline" d="M427 355v38"/><circle class="rm-pull" cx="417" cy="374" r="4"/><circle class="rm-pull" cx="437" cy="374" r="4"/>`;
// The pillar by the alcove is a whole tree trunk, with its knots left in.
const TRUNK = `<path class="rm-log" d="M309 92q3 80-1 150t2 152h20q3-76 0-150t1-152z"/><path class="rm-grain" d="M316 130q4 60 0 120M323 210q-3 60 1 130"/><ellipse class="rm-knot" cx="319" cy="196" rx="4" ry="7"/><ellipse class="rm-knot" cx="321" cy="318" rx="3.500" ry="6"/>`;
const CEIL = `<path class="rm-ceil" d="M-1300 0H2700V44H-1300z"/><path class="rm-seam" d="${many(20, i => `M${-1200 + i * 200} 0v40`)}"/><path class="rm-beam" d="M-1300 38H2700v10H-1300z"/>`;
// The carved panel over the doors lets air and light through.
const RANMA = `<rect class="rm-post" x="536" y="48" width="596" height="44"/><rect class="rm-carved" x="548" y="54" width="572" height="32"/><path class="rm-kumiko" d="${many(28, i => `M${562 + i * 20} 54v32`)}"/><path class="rm-wave" d="M548 78q24-22 48 0t48 0 48 0 48 0 48 0 48 0 48 0 48 0 48 0 48 0 48 0 44 0v8H548z"/>`;
const HOUSE = LEFT + RIGHT + wall(0, 536) + wall(1132, 268) + ALCOVE + `<rect class="rm-deck" x="628" y="374" width="412" height="20"/><path class="rm-seam" d="M628 381h412M628 387h412"/>` + `<g class="rm-doors">${shoji(536) + shoji(1040)}</g>` + RANMA + `<path class="rm-beam" d="M-8 92H1408v12H-8z"/>` + TRUNK + [0, 528, 1136, 1400].map(x => post(x)).join('') + CEIL + `<rect class="rm-sill2" x="536" y="388" width="596" height="8"/>` + mats();

// ---- what Mike does ----
const DOES = { sit: { mood: 'happy', dy: -15, say: 'Sitting on the cushion' }, nap: { mood: 'sleepy', behind: true, dy: -60, say: 'Dozing in the warm' }, eat: { mood: 'yum', behind: true, dy: -34, say: 'Having a snack at the table' }, warm: { mood: 'sleepy', beside: true, dy: 0, say: 'Keeping warm' }, watch: { mood: 'excited', beside: true, dy: 0, say: 'Having a good look' }, play: { mood: 'cheer', beside: true, dy: 0, say: 'Playing' } };
const SIZE = 128;
const clear = (x, y, things) => !things.some(s => { const b = boxOf(s, things); return ['floor', 'veranda'].includes(b.r.kind) && Math.abs(b.y1 - y) < 50 && x + SIZE * .42 > b.x0 && x - SIZE * .42 < b.x1; });
// Everything Mike could be doing in this room, and where. There's always somewhere to sit, even in an empty one.
export function habits(things, room = 'tatami') {
  const out = []; for (const s of things) { const t = thingOf(s[0]), d = DOES[t.does], r0 = railOf(s[1], things); if (!d || !['floor', 'veranda'].includes(r0?.kind)) continue;
    if (things.some(o => o[1] === 'on:' + s[0]) && d.behind && Math.abs((things.find(o => o[1] === 'on:' + s[0])[2]) - s[2]) < 30) { out.push({ key: s[0], ...d, x: s[2] + t.w * .28, y: r0.y, z: depth(r0) - 1 }); continue; } // the middle of the table is taken
    if (d.beside) { const x = [s[2] + t.w / 2 + 64, s[2] - t.w / 2 - 64].find(x => x > 70 && x < WIDE - 70 && clear(x, r0.y, things)); if (x) out.push({ key: s[0], ...d, x, y: r0.y, z: depth(r0) + .2 }); } else out.push({ key: s[0], ...d, x: s[2], y: r0.y, z: depth(r0) + (d.behind ? -1 : .2) }); }
  const own = roomOf(room).mike; if (own) { const free = own.filter(m => clear(m.x, m.y, things)); out.push(...(free.length || out.length ? free : own.slice(0, 1)).map(m => ({ z: m.y + .2, ...m }))); return out; }
  const spot = (xs, y) => xs.find(x => clear(x, y, things)), view = spot([830, 720, 940, 660, 1010], 432), rest = spot([1010, 420, 260, 1180, 1290, 120, 560], 522) ?? spot([1010, 420, 260, 1180, 120], 616);
  if (view) out.push({ key: 'view', mood: 'happy', say: 'Watching the trains go by', x: view, y: 432, z: 432.2, trains: true }); if (rest) out.push({ key: 'rest', mood: 'happy', say: 'Taking it easy', x: rest, y: 522, z: 522.2 });
  if (!out.length) out.push({ key: 'rest', mood: 'happy', say: 'Taking it easy', x: 700, y: 640, z: 640 }); return out;
}

// ---- the picture ----
// onThing(id) when something is tapped, onMike() when Mike is.
export function roomScene({ onThing, onMike, onSay, onFixed, now = () => new Date() } = {}) {
  const art1 = (cls, kids, box = `0 0 ${WIDE} ${TALL}`) => { const el = h('div.' + cls); el.innerHTML = `<svg viewBox="${box}" aria-hidden="true" focusable="false">${kids}</svg>`; return el; }; // only ever our own drawings
  const train = h('div.rm-train'), fall = h('div.rm-fall'), out = h('div.rm-out', h('i.rm-sky'), h('i.rm-orb'), art1('rm-l.rm-view', VIEW()), art1('rm-l', TRACK), train, art1('rm-l', poles), art1('rm-l', `<g class="rm-tv">${tree(604, 330, .9, '')}${tree(1076, 332, 1.05, '')}${[1480, 1830, 2230, 2580].map((x, i) => tree(x, 340, 1.1 + i % 2 * .2, '')).join('')}</g><g class="rm-ground">${GARDEN}</g>`), h('i.rm-night'), fall);
  const house = art1('rm-l.rm-house0', ''), sun = h('i.rm-sun'), goods = h('div.rm-goods'), dark = h('i.rm-dark'), glow = h('div.rm-glow'), fixed = h('div.rm-fixed'), spot = h('i.rm-spot', { hidden: true }), names = h('div.rm-names', { hidden: true }), mark = h('div.rm-marks'), body = h('span.rm-body'), cat = h('button.rm-mike', { type: 'button', tabindex: -1, 'aria-hidden': 'true', onclick: () => onMike?.() }, body), guest = h('div.rm-guest', { hidden: true });
  const stage = h('div.rm-stage', out, house, sun, fixed, mark, goods, glow, spot, names), world = h('div.rm-world', { 'aria-hidden': 'true' }, stage), view = h('div.rm-view0', { role: 'region', tabindex: 0, 'aria-label': 'Picture of your room. Use the arrow keys to look around it' }, world); goods.append(cat, guest); stage.insertBefore(dark, glow);
  let things = [], k = 1, started = false, alive = true, awake = false, seen = true, habit = null, turnAt = 0, nextTrain = 0, clock = 0, slow = calm(), sky = '', nodes = new Map(), room = '';
  const place = (el, x, y) => { el.style.transform = `translate(${x}px,${y}px)`; };
  // Goes to another room: its walls, what's built in, and whatever Mike can be behind.
  function enter(id) {
    if (room === id) return; room = id; const a = ART[id], R0 = roomOf(id); world.dataset.room = id; out.hidden = !!a && !a.open; sun.hidden = !!a; house.firstChild.innerHTML = a ? a.back : HOUSE; for (const el of goods.querySelectorAll('.rm-piece')) el.remove();
    for (const [z, svg] of a?.pieces || []) { const el = art1('rm-l.rm-piece', svg); el.style.zIndex = z * 10; goods.append(el); }
    fixed.replaceChildren(...R0.fixed.map(f => h('button', { type: 'button', tabindex: -1, 'data-fixed': f.id, style: boxStyle(f.box), onclick: () => onFixed?.(f.id) }))); habit = null; guest.hidden = true; guest.dataset.key = ''; show(null); label(!names.hidden); started = false;
  }
  const boxStyle = ([x, y, w, t], m = 0) => `left:${x - m}px;top:${y - m}px;width:${w + m * 2}px;height:${t + m * 2}px`;
  // A ring around one thing, built in or placed.
  const boxOn = id => { const f = roomOf(room).fixed.find(f => f.id === id); if (f) return f.box; const s = things.find(s => s[0] === id); if (!s) return null; const b = boxOf(s, things); return [b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0]; };
  function show(id) { const b = id && boxOn(id); spot.hidden = !b; if (b) { spot.style.cssText = boxStyle(b, 8); look(b[0] + b[2] / 2); } return !!b; }
  // Every name at once, moved apart where they'd overlap. The words are made by the page, which knows how to write readings.
  let writer = null; const taken = [];
  function label(on, write) { if (write) writer = write; names.hidden = !on; if (!on || !writer || !room) return names.replaceChildren(); const list = [...roomOf(room).fixed.map(f => [f, f.box]), ...things.map(s => [thingOf(s[0]), boxOn(s[0])])]; names.style.setProperty('--n', 1 / k); names.replaceChildren(...list.map(([f]) => h('span', writer(f)))); taken.length = 0;
    [...names.children].forEach((el, i) => { const b = list[i][1], w = el.offsetWidth / k, t = el.offsetHeight / k; let x = Math.min(WIDE - w / 2 - 4, Math.max(w / 2 + 4, b[0] + b[2] / 2)), y = Math.max(4, b[1] + Math.min(b[3] / 2, 60) - t / 2); for (let n = 0; n < 40; n++) { const hit = taken.find(q => Math.abs(q[0] - x) < (q[2] + w) / 2 + 4 && Math.abs(q[1] - y) < t + 3); if (!hit) break; y = hit[1] + t + 4; if (y > TALL - t) { y = 6; x += x > 700 ? -w * .6 : w * .6; } } taken.push([x, y, w]); el.style.left = x + 'px'; el.style.top = y + 'px'; }); }
  // The mats, walls, doors, garden and view someone has chosen. Their drawings are only fetched when one of them isn't the plain one.
  let L = null, worn = {};
  function dress(look) {
    worn = look; const ids = LOOKS.map(k => look[k]).filter(Boolean); if (ids.length && !L) return void import('./room-looks.js').then(m => { L = m; dress(worn); }, () => {}); if (!L) return;
    for (const k of ['--mat', '--mat2', '--rush', '--heri', '--join', '--wall', '--deep']) world.style.setProperty(k, L.COLOURS[look.mats]?.[k] || L.COLOURS[look.walls]?.[k] || ''); const set = (el, id, svg) => { if (el && (el.dataset.look || '') !== (id || '')) { el.dataset.look = id || ''; el.innerHTML = svg; } }, d = L.DOORS[look.doors];
    set(house.querySelector('.rm-doors'), d && look.doors, d ? d(536, 92) + d(1040, 92) : shoji(536) + shoji(1040)); set(out.querySelector('.rm-ground'), L.GARDENS[look.garden] && look.garden, L.GARDENS[look.garden] || GARDEN); set(out.querySelector('.rm-view svg'), L.VIEWS[look.view] && look.view, L.VIEWS[look.view] || VIEW());
  }
  function draw(all, look = {}, where = 'tatami') {
    const fresh = room !== where; enter(where); const list = inRoom(all, where); things = list; dress(look);
    const keep = new Set(list.map(s => s[0])); for (const [id, el] of nodes) if (!keep.has(id)) { el.remove(); nodes.delete(id); }
    const lights = []; for (const s of list) { const t = thingOf(s[0]), q = railOf(s[1], list); if (!q) continue; let el = nodes.get(s[0]);
      if (!el || el.dataset.bare && drawn(s[0]) || el.dataset.hang !== String(!!q.hang)) { el?.remove(); el = h('button.rm-thing', { type: 'button', tabindex: -1, 'data-id': s[0], 'data-bare': drawn(s[0]) ? null : 1, 'data-hang': String(!!q.hang), onclick: () => onThing?.(s[0]) }); const m = 12, top = q.hang ? -m : -t.h - m; el.style.cssText = `width:${t.w + m * 2}px;height:${t.h + m * 2}px;left:${-t.w / 2 - m}px;top:${top}px`; el.innerHTML = `<svg viewBox="${-t.w / 2 - m} ${top} ${t.w + m * 2} ${t.h + m * 2}" focusable="false">${q.hang || q.kind === 'shelf' ? '' : `<ellipse class="rm-shade" cx="0" cy="-1" rx="${t.w * .52}" ry="${Math.min(9, 3 + t.w * .04)}"/>`}<g transform="translate(0 ${q.hang && !hangs(t) ? t.h : !q.hang && hangs(t) ? -t.h : 0})">${drawn(s[0])}</g></svg>`; nodes.set(s[0], el); goods.append(el); }
      place(el, s[2], q.y); el.style.zIndex = Math.round(depth(q) * 10); el.classList.toggle('outside', ['garden', 'eave'].includes(q.kind)); if (t.lit) lights.push([s[2] + t.lit[0], q.y + t.lit[1], t.lit[2]]); }
    glow.replaceChildren(...[ART[room]?.light || [700, 150, 620], ...lights].map(([x, y, n], i) => h('i', { class: i ? '' : 'big', style: `left:${x - n}px;top:${y - n * (i ? 1 : .6)}px;width:${n * 2}px;height:${n * (i ? 2 : 1.5)}px` }))); settle(); if (!names.hidden) label(true); if (fresh) { size(); tick(); }
  }
  // Mike picks something to do, and changes their mind every minute or so.
  function settle(pickNew = false, want) {
    if (!room) return false; const all = habits(things, room); let to = want ? all.find(a => a.key === want) : !pickNew && habit && all.find(a => a.key === habit.key); if (want && !to) return false;
    if (!to) { const other = all.filter(a => a.key !== habit?.key), from = other.length ? other : all; to = from[Math.floor(Math.random() * from.length)]; }
    const moved = habit && (Math.abs(habit.x - to.x) > 4 || Math.abs(habit.y - to.y) > 4), far = moved ? Math.hypot(habit.x - to.x, habit.y - to.y) : 0; const was = habit; habit = to; turnAt = now().getTime() + 45000 + Math.random() * 40000;
    const arrive = () => { if (habit !== to) return; cat.classList.remove('walking'); cat.style.zIndex = Math.round(to.z * 10); body.replaceChildren(mike(to.mood, SIZE, to.wear ? { hat: to.wear } : undefined)); onSay?.(to.say); };
    cat.style.transition = 'none'; if (!moved || slow || !awake) { place(cat, to.x, to.y + (to.dy || 0)); arrive(); return true; }
    const ms = Math.min(5200, 500 + far * 7); body.replaceChildren(mike('happy', SIZE)); cat.classList.add('walking'); cat.style.zIndex = Math.round(Math.max(was.z, to.z) * 10) + 2; void cat.offsetWidth; cat.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.55,.95)`; place(cat, to.x, to.y + (to.dy || 0)); setTimeout(arrive, ms + 30); return true;
  }
  // A friend drops by now and then. The same one for the whole hour, and only when there's a free cushion's width of floor.
  function visit(d) {
    if (room !== 'tatami') return;
    const n = Math.imul(d.getDate() * 24 + d.getHours() + d.getMonth() * 800, 2654435761) >>> 16, hr = d.getHours(), on = hr >= 9 && hr < 21 && n % 5 < 2, who = ['bear', 'rabbit', 'shiba', 'penguin', 'tanuki', 'redpanda'][n % 6], x = on && [1230, 380, 240, 1060, 560].find(x => clear(x, 522, things) && Math.abs(x - habit.x) > 130), key = x ? who + x : ''; if (guest.dataset.key === key) return; guest.dataset.key = key; guest.hidden = !x; if (!x) return;
    guest.innerHTML = `<svg viewBox="-50 -70 100 134" aria-hidden="true">${e(0, 61, 30, 5, '#5A403830') + animal(who, 0, 0, 1, '', who === 'penguin' ? '#F2A33A' : '#6B4A3A')}</svg>`; for (const q of guest.querySelectorAll('[id]')) q.removeAttribute('id'); place(guest, x, 522); guest.style.zIndex = 5221;
  }
  function rails(t) {
    if (t < nextTrain || !awake || out.hidden) return; const first = !nextTrain; nextTrain = t + 26000 + Math.random() * 26000; if (slow) { if (first) { train.innerHTML = colourTrain('#3F6E8C', { dark: true, riders: FRIENDS }); train.style.transform = 'translateX(700px)'; } return; }
    const dir = Math.random() < .5 ? 1 : -1; train.innerHTML = colourTrain(['#3F6E8C', '#2E7D4F', '#C0392B', '#E8882B'][Math.random() * 4 | 0], { dark: true, riders: [0, 1, 2, 3].map(() => FRIENDS[Math.random() * FRIENDS.length | 0]) }); const edge = Math.max(0, view.clientWidth / k - WIDE) / 2, a = 560 * (edge < 1), from = (dir > 0 ? a - edge - 420 : WIDE - a * .55 + edge + 120), to = (dir > 0 ? WIDE - a * .55 + edge + 120 : a - edge - 420);
    train.animate([{ transform: `translateX(${from}px) scaleX(${dir})` }, { transform: `translateX(${to}px) scaleX(${dir})` }], { duration: Math.abs(to - from) * 8.5, easing: 'linear', fill: 'both' }); if (habit?.trains) setTimeout(() => habit.trains && awake && react(body, 'hop'), 1400);
  }
  function tick() {
    clearTimeout(clock); if (!alive) return; const d = now(), s = seasonNow(d), w = weatherNow(d), tm = timeNow(d), key = s + w + tm; if (key !== sky) { sky = key; Object.assign(world.dataset, { season: s, weather: w, time: tm }); const kind = w === 'rain' || w === 'snow' ? w : s === 'spring' || s === 'autumn' ? 'drift' : ''; fall.className = 'rm-fall ' + kind; fall.replaceChildren(...Array.from({ length: kind === 'rain' ? 26 : kind ? 14 : 0 }, (_, i) => h('i', { style: `left:${(i * 7.31 + 3) % 100}%;animation-delay:-${(i * 2.9) % 17}s;animation-duration:${kind === 'rain' ? .7 + i % 4 * .12 : 11 + i * 1.7 % 7}s` }))); }
    if (awake) { if (d.getTime() > turnAt) settle(true); visit(d); rails(d.getTime()); } clock = setTimeout(tick, 1500);
  }
  const wake = () => { const on = alive && !document.hidden && seen; if (on !== awake) { awake = on; world.classList.toggle('asleep', !on); for (const a of train.getAnimations()) on ? a.play() : a.pause(); } tick(); };
  const look = (x, smooth = true) => view.scrollTo({ left: Math.max(0, x * k - view.clientWidth / 2), behavior: smooth && !slow ? 'smooth' : 'auto' });
  function size() { const n = view.clientHeight / TALL, w = view.clientWidth; if (!n) return; const mid = (view.scrollLeft + w / 2) / k; k = n; world.style.width = Math.max(w, WIDE * k) + 'px'; stage.style.transform = `translateX(${Math.max(0, (w - WIDE * k) / 2)}px) scale(${k})`; world.style.setProperty('--k', k); look(started ? mid : roomOf(room)?.look || habit?.x || 700, false); started = true; if (!names.hidden) label(true); }
  const eye = new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; wake(); }), fit = new ResizeObserver(size), less = matchMedia('(prefers-reduced-motion: reduce)'), lessNow = () => { slow = less.matches; if (slow) { train.getAnimations().forEach(a => a.cancel()); nextTrain = 0; } settle(); };
  document.addEventListener('visibilitychange', wake); less.addEventListener('change', lessNow); eye.observe(view); fit.observe(view);
  return {
    el: view, stage, mark, draw, look, show, label, room: () => room, tick, wake: () => { size(); wake(); }, node: id => nodes.get(id), go: key => settle(false, key), doing: () => habit, react: name => react(body, name), scale: () => k, still: on => view.classList.toggle('deco', on),
    // A point on the screen, in the room's own units.
    at: (X, Y) => { const b = stage.getBoundingClientRect(); return [(X - b.left) / k, (Y - b.top) / k]; }, nudge: dx => { view.scrollLeft += dx; },
    stop() { alive = false; clearTimeout(clock); eye.disconnect(); fit.disconnect(); document.removeEventListener('visibilitychange', wake); less.removeEventListener('change', lessNow); },
  };
}
// A close-up of one part of a room, cut out of the same drawing.
export function closeUp(room, [x, y, w, t]) { const a = ART[room], s = h('span.cl-big', { 'aria-hidden': 'true' }), m = 14; s.innerHTML = `<svg viewBox="${x - m} ${y - m} ${w + m * 2} ${t + m * 2}" class="rm-world rm-close" stroke-linecap="round">${a ? a.back + a.pieces.map(p => p[1]).join('') : HOUSE}</svg>`; return s; }
export { THINGS, RAILS };
