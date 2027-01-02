// Pictures for the symbols and gestures pages: the marks themselves, townspeople making big gestures, and the things marks are found on.
// Close-up hands come from hands.js. Everything here is drawn for Kakueki.
import { animal as town } from './art.js';
import { folk } from './daily-art.js';
const r = (x, y, w, h, f, q = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${more}/>`, c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`, e = (x, y, a, b, f, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${more}/>`;
const p = (d, f = 'none', more = '') => `<path d="${d}" fill="${f}" ${more}/>`, ln = (d, s = 'currentColor', w = 9, more = '') => p(d, 'none', `stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}`);
const tx = (x, y, s, size, f = 'currentColor', more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${f}" font-family="Hiragino Sans,Noto Sans JP,Yu Gothic UI,sans-serif" lang="ja" ${more}>${s}</text>`;
const g = (x, y, k, ...kids) => `<g transform="translate(${x} ${y}) scale(${k})">${kids.join('')}</g>`, turn = (a, x, y, ...kids) => `<g transform="rotate(${a} ${x} ${y})">${kids.join('')}</g>`;
const svg = (w, h, kids, cls = '') => `<svg viewBox="0 0 ${w} ${h}" class="gart ${cls}" aria-hidden="true">${kids}</svg>`;

// ---- The marks. Each fits a 100 by 100 square and takes the color of the text around it. ----
const petal = (n, d, a, b) => Array.from({ length: n }, (_, i) => turn(360 / n * i, 50, 50, p(`M${50 - a} ${50 - d}a${a} ${b} 0 0 1 ${2 * a} 0`, 'none', 'stroke="currentColor" stroke-width="5" stroke-linecap="round"'))).join('');
const MARKS = {
  maru: c(50, 50, 33, 'none', 'stroke="currentColor" stroke-width="9"'), batsu: ln('M22 22L78 78M78 22L22 78'), sankaku: ln('M50 20L84 78H16z'), nijumaru: c(50, 50, 36, 'none', 'stroke="currentColor" stroke-width="7.5"') + c(50, 50, 18, 'none', 'stroke="currentColor" stroke-width="7.5"'),
  check: ln('M20 52L42 76L82 24'), dash: ln('M22 50H78'), hanamaru: ln('M50 51q5-6 8 1q1 10-10 10q-13-2-12-15q3-13 17-13q17 2 17 19q-1 18-20 19q-19-1-21-20', 'currentColor', 5) + petal(8, 31, 11.5, 11),
  kome: ln('M24 24L76 76M76 24L24 76', 'currentColor', 6) + [[50, 20], [50, 80], [20, 50], [80, 50]].map(([x, y]) => c(x, y, 6.5, 'currentColor')).join(''), yubin: ln('M20 22H80M20 44H80M50 44V84', 'currentColor', 9, 'style="stroke-linecap:butt"'),
  noma: tx(50, 78, '々', 78), shime: tx(50, 78, '〆', 78),
};
export const MARK_NAMES = Object.keys(MARKS);
export const mark = k => `<svg viewBox="0 0 100 100" class="gmark" aria-hidden="true">${MARKS[k]}</svg>`;

// ---- Townspeople from the front. Arms are in the same units as animal() in art.js: the head is at 0,-4 and the shoulders are at 18,28. ----
const FUR = { shiba: ['#E0A050', '#B97B31'], bear: ['#9B6B48', '#744C30'], tanuki: ['#A98A6B', '#806449'], redpanda: ['#B9562F', '#8A3B1C'], penguin: ['#33475B', '#1F2E3D'], rabbit: ['#F3EDEA', '#BFB2AD'], owl: ['#8C6B4F', '#67492F'] };
// Only station staff wear the cap here. The shop clerk has an apron, the teacher is an owl, and the penguin is you, the learner.
const APRON = p('M-13 27h26v9l4 22h-34l4-22z', '#FFFFFF', 'stroke="#C6CED3" stroke-width="1.4"') + ln('M-13 28l-5-7M13 28l5-7', '#C6CED3', 2.2) + ln('M-6 45h12', '#C6CED3', 1.6);
const animal = (kind, x, y) => (kind === 'redpanda' ? folk(kind, x, y, 1, { sit: true, coat: '#6E8F6A', wear: APRON }) : ['owl', 'penguin'].includes(kind) ? folk(kind, x, y, 1, { sit: true, ...(kind === 'penguin' && { coat: '#F2C14E' }) }) : town(kind, x, y));
// The head moved, tilted or lowered, with the body where it was.
const headAt = (kind, how) => animal(kind, 0, 0).replace('<g class="a-head">', `<g transform="${how}"><g class="a-head">`).replace(/<\/g><\/g><\/g><\/g>$/, '$&</g>');
// A phone. Its lower end is by the mouth and its upper end by the ear.
const phone = (x, y, a) => turn(a, x, y, r(x - 5, y - 14, 10, 28, '#2A3440', 3, 'stroke="#F4F1EA" stroke-width="1.2"') + ln(`M${x - 1.5} ${y - 10.5}h3`, '#8FA0AC', 1.4));
const TUCK = 'rotate(13 0 16)', tucked = phone(27, 11, 24);
// The outline is hidden where an arm meets the body, so it grows out of the shoulder.
const arm = (kind, d, end) => { const [f, s] = FUR[kind], [x, y] = d.match(/-?[\d.]+/g).map(Number), n = Math.sign(x); return ln(d, s, 13.5) + c(...end, 7.9, s) + ln(d, f, 10.5) + c(...end, 6.4, f) + c(x - n * 3.5, y + 1.5, 6.9, f); };
// An open paw held upright, seen from its edge.
const palm = (kind, x, y, a = 0) => turn(a, x, y, e(x, y, 5.700, 12.5, FUR[kind][1]) + e(x, y, 4.2, 11, FUR[kind][0]));
const both = (kind, d, end) => arm(kind, d, end) + `<g transform="scale(-1 1)">${arm(kind, d, end)}</g>`;
const swish = (d, s = '#4A7FA8') => ln(d, s, 2.6);
const POSE = {
  rest: k => both(k, 'M-19 29Q-27 38-25 49', [-25, 50]),
  circle: k => both(k, 'M-19 30C-50 20-62-46-8-58', [-5, -58]),
  cross: k => arm(k, 'M19 30L31 50L-13 24', [-16, 22]) + arm(k, 'M-19 30L-31 50L13 24', [16, 22]),
  nose: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-35 42L-15 14', [-13, 11]) + ln('M-12 11L-2.500 4', FUR[k][1], 6.5) + ln('M-12 11L-2.500 4', FUR[k][0], 4),
  no: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-34 46L-5 31', [-2, 29]) + palm(k, 0, 17) + swish('M-13 11l-6 6l6 6M13 11l6 6l-6 6', '#2F5F86'),
  raise: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30Q-38 8-36-42', [-36, -45]),
  pray: k => both(k, 'M-19 31L-29 46L-9 39', [-7, 37]) + palm(k, -4.300, 27) + palm(k, 4.300, 27),
  sorry: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-33 45L-10 27', [-7, 24]) + palm(k, -5, 14),
  give: k => `<g>${r(-13, 34, 26, 17, '#C9C2B4', 2)}${r(-12, 35, 24, 15, '#FFFDF7', 1.5)}${ln('M-7 40h14M-7 45h9', '#9AA3AB', 1.6)}</g>` + both(k, 'M-19 30L-28 45L-16 43', [-14, 43]),
  peace: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-38 38L-37 8', [-37, 5]) + ln('M-40 1l-3-10M-35 1l4-10', FUR[k][1], 6) + ln('M-40 1l-3-10M-35 1l4-10', FUR[k][0], 3.8),
  quiet: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-34 44L-6 28', [-3, 26]) + ln('M-2 23L0 9', FUR[k][1], 6.5) + ln('M-2 23L0 9', FUR[k][0], 4),
  chest: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-32 45L-6 38', [-3, 37]),
  beckon: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 29Q-36 12-50 4', [-54, 9]) + swish('M-66 6q-4 9 2 17M-45 19q-3 5-8 6'),
  // Both fists pumped beside the shoulders, elbows bent.
  guts: k => both(k, 'M-19 30L-39 41L-37 13', [-37, 10]) + [-1, 1].map(n => c(n * 37, 8, 8.6, FUR[k][1]) + c(n * 37, 8, 7.1, FUR[k][0]) + ln(`M${n * 41} 4.500h${-n * 5}M${n * 41} 8h${-n * 5}M${n * 41} 11.500h${-n * 5}`, FUR[k][1], 1.5) + swish(`M${n * 50} 1v9M${n * 55} 4v7`)).join(''),
  // On the phone. A phone in one paw leaves the other for a finger on the lips. With both arms busy it's held between the ear and the shoulder.
  phonequiet: k => phone(31, 3, 8) + arm(k, 'M19 30L41 44L36 13', [35, 10]) + arm(k, 'M-19 30L-34 44L-6 28', [-3, 26]) + ln('M-2 23L0 9', FUR[k][1], 6.5) + ln('M-2 23L0 9', FUR[k][0], 4),
  phone: k => phone(31, 3, 8) + arm(k, 'M19 30L41 44L36 13', [35, 10]) + arm(k, 'M-19 29Q-27 38-25 49', [-25, 50]),
  phonecross: k => tucked + POSE.cross(k),
  phonebags: k => tucked + [-1, 1].map(n => ln(`M${n * 37 - 5} 46q0-10 5-10t5 10`, '#8A6A4C', 1.8) + p(`M${n * 37 - 9} 44h18l1.500 17h-21z`, n < 0 ? '#E8776A' : '#F2C14E', 'stroke="#00000033" stroke-width="1"') + (n < 0 ? p('M-44 44q0-7 4-8q3 3 2 8z', '#5FA85A') : r(33, 38, 7, 6, '#FFFDF7', 1))).join('') + both(k, 'M-19 29L-36 36', [-37, 37]),
  hurt: k => arm(k, 'M19 29Q27 38 25 49', [25, 50]) + arm(k, 'M-19 30L-35 46L-12 37', [-10, 36]) + e(-10, 35, 10, 9, '#FFFFFF', 'stroke="#AAB4BA" stroke-width="1.4"') + ln('M-18 32q8-5 15-3M-19 37q9-5 18-2M-14 42q6-4 12-2', '#AAB4BA', 1.3),
  squint: k => POSE.rest(k),
  boxes: k => [[34, 24, 22], [36, 0, 23], [32, -24, 23], [35, -46, 21]].map(([x, y, q], i) => r(x - 15, y, 34, q, ['#D2A56D', '#C4935A'][i % 2], 1.5, 'stroke="#8A6236" stroke-width="1.4"') + r(x - 1, y, 6, q, '#E9CD9F')).join('') + arm(k, 'M19 31L24 47L38 47', [41, 47]) + arm(k, 'M-19 29Q-36 12-50 4', [-54, 9]) + swish('M-66 6q-4 9 2 17M-45 19q-3 5-8 6'),
};
// Poses where the head or the eyes change too.
const BODY = { phonecross: k => headAt(k, TUCK), phonebags: k => headAt(k, TUCK), squint: k => animal(k, 0, 0).replace(/(<g class="a-eyes"><g class="blink">).*?<\/g>/, `$1${e(-10, -4, 3.6, 1.2, '#3A2B2B') + e(10, -4, 3.6, 1.2, '#3A2B2B') + ln('M-15-6.500q5-2.500 9 0M15-6.500q-5-2.500-9 0M-18-7l-4-2M-18-4h-4M18-7l4-2M18-4h4', '#3A2B2B', 1.5)}</g>`) };
export const POSES = Object.keys(POSE);
// A townsperson on a plain round stage. Some poses reach high or wide, so there's room around every one of them.
export const person = (kind, pose) => svg(160, 150, e(80, 139, 40, 7, '#000', 'opacity=".10"') + `<g transform="translate(80 78)">${(BODY[pose] || (k => animal(k, 0, 0)))(kind)}${POSE[pose](kind)}</g>`, 'gperson');

// ---- Someone from the side, for how far to bow. The body turns at the hips and the back stays straight. ----
export function bow(deg, { kind = 'bear', marks = true } = {}) {
  const [f, s] = FUR[kind], X = 84, Y = 98, a = deg * Math.PI / 180, at = (x, y) => [X + x * Math.cos(a) - y * Math.sin(a), Y + x * Math.sin(a) + y * Math.cos(a)], [sx, sy] = at(3, -40), hx = X + 11, hy = Y + 2 + deg * .5, ex = (sx + hx) / 2 - 5, ey = (sy + hy) / 2 + 2;
  // The clerk bows in an apron, you in a yellow top, and everyone else in a suit.
  const shop = kind === 'redpanda', you = kind === 'penguin', suit = shop ? '#6E8F6A' : you ? '#F2C14E' : '#3D5A80', dark = shop ? '#4F6C4C' : you ? '#B98A22' : '#2C4260', sleeve = shop ? '#7FA27B' : you ? '#F7D27A' : '#4B6D99', pale = you ? '#FFFFFF' : kind === 'rabbit' ? '#FFFFFF' : ['shiba', 'redpanda'].includes(kind) ? '#FFF4E2' : '#F0D9BE', out = (d, w) => ln(d, s, w + 3) + ln(d, f, w);
  const legs = ln(`M${X - 2} ${Y}V143`, '#2E3A4C', 17) + ln(`M${X + 5} ${Y}V143`, '#3B495E', 15) + p(`M${X - 10} 153v-7h19q9 0 11 7z`, '#2A2430');
  const ear = { shiba: p('M-13-15L-9-31L3-19z', s), rabbit: e(-8, -36, 6, 21, s, 'transform="rotate(-14 -8 -20)"') + e(-8, -36, 4.6, 19.5, f, 'transform="rotate(-14 -8 -20)"'), redpanda: p('M-15-12Q-19-31-8-30Q2-28 2-17z', '#F6DFC6', `stroke="${s}" stroke-width="1"`) + p('M-11-15Q-14-26-8-26Q-2-25-2-18z', '#5A2C1E'), penguin: '' }[kind] ?? c(-7, -18, 8, s) + c(-7, -18, 5, f);
  const patch = kind === 'redpanda' ? e(2, 8, 9, 8, '#FFF4E8') + e(9, -11, 5, 2.4, '#FFF4E8') : kind === 'tanuki' ? e(10, -2, 8, 6, '#7C5F47', 'transform="rotate(20 10 -2)"') : '';
  const muzzle = you ? e(9, 2, 12.5, 14, pale) + p('M20 0l12 4l-12 4z', '#F2A33A') : e(17, 6, 11, 8.5, pale) + e(26, 2.5, 3.4, 2.8, '#3A2B2B') + ln('M15 11q5 3 9 0', '#3A2B2B', 1.7);
  const head = `<g>${ear}${e(0, 0, 22, 20, f)}${patch}${muzzle}${deg > 20 ? ln('M5-3q3.500 3 7 0', '#3A2B2B', 2) : c(9, -3, 2.8, '#3A2B2B')}${e(4, 6, 4, 2.6, '#F29C9C', 'opacity=".6"')}</g>`;
  const body = `<g transform="translate(${X} ${Y}) rotate(${deg})">${p('M-13 6Q-15-30-9-46Q0-54 9-46Q15-30 13 6Q0 11-13 6z', suit)}${shop ? p('M3-38Q14-36 14-18L14 16H0z', '#FFFFFF', 'stroke="#C6CED3" stroke-width="1.3"') + ln('M4-37L-4-47M1-8L-13-7', '#FFFFFF', 2.4) : ''}<g transform="translate(5 -64)">${head}</g></g>`;
  // The dashed lines are upright and the line of the back, and the number is the angle between them.
  const far = 100, [bx, by] = [X + far * Math.sin(a), Y - far * Math.cos(a)], dash = 'stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 4" opacity=".7"';
  const guide = marks ? p(`M${X} ${Y}V${Y - far}M${X} ${Y}L${bx} ${by}`, 'none', dash) + p(`M${X} ${Y - far}A${far} ${far} 0 0 1 ${bx} ${by}`, 'none', 'stroke="currentColor" stroke-width="2.2"') + tx(X + (far + 13) * Math.sin(a / 2) + 4, Y - (far + 8) * Math.cos(a / 2), `${deg}°`, 15) : '';
  return svg(200, 190, `<g transform="translate(0 28)">` + e(X + 4, 153, 34, 5, '#000', 'opacity=".12"') + guide + legs + body + ln(`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`, dark, 13) + ln(`M${sx} ${sy}L${ex} ${ey}L${hx} ${hy}`, sleeve, 10) + c(hx, hy + 2, 6.8, s) + c(hx, hy + 2, 5.300, f) + '</g>', 'gperson');
}
// A small nod while listening. The head is down, and where it was a moment ago is drawn faintly behind it, so it reads without moving.
export const nod = (kind = 'shiba') => svg(160, 150, e(80, 139, 40, 7, '#000', 'opacity=".10"') + `<g transform="translate(80 78)"><g opacity=".32">${animal(kind, 0, 0)}</g>${headAt(kind, 'translate(0 12)')}${POSE.rest(kind)}${swish('M38-20v22M32-5l6 7l6-7', '#2F5F86')}</g>`, 'gperson');

// ---- Things with marks on them ----
const WOOD = '#C99F6B', SKYB = '#BFE0EE';
const THING = {
  // A game pad that belongs to nobody, with ○ on the right and × below it.
  pad: () => svg(240, 150, p('M56 26h128q36 0 44 50q7 46-18 50q-20 2-40-24h-100q-20 26-40 24q-25-4-18-50q8-50 44-50z', '#5A6784') + r(44, 56, 36, 12, '#DDE3EA', 3) + r(56, 44, 12, 36, '#DDE3EA', 3) + c(96, 86, 12, '#39435A') + c(140, 86, 12, '#39435A') + [[200, 60, 'maru'], [178, 82, 'batsu']].map(([x, y, k]) => c(x, y, 14, '#F4F1EA') + `<g color="#2A2430" transform="translate(${x - 9.5} ${y - 9.5}) scale(.19)">${MARKS[k]}</g>`).join('') + r(108, 46, 24, 8, '#39435A', 4)),
  // One lever: up is on, down is off, left is hot, right is cold.
  tap: () => svg(240, 150, r(0, 0, 240, 150, '#E7F0F2', 12) + p('M30 122h180q-4 22-34 22h-112q-30 0-34-22z', '#FFFFFF', 'stroke="#B6C4CA" stroke-width="2"') + p('M106 122V70q0-10 10-10h8q10 0 10 10v2h34q12 0 12 12v10h-14v-6h-32v34z', '#A9B7BF') + p('M104 62q0-16 16-16t16 16z', '#93A3AC') + p('M115 48l-3-26q0-6 8-6t8 6l-3 26z', '#C4CED3', 'stroke="#93A3AC" stroke-width="2"') + `<g color="#2A2430">${ln('M84 40Q66 40 60 54M55 46l4 9l9-4M156 40Q174 40 180 54M185 46l-4 9l-9-4', 'currentColor', 3)}</g>` + tx(60, 82, '湯', 24, '#2A2430') + tx(206, 82, '水', 24, '#2A2430')),
  // Care labels. The shapes are the standard ones: a tub, a triangle, a square, an iron and a circle.
  care: () => svg(300, 110, p('M6 6h288v98H6z', '#FFFEFA', 'stroke="#B7AFA2" stroke-width="2"') + `<g color="#2A2430">${[CARE.wash40, CARE.nobleach, CARE.nodryer, CARE.iron, CARE.noclean].map((k, i) => `<g transform="translate(${14 + i * 56} 27)">${k}</g>`).join('')}</g>`),
  quiz: () => svg(240, 150, r(0, 0, 240, 150, '#2F3A63', 12) + p('M120-10L40 150H200z', '#FFF7D9', 'opacity=".14"') + [[66, '#C4402F', 'maru'], [174, '#2A6FB0', 'batsu']].map(([x, f, k]) => r(x - 4, 92, 8, 52, '#B8A07A', 3) + c(x, 62, 38, '#FFFDF7') + `<g color="${f}" transform="translate(${x - 31} 31) scale(.62)">${MARKS[k]}</g>`).join('')),
  // A New Year's card or any postcard, written downwards: the stamp top left, the seven boxes top right.
  envelope: () => svg(240, 190, r(0, 0, 240, 190, '#E8DCC9', 12) + r(62, 8, 116, 174, '#FFFEFA', 3, 'stroke="#B7AFA2" stroke-width="2"') + r(70, 16, 20, 24, '#F2D9DC', 1, 'stroke="#B3352B" stroke-dasharray="2 2"') + `<g color="#B3352B">${g(94, 16, .11, MARKS.yubin)}</g>` + [0, 1, 2, 3, 4, 5, 6].map(i => r(107 + i * 9.4 + (i > 2 ? 2.5 : 0), 15, 7.6, 12, '#FFFFFF', .6, 'stroke="#B3352B" stroke-width="1.1"') + tx(110.8 + i * 9.4 + (i > 2 ? 2.5 : 0), 24, '0000000'[i], 8, '#2A2430')).join('') + ln('M160 44V126M148 50V112', '#9AA3AB', 2.6) + ln('M120 50V136', '#5F6870', 4.5) + ln('M84 84V148M76 96V150', '#9AA3AB', 2)),
  // The back of a long Japanese envelope, with its flap straight across the top and the mark over the edge of the flap.
  seal: () => svg(240, 190, r(0, 0, 240, 190, '#DCE6EA', 12) + r(80, 10, 80, 170, '#FFFEFA', 2, 'stroke="#B7AFA2" stroke-width="2"') + ln('M120 46V179', '#E3DCCF', 1.6) + p('M80 12q0-2 2-2h76q2 0 2 2v28l-5 6h-70l-5-6z', '#F7F1E6', 'stroke="#B7AFA2" stroke-width="2"') + `<g color="#2A2430">${g(106, 32, .28, MARKS.shime)}</g>`),
};
const dots = n => Array.from({ length: n }, (_, i) => c(25 + (i - (n - 1) / 2) * 8, 33, 2.6, 'currentColor')).join('');
const s2 = (d, w = 3) => ln(d, 'currentColor', w), no = s2('M5 7L45 47M45 7L5 47', 3);
export const CARE = {
  wash40: s2('M4 14L10 46H40L46 14M4 14q5 5 10.500 0t10.500 0t10.500 0T46 14') + tx(25, 38, '40', 15), hand: s2('M4 14L10 46H40L46 14M4 14q5 5 10.500 0M36 15q5 3 10-1') + p('M35 4L24 9Q17 12 14 21Q13 25 16 25Q18 25 20 21L24 18L20 29Q20 32 22.500 32Q25 32 26 29L29 21Q34 19 37 14L44 10z', 'currentColor'), nowash: s2('M4 14L10 46H40L46 14M4 14q5 5 10.500 0t10.500 0t10.500 0T46 14') + no,
  nobleach: s2('M25 9L45 45H5z') + no, nodryer: r(7, 9, 36, 36, 'none', 1, 'stroke="currentColor" stroke-width="3"') + c(25, 27, 15, 'none', 'stroke="currentColor" stroke-width="3"') + no, dryer: r(7, 9, 36, 36, 'none', 1, 'stroke="currentColor" stroke-width="3"') + c(25, 27, 15, 'none', 'stroke="currentColor" stroke-width="3"') + c(25, 27, 2.6, 'currentColor'),
  line: r(7, 9, 36, 36, 'none', 1, 'stroke="currentColor" stroke-width="3"') + s2('M25 14V40'), shade: r(7, 9, 36, 36, 'none', 1, 'stroke="currentColor" stroke-width="3"') + s2('M27 15V40M8 21L19 10'), iron: s2('M5 42H45L41 22Q40 14 32 14H16M41 24H20Q8 26 5 42') + dots(2), noclean: c(25, 27, 18, 'none', 'stroke="currentColor" stroke-width="3"') + no,
};
export const care = k => `<svg viewBox="0 0 50 54" class="gmark" aria-hidden="true">${CARE[k]}</svg>`;
// Map symbols, each in a 50 by 50 square. The mark for a temple is left out on purpose: docs/GESTURES.md says why.
export const MAPS = {
  school: tx(25, 39, '文', 38), shrine: s2('M5 11H45M10 21H40M16 11V43M34 11V43', 3.6), hospital: p('M9 8h32v22q0 8-16 14q-16-6-16-14z', 'none', 'stroke="currentColor" stroke-width="3.2"') + s2('M25 15V33M16 24H34', 4), onsen: s2('M12 28q-8 4-6 9q4 8 19 8t19-8q2-5-6-9', 3.4) + s2('M15 32q-5-7 0-12t0-12M25 34q-5-8 0-14t0-14M35 32q-5-7 0-12t0-12', 3.2),
  police: c(25, 25, 20, 'none', 'stroke="currentColor" stroke-width="3.2"') + s2('M17 17L33 33M33 17L17 33', 3.4), koban: s2('M10 10L40 40M40 10L10 40', 4) 
};
export const mapMark = k => `<svg viewBox="0 0 50 50" class="gmark" aria-hidden="true">${MAPS[k]}</svg>`;
export const THINGS = Object.keys(THING), thing = k => THING[k]();
