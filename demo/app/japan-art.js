// Draws the map of Japan: all of it, one region, or one prefecture as a shape. Everything here is fixed markup made from numbers.
import { ARCS, LAND } from './japan-map.js';
import { FRAMES, SHEET } from './japan-sheet.js';
import { LAKE, RIVER } from './japan-water.js';

export const REGION = { hokkaido: [1], tohoku: [2, 3, 4, 5, 6, 7], kanto: [8, 9, 10, 11, 12, 13, 14], chubu: [15, 16, 17, 18, 19, 20, 21, 22, 23], kansai: [24, 25, 26, 27, 28, 29, 30], chugoku: [31, 32, 33, 34, 35], shikoku: [36, 37, 38, 39], kyushu: [40, 41, 42, 43, 44, 45, 46, 47] };
export const regionOf = p => Object.keys(REGION).find(r => REGION[r].includes(p));
const lines = ARCS.map(([, s]) => { let x = 0, y = 0; return s.split(' ').map(q => { const [a, b] = q.split(',').map(Number); return [(x += a) / 10, (y += b) / 10]; }); });
const points = line => line.flatMap((n, i) => { const p = n < 0 ? [...lines[~n]].reverse() : lines[n]; return i ? p.slice(1) : p; });
const way = p => 'M' + p.map(q => q.join(' ')).join('L');
// Every prefecture's pieces as lists of points, biggest first. main leaves out the ones in an inset.
const PIECES = Object.fromEntries(Object.entries(LAND).map(([p, l]) => [p, l.rings.map((r, i) => ({ frame: l.in[i], pts: points(r) }))]));
export const pieces = p => PIECES[p];
// The same without the islands that only have a place in a box, for maps that have no box.
const nearOf = p => PIECES[p].filter(r => r.frame === 'm').map(r => way(r.pts) + 'Z').join('');
export const pathOf = p => PIECES[p].map(r => way(r.pts) + 'Z').join('');
export const nameSpot = p => LAND[p].at.slice(0, 2).map(v => v / 10), roomAt = p => LAND[p].at[2] / 10;
// Who shares a land border with whom, straight from the map.
export const NEIGHBOURS = {}; for (const [n] of ARCS) if (n && n[0] !== n[1]) { (NEIGHBOURS[n[0]] ??= new Set()).add(n[1]); (NEIGHBOURS[n[1]] ??= new Set()).add(n[0]); }
export const neighbours = p => [...(NEIGHBOURS[p] || [])].sort((a, b) => a - b);
export const hasCoast = p => LAND[p].rings[0].some(n => !ARCS[n < 0 ? ~n : n][0]);

const box = (ps, keep = () => true) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of ps) for (const r of PIECES[p]) if (keep(r, p)) for (const [x, y] of r.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return [x0, y0, x1 - x0, y1 - y0]; };
const room = ([x, y, w, h], m) => [x - m, y - m, w + 2 * m, h + 2 * m].map(v => +v.toFixed(1)), area = p => { let a = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) a += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(a / 2); };
const close = (r, p) => r === PIECES[p][0] || (r.frame === 'm' && area(r.pts) > 60);
// The parts of the map you can look at. Okinawa is far from everything, so it has a window of its own in the corner of Kyushu.
export const VIEWS = { all: [0, 0, ...SHEET], north: room(box([1, 2, 3, 4, 5, 6, 7], close), 12), ...Object.fromEntries(Object.keys(REGION).map(r => [r, room(box(r === 'kyushu' ? REGION.kyushu.slice(0, 7) : REGION[r], close), 10)])) };
VIEWS.hokkaido = room(box([1], (r, p) => r === PIECES[p][0]), 26);
{ const v = VIEWS.kyushu; VIEWS.kyushu = [v[0] - 8, v[1], v[2] + 20, v[3]]; }
const OKI = room(box([47], r => r === PIECES[47][0]), 7), [kx, ky, kw, kh] = VIEWS.kyushu; export const WINDOW = { of: OKI, at: [kx + kw - OKI[2] * .95 - 5, ky + kh - OKI[3] * .95 - 5, OKI[2] * .95, OKI[3] * .95] };
// Where something on the sheet is in a view, as a share of its width and height.
export const inView = (view, [x, y], p) => { const [vx, vy, vw, vh] = VIEWS[view]; if (view === 'kyushu' && p === 47) { const { of, at } = WINDOW; x = at[0] + (x - of[0]) / of[2] * at[2]; y = at[1] + (y - of[1]) / of[3] * at[3]; } return [(x - vx) / vw, (y - vy) / vh]; };

const inner = lines.map((l, i) => (ARCS[i][0] && ARCS[i][0][0] !== ARCS[i][0][1] ? { a: ARCS[i][0], d: way(l) } : null)).filter(Boolean), same = ({ a }) => regionOf(a[0]) === regionOf(a[1]);
const BORDER = inner.filter(same).map(l => l.d).join(''), EDGE = inner.filter(l => !same(l)).map(l => l.d).join(''), ALL = Object.keys(PIECES).map(pathOf).join(''), NEAR = Object.keys(PIECES).map(nearOf).join('');
const hill = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="jhill" d="M-9 5Q-3-6 0-6T9 5z"/><path class="jsnow" d="M-3.300-3Q-1-6 0-6T3.300-3L1.500-1.500L0-3L-1.500-1.500z"/></g>`, wave = (x, y) => `<path class="jwave" d="M${x} ${y}q4-4 8 0t8 0t8 0"/>`;
const WAVES = [[70, 560], [180, 640], [330, 470], [420, 380], [520, 300], [560, 470], [800, 420], [860, 560], [760, 640], [820, 760], [700, 860], [560, 900], [420, 950], [300, 960], [780, 330], [480, 180], [90, 700], [950, 420], [640, 960]].map(p => wave(...p)).join('');
// The islands in the box belong to two prefectures: Amami and Yoron are in Kagoshima, and everything past this line is in Okinawa. It runs through the sea between Yoron and the north end of Okinawa Island.
const ISLES = 'M296 104L319 186L326 212L335 221L432 300';
// An arrow that says which way the islands really are, and how the box looks when it's named.
const away = (x, y, d, k = 1) => `<path class="jaway" transform="translate(${x} ${y}) rotate(${d}) scale(${k})" d="M0-13V11M-8 3L0 12L8 3"/>`;
const BOX = FRAMES[1].box, OGA = FRAMES[2].box, NAMED = ja => `<text class="jtext" x="${BOX[0] + BOX[2] - 4}" y="${BOX[1] - 14}" text-anchor="end">${ja ? 'かごしま' : 'Kagoshima'}</text><text class="jtext" x="${BOX[0] + 24}" y="${BOX[1] + 196}">${ja ? 'おきなわ' : 'Okinawa'}</text><text class="jtext" x="${OGA[0] + OGA[2] - 4}" y="${OGA[1] - 14}" text-anchor="end">${ja ? 'おがさわら' : 'Ogasawara'}</text>`;
// say: what the picture is, for people who can't see it. Left out when the words around it already say it. paint(p): classes for one prefecture, such as "got" or "dim".
export function japan({ view = 'all', say = '', paint = () => '', water = true, names = '', hills = [], over = '', under = '' } = {}) {
  const v = VIEWS[view] || view, boxed = view === 'all', land = Object.keys(PIECES).map(Number).map(p => `<path class="jland r-${regionOf(p)} ${paint(p)}" data-p="${p}" d="${boxed ? pathOf(p) : nearOf(p)}"/>`).join('');
  const body = `<path class="jglow" d="${boxed ? ALL : NEAR}"/>${under}${land}<path class="jborder" d="${BORDER}"/><path class="jedge" d="${EDGE}"/>${water ? Object.values(RIVER).map(r => `<path class="jriver" d="${r.d}"/>`).join('') + Object.values(LAKE).map(l => `<path class="jlake" d="${l.d}"/>`).join('') : ''}${hills.map(h => hill(...h)).join('')}`;
  const insets = view === 'all' ? FRAMES.filter(f => f.box).map(f => { const [x, y, w, h] = f.box; return `<rect class="jframe" x="${x}" y="${y}" width="${w}" height="${h}" rx="18"/>`; }).join('') + `${away(BOX[0] + 30, BOX[1] + 34, 45, 1.2)}${away(OGA[0] + 18, OGA[1] + 22, 0)}${names ? NAMED(names === 'ja') : ''}` : '';
  const far = view === 'kyushu' ? (() => { const { of, at } = WINDOW; return `<rect class="jwindow" x="${at[0]}" y="${at[1]}" width="${at[2]}" height="${at[3]}" rx="5"/><svg x="${at[0]}" y="${at[1]}" width="${at[2]}" height="${at[3]}" viewBox="${of.join(' ')}"><path class="jland r-kyushu ${paint(47)}" data-p="47" d="${pathOf(47)}"/></svg>${away(at[0] + 7, at[1] + 7, 45, .3)}`; })() : '';
  return `<svg class="jmap" viewBox="${v.join(' ')}" ${say ? `role="img" aria-label="${say.replace(/[&"<]/g, '')}"` : 'aria-hidden="true"'}>${view === 'all' ? WAVES : ''}${insets}${body}${view === 'all' ? `<path class="jisles" d="${ISLES}"/>` : ''}${far}${over}</svg>`;
}
const boxAt = pts => { const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys); return [x, y, Math.max(...xs) - x, Math.max(...ys) - y]; };
// One prefecture by itself, as a shape. Far islands are left out so the main part is a good size.
export function silhouette(p, cls = '') { const own = PIECES[p], [x, y, w, h] = boxAt(own[0].pts), reach = Math.max(w, h) * .4, near = own.filter(r => { const [a, b, c, d] = boxAt(r.pts); return r === own[0] || (r.frame === own[0].frame && area(r.pts) > area(own[0].pts) * .012 && Math.max(x - a - c, a - x - w, 0) + Math.max(y - b - d, b - y - h, 0) < reach); }), b = room(box([p], r => near.includes(r)), 3); return `<svg class="jshape ${cls}" viewBox="${b.join(' ')}" aria-hidden="true"><path d="${near.map(r => way(r.pts) + 'Z').join('')}"/></svg>`; }
