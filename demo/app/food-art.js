// Drawings for the food pages: dishes, the people at the table, and the places they meet. All original, drawn in code.
//   dish(name)          one dish, 48 by 40, standing on y = 34
//   scene(place, o)     480 by 300. o.who: [{ kind, x, on }], o.dishes: names, o.sign: a word on the wall
import { animal } from './art.js';
const r = (x, y, w, h, f, q = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${q}" ${more}/>`;
const c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`;
const e = (x, y, a, b, f, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${more}/>`;
const p = (d, f = 'none', more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
const ln = (d, s, w = 2) => p(d, 'none', `stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const t = (x, y, s, f, size = 12) => `<text x="${x}" y="${y}" fill="${f}" font-size="${size}" font-weight="700" text-anchor="middle" font-family="Hiragino Sans,Noto Sans JP,Yu Gothic UI,sans-serif">${s}</text>`;
const at = (x, y, k, ...kids) => `<g transform="translate(${x} ${y}) scale(${k})">${kids.join('')}</g>`;
const edge = (f = '#00000026', w = 1) => `stroke="${f}" stroke-width="${w}"`;

// ---- Dishes ----
const plate = (...food) => e(24, 29, 22, 6, '#E3E7EA') + e(24, 27.5, 22, 6, '#FFFFFF', edge('#C6CED3')) + e(24, 27, 15, 3.6, '#F1F4F6') + food.join('');
const bowl = (col, top, ...food) => p('M4 19h40q-1 15-13 15H17Q5 34 4 19z', col) + r(17, 33, 14, 2.5, col, 1) + e(24, 19, 20, 5.5, top, edge(col, 2)) + food.join('');
const dots = (list, q, f) => list.map(([x, y]) => c(x, y, q, f)).join('');
const DISH = {
  rice: () => bowl('#3D6EA5', '#FFFFFF', p('M7 19q3-12 17-12t17 12q-17 5-34 0z', '#FFFFFF', edge('#DCE1E4'))), onigiri: () => plate(p('M24 7q3 0 5 4l8 13q2 4-3 4H14q-5 0-3-4l8-13q2-4 5-4z', '#FDFCF7', edge('#D8D3C4')) + r(19, 18, 10, 10, '#26332C', 1)),
  miso: () => bowl('#8A2A1F', '#C98F4E', r(15, 16, 6, 4, '#FFFFFF', 1) + r(26, 18, 6, 4, '#FFFFFF', 1) + ln('M21 20q3-2 4 0M30 16q2-1 4 1', '#4FA05A', 2)), clear: () => bowl('#2F3E48', '#F2E6C8', dots([[17, 19], [30, 18]], 3, '#D9A06A') + ln('M21 17l6 3', '#4FA05A', 2)),
  salad: () => bowl('#DDE6EA', '#8CC084', p('M8 18q3-8 9-5q5-7 11-1q8-3 11 6q-15 5-31 0z', '#6FB35F') + c(17, 15, 3.4, '#D9483B') + c(31, 16, 3.4, '#D9483B') + ln('M22 13l4 4', '#F2C14E', 3)), tofu: () => plate(r(12, 15, 24, 11, '#FFFFFF', 2, edge('#D6DDE0')) + ln('M12 18.500h24', '#E6ECEE', 1.5) + e(24, 15, 5, 2, '#8CC084')),
  katsuodofu: () => plate(r(12, 15, 24, 11, '#FFFFFF', 2, edge('#D6DDE0')) + p('M14 15q2-6 6-3q3-5 7-1q5-2 7 4z', '#C98A6A') + ln('M18 13l3-2M25 12l4 2', '#A8603F', 1.3)), edamame: () => plate([[15, 24, -18], [24, 21, 12], [33, 24, 30], [22, 26, 4]].map(([x, y, a]) => `<g transform="rotate(${a} ${x} ${y})">${e(x, y, 8, 3, '#6FB35F', edge('#4B8A3C', .8)) + dots([[x - 4, y], [x, y], [x + 4, y]], 1.9, '#9AD08A')}</g>`).join('')),
  sushi: () => plate([12, 24, 36].map((x, i) => r(x - 5, 20, 10, 6, '#FDFCF7', 3, edge('#DCE1E4', .8)) + p(`M${x - 6} 20q6-6 12 0q-6 3-12 0z`, ['#E8776A', '#F4EDE6', '#F2A97C'][i])).join('')), sashimi: () => plate(e(24, 23, 13, 4, '#8CC084') + [14, 20, 26, 32].map(x => p(`M${x - 4} 25l4-9l5 1l-3 9z`, '#E8776A', edge('#F7C4BC', .8))).join('')),
  tempura: () => plate([[14, -24], [22, -8], [30, 10]].map(([x, a]) => `<g transform="rotate(${a} ${x} 20)">${p(`M${x - 2} 14l.2-5-3-5.5q3 .3 4.800 2.300 1.800-2 4.800-2.300l-3 5.500.2 5z`, '#E8634E') + r(x - 3.500, 9, 7, 17, '#EBC06B', 3.500, edge('#C99838', .8))}</g>`).join('')), vegtempura: () => plate([[13, '#6FB35F'], [24, '#EE8434'], [35, '#7A4F8C']].map(([x, f]) => e(x, 22, 6.5, 4.5, '#EBC06B', edge('#C99838', .8)) + e(x, 21, 3.5, 2, f)).join('')),
  curry: () => plate(p('M7 26q0-9 12-9l5 10q-9 3-17-1z', '#FFFFFF', edge('#DCE1E4', .8)) + p('M19 17q20-2 22 8q-6 5-17 2z', '#9A5A26') + dots([[28, 22], [34, 24]], 2.4, '#EE8434') + c(31, 20, 2, '#F0D27A')), soba: () => bowl('#2F3E48', '#8C6446', ln('M9 19q4-3 8 0t8 0t8 0t6-1M11 21q5-3 9 0t9 0t8-1M13 17q5-3 9 0t9 0', '#B7A08A', 2) + dots([[30, 17], [34, 18]], 1.6, '#4FA05A')),
  udon: () => bowl('#C4402F', '#F2DFB6', ln('M9 19q4-3 8 0t8 0t8 0t6-1M12 21q5-3 9 0t9 0t7-1', '#FFFFFF', 3) + p('M27 14l9 1l-2 6l-8-1z', '#D99A3E')), ramen: () => bowl('#B53526', '#E2B878', ln('M9 20q4-3 8 0t8 0t8 0', '#F4DC94', 2.4) + e(18, 17, 6, 3, '#D9937E', edge('#A85F4A', .8)) + e(31, 18, 4.4, 3, '#FFFFFF') + c(31, 18, 1.8, '#F2B632') + r(36, 9, 5, 10, '#26332C', 1)),
  fish: () => plate(p('M6 22q12-9 25-2l8-6q-2 9 1 14l-9-4q-13 7-25-2z', '#9FB3BE') + p('M6 22q12 6 25 2q-12-2-25-2z', '#D9A06A') + c(11, 21, 1.3, '#1D2B33') + ln('M17 18l3 6M22 17l3 7', '#7C929E', 1.2)), karaage: () => plate(dots([[14, 23], [24, 18], [33, 23], [24, 25]], 6, '#B8742E') + dots([[12, 21], [22, 16], [31, 21]], 2, '#D99A4E') + p('M36 26l6-5l1 6z', '#F2D94E')),
  yakitori: () => plate([15, 24, 33].map(x => ln(`M${x} 30V6`, '#C9A878', 1.8) + [9, 15, 21].map(y => r(x - 4, y, 8, 5, '#A9603A', 2)).join('')).join('')), vegskewer: () => plate([15, 24, 33].map(x => ln(`M${x} 30V6`, '#C9A878', 1.8) + r(x - 4, 9, 8, 5, '#6FB35F', 2) + c(x, 17.5, 4, '#F2E0CC') + r(x - 4, 22, 8, 5, '#EE8434', 2)).join('')),
  steak: () => plate(p('M9 23q3-9 16-8q14 0 14 6q-1 6-15 6q-15 1-15-4z', '#8A4B32') + ln('M15 21l5-3M22 23l6-4M29 24l5-4', '#5E2F1E', 1.5)), tonkatsu: () => plate(e(13, 20, 8, 6, '#BFE0A0') + [18, 24, 30, 36].map(x => r(x - 2.5, 16, 5, 11, '#D99A3E', 1.5, edge('#A86F22', .8))).join('')),
  tamago: () => plate([14, 24, 34].map(x => r(x - 4.5, 17, 9, 9, '#F6CF57', 2, edge('#D9A62E', .8)) + ln(`M${x - 2} 22q2-3 4 0`, '#D9A62E', 1.2)).join('')), grillveg: () => plate(e(13, 23, 6, 4, '#7A4F8C') + e(13, 22.5, 4, 2.4, '#F2E8C9') + r(21, 15, 6, 12, '#F2C14E', 3) + p('M31 26q-3-9 3-10q7 1 4 10z', '#C4402F') + ln('M34 16v-3', '#4B8A3C', 2)),
  kinoko: () => plate([[14, 24], [24, 21], [34, 24]].map(([x, y]) => r(x - 2, y - 1, 4, 6, '#F2E8D5', 1) + p(`M${x - 7} ${y}q7-11 14 0z`, '#9B6B48')).join('')), beans: () => bowl('#DDE6EA', '#B5533F', dots([[14, 18], [20, 20], [26, 17], [32, 20], [37, 18], [23, 16]], 2.6, '#7C2E22') + ln('M17 16l3-1', '#F2C14E', 2)),
  nabe: () => p('M3 20h42q-1 14-13 14H16Q4 34 3 20z', '#4A3A34') + r(0, 19, 6, 4, '#4A3A34', 2) + r(42, 19, 6, 4, '#4A3A34', 2) + e(24, 19, 20, 6, '#F2E6C8', edge('#33261F', 2)) + e(14, 18, 5, 3, '#A9D27A') + r(21, 15, 7, 5, '#FFFFFF', 1) + c(34, 18, 3.4, '#EE8434') + e(27, 21, 3, 1.8, '#9B6B48'), bread: () => plate(p('M9 25V16q-3-7 5-7h20q8 0 5 7v9z', '#E2AE62', edge('#B98238')) + p('M12 23v-7q-2-4 3-4h18q5 0 3 4v7z', '#FBEFD2')),
  fruit: () => plate(c(15, 20, 6, '#D9483B') + ln('M15 14v-3', '#5B4636', 1.6) + c(28, 21, 6, '#F09436') + dots([[35, 23], [39, 21], [38, 25]], 2.600, '#7A4F9E')), pudding: () => plate(p('M14 26l3-14h14l3 14q-10 3-20 0z', '#F6D985') + e(24, 12, 7, 2.5, '#8A4B22') + p('M17 12q7 4 14 0v3q-3 3-5 0q-4 4-9 0z', '#8A4B22')), cake: () => plate(p('M9 25v-9l26-5v14z', '#FFF3DC', edge('#E2CFA8')) + p('M9 16l26-5v3.500l-26 5z', '#FFFFFF') + ln('M10 21l25-3', '#E8776A', 2) + c(25, 10, 3.600, '#D9483B')),
  jelly: () => plate(p('M12 26q0-15 12-15t12 15q-12 3-24 0z', '#B57AC8', 'opacity=".85"') + e(20, 16, 3, 1.8, '#FFFFFF', 'opacity=".6"')), dango: () => plate(ln('M8 27L40 9', '#C9A878', 2) + [[15, '#F7B8C4'], [23, '#FFFFFF'], [31, '#A9D27A']].map(([x, f]) => c(x, 27 - (x - 8) * .56, 5, f, edge('#00000022', .8))).join('')),
  tea: () => r(15, 12, 18, 21, '#4F7A63', 4) + e(24, 13, 9, 2.8, '#A9C97C', edge('#3B5F4C')), water: () => p('M15 9h18l-2 24H17z', '#DDF0F7', edge('#9CC3D4')) + p('M15.800 17h16.400l-1.300 15H17z', '#A9DCEF'), juice: () => p('M15 9h18l-2 24H17z', '#FFF3DC', edge('#D9C39C')) + p('M15.600 14h16.800l-1.500 18H17z', '#F2A33A') + ln('M28 12l4-9', '#E8516A', 2), beer: () => r(13, 10, 18, 23, '#F2B632', 2, edge('#C98E1C')) + r(12, 7, 20, 7, '#FFFDF2', 3.5, edge('#C9B98E')) + p('M31 15h6v12h-6', 'none', edge('#D9C39C', 3)),
  // Packets and the dishes that look different from the ones above
  cookie: () => plate([[14, 23], [24, 19], [34, 23]].map(([x, y]) => c(x, y, 6.5, '#DDA65A', edge('#B27C34', .9)) + dots([[x - 2.5, y - 1], [x + 2, y - 2.5], [x + 1, y + 2.5]], 1, '#B27C34')).join('')),
  senbei: () => plate([[14, 23], [24, 19], [34, 23]].map(([x, y]) => e(x, y, 7, 5.5, '#B9752F', edge('#8A5320', .9)) + dots([[x - 3, y - 1], [x, y + 2], [x + 3, y - 2], [x + 1, y - 1]], .8, '#FFF6DF')).join('')),
  choco: () => plate([[11, 20], [21, 20], [31, 20], [16, 13], [26, 13]].map(([x, y]) => r(x - 1, y - 1, 9, 7, '#6B3A22', 1.5, edge('#4A2614', .8)) + r(x + 1, y, 5, 3, '#8A5233', 1)).join('')),
  gummy: () => plate([[13, 23], [23, 20], [33, 23], [18, 16], [28, 15]].map(([x, y]) => r(x - 4, y - 4, 8, 8, '#8E5AA8', 3, 'opacity=".92"') + e(x - 1.5, y - 2, 1.6, 1, '#FFFFFF', 'opacity=".7"')).join('')),
  roux: () => plate(p('M8 24l4-11h24l4 11z', '#8A4B22', edge('#5E3014')) + ln('M9.500 20h29M11 16.500h26M18 13l-2 11M30 13l2 11M24 13v11', '#5E3014', 1.2)),
  teriyaki: () => plate(p('M8 24q2-9 15-9q15 0 17 7q-2 5-16 5q-15 1-16-3z', '#8F4A1E') + p('M11 21q5-5 13-4q9 0 12 3', 'none', 'stroke="#E0A05A" stroke-width="2" stroke-linecap="round"') + dots([[18, 22], [25, 21], [31, 23]], .9, '#FFF2D2')),
  nutbar: () => plate([[9, 20], [9, 13]].map(([x, y]) => r(x, y, 30, 6.5, '#C58A45', 2, edge('#8E5D27', .9)) + dots([[x + 5, y + 2], [x + 15, y + 4], [x + 25, y + 2]], 1.7, '#F0DDB4') + dots([[x + 10, y + 4], [x + 20, y + 2]], 1.5, '#7A4A22')).join('')),
  furikake: () => bowl('#3D6EA5', '#FFFFFF', p('M7 19q3-12 17-12t17 12q-17 5-34 0z', '#FFFFFF', edge('#DCE1E4')) + ln('M16 12l4 1M24 9l4 2M21 15l4-1M29 14l4 2M15 17l3-1', '#CFC6B4', 1.8) + dots([[19, 10], [27, 13], [32, 12], [23, 12]], 1, '#3F7A4A')),
  nimono: () => bowl('#2F3E48', '#C9A06A', c(14, 17, 4, '#EE8434') + r(20, 13, 8, 7, '#F2E8D5', 2) + e(33, 17, 5, 3.5, '#8A6242') + ln('M25 20l8 1M12 21l6 1', '#6FB35F', 2.4)),
  foil: () => p('M3 29l7-15l9 3l8-5l8 4l7-2l3 15q-21 6-42 0z', '#CBD3D8', edge('#98A4AB')) + e(24, 23, 14, 5, '#EEF2F4') + [[17, 23], [25, 21], [32, 24]].map(([x, y]) => p(`M${x - 5} ${y}q5-8 10 0z`, '#9B6B48') + r(x - 1.5, y - 1, 3, 4, '#F2E8D5', 1)).join(''),
  mixrice: () => bowl('#3D6EA5', '#E9D2A6', p('M7 19q3-12 17-12t17 12q-17 5-34 0z', '#F0DDB6', edge('#D4BC8A')) + [[16, 14], [26, 11], [32, 16], [22, 17]].map(([x, y]) => p(`M${x - 3} ${y}q3-5 6 0z`, '#8A6242')).join('')),
  walnuttofu: () => plate(r(12, 15, 24, 11, '#FFFFFF', 2, edge('#D6DDE0')) + p('M13 15q11-5 22 0q0 4-3 4q-2 4-5 0q-4 3-7 0q-5 2-7-4z', '#A77B4F') + dots([[19, 15], [25, 14], [30, 16]], 1.4, '#7A5231')),
  seabream: () => plate(p('M6 21q11-13 25-3l9-6q-3 9 1 14l-10-4q-13 10-25-1z', '#E58C7C') + p('M13 15q7-7 15 0z', '#D0705F') + c(11, 20, 1.4, '#1D2B33') + ln('M18 17l2 7M24 16l2 8', '#C4604F', 1.2)),
  mikan: () => plate(c(15, 21, 6.5, '#D9483B') + ln('M15 14.500v-3', '#5B4636', 1.6) + [[27, 23], [37, 23], [32, 16]].map(([x, y]) => e(x, y, 5.5, 4.8, '#F09436', edge('#D0761C', .7)) + c(x, y - 3, .9, '#4B8A3C')).join('')),
  bottle: () => r(20, 2, 8, 5, '#F4F6F7', 1, edge('#B9C3C9')) + p('M20 7h8q0 4 4 7v17q0 3-3 3H19q-3 0-3-3V14q4-3 4-7z', '#B87A3A', 'opacity=".92"') + r(16, 17, 16, 10, '#FFF6DF', 0, edge('#D9C39C', .7)) + ln('M24 25v-5M21.500 21l2.500 2l2.500-2', '#C99838', 1.4),
  tray: () => r(2, 17, 44, 17, '#39464F', 3) + r(5, 19, 17, 12, '#FFFFFF', 1.5) + r(25, 19, 18, 6, '#8CC084', 1.5) + r(25, 27, 8, 4, '#EE8434', 1) + r(35, 27, 8, 4, '#C98A4E', 1) + r(3, 16, 42, 17, '#CFE8F4', 3, 'opacity=".38" stroke="#FFFFFF" stroke-width="1.5"') + r(17, 14, 14, 6, '#FFFFFF', 1, edge('#98A4AB')) + ln('M20 17h8', '#5E7480', 1.4),
};
export const DISHES = Object.keys(DISH);
export const dish = k => `<svg viewBox="0 0 48 40" aria-hidden="true">${DISH[k]()}</svg>`;

// ---- People ----
// Nobody's needs can be told from how they look, so clothes here are only clothes. The same people turn up all through these pages.
const CAP = /<path d="M-20-20q20-20 40 0l-2 5q-18-7-36 0z".*?<circle cx="0" cy="-23" r="3" fill="#F2C14E" \/>/;
const FUR = { snow: ['bear', '#9B6B48', '#F4F1EA'], grey: ['bear', '#9B6B48', '#98A3AC'], sand: ['rabbit', '#F3EDEA', '#D8B48C'], dark: ['shiba', '#E0A050', '#94705A'] };
const ON = {
  // A scarf goes round the whole head, with the face open. Ears are under it, so they're taken away first.
  scarf: f => p('M-30-3q-2-31 30-31t30 31q2 22-9 30q-21 9-42 0q-11-8-9-30z', f) + 'FACE' + p('M-25 22q25 13 50 0l-3 14q-22 9-44 0z', f) + ln('M-20 27q20 9 38-1', '#00000026', 1.6),
  kippah: f => p('M-12-25q12-8 24 0q-12 5-24 0z', f), glasses: () => c(-10, -5, 7, '#FFFFFF33', 'stroke="#2E3A43" stroke-width="2"') + c(10, -5, 7, '#FFFFFF33', 'stroke="#2E3A43" stroke-width="2"') + ln('M-3-5h6', '#2E3A43', 2), bandana: f => p('M-26-10q2-20 26-20t26 20q-26-9-52 0z', f) + dots([[-12, -19], [0, -23], [12, -19]], 1.6, '#FFFFFF'),
  apron: () => p('M-13 30h26l4 28h-34z', '#FFFFFF', edge('#C6CED3')) + ln('M-13 30l-6-8M13 30l6-8', '#C6CED3', 2.4), tie: () => p('M-3 22h6l-1 5l3 15l-5 6l-5-6l3-15z', '#28405E'),
};
export function person({ kind, on = '', coat }, x, y, k = 1) {
  const [base, from, to] = FUR[kind] || [kind]; let s = animal(base, x, y, k).replace(CAP, ''); if (from) s = s.replaceAll(from, to);
  if (coat) s = s.replace(/(<path d="M-17 58q0-28 17-28t17 28z" fill=")[^"]+/, `$1${coat}`);
  for (const o of on.split(' ').filter(Boolean)) {
    const [n, f = '#3E6FA3'] = o.split(':');
    if (n === 'scarf') { const [a, b] = ON.scarf(f).split('FACE'); s = s.replace(/<g class="a-ear">.*?<\/g><g class="a-ear r">.*?<\/g>/, a).replace(/(<g class="a-head">.*)(<\/g><\/g><\/g><\/g>)$/, (_, m, z) => m + b + z).replace(/<ellipse cx="0" cy="-4" rx="27" ry="24"/, '<ellipse cx="0" cy="-3" rx="23" ry="21"'); }
    else if (['apron', 'tie'].includes(n)) s = s.replace('<g class="a-head">', ON[n](f) + '<g class="a-head">'); else s = s.replace(/<\/g><\/g><\/g><\/g>$/, ON[n](f) + '</g></g></g></g>');
  }
  return s;
}

// ---- Places ----
const window_ = (x, y, w = 76, q = 56) => r(x, y, w, q, '#FFFFFF', 3, edge('#B9A78E', 2)) + r(x + 5, y + 5, w - 10, q - 10, '#BDE4F4') + ln(`M${x + w / 2} ${y + 4}v${q - 8}`, '#FFFFFF', 3);
const strips = (x, y, list, f) => list.map((s, i) => r(x + i * 34, y, 26, 62, '#FFF9EC', 1, edge('#D8C39C')) + [...s].map((ch, n) => t(x + 13 + i * 34, y + 16 + n * 14, ch, f, 12)).join('')).join('');
const PLACES = {
  diner: o => r(0, 0, 480, 300, '#F6E7CF') + r(0, 0, 480, 20, '#8C643E') + strips(24, 42, o.menu || ['そば', 'うどん', '天丼', '定食'], '#8A2A1F') + r(360, 26, 92, 44, '#5B4636', 2) + r(365, 31, 82, 34, '#FFF3DC') + t(406, 55, o.sign || '食堂', '#8A2A1F', 20), izakaya: o => r(0, 0, 480, 300, '#E9CFA6') + r(0, 0, 480, 20, '#5B3A26') + [40, 110, 370, 440].map(x => ln(`M${x} 20v14`, '#5B3A26', 2) + e(x, 52, 17, 20, '#D9483B') + r(x - 9, 31, 18, 5, '#2E2622', 1) + r(x - 9, 69, 18, 5, '#2E2622', 1)).join('') + strips(174, 22, o.menu || ['枝豆', '焼鳥', '豆腐', '刺身'], '#5B3A26'),
  home: () => r(0, 0, 480, 300, '#F3EADB') + window_(44, 42) + r(330, 40, 104, 64, '#C9A878', 2) + r(336, 46, 92, 52, '#8FB6A0') + p('M336 98l26-28l20 16l16-12l30 24z', '#5E8C72') + c(410, 60, 7, '#FFE9A8') + ln('M0 120h480', '#E2D3BA', 2), office: () => r(0, 0, 480, 300, '#E8EDF2') + window_(36, 36, 120, 66) + r(330, 38, 112, 66, '#FFFFFF', 3, edge('#9AA8AF', 2)) + ln('M344 88l18-20l16 10l30-26', '#2F7FC1', 4),
  school: () => r(0, 0, 480, 300, '#F4F1E4') + r(96, 30, 288, 82, '#8C643E', 3) + r(103, 37, 274, 68, '#3D6F5B') + t(240, 80, '給食', '#FFFFFF', 26) + r(28, 36, 44, 60, '#FFFFFF', 2, edge('#C6CED3')) + ln('M36 50h28M36 62h28M36 74h20', '#9AA8AF', 3), shop: () => r(0, 0, 480, 300, '#EFF5F3') + [34, 88, 142].map((y, j) => r(20, y, 440, 46, '#DDE5E3', 2) + Array.from({ length: 13 }, (_, i) => r(28 + i * 33, y + 10 + (i * 7 + j * 5) % 9, 25, 36 - (i * 7 + j * 5) % 9, ['#F2C14E', '#E8776A', '#8CC084', '#7FA9C4', '#B79AC8', '#EE8434'][(i + j * 2) % 6], 3)).join('') + r(20, y + 46, 440, 5, '#9AA8AF', 1)).join(''),
  hall: () => r(0, 0, 480, 300, '#EAF0EC') + window_(40, 34, 90, 70) + window_(350, 34, 90, 70) + r(176, 10, 128, 42, '#FFFFFF', 4, edge('#8C98A0', 2)) + t(240, 39, 'ようこそ', '#2E6B44', 22),
};
export const PLACE_NAMES = Object.keys(PLACES);
/** People sit or stand behind a table or a counter, so nobody's feet or chairs are ever in view. */
export function scene(place, { who = [], dishes = [], sign, menu } = {}) {
  const wood = { office: ['#DDE3E7', '#B9C4CB'], school: ['#E2BE8A', '#B98F55'], shop: ['#F4F7F8', '#C3CED1'], hall: ['#FFFFFF', '#D3DDE2'] }[place] || ['#D2A066', '#A06A3C'], n = who.length, gap = n > 3 ? 112 : 136;
  const people = who.map((w, i) => person(w, w.x ?? 240 + (i - (n - 1) / 2) * gap, 156, n > 3 ? 1.12 : 1.3)).join(''), m = dishes.length, step = Math.min(84, 420 / Math.max(1, m)), size = Math.min(1.5, step / 50);
  return `<svg viewBox="0 0 480 300" aria-hidden="true">${PLACES[place]({ sign, menu }) + people + r(-4, 210, 488, 46, wood[0]) + r(-4, 254, 488, 50, wood[1]) + r(-4, 254, 488, 5, '#00000018') + dishes.map((d, i) => { const x = 240 + (i - (m - 1) / 2) * step; return e(x, 243, 22 * size, 4, '#0000001F') + at(x - 24 * size, 243 - 34 * size, size, DISH[d]()); }).join('')}</svg>`;
}
