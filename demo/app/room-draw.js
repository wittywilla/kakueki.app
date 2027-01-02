// The pens used for everything in My Room. A soft brown line around warm, flat colors, like Mike. All original.
// (0,0) is the middle of the bottom edge, and up is negative. Things that hang start at the middle of their top edge, and go down.
export const INK = '#5A4038';
const line = (w, s) => `stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`, L = line(2.6, INK);
// With an outline
export const P = (d, f, w = 2.6) => `<path d="${d}" fill="${f}" ${w === 2.6 ? L : line(w, INK)}/>`;
export const R = (x, y, w, h, f, q = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${L}/>`;
export const C = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${L}/>`;
export const E = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${L}/>`;
// Without one
export const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
export const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
export const c = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
export const e = (x, y, a, b, f) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
// Lines, writing and repeats
export const ln = (d, s = INK, w = 2.6) => `<path d="${d}" fill="none" ${line(w, s)}/>`;
export const tx = (x, y, s, size, f = INK, more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${f}" text-anchor="middle" font-weight="700" lang="ja" ${more}>${s}</text>`;
export const down = (x, y, s, size, f = INK) => [...s].map((k, i) => tx(x, y + i * size * 1.08, k, size, f)).join('');
export const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
export const at = (x, y, body, k = 1, a = 0) => `<g transform="translate(${x} ${y})${a ? ` rotate(${a})` : ''}${k !== 1 ? ` scale(${k})` : ''}">${body}</g>`;
export const ring = (n, f, from = 0) => many(n, i => `<g transform="rotate(${from + 360 / n * i})">${f(i)}</g>`);
export const shade = d => p(d, '#5A4038', 'opacity=".14"'), shine = d => p(d, '#fff', 'opacity=".45"');
// Faces for anything with a face
export const dots = (x, y, gap, q = 2.2) => c(x - gap, y, q, '#33242A') + c(x + gap, y, q, '#33242A');
export const smile = (x, y, k = 1) => ln(`M${x - 4 * k} ${y}q${2 * k} ${3 * k} ${4 * k} 0q${2 * k} ${3 * k} ${4 * k} 0`, '#33242A', 1.7);
export const blush = (x, y, gap, q = 3.4) => `<g opacity=".7">${e(x - gap, y, q, q * .65, '#FF9DA8') + e(x + gap, y, q, q * .65, '#FF9DA8')}</g>`;
// Plants
export const sakura = (x, y, k = 1, f = '#FFC4D4') => at(x, y, ring(5, () => p('M0 0C-5-3-5-8-2-10L0-8 2-10C5-8 5-3 0 0z', f)) + c(0, 0, 1.6, '#E57A9B'), k);
export const leaf = (x, y, len, a, f = '#6FAF6A') => at(x, y, P(`M0 0Q${-len * .28} ${-len * .5} 0 ${-len}Q${len * .28} ${-len * .5} 0 0z`, f, 2), 1, a);
export const steam = (x, y, k = 1) => `<g class="rm-steam">${at(x, y, ln('M-5 0q-4-6 0-11t0-10M5 0q-4-6 0-11t0-10', '#fff', 3), k)}</g>`;
