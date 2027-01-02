// Things drawn for "The Next Platform Over", the N4 anime. Same form as anime-sets.js, and added to the same lists. All original.
import { K, W, M, p, o, b } from './manga-props.js';
import { SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES } from './anime-sets.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const INK = '#2A2433', RED = '#D2485A', CREAM = '#FFF6E2', BLUE = '#3F6EA8';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };

// ---------- Episode 2: the bench, the boss and the blank space ----------
// The number on the back of a bench. It goes on top of the ordinary bench.
add('n4seven', b(-9, -9, 18, 18, W, 3, 2) + say(0, 6, 15, '7', BLUE), [10, 10]);
// A form for somebody looking for a job, with a place for a photo. Nothing is written under 職歴.
add('n4resume', b(-27, -36, 54, 72, W, 1, 2.2) + say(-7, -24, 8, '履歴書', INK) + b(8, -31, 14, 18, '#DCEAF0', 0, 1.2) + o(15, -24, 3.2, 3.6, '#FFDDC6', 1) + p('M9.500-14q0-6 5.500-6t5.500 6z', BLUE, 1) + L('M-21-14h24M-21-7h40M-21 0h34', 2, '#6B6478') + b(-22, 7, 44, 22, '#FFF9E6', 0, 1.2) + say(-14, 15, 5.5, '職歴', M), [28, 38], [0, 30, 66, 0]);

// ---------- Episode 3: the bench that goes away ----------
// What a bench leaves behind: four bolt holes, and paving that hasn't seen the sun for years.
add('n4marks', p('M-62-2l10-16h108l8 16z', '#D0C6B4', 1.2, '#A99F8C') + [[-52, -5], [52, -5], [-44, -14], [48, -14]].map(([x, y]) => o(x, y, 3.4, 1.8, '#5B5348', 1.4)).join(''), [64, 20]);
// The notice on the bench: this bench, and the day.
add('n4poster', b(-40, -30, 80, 60, W, 2, 2.4) + b(-40, -30, 80, 15, BLUE, 2, 2.2) + say(0, -18.5, 10, 'お知らせ', W) + say(0, 0, 11, '７番ベンチ', INK) + say(0, 19, 15, '金曜日', RED), [42, 32], [0, 24, 66, 0]);
// Wet paint.
add('n4wet', L('M-26-20L0-36L26-20', 2) + b(-36, -20, 72, 30, '#FFE27A', 2, 2.4) + say(0, -7, 9.5, 'ペンキ', INK) + say(0, 5, 9.5, 'ぬりたて', INK), [38, 38], [0, 8, 76, 0]);
add('n4paint', L('M-15-16q15-18 30 0', 2) + p('M-16-16h32l-2 30h-28z', '#C3CDD6', 2.4) + o(0, -16, 16, 4.5, '#5E93C9', 2.2) + p('M-10-13q2 10-1 15q-3 2-4-2v-13z', '#5E93C9', 1.4) + `<g transform="translate(20 -18) rotate(28)">${b(-3, -20, 6, 20, '#DDAA70', 2, 1.8) + b(-6, 0, 12, 5, '#AEB9C4', 0, 1.6) + p('M-6 5h12l-1 11h-10z', '#5E93C9', 1.8)}</g>`, [30, 40]);
// Stripes of wet paint, for somebody's back.
add('n4stripes', [-9, 0, 9].map(y => p(`M-19 ${y}q19-3 38 0v5q-19-3-38 0z`, '#2F7FD0', 0, 'none')).join(''), [20, 14]);
// The radio that station staff talk into.
add('n4radio', L('M-5-16v-13', 3) + b(-9, -17, 18, 34, '#3B4A54', 3, 2.2) + b(-6, -13, 12, 8, '#A6DDF0', 1, 1.2) + L('M-5 0h10M-5 4h10M-5 8h10', 1.6, '#AEB9C4'), [12, 32], [0, 6, 80, 0]);

// Ken's microphone: a dark handle and a round mesh head. It's held by the handle, with the head at the mouth.
add('n4mic', p('M-5-6L-3.5 26q3.5 3 7 0L5-6z', '#3B3346', 2.2) + L('M-1 2v9', 2, '#8A8299') + b(-7, -11, 14, 6, '#AEB9C4', 2, 2) + o(0, -20, 10.5, 10.5, '#C3CDD6', 2.4) + L('M-9-24q9 4 18 0M-10-18q10 4 20 0M-4-29q-3 9 0 18M4-29q3 9 0 18', 1, '#6E7D8A'), [11, 30], [0, 10, 90, 10]);

// ---------- Places. `wide` shows the floor, which meets the wall at 152. ----------
const flat = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`, all = f => flat(-60, -260, 460, 520, f), near = f => `<g transform="translate(-59.500 -6) scale(1.350)">${f}</g>`, floor = f => flat(-60, 152, 460, 110, f) + L('M-60 152H400', 2.4);
// The station's storeroom: one bare bulb, shelves, cones and a broom.
const store = () => all('#D9D3C4') + many(7, i => L(`M-60 ${-40 + i * 30}H400`, 1, '#C3BBA8')) + L('M170-60V14', 2) + o(170, 24, 9, 11, '#FFF0A8', 2) + b(165, 10, 10, 7, '#8C8B92', 1, 1.6)
  + b(236, 20, 104, 132, '#A9BFCC', 1, 2.4) + [56, 92, 128].map(y => L(`M236 ${y}H340`, 2.6)).join('') + b(244, 32, 26, 24, '#DDAA70', 1, 1.8) + b(276, 38, 20, 18, '#DDAA70', 1, 1.8) + b(304, 30, 12, 26, '#4FA59C', 2, 1.8) + b(320, 36, 12, 20, '#F0604E', 2, 1.8) + b(246, 72, 40, 20, '#C98F5A', 1, 1.8) + o(308, 84, 9, 8, '#F4C24D', 1.8) + b(248, 106, 18, 22, '#8C7BB8', 2, 1.8) + b(274, 100, 30, 28, '#DDAA70', 1, 1.8)
  + [14, 32].map((x, i) => p(`M${x - 11} 152l7-${40 + i * 3}h8l7 ${40 + i * 3}z`, '#F08C2E', 2) + flat(x - 6, 128, 12, 6, W)).join('') + L('M62 40V134', 4) + L('M62 40V134', 1.6, '#DDAA70') + p('M52 134h20l4 18h-28z', '#F2D27A', 2);
SET_PLACES.n4store = wide => wide ? store() + floor('#B9B2A4') : near(store());
