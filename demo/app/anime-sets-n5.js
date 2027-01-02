// Props and places for My First Local Train, the N5 anime. They join the ones in anime-sets.js, in the same form and already in color. All original.
import { SET_HOLDS, SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES, onPage } from './anime-sets.js';
import { K, W, M, p, o, b } from './manga-props.js';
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
  boat: 'M-11 1h22l-4 6h-14zM0 1v-11l8 8h-8M-12 10q3-3 6 0t6 0t6 0t6 0',
};
const mark = (x, y, r, c, kind, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})" stroke="${c}" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle r="${r}" stroke-width="2"/><circle r="${r - 3}" stroke-width=".8"/><path transform="scale(${r / 17})" d="${MARKS[kind]}" stroke-width="1.700"/></g>`;
// Grandma's faded stamp, and the one Haru has just pressed beside it.
// The new stamp is left out (fresh = false) where the page is seen before Haru stamps it.
const page = (n, name, kind, notes, fresh = true) => add('n5page' + n, spread(notes, onPage(42, -37, 8.5, name, BROWN) + mark(25, 4, 17, OLD, kind, -8) + (fresh ? mark(61, 8, 17, INK, kind, 5) : '')), [90, 60]);
page(2, '図書館前', 'book', neat(-44, -20, 'しずかに！', 10) + rough(-44, 2, 'はーい！！', 13) + neat(-44, 24, 'しーっ！', 10));

const THIRD = rough(-44, -20, 'コロッケ', 13) + rough(-44, -4, 'ひとつ！', 13) + neat(-44, 22, 'はんぶんこ', 10.5);
page(3, '市場', 'fish', THIRD, false);
page(4, '川', 'boat', rough(-44, -22, 'もういちど！', 10) + neat(-44, -4, 'もういいです', 9.5) + rough(-44, 20, 'もういちど！！', 9.5));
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
add('n5paper', p('M-16 62V36h32v26z', '#FFCF4D', 3.4) + [[15.800, K], [9, '#FFE3D0']].map(([w, c], i) => (i ? '' : p('M-13 38V27q-7-10-6-20h39q0 15-7 26v5z', '#FFE3D0', 3.4)) + L('M-12 4L-21-34M-3 2L-7-46M7 2L9-45M14 7L24-33M-12 17L-32-3', w, c)).join('') + p('M-11.300 36V26q-6-9-4-20h33.500q.5 14-7.800 26v4z', '#FFE3D0', 0, 'none'), [40, 62]);
add('n5rock', p('M18 60V18q12-4 12-18q0-26-30-26t-30 26q0 14 12 18v42z', '#FFFBF5', 3.4) + L('M-11-22v13M0-25v14M11-22v13', 2.6), [36, 62]);
const card = (x, a, c) => b(x - 42, -40, 84, 32, CREAM, 3, 2) + say(x, -27, 12, a, INK) + say(x, -12.5, 13, '200円', c);
add('n5stall', p('M-96-58h192l9 9h-210z', '#F3D6A6', 2.6) + b(-98, -49, 196, 49, '#E39A63', 0, 2.6) + card(-49, 'コロッケ', RED) + card(49, 'たい焼き', RED)
  + b(-90, -66, 82, 9, '#C3CDD6', 2, 2.2) + [-76, -58, -40, -22].map(x => at(x, -72, .5, croquette())).join('') + [-67, -49, -31].map(x => at(x, -80, .5, croquette())).join('') + b(8, -66, 82, 9, '#C3CDD6', 2, 2.2) + [24, 49, 74].map(x => at(x, -73, .42, SET_PROPS.taiyaki)).join('') + [36, 62].map(x => at(x, -82, .42, SET_PROPS.taiyaki)).join('')
  + L('M-94-58V-206M94-58V-206', 5) + L('M-94-58V-206M94-58V-206', 1.8, '#D9BE8C') + `<g stroke="${K}" stroke-width="2.400" stroke-linejoin="round">${many(8, i => `<path d="M${-108 + i * 27}-212h27v18q-13.500 12-27 0z" fill="${i % 2 ? W : '#E8604C'}"/>`)}</g>`, [110, 214]);
// The same stall with the tray lifted, and the station's stamp under it, where it has been for years.
add('n5oilystamp', b(-58, 12, 116, 12, '#F3D6A6', 2, 2.4) + `<path d="M-34 12q4-7 34-7t36 7z" fill="#D9A441" opacity=".7"/>` + at(0, -6, .62, `<g>${b(-17, 8, 34, 18, WOOD, 2, 2.6) + p('M-5 8q3-14-4-20a10 10 0 1 1 18 0q-7 6-4 20z', '#C9955F', 2.6)}</g>`) + `<g transform="rotate(-14 -58 -30)">${b(-64, -42, 100, 10, '#C3CDD6', 2, 2.4) + [-50, -30, -10, 12].map(x => at(x, -49, .55, croquette())).join('')}</g>` + [[-22, 2], [24, 0], [30, -10]].map(([x, y]) => p(`M${x} ${y}q-3 5 0 7q3-2 0-7z`, '#D9A441', 1)).join(''), [66, 60]);
// Fifty years ago: two children from behind, sharing something warm on a bench.
const child = (x, girl) => at(x, 0, 1, L('M-7 20v22M7 20v22', 8) + L('M-7 20v22M7 20v22', 4, '#F0D5B8') + p('M-17 20q-3-30 7-36h20q10 6 7 36z', girl ? '#C98A7A' : '#7F8FA6', 2.4) + o(0, -32, 17, 17, '#F0D5B8', 2.4) + (girl ? p('M-18-24q-4-26 18-27t18 27q-18 7-36 0z', '#5E4A42', 2.4) : p('M-17-31q0-19 17-19t17 19q-17 5-34 0z', '#6A5A50', 2.4) + p('M-16-34q0-17 16-17t16 17z', '#8C7A5A', 2.4)));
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
add('n5eyes', [-9, 9].map(x => p(`M${x - 7} 0q7-8 14 0q-7 8-14 0z`, '#FFE08A', 1.6) + o(x, 0, 1.8, 4.5, INK, 0)).join(''), [18, 8]);
