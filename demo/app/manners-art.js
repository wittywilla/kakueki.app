// Places for the photo games, drawn from where you'd be standing with a camera. All original: the signs are our own, and so is the art on the walls.
// place(name, o) gives a picture 480 wide and 300 high. o.signs puts boards up: [{ x, y, w, icon, text, post }], with x and y at the middle of the board.
import { animal } from './art.js';
import { scenes } from './manners-scenes.js';
const r = (x, y, w, h, f, q = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${q}" ${more}/>`;
const c = (x, y, q, f, more = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${more}/>`;
const e = (x, y, a, b, f, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${more}/>`;
const p = (d, f = 'none', more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
const ln = (d, s, w = 2, more = '') => p(d, 'none', `stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}`);
const t = (x, y, s, f, size = 10) => `<text x="${x}" y="${y}" fill="${f}" font-size="${size}" font-weight="700" text-anchor="middle" font-family="Hiragino Sans,Noto Sans JP,Yu Gothic UI,sans-serif">${s}</text>`;
const at = (x, y, k, ...kids) => `<g transform="translate(${x} ${y}) scale(${k})">${kids.join('')}</g>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

// Pictures for signs, each about 24 across around its own middle. "no" puts the red ring and bar over one.
const K = '#26313A', NO = '#C62F34';
const PIC = {
  camera: r(-10, -6, 20, 14, K, 2.5) + p('M-4-5l2-5h4l2 5z', K) + c(0, 1, 4.6, '#fff') + c(0, 1, 2.6, K),
  flash: r(-11, -3, 15, 11, K, 2) + c(-3.5, 2.5, 3.6, '#fff') + c(-3.5, 2.5, 2, K) + p('M7-11l-5 9h4l-2 8l7-10h-4l3-7z', '#D98A00'),
  video: r(-11, -6, 14, 12, K, 2.5) + p('M4-2l7-4v12l-7-4z', K),
  tripod: r(-6, -10, 12, 8, K, 1.5) + c(0, -6, 2.3, '#fff') + ln('M0-2v4M0 0l-7 11M0 0l7 11M0 0v11', K, 2),
  stick: r(4, -11, 7, 10, K, 1.5) + ln('M5-1L-9 11', K, 2.4),
  post: r(-7, -11, 14, 22, K, 2.5) + r(-5, -8, 10, 14, '#fff', 1) + p('M0 3q-6-4-3.500-7q2-1.500 3.500 1q1.500-2.500 3.500-1q2.500 3-3.500 7z', K),
  enter: c(0, -8, 3, K) + ln('M0-4v8M0-1l-6 3M0-1l6 3M0 4l-4 8M0 4l4 8', K, 2.6),
  line: r(-11, 3, 22, 5, '#F2C029', 1) + times(4, i => c(-8 + i * 5.3, 5.5, 1.2, '#C2900C')) + c(0, -8, 2.6, K) + ln('M0-5v6', K, 3),
  ok: c(0, 0, 9, 'none', 'stroke="#23804D" stroke-width="3"'),
};
const ring = c(0, 0, 14, 'none', `stroke="${NO}" stroke-width="3"`) + ln('M-9.900-9.900L9.900 9.900', NO, 3);
export const signIcon = name => name.split('+').map((k, i, all) => at((i - (all.length - 1) / 2) * 32, 0, 1, k.startsWith('no-') ? at(0, 0, .74, PIC[k.slice(3)]) + ring : PIC[k])).join('');
export const signPic = name => { const n = name.split('+').length; return `<svg viewBox="${-16 * n} -16 ${32 * n} 32" aria-hidden="true">${signIcon(name)}</svg>`; };
// A board on a wall, or on a post that stands on the ground at y = post. Real ones put the picture first and the words under it.
function board({ x, y, w = 46, icon, text, post, dark }) {
  const n = icon ? icon.split('+').length : 0, hgt = (icon ? 30 : 4) + (text ? 13 : 0), k = Math.min(.82, (w - 8) / (n * 32 || 1)), top = y - hgt / 2;
  return `<g>${post ? r(x - 2, y, 4, post - y, '#7B858B') + e(x, post, 13, 3.5, '#68737A') : ''}${r(x - w / 2, top, w, hgt, dark || '#FFFFFF', 3, 'stroke="#8A949A" stroke-width="1.200"')}${icon ? at(x, top + 15, k, signIcon(icon)) : ''}${text ? t(x, top + hgt - 4.5, text, dark ? '#fff' : K, Math.min(9.5, (w - 6) / [...text].length)) : ''}</g>`;
}

// Someone standing on the ground at y, with a shadow. Feet are 58 below the middle of a figure.
// arms and held are as in grips().
const stands = (kind, x, y, k = 1, feet = '#3A2B2B', on = '', arms = '', held = '', hat = '') => e(x, y, 24 * k, 4.5 * k, '#00000026') + grips(wear(animal(kind, x, y - 60 * k, k, '', feet, hat && SUNHAT, arms), on), held);
const SUNHAT = p('M-15-20q0-19 15-19t15 19z', '#F0B94A') + p('M-15.500-25.500q15.500 5 31 0l.500 5.500q-16 5-32 0z', '#3D7FA6') + p('M-27-18q5-5 11-5.500q16 5 32 0q6 .500 11 5.500q-27 9-54 0z', '#F7CF74');

// Clothes go under the head, so they breathe with the body. A kimono closes left over right as its wearer sees it, which is right over left from here.
// What someone holds goes over their clothes and under their paws, in their own units (shoulders at 15,26).
const grips = (figure, held) => { if (!held) return figure; const i = figure.lastIndexOf('<g class="a-arms">'); return figure.slice(0, i) + held + figure.slice(i); };
const wear = (figure, clothes) => figure.replace('<g class="a-head">', clothes + '<g class="a-head">');
const KIMONO = f => p('M-24 58q-1-24 7-35l17-3l17 3q8 11 7 35z', f) + p('M-12 18L-1 32.700M12 18L-9 42', 'none', 'stroke="#FFF6EA" stroke-width="4" stroke-linejoin="round"') + p('M-9 42L-9 57', 'none', 'stroke="#00000030" stroke-width="1.500"') + r(-22, 36, 44, 11, '#E3B23C', 2) + r(-22, 40.500, 44, 2.200, '#B5402F') + [[-17, 51], [15, 52], [6, 54]].map(([x, y]) => c(x, y, 1.800, '#FFFFFFB0')).join('');
const ARMBAND = '<g transform="translate(25.8 34) rotate(-42)">' + r(-6.300, -4.500, 12.600, 9, '#2E7D4F', 2) + r(-6.300, -1, 12.600, 2, '#fff') + '</g>'; // Round the upper arm of someone standing with their arms down.
const BROOM = at(-2, 0, 1, ln('M30 6L36 48', '#A9814F', 3) + p('M31 46l9-1q5 8 5 13h-16q-1-6 2-12z', '#C9A25A') + ln('M33 48l-1 9M37 47l1 10M40 47l3 9', '#9A7638', 1));

// Our own pictures for the gallery.
const ART = {
  wave: r(0, 0, 96, 66, '#F3E3C2') + c(70, 18, 9, '#DB5B46') + p('M0 66V40q14-22 34-18q16 4 12 16q-5 8-12 2q14 14 30 6q18-12 32 2v18z', '#2F6C9E') + ln('M4 44q12-20 28-16q12 3 9 11M50 50q16 0 26-8q12-6 20 4', '#DDEFF6', 2.5),
  mike: r(0, 0, 60, 78, '#33496B') + p('M10 78q0-34 20-34t20 34z', '#FFF8EC') + e(30, 36, 19, 17, '#FFF8EC') + p('M12 28l1-15l11 7zM48 28l-1-15l-11 7z', '#FFF8EC') + p('M12 29l1-14l11 6q-3 7-12 8z', '#66525B') + p('M48 29l-1-14l-11 6q3 9 12 8z', '#E79A48') + c(23, 36, 2.4, K) + c(37, 36, 2.4, K) + ln('M27 42q1.500 2 3 0q1.500 2 3 0', K, 1.4),
  hill: r(0, 0, 84, 62, '#BFDDE0') + p('M0 46L30 14l16 18l12-12l26 28v14H0z', '#6E9C86') + p('M30 14l-9 10l7-2l4 4l5-4l5 3z', '#fff') + r(0, 50, 84, 12, '#D8B765') + times(6, i => ln(`M${8 + i * 14} 58v-6`, '#8E7430', 1.6)),
};
const hang = (k, x, y, w, h, s = 1) => r(x - 6, y - 6, w * s + 12, h * s + 12, '#00000018', 2, 'transform="translate(2 4)"') + r(x - 6, y - 6, w * s + 12, h * s + 12, '#7A5636', 2) + r(x - 2, y - 2, w * s + 4, h * s + 4, '#F7F1E4') + at(x, y, s, ART[k]);

const PLACES = {
  // You're in the middle of the room, facing a wall of pictures. A low rail keeps people back, each label is to the right of its picture, and the attendant sits in the corner, facing the room.
  museum: o => r(0, 0, 480, 218, '#E7E1D6') + r(0, 0, 480, 20, '#CFC7B8') + [82, 243, ...(o.third === 'none' ? [] : [378])].map(x => r(x - 7, 20, 14, 9, '#4B5459', 2) + p(`M${x - 5} 29h10l42 120h-94z`, '#FFFDF0', 'opacity=".38"')).join('')
    + r(0, 212, 480, 8, '#B9AE9C') + r(0, 220, 480, 80, '#BE9468') + times(4, i => r(0, 232 + i * 18, 480, 1.200, '#A57D54'))
    + hang('hill', 40, 82, 84, 62) + r(138, 128, 17, 20, '#fff', 1, 'stroke="#B5AC9C" stroke-width=".800"') + times(3, i => r(141, 132 + i * 4.5, 11, 1.300, '#8C949A'))
    + hang('wave', 190, 62, 96, 66, 1.1) + r(307, 116, 17, 20, '#fff', 1, 'stroke="#B5AC9C" stroke-width=".800"') + times(3, i => r(310, 120 + i * 4.5, 11, 1.300, '#8C949A'))
    + (o.third === 'none' ? '' : hang('mike', 348, 66, 60, 78) + r(418, 128, 13, 18, '#fff', 1, 'stroke="#B5AC9C" stroke-width=".800"') + times(3, i => r(420, 132 + i * 4, 9, 1.200, '#8C949A')))
    + ln('M18 204H392', '#5C666C', 3) + [18, 142, 266, 392].map(x => r(x - 2, 203, 4, 27, '#5C666C') + e(x, 231, 9, 2.5, '#4B5459')).join('')
    + r(417, 222, 46, 5, '#5B4632', 2) + ln('M421 227v26M459 227v26', '#5B4632', 3.5) + e(440, 254, 27, 4, '#00000026') + wear(animal(o.guard || 'bear', 440, 182, .88, '', '#3A2B2B'), ln('M-12 24l12 17l12-17', '#F4F1E8', 1.800) + r(-6, 40, 12, 8, '#F4F1E8', 1)) + (o.signs || []).map(board).join(''),

  // You're on the platform, facing the track. The bumpy yellow line is well back from the edge, and a train keeps left, so this one came in from the right and its driver is at the left end.
  platform: o => r(0, 0, 480, 210, '#BFE0EE') + e(90, 44, 34, 11, '#fff') + e(112, 37, 20, 11, '#fff') + e(350, 56, 28, 9, '#fff') + times(7, i => r(i * 74 - 12, 96 - (i * 37 % 34), 58, 120, ['#C9B9A6', '#B5BFC4', '#D6C7B2'][i % 3]) + times(6, k => r(i * 74 - 4 + (k % 3) * 17, 106 + (k / 3 | 0) * 20, 9, 11, '#7E99A6')))
    + r(0, 176, 480, 40, '#8D8579') + times(18, i => r(i * 27, 200, 16, 6, '#6B5A49')) + r(0, 197, 480, 3, '#737C82')
    + (o.train === 'none' ? '' : p(`M${o.train === 'cab' ? '92 190V96q2-26 34-30' : '-10 190V66'}H490V190z`, '#EDF1F2') + p(`M${o.train === 'cab' ? '92 166' : '-10 166'}H490v11H${o.train === 'cab' ? 92 : -10}z`, '#2E8B6B') + (o.train === 'cab' ? p('M97 128V100q2-20 22-24v52z', '#3B5563') + p('M101 122V102q2-14 14-18z', '#7FA3B3') + c(101, 152, 5, '#FFF3B8', 'stroke="#8C979D" stroke-width="1.500"') + r(128, 84, 24, 56, '#CDD6D9', 2) + r(132, 90, 16, 24, '#55707E', 2) : '')
      + times(o.train === 'cab' ? 3 : 4, i => { const x = (o.train === 'cab' ? 172 : 22) + i * 112; return r(x, 88, 56, 38, '#55707E', 4) + r(x + 4, 92, 48, 15, '#7FA3B3', 3) + (o.open ? r(x + 61, 77, 42, 113, '#C3CDD0', 2) + r(x + 64, 80, 36, 110, '#F6EFDC') + r(x + 64, 80, 36, 6, '#DDD3BA') + r(x + 64, 180, 36, 10, '#B9B09C') + r(x + 72, 94, 20, 34, '#9AA6AA', 2) + r(x + 74, 96, 16, 30, '#BFE0EE', 1) + r(x + 86, 86, 2, 94, '#C9CFD0') + r(x + 64, 80, 4, 110, '#9AA6AA') + r(x + 96, 80, 4, 110, '#9AA6AA') : r(x + 64, 80, 36, 92, '#D9E0E2', 2) + r(x + 67, 88, 13, 38, '#55707E', 2) + r(x + 84, 88, 13, 38, '#55707E', 2) + r(x + 81.500, 80, 1.500, 92, '#8C979D')); }) + r(o.train === 'cab' ? 92 : -10, 188, 500, 10, '#4E5A61'))
    + (o.track ? stands('bear', 150, 214, .8, '#3A2B2B', '', '11,38', ln('M-12 24l12 11l12-11', '#26313A', 2) + r(-13, 30, 26, 16, K, 2.5) + c(0, 38, 5, '#9FC4D2')) : '') + (o.off ? stands('rabbit', 216, 189, .62) : '') // on the track, or in the doorway
    + r(0, 204, 480, 7, '#A9ACA8') + r(0, 209, 480, 91, '#CDCEC8') + r(0, 228, 480, 13, '#F2C029') + times(48, i => c(5 + i * 10, 232, 1.500, '#C2900C') + c(5 + i * 10, 237, 1.500, '#C2900C')) + times(5, i => r(i * 108 + 30, 241, 1.200, 59, '#B7B8B2')) + (o.line ? [166, 266].map(x => p(`M${x - 11} 258h22l-11-12z`, '#fff') + r(x - 11, 262, 22, 4, '#fff')).join('') : '')
    + r(0, 0, 480, 16, '#56646C') + r(0, 16, 480, 4, '#3F4B52') + r(232, 20, 3, 14, '#3F4B52') + r(342, 20, 3, 14, '#3F4B52') + r(208, 34, 160, 26, '#1F3F63', 3) + t(288, 52, o.name || 'みどり町', '#fff', 15)
    + r(436, 16, 18, 240, '#8A979E') + r(432, 250, 26, 8, '#6D7A81', 2)
    // The emergency stop button, at a height anybody can reach.
    + (o.button ? r(416, 116, 58, 66, '#F2C029', 3, 'stroke="#26313A" stroke-width="2"') + times(6, i => p(`M${418 + i * 9.500} 125l5-7h4.500l-5 7z`, K)) + r(420, 128, 50, 15, '#fff', 1) + t(445, 139.500, '非常停止', '#C62F34', 11.500) + c(445, 162, 15, '#fff', 'stroke="#26313A" stroke-width="1.500"') + c(445, 162, 10.500, '#D9332E') + e(442, 158, 4, 2.500, '#F08A80') : '')
    // Waiting beside the door, one line on each side, or somebody stepping in at the front of one.
    + (o.off ? stands('bear', 222, 276, .84) : '') + (o.line ? (o.cut ? [['rabbit', 128, 268, .84], ['shiba', 78, 286, .9]] : [['shiba', 158, 264, .82], ['rabbit', 116, 284, .9], ['shiba', 286, 264, .82], ['rabbit', 334, 284, .9]]).map(([k, x, y, s]) => stands(k, x, y, s)).join('') : '')
    + (o.cut ? stands('bear', 196, 262, .84, '#3A2B2B', '', 'down 36,16') + ln('M234 226h20M238 238h22M234 250h16', '#7E8A91', 2.500) : '') + (o.staff ? stands('penguin', 392, 270, .86, '#E29A35') : '') + (o.friend ? stands('shiba', 196, 282, .92) : '') + (o.signs || []).map(board).join(''),

  // You're on the public street, looking into a narrow lane of old wooden houses. Signs stand at its mouth, where you'd read them before going in. People who live and work here walk through.
  lane: o => r(0, 0, 480, 300, '#F6D9B6') + e(240, 74, 90, 26, '#FFF0D6') + p('M200 118l40-14l40 14v82h-80z', '#8C7A6C') + r(222, 146, 36, 50, '#6C5646') + r(226, 151, 28, 43, '#E9B96B', 1, 'opacity=".700"')
    + p('M0 0H96L204 104V200L0 300z', '#6A4B37') + p('M480 0H384L276 104V200L480 300z', '#5F4331')
    + p('M0 44L204 118v8L0 62z', '#47566070') + p('M0 40L208 116l-4 6L0 54z', '#55636C') + p('M480 40L272 116l4 6L480 54z', '#4B5860')
    + [1, -1].map(side => { const X = d => 240 - side * (240 - 204 * d), top = d => 92 + 48 * d, low = d => 222 - 38 * d, quad = (m, n, f) => p(`M${X(m)} ${top(m)}L${X(n)} ${top(n)}L${X(n)} ${low(n)}L${X(m)} ${low(m)}z`, f); // both walls run to the same point, and so do their windows
      return [[.04, .24], [.34, .5], [.58, .7], [.76, .85]].map(([m, n]) => quad(m, n, '#33231A') + times(5, i => { const d = m + (n - m) * (i + .5) / 5; return ln(`M${X(d)} ${top(d) + 2}V${low(d) - 2}`, side > 0 ? '#8D6A4E' : '#80604A', 2.4 * (1 - d * .7)); })).join(''); }).join('')
    + [[150, 108, .7], [330, 108, .7], [186, 120, .42], [294, 120, .42]].map(([x, y, k]) => at(x, y, k, ln('M0-14v8', '#3A2B2B', 2), e(0, 4, 11, 13, '#F4E2BE'), r(-7, -9, 14, 4, '#3A2B2B', 1), r(-7, 14, 14, 4, '#3A2B2B', 1), c(0, 5, 4.500, '#C4402F'))).join('')
    + p('M0 300L204 194h72L480 300z', '#B8AFA3') + times(6, i => { const y = 200 + i * i * 2.9 + i * 4, d = (y - 194) * 1.925; return ln(`M${204 - d} ${y}H${276 + d}`, '#9C9388', .8 + i * .2); }) + ln('M240 196V300', '#9C9388', 1) + p('M0 286H480V300H0z', '#8E8F8F') + r(0, 284, 480, 3, '#D9D8D2')
    + (o.person ? stands(o.person, 246, 236, .6, '#3A2B2B', o.kimono ? KIMONO(o.kimono) : '') : '') + (o.local ? stands(o.local, 352, 274, .86, '#3A2B2B', o.badge ? ARMBAND : '', o.broom ? 'down 31,28' : o.badge ? 'down' : '', o.broom ? BROOM : '') : '') + (o.signs || []).map(board).join(''),
};
Object.assign(PLACES, scenes({ r, c, e, p, ln, t, at, times, K, board, stands, wear, grips, animal, signIcon, KIMONO }));
export const PLACE_NAMES = Object.keys(PLACES);
export const place = (name, o = {}) => `<svg viewBox="0 0 480 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${PLACES[name](o)}</svg>`;
// The photo you end up with: the same picture, through the camera.
export const snap = (name, o, [x, y, w, h]) => `<svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PLACES[name](o)}</svg>`;
