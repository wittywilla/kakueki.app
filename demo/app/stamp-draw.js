// Draws a stamp from its design. Everything that reaches the page is made here, from checked numbers and escaped letters, so a design can never bring markup with it.
import { pen, lines, stampArt, drawnArt } from './stamps.js';
import { PARTS, HOLDS, outlineOf } from './stamp-parts.js';
import { checkDesign } from './stamp-format.js';
let n = 0; const { P } = pen, { poly, wavy, soft, outline, seed } = lines;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), f1 = n => +n.toFixed(1), turnOf = a => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
const FORM = {
  round: () => 46, square: soft(9), soft: soft(4), wavy: wavy(12, 2), scallop: wavy(20, 1.6), flower: wavy(8, 2.6), clover: wavy(4, 3.4), hexagon: poly(6), octagon: poly(8), plum: wavy(5, 3.4), ticket: a => soft(8)(a) - 1.2 + 1.2 * Math.cos(36 * a),
  shield: a => { const t = turnOf(a), down = Math.max(0, -Math.cos(t)); return soft(5)(a) * (1 - .1 * down) + 5 * down ** 9 - 3.5 * down ** 2; }, sun: a => 43 + 3 * (1 - 2 * Math.abs(((turnOf(a) * 12 / Math.PI) % 2) - 1)), drop: a => 41.5 + 6 * Math.max(0, Math.cos(a)) ** 14,
};
export const pathOf = (shape, k) => outline(FORM[shape] || FORM.round, k);
// The same ink, made light enough for dark paper.
const mix = hex => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * .42 + 255 * .58).toString(16).padStart(2, '0')).join('');
// Foil has a shining rim as well, and the ink on it is darker so that it can still be read.
const RIM = ['#F7B9DF', '#BFC8FF', '#A6EDE6', '#FFE69A', '#FFBDB4', '#D9C2FF', '#A9E6FF'];
// A four-pointed glint.
const spark = (x, y, z) => `M${f1(x)} ${f1(y - z)}Q${f1(x)} ${f1(y)} ${f1(x + z)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y + z)}Q${f1(x)} ${f1(y)} ${f1(x - z)} ${f1(y)}Q${f1(x)} ${f1(y)} ${f1(x)} ${f1(y - z)}z`;
const FINISH = { silver: ['#56606E', '#8592A3', '#4A5463', '#7D8A9B', '#56606E'], gold: ['#7A4E00', '#C08A12', '#8A5A00', '#CC9A26', '#7A4E00'], shimmer: ['#9B2C77', '#4453B5', '#0C7A78', '#A8741A', '#B8364A'], foil: ['#7A1F63', '#33409E', '#0A5F5D', '#7A4E00', '#8F2238'] }, GLINTS = [[14, 20, 6], [86, 27, 4.6], [80, 84, 5.6], [15, 85, 4]];
// The whole print is cut out of a sheet of special ink, so every line of it catches the light. style.css lets the light move; without it, or with reduced motion, it's simply a lovely colour.
function special(svg, kind) {
  const foil = kind === 'foil', id = `sp${++n}`, [, tag, inner] = /^(<svg[^>]*>)([^]*)<\/svg>$/.exec(svg), paper = /<path d="[^"]*" fill="var\(--stamp-paper,#FFFBF0\)"\/>/.exec(inner)?.[0] || '', art = inner.replace(paper, '');
  return `${tag.replace('<svg', `<svg data-finish="${kind}" overflow="hidden"`)}<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">${FINISH[kind].map((c, i) => `<stop offset="${i * 25}%" style="stop-color:var(--sp-${kind}-${i + 1},${c})"/>`).join('')}</linearGradient><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${id}m" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="110"><g style="--stamp-paper:#000;--i:#fff;--i2:#fff;--i2l:#fff;color:#fff">${art}</g></mask>${foil ? `<linearGradient id="${id}r" x1="0" y1=".1" x2="1" y2=".9">${RIM.map((c, i) => `<stop offset="${Math.round(i * 100 / 6)}%" style="stop-color:var(--rim-${i + 1},${c})"/>`).join('')}</linearGradient><clipPath id="${id}c">${paper}</clipPath>` : ''}</defs>${foil ? `${paper.replace(/fill="[^"]*"/, `fill="url(#${id}r)"`)}<g clip-path="url(#${id}c)"><rect class="gleam" x="-45" y="-5" width="34" height="110" fill="url(#${id}l)"/></g><g transform="translate(50 50) scale(.79) translate(-50 -50)">${paper}</g>` : paper}<g mask="url(#${id}m)"><rect x="-5" y="-5" width="110" height="110" fill="url(#${id}g)"/><rect class="gleam" x="-45" y="-5" width="34" height="110" fill="url(#${id}l)"/></g>${GLINTS.slice(0, kind === 'silver' ? 2 : 4).map(([x, y, z], i) => `<path class="glint g${i}" d="${spark(x, y, z)}" style="fill:var(--sp-${kind}-2,${FINISH[kind][1]});stroke:${P};stroke-width:.8"/>`).join('')}</svg>`;
}
// The dots, dashes and sleepers are counted out round the whole edge, so they meet where they began.
const edge = (f, k, w, n, dash) => `<path d="${outline(f, k)}" fill="none" stroke="currentColor" stroke-width="${w}"${n ? ` pathLength="${n}" stroke-dasharray="${dash}"${dash[0] === '0' && dash[1] === ' ' ? ' stroke-linecap="round"' : ''}` : ''}/>`;
const BORDER = {
  double: f => edge(f, .97, 3) + edge(f, .895, 1), single: f => edge(f, .96, 2.4), thick: f => edge(f, .94, 5.4), dotted: f => edge(f, .95, 3.4, 44, '0 1'), dashed: f => edge(f, .96, 2.6, 26, '.66 .34'), rails: f => edge(f, .99, 1.4) + edge(f, .89, 1.4) + edge(f, .94, 5, 48, '.24 .76'),
  stars: f => { const p = []; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, r = f(a) * .93, x = 50 + r * Math.sin(a), y = 50 - r * Math.cos(a); p.push(i % 2 ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="1" fill="currentColor"/>` : `<path d="${spark(x, y, 3.2)}" fill="currentColor"/>`); } return edge(f, 1, 1.5) + p.join('') + edge(f, .855, .9); },
  lace: f => edge(a => f(a) * .955 + 1.5 * Math.cos(36 * a), 1, 1.3) + edge(a => f(a) * .955 - 1.5 * Math.cos(36 * a), 1, 1.3) + edge(f, .875, 1.2), beads: f => edge(f, .99, 1.8) + edge(f, .9, 2.4, 54, '0 1'), none: () => '',
};
// How much of the shape each border leaves free.
const FREE = { double: .88, single: .93, thick: .875, dotted: .91, dashed: .93, rails: .87, stars: .84, lace: .857, beads: .87, none: .99 };
// Letters stand on an arc one by one, which looks hand-cut and needs no help from the browser's fonts.
const wide = c => (/[\u0000-\u00ff’]/.test(c) ? (/[iIjl.,'’!|:]/.test(c) ? .37 : c === ' ' ? .4 : /[MWm]/.test(c) ? .96 : /[A-Zw]/.test(c) ? (/[EFLPSTZJ]/.test(c) ? .74 : .82) : .64) : 1.04);
const sizeOf = text => { const all = [...text].reduce((a, c) => a + wide(c), 0), size = Math.min(8.4, 118 / Math.max(1, all)); return [size, all * size]; };
function arc(text, up) {
  const cs = [...text], r = up ? 33.4 : 38.6, [size, all] = sizeOf(text); let at = -all / 2;
  return cs.map(c => { const w = wide(c) * size, a = (at + w / 2) / 36; at += w; const x = 50 + r * Math.sin(a), y = up ? 50 - r * Math.cos(a) : 50 + r * Math.cos(a), deg = a * 180 / Math.PI * (up ? 1 : -1); return c === ' ' ? '' : `<text transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})" font-size="${f1(size)}" font-weight="800" text-anchor="middle" fill="currentColor">${esc(c)}</text>`; }).join('');
}
// How far in the words have to sit so they never touch the border, whatever its shape and width.
const room = {}, roomIn = (shape, border) => (room[shape + border] ??= Math.min(1, (Math.min(...Array.from({ length: 144 }, (_, i) => FORM[shape](i * Math.PI / 72))) * FREE[border] - 1.6) / 41));
const ink2 = (on, s) => (on ? `<g class="ink2">${s}</g>` : s);

// got: false gives only a faint outline. secret: a question mark instead of the shape's own look. picture(id) gives the uploaded picture's data address, or null while it's on its way. big: a large print, with more of the paper showing through the ink.
export function drawStamp(design, { got = true, secret = false, key = '', picture, big = false, ours = true } = {}) {
  let d; try { d = checkDesign(design, { ours }); } catch { d = { shape: 'round', border: 'single', ink: '#34495E', parts: [], big: '?' }; }
  const shine = svg => (d.finish ? special(svg, d.finish) : svg);
  if (d.drawn) { const [q, k] = drawnArt(d.drawn); return got ? shine(stampArt(q, k).replace(/style="color:(#\w{6})"/, (_, c) => `class="st" style="--i:${c};--il:${mix(c)};--i2:${c};--i2l:${mix(c)};color:var(--i)"`)) : hollow(stampArt(q, k, false), secret, d.finish); }
  const f = FORM[d.shape]; if (!got) return hollow(`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${outline(f, .97)}" fill="none" stroke="currentColor" stroke-width="2" pathLength="31" stroke-dasharray=".56 .44"/><text x="50" y="61" font-size="30" font-weight="800" text-anchor="middle" fill="currentColor">?</text></svg>`, secret, d.finish);
  const id = `st${++n}`, s = seed(key + d.shape + d.ink), ring = !!(d.top || d.bottom), fit = ring ? roomIn(d.shape, d.border) : 1, k = ring ? .8 * fit : 1, parts = d.parts.map(p => ink2(p.ink === 2 && d.ink2, `<g transform="translate(${p.x} ${p.y}) rotate(${p.turn || 0}) scale(${f1(p.size) / 100})">${PARTS[p.part][2]({ mood: p.mood, text: p.text && esc(p.text) })}</g>`)).join('');
  const chars = d.big ? [...d.big] : [], size = d.big ? [0, 42, 30, 22, 17][chars.length] : 0, middle = (size ? `<text x="50" y="${f1(50 + size * .36)}" font-size="${size}" font-weight="800" text-anchor="middle" fill="currentColor">${esc(d.big)}</text>` : '');
  // An uploaded picture can be shown in its own colours, or pressed in the stamp's ink: dark places print, light ones don't.
  let photo = '', defs = ''; if (d.picture) { const src = picture?.(d.picture.id), z = 66 * d.picture.size / 100, c = [1, 3, 5].map(i => f1(parseInt(d.ink.slice(i, i + 2), 16) / 2.55) / 100); if (src && /^data:image\/png;base64,[\w+/=]+$/.test(src)) { defs = `<defs><clipPath id="${id}c"><path d="${ring ? pathOf('round', .64) : outline(f, d.border === 'thick' ? .87 : .88)}"/></clipPath>${d.picture.look === 'ink' ? `<filter id="${id}f" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix class="inkmix" values="0 0 0 0 ${c[0]} 0 0 0 0 ${c[1]} 0 0 0 0 ${c[2]} -.55 -.9 -.25 0 1.32"/></filter>` : ''}</defs>`; photo = `<g clip-path="url(#${id}c)"><image href="${src}" x="${f1(50 - z / 2)}" y="${f1(50 - z / 2)}" width="${f1(z)}" height="${f1(z)}" preserveAspectRatio="xMidYMid slice"${d.picture.look === 'ink' ? ` filter="url(#${id}f)"` : ''}/></g>`; } else photo = `<circle cx="50" cy="50" r="18" fill="none" stroke="currentColor" stroke-width="1.500" stroke-dasharray="3 4"/>`; }
  const specks = Array.from({ length: big ? 46 : 11 }, (_, i) => { const a = (s % 360 + i * 137.5) * Math.PI / 180, r = big ? 8 + (s >>> (i % 17)) % 38 : 28 + (s >>> i) % 17; return `<circle cx="${f1(50 + r * Math.sin(a))}" cy="${f1(50 - r * Math.cos(a))}" r="${f1(.3 + (s >>> (i % 13 + 3)) % 4 * .2)}" fill="${P}"/>`; }).join('');
  return shine(`<svg viewBox="0 0 100 100" aria-hidden="true" class="st${d.picture ? ' photo' : ''}" style="--i:${d.ink};--il:${mix(d.ink)};--i2:${d.ink2 || d.ink};--i2l:${mix(d.ink2 || d.ink)};color:var(--i)">${defs}<path d="${outline(f, 1.04)}" fill="${P}"/>${BORDER[d.border](f)}${specks}<g${ring ? ` transform="translate(50 50) scale(${Math.round(k * 100) / 100}) translate(-50 -50)"` : ''}>${photo}${parts}${middle}</g>${ring ? `<g${fit < 1 ? ` transform="translate(50 50) scale(${Math.round(fit * 100) / 100}) translate(-50 -50)"` : ''}>${d.top ? arc(d.top, true) : ''}${d.bottom ? arc(d.bottom, false) : ''}</g>` : ''}</svg>`);
}
// How much smaller the pictures are when there are words around them.
export const sizeIn = d => (d.top || d.bottom ? .8 * roomIn(d.shape, d.border) : 1);
export const drawPart = name => `<svg viewBox="-29 -29 58 58" aria-hidden="true">${PARTS[name][2]({ text: HOLDS.includes(name) ? 'あ' : undefined })}</svg>`; // one picture on its own, for the stamp maker
// A special one that's still to be earned already has its glints, so you know it's worth finding.
const hollow = (svg, secret, finish) => (secret ? svg : svg.replace(/<text[^]*?<\/text>/, '')).replace('</svg>', () => (finish ? GLINTS.slice(0, finish === 'silver' ? 2 : 4).map(([x, y, z]) => `<path d="${spark(x, y, z)}" style="fill:var(--sp-${finish}-2,${FINISH[finish][1]})"/>`).join('') : '') + '</svg>'); // only secret stamps show a question mark

// What's wrong with where the pictures are: over the border, into the words, or onto each other. Someone who places them by hand can't always see it, so our own are measured.
const apart = (a, b) => [[a, b], [b, a]].some(([p, q]) => p.some(([x, y], i) => { const [u, v] = p[(i + 1) % p.length], nx = v - y, ny = x - u; if (!nx && !ny) return false; const on = s => s.map(c => c[0] * nx + c[1] * ny); return Math.max(...on(p)) <= Math.min(...on(q)) + .01 || Math.max(...on(q)) <= Math.min(...on(p)) + .01; }));
export function clashes(d, { stack = false } = {}) {
  if (d.drawn) return []; const edges = free(d), out = [], all = (d.parts || []).map(p => turned(outlineOf(p), p.turn || 0).map(([x, y]) => [p.x - 50 + x * p.size / 100, p.y - 50 + y * p.size / 100]));
  all.forEach((c, i) => { if (c.some(([x, y], k) => { const [u, v] = c[(k + 1) % 8]; return [0, .25, .5, .75].some(t => { const X = x + (u - x) * t, Y = y + (v - y) * t; return Math.hypot(X, Y) > edges[Math.round(Math.atan2(X, -Y) / (Math.PI / 72) + 144) % 144] + .3; }); })) out.push(`${d.parts[i].part} runs into the words or the border`); });
  if (!stack) for (let i = 0; i < all.length; i++) for (let k = i + 1; k < all.length; k++) if (!apart(all[i], all[k])) out.push(`${d.parts[i].part} and ${d.parts[k].part} overlap`); return out;
}

// Where the pictures go on our own stamps. Every picture's outline is known, so they're made as large as they can be without touching the border, the words or each other.
// LIE: how the first picture and the others stand to each other. Each is [across, up] from the first, and how big beside it.
const LIE = [[], [[]], [[['side', 1]], [['side', 1]], [['over', .6]], [['under', .55]], [['left', .55]], [['right', .55]]], [[['side', 1], ['top', .9]], [['left', .62], ['right', .62]]]];
// What belongs up in the air never goes under anything, and nothing goes under a seat.
const HIGH = /^(crown|sun|moon|star|cloud|rain|snow|fireworks|plane|zzz)$/, SEAT = /^(bench|sofa|bed)$/;
const turned = (pts, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return pts.map(([x, y]) => [x * c - y * s, x * s + y * c]); };
const around = pts => [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))];
// The edge of the free space at each of 144 angles, in the pictures' own measure.
const spaces = {}; function free(d) {
  const key = [d.shape, d.border, d.top, d.bottom].join(); if (spaces[key]) return spaces[key];
  const ring = d.top || d.bottom, fit = ring ? roomIn(d.shape, d.border) : 1, k = ring ? .8 * fit : 1, span = t => (t ? sizeOf(t)[1] / 72 + .12 : -1), top = span(d.top), low = span(d.bottom);
  return spaces[key] = Array.from({ length: 144 }, (_, i) => { const a = i * Math.PI / 72, off = Math.min(a, 2 * Math.PI - a), r = FORM[d.shape](a) * FREE[d.border] - 1.6; return Math.min(r, off < top ? 29.4 * fit : Math.PI - off < low ? 29.8 * fit : r) / k; });
}
export function arrange(d, n) { const first = place(d, n); return d.parts.some(p => p.x === undefined) && clashes(first).length ? place(d, n, true) : first; }
// close: looks at more of each picture's edge, for the few that would otherwise brush against a letter.
function place(d, n, close) {
  const edges = free(d), [p, q] = d.parts.map(x => x.part), up = HIGH.test(p) && !HIGH.test(q), sensible = ([w]) => !(w && ((w[0] === 'under' && (HIGH.test(q) || SEAT.test(p))) || (up && w[0] !== 'side' && w[0] !== 'under'))), ways = LIE[d.parts.length]?.filter(sensible); if (!ways?.length) return d;
  const near = Math.min(...edges) ** 2, fits = (pts, s, dy) => pts.every(([x, y]) => { const px = x * s, py = y * s + dy, far = px * px + py * py; return far <= near || far <= edges[Math.round(Math.atan2(px, -py) / (Math.PI / 72) + 144) % 144] ** 2; });
  const made = ways.map(way => {
    const all = d.parts.map((p, i) => { const pts = turned(outlineOf(p), p.turn || 0), [l, t, r, b] = around(pts), rel = (i ? way[i - 1][1] : 1) * Math.min(1.5, 27 / Math.sqrt((r - l) * (b - t))); return { pts: pts.map(([x, y]) => [(x - (l + r) / 2) * rel, (y - (t + b) / 2) * rel]), w: (r - l) * rel, h: (b - t) * rel, off: [(l + r) / 2 * rel, (t + b) / 2 * rel], rel, x: 0, y: 0 }; }), [a, b, c] = all, gap = 3;
    if (b) { const how = way[0][0]; if (how === 'side') b.x = (a.w + b.w) / 2 + gap; else { b.y = (how === 'under' ? 1 : -1) * ((a.h + b.h) / 2 + gap * .8); b.x = how === 'left' ? -a.w * .36 : how === 'right' ? a.w * .36 : 0; } }
    if (c) { if (way[1][0] === 'top') { c.x = b.x / 2; c.y = -(Math.max(a.h, b.h) + c.h) / 2 - gap; } else { const across = Math.max(a.w * .36, (b.w + c.w) / 4 + gap); b.x = -across; c.x = across; c.y = -(a.h + c.h) / 2 - gap * .8; } }
    const where = all.flatMap(q => q.pts.flatMap(([x, y], i) => { const [u, v] = q.pts[(i + 1) % 8]; return (close ? [0, .125, .25, .375, .5, .625, .75, .875] : [0, .5]).map(t => [x + (u - x) * t + q.x, y + (v - y) * t + q.y]); })), [l, t, r, bot] = around(where), pts = where.map(([x, y]) => [x - (l + r) / 2, y - (t + bot) / 2]); let best = [0, 0];
    for (const dy of [0, 2, -2, 4, -4, 6, -6]) { let lo = best[0] + .02, hi = 2; if (!fits(pts, lo, dy)) continue; for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (fits(pts, m, dy)) lo = m; else hi = m; } best = [lo, dy]; }
    const s = Math.min(best[0] * (close ? .93 : .97), 1.75 / Math.max(...all.map(q => q.rel))), area = all.reduce((q, v) => q + v.w * v.h, 0) * s * s;
    return { area, parts: d.parts.map((p, i) => ({ ...p, x: f1(50 + (all[i].x - (l + r) / 2) * s - all[i].off[0] * s), y: f1(50 + best[1] + (all[i].y - (t + bot) / 2) * s - all[i].off[1] * s), size: f1(all[i].rel * s * 100) })) };
  });
  // Any way that fills the space nearly as well as the best will do, so the stamps don't all look alike.
  const most = Math.max(...made.map(m => m.area)), good = made.filter(m => m.area > most * .72 && m.parts.every(p => p.size >= 30)); return { ...d, parts: (good.length ? good : made)[n % (good.length || made.length)].parts };
}
