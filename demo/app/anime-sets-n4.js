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

// ---------- Episode 4: Ken's jokes ----------
// A mandarin orange on an aluminum can: アルミ缶の上にあるみかん, the best-known pun of all.
add('n4canmikan', p('M-13-12q0-4 3-6h20q3 2 3 6v34q0 4-3 6h-20q-3-2-3-6z', '#C9D3DB', 2.4) + b(-13, -6, 26, 20, '#3FA37A', 0, 1.8) + say(0, 8, 9, 'アルミ', W) + o(0, -18, 10, 2.6, '#E6ECF0', 1.8) + o(0, -30, 14, 12, '#FFB04D', 2.4) + p('M0-41q5-6 11-3q-4 6-11 3z', '#6FB35F', 1.6) + o(-5, -34, 2.4, 1.6, '#FFD9A0', 0), [16, 46], [0, 8, 80, 0]);
// Ken's notebook, with his best material inside.
add('n4jokes', b(-20, -26, 40, 52, '#F4C24D', 2, 2.4) + L('M-13-26v52', 1.6) + b(-8, -17, 23, 15, CREAM, 1, 1.4) + say(3.5, -6.5, 7.5, '冗談', INK) + say(4, 15, 9, '⑫', INK), [22, 28], [0, 22, 70, 0]);

// ---------- Episode 5: the hat ----------
const sun = more => p('M-40 8q0-7 16-10h48q16 3 16 10q-16 8-40 8t-40-8z', '#F2D9A0', 2.6) + p('M-22 1q-2-30 22-30t22 30q-22 7-44 0z', '#F2D9A0', 2.6) + p('M-22 1q0-5 .5-9q21 7 43 0q.5 4 .5 9q-22 7-44 0z', '#3B3A55', 1.8) + more;
// Mei's hat with a tear in the brim, and its loose threads.
add('n4torn', sun(p('M14 15l5-10l4 4l5-6l2 9z', '#6E5A3A', 1.8) + L('M19 5l-3-4M28 3l4-3', 1.4, '#C9A24E')), [42, 31], [0, 10, 84, 0]);
// A hat upside down, with the end of a folded paper showing in the lining.
add('n4lining', o(0, 0, 74, 52, '#F2D9A0', 3) + o(0, 0, 46, 32, '#3B3A55', 2.4) + o(0, 3, 40, 26, '#FFF6E2', 2) + L('M-36 6q36 18 72 0', 1.6, '#C9B88E') + `<g transform="translate(12 -2) rotate(-14)">${b(-15, -14, 30, 24, W, 1, 2.2) + L('M-15-6h30', 1.4, '#B9B4C4')}</g>`, [76, 54]);
// A needle with its thread.
add('n4needle', L('M0 12V-22', 3.4) + L('M0 11V-21', 1.4, '#DCE3EA') + L('M0-19q14-6 12 8t10 14', 1.8, '#D2485A'), [22, 24], [0, 6, 60, 0]);
// The long grabber that station staff use to pick things up from the tracks, by itself and with a hat in it.
const grab = b(-20, -4, 24, 8, '#3B4A54', 3, 2.2) + L('M-6 4q-2 10-10 9', 3) + b(4, -2.5, 78, 5, '#F4C24D', 1, 2) + L('M84 0l10-9l8 3M84 0l10 9l8-3', 3);
add('n4grab', grab, [104, 14]);
add('n4grabhat', grab + `<g transform="translate(118 8) scale(.62)">${sun('')}</g>`, [144, 24]);
// Mimi's sketchbook held the wrong way round: only its cover shows.
add('n4bookback', b(-30, -22, 60, 44, '#8A6A4A', 2, 2.4) + b(-16, -8, 32, 16, CREAM, 1, 1.6) + L('M-9 0h18', 1.8, '#8C8B92') + many(7, i => L(`M${-24 + i * 8} -27v8`, 2)), [32, 28], [0, 18, 80, 0]);
// Mei's answer.
add('n4curry', b(-38, -26, 76, 52, W, 1, 2.4) + say(0, 7, 17, 'カレー！', RED), [40, 30], [0, 22, 80, 0]);
// The paper from the lining, unfolded.
add('n4mother', b(-50, -34, 100, 68, '#FFFBF0', 1, 2.4) + L('M0-34V34', 1.2, '#D9D2C0') + say(0, -12, 11, '寒いから、', INK) + say(0, 5, 11, '無理しないでね。', INK) + say(30, 25, 11, '母', INK), [52, 36], [0, 30, 60, 0]);

// ---------- Episode 6: one umbrella ----------
// Mimi's red umbrella, closed and dripping.
add('n4closed', L('M0-34v68q0 8 7 8t7-7', 3.4) + p('M0-38l7 12q3 22-1 46q-6 5-12 0q-4-24-1-46z', '#F0604E', 2.4) + L('M-3-22q-2 20 0 40M3-22q2 20 0 40', 1.4) + b(-7.500, 2, 15, 5, '#A83A34', 1, 1.6), [16, 46], [0, 28, 84, 0]);
// One of them, open.
add('n4yellow', L('M0-60V26q0 7-6 7t-6-6', 3.4) + p('M-54-44q6-40 54-42t54 42q-9-8-18 0q-9-8-18 0q-9-8-18 0q-9-8-18 0q-9-8-18 0q-9-8-18 0z', '#F4C24D', 2.8) + L('M-18-44q2-28 18-42M18-44q-2-28-18-42M0-86v-6', 1.8), [56, 92], [0, 20, 100, 0]);
// Mimi's, turned inside out by the wind.
add('n4inside', L('M0-10L22 50q4 9 11 4', 3.4) + p('M-46-34q20 26 46 24q26-8 50-42q-10 40-50 46q-34 2-46-28z', '#F0604E', 2.8) + L('M0-10q-16-4-24-14M0-10q14-6 26-20', 1.8), [50, 62]);
// The station's lost umbrellas, in their bin.
add('n4umbrellas', ['#3F6EA8', '#F4C24D', '#4FA59C', '#F4A7B5', '#8C7AB8', '#3B4A54', '#F08C2E'].map((c, i) => `<g transform="translate(${-30 + i * 10} -18) rotate(${-21 + i * 7})">${p('M0-36l6 10v40h-12v-40z', c, 2) + L('M0-36v-7q0-5 5-5t5 5', 2.4)}</g>`).join('') + p('M-38-14h76l-5 52h-66z', '#AEB9C4', 2.6) + b(-27, 2, 54, 20, W, 1, 1.8) + say(0, 16.500, 11, '忘れ物', INK), [52, 70]);

// ---------- Episode 7: a hat with one ear flap ----------
add('n4flaps', p('M-28-8q2-24 28-24t28 24l-1 9q-27-12-54 0z', '#E8604C', 2.6) + p('M16-6l13 1l5 27l-13 3z', '#E8604C', 2.4) + L('M25 25v6M30 24v6', 1.6), [36, 33], [0, 0, 84, 0]);

// ---------- Episodes 8 and 9: the page ----------
// A page from Mimi's sketchbook: 聞こえます。 Then the same page after it has been a ball of paper, and on the notice board.
const page = more => p('M-34-24h68v48h-68z', W, 2.4) + many(8, i => o(-28 + i * 8, -21, 1.3, 1.3, '#8C8B92', 0)) + more + say(0, 7, 12.5, '聞こえます', INK), creases = L('M-34-6L-12 2L4-24M-12 2L-20 24M-12 2L16 10L34-8M16 10L12 24', 1.1, '#B9B4C4');
add('n4hear', page(''), [36, 26], [0, 20, 84, 0]);
// A page crumpled into a ball and held still: the shared one has speed lines, which would run across a sleeve.
add('n4ball', p('M-2-3l6-14l13-5l12 3l10 10l4 12l-5 12l-12 8l-14-1l-10-9z', W, 2.8) + p('M4-17l8 9l-14 5M12-8l17-11M12-8l6 13l-14 13M18 5l21-9M18 5l8 21M39-4l-1 12l-12 18', 'none', 1.3), [45, 24], [18, 6, 40, 0]);
add('n4creased', page(creases), [36, 26], [0, 20, 84, 0]);
const cork = more => L('M-50 40V98M50 40V98', 5) + b(-66, -50, 132, 94, '#C99A6B', 2, 3) + b(-60, -44, 120, 82, '#E3BE8F', 1, 1.6) + b(-54, -38, 28, 20, '#FFE27A', 0, 1.4) + L('M-50-32h20M-50-26h14', 1.4) + b(30, 8, 24, 24, '#CFE6EE', 0, 1.4) + L('M34 15h16M34 21h16M34 27h9', 1.4) + more, pin = (x, y) => o(x, y, 3, 3, RED, 1.4);
add('n4board', cork(`<g transform="translate(2 -4)">${page(creases)}</g>` + pin(2, -27)), [68, 100]);

add('n4board2', cork(`<g transform="translate(-4 -12)">${page(creases)}</g>` + pin(-4, -35) + `<g transform="translate(6 24) rotate(3)">${b(-30, -10, 60, 21, '#FFE27A', 0, 1.6) + L('M-24-4h46M-24 1h42M-24 6h26', 1.5, '#7A6A2E')}</g>` + pin(6, 15)), [68, 100]);
add('n4board3', cork(`<g transform="translate(-4 -12)">${page(creases)}</g>` + pin(-4, -35) + `<g transform="translate(6 24) rotate(3)">${b(-30, -10, 60, 21, '#FFE27A', 0, 1.6) + L('M-24-4h46M-24 1h42M-24 6h26', 1.5, '#7A6A2E')}</g>` + pin(6, 15) + `<g transform="translate(-30 24) rotate(-4)">${b(-14, -12, 27, 24, '#FFFFFF', 0, 1.6) + L('M-10-4H9M-10 1H9M-10 6H3', 1.5, '#0B6291')}</g>` + pin(-30, 14)), [68, 100]);

// ---------- Episodes 10 and 11: a cake in its box, and an emergency lamp ----------
// One small round cake with a strawberry on top, and a white box with a handle and a name tag.
add('n4cake', o(0, 24, 40, 8, W, 2.4) + p('M-26 22V-2q26-12 52 0V22q-26 10-52 0z', '#FFF4DF') + p('M-26 8q26 10 52 0', 'none', 5, '#F7A9B8') + o(0, -3, 26, 7, '#FFFDF6', 1.8) + [-17, 17].map(x => o(x, -5, 5, 3.6, W, 1.4)).join('') + p('M-6-8q-2-12 6-12t6 12q-6 7-12 0z', '#E4434B', 1.8) + p('M-5-19l5 3l5-3l-2-4h-6z', '#5DAA55', 1.4), [42, 32], [0, 20, 76, 0]);
add('n4cakebox', p('M-34-8L-26-22H26L34-8z', '#FFFDF6') + p('M-10-22v-9q10-7 20 0v9', 'none', 3) + b(-34, -8, 68, 38, W, 2, 2.4) + p('M-34 9H34', 'none', 4, '#F7A9B8') + b(-15, -3, 30, 17, '#FFF4DF', 1, 1.6) + say(0, 10, 11, 'メイ', INK), [36, 34]);
// The same cake with its one candle lit, blown out, and with a slice eaten; and the open box it came in.
const cake = SET_PROPS.n4cake, CAKE = [0, 20, 76, 0], candle = b(11, -29, 5, 24, '#8FC7E8', 1, 1.6) + L('M11-21l5-4M11-13l5-4', 1.4, W) + L('M13.500-29v-4', 1.6);
add('n4cakelit', cake + candle + p('M13.500-46q7 8 0 13q-7-5 0-13z', '#FFC94D', 1.6) + p('M13.500-40q3 4 0 6q-3-2 0-6z', '#FFF3C4', 0, 'none'), [42, 46], CAKE);
add('n4cakeout', cake + candle + L('M13.500-36q-5-4 0-8t0-8', 1.6, '#A9A4B5'), [42, 52], CAKE);
add('n4cakecut', cake + p('M0-3L27-3V22L0 21z', '#FFE9B8', 2) + L('M1 9H26', 4, '#F7A9B8') + p('M0 21L27 22L9 28z', W, 1.6) + p('M0-3L9 4V28L0 21z', '#F3D493', 2) + L('M20 25L37 16M35 20l7-4M33 16l7-4', 2, '#8C8B92'), [44, 32], CAKE);
add('n4cakeopen', p('M-40-12L-34-44H34L40-12z', '#FFFDF6') + p('M-34-37H34', 'none', 3, '#F7A9B8') + b(-40, -12, 80, 30, '#E9DFCB', 1, 2.4) + `<g transform="translate(0 -5) scale(.82)">${cake}</g>` + b(-40, 14, 80, 22, W, 2, 2.4) + b(-17, 17, 34, 16, '#FFF4DF', 1, 1.6) + say(0, 29.500, 11, 'メイ', INK), [44, 46]);
add('n4lamp', p('M-9-20q9-16 18 0', 'none', 2.6) + b(-11, -22, 22, 9, '#3E4A57', 3, 2) + b(-9, -13, 18, 26, '#FFF3A6', 2, 2) + p('M-3-13v26M3-13v26', 'none', 1.2) + b(-12, 13, 24, 10, '#3E4A57', 3, 2), [14, 32], [0, -30, 46, 0]);

// ---------- Episode 12: the sign ----------
add('n4heard', b(-44, -26, 88, 52, W, 1, 2.4) + say(0, -3, 12, '聞こえて', INK) + say(0, 16, 12, 'いたの？', INK), [46, 30], [0, 22, 84, 0]);

// ---------- Places. `wide` shows the floor, which meets the wall at 152. ----------
const flat = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`, all = f => flat(-60, -260, 460, 520, f), near = f => `<g transform="translate(-59.500 -6) scale(1.350)">${f}</g>`, floor = f => flat(-60, 152, 460, 110, f) + L('M-60 152H400', 2.4);
// The station's storeroom: one bare bulb, shelves, cones and a broom.
const store = () => all('#D9D3C4') + many(7, i => L(`M-60 ${-40 + i * 30}H400`, 1, '#C3BBA8')) + L('M170-60V14', 2) + o(170, 24, 9, 11, '#FFF0A8', 2) + b(165, 10, 10, 7, '#8C8B92', 1, 1.6)
  + b(236, 20, 104, 132, '#A9BFCC', 1, 2.4) + [56, 92, 128].map(y => L(`M236 ${y}H340`, 2.6)).join('') + b(244, 32, 26, 24, '#DDAA70', 1, 1.8) + b(276, 38, 20, 18, '#DDAA70', 1, 1.8) + b(304, 30, 12, 26, '#4FA59C', 2, 1.8) + b(320, 36, 12, 20, '#F0604E', 2, 1.8) + b(246, 72, 40, 20, '#C98F5A', 1, 1.8) + o(308, 84, 9, 8, '#F4C24D', 1.8) + b(248, 106, 18, 22, '#8C7BB8', 2, 1.8) + b(274, 100, 30, 28, '#DDAA70', 1, 1.8)
  + [14, 32].map((x, i) => p(`M${x - 11} 152l7-${40 + i * 3}h8l7 ${40 + i * 3}z`, '#F08C2E', 2) + flat(x - 6, 128, 12, 6, W)).join('') + L('M62 40V134', 4) + L('M62 40V134', 1.6, '#DDAA70') + p('M52 134h20l4 18h-28z', '#F2D27A', 2);
SET_PLACES.n4store = wide => wide ? store() + floor('#B9B2A4') : near(store());

// The workshop where Mimi mends hats: a shelf of hats, spools of thread and a lamp over the bench.
const hats = () => all('#F3E3C8') + b(-60, -200, 460, 262, '#E8D2AE', 0, 0) + L('M-60 62H400', 2) + L('M24 62H176', 5) + [[48, '#D2485A', '#8E2F3E'], [98, '#4F7FB0', '#2F4F73'], [150, '#6FA27A', '#3F6B4B']].map(([x, c, d]) => o(x, 57, 23, 4.5, c, 2) + p(`M${x - 13} 56q-1-22 13-22t13 22q-13 4-26 0z`, c, 2) + p(`M${x - 13} 56v-5q13 4 26 0v5q-13 4-26 0z`, d, 1)).join('')
  + b(220, 24, 96, 60, '#FFFDF6', 1, 2.4) + ['#F0604E', '#F4C24D', '#4FA59C', '#3F6EA8', '#F4A7B5', '#8C7AB8'].map((c, i) => { const x = 236 + (i % 3) * 32, y = 40 + (i > 2) * 28; return b(x - 8, y - 9, 16, 18, c, 1, 1.8) + b(x - 10, y - 11, 20, 4, '#DDAA70', 1, 1.4) + b(x - 10, y + 7, 20, 4, '#DDAA70', 1, 1.4); }).join('');
SET_PLACES.n4hats = wide => wide ? hats() + floor('#C99A6B') : near(hats());

// Platform 2 in the rain, on the days when its roof is being mended: open sky, bare posts and a notice.
const open2 = () => all('#C3CFD8') + o(40, 128, 74, 44, '#86AD7E', 2) + o(150, 136, 70, 36, '#79A070', 2) + o(268, 126, 84, 46, '#86AD7E', 2) + p('M-20 24q10-22 40-14q26-22 52 0q30-6 30 14z', '#A7B4C0', 0, 'none') + p('M190 34q12-20 38-12q24-20 50 2q30-6 32 12z', '#A7B4C0', 0, 'none') + many(14, i => b(-20 + i * 28, 96, 6, 58, W, 1, 1.6)) + b(-60, 106, 460, 6, W, 0, 1.6) + b(-60, 132, 460, 6, W, 0, 1.6)
  + b(20, -60, 13, 214, '#3F6EA8', 0, 2.2) + b(300, -60, 13, 214, '#3F6EA8', 0, 2.2) + b(46, 44, 104, 44, '#FFE27A', 2, 2.4) + say(98, 62, 12, '屋根', INK) + say(98, 79, 13, '工事中', RED);
SET_PLACES.n4rain = wide => wide ? open2() + floor('#CFC9BE') + flat(-60, 158, 460, 9, '#E8BF55') + L('M-60 158H400M-60 167H400', 1.2) + [[60, 182, 34], [210, 188, 44], [296, 176, 24]].map(([x, y, r]) => o(x, y, r, 4.5, '#A9BECB', 1.2)).join('') : near(open2());
// Halfway up the footbridge: the steps go on up ahead, with a rail on each side and a sign for the far platform.
const steps = (to, tint) => all(tint) + b(-60, -60, 460, 78, '#4F7FA0', 0, 2.4) + many(9, i => { const y = 152 - i * 12, w = 128 - i * 7; return p(`M${170 - w} ${y}h${w * 2}l-3-5h${-w * 2 + 6}z`, '#EFE9DC', 1.4) + p(`M${173 - w} ${y - 5}h${w * 2 - 6}l-4-7h${-w * 2 + 14}z`, '#BDB6A8', 1.4); })
  + L('M28 152L92 30M312 152L248 30', 6) + L('M28 152L92 30M312 152L248 30', 2.6, '#F4C24D') + [[28, 152], [60, 91], [312, 152], [280, 91]].map(([x, y]) => L(`M${x} ${y}v-26`, 3)).join('') + L('M28 126L92 12M312 126L248 12', 5) + L('M28 126L92 12M312 126L248 12', 2, '#DCE3EA') + b(122, -2, 96, 26, W, 2, 2.2) + flat(123.200, 15, 93.600, 7.500, to === '２' ? '#3FA37A' : '#F08C2E') + say(170, 12, 12, `${to}番線へ`, INK);
SET_PLACES.n4stairs1 = wide => wide ? steps('２', '#D9DEE2') + floor('#CFC9BE') : near(steps('２', '#D9DEE2')); SET_PLACES.n4stairs2 = wide => wide ? steps('１', '#E6DFD2') + floor('#CFC9BE') : near(steps('１', '#E6DFD2'));

// The top of the footbridge: one long glass window over the tracks, shut, with glints, with a handrail under it.
const bridge = () => all('#D9DEE2') + b(-60, -60, 460, 82, '#4F7FA0', 0, 2.4) + b(-50, 30, 440, 82, '#DDF0F7', 0, 3) + p('M-50 112V92q60-26 130-12t140-4t170 8v28z', '#9CCB8B', 1.6) + L('M-50 104H390M-50 110H390', 1.6, '#8C8B92') + [60, 170, 280].map(x => b(x - 4, 30, 8, 82, '#F4F1EA', 0, 2)).join('') + `<g opacity=".75">${[78, 188, 298, -32].map(x => L(`M${x} 64l22-24M${x + 8} 72l30-32`, 3, W)).join('')}</g>` + L('M-60 126H400', 6) + L('M-60 126H400', 2.6, '#F4C24D');
SET_PLACES.n4bridge = wide => wide ? bridge() + floor('#CFC9BE') : near(bridge());
// A school hallway: a wide window on the schoolyard, and the door to Mimi's old classroom.
const hall = () => all('#F3EAD7') + b(20, 26, 168, 62, '#CFEAF5', 1, 2.4) + p('M20 70q50-16 90-6t78-4V88H20z', '#9CCB8B', 1.6) + L('M62 26V88M104 26V88M146 26V88M20 57H188', 2.4, '#F8F4EA') + L('M20 26H188V88H20z', 2.4) + b(-60, 104, 460, 46, '#D9C7A3', 0, 2) + b(226, 34, 66, 116, '#C98B52', 1, 2.6) + b(234, 44, 50, 42, '#E6F3F7', 1, 2) + L('M259 44V86', 2) + b(232, 98, 5, 14, '#5B4630', 1, 1.4) + b(236, 12, 46, 17, W, 1, 2) + say(259, 25, 11, '3年1組', INK);
SET_PLACES.n4hall = wide => wide ? hall() + floor('#B98F63') : near(hall());

// The yellow umbrella is an open one, and is held like that. (SET_HOLDS comes with the holding fix, so this also works without it.)
import * as SETS from './anime-sets.js';
if (SETS.SET_HOLDS) Object.assign(SETS.SET_HOLDS, { n4yellow: 'umbrella' });
