// Where there's room for words on the picture. A clock, a note or a sound word never covers anybody's face, and the writer of an episode doesn't have to think about it.
// This plays a scene through without drawing it, so the player knows beforehand where every head will be, and the tests can check the same thing. Everything is in stage units: the picture is 340 by 200.
import { placed, headOf } from './manga-art.js';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), W = 340, H = 200;
const put = (name, g, cam) => placed({ cam, who: [[name, g.x, g.mood, g.q]] })[0];
// The nearest framing to the one asked for that doesn't slice through anybody's head.
export function frame(figs, to, who) {
  const heads = [...figs].map(([n, g]) => [n, headOf(g.f)]), rough = (x, y, z) => { const l = x - 170 / z, r = x + 170 / z, t = y - 100 / z, b = y + 100 / z; let sum = 0; for (const [n, q] of heads) { const w = q.right - q.left, h = q.bottom - q.top, over = (Math.min(r, q.right) - Math.max(l, q.left)) / w, down = (Math.min(b, q.bottom) - Math.max(t, q.top)) / h; if (over <= 0 || down <= 0) continue; sum += (n === who ? 9 : 1) * (over < .99 ? .25 + .5 * Math.min(over, 1 - over) * 2 : 0) + (n === who ? 9 : 2) * (q.top < t + 1 ? 1 : 0) + (down < .99 && q.top >= t ? .5 : 0); } return sum; };
  let best = null; for (let z = to.z; z > Math.max(1, to.z - .75); z -= .05) for (const dx of [0, 8, -8, 16, -16, 24, -24, 32, -32, 44, -44]) for (const dy of [0, -6, -12, -20, -30, 8]) { const x = clamp(to.x + dx, 170 / z, 340 - 170 / z), y = clamp(to.y + dy, 100 / z, 200 - 100 / z), c = rough(x, y, z) * 60 + (to.z - z) * 45 + Math.abs(dx) * .35 + Math.abs(dy) * .3; if (!best || c < best[0]) best = [c, { x, y, z }]; } return best ? best[1] : to;
}
// Where a camera move ends. A close shot keeps the whole head in, a little above the middle.
export function aim(t, from, figs) {
  const face = (g, z) => { const b = headOf(g.f), r = 200 / z; return Math.min((b.top + b.bottom) / 2 + r * .1, b.top + r / 2 - 6); }, g = figs.get(t.to), x = g ? g.x : typeof t.to === 'number' ? t.to : 170, z = { in: t.zoom || 1.5, out: t.zoom || 1, home: 1 }[t.move] ?? Math.max(from.z, 1.2), by = t.by || 40, to = t.move === 'home' || t.move === 'out' ? { x: 170, y: 100, z } : t.move === 'in' ? { x, y: g ? face(g, z) : 100, z } : { z, x: from.x + ({ left: -by, right: by }[t.move] || 0), y: from.y + ({ up: -by, down: by }[t.move] || 0) };
  return g && t.move === 'in' ? { ...to, ...frame(figs, to, t.to) } : to;
}
const seen = (b, v) => { const z = v.z, x = clamp(v.x, 170 / z, W - 170 / z), y = clamp(v.y, 100 / z, H - 100 / z), c = { left: 170 + (b.left - x) * z, right: 170 + (b.right - x) * z, top: 100 + (b.top - y) * z, bottom: 100 + (b.bottom - y) * z }; return c.right > 0 && c.left < W && c.bottom > 0 && c.top < H ? c : null; };
// Every head in the picture during each step of a scene, with the ways people walk and the camera moves. [0] is the moment the scene opens, and [i + 1] is step i.
export function headsIn(scene) {
  const figs = new Map(), look = (name, patch) => { const g = figs.get(name), q = { ...g.q, ...patch }; for (const k in q) if (q[k] === null || q[k] === undefined || k === 'pose' && q[k] === 'stand') delete q[k]; return put(name, { ...g, q }, scene.cam); };
  let view = { x: 170, y: 100, z: 1 }, still = []; const now = (v = view) => [...figs].map(([name, g]) => ({ name, ...seen(headOf(g.f), v) })).filter(b => b.right !== undefined);
  for (const [name, x, mood, q] of scene.who || []) { const g = { x, mood, q: { ...q } }; figs.set(name, g); g.f = look(name); }
  const out = [now()];
  for (const t of scene.steps) {
    const at = now(), way = []; let later = false;
    if (t.t === 'fig') {
      const gone = t.off && (t.off === 'left' ? -70 : 410); let g = figs.get(t.name); if (!g && gone) { out.push([...at, ...still]); continue; }
      const q0 = t.q || {}; if (!g) { g = { x: t.from === 'left' ? -60 : t.from === 'right' ? 400 : t.x ?? 170, mood: t.mood || 'happy', q: { ...q0 } }; figs.set(t.name, g); g.f = look(t.name); } else if (t.from === 'left' || t.from === 'right') g.x = t.from === 'left' ? -60 : 400;
      const q = { ...g.q, ...q0 }; if (t.mood && !q0.a && !q0.hold && !g.q.hold) delete q.a; if (!('face' in q0) && g.q.face) q.face = g.q.face;
      const from = g.x, to = gone || (t.x ?? g.x), by = t.by || 'walk'; if (to !== from) { const n = Math.ceil(Math.abs(to - from) / 12); for (let i = 0; i <= n; i++) { g.x = from + (to - from) * i / n; g.f = look(t.name, by === 'walk' || by === 'run' ? { a: undefined, pose: by, step: (i % 8) / 8, face: to > from ? 1 : -1 } : {}); const b = seen(headOf(g.f), view); if (b) way.push({ name: t.name, ...b, ...(by === 'hop' && { top: b.top - 14 }) }); } later = t.wait === 0; }
      g.x = to; g.mood = t.mood || g.mood; g.q = q; if (gone) figs.delete(t.name); else { g.f = look(t.name); for (const k in g.q) if (g.q[k] === null) delete g.q[k]; }
    } else if (t.t === 'camera' && t.move !== 'shake') {
      const from = view, to = aim(t, from, figs); for (let i = 1; i < 8; i++) { const k = i / 8; way.push(...now({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k, z: from.z + (to.z - from.z) * k })); } view = to; later = t.wait === 0;
    }
    out.push([...at, ...way, ...now(), ...still]); still = later ? way : t.t === 'say' || t.t === 'talk' || t.t === 'wait' || still.length && !way.length && t.t !== 'react' && t.t !== 'sfx' && t.t !== 'sound' ? [] : still;
  }
  return out;
}
export const covers = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
const AIR = 5, free = (b, heads) => !heads.some(h => covers({ left: b.left - AIR, right: b.right + AIR, top: b.top - AIR, bottom: b.bottom + AIR }, h)), box = (x, y, w, h) => ({ left: x, top: y, right: x + w, bottom: y + h });
const EDGE = [36, 60, 84, 108, 132, 156, 180, 204, 228, 252, 276], size = ({ w, h }) => ({ bottomleft: box(12, 190 - h, w, h), bottomright: box(328 - w, 190 - h, w, h), topleft: box(12, 10, w, h), topright: box(328 - w, 10, w, h), bottom: box(170 - w / 2, 190 - h, w, h), top: box(170 - w / 2, 10, w, h), left: box(12, 100 - h / 2, w, h), right: box(328 - w, 100 - h / 2, w, h), ...Object.fromEntries(EDGE.filter(x => x + w < 328).flatMap(x => [['bottom' + x, box(x, 190 - h, w, h)], ['top' + x, box(x, 10, w, h)]])) });
// A clock or a label keeps its place for as long as that stays clear, and then takes the one that will be clear the longest. Nowhere at all: it waits out of sight.
export function labelSpot(heads, i, its, now) {
  const all = size(its), run = k => { let n = i; while (n < heads.length && free(all[k], heads[n])) n++; return n - i; }; if (now && run(now)) return { at: now, ...all[now] };
  let best = null, long = 0; for (const k in all) { const n = run(k); if (n > long) { long = n; best = k; } } return best && { at: best, ...all[best] };
}
// The clear place nearest to the one asked for. `sizes` come in the order they'd be liked. `keep` is what it would rather not cover either, such as the clock.
export function spot(sizes, heads, want, keep = []) {
  for (const its of sizes) { let best = null; const { w, h } = its; if (w > 324 || h > 186) continue;
    for (let y = 8; y <= 192 - h; y += 4) for (let x = 8; x <= 332 - w; x += 4) { const b = box(x, y, w, h); if (!free(b, heads)) continue; const [wx, wy] = want(its), c = Math.hypot(x - wx, (y - wy) * 1.5) + (keep.some(k => covers(b, k)) ? 500 : 0); if (!best || c < best.c) best = { ...its, ...b, c }; }
    if (best) return best; }
  return null;
}
// A sound word stays up for a moment while the scene goes on, so it has to keep clear of what comes next as well.
export const comingUp = (scene, heads, i) => { const out = [...heads[i + 1] || []]; for (let n = i + 1, left = 1.3; n < scene.steps.length && left > 0; n++) { out.push(...heads[n + 1] || []); const t = scene.steps[n]; left -= t.t === 'say' || t.t === 'talk' || t.t === 'ask' ? 1.3 : t.t === 'wait' ? t.s : t.t === 'sfx' ? 0 : .25; } return out; };
export const NOTE = [[1, 258], [1, 200], [1, 156], [.86, 258], [.86, 200], [.86, 156], [.86, 124], [.74, 258], [.74, 200], [.74, 156], [.74, 120], [.74, 96]], SFX = [1, .86, .72, .6, .5];
export const wantNote = ({ w, h }) => [170 - w / 2, 182 - h], wantSfx = side => ({ w }) => [side === 'right' ? 313 - w : 27, 20];
