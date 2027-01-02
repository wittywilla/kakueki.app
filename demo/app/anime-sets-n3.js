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
add('n3ringing', b(-42, -78, 84, 156, '#3B4A66', 12, 3) + b(-35, -66, 70, 126, '#1D2A4A', 5, 2) + o(0, -34, 17, 17, '#8FA7C4', 0) + o(0, -39, 6, 6, '#E8EEF6', 0) + p('M-11-24q1-9 11-9t11 9z', '#E8EEF6', 0) + say(0, -4, 10, '知らない番号', '#FFFFFF') + o(-18, 36, 11, 11, '#E8433A', 0) + o(18, 36, 11, 11, '#3FA37A', 0) + `<path d="M-24 37q6-5 12 0" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 31q0 8 8 10" stroke="#FFF" stroke-width="3" fill="none" stroke-linecap="round"/>`, [44, 80]);
add('n3number', b(-46, -26, 92, 52, '#FBF3DF', 1, 2.4) + L('M0-26v52M-46 0h92', 1, '#CDBB95') + say(0, -5, 14, 'ゆうこ') + many(3, i => many([3, 4, 4][i], k => o([-34, -12, 16][i] + k * 5, 13, 1.7, 1.7, '#4A4460', 0))) + L('M-19 13h3M5 13h6', 1.6, '#4A4460'), [48, 28]);
// A telephone table at home, with an old phone on it.
add('n3phonetable', L('M-26-44V0M26-44V0', 6) + L('M-26-44V-2M26-44V-2', 2.4, '#B98050') + b(-34, -50, 68, 9, WOOD, 2, 2.4) + b(-16, -62, 34, 12, '#F4EEE0', 3, 2.2) + many(3, i => many(3, k => o(-2 + i * 6, -59 + k * 3, 1, 1, '#7D7466', 0))) + p('M-20-64q0-8 8-8h20q8 0 8 8h-8l-2-3h-16l-2 3z', '#F4EEE0', 2.2), [36, 74]);
