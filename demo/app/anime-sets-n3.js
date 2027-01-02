// Things drawn for "Five Minutes to the Last Train", the N3 anime. Same form as anime-sets.js, and added to the same lists. All original.
import { K, W, M, p, o, b } from './manga-props.js';
import { SET_PROPS, SET_GRIPS, SET_DIMS } from './anime-sets.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const RED = '#E8433A', DEEP = '#B92F2C', CREAM = '#FFF6E2', WOOD = '#DDAA70', STEEL = '#A9BFCC', INK = '#2A2433';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };

// ---------- Episode 2: the umbrella ----------
// Folded, with its strap done up. The handle is at the bottom, where a hand goes.
const folded = p('M-5 34l-3-56q1-10 7-16h2q6 6 7 16l-3 56z', RED, 2.4) + L('M-1-34l-2 66M3-30l1 60', 1.2, DEEP) + b(-8, 6, 16, 5, DEEP, 2, 1.6) + L('M0-38v-9', 2.6) + L('M0 34v16q0 9 8 9t8-8', 5) + L('M0 34v16q0 9 8 9t8-8', 2, '#F3D6A6');
add('n3redumbrella', folded, [18, 62], [0, 42, 90, 0]);
add('n3redheld', folded, [18, 62], [0, -14, 90, 0]); // held by the middle, for hugging it or letting it hang
add('n3shoe', p('M-26-92h40l-4 70h-34z', '#56648C', 2.6) + p('M-24-24q16 8 32 0q4 12 26 18q14 4 14 16h-74q-4-18 2-34z', '#3B3346', 2.6) + L('M-28 6h74', 2, '#8A8299'), [50, 94]);
// The stand on the platform: with the last umbrella in it, empty, and with its sign back up.
const rack = (inside, sign) => inside + p('M-24-34h48l-4 34h-40z', STEEL, 2.4) + L('M-12-34l2 34M0-34V0M12-34l-2 34', 1.4, '#7D93A2') + b(-27, -38, 54, 7, '#C5D5DE', 3, 2.2) + (sign ? L('M0-38v-26', 4) + b(-38, -98, 76, 38, CREAM, 3, 2.4) + say(0, -83, 11, '貸し傘', DEEP) + say(0, -68, 8.5, 'ご自由にどうぞ', INK) : '');
add('n3rackone', rack(`<g transform="translate(6 -40) rotate(6) scale(1 -1)">${folded}</g>`), [30, 102]);
add('n3rack', rack(''), [30, 40]); add('n3racksign', rack('', 1), [40, 100]);
add('n3racksignone', rack(`<g transform="translate(-14 -36) rotate(-10) scale(.9 -.9)">${folded}</g>`, 1), [40, 100]);
// The sign by itself: lying face down on the floor, held up, and close enough to read.
add('n3signdown', p('M-30 3l12-12h46l-10 12z', '#E9DDBF', 2.2) + L('M22-9l4 4', 1.6), [32, 12]);
const sign = b(-52, -30, 104, 60, CREAM, 4, 2.6) + say(0, -6, 19, '貸し傘', DEEP) + say(0, 16, 12, 'ご自由にどうぞ', INK);
add('n3sign', sign, [54, 32], [0, 24, 54, 0]);
// The handle, close up. Years of hands have worn the name away, all but the first letter.
add('n3handle', p('M-132-10h104v20h-104z', RED, 2.8) + L('M-132-3h102M-132 4h102', 1.4, DEEP) + b(-30, -8, 20, 16, STEEL, 2, 2.4) + L('M-10 0H62q34 0 34 30t-30 28', 20) + L('M-10 0H62q34 0 34 30t-30 28', 14.5, '#F3D6A6') + L('M4-4h54', 2, '#FFF1D2')
  + L('M-18 9q-2 14 4 22', 2) + p('M-60 30h84l10 14l-10 16h-84z', '#FFFDF2', 2.6) + o(-14, 37, 2.4, 2.4, K, 0) + say(-36, 53, 20, 'な', '#4A4460') + `<g stroke="#D9D2BE" stroke-width="2.400" stroke-linecap="round" fill="none"><path d="M-18 42l6 9M-4 46q6-4 8 4M8 42v5"/></g>`, [134, 72]);

// ---------- Episode 3: the song ----------
const note = (x, y, k, c, two) => `<g transform="translate(${x} ${y}) scale(${k})">` + (two ? L('M-7 6v-26l20-5v26', 2.6, c) + o(-11, 7, 5, 4, c, 0) + o(9, 2, 5, 4, c, 0) + L('M-7-19l20-5', 5, c) : L('M5 6v-28q2 8 10 10', 2.6, c) + o(0, 7, 5.5, 4.2, c, 0)) + '</g>';
add('n3notes', note(-36, 8, 1, '#E8433A', 1) + note(2, -12, 1.15, '#F4C24D') + note(36, 6, .95, '#4FA59C', 1), [52, 40]);
// One mandarin, and a red net bag of them, as shops sell them in winter.
const mikan = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + o(0, 0, 12, 10, '#F59A33', 2.2) + p('M-3-9l3 3l4-3l-1 4h-5z', '#5E9E5C', 1.2) + [[-5, 2], [1, 5], [6, 1]].map(([a, c]) => o(a, c, .8, .8, '#D9791F', 0)).join('') + '</g>';
add('n3mikan', mikan(0, 0), [13, 12], [0, 11, 84, 0]);
add('n3mikanbag', mikan(-10, -10) + mikan(11, -9) + mikan(0, -25, .95) + `<g stroke="#D8323C" stroke-width="1.300" fill="none">${many(5, i => `<path d="M${-22 + i * 9}-2L${-6 + i * 4}-42M${22 - i * 9}-2L${6 - i * 4}-42"/>`)}</g>` + p('M-6-42h12l4-9h-20z', '#D8323C', 1.8), [24, 52], [0, -46, 90, 0]);
add('n3spill', p('M-34 0q-4-5 8-6q20-4 40-1q18 1 20 5q-4 5-30 5q-34 2-38-3z', '#B9803F', 2) + L('M26 3q3 8 0 15', 4, '#B9803F'), [38, 12]); // tea that has run over
// A guitar case lying open. In the second one, somebody has left a mandarin.
const guitarcase = p('M-74 4q-6-20 16-22q18-2 30 4h62q10 0 10 9t-10 9h-62q-12 8-30 6q-14-1-16-6z', '#4A4A78', 2.8) + p('M-66 3q-4-14 12-15q16-1 26 4h62q5 0 5 3t-5 3h-62q-10 7-26 6q-9 0-12-1z', '#C4506A', 1.8) + p('M-74-2q-8-34 16-38q18-2 30 6h62q10 0 10 10v6H-28q-12-6-30-4q-14 2-16 20z', '#5B5B90', 2.6);
add('n3case', guitarcase, [78, 42]); add('n3casemikan', guitarcase + mikan(-38, -2, .85), [78, 42]);
// Two futons side by side: one slept in, and one that nobody has touched.
const futon = (x, used) => b(x - 62, -12, 124, 14, '#FFFDF5', 5, 2.4) + b(x - 60, -22, 30, 13, '#FFFFFF', 6, 2.2) + (used ? p(`M${x - 8}-14q10-16 26-12q28-6 42 4v10h-68z`, '#A9C7E8', 2.4) + L(`M${x + 8}-22q8 6 6 12M${x + 30}-24q-2 8 6 14`, 1.4, '#6D8FB8') : b(x - 26, -18, 88, 18, '#F2B9C4', 4, 2.4) + L(`M${x - 20}-9h76`, 1.4, '#C98494'));
add('n3futons', futon(-72, 1) + futon(74), [140, 30]);

// ---------- Episode 4: the phone ----------
// The screen of a phone that's ringing, close up, and a number on a scrap of paper that has been folded and unfolded for years.
add('n3ringing', b(-42, -78, 84, 156, '#3B4A66', 12, 3) + b(-35, -66, 70, 126, '#1D2A4A', 5, 2) + o(0, -34, 17, 17, '#8FA7C4', 0) + o(0, -39, 6, 6, '#E8EEF6', 0) + p('M-11-24q1-9 11-9t11 9z', '#E8EEF6', 0) + say(0, -4, 9.5, '090-0000-0000', '#FFFFFF') + o(-18, 36, 11, 11, '#E8433A', 0) + o(18, 36, 11, 11, '#3FA37A', 0) + `<path d="M-24 37q6-5 12 0" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 31q0 8 8 10" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/>`, [44, 80]);
add('n3number', b(-46, -26, 92, 52, '#FBF3DF', 1, 2.4) + L('M0-26v52M-46 0h92', 1, '#CDBB95') + say(0, -5, 14, 'ゆうこ') + many(3, i => many([3, 4, 4][i], k => o([-34, -12, 16][i] + k * 5, 13, 1.7, 1.7, '#4A4460', 0))) + L('M-19 13h3M5 13h6', 1.6, '#4A4460'), [48, 28]);
// A telephone table at home, with an old phone on it.
const table4 = L('M-26-44V0M26-44V0', 6) + L('M-26-44V-2M26-44V-2', 2.4, '#B98050') + b(-34, -50, 68, 9, WOOD, 2, 2.4) + b(-16, -62, 34, 12, '#F4EEE0', 3, 2.2) + many(3, i => many(3, k => o(-2 + i * 6, -59 + k * 3, 1, 1, '#7D7466', 0)));
const handset = p('M-20-3q0-8 8-8h20q8 0 8 8v3h-9l-2-4h-14l-2 4h-9z', '#F4EEE0', 2.2);
add('n3phonetable', table4 + `<g transform="translate(3 -61)">${handset}</g>`, [36, 74]);
add('n3phoneoff', table4 + L('M-16-54q-12 12-24 3t-22-6t-24-14', 1.8, '#7D7466'), [88, 74]);
add('n3handset', `<g transform="rotate(-82)">${handset}</g>`, [14, 22], [2, 0, 80, 0]);
// A paper cup of water, so nobody thinks it's coffee.
add('n3watercup', p('M-11-15h22l-3.500 31h-15z', '#FFFEFA', 2.4) + p('M-9.800-5h19.600l-1.600 13h-16.400z', '#9CCBE6', 1.4) + o(0, -15, 11, 3.4, '#CFE9F6', 2), [13, 18], [0, 4, 74, 0]);

// ---------- Episode 5: two letters ----------
const upright = (x, y, size, t) => [...t].map((c, i) => say(x, y + i * size * 1.1, size, c)).join('');
const quit = (paper, line, more = '') => b(-34, -50, 68, 100, paper, 2, 2.4) + L('M-34-50L0-36L34-50', 1.6, line) + upright(0, -18, 17, '退職届') + more;
add('n3letternew', quit('#FFFEFA', '#C9C2B2'), [36, 52], [0, 24, 46, 0]);
add('n3letterold', quit('#EBD9AC', '#B79F68', L('M-34-8l10 2l-4 8M34 30l-12-3M-20 50l6-12M-30-44l8 8', 1.4, '#B79F68')), [36, 52], [0, 24, 46, 0]);
add('n3tissues', b(-30, -10, 60, 26, '#9CC7D8', 3, 2.4) + o(0, -10, 17, 4, '#5E8FA6', 1.6) + p('M-12-10q-6-14 2-20q5 6 8-4q5 10 11 2q3 12-5 22z', '#FFFEFA', 2), [32, 34], [0, 14, 90, 0]);

// ---------- Episode 6: the sea ----------
const ticket3 = (x, y, r, t, c) => `<g transform="translate(${x} ${y}) rotate(${r})">${b(-26, -15, 52, 30, c, 2, 2.2) + say(0, 2, 12, t) + L('M-18 9h36', 1.4, '#8A7B68')}</g>`;
add('n3seatickets', ticket3(-6, -14, -14, '海', '#CFE9F6') + ticket3(8, 4, 8, '海', '#FFE3C2'), [36, 34], [0, 20, 80, 0]);
add('n3slipper', p('M-30 6q-4-12 8-13h20q20 2 30 9q6 8-6 8h-46q-6 0-6-4z', '#E9B7C0', 2.4) + p('M0-7q-2-14 12-14q16 2 18 20q-14-7-30-6z', '#D9798C', 2.4) + o(12, -5, 4, 3.4, '#FFFEFA', 1.4), [34, 22], [-22, 2, 80, 0]);
add('n3micstand', L('M0-60V0', 4) + L('M0-60V-2', 1.6, STEEL) + o(0, 2, 20, 5, '#4A4F5C', 2.2) + `<g transform="rotate(-24 0 -62)">${b(-4, -78, 8, 20, '#4A4F5C', 2, 2)}${o(0, -82, 9, 9, '#8C93A3', 2.2)}</g>`, [24, 94]);
add('n3party', L('M-110-26Q-55 16 0-10T110-26', 2) + many(9, i => { const x = -96 + i * 24, y = [-16, -3, 3, -1, -7, -11, -14, -17, -20][i]; return p(`M${x - 8} ${y}h16l-8 17z`, ['#F2A65A', '#8CC7A1', '#E88AA0', '#8FB6E0'][i % 4], 1.8); }) + b(-44, 22, 88, 26, '#FFFEFA', 3, 2.2) + say(0, 41, 16, '祝 金婚式'), [112, 50]);
add('n3ricecooker', p('M-38 22V-8q0-8 8-8h60q8 0 8 8v30q0 10-10 10h-56q-10 0-10-10z', '#FFFEFA', 2.6) + p('M-38-12q2-22 38-22t38 22z', '#E9EDF2', 2.6) + b(-13, -40, 26, 8, '#C9D2DC', 4, 2.2) + b(-20, 0, 40, 20, '#D9E3EA', 4, 2) + o(-9, 10, 4, 4, '#E8433A', 1.4) + b(0, 6, 14, 8, '#3B4A66', 1, 1.2), [42, 42], [0, 6, 100, 0]);

// ---------- Episode 7: rice cookers ----------
add('n3cookersmall', p('M-22 14V-4q0-6 6-6h32q6 0 6 6v18q0 7-7 7h-30q-7 0-7-7z', '#F7C6CF', 2.4) + p('M-22-7q2-13 22-13t22 13z', '#FBE3E7', 2.4) + b(-8, -25, 16, 6, '#E7A9B5', 3, 2) + b(-11, 1, 22, 12, '#FFFEFA', 3, 1.8) + o(-4, 7, 2.400, 2.400, '#E8433A', 1.2), [26, 26], [0, 4, 100, 0]);
add('n3cookeropen', p('M-36 18q-4-44 0-58q2-8 10-8h52q8 0 10 8q4 14 0 58z', '#DDE3EA', 2.6) + p('M-28-38h56v40h-56z', '#AEB9C6', 2) + p('M-40 2h80v28q0 12-12 12h-56q-12 0-12-12z', '#FFFEFA', 2.6) + o(0, 2, 40, 11, '#C9D2DC', 2.4) + o(0, 2, 33, 8, '#6D7783', 2) + p('M-31 1q4-12 14-9q6-8 16-4q10-5 16 3q12-2 16 10q-14 8-31 8t-31-8z', '#FFFEFA', 2) + many(6, i => o(-18 + i * 7, [-4, -1, -6, -2, -5, 0][i], 1.8, 1, '#E6E1D2', .8)) + b(-16, 18, 32, 14, '#D9E3EA', 4, 2) + `<g class="f-steam">${L('M-14-16q-6-8 0-15t0-14M2-20q6-8 0-15t0-14M17-16q6-8 0-15t0-12', 2.4, '#FFFFFF')}</g>`, [42, 66]);

// ---------- Episode 8: the exam ----------
const ruled = (x, y, w, n, gap) => many(n, i => L(`M${x} ${y + i * gap}h${w}`, 1, '#BFD0DE'));
add('n3notebook', b(-62, -44, 124, 88, '#FFFEFA', 3, 2.6) + L('M0-44v88', 2, '#B7AFA0') + ruled(-56, -24, 50, 4, 18) + ruled(6, -24, 50, 4, 18) + many(8, i => `<g transform="translate(${i < 4 ? -31 : 31} ${-28 + (i % 4) * 18}) rotate(${[-16, 13, -10, 8, -5, 3, 0, 0][i]})">${say(0, 0, [10, 14, 11, 13, 13, 13, 14, 14][i], '卒業', '#3C3A44')}</g>`), [64, 46]);
const pencase = b(-52, -22, 104, 44, '#4B6A57', 12, 2.6) + b(-44, -14, 88, 28, '#2F4438', 7, 2);
add('n3pencilcase', b(-30, -12, 60, 24, '#4B6A57', 8, 2.4) + L('M-24-4h46', 1.8, '#C9D2DC') + o(24, -4, 2.400, 2.400, '#C9D2DC', 1.2), [32, 14], [0, 0, 80, 0]);
add('n3pencilnote', pencase + `<g transform="rotate(4)">${b(-40, -9, 30, 5, '#F2B84B', 1, 1.6) + b(-42, 1, 30, 5, '#E8433A', 1, 1.6)}</g>` + `<g transform="rotate(-5)">${b(-16, -26, 66, 46, '#FFF7DE', 2, 2.2) + say(17, -7, 9.5, 'おじいちゃん') + say(17, 9, 9.5, 'がんばって') }</g>`, [54, 32]);
add('n3log', b(-62, -48, 124, 96, '#FFFEFA', 2, 2.6) + b(-62, -48, 124, 14, '#DDE6EE', 2, 2) + say(0, -37.5, 9, '駅 日誌') + many(5, i => L(`M-62 ${-18 + i * 15}h124`, 1, '#9FB0C0') + say(-30, -22 + i * 15, 9, '終電') + say(28, -22 + i * 15, [12.5, 10.5, 8.5, 7, 5][i], '定刻', '#26406E')) + L('M-4-34v82', 1, '#9FB0C0'), [64, 50]);

// ---------- Episode 9: the letter ----------
add('n3complaint', b(-50, -50, 100, 100, '#FFFEFA', 2, 2.6) + L('M-50 0h100M0-50v100', 1, '#DAD3C2') + say(0, -20, 12, '毎晩、', '#3C3A44') + say(0, 2, 12, '十秒', '#3C3A44') + say(0, 24, 12, '遅れています。', '#3C3A44'), [52, 52]);

// ---------- Episode 10: two birthdays ----------
const berry = (x, y) => p(`M${x - 6} ${y - 4}q6-5 12 0q0 8-6 12q-6-4-6-12z`, '#E8433A', 1.8) + p(`M${x - 5} ${y - 4}l5-4l5 4l-5 2z`, '#6BAF6B', 1.4);
const round = o(0, 32, 62, 11, '#FFFEFA', 2.4) + p('M-50-8v34q0 12 50 12t50-12v-34z', '#FFF3DC', 2.6) + p('M-50 8q0 12 50 12t50-12v6q0 12-50 12t-50-12z', '#F2A9B4', 1.6) + o(0, -8, 50, 13, '#FFFEFA', 2.6) + many(7, i => berry(-38 + i * 12.6, [-9, -3, 0, 1, 0, -3, -9][i]));
add('n3cake', round, [64, 44]);
add('n3cakeplate', round + `<g transform="translate(0 -24) rotate(-3)">${b(-38, -15, 76, 28, '#7A4A2E', 3, 2.2) + say(0, -3, 10, 'ツネちゃん', '#FFF3DC') + say(0, 9, 9, 'おめでとう', '#FFF3DC')}</g>`, [64, 44], [0, 34, 60, 0]);
add('n3cakeslice', o(0, 20, 34, 7, '#FFFEFA', 2.2) + p('M-24-4L18-16q8 6 6 16v16h-48z', '#FFF3DC', 2.4) + p('M-24 6h48v5h-48z', '#F2A9B4', 1.2) + p('M-24-4L18-16q8 6 6 12z', '#FFFEFA', 2.2) + berry(12, -16), [36, 28], [0, 24, 80, 0]);
add('n3present', b(-38, -22, 76, 52, '#8FA9C6', 2, 2.6) + b(-42, -32, 84, 16, '#9DB5CF', 2, 2.6) + b(-7, -32, 14, 62, '#E9D9A6', 0, 2) + p('M0-32q-26-22-30-8t30 8q26-22 30-8t-30 8z', '#E9D9A6', 2.2) + many(5, i => o([-28, 20, 30, -20, 24][i], [-4, 4, -24, 18, 22][i], 2.2, 1, '#C9D4DF', 0)), [44, 46]);
add('n3torch', b(-7, -4, 14, 34, '#4A4F5C', 3, 2.2) + p('M-7-4l-5-12h24l-5 12z', '#6C7382', 2.2) + o(0, -16, 12, 4, '#FFE9A8', 2) + o(0, 10, 2.400, 2.400, '#E8433A', 1.2) + `<path d="M-11-20l-9-34h40l-9 34z" fill="#FFE9A8" opacity=".55"/>`, [22, 56], [0, 14, 80, 38]); SET_DIMS.n3torch = [21, 43, 0, -12]; // half its size, and where its middle is: the beam goes up

// Books seen from the front, held open by the bottom edge, low enough that the reader's face stays clear.
const held2 = (c, t, size) => p('M-34-40q17-7 34 0q17-7 34 0v46q-17-7-34 0q-17-7-34 0z', c, 2.6) + L('M0-40v46', 2) + b(4, -32, 26, 20, '#FFFEFA', 1, 1.8) + say(17, -19, size, t);
add('n3textbook', held2('#5E93B5', '数学', 10), [36, 46], [0, 2, 56, 0]);
add('n3logbook', held2('#3B4A66', '日誌', 10), [36, 46], [0, 2, 56, 0]);

// ---------- Episodes 11 and 12: the power cut ----------
add('n3console', SET_PROPS.console.replace('>0:00<', '>終電<'), SET_DIMS.console);
  add('n3consoleend', SET_PROPS.console.replace('>0:00<', '>終点<'), SET_DIMS.console);
  add('n3clock', o(0, 0, 40, 40, '#FFFEFA', 4) + p('M0-33v5M0 33v-5M33 0h-5M-33 0h5', 'none', 3) + p('M0 0l-5-29M0 0l-1-19', 'none', 4.500) + o(0, 0, 3, 3, K), [42, 42]);
  add('n3torchoff', b(-7, -4, 14, 34, '#4A4F5C', 3, 2.2) + p('M-7-4l-5-12h24l-5 12z', '#6C7382', 2.2) + o(0, -16, 12, 4, '#8C93A0', 2) + o(0, 10, 2.400, 2.400, '#E8433A', 1.2), [22, 56], [0, 14, 80, 38]); SET_DIMS.n3torchoff = [13, 26, 0, 5];
  add('n3cakebox', b(-34, -14, 68, 40, '#FFFEFA', 2, 2.6) + b(-37, -24, 74, 13, '#FBE3E7', 2, 2.6) + b(-5, -24, 10, 50, '#E8799A', 0, 1.8) + p('M0-24q-20-16-22-4t22 4q20-16 22-4t-22 4z', '#E8799A', 2.2), [39, 38]);
  add('n3dark', `<path d="M-160-90h320v180h-320z" fill="#05060F" opacity=".66"/>`, [60, 40]);
add('n3eyes', o(-9, 0, 5.500, 6, '#FFE9A8', 1.4) + o(9, 0, 5.500, 6, '#FFE9A8', 1.4) + o(-8, 0, 2.400, 3.200, K, 0) + o(10, 0, 2.400, 3.200, K, 0), [20, 12]);
add('n3beam', `<path d="M0 0L150-46q16 46 0 92z" fill="#FFF3C4" opacity=".34"/>`, [90, 40]);
add('n3pawcup', p('M-90 34L-30 10l10 22-70 34z', '#FFFEFA', 3) + p('M-34 9q14-12 26-4l6 12q-4 14-22 15z', '#8A5A3C', 3) + `<g transform="translate(4 2)">${SET_PROPS.papercuphot}</g>` + p('M-8 4q12-5 19 0q3 6-2 9q-10 3-17-1z', '#8A5A3C', 2.6) + L('M-2 12v-5M4 12v-5', 1.4), [60, 44]);

// ---------- Episode 13: what the present was ----------
add('n3redtag', `<g transform="rotate(8)">${folded}</g>` + L('M-5 37Q3 38 8 28', 1.5) + p('M7 13h23l8 9.500-8 9.500H7z', '#FFFEFA', 2) + say(15.5, 24.5, 11, 'な') + L('M24 18l3 5M30 19q3 1 1 5', 1.5, '#D9D2C2'), [40, 62]);
const glove = m => `<g transform="translate(${m * 17.5} 2) scale(${-m * .92} .92)">${p('M-11 26V-9q0-4 2.750-4t2.750 4V1V-16q0-4 2.750-4t2.750 4V1V-19q0-4 2.750-4t2.750 4V1V-15q0-4 2.750-4t2.750 4V6l2-3q4-4 6 0q1 3-2 7l-6 9V26z', '#FFFEFA', 2) + L('M-11 18h22', 1.3, '#BFC6CE')}</g>`;
add('n3gloves', b(-52, -38, 104, 76, '#8FA9C6', 3, 2.8) + b(-46, -32, 92, 64, '#F3EDE0', 2, 2) + `<g transform="translate(-12 -2)">${glove(-1) + glove(1)}</g>` + `<g transform="translate(33 4) rotate(5)">${b(-12, -24, 22, 48, '#FFF6E2', 1, 1.8) + say(-1, -12, 7, '合格') + ['お', 'め', 'で', 'と', 'う'].map((c, i) => say(-1, -1 + i * 5.4, 5.4, c)).join('')}</g>`, [54, 42]);
add('n3boxlid', b(-50, -36, 100, 72, '#8FA9C6', 3, 2.8) + b(-43, -29, 86, 58, '#DCE5EE', 2, 1.8) + b(-31, -14, 62, 28, '#FFF6E2', 2, 2) + say(0, -2, 8, 'かわせみ台駅前') + say(0, 10, 9, '手袋の店'), [52, 38]);
add('n3pawpresent', p('M-100 40L-44 14l10 22-66 36z', '#FFFEFA', 3) + `<g transform="translate(0 -4)">${SET_PROPS.n3present}</g>` + p('M-48 12q10-12 20-6t4 16q-6 12-20 10z', '#8A5A3C', 3), [60, 50]);
