// Props and places for My First Local Train, the N5 anime. They join the ones in anime-sets.js, in the same form and already in color. All original.
import { SET_HOLDS, SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES, onPage } from './anime-sets.js';
import { K, W, M, p, o, b } from './manga-props.js';
import { backdrop } from './manga-art.js'; // used only when a picture is drawn
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`, at = (x, y, k, s, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${s}</g>`;
const INK = '#2A2433', RED = '#D2485A', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2', BLUE = '#2C4E86', OLD = '#A58A70', BROWN = '#7A5A3C';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };
for (const n of ['n5croquette', 'n5half']) SET_HOLDS[n] = 'level';

// ---------- The old stamp book. Every station has two pages: notes on the left, the stamp on the right. ----------
const spread = (left, right) => p('M0 50q-32-10-88-3v6q56-7 88 4q32-11 88-4v-6q-56-7-88 3z', '#8C4A3A', 2.4) + p('M0-48q-30-11-82-4v98q52-7 82 4q30-11 82-4v-98q-52-7-82 4z', '#F6E7C8', 2.8) + L('M0-48v98', 2) + L('M-5-46v92M5-46v92', .8, '#C9AE82') + L('M-76 41q46-6 70 3M76 41q-46-6-70 3', 1, '#C9AE82') + left + right;
// Handwriting is set letter by letter. In the book it follows the bow of the page: this is how far down a letter sits, and how much it turns, when it's d from the middle of its page.
const bow = (d, on) => on ? [3.5 * (d / 38) ** 2, Math.atan(7 * d / 38 ** 2) * 57.3] : [0, 0];
// Two children's handwriting, fifty years old: Chiyo's is small and neat, in blue ink. Kenzō's is big and crooked, in pencil.
const neat = (x, y, s, size = 8.5) => onPage(x, y, size, s, '#3F5F9A');
const rough = (x, y, s, size = 10.5, paged = true, gap = .98) => [...s].map((c, i) => { const d = (i - (s.length - 1) / 2) * size * gap, [dy, turn] = bow(d, paged); return say(0, 0, size, c, '#6A5A50', `transform="translate(${(x + d).toFixed(1)} ${(y + dy + [0, 1.8, -1.2, 1, -.8][i % 5]).toFixed(1)}) rotate(${([-7, 5, -3, 9, -5][i % 5] + turn).toFixed(1)})"`); }).join('');
const MARKS = { // what's in the middle of each station's stamp, about 24 across
  book: 'M0-7q-5-3-11-1v14q6-2 11 1q5-3 11-1v-14q-6-2-11 1zM0-7v14M-8-3l5 1M-8 1l5 1M8-3l-5 1M8 1l-5 1',
  fish: 'M-11 1q7-9 15-1l6-5v12l-6-5q-8 8-15-1zM-6-1v.1M-2-3q2 4 0 8M-4-10q-2-2 0-4M3-10q-2-2 0-4',
  bell: 'M-8 5q3-3 3-8q0-7 5-7t5 7q0 5 3 8zM-3 8q3 3 6 0M0-10v-2',
  bath: 'M-11 2q11 5 22 0q-1 7-11 7t-11-7zM-6-2q-3-4 0-8M0-2q-3-4 0-8M6-2q-3-4 0-8',
  tunnel: 'M-11 8V0q0-9 11-9t11 9v8zM-6 8V2q0-6 6-6t6 6v6M-4 8l4-8 4 8M-3 5h6',
  apple: 'M0-5q-4-4-8-2q-5 3-2 9q3 8 7 7q3-1 3-1t3 1q4 1 7-7q3-6-2-9q-4-2-8 2zM0-5q0-4 3-6M3-8q5-3 6 0q-3 3-6 0',
  waves: 'M-5-3a5 5 0 0 1 10 0M0-11v-1M-7-8l-1-1M7-8l1-1M-12 2q3-4 6 0t6 0t6 0t6 0M-12 7q3-4 6 0t6 0t6 0t6 0',
  bridge: 'M-12 3h24M-12 6h24M-11 3q11-16 22 0M-6-2v5M0-5v8M6-2v5M-8 6v5M8 6v5',
  snow: 'M0-11v22M-9.500-5.500l19 11M-9.500 5.500l19-11M-3-10l3 3l3-3M-3 10l3-3l3 3M-9-1l1-4l-4-1M9 1l-1 4l4 1M-9 1l1 4l-4 1M9-1l-1-4l4-1',
  boat: 'M-11 1h22l-4 6h-14zM0 1v-11l8 8h-8M-12 10q3-3 6 0t6 0t6 0t6 0',
};
const mark = (x, y, r, c, kind, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle r="${r}" stroke-width="2"/><circle r="${r - 3}" stroke-width=".8"/><path transform="scale(${r / 17})" d="${MARKS[kind]}" stroke-width="1.700"/></g>`;
// Grandma's faded stamp, and the one Haru has just pressed beside it.
// The new stamp is left out (fresh = false) where the page is seen before Haru stamps it.
const page = (n, name, kind, notes, fresh = true) => add('n5page' + n, spread(notes, onPage(42, -37, 8.5, name, BROWN) + mark(25, 4, 17, OLD, kind, -8) + (fresh ? mark(61, 8, 17, INK, kind, 5) : '')), [90, 60]);
page(2, '図書館前', 'book', neat(-44, -20, 'しずかに！', 10) + rough(-44, 2, 'はーい！！', 13) + neat(-44, 24, 'しーっ！', 10));

const THIRD = rough(-44, -20, 'コロッケ', 13) + rough(-44, -4, 'ひとつ！', 13) + neat(-44, 22, 'はんぶんこ', 10.5);
page(3, '市場', 'fish', THIRD, false);
const FOURTH = rough(-44, -22, 'もういちど！', 10) + neat(-44, -4, 'もういい！', 9.5) + rough(-44, 20, 'もういちど！！', 9.5);
page('4old', '川', 'boat', FOURTH, false);
page(4, '川', 'boat', FOURTH);
// The fat from a stall's tray, still on the stamp when Haru used it.
page('3done', '市場', 'fish', THIRD);
add('n5page3oil', SET_PROPS.n5page3done + `<g fill="#D9A441" opacity=".42"><path d="M48 14q6-12 20-8q14 6 9 20q-4 12-18 10q-16-2-11-22z"/><circle cx="40" cy="30" r="4"/><circle cx="73" cy="-10" r="3"/></g>`, [90, 60]);
// The last page, as it fills up. Somebody far away writes big and crooked; Haru writes small and round.
const fresh = (x, y, s, size = 9) => [...s].map((c, i) => { const d = (i - (s.length - 1) / 2) * size, [dy, turn] = bow(d, true); return say(0, 0, size, c, '#101014', `transform="translate(${(x + d).toFixed(1)} ${(y + dy + [0, 1.2, -.9, .8, -.5][i % 5]).toFixed(1)}) rotate(${([-5, 4, -2, 6, -4][i % 5] + turn).toFixed(1)})"`); }).join(''), haru = (x, y, s, size = 8.5) => onPage(x, y, size, s, '#C4506A');
const last = (n, left, right = '') => add('n5last' + n, spread(left, onPage(42, -37, 8.5, '終点', BROWN) + `<circle cx="42" cy="2" r="27" fill="none" stroke="#C9AE82" stroke-width="1.600" stroke-dasharray="4 4"/>` + fresh(42, -5, '待っています', 7.6) + right), [90, 60]);
// The second line always stays where it first appeared, under the first. The left page is for notes, so that's where Haru answers.
const asking = fresh(42, 5, 'コロッケは、', 7.2) + fresh(42, 14.6, 'おいしかった', 7.2) + fresh(42, 24, 'ですか。', 7.2);
last(3, '', asking); add('n5lastasked', SET_PROPS.lastpage + asking, [90, 60]);
last(4, haru(-43, 2, 'はい。', 11) + haru(-43, 20, 'だれですか。', 11), asking);
// From episode 5 on, Haru and Kenzō write on the blank pages for notes at the back of the book, a new one for each question and its answer. The pages bow, so the lines do too.
const memo = (n, left) => add('n5last' + n, spread(left, onPage(42, -37, 7.5, 'メモ', BROWN) + L([-20, -6, 8, 22, 36].map(y => `M14 ${y}q29-7 58 0`).join(''), .8, '#D8C49C')), [90, 60]);

// ---------- Small things ----------
// A thought: put it beside a head, and the thing being thought of on top.
const puff = flip => o(flip * 30, 34, 4.5, 4, W, 2) + o(flip * 24, 24, 7, 5.5, W, 2) + p('M-34 12q-16-2-12-15q-6-15 10-18q6-14 22-9q12-10 24 1q16-3 17 11q13 6 5 19q-3 13-18 11q-10 9-22 3q-15 7-26-3z', W, 2.4);
add('n5thinkl', puff(-1), [48, 40]); add('n5thinkr', puff(1), [48, 40]);
add('n5pad', b(-25, -19, 50, 38, '#FFFDF2', 2, 2.4) + flat(-24, -18, 48, 7, '#4FA59C') + L('M-25-11h50', 1.6) + L('M-17-3h34M-17 5h26', 2.4, BLUE), [27, 21], [0, 18, 82, 0]);
add('n5fishbook', b(-24, -28, 48, 56, '#4FB0D0', 2, 2.6) + flat(-23, -27, 7, 54, '#2F7F9E') + say(3, -14, 9.5, 'さかな', W) + at(3, 6, 1, p('M-14 0q7-10 19-6l8-6q-2 6 0 12l-8-4q-12 4-19 4z', '#FFD15C', 2) + o(-7, -1, 1.3, 1.3, INK, 0)), [26, 30], [0, 26, 78, 0]);
// The book the librarian is reading: open like openbook, but not the red stamp book.
add('n5deskbook', p('M-34-24q18-5 34 1q16-6 34-1l-2 8h-64z', '#FFFDF2', 1.8) + p('M0-18q-18-6-37-2v40q19-4 37 2q18-6 37-2v-40q-19-4-37 2z', '#4F9A78', 2.6) + L('M0-18v40', 2, '#2F6B5E') + b(9, -8, 19, 11, CREAM, 1, 1.2) + L('M-28-8h18M-28-1h12', 2, '#BFE0CC'), [38, 27]);
add('n5books', [[0, 56], [-4, 48], [6, 52], [-2, 44], [3, 50], [-6, 40], [2, 46]].map(([x, w], i) => b(x - w, -14 - i * 14, w * 2, 14, ['#E8604C', '#5E93C9', '#F4C24D', '#4FA59C', '#C59AD6', '#E8776A', '#8CC084'][i], 2, 2.4) + b(x - w + 8, -11 - i * 14, 12, 8, CREAM, 1, 1)).join(''), [60, 100]);

// ---------- Signs and furniture. Everything that stands on the floor has the floor at y = 0. ----------
add('n5lunch', L('M-16-46L-22 0M16-46L22 0', 4.5) + b(-30, -74, 60, 44, W, 3, 2.6) + flat(-28.700, -72.700, 57.400, 9, '#F4C24D') + say(0, -44, 15, '昼休み', INK), [32, 76]);
// "The quiet room is upstairs." With the big plant in front, all anyone can read is "quiet".
add('n5quiet', L('M-52-40V0M52-40V0M-62 0h20M42 0h20', 4) + b(-76, -100, 152, 62, W, 4, 3) + flat(-74.500, -98.500, 149, 7, '#3FA37A') + [...'静かな部屋は'].map((c, i) => say(-60 + i * 21, -69, 19, c, INK)).join('') + say(20, -47, 15, '二階です。', INK) + L('M64-46v-11M59-52l5-5l5 5', 2.4, '#3FA37A'), [78, 102]);
add('n5bigplant', p('M-20-34h40l-5 34h-30z', '#D9805A', 2.6) + b(-23, -40, 46, 9, '#E8946C', 2, 2.4) + [[-62, .5], [62, .5], [-40, .78], [40, .78], [-20, .98], [20, .98], [0, 1.06]].map(([t, k]) => `<g transform="translate(0 -38) rotate(${t}) scale(${k})">${p('M0 0q-25-24-17-58q3-15 17-24q14 9 17 24q8 34-17 58z', '#7CBB6C', 2.4) + L('M0-4v-64M0-22l-10-9M0-22l10-9M0-40l-11-9M0-40l11-9', 1.3, '#4F8A54')}</g>`).join(''), [70, 128]);

// ---------- The market ----------
const CRUST = '#D99A45', bits = [[-12, -3], [-4, -7], [5, -5], [12, -1], [-8, 4], [1, 2], [9, 6]];
const croquette = (half) => half ? p('M-15-9q-8 9 0 19q9 4 17 2q-5-10 0-22q-8-3-17 1z', CRUST, 2.4) + p('M2-10q-5 12 0 22q7-2 7-11t-7-11z', '#F7E6B8', 2) + bits.slice(0, 2).map(([x, y]) => L(`M${x} ${y}l2 1.500`, 1.5, '#9A6428')).join('') : o(0, 0, 20, 12, CRUST, 2.4) + bits.map(([x, y]) => L(`M${x} ${y}l2 1.500`, 1.5, '#9A6428')).join('');
const sleeve = p('M-22 0l5-4l6 4l6-4l6 4l6-4l6 4l6-4l5 4l-4 24h-36z', CREAM, 2.2);
add('n5croquette', croquette() + `<g transform="translate(0 2)">${sleeve}</g>`, [24, 27], [0, 20, 74, 0]);
add('n5half', croquette(1) + `<g transform="translate(-3 3) scale(.8 .9)">${sleeve}</g>`, [22, 26], [0, 18, 74, 0]);
add('n5halves', at(-20, 0, 1.1, croquette(1)) + at(21, -2, 1.4, `<g transform="scale(-1 1)">${croquette(1)}</g>`) + L('M-22-20q-4-5 0-9t0-9M22-20q-4-5 0-9t0-9', 1.8, W), [42, 30]);
add('n5coins', [[-12, 3], [12, 3], [0, -8]].map(([x, y]) => o(x, y, 11, 11, '#D5DCE3', 2.2) + o(x, y, 8, 8, '#E9EDF1', 1) + say(x, y + 2.3, 6.4, '100', '#5B6672')).join(''), [25, 20], [0, 12, 70, 0]);
// A cat's paw can only ever make a rock.
// Haru's open hand for rock paper scissors: the jointed hand from hand-shapes.js ('spread front'), in Haru's colors, so the fingers join the palm properly.
{ const q = (d, more) => `<path d="${d}" ${more}/>`, skin = '#FFE3D0', on = 'fill="none" stroke="' + K + '" stroke-linecap="round" stroke-linejoin="round" stroke-width=',
    edge = 'M21.8-105.6c-2.7-2.8-.7-25-.6-30.1c0-2.1-.4-4.3-.5-6.4c-.2-3.6-.1-7.1-.1-10.7c0-4 .6-8.1 .5-12c-.2-3.4-1-6.8-1.1-10.2c-.2-3.4 .4-7.2-1-10.5c-1.1-2.4-3.1-4.2-5.7-4.9c-2.5-.6-5.2 .1-7.2 1.7c-1.3 1.1-2.3 2.6-2.8 4.3c-1.2 4-1 8.8-1.4 12.9c-.2 2.5-.9 4.9-.9 7.3c-.1 2.6 .4 5.2 .3 7.8c-.2 6.9-1.2 13.8-1.4 20.8c-.1 8.8 1 18.2-.1 27c-.2 1.5-.6 2.4-1.8 3.2c-.9-.4-1.3-.6-1.7-1.6c-2.3-5.5-2.8-17.2-3.8-23.4c-.5-3.6-1.6-7.1-2.2-10.6c-.9-5-1.2-10.1-2.1-15c-.5-2.7-1.6-5.2-2.2-7.9c-.9-4.2-1.2-9.2-3.5-12.9c-2.3-3.8-7.4-4.7-11-2.2c-1.5 1-2.8 2.6-3.3 4.5c-.9 3.4 0 6.9 .2 10.4c.2 3-.1 6 .2 9c.7 6.6 2.2 13.2 3.1 19.8c.4 2.9 .2 5.8 .7 8.7c.7 4.4 5.9 26.5 2.8 29c-1.1 .8-2.5 .1-3.3-.8c-2.9-3.4-3.8-9.2-5.2-13.3c-1.3-3.6-3.1-6.9-4.5-10.5c-1.2-2.9-1.8-6.1-3.1-9c-1.1-2.5-2.5-4.8-3.5-7.2c-2.4-5.4-4.9-12.9-12.5-9.8c-2.3 .9-3.9 3.3-4.2 5.7c-.3 2.4 .8 4.9 1.4 7.2c.9 3.6 1.6 7.4 2.7 10.9c.9 2.8 2.2 5.4 3.2 8.2c1.2 3.5 1.7 7.2 3 10.6c2.9 7.9 7.5 16.3 9 24.6c.8 4.6 1.2 9.9 .9 14.6c-.2 3.6-1.1 7.2-.7 11c.8 9.3 3.3 18.6 4.8 27.9c.9 5.2 .7 10.6 2.2 15.7c1.5 5.7 4.7 10.7 6.5 16.3c.7 1.9 1.6 3.9 1.9 5.8c.4 3-.6 15.8-1.4 18.7c-1 3.6-5.6 2-6.8 5.3c-.9 2.1-3 31.4-2.5 33.3c.4 1.2 1.2 1.7 2.4 1.9c2.4 .5 5.1 .2 7.6 .2c5.3 0 10.5 0 15.7 0c9.8 0 19.6 0 29.3 0c5 0 10 .3 15 0c.9-.1 2-.2 2.8-.8c.9-.8 1-2 1.1-3.1c.1-2.2-.4-4.4-.6-6.5c-.4-6.2-.8-12.4-1.3-18.6c-.2-2.2 .1-4.6-.6-6.7c-.9-2.7-4.3-1.5-6-3.3c-1.7-1.9-2.4-16.3-2.3-19.4c.1-3 2.8-5.4 4.1-8c1.2-2.7 2.1-5.4 3.3-8.1c3.6-7.8 9.5-14.3 16.4-19.3c3.1-2.2 6.4-4 9.2-6.6c3.7-3.5 6.1-8 9.7-11.7c3.1-3.2 7-5.9 10.3-9c2.8-2.6 5.1-5.8 7.9-8.5c3.9-4 10.2-8.3 10.5-14.4c.2-3.2-.9-6.4-3.6-8.3c-2.3-1.8-5.4-2.2-8.2-1.4c-5.4 1.5-10.4 6.8-14.9 10.1c-2 1.5-4.4 2.7-6.3 4.4c-3.6 3.1-6.8 7.6-11.4 9.2c-3.3 1.1-5.8-1-8.7-2.1c-2.2-.8-4.4-1.5-4.8-4.2c-.7-5 2.1-10.2 2.6-15.1c.5-4.7-.6-9.6 0-14.4c1.3-9.6 3.5-19 5.1-28.4c.6-3.4 .7-6.9 1.2-10.3c.7-5.2 1.9-10.2 2.5-15.3c.3-2.3 .2-4.6 .4-6.9c.3-4.1 1.8-9.1 .8-13.2c-.9-3.4-4.2-6.3-7.7-6.3c-2.7 0-5.5 1.3-7 3.6c-2.3 3.3-2.6 8.3-3.5 12.1c-.6 2.4-1.6 4.7-2.1 7.2c-1.2 5.6-1.8 11.4-3 17.1c-.4 2.3-1.3 4.5-1.7 6.8c-1.2 7.2-1.5 14.9-3.8 21.9c-.4 1.1-.7 1.7-1.7 2.2z';
  add('n5paper', `<g transform="scale(.46) translate(-17 60)">` + q(edge, `fill="${skin}"`) + q('M-36.4 68.6c.6 .4 1 .8 1.8 .9c4.5 .9 9.6 .2 14.2 .2c10.4 0 20.9 0 31.4 0c3.8 0 22.8 .9 24.9-.8c1-.7 1-2 1.1-3.1c.2-5.5-.9-11.1-1.3-16.5c-.3-4.4-.1-10.5-1-14.7c-.2-.9-.6-1.7-1.4-2.2c-2.5-1.3-57.2-.9-63.7-.5c-1 .1-2 .1-2.9 .7c-.9 .6-1.2 1.7-1.5 2.8c-.4 2.4-.2 4.9-.4 7.4c-.5 5.1-2.7 21.9-1.2 25.8z', 'fill="#FFCF4D"') + q('M18.6-183.6c-4.6 1.6-1 13.5-1.2 17.1c-.2 3.1-1.4 5.7-1.2 8.9c.2 4.2 0 8.4 .2 12.6c.2 2.2 .9 4.3 .9 6.5c0 1.9-.6 3.9-.7 5.8c-.6 7.6-.9 16.6-.2 24.1c.6 5.7 4.1 3.6 4.2-1.3c.3-8.9 1.3-70.2-2-73.7zM-17.3-173c-.8 .9-1 1.6-.9 2.8c.2 4 2.1 7.5 2.8 11.3c.5 2.7-.4 5.3 0 8c.9 6.2 3.1 12.3 4.3 18.4c.4 2.2 .3 4.5 .5 6.7c.3 2.6 1.2 5.1 1.6 7.6c.6 3.8 .8 8 2 11.6c.4 1.3 .8 1.7 1.9 2c.7-.8 1-1.2 1-2.3c0-3.8-1.2-7.8-1.8-11.5c-.7-4-1-8-1.6-12c-.6-3.8-1.7-7.5-2.3-11.2c-.9-4.8-1.2-9.7-2.1-14.4c-.5-2.5-1.5-4.8-2-7.3c-.6-2.6-.9-5.5-1.9-8.1c-.3-1-.7-1.2-1.5-1.6zM51.4-169.5c-1.5 .3-2 1.3-2.5 2.8c-1.4 4.5-.8 9.1-1.6 13.6c-.4 2.4-1.7 4.5-2.1 7c-1 5.7-1 11.7-1.8 17.4c-.4 2.2-1.3 4.1-1.7 6.2c-.6 3.4-.8 6.8-1.3 10.2c-.9 5-2.1 10.2-2.6 15.3c-.4 3.8 .9 7.5 .5 11.2c-.4 4.4-3.4 7.6-3.2 12.3c0 2.4 .6 5 3 5.9c2.3-1.4 3.4-9.5 3.9-12.4c.9-5.2-.3-10.7 .4-16.1c1.1-9.6 3.4-19 5-28.4c1-5.9 1.3-11.9 2.3-17.8c.8-5.4 1.4-10.6 1.9-15.9c.4-3 1.1-6.5 .8-9.5c-.1-.9-.5-1.2-1-1.8zM96.5-76.6c-2 .6-3 3-4.6 4.4c-3.7 3.4-7.6 6.7-11.2 10.2c-1.5 1.4-2.6 3.1-4.1 4.4c-4.1 3.8-8.7 7.1-12.7 10.9c-3.2 3-5.8 6.6-9 9.6c-3 2.8-6.6 4.8-9.8 7.3c-5.6 4.4-11 9.7-15.9 14.9c-4.1 4.4-9 10.2-11.2 15.9c-2 5.3 1.5 8.4 2.8 13.1c.7 2.4 .5 4.9 .7 7.3c.1 2.5-.3 9.6 3.2 9.9c1.1 .1 2.1-.5 2.4-1.6c1.3-3.8-1.2-13.3-.7-18.1c.2-3.3 2.5-5.5 3.8-8.4c5-10 5.9-14.5 14.4-22.8c4.3-4.2 9.7-6.7 14.2-10.7c3.9-3.6 6.4-8.3 10.1-12.1c3.3-3.3 7.2-6.1 10.6-9.3c3.2-3.1 5.9-6.6 9-9.7c2.6-2.6 6-5.2 7.8-8.5c1.2-2.1 1.9-4.9 .2-6.7z', 'fill="#F0BFA3" opacity=".55"') + q('M-34.4 31.9c22.7 0 45.3 0 67.9 0', on + '"6"') + q('M33.5-65c-3.4 .7-6.7 1.3-9.8 2.8c-15.4 7.8-17 28.2-18.2 43.2M-35.5-62c21.1-.4 33.7-5.3 49-20M29.9-127.9c4.6 1.1 9.3 1.9 14 2.4M34.5-152.2c4.4 1.2 8.7 1.9 13.2 2.3M3.3-135.6c4.8 .2 9.6 .3 14.5 .2M4.2-163.8c4.6 .3 9.1 .4 13.6 .2M-24-126.6c4.7-.4 9.3-1.1 13.9-2.2M-27.6-153c4.5-.3 8.8-.9 13.1-2M-46.9-105.6c4.1-1.1 7.9-2.5 11.7-4.5M-53.2-123.9c4-1 7.5-2.3 11.1-4.3M64.7-68.5c1.2 3.6 3.3 6.4 5.6 9.4', 'fill="none" stroke="#DFA986" stroke-width="2.6" stroke-linecap="round"') + q(edge, on + '"7"') + '</g>', [40, 62]); }
add('n5rock', p('M18 60V18q12-4 12-18q0-26-30-26t-30 26q0 14 12 18v42z', '#FFFBF5', 3.4) + L('M-11-22v13M0-25v14M11-22v13', 2.6), [36, 62]);
const card = (x, a, c) => b(x - 42, -40, 84, 32, CREAM, 3, 2) + say(x, -27, 12, a, INK) + say(x, -12.5, 13, '200円', c);
add('n5stall', p('M-96-58h192l9 9h-210z', '#F3D6A6', 2.6) + b(-98, -49, 196, 49, '#E39A63', 0, 2.6) + card(-49, 'コロッケ', RED) + card(49, 'たい焼き', RED)
  + b(-90, -66, 82, 9, '#C3CDD6', 2, 2.2) + [-76, -58, -40, -22].map(x => at(x, -72, .5, croquette())).join('') + [-67, -49, -31].map(x => at(x, -80, .5, croquette())).join('') + b(8, -66, 82, 9, '#C3CDD6', 2, 2.2) + [24, 49, 74].map(x => at(x, -73, .42, SET_PROPS.taiyaki)).join('') + [36, 62].map(x => at(x, -82, .42, SET_PROPS.taiyaki)).join('')
  + L('M-94-58V-206M94-58V-206', 5) + L('M-94-58V-206M94-58V-206', 1.8, '#D9BE8C') + `<g stroke="${K}" stroke-width="2.400" stroke-linejoin="round">${many(8, i => `<path d="M${-108 + i * 27}-212h27v18q-13.500 12-27 0z" fill="${i % 2 ? W : '#E8604C'}"/>`)}</g>`, [110, 214]);
// The same stall with the tray lifted, and the station's stamp under it, where it has been for years.
add('n5oilystamp', b(-58, 12, 116, 12, '#F3D6A6', 2, 2.4) + `<path d="M-34 12q4-7 34-7t36 7z" fill="#D9A441" opacity=".7"/>` + at(0, -6, .62, `<g>${b(-17, 8, 34, 18, WOOD, 2, 2.6) + p('M-5 8q3-14-4-20a10 10 0 1 1 18 0q-7 6-4 20z', '#C9955F', 2.6)}</g>`) + `<g transform="rotate(-14 -58 -30)">${b(-64, -42, 100, 10, '#C3CDD6', 2, 2.4) + [-50, -30, -10, 12].map(x => at(x, -49, .55, croquette())).join('')}</g>` + [[-22, 2], [24, 0], [30, -10]].map(([x, y]) => p(`M${x} ${y}q-3 5 0 7q3-2 0-7z`, '#D9A441', 1)).join(''), [66, 60]);
// Fifty years ago: two children from behind, sharing something warm on a bench.
const child = (x, girl) => at(x, 0, 1, L('M-7 20v22M7 20v22', 8) + L('M-7 20v22M7 20v22', 4, '#F0D5B8') + p('M-17 20q-3-30 7-36h20q10 6 7 36z', girl ? '#C98A7A' : '#7F8FA6', 2.4) + o(0, -32, 17, 17, '#F0D5B8', 2.4) + (girl ? p('M-18-24q-4-26 18-27t18 27q-18 7-36 0z', '#5E4A42', 2.4) + p('M-13-19q13 7 26 0l2 7q-15 7-30 0z', '#C8584A', 2.2) + p('M4-13l8-2 3 19-9 2z', '#C8584A', 2.2) : p('M-17-31q0-19 17-19t17 19q-17 5-34 0z', '#6A5A50', 2.4) + p('M-16-34q0-17 16-17t16 17z', '#8C7A5A', 2.4)));
add('n5kids', p('M-70 4h140v9h-140z', '#A97B4E', 2.4) + L('M-58 13v32M58 13v32', 5) + child(-24, 1) + child(24, 0) + p('M-9-4q7-7 7 3q-4 5-9 2zM9-4q-7-7-7 3q4 5 9 2z', CRUST, 1.8) + L('M-5-13q-3-4 0-7M5-13q-3-4 0-7', 1.6, W), [72, 54]);
// Long ago: everything turns the brown of an old photograph.
const everywhere = f => `<rect x="-60" y="-260" width="460" height="520" fill="${f}"/>`;
SET_PLACES.n5longago = () => everywhere('#E8D2A6') + o(170, 96, 150, 92, '#F4E6C4', 0) + flat(-60, 152, 460, 110, '#D3B57F') + L('M-60 152H400', 2, '#8C7048') + [[16, 1], [296, .9]].map(([x, k]) => `<g transform="translate(${x} 152) scale(${k})">${b(-46, -96, 92, 96, '#D9BE8C', 0, 2) + p('M-54-96h108l-8-16h-92z', '#B9935E', 2) + b(-34, -60, 68, 22, '#F4E6C4', 1, 1.6)}</g>`).join('');

// ---------- The river ----------
const bank = (f = '#B5D59A') => p('M-60 168q70-9 150-4t140-3t170 6v100H-60z', f, 2.4), ripples = (y, h, n = 18) => many(n, i => L(`M${(i * 79) % 350 - 6} ${y + (i * 23) % h}q5-3 10 0t10 0`, 1.8, '#D8EEF6'));
const hills = `<rect x="-60" y="-260" width="460" height="380" fill="#DFF1F8"/>` + o(70, 24, 24, 9, W, 1.8) + o(90, 20, 17, 9, W, 1.8) + o(262, 40, 22, 8, W, 1.8) + p('M-60 88q60-44 120-16t110-26t100 24t140-20v60H-60z', '#A9C9A0', 2);
const reeds = (x, y) => L(`M${x} ${y}q-3-14-7-20M${x} ${y}v-25M${x} ${y}q4-14 9-18`, 2, '#5E9E5C');
SET_PLACES.n5river = wide => hills + p('M-60 92q90-7 190-3t270 1v22H-60z', '#9CCB8B', 2.2) + flat(-60, 104, 460, 160, '#7FC0DC') + L('M-60 104q90-5 190-1t270 1', 2.2) + ripples(112, wide ? 48 : 84) + (wide ? bank() + [14, 64, 300, 330].map(x => reeds(x, 176)).join('') : '');
SET_PLACES.n5midriver = () => hills + flat(-60, 96, 460, 170, '#7FC0DC') + L('M-60 96H400', 2.2) + ripples(104, 92, 26) + reeds(14, 104) + reeds(320, 104) + reeds(296, 102);
add('n5boat', p('M-122-34q20 6 40 6h164q22 0 44-8q-6 40-34 50h-180q-26-12-34-48z', WOOD, 2.8) + L('M-112-16q20 4 36 4h152q18 0 38-5M-100 0h196', 1.6, '#9A6A3A') + p('M-136 20q12-8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0v40h-240z', '#7FC0DC', 0, 'none') + L('M-136 18q12-8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0', 2.2, '#D8EEF6'), [138, 40]);
add('n5farboat', at(0, 0, .42, p('M-122-34q20 6 40 6h164q22 0 44-8q-6 40-34 50h-180q-26-12-34-48z', WOOD, 5)) + L('M30-12v-34', 2.4), [54, 30]);
// A desk with a sign on it in big, crooked letters. There's one on each side of the river, and both say the same.
const over = turn => L('M-40-44V0M40-44V0', 7) + L('M-40-44V-2M40-44V-2', 3, DARKWOOD) + b(-48, -52, 96, 12, '#E9BE86', 2, 2.4) + L('M0-52v-10', 5) + b(-50, -112, 100, 52, CREAM, 2, 2.6) + rough(0, -93, 'スタンプは', 15, false, 1.12) + rough(0, -72, 'むこう！', 17, false) + (turn ? '' : '');
add('n5over', over(), [52, 114]);
add('n5farover', at(0, 0, .36, over()), [20, 42]);
add('n5box', b(-26, -24, 52, 24, '#8C5C3A', 2, 2.6) + L('M-26-15h52', 1.6) + b(-5, -19, 10, 8, '#F4C24D', 1, 1.6), [28, 26]);
add('n5boxopen', p('M-26-24l6-18h52l-6 18z', '#A97B4E', 2.4) + b(-26, -24, 52, 24, '#8C5C3A', 2, 2.6) + at(0, -30, .5, b(-17, 8, 34, 18, WOOD, 2, 2.6) + p('M-5 8q3-14-4-20a10 10 0 1 1 18 0q-7 6-4 20z', '#C9955F', 2.6)) + b(-26, -24, 52, 24, '#8C5C3A', 2, 2.6) + b(-5, -19, 10, 8, '#F4C24D', 1, 1.6), [34, 50]);
// Two eyes in the dark, outside a window.
add('n5eyes', [-9, 9].map(x => p(`M${x - 7} 0q7-8 14 0q-7 8-14 0z`, '#8FE3C0', 1.6) + o(x, 0, 1.8, 4.5, INK, 0)).join(''), [18, 8]);
// Life jackets, which everybody on a small boat in Japan wears. They go over somebody, so each has its own size.
const VEST = '#F58A2A', vest = (w, h) => p(`M${-w} ${h}V${-h + 8}q1-8 7-8h${w - 12}l5 9 5-9h${w - 12}q6 0 7 8V${h}q${-w} 4 ${-2 * w} 0z`, VEST, 2.6) + L(`M0 ${-h + 9}V${h + 1}`, 1.8) + flat(-w + 1.5, h * .1, w - 3, 3.5, '#FFF6D8') + flat(1.5, h * .1, w - 3, 3.5, '#FFF6D8') + b(-5, h * .5, 10, 5, '#4A4458', 1, 1.4);
add('n5vest', vest(20, 20), [22, 22]); add('n5vestbig', vest(25, 21), [27, 23]); add('n5vestcat', vest(19, 11), [21, 13]);
// A plain close-up of wood, and the open sea.
SET_PLACES.n5sea = () => flat(-60, -40, 460, 150, '#DDF1F8') + flat(-60, 90, 460, 170, '#5FA8D0') + L('M-60 90H400', 2.2) + ripples(112, 84);
// The boat's landing: grass on the left, water on the right down to the bottom.
SET_PLACES.n5shore = () => hills + p('M-60 92q90-7 190-3t270 1v22H-60z', '#9CCB8B', 2.2) + flat(-60, 104, 460, 160, '#7FC0DC') + L('M-60 104q90-5 190-1t270 1', 2.2) + ripples(112, 84) + p('M-60 158q110-6 176 4q24 8 26 60H-60z', '#B5D59A', 2.4) + reeds(10, 172);
// The long pole that moves a small river boat, and a futon: what's under somebody asleep, and what's over them.
add('n5pole', L('M0-84V72', 5.4) + L('M0-84V72', 2.6, '#C9955F'), [6, 86]);
add('n5futon', b(-96, -12, 192, 22, W, 9, 2.6) + b(40, -22, 50, 18, '#F2EEFA', 8, 2.4), [98, 24]);
add('n5quilt', p('M-62 20V-10q0-14 16-14h90q16 0 16 14v30z', '#7FB2D9', 2.6) + p('M34-24h10q16 0 16 14v30h-26z', W, 2.4) + L('M-50-4h68M-50 10h68', 1.8, '#DCECF7'), [62, 26]);
// Episode 5: the school.
const FIFTH = neat(-44, -20, 'けんぞう、', 11.5) + neat(-44, -4, 'おそい！', 11.5) + rough(-44, 20, 'ごめん！', 13);
page('5old', '学校前', 'bell', FIFTH, false); page(5, '学校前', 'bell', FIFTH);
memo(5, fresh(-43, -4, 'ともだちです。', 9.8)); memo('5b', fresh(-44, -22, 'ともだちです。', 9) + haru(-44, 2, 'けんぞうさん', 11) + haru(-44, 18, 'ですか。', 11));
// A desk at the station where the stamp should be, with a printed notice.
add('n5atschool', b(-48, -92, 96, 44, '#FFF6E3', 3, 2.8) + say(0, -74, 12.5, 'スタンプは、') + say(0, -57, 12.5, '学校にあります') + L('M0-48v8', 4) + b(-46, -40, 92, 11, '#E3B878', 2, 2.6) + L('M-38-29v28M38-29v28', 5), [50, 94]);
// A class from behind, at their desks, and with every hand up. Nobody's hair or clothes are the same.
const HAIR = ['#3A3344', '#4A3A34', '#2F2A3C', '#5A4436', '#38303E'], CLOTHES = ['#E98A7A', '#7FB2D9', '#F2C94C', '#8CC08A', '#B79AD6'], pupil = (i, up) => { const x = (i - 2) * 66, y = [4, -2, 3, 0, 5][i]; return (up ? p(`M${x + 15} ${y + 22}q8-22 ${6 + i}-${44 + i * 2}h9q3 26-4 48z`, CLOTHES[i], 2.4) + o(x + 25 + i, y - 26 - i * 2, 6, 6.5, ['#FFE3CF', '#E8B48C', '#FFE3CF', '#C98F66', '#FFE3CF'][i], 2.2) : '') + p(`M${x - 22} 52V${y + 30}q0-12 14-12h16q14 0 14 12V52z`, CLOTHES[i], 2.6) + o(x, y, 19, 19, HAIR[i], 2.6) + (i === 1 || i === 3 ? o(x - 19, y + 8, 6, 9, HAIR[i], 2.2) + o(x + 19, y + 8, 6, 9, HAIR[i], 2.2) : '') + (i === 4 ? p(`M${x - 18} ${y + 4}v18q18 7 36 0v-18z`, HAIR[i], 2.2) : ''); };
add('n5class', many(5, i => pupil(i)), [170, 54]); add('n5hands', many(5, i => pupil(i, true)), [170, 62]);
// What Haru writes on the blackboard: three days that ended at the gate, and one that didn't.
const board = w => flat(-w, -32, 2 * w, 64, '#3F6B57') + ['月', '火', '水', '木'].map((d, i) => say(-82 + i * 55, -14, 17, d, '#FFFDF4') + (i < 3 ? L(`M${-90 + i * 55} 5l16 16M${-74 + i * 55} 5l-16 16`, 3, '#F7A8A0') : `<circle cx="83" cy="13" r="10" fill="none" stroke="#FFE08A" stroke-width="3"/>`)).join('');
add('n5board', board(112), [114, 34]); add('n5boardnear', board(139), [140, 34]);
// The school from its gate.
SET_PLACES.n5school = () => flat(-60, -260, 460, 480, '#DFF1F8') + o(60, 26, 22, 8, W, 1.8) + o(82, 22, 16, 8, W, 1.8) + b(40, 44, 260, 116, '#FBF3DF', 2, 2.6) + b(140, 22, 60, 138, '#F4E6C6', 2, 2.6) + o(170, 42, 11, 11, W, 2.4) + L('M170 42v-7M170 42l5 3', 1.8) + many(2, r => many(6, i => b(i < 3 ? 48 + i * 30 : 206 + (i - 3) * 30, 58 + r * 46, 24, 26, '#A9D3E6', 1, 2) + L(`M${(i < 3 ? 60 : 218) + (i % 3) * 30} ${58 + r * 46}v26`, 1.6))) + b(154, 108, 32, 52, '#7FA8BC', 1, 2.2) + L('M170 108v52', 1.8) + flat(-60, 158, 460, 110, '#EBD9B4') + L('M-60 158H400', 2.2) + b(-60, 126, 92, 40, '#C9B9A0', 1, 2.4) + b(308, 126, 100, 40, '#C9B9A0', 1, 2.4) + b(26, 106, 18, 62, '#A89478', 2, 2.6) + b(296, 106, 18, 62, '#A89478', 2, 2.6);
// Somebody at a hot spring puts a small folded towel on their head, so it never goes in the water.
add('n5towel', p('M-26 6q2-14 26-14t26 14q-26 6-52 0z', W, 2.6) + L('M-20 0q20-5 40 0', 1.8, '#9CC3E0'), [28, 12]);
// The school corridor: windows on one side, a sliding classroom door with its class sign, and bags on hooks.
SET_PLACES.n5hall = wide => { const k = wide ? 1 : 1.35, y = v => v * k - (wide ? 0 : 34); return flat(-60, -260, 460, 480, '#FBF3DF') + flat(-60, y(158), 460, 200, '#D9B98C') + L(`M-60 ${y(158)}H400M-60 ${y(176)}H400`, 2) + flat(-60, y(122), 460, 36 * k, '#EAD9B8') + L(`M-60 ${y(122)}H400`, 1.8) + [-20, 62].map(x => b(x, y(36), 70, 66 * k, '#CFE9F5', 2, 2.6) + L(`M${x + 35} ${y(36)}v${66 * k}M${x} ${y(68)}h70`, 1.8)).join('') + b(196, y(46), 92, 112 * k, '#C99A66', 1, 2.6) + L(`M242 ${y(46)}v${112 * k}`, 2.2) + b(204, y(58), 30, 42 * k, '#DDF0F6', 1, 2) + b(250, y(58), 30, 42 * k, '#DDF0F6', 1, 2) + L(`M238 ${y(108)}v12M246 ${y(108)}v12`, 2.6) + b(292, y(26), 50, 18, W, 1, 2.2) + say(317, y(26) + 13.5, 11, '３年１組'); };
// Episode 6: the foot bath, an hourglass that gets turned over again and again, and the new gate under its cloth.
const SIXTH = neat(-44, -20, 'おきて！', 12.5) + rough(-44, 0, 'あと五ふん…', 10) + neat(-44, 22, 'おきて！！', 12.5);
page('6old', '温泉', 'bath', SIXTH, false); page(6, '温泉', 'bath', SIXTH);
memo(6, fresh(-43, -16, 'はい。', 12) + fresh(-43, 2, 'おやすみ', 12) + fresh(-43, 19, 'なさい。', 12));
add('n5pool', p('M-112-22h224v26h-224z', '#8FCBDD', 2.8) + L('M-92-12q8-4 16 0t16 0M-20-14q8-4 16 0t16 0M50-10q8-4 16 0t16 0', 2, W) + p('M-118 0h236v44h-236z', '#B98352', 2.8) + L('M-118 14h236M-70 0v44M-20 0v44M30 0v44M80 0v44', 1.8, '#8C5C3A') + [-98, -2, 92].map(x => L(`M${x}-28q-6-9 0-17t0-17`, 2.4, W)).join(''), [120, 64]);
add('n5stone', p('M-40 8q-4-16 14-18h54q16 2 14 18z', '#B9B4AC', 2.8) + L('M-22-3h22M10 1h16', 1.8, '#8F8A84'), [44, 12]);
const glass = low => p('M-15-26h30q0 16-12 26q12 10 12 26h-30q0-16 12-26q-12-10-12-26z', '#EAF6FA', 2.4) + (low ? p('M-13 25q2-14 13-14t13 14z', '#F0C27A', 1.4) + p('M-7-10h14l-7 8z', '#F0C27A', 1.2) + L('M0-3v15', 1.6, '#D9A05A') : p('M-13-19h26q-2 9-13 18q-11-9-13-18z', '#F0C27A', 1.4) + L('M0-2v24', 1.6, '#D9A05A')) + b(-19, -32, 38, 7, WOOD, 2, 2.4) + b(-19, 25, 38, 7, WOOD, 2, 2.4) + L('M-17-25v50M17-25v50', 2.4, '#8C5C3A');
add('n5sand', glass(false), [20, 33]); add('n5sandlow', glass(true), [20, 33]);
add('n5newgate', p('M-34 0V-84q0-12 12-12h44q12 0 12 12V0z', '#F4F2EC', 2.8) + p('M-40 2q4-20 2-50t8-52q30-8 60 0q8 20 6 52t4 50q-10-6-18 0t-20 0t-22 0t-20 0z', '#DCE3EE', 2.8) + L('M-22-90q-4 40-8 78M4-94q2 44-2 84M24-88q0 40 6 76', 1.8, '#A9B4C6'), [42, 104]);
// The foot bath's shelter: posts, a roof, a seat along the back, a cloth with ゆ on it, and hills with steam behind.
SET_PLACES.n5ashiyu = wide => { const k = wide ? 0 : 26; return flat(-60, -260, 460, 480, '#E4F1F5') + p('M-60 104q70-50 130-20t120-26t210 30v80H-60z', '#A9C9A0', 2) + [96, 250].map(x => L(`M${x} 66q-8-12 0-22t0-22`, 3, W)).join('') + flat(-60, 150 + k, 460, 120, '#D5CEC2') + L(`M-60 ${150 + k}H400M-60 ${176 + k}H400M30 ${150 + k}l-14 26M150 ${150 + k}l-4 26M270 ${150 + k}l8 26`, 1.6, '#A79F92') + b(-20, 20, 11, 140 + k, '#A9744A', 1, 2.6) + b(344, 20, 11, 140 + k, '#A9744A', 1, 2.6) + p('M-60 22L-30-8h420l30 30z', '#6E7F94', 2.8) + L('M-60 22H400', 3) + (wide ? b(-10, 134, 228, 10, '#C9955F', 1, 2.4) + L('M6 144v14M110 144v14M204 144v14', 5) : '') + [248, 276, 304].map((x, i) => b(x, 26, 27, 40, '#3F6FA0', 1, 2.2) + (i === 1 ? say(x + 13.5, 54, 20, 'ゆ', '#fff') : '')).join(''); };
// Inside a tunnel with the lights out: nothing but eyes.
SET_PLACES.n5dark = () => flat(-60, -260, 460, 480, '#17152A');
add('n5eyesharu', [-13, 13].map(x => o(x, 0, 9, 11, W, 0) + o(x + 1, 1, 4, 5, '#17152A', 0)).join(''), [24, 12]);
add('n5eyesmike', [-13, 13].map(x => o(x, 0, 9, 9, '#F6E27A', 0) + o(x, 0, 3.4, 7, '#17152A', 0)).join(''), [24, 10]);
add('n5eyesother', [-12, 12].map(x => o(x, 0, 8, 8, '#8FE3C0', 0) + o(x, 0, 2.4, 6.5, '#17152A', 0)).join(''), [22, 10]);
// Episode 7: everybody's eyes in the dark, and the cat nobody knows, with a little bag round its neck.
add('n5eyesmaimai', L('M-9 30q-2-14-4-24M9 30q2-14 4-24', 4, '#3A3658') + [-14, 14].map(x => o(x, 0, 8, 8, W, 0) + o(x + 1, 1, 3.4, 3.8, '#17152A', 0)).join(''), [24, 32]);
add('n5eyesponko', o(-15, 0, 9, 9, '#FFF3C4', 0) + o(15, -2, 13, 13, '#FFF3C4', 0) + o(-14, 1, 4, 4, '#17152A', 0) + o(16, -1, 5, 5, '#17152A', 0) + flat(-13, 34, 26, 14, '#2D5F5A') + L('M-7 41h14', 2, '#9FF0C8'), [30, 50]);
const catbody = p('M-18 30q-6-22 6-30h22q14 10 8 30z', '#4B4B5E', 2.6) + p('M17 24q16 2 14-14q-1-8-7-6', 'none', 7.5) + L('M17 24q16 2 14-14q-1-8-7-6', 4, '#4B4B5E') + p('M-18-6L-20-28l12 7q8-3 16 0l12-7l-2 22q-2 12-18 12t-18-12z', '#4B4B5E', 2.6) + o(-8, -8, 4, 4.5, '#8FE3C0', 1.6) + o(8, -8, 4, 4.5, '#8FE3C0', 1.6) + o(-8, -8, 1.2, 3.5, K, 0) + o(8, -8, 1.2, 3.5, K, 0) + p('M-2-2h4l-2 2z', '#F2A0A8', 1) + L('M-26-2l8-1M-26 3l8-2M26-2l-8-1M26 3l-8-2', 1.2) + L('M-14 7q14 7 28 0', 3, '#C4506A') + b(-11, 11, 22, 16, '#D9363E', 3, 2.2) + L('M-11 17h22M-1 15v5', 1.8) + L('M-8 30v-6M8 30v-6', 1.8);
add('n5othercat', catbody, [32, 32]);
const SEVENTH = rough(-44, -22, 'こわくない！', 10) + neat(-44, -2, 'うそ！', 13) + rough(-44, 20, 'こわい…', 12);
page('7old', 'トンネル', 'tunnel', SEVENTH, false); page(7, 'トンネル', 'tunnel', SEVENTH);
memo(7, haru(-43, -8, 'けんぞうさんの', 9.4) + haru(-43, 10, 'ねこですか。', 9.4)); memo('7b', haru(-43, -30, 'けんぞうさんの', 8.5) + haru(-43, -18, 'ねこですか。', 8.5) + fresh(-43, 4, 'いいえ。', 11) + fresh(-43, 20, 'みんなの', 11) + fresh(-43, 35, 'ねこです。', 11));
// A small station inside the tunnel: brick arch, lamps, and a platform with a yellow line.
SET_PLACES.n5deep = () => flat(-60, -260, 460, 480, '#6B6478') + many(9, r => L(`M-60 ${-40 + r * 24}H400`, 1.4, '#565064') + many(12, i => L(`M${-50 + i * 40 + (r % 2) * 20} ${-40 + r * 24}v24`, 1.4, '#565064'))) + p('M60 152V86q0-62 74-62t74 62v66z', '#17152A', 3) + p('M50 152V84q2-70 84-70t84 70v68h-10V86q0-62-74-62t-74 62v66z', '#B98C72', 2.6) + [24, 244].map(x => L(`M${x} -40V26`, 2.4) + p(`M${x - 12} 38q12-22 24 0z`, '#F4C24D', 2.4) + o(x, 40, 5, 4, '#FFF6D8', 1.6)).join('') + flat(-60, 152, 460, 120, '#A9A2AE') + L('M-60 152H400', 2.4) + flat(-60, 158, 460, 5, '#F4C24D');
// The carriage while the train is inside the tunnel: the same seats and straps, with nothing but dark behind the glass.
const PAINT = { '#C9C8CC': '#23203A', 'url(#dots)': '#4FA596', 'url(#dense)': '#3C847D', 'url(#check)': '#3C847D', [W]: '#F7F4EC' };
const line = d => new RegExp(`<path d="M${d}[^>]*>`);
SET_PLACES.n5tunneltrain = wide => backdrop('carriage', wide).replace(/fill="([^"]+)"/g, (m, c) => `fill="${PAINT[c] || c}"`).replace(line('64 81V62'), '').replace(line('70 44h40'), '').replace(/(<rect x="58" y="22" width="224" height="62" rx="7" fill=")[^"]+/, '$1#23203A').replace(line('61 37h218'), '<path d="M76 74l26-30M190 74l26-30" stroke="#4A4668" stroke-width="2.4" stroke-linecap="round"/>');
// Episode 8: an orchard in the fall, a bear's notebook, and the box under the biggest tree.
const EIGHTH = neat(-44, -20, '八つ', 14) + neat(-44, -4, '食べました！', 10.5) + rough(-44, 17, '九つ…', 13) + rough(-44, 34, 'おなか いたい', 9.5);
page('8old', 'りんご山', 'apple', EIGHTH, false); page(8, 'りんご山', 'apple', EIGHTH);
memo(8, haru(-43, -8, 'りんごは、', 11) + haru(-43, 10, 'おいしいですか。', 9)); memo('8b', haru(-43, -30, 'りんごは、', 8.5) + haru(-43, -18, 'おいしいですか。', 8.5) + fresh(-43, 4, 'はい。', 12) + fresh(-43, 21, '一つ、', 12) + fresh(-43, 37, 'どうぞ。', 12));
const fruit = (x, y, k = 1, c = '#D9473F') => at(x, y, k, p('M0-5q-4-4-9-1q-5 4-2 10q3 7 7 6q4-1 4-1t4 1q4 1 7-6q3-6-2-10q-5-3-9 1z', c, 2) + L('M0-5q0-4 2-6', 1.8) + L('M-6 0q0 3 1 5', 1.6, '#F6B5AC'));
const appletree = (x, y, k) => at(x, y, k, p('M-7 0q3-26-3-44h20q-6 18-1 44z', '#9A6B48', 2.6) + p('M-46-54q-12-20 8-30q2-22 26-20q16-14 32 0q24-2 24 20q18 12 6 30q-10 14-28 8q-18 10-36 0q-22 6-32-8z', '#7FB069', 2.8) + [[-30, -62], [-12, -84], [10, -64], [28, -82], [32, -58], [-8, -56]].map(([a, c]) => fruit(a, c, .62)).join(''));
SET_PLACES.n5orchard = wide => { const k = wide ? 0 : 20; return flat(-60, -260, 460, 480, '#E8F2F5') + p('M-60 110q60-62 130-26q50-50 120-14q70-40 210 20v60H-60z', '#C9A66B', 2) + p('M-60 126q110-34 240-10t220-8v30H-60z', '#B9C98A', 2) + flat(-60, 128 + k, 460, 140, '#A9C97E') + [[14, 146], [88, 138], [254, 138], [326, 148]].map(([x, y], i) => appletree(x, y + k, [1.05, .86, .86, 1.1][i])).join('') + L(`M40 ${164 + k}l3-6l3 6M180 ${158 + k}l3-6l3 6M286 ${176 + k}l3-6l3 6`, 1.6, '#7C9A58'); };
add('n5bigtree', appletree(0, 92, 1.9), [92, 104]);
add('n5basket', p('M-34-6q0-26 34-26t34 26', 'none', 6) + L('M-34-6q0-26 34-26t34 26', 2.6, '#C9955F') + [[-20, -8], [0, -10], [20, -8], [-10, -16], [10, -16]].map(([x, y]) => fruit(x, y, .9)).join('') + p('M-38-4h76l-8 30h-60z', '#D9AE74', 2.8) + L('M-36 6h72M-33 16h66M-20-4l4 30M0-4v30M20-4l-4 30', 1.6, '#9C7042'), [40, 34]);
add('n5knote', b(-15, -19, 30, 38, '#4F86C6', 2, 2.6) + b(-9, -13, 18, 10, CREAM, 1, 1.6) + fruit(0, 8, .6) + L('M-15-12h-4M-15-4h-4M-15 4h-4M-15 12h-4', 2), [19, 20], [0, 17, 66, 0]);
// The notebook lies open and fills the screen. Each page is a day, in a bear's big round letters.
const noted = rows => b(-96, -56, 192, 112, '#FFFDF2', 4, 2.8) + many(6, i => L(`M-90 ${-36 + i * 17}H90`, 1, '#B9D3DC')) + L('M-78-56v112', 1.2, '#E59A9A') + many(7, i => o(-87, -44 + i * 15, 2.4, 2.4, '#C9A06E', 1.2)) + rows;
const bear = (y, s, size = 14, c = '#5B3E2C') => say(8, y, size, s, c);
add('n5notemei', noted(bear(-24, 'メイさん', 17) + bear(4, 'すっぱい りんご', 15) + bear(30, '二つ', 17)), [98, 58]);
add('n5noteharu', noted(bear(-24, 'ハルさん', 17) + bear(4, 'あまい りんご', 15) + bear(30, '一つ', 17)), [98, 58]);
add('n5notestamp', noted(bear(-24, 'スタンプの はこ', 15) + bear(4, '大きい 木の 下', 15) + bear(32, '（わすれない！）', 13, '#C4506A')), [98, 58]);
add('n5notekenzo', noted(bear(-34, '水曜日', 11, '#8C7A6C') + bear(-12, 'けんぞうさん', 17) + bear(12, 'りんご 三つ', 15) + bear(36, 'ねこが きました', 14)), [98, 58]);
// Episode 9: a railroad made of sand, shells, and the sea in a phone.
const NINTH = neat(-44, -18, '海！！', 16) + rough(-44, 14, 'しょっぱい！', 11);
page('9old', '海', 'waves', NINTH, false); page(9, '海', 'waves', NINTH);
memo(9, haru(-43, -8, 'けんぞうさんは、', 9) + haru(-43, 10, 'どこですか。', 11)); memo('9b', haru(-43, -30, 'けんぞうさんは、', 8) + haru(-43, -18, 'どこですか。', 8.5) + fresh(-43, 8, '終点', 16) + fresh(-43, 29, 'です。', 13));
const shell = (x, y, k = 1, turn = 0, c = '#F7C6B8') => at(x, y, k, p('M15-19q-13 1-22 9q-13 6-12 17q3 12 17 10q12-2 14-14q4-9 3-22z', c, 2.6) + p('M-15 5q5-9 13-4q5 6-2 12q-9 3-11-8z', '#FFE9E1', 2) + L('M-7-10q11 1 19 13M1-15q7 2 13 9M8-18q3 1 6 4', 1.8, '#D98A7C'), turn);
// An apple with one slice cut out, and the slices on a plate: somebody has tasted it.
add('n5cutapple', o(0, 0, 40, 6, W, 2.4) + p('M-27-15q-1-14 11-12q4 2 4 2q5-3 9-1q9 3 5 15q-4 11-12 9q-2-1-3-1q-8 3-14-12z', RED, 2.6) + p('M-15-24q1 11 0 21q9-3 11-13z', '#FFF6D8', 2) + L('M-15-25q0-5 4-8', 2.4) + [[14, -4], [25, -2]].map(([x, y]) => p(`M${x - 8} ${y - 4}q8-7 16 0q-3 8-8 8t-8-8z`, '#FFF6D8', 2) + L(`M${x - 8} ${y - 4}q3 8 8 8t8-8`, 2.6, RED)).join(''), [42, 36]);
add('n5shell', shell(0, 0), [22, 21], [0, 14, 44, 0]);
const sandy = '#E3BE7C', wet = '#C99C58', hut = (x, y, k) => at(x, y, k, p('M-15 0v-16h30v16z', sandy, 2.4) + p('M-20-15l20-14l20 14z', wet, 2.4) + p('M-4 0v-8h8v8z', wet, 1.6));
add('n5sandline', L('M-132 12H84', 9, wet) + L('M-132 8H84M-132 16H84', 1.8, '#8F6A38') + many(18, i => L(`M${-126 + i * 12} 5v14`, 1.8, '#8F6A38')) + hut(-112, 2, 1) + hut(-46, 2, 1) + hut(20, 2, 1) + hut(74, 2, 1.25) + at(-14, 8, 1, p('M-22 0v-13q0-3 3-3h38q3 0 3 3v13z', sandy, 2.4) + b(-16, -12, 8, 6, wet, 1, 1.4) + b(-4, -12, 8, 6, wet, 1, 1.4) + b(8, -12, 8, 6, wet, 1, 1.4)), [138, 34]);
add('n5shelltable', p('M-60 0h120l8 12h-136z', '#DDAA70', 2.6) + shell(0, -18, 1.1, -10), [68, 40]);
// The whole line in the sand, seen from above: eight small stations, the sea, and then nothing.
add('n5sandmap', p('M-140-40q40-14 130-8t150 0v96h-280z', '#F3DDA8', 0) + L('M-128 34q60-40 120-14t104-30', 7, wet) + L('M-128 34q60-40 120-14t104-30', 2, '#8F6A38') + [[-128, 34], [-96, 17], [-62, 9], [-28, 15], [4, 24], [36, 19], [66, 5], [94, -9]].map(([x, y]) => o(x, y, 7, 7, '#FFF6E2', 2.4)).join('') + shell(96, -28, .7), [142, 50]);
SET_PLACES.n5sandtop = () => flat(-60, -260, 460, 480, '#F3DDA8') + many(24, i => o(-30 + (i * 67) % 400, 6 + (i * 43) % 190, 1.2, 1.2, '#CBA868', 0)) + p('M-60-10q60 24 130 8t130 6t200-10V-260H-60z', '#8FCBDD', 2) + L('M-60 6q60 24 130 8t130 6t200-10', 3, W);
// Episode 10: a long iron bridge over a valley, the small station on its far side, and an express that doesn't stop.
const TENTH = neat(-44, -20, '下、見て！', 12) + rough(-44, 2, '見ない！！', 11) + neat(-44, 24, '目、あけて！', 11);
page('10old', '橋', 'bridge', TENTH, false); page(10, '橋', 'bridge', TENTH);
memo(10, fresh(-43, -4, 'あと', 15) + fresh(-43, 18, '二つです。', 14)); memo('10b', fresh(-43, -30, 'あと', 10) + fresh(-43, -16, '二つです。', 10) + haru(-43, 8, '待っていて', 11.5) + haru(-43, 26, 'ください。', 11.5));
const iron = '#B5604C', truss = (x, y, n, w, h, lw) => L(`M${x} ${y}h${n * w}M${x + w / 2} ${y - h}h${(n - 1) * w}` + many(n, i => `M${x + i * w} ${y}l${w / 2} ${-h}l${w / 2} ${h}`), lw + 2.6) + L(`M${x} ${y}h${n * w}M${x + w / 2} ${y - h}h${(n - 1) * w}` + many(n, i => `M${x + i * w} ${y}l${w / 2} ${-h}l${w / 2} ${h}`), lw, iron);
SET_PLACES.n5bridge = () => flat(-60, -260, 460, 480, '#DCE7EE') + p('M-60 120L20 40l60 60 70-76 80 80 60-50 130 90v120H-60z', '#A9C4BE', 2) + p('M-60 150L-10 96q30 20 40 110H-60zM400 150L350 96q-30 20-40 110h90z', '#8FB183', 2.4) + p('M30 200q60-40 140-30t140 30z', '#7FBBD0', 2) + [92, 250].map(x => p(`M${x - 8} 190l4-82h8l4 82z`, '#C9C2B4', 2.4)).join('') + truss(-20, 108, 10, 38, 26, 3.4) + L('M-60 112H400', 6) + L('M-60 112H400', 3, '#8C8B92');
add('n5localfar', b(-34, -15, 68, 20, '#F4C24D', 4, 2.4) + b(-28, -10, 11, 8, '#CDEBF7', 1, 1.6) + b(-12, -10, 11, 8, '#CDEBF7', 1, 1.6) + b(4, -10, 11, 8, '#CDEBF7', 1, 1.6) + b(20, -10, 8, 13, '#CDEBF7', 1, 1.6) + flat(-33, 1, 66, 3, '#3F8F72'), [36, 18]);
// The far side: the platform, its fence, and the end of the bridge behind it.
SET_PLACES.n5hashi = wide => { const k = wide ? 0 : 18; return flat(-60, -260, 460, 480, '#DCE7EE') + p('M-60 120L40 60l80 50 90-64 190 90v60H-60z', '#A9C4BE', 2) + truss(-60, 120 + k, 7, 40, 34, 4) + L(`M-60 ${124 + k}H230`, 6) + p(`M210 ${150 + k}V${116 + k}h190v34z`, '#8FB183', 2.4) + L(`M-60 ${138 + k}H400`, 2.4, '#8C8B92') + flat(-60, 150 + k, 460, 130, '#E3DCCF') + L(`M-60 ${150 + k}H400`, 2.6) + flat(-60, 155 + k, 460, 7, '#FFD15C') + L(`M-60 ${155 + k}H400M-60 ${162 + k}H400`, 1.2); };
add('n5hashisign', L('M-26 0v56M26 0v56', 5) + b(-38, -28, 76, 32, '#FFFDF6', 3, 2.8) + flat(-36, -3, 72, 5, '#3F8F72') + say(0, -8, 17, '橋'), [40, 58]);
add('n5express', p('M-190-30h330q44 4 56 34q0 10-12 10h-374z', '#F4F2EC', 2.8) + flat(-188, 0, 380, 7, '#C4453F') + many(9, i => b(-176 + i * 34, -22, 24, 14, '#8FB9D6', 2, 1.8)) + p('M140-22q24 4 34 18h-34z', '#8FB9D6', 1.8) + L('M-190 14h374', 3), [198, 32]);
add('n5snailscarf', p('M-15-6q15 7 30 0l1 9q-16 7-32 0z', '#D9534A', 2.4) + p('M6 2l12 3l-3 20l-11-3z', '#D9534A', 2.4) + L('M6 18l10 3', 1.4), [20, 26]);
// The same carriage out in the mountains: hills behind the glass.
SET_PLACES.n5hilltrain = wide => backdrop('carriage', wide).replace(/fill="([^"]+)"/g, (m, c) => `fill="${{ ...PAINT, '#C9C8CC': '#CFE3EC' }[c] || c}"`).replace(line('64 81V62'), '<path d="M61 72l34-22 26 16 40-26 9 8v33H61zM173 50l26 18 36-26 44 30v9H173z" fill="#A9C4BE" stroke="#1B1B1F" stroke-width="1.4"/>').replace(line('70 44h40'), '').replace(/(<rect x="58" y="22" width="224" height="62" rx="7" fill=")[^"]+/, '$1#E4EFF3');
// Episode 11 starts here: the question that gives Grandma her name.
memo(11, fresh(-43, -14, 'ちよさんは、', 12) + fresh(-43, 8, '元気ですか。', 12));
// A field of snow: white hills, bare trees, a shelter, and a stamp desk somewhere under one of the heaps.
const ELEVENTH = neat(-44, -20, 'もう、', 12.5) + neat(-44, -4, '帰ります。', 12.5) + rough(-44, 20, 'どうぞ！', 14);
const rubbed = onPage(-26, 39, 6.5, 'ごめん', '#CDB894');
page('11old', '雪の原', 'snow', ELEVENTH + rubbed, false); page(11, '雪の原', 'snow', ELEVENTH + rubbed);
add('n5erased', p('M-130-62h260v124h-260z', '#F6E7C8', 2.8) + L('M-120 44q120-8 240 0', 1.4, '#C9AE82') + [[-44, 0], [0, 4], [44, -2]].map(([x, y], i) => say(x, y + 14, 44, 'ごめん'[i], '#D9C6A2')).join('') + many(9, i => L(`M${-80 + i * 20} ${-24 + (i * 13) % 30}l16 10`, 3, '#F9EFD8')), [132, 64]);
memo('11b', fresh(-43, -28, 'ちよさんは、', 9.5) + fresh(-43, -14, '元気ですか。', 9.5) + haru(-43, 10, 'はい。', 12) + haru(-43, 28, '元気です。', 12));
memo('11c', fresh(-43, -6, 'よかった', 14) + fresh(-43, 14, 'です。', 14) + o(-22, 30, 6, 5, '#E3CFA4', 0) + o(-58, 34, 3.5, 3, '#E3CFA4', 0));
SET_PLACES.n5snow = wide => { const k = wide ? 0 : 22; return flat(-60, -260, 460, 480, '#D5E1EB') + p('M-60 120q90-70 190-26t270-10v90H-60z', '#EDF3F7', 2) + [[22, 128, 1], [300, 122, .9], [330, 132, 1.2]].map(([x, y, s]) => at(x, y + k, s, L('M0 0V-62M0-30l-14-14M0-40l15-15M0-52l-9-10M-8-38l-9 1M9-49l9 1', 4.4, '#7A6A66') + L('M-15-45l12 11M15-56l-12 12', 2.4, W))).join('') + p(`M-60 ${134 + k}q110-22 220-4t240-6v140H-60z`, '#FFFFFF', 2.4) + L(`M10 ${166 + k}q20-6 40 0M210 ${158 + k}q20-6 40 0M130 ${184 + k}q16-5 32 0`, 1.8, '#C3D3E0'); };
const heap = p('M-44 20q2-40 30-42q16-12 34 2q26 6 26 40z', '#FFFFFF', 2.8) + L('M-24 6q8-12 18-10M10-8q12 2 14 12', 1.8, '#C3D3E0');
add('n5heap', heap, [48, 24]);
add('n5snowdesk', b(-34, -6, 68, 8, '#C9955F', 2, 2.6) + L('M-28 2v32M28 2v32', 5) + b(-16, 6, 32, 11, '#FFF6E3', 1, 1.8) + say(0, 15, 7.5, 'スタンプ') + b(-12, -20, 24, 14, '#4F86C6', 2, 2.2) + p('M-38-6q-2-10 10-9q6-8 14-3v12zM38-6q2-9-8-9q-6-5-12-1v10z', '#FFFFFF', 2) + p('M-46 36q6-12 20-8q14-6 24 0q16-6 26 0q16-4 22 8z', '#FFFFFF', 2.2), [48, 38]);
add('n5shovel', L('M0-40V12', 6.5) + L('M0-40V12', 3.4, '#C9955F') + L('M-8-41h16', 5) + p('M-13 10h26v16q0 12-13 16q-13-4-13-16z', '#9FB3C4', 2.8), [16, 46], [0, -10, 110, 0]);
add('n5capsnow', p('M-34 6q-2-12 12-12q8-10 22-6q16-4 20 6q14 0 14 12q-34 8-68 0z', '#FFFFFF', 2.6) + p('M-46 92q4-12 20-12l8 10zM46 92q-4-12-20-12l-8 10z', '#FFFFFF', 2.4), [48, 96]);
// Episode 12: the last stop at night. A hill, more stars than anywhere, and one lighted door.
const starry = many(130, i => o(-40 + (i * 79 + (i >> 3) * 31) % 420, -60 + (i * 47 + (i >> 2) * 13) % 180, [1.1, 1.8, .9][i % 3], [1.1, 1.8, .9][i % 3], ['#FFF6D8', '#FFE7A6', '#DCE6FF'][i % 3], 0)) + p('M-60 20Q120-60 400 40V74Q120-20-60 62z', '#3E4682', 0).replace('<path', '<path opacity=".55"'), night = k => flat(-60, -260, 460, 480, '#2B3166') + starry + p(`M-60 ${132 + k}q90-44 200-26t260-10v90H-60z`, '#38407A', 2) + p(`M-60 ${148 + k}q120-14 240-4t220-4v140H-60z`, '#566A8C', 2.4);
SET_PLACES.n5stars = wide => night(wide ? 0 : 20);
SET_PLACES.n5starstop = wide => { const k = wide ? 0 : 20; return night(k) + flat(-60, 152 + k, 460, 130, '#8D93B4') + L(`M-60 ${152 + k}H400`, 2.6) + flat(-60, 158 + k, 460, 7, '#E3BE55') + L(`M-60 ${158 + k}H400M-60 ${165 + k}H400`, 1.2) + L(`M312 ${152 + k}V58`, 5) + p('M298 58h28l-6-14h-16z', '#F4C24D', 2.4) + o(312, 62, 7, 5, '#FFF6D8', 1.6); };
add('n5starsign', L('M-34 0v56M34 0v56', 5) + b(-50, -28, 100, 32, '#FFFDF6', 3, 2.8) + flat(-48, -3, 96, 5, '#3F8F72') + say(0, -8, 17, '星見台'), [52, 58]);
const cottage = open => p('M-92 0V-84h184V0z', '#8C6A50', 2.8) + L('M-92-28H92M-92-56H92', 1.4, '#6B4F38') + p('M-108-80L-70-122H70l38 42z', '#4C4A6E', 2.8) + L('M-98-92H98M-86-105H86', 1.4, '#37355A') + b(34, -62, 38, 30, '#FFE7A6', 1, 2.6) + L('M53-62v30M34-47h38', 2) + b(-34, -74, 44, 74, open ? '#FFE7A6' : '#B98352', 1, 2.8) + (open ? p('M10-74l20 8V6L10 0z', '#B98352', 2.6) : L('M-12-74V0', 1.4) + b(-28, -66, 12, 22, '#FFE7A6', 1, 1.6) + o(4, -34, 2.6, 2.6, '#F4C24D', 1.4)) + L('M-46-76v8', 2) + p('M-53-58q0-10 7-10t7 10z', '#F4C24D', 2) + b(-88, -74, 28, 12, '#FFFDF6', 1, 1.8) + say(-74, -65, 8, '終点');
add('n5house', cottage(false), [110, 124]); add('n5houseopen', p('M-34 0h44l34 26h-112z', '#B9AE8C', 0) + cottage(true), [110, 124]);
// The carriage at night, with stars going by.
SET_PLACES.n5startrain = wide => SET_PLACES.n5tunneltrain(wide).replaceAll('#23203A', '#2B3166').replace(line('76 74l26-30'), many(14, i => o(68 + (i * 31) % 206, 42 + (i * 17) % 36, 1.3, 1.3, '#FFF6D8', 0)));
// The last page, close: the empty ring, and the words in it.
add('n5waiting', p('M-120-62h240v124h-240z', '#F6E7C8', 2.8) + say(0, -42, 13, '終点', BROWN) + `<circle cy="8" r="44" fill="none" stroke="#C9AE82" stroke-width="2.4" stroke-dasharray="6 6"/>` + fresh(0, 4, '待っています', 12) + fresh(0, 21, 'コロッケは、', 8.5) + fresh(0, 32, 'おいしかった', 8.5) + fresh(0, 43, 'ですか。', 8.5), [122, 64]);
// After the tutor review: the other bank of the river, snow in the air, a second train, and a cat on its way out.
SET_PLACES.n5riverfar = wide => `<g transform="translate(340 0) scale(-1 1)">${SET_PLACES.n5river(wide)}</g>`;
add('n5snowlump', p('M-24 4q-4-14 10-15q6-10 18-5q14-4 17 8q9 8-3 14q-10 8-20 4q-16 4-22-6z', '#FFFFFF', 2.4) + [[-32, 10], [30, 14], [-20, -18], [26, -16]].map(([x, y]) => o(x, y, 3, 3, '#FFFFFF', 1.6)).join(''), [38, 24]);
add('n5seatrain', b(-34, -15, 68, 20, '#4C9BD3', 4, 2.4) + flat(-32, -1, 64, 4, '#F4F2EC') + b(-28, -11, 11, 8, '#CDEBF7', 1, 1.6) + b(-12, -11, 11, 8, '#CDEBF7', 1, 1.6) + b(4, -11, 11, 8, '#CDEBF7', 1, 1.6) + b(20, -11, 8, 13, '#CDEBF7', 1, 1.6), [36, 18]);
add('n5windowtail', b(-50, -41, 50, 80, '#F2A877', 0, 2.4) + b(0, -41, 50, 80, '#F2A877', 0, 2.4) + b(-50, -41, 16, 80, '#FFF6E2', 0, 2.4) + p('M8 39q-2-22 12-26q14-2 10-14', 'none', 9) + L('M8 39q-2-22 12-26q14-2 10-14', 5, '#4B4B5E') + L('M-58 40H58', 4), [60, 46]);
// Haru's brown coat with the collar showing, for when somebody else has the scarf. It lies over the coat and scarf, with its zero at the feet.
add('n5collar', p('M-17-101q17 7 34 0l2 10v25q-18 6-37 0v-24z', '#C98A5A', 0) + p('M-15-101q15 8 30 0l4 10l-13 11l-6-9l-6 9l-13-11z', '#B5733F', 2.4) + L('M0-88v24', 1.9) + o(4, -76, 1.4, 1.4, '#FFF6EC', 1.2) + o(4, -68, 1.4, 1.4, '#FFF6EC', 1.2), [30, 110]);
