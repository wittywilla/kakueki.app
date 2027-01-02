// Props and places for five easy N5 series: Ten Little Umbrellas, My Left, Your Right, The Color Shop, My Family Is Big and Sunday Is Closed.
// Same form as anime-sets.js. Everything that stands on the floor has the floor at y = 0. All original.
import { K, W, p, o, b } from './manga-props.js';
import * as sets from './anime-sets.js';
const { SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES, SET_HOLDS = {} } = sets; // SET_HOLDS is newer than the rest
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif">${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
// Sizes here are the whole width and height, then where the middle is. SET_DIMS wants half of each.
const add = (name, art, [w, h, cx = 0, cy = 0], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w / 2, h / 2, cx, cy]; if (grip) SET_GRIPS[name] = grip; };
const all = f => flat(-60, -260, 460, 520, f), near = f => `<g transform="translate(-59.500 -6) scale(1.350)">${f}</g>`, floor = (f, line = 152) => flat(-60, line, 460, 110, f) + L(`M-60 ${line}H400`, 2.4);
const INK = '#2A2433', RED = '#D8434E', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2';

// ---------- Ten Little Umbrellas ----------
const CLOTH = { yellow: '#FFD045', blue: '#4F8FD0', black: '#4A4658', green: '#58AE6E', pink: '#F59AB5', clear: '#DDF1F8', stripe: '#FFFFFF', purple: '#9B7CC8', red: RED, orange: '#F2934A', white: '#F7F3EA' };
// Shut, with the tip on the floor and the handle up. `thread` is the red thread somebody tied to a few of the handles.
const shut = (c, k = 1, thread) => `<g transform="scale(${k})">` + L('M0 0v-8', 3.4) + L('M0-62v-14q0-9 7-9t7 8', 4.6, K) + L('M0-62v-14q0-9 7-9t7 8', 1.9, DARKWOOD) + p('M-1.500-6Q-9-30-7-60q7-5 14 0Q9-30 1.500-6z', CLOTH[c], 2.2) + (c === 'stripe' ? many(4, i => L(`M${-6.500 + i * .6} ${-52 + i * 11}h${13 - i * 1.6}`, 3.4, '#4F8FD0')) : '') + L('M-2.500-58Q-4-32 0-10', 1, c === 'black' ? '#8C88A0' : '#00000044') + L('M-7.500-38q8 4 15 0', 1.8) + (thread ? L('M-3-69h6M-3-71.500h6', 2, RED) + L('M3-70q5 3 3 9', 1.6, RED) : '') + '</g>';
// Open. The long shaft keeps the canopy above whoever's holding it.
const DOME = 'M-48 0q4-42 48-42t48 42q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0z';
const open = (c, thread) => L('M0-6v98q0 9 7 9t7-7', 4) + p(DOME, CLOTH[c], 2.8) + (c === 'stripe' ? L('M-41-16q41-22 82 0M-31-28q31-16 62 0', 4, '#4F8FD0') : '') + L('M-16-1q3-30 16-40q13 10 16 40', 1.2, '#00000040') + L('M0-42v-7', 3.6) + (thread ? L('M-3 80h6M-3 83h6', 2.2, RED) + L('M3 82q6 3 4 10', 1.8, RED) : '');
for (const c of Object.keys(CLOTH)) { add('xn5bshut' + c, `<g transform="translate(0 42)">${shut(c)}</g>`, [22, 86, 3, 0], [5, -42, 74, 0]); add('xn5bopen' + c, open(c), [98, 152, 0, 26], [0, 84, 82, -20]); }
add('xn5bshutsmall', `<g transform="translate(0 24)">${shut('yellow', .56)}</g>`, [14, 50, 2, 0], [3, -23, 100, 0]); add('xn5bopensmall', `<g transform="scale(.5)">${open('yellow')}</g>`, [50, 76, 0, 13], [0, 42, 100, -14]);
add('xn5bshutthread', `<g transform="translate(0 42)">${shut('white', 1, 1)}</g>`, [22, 86, 3, 0], [5, -42, 74, 0]); add('xn5bopenthread', open('white', 1), [98, 152, 0, 26], [0, 84, 82, -20]);
// The stand at the station, with a board that always says how many are left.
const ROW = ['small', 'blue', 'black', 'black', 'green', 'pink', 'clear', 'stripe', 'purple', 'red'];
const stand = (list, board, ja) => L('M-70-44h140M-70-8h140', 7) + L('M-70-44h140M-70-8h140', 3.4, '#8FA7B5') + list.map((c, i) => `<g transform="translate(${-63 + i * 14} -5) rotate(${[-3, 2, -2, 3, -1, 2, -3, 1, -2, 3][i % 10]})">${c === 'small' ? shut('yellow', .62) : c === 'thread' ? shut('white', 1, 1) : shut(c)}</g>`).join('') + L('M-71-44V0M71-44V0', 7) + L('M-71-44V-2M71-44V-2', 3.4, '#8FA7B5') + b(-71, -30, 142, 11, '#A9BFCC', 2, 2.2) + b(-34, -37, 68, 24, CREAM, 3, 2.2) + say(0, board.length > 2 ? -20.5 : -20, board.length > 2 ? 13 : 15, `${ja || 'かさ'} ${board}`, INK);
for (const [n, list] of Object.entries({ 10: ROW, 9: ROW.slice(1), 8: ROW.slice(2), 6: ROW.slice(4), 7: [...ROW.slice(4), 'thread'], 3: ['purple', 'red', 'thread'], 2: ['red', 'thread'], 1: ['red'] })) add('xn5bstand' + n, stand(list, n + '本'), [76, 92]);
add('xn5bstand0', stand([], '0本'), [76, 50]);
// The last day: ten again, each with a red thread, and a board that says "please take one".
add('xn5bstandgive', stand(ROW, '', 'どうぞ') + ROW.map((c, i) => `<g transform="translate(${-63 + i * 14} -5)${c === 'small' ? ' scale(.62)' : ''}">${L('M-4-69h8M-4-72h8', 2, RED)}</g>`).join(''), [76, 92]);
add('xn5bthread', o(0, 0, 9, 11, RED, 2.2) + L('M-8-5q8 4 16 0M-9 0q9 4 18 0M-8 5q8 4 16 0', 1.2, '#8E2530') + L('M7 7q12 4 8 14', 2, RED) + b(-7, -14, 14, 4, WOOD, 1, 1.6) + b(-7, 10, 14, 4, WOOD, 1, 1.6), [26, 36, 4, 4], [0, 8, 90, 0]);
// A handle close up, with a name on it in a child's writing.
add('xn5bname', L('M-70 0h96q30 0 30 26t-26 26', 30) + L('M-70 0h96q30 0 30 26t-26 26', 25, '#C98A50') + b(-58, -11, 74, 22, W, 4, 2) + say(-21, 7, 18, 'のぞみ', INK), [88, 62]);
add('xn5bhandle', L('M-70 0h96q30 0 30 26t-26 26', 30) + L('M-70 0h96q30 0 30 26t-26 26', 25, '#C98A50') + many(3, i => L(`M${-34 + i * 7}-14v28`, 4.4, RED)) + L('M-17 12q10 10 4 30M-17 12q16 6 18 24', 3.4, RED), [88, 62]);
// A flower pot with one small flower in it, drooping or well.
add('xn5bnameume', SET_PROPS.xn5bname.replace('のぞみ', 'うめ'), [88, 62]);
// Looking up into an open umbrella: black cloth, the ribs, and a picture somebody small has painted on the inside.
const at = (r, deg) => `${(r * Math.cos(deg * Math.PI / 180)).toFixed(1)} ${(r * Math.sin(deg * Math.PI / 180)).toFixed(1)}`, inside = art => p(`M${at(92, -22.5)}` + many(8, i => `Q${at(76, i * 45)} ${at(92, i * 45 + 22.5)}`) + 'z', '#4A4658', 3) + many(8, i => { const a = i * Math.PI / 4 - Math.PI / 8; return L(`M0 0L${(90 * Math.cos(a)).toFixed(1)} ${(90 * Math.sin(a)).toFixed(1)}`, 2, '#A9A6B8'); }) + art + o(0, 0, 5, 5, '#C9C6D4', 2);
add('xn5binsidesun', inside(`<g transform="translate(0 -4)">` + many(10, i => `<g transform="rotate(${i * 36})">${L('M0-36v-14', 6, '#FFC93D')}</g>`) + o(0, 0, 28, 27, '#FFD75E', 0) + o(-9, -4, 3, 4, INK, 0) + o(10, -4, 3, 4, INK, 0) + L('M-10 8q10 9 21-1', 3.4, INK) + '</g>'), [94, 94]);
add('xn5binsidecat', inside(`<g transform="translate(0 4)">` + p('M-26-16l-3-24l19 12h20l19-12l-3 24q8 30-26 32q-34-2-26-32z', '#F9F3E4', 3, '#F9F3E4') + o(-10, -6, 3, 4, INK, 0) + o(10, -6, 3, 4, INK, 0) + L('M-5 4q5 4 10 0M-30 0l-14-3M-30 6l-14 3M30 0l14-3M30 6l14 3', 3, '#F59AB5') + '</g>'), [94, 94]);
// A painted umbrella held up by its handle, tipped back so that everybody can see the inside.
add('xn5bheldcat', L('M0-30V0q0 9 7 9t7-7', 4.500) + `<g transform="translate(0 -58) scale(.52)">${SET_PROPS.xn5binsidecat}</g>`, [100, 124, 0, -46], [0, -4, 84, 0]);
// Where a small child has written a name: on a label, under the strap of a red umbrella.
add('xn5bnamechild', p('M-90-50Q-60-44-30-50T30-50T90-50V50Q60 44 30 50T-30 50T-90 50z', '#D8434E', 2.6) + L('M-44-48Q-38 0-44 48M46-48Q40 0 46 48', 2, '#A92F3A') + b(-62, -24, 124, 46, '#FFFEFA', 3, 2.4) + `<g transform="rotate(-9 -38 8)">${say(-38, 12, 30, 'の', INK)}</g><g transform="rotate(7 0 4)">${say(1, 8, 36, 'ぞ', INK)}</g><g transform="rotate(-5 40 10)">${say(40, 14, 27, 'み', INK)}</g>`, [182, 102]);
// The end of Mike's tail, going out of the picture.
add('xn5btail', L('M0 0Q20-4 18-24Q16-36 26-40', 14) + L('M0 0Q20-4 18-24Q16-36 26-40', 9, '#FFFFFF') + L('M18-26Q16-36 26-40', 9, '#66525B'), [44, 56, 12, -20]);
add('xn5bglasses', o(-22, 0, 17, 16, '#F2FAFD', 4) + o(22, 0, 17, 16, '#F2FAFD', 4) + L('M-5-2q5-5 10 0M-39-3l-9-7M39-3l9-7', 3.6) + L('M-30-7l7 9M14-7l7 9', 2, '#BFDCE8'), [50, 18]);
add('xn5bflask', b(-9, -40, 18, 40, '#4FA59C', 4, 2.4) + b(-9, -26, 18, 7, '#FFF6E2', 0, 1.4) + b(-7, -50, 14, 11, '#D5DCE3', 3, 2.2), [20, 52, 0, -25], [0, -22, 90, 0]);
add('xn5bpaws', many(6, i => `<g transform="translate(${-75 + i * 30} ${i % 2 ? 5 : -5}) scale(.5 .3)" fill="#7FB4D4"><ellipse cx="0" cy="6" rx="12" ry="9"/><ellipse cx="-13" cy="-6" rx="4" ry="6"/><ellipse cx="-5" cy="-12" rx="4" ry="6"/><ellipse cx="5" cy="-12" rx="4" ry="6"/><ellipse cx="13" cy="-6" rx="4" ry="6"/></g>`), [90, 12]);
add('xn5bball', o(0, -9, 9, 9, '#FFC93D', 2.2) + L('M-8-12q8 6 16 0', 1.4), [20, 20]);
const pot = p('M-15-22h30l-4 22h-22z', '#D9805A', 2.4) + b(-18, -27, 36, 7, '#E89A74', 2, 2.2), bloom = (x, y, c) => many(6, i => `<g transform="translate(${x} ${y}) rotate(${i * 60})">${o(0, -6, 3.600, 5.400, c, 1.6)}</g>`) + o(x, y, 3.600, 3.600, '#F4B53D', 1.6);
add('xn5bflower', L('M0-27Q3-40 0-54', 3.4) + L('M0-27Q3-40 0-54', 1.6, '#58AE6E') + p('M1-38q10-8 14 0q-8 6-14 0z', '#7CC47F', 1.8) + pot + bloom(0, -58, '#FF9DB4'), [38, 70, 0, -35], [0, -10, 90, 0]);

add('xn5bwetflower', L('M0-27Q2-44 12-46', 3.4) + L('M0-27Q2-44 12-46', 1.6, '#58AE6E') + p('M1-36q9 0 12 8q-9 2-12-8z', '#7CC47F', 1.8) + pot + bloom(17, -41, '#F2A9B8'), [26, 60]);

// The lost-and-found corner of a small station: shelves, a window onto the platform, and a clock.
const corner = wet => all('#F7EFDC') + flat(-60, 104, 460, 50, '#E6D3AE') + L('M-60 104H400', 2) + b(18, 22, 96, 66, wet ? '#A9BCC9' : '#CDEBF7', 2, 3) + (wet ? many(26, i => L(`M${24 + (i * 37) % 86} ${27 + (i * 23) % 48}l-3 9`, 1.5, '#F4FAFF')) : o(92, 38, 8, 8, '#FFE08A', 0) + p('M30 52q2-9 10-7q8-8 14 1q8 0 7 7q-16 2-31-1z', W, 0, 'none')) + flat(20, 76, 92, 10, '#8FA7B5') + flat(20, 72, 92, 4, '#FFD15C') + L('M66 22v66', 2.4) + b(12, 88, 108, 6, WOOD, 1, 2.2)
  + b(146, 18, 92, 22, '#3F7E74', 3, 2.4) + say(192, 34, 14, 'わすれもの', W)
  + b(254, 14, 92, 138, DARKWOOD, 1, 2.6) + many(3, r => flat(258, 19 + r * 44, 84, 39, '#F0D2A2') + L(`M254 ${60 + r * 44}h92`, 3)) + b(262, 38, 28, 21, '#DDB07A', 1, 1.8) + say(276, 52, 9, 'くつ', INK) + b(306, 36, 30, 23, '#8FC1E0', 2, 1.8) + say(321, 51, 9, 'ほん', INK) + o(276, 99, 15, 4, '#F6E0B0', 1.8) + p('M268 98q0-12 8-12t8 12z', '#F6E0B0', 1.8) + p('M310 90q9-10 18 0', 'none', 2) + b(305, 89, 28, 14, '#E8806C', 3, 1.8) + b(264, 127, 66, 20, '#A9D0B4', 1, 1.8) + say(297, 141, 9, 'てぶくろ', INK);
// The park when it pours: one gray sky, no sun, no lamp post.
const wetPark = all('#B4C0CA') + [[60, 22, 62, 17], [150, 12, 70, 16], [262, 24, 72, 19]].map(([x, y, w, h]) => o(x, y, w, h, '#94A2AF', 0)).join('') + p('M-60 118Q20 96 110 112T300 104T400 112V160H-60z', '#86A883', 2) + [[22, 1], [312, 1.1]].map(([x, k]) => `<g transform="translate(${x} 150) scale(${k})">${L('M0 0V-50', 11) + L('M0 0V-50', 6.500, '#7C6153')}${p('M-34-46Q-50-64-34-78Q-30-102-4-100Q24-106 32-82Q48-66 32-48Q14-34-4-42Q-22-34-34-46z', '#6C9570', 2.600)}</g>`).join('');
SET_PLACES.xn5bparkrain = wide => wide ? wetPark + floor('#8FB488') + [[70, 176], [236, 184], [150, 192]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="4" fill="#B9CBD6"/>`).join('') : near(wetPark);
SET_PLACES.xn5bcorner = wide => wide ? corner() + floor('#CDB48C') : near(corner()); SET_PLACES.xn5bcornerwet = wide => wide ? corner(1) + floor('#CDB48C') : near(corner(1));
// The same corner after the last train, with one lamp on, and the front of the station on a wet night.
const late = wet => corner(wet).replaceAll('#A9BCC9', '#2E3468').replaceAll('#CDEBF7', '#2E3468').replaceAll('#F7EFDC', '#C9BFD0').replaceAll('#E6D3AE', '#B5A2A6');
SET_PLACES.xn5bcornerlate = wide => wide ? late(1) + floor('#9C8888') : near(late(1));
const front = lit => all(lit ? '#D5E0E6' : '#2E3468') + b(40, 40, 260, 112, lit ? '#F3E3C4' : '#8F84A0', 0, 2.8) + p('M22 44L170-16L318 44z', lit ? '#4F7FA0' : '#3A4C78', 2.8) + b(118, 20, 104, 24, W, 3, 2.4) + say(170, 38, 16, 'えき', INK) + b(130, 66, 80, 86, lit ? '#FFF3D2' : '#FFE9A0', 0, 2.6) + L('M170 66v86', 2.2) + b(58, 72, 48, 38, lit ? '#CDEBF7' : '#FFE9A0', 2, 2.4) + b(234, 72, 48, 38, lit ? '#CDEBF7' : '#55527A', 2, 2.4) + L('M82 72v38M258 72v38', 1.8);
SET_PLACES.xn5bfront = wide => wide ? front(1) + floor('#C9C4BC') : near(front(1)); SET_PLACES.xn5bfrontnight = wide => wide ? front() + floor('#5A5878') : near(front());

// ---------- Sunday Is Closed ----------
// One street corner with a shop or public building that's shut: its name, a shut door, and the same kind of paper on it.
const ruby = (x, y, size, parts, fill = INK) => { const w = parts.map(([t]) => [...t].length * size), from = x - w.reduce((a, c) => a + c, 0) / 2; let at = from; return parts.map(([t, r], i) => { const c = at + w[i] / 2; at += w[i]; return say(c, y, size, t, fill) + (r ? say(c, y - size * .98, size * .44, r, fill) : ''); }).join(''); };
const REST = [['休', 'やす'], ['み', '']], DAYS = { mon: ['月', 'げつ'], tue: ['火', 'か'], wed: ['水', 'すい'], thu: ['木', 'もく'], fri: ['金', 'きん'], sat: ['土', 'ど'], sun: ['日', 'にち'] };
const paper = (d, more) => b(-38, -46, 76, 92, CREAM, 2, 2.2) + o(0, -39, 2.4, 2.4, RED, 1.4) + ruby(0, -12, 16, [DAYS[d], ['曜', 'よう'], ['日', 'び'], [more ? '' : 'は', '']]) + (more ? ruby(0, 11, 13, [['午', 'ご'], ['後', 'ご'], ['は', '']]) : '') + ruby(0, more ? 37 : 30, more ? 17 : 24, REST, RED);
for (const d of Object.keys(DAYS)) add('xn5bsign' + d, paper(d, d === 'thu'), [76, 92]);
// The barber takes two days off.
add('xn5bsigntue', b(-38, -46, 76, 92, CREAM, 2, 2.2) + o(0, -42.5, 2, 2, RED, 1.2) + ruby(0, -18, 14, [DAYS.mon, ['曜', 'よう'], ['日', 'び']]) + ruby(2, 4, 14, [DAYS.tue, ['曜', 'よう'], ['日', 'び'], ['は', '']]) + ruby(0, 36, 19, REST, RED), [76, 92]);
// The post office has the whole weekend off.
add('xn5bsignsat', b(-38, -46, 76, 92, CREAM, 2, 2.2) + o(0, -42.5, 2, 2, RED, 1.2) + ruby(0, -18, 14, [DAYS.sat, ['曜', 'よう'], ['日', 'び']]) + ruby(2, 4, 14, [DAYS.sun, ['曜', 'よう'], ['日', 'び'], ['は', '']]) + ruby(0, 36, 19, REST, RED), [76, 92]);
const shutter = (x, w, c, y = 62) => b(x, y, w, 152 - y, c, 0, 2.6) + many(Math.floor((152 - y) / 11) - 1, i => L(`M${x + 2} ${y + 11 + i * 11}h${w - 4}`, 1.4)), notice = (x, y) => b(x - 11, y - 15, 22, 30, CREAM, 1, 1.8) + L(`M${x - 6} ${y - 6}h12M${x - 6} ${y}h12`, 1.4) + L(`M${x - 7} ${y + 8}h14`, 2.4, RED);
const building = (wall, roof, sign, name, more) => all('#CFE8F3') + `<g fill="#fff">${o(60, 24, 22, 8, '#fff', 0)}${o(80, 20, 16, 8, '#fff', 0)}</g>` + b(70, 34, 230, 118, wall, 0, 2.8) + b(62, 26, 246, 12, roof, 2, 2.6) + b(110, 41, 150, 25, sign, 3, 2.4) + ruby(185, 61, 13, name, '#fff') + more;
const SHOPS = {
  museum: () => building('#EFE6D6', '#8C7B96', '#6E5C7C', [['美', 'び'], ['術', 'じゅつ'], ['館', 'かん']], many(4, i => b([84, 126, 232, 274][i], 68, 12, 84, W, 1, 2.2)) + b(152, 80, 66, 72, '#B98A62', 0, 2.6) + L('M185 80v72', 2) + notice(185, 110)),
  barber: () => building('#F6E3DA', '#4F7FA0', '#3E6E90', [['とこや', '']], shutter(150, 92, '#C9D3DA', 70) + notice(196, 106) + b(92, 74, 40, 50, '#BFE0EE', 2, 2.4) + b(262, 72, 14, 52, W, 5, 2.2) + `<path d="M263 84l12-9v9l-12 9zM263 108l12-9v9l-12 9z" fill="${RED}"/><path d="M263 96l12-9v9l-12 9zM263 120l12-9v9l-12 9z" fill="#3A66A8"/>` + b(260, 66, 18, 7, '#8D96A0', 2, 2) + b(260, 122, 18, 7, '#8D96A0', 2, 2)),
  market: () => building('#DCE9EC', '#3E8A94', '#2F717C', [['魚', 'さかな'], ['や', '']], shutter(92, 186, '#B9CBD0', 70) + notice(185, 108) + many(3, i => b(84 + i * 24, 136, 22, 16, '#F2F6F7', 2, 2))),
  clinic: () => building('#F4F8F6', '#7FB8A4', '#4E947F', [['クリニック', '']], b(152, 72, 66, 80, '#CDE9E2', 0, 2.6) + L('M185 72v80', 2) + notice(185, 108) + b(92, 78, 42, 34, '#BFE0EE', 2, 2.4) + b(236, 78, 42, 34, '#BFE0EE', 2, 2.4)),
  bath: () => building('#EFE3CF', '#54606E', '#3F4A58', [['おふろや', '']], b(144, 70, 82, 82, '#C79A68', 0, 2.6) + L('M185 70v82M144 96h82', 2) + b(138, 68, 94, 5, '#8A5A33', 1, 2) + [0, 1, 2].map(i => b(141 + i * 30, 72, 28, 26, '#2F4A7C', 0, 2)).join('') + say(185, 92, 19, 'ゆ', W) + notice(185, 126) + b(252, 4, 20, 34, '#9AA3AC', 0, 2.4)),
  bank: () => building('#F3DDD2', '#C2504A', '#B03F3A', [['ゆうびんきょく', '']], b(152, 72, 66, 80, '#CFE4EE', 0, 2.6) + L('M185 72v80', 2) + notice(185, 108) + b(92, 78, 42, 34, '#BFE0EE', 2, 2.4)),
};
for (const [n, f] of Object.entries(SHOPS)) SET_PLACES['xn5bat' + n] = wide => wide ? f() + floor('#CBC6BD') : near(f());
// What people give Maimai, and the inside of a shell that's bigger than it should be.
const face = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${L('M-5-8C-7-18-9-22-10-27M5-8C7-18 9-22 11-26', 3, '#8DBB5E')}${o(-10, -30, 5, 5, W, 1.8)}${o(11, -29, 5, 5, W, 1.8)}${o(-9, -31, 1.8, 2, K, 0)}${o(12, -30, 1.8, 2, K, 0)}${o(0, 0, 11, 11, '#BFE08A', 2)}${L('M-4 3q4 4 8 0', 1.8)}</g>`;
add('xn5bdrawing', b(-46, -60, 92, 120, '#FFFDF6', 1, 2.4) + face(0, 14, 1.9) + L('M-36 48h30', 1.4, '#B9B2A6'), [92, 120], [0, 54, 50, 0]);
add('xn5bpad', b(-15, -20, 30, 40, CREAM, 2, 2) + b(-15, -22, 30, 6, '#6E5C7C', 1, 1.8), [30, 42], [0, 14, 90, 0]);
add('xn5bchair', b(-17, -58, 34, 26, RED, 7, 2.6) + b(-21, -30, 42, 11, RED, 5, 2.6) + b(-26, -38, 7, 14, '#8D96A0', 3, 2) + b(19, -38, 7, 14, '#8D96A0', 3, 2) + b(-4, -20, 8, 14, '#B9C2CA', 0, 2.2) + o(0, -4, 17, 4, '#B9C2CA', 2.2), [54, 60, 0, -29], [0, -4, 50, 0]);
add('xn5bplate', o(0, 0, 46, 20, '#F4F8FA', 2.6) + o(0, -1, 32, 12, '#DCEBF2', 1.6) + p('M-18-1q12-11 26 0l8-6v12l-8-6q-14 11-26 0z', '#4E86B5', 1.8) + o(-9, -3, 1.3, 1.3, K, 0), [92, 40], [0, 16, 60, 0]);
add('xn5brod', L('M-8 8L66-64', 3.4, '#8A5A33') + L('M66-64C70-46 69-34 70-14', 1.2), [80, 74, 31, -28], [0, 0, 60, 0]);
// The same rod standing straight up, with its line hanging down into the river.
add('xn5brodup', L('M0 8L20-82', 3.4, '#8A5A33') + L('M20-82Q60-84 72-50T84 26', 1.2), [90, 112, 40, -36]);
add('xn5bscissors', L('M-3 2L7-24M3 2L-7-24', 3, '#8D96A0') + o(-7, 8, 6, 6, 'none', 2.8) + o(7, 8, 6, 6, 'none', 2.8), [28, 40, 0, -5], [0, 8, 80, 0]);
add('xn5bclock', o(0, -20, 20, 20, CREAM, 3) + many(12, i => { const a = i * Math.PI / 6; return L(`M${(Math.sin(a) * 15).toFixed(1)} ${(-20 - Math.cos(a) * 15).toFixed(1)}l${(Math.sin(a) * 2).toFixed(1)} ${(-Math.cos(a) * 2).toFixed(1)}`, 1.4); }) + L('M0-20V-31M0-20V-12', 2.4) + o(0, -20, 1.8, 1.8, RED, 0), [42, 42, 0, -20], [0, -2, 80, 0]);
add('xn5bhair', p('M-5 0Q-9-12 4-22', 'none', 2.6, INK), [16, 24]);
add('xn5bwoolhat', p('M-22 10Q-24-20 0-22T22 10z', '#D5503F', 2.6) + b(-25, 6, 50, 12, '#F2C7A0', 5, 2.4) + o(0, -25, 7, 6.500, '#FFF3DC', 2.2), [52, 52, 0, -6], [0, 10, 60, 0]);
add('xn5bcloth', p('M-18-10Q-6-16 4-10T20-8Q16 4 20 14Q8 10 0 16T-20 12Q-14 0-18-10z', '#F6D98A', 2.4) + L('M-10-4Q0 0 10-4M-10 6Q0 10 10 5', 1.4, '#C9A24E'), [42, 34], [0, 0, 60, 0]);
// The picture at the museum: nothing but sky.
add('xn5bbigpic', b(-94, -58, 188, 108, '#B98A4A', 1, 3) + b(-86, -50, 172, 92, '#4F8FD0', 0, 2) + o(-40, -18, 34, 11, '#BFE0F7', 0) + o(-22, -24, 22, 10, '#DDF0FB', 0) + o(44, 8, 36, 10, '#A4D0F0', 0) + o(58, 2, 20, 9, '#DDF0FB', 0) + flat(-86, 24, 172, 17, '#2F6CB0'), [190, 110, 0, -4]);
add('xn5blonghair', p('M0 0C-8-16 8-30-2-46C-6-54 4-60 10-56', 'none', 3.6, INK), [24, 60]);
add('xn5blineend', L('M-4-60C4-40-6-20 2 8C6 22-4 30-2 38', 1.6), [20, 100]);
add('xn5bbandage', b(-24, -12, 48, 22, W, 6, 2.4) + L('M-12-11l6 20M4-11l6 20', 1.6, '#C9BFB0') + p('M18-8l14-8M18-6l15 4', 'none', 3, W) + L('M18-8l14-8M18-6l15 4', 1.6), [60, 26]);
add('xn5bpigeon', L('M-3-8v8M5-8v8', 2, '#D86A50') + p('M-26-16Q-14-30 4-28Q8-44 18-42Q26-40 24-30Q22-8 2-7Q-12-7-26-16z', '#9FA8B8', 2.4) + p('M-22-17Q-6-26 8-20Q0-10-12-11z', '#7C8699', 2) + p('M25-36l8 3l-8 2z', '#E9B44C', 1.6) + L('M9-28q7 4 15-1', 3, '#5FA08C') + o(19, -36, 1.6, 1.8, K, 0), [60, 46]);

// ---------- My Left, Your Right ----------
// A street where every house is the same: cream walls, a blue roof, one window, one door.
const house = (x, door = '#C9A06A', k = 1, more = '') => `<g transform="translate(${x} 152) scale(${k})">` + b(-52, -84, 104, 84, '#F7E8CC', 0, 2.6) + p('M-64-82L0-124L64-82z', '#5A8FB8', 2.8) + b(-40, -60, 34, 30, '#CDEBF7', 2, 2.4) + L('M-23-60v30M-40-45h34', 1.6) + b(8, -62, 30, 62, door, 2, 2.6) + o(32, -30, 2, 2, K, 0) + b(42, -46, 8, 14, '#D8434E', 1, 1.8) + more + '</g>';
const lawn = all('#D3ECF6') + o(70, 26, 26, 9, '#fff', 0) + o(262, 18, 30, 9, '#fff', 0) + flat(-60, 128, 460, 30, '#A9D18E') + L('M-60 128H400', 1.6, '#7FAE66');
const two = () => lawn + house(44, '#C9A06A') + house(296, '#C9A06A'), three = (...c) => lawn + house(50, c[0], .92) + house(170, c[1], .92) + house(290, c[2], .92);
const road = '#D9D2C4', PLAIN = '#C9A06A';
SET_PLACES.xn5btwo = wide => wide ? two() + floor(road) : near(two());
SET_PLACES.xn5brow = wide => wide ? three(PLAIN, PLAIN, PLAIN) + floor(road) : near(three(PLAIN, PLAIN, PLAIN));
const DOORS = { plain: PLAIN, red: '#D8434E', blue: '#3F78B5', yellow: '#F0BE3C', green: '#4F9A5B' };
const one = (c, more) => lawn + house(206, c, 1.28, more), print = (x, y, c) => `<g transform="translate(${x} ${y}) scale(.5)">${o(0, 0, 5, 5, c, 0)}${many(4, i => o(-6 + i * 4, -8 - (i % 3 ? 2 : 0), 1.7, 3.4, c, 0))}${o(8, -1, 3.4, 1.7, c, 0)}</g>`;
for (const [n, c] of Object.entries(DOORS)) SET_PLACES['xn5bdoor' + n] = wide => wide ? one(c) + floor(road) : near(one(c));
// The same door, open: a warm hall inside, and the door itself turned out toward us.
SET_PLACES.xn5bdooropen = wide => { const s = one(PLAIN, b(8, -62, 30, 62, '#6A4E45', 2, 2.6) + flat(10, -12, 26, 11, '#B98A5C') + p('M8-62L-5-67V5L8 0z', PLAIN, 2.4) + o(-2, -28, 1.6, 2, K, 0)); return wide ? s + floor(road) : near(s); };
SET_PLACES.xn5bdoorhands = wide => { const s = one(DOORS.red, print(17, -42, DOORS.yellow) + print(28, -36, DOORS.blue) + print(18, -22, DOORS.green)); return wide ? s + floor(road) : near(s); };
SET_PLACES.xn5bflaghouse = wide => { const s = one(PLAIN, L('M44-50V-98', 2.4, '#8A5A33') + p('M44-98l24 8l-24 8z', '#F0BE3C', 2)); return wide ? s + floor(road) : near(s); };
add('xn5bletter', b(-20, -14, 40, 28, '#FFFDF6', 2, 2.2) + L('M-20-14L0 2L20-14', 1.8) + o(0, 2, 4, 4, RED, 1.6), [40, 28], [0, 10, 70, 0]);
add('xn5bletterfront', b(-60, -40, 120, 80, '#FFFDF6', 3, 2.6) + b(40, -34, 14, 18, '#9CC9E8', 0, 1.6) + ruby(-4, 14, 18, [['右', 'みぎ'], ['の', ''], ['うち', ''], ['へ', '']]) + `<g fill="#A9C4D6" opacity=".7">${o(-34, -22, 12, 6, '#A9C4D6', 0)}${o(-16, -26, 9, 5, '#A9C4D6', 0)}</g>`, [120, 80]);
add('xn5bletterback', b(-60, -40, 120, 80, '#FFFDF6', 3, 2.6) + L('M-60-40L0 8L60-40', 2.2) + o(0, 8, 9, 9, RED, 2) + p('M-3 8q-5-8 3-8q8 0 3 8q5 6-3 7q-8-1-3-7z', '#F7B6C2', 1.2) + o(0, 8, 1.8, 1.8, '#F0BE3C', 0), [120, 80]);
// Arrows that show whose right or left it is. The letter at the end is the way it points on the screen.
for (const [name, word, r, c] of [['migi', '右', 'みぎ', '#3C8C5A'], ['hidari', '左', 'ひだり', '#C9652A']]) { add('xn5b' + name + 'r', p('M-36-16H10V-28L42 0L10 28V16H-36z', c, 2.6) + ruby(-8, 12, 18, [[word, r]], W), [80, 58]); add('xn5b' + name + 'l', p('M36-16H-10V-28L-42 0L-10 28V16H36z', c, 2.6) + ruby(8, 12, 18, [[word, r]], W), [80, 58]); }
add('xn5btree', b(-9, -44, 18, 44, '#9A6B42', 2, 2.6) + p('M-38-52Q-50-84-22-96Q-16-124 10-116Q40-118 40-88Q54-62 30-48Q0-36-38-52z', '#7DB46C', 2.8) + L('M-14-78q8 6 14 0M10-62q8 6 14 0', 1.8), [100, 120]);
add('xn5bbigtree', b(-16, -66, 32, 66, '#9A6B42', 2, 2.8) + p('M-52-60Q-72-104-36-122Q-24-156 14-146Q56-148 56-110Q74-76 42-58Q0-44-52-60z', '#7DB46C', 2.8) + L('M-20-98q10 8 18 0M14-78q10 8 18 0', 2), [140, 150]);
for (const [n, c] of [['', RED], ['green', '#4F9A5B'], ['yellow', '#F0BE3C']]) {
  add('xn5bpaint' + n, p('M-15-26H15L12 0H-12z', '#B9C2CA', 2.4) + o(0, -26, 15, 5, c, 2.2) + p('M-10-24q2 12 5 12q2 0 1-10', c, 1.6) + L('M-15-26Q0-46 15-26', 1.6), [32, 42]);
  add('xn5bbrush' + n, b(-3, -4, 6, 26, '#DDAA70', 3, 2) + b(-8, -14, 16, 11, '#B9C2CA', 1, 2) + p('M-8-14V-26Q0-32 8-26V-14z', c, 2), [18, 52, 0, -4], [0, 14, 80, 0]);
}
add('xn5bdrawnletter', b(-44, -32, 88, 64, '#FFFDF6', 2, 2.4) + o(-14, -4, 12, 12, '#8A5A3A', 2) + p('M-26-6q12 26 24 0q2 22-12 22q-14 0-12-22z', W, 1.8) + o(-18, -6, 1.5, 1.5, K, 0) + o(-10, -6, 1.5, 1.5, K, 0) + p('M20 4q-12-10-5-15q5-2 5 4q0-6 5-4q7 5-5 15z', RED, 1.6) + L('M6 16h26M6 22h18', 1.6, '#7B7480'), [88, 64]);
const map = b(-50, -36, 100, 72, '#FFFDF6', 2, 2.4) + L('M-36 26V-10H19.5', 3.4, '#E08A3C') + b(-43, 20, 14, 12, '#9CC9E8', 1, 1.6) + many(3, i => b(-22 + i * 18, -4, 11, 10, '#F7E8CC', 0, 1.4) + p(`M${-24 + i * 18}-4l7.500-6l7.500 6z`, '#5A8FB8', 1.4)) + p('M19.500-29l3 7h7l-6 4l2.500 7l-6.500-4l-6.500 4l2.500-7l-6-4h7z', '#F0BE3C', 1.4);
add('xn5bmap', map, [100, 72]); add('xn5bmapdown', `<g transform="rotate(180)">${map}</g>`, [100, 72]);
add('xn5bpinkprint', print(0, 4, '#F49AB4').replace('scale(.5)', 'scale(1.4)'), [30, 30]);
const pinks = (x, y, c) => many(5, i => o(x + 5 * Math.cos(i * 1.257), y + 5 * Math.sin(i * 1.257), 3.6, 3.6, c, 1.4)) + o(x, y, 2.8, 2.8, '#F0BE3C', 1.2);
add('xn5bpot', L('M0-26V-44M0-34q8-2 10-8', 2.4, '#5E9A4E') + pinks(0, -50, '#F49AB4') + p('M-16-26H16L12 0H-12z', '#C8704A', 2.4) + b(-18, -30, 36, 7, '#D98660', 1, 2.2), [40, 60]);
add('xn5bbrokenpot', o(0, -3, 26, 6, '#7A5A40', 1.8) + p('M-24-2L-20-22L-8-18L-10-1z', '#C8704A', 2.2) + p('M8-1L12-16L24-10L22 0z', '#C8704A', 2.2) + L('M-6-6Q4-18 20-16', 2.2, '#5E9A4E') + pinks(22, -20, '#F49AB4'), [60, 34]);
SET_PLACES.xn5bcrossing = wide => { const s = lawn + house(20, PLAIN, .8) + flat(150, 128, 60, 30, road) + L('M150 128V152M210 128V152', 1.6); return wide ? s + floor(road) : near(s); };

// ---------- The Color Shop ----------
// Every color is in a jar on the wall. The one place on the shelf with no jar is where gray used to be.
const DYE = { red: '#D8434E', orange: '#F08A3C', yellow: '#F4C93E', green: '#5AA766', blue: '#3F7FC4', sky: '#8CCBEA', purple: '#9068BE', pink: '#F49AB4', brown: '#9A6A48', white: '#FFFFFF', black: '#3A3648', gray: '#9FA3B2' };
const jar = (c, k = 1) => `<g transform="scale(${k})">` + p('M-15-34Q-20-30-20-22V-5Q-20 0-14 0H14Q20 0 20-5V-22Q20-30 15-34z', '#F3FAFC', 2.4) + (c ? p('M-17-22Q-8-26 0-22T17-22V-6Q17-3 13-3H-13Q-17-3-17-6z', DYE[c], 1.2) : '') + b(-15, -42, 30, 9, DARKWOOD, 2, 2.2) + L('M-13-17v8', 2.4, '#FFFFFF') + '</g>';
for (const c of [...Object.keys(DYE), '']) add('xn5bjar' + (c || 'empty'), jar(c), [42, 44, 0, -21], [0, -14, 56, 0]);
const shelf = (y, list) => b(-40, y, 420, 7, DARKWOOD, 0, 2) + list.map((c, i) => (c ? `<g transform="translate(${22 + i * 42} ${y})">${jar(c, .8)}</g>` : '')).join('');
const shopWall = (gray, night) => all(night ? '#4A4468' : '#F3E3CC') + shelf(50, ['red', 'orange', 'yellow', 'green', 'sky', 'blue', 'purple', 'pink']) + shelf(100, ['brown', 'black', gray ? 'gray' : '', 'white', 'red', 'yellow', 'green', 'purple']);
for (const [n, g] of [['', 0], ['full', 1]]) SET_PLACES['xn5bcolors' + n] = wide => wide ? shopWall(g) + floor('#C99A6B') : near(shopWall(g));
const dyeFront = all('#4B4B7C') + many(9, i => o(20 + i * 41, 12 + (i * 29) % 44, 1.3, 1.3, '#FFF3C4', 0)) + b(-60, 20, 128, 132, '#6B6488', 0, 2.4) + b(262, 8, 140, 144, '#5E587C', 0, 2.4) + b(84, 46, 160, 106, '#C58F5E', 0, 2.8) + p('M74 48L90 24H238L254 48z', '#7A4F7E', 2.8) + b(116, 14, 96, 36, CREAM, 3, 2.2) + ruby(164, 42, 17, [['色', 'いろ'], ['の', ''], ['店', 'みせ']]) + b(98, 66, 64, 48, '#FFE39A', 2, 2.4) + b(184, 62, 42, 90, '#FFE9B4', 1, 2.6) + L('M205 62v90', 2) + ['red', 'yellow', 'blue'].map((c, i) => `<g transform="translate(${112 + i * 18} 113)">${jar(c, .42)}</g>`).join('');
SET_PLACES.xn5bcolorfront = wide => wide ? dyeFront + floor('#5A5674') : near(dyeFront);
const lamp = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + L('M0-24v-12', 2) + o(0, 0, 18, 22, '#E5483F', 2.4) + L('M-16-8q16 6 32 0M-18 2q18 6 36 0M-15 11q15 5 30 0', 1.3, '#8F231F') + b(-8, -25, 16, 5, INK, 1, 1.4) + b(-8, 20, 16, 5, INK, 1, 1.4) + '</g>';
const redStreet = all('#3F3D6B') + b(-60, 40, 150, 112, '#6B5B7C', 0, 2.4) + b(250, 30, 160, 122, '#665778', 0, 2.4) + b(10, 78, 54, 74, '#FFD98C', 1, 2.4) + b(276, 74, 54, 78, '#FFD98C', 1, 2.4) + L('M-20 22Q170 58 360 22', 2) + [20, 82, 144, 206, 268, 324].map((x, i) => lamp(x, [58, 69, 75, 75, 69, 58][i], .8)).join('');
SET_PLACES.xn5bredstreet = wide => wide ? redStreet + floor('#57506E') : near(redStreet);
add('xn5bpersimmon', p('M-26-8Q-28-28 0-26T26-8Q26 12 0 12T-26-8z', DYE.orange, 2.6) + p('M0-24q-14-8-18 0q10 4 18 0q8 4 18 0q-4-8-18 0z', '#6C9A4E', 2) + L('M0-25v-8', 3), [56, 48]);
add('xn5bpersimmontree', L('M0 0Q4-50-6-90M-2-46Q24-66 40-86M-3-64Q-28-76-44-96', 9) + L('M0 0Q4-50-6-90M-2-46Q24-66 40-86M-3-64Q-28-76-44-96', 5, '#8A6346') + [[-46, -86], [-22, -62], [-6, -92], [18, -58], [40, -78], [24, -92]].map(([x, y]) => o(x, y, 8.5, 8, DYE.orange, 1.8) + L(`M${x - 4} ${y - 7}h8`, 2.4, '#6C9A4E')).join(''), [110, 110]);
add('xn5bwave', p('M-70 24V-4Q-54-34-28-30Q-12-26-14-12Q-20-20-28-14Q-34-4-20 4Q0 10 16-8Q34-26 52-20Q62-14 58-6Q50-12 44-6Q40 4 70 6V24z', DYE.blue, 2.8) + L('M-60 14h40M-8 16h34M38 16h22', 2, '#CDE9F7'), [142, 60]);
const bulb = lit => (lit ? many(8, i => { const a = i * .785; return L(`M${34 * Math.cos(a)} ${-14 + 34 * Math.sin(a)}L${44 * Math.cos(a)} ${-14 + 44 * Math.sin(a)}`, 3, '#F4C93E'); }) : '') + p('M-10 8Q-10 0-18-6A24 24 0 1 1 18-6Q10 0 10 8z', lit ? '#FFE063' : '#E4E8EC', 2.6) + b(-10, 8, 20, 12, '#A9B1BA', 2, 2) + L('M-10 14h20', 1.4) + L('M-6-6l4-10l4 8l4-8', 1.6, lit ? '#C8891E' : '#8C8B92');
add('xn5bbulboff', bulb(0), [38, 38, 0, 2], [0, 14, 56, 0]); add('xn5bbulbon', bulb(1), [90, 90, 0, -14], [0, 14, 56, 0]);
// A lamp post at the corner of the alley, dark and lit.
for (const on of [0, 1]) add('xn5bpost' + (on ? 'on' : 'off'), (on ? `<g opacity=".3">${o(0, -118, 46, 40, '#FFE063', 0)}</g>` : '') + b(-3, -104, 6, 104, '#4C5563', 1, 2.2) + b(-10, -6, 20, 6, '#4C5563', 1, 2.2) + p('M-13-106L-17-130H17L13-106z', on ? '#FFE063' : '#8790A0', 2.4) + p('M-20-130L0-142L20-130z', '#4C5563', 2.4), [96, 160]);
add('xn5bfootprints', many(6, i => `<g transform="translate(${-60 + i * 24} ${i % 2 ? 6 : -4})">${o(0, 0, 5, 4, '#B9CBDA', 0)}${o(6, -4, 2, 2, '#B9CBDA', 0)}${o(7, 0, 2, 2, '#B9CBDA', 0)}${o(6, 4, 2, 2, '#B9CBDA', 0)}</g>`), [140, 30]);
// Yagi's tea, an hour later. No steam.
add('xn5bwriting', b(-30, -22, 60, 44, '#FFFEFA', 1, 2.2) + say(-4, 4, 12, 'げんき', '#3A3648') + `<g transform="translate(23 -4) rotate(28)">${b(-2.500, -26, 5, 30, '#3F5484', 1, 1.6) + p('M-2.500 4h5L0 10z', '#F4E3C4', 1.4)}</g>`, [70, 60], [0, 16, 60, 0]);
add('xn5bgraypencil', b(-4, -36, 8, 44, '#9FA3B2', 0, 2.2) + L('M0-36V8', 1.2, '#7F8496') + p('M-4-36L0-48L4-36z', '#F4E3C4', 2) + p('M-1.500-43.500L0-48L1.500-43.500z', K, 0.8) + b(-4, 8, 8, 6, '#D8434E', 1, 1.8), [10, 64, 0, -17], [0, -4, 60, 0]);
add('xn5bcoldtea', p('M-15-5Q-15 17-11 27Q0 32 11 27Q15 17 15-5z', '#8FC1A0', 3.2) + L('M-14 4Q0 9 14 4', 1.6, '#6FA885') + `<ellipse cx="0" cy="-5" rx="15" ry="5" fill="#8FC1A0" stroke="${K}" stroke-width="3"/><ellipse cx="0" cy="-4.500" rx="10" ry="2.800" fill="#C9C26A"/>`, [34, 42, 0, 11], [0, 12, 60, 0]);
// The old photo: a young goat, and a coat that isn't white.
add('xn5bgoatphoto', b(-46, -56, 92, 112, '#FFFDF6', 2, 2.6) + b(-38, -48, 76, 80, '#E7DCC4', 0, 1.6) + p('M-22 32Q-22 8 0 8T22 32z', '#7B5E49', 2) + p('M-13-22Q-16-38-26-42M13-22Q16-38 26-42', 'none', 7) + p('M-13-22Q-16-38-26-42M13-22Q16-38 26-42', 'none', 3.6, '#C9B18C') + p('M-17-16Q-30-16-32-6Q-22-4-16-8M17-16Q30-16 32-6Q22-4 16-8', DYE.gray, 1.8) + p('M-17-18Q-16-28 0-28T17-18L11 6Q0 14-11 6z', DYE.gray, 2.2) + o(-7, -11, 2, 2.6, K, 0) + o(7, -11, 2, 2.6, K, 0) + L('M-5 2q5 4 10 0', 1.8) + p('M-5 9Q0 24 5 9z', DYE.gray, 1.6), [94, 114], [0, 40, 60, 0]);
SET_PLACES.xn5bsnow = wide => { const s = all('#DCE6F0') + flat(-60, 118, 460, 40, '#F7FAFD') + L('M-60 118H400', 1.6, '#B9CBDA') + ['20', '300'].map(x => `<g transform="translate(${x} 124)">${L('M0 0V-58M0-26L-20-46M0-36L18-56', 5)}${L('M-20-48q10-4 20-14M0-60q8-2 18 2', 4, '#FFFFFF')}</g>`).join('') + many(22, i => o((i * 53) % 340, (i * 37) % 112, 2.2, 2.2, '#FFFFFF', 0)); return wide ? s + floor('#F7FAFD') : near(s); };
SET_PLACES.xn5bundersea = wide => { const s = all('#3F7FC4') + p('M30-20L-20 220H70L90-20zM170-20L150 220H230L210-20z', '#5A95D4', 0) + [[30, 60], [70, 130], [140, 40], [210, 160], [290, 70], [318, 150]].map(([x, y], i) => o(x, y, 3 + i % 3, 3 + i % 3, '#A9D3F2', 0)).join('') + p('M-60 190Q40 170 120 186T400 180V300H-60z', '#2F5F9E', 2); return wide ? s : near(s); };
const darkAlley = all('#2F2E52') + b(-60, 14, 150, 138, '#454266', 0, 2.4) + b(258, 24, 150, 128, '#413E62', 0, 2.4) + b(20, 60, 36, 40, '#2A2844', 0, 2) + b(286, 66, 30, 34, '#2A2844', 0, 2);
SET_PLACES.xn5bdarkalley = wide => wide ? darkAlley + floor('#3C3A58') : near(darkAlley);
SET_PLACES.xn5byellowwindow = wide => { const s = all('#25254A') + many(12, i => o((i * 61) % 340, 8 + (i * 31) % 60, 1.3, 1.3, '#FFF3C4', 0)) + b(160, 62, 120, 90, '#3E3A5E', 0, 2.6) + p('M146 64L220 18L294 64z', '#332F52', 2.6) + b(194, 82, 52, 46, '#FFD95C', 1, 2.6) + p('M208 128q0-18 13-18t13 18z', '#3A3648', 0) + o(221, 102, 9, 10, '#3A3648', 0) + p('M229 100l10 3l-10 3z', '#3A3648', 0) + L('M194 82h52v46h-52z', 2.6); return wide ? s + floor('#2F2C4E') : near(s); };
add('xn5bblank', b(-40, -28, 80, 56, '#FFFEFA', 1, 2.2) + `<g transform="translate(54 4) rotate(12)">${b(-3, -26, 6, 44, '#3F5484', 2, 1.8) + p('M-3 18h6l-3 8z', '#F4E3C4', 1.6)}</g>`, [120, 64]);
add('xn5bsheet', b(-24, -17, 48, 34, '#FFFEFA', 1, 2.2), [50, 36]);

// ---------- My Family Is Big ----------
// The hall outside the only toilet in the house. The little window over the door frame shows red when somebody's in.
const wcSign = (used, x = 262, y = 40) => b(x - 24, y, 48, 20, '#FFFEFA', 3, 2) + say(x, y + 15, 12, 'トイレ') + o(x + 15, y + 74, 5, 5, used ? RED : '#4F9A5B', 1.8);
const wcDoor = (used, open) => b(228, 30, 68, 122, '#B98050', 0, 2.8) + (open ? b(235, 37, 54, 115, '#E6F0F2', 0, 2) + b(246, 58, 32, 36, '#BFE3F4', 1, 2.2) + L('M262 58v36', 1.6) + p('M248 152V128Q248 120 262 120T276 128V152z', '#FFFFFF', 2.2) + b(244, 112, 36, 12, '#FFFFFF', 4, 2.2) : b(235, 37, 54, 115, '#DDAA70', 0, 2.2) + wcSign(used, 262, 50) + o(244, 104, 3, 3, K, 0));
const hall = (used, open) => all('#F8EBD0') + flat(-60, 110, 460, 42, '#E9D3AC') + L('M-60 110H400', 1.8, '#C9A97A') + wcDoor(used, open);
for (const [n, u, op] of [['hall', 0, 0], ['hallused', 1, 0], ['hallopen', 0, 1]]) SET_PLACES['xn5b' + n] = wide => wide ? hall(u, op) + floor('#D2A56F') : near(hall(u, op));
// The breakfast room: one very long low table.
const dining = all('#FBF1DC') + b(20, 22, 74, 58, '#CDEBF7', 2, 2.6) + L('M57 22v58M20 51h74', 1.8) + b(250, 14, 70, 74, '#E3BE8C', 1, 2.4) + L('M250 50h70M285 14v74', 1.8) + o(279, 32, 2, 2, K, 0) + o(291, 32, 2, 2, K, 0) ;
// A kitchen counter along the back wall: a sink with a tap, a pot on the stove, and two doors under each.
const counter = b(112, 92, 124, 60, '#E9E2D2', 0, 2.4) + b(108, 86, 132, 8, '#C9CDD2', 1, 2.2) + L('M174 94v58M143 100v46M205 100v46', 1.6, '#B8AF9C') + L('M134 86V70q0-7 8-7t8 7v3', 3.2, '#8D96A0') + b(190, 78, 30, 8, '#4A4658', 1, 1.8) + b(192, 60, 26, 18, '#D8434E', 3, 2.2) + L('M189 64h-4M221 64h4', 3) + o(205, 57, 3, 3, K, 0) + L('M192 61h26', 2);
SET_PLACES.xn5bdining = wide => wide ? dining + counter + floor('#DDBB82') : near(dining + counter);
// The clock in the hall, at seven.
add('xn5bseven', o(0, 0, 20, 20, '#FFFEFA', 2.6) + many(12, i => o(15.5 * Math.sin(i * .5236), -15.5 * Math.cos(i * .5236), 1.1, 1.1, K, 0)) + L('M0 0V-13', 2) + L('M0 0L-4.500 8', 2.8) + o(0, 0, 1.8, 1.8, RED, 0), [42, 42]);
const nigiri = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">` + p('M0-14Q3-14 5-11L14 3Q15 8 10 8H-10Q-15 8-14 3L-5-11Q-3-14 0-14z', '#FFFEFA', 2) + b(-5, -1, 10, 9, '#2F3A34', 1, 1.2) + '</g>';
add('xn5blongtable', b(-150, -6, 300, 10, '#C58F5E', 3, 2.6) + L('M-138 4v16M138 4v16', 5), [300, 30]);
for (const n of [11, 10, 9, 3, 1]) add('xn5bnigiri' + n, p(`M${-n * 12 - 10} 8H${n * 12 + 10}L${n * 12} 15H${-n * 12}z`, '#7FA9C8', 2.2) + many(n, i => nigiri(-(n - 1) * 12 + i * 24, 0)), [n * 24 + 24, 32]);
add('xn5bnoplate', p('M-130 8H130L120 15H-120z', '#7FA9C8', 2.2) + o(-20, 5, 2, 1.6, '#FFFEFA', 1) + o(34, 5, 2, 1.6, '#FFFEFA', 1), [264, 26]);
add('xn5bleaf', p('M0 16Q-20 4-14-12Q-8-22 0-26Q8-22 14-12Q20 4 0 16z', '#7DB46C', 2.2) + L('M0 22V-18M0 4l-8-7M0 4l8-7M0-6l-6-6M0-6l6-6', 1.5, '#3F7A43'), [32, 50, 0, -2], [0, 18, 60, 0]);
add('xn5broll', o(0, 0, 18, 16, '#FFFEFA', 2.2) + o(0, 0, 6, 5, '#E3BE8C', 1.8) + p('M17 2V26H33V-6Q26-16 12-11', '#FFFEFA', 2) + L('M21 14h8', 1.2, '#C9C8CC'), [52, 44, 8, 5], [0, 8, 56, 0]);
add('xn5btimer', b(-20, -14, 40, 28, '#4A4658', 3, 2.4) + o(0, 0, 10, 10, '#9CC9E8', 2.2) + o(0, 0, 4, 4, '#2A2433', 0) + b(-14, -19, 12, 6, '#8C8B92', 1, 1.8) + o(14, -8, 2.2, 2.2, RED, 0) + L('M0 14V62M0 20L-18 62M0 20L18 62', 3), [44, 84]);

const towel = (x, y, c) => b(x - 16, y - 9, 32, 9, c, 3, 2) + L(`M${x - 9} ${y - 9}v9`, 1.4, '#FFFFFF');
add('xn5btowels', ['#F4A3B5', '#9CC9E8', '#FFD56B', '#A9D18E', '#C9A7E0'].flatMap((c, i) => [towel(-18, -i * 9, c), towel(18, -i * 9, ['#E98B4A', '#FFFEFA', '#7FA9C8', '#D8434E', '#DDAA70'][i])]).join(''), [72, 52]);
const quiet = all('#DDE3E6') + b(28, 20, 74, 84, '#AFC0CC', 0, 2.6) + L('M46 20v84M84 20v84', 1.6, '#8EA3B2') + L('M65 20v84', 2.4) + o(170, 40, 16, 16, '#FFFEFA', 2.4) + L('M170 40V29M170 40l-6 3.500', 2) + b(244, 30, 62, 122, '#C3CCD1', 0, 2.6) + b(250, 36, 50, 116, '#8C9AA6', 0, 1.8);
// The same room with the door to the next one open: that's where Pon's dad sleeps.
const quietBed = all('#DDE3E6') + b(14, 30, 66, 74, '#AFC0CC', 0, 2.6) + L('M47 30v74', 2.4) + b(112, 18, 220, 134, '#AEB9C2', 0, 2.8) + flat(114, 128, 216, 24, '#C9B98F') + b(112, 18, 14, 134, '#8C9AA6', 0, 2.2) + L('M119 86v10', 2);
SET_PLACES.xn5bquietbed = wide => wide ? quietBed + flat(-60, 152, 460, 60, '#BFC7C4') + flat(114, 150, 218, 44, '#C9B98F') + L('M112 150V194H332V150', 2.4) : near(quietBed);
SET_PLACES.xn5bquietroom = wide => wide ? quiet + floor('#BFC7C4') : near(quiet);
const nextDoor = lawn + b(150, 46, 150, 106, '#E6E2D8', 0, 2.8) + p('M136 48L225 6L314 48z', '#6E7C8C', 2.8) + [168, 246].map(x => b(x, 64, 36, 34, '#AFC0CC', 1, 2.4) + L(`M${x + 9} 64v34M${x + 27} 64v34`, 1.5, '#8EA3B2') + L(`M${x + 18} 64v34`, 2)).join('') + b(208, 86, 34, 66, '#9A8468', 1, 2.6) + o(236, 120, 2, 2, K, 0);
SET_PLACES.xn5bnextdoor = wide => wide ? nextDoor + floor(road) : near(nextDoor);
// The family photo: nine rabbits and one red hat.
const bun = (x, y, k, fur, shirt, eyes = 'dot') => `<g transform="translate(${x} ${y}) scale(${k})">` + p('M-16 44Q-16 16 0 16T16 44z', shirt, 2.2) + p('M-9-12Q-14-44-8-46T-2-14z', fur, 2.2) + p('M9-12Q14-44 8-46T2-14z', fur, 2.2) + o(0, 0, 16, 15, fur, 2.2) + (eyes === 'dot' ? o(-6, -1, 1.8, 2.2, K, 0) + o(6, -1, 1.8, 2.2, K, 0) : L('M-9 0q3 3 6 0M3 0q3 3 6 0', 1.8)) + L('M-3 6q3 3 6 0', 1.6) + '</g>';
add('xn5bfamilyphoto', b(-62, -46, 124, 92, '#FFFEFA', 2, 2.4) + b(-55, -39, 110, 72, '#F8EBD0', 0, 1.4) + [[-43, -8, 'gray', '#8C9460', 'shut'], [-22, -10, 'white', '#9A7CC0'], [0, -10, 'brown', '#3F5484'], [22, -10, 'cream', '#3F9C94'], [43, -8, 'golden', '#565A6C', 'shut']].map(([x, y, f, s, e]) => bun(x, y, .5, { gray: '#A7ABB8', white: '#F7F3EC', brown: '#9A6A48', cream: '#F3DFC3', golden: '#E3A85A' }[f], s, e)).join('') + [[-38, 14, '#5A5668', '#F29A55'], [-17, 16, '#F3DFC3', '#6C9BD2'], [4, 16, '#9A6A48', '#6FAE6B'], [23, 14, '#A7ABB8', '#FFD15C']].map(([x, y, f, s]) => bun(x, y, .4, f, s)).join('') + `<g transform="translate(41 20) scale(.4)">${p('M-15 34Q-15 15 0 15T15 34z', '#E0574A', 2.2)}${o(0, 0, 16, 14, '#8A5F45', 2.2)}${p('M-15-3Q-10 6-3 1M15-3Q10 6 3 1', '#54392F', 1.2)}${o(-6, 0, 1.8, 2.2, W, 0)}${o(6, 0, 1.8, 2.2, W, 0)}${p('M-17-5Q-14-22 2-22T17-5z', '#E0574A', 2.2)}${L('M-3 7q3 3 6 0', 1.6)}</g>` + flat(-55, 33, 110, 1, '#C9A97A'), [124, 92], [0, 40, 52, 0]);
// A thick quilt with a hump in it. It goes in front of whoever's asleep.
add('xn5bquilt', b(-96, 6, 186, 14, '#FFFEFA', 5, 2.4) + b(-94, -8, 40, 15, '#F4F7FA', 6, 2.2) + p('M-78 10Q-80-20-50-31Q-10-48 40-36Q88-38 87 10z', '#7FA0C4', 2.6) + L('M-16-37Q-10-10-14 9M18-36Q24-10 20 9M50-31Q58-8 54 9', 1.8, '#5B7CA1') + p('M-78 10Q-80-20-50-31L-36-34Q-64-20-62 10z', '#F4F7FA', 2.2), [170, 62, 6, -10]);
add('xn5bfuton', b(-84, -12, 168, 24, '#FFFEFA', 6, 2.6) + b(-82, -24, 46, 16, '#E6EEF5', 7, 2.4) + L('M-30-4H78M-30 4H78', 1.4, '#C9C8CC'), [176, 44]);

// ---------- The last episodes of Ten Little Umbrellas and Sunday Is Closed ----------
// A red umbrella the wind has turned inside out.
add('xn5bbrokenred', L('M0-4v96q0 9 7 9t7-7', 4) + p('M-44-40Q-30-6 0-4Q30-6 44-40Q30-26 22-34Q12-20 0-30Q-12-20-22-34Q-30-26-44-40z', RED, 2.8) + L('M0-4L-44-40M0-4L44-40M0-4L-22-34M0-4L22-34', 2, '#8C8B92'), [90, 142, 0, 30], [0, 84, 82, 0]);
// A wooden tub of warm water for tired feet.
add('xn5btub', p('M-34-20H34L29 6H-29z', '#D9A066', 2.6) + L('M-32-11H32M-30-1H30', 2, '#8A5F45') + `<ellipse cx="0" cy="-20" rx="34" ry="6" fill="#9CD3EA" stroke="${K}" stroke-width="2.400"/>`, [72, 34]);
add('xn5bbucket', p('M-13-18H13L10 6H-10z', '#FFD045', 2.4) + `<ellipse cx="0" cy="-18" rx="13" ry="3.500" fill="#9CD3EA" stroke="${K}" stroke-width="2"/>` + L('M-13-18Q0-36 13-18', 2), [28, 36, 0, -10], [0, -26, 90, 0]);
// The little door in Maimai's shell, shut and open.
const shellDoor = op => p('M-15 20V-4Q-15-20 0-20T15-4V20z', op ? '#FFE9A0' : '#B98050', 2.6) + (op ? p('M-15 20V-4Q-15-20 0-20L-20-15Q-29-12-29 0V26z', '#B98050', 2.4) + o(-25, 6, 1.800, 1.800, K, 0) : o(9, 4, 2, 2, K, 0) + b(-8, -12, 16, 13, '#FFF6E2', 1, 1.6) + L('M-5-8H5M-5-4H5', 1.6, RED));
add('xn5bshelldoor', shellDoor(0), [34, 44]); add('xn5bshelldooropen', shellDoor(1), [50, 50]);
// Inside the shell: round walls, and everything Maimai has been given this week.
const shellRoom = all('#F7C58F') + [150, 118, 86].map((r, i) => o(170, 92, r * 1.25, r, ['#FAD3A6', '#FCDFBB', '#FEEBD1'][i], 0)).join('') + L('M-10 150Q-20-30 170-24T350 150', 3, '#E0894B') + `<g transform="translate(66 52) scale(.72)">${SET_PROPS.xn5bdrawing}</g>` + `<g transform="translate(276 46) scale(.62)">${SET_PROPS.xn5bclock}</g>` + b(128, 74, 84, 6, '#B98050', 1, 2.2) + `<g transform="translate(150 62) scale(.5)">${SET_PROPS.xn5bplate}</g>` + `<g transform="translate(194 71) scale(.58)">${SET_PROPS.xn5bbucket}</g>`;
SET_PLACES.xn5bshellroom = wide => wide ? shellRoom + floor('#E6A566') : near(shellRoom);
add('xn5binvite', b(-44, -46, 88, 92, '#FFFEFA', 2, 2.4) + ruby(0, -18, 15, [['日', 'にち'], ['曜', 'よう'], ['日', 'び'], ['に']]) + ruby(0, 6, 15, [['来', 'き'], ['て']]) + say(0, 24, 13, 'ください', INK) + `<g transform="translate(24 38) scale(.5)">${o(-8, 0, 9, 8, '#F2934A', 2.4)}${L('M-12 1q3-5 7-1t-3 3', 1.8)}${L('M-18 8H10Q14 8 13 2L11-6M13 2L18-6', 2.6, '#6FA04F')}</g>` + `<g transform="translate(-32 42) scale(.38)">${L('M0 2V-26', 3.6, '#5B6672') + o(0, -32, 8, 8, '#FFE08A', 2.4)}</g>`, [88, 92]);
// Maimai's shell with its door, as big as the picture.
add('xn5bshellbig', o(0, 0, 62, 56, '#F2934A', 3) + L('M2-14q-8-5-3-12t19-3t10 23t-27 15t-35-22t21-34t48 3t18 44', 3.6) + `<g transform="translate(0 27) scale(1.100)">${shellDoor(0)}</g>`, [126, 114]);
add('xn5bletters', [[-16, 6, -14], [14, 5, 10], [-12, -6, 6], [16, -7, -8], [0, 2, -3], [2, -13, 4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(.8)">${SET_PROPS.xn5bletter}</g>`).join(''), [72, 48]);
add('xn5bmailbox', L('M0 0v-34', 9, '#8C8B92') + b(-20, -84, 40, 52, '#D8434E', 5, 2.6) + b(-13, -74, 26, 6, '#4A2230', 2, 1.6) + b(-12, -58, 24, 16, '#FFFEFA', 1, 1.6) + L('M-8-53H8M-8-48H4', 1.6), [44, 86]);

// ---------- The last episodes of My Left, Your Right, The Color Shop and My Family Is Big ----------
add('xn5bpole', L('M0 70V-60', 7) + L('M0 70V-60', 3.6, '#DDAA70') + p('M2-60Q16-68 28-58T52-58V-32Q38-24 28-32T2-32z', '#FFD045', 2.6), [54, 136, 26, 4]);
const straw = p('M-46 8Q-44-4-22-6Q-22-30 0-30T22-6Q44-4 46 8Q0 22-46 8z', '#F6E3B4', 2.6) + p('M-22-6Q0 4 22-6V-13Q0-3-22-13z', '#3A3648', 2);
add('xn5bstrawhat', straw, [94, 48, 0, -7]);
// The inside of the hat, with a name in it in the same hand as the letter.
add('xn5bhatinside', o(0, 0, 66, 50, '#F6E3B4', 3) + o(0, 0, 40, 30, '#DDB867', 2.4) + b(-24, -12, 48, 24, '#FFFEFA', 2, 1.8) + say(0, 7, 19, 'もも', INK), [134, 102]);
// From Momo's window: two houses across the street, and the one on the right has a green umbrella stand outside. Everything inside is dark against the light.
const acrossHouse = (x, c) => p(`M${x - 46} 78L${x} 46L${x + 46} 78z`, '#5A8FB8', 2.4) + b(x - 36, 78, 72, 52, '#F7E7C8', 0, 2.4) + b(x - 28, 88, 20, 18, '#CDEBF7', 1, 1.8) + b(x + 6, 90, 20, 40, '#C9A063', 0, 2) + c;
const swing = x => L(`M${x - 12} 130L${x - 8} 108M${x + 12} 130L${x + 8} 108M${x - 9} 109h18`, 2.4) + o(x, 120, 6, 6, '#FFD045', 1.8);
const windowView = all('#EBD8E4') + b(44, 14, 252, 132, '#CDE9F4', 2, 4) + flat(46, 118, 248, 26, '#A6CF8A') + flat(46, 130, 248, 14, '#D9D1C4') + acrossHouse(110, '') + acrossHouse(230, swing(276)) + L('M170 14V146', 4) + L('M44 146H296', 7) + p('M30 6Q50 80 34 150H8V6z', '#F59AB5', 2.6) + p('M310 6Q290 80 306 150H332V6z', '#F59AB5', 2.6);
SET_PLACES.xn5bmomoroom = wide => wide ? windowView + floor('#D9B48A') : near(windowView);
add('xn5bmomoletter', b(-60, -42, 120, 84, '#FFFEFA', 2, 2.6) + ruby(0, -10, 17, [['友', 'とも'], ['達', 'だち'], ['に']]) + say(0, 14, 13, 'なって ください', INK) + `<g transform="translate(-4 32) scale(.24)">${straw}</g>` + say(28, 34, 11, 'もも', INK), [122, 86]);
// The front of the color shop on a snowy night forty years ago.
const snowFront = wide => SET_PLACES.xn5bcolorfront(wide) + many(34, i => o((i * 53) % 350 - 5, (i * 31) % 150, 2.2, 2.2, W, 0)) + (wide ? flat(-60, 168, 460, 50, '#F4F8FC') : '');
SET_PLACES.xn5bsnowfront = snowFront;
add('xn5bcloudpic', b(-40, -30, 80, 60, '#FFFEFA', 2, 2.4) + p('M-24 2q-4-12 8-13q6-12 19-5q13-3 14 9q9 3 4 11q-24 5-45-2z', '#9FA3B2', 2.2) + L('M-14 10l-3 10M-2 10l-3 10M10 10l-3 10', 2, '#6C9BD2'), [82, 62], [0, 20, 62, 0]);
add('xn5bbeardtip', p('M-4-4Q0 9 4-4z', '#9FA3B2', 1.4), [10, 14]);
// The post where the family marks how tall everybody is.
add('xn5bheights', b(-38, -94, 76, 188, '#D9A870', 1, 3) + L('M-26-94V94M22-94V94', 1.2, '#BD8750') + [['いちこ', -70], ['じろう', -48], ['みつ', -12], ['よつば', 8], ['ごま', 44], ['ポン', 70]].map(([t, y], i) => L(`M-38 ${y}h22`, 3, i === 5 ? RED : K) + say(8, y + 5, 15, t, i === 5 ? RED : INK)).join(''), [80, 192]);

// How a hand takes hold of these: open umbrellas by the handle, and food and jars the right way up.
for (const n of Object.keys(SET_PROPS).filter(n => /^xn5bopen/.test(n))) SET_HOLDS[n] = 'umbrella';
SET_HOLDS.xn5bbrokenred = SET_HOLDS.xn5bheldcat = 'umbrella'; SET_HOLDS.xn5brod = 'long';
for (const n of ['xn5bnigiri1', 'xn5bjarwhite', 'xn5bstrawhat']) SET_HOLDS[n] = 'level';
