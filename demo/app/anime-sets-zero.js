// Props for the anime for people new to Japanese. They join the ones in anime-sets.js, in the same form and already in color. All original.
import { SET_HOLDS, SET_PROPS, SET_GRIPS, SET_DIMS } from './anime-sets.js';
import { K, W, M, p, o, b } from './manga-props.js';
import { bent } from './art.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif">${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`, at = (x, y, k, s, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${s}</g>`;
const BEAR = '#A9744E', SHEET = '#F4F1EA', SHADE = '#E3DED2', RED = '#E8604C', INK = '#2A2433', SNOW = '#FFFFFF';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };

// The soft checks of the station's blankets, the same as on one that somebody wears.
const checks = (x, y, w, n) => many(n, i => `<path d="M${x + (i % 2) * 3.5} ${y + i * 3.5}h${w}" stroke="#F2A07E" stroke-width="3.5" stroke-dasharray="3.5 3.5" fill="none"/>`);

// ---------- Hello, Mike ----------
const rows = (x, y, w, n) => many(n, i => { const wide = w - (i % 3 === 2 ? 7 : 0); return L(`M${x} ${y + i * 6}q${wide / 2}-${+(wide / 12).toFixed(1)} ${wide} 0`, 1.4, '#9A96A0'); });
// A newspaper, wide open, seen from the front. Whoever's reading it is behind it, and only their paws show.
const sheets = p('M0-46q-20-6-50-1v88q30-5 50 1q20-6 50-1v-88q-30-5-50 1z', SHEET, 2.6) + p('M0-46q20-6 50-1v88q-30-5-50 1z', SHADE, 2.2) + L('M0-46v88', 1.8);
const print = p('M-45-40.500q20-4 40 0v10q-20-4-40 0z', INK, 0, 'none') + bent(-25, -34.500, 8, 'えき新聞', { drop: 2, half: 20, fill: W }) + rows(-45, -25, 17, 4) + b(-24, -27, 19, 20, '#CFE3B4', 1, 1.4) + p('M-23-9l7-9l5 5l4-4l3 8z', '#7CBB6C', 0, 'none') + rows(-45, 1, 40, 6) + rows(6, -37, 38, 4) + b(6, -11, 38, 20, '#BFE3F2', 1, 1.4) + b(11, -4, 28, 9, W, 2, 1.2) + flat(12, 1, 26, 2, RED) + rows(6, 16, 38, 4);
const grips = [-1, 1].map(s => p(`M${s * 54} 2q${-s * 11}-3 ${-s * 12} 5q-${0} 8 ${s * 3} 9q${s * 9} 1 ${s * 11}-3z`, BEAR, 2.2) + L(`M${s * 43} 5h${s * 5}M${s * 43} 10h${s * 5}`, 1.3)).join('');
add('x0news', sheets + print + grips, [56, 48]); // the reader's arms go up behind it: a=hold,hold
add('x0newssnow', sheets + print + grips + p('M-53-44q4-13 16-10q6-9 19-5q9-8 19-1q14-7 24 2q14-3 29 14q-29-7-54 0q-26-6-53 0z', SNOW, 2.4), [56, 62]);
// The same newspaper, slipped down into a lap.
add('x0newslap', p('M-40-10q22-6 40 2q20-9 42-1l6 20q-26-5-47 2q-22-7-48-1z', SHEET, 2.4) + p('M0-8q20-9 42-1l6 20q-26-5-47 2z', SHADE, 2) + L('M-34-3h26M-36 3h28M8-4h28M8 2h32', 1.4, '#9A96A0'), [50, 16]);
// A quilt with a round hill under it, and the same with two hills.
const patch = '#8FB3D9', dots = list => list.map(([x, y]) => o(x, y, 3.4, 3.4, '#FFF6E2', 0)).join('');
add('x0quilt', p('M-62 30q-4-44 8-62q10-26 34-26q26 0 32 26q6-6 18-6q20 2 24 26q8 22 6 42q-62 9-122 0z', patch, 2.6) + dots([[-36, -24], [-14, -40], [-40, 4], [-12, -8], [10, 8], [36, -14], [44, 12], [-22, 22], [20, 26], [-50, 22]]) + L('M12-32q2 20-4 36M-62 23q62 9 122 0', 1.6), [64, 60]);
// The same quilt over somebody's knees, for under the newspaper.
add('x0lapquilt', p('M-40-20q40-9 80 0q9 20 8 40q-48 9-96 0q-1-20 8-40z', patch, 2.6) + dots([[-30, -10], [-8, -15], [16, -12], [34, -6], [-38, 6], [-16, 4], [6, 6], [28, 10], [-26, 17], [-2, 19], [40, 17]]) + L('M-48 13q48 9 96 0', 1.6), [50, 26]);
add('x0quiltsnow', SET_PROPS.x0quilt + p('M-52-34q9-25 32-26q24 0 30 20q-10-5-17 1q-9-6-18 0q-8-5-14 2q-6-2-13 3zM14-34q6-7 17-6q14 1 19 14q-8-4-13 1q-7-6-23-9z', SNOW, 2.2), [64, 62]);
add('x0folded', b(-22, -8, 44, 8, patch, 3, 2.2) + b(-21, -15, 42, 8, '#A9C6E4', 3, 2.2) + b(-17, -23, 34, 9, RED, 3, 2.2) + L('M-9-23v9M-4-23v9', 1.6, '#FFF6E2'), [24, 24], [0, -2, 90, 0]);
add('x0foldquilt', b(-24, -9, 48, 9, patch, 4, 2.2) + b(-23, -17, 46, 9, '#A9C6E4', 4, 2.2) + b(-22, -25, 44, 9, patch, 4, 2.2) + dots([[-12, -20], [2, -21], [14, -20]]), [25, 26], [0, -2, 90, 0]);
// Mikan: one, and a neatly opened peel, which comes off in the shape of a flower.
add('x0mikan', o(0, -9, 11, 9.5, '#F6912E', 2.2) + o(-4, -12, 3, 2, '#FFC27A', 0) + p('M-1-18q7-6 10-1q-5 4-10 1z', '#7CBB6C', 1.6), [13, 20], [0, 4, 110, 0]);
add('x0peel', p('M0-2q-4-12-10-8q-3 5 5 8q-14-3-14 2q2 6 13 2q-3 6 5 6q8 0 6-6q11 4 14-2q0-5-13-2q8-4 5-8q-7-4-11 8z', '#F6912E', 2) + o(0, 0, 3, 2, '#FFE2B8', 1), [20, 10]);
// A cat who has stood in the snow too long.
add('x0snowcat', p('M-27 0q-8-26 12-34q-22-10-16-34l3-17l13 10q15-5 30 0l13-10l3 17q6 24-16 34q20 8 12 34z', SNOW, 2.6) + L('M-15-54q4-5 8 0M7-54q4-5 8 0', 2.4) + p('M-3-47h6l-3 3z', '#F39CA6', 1.4) + L('M-5-41q2.500 3 5 0q2.500 3 5 0', 1.8) + p('M-22-74q4-18 22-18t22 18q-22-8-44 0z', '#3E6FB0', 2.4) + p('M-23-74q23-9 46 0l-1 6q-22-8-44 0z', '#E9575A', 2) + o(0, -79, 4, 4, '#FFCB4D', 1.6) + L('M-16-14q16 8 32 0', 3, '#3E8FC4') + o(0, -9, 3, 3, '#FFCB4D', 1.4), [32, 94]);
// A striped scarf, in the hand, and the same one tied right round a newspaper and whoever's behind it.
const stripes = (d, xs, h) => p(d, RED, 2.2) + xs.map(x => flat(x, h, 6, 9, '#FFF6E2')).join('');
add('x0scarf', stripes('M-26-7h52v11h-52z', [-16, 0, 14], -6) + p('M12 4h12l2 20h-13z', RED, 2.2) + L('M15 24v5M19 24v5M23 24v5', 1.6, RED), [28, 20], [0, -4, 90, 0]);
add('x0scarfon', stripes('M-54-7q54 9 108 0v11q-54 9-108 0z', [-40, -12, 32], -3) + p('M14 3h13l4 30h-14z', RED, 2.2) + flat(16.5, 18, 12, 5, '#FFF6E2') + L('M19 33v6M24 33v6M29 33v6', 1.8, RED) + b(12, -5, 16, 14, '#F0785F', 4, 2.2), [56, 24]);
// The moon, for when it's late.
add('x0moon', o(0, 0, 15, 15, '#FFF3C4', 2) + o(-4, -3, 3, 3, '#F2DFA0', 0) + o(5, 4, 2, 2, '#F2DFA0', 0), [16, 16]);

// ---------- Yes! No! ----------
// Floor at y=0. The counter is as high as a grown-up's waist, which is higher than Yu.
const WOOD = '#D9A566', DARK = '#B98246', PALE = '#EBC48C', GREEN = '#6FB58F';
const planks = (x, y, w, h, n, f) => b(x, y, w, h, f, 2, 2.4) + L(Array.from({ length: n - 1 }, (_, i) => `M${x + 2} ${y + h / n * (i + 1)}h${w - 4}`).join(''), 1.4);
add('x0counter', b(-96, -98, 192, 98, WOOD, 2, 2.6) + b(-88, -84, 176, 76, PALE, 2, 1.8) + L('M-44-84v76M0-84v76M44-84v76', 1.6) + b(-103, -108, 206, 12, DARK, 3, 2.6) + b(-30, -66, 60, 34, GREEN, 4, 2) + say(0, -43, 17, 'みせ', W), [104, 109]);
// The same counter from the shopkeeper's side: shelves, and the cash tin.
add('x0counterback', b(-96, -98, 192, 98, DARK, 2, 2.6) + b(-88, -84, 84, 34, '#8E6234', 1, 1.8) + b(4, -84, 84, 34, '#8E6234', 1, 1.8) + b(-88, -44, 84, 36, '#8E6234', 1, 1.8) + b(4, -44, 84, 36, '#8E6234', 1, 1.8) + b(-80, -66, 22, 15, '#E8604C', 1, 1.6) + b(-54, -72, 16, 21, '#8FB3D9', 1, 1.6) + b(50, -64, 30, 13, '#F4F1EA', 1, 1.6) + b(-103, -108, 206, 12, WOOD, 3, 2.6), [104, 109]);
// What Yu stands on, one thing after another.
const crate = planks(-27, -44, 54, 44, 3, PALE) + L('M-20-44v44M20-44v44', 2.2) + o(-20, -37, 1.4, 1.4, K, 0) + o(20, -37, 1.4, 1.4, K, 0) + o(-20, -7, 1.4, 1.4, K, 0) + o(20, -7, 1.4, 1.4, K, 0);
add('x0crate', crate, [28, 45], [0, -4, 100, 0]);
add('x0cratebits', b(-46, -7, 52, 7, PALE, 1, 2.2) + at(20, -4, 1, b(-24, -7, 48, 8, PALE, 1, 2.2), -9) + at(-6, -12, 1, b(-22, -7, 44, 7, WOOD, 1, 2.2), 7) + at(30, -16, 1, b(-4, -16, 8, 34, WOOD, 1, 2.2), 52), [50, 32]);
add('x0stool', b(-20, -44, 40, 8, WOOD, 3, 2.4) + p('M-15-36l-5 36h6l5-36zM15-36l5 36h-6l-5-36z', DARK, 2.2) + b(-15, -19, 30, 5, DARK, 1, 2), [22, 45], [0, -4, 100, 0]);
add('x0stoolbits', b(-34, -8, 40, 8, WOOD, 3, 2.4) + at(24, -4, 1, b(-20, -3, 40, 6, DARK, 1, 2.2), -12) + at(8, -12, 1, b(-20, -3, 40, 6, DARK, 1, 2.2), 14), [44, 24]);
// Little steps with a rail, made from both. The side is cut from the box, so the nails show.
const step = (x, h) => b(x, -h, 22, h, PALE, 1, 2.2) + b(x - 2, -h - 5, 26, 6, WOOD, 2, 2.2) + o(x + 5, -h / 2, 1.3, 1.3, K, 0) + o(x + 17, -h / 2, 1.3, 1.3, K, 0);
const rail = L('M-32-15v-31M33-46v-32M-32-46L33-78', 4.5, K) + L('M-32-15v-31M33-46v-32M-32-46L33-78', 2, '#E8604C');
add('x0steps', rail + step(-34, 14) + step(-12, 30) + step(10, 46), [38, 80]);
add('x0stepsquilt', rail + step(-34, 14) + step(-12, 30) + step(10, 46) + b(9, -56, 26, 6, '#F39CA6', 3, 2), [38, 80]);
add('x0stepswonky', at(0, 0, 1, rail + step(-34, 14) + step(-12, 30) + step(10, 46), -7), [44, 84]);
// A folding ruler, standing up as tall as Yu, and small enough to hold.
const marks = n => L(Array.from({ length: n }, (_, i) => `M-4 ${-8 - i * 9}h${i % 5 === 4 ? 8 : 4}`).join(''), 1.2);
add('x0rule', b(-4, -112, 8, 112, '#FFD968', 1, 2) + marks(12), [6, 113], [0, -12, 62, 0]);
add('x0rulefold', [0, 1, 2].map(i => at(0, -i * 6, 1, b(-17, -5, 34, 5.5, '#FFD968', 1, 1.6) + L('M-11-5v3M-4-5v3M3-5v3M10-5v3', 1))).join(''), [18, 18], [0, -2, 80, 0]);
add('x0saw', p('M-8-6L40-12l1 7L-8 8z', '#D7DDE3', 2) + L('M-4 8l3-3l3 2l3-3l3 2l3-3l3 2l3-3l3 2l3-3l3 2l3-3l3 2l3-4', 1.2) + p('M-26-12q16-6 20 3v15q-8 6-18 2q-8-6-2-20z', '#E8604C', 2.2) + o(-16, -2, 4, 4, W, 1.6), [42, 14], [-16, 0, 90, 0]);
// Coins: a few, and far too many.
const coin = (x, y) => o(x, y, 7, 3.4, '#FFD968', 1.8) + o(x, y - 1, 3, 1.2, '#E0AC35', 0);
add('x0coins', coin(-9, -3) + coin(8, -3) + coin(0, -8), [17, 12]);
add('x0coinhill', [[-42, 0, 7], [-31, -6, 6], [-20, -12, 5]].map(([a, y, n]) => many(n * 2, i => coin(a + i * ((-a * 2) / (n * 2 - 1)), y - 3 - (i % 2) * 4))).join('') + many(5, i => coin(-16 + i * 8, -24 - (i % 2) * 4)) + coin(-5, -33) + coin(5, -34) + coin(0, -40), [50, 45]);
// A pile of everything in the shop.
add('x0tower', b(-26, -14, 52, 14, '#5B8DBB', 2, 2.4) + b(-22, -25, 46, 11, '#E8604C', 2, 2.4) + L('M-26-4h52M-22-18h46', 1.2) + p('M-20-25q-4-18 20-18t20 18z', '#9AA3AD', 2.4) + b(-24, -29, 48, 5, '#7C858F', 2, 2) + o(0, -55, 14, 13, '#F6A23C', 2.4) + L('M-14-55q14 8 28 0M0-68v26', 1.6), [28, 69]);
add('x0closed', L('M-16-40l16-12l16 12', 1.8) + b(-34, -40, 68, 26, PALE, 3, 2.4) + say(0, -21, 15, 'やすみ'), [36, 53]);
add('x0cushions', [[-34, 0, '#F39CA6'], [0, 0, '#8FB3D9'], [34, 0, '#FFD968'], [-17, -14, GREEN], [17, -14, '#E8604C'], [0, -28, '#C9A3DB']].map(([x, y, f]) => p(`M${x - 21} ${y - 15}q21 4 42 0q-4 8 0 15q-21-3-42 0q4-8 0-15z`, f, 2.2)).join(''), [58, 45]);
// Something large under a cloth, and steps that somebody couldn't stop building.
add('x0undercloth', p('M-44 0q2-40 10-54q20-22 44-32q20-6 28 8q6 40 10 78q-14-6-22 0q-12-6-22 0q-12-6-22 0q-12-6-26 0z', '#F4F1EA', 2.6) + L('M-22-50q-4 24-8 42M6-66q2 30-2 56M26-62q6 26 6 48', 1.6, '#B9B4A8'), [48, 88]);
add('x0stepstall', many(9, i => b(-34 + i * 7.3, -(i + 1) * 18, 11, (i + 1) * 18, PALE, 1, 2.2) + b(-36 + i * 7.3, -(i + 1) * 18 - 4, 15, 5, WOOD, 2, 2)) + L('M-34-24v-30M-34-54L28-196', 5, K) + L('M-34-24v-30M-34-54L28-196', 2.2, '#E8604C'), [40, 166]);

// ---------- One, Two, Cat ----------
// A small gray kitten who turns up in everything Mike counts. Floor at y=0. Much smaller than Mike, with no cap and no collar.
const GRAY = '#AEB4C2', TABBY = '#7E8698', PINK = '#F39CA6';
const kface = (eyes, mouth = 'M-3-25q1.500 2 3 0q1.500 2 3 0') => p('M-17-28q-3-12-2-20l9 6q10-3 20 0l9-6q1 8-2 20q0 14-17 14t-17-14z', GRAY, 2.4) + p('M-16-44l6 4l-5 4zM16-44l-6 4l5 4z', PINK, 0, 'none') + L('M-4-41v5M0-42v6M4-41v5', 2, TABBY) + eyes + p('M-1.800-27.500h3.600l-1.800 2z', PINK, 1) + L(mouth, 1.4) + L('M-15-26l-6-1M-15-23l-6 1M15-26l6-1M15-23l6 1', 1, TABBY);
const open = o(-7, -31, 2.8, 3.6, K, 0) + o(7, -31, 2.8, 3.6, K, 0) + o(-6, -32.500, 1, 1.2, W, 0) + o(8, -32.500, 1, 1.2, W, 0), shut = L('M-10-30q3 2.500 6 0M4-30q3 2.500 6 0', 1.8), glad = L('M-10-29q3-4 6 0M4-29q3-4 6 0', 1.8);
const kbody = p('M12-4q16 2 15-12q-1-7-6-5q-3 2 0 5q1 5-9 3z', GRAY, 2.2) + p('M-12 0q-4-12 3-20h18q7 8 3 20z', GRAY, 2.4) + o(-5, -1.500, 4.5, 3, W, 1.8) + o(5, -1.500, 4.5, 3, W, 1.8);
add('x0kitten', kbody + kface(open), [28, 49]);
add('x0kittenglad', kbody + kface(glad, 'M-4-25q4 6 8 0z'), [28, 49]);
add('x0kittensad', kbody + kface(open + p('M-10-26q-3 5 0 6q3-1 0-6z', '#8ED3F0', 1), 'M-3-23q3-3 6 0'), [28, 49]);
add('x0kittensleep', p('M-24-2q-4-16 12-20q22-5 32 8q5 10-4 14q-20 3-40-2z', GRAY, 2.4) + L('M4-21v6M10-20v6M16-17v5', 2, TABBY) + p('M20-3q-14 6-32 1q-2-5 4-5q14 4 26-2z', GRAY, 2) + `<g transform="translate(-14 15) scale(.9)">${kface(shut)}</g>`, [36, 30]);
add('x0kittenpeek', `<g transform="translate(0 20)">${p('M-17-26q-3-14-2-22l9 6q10-3 20 0l9-6q1 8-2 22z', GRAY, 2.4) + p('M-16-44l6 4l-5 4zM16-44l-6 4l5 4z', PINK, 0, 'none') + L('M-4-41v5M0-42v6M4-41v5', 2, TABBY) + open}</g>`, [20, 29]);
add('x0kittentail', p('M-3 0q-6-18 3-28q6-6 9 0q1 5-5 5q-5 6-1 23z', GRAY, 2.2) + L('M-3-12h6M-1-20h7', 2, TABBY), [10, 31]);
// A fish with a surprised face, lying on its plate, and the empty plate.
const plate = o(0, -3, 27, 5, W, 2.2) + o(0, -4, 18, 2.4, '#DCE6EE', 1.2);
add('x0plate', plate, [28, 9]);
add('x0fishplate', plate + p('M-21-10q10-10 26-7l12-6q-3 7 0 14l-12-5q-16 6-26 4z', '#7FB2D6', 2.2) + o(-13, -11.500, 1.8, 1.8, K, 0) + L('M-5-14q3 4 0 7', 1.5), [28, 21]);
// Ducks, and somebody who isn't one.
const duck = (f, more = '') => p('M-20-4q0-13 16-12q5-1 5-8q0-9 9-9q9 0 9 9q0 4-3 7q8 14-10 16q-20 3-26-3z', f, 2.4) + p('M18-26l9 3l-9 3z', '#F6A23C', 1.8) + o(12, -26, 1.8, 1.8, K, 0) + L('M-10-10q6 6 14 1', 1.8) + more;
add('x0duck', duck('#FFF6E2'), [28, 34]);
add('x0duckb', duck('#C98F5A'), [28, 34]);
add('x0kittenduck', kface(open) + p('M-15-44q3-13 15-13t15 13q-15-6-30 0z', '#FFF6E2', 2.2) + p('M-7-26q7-6 14 0q-7 7-14 0z', '#F6A23C', 1.8) + p('M-14-14h28q6 12-4 14h-20q-10-2-4-14z', '#FFF6E2', 2.2), [22, 58]);
// A big round bush to hide behind, and a pair of very small rubber boots.
add('x0bush', p('M-46 0q-14-16 0-28q-2-22 20-22q10-18 30-10q22-6 26 14q20 6 14 26q6 14-8 20z', '#7CBB6C', 2.6) + L('M-26-22q8 8 16 0M8-36q8 8 16 0M14-12q8 6 14 0M-20-40q6 5 11 0', 1.8, '#4F8F47'), [58, 64]);
// More for Yes! No!: the ball and what fell with it, and the old man's own cap, held in both hands.
add('x0ball', o(0, -14, 14, 13.5, '#F6A23C', 2.4) + L('M-14-14q14 8 28 0M0-27v26', 1.6), [15, 28]);
add('x0spill', b(-44, -9, 46, 9, '#5B8DBB', 2, 2.4) + L('M-44-3h46', 1.2) + at(-22, -9, 1, b(-20, -10, 40, 10, '#E8604C', 2, 2.4) + L('M-20-4h40', 1.2), -6) + at(30, -13, 1, p('M-8-12q-22 2-22 12t22 12z', '#9AA3AD', 2.4) + b(-10, -15, 5, 30, '#7C858F', 2, 2), 0), [48, 26]);
add('x0cap', p('M-22 2q-2-16 14-19q20-3 28 9q4 6-2 10q-20 6-40 0z', '#8B7B52', 2.4) + p('M8 2q12-6 20 0q2 5-6 6q-10 1-14-6z', '#6E6140', 2.2) + L('M-4-16q8 6 8 18', 1.4), [29, 19], [0, -2, 90, 0]);
const kcap = p('M-14-43q2-12 14-12t14 12q-14-5-28 0z', '#3E6FB0', 2.2) + p('M-14-43q14-5 28 0v4q-14-5-28 0z', '#E8604C', 1.8) + o(0, -48, 2.4, 2.4, '#FFD968', 1.2);
add('x0kittencap', kbody + kface(glad, 'M-4-25q4 6 8 0z') + kcap, [28, 56]);
add('x0kittencapup', kbody + kface(open) + kcap, [28, 56]);
add('x0kittencapsleep', p('M-24-2q-4-16 12-20q22-5 32 8q5 10-4 14q-20 3-40-2z', GRAY, 2.4) + L('M4-21v6M10-20v6M16-17v5', 2, TABBY) + p('M20-3q-14 6-32 1q-2-5 4-5q14 4 26-2z', GRAY, 2) + `<g transform="translate(-14 15) scale(.9)">${kface(shut) + kcap}</g>`, [36, 37]);
add('x0twobowls', [-24, 24].map(x => p(`M${x - 17}-13h34q-2 13-10 13h-14q-8 0-10-13z`, x < 0 ? '#E8604C' : '#8FB3D9', 2.2) + o(x, -13, 17, 4, W, 2) + p(`M${x - 10}-14q10-9 20 0z`, '#FFF6E2', 1.6)).join(''), [42, 22]);
add('x0onebowl', p('M-17-13h34q-2 13-10 13h-14q-8 0-10-13z', '#E8604C', 2.2) + o(0, -13, 17, 4, W, 2) + p('M-10-14q10-9 20 0z', '#FFF6E2', 1.6), [18, 22]);

// ---------- Here You Are, Thank You ----------
const APPLE = '#E5483F', LEAF = '#7CBB6C', SOIL = '#8E6234', BARK = '#A9784A';
const apple = (x, y, k = 1) => at(x, y, k, p('M0-17q-5-5-11-1q-7 6-2 16q5 8 13 4q8 4 13-4q5-10-2-16q-6-4-11 1z', APPLE, 2.2 / k) + L('M0-17q0-5 3-8', 1.8 / k) + p('M2-21q5-6 10-2q-4 5-10 2z', LEAF, 1.4 / k) + o(-7, -10, 2, 3.4, '#FF9A8E', 0));
const heartApple = (x, y, k = 1) => apple(x, y, k) + at(x, y, k, p('M3-13q-3-4-5 0q0 3 5 6q5-3 5-6q-2-4-5 0z', '#FFE38A', 1.2)); // one small heart, so that it's clearly the same apple
add('x0apple', heartApple(0, 0), [16, 27], [0, 2, 95, 0]);
// The same apple, cut up so that everybody has a piece.
// Cut the way it's often done in Japan: a wedge with the peel left on as two rabbit ears.
const slice = (x, y, k = 1) => at(x, y, k, p('M-15 0q-2-13 12-16q16-2 20 12q0 5-5 5h-22q-4 0-5-1z', '#FFF3CF', 2) + p('M-12-9q4-7 12-7q10 0 14 7l-10-2l6 9l-12-9q-5 0-10 2z', APPLE, 1.6) + o(-9, -4, 1.2, 1.6, K, 0));
add('x0slices', o(0, -3, 62, 7, W, 2.2) + [[-30, -5], [10, -5], [-12, -17], [26, -17]].map(v => slice(...v)).join(''), [64, 36]);
add('x0slice', slice(0, 0), [19, 18], [0, 3, 90, 0]);
const mound = p('M-24 0q3-12 24-12t24 12z', SOIL, 2.2) + L('M-12-5h4M4-7h5M10-3h4', 1.3);
add('x0mound', mound, [25, 13]);
add('x0sprout', mound + L('M0-11q-1-8 0-14', 2.6, '#4F8F47') + p('M0-24q-10-7-14 0q6 7 14 0zM0-24q9-8 14-1q-6 7-14 1z', LEAF, 1.8), [25, 32]);
add('x0sprouthat', mound + L('M0-11q-1-8 0-14', 2.6, '#4F8F47') + p('M0-24q-10-7-14 0q6 7 14 0zM0-24q9-8 14-1q-6 7-14 1z', LEAF, 1.8) + L('M22-2V-44', 2.4) + p('M-14-42q8-22 36-20q26 2 30 24q-10-7-17-1q-8-8-17-2q-7-7-15-1q-9-6-17 0z', '#FFD968', 2.2), [54, 63]);
add('x0flood', p('M-150 0q20-12 70-8q40-8 80-1q50-8 90 2q40-3 60 7z', '#9BD4EE', 2) + L('M-96-3h26M-20-4h30M60-3h34', 1.6, W), [152, 12]);
const tree = (fruit, k = 1) => at(0, 0, k, p('M-10 0q5-20 3-62h15q-2 40 4 62z', BARK, 2.6) + L('M-1-20v-24M5-30v-18', 1.5) + p('M-52-66q-16-22 6-38q-2-26 26-28q20-18 42 0q28-2 28 24q20 14 6 38q-10 18-34 10q-20 14-38 2q-24 8-36-8z', LEAF, 2.8) + L('M-28-84q8 7 15 0M8-104q8 7 15 0M14-78q8 7 15 0M-14-112q7 6 13 0', 1.8, '#4F8F47') + fruit);
add('x0sapling', tree('', .5), [34, 76]);
add('x0appletree', tree(''), [66, 150]);
add('x0appletreeone', tree(heartApple(-26, -74, .9)), [66, 150]);
add('x0can', p('M-16-22h28v22h-28z', '#8FB3D9', 2.4) + p('M12-12l16-12l4 5l-20 16z', '#8FB3D9', 2.2) + L('M26-28l10 9', 3) + L('M-12-22q12-14 22 0M-16-18q-12 2-10 10q2 6 10 4', 3), [34, 31], [-20, 3, 85, 0]);
add('x0glove', p('M-12 0v-16q0-5 4-5t4 5v-5q1-5 5-4t4 5v5q1-4 5-3t3 5v13z', '#D5DAE0', 2.2) + b(-13, -4, 26, 7, '#8FB3D9', 2, 2) + p('M-12-8q-8-3-9-8q3-5 9 1z', '#D5DAE0', 2), [20, 27], [0, 0, 90, 0]);
// More for Here You Are, Thank You: a hat that somebody sat on, an empty pudding cup, a thirsty plant and a present.
add('x0hatflat', o(0, -5, 40, 6, '#F3DDA4', 2.4) + p('M-20-7q2-9 20-8q18-1 20 8q-20 5-40 0z', '#F3DDA4', 2.2) + L('M-14-10l8 3M4-13l6 5M14-9l-5 2', 1.6) + L('M-20-7q20 5 40 0', 3.6), [41, 5], [34, -5, 78, 0]);
// Water on its way from a can: straight down from a spout at y=-100, or in a small arc from a can that stands on the ground.
const drops = (...d) => d.map(([x, y]) => p(`M${x} ${y - 8}q5 7 0 9q-5-2 0-9z`, '#6DB8E0', 1.4)).join('');
add('x0stream', L('M-4-100q-3 40-5 66M0-100q0 44 1 76M4-100q4 40 7 62', 3, '#6DB8E0') + drops([-7, -18], [2, -8], [12, -22], [-14, -4], [15, -4]), [20, 102]);
add('x0arcwater', L('M0-16q18-16 34 8M0-13q16-12 28 12', 3, '#6DB8E0') + drops([38, 0], [30, 2], [43, -6]), [2, 30]);
// Night outside a museum, and light catching on something beautiful.
add('x0nightpane', b(-27, -96, 54, 96, '#C49A5A', 2, 2.6) + b(-21, -90, 42, 84, '#27305C', 1, 2) + o(7, -68, 8, 8, '#FFE9A8', 1.6) + L('M0-90v84M-21-48h42', 2, '#C49A5A') + [[-11, -76], [-8, -32], [10, -24]].map(([x, y]) => o(x, y, 1.4, 1.4, W, 0)).join(''), [28, 98]);
add('x0gleam', [[0, -12, 12], [26, -30, 8], [-22, -32, 7]].map(([x, y, r]) => p(`M${x} ${y - r}q1.500 ${r - 1.5} ${r} ${r}q${1.5 - r} 1.500-${r} ${r}q-1.500-${r - 1.5}-${r}-${r}q${r - 1.5}-1.500 ${r}-${r}z`, '#FFE38A', 1.6)).join(''), [34, 42]);
add('x0puddingcup', p('M-14-16h28l-5 16h-18z', '#DCE6EE', 2.2) + o(0, -16, 14, 3.4, W, 2) + L('M4-18l12-14', 3) + L('M4-18l12-14', 1.2, '#DCE6EE'), [18, 34]);
add('x0sproutdry', p('M-24 0q3-12 24-12t24 12z', '#C79A63', 2.2) + L('M-12-5l5 3M4-7l6 4M-2-9v5', 1.3) + L('M0-11q-2-12 8-13', 2.6, '#8FA35A') + p('M8-24q-4 8-2 14q7-4 2-14zM8-24q9 1 12 9q-8 2-12-9z', '#B9BF6A', 1.8), [25, 27]);
add('x0canbow', SET_PROPS.x0can + p('M0-36l-12-7v13zM0-36l12-7v13z', '#F39CA6', 2) + o(0, -36, 3, 3, '#F39CA6', 1.8), [34, 46], [-20, 3, 85, 0]);

// ---------- What Color Is It? ----------
// Big pictures in a museum, each in one color, and somebody who sits in front of them. The middle of the floor is y=0.
const COLORS = { red: '#E5483F', blue: '#4C86C6', yellow: '#FFD04A', green: '#5FAE6B', white: '#FFFDF6', black: '#3A3644', pink: '#F6A5B8', orange: '#F6923E' };
const edge = { white: '#B9B4A8', black: '#6C6779' };
const chamBody = (f, line, w = 2.2) => p('M-36-6q-8-22 10-34q20-12 40 0q4-14 20-12q16 4 14 18q-2 10-14 12q-4 14-18 18h-40q-8 2-12-2z', f, w, line) + `<path d="M-34-12q-22-4-22-18q2-14 16-12q10 4 6 13q-6 7-12 1" fill="none" stroke="${line}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="M-34-12q-22-4-22-18q2-14 16-12q10 4 6 13q-6 7-12 1" fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round"/>` + p('M-22-6v8h9v-8M6-6v8h9v-8', f, w, line);
const chamEye = (x = 1) => o(34, -42, 9, 9, W, 2) + o(34 + 3 * x, -42, 4, 4.5, K, 0) + o(35.5 + 3 * x, -44, 1.3, 1.3, W, 0);
for (const [name, c] of Object.entries(COLORS)) {
  add('x0wall' + name, b(-82, -150, 164, 112, '#C49A5A', 3, 2.6) + b(-73, -141, 146, 94, c, 1, 2), [83, 151]);
  add('x0hide' + name, chamBody(c, edge[name] || 'rgba(42,36,51,.22)', 1.6), [60, 56]); // nearly the same as what's behind it
  add('x0cham' + name, chamBody(c, K, 2.4) + chamEye() + L('M36-29q6 3 11-2', 1.8), [60, 56]);
}
// A piece of bare wall, so that a big picture or a window isn't hanging on top of a small portrait.
add('x0bare', b(-38, -113.5, 76, 113.5, '#F6EFE4', 0, 0), [38, 113]);
add('x0barehigh', b(-38, -96, 76, 96, '#F6EFE4', 0, 0), [38, 96]);
add('x0chameyes', chamEye(), [46, 52]);
add('x0wallredeyes', `<g transform="translate(0 -62)">${chamBody(COLORS.red, 'rgba(42,36,51,.22)', 1.6) + chamEye()}</g>`, [60, 118]);
COLORS.gray = '#AEB2BA';
add('x0chamgray', chamBody(COLORS.gray, K, 2.4) + chamEye(-.4) + L('M36-27q6-4 11 0', 1.8), [60, 56]);
// Every color at once: stripes that stay inside the body, because they're drawn in its own shape.
add('x0chamrainbow', chamBody(COLORS.pink, K, 2.4) + [['#E5483F', -25, 20], ['#F6923E', -15, 25], ['#FFD04A', -5, 27], ['#5FAE6B', 5, 24], ['#4C86C6', 14, 20]].map(([c, x, h]) => `<path d="M${x}-9q-3-${h / 2} 2-${h}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`).join('') + chamEye() + L('M36-29q6 4 11-2', 1.8), [60, 56]);
// A power cut. x0dark covers everything; x0darkglow leaves a round pool of warm light around y=-60.
const blackout = hole => `<path fill-rule="evenodd" d="M-320-420H320V160H-320z${hole}" fill="#15131C"/>`;
add('x0dark', blackout(''), [320, 420]);
add('x0darkglow', `<circle cx="0" cy="-60" r="100" fill="#FFD04A" opacity=".28"/>` + blackout('M-100-60a100 100 0 1 0 200 0a100 100 0 1 0-200 0z'), [320, 420]);
add('x0flashlight', b(-22, -12, 26, 12, '#4A4F5C', 3, 2.2) + p('M4-14l12-5v26l-12-5z', '#8FB3D9', 2.2) + L('M16-18v24', 3, '#FFE38A') + L('M-12-12v-3h7v3', 2), [24, 21], [-12, -6, 90, 0]);
add('x0teacup', p('M-12-18h24q0 14-6 18h-12q-6-4-6-18z', '#6F9E8A', 2.2) + o(0, -18, 12, 3.2, '#B9D27A', 2) + L('M-4-26q-3-4 0-7M4-26q-3-4 0-7', 1.5, '#9AA3AD'), [14, 36], [0, 0, 90, 0]);
add('x0teacold', p('M-12-18h24q0 14-6 18h-12q-6-4-6-18z', '#6F9E8A', 2.2) + o(0, -18, 12, 3.2, '#B9D27A', 2), [14, 23], [0, 0, 90, 0]);

// ---------- Delicious! ----------
// A small noodle stall on wheels. The top of its counter is at y=-62, and whoever cooks stands behind it.
add('x0stallback', p('M-84 0v-176M84 0v-176', 'none', 6) + p('M-84 0v-176M84 0v-176', 'none', 2.6, '#C49A5A') + p('M-98-170l14-19h168l14 19z', '#8A4B3A', 2.6) + L('M-60-189l-8 19M-20-189l-3 19M20-189l3 19M60-189l8 19', 1.4), [99, 191]);
add('x0stall', b(-88, -62, 176, 46, '#C49A5A', 2, 2.6) + b(-94, -68, 188, 9, '#E4C08A', 3, 2.4) + L('M-44-58v40M0-58v40M44-58v40', 1.4) + [-56, 56].map(x => o(x, -13, 13, 13, '#6B5A48', 2.4) + L(`M${x - 11}-13h22M${x}-24v22`, 1.6) + o(x, -13, 3, 3, W, 1.6)).join(''), [95, 69]);
// The short curtain hangs in front of the cook's forehead, as it does on a real one. It has no writing.
add('x0noren', [-62, -31, 0, 31, 62].map(x => p(`M${x - 15}-170h30v15q-8 3-15 0t-15 0z`, '#D9483B', 2)).join('') + L('M-82-170h164', 3), [84, 172]);
const wisp = L('M-9-30q-5-6 0-11t0-11M2-31q-5-6 0-11t0-11M13-30q-5-6 0-11t0-11', 1.7, '#9AA3AD');
const bowl = (soup, more = '') => p('M-24-20h48q-1 14-14 18h-20q-13-4-14-18z', '#D9483B', 2.4) + b(-9, -3, 18, 4, '#D9483B', 1, 2) + L('M-18-12q3-4 6 0t6 0t6 0t6 0t6 0t6 0', 1.4, W) + o(0, -20, 24, 6, soup, 2.2) + more;
const noodles = L('M-15-20q5-4 9 0t9 0M-9-18q5-4 9 0t9 0', 2, '#F3D68A') + o(12, -22, 5, 3, '#FFF6E2', 1.4) + o(12, -22, 2, 1.3, '#F39CA6', 0) + p('M-20-22l3-8l8 1l-2 8z', '#3E5B45', 1.4);
add('x0noodles', bowl('#C98A4B', noodles + wisp), [25, 54], [0, -8, 90, 0]);
add('x0emptybowl', bowl('#FFF6E2'), [25, 27], [0, -8, 90, 0]);
add('x0hotnoodles', bowl('#E5322B', noodles + wisp + [[-4, -24, 20], [6, -25, -30]].map(([x, y, r]) => at(x, y, 1, p('M-6 0q6-5 12 1q-6 3-12-1z', '#FF5B3F', 1.3) + L('M6 1l3-2', 1.6, '#4F8F47'), r)).join('')), [25, 54], [0, -8, 90, 0]);
add('x0strangebowl', bowl('#8F7BB5', noodles + p('M-12-22q-1-12 7-14q2-7 7-3q8 1 6 9q5 3 1 9q-10 5-21-1z', '#F6A5B8', 1.8) + p('M10-24l14-26l3 2l-12 26z', '#8FB3D9', 1.6) + o(-16, -26, 4, 4, '#E5483F', 1.5) + L('M-4-42q-4-6 2-10t0-10', 1.8, '#7A9A4E')), [28, 60], [0, -8, 90, 0]);
// Shaved ice, in a glass dish.
add('x0ice', p('M-16-20h32q-2 12-11 15v3h6v2h-22v-2h6v-3q-9-3-11-15z', '#DDF0F8', 2.2) + p('M-17-20q1-10 7-12q1-10 10-11q9 1 10 11q6 2 7 12z', W, 2.2) + p('M-12-29q3-13 12-14q9 1 12 14q-4 5-8 1q-4 5-8 0q-4 4-8-1z', '#E5483F', 1.6) + L('M12-34l12-12', 2.6) + o(25, -47, 3, 4, '#DCE6EE', 1.6), [29, 52], [-14, -2, 90, 0]);
add('x0pepper', p('M-4-26q10-4 12 4q4 14-12 24q-3 1-2-2q6-10 0-18q-3-6 2-8z', '#E5322B', 2.2) + L('M1-26q-1-7 5-9', 3, '#4F8F47'), [14, 38]);
add('x0drop', p('M0-15q9 9 0 15q-9-6 0-15z', '#F2C230', 1.8), [8, 17]);
// Water in a clear pitcher.
add('x0pitcher', p('M-13-38h26l-3 38h-20z', '#EAF5FA', 2.2) + p('M-12-26h24l-2.500 24h-19z', '#7CC0E8', 0) + p('M-13-38h26l-3 38h-20z', 'none', 2.2) + L('M-13-32q-12 2-9 13t12 10', 2.8) + b(-1, -22, 8, 7, '#DDF0F8', 2, 1.2), [26, 40], [-20, -19, 90, 0]);
add('x0oilcan', p('M-15-20h22v20h-22z', '#5FAE6B', 2.2) + p('M-15-20q11-12 22 0z', '#5FAE6B', 2.2) + L('M-4-26l22-10', 3.4) + L('M-15-16q-9 2-8 8q2 5 8 4', 2.6) + p('M-4-15q6 7 0 10q-6-3 0-10z', '#FFD04A', 1.4), [24, 37], [-18, 2, 90, 0]);

// ---------- Big Bench, Small Bench ----------
// An elephant and a mouse. The elephant is far taller than the bench, and sits with its back to nobody: seen from the side, facing right.
const HIDE = '#A9B4C4', EARS = '#C7B3C0';
const elephant = ({ eye = 'open', trunk = 'down', ears = 0, y = 0, blush = 0, shade }) => `<g transform="translate(0 ${y})">` + p('M-62-38q-16-4-14-22', 'none', 7) + p('M-62-38q-16-4-14-22', 'none', 2.6, HIDE)
  + p('M-64 0v-40q-4-52 46-56q34-2 42 30v66h-26v-20h-34v20z', HIDE, 2.8) + L('M-60-3h20M4-3h18', 1.6)
  + p({ down: 'M44-100q20 6 20 34q0 26-2 50q-1 9-9 9t-8-9q3-26 0-44q-4-8-14-10', up: 'M42-104q20 4 30-14q6-14-2-26q-5-7 2-11t13 4q12 20 2 42q-14 26-44 30', out: 'M44-100q16 10 42 8q14-2 18 6t-6 14q-36 10-62-4' }[trunk], HIDE, 2.8)
  + p('M-6-88q-2-38 30-40q32-2 34 32q0 30-30 32q-32 0-34-24z', HIDE, 2.8)
  + p(shade ? 'M6-124q-40-34-92-10q-30 16-36 46q30-14 62-8q36 6 62-2q16-10 4-26z' : ears ? 'M4-122q-34-20-46 4q-8 30 12 46q20 10 34-10z' : 'M4-118q-26-12-36 8q-6 26 6 44q14 14 28-6q6-22 2-46z', EARS, 2.6)
  + (eye === 'open' ? o(34, -102, 3.2, 4.2, K, 0) + o(35.2, -103.6, 1.1, 1.1, W, 0) : eye === 'shut' ? L('M28-101q5 4 11 0', 2.2) : eye === 'glad' ? L('M28-100q5-7 11 0', 2.4) : o(34, -101, 3, 4, K, 0) + L('M27-110l11-3', 2) + p('M38-94q6 9 0 12q-6-3 0-12z', '#9BD4EE', 1.3))
  + (blush ? o(40, -91, 5, 2.6, '#F39CA6', 0) : '') + p('M44-82q8 4 13-3', 'none', 2) + p('M40-80q3 9 12 8q-3-5-4-10z', W, 1.8) + '</g>';
const mouse = ({ eye = 'open', arms = 'down', more = '' }) => L('M-9-4q-14 2-14-7t8-6', 2.4) + p('M-10 0q-3-18 9-20q13 1 11 20z', '#C9A27C', 2) + o(-9, -35, 7, 7.5, '#C9A27C', 2) + o(-9, -35, 4, 4.4, '#F3C5B8', 0) + o(10, -36, 7, 7.5, '#C9A27C', 2) + o(10, -36, 4, 4.4, '#F3C5B8', 0) + p('M-10-24q0-11 11-11q12 1 12 10q-1 8-12 8t-11-7z', '#C9A27C', 2)
  + (eye === 'open' ? o(-3, -26, 1.6, 2.1, K, 0) + o(6, -26, 1.6, 2.1, K, 0) : eye === 'glad' ? L('M-6-26q3-4 6 0M3-26q3-4 6 0', 1.6) : eye === 'shut' ? L('M-6-26q3 2 6 0M3-26q3 2 6 0', 1.6) : L('M-6-29l5 2M9-29l-5 2', 1.5) + o(-3, -25, 1.5, 2, K, 0) + o(6, -25, 1.5, 2, K, 0)) + o(1.5, -22, 1.7, 1.3, '#3B3346', 0) + L('M-1-20q2.5 2 5 0', 1.2)
  + L({ down: 'M-7-13l-4 6M8-13l4 6', up: 'M-7-14l-8-8M8-14l8-8', out: 'M-7-13l-5 5M8-13l11-3' }[arms], 2.6) + o(-4, -1, 4.5, 2.2, '#F3C5B8', 1.4) + o(5, -1, 4.5, 2.2, '#F3C5B8', 1.4) + more;
// Sitting on something: the same head and ears, with the legs out in front. What it sits on is at y=0.
const sitting = a => elephant(a).replace(new RegExp(['M-64 0v-40', 'M-60-3h20'].map(d => `(<path d="${d}[^>]*>)`).join('') + '?'), p('M-66-14q-6-78 44-84q38-2 42 42v42q-10 16-44 16t-42-16z', HIDE, 2.8) + p('M-14-22q30-10 50 0q12 4 10 16t-14 10h-38q-20-2-18-14t10-12z', HIDE, 2.8) + o(44, -6, 8, 11, '#C2CBD7', 2.2));
for (const [n, a] of Object.entries({ x0elephantsit: {}, x0elephantsitglad: { eye: 'glad' }, x0elephantsitsleep: { eye: 'shut', ears: 1 }, x0elephantsitout: { trunk: 'out' } })) add(n, sitting(a), [108, 162]);
for (const [n, a] of Object.entries({ x0elephant: {}, x0elephantglad: { eye: 'glad', trunk: 'up', blush: 1 }, x0elephantsad: { eye: 'sad' }, x0elephantout: { trunk: 'out' }, x0elephantsleep: { eye: 'shut', ears: 1 }, x0elephantears: { ears: 1, trunk: 'out' }, x0elephantshade: { shade: 1, trunk: 'out' } })) add(n, elephant(a), [108, 162]);
for (const [n, a] of Object.entries({ x0mouse: {}, x0mouseglad: { eye: 'glad', arms: 'up' }, x0mousecross: { eye: 'cross' }, x0mousesleep: { eye: 'shut' }, x0mouseout: { arms: 'out' } })) add(n, mouse(a), [24, 44]);
// The bench: as it is, bent by somebody heavy, and broken. Its seat is at y=-34.
const legs = L('M-70-30v30M70-30v30M-70-12h12M58-12h12', 5) ;
add('x0bench', legs + b(-84, -38, 168, 9, '#C49A5A', 3, 2.4), [86, 40]);
add('x0benchbent', L('M-72-32l4 32M72-32l-4 32', 5) + p('M-86-42q86 30 172 0l2 8q-88 32-176 0z', '#C49A5A', 2.4), [90, 44]);
add('x0benchbroken', L('M-72-28l-8 28M72-28l8 28', 5) + p('M-86-36l84 30l-4 8l-84-29zM86-36l-82 30l5 8l80-29z', '#C49A5A', 2.4) + L('M-8-6l5-4l4 5l4-6', 2), [90, 40]);
add('x0smallbench', L('M-16-12v12M16-12v12', 3.4) + b(-21, -16, 42, 5, '#E4C08A', 2, 2), [23, 18]);
add('x0bigbench', L('M-104-44v44M104-44v44M0-44v44', 9) + b(-122, -56, 244, 15, '#A9784A', 4, 2.8) + L('M-110-49h80M10-49h90', 1.4), [124, 58]);
// More for the bench: what they carry, their evening shadows, a cloth, and somebody very tall.
const stick = L('M0 0V-46', 4) + L('M0-1V-45', 2, '#E4C08A') + o(0, -48, 3.6, 5, '#E5483F', 1.6);
const log = (x, y) => `<g transform="translate(${x} ${y})">` + b(-66, -13, 126, 26, '#A9784A', 6, 2.6) + L('M-50-5h40M-20 4h50M8-6h26', 1.5) + o(60, 0, 8, 13, '#E4C08A', 2.4) + o(60, 0, 4, 7, '#F3D9AE', 1.4) + '</g>';
add('x0stick', at(0, 0, 1, stick, 70), [50, 26]);
add('x0log', `<g transform="translate(0 -13)">${log(0, 0)}</g>`, [70, 27]);
add('x0elephantlog', log(72, -72) + elephant({ trunk: 'out' }), [134, 162]);
add('x0mousestick', mouse({ eye: 'cross', arms: 'up', more: at(-22, -30, 1, stick, 90) }), [30, 46]);
const shade = (d, k) => `<path d="${d}" fill="#2A2433" opacity=".26" transform="scale(${k} 1)"/>`;
add('x0shadowbig', shade('M-60 0q20 2 70 2q50 4 92 1q34-3 30-9q-8-7-46-5q-20-6-52-1q-60 1-94 12z', 1), [134, 16]);
add('x0shadowsmall', shade('M-26 0q20 3 60 2q16 1 20-3q-1-4-16-3q-22-3-64 4z', 1), [56, 8]);
add('x0cloth', p('M-34 0q2-18 8-28q14-10 28-4q16-6 26 6q8 14 8 26q-10 5-18 0t-18 1t-18-1t-16 0z', W, 2.4) + L('M-14-24q-4 10-5 18M8-26q2 12 1 20M24-20q3 8 4 14', 1.4, '#B9B4A8'), [38, 38]);
// Only the legs: the rest is somewhere above the picture.
add('x0giraffelegs', [-34, -18, 16, 32].map((x, i) => p(`M${x - 6} 0l${i % 2 ? 1 : -1}-230h13l1 230z`, '#F3C774', 2.6) + b(x - 7, -8, 14, 8, '#6B5A48', 2, 2) + [-40, -78, -120, -160].map((y, j) => p(`M${x - 4} ${y - i * 5}l7-3l2 12l-8 2z`, '#B97B3E', 1.2)).join('')).join(''), [44, 232]);
// At noon there's hardly any shadow. In the evening it reaches right across the hill.
const dusk = (w, h) => `<path d="M-6 0q8 ${h} ${w * .3} ${h * .8}q${w * .5} ${h * .5} ${w * .7}-${h * .6}q${w * .06}-${h * .9}-${w * .2}-${h * 1.1}q-${w * .5}-${h * .4}-${w * .8} ${h * .3}z" fill="#2A2433" opacity=".62"/>`;
add('x0noonbig', `<ellipse cx="0" cy="0" rx="62" ry="5" fill="#2A2433" opacity=".6"/>`, [64, 6]);
add('x0noonsmall', `<ellipse cx="0" cy="0" rx="15" ry="3" fill="#2A2433" opacity=".6"/>`, [16, 4]);
add('x0duskbig', dusk(210, 11), [212, 24]);
add('x0dusksmall', dusk(120, 6), [122, 14]);
// The shadow of somebody tall, over everything.
add('x0shadowtall', `<path d="M-34 0L-6-190h34L26 0z" fill="#2A2433" opacity=".34"/>`, [36, 192]);
// The sea, seen from a hilltop: a strip of blue that lies beyond the grass. It's placed by its lower edge.
add('x0sea', `<rect x="-260" y="-24" width="520" height="26" fill="#4C9FCB"/>` + L('M-260-24H260', 1.6) + L('M-150-14h26M-90-8h34M-20-16h22M40-9h30M96-15h24M140-7h20', 1.5, W) + p('M58-22l2-13l10 13z', W, 1.4) + p('M54-21h20l-4 5h-12z', '#E5483F', 1.4), [260, 36]);

// ---------- Huh? It's Gone! ----------
// Yamada's bag, with a passenger. The tail of a calico cat is white, orange and black.
const catTail = p('M18-34q2-20 14-24q12-2 10 10q-2 8-10 6', 'none', 10) + p('M18-34q2-20 14-24q12-2 10 10q-2 8-10 6', 'none', 5.4, W) + p('M22-50q4-7 10-8', 'none', 5.4, '#F0A04B') + p('M42-50q0 6-10 4', 'none', 5.4, '#3B3346');
const handle = p('M-14-34q2-20 14-20t14 20', 'none', 3.4);
const sack = p('M-28-34h56l4 34h-64z', '#8A6A4C', 2.6) + L('M-30-20h60', 1.8) + b(-5, -24, 10, 8, '#FFD968', 2, 1.8);
add('x0bag', handle + sack, [34, 56], [0, -51, 90, 0]);
add('x0bagtail', catTail + handle + sack, [46, 62], [0, -51, 90, 0]);
add('x0bagpeek', handle + p('M-21-30v-19l7 6h13l7-6v19z', W, 2.2) + p('M-21-49l7 6l-6 6z', '#F0A04B', 1.2) + p('M6-49l-7 6l6 6z', '#3B3346', 1.2) + o(-13, -39, 1.8, 2.6, K, 0) + o(-2, -39, 1.8, 2.6, K, 0) + o(-7.5, -36, 1.4, 1, '#E8604C', 0) + sack, [34, 56], [0, -51, 90, 0]);
add('x0birdhouse', L('M0 0v-70', 7) + L('M0 0v-70', 3, '#C49A5A') + b(-20, -104, 40, 36, '#F3C774', 2, 2.4) + p('M-27-102L0-126l27 24z', '#E5483F', 2.4) + o(0, -90, 7.5, 7.5, '#3B3346', 2) + L('M0-76v5', 3), [28, 127]);
// Things the viewer should see before Yamada does: glasses on top of a head (placed by their middle), a snail that has gone indoors,
// a page of the calendar with Sunday in red, a pair of black shoes, and a bag with nothing in it.
add('x0tears', [[-21, 0], [-19, 12], [21, -3], [23, 9]].map(([x, y]) => p(`M${x} ${y - 9}q6 8 0 11q-6-3 0-11z`, '#8ED3F0', 1.6)).join(''), [28, 14]);
add('x0specs', o(-10, 0, 7.8, 7.8, '#CFEAF6', 2.8) + o(10, 0, 7.8, 7.8, '#CFEAF6', 2.8) + L('M-2.400 0h4.800', 2.8) + L('M-13 2l4-5M7 2l4-5', 1.8, W), [20, 10]);
add('x0snailin', p('M-36 0q-8-3-2-8h74q12 2 8 8z', '#BFE08A', 2.4) + o(2, -42, 37, 37, '#F29A55', 2.8) + p('M6-42q6-7 12 1t-9 15t-25-11t14-26t33 20', 'none', 3, '#B8622A') + p('M-38-34q0-18 15-20q14 2 13 20q-1 17-14 18q-13-2-14-18z', '#3B2A2E', 2.6) + o(-29, -36, 5.5, 6, W, 1.8) + o(-17, -36, 5.5, 6, W, 1.8) + o(-30, -35, 2.4, 2.8, K, 0) + o(-18, -35, 2.4, 2.8, K, 0) + `<g transform="translate(6 -78) rotate(10)">${p('M-20 2q2-14 20-14t20 14q-20-5-40 0z', '#26406E', 2.2) + p('M-20 2q20-5 40 0v5q-20-5-40 0z', '#D2485A', 2) + o(0, -5, 2.6, 2.6, '#FFD15C', 1.2)}</g>` + b(10, -20, 32, 14, '#D2485A', 2, 2) + say(26, -9, 10, '急行', W), [48, 96]);
add('x0sunday', b(-27, -66, 54, 66, W, 2, 2.6) + b(-27, -66, 54, 13, '#E5483F', 2, 2.4) + o(-14, -66, 2.5, 3.5, '#8E97A6', 1.6) + o(14, -66, 2.5, 3.5, '#8E97A6', 1.6) + b(-11, -47, 22, 29, 'none', 0, 4.4).replace(/stroke="[^"]*"/, 'stroke="#E5483F"') + L('M-11-32.500h22', 4.4, '#E5483F') + say(0, -5, 8.5, 'にちようび', '#E5483F'), [29, 71]);
const bigShoe = p('M-17 0q-5-3-3-12q3-15 17-15t18 15q3 9-3 12z', '#2E2A3A', 2.6) + p('M-9-19q9-7 18 0q0 7-9 7t-9-7z', '#4A4560', 1.8) + L('M-6-17l12 4M6-17l-12 4', 1.5, W) + L('M-15-4h30', 1.6, '#6C6779');
add('x0blackshoes', at(-19, 0, 1, bigShoe) + at(19, 0, 1, bigShoe), [41, 29]);
add('x0bagopen', p('M-28-34l-8-15h72l-8 15z', '#6E5238', 2.4) + p('M-26-36l-4-10h60l-4 10z', '#3B2A22', 1.8) + sack.replace('M-30-20h60', 'M-30-16h60'), [38, 51], [0, -47, 90, 0]);

// ---------- I, I, I Like It ----------
// Two sparrows on a wire, side view. They puff up as it gets colder. The wire is at y=0.
add('x0wire', p('M-250-2Q0 8 250-2', 'none', 2.6), [250, 10]);
const sparrow = ({ eye = 'open', k = 1, blush = 0, up = 0, flip = 1, tuft = 0, pant = 0, cap = '#B9784A', wing = '#8A5A3C', belly = '#F4EBDD' }) => `<g transform="scale(${flip} 1)">` + (tuft ? p(`M${4 * k}-${31 * k}q-1-9-10-11q2 5 2 7q-5-2-8 0q4 3 6 8z`, cap, 1.8) : '') + p(`M-14-9l-20 7l3 6l20-5z`, wing, 2) + o(0, -14 * k, 15 * k, 14 * k, belly, 2.4) + p(`M${-13 * k}-${20 * k}q4-${16 * k} ${18 * k}-${14 * k}q${10 * k} 2 ${9 * k} ${12 * k}q-${12 * k}-4-${15 * k} 4q-4 8-${12 * k}-2z`, cap, 2) + (up ? p('M-6-16q-16-6-20-22q16 0 26 14z', wing, 2) : p('M-12-15q4 12 16 7q-2-10-16-7z', wing, 2))
  + (pant ? p(`M${14 * k}-${20 * k}l8-2l-7 5zM${14 * k}-${15.5 * k}l7 3l-8 1z`, '#4A3B33', 1.5) + p('M-4-33q6 8 0 11q-6-3 0-11z', '#8ED3F0', 1.4) : p(`M${14 * k}-${19 * k}l7 3l-7 3z`, '#4A3B33', 1.6)) + o(2 * k, -13 * k, 2.4, 2, '#6B4A36', 0) + (eye === 'open' ? o(8 * k, -17.5 * k, 2, 2.6, K, 0) + o(8.7 * k, -18.6 * k, .7, .7, W, 0) : eye === 'glad' ? L(`M${5 * k}-${17 * k}q3-4 6 0`, 1.8) : L(`M${5 * k}-${17.5 * k}q3 2.5 6 0`, 1.8)) + (blush ? o(9 * k, -13 * k, 3.4, 1.9, '#F39CA6', 0) : '') + L('M-3 0v4M4 0v4', 1.8) + '</g>';
for (const [n, flip, look] of [['x0birda', 1, {}], ['x0birdb', -1, { tuft: 1 }], ['x0birdc', 1, { k: .85, cap: '#6F89A8', wing: '#4D637F', belly: '#F7F0C8' }], ['x0birdd', -1, { k: .85, tuft: 1, cap: '#4A4F5C', wing: '#363A46', belly: '#FFFFFF' }]]) for (const [m, a] of Object.entries({ '': {}, glad: { eye: 'glad' }, shy: { eye: 'shut', blush: 1 }, up: { up: 1 }, round: { k: 1.3 }, roundshy: { k: 1.3, eye: 'glad', blush: 1 }, roundsleep: { k: 1.3, eye: 'shut' }, hot: { pant: 1 } })) if (n < 'x0birdc' || !/round|hot/.test(m)) add(n + m, sparrow({ ...look, ...a, flip }), [36, 46]); // Piko has a tuft of feathers on top; another pair is blue and black
// What the year brings: blossom, red leaves, bare branches, a seed, a firework, a sweet potato, a feather and a very long scarf.
const crown = (a, c) => p('M-10 0q5-20 3-62h15q-2 40 4 62z', BARK, 2.6) + L('M-1-20v-24M5-30v-18', 1.5) + p('M-52-66q-16-22 6-38q-2-26 26-28q20-18 42 0q28-2 28 24q20 14 6 38q-10 18-34 10q-20 14-38 2q-24 8-36-8z', a, 2.8) + [[-34, -88], [-12, -112], [14, -84], [28, -104], [-4, -80], [-24, -68], [8, -124]].map(([x, y]) => o(x, y, 4.5, 3.6, c, 0)).join('');
add('x0cherry', crown('#F8CFDA', '#FFF3F6'), [66, 140]);
add('x0redtree', crown('#E27A3F', '#FFC25A'), [66, 140]);
add('x0baretree', p('M-9 0q5-24 3-60h13q-2 36 4 60z', BARK, 2.6) + L('M-2-58q-6-24-32-38M-14-82l-6-22M4-58q4-28 28-44M16-84q10 0 22-6M1-60q2-26-2-58', 4.5, '#7B5636'), [46, 122]);
add('x0seed', p('M-3-2q3-7 6 0q-1 5-3 5t-3-5z', '#2A2433', 1.2), [5, 9]);
add('x0petalhat', p('M-7-1q7-9 14 0q-7 5-14 0z', '#F8CFDA', 1.6), [9, 8]);
add('x0firework', [...Array(16)].map((_, i) => { const a = i * Math.PI / 8, c = ['#FFD04A', '#F6A5B8', '#8FD0EE'][i % 3], r = i % 2 ? 40 : 54; return L(`M${(Math.cos(a) * 14).toFixed(1)} ${(Math.sin(a) * 14).toFixed(1)}L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`, 3.4, c) + o(Math.cos(a) * (r + 7), Math.sin(a) * (r + 7), 2.6, 2.6, c, 0); }).join(''), [66, 66]);
const potato = p('M-15 0q-7-12-1-24h32q6 12-1 24q-15 7-30 0z', '#8E3F63', 2.3) + p('M-16-24q-1-13 6-17q4 4 8 0q5-5 10 1q9 4 8 16q-16 7-32 0z', '#FFD76B', 2.2) + L('M-7-31q3-3 6-1M4-29q3-2 5 0', 1.4, '#D9A93A');
add('x0potato', potato + L('M-5-49q-4-5 0-10M7-49q-4-5 0-10', 1.6, '#9AA3AD'), [20, 62], [0, -8, 90, 0]);
add('x0potatobit', p('M-12 0q-2-10 8-11q14-2 16 5q-2 7-12 7z', '#FFD76B', 2) + p('M-12 0q-2-10 8-11', 'none', 3, '#8E3F63'), [15, 13]);
const WOOL = '#E5483F';
add('x0feather', p('M-20 1q4-15 22-17q16-2 24 6q-5 3-8 2q-3 6-7 4q-4 5-9 3q-10 6-22 2z', '#FFFDF6', 2) + L('M-31 5q20-8 46-15', 2) + L('M-9-3l2-7M-1-6l3-6M7-8l4-4M-6-3l7 3M3-6l6 3', 1.2, '#B9A58C'), [33, 18]);
add('x0wirehot', p('M-250-16Q0 20 250-16', 'none', 2.6), [250, 18]);
add('x0hotsun', [...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return L(`M${(Math.cos(a) * 32).toFixed(1)} ${(Math.sin(a) * 32).toFixed(1)}L${(Math.cos(a) * (i % 2 ? 42 : 50)).toFixed(1)} ${(Math.sin(a) * (i % 2 ? 42 : 50)).toFixed(1)}`, 4, '#F6923E'); }).join('') + o(0, 0, 26, 26, '#FFE38A', 2.6), [52, 52]);
add('x0shimmer', [-90, -30, 30, 90].map(x => L(`M${x} 0q-8-9 0-18t0-18`, 2.4, '#F6A96B')).join(''), [100, 38]);
add('x0heart', p('M0 0q-15-9-13-18q3-8 13 0q10-8 13 0q2 9-13 18z', '#E8604C', 2), [15, 24]);
add('x0scarfgap', at(-31, 0, 1, sparrow({ k: 1.3 })) + at(31, 0, 1, sparrow({ k: 1.3, flip: -1, tuft: 1 })) + p('M-48-13q14 9 30 5q18 9 36 0q16 4 30-5l2 8q-16 11-33 6q-17 9-34 0q-17 5-33-6z', WOOL, 2.2) + p('M-5-2l-4 20h11l3-19z', WOOL, 2), [68, 60]);
add('x0birdbscarf', p('M8-10q20-2 34 6t30 2', 'none', 9) + p('M8-10q20-2 34 6t30 2', 'none', 5.4, WOOL) + sparrow({ k: 1.15, flip: -1, eye: 'glad', blush: 1, tuft: 1 }) + p('M-13-11q12 7 25 1l2 7q-14 7-28-1z', WOOL, 2), [76, 50]);
add('x0scarfbirds', at(-20, 0, 1, sparrow({ k: 1.3, eye: 'glad', blush: 1 })) + at(20, 0, 1, sparrow({ k: 1.3, eye: 'glad', blush: 1, flip: -1, tuft: 1 })) + p('M-38-13q16 9 38 5q22 4 38-5l2 8q-18 10-40 6q-22 4-40-6z', WOOL, 2.2) + p('M-4-6l-4 20h11l3-19z', WOOL, 2) + L('M-6 14v5M-2 14v5M2 14v5', 1.6), [58, 60]);

// ---------- Good Night, Station ----------
// Lamps and a machine that can be lit or dark, and a dimness that gets deeper with every light that goes out.
const lampPost = (lit, face = '') => (lit ? `<path d="M-14-112l-34 112h96l-34-112z" fill="#FFE38A" opacity=".3"/>` : '') + L('M0 0v-112', 5) + L('M0-2v-110', 2, '#7E8798') + b(-8, -5, 16, 5, '#7E8798', 1, 2) + p('M-15-112h30l-6-14h-18z', lit ? '#FFD04A' : '#6C6779', 2.2) + L('M-10-127h20', 3) + face;
add('x0lampon', lampPost(1), [49, 129]);
add('x0lampoff', lampPost(0), [17, 129]);
// The shy lamp has a small face under its hat: worried while it's on, and asleep once it dares.
add('x0lampshy', lampPost(1, o(-5, -117.5, 1.5, 2, K, 0) + o(5, -117.5, 1.5, 2, K, 0) + L('M-8-122l4-1M8-122l-4-1M-3-113.500q3-2.500 6 0', 1.2) + L('M-24-122q-3 3 0 6M-29-123q-4 4 0 8M24-122q3 3 0 6M29-123q4 4 0 8', 1.6)), [49, 129]);
add('x0lampasleep', lampPost(0, L('M-7-118q2 2 4 0M3-118q2 2 4 0M-2-114q2 1.500 4 0', 1.4, W)), [17, 129]);
// A sky full of stars. Its middle is the middle of the picture, and it leaves room for the sign on the platform.
add('x0stars', [[-124, -76], [-126, -50], [-124, -26], [-98, -80], [-60, -78], [-20, -79], [4, -62], [18, -38], [26, -80], [46, -56], [60, -72], [96, -78], [118, -62], [122, -40], [120, -80], [-96, -26], [-58, -28], [-10, -30]].map(([x, y], i) => (i % 3 ? o(x, y, 1.7, 1.7, '#FFF3C4', 0) : at(x, y, i % 2 ? .6 : .85, p('M0-9l2.6 6l6.4.6l-4.8 4.2l1.4 6.2l-5.6-3.2l-5.6 3.2l1.4-6.2l-4.8-4.2l6.4-.6z', '#FFE38A', 1.2)))).join(''), [142, 90]);
// Somebody rides home on the end of a blanket.
add('x0blanketride', p('M-66-4q22-8 44 0t46-2q22-3 34 4q-4 8-26 7h-76q-20 0-22-9z', '#FBD3B2', 2.4) + checks(-58, -2, 116, 2) + L('M-50-4v6M-20-2v6M36-5v8', 1.5, '#C77F5E') + at(14, -2, .95, kbody + kface(glad, 'M-4-25q4 6 8 0z') + kcap), [68, 58]);
add('x0blankettrail', p('M-66-4q22-8 44 0t46-2q22-3 34-12l8 8q-6 18-34 15h-76q-20 0-22-9z', '#FBD3B2', 2.4) + checks(-58, -3, 112, 2) + L('M-50-4v6M-20-2v6M36-5v8', 1.5, '#C77F5E'), [68, 18]);
add('x0blanketlow', p('M-52 2q-5-18 8-23q20-5 44-2t44 2q13 5 8 23q-14 4-28 0t-24 1t-24-1t-28 0z', '#FBD3B2', 2.4) + checks(-46, -16, 92, 5) + L('M-34-20q-4 9-3 20M-2-21q-2 9 0 20M32-20q4 9 3 20', 1.6, '#C77F5E'), [55, 25]);
// The street after closing time: every front has its shutter down.
add('x0shutters', [-128, -43, 43, 128].map(x => b(x - 41, -94, 82, 94, '#AEB6C2', 1, 2.6) + L([...Array(8)].map((_, i) => `M${x - 39}-${12 + i * 10}h78`).join(''), 1.2, '#7E8798') + b(x - 8, -7, 16, 4, '#5B6473', 1, 1.4)).join(''), [170, 96]);
const railCap = k => at(0, 0, k, p('M-20-6q-2-16 20-17q22 1 20 17q-20-5-40 0z', '#3E6FB0', 2.4) + p('M-20-6q20-5 40 0v5q-20-5-40 0z', '#E8604C', 2) + o(0, -13, 3.4, 3.4, '#FFD968', 1.4) + p('M-15 0q15-7 30 0q-15 7-30 0z', '#2A3A5C', 2));
add('x0railcaps', at(-20, 0, 1, railCap(1)) + at(28, 0, 1, railCap(.7)), [44, 26]);
const machine = (lit, face) => b(-24, -92, 48, 88, lit ? '#4C9FCB' : '#3E5870', 4, 2.6) + b(-18, -85, 36, 42, lit ? '#FFF6D8' : '#4A4F5C', 2, 2) + [-10, 0, 10].map(x => b(x - 3.5, -81, 7, 13, lit ? '#E5483F' : '#6C6779', 2, 1.4) + b(x - 3.5, -62, 7, 13, lit ? '#5FAE6B' : '#6C6779', 2, 1.4)).join('') + b(-15, -22, 30, 11, '#2A2433', 2, 2) + L('M-18-4v4M18-4v4', 4) + face;
add('x0vendon', machine(1, o(-8, -36, 2, 2.6, K, 0) + o(8, -36, 2, 2.6, K, 0) + L('M-4-31q4 3 8 0', 1.7)), [26, 94]);
add('x0vendoff', machine(0, L('M-11-35q3 2.5 6 0M5-35q3 2.5 6 0', 1.8, '#C9CED8')), [26, 94]);
for (const [n, d] of [['x0dima', .22], ['x0dimb', .42], ['x0dimc', .6]]) add(n, `<rect x="-320" y="-420" width="640" height="580" fill="#15131C" opacity="${d}"/>`, [320, 420]);
add('x0blanket', p('M-40 0q-4-24 10-28q30-8 60 0q14 6 10 28q-14 5-26 0t-28 1t-26-1z', '#FBD3B2', 2.4) + checks(-35, -24, 70, 7) + L('M-28-22q-4 10-3 20M-4-27q-2 14 0 26M22-26q4 12 3 24', 1.6, '#C77F5E'), [43, 34]);
add('x0star', p('M0-9l2.6 6l6.4.6l-4.8 4.2l1.4 6.2l-5.6-3.2l-5.6 3.2l1.4-6.2l-4.8-4.2l6.4-.6z', '#FFE38A', 1.4), [10, 10]);

// A wall clock for the times the stories need: the hour hand is the short one.
for (const [n, h, m] of [['late', 0, 5], ['midnight', 0, 30], ['six', 6, 0], ['morning', 9, 0], ['noon', 12, 20]]) { const at = (deg, r) => `${(r * Math.sin(deg * Math.PI / 180)).toFixed(1)} ${(-r * Math.cos(deg * Math.PI / 180)).toFixed(1)}`; add('x0clock' + n, o(0, 0, 40, 40, W, 3) + L('M0-33v5M0 33v-5M33 0h-5M-33 0h5', 2.4) + L(`M0 0L${at(h * 30 + m / 2, 17)}`, 4.4) + L(`M0 0L${at(m * 6, 27)}`, 3) + o(0, 0, 3, 3, K, 0), [42, 42]); }
// An alarm clock at a quarter past eight, ringing.
add('x0alarm', `<g transform="rotate(-9)">${L('M-15 24l-7 10M15 24l7 10', 4.4) + o(-17, -24, 10, 7, '#F2C14E', 2.4) + o(17, -24, 10, 7, '#F2C14E', 2.4) + L('M0-26v-8', 3) + o(0, 0, 28, 28, '#E5483F', 2.8) + o(0, 0, 21, 21, W, 2.2) + L('M0 0L-11 5', 3.4) + L('M0 0L17 0', 2.4) + o(0, 0, 2.4, 2.4, K, 0)}</g>` + L('M-37-24l-8-6M-41-9h-10M37-24l8-6M41-9h10', 2.6), [52, 40]);
// A face that has gone red. Put it over the middle of somebody's head.
add('x0redface', '<ellipse cx="0" cy="0" rx="27" ry="17" fill="#E8362E" opacity=".42"/>', [28, 18]);
// The park in fall and in winter, as a backdrop: the ground begins at y=-40.
const parkIn = ({ sky, far, ground, path, tree, more = '' }) => `<rect x="-330" y="-320" width="660" height="290" fill="${sky}"/>` + p('M-330-40v-26' + many(44, () => 'q7.5-9 15 0') + 'V-40z', far, 1.6) + `<rect x="-330" y="-40" width="660" height="190" fill="${ground}"/>` + L('M-330-40H330', 2) + p('M-50 16Q10-22 24-40h18Q66-12 112 16z', path, 1.6) + [[-142, 1.25], [156, 1.1]].map(([x, k]) => `<g transform="translate(${x} -40) scale(${k})">${tree}</g>`).join('') + more;
add('x0fallpark', parkIn({ sky: '#E9F1F4', far: '#D9A85C', ground: '#DCD3A6', path: '#EBDAB4', tree: crown('#D98A4E', '#F0B45E'), more: [[-90, -14], [-60, 0], [-112, 2], [84, -20], [120, -4], [140, -22], [-130, -20], [60, 4]].map(([x, y], i) => p(`M${x} ${y}q5-6 10 0q-5 5-10 0z`, i % 2 ? '#E27A3F' : '#F0B45E', 1.2)).join('') }), [330, 320]);
add('x0winterpark', parkIn({ sky: '#DCE6EF', far: '#C5D2DC', ground: '#F7FAFC', path: '#E6EDF3', tree: p('M-9 0q5-24 3-60h13q-2 36 4 60z', BARK, 2.6) + L('M-2-58q-6-24-32-38M-14-82l-6-22M4-58q4-28 28-44M16-84q10 0 22-6M1-60q2-26-2-58', 4.5, '#7B5636') + L('M-6-76q-8-12-26-22M8-78q6-14 22-26M19-89q8 0 17-4', 3, W) }), [330, 320]);
// The mouse with both arms up and its eyes wide open.
add('x0mousealarm', mouse({ arms: 'up' }), [26, 46]);
// Food, drinks, and things with a handle on one side stay upright in the hand.
for (const n of ['x0can', 'x0saw', 'x0bagtail', 'x0pitcher', 'x0noodles', 'x0emptybowl', 'x0hotnoodles', 'x0strangebowl', 'x0ice', 'x0teacup', 'x0slices']) SET_HOLDS[n] = 'level';
