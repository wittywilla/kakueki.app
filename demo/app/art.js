// Flat drawings for the animated side quests. All original.
const r = (x, y, w, h, f, rx = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${rx}" ${more}/>`;
const c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`;
const e = (x, y, a, b, f, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${more}/>`;
const p = (d, f = 'none', more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
const ln = (d, s, w = 2) => p(d, 'none', `stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const t = (x, y, s, f, size = 14, more = '') => `<text x="${x}" y="${y}" fill="${f}" font-size="${size}" font-weight="600" text-anchor="middle" font-family="Hiragino Sans,Noto Sans JP,Yu Gothic UI,sans-serif" ${more}>${s}</text>`;
const bottle = (body, cap, label) => r(19, 5, 10, 6, cap, 2) + p('M18 11h12l3 8v20a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V19z', body) + r(15, 23, 18, 11, label);
const veg = (x, col, rot) => `<g transform="rotate(${rot} ${x} 26)">${p(`M${x - 5} 16h10l-4 27q-1 2-2 0z`, col)}${p(`M${x} 16q-7-9-4-11q3 1 4 6q1-6 4-6q3 3-4 11z`, '#4FA05A')}</g>`;
const ICON = {
  onigiri: p('M24 6q4 0 6 4l12 23q3 8-6 8H12q-9 0-6-8l12-23q2-4 6-4z', '#FBFAF5', 'stroke="#D8D3C4"') + r(16, 27, 16, 14, '#26332C', 2),
  sando: p('M6 38L36 8q6 2 6 10v20z', '#F4D9A5') + p('M12 38L38 12v26z', '#FFF7E6') + ln('M17 34h20', '#6FB35F', 4) + ln('M22 28h15', '#E8776A', 4),
  bento: r(4, 12, 40, 26, '#3A2A2A', 5) + r(8, 16, 17, 18, '#FDFCF7', 2) + c(16, 25, 3, '#D9483B') + r(27, 16, 13, 8, '#E2A24A', 2) + r(27, 26, 13, 8, '#6FB35F', 2),
  nikuman: p('M5 34q0-20 19-22q19 2 19 22q-2 6-19 6t-19-6z', '#FFF6E8', 'stroke="#E2D2B8"') + ln('M24 12q-1 6-7 9M24 12q1 6 7 9M24 12v9', '#DCC9A8', 2),
  melonpan: e(24, 27, 19, 14, '#F0D27A') + ln('M10 22l22 17M18 15l22 17M38 21L16 39M30 14L9 31', '#D1A94A', 2),
  ocha: bottle('#7DB55A', '#F4F7F2', '#F7F5E4'), mizu: bottle('#BEE3F2', '#3D8FC4', '#4BA3D8'),
  coffee: r(13, 8, 22, 34, '#5A3A28', 5) + r(13, 18, 22, 13, '#E7C48A') + e(24, 9, 10, 3, '#C9CED2'),
  purin: p('M14 14h20l5 24q-15 6-30 0z', '#F6D477') + p('M14 14h20l1 6q-11 4-22 0z', '#8A4B22'),
  ice: p('M15 24h18l-9 20z', '#E0A860') + c(18, 19, 8, '#F7B8C4') + c(30, 19, 8, '#FFF3DC') + c(24, 12, 8, '#A9D9B5'),
  kasa: p('M4 25q3-18 20-18t20 18q-5-4-10 0q-5-4-10 0q-5-4-10 0q-5-4-10 0z', '#4A7FC1') + ln('M24 25v14q0 4 4 4t4-4', '#5B4636', 3),
  niku: r(4, 14, 40, 24, '#FFFFFF', 4, 'stroke="#D9DEE1"') + e(24, 26, 16, 9, '#F0A5A0') + ln('M12 27q6-6 12-1t12-2', '#FFF0EC', 3),
  ninjin: veg(15, '#EE8434', -12) + veg(31, '#F09446', 12), tamanegi: c(17, 28, 12, '#D9974A') + c(32, 30, 11, '#E3A85D') + ln('M17 16v-8M32 19v-7', '#B87A35', 3) + ln('M12 22q-3 6 0 12M37 25q3 5 0 10', '#C08038', 1.5),
  jagaimo: e(17, 29, 12, 10, '#CFA66B') + e(32, 24, 11, 9, '#DBB57C') + c(13, 27, 1.4, '#8F6B3B') + c(20, 32, 1.4, '#8F6B3B') + c(33, 22, 1.4, '#8F6B3B'),
  ruu: r(8, 9, 32, 31, '#C4402F', 3) + e(24, 24, 11, 8, '#F7E6C4') + e(22, 24, 6, 5, '#8A4B22') + t(24, 38, 'カレー', '#fff', 7),
  tofu: r(6, 18, 36, 20, '#EAF3F6', 3) + r(10, 14, 28, 18, '#FFFFFF', 2, 'stroke="#D6DDE0"') + ln('M10 20h28', '#E8EDEF', 1.5),
  hakusai: p('M24 6q16 4 14 24q-2 12-14 12t-14-12q-2-20 14-24z', '#A9D27A') + p('M24 18q8 8 6 24h-12q-2-16 6-24z', '#FAFBEF') + ln('M24 20v20', '#D5E3B5', 1.5),
  negi: ln('M12 42L22 20M20 43l6-23M28 43l1-23', '#FBFBF3', 5) + ln('M22 20L17 6M26 20V5M29 20l7-13', '#4FA05A', 5),
  sakana: p('M4 25q12-15 27-3l11-8q-3 11 0 22l-11-8q-15 12-27-3z', '#7FA9C4') + p('M4 25q12 11 27 3q-13-1-27-3z', '#E8F0F4') + c(12, 23, 2, '#1D2B33'),
  tamago: r(4, 26, 40, 14, '#C9CED2', 4) + [12, 24, 36].map(x => e(x, 23, 6, 8, '#FFF3E2', 'stroke="#E5D2B8"')).join(''),
  gyunyu: p('M13 15l6-9h10l6 9v28H13z', '#FFFFFF', 'stroke="#CBD5DA"') + r(13, 24, 22, 11, '#4BA3D8') + t(24, 33, '牛乳', '#fff', 9),
  nori: r(10, 7, 28, 35, '#2F4A3B', 2) + r(10, 17, 28, 13, '#E9D9A6') + t(24, 27, 'のり', '#2F4A3B', 10), gohan: p('M5 24h38q-2 18-19 18T5 24z', '#3D6EA5') + p('M8 24q2-14 16-14t16 14z', '#FFFFFF', 'stroke="#E0E4E6"'),
  ringo: p('M24 15q-15-6-17 9q0 17 12 18q3 0 5-1q2 1 5 1q12-1 12-18q-2-15-17-9z', '#D9483B') + ln('M24 15q0-6 4-9', '#6B4A2B', 2.5) + e(32, 9, 5, 2.5, '#5FA85A'), choco: r(9, 8, 30, 34, '#6B3E26', 3) + ln('M9 19h30M9 30h30M19 8v34M29 8v34', '#8C5A3C', 1.5) + r(9, 26, 30, 16, '#C4402F', 2),
};
export const icon = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${ICON[k]}</svg>`;

// Everyone in town is an animal, like Mike.
const FACE = '#3A2B2B';
export function animal(kind, x, y, k = 1, id = '', feet = '') {
  const o = { shiba: ['#E0A050', '#FFF4E2', '#2F9A63'], penguin: ['#33475B', '#FFFFFF', '#28405E'], rabbit: ['#F3EDEA', '#FFFFFF', '#9A78B5'], bear: ['#9B6B48', '#F0D9BE', '#C4402F'], tanuki: ['#A98A6B', '#F2E3CF', '#28405E'] }[kind];
  const ears = kind === 'rabbit' ? e(-11, -46, 6, 20, o[0]) + e(11, -46, 6, 20, o[0]) + e(-11, -44, 3, 14, '#F2B7BE') + e(11, -44, 3, 14, '#F2B7BE') : kind === 'shiba' ? p('M-24-14l1-20l15 9zM24-14l-1-20l-15 9z', o[0]) : kind === 'penguin' ? '' : c(-18, -24, 8, o[0]) + c(18, -24, 8, o[0]);
  const hat = ['penguin', 'tanuki'].includes(kind) ? p('M-20-20q20-20 40 0l-2 5q-18-7-36 0z', '#1F3350') + r(-20, -19, 40, 5, '#C4402F', 2) + c(0, -23, 3, '#F2C14E') : '';
  const muzzle = kind === 'penguin' ? e(0, 2, 17, 15, o[1]) + p('M-5 2h10l-5 6z', '#F2A33A') : e(0, 6, 13, 9, o[1]) + e(0, 2, 3.2, 2.2, FACE) + ln('M-4 8q2 3 4 0q2 3 4 0', FACE, 1.6);
  return `<g transform="translate(${x} ${y}) scale(${k})"><g class="npc" ${id && `id="${id}"`}>${feet && e(-10, 58, 9, 4.5, feet) + e(10, 58, 9, 4.5, feet)}${p('M-24 58q-2-36 24-36t24 36z', o[0]) + p('M-17 58q0-28 17-28t17 28z', o[2])}${ears}${e(0, -4, 27, 24, o[0])}${muzzle}<g class="blink">${c(-10, -5, 3, FACE) + c(10, -5, 3, FACE)}</g>${e(-17, 3, 4, 2.5, '#F29C9C', 'opacity=".6"') + e(17, 3, 4, 2.5, '#F29C9C', 'opacity=".6"')}${hat}</g></g>`;
}
const cloud = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${e(0, 0, 24, 10, '#fff') + e(-10, -6, 12, 9, '#fff') + e(9, -8, 14, 11, '#fff')}</g>`;
const SKY = { sun: ['#BDE4F4', '#EAF7FB'], rain: ['#8FA3B1', '#C2CDD4'], evening: ['#F5B183', '#FCE3C0'] };
const sky = (w, h = 150) => `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SKY[w][0]}"/><stop offset="1" stop-color="${SKY[w][1]}"/></linearGradient></defs>${r(0, 0, 400, h, 'url(#sk)')}<g class="drift">${cloud(70, 34) + cloud(330, 26, .8)}</g>` + (w === 'evening' ? c(26, 78, 20, '#F7824A') : '');
const town = (y, a = '#A9C1CE', b = '#93AFBF') => [[0, 40], [46, 62], [92, 34], [140, 52], [196, 70], [244, 38], [292, 58], [344, 44]].map(([x, h], i) => r(x, y - h, 44, h, i % 2 ? a : b, 2) + [0, 1, 2].map(k => r(x + 7 + k * 12, y - h + 9, 6, 8, '#FFF3C4', 1, 'opacity=".75"')).join('')).join('');
const shopfront = (w, sign, band, kana) => sky(w, 190) + town(188) + r(0, 190, 400, 50, '#B9BEC2') + r(0, 186, 400, 6, '#D9DDDF') + r(50, 62, 300, 128, '#F5F3EC', 4) + r(50, 62, 300, 34, band, 4) + r(50, 88, 300, 5, '#fff') + t(200, 85, sign, '#fff', 18) + r(64, 106, 86, 74, '#D8F0F5', 3) + r(250, 106, 86, 74, '#D8F0F5', 3) + t(293, 172, kana, band, 12) + [0, 1, 2].map(i => r(72 + i * 26, 118 + i % 2 * 6, 20, 26, ['#F2C14E', '#E8776A', '#8CC084'][i], 2) + r(258 + i * 26, 124 - i % 2 * 6, 20, 26, ['#8CC084', '#7FA9C4', '#F2C14E'][i], 2)).join('') + r(160, 104, 80, 86, '#FFF7DC') + `<g class="gl">${r(160, 104, 40, 86, '#BFE3EC', 1, 'stroke="#7F979F" stroke-width="2"')}</g><g class="gr">${r(200, 104, 40, 86, '#BFE3EC', 1, 'stroke="#7F979F" stroke-width="2"')}</g>`;
const shelves = (cols, wall, floor) => r(0, 0, 400, 180, wall) + r(0, 178, 400, 62, floor) + [0, 1, 2, 3, 4, 5, 6].map(i => ln(`M${i * 70 - 20} 240L${120 + i * 28} 180`, '#00000012', 2)).join('') + [30, 90, 150].map(y => r(20, y + 30, 360, 6, '#8C98A0', 2) + Array.from({ length: 16 }, (_, i) => r(26 + i * 22, y + 2 + (i * 7 + y) % 9, 16, 28 - (i * 7 + y) % 9, cols[(i * 3 + y / 30) % cols.length], 3)).join('')).join('') + [90, 200, 310].map(x => r(x - 34, 6, 68, 7, '#FFFFFF', 3)).join('');
const counter = (npc, wall, band, extra) => r(0, 0, 400, 180, wall) + r(0, 20, 400, 26, band) + extra + animal(npc, 250, 86, 1.05, 'npc') + r(300, 88, 58, 44, '#3B4A54', 4) + r(306, 94, 46, 22, '#A8E6C3', 2) + r(0, 132, 400, 14, '#F7F3E8') + r(0, 146, 400, 94, '#D9CDB4') + r(130, 124, 86, 9, '#5A6670', 3) + `<g class="belt" transform="translate(150 84)"></g>`;
const platformBase = w => sky(w, 160) + town(140) + r(0, 0, 400, 16, '#6B7C88') + r(60, 16, 8, 150, '#8C9AA4') + r(330, 16, 8, 150, '#8C9AA4');
const train = (dest = '') => r(-10, 50, 420, 108, '#EEF1F2', 14) + r(-10, 112, 420, 14, '#3E8E5A') + r(-10, 128, 420, 4, '#3E8E5A') + [18, 262].map(x => r(x, 66, 100, 38, '#5E7C8B', 5) + r(x + 6, 71, 40, 28, '#A9CBD8', 3)).join('') + r(132, 26 + 30, 116, 13, '#1E1E1E', 2) + t(190, 66, dest, '#F6B34A', 10) + r(148, 72, 84, 86, '#FFF3D1') + `<g class="gl">${r(148, 72, 42, 86, '#D5DBDE', 0, 'stroke="#9AA6AD" stroke-width="2"') + r(156, 80, 26, 34, '#A9CBD8', 3)}</g><g class="gr">${r(190, 72, 42, 86, '#D5DBDE', 0, 'stroke="#9AA6AD" stroke-width="2"') + r(198, 80, 26, 34, '#A9CBD8', 3)}</g>`;
const edge = r(0, 170, 400, 70, '#C9CDD0') + r(0, 178, 400, 9, '#F2C14E') + Array.from({ length: 40 }, (_, i) => c(5 + i * 10, 182.5, 1.6, '#C99A2E')).join('');
const strip = i => `<g transform="translate(${i * 400} 0)">${[[10, 50, 60], [84, 34, 40], [150, 66, 54], [230, 44, 70], [320, 58, 50]].map(([x, h, w], k) => r(x, 122 - h, w, h, ['#A3BFCC', '#C9B7A0', '#9DB7A0', '#B3BCCB', '#C7A99B'][k], 2) + [0, 1, 2].map(q => r(x + 6 + q * 13, 130 - h, 7, 9, '#FFF6D6', 1)).join('')).join('') + [[72, 12], [215, 14], [306, 11]].map(([x, q]) => c(x, 114, q, '#74A878')).join('') + r(0, 122, 400, 10, '#86AC7E')}</g>`;
export const FRAMES = {
  'konbini-out': o => shopfront(o.weather, 'ミケマート', '#2F9A63', 'おにぎり'), 'supa-out': o => shopfront(o.weather, 'スーパー まるやま', '#C4402F', 'やさい'),
  'konbini-in': () => shelves(['#F2C14E', '#E8776A', '#8CC084', '#7FA9C4', '#F7B8C4', '#B79AC8'], '#EFF5F3', '#DDE3E2'), 'supa-in': () => shelves(['#8CC084', '#EE8434', '#D9483B', '#A9D27A', '#F2C14E', '#D9974A'], '#F8F1E3', '#E4DAC6'),
  'konbini-till': () => counter('shiba', '#EFF5F3', '#2F9A63', r(20, 60, 70, 72, '#5A6670', 5) + r(26, 66, 58, 58, '#FFE3A8', 3) + c(42, 88, 10, '#FFF6E8') + c(66, 88, 10, '#FFF6E8') + r(32, 106, 46, 12, '#D98B45', 5) + `<g class="puff">${ln('M46 58q-4-6 0-11t0-10M62 58q-4-6 0-11t0-10', '#C5CDD1', 3)}</g>`),
  'supa-till': () => counter('bear', '#F8F1E3', '#C4402F', r(24, 62, 70, 70, '#FFFFFF', 4, 'stroke="#D8CDB6"') + t(59, 90, '本日の', '#C4402F', 13) + t(59, 112, '特売', '#C4402F', 20)),
  'station-gate': o => sky(o.weather, 60) + r(0, 40, 400, 140, '#E9E4D8') + r(0, 40, 400, 30, '#28405E') + t(78, 61, 'きっぷうりば', '#fff', 14) + t(222, 61, '改札口', '#fff', 14) + [30, 84].map(x => r(x, 90, 42, 76, '#5E7C8B', 4) + r(x + 6, 97, 30, 26, '#BDE4F4', 2)).join('') + r(0, 176, 400, 64, '#C9C3B4') + animal('penguin', 349, 100, .95, 'npc') + r(310, 138, 78, 42, '#8C7B63', 4) + [150, 212, 274].map(x => r(x, 128, 18, 58, '#4A5A66', 4) + r(x + 2, 131, 14, 9, '#55B8E0', 3)).join('') + `<g class="flap">${r(168, 146, 22, 9, '#F2A33A', 2) + r(190, 146, 22, 9, '#F2A33A', 2)}</g>`,
  'station-platform': o => platformBase(o.weather) + r(0, 158, 400, 14, '#6E6A66') + `<g class="rolling">${train(o.dest)}</g>` + edge + e(352, 196, 24, 4, '#00000022') + animal('penguin', 352, 148, .8, 'npc', '#F2A33A'),
  'train-in': o => r(0, 0, 400, 240, '#EFEBE1') + `<svg x="24" y="34" width="352" height="98" viewBox="24 34 352 98">${sky(o.weather, 140)}<g class="scroll">${strip(0) + strip(1)}</g></svg>` + [24, 200].map(x => r(x, 34, 176, 98, 'none', 8, 'stroke="#B9C0C2" stroke-width="7"')).join('') + ln('M0 20h400', '#B9C0C2', 5) + [50, 110, 170, 230, 290, 350].map(x => `<g class="strap" style="transform-origin:${x}px 20px">${ln(`M${x} 20v14`, '#8F9AA0', 2) + c(x, 41, 7, 'none', 'stroke="#fff" stroke-width="3.5"')}</g>`).join('') + (o.rack ? ln('M236 30h62M240 30v-8M294 30v-8', '#8F9AA0', 3) + r(250, 8, 34, 20, '#C4402F', 4) + ln('M260 8q7-8 14 0', '#8A2A1F', 3) : '') + r(0, 140, 400, 44, '#4E8A72', 6) + r(0, 180, 400, 22, '#3D6F5B') + r(0, 202, 400, 38, '#B9B3A6') + (o.who ? animal(o.who, 268, 134, .95, 'npc') : ''),
  'station-arrive': o => platformBase(o.weather) + r(0, 158, 400, 14, '#6E6A66') + `<g class="leaving">${train(o.dest)}</g>` + edge + r(118, 84, 164, 48, '#FFFFFF', 4, 'stroke="#28405E" stroke-width="2"') + r(118, 116, 164, 8, '#3E8E5A') + t(200, 108, o.dest || '', '#1D2B33', 20) + r(196, 132, 8, 46, '#6B7C88'),
};
export const frame = (name, o) => `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FRAMES[name](o)}</svg>`;
