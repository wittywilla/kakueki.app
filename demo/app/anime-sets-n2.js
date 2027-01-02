// Props for Section Chief Penda Works Late, in the same form as anime-sets.js. Their names start with n2. All original.
import { K, W, G, M, p, o, b } from './manga-props.js';
import { SET_HOLDS, SET_PROPS, SET_GRIPS, SET_DIMS } from './anime-sets.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = '#2A2433', more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const INK = '#2A2433', RED = '#D8323C', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2', NAVY = '#33477A', BLUE = '#3F8FC4';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };
for (const n of ['n2shoebag']) SET_HOLDS[n] = 'level';

// ---------- Forms, and more forms ----------
const sheet = title => b(-30, -40, 60, 80, W, 1, 2.2) + say(0, -28, 8, title) + many(5, i => b(-24, -22 + i * 9, 48, 9, 'none', 0, 1) + L(`M-20 ${-17.5 + i * 9}h${[28, 22, 32, 18, 26][i]}`, 1.4, M)) + b(12, 26, 12, 11, 'none', 0, 1) + say(18, 34, 5, '印', M) + say(-10, 34, 4.5, '作成者 ペン田', M);
add('n2formview', sheet('閲覧申請書'), [32, 42], [0, 34, 62, 0]);
add('n2formflat', `<g transform="matrix(1 0 -.6 .36 0 0)">${sheet('閲覧申請書')}</g>`, [54, 15]);
// The bottom corner of a form, close up.
add('n2formcorner', p('M-96-60H60V44H-96z', W, 2.6) + L('M-96-34H46M-96-10H46', 1.6, M) + L('M-88-46h60M-88-20h84', 2.4, '#6B6478') + b(24, 6, 26, 26, 'none', 0, 1.6) + say(37, 24, 11, '印', M) + say(-34, 26, 13, '作成者　ペン田'), [96, 60]);
// A chart of which form needs which. It goes round in a circle.
const boxed = (x, y, s) => b(x - 31, y - 11, 62, 22, '#FFFDF2', 3, 2) + say(x, y + 4, 10.5, s), arrow = (d, x, y, turn) => L(d, 2.8, RED) + `<path d="M0 0l-9-5v10z" fill="${RED}" transform="translate(${x} ${y}) rotate(${turn})"/>`;
add('n2maze', b(-92, -58, 184, 116, '#E4F0F8', 2, 2.8) + b(-96, -64, 192, 9, DARKWOOD, 3, 2) + arrow('M36-28q24 8 20 34', 55, 10, 100) + arrow('M22 36h-40', -24, 34, 180) + arrow('M-58 12q-6-24 14-36', -37, -28, -25) + boxed(0, -32, '閲覧申請書') + boxed(52, 26, '用紙請求書') + boxed(-54, 26, '印刷許可願'), [96, 64]);
// The record from the slot: a long strip, and the same thing close up.
add('n2record', p('M-13-30h26v56l-5-4l-5 4l-5-4l-5 4l-6-4z', W, 2) + many(5, i => L(`M-8 ${-22 + i * 7}h${[16, 12, 15, 10, 14][i]}`, 1.8, '#6B6478')) + L('M-8 15h16', 2.4, RED), [14, 30], [0, 20, 80, 0]);
add('n2recordbig', p('M-84-60h168v118l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7z', W, 2.6) + say(0, -42, 13, 'お預かり口　記録') + L('M-74-33H74', 1.6) + [['17:02', '手袋　一つ', '乗客'], ['17:15', 'ボタン　一つ', '乗務員']].map(([t, a, c], i) => say(-56, -14 + i * 20, 11, t, '#6B6478') + say(-2, -14 + i * 20, 10, a, '#6B6478') + say(52, -14 + i * 20, 12, c, '#6B6478')).join('') + b(-76, 14, 152, 26, '#FFF1B8', 3, 1.6) + say(-54.500, 32, 12, '17:29') + say(-2, 32, 11, '封筒　一通') + say(52, 32, 15, '社員', RED), [86, 62]);

// Penda's briefcase. It has been to the door and back a great many times.
add('n2case', L('M-9-10v-6q0-4 4-4h10q4 0 4 4v6', 3.4, '#5A3A22') + b(-27, -11, 54, 34, '#9A673C', 4, 2.4) + L('M-27 3H27', 1.6, '#6B4526') + b(-5, -1, 10, 8, '#E5B84B', 1.5, 1.6) + L('M-22-6h9M13-6h9', 1.4, '#C08A58'), [28, 24], [0, -19, 54, 0]);

// ---------- The blue button ----------
const button = (x, y, k, thread = '') => `<g transform="translate(${x} ${y}) scale(${k})">` + o(0, 0, 13, 13, BLUE, 2.2) + o(0, 0, 9, 9, '#5FA9DA', 1.2) + [[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([a, c]) => o(a, c, 1.5, 1.5, INK, 0)).join('') + thread + '</g>';
add('n2button', L('M-9-8Q-34-34-52-20', 1.6, '#8C7358') + `<g transform="rotate(-8 -64 -14)">${b(-88, -28, 48, 30, CREAM, 2, 1.8) + o(-46, -20, 2, 2, INK, 0) + say(-67, -15, 4.9, '青。穴は四つ。') + say(-67, -5, 5.6, '上から二番目')}</g>` + button(0, 0, 1.25, L('M-3-3l6 6M3-3l-6 6M3 3q10 4 8 13', 1.1, '#F4F1EA')), [52, 30]);
const jacket = gap => p('M-15-34l-12 8l-6 44h12l3-24v38h36v-38l3 24h12l-6-44l-12-8l-15 12z', NAVY, 2.4) + p('M-15-34l15 30l15-30l-6-2h-18z', W, 1.8) + p('M-15-34l15 30l-7 1l-12-20zM15-34L0-4l7 1l12-20z', '#42588F', 1.6) + L('M0-4V32', 1.6) + [3, 12, 21].map((y, i) => (i === 1 && gap ? L(`M4 ${y}l3-3M4 ${y - 3}l4 4`, 1.1, '#DCE3F2') : button(5, y, .26))).join('') + L('M-14 16h9M12 24h5', 1.4);
add('n2jacket', jacket(1), [34, 36], [0, -31, 74, 0]); add('n2jacketok', jacket(0), [34, 36], [0, -31, 74, 0]);
// A drawer with a small box for each small thing.
add('n2drawer', p('M-44-8l10-18h68l10 18z', '#F3E3C2', 2.2) + L('M-22-8l4-18M0-8v-18M22-8l-4-18M-39-17h78', 1.4) + button(-26, -13, .3) + button(10, -21, .24) + o(-9, -13, 4, 2, '#F4C24D', 1) + o(13, -12, 3, 2, RED, 1) + o(30, -13, 4, 2, '#3FA37A', 1) + b(-46, -8, 92, 22, WOOD, 2, 2.4) + b(-14, -2, 28, 9, CREAM, 1, 1.4) + say(0, 5, 6, '小物') + o(0, 11, 3, 1.6, INK, 0), [48, 28]);
// Light behind the glass of a door in the corridor.
add('n2light', flat(-14, -16, 28, 32, '#FFE08A') + L('M0-16v32', 1.4), [15, 17]);

// ---------- Left shoes ----------
const shoe = (c = '#E8604C') => p('M-34-20q8 3 15-2q10 12 28 14q22 2 24 14q0 4-5 4h-60q-4 0-4-5z', c, 2.4) + p('M-37 5q0-2 3-2h66q3 0 3 3q0 6-6 6h-60q-6 0-6-7z', '#FFFFFF', 2.2) + L('M-12-17l8-5M-6-12l8-6M1-8l7-6', 2, '#FFFFFF') + p('M17 3q0-10 12-5', 'none', 1.6) + L('M-34-20l-1-5', 2);
const tagged = s => L('M-34-22q-10-2-12 10', 1.4, '#8C7358') + b(-56, -14, 19, 19, CREAM, 2, 1.6) + say(-46.5, 1, 13, s);
add('n2shoe', shoe() + tagged('左'), [56, 26]);
// Ten of them in two rows, and the bottom of one that has never been walked on.
add('n2tenshoes', L('M-92 13V-16M92 13V-16', 4) + b(-98, -16, 196, 6, DARKWOOD, 1, 2) + many(10, i => `<g transform="translate(${-76 + (i % 5) * 40 + (i > 4 ? 4 : 0)} ${i > 4 ? 4 : -20}) scale(.5)">${shoe(['#5E93C9', '#E8604C', '#4FA596', '#F4C24D', '#8C7BB8', '#E8604C', '#5E93C9', '#6B6478', '#F0A07E', '#E8604C'][i]) + b(-50, -12, 15, 15, CREAM, 2, 2) + say(-42.5, 0, 11, '左')}</g>`), [98, 30]);
add('n2sole', p('M-76 4q0-22 24-22q20 0 36 4q16 3 30-4q28-12 48 0q20 13 15 30q-7 20-34 20q-24 0-42-7q-18-6-34-2q-12 2-20 2q-23-2-23-21z', '#FFFFFF', 2.8) + p('M-69 4q0-15 17-15q19 0 35 4q18 4 34-4q23-9 40 0q14 10 11 22q-6 14-27 14q-22 0-40-7q-20-7-37-3q-10 2-17 2q-15-1-16-13z', '#F7B6A4', 1.6) + many(5, i => L(`M${20 + i * 11}-7q5 12 0 28`, 2, '#FFFFFF')) + many(3, i => L(`M${-58 + i * 11}-5q3 9 0 18`, 2, '#FFFFFF')) + L('M-20-14Q-26-38-44-40', 1.6, '#8C7358') + `<g transform="rotate(-5 -60 -42)">${b(-82, -52, 40, 24, CREAM, 2, 1.8) + say(-62, -36, 11, '25.0')}</g>`, [80, 50]);
add('n2label', b(-22, -13, 44, 26, CREAM, 3, 2) + o(-16, 0, 2.2, 2.2, INK, 0) + L('M-16 0q-12-4-16 6', 1.4, '#8C7358') + L('M-9-4h24M-9 3h18', 1.8, '#6B6478'), [30, 14], [0, 10, 90, 0]);
// Feet from the front: an everyday sneaker, and a tall shoe made to fit one particular foot. We face them, so their right foot is on our left.
const leg = (x, c) => p(`M${x - 17}-92h34v74h-34z`, c, 2.6), sneaker = (x, c) => p(`M${x - 24} 8q-4-36 24-37t24 37z`, c, 2.6) + p(`M${x - 11}-27q11-8 22 0l-4 22q-7 5-14 0z`, '#FFFFFF', 1.8) + L(`M${x - 9}-20h18M${x - 8}-13h16M${x - 6}-6h12`, 2) + b(x - 26, 4, 52, 10, '#FFFFFF', 4, 2.4);
const made = x => p(`M${x - 21}-64h42l3 40q6 14 4 32h-56q-2-18 4-32z`, '#3B3F4A', 2.8) + [-54, -38, -22].map((y, i) => b(x - 22 - i, y, 44 + i * 2, 10, '#5B6170', 3, 2) + flat(x + 9, y + 2, 9, 6, '#8A90A0')).join('') + b(x - 30, 2, 60, 16, '#22252C', 4, 2.4);
const side = (x, s) => `<g transform="translate(${x + (x < 0 ? -1 : 1) * 42} 4)">${b(-11, -11, 22, 22, CREAM, 2, 1.8) + say(0, 5.5, 15, s)}</g>`;
add('n2feetmei', leg(-38, '#FFDDC6') + leg(38, '#FFDDC6') + made(-38) + sneaker(38, '#8FC9E8') + side(-38, '右') + side(38, '左'), [70, 92]);
add('n2feetjii', leg(-38, '#A98462') + leg(38, '#A98462') + made(38) + sneaker(-38, '#E8604C') + side(-38, '右') + side(38, '左'), [70, 92]);
// A paper bag with the tops of some shoes in it.
add('n2shoebag', [[-16, '#8FC9E8'], [2, '#F4C24D'], [17, '#4FA596']].map(([x, c], i) => p(`M${x - 11}-24q-2-20 6-22t12 10l2 14z`, c, 2) + L(`M${x - 5}-38l8 5`, 1.6, '#FFFFFF')).join('') + p('M-30-26h60l-3 54h-54z', '#E9CFA4', 2.4) + L('M-10-26q0-16 10-16t10 16', 2.6, '#A9825A') + L('M-28-12h56', 1, '#B99A6A'), [32, 46], [0, -40, 84, 0]);
add('n2mixed', `<g transform="translate(-52 0) scale(1.15)">${shoe('#E8604C') + b(-58, -16, 19, 19, CREAM, 2, 1.6) + say(-48.5, -1, 13, '左')}</g><g transform="translate(58 0) scale(1.15)">${shoe('#8FC9E8') + b(-58, -16, 19, 19, CREAM, 2, 1.6) + say(-48.5, -1, 13, '右')}</g>`, [110, 30]);
// The slot from the passengers' side, with its sign.
add('n2slotwall', b(-50, -44, 100, 78, '#C9D5DC', 3, 2.6) + b(-42, -37, 84, 24, '#3F6EA8', 2, 1.8) + say(0, -20, 14, 'お忘れ物', '#FFFFFF') + b(-36, -5, 72, 32, '#8FA7B5', 3, 2.4) + b(-27, 11, 54, 8, INK, 2, 0) + say(0, 5, 8.5, 'お預かり口'), [52, 46]);
// A tall plant in a pot, good for hiding behind. The floor is at y = 0.
add('n2bush', p('M-16-22h32l-4 22h-24z', '#D9805A', 2.4) + b(-19, -27, 38, 7, '#E79A74', 2, 2.2) + p('M0-26q-34 4-32-16q-12-12 2-22q-4-18 14-18q6-14 20-8q18-4 18 12q14 8 4 20q8 18-10 20q-4 12-16 12z', '#7CBB6C', 2.6) + L('M0-28v-34M0-44l-12-10M0-36l13-10M0-56l8-10', 2, '#4F8F50'), [34, 92]);
// The same shoes on somebody's feet, for the pictures that show them from head to toe. The floor is at y = 0.
add('n2madeshoe', `<g transform="translate(0 -18)">${made(0)}</g>`, [30, 82]); add('n2redshoe', `<g transform="translate(0 -14)">${sneaker(0, '#E8604C')}</g>`, [28, 44]); add('n2blueshoe', `<g transform="translate(0 -14)">${sneaker(0, '#8FC9E8')}</g>`, [28, 44]);

// ---------- A memo that won't say what it means ----------
const mark = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#FFE08A"/>`, line = (y, s, size = 9.5) => say(0, y, size, s);
add('n2fyi', b(-76, -58, 152, 116, W, 1, 2.6) + say(0, -36, 15, 'ご参考まで') + L('M-62-27H62', 1.4, M) + line(-11, '遺失物係につきましては、') + mark(-58, -3, 54, 14) + line(8, '発展的解消を含め、体制を') + line(27, '見直す運びとなりました。') + line(46, '以上', 9), [78, 60]);
add('n2fyiflat', `<g transform="matrix(1 0 -.6 .36 0 0)">${b(-30, -40, 60, 80, W, 1, 2.2) + say(0, -24, 9, 'ご参考まで') + many(4, i => L(`M-20 ${-10 + i * 10}h${[40, 36, 40, 22][i]}`, 1.8, M))}</g>`, [54, 15]);
// What comes out of Ponkotsu: the polite words on the left, the real ones on the right.
const slip = rows => p('M-84-50h168v96l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7l-12-7l-12 7z', W, 2.6) + say(-42, -32, 9, '丁寧な日本語', '#6B6478') + say(46, -32, 9, '本当の日本語', '#6B6478') + L('M-76-25H76', 1.4, M) + rows;
const turned = (y, a, c, size = 11, big = 13) => say(-42, y, size, a) + L(`M4 ${y - 4}h12m-5-5l6 5l-6 5`, 2, RED) + say(50, y, big, c, RED);
add('n2slip', slip(turned(-4, '前向きに検討', 'やりません', 10.5, 10.5) + turned(22, '持ち帰ります', '忘れます', 10.5, 10.5)), [86, 52]);
add('n2slipsad', slip(turned(10, '発展的解消', 'なくなる', 12.5, 13.5)), [86, 52]);
add('n2invite', b(-76, -58, 152, 116, W, 1, 2.6) + b(-70, -52, 140, 104, 'none', 1, 1.2) + say(0, -30, 13, '説明会のご案内') + say(0, -6, 12, '二月十二日（金）', RED) + say(0, 12, 12, '十五時') + say(0, 36, 9.5, '遺失物係の今後について'), [78, 60]);
// Nobody can carry this many umbrellas, and it isn't for want of trying.
const folded = (x, turn, c) => `<g transform="translate(${x} 0) rotate(${turn})">${p('M-4-30q4-6 8 0l-2 44h-4z', c, 2) + L('M0-34v-5M0 14v10q0 6 6 5', 2)}</g>`;
const opened = (x, y, turn, c) => `<g transform="translate(${x} ${y}) rotate(${turn})">${L('M0-4V22q0 5 5 4', 2) + p('M-24 0q3-22 24-22t24 22q-6-5-12 0q-6-5-12 0q-6-5-12 0q-6-5-12 0z', c, 2)}</g>`;
add('n2umbrellas', opened(-26, -26, -34, '#F4C24D') + opened(28, -30, 30, '#4FA596') + many(9, i => folded(-24 + i * 6, -26 + i * 6.5, ['#E8604C', '#3F6FB0', '#F4C24D', '#3E9E72', '#8C6FB8', '#5E93C9', '#E8604C', '#6B6478', '#3E9E72'][i])) + b(-22, -2, 44, 7, '#8C7358', 3, 1.8), [54, 44], [0, -12, 74, 0]);
// How many days there are, and how many umbrellas.
const board = (days, n) => b(-62, -44, 124, 78, '#FBFBF6', 3, 3) + L('M-44 34l-6 30M44 34l6 30', 3.4) + b(-30, 33, 60, 5, '#B9C0CC', 1, 1.6) + say(-24, -20, 11, 'あと', '#33477A') + say(16, -16, 20, days + '日', RED) + L('M-50-6H50', 1.4, M) + say(-26, 18, 11, '傘　', '#33477A') + say(16, 20, 18, n + '本', '#33477A');
add('n2board', board(44, 312), [64, 64]);
add('n2draft', `<g transform="rotate(-3)">${p('M-62-54l40 3l44-4l42 4l-3 50l2 50l-44-2l-40 4l-43-3l3-50z', '#FFFDF4', 2.4) + L('M-62-20l40 12l50-16l36 10M-20-50l6 46l-8 52M30-54l-4 40l8 62', 1.1, '#D9D2C4')}${['ペン田君へ', 'すまない。', '三月で、係がなくなる。', '止められなかった。'].map((t, i) => `<text x="-54" y="${-30 + i * 22}" font-size="9.6" font-weight="500" fill="#2A2433" font-family="Klee One,Hiragino Mincho ProN,Noto Serif JP,serif">${t}</text>`).join('')}</g>`, [66, 56]);
add('n2redpen', `<g transform="rotate(58)">${b(-34, -5, 56, 10, RED, 4, 2.2) + p('M22-5l12 5l-12 5z', '#F4E3CF', 2) + L('M32 0h3', 2.4, RED) + b(-36, -6, 18, 12, '#A8242E', 4, 2) + L('M-32-8h16', 2.2, '#F4C24D')}</g>`, [24, 36], [0, 0, 64, 20]);
// Something new, still under its sheet. From the picture nobody can tell that it's the old thing.
add('n2covered', p('M-34 62l4-88q2-26 30-26t30 26l4 88q-8-6-14 0q-7-6-14 0q-6-6-12 0q-7-6-14 0q-6-6-14 0z', '#F6F4EE', 2.8) + L('M-18-34q-6 40-4 84M16-36q8 40 4 84M0-10q-2 30 0 56', 1.6, '#CFC9BC') + L('M0-52l2-14', 2.4) + o(2, -70, 4, 4, RED, 2), [38, 76]);
add('n2window', b(-40, -34, 80, 68, '#BFE3F5', 2, 3) + p('M-40 14q20-16 40-6t40-4v30h-80z', '#8CC97F', 1.6) + o(20, -14, 9, 9, '#FFD35C', 1.8) + L('M0-34V34M-40 0H40', 3) + b(-44, 32, 88, 6, W, 1, 2.2), [46, 40]);
add('n2ball', p('M-16 2q-4-10 5-13q6-7 14-3q11 0 11 9q5 9-4 13q-7 7-15 3q-10 1-11-9z', '#FFFDF4', 2.2) + L('M-8-4l7 4l-3 8M-1 0l9-7M4 3l7 2', 1.3, '#A79F92'), [18, 15]);
// A whole evening of them: a heap on a desk, and the ones that rolled off.
const balls = (...l) => l.map(([x, y, k, a]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${SET_PROPS.n2ball}</g>`).join('');
add('n2ballheap', balls([-34, -12, 1, 0], [-8, -14, 1.05, 50], [20, -12, 1, 110], [-20, -32, 1, 160], [6, -34, 1, 20], [-6, -51, .9, 80], [44, -10, .85, 30]), [64, 66]);
add('n2ballsfew', balls([-20, -11, 1, 40], [8, -12, 1.05, 130], [-6, -30, .95, 0]), [40, 44]);

// ---------- The latest system ----------
add('n2sheet', p('M-46 6q-4-12 12-12q8-9 20-3q12-8 22 0q18-2 20 8q18 2 14 9q-44 7-88-2z', '#F6F4EE', 2.4) + L('M-20-6q-4 6 2 10M8-8q-4 8 4 12M26-2q-6 4-4 8', 1.4, '#CFC9BC'), [50, 14]);
add('n2card4', L('M-14-12L0-24L14-12', 1.6, '#8C7358') + b(-20, -12, 40, 24, CREAM, 2, 2.2) + say(0, 6, 15, '4号', RED), [24, 26]);
add('n2toolbox', p('M-12-16v-8h24v8', 'none', 3.4) + b(-34, -16, 68, 30, '#3F6FB0', 3, 2.6) + L('M-34-3H34', 2) + b(-7, -8, 14, 10, '#F4C24D', 2, 1.8), [38, 28]);
const tag = (w, h, art) => L(`M0 ${-h - 2}q-10-14-22-12`, 1.8, '#8C7358') + p(`M${-w} ${-h + 10}l12-10h${2 * w - 24}l12 10v${2 * h - 10}h${-2 * w}z`, CREAM, 2.6) + o(0, -h + 9, 4, 4, INK, 0) + art;
add('n2tagself', tag(78, 56, say(0, -26, 12, '忘れ物') + [['品名', '機械'], ['落とし主', '不明'], ['見つけた場所', 'ここ']].map(([a, c], i) => say(-36, 0 + i * 22, 10, a, '#6B6478') + say(40, 1 + i * 22, 14, c) + L(`M-70 ${7 + i * 22}H70`, 1.2, M)).join('')), [82, 66]);
add('n2tag', tag(26, 16, say(0, 11, 12, '忘れ物')), [30, 24]);
add('n2boxes', b(-34, -14, 68, 46, '#D9A968', 2, 2.6) + L('M-34-2H34', 1.6) + b(-8, -14, 16, 16, '#F0D9A8', 0, 1.4) + b(-26, -48, 50, 34, '#C9925A', 2, 2.6) + b(-12, -40, 22, 12, CREAM, 1, 1.4), [38, 50]);
// The front of the letter with its whole date: eleven years before episode 1, to the day.
add('n2letterfront', b(-26, -46, 52, 92, '#FFFEFA', 2, 2.4) + L('M-26-36h52', 1.2, M) + [...'退職届'].map((c, i) => say(3, -12 + i * 19, 16, c)).join('') + [...'平成二十八年二月九日'].map((c, i) => say(-18, -26 + i * 7, 6, c)).join(''), [28, 48]);
// One number on top of another, all the way down.
const label = (x, y, turn, s, fill, more = '') => `<g transform="translate(${x} ${y}) rotate(${turn})">${b(-44, -24, 88, 48, fill, 5, 2.4)}${say(0, 10, 27, s)}${more}</g>`;
add('n2stickers', b(-90, -62, 180, 124, '#F2A63B', 6, 2.8) + many(4, i => o(i % 2 ? 80 : -80, i > 1 ? 52 : -52, 4, 4, '#C9822A', 1.8)) + label(36, 36, 4, '1号', '#DDE3EA') + label(0, 2, -3, '2号', '#BFE3D0') + `<g transform="translate(-26 -22) rotate(-7)">${p('M-44-19q0-5 5-5h78q5 0 5 5v24l-22 19h-61q-5 0-5-5z', '#FFF6C9', 2.4) + p('M44 5q-16-2-22 19q-6-14 2-21q8-5 20 2z', '#F4E6A0', 2) + say(-4, 10, 27, '3号')}</g>`, [94, 66]);
add('n2switch', b(-70, -62, 140, 124, '#F2A63B', 6, 2.8) + say(0, -38, 15, '電源') + b(-22, -28, 44, 74, '#3A3546', 6, 2.6) + b(-16, -22, 32, 34, '#D8323C', 4, 2.4) + b(-16, 12, 32, 28, '#8E2430', 4, 2.4) + say(40, -4, 15, '入') + say(40, 34, 15, '切') + `<g transform="translate(40 29) rotate(-24)">${b(-19, -8, 38, 16, '#F7C7B4', 8, 2.2) + b(-7, -8, 14, 16, '#F2B29B', 0, 1.4) + [[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([x, y]) => o(x, y, 1, 1, INK, 0)).join('')}</g>`, [74, 66]);
// Ponkotsu with the power off: the same shape, with nothing lit.
add('n2dark', L('M0-52l-4-8l7-6l-3-8', 2.6) + o(0, -78, 5, 5, '#8A4A48', 2) + b(-34, -52, 68, 50, '#B98A4C', 6, 2.8) + b(-24, 0, 48, 42, '#4F7F76', 5, 2.8) + o(-15, -30, 9, 9, '#4A4556', 2.4) + o(15, -30, 11, 11, '#4A4556', 2.4) + b(-13, -14, 26, 6, '#3A3546', 1, 1.8) + `<g transform="translate(24 -46) rotate(28)">${b(-10, -4, 20, 8, '#E8B9A5', 4, 1.8)}</g>` + b(-14, 7, 28, 14, '#2A2433', 2, 1.8) + L('M-24 8q-14 6-15 20M24 8q14 6 15 20', 4.2) + o(-39, 31, 5, 5, '#B98A4C', 2.2) + o(39, 31, 5, 5, '#B98A4C', 2.2) + o(-14, 46, 8, 8, '#3A3546', 2.2) + o(14, 46, 8, 8, '#3A3546', 2.2), [46, 84]);
add('n2sticker4', `<g transform="rotate(-6)">${b(-30, -17, 60, 34, '#FFE9A8', 5, 2.4) + say(0, 8, 20, '4号', RED) + L('M-22-11l7-3M20-12l4 4', 1.6, '#FFFFFF')}</g>`, [34, 22], [0, 2, 76, 0]);
add('n2promise', `<g transform="matrix(1 0 -.6 .36 0 0)">${b(-30, -40, 60, 80, W, 1, 2.2) + say(0, -20, 10, '約束') + many(4, i => L(`M-20 ${-6 + i * 10}h${[40, 34, 40, 20][i]}`, 1.8, M))}</g>`, [54, 15]);

// ---------- The umbrella that came back ----------
const UMB = '#3F6FB0', canopy = (c, more = '') => L('M0-6v92q0 9 7 9t7-7', 3.6, '#8C5A34') + p('M-48 0q4-42 48-42t48 42q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0z', c, 2.8) + L('M-16 0Q-14-28 0-42Q14-28 16 0M0-42v-7', 1.6) + more;
const patch = (x, y, turn, c) => `<g transform="translate(${x} ${y}) rotate(${turn})">${b(-7, -6, 14, 12, c, 1, 1.4)}${L('M-9-3h4M-9 3h4M5-3h4M5 3h4', 1.1)}</g>`;
add('n2newopen', canopy(UMB), [52, 94], [0, 82, 100, -4]);
add('n2oldopen', many(8, i => L(`M${-35 + i * 10} -3v${[9, 12, 8, 13, 10, 12, 8, 11][i]}`, 1, '#8C7358') + b(-38 + i * 10, [6, 9, 5, 10, 7, 9, 5, 8][i], 6, 17, i === 3 ? '#E9D3A4' : W, 0, 1.3)) + canopy('#5B82B8', patch(-28, -14, -24, '#E8A33C') + patch(9, -26, 10, '#7FB069') + patch(31, -10, 30, '#D9727E')), [52, 94], [0, 82, 100, -4]);
add('n2oldshut', p('M-9-34q9-10 18 0l-5 62h-8z', '#5B82B8', 2.6) + L('M0-36v-9M-3-30l2 56M4-30l-2 56', 1.5) + p('M-9-6h18l-1 8h-16z', '#33477A', 1.6) + patch(-1, -20, -8, '#E8A33C') + patch(1, 13, 8, '#7FB069') + L('M0 28v14q0 9 7 9t7-7', 3.6, '#8C5A34') + b(-3.2, 31, 6.4, 10, '#E8D9B4', 1, 1.2), [18, 52], [0, 2, 80, 10]);
const hand = (x, y, size, s, fill = '#2A2433', more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="500" text-anchor="middle" fill="${fill}" font-family="Klee One,Hiragino Mincho ProN,Noto Serif JP,serif" ${more}>${s}</text>`;
const slipOf = (x, y, turn, lines, paper = '#FFFDF4', ink = '#2A2433', size = 10) => `<g transform="translate(${x} ${y}) rotate(${turn})">${b(-29, -52, 58, 104, paper, 1, 2.2)}${o(0, -45, 2.4, 2.4, INK, 0)}${L('M0-45q-4-8 2-14', 1.4, '#8C7358')}${lines.map((t, i) => hand(0, -28 + i * (lines.length > 5 ? 14.5 : 17), size, t, ink)).join('')}</g>`;
add('n2strips', slipOf(-63, 0, -4, ['面接に、', 'ぬれずに', '行けました。', '落ちました', 'けど。', '次の人へ。'], '#FFFDF4', '#2A2433', 8.2) + slipOf(0, 2, 2, ['犬と', '入りました。', '犬だけ、', 'ぬれません', 'でした。', '次の人へ。'], '#F3F7EC', '#3E6B4F', 8.2) + slipOf(63, -1, 5, ['また会い', 'ましたね。', '今度は、', '受かり', 'ました。', '次の人へ。'], '#FFFDF4', '#2A2433', 8.2), [86, 62]);
add('n2stripold', `<g transform="rotate(-2)">${p('M-78-46l78 2l80-3l-2 46l3 47l-80 2l-79-3l2-44z', '#EBD6A9', 2.4) + o(-52, 30, 12, 7, '#DDBF85', 0) + o(50, -28, 16, 9, '#DDBF85', 0)}${[['ペンギンの駅員さんへ', -24], ['ぬれずに、帰れました。', -4], ['箱が見つかったら、', 16], ['教えてください。', 36]].map(([t, y], i) => hand(0, y, 12, t, i === 3 ? '#8A7F92' : '#4A4260')).join('')}</g>`, [84, 52]);
add('n2stripnew', `<g transform="rotate(1)">${b(-78, -46, 156, 92, '#FFFDF4', 1, 2.4)}${hand(0, -24, 14, '返却は、不要。')}${hand(0, -4, 11, 'また、持ってくること。', '#8A8392') + L('M-60-8H60', 1.8)}${hand(0, 17, 12, 'ただし、たまには、')}${hand(0, 35, 12, '顔を見せること。')}</g>`, [82, 50]);
add('n2handle', L('M-92-34H20q48 0 48 34t-34 34q-22 0-24-20', 30, INK) + L('M-92-34H20q48 0 48 34t-34 34q-22 0-24-20', 24, '#B9804E') + L('M-90-40H18q40 0 46 24', 3, '#D9A877') + p('M-110-52h32v36h-32z', '#5B82B8', 2.4) + hand(-28, -28, 17, 'ペン', '#5A3A22') + hand(3, -28, 17, '田', '#AE7746') + p('M-74-50h18v32h-18z', '#E8D9B4', 1.8) + p('M-56-50q16-16 32-9q-5 5-3 12q-15-3-29 29z', '#F4E9CC', 1.8) + L('M-70-50v32M-63-50v32', 1, '#C9B88E'), [96, 54]);
add('n2board41', board(41, 300), [64, 64]);
add('n2stripstwo', slipOf(-35, 0, -3, ['この傘の中で、', 'プロポーズ', 'しました。', '返事は、', 'まだです。', '次の人へ。'], '#FFF1F1', '#7A3B4E', 7.2) + slipOf(35, 2, 4, ['返事を、', 'もらいました。', 'これからは、', '二人で', '一本です。', '次の人へ。'], '#FFF1F1', '#7A3B4E', 7.2) + L('M-28-46Q0-66 30-46', 1.6, '#D8323C'), [62, 62]);

// ---------- A video call, and what's behind it ----------
// The edge of the screen, with the name of whoever is on it. It goes over the whole picture.
const call = name => `<path d="M-172-102H172V102H-172zM-150-84V66H150V-84z" fill="#2A2C38" fill-rule="evenodd"/>${p('M-150-84H150V66H-150z', 'none', 2.4)}${b(-146, 46, 24 + name.length * 13, 17, '#2A2C38', 4, 1.4)}${say(-134 + name.length * 6.5, 59, 11, name, '#FFFFFF')}${[['#4A5065', -44], ['#4A5065', -14], [RED, 20]].map(([c, x]) => b(x - 12, 73, c === RED ? 36 : 24, 17, c, 8, 1.4)).join('')}${b(-47, 76, 6, 8, W, 3, 0)}${L('M-50 82q6 7 12 0', 1.5, '#FFFFFF')}${b(-21, 77, 10, 8, W, 2, 0)}${p('M-10 81l5-3v7z', '#FFFFFF', 0)}${L('M18 83q8-6 16 0', 3, '#FFFFFF')}${o(138, -93, 3, 3, '#5FD08A', 0)}`;
for (const [n, s] of [['penda', 'ペン田'], ['aoki', '青木'], ['ponkotsu', 'ポンコツ'], ['ogami', '大神']]) add('n2call' + n, call(s), [172, 102]);
// A cloth on a pole, painted to look like somewhere else. It's never quite wide enough.
const cloth = (w, h, art, turn = 0) => `<g transform="rotate(${turn})">${b(-w - 8, -h - 6, 2 * w + 16, 6, DARKWOOD, 3, 2)}${p(`M${-w}-${h}H${w}V${h - 4}q-${w / 6} 8-${w / 3} 0q-${w / 6}-7-${w / 3} 0q-${w / 6} 8-${w / 3} 0q-${w / 6}-7-${w / 3} 0q-${w / 6} 8-${w / 3} 0q-${w / 6}-7-${w / 3} 0z`, '#FFF4E0', 2.4)}${art}${[-w + 8, 0, w - 8].map(x => b(x - 4, -h - 8, 8, 13, '#E8C24A', 1, 1.6)).join('')}</g>`;
add('n2clothroom', cloth(78, 56, flat(-76, -48, 152, 72, '#FBE3C8') + flat(-76, 24, 152, 22, '#D9AE7C') + b(-62, -36, 40, 34, '#BFE3F5', 1, 2) + L('M-42-36v34M-62-19h40', 1.8) + b(28, -18, 36, 42, '#C98F5A', 2, 2) + L('M28-4h36M28 10h36', 1.6) + o(4, -30, 9, 9, W, 1.8) + L('M4-36v6l4 2', 1.4)), [88, 68]);
add('n2clothkitchen', cloth(78, 56, flat(-76, -48, 152, 72, '#E8F2EC') + flat(-76, 24, 152, 22, '#CDBBA4') + b(-70, -40, 34, 64, '#F7F7F2', 3, 2) + L('M-70-16h34M-42-34v10M-42-10v14', 1.8) + b(-26, -2, 96, 26, '#E6B880', 1, 2) + b(-26, -6, 96, 6, '#F5E8D2', 1, 1.8) + p('M14-18h24v12h-24zM11-18h30M26-18v-4', '#D9727E', 1.8) + b(-16, -42, 80, 14, '#C98F5A', 1, 1.8)), [88, 68]);
add('n2clothsea', cloth(54, 44, flat(-52, -38, 104, 40, '#BEE6F7') + flat(-52, 0, 104, 22, '#4FA8CF') + flat(-52, 20, 104, 14, '#F3DDA6') + o(30, -24, 8, 8, '#FFD35C', 1.6) + L('M-44 6q6-4 12 0t12 0M0 12q6-4 12 0t12 0', 1.6, '#FFFFFF') + L('M-30 26q-4-20 4-36', 3, '#8C5A34') + p('M-26-10q-14-8-20 2q12-4 20-2q-4-12-14-12q8 2 14 12q6-12 16-8q-10 0-16 8q12-2 14 8q-6-8-14-8z', '#4F9E5E', 1.6)), [64, 54]);
add('n2clothbooks', cloth(78, 56, flat(-76, -48, 152, 96, '#8A5A38') + many(3, r => L(`M-76 ${-18 + r * 30}H76`, 2.6) + many(16, i => b(-74 + i * 9.3, -42 + r * 30 + (i * 7 % 5), 8, 23 - (i * 7 % 5), ['#7A3B3B', '#3B5A7A', '#C9A54A', '#3E6B4F', '#6B5A8A'][(i * 3 + r) % 5], 0, 1.3))), 3), [90, 70]);
add('n2notice', b(-74, -56, 148, 112, W, 1, 2.6) + say(0, -32, 17, 'お知らせ') + L('M-60-22H60', 1.4, M) + say(0, -4, 11.5, '空調工事のため、') + say(0, 15, 13, '全員、在宅勤務', RED) + L('M-46 20H46', 2, RED) + say(-20, 42, 9.5, '部長　大神', '#6B6478') + `<g transform="translate(44 38) rotate(-8)"><circle cx="0" cy="0" r="11" fill="none" stroke="#D23A2E" stroke-width="2"/>${say(0, 3.4, 8, '大神', RED)}</g>`, [78, 60]);
const glove = (x, y, turn, c) => `<g transform="translate(${x} ${y}) rotate(${turn})">${p('M-7 10v-12q-8-4-5-9q3-2 6 4l1-13q3-4 5 0v9l1-11q3-3 5 0v11l2-8q3-2 4 1l-2 12q0 9-4 16z', c, 1.8)}${b(-8, 9, 17, 6, W, 1, 1.6)}</g>`;
add('n2gloves', many(9, i => glove(-64 + i * 16, [2, -6, 4, -3, 5, -5, 3, -2, 4][i], [-60, 20, 75, -25, 50, -70, 10, 65, -35][i], ['#D9727E', '#5E93C9', '#E8A33C', '#4FA596', '#8C7BB8', '#D9727E', '#6B6478', '#E8A33C', '#5E93C9'][i])), [76, 24]);
const OLD = '#C79A62';
add('n2oldbox', b(-36, -14, 72, 46, OLD, 2, 2.6) + b(-40, -24, 80, 14, '#D6AE78', 2, 2.6) + L('M0-24v56', 2, '#B9473F') + L('M-36 12h72', 2, '#B9473F') + b(8, -6, 24, 15, CREAM, 1, 1.5) + L('M12-1h16M12 4h11', 1.2, '#6B6478'), [44, 36], [0, 10, 66, 0]);
add('n2boxlid', b(-90, -62, 180, 124, OLD, 3, 2.8) + L('M-90-2H90M-62-62V62', 4, '#B9473F') + `<g transform="rotate(-2)">${b(-52, -46, 126, 88, '#F1E2BE', 2, 2.4)}${hand(10, -20, 15, '二月九日')}${hand(10, 4, 14, '子供の箱')}${hand(10, 28, 9.6, '名前を言わずに帰る', '#6B5A4A')}</g>`, [94, 66]);
add('n2banner', L('M-92-14q92 22 184 0', 2) + many(3, i => `<g transform="translate(${-58 + i * 58} ${[2, 6, 2][i]}) rotate(${[5, 0, -5][i]})">${b(-24, -12, 48, 34, ['#F9D9DC', '#FFF0C2', '#D9ECF7'][i], 2, 2.2)}${say(0, 14, 24, '忘年会'[i], RED)}</g>`), [94, 26]);
// Two people on the call at once. The first goes behind them, and the second in front.
add('n2twoback', flat(-152, -62, 146, 134, '#E8F2EC') + b(-146, -62, 34, 90, '#F7F7F2', 3, 2) + L('M-146-34h34', 1.8) + b(-104, 2, 98, 70, '#E6B880', 1, 2) + b(-104, -4, 98, 7, '#F5E8D2', 1, 1.8) + b(-92, -58, 80, 22, '#C98F5A', 1, 1.8) + flat(6, -62, 146, 134, '#FBE3C8') + b(96, -50, 46, 44, '#BFE3F5', 1, 2) + L('M119-50v44M96-28h46', 1.8), [154, 74]);
add('n2twofront', `<path d="M-172-102H172V102H-172zM-150-60V70H-8V-60zM8-60V70H150V-60z" fill="#2A2C38" fill-rule="evenodd"/>${b(-150, -60, 142, 130, 'none', 3, 2.4)}${b(8, -60, 142, 130, 'none', 3, 2.4)}${b(-147, 51, 56, 16, '#2A2C38', 4, 1.4)}${say(-119, 63, 11, 'ペン田', '#FFFFFF')}${b(11, 51, 44, 16, '#2A2C38', 4, 1.4)}${say(33, 63, 11, '青木', '#FFFFFF')}${[['#4A5065', -44], ['#4A5065', -14], [RED, 20]].map(([c, x]) => b(x - 12, 78, c === RED ? 36 : 24, 17, c, 8, 1.4)).join('')}${b(-47, 81, 6, 8, W, 3, 0)}${b(-21, 82, 10, 8, W, 2, 0)}${p('M-10 86l5-3v7z', '#FFFFFF', 0)}${L('M18 88q8-6 16 0', 3, '#FFFFFF')}`, [172, 102]);

// ---------- A year-end party in February ----------
const chair = (x, y, c) => `<g transform="translate(${x} ${y})">${L('M-10 0v20M10 0v20M-10-2v-24M10-2v-24', 2.6)}${b(-12, -26, 24, 12, c, 3, 2)}${b(-13, -4, 26, 6, c, 2, 2)}</g>`;
// Twenty of them.
add('n2chairs', many(7, i => chair(-84 + i * 28, -22, '#B3CCE6')) + many(6, i => chair(-70 + i * 28, -2, '#8FB4D9')) + many(7, i => chair(-84 + i * 28, 18, '#5E93C9')), [100, 50]);
add('n2chair', chair(0, 4, '#5E93C9'), [16, 28]);
add('n2replies', [[-50, 4, -7], [2, -6, 2], [52, 6, 8]].map(([x, y, t], i) => `<g transform="translate(${x} ${y}) rotate(${t})">${b(-28, -50, 56, 100, ['#FFFDF4', '#F4F8FF', '#FFF7E6'][i], 1, 2.4)}${say(0, -36, 9, '忘年会')}${L('M-22-30h44', 1.2, M)}${say(-12, -16, 8, '出席', M)}${say(12, -16, 8, '欠席', M)}${['前向きに', '検討', 'します'].map((s, k) => hand(0, 6 + k * 15, 10.5, s, ['#33477A', '#2A2433', '#5A3A22'][i])).join('')}</g>`).join(''), [86, 62]);
add('n2mochi', many(5, i => o(-32 + i * 16, 4, 11, 7, W, 1.8)) + many(4, i => o(-24 + i * 16, -5, 11, 7, W, 1.8)) + many(2, i => o(-8 + i * 16, -14, 11, 7, W, 1.8)) + p('M-50 8h100q-6 14-22 14h-56q-16 0-22-14z', '#C0533F', 2.4) + L('M-40 14h80', 1.6, '#F4C24D'), [52, 26], [0, 6, 62, 0]);
add('n2mochi1', p('M-16 4q-2-14 14-15q18-1 19 12q0 9-17 9q-15 0-16-6z', W, 2.2) + p('M17-2q-6-1-7 4q-4 1-3 5q6 0 10-4z', '#F3ECDD', 1.4) + L('M-8-4q4-4 9-3', 1.4, '#D9D2C4'), [19, 14], [0, 2, 84, 0]);
add('n2slipout', p('M-12-16h24v34l-4-3l-4 3l-4-3l-4 3l-4-3l-4 3z', '#FFE3DC', 1.8) + L('M-7-8h14M-7-1h11M-7 6h13', 1.3, '#6B6478'), [13, 18]);
add('n2redpenbig', `<g transform="rotate(-16)">${b(-88, -13, 128, 26, RED, 12, 2.8) + p('M40-12q20 4 30 12q-10 8-30 12z', '#F4E3CF', 2.6) + p('M66-4l10 4l-10 4z', RED, 1.8) + b(-94, -14, 46, 28, '#A8242E', 10, 2.6) + b(-84, -20, 40, 6, '#E8C24A', 3, 1.8) + p('M10-13q14 6 26 1v24q-14-6-26 1z', '#E58A84', 0) + L('M14-8q8 3 18 1M14 8q8-4 18-2', 1.4, '#B9534D') + L('M-36-7h34', 2.4, '#F08A8A')}</g>`, [94, 46]);
add('n2culprit', `<g transform="rotate(-5)">${b(-34, -17, 68, 34, '#FFF6C9', 2, 2.4) + say(0, 9, 25, '犯人', RED)}</g>`, [37, 22]);
// A false one: a crown on a metal pin, with no roots.
add('n2tooth', p('M-60-30l58-22l62 20l6 46l-58 32l-64-24z', '#F7F7FA', 2.4) + L('M-54-24l56 20l56-22M2-4l4 46', 1.3, '#D4D6E0') + p('M-3 10h6l-1 14h-4z', '#B9BEC9', 2) + p('M-19-18q2-4 7-3q4-2 8 0q4-2 8 0q5-2 9 0q6-1 6 4q1 15-7 27q-12 5-24 0q-8-12-7-28z', '#FFFDF2', 2.6) + L('M-6-20q3-4 7-2', 1.6, '#D9D2C4'), [70, 54]);

// ---------- A department head who has lost his voice, in writing ----------
const page = (w, h, art, c = '#FFFFFF') => `${b(-w, -h, 2 * w, 2 * h, c, 1, 2.6)}${p(`M${w - 14}-${h}l14 14h-14z`, '#E4E2EA', 1.8)}${art}`;
// His writing: the last stroke always runs on into a long, curling tail.
const wait = (y, size, ink, first) => `${hand(0, y, size, first, ink)}${hand(-4, y + size * 1.7, size, '待ってください', ink)}${L(`M${size * 3.35} ${y + size * 1.62}q${size * .5} ${size * .5} ${-size * .5} ${size * .75}t${-size * .2} ${size * .45}q${size * .6} ${size * .2} ${size * 1.3}-${size * .3}`, size / 11, ink)}`;
add('n2note1', page(88, 58, hand(0, -8, 24, '今日は、') + hand(0, 30, 24, '声が出ない。')), [92, 62]);
add('n2note2', page(88, 58, hand(0, -8, 21, 'のどだ。') + hand(0, 28, 21, '歯では、ない。') + L('M-74 37H74M-72 43H74', 2.2)), [92, 62]);
add('n2note3', page(88, 58, `<g transform="rotate(-5)">${hand(0, -8, 20, '私は、笑わない')}${hand(0, 28, 20, '主義だ。')}</g>`), [92, 62]);
add('n2notewait', page(88, 54, wait(-10, 21, INK, '少し、')), [92, 58]);
add('n2waitred', b(-94, -58, 188, 116, '#F4EFE0', 1, 2.6) + many(7, i => L(`M${-80 + i * 27}-52v20`, 1.4, '#C8C0AE')) + wait(-6, 21, RED, 'もう少し、'), [98, 62]);
add('n2twohands', `<g transform="translate(-48 0) rotate(-4)">${b(-44, -40, 88, 80, '#FFFFFF', 1, 2.4)}${wait(-7, 10, INK, '少し、')}</g><g transform="translate(48 2) rotate(3)">${b(-44, -46, 88, 92, '#F4EFE0', 1, 2.4)}${many(4, i => L(`M${-32 + i * 21}-40v16`, 1.2, '#C8C0AE'))}${wait(-1, 10, RED, 'もう少し、')}</g>`, [96, 52]);
add('n2replyyes', b(-46, -60, 92, 120, '#FFFDF4', 1, 2.6) + say(0, -38, 15, '忘年会') + L('M-36-30h72', 1.4, M) + say(-20, -6, 16, '出席') + say(22, -6, 16, '欠席', M) + o(-20, -12, 20, 15, 'none', 2.6, RED) + L('M6-12h32', 2, M) + hand(0, 24, 13, '楽しみに') + hand(0, 43, 13, 'しています！'), [50, 64]);
add('n2toothcase', b(-26, 14, 52, 10, WOOD, 2, 2.2) + p('M-15 14q0-8 15-8t15 8z', '#B8566A', 2) + `<g transform="translate(0 -6) scale(.62)">${p('M-3 10h6l-1 12h-4z', '#B9BEC9', 2.4)}${p('M-19-18q2-4 7-3q4-2 8 0q4-2 8 0q5-2 9 0q6-1 6 4q1 15-7 27q-12 5-24 0q-8-12-7-28z', '#FFFDF2', 3)}</g>` + `<path d="M-21 14v-28q0-18 21-18t21 18v28z" fill="#DDF1F8" fill-opacity=".35" stroke="${INK}" stroke-width="2"/>` + L('M-14-4v-10q0-9 8-11', 2, '#FFFFFF') + o(0, -35, 3, 3, '#E8C24A', 1.6), [28, 38]);
add('n2toothbox', b(-22, -13, 44, 26, '#B8566A', 4, 2.2) + L('M-22-3h44', 1.8) + b(-4, -6, 8, 7, '#E8C24A', 1, 1.5), [24, 15], [0, 2, 80, 0]);
add('n2nosign', o(0, -35, 2.4, 2.4, '#B9BEC9', 1.4) + L('M-30-24L0-34L30-24', 1.8) + b(-48, -24, 96, 42, CREAM, 2, 2.4) + say(0, -6, 12.5, 'お名前は、') + say(0, 11, 12.5, 'いりません', '#0B6291'), [50, 36]);
add('n2tofu', o(0, 10, 30, 7, '#DDE8F2', 2.2) + p('M-17 9v-16l6-6h24v16l-6 6z', '#FFFDF6', 2.2) + L('M-17-7h24l6-6M7-7v16', 1.6) + p('M-8-9l3-3l3 2l-2 2zM0-9l2-2l3 1l-2 2z', '#6FA862', 1.2), [32, 18]);
add('n2note4', page(88, 50, hand(0, 10, 30, '好物だ。')), [92, 54]);

// ---------- A box that should have been thrown away ----------
add('n2samehand', `<g transform="translate(-48 0) rotate(-4)">${p('M-42-44l82-3l3 88l-86 2z', '#E3C79A', 2.4)}${hand(0, -18, 13, 'ペンギンの', '#4A3B30')}${hand(0, 4, 13, '駅員さんへ', '#4A3B30')}${hand(0, 27, 10, '教えてください', '#4A3B30')}<circle cx="20" cy="23.3" r="8" fill="none" stroke="#D23A2E" stroke-width="2"/></g><g transform="translate(48 2) rotate(3)">${b(-42, -48, 84, 96, W, 1, 2.4)}${say(0, -32, 11, '申請書')}${L('M-34-25h68', 1.3, M)}${hand(0, -4, 13, '青木')}${hand(0, 20, 12, '箱を、返して')}${hand(0, 39, 13, 'ください')}<circle cx="6.5" cy="34.5" r="9" fill="none" stroke="#D23A2E" stroke-width="2"/></g>`, [96, 52]);
add('n2boxopen', p('M-84-50h168l8 98h-184z', OLD, 2.8) + p('M-72-40h144l6 78h-156z', '#8C6A40', 2.2) + [[-34, 2, -8, '#F9D9DC'], [-26, -2, 4, '#D9ECF7'], [-30, 0, -2, '#FFF0C2'], [-24, 2, 7, '#DCEFD8'], [-28, 0, 1, '#FFFDF4']].map(([x, y, t, c]) => `<g transform="translate(${x} ${y}) rotate(${t})">${b(-34, -24, 68, 48, c, 1, 2)}</g>`).join('') + `<g transform="translate(-28 0) rotate(1)">${L('M-34-24L0 2L34-24', 1.8)}${o(0, 2, 5, 5, '#D9727E', 1.6)}${hand(0, 19, 11, '青木へ')}</g>` + L('M-62 6h68', 3, '#B9473F') + `<g transform="translate(44 16) rotate(-14)">${b(-14, -8, 28, 16, W, 3, 2)}${b(-14, -8, 18, 16, '#5E93C9', 1, 2)}</g>`, [94, 54]);
add('n2kidone', `<g transform="rotate(-2)">${b(-84, -58, 168, 116, '#FFF7E6', 2, 2.6)}${many(4, i => L(`M-72 ${-20 + i * 23}H72`, 1.2, '#E6CFA6'))}${hand(-48, -38, 14, '青木へ', '#5A5568')}${hand(0, -14, 14, '新しい学校でも、', '#5A5568')}${hand(0, 9, 14, 'がんばって。', '#5A5568')}${hand(0, 32, 14, '返事、待っています。', '#5A5568')}${o(64, -40, 8, 8, '#FFD35C', 1.6)}${L('M64-54v4M64-30v4M50-40h4M74-40h4', 1.6, '#E8A33C')}</g>`, [88, 64]);
add('n2kidtwo', `<g transform="rotate(3)">${b(-70, -48, 140, 96, '#D9ECF7', 2, 2.6)}${hand(-20, -18, 17, '青木へ')}${hand(0, 20, 18, '消しゴム、返せ')}</g>`, [76, 54]);
add('n2eraser', `<g transform="rotate(-10)">${b(-13, -7, 26, 14, W, 3, 2)}${b(-13, -7, 17, 14, '#5E93C9', 1, 2)}</g>`, [15, 10], [0, 2, 84, 0]);
add('n2kidthree', `<g transform="rotate(-3)">${b(-78, -50, 156, 100, '#DCEFD8', 2, 2.6)}${hand(-34, -24, 15, '青木へ', '#3E5A46')}${hand(0, 2, 14, '新しい町には、', '#3E5A46')}${hand(-6, 28, 14, 'ペンギンがいますか', '#3E5A46')}<g transform="translate(56 -24)">${o(0, 0, 10, 14, '#3A3A50', 1.8)}${o(0, 3, 6, 9, W, 1.2)}${o(-3, -6, 1.4, 1.4, W, 0)}${o(3, -6, 1.4, 1.4, W, 0)}${p('M-2-3h4l-2 4z', '#F2A33C', 1)}${L('M-5 15h4M1 15h4', 2, '#F2A33C')}</g></g>`, [84, 58]);

// ---------- Two letters at the bottom of a bag ----------
const old = (w, h, art) => `${b(-w, -h, 2 * w, 2 * h, '#EBD6A8', 1, 2.6)}${p(`M${-w + 8} ${h - 2}q14-10 30-4q10 4 6 4z`, '#D9BE88', 0)}${art}`;
add('n2oldenvelope', old(84, 52, L('M-84-52L0-6L84-52', 2) + hand(8, 14, 13, '青木　様') + hand(8, 34, 9.5, '遺失物係　ペン田', '#6B5A4A') + `<g transform="translate(-54 22) rotate(-9)"><rect x="-21" y="-12" width="42" height="24" rx="2" fill="none" stroke="#D23A2E" stroke-width="2.2"/>${say(0, 6, 15, '急行', '#D23A2E')}</g>`), [88, 56]);
add('n2toaoki', `<g transform="rotate(-1)">${b(-88, -62, 176, 124, '#FBF3DC', 1, 2.6)}${many(5, i => L(`M-76 ${-26 + i * 20}H76`, 1, '#E0CFA4'))}${hand(-36, -32, 10, '箱は、あります。')}${hand(-6, -12, 10, 'いつまでも、預かっています。')}${hand(-1, 8, 10, '急がずに、取りに来てください。')}${hand(-6, 28, 10, '傘は、返さなくて、いいです。')}${hand(52, 50, 11, 'ペン田')}</g>`, [92, 66]);
add('n2topenda', old(78, 46, L('M-78-46L0-4L78-46', 2) + hand(-4, 24, 20, 'ペン田様') + L('M40 20q7 7-5 12t-4 7q9 3 20-4', 1.9)), [82, 50]);
add('n2tomorrow', `<g transform="rotate(1)">${b(-90, -58, 180, 116, '#FFFFFF', 1, 2.6)}${L('M0-58V58', 1, '#D9D6E2')}${hand(-38, -30, 12.5, '明日の朝、')}${hand(-6, -10, 12.5, '返したいものがあります。')}${hand(0, 14, 12.5, '七時に、会社の裏の公園で、')}${hand(-36, 36, 12.5, '待っています。')}${L('M8 35q6 6-4 9t-3 6q8 2 17-3', 1.5)}</g>`, [94, 62]);
add('n2doornote', b(-92, -66, 184, 132, '#7FA9C9', 1, 2.8) + b(-62, -44, 124, 84, '#FFFFFF', 1, 2.4) + hand(-23.500, -18, 13, '大神部長') + hand(0, 2, 11, '明日の朝、七時に、') + hand(-5.500, 20, 11, '公園で待ちます。') + hand(34, 35, 10, 'ペン田') + [[-62, -44, -42], [62, -44, 42], [-62, 40, 42], [62, 40, -42], [0, -46, 3], [-64, 0, 88], [64, -4, 92], [4, 42, -4]].map(([x, y, t]) => `<rect x="-15" y="-5" width="30" height="10" fill="#F6E6A8" fill-opacity=".85" stroke="${INK}" stroke-width="1.4" transform="translate(${x} ${y}) rotate(${t})"/>`).join(''), [96, 70]);

// ---------- The park at seven ----------
add('n2badge', b(-17, -11, 34, 22, '#FFFFFF', 4, 2.2) + b(-17, -11, 34, 7, '#3E6FA8', 3, 1.6) + say(0, 7.5, 9, '大神') + b(-5, -14, 10, 5, '#B9BEC9', 1, 1.4), [20, 15], [0, 13, 84, 0]);
add('n2hedge', p('M-84 24v-22q-4-12 8-14q2-14 16-11q6-10 18-4q10-9 20-1q12-9 22 1q12-8 20 2q14-5 18 7q14-2 14 11q10 3 6 14v17z', '#7DB86A', 2.6) + L('M-60-2q6-6 12 0M-24 6q6-6 12 0M12-4q6-6 12 0M48 6q6-6 12 0M-44 14q6-6 12 0M30 14q6-6 12 0', 1.8, '#4F8A46'), [88, 30]);
const kv = (y, k, v, c = '#2A2433') => say(-50, y, 10, k, '#6B6478') + L(`M-26 ${y + 5}H76`, 1.2, M) + hand(24, y, 13, v, c);
add('n2returnform', b(-84, -62, 168, 124, '#FFFDF4', 1, 2.6) + say(0, -42, 15, '遺失物返却書') + L('M-74-34H74', 1.8) + kv(-14, '品名', '手紙　一通') + kv(8, '拾った人', '大神') + kv(30, '持ち主', 'ペン田') + say(-26, 52, 9, '二月九日　受付番号　一', '#6B6478') + `<g transform="translate(62 44) rotate(-10)"><circle r="14" fill="none" stroke="#D23A2E" stroke-width="2.2"/>${say(0, 4, 9.5, '返却', '#D23A2E')}</g>`, [88, 66]);
add('n2undone', b(-84, -62, 168, 124, '#F4EFE0', 1, 2.6) + many(7, i => L(`M${66 - i * 21}-50v${[96, 90, 98, 84, 94, 88, 60][i]}`, 1.8, '#B9B3C6')) + say(-6, 12, 42, '却下', '#D23A2E') + L('M-58-6L48-10M-58 6L48 2', 3.4, '#D23A2E') + hand(-16, 44, 15, '取り消し', '#D23A2E') + `<g transform="translate(40 38) rotate(-8)"><circle r="13" fill="#F4EFE0" stroke="#D23A2E" stroke-width="2.2"/>${say(0, 4, 10, '大神', '#D23A2E')}</g>`, [88, 66]);

// ---------- Half past five ----------
add('n2stripten', `<g transform="rotate(-2)">${b(-82, -50, 164, 100, '#FFF7E6', 1, 2.4)}${o(-70, 0, 2.6, 2.6, INK, 0)}${L('M-72 0q-10-2-16 6', 1.6, '#8C7358')}${hand(4, -24, 13, 'ペンギンの駅員さんへ')}${hand(4, 2, 13, '今日は、雨です。')}${hand(4, 28, 13, 'あなたの番です。')}</g>`, [92, 54]);
add('n2plan', b(-90, -58, 180, 116, W, 2, 2.8) + say(0, -36, 14, '定時 大作戦', '#0B6291') + L('M-78-27H78', 1.6, M) + [['青木', 'お預かり口の前に立つ'], ['ポンコツ', '電話に出る'], ['マイマイ', '今すぐ出発する'], ['部長', '何も頼まない']].map(([a, c], i) => say(-56, -9 + i * 18, 9.5, a, '#6B6478') + hand(26, -9 + i * 18, 10, c)).join(''), [94, 62]);
add('n2closing', b(-76, -58, 152, 116, W, 1, 2.6) + say(0, -36, 15, 'お知らせ') + L('M-62-27H62', 1.4, M) + line(-6, '遺失物係は、三月三十一日を') + line(13, 'もって、廃止いたします。') + line(40, '部長　大神', 9), [78, 60]);
