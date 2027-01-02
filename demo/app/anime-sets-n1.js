// Props and places for The Moonlit Timetable (N1), drawn the same way as anime-sets.js. Every name starts with n1. All original.
import { K, W, M, p, o, b } from './manga-props.js';
import { SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES } from './anime-sets.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`, down = (x, y, size, s, fill = K) => [...s].map((c, i) => say(x, y + i * size * 1.12, size, c, fill)).join('');
const INK = '#2A2433', RED = '#D8323C', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2', OLD = '#F3E4C0', FADED = '#8A7355';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };

// ---------- Paper ----------
// A survey map from before the dam: the railway along the bottom, a tiny station, and a path that climbs past a dozen houses.
const roof = (x, y, k = 1) => p(`M${x - 6 * k} ${y}l${6 * k}-${5 * k}l${6 * k} ${5 * k}z`, '#8A7355', 1.2) + b(x - 4.5 * k, y, 9 * k, 5 * k, W, 0, 1.2);
add('n1oldmap', b(-84, -54, 168, 108, OLD, 1, 2.6) + many(4, i => L(`M-80 ${-38 + i * 13}q40-${14 - i * 2} 84-${6 - i}t76-${10 - i * 2}`, .9, '#C9AE82')) + L('M-28-53v106M28-53v106', .8, '#DCC79C')
  + L('M-83 38q70-10 166-2', 4.4) + `<path d="M-83 38q70-10 166-2" fill="none" stroke="${OLD}" stroke-width="2" stroke-dasharray="6 6"/>` + b(-60, 24, 18, 7, '#D9A06B', 1, 1.6) + say(-50, 50, 7, '月見沢駅', INK)
  + `<path d="M-50 24q18-16 40-14t36-18t40-26" fill="none" stroke="${FADED}" stroke-width="2.600" stroke-dasharray="5 3"/>` + [[-38, 4], [-22, -4], [-20, 20], [-4, 20], [2, -8], [14, 8], [24, -20], [36, 2], [44, -24], [50, -4]].map(([x, y]) => roof(x, y)).join('') + roof(68, -38, 1.35)
  + say(-60, -40, 8, '測量図', FADED) + L('M-78-34h36', 1, FADED) + L('M76 46v-12M76 34l-3 5M76 34l3 5', 1.4, FADED), [86, 56], [0, 40, 60, 0]);
// One line, drawn by a hand that wasn't holding its breath.
add('n1wobbly', b(-84, -52, 168, 104, W, 1, 2.6) + [-34, -17, 0, 17, 34].map(y => L(`M-76 ${y}h152`, .8, '#C9C8CC')).join('') + L('M-50-42L-36-8q2 5 5 9t2 8t7 8t2 9t8 8t3 9', 3.2, RED), [86, 54]);
// A blank train diagram: a pale line for each station (only the ends are named, so nobody reads 月見沢 before the story means them to), an hour for each tall one. The line of a train is drawn over it.
const grid = [[-36, '楢沢'], [-18, ''], [0, ''], [18, ''], [36, '柊']].map(([y, n]) => L(`M-58 ${y}h136`, 1, '#A9BCC6') + (n ? say(-71, y + 2.500, 7, n, INK) : '')).join('') + many(7, i => L(`M${-52 + i * 21}-44v88`, .8, '#CBD6DC'));
add('n1sheet', b(-84, -52, 168, 104, W, 1, 2.6) + grid, [86, 54]);
add('n1stroke', L('M-34-36L10 36', 2.8, INK), [30, 40]);
add('n1cross', SET_PROPS.n1sheet + L('M-34-36L10 36', 2.8, INK) + L('M-36 36L22-36', 2.8, INK), [86, 54]);
// An old, yellowed sheet with a number beside the crossing, and the crossing itself, very large. Then a black pencil, to lie beside the red one.
add('n1cross214', SET_PROPS.n1cross.replace(W, '#F3E4C0') + `<ellipse cx="-9.800" cy="3.500" rx="7" ry="7" fill="none" stroke="${INK}" stroke-width="1.400"/>` + say(28, 9, 15, '214人', INK), [86, 54]);
add('n1crossbig', `<svg x="-86" y="-54" width="172" height="108" viewBox="-86 -54 172 108">` + b(-84, -52, 168, 104, W, 1, 2.6) + `<svg x="-82" y="-50" width="164" height="100" viewBox="-82 -50 164 100">` + L('M-90 8H90M-90-42H90', 1.4, '#A9BCC6') + L('M-62-60v120M0-60v120M62-60v120', 1.1, '#CBD6DC') + L('M-34-55.600L34 55.600', 6, INK) + L('M-45 55.600L45-55.600', 6, INK) + '</svg></svg>', [86, 54]);
add('n1blackpencil', SET_PROPS.redpencil.replaceAll('#D8323C', '#3B3346'), [30, 13], [-10, 0, 64, 0]);
const print = (x, y, t) => `<g transform="translate(${x} ${y}) rotate(${t}) scale(.55)" fill="${INK}"><path d="M0-2q8 0 11 8q2 8-5 8q-3 0-6-2q-3 2-6 2q-7 0-5-8q3-8 11-8z"/><ellipse cx="-12" cy="-5" rx="3.800" ry="5.200"/><ellipse cx="-4.500" cy="-11.500" rx="3.900" ry="5.600"/><ellipse cx="4.500" cy="-11.500" rx="3.900" ry="5.600"/><ellipse cx="12" cy="-5" rx="3.800" ry="5.200"/></g>`;
add('n1pawsheet', SET_PROPS.n1cross + many(8, i => print(-50 + i * 17, (i % 2 ? 8 : -4) + i * 1.5, 84)), [86, 54]);
add('n1sheetflat', `<g transform="matrix(1 0 -.5 .3 0 0)">${SET_PROPS.n1sheet.replace(/<text.*?<\/text>/g, '')}</g>`, [100, 18]);
// The red line, very large: it trembles until the long stop, and then it's straight.
add('n1redline', b(-84, -52, 168, 104, OLD, 1, 2.6) + [-30, 0, 30].map(y => L(`M-82 ${y}h164`, 1, '#CDB88E')).join('') + [-56, -28, 0, 28, 56].map(x => L(`M${x}-50v100`, .8, '#DCC79C')).join('') + L('M-84-20L-62 50M58-50L84 30', 2.2, INK)
  + L('M-52-50q4 5 4 9t6 9t2 8t7 8t3 9t6 7', 4, RED) + L('M-24 0q12-1.500 24 .5t24-.5', 4, RED) + L('M24 0L48 50', 4, RED) + o(-24, 0, 4.4, 4.4, RED, 0) + o(24, 0, 4.4, 4.4, RED, 0), [86, 54]);
// A page of the night duty book. One seal can be read, and somebody has made sure the other can't.
add('n1roster', b(-84, -52, 168, 104, OLD, 1, 2.6) + say(0, -38, 10, '宿直簿', INK) + [-30, -10, 10, 30].map(y => L(`M-76 ${y}h152`, 1, '#B99A6A')).join('') + L('M-76-30v80M-34-30v80M20-30v80M76-30v80', 1, '#B99A6A') + [[-17, '十四日'], [3, '十五日'], [23, '十六日'], [43, '十七日']].map(([y, t]) => say(-55, y, 8, t, INK)).join('')
  + [[-8, -20, '森'], [48, -20, '林'], [-8, 0, '源'], [-8, 20, '林'], [48, 20, '森'], [-8, 40, '辻'], [48, 40, '源']].map(([x, y, t]) => o(x, y, 7, 7, 'none', 0) + `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${RED}" stroke-width="1.600"/>` + say(x, y + 3.2, 8.5, t, RED)).join('')
  + `<g fill="${RED}"><ellipse cx="48" cy="0" rx="11" ry="7" opacity=".55"/><ellipse cx="53" cy="2" rx="12" ry="5" opacity=".4"/><ellipse cx="46" cy="-1" rx="7" ry="7.500" opacity=".5"/></g>`, [86, 54]);
add('n1rulerback', b(-60, -11, 120, 22, '#E3BE78', 2, 2.4) + L('M-56-5q40 3 112-1M-56 6q50-3 112 0', .9, '#C79E56') + ['佐', '々', '木'].map((c, i) => say(-16 + i * 16, 5, 13, c, '#6B4420')).join(''), [62, 13]);
add('n1staffonly', b(-34, -21, 68, 42, W, 2, 2.4) + flat(-32.5, -19.5, 65, 9, RED) + say(0, 3, 10, '関係者以外', INK) + say(0, 15, 10, '立入禁止', INK), [36, 23], [0, 16, 90, 0]);

// The agreement to close the stretch that the lake would cover, and the name at the bottom of it.
const consent = b(-62, -54, 124, 108, OLD, 1, 2.6) + say(0, -38, 9, '水没区間廃止同意書', INK) + many(5, i => L(`M-50 ${-24 + i * 9}h${i === 4 ? 62 : 100}`, 1.2, '#B9A684')) + say(-22, 36, 8, '鉄道側責任者', FADED) + say(-14, 48, 10, '佐々木誠一', INK) + L('M-48 51.500h72', 1, FADED) + `<circle cx="38" cy="43" r="8" fill="none" stroke="${RED}" stroke-width="1.800"/>` + down(38, 41, 6, '佐木', RED);
add('n1consent', consent, [64, 56]);
add('n1consentflat', `<g transform="matrix(1 0 -.5 .3 0 0)">${consent.replace(/<text.*?<\/text>/g, '')}</g>`, [90, 18]);
// One end of the ruler, with the corner that lost to a pillar.
add('n1rulerchip', p('M-70-20H44L52-10l-5 6 7 9v15H-70z', '#F2D27A', 2.6) + many(9, i => L(`M${-58 + i * 12}-20v${i % 5 === 0 ? 16 : 9}`, 1.6)) + say(-58, 12, 9, '25', INK) + say(2, 12, 9, '30', INK), [72, 22]);
add('n1boxlabel', b(-66, -34, 132, 68, '#C08F58', 1, 2.6) + L('M-64-12q60 4 128 0M-64 14q66-5 128 1', 1, '#9C6E3E') + b(-46, -22, 92, 44, W, 1, 2) + say(0, -3, 13, '月見沢分校', INK) + say(0, 14, 9, '一のはこ', INK), [68, 36]);

// ---------- Things ----------
// A ledger bound in dark green cloth: thick, with the edges of its pages showing. Shut, and open in both hands.
add('n1ledger', p('M-22-27h40l6 5v52h-40l-6-5z', '#2F4F40', 2.4) + p('M-16 25h34v-47l5 4v48h-35z', '#F3E4C0', 1.6) + L('M-13 27.500h35M20.500-19v46', .9, '#B99A6A') + b(-22, -27, 40, 52, '#3F6B57', 1, 2.4) + flat(-21, -26, 7, 50, '#2F4F40') + L('M-14-27v52', 1.2) + b(-9, -18, 22, 15, OLD, 0, 1.4) + L('M-5-13h14M-5-8h10', 1.3, FADED) + p('M18-27l-7 0 7 7zM18 25l-7 0 7-7z', '#2F4F40', 1.2), [25, 31], [0, 24, 74, 0]);
add('n1ledgeropen', p('M-38-25q19-6 38 1q19-7 38-1l-1 7h-74z', '#F6E7C8', 1.8) + p('M0-19q-20-6-41-2v44q21-4 41 2q20-6 41-2v-44q-21-4-41 2z', '#3F6B57', 2.6) + L('M0-19v44', 5, '#2F4F40') + b(9, -8, 22, 15, OLD, 0, 1.4) + L('M13-3h14M13 2h10', 1.3, FADED), [42, 28], [0, 20, 74, 0]);
// A clipboard with a slip to be stamped.
add('n1clipboard', b(-18, -25, 36, 50, '#B98050', 2, 2.4) + b(-14, -19, 28, 40, W, 0, 1.4) + L('M-9-10h18M-9-4h14M-9 2h18', 1.6, M) + b(2, 9, 9, 9, 'none', 0, 1.2) + b(-8, -29, 16, 8, '#AEB9C4', 2, 2), [20, 30], [0, 20, 70, 0]);
add('n1flask', b(-9, -14, 18, 34, '#3F8F8A', 4, 2.2) + b(-9, -4, 18, 8, '#F6E7C8', 0, 1.4) + b(-10, -25, 20, 13, '#E9E4D8', 3, 2.2) + L('M9-6q9 2 0 14', 2.4), [14, 27], [0, 6, 82, 0]);
add('n1frameback', b(-34, -25, 68, 50, '#C98F5A', 1, 2.6) + b(-28, -19, 56, 38, '#B98050', 0, 1.6) + [[-28, 0, 90], [28, 0, 90], [0, -19, 0], [0, 19, 0]].map(([x, y, t]) => `<g transform="translate(${x} ${y}) rotate(${t})">${b(-5, -2, 10, 4, '#C3CDD6', 2, 1.2)}</g>`).join('') + p('M-7-8h14l4 24h-22z', '#A06A40', 1.8) + L('M-5-5h10', 1.2), [36, 27]);
// Notes to himself, in a hand as straight as a timetable, and the newest of them.
const pin = (x, y, w, h, fill, lines, t = 0) => `<g transform="translate(${x} ${y}) rotate(${t})">` + b(-w / 2, -h / 2, w, h, fill, 1, 1.8) + lines.map((s, i) => say(0, -h / 2 + 11 + i * 10, 7.5, s, INK)).join('') + o(0, -h / 2 + 2, 2, 2, RED, 1) + '</g>';
add('n1notes', pin(-42, -42, 46, 26, CREAM, ['ガスを', '止める'], -2) + pin(14, -46, 50, 26, W, ['薬は', '朝と夜'], 2) + pin(-40, -6, 50, 26, W, ['燃えるごみ', '火・金'], 3) + pin(18, -8, 42, 26, '#FFF1B8', ['鍵は', '右の棚'], -3) + pin(-36, 30, 44, 26, '#FFF1B8', ['電気を', '消す'], -2) + pin(20, 32, 54, 36, '#FFD9DC', ['月島さん', '六時半', '線'], 1), [70, 62]);
add('n1notestaiyaki', `<g transform="translate(-34 0)">${SET_PROPS.n1notes}</g>` + pin(68, -14, 66, 42, '#FFFFFF', ['たい焼き', '三つ', '二時 窓'], 2), [104, 62]);
add('n1notenew', pin(0, 0, 54, 36, '#FFD9DC', ['月島さん', '六時半', '線'], -2), [30, 20]);
// A photo frame on its face, so only the back and its stand can be seen.
add('n1framedown', p('M-26 0l6-9h40l6 9z', DARKWOOD, 2.2) + p('M-9-9l3-5h12l3 5z', '#8C5C3A', 1.8) + L('M-19-4h38', 1.2, '#8C5C3A'), [28, 15]);
// The photo that was lying on its face, standing up: a young woman beside a track, laughing, with a fish-shaped cake in her hand.
const fish = (x, y, k, t = 0) => `<g transform="translate(${x} ${y}) rotate(${t}) scale(${k})">${SET_PROPS.taiyaki}</g>`;
add('n1sumiko', b(-44, -56, 88, 112, '#C98F5A', 1, 2.8) + b(-36, -48, 72, 96, '#F1E2C2', 0, 1.8) + `<svg x="-35" y="-47" width="70" height="94" viewBox="-35 -47 70 94">` + flat(-35, -47, 70, 62, '#E4D2AC') + p('M-35 6q20-16 40-6t34-6v60H-79z', '#C2AE88', 1.4) + L('M-35 34L35 26M-35 44L35 36', 2, '#8F7C60') + p('M-20 48q-2-34 20-34t20 34z', '#F8EFDC', 2) + p('M-15-10q-4-22 15-22t15 22q3 18-4 24h-22q-7-6-4-24z', '#4A3A30', 2) + o(0, -8, 12, 12.500, '#F2DDBB', 2) + p('M-12-9q1-13 12-13t12 13q-6-7-12-7t-12 7z', '#4A3A30', 1.4) + L('M-7-8q2-3 4 0M3-8q2-3 4 0', 1.6) + p('M-4-2q4 6 8 0z', '#8A4A3A', 1.2) + '</svg>' + fish(19, 22, .36, -20) + o(11, 27, 4.5, 4.5, '#F2DDBB', 1.6), [46, 58], [0, 50, 46, 0]);
// Two cakes that have each been broken in half, and the halves traded: two heads on one side of the plate, two tails on the other.
const half = (x, y, head) => `<svg x="${x}" y="${y - 20}" width="28" height="40" viewBox="${head ? -28 : 0} -20 28 40">${SET_PROPS.taiyaki}</svg>` + p(`M${head ? x + 28 : x} ${y - 9}q-3 4 0 8t0 9`, 'none', 2.4, '#7A3A2A');
add('n1halves', o(0, 6, 80, 30, W, 2.4) + o(0, 4, 68, 23, '#EEF1F3', 0) + half(-44, -9, true) + half(-38, 9, true) + half(12, -9, false) + half(18, 9, false), [82, 38]);
// A cup of green tea nobody has drunk, with no steam left.
add('n1coldtea', p('M-14-15q0 22 4 32q10 5 20 0q4-10 4-32z', '#7FA38F', 2.6) + o(0, -15, 14, 4.500, '#F6F1E4', 2.2) + o(0, -14, 10.500, 2.800, '#B9C77A', 0) + L('M-12.500-3q12.500 5 25 0', 1.8, '#F6F1E4'), [17, 23]);
// A sharp wooden pencil.
add('n1pencil', SET_PROPS.redpencil.replace('#D8323C', '#E3B23C').replaceAll('#D8323C', '#2A2433'), SET_DIMS.redpencil, SET_GRIPS.redpencil);
// The fish-shaped cake stall: the drinks stall with another sign.
add('n1fishstall', SET_PROPS.stall.replaceAll('おのみもの', 'たい焼き'), SET_DIMS.stall);
// A country bus stop: a round sign, and a timetable with three buses on it.
add('n1busstop', b(-15, -8, 30, 8, '#B5AEA1', 2, 2.4) + L('M0-8V-96', 6) + L('M0-8V-96', 2.6, '#C3CDD6') + o(0, -108, 19, 19, '#F4F6F8', 2.4) + flat(-18, -113, 36, 10, '#3F6EA8') + say(0, -105, 8, '湖畔', W) + b(-17, -84, 34, 42, CREAM, 1, 2) + say(0, -75, 6, '時刻表', INK) + L('M-15-71h30', 1, M) + [[-62, '9 05'], [-54, '16 00'], [-46, '17 20']].map(([y, t]) => say(0, y, 6, t, INK)).join(''), [22, 128]);

// A kitchen clock at thirteen minutes past midnight.
add('n1clock013', o(0, 0, 30, 30, '#F4EEE0', 3) + many(12, i => `<path d="M0-26v5" stroke="${K}" stroke-width="2" transform="rotate(${i * 30})"/>`) + `<path d="M0 3V-14" stroke="${K}" stroke-width="3.600" stroke-linecap="round" transform="rotate(6.5)"/><path d="M0 4V-21" stroke="${K}" stroke-width="2.400" stroke-linecap="round" transform="rotate(78)"/>` + o(0, 0, 2.6, 2.6, K, 0), [32, 32]);
// Eleven wooden boxes along a wall: five, four and two. Each has a paper label.
const crate = (x, y) => b(x - 17, y - 24, 34, 24, '#C08F58', 1, 2.2) + L(`M${x - 16} ${y - 12}h32`, 1, '#9C6E3E') + b(x - 9, y - 20, 18, 9, W, 0, 1.3) + L(`M${x - 6} ${y - 15.500}h12`, 1, FADED);
add('n1boxes', many(5, i => crate(-72 + i * 36, 0)) + many(4, i => crate(-54 + i * 36, -24)) + crate(-36, -48) + crate(0, -48), [92, 74]);
// One of the boxes, shut and with its lid off, and what the children put in them.
add('n1crate', b(-44, -26, 88, 52, '#C08F58', 1, 2.6) + b(-47, -34, 94, 10, '#CFA06A', 1, 2.4) + L('M-43-4h86M-43 12h86', 1.2, '#9C6E3E') + b(-18, -14, 36, 18, W, 0, 1.6), [48, 36]);
add('n1crateopen', p('M-44-26h88l-7-12h-74z', '#7A5636', 2.4) + b(-44, -26, 88, 52, '#C08F58', 1, 2.6) + L('M-43-8h86M-43 10h86', 1.2, '#9C6E3E') + b(-18, -18, 36, 18, W, 0, 1.6) + L('M-11-11h22M-11-6h15', 1.1, FADED), [46, 40]);
add('n1stone', p('M-22 6q-4-15 10-20q16-7 28 2q12 9 6 19q-6 9-24 8q-16 0-20-9z', '#A9B2B8', 2.4) + L('M-12-5q8-6 18-4M4 8q7 0 11-4', 1.3, '#8A949B'), [25, 18], [0, 8, 62, 0]);
add('n1childnote', `<g transform="rotate(4)">` + b(-34, -30, 68, 60, W, 1, 2.2) + L('M-33 0h66', 1, '#CFCBC2') + say(0, -16, 8, '川の石', INK) + say(0, -5, 7, 'いちばん', INK) + say(0, 11, 7, '遠くまで', INK) + say(0, 22, 7, 'とんだ 七回', INK) + '</g>', [38, 34]);
add('n1jar', b(-17, -18, 34, 42, '#E4F3F6', 6, 2.4) + b(-15, -28, 30, 11, '#C3A15E', 2, 2.2) + L('M-11-10v24M-6-10v8', 2, W) + b(-9, 0, 20, 12, '#FFF6E2', 0, 1.3) + L('M-5 4h12M-5 8h8', 1, FADED), [20, 30], [0, 20, 62, 0]);
// Seven things out of seven boxes, in a row: a stone, three grasshoppers, a mailbox lid, a bell, a collar, a jar and a diary.
const hopper = (x, y) => p(`M${x - 6} ${y}q5-5 12 0q-5 3-12 0z`, '#8C7A3A', 1.2) + L(`M${x - 2} ${y}l-3-6-3 7`, 1.1);
add('n1finds', `<g transform="translate(-62 -7) scale(.42)">${SET_PROPS.n1stone}</g>` + hopper(-44, -2) + hopper(-38, -7) + hopper(-34, -1) + b(-25, -14, 18, 14, '#C4574A', 1, 1.6) + L('M-22-9h12', 1.6, '#F4D9B0') + p('M-2-2q0-10 6-10t6 10z', '#E9B44C', 1.6) + o(4, 0, 1.8, 1.8, K, 0) + L('M4-12v-5', 1.6, RED) + `<ellipse cx="23" cy="-5" rx="9" ry="4.500" fill="none" stroke="${K}" stroke-width="4.600"/><ellipse cx="23" cy="-5" rx="9" ry="4.500" fill="none" stroke="#B5543E" stroke-width="2.200"/>` + o(23, 0, 2, 2, '#E9B44C', 1) + `<g transform="translate(43 -12) scale(.5)">${SET_PROPS.n1jar}</g>` + b(54, -18, 15, 18, '#5D7FA8', 1, 1.6) + b(57, -15, 9, 5, W, 0, 1), [74, 20]);
// A quilt to lay over somebody in bed: the same shape as the one on the futon.
add('n1quilt', p('M-56-34q72-12 160 0q6 14 0 28h-160q-8-14 0-28z', '#7C9BD0', 2.6) + L('M-40-33q-6 14 0 27M-6-37q-5 16 0 31M30-38q-4 16 0 32M66-37q-2 16 0 31', 1.3, '#5F7DB3'), [100, 30, 24, -20]);
// The class of the branch school, in brown and cream: eleven children, their teacher, and a girl at the end of the back row who's looking at something else.
const pupil = (x, y, k, i, look = 0) => { const dark = ['#5B4636', '#4A3A2E', '#6B5340'][i % 3], top = ['#B79E7C', '#D9C7A2', '#9A8467', '#C9B38C'][i % 4], girl = i % 2; return `<g transform="translate(${x} ${y}) scale(${k})">` + p('M-8 22l2-14h12l2 14z', top, 1.5) + (girl ? p('M-9 5q-3-16 9-16t9 16z', dark, 1.5) : '') + o(0, 0, 7.4, 7.6, '#EBD6B4', 1.5) + (girl ? p('M-7.500 0q-1-9 7.500-9t7.500 9q-4-5-7.500-5t-7.500 5z', dark, 1.2) : p('M-7.600-1q0-8 7.600-8t7.600 8q-7-4-15.200 0z', dark, 1.2)) + o(-2.6 + look, 1, 1, 1.3, K, 0) + o(2.6 + look, 1, 1, 1.3, K, 0) + L(look ? 'M1 4.500h2.500' : 'M-2 4q2 2 4 0', 1) + '</g>'; };
add('n1schoolphoto', b(-84, -56, 168, 112, '#FFF9EC', 1, 2.6) + flat(-77, -49, 154, 98, '#E6D3AE') + p('M-58-20L0-44L58-20z', '#8A7F8C', 1.8) + b(-52, -20, 104, 32, '#F6ECD6', 0, 1.8) + [-14, -8, -2, 4].map(y => L(`M-51 ${y}h102`, .9, '#8A7F8C')).join('') + [-40, -16, 24].map(x => b(x, -14, 15, 14, '#8A7F8C', 0, 1.6)).join('') + flat(-77, 26, 154, 23, '#CDB995')
  + [0, 1, 2, 3, 4].map(i => pupil(-34 + i * 19, 6, .95, [1, 2, 0, 4, 3][i], i === 4 ? 2.6 : 0)).join('') + [0, 1, 2, 3, 4, 5].map(i => pupil(-44 + i * 18.5, 26, 1, [2, 5, 4, 7, 6, 8][i])).join('')
  + `<g transform="translate(-62 2) scale(1.250)">` + p('M-9 38l3-28h12l3 28z', '#7E684C', 1.5) + o(0, 0, 7.4, 7.8, '#EBD6B4', 1.5) + p('M-7.600 0q-1-9 7.600-9t7.600 9q-4-5-7.600-5t-7.600 5z', '#8F8272', 1.2) + o(0, -10, 4, 3.4, '#8F8272', 1.3) + o(-2.6, 1, 1, 1.3, K, 0) + o(2.6, 1, 1, 1.3, K, 0) + L('M-2 4q2 2 4 0', 1) + '</g>', [86, 58], [-76, 24, 30, 0]);
// The back of it, in pencil.
add('n1photoback', b(-84, -56, 168, 112, '#F4E9CF', 1, 2.6) + say(0, -4, 20, 'フミ、', '#7B7480') + say(0, 24, 20, 'わらって。', '#7B7480') + L('M-70-44q60 5 140-2M-66 46q70-5 134 1', 1, '#DCCBA4'), [86, 58], [-76, 24, 30, 0]);
add('n1photocorner', b(-84, -56, 168, 112, '#FFF9EC', 1, 2.6) + `<svg x="-77" y="-49" width="154" height="98" viewBox="-77 -49 154 98">` + flat(-77, -49, 154, 98, '#E6D3AE') + b(-120, -60, 130, 84, '#CDB48A', 0, 2.4) + b(-50, -44, 34, 40, '#F2E6CC', 0, 1.8) + flat(-77, 34, 154, 20, '#CDB995') + pupil(-44, 2, 3.2, 4) + pupil(26, 4, 3.4, 3, 3.2) + '</svg>', [86, 58]);
// A bag of flour, and a rail that's been dusted with it: smooth, and then with one set of paw prints that goes out and comes back.
add('n1flour', p('M-20-24q20-6 40 0l3 50h-46z', W, 2.4) + b(-16, -10, 32, 20, '#7FA9C4', 1, 1.6) + say(0, 3.200, 8.600, '小麦粉', W) + L('M-18-20q18-5 36 0', 1.4), [24, 30], [0, 22, 62, 0]);
const rail = flat(-85, -56, 170, 112, '#6E7A5A') + many(5, i => b(-84 + i * 38, -50, 20, 100, '#6B4F3A', 1, 1.6)) + b(-88, -18, 176, 36, '#A9776A', 0, 2.4) + b(-88, -10, 176, 20, '#FBF7EE', 0, 1.6);
const trot = (x, y, t) => `<g transform="translate(${x} ${y}) rotate(${t}) scale(.27)" fill="#8D7B6A"><path d="M0-2q8 0 11 8q2 8-5 8q-3 0-6-2q-3 2-6 2q-7 0-5-8q3-8 11-8z"/><ellipse cx="-12" cy="-5" rx="3.800" ry="5.200"/><ellipse cx="-4.500" cy="-11.500" rx="3.800" ry="5.200"/><ellipse cx="4.500" cy="-11.500" rx="3.800" ry="5.200"/><ellipse cx="12" cy="-5" rx="3.800" ry="5.200"/></g>`;
add('n1railflour', `<svg x="-84" y="-54" width="168" height="108" viewBox="-84 -54 168 108">${rail}</svg>`, [86, 56]);
add('n1railpaws', `<svg x="-84" y="-54" width="168" height="108" viewBox="-84 -54 168 108">${rail}${many(7, i => trot(-76 + i * 17, -5 + i % 2 * 3, 90))}${many(7, i => trot(-68 + i * 17, 4 + i % 2 * 3, -90))}${trot(40, -3, 90)}${trot(40, 5, 90)}</svg>`, [86, 56]);
// What the camera took: an empty track by night, and Mike with their face turned up to something that isn't there.
add('n1nightshot', b(-84, -56, 168, 112, '#FFF9EC', 1, 2.6) + `<svg x="-77" y="-49" width="154" height="98" viewBox="-77 -49 154 98">` + flat(-77, -49, 154, 98, '#2B335C') + p('M-77 2q40-20 80-6t76-8v60H-77z', '#20294A', 0) + flat(-77, 14, 154, 40, '#3B4733') + L('M-77 26H77M-77 36H77', 2.6, '#8A5A3C') + '</svg>' + `<g transform="translate(-6 24)">` + p('M-12 2q-3-20 10-22q14 0 14 22z', W, 2) + p('M3-19q8 3 8 14q-8-3-8-14z', '#4A3A3A', 0) + p('M12 0q12-2 10-12', 'none', 3.4) + `<g transform="rotate(-16 0 -24)">` + o(0, -26, 12, 10.500, W, 2) + p('M-10-32l-2-9 8 4zM10-32l2-9-8 4z', '#E9A35A', 1.6) + p('M2-36q10 2 10 10q-7 1-10-10z', '#E9A35A', 0) + p('M-10-34q10-9 20 0z', '#2E5FA3', 1.8) + o(-4, -27, 1.6, 2.4, K, 0) + o(4, -27, 1.6, 2.4, K, 0) + '</g></g>', [86, 58], [-76, 24, 30, 0]);
// The page somebody cut out of the crew's ledger: the people who got on, with a tick for each. One's been crossed out, and one can't be read.
add('n1crewlist', b(-52, -56, 104, 112, OLD, 0, 2.6) + L('M-50.500-54V54', 2, W) + say(0, -41, 10, '乗客名簿', INK) + L('M-42-34h84', 1, FADED) + ['谷 トメ', '小沢 ヨシオ', '水野 澄子', '水野 作造'].map((n, i) => say(-10, -20 + i * 16, 9.5, n, INK) + (i < 3 ? L(`M28 ${-25 + i * 16}l3.500 5 8-11`, 2, RED) : L(`M-40 ${-23.5 + i * 16}h60`, 2.4, RED))).join('') + `<g fill="#8A6A48"><ellipse cx="-16" cy="42" rx="27" ry="8" opacity=".6"/><ellipse cx="-10" cy="43" rx="18" ry="9.500" opacity=".5"/></g>` + say(17, 46, 8, '外一名', INK) + L('M33 40l3 4 7-9', 2, RED), [54, 58], [0, 52, 40, 0]);
// The ledger with the page missing, and the same ledger with the page pasted back along a strip of thin paper.
const spread = b(-86, -54, 172, 108, '#6B4A2B', 2, 2.6) + b(-81, -50, 81, 100, OLD, 0, 1.8) + many(7, i => L(`M-74 ${-36 + i * 12}h66`, 1, '#CDB88E')) + say(-41, -40, 7, '乗務日誌', FADED);
add('n1ledgergap', spread + b(0, -50, 81, 100, '#E6D3A6', 0, 1.8) + many(7, i => L(`M9 ${-36 + i * 12}h66`, 1, '#C9B183')) + p('M0-50h7V50H0z', '#FFF6E2', 1.4) + L('M0-50V50', 2.4), [88, 56]);
add('n1ledgerfixed', spread + b(0, -50, 81, 100, OLD, 0, 1.8) + `<g transform="translate(40.5 0) scale(.84)">${SET_PROPS.n1crewlist}</g>` + `<rect x="-3" y="-50" width="10" height="100" fill="#FFFDF6" opacity=".85"/>` + L('M0-50V50', 1.4, '#CDB88E'), [88, 56]);
// The stain with a lamp behind it: one character shows through.
add('n1stain', b(-84, -52, 168, 104, '#FBE9BE', 0, 2.6) + `<g fill="#B98E5C"><ellipse cx="-22" cy="0" rx="50" ry="26" opacity=".5"/><ellipse cx="-8" cy="4" rx="34" ry="30" opacity=".35"/></g>` + `<g opacity=".5">${say(-40, 12, 34, '原', '#6B4420')}</g>` + say(50, 12, 20, '外一名', INK) + L('M-80-38H80M-80 40H80', 1, FADED), [86, 54]);
// A message on a phone. It isn't about what it's about.
add('n1message', b(-40, -62, 80, 124, '#3A3F4C', 12, 2.8) + b(-34, -52, 68, 102, '#F3F6FA', 4, 1.4) + say(0, -38, 9, '母', INK) + L('M-28-31h56', 1, '#C9D0DA') + b(-29, -24, 52, 28, W, 6, 1.6) + say(-3, -12, 8, '明日は、', INK) + say(-3, -1, 8, '栗ご飯。', INK) + b(-29, 10, 58, 28, W, 6, 1.6) + say(0, 22, 7.200, '二合で足りる？', INK) + say(0, 33, 7.200, '三合？', INK), [42, 64]);
// A bowl of rice with chestnuts.
add('n1kuri', p('M-26-4h52q-2 24-16 26h-20q-14-2-16-26z', '#7FA6C4', 2.4) + p('M-26-4q4-16 26-17t26 17z', '#FFF6E2', 2.2) + many(3, i => p(`M${-15 + i * 12} ${-9 - (i % 2) * 5}q5-8 10 0-2 5-5 5t-5-5z`, '#F2C04C', 1.6)), [30, 24]);
// The card at the back of an old school reader: one borrower, over and over.
add('n1card', b(-62, -58, 124, 116, '#F1E2C2', 2, 2.6) + say(0, -43, 9, '月見沢分校 貸出カード', FADED) + L('M-56-35h112', 1.4, FADED) + many(5, i => say(4, -22 + i * 17, 11.500, '原 千鶴', INK) + say(-42, -22 + i * 17, 8, `${i + 4}月`, FADED) + L(`M-56 ${-15 + i * 17}h112`, 1, '#D3BE92')), [64, 60]);
// A line of the crew ledger: how long the train should have stopped, and how long it did.
add('n1stoplog', b(-86, -50, 172, 100, OLD, 2, 2.6) + say(0, -32, 11, '月見沢 停車', INK) + L('M-78-24H78M-78 0H78M-78 24H78M-26-24V44', 1.4, FADED) + say(-52, -6, 11, '所定', FADED) + say(-52, 18, 11, '実際', FADED) + say(-52, 40, 11, '事由', FADED) + say(26, -5, 15, '四分', INK) + say(26, 19, 15, '三分', RED) + say(26, 41, 11, '指令による', INK), [88, 52]);
// The loan form from the lost-and-found office, and the receiver of an old black telephone.
add('n1loanform', b(-34, -46, 68, 92, W, 2, 2.6) + say(0, -31, 9.5, '物品申請書', INK) + L('M-28-25h56', 1.4) + say(0, -12, 7.5, '録音機 一台', INK) + say(0, 1, 7.5, '写真機 一台', INK) + say(0, 14, 7.5, '補助員 一台', INK) + say(0, 27, 7.5, '小麦粉 1kg', INK) + L('M-28-8h56M-28 5h56M-28 18h56M-28 31h56', .8, '#B9BEC6') + b(18, 34, 10, 8, W, 1, 1), [36, 48], [-29, 26, 46, 0]);
add('n1receiver', p('M-12-36q-9 0-9 9v8q0 5 6 5h8v44h-8q-6 0-6 5v8q0 9 9 9h6q15-5 15-44T-6-36z', '#3A3F4C', 2.6) + L('M-12 48q-10 8-2 14t-4 12', 2.6, '#3A3F4C'), [24, 52], [6, 4, 50, 0]);
// A stone doorsill with its two grooves, worn hollow in one place: halfway along. Then a railway lantern, as it came out of the mud, and the name scratched into the bottom of it.
add('n1sill', b(-88, -30, 176, 62, '#A9A49A', 3, 2.8) + L('M-84-8H84M-84 10H84', 5, '#7C776E') + `<ellipse cx="2" cy="1" rx="22" ry="19" fill="#8E897F"/><ellipse cx="2" cy="3" rx="13" ry="11" fill="#7C776E"/>` + L('M-70-22l12 3M52-21l16-3M-52 24l18-2M44 25l14-3', 1.4, '#7C776E') + o(-76, 24, 9, 4, '#8A7A58', 0) + o(70, 27, 12, 4, '#8A7A58', 0), [90, 34]);
const rustyLamp = L('M-16-34q0-20 16-20t16 20', 3.4) + b(-14, -40, 28, 12, '#8A5A3C', 2, 2.4) + b(-20, -28, 40, 50, '#9C6A45', 3, 2.6) + o(0, -4, 13, 14, '#C9D4CF', 2.4) + L('M-7-10l8 12M4-12l-4 7', 1.6, W) + b(-24, 22, 48, 10, '#8A5A3C', 2, 2.4);
add('n1lantern', rustyLamp + p('M-26 32q-6-14 10-10 6-8 16 0 14-4 12 10z', '#7A6A50', 1.8) + o(-14, -22, 3, 2.5, '#6B4A2B', 0) + o(15, 12, 2.500, 4, '#6B4A2B', 0), [28, 56], [0, -52, 28, 0]);
add('n1lanternname', o(0, 0, 76, 56, '#8A5A3C', 2.8) + o(0, 0, 66, 47, '#9C6A45', 1.6) + `<g fill="none" stroke="#F0DFC0" stroke-width="3.400" stroke-linecap="round">${say(0, 18, 50, '原', '#F0DFC0')}</g>` + o(-44, -20, 7, 5, '#7A4E30', 0) + o(46, 22, 9, 5, '#7A4E30', 0) + o(40, -26, 4, 3, '#7A4E30', 0), [78, 58]);
// Gen's newest note to himself. Red is for what can still be changed.
add('n1rednote', b(-46, -44, 92, 88, '#FFF6E2', 1, 2.6) + o(0, -38, 5, 5, '#C0392B', 1.6) + say(0, -14, 18, '満月', RED) + say(0, 10, 15, '零時十三分', RED) + say(0, 34, 18, '駅', RED), [48, 48]);
// The last page of Gen's notebook: circle after circle, and the last one is red.
add('n1moonred', b(-86, -56, 172, 112, '#FFF6E2', 3, 2.8) + L('M0-56V56', 2.4) + many(4, r => many(6, i => o(-74 + i * 12.500, -38 + r * 18, 4, 4, '#F4D35E', 1.4))) + many(2, r => many(6, i => o(12 + i * 12.500, -38 + r * 18, 4, 4, '#F4D35E', 1.4))) + o(14, 0, 7, 7, '#E0483E', 2) + say(50, 5, 12, '620', RED), [88, 58]);
// The sign on the door of a very small department.
add('n1lostsign', b(-88, -34, 176, 68, '#C99A66', 4, 3) + L('M-80-16q60 6 158-3M-82 20q70-6 160 2', 1.2, '#A87B4C') + say(0, 11, 31, '遺失列車係', INK) + o(-78, -25, 3, 3, '#6B4A2B', 1.2) + o(78, -25, 3, 3, '#6B4A2B', 1.2), [90, 36]);
// A pocket notebook full of full moons.
add('n1moonbook', b(-74, -50, 148, 100, '#FFF6E2', 2, 2.6) + L('M0-50v100', 1.8) + many(70, i => { const c = i % 14, r = Math.floor(i / 14); return i < 66 ? o((c < 7 ? -64 : -56) + c * 9.2, -38 + r * 15, 3.2, 3.2, '#F4D35E', 1.1) : ''; }) + L('M-68 44h60M8 44h60', .9, '#CDB995'), [76, 52]);
// The same lantern before it was cleaned: the name is there, under the rust.
add('n1lanternrust', SET_PROPS.n1lanternname + `<g opacity=".72">${o(-16, -8, 17, 9, '#7A4E30', 0) + o(14, 12, 19, 8, '#8A5A3C', 0) + o(-2, 16, 9, 6, '#6B4228', 0) + o(20, -14, 10, 6, '#7A4E30', 0)}</g>`, [78, 58]);
// A no-entry board on a post.
add('n1noentry', b(-3, 6, 6, 62, '#8A929A', 1, 2.2) + b(-38, -50, 76, 60, W, 2, 2.6) + o(0, -29, 15, 15, RED, 2) + b(-10, -32, 20, 6, W, 0, 1.2) + say(0, 2, 12, '立入禁止', RED), [40, 68]);
// A fallen log to sit on.
add('n1log', b(-60, -10, 120, 20, '#9C7248', 9, 2.6) + o(56, 0, 7, 10, '#E3C393', 2.2) + o(56, 0, 3.500, 5.500, 'none', 1.4) + L('M-46-3h34M-20 4h46M4-4h30', 1.4, '#7A5636'), [64, 12]);
// A cassette recorder on its back, with its microphone.
add('n1recorder', b(-34, -14, 68, 30, '#4B5563', 3, 2.4) + b(-20, -9, 32, 16, '#C3CDD6', 1, 1.8) + o(-12, -1, 4, 4, W, 1.4) + o(4, -1, 4, 4, W, 1.4) + many(4, i => b(-28 + i * 10, 10, 8, 5, i ? '#E9E4D8' : RED, 1, 1.2)) + many(3, i => L(`M18 ${-7 + i * 5}h11`, 1.6, '#9DABB6')), [36, 18]);
// A family grave, with the name cut into the stone and flowers on both sides.
add('n1grave', b(-30, -10, 60, 10, '#B9BEC2', 0, 2.2) + b(-22, -24, 44, 14, '#C9CED2', 0, 2.2) + b(-14, -76, 28, 52, '#D6DADD', 1, 2.4) + down(0, -62.500, 9, '佐々木家', INK) + [-25, 25].map(x => b(x - 3, -24, 6, 14, '#A8AEB3', 1, 1.6) + L(`M${x}-24v-12M${x}-26l-5-9M${x}-26l5-9`, 1.6, '#5E9E5C') + o(x, -38, 3, 3, '#F4D35E', 1.2) + o(x - 5, -35, 3, 3, W, 1.2) + o(x + 5, -35, 3, 3, W, 1.2)).join(''), [34, 78]);

// ---------- Places ----------
// The records room with everything packed: the same shelves with nothing on them.
const bareShelf = (x, w) => b(x, -98, w, 250, '#E9D3AC', 0, 2.4) + many(6, i => b(x + 4, -94 + i * 41, w - 8, 35, '#D6B98A', 0, 1.4) + flat(x + 5, -93 + i * 41, w - 10, 8, '#B9976A'));
SET_PLACES.n1barelib = wide => { const r = flat(-60, -260, 460, 520, '#F6E8CF') + bareShelf(-14, 138) + bareShelf(214, 138) + p('M140 112V46q0-28 28-28t28 28v66z', '#CDEBF7', 2.4) + L('M168 18v94M140 66h56', 1.6) + b(132, 110, 72, 6, '#C9975F', 1, 2) + flat(-60, 152, 460, 110, '#E8C49A') + L('M-60 152H400', 2.4); return wide ? r : `<g transform="translate(-59.500 -6) scale(1.350)">${r}</g>`; };
// The records room's big window by day and at dusk. The old one in anime-sets.js always has a moon in it.
const hour = (s, sky, hill, grass, weed, sun) => s.replaceAll('#26305C', sky).replaceAll('#1B2547', hill).replaceAll('#3A4630', grass).replaceAll('#7FA06A', weed).replaceAll('#FFF3C4', sun).replace(/<ellipse[^>]*rx="1\.5"[^>]*\/>/g, '');
SET_PLACES.n1lineday = () => hour(SET_PLACES.oldline(), '#CDEBF7', '#93B59B', '#B5D59A', '#5E9E5C', '#FFFFFF');
SET_PLACES.n1lineopen = () => hour(SET_PLACES.oldlineopen(), '#CDEBF7', '#93B59B', '#B5D59A', '#5E9E5C', '#FFFFFF').replaceAll('#F4FAFF', '#8A5A3C');
SET_PLACES.n1linedusk = () => hour(SET_PLACES.oldlineopen(), '#F7C48D', '#8A94B8', '#8FA878', '#5B7F58', '#FFF3C4').replaceAll('#F4FAFF', '#8A5A3C');
// Four days before the full moon: the left edge of it is still missing, and the rails have nothing to shine with.
SET_PLACES.n1linewax = () => SET_PLACES.oldlineopen().replaceAll('#F4FAFF', '#8A5A3C').replace(/<ellipse[^>]*fill="#FFF3C4"[^>]*\/>/, o(238, 30, 13, 13, '#FFF3C4', 0) + '<path d="M238 16.200a13.800 13.800 0 0 0 0 27.600a8 13.800 0 0 1 0-27.600z" fill="#26305C"/>');
// The same window on the night after a full moon, and a bedroom window with a full moon in it.
SET_PLACES.n1linewane = () => SET_PLACES.oldlineopen().replaceAll('#F4FAFF', '#8A5A3C').replace(/<ellipse[^>]*fill="#FFF3C4"[^>]*\/>/, o(238, 30, 13, 13, '#FFF3C4', 0) + '<path d="M238 16.200a13.800 13.800 0 0 1 0 27.600a11.500 13.800 0 0 0 0-27.600z" fill="#26305C"/>');
SET_PLACES.n1moonwindow = wide => flat(-60, -60, 460, 320, '#8C86A6') + b(166, 14, 136, 104, '#26305C', 0, 3) + o(262, 42, 15, 15, '#FFF3C4', 0) + [[184, 30], [212, 54], [286, 78], [192, 88]].map(([x, y]) => o(x, y, 1.5, 1.5, '#FFF', 0)).join('') + p('M168 116v-18q34-16 66-6t66-4v28z', '#1B2547', 0) + L('M234 14v104', 2.6) + b(160, 116, 148, 7, '#6B5A62', 1, 2) + (wide ? flat(-60, 152, 460, 110, '#A08A72') + L('M-60 152H400', 2.4) : '');
// The station in the village on its last night: one short platform, one lamp, one sign, and the dark shape of the hill with a path going up it.
SET_PLACES.n1village = wide => { const s = flat(-60, -60, 460, 320, '#26305C') + o(286, 20, 15, 15, '#FFF3C4', 0) + [[40, 12], [96, 34], [150, 10], [214, 40], [330, 54]].map(([x, y]) => o(x, y, 1.500, 1.500, '#FFF', 0)).join('') + p('M-60 100q90-70 190-58t110 4t160 40V160H-60z', '#1B2547', 0) + `<path d="M110 140q30-26 58-34t40-42" fill="none" stroke="#4A5A86" stroke-width="3" stroke-dasharray="6 5"/>` + p('M196 58l10-9 10 9zM198 58h16v9h-16z', '#2F3A66', 1.2) + b(203, 60, 6, 5, '#FFD98A', 0, .8)
    + b(24, 78, 76, 46, '#F4EEE0', 1, 2.4) + b(24, 110, 76, 7, '#3F6EA8', 0, 0) + say(62, 101, 15, '月見沢', INK) + L('M34 124v28M90 124v28', 3.4) + L('M258 152V62q0-8 8-8h6', 5) + L('M258 152V62q0-8 8-8h6', 2.4, '#8FA0B8') + p('M264 54h18l5 9h-28z', '#5E6B84', 2) + `<path d="M260 64L232 152h82L286 64z" fill="#FFE9A8" opacity=".3"/>`;
  return wide ? s + flat(-60, 152, 460, 110, '#8C8376') + L('M-60 152H400', 2.4) + flat(-60, 158, 460, 5, '#F4EEE0') : s; };
// The front of Tsukishima's parents' house: a lattice door that slides, and never slides all the way.
const lattice = (x, y, h) => b(x, y, 62, h, '#C99A66', 0, 2.4) + flat(x + 6, y + 6, 50, h - 12, '#F6EBD2') + L(many(5, i => `M${x + 14 + i * 8.500} ${y + 6}v${h - 12}`) + `M${x + 6} ${y + h * .64}h50`, 1.8, '#8A5E3A') + b(x + 52, y + h * .5, 4, 16, '#4A3A30', 1, 0);
const houseFront = half => wide => { const h = wide ? 124 : 200, y = 30, s = flat(-60, -60, 460, 320, '#EADBC0') + b(-60, -60, 460, 78, '#5E6B84', 0, 2.4) + L(many(16, i => `M${-50 + i * 28}-60V18`), 1.6, '#46526A') + b(-60, 18, 460, 6, '#8A5E3A', 0, 1.8) + b(104, y - 6, 132, h + 8, '#8A5E3A', 0, 2.4) + b(110, y, 120, h, half ? '#FFE2A0' : '#3A3230', 0, 1.8)
    + (half ? b(150, y + h * .18, 60, 5, '#C99A66', 0, 1.2) + flat(110, y + h * .78, 120, h * .22, '#C9A070') : '') + lattice(half ? 138 : 168, y, h) + lattice(108, y, h)
    + b(248, 66, 15, 40, '#F6EBD2', 1, 2) + say(255.500, 82, 11, '月', INK) + say(255.500, 97, 11, '島', INK) + o(256, 48, 8, 9, '#FFE9A8', 2);
  return wide ? s + flat(-60, 152, 460, 110, '#B7AFA2') + L('M-60 152H400', 2.4) + b(96, 150, 148, 7, '#9A938A', 1, 2) + p('M286 152l5-24h30l5 24z', '#B5653E', 2) + o(306, 112, 22, 19, '#6FA36B', 2) + o(296, 106, 2.500, 2.500, '#F2A0A8', 0) + o(314, 112, 2.500, 2.500, '#F2A0A8', 0) : s; };
SET_PLACES.n1front = houseFront(false);
SET_PLACES.n1fronthalf = houseFront(true);
// The topmost house in the village, fifty years ago, with its door stuck in the same place.
SET_PLACES.n1tophouse = wide => { const s = flat(-60, -60, 460, 320, '#F0DFB8') + p('M-60 96q80-50 170-30t120-6 170 20V160H-60z', '#D3BE92', 1.4) + p('M176 44L250 8l96 36z', '#8F7C60', 2.4) + b(190, 44, 142, 112, '#E6D3AE', 0, 2.4) + b(212, 68, 78, 88, '#6B5A42', 0, 2) + b(212, 68, 40, 88, '#C9AE80', 0, 2) + b(236, 68, 40, 88, '#D6BE94', 0, 2) + L('M220 68v88M228 68v88M246 68v88M256 68v88M266 68v88', 1.4, '#8F7C60') + b(302, 74, 20, 26, '#C9AE80', 0, 1.8) + `<path d="M176 156q-70 10-110 44" fill="none" stroke="#B79F74" stroke-width="14"/>`;
  return wide ? s + flat(-60, 156, 460, 110, '#D3BE92') + L('M-60 156H400', 2) + p('M150 158q-50 16-70 60h60q4-34 60-60z', '#E6D3AE', 0) : s; };
// The same village station a little later: one small light is coming down the path.
SET_PLACES.n1villagelight = wide => SET_PLACES.n1village(wide) + `<g stroke="none"><circle cx="160" cy="108" r="17" fill="#FFD98A" opacity=".25"/><circle cx="160" cy="108" r="9" fill="#FFD98A" opacity=".5"/></g>` + o(160, 108, 3.5, 4.5, '#FFEDB8', 1.6);
// The lake with the water let down: wide banks of dried mud, a flight of stone steps, two gateposts, and an old line of track running down into what's left.
SET_PLACES.n1lowlake = wide => { const s = flat(-60, -60, 460, 320, '#CDE9F6') + p('M-60 62q60-44 130-30t110-10 160 26V120H-60z', '#93B49B', 1.8) + p('M-60 92H400V150H-60z', '#A8957A', 1.8) + p('M40 106q60-10 130-6t120 8q-20 14-90 16T40 106z', '#7FB2CC', 1.8) + L('M84 108h26M150 104h30M206 110h30', 1.6, W)
    + many(5, i => b(-6 + i * 5, 96 + i * 8, 46 - i * 2, 8, '#C4BEB2', 0, 1.6)) + b(286, 84, 9, 30, '#B8B2A6', 1, 2) + b(316, 84, 9, 30, '#B8B2A6', 1, 2) + L('M196 120L150 168M222 120L214 168', 3.4, '#8A5A3C') + L('M190 126h32M182 134h37M173 143h43M163 153h52', 3, '#5E4A3C');
  return wide ? s + p('M-60 148q120-14 230-4t230-4V262H-60z', '#8FA36B', 2) + L('M20 168l6-8 4 8M90 178l6-8 4 8M262 172l6-8 4 8M306 184l6-8 4 8', 1.8, '#5F7A48') : s + flat(-60, 148, 460, 120, '#A8957A'); };
// The bank above the lake, where the village's bell hangs now, between two posts under a small roof.
SET_PLACES.n1bellbank = wide => { const s = flat(-60, -60, 460, 320, '#CDE9F6') + p('M-60 74q80-44 170-26t120-10 170 26V130H-60z', '#93B49B', 1.8) + flat(-60, 104, 460, 60, '#A8957A') + L('M-60 104H400', 1.8) + p('M-20 122q70-10 130-4t70 8q-50 12-110 10t-90-14z', '#7FB2CC', 1.6);
  return s + p('M-60 148q120-10 230-4t230-4V262H-60z', '#9DC07F', 2) + b(216, 50, 9, 112, '#8A6A4A', 0, 2.4) + b(300, 50, 9, 112, '#8A6A4A', 0, 2.4) + b(210, 62, 106, 8, '#8A6A4A', 0, 2.2) + p('M196 50L262 22l68 28z', '#5E6B84', 2.4) + L('M262 70v8', 3) + p('M246 106q-2-28 16-28t16 28z', '#8C7A3E', 2.6) + b(242, 104, 40, 6, '#8C7A3E', 2, 2.2) + L('M262 110v26', 2.4, '#C9B183') + o(262, 112, 4, 4, '#5B4C22', 1.6); };
// The same bank in thick fog, the fog with nothing in it at all, and the bank again once it has lifted, under a full moon.
const fogBands = (k = 1) => `<g fill="#E9EEF2">${[[40, 96, 190, 22], [250, 78, 170, 18], [120, 130, 230, 20], [300, 150, 190, 20], [30, 172, 190, 18]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" opacity="${.55 * k}"/>`).join('')}</g>`;
SET_PLACES.n1fogbank = wide => SET_PLACES.n1bellbank(wide).replace('#CDE9F6', '#C4CDD6') + `<rect x="-60" y="-60" width="460" height="320" fill="#DCE3E9" opacity=".62"/>` + fogBands() + `<g opacity=".8">${b(216, 50, 9, 112, '#8A6A4A', 0, 2.4) + b(300, 50, 9, 112, '#8A6A4A', 0, 2.4) + b(210, 62, 106, 8, '#8A6A4A', 0, 2.2) + p('M196 50L262 22l68 28z', '#5E6B84', 2.4) + L('M262 70v8', 3) + p('M246 106q-2-28 16-28t16 28z', '#8C7A3E', 2.6) + b(242, 104, 40, 6, '#8C7A3E', 2, 2.2) + L('M262 110v26', 2.4, '#C9B183') + o(262, 112, 4, 4, '#5B4C22', 1.6)}</g>`;
SET_PLACES.n1fog = () => flat(-60, -60, 460, 320, '#CBD4DC') + flat(-60, 150, 460, 110, '#B7B0A4') + fogBands(1.2) + fogBands(.8);
SET_PLACES.n1bankmoon = wide => SET_PLACES.n1bellbank(wide).replace('#CDE9F6', '#26305C').replace('#93B49B', '#1B2547').replace('#A8957A', '#4A4658').replace('#7FB2CC', '#7C8CC0').replace('#9DC07F', '#3D4F48') + o(150, 24, 14, 14, '#FFF3C4', 0) + [[40, 20], [92, 36], [186, 12], [330, 20]].map(([x, y]) => o(x, y, 1.5, 1.5, '#FFF', 0)).join('') + L('M60 124h30M110 130h26M72 132h18', 2, '#FFF3C4');
// What's left of the village station: the stone platform, two posts where the sign was, and rails coming up out of the mud.
SET_PLACES.n1lowstation = wide => { const s = flat(-60, -60, 460, 320, '#CDE9F6') + p('M-60 60q90-56 190-40t110 4 160 26V140H-60z', '#93B49B', 1.8) + p('M-60 96q120-12 230-4t230-6V160H-60z', '#A8957A', 1.8) + `<path d="M96 134q40-20 66-36t44-44" fill="none" stroke="#C7B697" stroke-width="7"/>` + b(194, 46, 26, 7, '#C4BEB2', 1, 1.6)
    + L('M34 72v60M88 72v60', 5, '#6B5A4A') + L('M34 82h54', 2.4, '#6B5A4A') + L('M254 132V70q0-6 6-6', 4, '#7A4E30');
  return wide ? s + b(-70, 130, 480, 24, '#B8B2A6', 0, 2.4) + L(many(9, i => `M${-30 + i * 46} 131v22`), 1.4, '#8E897F') + flat(-60, 154, 460, 110, '#9A866A') + L('M-60 178H400M-60 192H400', 3.6, '#8A5A3C') + L(many(14, i => `M${-50 + i * 32} 172v26`), 5, '#6B5648') : s + b(-70, 132, 480, 130, '#B8B2A6', 0, 2.4) + L(many(9, i => `M${-30 + i * 46} 133v80`), 1.4, '#8E897F'); };
// The old station at night, with the full moon over it.
SET_PLACES.n1moonstation = wide => SET_PLACES.n1lowstation(wide).replaceAll('#CDE9F6', '#26305C').replaceAll('#93B49B', '#1B2547').replaceAll('#A8957A', '#4A4658').replaceAll('#9A866A', '#4F4A56').replaceAll('#B8B2A6', '#8A8CA0').replaceAll('#8E897F', '#63667C').replaceAll('#C7B697', '#8E8AA0').replaceAll('#C4BEB2', '#9A9CB4').replaceAll('#8A5A3C', '#B9A6A0') + o(150, 22, 14, 14, '#FFF3C4', 0) + [[30, 18], [84, 34], [226, 12], [300, 26], [334, 8]].map(([x, y]) => o(x, y, 1.5, 1.5, '#FFF', 0)).join('');
SET_PLACES.n1moonhouse = wide => SET_PLACES.n1lowhouse(wide).replaceAll('#CDE9F6', '#26305C').replaceAll('#93B49B', '#1B2547').replaceAll('#A8957A', '#4A4658').replaceAll('#B3A07C', '#5A5666').replaceAll('#7FB2CC', '#7C8CC0').replaceAll('#B7A98C', '#77748A').replaceAll('#C4BEB2', '#9A9CB4').replaceAll('#A9A49A', '#B4B6CC') + o(90, 24, 14, 14, '#FFF3C4', 0) + [[30, 14], [150, 30], [226, 12], [310, 24]].map(([x, y]) => o(x, y, 1.5, 1.5, '#FFF', 0)).join('');
// The 0:13, seen from the platform: an old red carriage with warm windows. Its door is open, or shut.
const redTrain = open => wide => { const win = x => b(x, 44, 40, 36, '#FFE3A0', 4, 2.4) + L(`M${x + 20} 44v36`, 2) + L(`M${x + 5} 52l7-5`, 1.6, W);
  return flat(-60, -60, 460, 320, '#26305C') + o(40, -4, 10, 10, '#FFF3C4', 0) + b(-80, 12, 500, 12, '#5B4A52', 6, 2.6) + b(-80, 22, 500, 122, '#B8403A', 0, 2.8) + b(-80, 90, 500, 7, '#F2D9A0', 0, 1.6) + [-46, 4, 56, 222, 274, 326].map(win).join('') + L('M-80 34H420', 1.4, '#8A2C2A')
    + (open ? b(128, 30, 72, 114, '#FFE3A0', 2, 2.8) + b(134, 92, 60, 52, '#8A6A4C', 0, 0) + L('M134 92h60', 1.6, '#6B4F38') + b(122, 30, 10, 114, '#9C332F', 0, 2) + b(196, 30, 10, 114, '#9C332F', 0, 2) : b(128, 30, 36, 114, '#A83833', 2, 2.6) + b(164, 30, 36, 114, '#A83833', 2, 2.6) + b(135, 42, 22, 34, '#FFE3A0', 3, 2) + b(171, 42, 22, 34, '#FFE3A0', 3, 2))
    + b(-80, 144, 500, 10, '#3A3236', 0, 2) + flat(-60, 154, 460, 110, '#8A8CA0') + L('M-60 154H400', 2.6) + (wide ? L(many(9, i => `M${-30 + i * 46} 156l${(i - 4) * 9} 60`), 1.2, '#63667C') : ''); };
SET_PLACES.n1redtrain = redTrain(true);
SET_PLACES.n1redshut = redTrain(false);
// One window of it. A young woman is eating a fish-shaped cake, and she's started at the tail.
SET_PLACES.n1redwindow = () => flat(-60, -60, 460, 320, '#B8403A') + b(66, 14, 208, 150, '#FFE3A0', 12, 4) + b(66, 128, 208, 36, '#8A6A4C', 0, 0) + `<path d="M66 128h208" stroke="#6B4F38" stroke-width="2.400"/>` + b(66, 14, 208, 150, 'none', 12, 4) + b(-60, 184, 460, 14, '#F2D9A0', 0, 2.4)
  + p('M118 164q0-44 52-44t52 44z', '#F8EFDC', 3) + p('M130 92q-8-54 40-54t40 54q6 34-8 44h-64q-14-10-8-44z', '#4A3A30', 3) + o(170, 90, 29, 31, '#F7D9BE', 3) + p('M141 86q2-32 29-32t29 32q-14-16-29-16t-29 16z', '#4A3A30', 2) + L('M153 90q5-6 10 0M177 90q5-6 10 0', 2.6) + p('M160 102q10 10 20 0z', '#B5564A', 2) + o(151, 100, 4, 2.5, '#F0A79A', 0) + o(189, 100, 4, 2.5, '#F0A79A', 0) + `<g transform="translate(206 120) scale(-1 1) rotate(-14)">${SET_PROPS.taiyaki}</g>` + o(206, 131, 9, 9, '#F7D9BE', 2.4);
// Where the topmost house stood: a square of foundation stones on the hill, a doorsill, and the whole valley below.
SET_PLACES.n1lowhouse = wide => { const s = flat(-60, -60, 460, 320, '#CDE9F6') + p('M-60 70q80-40 170-22t120-10 170 26V130H-60z', '#93B49B', 1.8) + p('M-60 104q100 0 200 6t260-10V160H-60z', '#A8957A', 1.8) + p('M20 118q50-8 96-4t60 8q-40 10-90 8t-66-12z', '#7FB2CC', 1.6);
  return s + p('M-60 142q130-12 240-4t220-4V262H-60z', '#B3A07C', 2) + (wide ? p('M150 168L186 136H352L372 168z', '#B7A98C', 2) + many(6, i => b(146 + i * 38, 164, 34, 12, '#C4BEB2', 2, 1.8)) + many(5, i => b(188 + i * 33, 130, 28, 8, '#C4BEB2', 2, 1.6)) + b(196, 163, 76, 12, '#A9A49A', 1, 2) + L('M200 167h68M200 171h68', 1.4, '#7C776E') : ''); };
// The timetable office of fifty years ago, at night: wooden walls, a calendar, a big round clock and the moon.
SET_PLACES.n1nightoffice = wide => { const s = flat(-60, -60, 460, 320, '#8A7A86') + flat(-60, 96, 460, 64, '#6B5560') + L('M-60 96H400', 2.4) + many(16, i => L(`M${-50 + i * 30} 96V152`, 1, '#55424C'))
  + b(128, 2, 84, 84, '#26305C', 1, 3.4) + o(186, 26, 10, 10, '#FFF3C4', 0) + L('M170 2v84M128 44h84', 2.6, '#D9C7A6') + b(122, 84, 96, 7, '#B98050', 1, 2.2) + o(62, 26, 20, 20, '#F4EEE0', 2.8) + L('M62 26l1-9M62 26l13 2', 2.4) + b(14, 44, 26, 34, '#F4EEE0', 1, 1.8) + flat(15, 45, 24, 9, '#D2485A') + many(3, i => L(`M18 ${60 + i * 6}h18`, 1.2, M));
  return wide ? s + flat(-60, 152, 460, 110, '#7A5F4C') + L('M-60 152H400', 2.4) + L('M-60 170H400M-60 190H400', 1.1, '#5E4838') : `<g transform="translate(-59.500 -6) scale(1.350)">${s}</g>`; };
// The Sasakis' old shed: boards, one bare bulb, and nothing else but what's been left there.
SET_PLACES.n1shed = wide => { const s = flat(-60, -60, 460, 320, '#9A7B5C') + many(20, i => L(`M${-56 + i * 24}-60V152`, 1.2, '#7A5E44')) + flat(-60, 20, 460, 7, '#7A5E44') + L('M170-60V22', 1.6) + o(170, 30, 6, 8, '#FFF3C4', 2) + b(166, 18, 8, 6, '#5E5148', 1, 1.6) + `<ellipse cx="170" cy="34" rx="90" ry="60" fill="#FFF3C4" opacity=".22"/>`;
  return wide ? s + flat(-60, 152, 460, 110, '#7F6A55') + L('M-60 152H400', 2.4) : s; };
// A graveyard on a hill above the town, with other families' stones a little way off.
SET_PLACES.n1graveyard = wide => { const stone = (x, y, k) => b(x - 9 * k, y - 34 * k, 18 * k, 26 * k, '#C6CCD0', 1, 1.8) + b(x - 14 * k, y - 8 * k, 28 * k, 8 * k, '#B4BBC0', 0, 1.8);
  return flat(-60, -60, 460, 320, '#CDEBF7') + p('M-60 96q70-50 150-26t140-10t170 20V160H-60z', '#93B59B', 2.2) + flat(-60, 128, 460, 140, '#B5D59A') + L('M-60 128H400', 2.2) + [40, 82, 262, 304].map(x => stone(x, 144, 1)).join('') + p('M140 200q20-40 24-72h14q4 32 24 72z', '#DCD3C2', 1.8); };
