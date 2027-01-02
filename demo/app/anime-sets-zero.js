// Props for the anime for people new to Japanese. They join the ones in anime-sets.js, in the same form and already in color. All original.
import { SET_PROPS, SET_GRIPS, SET_DIMS } from './anime-sets.js';
import { K, W, M, p, o, b } from './manga-props.js';
import { bent } from './art.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif">${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`, at = (x, y, k, s, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${s}</g>`;
const BEAR = '#A9744E', SHEET = '#F4F1EA', SHADE = '#E3DED2', RED = '#E8604C', INK = '#2A2433', SNOW = '#FFFFFF';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };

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
