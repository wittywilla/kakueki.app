// Props and places for the new N2 series, such as a goat with a name tag and a small office by the sea. Joined to the rest in anime-sets.js.
// Everything that stands on the floor has the floor at y = 0. All original.
import { K, W, p, o, b } from './manga-props.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const down = (x, y, size, s, fill = K) => [...s].map((c, i) => say(x, y + i * size * 1.15, size, c, fill)).join('');
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const INK = '#2A2433', RED = '#D2485A', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2', GRASS = '#A9D08A', SEA = '#5FB3D4';
export const N2_TURNED = {}, N2_PROPS = {}, N2_GRIPS = {}, N2_DIMS = {}, N2_PLACES = {};
const add = (name, art, size, grip) => { N2_PROPS[name] = art; N2_DIMS[name] = size; if (grip) N2_GRIPS[name] = grip; };
const all = f => `<rect x="-60" y="-260" width="460" height="520" fill="${f}"/>`, near = f => `<g transform="translate(-59.500 -6) scale(1.350)">${f}</g>`, floor = (f, line = 152) => flat(-60, line, 460, 110, f) + L(`M-60 ${line}H400`, 2.4);

// ---------- The New Transfer ----------
// A white goat with a beard, short horns and a name tag that says "department head". It faces left, or right with `s` = -1. The tag always reads the right way round.
const goat = s => `<g transform="scale(${s} 1)">` + [[-20, 0], [24, 0]].map(([x]) => p(`M${x + 7}-34v28h8v-28z`, '#DCD6CB', 2.2) + p(`M${x + 6.500}-7h9v7h-9z`, '#5A5260', 2)).join('')
  + p('M44-58q12-8 13-1q-2 9-13 12z', W, 2.4) + p('M-34-44q-2-22 20-24h40q22 0 22 20q0 20-20 20h-40q-20 0-22-16z', '#FFFDF8', 2.6) + L('M-4-34q6 5 12 0M14-32q6 5 12 0M28-46q6 5 11 0', 1.4, '#CFC8BC')
  + [[-32], [14]].map(([x]) => p(`M${x + 7}-34v28h9v-28z`, '#FFFDF8', 2.2) + p(`M${x + 6.500}-7h10v7h-10z`, '#5A5260', 2)).join('')
  + `<g class="tvfig"><g class="f-head">` + p('M-36-50q-10-14-12-28h22q0 18 12 24q-8 12-22 4z', '#FFFDF8', 2.4)
  + p('M-34-92q2-16 14-18q-5 8-6 20zM-44-92q-2-15 7-20q-2 9 0 20z', '#C9B48C', 2.2) + p('M-26-88q14-6 20 2q-8 8-20 4z', '#F5C9C0', 2.2)
  + p('M-24-92q2 16-8 22q-6 10-18 11q-12 0-11-9q2-6 9-8q3-14 12-17q10-4 16 1z', '#FFFDF8', 2.6) + p('M-50-60q0 11-6 15q-5-6-3-15z', '#EFE9DD', 2) + L('M-58-66q5 2 9-1', 1.8) + o(-58, -71, 1.200, 1, INK, 0)
  + o(-38, -82, 4.800, 4.300, '#F2C65A', 1.8) + `<rect x="-41.500" y="-83.200" width="7" height="2.400" rx="1" fill="${INK}"/><g class="f-lids" style="display:none">${o(-38, -82, 4.8, 4.3, '#EFE9DD', 1.8)}</g></g></g>` + L('M-37-50q10 5 20-6', 3.4, RED) + '</g>'
  + `<g transform="translate(${s * -26} -38)">${b(-13, -6, 26, 13, '#FFF', 1.5, 1.8)}${say(0, 4, 9, '部長', INK)}</g>`;
add('xn2goat', goat(1), [64, 112]); add('xn2goatr', goat(-1), [64, 112]);
// Its face from the front, for a close look. Something can stick out of its mouth.
const goatface = more => p('M-34-44q-26-10-44 4q16 18 42 12zM34-44q26-10 44 4q-16 18-42 12z', '#FFFDF8', 3) + p('M-40-40q-14-2-24 2q10 6 24 4zM40-40q14-2 24 2q-10 6-24 4z', '#F5C9C0', 0, 'none') + p('M-24-66q-16-20-10-42q12 14 22 34zM24-66q16-20 10-42q-12 14-22 34z', '#C9B48C', 3)
  + p('M-38-44q0-30 38-30t38 30q-2 22-12 36q-2 30-26 32q-24-2-26-32q-10-14-12-36z', '#FFFDF8', 3) + p('M-12 22q12 6 24 0q-2 26-12 32q-10-6-12-32z', '#EFE9DD', 2.6) + p('M-10-72q10 10 20 0q-2 16-10 20q-8-4-10-20z', '#EFE9DD', 2)
  + [-22, 22].map(x => o(x, -32, 9.500, 8.500, '#F2C65A', 2.6) + `<rect x="${x - 7}" y="-34.500" width="14" height="4.800" rx="2" fill="${INK}"/>`).join('') + p('M-9-2q9-5 18 0q-2 8-9 9q-7-1-9-9z', '#E9A6A0', 2.2) + more;
add('xn2goatface', goatface(L('M0 7v5M-12 13q12 7 24 0', 2.6)), [80, 110]);
// A brown envelope for papers, stamped "confidential": whole, and with the corner bitten off.
const env = (edge, tx) => p(edge, '#DDB983', 2.4) + L('M-24-30h32', 1.4, '#A98250') + down(12, -14, 8, '報告書', INK) + `<g transform="translate(${tx} 14) rotate(-8)">${b(-16, -8, 32, 15, 'none', 1, 1.8).replaceAll(`stroke="${K}"`, 'stroke="#D8323C"')}${say(0, 4, 9.500, '社外秘', '#D8323C')}</g>`;
add('xn2sealed', env('M-28-38h56v76h-56z', -6), [30, 40], [0, 26, 74, 0]);
add('xn2sealedbit', env('M-28-38h40q-2 7 4 8q-1 7 6 7q-1 6 6 7v54h-56z', -6), [30, 40], [0, 26, 74, 0]);
add('xn2order', b(-26, -36, 52, 72, W, 1, 2.2) + say(0, -22, 12, '辞令', INK) + many(3, i => L(`M-18 ${-11 + i * 9}h${[34, 28, 32][i]}`, 1.6, '#8A8494')) + say(0, 17, 8.5, '潮見支店', INK) + say(-4, 25, 4.6, '令和九年四月一日', INK) + b(13, 27, 8, 7, 'none', 0, 1.4).replaceAll(`stroke="${K}"`, 'stroke="#D8323C"'), [28, 38], [0, 30, 72, 0]);
// The boss as Miura imagines them: nobody in particular, a huge shape in a suit with burning eyes.
add('xn2bossdark', p('M-120 90q-6-84 70-96l20-12q-24-16-22-58q2-46 52-46t52 46q2 42-22 58l20 12q76 12 70 96z', '#2F2A45', 3.4) + p('M-26-10L0 26L26-10L8-18H-8z', '#FFFDF8', 2.4) + p('M-7 0h14l-3 10l9 50l-13 16l-13-16l9-50z', '#B3352B', 2.4) + p('M-26-10L-44 4L-14 90H0V26zM26-10L44 4L14 90H0V26z', '#443D63', 2.4) + p('M-36-88l30 16M36-88l-30 16', 'none', 7, '#171326') + p('M-32-70l24 9q-14 10-24-9zM32-70l-24 9q14 10 24-9z', '#FFD15C', 2) + p('M-18-36q18-13 36 0', 'none', 4.5, '#FFD15C') + p('M-82-118q-8-10 0-20t0-20M82-118q8-10 0-20t0-20', 'none', 4, RED), [124, 160]);
// A name plate for a desk. The sun has faded one side of it.
add('xn2plate', p('M-40-4h80l7 14h-94z', DARKWOOD, 2.4) + b(-38, -22, 76, 20, CREAM, 2, 2.4) + flat(8, -20.500, 28, 17, '#E9D3A4', 'opacity=".8"') + say(0, -7, 14, '三 浦', INK), [48, 24]);
// A request on paper: "we would like Miura". Whoever signed it has been eaten.
add('xn2request', p('M-52-50h104v66q-9-1-10 7q-10-2-11 7q-10-2-12 8q-9-3-12 6q-8-2-10 6h-49z', '#FFFDF4', 2.6) + say(0, -34, 9.8, '人員の希望について', INK) + L('M-40-26h80', 1.2, '#8A8494') + say(0, -8, 12.5, '三浦さんを', INK) + say(0, 8, 12.5, '希望します', INK) + say(-14, 27, 7, '令和八年四月一日', '#6B6478') + say(-30, 42, 7.5, '支店より', '#6B6478'), [54, 54]);
add('xn2rules', b(-46, -34, 92, 68, W, 2, 2.6) + say(0, -20, 10, 'お願い', RED) + say(0, -4, 9, '一、紙を置かない', INK) + say(0, 10, 9, '二、戸を閉める', INK) + say(0, 24, 9, '三、挨拶をする', INK), [48, 36]);
add('xn2hay', p('M-30 0q-6-22 8-30q10-8 22-6q16-2 24 10q12 8 6 26z', '#CFE08A', 2.4) + L('M-18-6q4-14 12-18M-4-4q2-16 10-22M12-6q0-10 8-16M-24-8l-8-10M24-10l10-10M4-34l4-8', 1.800, '#7FA050'), [38, 42]);
add('xn2lunch', b(-20, -14, 40, 24, '#4FA59C', 4, 2.4) + b(-23, -18, 46, 9, '#3C847D', 3, 2.4) + b(-12, -4, 24, 9, W, 1, 1.4) + say(0, 3.500, 7, '三浦', INK), [24, 20]);
add('xn2fence', many(6, i => b(-130 + i * 50, -52, 9, 52, '#C9A06A', 1, 2.2)).replace(/$/, '') + b(-150, -44, 300, 8, '#DDB983', 1, 2.2) + b(-150, -24, 300, 8, '#DDB983', 1, 2.2), [150, 54]);

add('xn2bento', N2_PROPS.xn2lunch.replace(/<rect x="-12"[^>]*>|<text.*?<\/text>/g, '') + o(0, 1, 4, 4, '#F4C24D', 1.4), [24, 20]);
// A tote bag with the envelope sticking out of it.
add('xn2bagenv', `<g transform="translate(6 -12) rotate(8) scale(.62)">${N2_PROPS.xn2sealed}</g>` + p('M-9-4Q0-34 9-4', 'none', 3) + p('M-22-4h44l3 36h-50z', '#E8604C', 2.4) + L('M-22 6h45', 1.4, '#B8402F'), [26, 36], [0, -18, 46, 0]);
// A fridge with its door open, for looking inside. The shelf is at y = -66.
add('xn2fridge', b(-52, -176, 104, 176, '#EEF3F5', 5, 2.8) + b(-44, -168, 88, 160, '#FFF8DC', 3, 2.2) + [-118, -66].map(y => b(-44, y, 88, 5, '#BFE0EA', 0, 1.6)).join('') + b(-44, -46, 88, 38, '#DDF0F4', 2, 2) + L('M-10-38h20', 2.4) + p('M52-174l40 14V12l-40-12z', '#DCE6EA', 2.6) + p('M60-120l24 8v20l-24-8zM60-70l24 8v20l-24-8z', '#FFF8DC', 1.8), [94, 178]);
// A small white van with the branch's name on the door, seen from the side. It faces right.
add('xn2van', p('M-96-14v-58q0-12 12-12h104q12 0 20 12l20 28q30 2 34 14v18z', '#FFFDF8', 2.8) + p('M28-74h-24v32h50l-16-24q-4-8-10-8z', '#CDE9F3', 2.2) + b(-84, -74, 34, 30, '#CDE9F3', 3, 2.2) + b(-42, -74, 38, 30, '#CDE9F3', 3, 2.2) + L('M0-82V-14M-46-82V-14', 1.6) + flat(-95, -32, 189, 6, '#4FA59C') + say(-2, -17, 9.5, '潮見支店', INK) + b(8, -36, 9, 3.5, '#5A5260', 1, 1) + o(91, -24, 4, 5, '#FFE08A', 1.8)
  + [-60, 56].map(x => o(x, -12, 15, 15, '#3B3346', 2.4) + o(x, -12, 6.500, 6.500, '#C9CDD2', 1.8)).join(''), [100, 86]);

const sky = '#DDF1FA', hills = (y, c) => p(`M-60 ${y}q50-34 104-14t88-16t96 12t112-8t60 6v120H-60z`, c, 2), water = (y, h) => flat(-60, y, 460, h, SEA) + L(`M-60 ${y}H400`, 2) + many(14, i => L(`M${(i * 71) % 400 - 40} ${y + 7 + (i * 13) % Math.max(6, h - 10)}h${12 + i % 3 * 7}`, 1.600, '#CBE9F4'));
// The front of a tiny station by the sea, with one bench and a name board.
const stop = () => all(sky) + hills(84, '#9CC48F') + water(106, 30) + flat(-60, 134, 460, 20, '#E9DDBB') + b(150, 40, 172, 114, '#F1DDB4', 0, 2.6) + many(8, i => L(`M${171 + i * 21.5} 62V152`, 1, '#CFAE78')) + p('M132 44l20-36h168l20 36z', '#4F7FA6', 2.8) + many(7, i => L(`M${166 + i * 24} 10l${-8 + i * 3} 32`, 1.4, '#3B6285'))
  + b(200, 70, 56, 84, '#FFF8E4', 0, 2.4) + b(204, 74, 48, 42, '#CDE9F3', 0, 1.8) + b(266, 76, 42, 34, '#CDE9F3', 1, 2.2) + L('M287 76v34', 1.8) + b(174, 47, 108, 19, W, 2, 2.2) + say(228, 61, 13, '潮 見 駅', INK);
N2_PLACES.xn2stop = wide => wide ? stop() + floor('#CFC9BD') : near(stop());
// The branch office: three old desks' worth of room, a wide window on the sea, and not one sheet of paper in sight.
const branch = () => all('#F7EBD0') + flat(-60, 104, 460, 50, '#DDB983') + L('M-60 104H400', 2) + many(20, i => L(`M${-50 + i * 24} 104V152`, 1, '#BE9560')) + b(34, 4, 178, 84, sky, 0, 3) + flat(35.5, 52, 175, 35, SEA) + L('M36 52H211', 1.8) + p('M150 51q14-14 30-10t30 6v5h-60z', '#9CC48F', 1.8) + many(5, i => L(`M${50 + i * 32} ${62 + (i * 9) % 20}h16`, 1.5, '#CBE9F4')) + p('M74 50l8-16v16zM68 52h22l-4 6h-14z', W, 1.6) + L('M123 4v84', 3) + b(28, 88, 190, 7, WOOD, 1, 2.2)
  + b(250, 12, 104, 60, W, 2, 2.6) + say(302, 28, 9.5, '今日の予定', INK) + say(302, 46, 9.5, '草・昼・草', '#3F6EA8') + say(302, 62, 9.5, '部長 三時', RED) + b(-46, 20, 54, 132, '#AEBFC6', 2, 2.4) + L('M-46 86h54M-22 52h8M-22 118h8', 2);
N2_PLACES.xn2branch = wide => wide ? branch() + floor('#C79F6C') + L('M-60 170H400M-60 188H400', 1.2, '#A57F50') : near(branch());
// Behind the office: a green slope above the sea, with a small shed.
const hill = () => all(sky) + o(64, 22, 13, 13, '#FFE08A', 0) + p('M182 26q4-12 18-9q10-11 22-1q14-2 14 10z', W, 0, 'none') + water(66, 50) + p('M-60 74q40-18 92-6q34 8 74 22H-60z', '#8DB98A', 2) + p('M-60 104q90-20 200-10t260-10v80H-60z', GRASS, 2.4) + b(252, 58, 74, 62, '#C98F5A', 0, 2.6) + many(5, i => L(`M${266 + i * 12} 60v58`, 1.1, '#9A6438')) + p('M242 62l14-24h66l14 24z', '#B8554A', 2.6) + b(276, 82, 26, 38, '#6B4A38', 0, 2.2) + b(270, 64, 38, 13, CREAM, 1, 1.8) + say(289, 74, 9, '部長室', INK);
const blades = (n, y0, h) => many(n, i => { const x = -40 + i * (440 / n), y = y0 + (i * 29) % h; return L(`M${x.toFixed(0)} ${y}q-2-6-5-8M${x.toFixed(0)} ${y}q0-7 1-10M${x.toFixed(0)} ${y}q2-5 6-7`, 1.5, '#6FA55C'); });
N2_PLACES.xn2hill = wide => (wide ? hill() + flat(-60, 150, 460, 120, GRASS) + blades(18, 130, 62) : near(hill() + flat(-60, 150, 460, 120, GRASS) + blades(16, 116, 40)));
// The road along the sea.
const coast = () => all(sky) + o(286, 26, 13, 13, '#FFE08A', 0) + p('M60 30q4-12 18-9q10-11 22-1q14-2 14 10z', W, 0, 'none') + hills(88, '#9CC48F') + water(104, 38) + flat(-60, 138, 460, 8, '#C9CDD2') + L('M-60 138H400M-60 146H400', 1.8) + many(12, i => L(`M${-50 + i * 40} 138v-16`, 3, '#F4F6F8') + L(`M${-50 + i * 40} 138v-16`, 1)).replace(/$/, '') + L('M-60 124H400', 2.2) + flat(-60, 147, 460, 120, '#8F8D99') + many(9, i => flat(-50 + i * 54, 184, 28, 4, '#F4F6F8'));
N2_PLACES.xn2coast = () => coast();

// ---------- The Shopping Street Election ----------
// An arcade with its gate, and the shop fronts on either side.
const front = (x, w, name, c, more = '') => b(x, 52, w, 100, '#FBF1DC', 0, 2.4) + b(x + 4, 30, w - 8, 20, c, 2, 2.2) + say(x + w / 2, 44.5, 11, name, W) + p(`M${x} 56h${w}l5 15h${-w - 10}z`, c, 2.2) + many(4, i => p(`M${x + (i * 2 + 1) * w / 8 - 2} 56h${w / 8}l2 15h${-w / 8 - 2}z`, W, 0, 'none')) + more;
const arcade = () => all('#DDF1FA') + p('M-60-60h460v72q-230-56-460 0z', '#C9DCE6', 2.2) + many(9, i => L(`M${-40 + i * 52}-60v${[66, 54, 46, 41, 40, 41, 46, 54, 66][i]}`, 1.4, '#8FA7B5'))
  + front(-52, 84, 'と う ふ', '#4F7FA6', b(-44, 96, 68, 30, '#CDE9F3', 1, 2) + [0, 1, 2].map(i => b(-38 + i * 21, 104, 15, 10, W, 1, 1.4)).join('')) + front(38, 84, '江口文具', '#5B8C5A', b(46, 84, 40, 46, '#CDE9F3', 1, 2) + [0, 1, 2, 3].map(i => L(`M${52 + i * 9} 126v-22`, 3.2, ['#D2485A', '#3F6EA8', '#F4C24D', '#3FA37A'][i])).join('') + b(92, 78, 24, 74, '#CDE9F3', 0, 2))
  + front(218, 84, 'さ か な', '#C4505A', b(226, 102, 68, 24, '#DDF0F4', 1, 2) + [0, 1].map(i => p(`M${236 + i * 30} 112q9-8 18 0q-9 8-18 0zM${254 + i * 30} 112l6-5v10z`, '#8FB3C9', 1.6)).join('')) + front(308, 84, '美 容 室', '#A96BA8', b(316, 84, 40, 46, '#FCE3EC', 1, 2))
  + b(126, 60, 88, 92, '#BFD4DE', 0, 0) + p('M126 152L160 96h20L214 152z', '#D9D3C6', 1.6) + b(120, 20, 7, 132, '#B8554A', 0, 2.2) + b(213, 20, 7, 132, '#B8554A', 0, 2.2) + b(112, 2, 116, 26, CREAM, 3, 2.6) + say(170, 20, 14.5, 'ひばり通り', RED);
N2_PLACES.xn2arcade = wide => wide ? arcade() + floor('#D9D3C6') + L('M-60 176H400M20 152L-10 208M120 152L106 208M220 152L234 208M320 152L350 208', 1.2, '#B5AEA1') : near(arcade());
// The street's meeting room: tatami upstairs, a low stage of folding tables, and clocks that don't agree.
const meet = () => all('#F3E6CC') + flat(-60, 112, 460, 42, '#CDA873') + L('M-60 112H400', 2) + b(26, 20, 132, 72, W, 2, 2.8) + say(92, 36, 11, '会長選挙', RED) + [['大森', '柴田'], ['花井', 'ルミ']].map((r, j) => r.map((n, i) => say(58 + i * 66, 58 + j * 22, 12, n, INK)).join('')).join('') + b(182, 14, 84, 76, '#CDE9F3', 0, 2.8) + L('M224 14v76', 2.4)
  + [[294, 30, -30], [322, 62, 55], [288, 84, 10]].map(([x, y, a]) => o(x, y, 13, 13, CREAM, 2.2) + `<g transform="rotate(${a} ${x} ${y})">${L(`M${x} ${y}v-9M${x} ${y}h6`, 1.8)}</g>`).join('');
N2_PLACES.xn2meeting = wide => wide ? meet() + floor('#C9A06E') + L('M-60 166H400M-60 182H400M60 152v14M210 152v14M130 166v16M280 166v16', 1.4, '#A98250') : near(meet());
// A homemade ballot box, shut and with its lid off. The slip says "Eguchi".
add('xn2ballotbox', b(-34, -44, 68, 56, '#DDB983', 1, 2.6) + b(-37, -50, 74, 11, '#CFA66C', 1, 2.4) + b(-14, -47, 28, 4.5, INK, 1, 0) + b(-25, -28, 50, 20, W, 1, 1.8) + say(0, -13, 12, '投票箱', INK), [38, 33, 0, -19]);
const slip = n => b(-46, -30, 92, 60, W, 1, 2.6) + say(0, -15, 9, '会長にしたい人', '#6B6478') + L('M-34-9h68', 1.2, '#B5AEA1') + say(0, 17, 24, n, INK);
add('xn2vote', slip('江 口'), [48, 32]); add('xn2votes', [[-26, 6, -14, '花井'], [22, 2, 9, '大森'], [-4, -10, -3, 'ルミ']].map(([x, y, a, n]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(.5)">${slip(n)}</g>`).join(''), [54, 32]);
// The count, in the five-stroke marks people use. Four, four, three, three, and one that nobody expected.
const sei = (x, y, n) => L(['M-7-8h14', 'M0-8v16', 'M0 0h7', 'M-5-1v9', 'M-8 8h16'].slice(0, n).join(''), 2.4, '#3F6EA8').replace('<path', `<path transform="translate(${x} ${y})"`);
const tally = more => b(-92, -58, 184, 116, W, 3, 3) + [['大森', 4], ['柴田', 3], ['花井', 4], ['ルミ', 3]].map(([n, v], i) => say(-48, -36 + i * 21, 13, n, INK) + sei(4, -41 + i * 21, v) + say(56, -36 + i * 21, 12, `${v}票`, INK)).join('') + more;
add('xn2tally', tally(''), [96, 62]); add('xn2tally15', tally(say(-48, 48, 13, '？', RED) + L('M-3 35h14', 2.4, RED) + say(56, 48, 12, '1票', RED)), [96, 62]);
add('xn2croquette', o(0, 8, 36, 9, W, 2.4) + [[-14, 0], [12, 1], [-1, -9]].map(([x, y]) => o(x, y, 15, 9, '#D08A3E', 2.2) + L(`M${x - 7} ${y - 2}h3M${x} ${y + 3}h3M${x + 5} ${y - 3}h3`, 1.4, '#A4632A')).join('') + `<g class="tvfig"><g class="f-steam">${L('M-8-24q-4-5 0-9t0-9M8-24q4-5 0-9t0-9', 1.8, '#B5AEA1')}</g></g>`, [40, 44], [0, 10, 60, 0]);
add('xn2tofu', p('M-22-6l12-9h32l-12 9z', W, 2.2) + b(-22, -6, 32, 18, '#FFFEF8', 0, 2.2) + p('M10-6l12-9v18l-12 9z', '#EDE9DF', 2.2), [26, 18], [0, 20, 84, 0]);
add('xn2fish', p('M-30 0q16-18 40-8l18-10v36l-18-10q-24 10-40-8z', '#7FA9C4', 2.4) + o(-18, -3, 2.400, 2.400, INK, 0) + L('M-8-8q5 8 0 16', 1.6), [34, 20], [10, 4, 70, 0]);
add('xn2hairwax', b(-15, -10, 30, 22, '#E9A3C4', 3, 2.4) + b(-17, -16, 34, 9, '#A96BA8', 2, 2.4) + say(0, 6, 8, 'つや', W), [20, 20], [0, 20, 84, 0]);
add('xn2alarm', o(0, 0, 18, 18, '#F4C24D', 2.4) + o(0, 0, 13, 13, W, 1.8) + L('M0 0v-9M0 0l6 4', 2) + o(-12, -18, 6, 5, '#F4C24D', 2) + o(12, -18, 6, 5, '#F4C24D', 2) + L('M-12 15l-5 6M12 15l5 6', 3), [22, 26], [0, 24, 84, 0]);
// Four posters in a row. Each candidate has drawn their own.
add('xn2posters', b(-120, -50, 240, 100, '#C9A06A', 2, 3) + [['花井', '変えない！', '#4F7FA6'], ['大森', '声が大きい', '#C4505A'], ['ルミ', '変える！', '#A96BA8'], ['柴田', '時間厳守', '#5B6B3A']].map(([n, s, c], i) => b(-112 + i * 57, -42, 52, 84, W, 1, 2) + flat(-111 + i * 57, -41, 50, 30, c) + say(-86 + i * 57, -21, 14, n, W) + say(-86 + i * 57, 12, 9.5, s, INK) + say(-86 + i * 57, 32, 8, '会長候補', '#6B6478')).join(''), [124, 54]);

// ---------- The Village That Moved ----------
// Hills with the pale band that a lake leaves when its water drops. `y` is where the trees stop.
const valley = (y, bare) => p(`M-60 ${y - 30}Q0 ${y - 84} 70 ${y - 40}T190 ${y - 52}T300 ${y - 66}T400 ${y - 30}V${y + 60}H-60z`, '#7FAF74', 2.4) + p(`M-60 ${y}q60-8 120 0t120 0t120 0t100 0V${y + 130}H-60z`, bare, 2) + L(`M-60 ${y + 12}q60-7 120 0t120 0t120 0t100 0M-60 ${y + 24}q60-6 120 0t120 0t120 0t100 0`, 1.3, '#B49A78');
const stones = (x, y, n, gap = 17, c = '#A9A4AE') => many(n, i => b(x + i * gap, y + (i % 2), gap - 2, 9, i % 3 ? c : '#BDB8C2', 4, 1.8));
const stairs = (x, y, n) => many(n, i => b(x + i * 9, y - i * 11, 74 - i * 5, 12, i % 2 ? '#BDB8C2' : '#A9A4AE', 2, 2));
// The bottom of the lake, on the one day it's dry: terraces, old walls, a gatepost, and the steps that lead up and out.
const lakebed = () => all('#DCEBF2') + valley(70, '#D8C2A0') + p('M-60 128q110-10 220 0t240-4V260H-60z', '#C7A980', 2.4) + stones(-20, 116, 5) + stones(96, 110, 6) + stairs(236, 142, 8) + b(214, 84, 9, 60, '#8F8A96', 2, 2.2) + L('M30 172h22M120 186h26M262 178h20M-10 196h18', 2, '#A98B62') + p('M74 142q-6-16 4-20M78 142q8-10 14-10', 'none', 3.4, '#8A6A4A');
N2_PLACES.xn2lakebed = wide => wide ? lakebed() : near(lakebed());
// The road along the top of the dam, with the lake behind its railing.
const damtop = water => all('#DCEBF2') + valley(64, '#D8C2A0') + p(`M-60 ${water}H400V150H-60z`, '#5E9DB5', 2.2) + L(`M-10 ${water + 12}h30M110 ${water + 18}h34M250 ${water + 10}h28`, 1.8, '#A8D3E2') + b(-60, 124, 460, 30, '#C9C7CE', 0, 2.4) + many(12, i => b(-48 + i * 38, 98, 6, 28, '#8F8A96', 1, 1.8)) + L('M-60 100H400M-60 112H400', 3.2, '#8F8A96') + floor('#B9B7C0') + L('M-60 186H400', 2, '#DAD8DF');
N2_PLACES.xn2dam = wide => wide ? damtop(104) : near(damtop(104));
// The lake when it's full again, from the shore.
const full = () => all('#DCEBF2') + valley(58, '#D8C2A0') + flat(-60, 66, 460, 200, '#4F8FA8') + L('M-60 66H400', 2.4) + L('M0 92h40M150 84h52M262 104h36M60 128h50M210 150h60M-20 170h44', 2, '#8FC3D6');
N2_PLACES.xn2lake = wide => wide ? full() : near(full());
// The same lake at night. It has dark colors of its own, so that a light under the water can really shine.
const dark = () => all('#1E2A4A') + [[20, 14], [64, 30], [120, 12], [176, 36], [232, 18], [300, 26]].map(([x, y]) => o(x, y, 1.300, 1.300, '#E8ECF8', 0, 'none')).join('') + p('M-60 28Q0-26 70 18T190 6T300-8T400 28V90H-60z', '#22382F', 2, '#10182C') + flat(-60, 66, 460, 200, '#16324C') + L('M-60 66H400', 2.4, '#10182C') + L('M0 92h40M150 84h52M262 104h36M60 128h50M210 150h60M-20 170h44', 2, '#2C5570');
N2_PLACES.xn2lakenight = wide => wide ? dark() : near(dark());
// A house with no walls: its foundation stones on the ground, a doorstep, and a post with the family's name.
const house = n => p('M-96-46H96L122 0H-122z', '#D9BE93', 2) + stones(-96, -52, 11, 17.400) + stones(-122, -6, 14, 17.400) + stones(-110, -28, 1, 17) + p('M104-36h24l10 18h-24z', '#8F8A96', 2.2) + b(76, -64, 8, 30, DARKWOOD, 1, 2.2) + b(67, -92, 26, 34, '#F3E3C2', 1, 2.2) + down(80, -78.5, 11.5, n, INK);
add('xn2housea', house('久田'), [138, 96]); add('xn2houseb', house('杉森'), [138, 96]);
// The notice she has to read out, a siren on a pole, and a light that moves under the water.
add('xn2dry', b(-46, -60, 92, 120, W, 2, 2.6) + say(0, -38, 14, 'お知らせ', INK) + L('M-34-28h68', 1.4, '#B5AEA1') + ['来年からは', '水位を', '下げません'].map((t, i) => say(0, -6 + i * 20, 14, t, INK)).join('') + say(14, 52, 8.5, 'ダム管理所', '#6B6478'), [48, 62], [0, 20, 52, 0]);
// The same notice from behind, when she has it up to read: only the light shows through.
add('xn2dryback', b(-46, -60, 92, 120, '#F7F3E8', 2, 2.6) + p('M46 42l-16 18h16z', '#DDD6C6', 1.8), [48, 62], [0, 20, 52, 0]);
add('xn2siren', b(-4, -120, 8, 120, '#8F8A96', 1, 2.4) + p('M-4-118L-34-130v30zM4-118L34-130v30z', '#E8E4DC', 2.4) + b(-9, -124, 18, 14, RED, 3, 2.2) + `<g class="tvfig"><g class="f-steam">${L('M-44-128q-8 13 0 26M44-128q8 13 0 26', 2.4, RED)}</g></g>`, [54, 134]);
add('xn2glow', o(0, 0, 46, 17, '#BDEBF0', 0, 'none').replace('/>', ' opacity=".35"/>') + o(0, 0, 28, 10, '#E6FBE8', 0, 'none').replace('/>', ' opacity=".6"/>') + o(0, 0, 11, 4.500, '#FFFEEA', 0, 'none'), [48, 20]);
// A step that somebody has mended: three old stones and one clean one.
add('xn2step', [[-100, '#A9A4AE'], [-48, '#BDB8C2'], [4, '#E9E6EC'], [56, '#A9A4AE']].map(([x, c]) => b(x, -24, 50, 48, c, 5, 2.8)).join('') + L('M-88-10l12 8M-36 8l14-6M68-12l10 12', 2, '#7C7684') + L('M4-24q-3 24 0 48M54-24q3 24 0 48', 3.4, '#F7F5FA') + p('M-92-26q6-9 14 0M72-26q7-10 16 0', '#7FAF74', 1.8), [104, 34]);

// ---------- The Town That Did Its Job ----------
// A small town's main street, with a zebra crossing, a bus stop and a school behind a wall.
const town = () => all('#DDF1FA') + o(286, 24, 13, 13, '#FFDF7E', 0, 'none') + b(20, 34, 130, 92, '#F4EAD6', 1, 2.6) + b(72, 14, 26, 22, '#F4EAD6', 1, 2.4) + many(5, i => o(85 + 4.6 * Math.sin(i * 1.257), 25 - 4.6 * Math.cos(i * 1.257), 3.2, 3.2, '#E5708A', 1.2)) + o(85, 25, 2, 2, '#F4C24D', 0, 'none') + many(8, i => b(28 + (i % 4) * 30, 48 + (i > 3 ? 32 : 0), 20, 19, '#BFE0EE', 1, 1.8)).replace(/$/, '') + b(-60, 104, 280, 26, '#D9CDB8', 0, 2.2) + b(228, 62, 130, 68, '#E9D9E4', 1, 2.6) + p('M218 62h150l-14-20h-122z', '#8C6D9E', 2.4) + b(244, 84, 26, 46, '#BFE0EE', 1, 2) + b(284, 82, 44, 28, '#BFE0EE', 1, 2)
  + flat(-60, 130, 460, 18, '#D5D2D9') + L('M-60 130H400M-60 148H400', 2.2) + flat(-60, 148, 460, 110, '#8E8B98') + many(6, i => p(`M${44 + i * 24} 148h14l${(i - 2.5) * 5 - 4} 70h-20z`, '#F7F5F0', 0, 'none'));
N2_PLACES.xn2town = wide => wide ? town() : near(town());
// The square in front of the station in the evening: a lamp, a clock, and a flower bed that somebody looks after.
const square = () => all('#F3C9A8') + p('M-60 96q80-40 180-22t280-6V150H-60z', '#9A8BA6', 2) + b(-30, 52, 190, 84, '#EAD9C0', 1, 2.6) + p('M-44 54L-14 22h158l30 32z', '#6E7F96', 2.6) + b(36, 60, 60, 20, W, 2, 2.2) + say(66, 74.5, 12, '水瀬駅', INK) + b(44, 88, 44, 48, '#8C7B86', 1, 2.2) + L('M66 88v48', 2) + b(232, 44, 6, 96, '#5F5A68', 1, 2.2) + b(222, 24, 26, 24, '#FFE9A0', 3, 2.4) + p('M218 26l17-12 17 12z', '#5F5A68', 2.2)
  + floor('#CDB8A8', 136) + L('M-60 168H400', 1.3, '#B09A8C') + b(196, 134, 156, 18, '#A97E62', 3, 2.4) + many(9, i => L(`M${206 + i * 17} 134v-10`, 2, '#5E8A54') + o(206 + i * 17, 121, 5.500, 5.500, ['#E5708A', '#F4C24D', '#FFF6E2'][i % 3], 1.8) + o(206 + i * 17, 121, 1.800, 1.800, '#B9722E', 0, 'none'));
N2_PLACES.xn2square = wide => wide ? square() : near(square());
// A contract with a yellow line under its last word, "that is all".
const lines = (y, t) => say(0, y, 10.5, t, INK);
const contract = t => b(-52, -66, 104, 132, W, 2, 2.6) + say(0, -45, 15, '契 約 書', INK) + L('M-40-36h80', 1.3, '#B5AEA1') + t + flat(8, 33, 34, 18, '#FFE14D') + say(25, 47, 13.5, '以上', INK);
add('xn2contract', contract(lines(-18, '一、朝 七時半から') + lines(-3, '八時十五分まで') + lines(16, '二、横断歩道に立つ')), [54, 68], [0, 22, 46, 0]);
// The librarian's own contract.
add('xn2contractl', contract(lines(-18, '一、朝 九時から') + lines(-3, '夕方 五時まで') + lines(16, '二、本を 貸し出す')), [54, 68], [0, 22, 46, 0]);
add('xn2contractm', contract(lines(-14, '町民の 幸せの') + lines(6, 'ために 働くこと')), [54, 68], [0, 22, 46, 0]);
// The side of the bus, in front of the driver: a window to look out of, and a wall below it.
add('xn2buswall', `<path d="M-96-150H120V60H-96zM-70-118v104h150v-104z" fill="#F7F1E4" fill-rule="evenodd" stroke="${INK}" stroke-width="3"/>` + flat(-95, 12, 214, 20, '#4FA38C') + L('M-96 12H120M-96 32H120', 2), [110, 150]);
add('xn2flag', L('M0 20V-62', 4, WOOD) + p('M0-60h54q-7 17 0 34H0z', '#F9D24A', 2.6) + say(26, -38, 14, '横断中', INK), [56, 66], [0, 8, 92, 0]);
add('xn2broom', `<g transform="rotate(14)">${L('M0 10V-58', 5, WOOD) + p('M-9 6h18l8 34h-34z', '#D9B765', 2.4) + L('M-7 14l-4 24M0 14v25M7 14l4 24', 1.6, '#A98232') + b(-10, 2, 20, 7, RED, 1, 2)}</g>`, [26, 62], [6, -30, 100, 0]);
// The town's only bus, from the side, with its door open and with its door shut.
const bus = open => b(-104, -96, 208, 84, '#F7F1E4', 12, 3) + flat(-102, -46, 204, 13, '#4FA38C') + many(4, i => b(-94 + i * 38, -86, 32, 30, '#CDE9F3', 3, 2.2)) + b(62, -88, 34, 72, open ? '#4B4657' : '#CDE9F3', 2, 2.6) + (open ? '' : L('M79-88v72', 2.4)) + say(-14, -18, 9.5, '水瀬町営バス', INK) + [-62, 34].map(x => o(x, -10, 15, 15, '#3A3544', 2.6) + o(x, -10, 6, 6, '#C9C7CE', 1.8)).join('') + b(99, -40, 7, 10, '#FFE9A0', 2, 1.8);
add('xn2busopen', bus(1), [110, 98]); add('xn2busshut', bus(0), [110, 98]);
add('xn2stoppole', b(-3, -96, 6, 96, '#8F8A96', 1, 2.2) + o(0, -104, 17, 17, '#4FA38C', 2.6) + say(0, -99, 11, 'バス', W) + b(-13, -80, 26, 30, W, 1, 2) + say(0, -68, 7.500, '8:20', INK) + say(0, -56, 7.500, '12:20', INK) + b(-12, -5, 24, 6, '#5F5A68', 2, 2), [18, 122]);
// What the mayor wants to read out.
add('xn2speech', b(-56, -40, 112, 80, W, 2, 2.6) + say(0, -18, 12, '町民のみなさんへ', INK) + L('M-44-9h88', 1.3, '#B5AEA1') + say(0, 14, 17, '命 令', RED) + L('M-36 26h72', 1.6, '#B5AEA1'), [58, 42], [0, 34, 50, 0]);

// The fishing harbor: boats, a shop with fish, and the office of the next branch along, which closed three years ago.
const harbor = () => all('#CFEAF3') + flat(-60, 92, 460, 62, SEA) + L('M-60 92H400', 2) + many(6, i => L(`M${-30 + i * 66} ${108 + i % 3 * 12}q8-5 16 0t16 0`, 1.6, '#E4F6FA')) + [[28, 128, '#E2725F'], [96, 136, '#4FA59C']].map(([x, y, c]) => p(`M${x - 26} ${y}h56l-8 16h-40z`, '#FFFDF8', 2.4) + b(x - 10, y - 16, 22, 16, c, 1, 2.2) + L(`M${x + 6} ${y - 16}v-22`, 2.2)).join('') + b(206, 36, 120, 116, '#DAD5C8', 1, 2.8) + b(200, 28, 132, 12, '#8F979B', 1, 2.6) + b(218, 46, 96, 18, '#F4F0E4', 1, 2) + say(266, 59, 11, 'みなと支店', '#8C8794') + b(218, 74, 96, 78, '#AEB6B8', 0, 2.4) + many(8, i => L(`M218 ${82 + i * 9}h96`, 1.3, '#8C9498')) + b(246, 94, 40, 24, W, 0, 1.8) + say(266, 110, 11, '閉店', '#B3352B');
N2_PLACES.xn2harbor = wide => wide ? harbor() + floor('#C9C2B2') : near(harbor());
// The key to the cupboard at the branch, on a wooden tag.
add('xn2cupkey', p('M-18-10h44q6 0 6 6v14q0 6-6 6h-44l-8-13z', WOOD, 2.6) + o(-16, 3, 3.2, 3.2, '#FFF6E2', 1.6) + say(8, 8, 11, '書類', INK) + L('M-19 3q-14-16-26-6', 2) + o(-54, -2, 10, 10, '#D9B45A', 2.6) + o(-54, -2, 4, 4, '#F4E6C0', 1.8) + b(-58, 8, 7, 30, '#D9B45A', 1, 2.2) + L('M-51 24h7M-51 32h7', 3, '#D9B45A'), [66, 44], [30, 4, 46, 0]);
// An old photo of the branch: Iwata with more hair, and another man, laughing with all his might.
add('xn2branchphoto', b(-66, -50, 132, 100, '#FFFDF6', 1, 2.8) + b(-58, -42, 116, 74, '#CFE6EE', 0, 2) + flat(-57, 4, 114, 27, '#A9D08A') + b(-30, -34, 60, 15, CREAM, 1, 1.8) + say(0, -23, 9.5, '潮見 支店', INK) + [[-24, '#57504E', 0], [24, '#2A2433', 1]].map(([x, h, big]) => p(`M${x - 15} 32q-1-26 15-26t15 26z`, big ? '#4C5B70' : '#7BA07A', 2.2) + o(x, -3, 12, 12, '#F6CFAE', 2.2) + p(`M${x - 12}-4q0-13 12-13t12 13q-6-7-12-7t-12 7z`, h, 1.8) + L(`M${x - 6}-3q2-3 4 0M${x + 2}-3q2-3 4 0`, 1.6) + (big ? p(`M${x - 5} 2h10q-1 7-5 7t-5-7z`, '#C8485A', 1.6) : L(`M${x - 4} 3q4 3 8 0`, 1.6))).join('') + say(0, 44, 8.5, '支店長、二人', '#6B6470'), [70, 54]);

// ---------- The Complaints Desk ----------
// A basement office: pipes along the ceiling, the three rules on the wall, and a strip of window where only feet go by.
const shoes = (x, c) => p(`M${x} 27v-14h7v14zM${x + 11} 27v-14h7v14z`, '#6B6478', 1.6) + p(`M${x - 1} 27h13v5h-13zM${x + 10} 27h13v5h-13z`, c, 1.6);
const cellar = (d = 0) => all('#E6E3DA') + b(-60, -4, 460, 9, '#B9B5BE', 0, 2.2) + b(-60, 7, 460, 6, '#C98B6A', 0, 2) + b(190, 14, 138, 22, '#CDE9F3', 1, 2.8) + shoes(206, '#8A4B3C') + shoes(282, '#3F6EA8') + L('M236 14v22M282 14v22', 2) + b(18 + d, 36, 104, 84, '#FFFDF4', 2, 2.6) + say(70 + d, 50, 10.5, '相談室の きまり', RED) + ['一、最後まで 聞く', '二、「でも」は 禁止', '三、怒っている人は', '困っている人'].map((t, i) => say(70 + d, 67 + i * 15, 9.5, t, INK)).join('') + b(276, 54, 60, 98, '#A9A4AE', 1, 2.6) + L('M276 86h60M276 118h60M300 70h12M300 102h12M300 134h12', 2);
N2_PLACES.xn2cellar = wide => wide ? cellar() + floor('#BDB7AC') : near(cellar(46));
// A desk telephone with a cord, on its own and ringing, and its handset. The fourth one is red.
const tel = (c, ring) => p('M-26 0q-2-18 8-24h36q10 6 8 24z', c, 2.6) + b(-14, -19, 28, 14, '#FFFDF4', 1, 1.6) + many(6, i => o(-8 + (i % 3) * 8, -15 + (i > 2 ? 6 : 0), 1.700, 1.700, INK, 0)) + p(`M-30-26q0-10 9-10h42q9 0 9 10q0 5-6 5h-7q-4 0-5-5h-24q-1 5-5 5h-7q-6 0-6-5z`, c, 2.6) + (ring ? `<g class="tvfig"><g class="f-steam">${L('M-38-44l-7-8M0-48v-11M38-44l7-8', 2.6, RED)}</g></g>` : '');
add('xn2tel', tel('#7C8894'), [32, 38]); add('xn2telring', tel('#7C8894', 1), [48, 62]); add('xn2tel4', tel('#D2485A'), [32, 38]); add('xn2tel4ring', tel('#D2485A', 1), [48, 62]);
const handset = c => p('M-6-24q-10 0-10 8q0 8 9 8q3 0 4 4v8q-1 4-4 4q-9 0-9 8q0 8 10 8q12 0 12-14v-20q0-14-12-14z', c, 2.4);
add('xn2handset', handset('#7C8894'), [18, 26], [-2, 0, 52, 0]); add('xn2handset4', handset('#D2485A'), [18, 26], [-2, 0, 52, 0]);
// A cardboard box from the back of the cellar, with two names on it and a year.
add('xn2testbox', b(-52, -44, 104, 88, '#C99A66', 1, 2.8) + b(-56, -54, 112, 16, '#DDB07C', 1, 2.6) + b(-9, -54, 18, 98, '#EAD9B0', 0, 1.4) + b(-44, -22, 88, 52, CREAM, 1, 2.2) + say(0, -6, 12, '一九八四年', INK) + say(0, 9, 11, '試作品', RED) + say(0, 23, 11, '向井・早見', INK), [58, 58]);
add('xn2duck', p('M-20 2q-2-14 12-14h6q-6-4-4-12q3-9 12-9q10 0 11 9q0 7-5 11q8 4 6 14q-3 11-18 11q-18 0-20-10z', '#F9D24A', 2.4) + p('M16-26l11 3-10 5z', '#E5834A', 2) + o(9, -25, 1.800, 1.800, INK, 0) + L('M-10 0q5 6 12 1', 1.8), [28, 34], [0, 0, 44, 0]);
// A rice cooker that won't talk, and the kettle that sings.
add('xn2cooker', p('M-32 0q-4-30 4-40h56q8 10 4 40z', '#FFFDF4', 2.6) + p('M-30-40q2-14 30-14t30 14z', '#E5A3A8', 2.6) + b(-14, -32, 28, 18, '#CDE9F3', 2, 2) + o(-5, -23, 1.800, 1.800, INK, 0) + o(5, -23, 1.800, 1.800, INK, 0) + L('M-4-18h8', 1.8), [36, 56]);
const note = (x, y, c) => o(x, y, 5, 3.800, c, 0, 'none') + L(`M${x + 4.500} ${y}v-17q7 2 8 8`, 2.4, c);
add('xn2kettle', p('M-24 0q-8-30 10-38h28q18 8 10 38z', '#5B9AA0', 2.6) + p('M24-22q16-2 18-14l6 2q-2 20-22 22z', '#5B9AA0', 2.4) + L('M-16-38q-2-18 16-18t16 18', 4, INK) + b(-7, -45, 14, 7, CREAM, 2, 2) + o(0, -18, 7, 7, CREAM, 2), [52, 60]);
add('xn2tune', note(-34, 8, '#3F6EA8') + note(-12, -6, '#D2485A') + note(12, 2, '#3FA37A') + note(34, -12, '#D08A1E'), [50, 32]);
// A phone call, with both ends on the screen at once: the basement on the left and somebody's kitchen on the right.
N2_PLACES.xn2callsplit = () => all('#E6E3DA') + b(-60, -4, 260, 9, '#B9B5BE', 0, 2.2) + b(-60, 7, 260, 6, '#C98B6A', 0, 2) + b(6, 30, 92, 62, '#FFFDF4', 2, 2.4) + say(52, 48, 11, '最後まで 聞く', RED) + L('M18 62h68M18 76h52', 2, '#B5AEA1')
  + p('M186-60H400V260H154z', '#F4F8EE', 0, 'none') + many(7, i => L(`M${176 - 0} ${96 + i * 18}H400`, 1, '#CFE0CE')) + b(222, 8, 130, 56, W, 2, 2.4) + L('M264 8v56M308 8v56', 2) + b(176, 150, 200, 60, '#E8DCC4', 0, 2.4) + p('M186-60L154 260', 'none', 7, W) + L('M183-60L151 260M189-60L157 260', 2.4);

// ---------- The Landlord's Handbook ----------
// Tsubame-so: two floors of old wooden flats with stairs outside. Upstairs the doors say 201, 202, 203, 204 and 206.
const flatdoor = (x, y, n, c = '#8FA9A0', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${b(-13, -44, 26, 44, c, 1, 2.2)}${o(8, -20, 1.700, 1.700, CREAM, 1.2)}${b(-8, -38, 16, 8, W, .5, 1.2)}${say(0, -31.600, 7, n, INK)}</g>`;
const flats = () => all('#D9ECF5') + p('M-60 118q60-22 130-10t170-6t160 6V200H-60z', '#9CC58F', 2) + b(40, 62, 262, 110, '#EBDDBB', 0, 2.8) + L('M40 80h262M40 98h262M40 136h262M40 154h262', 1, '#D4C193') + p('M28 64l18-26h250l18 26z', '#6F86A8', 2.8) + L('M52 55h238M58 46h226', 1.4, '#566B8C')
  + ['201', '202', '203', '204', '206'].map((n, i) => flatdoor(118 + i * 41, 114, n)).join('') + ['101', '102', '103', '104', '105'].map((n, i) => flatdoor(118 + i * 41, 172, n, '#C98B6A')).join('')
  + b(92, 113, 212, 7, '#B7A27A', 0, 2.2) + many(16, i => L(`M${98 + i * 13.500} 113v-17`, 1.6, '#5E6670')) + L('M92 96h212', 2.6, '#5E6670') + p('M44 172l46-60h12l-46 60z', '#9AA0A8', 2.2) + many(6, i => L(`M${50 + i * 7.500} ${165 - i * 9.800}h12`, 1.6)) + b(54, 68, 42, 18, W, 1.5, 2.2) + say(75, 81, 11, 'つばめ荘', INK);
N2_PLACES.xn2flats = wide => wide ? flats() + `<g transform="translate(0 20)">${floor('#C9C2B2')}</g>` : near(flats());
// The landing upstairs, with two doors in view.
const landing = (a, c) => () => all('#EBDDBB') + many(9, i => L(`M-60 ${14 + i * 18}h460`, 1.2, '#D4C193')) + b(-60, -6, 460, 12, '#6F86A8', 0, 2.4) + flatdoor(76, 152, a, '#8FA9A0', 2.5) + flatdoor(262, 152, c, '#8FA9A0', 2.5) + o(169, 30, 9, 6, '#FFE9A8', 2.2) + L('M169 6v18', 2.4) + b(130, 92, 20, 40, '#B9C0C6', 2, 2) + o(140, 104, 6, 6, W, 1.6);
for (const [k, a, c] of [['xn2landing', '203', '204'], ['xn2landend', '204', '206']]) N2_PLACES[k] = wide => wide ? landing(a, c)() + floor('#B9B2A4') : near(landing(a, c)());
// A tatami room where the rain comes in: stains on the ceiling, and a wet window.
const leakroom = () => all('#F0E6CF') + b(-60, -6, 460, 22, '#D9C7A0', 0, 2.4) + [[70, 13, 30], [206, 12, 40], [286, 14, 20]].map(([x, y, r]) => p(`M${x - r} 4q${r * .3} ${y} ${r * .8} ${y * .7}q${r * .5} 5 ${r} -2q${r * .2} -6 ${r * .2} -${y * .7}z`, '#B99D6B', 1.4)).join('') + b(112, 40, 92, 70, '#9DB7C8', 1, 3) + L('M158 40v70M112 74h92', 2.4) + many(9, i => L(`M${120 + i * 9.500} ${48 + (i % 3) * 16}l-3 11`, 1.4, '#E6F1F7')) + b(232, 52, 74, 100, '#E0CFA8', 1, 2.4) + L('M269 52v100', 2) + o(262, 104, 3, 5, '#B99D6B', 1.4) + o(276, 104, 3, 5, '#B99D6B', 1.4);
N2_PLACES.xn2leakroom = wide => wide ? leakroom() + floor('#C9A06E') : near(leakroom());
// Drops that keep falling into whatever is under them.
const drop = (x, y, s = 1) => p(`M${x} ${y}q${5 * s} ${8 * s} 0 ${11 * s}q-${5 * s}-${3 * s} 0-${11 * s}z`, '#7FC3E4', 1.6);
add('xn2drips', `<g class="tvfig"><g class="f-steam">${drop(0, -130)}${drop(1, -92, .9)}${drop(-1, -54, 1.1)}${drop(0, -20, .9)}</g></g>` + L('M-9-3l-5-6M9-3l5-6', 1.8, '#5B9CC0'), [16, 134]);
const pot = (top, more = '') => p('M-34-22h68q2 22-12 26h-44q-14-4-12-26z', '#8A5A44', 2.6) + p('M-34-16h-9q-3-7 4-7h5M34-16h9q3-7-4-7h-5', '#8A5A44', 2.4) + o(0, -22, 34, 8, top, 2.4) + more;
add('xn2potempty', pot('#5C3B2E', o(0, -20, 26, 4.500, '#4A2F25', 0, 'none')), [44, 32], [0, 0, 80, 0]);
add('xn2potfull', `<g class="tvfig"><g class="f-steam">${L('M-12-36q-5-7 0-13t0-13M4-38q-5-7 0-13t0-13M18-36q-5-7 0-13t0-13', 2.2, '#B9B2A4')}</g></g>` + pot('#F2D9A0', o(-16, -24, 7, 4, '#7FB069', 1.6) + o(-3, -25, 7, 4, W, 1.6) + o(11, -25, 7, 4, '#E5834A', 1.6) + o(20, -21, 5, 3, '#C98B6A', 1.4) + o(2, -20, 6, 3, '#7FB069', 1.4)), [44, 50], [0, 0, 80, 0]);
// The handbook: shut, its first rule, and its last one.
const notebook = more => p('M-30-38h60q3 0 3 3v72q0 3-3 3h-60z', '#3F6B5C', 2.6) + L('M-23-38v78', 2, '#2C4D42') + b(-18, -28, 46, 30, CREAM, 1, 1.8) + more;
add('xn2handbook', notebook(say(5, -16, 7.5, '大家さんの', INK) + say(5, -4, 11, '心得', INK)), [34, 40], [0, 6, 62, 0]);
const rule = (head, ...ls) => p('M-62-46q31-8 62 0q31-8 62 0v88q-31-8-62 0q-31-8-62 0z', '#FFFDF4', 2.8) + L('M0-46v88', 1.8, '#B5AEA1') + say(-31, -20, 11, head[0], RED) + say(-31, -2, 12, head[1], RED) + L('M-50 12h38', 1.4, '#B5AEA1') + ls.map((t, i) => say(31, -26 + i * 15, 10, t, INK)).join('');
add('xn2rule1', rule(['心得', 'その一'], '雨の日は', '二〇三に', '鍋を', '持って行く', 'こと'), [64, 52]); add('xn2rulelast', rule(['最後の', '心得'], '二〇五から', '家賃が', '来たら', '安心', 'すること'), [64, 52]);
add('xn2bankbook', p('M-50-36h100v84h-100z', '#FFFDF4', 2.6) + b(-50, -36, 100, 13, '#8FC7B8', 0, 2) + say(0, -26, 9, '家賃（二十五日）', INK) + [['二〇二', 1], ['二〇三', 1], ['二〇四', 1], ['二〇五', 0]].map(([t, k], i) => (k ? '' : flat(-46, -15 + i * 14, 92, 13, '#F9E48C')) + say(-26, -4.500 + i * 14, 9.5, t, INK) + say(22, -4.500 + i * 14, 9.5, '38,000', k ? INK : RED)).join(''), [52, 50]);
add('xn2protest', b(-3, -14, 6, 62, '#C98B54', 1, 2) + b(-36, -50, 72, 40, W, 2, 2.6) + say(0, -33, 12, '値上げ', RED) + say(0, -18, 12, '反対！', RED), [38, 52], [0, 0, 90, 0]);

// Room 204, which is twice as long as it ought to be: two sinks, two windows, and a beam where a wall used to stand.
const sinkside = x => b(x, 22, 62, 40, '#BFE0EF', 1, 2.6) + L(`M${x + 31} 22v40`, 2) + b(x - 8, 104, 78, 48, '#D9C39A', 1, 2.6) + b(x - 12, 98, 86, 9, '#C3CBCF', 1, 2.4) + L(`M${x + 30} 98v-16q0-8 10-8v6`, 3, '#8F979B') + L(`M${x + 31} 108v44`, 1.8) + b(x + 48, 84, 18, 14, '#D9827A', 2, 2);
N2_PLACES.xn2room204 = wide => { const art = all('#F3E8CC') + sinkside(36) + sinkside(236) + b(160, -60, 20, 72, '#A9794C', 0, 2.6) + L('M163 12v140M177 12v140', 1.4, '#D8C7A0') + b(-60, 4, 460, 9, '#A9794C', 0, 2.4); return wide ? art + floor('#C9A775') : near(art); };
// A calendar from the kitchen wall. Every twenty-fifth has a small red ring, and so it goes back for years.
add('xn2ringcal', b(-58, -56, 116, 112, W, 1, 2.8) + b(-58, -56, 116, 24, '#3F7A5A', 1, 2.6) + say(0, -39, 13, '三 月', '#FFF6E2') + many(31, i => say(-45 + i % 7 * 15, -20 + Math.floor(i / 7) * 16, 9, String(i + 1), i % 7 === 0 ? RED : INK)) + o(0, 25, 8.5, 8, 'none', 2.2).replaceAll(`stroke="${K}"`, 'stroke="#D8323C"') + say(28, 51, 8, '二〇五 来た', '#D8323C'), [62, 60]);
// The old bank book kept only for 205, with nothing ever taken out.
add('xn2bankbook205', b(-64, -50, 128, 100, '#F4F0E0', 1, 2.8) + b(-64, -50, 128, 18, '#7BA07A', 1, 2.4) + say(0, -37, 10.5, '二〇五号室', '#FFF6E2') + ['二月', '三月', '四月'].map((t, i) => say(-44, -16 + i * 18, 9.5, t, INK) + say(4, -16 + i * 18, 9.5, '三八、〇〇〇', INK) + say(48, -16 + i * 18, 8, 'ツバメ', '#3F6EA8') + L(`M-58 ${-10 + i * 18}h116`, 1.1, '#C9C2AE')).join('') + say(-22, 42, 8.5, '引き出し', INK) + say(28, 42, 8.5, 'なし', RED), [68, 54]);

// ---------- Ward Nine ----------
// A hospital at night, dark in its own right so that the lamps, the call lights and the line of light under a door can glow.
const NIGHT = '#3B4A66', glowing = (x, y, rx, ry, c = '#FFE9A8', a = .28) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${a}"/>`;
const callpanel = lit => b(28, 24, 104, 62, '#26324A', 3, 2.6) + say(80, 39, 9, 'ナースコール', '#C6D3E8') + ['905', '906', '907', '908', '909', '910'].map((n, i) => { const x = 36 + (i % 3) * 31, y = 46 + Math.floor(i / 3) * 19, on = n === lit; return b(x, y, 27, 15, on ? '#FF8A6B' : '#4C5C7A', 2, 1.6) + say(x + 13.500, y + 11, 9, n, on ? '#3A1410' : '#AEBBD3'); }).join('') + (lit ? glowing(82 + (lit === '908' ? -62 : 17), lit === '907' ? 54 : 72, 26, 20, '#FF8A6B', .22) : '');
const nurses = (lit, day) => () => all(day ? '#E4ECEF' : NIGHT) + callpanel(lit) + b(166, 18, 92, 66, day ? '#BFE3F2' : '#22304A', 1, 2.8) + (day ? many(6, i => b(167 + i * 15, 83 - [22, 34, 18, 28, 38, 20][i], 15, [22, 34, 18, 28, 38, 20][i], '#A9BCC9', 0, 1.4)) : many(14, i => flat(172 + (i * 37) % 80, 40 + (i * 23) % 40, 3, 3, i % 3 ? '#F9E9A8' : '#F2B8A0'))) + L('M212 18v66', 2.4) + b(280, 26, 54, 96, '#55658A', 1, 2.4) + L('M280 50h54M280 74h54M280 98h54', 2) + many(9, i => b(284 + (i % 3) * 16, 32 + Math.floor(i / 3) * 24, 12, 16, ['#E5A3A8', '#8FC7B8', '#F2D9A0'][i % 3], 0, 1.4));
const ward = (art, c) => wide => wide ? art() + floor(c) : near(art());
N2_PLACES.xn2nurses = ward(nurses(''), '#2F3C55'); N2_PLACES.xn2nurses7 = ward(nurses('907'), '#2F3C55'); N2_PLACES.xn2nursesday = ward(nurses('', 1), '#C9D2D4');
// The long desk of the nurses' station, with a lamp that is on.
add('xn2longdesk', glowing(-46, -36, 44, 30) + b(-100, -6, 200, 12, '#D8C7A8', 1, 2.6) + b(-94, 6, 188, 44, '#A9B8CF', 0, 2.6) + L('M-30 6v44M34 6v44', 1.8) + p('M-52-6h22l-4-5h-14zM-42-11v-22l-12-8', '#7C8894', 2.4) + p('M-70-34l16-14 12 12-22 10z', '#F2C65A', 2.4), [102, 54]);
// The corridor. There's a thin line of light under the door of 908.
const hall = lit => () => all('#42526F') + b(-60, 104, 460, 7, '#8D9BB5', 1, 2) + [['907', 20], ['908', 196]].map(([n, x]) => b(x, 30, 62, 122, '#6B7C9B', 1, 2.6) + o(x + 53, 96, 2.500, 7, CREAM, 1.6) + b(x + 68, 52, 30, 16, W, 1, 2) + say(x + 83, 64, 10.5, n, INK)).join('') + (lit ? flat(198, 148, 58, 4, '#FFE9A8') + glowing(227, 154, 44, 9, '#FFE9A8', .35) : '') + b(132, 14, 34, 13, '#3F9B6E', 2, 2) + say(149, 24, 8.5, '非常口', W) + glowing(149, 24, 34, 20, '#8BE0B0', .16);
N2_PLACES.xn2wardhall = ward(hall(0), '#34425C'); N2_PLACES.xn2wardhall8 = ward(hall(1), '#34425C');
// A room for one, with the city outside. In the morning version it's light.
const sickroom = day => () => all(day ? '#EAF1F2' : '#46587A') + b(150, 22, 120, 76, day ? '#BFE3F2' : '#1F2B44', 1, 3) + (day ? o(238, 46, 12, 12, '#FFE08A', 0, 'none') : o(178, 40, 9, 9, '#FFF3C4', 0, 'none')) + many(8, i => b(152 + i * 14.600, 98 - [26, 40, 20, 34, 24, 44, 18, 30][i], 14.600, [26, 40, 20, 34, 24, 44, 18, 30][i], day ? '#A9BCC9' : '#2C3B58', 0, 1.4) + (day ? '' : flat(156 + i * 14.600, 90 - (i % 3) * 6, 3, 3, '#F9E9A8'))) + L('M210 22v76', 2.4) + p('M132 14h20q4 50-4 96h-16zM268 14h24v96h-18q-8-46-6-96z', day ? '#F7D9B8' : '#6F7FA3', 2.4) + b(300, 60, 30, 92, day ? '#D8C7A8' : '#5D6C8C', 1, 2.4) + L('M300 90h30M300 120h30', 2);
N2_PLACES.xn2wardroom = ward(sickroom(0), '#3A4966'); N2_PLACES.xn2wardday = ward(sickroom(1), '#D5DCDC');
// The front of a hospital bed. Somebody standing behind it looks as if they're sitting up under the blanket.
add('xn2bed', b(-66, -8, 132, 30, '#F4F6F8', 4, 2.6) + p('M-62-22q0-12 14-12h96q14 0 14 12v28q-62 10-124 0z', '#9CC4D6', 2.6) + p('M-62-20q62 9 124 0v-5q0-9-14-9h-96q-14 0-14 9z', '#FFFDF8', 2.4) + b(-72, 2, 144, 7, '#B9C4D0', 2, 2.2) + L('M-62 22v10M62 22v10', 3.4) + o(-62, 34, 4, 4, '#5A6478', 1.6) + o(62, 34, 4, 4, '#5A6478', 1.6), [74, 38]);
add('xn2callbutton', L('M0 18q2 26-26 30q-20 4-22 20', 3.4, '#C6CCD6') + b(-11, -26, 22, 46, '#F4F6F8', 8, 2.6) + o(0, -12, 7, 7, '#FF8A6B', 2.2), [30, 50], [0, 2, 46, 0]);
const diary = (head, rows) => b(-52, -48, 104, 96, '#FFFDF4', 2, 2.8) + b(-52, -48, 104, 17, '#C6D3E8', 2, 2.4) + say(0, -36, 9.5, head, INK) + rows.map(([t, x, c], i) => say(-30, -14 + i * 16, 10, t, INK) + say(18, -14 + i * 16, 10.5, x, c || INK) + L(`M-44 ${-9 + i * 16}h88`, 1, '#C9C2B6')).join('');
add('xn2diary', diary('九階 夜勤日誌', [['22:00', '異常なし'], ['0:00', '異常なし'], ['2:00', '異常なし'], ['4:00', '異常なし']]), [54, 50]); add('xn2diarymarch', diary('三月三日（夜）', [['22:00', '異常なし'], ['0:00', '九〇一 急変'], ['2:00', '他 異常なし'], ['担当', '', RED]]), [54, 50]);
add('xn2thanks', b(-44, -28, 88, 56, '#FFF6E3', 2, 2.6) + p('M-44-28l44 30 44-30', 'none', 2.2) + say(0, 12, 9, '三月三日の夜の方へ', INK) + p('M0-4q-7-8-3-11q3-1 3 3q0-4 3-3q4 3-3 11z', '#E58A96', 1.8), [46, 30], [-34, 16, 50, 0]);
add('xn2torch', p('M-26-6h30v12h-30zM4-9l12-3v24l-12-3z', '#F2C65A', 2.2) + p('M16-12l60-22v68l-60-22z', '#FFF3C4', 0, 'none', 'opacity=".4"'), [30, 14], [-14, 0, 62, 0]);
add('xn2bucket', p('M-24-30h48l-7 44h-34z', '#8FB8D0', 2.6) + o(0, -30, 24, 6, '#CFE9F5', 2.4) + L('M-24-30q24-34 48 0', 2.2), [28, 46]);

// ---------- The Voice at the Crossing ----------
// A level crossing on a small line, next to a bicycle shop. The bars are up or down, and the loudspeaker is on the post.
const railpost = lit => b(56, 40, 7, 130, '#F2C65A', 1, 2.4) + many(6, i => b(56, 52 + i * 22, 7, 10, INK, 0, 0)) + `<g transform="translate(59.500 54)">${p('M-20-9l40 18M-20 9l40-18', 'none', 7, '#F2C65A')}${L('M-20-9l40 18M-20 9l40-18', 2.2)}</g>` + b(42, 72, 35, 15, '#3A3F4A', 3, 2.4) + o(50, 79.500, 5, 5, lit ? '#FF6B5A' : '#7A3A36', 1.8) + o(69, 79.500, 5, 5, lit ? '#FF6B5A' : '#7A3A36', 1.8) + p('M64 96h7l12-7v22l-12-7h-7z', '#D7DBE0', 2.4);
const rails = (shut, lit, sky = '#D3ECF6', c = {}) => all(sky) + p('M-60 92q50-20 110-8t120-8t110 2t120-6V160H-60z', c.hill || '#A9CF94', 2) + '<g transform="translate(0 -16)">' + b(214, 48, 130, 96, c.wall || '#F3E3C0', 1, 2.8) + p('M206 50l10-18h130v18z', c.roof || '#C9705A', 2.6) + b(226, 56, 108, 17, W, 1, 2.2) + say(280, 69, 11.5, '野村自転車', INK) + b(228, 80, 64, 62, c.glass || '#CBE6F0', 1, 2.4) + o(246, 126, 13, 13, 'none', 2.4) + o(274, 126, 13, 13, 'none', 2.4) + L('M246 126l10-20h14l4 20M256 106l12 20h6M252 102h9M268 102h8', 2.4, '#3F6EA8') + b(300, 82, 32, 60, '#8A5A44', 1, 2.4) + '</g>'
  + b(-60, 126, 460, 27, '#B9AE9C', 0, 2) + many(24, i => b(-54 + i * 19, 130, 9, 17, '#8A6B50', 0, 1.4)) + L('M-60 134h460M-60 144h460', 3, '#8C929C') + railpost(lit)
  + (shut ? '' : p('M60 124l26-118', 'none', 7, '#F2C65A') + L('M56.500 123l26-118M63.500 125l26-118', 1.6));
const duskrails = { hill: '#3F5F5A', wall: '#8A7F78', roof: '#6B4A48', glass: '#FFE2A0' };
for (const [k, a] of [['xn2rails', [0, 0]], ['xn2railsshut', [1, 1]], ['xn2railsrain', [0, 0, '#B9C4CC', { hill: '#86A07C' }]], ['xn2railsnight', [0, 0, '#26314A', duskrails]], ['xn2railsdark', [0, 0, '#26314A', { ...duskrails, glass: '#39415A' }]]]) N2_PLACES[k] = wide => wide ? rails(...a) + floor(k === 'xn2railsnight' || k === 'xn2railsdark' ? '#454B5C' : '#A9A7AE') : near(rails(...a));
// The bar when it's down. It's a thing of its own, so that the train can go by behind it.
add('xn2bar', p('M0 0h160', 'none', 8, '#F2C65A') + many(7, i => L(`M${14 + i * 21} 0h10`, 8)) + L('M0-4h160M0 4h160', 1.8) + L('M156 0v18', 2.4), [160, 20]);
add('xn2railcar', b(-120, -62, 240, 62, '#F7EFD8', 6, 2.8) + b(-120, -26, 240, 12, '#3F8F8A', 0, 2) + many(5, i => b(-108 + i * 46, -52, 32, 22, '#BFE3F2', 2, 2.2)) + many(4, i => o(-90 + i * 60, 2, 8, 8, '#5A5F6C', 2.4)), [122, 64]);
// The loudspeaker, close up, with the words that come out of it.
const horn = (...ls) => b(-96, -70, 9, 130, '#F2C65A', 1, 2.6) + p('M-87-12h18l34-26v60l-34-26h-18z', '#D7DBE0', 3) + o(-35, -8, 7, 30, '#AEB5BF', 2.6) + `<g class="tvfig"><g class="f-steam">${L('M-20-26q8 18 0 36M-10-34q12 26 0 52', 3, RED)}</g></g>` + ls.map((t, i) => say(44, -18 + i * 22 - (ls.length - 1) * 8, 15, t, INK)).join('');
add('xn2horn', horn('電車が', '来ます'), [98, 72]); add('xn2hornrain', horn('傘を', 'お持ち', 'ください'), [98, 72]); add('xn2hornname', horn('長沢 さん', 'お疲れさま', 'でした').replaceAll(`fill="${INK}"`, 'fill="#FFF6E2"'), [98, 72]);
// The same announcement as a picture of its sound: three pieces, and the noise behind each one is different.
add('xn2soundwave', b(-92, -56, 184, 104, '#26314A', 4, 3) + [['本日は', '#8BE0B0', 'セミ', 5], ['傘を', '#FFD27A', '雨', 11], ['お持ちください', '#FF9C8A', '人の声', 7]].map(([t, c, n, k], j) => { const x = -84 + j * 57; return many(12, i => L(`M${x + 2 + i * 4.400} ${-6 - ((i * k) % 9 + 3) * 1.500}v${((i * k) % 9 + 3) * 3}`, 2.4, c)) + say(x + 27, -36, j === 2 ? 7.5 : 11, t, W) + say(x + 27, 38, 10.5, n, c); }).join('') + L('M-28-50v92M29-50v92', 2, '#FFF'), [94, 58]);
// Inside the shop: bicycles, tools, and a shelf with a great many old cassettes.
// An umbrella, rolled up, with its strap done up.
add('xn2umbshut', p('M0 34v9q0 7-7 7t-7-6', 'none', 3.4, '#8A5A38') + p('M-6-38h12l3 64q-9 8-18 0z', '#3F6EA8', 2.6) + L('M-2-36l-1 62M3-36l2 60', 1.4, '#2C4F7C') + b(-9, -4, 18, 6, '#2C4F7C', 1, 1.6) + L('M0-38v-9', 3), [16, 52], [0, 20, 60, 0]);
// The duty list for the night of March 3: the nurses, and nobody else.
add('xn2duty', b(-62, -60, 124, 120, W, 3, 2.8) + b(-62, -60, 124, 24, '#C9DDF0', 3, 2.8) + say(0, -43, 11.5, '夜勤 三月三日', INK) + [['看護師', '坂東'], ['看護師', '緒方'], ['医師', '当直 一名']].map(([a, n], k) => say(-34, -16 + k * 26, 10.5, a, '#6B6478') + say(26, -16 + k * 26, 12.5, n, INK) + L(`M-54 ${-3 + k * 26}h108`, 1.4, '#C9C5CF')).join(''), [66, 64]);
// A cleaner's trolley: a yellow bucket on wheels with a mop in it, and one wheel that squeaks.
add('xn2mopcart', L('M14-6L30-92', 5, '#B98A56') + b(-30, -22, 60, 34, '#F2C14E', 4, 2.8) + b(-34, -28, 68, 9, '#D9A53A', 3, 2.6) + L('M-20-28q6-22 22-22', 2.4, '#8A8494') + p('M0-32q12-12 26 0l-4 8h-20z', '#F4F1EA', 2.2) + o(-20, 18, 6, 6, '#5F5A68', 2.4) + o(20, 18, 6, 6, '#5F5A68', 2.4) + o(-20, 18, 1.6, 1.6, W, 0) + o(20, 18, 1.6, 1.6, W, 0), [38, 96]);
// A curry pot for a whole street, on its burner, with a ladle standing in it.
add('xn2festpot', b(-44, 30, 88, 12, '#6B6478', 2, 2.6) + L('M-34 42v14M34 42v14', 4, '#6B6478') + p('M-50-22h100l-6 52h-88z', '#B9BEC8', 3) + o(0, -22, 50, 11, '#D9DDE4', 2.8) + o(0, -21, 43, 7.5, '#B4702A', 2) + o(-16, -22, 6, 3.4, '#E8A04A', 1.4) + o(14, -19, 6, 3.4, '#E2C27A', 1.4) + o(2, -24, 4, 2.4, '#D2633A', 1.2) + L('M22-22L36-66', 4, '#8A8494') + p('M-62-12h12v10h-12zM50-12h12v10H50z', '#9AA1AE', 2.4), [66, 72]);
// A page from the accounts book that Eguchi's mother kept: one line for each thing, in small, straight writing.
add('xn2mumbook', b(-76, -58, 152, 116, '#FFFDF4', 3, 3) + L('M0-58V58', 2, '#C9C5CF') + b(-76, -58, 10, 116, '#3F7A5A', 0, 2.4) + say(-30, -38, 10.5, '夏祭り カレー', '#35507A') + L('M-58-30h52', 1.2, '#C9C5CF') + say(-30, -12, 11.5, '塩、三回。', '#35507A') + say(-30, 8, 10, 'じゃがいも', '#35507A') + say(-30, 22, 10, '三十キロ。', '#35507A') + say(37, -14, 11.5, 'だれも、', '#35507A') + say(37, 4, 11.5, '悪くない。', '#35507A') + say(50, 46, 9.5, '江口', '#35507A'), [80, 62]);
// Two people's ways of writing the same name: a big, grand one on a voting slip, and a small, straight one in the accounts book.
add('xn2twohands', b(-82, -44, 76, 88, W, 2, 2.8) + say(-44, -28, 7.5, '会長にしたい人', '#6B6478') + `<g transform="translate(-44 12) skewX(-9)">${say(0, 8, 29, '江口', '#35507A')}</g>` + b(6, -44, 76, 88, '#FFFDF4', 2, 2.8) + b(6, -44, 7, 88, '#3F7A5A', 0, 2) + say(47, 10, 15, '江口', '#35507A') + L('M26 16h42', 1.2, '#C9C5CF'), [86, 48]);
const tapes = (x, y) => many(9, i => b(x + i * 9, y, 7.500, 15, ['#D2485A', '#3F6EA8', '#F2C65A', '#3F8F8A', '#F3E3C0'][(i * 3 + y) % 5], .5, 1.4));
const bikeshop = () => all('#EFE2C8') + b(20, 18, 92, 76, '#C98B54', 1, 2.8) + b(25, 23, 82, 20, '#8A5A38', 0, 1.8) + b(25, 47, 82, 20, '#8A5A38', 0, 1.8) + b(25, 71, 82, 19, '#8A5A38', 0, 1.8) + tapes(26, 27) + tapes(26, 51) + tapes(26, 74) + [[210, 44], [290, 44]].map(([x, y]) => L(`M${x} -6v${y - 20}`, 2) + o(x, y, 22, 22, 'none', 3) + o(x, y, 3, 3, INK, 0) + many(6, i => L(`M${x + 21 * Math.cos(i * Math.PI / 6)} ${y + 21 * Math.sin(i * Math.PI / 6)}L${x - 21 * Math.cos(i * Math.PI / 6)} ${y - 21 * Math.sin(i * Math.PI / 6)}`, 1))).join('') + b(226, 92, 92, 58, '#A98250', 1, 2.6) + b(232, 98, 36, 20, '#C98B54', 1, 2) + b(274, 98, 36, 20, '#C98B54', 1, 2) + b(140, 76, 50, 76, '#CBE6F0', 1, 2.6);
N2_PLACES.xn2bikeshop = wide => wide ? bikeshop() + floor('#B9A98E') : near(bikeshop());
add('xn2tape', b(-34, -22, 68, 44, '#3A3F4A', 3, 2.6) + b(-28, -17, 56, 15, '#FFFDF4', 1, 1.8) + say(0, -6, 9, '沢木　声', INK) + b(-20, 3, 40, 12, '#CBE6F0', 6, 1.8) + o(-11, 9, 4, 4, W, 1.8) + o(11, 9, 4, 4, W, 1.8), [36, 24], [0, 4, 56, 0]);

// ---------- Overtime for Ghosts ----------
// An office after hours. One screen is on, and the moon is in the window.
const lateoffice = () => all('#37415C') + b(20, 20, 116, 72, '#1C2540', 1, 3) + o(104, 42, 12, 12, '#FFF3C4', 0, 'none') + glowing(104, 42, 24, 22, '#FFF3C4', .14) + many(7, i => b(22 + i * 16, 92 - [22, 34, 16, 28, 40, 20, 30][i], 16, [22, 34, 16, 28, 40, 20, 30][i], '#2B3656', 0, 1.3) + flat(27 + i * 16, 84 - (i % 2) * 7, 3, 3, '#F9E9A8')) + L('M78 20v72', 2.4) + b(176, 26, 64, 46, '#4A5678', 1, 2.4) + L('M184 38h48M184 48h40M184 58h44', 2, '#7D8AAE') + b(272, 30, 54, 122, '#55628A', 1, 2.6) + L('M272 70h54M272 110h54M294 50h10M294 90h10M294 130h10', 2.2);
N2_PLACES.xn2lateoffice = ward(lateoffice, '#2C3550');
// The same office in 1988: a calendar, big machines, and paper everywhere.
const office88 = night => () => all(night ? '#DCC9AA' : '#F2DFC0') + b(20, 20, 116, 72, night ? '#1C2540' : '#BFE0EC', 1, 3) + many(7, i => b(22 + i * 16, 92 - [22, 34, 16, 28, 40, 20, 30][i], 16, [22, 34, 16, 28, 40, 20, 30][i], night ? '#2B3656' : '#B9AC9A', 0, 1.3) + (night ? flat(27 + i * 16, 84 - (i % 2) * 7, 3, 3, '#F9E9A8') : '')) + L('M78 20v72', 2.4) + b(178, 18, 60, 70, W, 1, 2.6) + b(178, 18, 60, 16, RED, 1, 2) + say(208, 30, 10, '1988年', W) + say(208, 66, 28, '31', INK) + say(208, 82, 9, '十月', INK) + b(272, 30, 54, 122, '#B9A98E', 1, 2.6) + L('M272 70h54M272 110h54', 2.2) + many(3, i => p(`M${278 + i * 4} ${30 - i * 7}h42v-7h-42z`, '#FFFDF4', 1.6));
N2_PLACES.xn2office88 = ward(office88(0), '#C9A06E'); N2_PLACES.xn2office88night = ward(office88(1), '#B58F60');
// The word processor of those days, and the screen of today, on their own stands.
add('xn2wapuro', p('M-34 0h68l6-16h-80z', '#E8DFC9', 2.6) + many(8, i => b(-29 + i * 7.400, -12, 5, 4, W, .5, 1)) + b(-32, -52, 64, 36, '#E8DFC9', 3, 2.6) + b(-26, -47, 40, 25, '#23382E', 2, 2) + L('M-22-40h26M-22-34h20M-22-28h10', 2, '#8BE0B0') + b(18, -44, 9, 4, '#5A5F6C', 0, 1) + b(18, -36, 9, 4, '#5A5F6C', 0, 1), [42, 54]);
add('xn2screen', glowing(0, -32, 48, 34, '#BFE3FF') + b(-6, -12, 12, 10, '#8C96A8', 0, 2) + b(-18, -4, 36, 5, '#8C96A8', 1, 2) + b(-32, -54, 64, 42, '#2B3140', 3, 2.6) + b(-28, -50, 56, 34, '#DDF0FF', 1, 1.6) + L('M-22-42h34M-22-35h44M-22-28h26', 2, '#7FA3C4'), [50, 60]);
// A ghost's two little lights, and the mist where the feet would be.
const wisp = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${glowing(0, 0, 17, 17, '#BFE9FF', .3)}${p('M0-13q11 10 8 17q-3 7-9 7q-8-1-8-8q0-5 5-8q3-3 4-8z', '#CFF0FF', 1.8, '#6FA9C9')}</g>`;
add('xn2wisps', `<g class="tvfig"><g class="f-steam">${wisp(-46, -4, 1)}${wisp(48, -18, .8)}</g></g>`, [64, 36]);
add('xn2mist', p('M-52 14q-8-16 10-18q4-14 20-10q12-12 26 0q18-6 22 9q18 2 12 19z', '#DCEBF7', 0, 'none', 'opacity=".92"') + L('M-34 4q10-8 20 0M4 6q10-8 20 0', 1.8, '#A9C6DC'), [56, 26]);
// The report that should have gone in on October 31, 1988. Four people have to put their seal on it.
add('xn2report88', b(-52, -62, 104, 124, '#FFF8E2', 1, 2.8) + say(0, -46, 7, '昭和六十三年 十月三十一日', '#8A7F68') + say(0, -26, 13, '残業を 減らす', INK) + say(0, -10, 13, '方法について', INK) + L('M-40 2h80M-40 10h80M-40 18h56', 1.4, '#C4B798') + [['部長', '大川'], ['課長', '森'], ['係長', '原'], ['木下', 0]].map(([t, k], i) => b(-46 + i * 23, 28, 23, 28, W, 0, 1.8) + say(-34.500 + i * 23, 37, 7.5, t, INK) + (k ? o(-34.500 + i * 23, 47, 6, 6, 'none', 0, 'none') + `<circle cx="${-34.500 + i * 23}" cy="47" r="6" fill="none" stroke="#D8323C" stroke-width="1.800"/>` + say(-34.500 + i * 23, k.length > 1 ? 49.300 : 50, k.length > 1 ? 5.200 : 7, k, '#D8323C') : flat(-45 + i * 23, 39, 21, 16, '#FBE88F'))).join(''), [54, 64], [0, 30, 62, 0]);
// The dark above the crossing, for looking at the loudspeaker.
N2_PLACES.xn2nightsky = () => all('#26314A') + many(16, i => flat(-40 + (i * 53) % 420, 12 + (i * 37) % 110, 2.4, 2.4, '#F9E9A8')) + p('M-60 176q80-26 180-10t280-8v60h-460z', '#3F5F5A', 2);
// The elevator hall, with the doors shut or open.
const lifthall = open => () => all('#4A5578') + b(96, 22, 148, 130, '#6C7AA3', 1, 3) + (open ? b(104, 30, 132, 122, '#FFF1C9', 0, 2.4) + L('M120 30v122M220 30v122M104 118h132', 1.8, '#C9AE74') : b(104, 30, 66, 122, '#A9B3CE', 0, 2.4) + b(170, 30, 66, 122, '#A9B3CE', 0, 2.4)) + b(146, 4, 48, 14, '#1E2436', 2, 2) + say(170, 15, 11, '7', '#FFB45A') + b(258, 76, 14, 26, '#D7DBE0', 2, 2) + o(265, 84, 3.500, 3.500, '#FFE08A', 1.6) + o(265, 94, 3.500, 3.500, W, 1.6);
N2_PLACES.xn2lifthall = ward(lifthall(0), '#3A4460'); N2_PLACES.xn2lifthallopen = ward(lifthall(1), '#3A4460');
add('xn2tomatoes', p('M-34-14h68l-7 40h-54z', '#C98B54', 2.8) + L('M-32-2h64M-29 12h58M-12-14l3 40M12-14l-3 40', 1.8, '#8A5A38') + [[-20, -20], [2, -25], [22, -19]].map(([x, y]) => o(x, y, 13, 12, '#E2503F', 2.6) + p(`M${x - 6} ${y - 10}l6 4l6-4M${x} ${y - 7}v-7`, 'none', 2.6, '#3F8F4A')).join(''), [40, 32], [0, 10, 62, 0]);

// ---------- The Recipe Nobody Wrote Down ----------
// A small, old shop for Japanese sweets: the glass case, and a curtain with the shop's name.
const sweetshop = () => all('#F3E4C6') + b(-60, 20, 460, 9, '#8A5A38', 0, 2.2) + b(30, 29, 118, 34, '#4A5F8A', 0, 2.4) + L('M69 29v34M108 29v34', 2) + say(49, 51, 17, '梅', W) + say(88, 51, 17, '林', W) + say(128, 51, 17, '堂', W) + b(36, 63, 106, 90, '#E9F2F2', 0, 2.6) + L('M89 63v90', 2.4) + b(190, 36, 128, 8, '#8A5A38', 0, 2) + [[204, '#C9705A'], [226, '#7FA06A'], [248, '#D9B45A'], [270, '#8A76A8'], [292, '#C9705A']].map(([x, c]) => b(x, 16, 16, 20, c, 2, 2) + b(x + 3, 22, 10, 8, '#FFF8E2', 0, 1)).join('') + b(190, 60, 62, 40, '#FFF8E2', 1, 2.4) + say(221, 77, 11, '創業', '#8A5A38') + say(221, 93, 11, '九十年', '#8A5A38');
N2_PLACES.xn2sweetshop = ward(sweetshop, '#B98A5E');
add('xn2sweetcase', b(-100, -46, 200, 30, '#E4F1F4', 2, 2.8) + b(-100, -16, 200, 36, '#A9713F', 1, 2.8) + b(-104, -52, 208, 8, '#C98B54', 2, 2.6) + L('M-96-30h192', 1.4) + [['#F4B6C2', -78], ['#F4B6C2', -56], ['#A9CF94', -28], ['#A9CF94', -6], ['#F2D27A', 22], ['#F2D27A', 44], ['#D9C2E6', 74]].map(([c, x]) => o(x, -24, 9, 6.500, c, 2)).join(''), [106, 54]);
// The workshop at the back: a long wooden bench, a steamer, and copper pans on the wall.
const sweetroom = () => all('#EFE3CF') + b(40, 26, 92, 6, '#8A5A38', 0, 2) + [[58, 13], [86, 16], [114, 12]].map(([x, r]) => L(`M${x} 32v10`, 2) + p(`M${x - r} 42h${r * 2}q0 ${r * 1.3}-${r} ${r * 1.3}t-${r}-${r * 1.3}z`, '#D08A4E', 2.4)).join('') + b(196, 22, 88, 58, '#CBE6F0', 1, 2.6) + L('M240 22v58M196 51h88', 2) + b(24, 84, 74, 68, '#8C929C', 1, 2.6) + b(32, 62, 58, 22, '#E6C48A', 2, 2.4) + b(32, 46, 58, 16, '#E6C48A', 2, 2.4) + L('M32 54h58M32 73h58', 1.4, '#A97F45') + `<g class="tvfig"><g class="f-steam">${L('M48 40q-6-8 0-16t0-14M72 40q-6-8 0-16t0-14', 2.4, '#C9B79A')}</g></g>`;
N2_PLACES.xn2sweetroom = ward(sweetroom, '#B9A98E');
// Nagori: the sweet nobody can make. Pink in one memory, white in another, and green in a third.
const nagori = (c, c2) => p('M-34 14q-10-34 18-40q16-14 34 0q28 6 18 40q-35 12-70 0z', c, 2.8) + p('M-20-4q20-16 42 2', 'none', 2.2, c2) + p('M-8-12q9-9 20 0', 'none', 2.2, c2) + flat(0, 2, 3, 3, c2);
const dish = a => p('M-58 20h116q-8 20-32 20h-52q-24 0-32-20z', '#5F7F8A', 2.8) + a;
for (const [k, c, d] of [['', '#F4B6C2', '#D2687E'], ['white', '#FFFDF6', '#C9BBA0'], ['green', '#B5D49A', '#6F9455']]) add('xn2nagori' + k, dish(nagori(c, d)), [60, 44], [0, 6, 34, 0]);
// Three people's memories of one sweet, side by side.
add('xn2threenagori', [[-62, '#F4B6C2', '#D2687E', '甘い'], [0, '#FFFDF6', '#C9BBA0', '塩からい'], [62, '#B5D49A', '#6F9455', '苦い']].map(([x, c, d, t]) => `<g transform="translate(${x} 0) scale(.62)">${dish(nagori(c, d))}</g>` + say(x, 44, 12, t, INK)).join(''), [102, 48]);
// The book of recipes, open at the page where this one ought to be.
add('xn2nagoripage', p('M-84-54q42-12 84 4q42-16 84-4v108q-42-12-84 4q-42-16-84-4z', '#FFF8E2', 2.8) + L('M0-50v108', 2) + [['桜もち', -46, -28], ['水ようかん', -46, -8], ['栗まんじゅう', -46, 12], ['月見だんご', -46, 32]].map(([t, x, y]) => say(x, y, 10.5, t, '#4A4038')).join('') + say(43, -26, 16, '名残', INK) + L('M14-16h58', 1.6, '#C4B798') + say(43, 8, 11, '人に', '#8A5A38') + say(43, 24, 11, 'よる', '#8A5A38'), [88, 60]);
// Order slips from a tin: a date, a name, and a mark beside each one.
add('xn2slips', [[-58, -4, -7, '林さん', '塩'], [2, -10, 3, '森さん', '茶'], [60, -2, 8, '母', '？']].map(([x, y, r, n, m]) => `<g transform="translate(${x} ${y}) rotate(${r})">${b(-24, -36, 48, 74, '#FFFDF4', 1, 2.4)}${say(0, -18, 9, '名残　一つ', '#8A7F68')}${say(0, 4, 14, n, INK)}${o(0, 23, 10, 10, 'none', 2, '#C0392B')}${say(0, 27, 11, m, '#C0392B')}</g>`).join(''), [90, 48]);
// A vegetable field at the end of a hot day, forty years ago.
const hotfield = () => all('#FFD9A0') + o(262, 50, 26, 26, '#FF9C5A', 0, 'none') + glowing(262, 50, 46, 44, '#FFB070', .35) + p('M-60 110q70-34 150-14t160-10t150 4v80h-460z', '#8FA86A', 2) + b(-60, 122, 460, 90, '#B98A5A', 0, 2.2) + many(4, r => many(13, i => p(`M${-50 + i * 32 + r * 9} ${136 + r * 18}q-9-10-11-3q5 5 11 3q9-10 11-3q-5 5-11 3v5`, '#5F8F4A', 1.6)));
N2_PLACES.xn2hotfield = hotfield;

// ---------- The Weather Forecaster's Lie ----------
const sunny = (x, y, r) => many(8, i => L(`M${x + Math.cos(i * .785) * (r + 4)} ${y + Math.sin(i * .785) * (r + 4)}L${x + Math.cos(i * .785) * (r + 10)} ${y + Math.sin(i * .785) * (r + 10)}`, 2.6, '#E58A2A')) + o(x, y, r, r, '#FFC24A', 2.4);
const rainy = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M-18 6q-10-12 4-17q4-12 16-7q12-5 16 7q12 6 3 17z', '#AEBBC9', 2.4)}${L('M-10 11l-4 10M2 11l-4 10M14 11l-4 10', 2.8, '#3F6EA8')}</g>`;
// The map of the prefecture, with a river running down to the sea.
const map = (x, y, art) => `<g transform="translate(${x} ${y})">${b(-66, -46, 132, 92, '#BFE0F2', 2, 2.8) + p('M-52-34q24-10 52-2q28-8 46 6q10 20-4 36q4 20-20 24q-22 8-38-2q-28 2-32-20q-12-22-4-42z', '#B9D69A', 2.2) + L('M-16-36q12 20 4 38t10 32', 3, '#6FA9C9') + art}</g>`;
const studio = art => () => all('#2F3A55') + b(20, 12, 300, 6, '#1D2438', 1, 1.8) + [60, 130, 210, 280].map(x => p(`M${x - 9} 18h18l5 12h-28z`, '#4A5678', 2) + flat(x - 11, 30, 22, 3, '#FFF1B8')).join('') + b(30, 40, 280, 108, '#3F5588', 4, 2.8) + map(170, 94, art) + say(70, 66, 12, 'あした', W) + say(70, 84, 12, 'の天気', W);
for (const [k, a] of [['', ''], ['sun', sunny(-22, -4, 10) + sunny(28, 6, 10)], ['rain', rainy(-22, -4, .9) + rainy(26, 8, .9)]]) N2_PLACES['xn2studio' + k] = ward(studio(a), '#232C42');
add('xn2forecast', b(-60, -48, 120, 96, '#FFFDF4', 3, 2.8) + say(0, -30, 11, '川の祭り　当日', '#8A7F68') + sunny(-26, 4, 12) + say(24, 0, 9.5, '降水確率', INK) + say(24, 24, 24, '0%', '#3F6EA8'), [62, 50], [0, 20, 46, 0]);
add('xn2tvrain', b(-62, -52, 124, 88, '#2B3140', 5, 3) + b(-54, -45, 108, 74, '#CFE3F2', 2, 1.8) + rainy(-24, -8, 1) + say(26, -14, 9.5, '降水確率', INK) + say(24, 12, 22, '90%', '#3F6EA8') + b(-20, 36, 40, 8, '#4A5060', 1, 2), [66, 54]);
// The riverbank on the day of the festival: lanterns, an empty stand of seats, and not a cloud.
const riverbank = (people, ev) => () => all(ev ? '#FFCF9A' : '#BFE3F5') + (ev ? o(60, 62, 22, 22, '#FF9458', 0, 'none') : sunny(85, 72, 13)) + p('M-60 104q90-16 200-6t260-4v20h-460z', ev ? '#9A9A6A' : '#A9CF94', 2) + b(-60, 110, 460, 26, ev ? '#D9A08A' : '#8CC4DF', 0, 2) + L('M-40 120h60M60 127h70M150 119h40M20 131h40', 2, W) + L('M-60 22q90 26 190 4t270 2', 1.8) + many(7, i => o(-20 + i * 42, 33 + (i % 2) * 4, 9, 11, '#E8564A', 2) + L(`M${-25 + i * 42} ${29 + (i % 2) * 4}h10M${-25 + i * 42} ${38 + (i % 2) * 4}h10`, 1.2))
  + many(4, i => b(206 + i * 14, 62 + i * 20, 140 - i * 2, 7, '#C98B54', 0, 2.2)) + L('M214 69v80M252 69v80M290 69v80M328 69v80M214 149l38-60M252 149l38-80M290 149l38-80', 2.6, '#6E5138');
const bankfloor = c => b(-60, 136, 460, 90, c, 0, 2.2) + many(14, i => p(`M${-50 + i * 32} ${150 + (i * 7) % 30}l3-6l3 6`, 'none', 1.6, '#6F9455'));
N2_PLACES.xn2riverbank = wide => wide ? riverbank()() + bankfloor('#A9CF94') : near(riverbank()()); N2_PLACES.xn2riverdusk = wide => wide ? riverbank(0, 1)() + bankfloor('#A0A070') : near(riverbank(0, 1)());
// One bolt from under the stand, with the thread worn right away.
add('xn2bolt', `<g transform="rotate(-24)">${b(-44, -16, 22, 32, '#9AA3AF', 3, 2.8) + b(-22, -8, 62, 16, '#B9C0CA', 1, 2.8) + L('M-12-8l5 16M-2-8l5 16', 2) + p('M12-8q8 7 0 16M24-8q-7 9 2 16', 'none', 2, '#A85A3A') + flat(6, -6, 30, 5, '#C07A4E')}</g>`, [48, 30], [0, 8, 44, 0]);
add('xn2bentopile', many(3, r => many(4 - r, i => b(-64 + i * 33 + r * 16, 18 - r * 22, 31, 20, '#F2E2BE', 1, 2.2) + flat(-62 + i * 33 + r * 16, 25 - r * 22, 27, 5, '#D2485A'))), [68, 40]);
add('xn2posterfest', b(-46, -60, 92, 120, '#26314A', 1, 2.8) + many(8, i => L(`M${-14 + Math.cos(i * .785) * 6} ${-26 + Math.sin(i * .785) * 6}L${-14 + Math.cos(i * .785) * 18} ${-26 + Math.sin(i * .785) * 18}`, 2.4, '#FFD27A')) + many(8, i => L(`M${20 + Math.cos(i * .785) * 4} ${-34 + Math.sin(i * .785) * 4}L${20 + Math.cos(i * .785) * 12} ${-34 + Math.sin(i * .785) * 12}`, 2.2, '#FF9C8A')) + say(0, 16, 19, '川の祭り', W) + say(0, 34, 10, '観覧席　五百人', '#FFD27A') + b(-52, 36, 104, 20, '#D2485A', 0, 2.2) + say(0, 50, 12, '雨天　中止', W), [56, 64]);
// A letter to the town hall, sent three times and stamped three times.
add('xn2threeletters', [[-62, -2, -5], [0, 4, 2], [62, -2, 6]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.86)">${b(-34, -44, 68, 88, '#FFFDF4', 1, 2.6)}${say(0, -26, 9, '市役所 御中', INK)}${say(0, -10, 8, '観覧席について', INK)}${L('M-24 0h48M-24 8h40', 1.3, '#C4B798')}<circle cx="10" cy="27" r="11" fill="none" stroke="#3F6EA8" stroke-width="2"/>${say(10, 30.500, 8, '受付', '#3F6EA8')}</g>`).join(''), [98, 50]);

// ---------- Ten Percent Off ----------
// A meeting room high up, with a long table. The clock on the wall is the loudest thing in it.
const dealroom = () => all('#E3E6EC') + b(24, 18, 150, 78, '#BFE0EE', 1, 3) + many(9, i => b(26 + i * 16.300, 94 - [30, 46, 22, 38, 54, 28, 42, 20, 34][i], 16, [30, 46, 22, 38, 54, 28, 42, 20, 34][i], ['#A3B2C4', '#B7C3D1'][i % 2], 0, 1.4)) + L('M74 18v78M124 18v78', 2.4) + o(202, 40, 20, 20, W, 3) + L('M202 40v-13M202 40l-8-5', 2.8) + many(12, i => flat(201 + Math.cos(i * .524) * 16, 39 + Math.sin(i * .524) * 16, 2.200, 2.200, INK)) + b(286, 22, 40, 130, '#B98A5E', 1, 2.8) + o(318, 90, 3, 3, '#F2C65A', 1.6);
N2_PLACES.xn2dealroom = ward(dealroom, '#9AA3B5');
add('xn2dealtable', p('M-118-14h236l10 12h-256z', '#C79A6B', 2.8) + b(-128, -2, 256, 30, '#A87A4E', 0, 2.8) + b(-70, -12, 26, 5, W, 0, 1.4) + b(44, -12, 26, 5, W, 0, 1.4), [130, 30]);
// The living room of a man who can't say no: everything he has ever agreed to is in it.
const stuffroom = () => all('#F6E7CF') + b(20, 20, 70, 50, '#CBE6F0', 1, 2.6) + L('M55 20v50M20 45h70', 2) + p('M118 148v-50q0-12 12-12h30q12 0 12 12v50z', '#6E4F4A', 2.8) + b(112, 116, 14, 30, '#835F59', 4, 2.4) + b(164, 116, 14, 30, '#835F59', 4, 2.4) + b(128, 96, 34, 34, '#8F6A63', 4, 1.8) + o(226, 124, 22, 24, '#D2485A', 2.6) + o(226, 124, 15, 17, '#FFF8E2', 2) + L('M206 92h40M226 92v10M210 92l-5 56M242 92l5 56', 2.2) + o(206, 91, 13, 3, '#F2C65A', 1.8) + o(246, 91, 13, 3, '#F2C65A', 1.8) + b(272, 62, 50, 88, '#4A5678', 3, 2.6) + b(279, 69, 36, 24, '#9FD3E6', 2, 1.8) + o(288, 112, 8, 8, '#8C96B5', 2) + o(307, 112, 8, 8, '#8C96B5', 2) + o(297, 135, 10, 10, '#8C96B5', 2) + b(20, 96, 78, 52, '#9FC8B8', 2, 2.6) + b(26, 102, 66, 26, '#BFE6F2', 1, 1.8) + many(3, i => p(`M${36 + i * 20} ${112 + (i % 2) * 6}q6-6 11 0l5-4v8l-5-4q-5 6-11 0z`, ['#E8864A', '#F2C65A', '#E8864A'][i], 1.5)).replace(/undefined/g, '');
N2_PLACES.xn2stuffroom = ward(stuffroom, '#C9A06E');
add('xn2tenrules', b(-50, -62, 100, 124, '#FFF8E2', 2, 2.8) + b(-50, -62, 14, 124, '#3F5588', 1, 2.4) + say(8, -42, 12, '交渉の三か条', INK) + L('M-28-34h70', 1.6) + [['一、だまる', -12], ['二、先に数字を', 14], ['　　言わない', 28], ['三、家でもする', 50]].map(([t, y]) => say(8, y, 11, t, INK)).join('') + L('M-26 46h70', 2.6, '#D8323C'), [54, 66], [0, 30, 50, 0]);
add('xn2binder', b(-44, -56, 88, 112, '#D2485A', 3, 3) + b(-44, -56, 15, 112, '#A8323F', 2, 2.4) + b(-20, -36, 54, 50, '#FFFDF4', 1, 2) + say(7, -20, 8, '一割引きの男', INK) + say(7, -4, 13, '対策', INK) + say(7, 9, 8, 'カンナ 作', '#8A7F68') + o(-36, -30, 2.500, 2.500, '#F2D27A', 1.2) + o(-36, 30, 2.500, 2.500, '#F2D27A', 1.2), [48, 60], [0, 16, 52, 0]);
add('xn2hamster', b(-40, -44, 80, 88, W, 1, 2.6) + b(-34, -38, 68, 60, '#DDEBCB', 0, 1.6) + o(-16, -22, 7, 7, '#E8B27A', 2) + o(16, -22, 7, 7, '#E8B27A', 2) + o(0, -4, 24, 21, '#F2C894', 2.4) + o(0, 4, 14, 11, '#FFF4E0', 0) + flat(-10, -10, 4, 4, INK) + flat(6, -10, 4, 4, INK) + p('M-3-1h6l-3 3z', '#D2687E', 1.2) + say(0, 37, 10, 'ハムスター', INK), [44, 48], [0, 36, 46, 0]);
add('xn2bigdog', b(-40, -44, 80, 88, W, 1, 2.6) + b(-34, -38, 68, 60, '#CFE3F2', 0, 1.6) + p('M-30 22q-2-34 12-40q2-18 18-18t18 18q14 6 12 40z', '#F4EFE6', 2.4) + p('M-18-16q-12 2-10 18q8 2 12-6zM18-16q12 2 10 18q-8 2-12-6z', '#C9B79A', 2) + flat(-9, -12, 4, 4, INK) + flat(5, -12, 4, 4, INK) + o(0, -3, 5, 3.500, INK, 0) + p('M-5 3h10v7q-5 5-10 0z', '#E8788A', 1.6) + say(0, 37, 10, '大きい犬', INK), [44, 48], [0, 20, 46, 0]);

// ---------- The Last Public Bath ----------
// A plain brown briefcase, carried by its handle.
add('xn2briefcase', p('M-9-16v-7h18v7', 'none', 3) + b(-26, -16, 52, 36, '#7A5238', 3, 2.6) + L('M-26-3h52', 1.8, '#5B3A28') + b(-5, -7, 10, 8, '#D9B45A', 1, 1.6), [28, 24], [0, -20, 44, 0]);
// The front of an old public bath at dusk: a tiled roof, a tall chimney, and a curtain with one letter on it.
const bathfront = day => () => all(day ? '#F9D9A8' : '#4A5585') + (day ? o(40, 50, 17, 17, '#FFB866', 0, 'none') : o(56, 40, 11, 11, '#FFF3C4', 0, 'none')) + b(258, -20, 22, 90, '#B9AE9C', 0, 2.6) + say(269, 20, 11, '月', INK) + say(269, 34, 11, '見', INK) + say(269, 48, 11, '湯', INK) + `<g class="tvfig"><g class="f-steam">${L('M262-8q-8-8 2-18M274-8q-6-8 4-16', 3, '#D9DDEC')}</g></g>` + b(50, 66, 240, 86, '#EAD9B8', 0, 2.8) + p('M30 70q70-6 140-44q70 38 140 44l-6 8q-70-6-134-34q-64 28-134 34z', '#4A5470', 2.8) + b(112, 82, 116, 70, '#FFE9B0', 0, 2.6) + L('M170 82v70', 2.4) + b(108, 78, 124, 28, '#3F5588', 0, 2.6) + L('M139 78v28M170 78v28M201 78v28', 1.8) + say(170, 100, 21, 'ゆ', W) + b(62, 92, 36, 46, '#CDA96E', 1, 2.2) + L('M62 104h36M62 116h36M62 128h36M74 92v46M86 92v46', 1.4) + b(242, 92, 36, 46, '#CDA96E', 1, 2.2) + L('M242 104h36M242 116h36M242 128h36M254 92v46M266 92v46', 1.4);
N2_PLACES.xn2bathfront = ward(bathfront(1), '#B9AE9C'); N2_PLACES.xn2bathfrontnight = ward(bathfront(0), '#454D70');
// The lobby: the high desk, a big old clock, the fridge with bottled milk, and the board where the regulars' tags hang.
const lobby = hands => () => all('#F0DEBB') + o(60, 42, 21, 21, W, 3) + L(hands, 2.6) + b(51, 62, 18, 22, '#8A5A38', 1, 2.4) + o(60, 74, 5, 5, '#F2C65A', 1.8) + b(106, 24, 116, 48, '#A9713F', 1, 2.8) + many(7, i => L(`M${116 + i * 16} 28v6`, 1.6) + b(110 + i * 16, 34, 12, 30, '#F2D9A4', 1, 1.8) + L(`M${116 + i * 16} 42v14`, 1.6, '#8A5A38')) + b(262, 50, 56, 102, '#DCEBF0', 2, 2.8) + b(268, 56, 44, 62, '#F4FBFD', 1, 2) + L('M268 77h44M268 97h44', 1.8) + many(9, i => b(271 + (i % 3) * 14, 62 + (i / 3 | 0) * 20, 8, 14, i % 3 === 1 ? '#D9A06A' : i % 3 === 2 ? '#F6C6D0' : W, 2, 1.4)) + say(290, 136, 11, '牛乳', INK);
N2_PLACES.xn2bathlobby = ward(lobby('M60 42v-13M60 42l9 5'), '#B98A5E'); N2_PLACES.xn2bathlobbynight = ward(lobby('M60 42v13M60 42l-3-9'), '#B98A5E');
add('xn2bandai', p('M-60-44h120l-6 78h-108z', '#B9814A', 2.8) + b(-66, -52, 132, 11, '#D8A868', 2, 2.8) + L('M-52-26h104M-50-8h100', 1.6, '#8A5A38') + b(28, -66, 22, 14, '#8C929C', 2, 2) + say(-2, 18, 13, '番台', '#FFF1D0'), [68, 58]);
// The baths themselves. A wall goes down the middle, and doesn't reach the ceiling. Nobody's in the picture; there's only steam.
const baths = () => all('#DDF0F2') + b(-60, 8, 226, 76, '#A9D8EC', 0, 2.4) + b(174, 8, 226, 76, '#A9D8EC', 0, 2.4) + p('M8 84l46-58l8 6l8-6l46 58z', '#5F86B5', 2.4) + p('M40 44l14-18l8 6l8-6l14 18l-8 6l-7-6l-7 7l-7-7l-7 6z', W, 2) + p('M224 84l46-58l8 6l8-6l46 58z', '#5F86B5', 2.4) + p('M256 44l14-18l8 6l8-6l14 18l-8 6l-7-6l-7 7l-7-7l-7 6z', W, 2) + b(-60, 84, 226, 44, '#8CCFE0', 0, 2.6) + b(174, 84, 226, 44, '#8CCFE0', 0, 2.6) + L('M-20 96h40M60 106h50M10 116h40M200 98h40M270 110h40', 2.2, W) + b(-60, 128, 460, 90, '#CFE0E6', 0, 2.4) + many(14, i => L(`M${-50 + i * 34} 128v90`, 1.2, '#9DB8C2')) + L('M-60 150h460M-60 176h460', 1.2, '#9DB8C2') + b(163, 22, 14, 196, '#F4F7F5', 0, 3) + `<g class="tvfig"><g class="f-steam">${L('M30 90q-10-14 0-26t0-24M110 90q-10-14 0-26t0-24M230 90q-10-14 0-26t0-24M310 90q-10-14 0-26t0-24', 5, '#FFFFFF')}</g></g>` + say(90, 24, 12, '男湯', W) + say(206, 24, 12, '女湯', W);
N2_PLACES.xn2baths = baths;
add('xn2soap', `<g transform="rotate(-14)">${b(-24, -14, 48, 28, '#F7E9A8', 9, 2.8) + b(-14, -7, 28, 14, 'none', 5, 1.6)}</g>` + o(-26, -20, 5, 5, W, 1.6) + o(-16, -27, 3.500, 3.500, W, 1.4) + o(28, -18, 4, 4, W, 1.5), [32, 30]);
add('xn2washtub', p('M-34-12h68l-6 34h-56z', '#F2C65A', 2.8) + o(0, -12, 34, 7, '#F9DE8C', 2.6) + L('M-31 4h62', 2), [38, 28], [0, 6, 46, 0]);
add('xn2bunch', p('M-20-6L-8 30h16L20-6z', '#F7EBD3', 2.6) + L('M-9-2l5 26M9-2l-5 26', 1.6) + [[-15, -14, '#E8798F'], [15, -14, '#F2C65A'], [0, -20, '#B58BD6'], [-7, -8, '#F7F4EA'], [8, -7, '#E8798F']].map(([x, y, c]) => o(x, y, 9, 8, c, 2.4) + o(x, y, 3, 3, '#8A5A2B', 0, 'none')).join('') + b(-10, 18, 20, 5, '#5D9E6B', 1.6, 2), [32, 36], [0, 4, 40, 0]);
add('xn2milk', p('M-12 30v-44q0-6 5-9v-13h14v13q5 3 5 9v44q-12 5-24 0z', W, 2.6) + b(-9, -42, 18, 8, '#3F6EA8', 1, 2) + say(0, 10, 10, '牛乳', '#3F6EA8'), [18, 44], [0, 6, 50, 0]);
// Seven wooden tags, one for each regular. A tag that's turned over shows its red side.
const tags = turned => b(-100, -46, 200, 88, '#A9713F', 2, 3) + ['富沢', 'まどか', 'コフィ', '山根', '弓削', 'ナギ', ''].map((t, i) => { const x = -84 + i * 28, r = i === turned; return o(x, -36, 2.500, 2.500, INK, 0) + L(`M${x} -36v8`, 1.8) + b(x - 11, -28, 22, 60, r ? '#C8453A' : '#F2D9A4', 2, 2.4) + (r ? '' : t ? [...t].map((c, j) => say(x, -28 + 60 / (t.length + 1) * (j + 1) + 4, 12, c, INK)).join('') : say(x, 6, 14, '？', '#B09058')); }).join('');
add('xn2tags', tags(-1), [104, 50]); add('xn2tagsred', tags(6), [104, 50]);
add('xn2bathnotice', b(-56, -58, 112, 116, '#FFFDF4', 1, 2.8) + say(0, -36, 16, 'お知らせ', INK) + say(0, -12, 10, '常連の皆さまが 全員', INK) + say(0, 6, 15, '「もういい」', '#C8453A') + say(0, 24, 10, 'と言ってくださったら', INK) + say(0, 44, 13, '店を 閉めます', INK) + o(-46, -50, 3, 3, '#D2485A', 1.2) + o(46, -50, 3, 3, '#D2485A', 1.2), [60, 62]);
// Shoe lockers with wooden keys. Number seven has no key in it, so there are still shoes inside.
add('xn2lockers', b(-82, -44, 164, 86, '#B9814A', 2, 2.8) + many(8, i => { const x = -78 + (i % 4) * 40, y = -40 + (i / 4 | 0) * 40, out = i === 6; return b(x, y, 36, 37, '#D8A868', 1, 2) + say(x + 18, y + 16, 12, '一二三四五六七八'[i], INK) + (out ? b(x + 10, y + 25, 16, 4, '#4A2F1C', 1, 1) : b(x + 8, y + 20, 20, 15, '#F2D9A4', 1, 1.8) + o(x + 18, y + 24, 1.500, 1.500, '#8A5A38', 0) + L(`M${x + 12} ${y + 30}h12`, 1.6, '#8A5A38')); }), [86, 48]);

// ---------- The Translator's Mistake ----------
// The town hall's reception room, with the flags of two towns that have been friends for forty years.
const flagpole = (x, c, mark) => L(`M${x} 30v122`, 3, '#8A8494') + p(`M${x} 34q16-8 32 0t30 0v40q-14 8-30 0t-32 0z`, c, 2.4) + mark(x + 31, 56);
const reception = () => all('#F3ECDD') + b(-60, 124, 460, 28, '#D9C7A6', 0, 2.2) + flagpole(50, '#3F6EA8', (x, y) => o(x, y, 9, 9, W, 1.8)) + flagpole(238, '#D9A441', (x, y) => p(`M${x} ${y - 11}l9 18h-18z`, W, 1.8)) + b(128, 24, 92, 24, CREAM, 1, 2.4) + say(174, 41, 12, '友好四十年', INK) + b(140, 58, 68, 46, '#BFE0EF', 1, 2.4) + p('M141 103v-14l20-14l16 10l14-12l16 14v16z', '#8FB98A', 1.8);
N2_PLACES.xn2reception = ward(reception, '#A9794C');
// The bell that the other town gave, in its little roof by the river. Rust has run down it, and somebody has tied its rope up.
const bellyard = sky => () => all(sky) + p('M-60 126q80-34 170-22q110-30 290 6v60h-460z', '#8FB98A', 2.4) + b(112, 42, 9, 110, '#9A6B44', 0, 2.4) + b(219, 42, 9, 110, '#9A6B44', 0, 2.4) + p('M92 46l78-36l78 36z', '#5B6478', 2.8) + L('M118 58h104', 4, '#8A5A38') + p('M146 112q4-10 4-30q2-20 20-20t20 20q0 20 4 30z', '#8C9A78', 2.8) + p('M156 74q2 20-2 36h9q3-20 1-38zM180 78q3 16 3 32h7q-4-14-4-30z', '#B0673C', 0, 'none') + o(170, 115, 5, 5, '#6E5A3C', 2) + L('M170 120q10 10 2 16q-8 6 2 10', 2, '#D9C7A6');
N2_PLACES.xn2bellyard = ward(bellyard('#BFE0EF'), '#C9B896'); N2_PLACES.xn2bellyarddusk = ward(bellyard('#F2B58A'), '#A8957A');
add('xn2wordpage', b(-62, -46, 124, 92, '#FFFDF4', 3, 2.8) + L('M-50-14h100M-50 30h100', 1.4, '#C9D3DE') + say(-26, -20, 17, 'ヴェルナ', INK) + say(36, -20, 20, '恥', RED) + say(-26, 22, 17, 'ヴェルマ', INK) + say(36, 22, 18, '家族', '#3F6EA8'), [66, 50]);
add('xn2notebook', b(-17, -23, 34, 46, '#3F5588', 2, 2.4) + b(-10, -14, 20, 12, CREAM, 1, 1.4) + L('M-6-8h12', 1.4, '#8A8494') + L('M12-23v46', 1.6, '#F2C65A'), [20, 26], [0, 16, 44, 0]);
add('xn2familyplan', b(-58, -60, 116, 120, W, 1, 2.6) + say(0, -42, 13, '明日の予定', INK) + L('M-46-34h92', 1.6) + say(0, -18, 11, '九時　家族の朝ご飯', INK) + say(0, 2, 11, '十時　家族写真', INK) + say(0, 22, 11, '十一時　鐘の前で乾杯', INK) + say(0, 46, 14, '家族、ばんざい！', RED), [62, 64]);

// ---------- The Editor and the Liar ----------
// An editor's office. Nobody has seen the top of the desks for years.
const editroom = () => all('#E9E4DA') + b(30, 14, 110, 110, '#A9794C', 1, 2.8) + [18, 54, 90].map((y, r) => b(35, y, 100, 30, '#7E5836', 0, 1.6) + many(11, i => b(38 + i * 8.700, y + 4 + (i * 7 + r * 3) % 6, 7, 26 - (i * 7 + r * 3) % 6, ['#C8655A', '#5F86B5', '#E0B65A', '#7BA07A', '#EDE6D6'][(i * 3 + r) % 5], 0, 1.3))).join('') + b(190, 24, 84, 62, '#BFD9E6', 1, 2.6) + L('M232 24v62M190 55h84', 2) + [[286, 9], [306, 7]].map(([x, n]) => many(n, i => b(x - 1 + (i * 5) % 4, 144 - i * 9, 22, 9, i % 3 ? W : '#F2E3B8', 0, 1.5))).join('');
N2_PLACES.xn2editroom = ward(editroom, '#B7A58C');
// The lighthouse by the sea.
const lighthouse = () => all('#BFE3F2') + b(-60, 96, 460, 70, '#4E9CC0', 0, 2.4) + L('M-30 110h46M70 122h40M200 108h50M290 124h40', 2.2, W) + p('M214 152q10-34 46-38q50-6 140 20v40h-186z', '#8C8378', 2.6) + p('M258 114l6-82h24l6 82z', W, 2.8) + p('M260.500 84l1.600-20h28l1.600 20zM263.500 48l1-14h23l1 14z', RED, 2) + b(260, 14, 32, 20, '#FFE9A8', 1, 2.6) + p('M256 15l20-14l20 14z', '#5B6478', 2.4);
N2_PLACES.xn2lighthouse = ward(lighthouse, '#E8D6A8');
const memoir = band => b(-38, -52, 76, 104, '#2F5577', 2, 3) + L('M-31-52v104', 1.8, '#1F3B55') + p('M-6 14l3-44h14l3 44z', W, 2) + b(-4, -38, 16, 9, '#FFE9A8', 1, 1.8) + p('M12-36l22-9v16z', '#FFE9A8', 0, 'none') + say(4, -40, 0.1, '') + say(5, 9, 0.1, '') + down(-20, -30, 13, '灯台の子', W) + (band ? b(-38, 18, 76, 34, '#E8C14E', 0, 2.2) + say(3, 32, 11, '感動の自伝', INK) + say(3, 46, 10, '八十万部！', RED) : '');
add('xn2memoir', memoir(1), [42, 56], [0, 30, 50, 0]);
add('xn2bookpile', [[-50, 0], [0, 0], [50, 0], [-25, -44], [25, -44], [0, -88]].map(([x, y]) => `<g transform="translate(${x} ${y - 22}) scale(.42)">${memoir(1)}</g>`).join(''), [68, 116]);
// A page of the book. Somebody has gone through it with a red pencil, looking for one word, and hasn't found it.
add('xn2nopage', b(-60, -56, 120, 112, '#FFFDF4', 1, 2.6) + ['朝、海で泳いだ。', '父は灯を見ていた。', '雨の日は本を読んだ。', '寂しくはなかった。'].map((t, i) => say(-6, -38 + i * 20, 10, t, INK)).join('') + o(36, 42, 17, 10, 'none', 2.2).replaceAll(`stroke="${K}"`, `stroke="${RED}"`) + say(37, 46, 11, '私？', RED), [64, 60]);
add('xn2readerletter', b(-60, -44, 120, 88, '#F7F0DC', 1, 2.6) + say(0, -22, 8.8, '「灯台の子」を読みました。', INK) + say(0, 2, 11, 'あれは、私の話です。', INK) + say(0, 26, 8.800, '一つだけ、違っています。', RED), [64, 48]);

// ---------- The Substitute Parents ----------
// The school's front gate in the late afternoon.
const schoolgate = () => all('#CFE6F0') + b(40, 20, 260, 100, '#EFE6D2', 0, 2.8) + many(6, i => b(54 + i * 42, 34, 26, 24, '#9CC4DA', 0, 2) + b(54 + i * 42, 76, 26, 24, '#9CC4DA', 0, 2)) + o(170, 20, 15, 15, W, 2.4) + L('M170 20v-9M170 20h7', 2) + b(-60, 104, 142, 48, '#C7B79B', 0, 2.6) + b(258, 104, 142, 48, '#C7B79B', 0, 2.6) + b(74, 88, 20, 64, '#A8957A', 1, 2.6) + b(246, 88, 20, 64, '#A8957A', 1, 2.6) + b(77, 94, 14, 50, '#F4EFE2', 0, 1.6) + down(84, 106, 9, '北町小', INK);
N2_PLACES.xn2schoolgate = ward(schoolgate, '#C9C2B2');
const roomboard = lines => () => all('#F1E8D4') + b(64, 14, 212, 88, '#3E6B57', 1, 3.4) + b(64, 102, 212, 6, '#B98050', 1, 2) + lines + b(-10, 30, 46, 64, '#BFE0EF', 1, 2.6) + L('M13 30v64', 2) + b(304, 30, 46, 64, '#BFE0EF', 1, 2.6) + L('M327 30v64', 2);
const chalk = (x, y, s, t, c = '#F4F7EE') => say(x, y, s, t, c);
N2_PLACES.xn2meetclass = ward(roomboard(chalk(170, 38, 15, '保護者会') + chalk(126, 66, 13, '会長') + chalk(126, 90, 13, '副会長') + chalk(206, 66, 14, '？') + chalk(206, 90, 14, '？')), '#C79A66');
N2_PLACES.xn2meetclassdone = ward(roomboard(chalk(170, 38, 15, '保護者会') + chalk(122, 66, 13, '会長') + chalk(122, 90, 13, '副会長') + chalk(206, 66, 14, '穂積さん', '#F7D774') + chalk(206, 90, 14, '柴崎さん', '#F7D774')), '#C79A66');
add('xn2proxy', b(-52, -60, 104, 120, W, 1, 2.6) + say(0, -38, 17, '委任状', INK) + say(0, -12, 10, '孫の保護者会に、私の', INK) + say(0, 4, 10, '代わりに出席する人：', INK) + say(0, 26, 15, '？', RED) + say(-4, 48, 10, '竹原 照子', INK) + o(38, 45, 8, 8, 'none', 1.8).replaceAll(`stroke="${K}"`, 'stroke="#D8323C"'), [56, 64]);
add('xn2proxytwo', b(-106, -46, 100, 94, W, 1, 2.6) + say(-56, -26, 14, '委任状', INK) + say(-56, 2, 15, '柴崎さん', INK) + say(-56, 32, 10, '竹原 照子', INK) + b(6, -46, 100, 94, W, 1, 2.6) + say(56, -26, 14, '委任状', INK) + say(56, 2, 17, '穂積さん', INK) + say(56, 32, 13, '竹原 てる子', INK), [110, 52]);
add('xn2paperslip', b(-15, -20, 30, 40, W, 1, 2.2) + say(0, -8, 7, '委任状', INK) + L('M-9 0h18M-9 7h18', 1.3, '#8A8494'), [18, 23], [0, 14, 38, 0]);
// The essay, and the date on it: a month before the meeting.
add('xn2essay', b(-66, -58, 132, 116, '#FFFDF4', 1, 2.6) + many(5, i => L(`M-58 ${-16 + i * 17}h116`, 1.1, '#C7DDBF')) + say(-6, -38, 13, '「家の人」　竹原 律', INK) + say(0, -20, 10.5, '家の人は、二人いる。', INK) + say(0, -3, 10.5, '一人は、しみにきびしい。', INK) + say(0, 14, 10.5, '一人は、時間にきびしい。', INK) + say(0, 31, 9.4, '二人は、まだ会っていない。', INK) + say(36, 51, 11, '四月九日', RED), [70, 62]);
// An old photo of children under the bell, with a caption that's only in Japanese.
add('xn2oldphoto', b(-66, -52, 132, 104, '#8A5A38', 2, 3) + b(-58, -44, 116, 68, '#E8DCC0', 0, 2) + p('M-24-14l24-18l24 18z', '#A89C84', 2) + L('M-18-14v34M18-14v34', 2.2, '#7A6E58') + p('M-9 4q2-4 2-10q0-8 7-8t7 8q0 6 2 10z', '#B8AC92', 1.8) + [[-42, 1], [-30, .9], [32, .85], [45, 1]].map(([x, k]) => p(`M${x - 7 * k} 22l3-16h${8 * k}l3 16z`, '#CFC3A8', 1.6) + o(x, 1, 5.5 * k, 5.500 * k, '#F4ECD8', 1.6) + p(`M${x - 5.500 * k} 0q${5.500 * k}-9 ${11 * k} 0z`, '#7A6E58', 1.2)).join('') + b(-58, 28, 116, 18, CREAM, 0, 1.6) + say(0, 41, 9.5, '鐘と 町の 子どもたち', INK), [70, 56]);

// ---------- Minutes of the Meeting ----------
// One meeting room, all through the series. The company makes wooden toys. There's a chart on the wall, and each season there's one chair fewer.
const minutesroom = chairs => () => all('#E6E9E4') + b(36, 20, 96, 64, W, 1, 2.6) + L('M46 30v44h76', 1.8) + L('M50 38l18 6l16-4l16 16l18 12', 3.4, RED) + b(212, 18, 76, 54, '#BFDCE8', 1, 2.6) + L('M250 18v54M212 45h76', 2) + b(160, 26, 30, 42, CREAM, 1, 2.2) + say(175, 44, 11, '社是', INK) + say(175, 59, 9, '正直', INK) + b(-20, 62, 40, 90, '#A9794C', 1, 2.6) + many(3, i => L(`M-18 ${84 + i * 22}h36`, 1.8) + many(5, j => b(-16 + j * 7, 67 + i * 22, 6, 16, ['#5F86B5', '#7BA07A', '#C8655A'][(i + j) % 3], 0, 1.2))) + many(chairs, i => { const x = 62 + i * (216 / Math.max(1, chairs - 1)); return b(x - 11, 104, 22, 26, '#4C5B70', 4, 2.2) + L(`M${x} 130v14M${x - 8} 150l8-7l8 7`, 2.6, '#3A4454'); });
for (const n of [7, 6]) N2_PLACES['xn2minutes' + n] = ward(minutesroom(n), '#9AA39B');
add('xn2spintop', p('M-26-6q26-12 52 0q-4 18-26 32q-22-14-26-32z', RED, 2.6) + L('M-20 4q20 8 40 0', 3, '#F2C65A') + b(-2.500, -26, 5, 18, WOOD, 1, 2), [28, 28], [0, 16, 36, 0]);
add('xn2minutebook', b(-20, -26, 40, 52, '#6B7F6A', 2, 2.6) + b(-13, -18, 26, 16, CREAM, 0, 1.4) + say(0, -7, 8, '議事録', INK) + L('M-15-26v52', 1.4, '#465745'), [24, 30], [0, 16, 48, 0]);
// The minutes of one meeting. With `red`, somebody has drawn a ring round the first sound of each line: u, so, de, su.
const minutesheet = red => b(-74, -60, 148, 120, '#FFFDF6', 1, 2.6) + say(0, -42, 13, '議事録　三月', INK) + L('M-64-34h128', 1.4) + ['売り上げは、順調である。', '倉庫の件は、問題なし。', '電気代は、例年どおり。', 'すべて、異議なし。'].map((t, i) => `<text x="-60" y="${-14 + i * 20}" font-size="11" font-weight="700" fill="${INK}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif">${t}</text>` + (red ? o(-54.500, -18 + i * 20, 8.500, 9, 'none', 2).replaceAll(`stroke="${K}"`, 'stroke="#D8323C"') + say(-68, -21 + i * 20, 6.500, ['う', 'そ', 'で', 'す'][i], '#D8323C') : '')).join('');
add('xn2minutesheet', minutesheet(0), [78, 64]); add('xn2minutesred', minutesheet(1), [78, 64]);

// ---------- The Piano in the Station ----------
// A small station's waiting room: an upright piano by the window, a bench and a timetable.
const pianoroom = (night, rain, lit) => () => all(night && !lit ? '#C9BFA8' : rain ? '#E3DBC8' : '#F1E6CC') + b(24, 18, 92, 62, night ? '#2C3A63' : rain ? '#9FB0BD' : '#BFE0EF', 1, 2.8) + L('M70 18v62M24 49h92', 2.2) + (night ? o(98, 32, 7, 7, '#FFF3C4', 0, 'none') : p('M25 79v-10q20-12 44-3v13zM71 79v-14q20-6 44 4v10z', rain ? '#74917A' : '#8FB98A', 1.4) + (rain ? L('M34 26l-4 12M52 24l-4 12M44 52l-4 12M62 54l-3 9M82 26l-4 12M104 24l-4 12M92 54l-4 12M108 52l-4 12', 1.5, '#E8F1F5') : '')) + b(246, 20, 66, 50, W, 1, 2.4) + say(279, 33, 9, '時刻表', INK) + many(4, i => L(`M252 ${40 + i * 7}h54`, 1.5, '#8A8494')) + b(232, 116, 92, 9, '#B9814A', 1, 2.4) + L('M240 125v27M316 125v27', 3.4, '#8A5A38');
N2_PLACES.xn2pianoroom = ward(pianoroom(0), '#B99A70'); N2_PLACES.xn2pianoroomlate = ward(pianoroom(1, 0, 1), '#B99A70'); N2_PLACES.xn2pianoroomrain = ward(pianoroom(0, 1), '#A98D68');
// The stool in front of the piano: for a grown-up, and wound right down for a child.
for (const [n, h] of [['xn2stool', 34], ['xn2stoollow', 16]]) add(n, b(-20, -h - 6, 40, 9, '#3A2A24', 3, 2.4) + L(`M0 ${-h + 3}v${h - 14}`, 5, '#8A7360') + L('M0-12L-16 0M0-12L16 0M0-12V1', 4, '#5B3A28'), [22, h + 10]); N2_PLACES.xn2pianoroomnight = ward(pianoroom(1), '#8F7858');
// The piano from the side of the keys, so somebody can stand or sit behind or in front of it. The floor is at y = 0.
add('xn2piano', b(-58, -92, 116, 86, '#5B3A28', 2, 3) + b(-64, -98, 128, 9, '#6E4933', 2, 2.8) + b(-50, -84, 100, 26, '#6E4933', 1, 2) + b(-62, -54, 124, 12, '#6E4933', 1, 2.6) + b(-54, -56, 108, 7, W, 0, 1.8) + many(17, i => L(`M${-48 + i * 6} -56v7`, 1)) + many(16, i => i % 7 === 2 || i % 7 === 6 ? '' : b(-49.500 + i * 6, -56, 3.400, 4, INK, 0, 0)) + b(-58, -6, 12, 6, '#3E2719', 1, 2) + b(46, -6, 12, 6, '#3E2719', 1, 2) + L('M-8-8v6M0-8v6M8-8v6', 2.6, '#D9B45A'), [66, 100]);
add('xn2pianonotice', b(-58, -50, 116, 100, CREAM, 2, 2.8) + say(0, -30, 12, 'ピアノを弾く方へ', INK) + L('M-46-22h92', 1.4) + say(0, -4, 10.400, 'どなたでも、どうぞ。', INK) + say(0, 15, 11, 'お一人、十分まで。', INK) + say(0, 37, 9.800, '最後まで弾かないこと。', RED), [62, 54]);
add('xn2pianobook', b(-62, -46, 124, 92, '#FFFDF6', 2, 2.8) + L('M0-46v92', 1.8) + say(-31, -26, 10, '五月七日', INK) + say(-31, -6, 8.600, '五時四十分の', INK) + say(-31, 8, 8.600, '電車を待つ。', INK) + say(-31, 25, 8.600, '続きは、', INK) + say(-31, 38, 8.600, 'また明日。', INK) + say(31, -26, 10, '五月八日', INK) + say(31, 2, 22, '……', '#A8A2B0'), [66, 50]);

// A long table that people sit behind. It goes in front of them and hides their legs.
add('xn2meettable', b(-150, -50, 300, 52, '#A9794C', 2, 2.8) + b(-158, -58, 316, 11, '#C99A66', 3, 2.8) + L('M-100-47v49M100-47v49', 1.6, '#8A5A38'), [162, 62]);

// ---------- The Appraiser's Eye ----------
add('xn2lowdesk', b(-130, -46, 260, 48, '#6E4933', 2, 2.8) + b(-138, -54, 276, 11, '#8A5A38', 3, 2.8) + b(-34, -58, 68, 5, '#7B6FA0', 1, 2), [142, 62]);
add('xn2teatray', o(0, 4, 34, 8, '#8A3B34', 2.6) + [-14, 14].map(x => p(`M${x - 9}-16h18l-2 17h-14z`, '#DDE8DC', 2.2) + o(x, -16, 9, 2.600, '#8FB56A', 1.6)).join(''), [38, 24], [0, 0, 62, 0]);
// The corridor of an old house: wooden floor, paper doors, and a window onto the garden.
N2_PLACES.xn2oldhall = ward(() => all('#E9DDC3') + b(-40, 20, 120, 132, '#FFFDF2', 0, 2.8) + L('M20 20v132M-40 62h120M-40 104h120M50 20v132M-10 20v132', 1.6, '#A9794C') + b(112, 26, 116, 74, '#CFE6D2', 0, 2.8) + p('M113 99v-22q16-14 30-2q14-22 34-6q18-12 50 6v24z', '#8FB98A', 1.6) + L('M170 26v73', 2.4) + b(260, 20, 110, 132, '#D9C39A', 0, 2.8) + o(276, 90, 4.500, 7, '#6E4933', 1.8) + L('M315 20v132', 2) + L('M-60 12H400', 5, '#8A5A38'), '#A9794C');
// A school corridor: a classroom, the library, windows, and the children's pictures.
N2_PLACES.xn2schoolhall = ward(() => all('#F3EDDC') + b(6, 40, 62, 112, '#DDAA70', 1, 2.8) + b(14, 50, 20, 44, '#DDF0F2', 0, 2) + b(40, 50, 20, 44, '#DDF0F2', 0, 2) + L('M37 40v112', 2) + b(10, 22, 54, 14, W, 1, 2) + say(37, 33, 9.5, '三年一組', INK) + b(92, 30, 148, 56, '#C9A06A', 1, 2.6) + many(5, i => b(99 + i * 28, 38, 22, 28, '#FFFDF4', 0, 1.6) + [o(110 + i * 28, 50, 6, 6, '#F2C65A', 1.4), p(`M${103 + i * 28} 60l7-14l7 14z`, '#8FB98A', 1.4), o(110 + i * 28, 52, 7, 5, '#7FB0D0', 1.4)][i % 3]) + say(166, 80, 8.5, '春の絵', INK) + b(266, 40, 66, 112, '#8FB0A0', 1, 2.8) + b(274, 50, 50, 40, '#DDF0F2', 0, 2) + b(272, 22, 54, 14, W, 1, 2) + say(299, 33, 9.5, '図書室', INK), '#C9A878');


// An appraiser's room: paper windows, a low shelf, and one good lamp.
const appraisal = () => all('#EFE4CC') + many(2, k => b(24 + k * 96, 14, 88, 96, '#FFFDF2', 0, 2.8) + L(`M${46 + k * 96} 14v96M${68 + k * 96} 14v96M${90 + k * 96} 14v96M${24 + k * 96} 38h88M${24 + k * 96} 62h88M${24 + k * 96} 86h88`, 1.6, '#A9794C')) + b(232, 24, 82, 128, '#8A5A38', 1, 2.8) + [26, 68, 110].map((y, r) => b(238, y + 4, 70, 34, '#6E4933', 0, 1.8) + [p(`M252 ${y + 36}q-6-22 10-24q16 2 10 24z`, '#7BA3B5', 2), p(`M248 ${y + 26}h26q-2 10-13 10t-13-10z`, '#A9794C', 2), b(250, y + 20, 22, 16, '#D9B98A', 0, 2)][r] + [b(282, y + 18, 18, 18, '#C8655A', 0, 2), p(`M284 ${y + 36}v-18l6-6l6 6v18z`, '#8FB98A', 2), p(`M280 ${y + 28}h22q-2 8-11 8t-11-8z`, '#F4EFE2', 2)][r]).join('');
N2_PLACES.xn2appraisal = ward(appraisal, '#C9A775');
// A black tea bowl with one line of gold, where it was mended.
const bowlart = p('M-34-20q0 34 16 40h36q16-6 16-40z', '#3A3436', 3) + o(0, -20, 34, 8, '#57504E', 2.8) + L('M14-13q-8 10 0 16q6 6-2 14', 3, '#E0B65A') + b(-12, 20, 24, 6, '#6E5A4C', 1, 2.4);
add('xn2bowl', bowlart, [38, 30], [0, 12, 44, 0]);
add('xn2bowlfoot', o(0, 0, 62, 58, '#3A3436', 3.4) + o(0, 0, 32, 30, '#8A7360', 3) + o(0, 0, 23, 21, '#A58B74', 2.2) + L('M44-30q-12 8-8 20', 4, '#E0B65A') + `<g transform="rotate(-8)">${L('M-8-8q8 2 15-2M0-12v22M-8 4q8-4 16 0', 3, '#3E2F26')}</g>` + o(10, 11, 2.400, 2.400, '#3E2F26', 0), [66, 62]);
add('xn2bowlbox', b(-42, -30, 84, 60, '#DDBB84', 1, 2.8) + b(-46, -38, 92, 12, '#E8CC9C', 1, 2.6) + down(-20, -12, 13, '黒茶碗', INK) + down(14, -12, 11, '家宝', INK) + L('M-42 2h84', 2.6, '#8A6A9A'), [48, 42], [0, 6, 46, 0]);
add('xn2boxletter', b(-58, -46, 116, 92, '#FBF6E6', 1, 2.6) + say(0, -24, 11, '静江へ', INK) + say(0, -6, 11.5, '本物では ない。', INK) + say(0, 12, 9.600, 'だが、買ったものの中で', INK) + say(0, 30, 9.600, '一番 気に入っている。', INK), [62, 50]);
// From the side the flag points the other way, and its words still read left to right.
N2_TURNED.xn2flag = L('M0 20V-62', 4, WOOD) + p('M0-60h-54q7 17 0 34H0z', '#F9D24A', 2.6) + say(-26, -38, 14, '横断中', INK);
// A microphone on a stand, as tall as somebody's mouth.
add('xn2micstand', o(0, -2, 17, 4.5, '#5F5A68', 2.2) + L('M0-3V-84', 3.6, '#5F5A68') + b(-4, -92, 8, 12, '#3A3544', 2, 2) + `<g transform="translate(0 -98)">${p('M-4 8h8l-2 10h-4z', '#3A3544', 1.8) + o(0, 0, 9, 11, '#C9C7CE', 2.4) + L('M-8-4h16M-9 1h18M-3-10v20M4-10v20', 1, '#6B6478')}</g>`, [20, 112]);
