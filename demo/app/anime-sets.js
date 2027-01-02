// Props and places made for the anime scenes: each one shows something a story says out loud, such as a stamp book with paw prints or a train with its doors open.
// Drawn like the rest (manga-props.js), but already in colour. All original.
import { K, W, G, M, p, o, b } from './manga-props.js';
import { bent } from './art.js';
import { N2_TURNED, N2_PROPS, N2_GRIPS, N2_DIMS, N2_PLACES } from './anime-sets-new-n2.js';
import { N5C_PROPS, N5C_GRIPS, N5C_DIMS, N5C_PLACES } from './anime-sets-new-n5c.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
const INK = '#2A2433', RED = '#D2485A', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2', BLUE = '#2C4E86', PINK = '#F5A3B8';
// SET_HOLDS says how a thing is held, when its shape doesn't make that plain: 'level' has to stay upright (food, drinks), 'hang' hangs from a handle, 'flat' is like a book, 'long' is a pole, 'umbrella' is an open umbrella.
// SET_TURNED is for a flag with writing on it: the same flag flying the other way, since writing can't be mirrored.
export const SET_PROPS = {}, SET_GRIPS = {}, SET_DIMS = {}, SET_PLACES = {}, SET_HOLDS = {}, SET_TURNED = {};
// SET_SOUND gives a new place its own background noise and floor, so a script doesn't have to say them each time: SET_SOUND.mybakery = { noise: 'cafe', floor: 'wood', inside: 1 }. The noises are in story-names.js, and the floors are soft, wood, stone, grass, gravel, sand, snow, train, wet and hard. Rain and wind can't be heard `inside`.
export const SET_SOUND = {};
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };

// ---------- Paper things ----------
const paw = (x, y, k, c, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})" fill="${c}"><path d="M0-2q8 0 11 8q2 8-5 8q-3 0-6-2q-3 2-6 2q-7 0-5-8q3-8 11-8z"/><ellipse cx="-12" cy="-5" rx="3.800" ry="5.200" transform="rotate(-28 -12 -5)"/><ellipse cx="-4.800" cy="-11.500" rx="3.900" ry="5.600" transform="rotate(-8 -4.800 -11.500)"/><ellipse cx="4.800" cy="-11.500" rx="3.900" ry="5.600" transform="rotate(8 4.800 -11.500)"/><ellipse cx="12" cy="-5" rx="3.800" ry="5.200" transform="rotate(28 12 -5)"/></g>`;
const ring = (x, y, r, c, inside) => `<g transform="rotate(-8 ${x} ${y})" stroke="${c}" fill="none"><circle cx="${x}" cy="${y}" r="${r}" stroke-width="2.200"/><circle cx="${x}" cy="${y}" r="${r - 4}" stroke-width="1"/>${inside}</g>`;
// The old stamp book, open. Each half is 80 across, and the spine is in the middle. Its pages bow, so what's printed on them bows too.
export const onPage = (x, y, size, s, fill = K, more = '') => bent(x, y, size, s, { drop: 3.5, half: 38, gap: 1.02, fill, more });
const spread = (left, right) => p('M0 50q-32-10-88-3v6q56-7 88 4q32-11 88-4v-6q-56-7-88 3z', '#8C4A3A', 2.4) + p('M0-48q-30-11-82-4v98q52-7 82 4q30-11 82-4v-98q-52-7-82 4z', '#F6E7C8', 2.8) + L('M0-48v98', 2) + L('M-5-46v92M5-46v92', .8, '#C9AE82') + L('M-76 41q46-6 70 3M76 41q-46-6-70 3', 1, '#C9AE82') + left + right;
const label = (x, s) => onPage(x, -37, 8.5, s, '#7A5A3C');
add('pawold', spread(onPage(-43, -6, 11, 'えきの', '#7A5A3C') + onPage(-43, 10, 11, 'スタンプ', '#7A5A3C') + L('M-66 18.500q23-5 46 0', 1.2, '#7A5A3C'), label(42, '公園前') + paw(42, 6, 1.25, '#A58A70')), [90, 60]);
add('pawpage', spread(onPage(-43, -6, 11, 'えきの', '#7A5A3C') + onPage(-43, 10, 11, 'スタンプ', '#7A5A3C') + L('M-66 18.500q23-5 46 0', 1.2, '#7A5A3C'), label(42, '公園前') + paw(25, 8, 1, '#A58A70', -6) + paw(59, 8, 1, INK, 5)), [90, 60]);
add('lastpage', spread('', label(42, '終点') + `<circle cx="42" cy="2" r="27" fill="none" stroke="#C9AE82" stroke-width="1.600" stroke-dasharray="4 4"/>` + onPage(42, -5, 7.6, '待っています', '#101014')), [90, 60]);
// Open, in both hands: we see the covers, and the tops of the pages.
add('openbook', p('M-34-24q18-5 34 1q16-6 34-1l-2 8h-64z', '#F6E7C8', 1.8) + p('M0-18q-18-6-37-2v40q19-4 37 2q18-6 37-2v-40q-19-4-37 2z', '#A4473F', 2.6) + L('M0-18v40', 2, '#7E332F') + o(18, 1, 9, 9, '#F6E7C8', 1.4) + paw(18, 1, .48, '#A4473F') + b(-28, -9, 18, 9, '#F6E7C8', 1, 1), [38, 27], [0, 20, 78, 0]);
// Closed, in the hand: a worn red cover with a stamp on it.
add('stampbook', b(-16, -22, 32, 44, '#A4473F', 2, 2.6) + flat(-16, -21, 6, 42, '#7E332F') + L('M-10-22v44', 1.2) + o(3, 3, 8, 8, '#F6E7C8', 1.4) + paw(3, 3, .42, '#A4473F') + b(-5, -17, 17, 7, '#F6E7C8', 1, 1) + p('M16-18l-4 3l4 4l-4 4l4 4', 'none', 0), [18, 25], [0, 20, 100, 0]);
add('sketchbook', b(-30, -22, 60, 44, W, 2, 2.4) + many(8, i => L(`M${-26 + i * 7.4}-25v6`, 2)) + L('M-20-8h40M-20 2h34M-20 12h24', 3.4, '#4A5A9A'), [32, 26], [0, 20, 78, 0]);
add('memo', b(-26, -19, 52, 38, '#FFFDF2', 2, 2.4) + L('M-17-7h34M-17 3h28M-17 12h18', 3, '#C4506A'), [28, 21], [0, 18, 82, 0]);
// A letter that somebody has written across in thick red pen.
add('rejected', b(-52, -44, 104, 90, '#FBF3DF', 1, 2.6) + L('M0-44v90', 1, '#CDBB95') + many(6, i => L(`M${40 - i * 14}-34v${[62, 70, 54, 66, 40, 24][i]}`, 1.8, '#6B6478')) + `<g transform="rotate(-9)">${say(0, 17, 44, '却下', '#D8323C')}</g>` + `<path d="M-46-20q46-16 92-6" fill="none" stroke="#D8323C" stroke-width="3.400" stroke-linecap="round"/>`, [54, 47]);
// A modern map: a blue lake in the hills, and a dotted line for a railway that runs straight into it.
add('lakemap', b(-88, -54, 176, 108, '#F4EFD9', 2, 2.6) + p('M-87-53h90q-20 30-50 34t-40 22z', '#CFE3B4', 0, 'none') + p('M87 53h-96q20-26 50-28t46-26z', '#CFE3B4', 0, 'none') + p('M-26-18q18-20 44-12t30 24t-12 28t-44 6t-32-20t14-26z', '#8FC4E4', 1.8, '#5B93BC') + L('M-88 30q30-6 40-30t10-52M88-34q-30 10-34 34t10 54', 3, '#F2C25C') + `<path d="M-88 12q36-10 58-6t36 2" fill="none" stroke="${INK}" stroke-width="3.400"/><path d="M-88 12q36-10 58-6t36 2" fill="none" stroke="#FFF" stroke-width="1.600" stroke-dasharray="6 6"/>` + o(7, 8, 3.4, 3.4, '#D8323C', 0) + say(22, -12, 8, '湖', '#3D6F94'), [90, 56]);
add('finger', `<g stroke-linejoin="round">` + p('M0 0q-3-5 2-7l24 1q10-10 24-8l60 20v44l-58-16q-16-2-22-12q-8-2-8-10q-6-2-4-8z', '#FFDDC6', 2.6) + L('M28 2q10 0 16 4M30 12q8 0 12 4', 1.6) + '</g>', [60, 30]);
add('finger2', p('M0 0q-3-5 2-7l24 1q10-10 24-8l60 20v44l-58-16q-16-2-22-12q-8-2-8-10q-6-2-4-8z', W, 2.6) + L('M28 2q10 0 16 4M30 12q8 0 12 4', 1.6), [60, 30]);
add('form', b(-30, -40, 60, 80, W, 1, 2.2) + say(0, -28, 8, '廃棄同意書') + many(5, i => b(-24, -22 + i * 9, 48, 9, 'none', 0, 1) + (i < 4 ? L(`M-20 ${-17.5 + i * 9}h${[28, 22, 32, 18][i]}`, 1.4, M) : '')) + say(-12, 21, 7, '一点') + say(10, 21, 7, '未確認') + b(12, 26, 12, 11, 'none', 0, 1) + say(18, 34, 5, '印', M), [32, 42], [0, 34, 62, 0]);
add('formsealed', SET_PROPS.form.replace(/<text x="-12" y="21".*?<\/text><text x="10" y="21".*?<\/text>/, say(0, 21, 7, '漏れなし')) + `<circle cx="18" cy="31" r="6.500" fill="none" stroke="#D8323C" stroke-width="1.800"/>` + say(18, 34, 6.5, '月', '#D8323C'), [32, 42], [0, 34, 62, 0]);

add('formblank', SET_PROPS.form.replace(/<text x="-12" y="21".*?<\/text><text x="10" y="21".*?<\/text>/, ''), [32, 42], [0, 34, 62, 0]);
// The same sheets lying on a desk, so they're seen at a slant.
const lie = s => `<g transform="matrix(1 0 -.6 .36 0 0)">${s}</g>`;
for (const n of ['form', 'formblank', 'formsealed']) add(n + 'flat', lie(SET_PROPS[n]), [54, 15]);
add('namelist', b(-26, -36, 52, 72, W, 1, 2.2) + say(0, -25, 8, '届出一覧') + many(7, i => L(`M-18 ${-16 + i * 7.5}h${[30, 34, 26, 32, 28, 34, 30][i]}`, 2.2, '#6B6478') + (i < 6 ? L(`M-21 ${-15 + i * 7.5}h40`, 1.6, '#D8323C') : '')), [28, 38], [0, 32, 70, 0]);
add('trainplan', b(-58, -26, 116, 52, '#E4F0F8', 1, 2.2) + say(0, -15, 8, '車内図', BLUE) + b(-48, -9, 96, 27, W, 3, 1.8) + many(6, i => b(-44 + i * 15.5, -6, 10, 7, '#9CC9E8', 1, 1) + b(-44 + i * 15.5, 8, 10, 7, '#9CC9E8', 1, 1)) + L('M-48 4h96', 1, M) + o(25, -2.5, 6, 5, 'none', 1.8), [60, 28], [0, 20, 60, 0]);
add('resignback', b(-26, -46, 52, 92, W, 2, 2.4) + L('M-26-36L0-20L26-36', 1.6, M) + [...'ペン田'].map((c, i) => say(-10, 6 + i * 13, 11, c)).join(''), [28, 48], [0, 40, 44, 0]);

// ---------- Small things ----------
add('papercup', p('M-11-15h22l-3.500 31h-15z', W, 2.4) + p('M-9.800-5h19.600l-1.600 13h-16.400z', '#D9A06B', 1.4) + o(0, -15, 11, 3.4, '#6B4028', 2), [13, 18], [0, 4, 74, 0]);
add('papercuphot', SET_PROPS.papercup + `<g class="f-steam">${L('M-5-24q-4-5 0-9t0-9M4-24q4-5 0-9t0-9', 1.8, '#FFFFFF')}</g>`, [13, 44], [0, 4, 74, 0]);
add('inkpad', p('M-31-3l6-9h28l5 9z', '#3F8FC4', 2.2) + p('M-25-5l4-5h21l3 5z', INK, 1.2) + b(-31, -3, 39, 4, '#3F8FC4', 1, 2.2) + p('M11 1l5-8h17l4 8z', '#6FB2DC', 2.2) + L('M18-4h13', 1.2, W), [38, 13]);
add('hanko', b(-5, -17, 10, 28, '#8C5C3A', 4, 2) + b(-5, 8, 10, 5, RED, 1, 1.6), [6, 16], [0, -6, 90, 0]);
add('taiyaki', p('M-22 1q3-13 20-14q12 0 20 8l13-9q-4 11 0 23l-13-8q-8 9-20 9q-17-1-20-9z', '#DD9A4E', 2.4) + o(-13, -3, 2, 2, INK, 0) + L('M-5-10q6 8 0 18M3-6q4 2 0 5M9-5q4 2 0 5M4 2q4 2 0 5M-20 4q3 2 6 0M20-6l8-4M20 5l8 4', 1.5, '#8A5426'), [33, 15], [8, 2, 78, 0]);
add('taiyakibag', many(3, i => `<g transform="translate(${-13 + i * 13} -24) rotate(${-84 + i * 8}) scale(.8)">${SET_PROPS.taiyaki}</g>`) + p('M-25-18l5-4l5 4l5-4l5 4l5-4l5 4l5-4l5 4l5-4l5 4v44h-50z', '#E9CFA4', 2.4) + L('M-25 6h50', 1, '#B99A6A') + say(0, 20, 9, 'たい焼き', '#A4473F'), [27, 46]);
add('mailbag', L('M-20-16Q0-38 20-16', 4, '#7A4A2C') + p('M-24-16h48l3 32q-27 8-54 0z', '#B98050', 2.4) + p('M-24-16h48l-4 14q-20 7-40 0z', '#CF9A66', 2) + b(-5, -6, 10, 8, '#F4C24D', 1, 1.6) + bent(0, 15.500, 9, '社内便', { drop: -3, half: 24, fill: CREAM }), [28, 30]);
add('envelopebag', p('M-10-40h22v30h-22z', W, 2, K) + say(0, -30.500, 7, '退', INK) + SET_PROPS.mailbag, [28, 40]);
add('tray', b(-40, -4, 80, 16, '#8FA7B5', 2, 2.4) + b(-44, -8, 88, 6, '#A9BFCC', 2, 2) + b(-20, 0, 40, 10, W, 1, 1.4) + say(0, 8, 7.5, '発送'), [46, 12]);
add('ruler', b(-44, -5, 88, 10, '#F2D27A', 1, 1.8) + many(11, i => L(`M${-40 + i * 8}-5v${i % 5 ? 3.5 : 6}`, 1.1)), [46, 7], [-36, 0, 90, 0]);
add('redpencil', `<g transform="rotate(-18)">${p('M-26-4h40l11 4l-11 4h-40z', '#D8323C', 2) + p('M14-4l11 4l-11 4z', '#F3D9B0', 1.6) + p('M21-1.500l4 1.500l-4 1.500z', '#D8323C', 1) + b(-30, -4, 5, 8, '#F3D9B0', 0, 1.6)}</g>`, [30, 13], [-10, 0, 64, 0]);
add('lamp', `<path d="M-2-44l-44 52h92z" fill="#FFF0A8" opacity=".5"/>` + L('M30 10V-46q0-10-10-10H6', 4, '#3B6D62') + o(30, 10, 13, 4, '#3B6D62', 2) + p('M-20-38q2-22 20-22t20 22z', '#4FA59C', 2.4) + o(0, -38, 8, 3, '#FFF0A8', 1.2), [48, 62]);
add('ledgers', [0, 1, 2, 3, 4, 5].map(i => b(-34 + (i % 3) * 3, 32 - i * 13, 62 - (i % 2) * 5, 13, ['#7E332F', '#3B5D6D', '#5B6B3A', '#7E332F', '#4A4A78', '#3B5D6D'][i], 2, 2) + b(-22 + (i % 3) * 3, 35.5 - i * 13, 18, 6, '#F6E7C8', 0, 1)).join(''), [38, 48]);
add('slippers', [[-26, 1], [26, -1]].map(([x, s]) => p(`M${x - 11}-60h22v44h-22z`, '#6E93C4', 2.4) + p(`M${x - 20} 10q-3-27 20-28t20 28q-20 7-40 0z`, PINK, 2.6) + o(x, -3, 6, 5, '#FFF1F4', 1.4) + o(x - 3, -10, 3, 5, '#FFF1F4', 1.2) + o(x + 3, -10, 3, 5, '#FFF1F4', 1.2)).join(''), [50, 60]);
add('mailslot', b(-34, -12, 68, 26, '#8FA7B5', 2, 2.4) + b(-24, 2, 48, 6, INK, 2, 0) + say(0, -2, 8, 'お預かり口', INK), [36, 14]);
add('envelope', b(-22, -13, 44, 26, W, 1, 2) + L('M-22-13L0 4L22-13', 1.6), [24, 15], [0, 10, 76, 0]);

// ---------- Furniture and doors. Everything that stands on the floor has the floor at y = 0. ----------
add('lowtable', L('M-52-22V0M52-22V0', 8) + L('M-52-22V-2M52-22V-2', 3.6, DARKWOOD) + p('M-68-26v6q0 9 68 9t68-9v-6z', DARKWOOD, 2.4) + o(0, -26, 68, 9, '#E2B07A', 2.4), [70, 36]);
add('stampdesk', L('M-40-44V0M40-44V0', 7) + L('M-40-44V-2M40-44V-2', 3, DARKWOOD) + b(-44, -46, 88, 14, WOOD, 1, 2.4) + b(-48, -52, 96, 8, '#E9BE86', 2, 2.4) + `<g transform="translate(0 -52)">${SET_PROPS.inkpad}</g>` + b(-22, -43, 44, 9, CREAM, 1, 1.2) + say(0, -36, 7, 'スタンプ', INK), [50, 82]);
add('armchair', p('M-38-8v-66q0-20 20-20h36q20 0 20 20v66z', '#C4705A', 2.6) + L('M-20-84q20 6 40 0', 1.4, '#8C4A3A') + b(-32, -34, 64, 24, '#D98A70', 7, 2.4) + b(-48, -52, 17, 48, '#C4705A', 8, 2.6) + b(31, -52, 17, 48, '#C4705A', 8, 2.6) + L('M-38-4V0M38-4V0', 6), [50, 94]);
add('doorway', b(-44, -152, 88, 152, '#C9955F', 0, 2.8) + b(-36, -144, 72, 144, '#FFF3C9', 0, 2.2) + p('M-36-46h72V0h-72z', '#E6D3A4', 1.4) + L('M-36-46h72', 1.4) + p('M36-144l26-8V6l-26-6z', WOOD, 2.6) + o(55, -66, 2.6, 3.4, '#F4C24D', 1.6), [66, 152]);
add('shutdoor', b(-44, -152, 88, 152, '#C9955F', 0, 2.8) + b(-36, -144, 72, 144, WOOD, 0, 2.2) + b(-22, -130, 44, 44, '#CDE3EA', 1, 2) + b(-24, -70, 48, 54, 'none', 1, 1.6) + o(28, -66, 3, 3.6, '#F4C24D', 1.6), [46, 152]);
add('stand', p('M-92-54h184l9 9h-202z', '#F3D6A6', 2.6) + b(-94, -45, 188, 45, '#E39A63', 0, 2.6) + many(8, i => flat(-92 + i * 24, -43, 12, 42, '#F6F1E4', 'opacity=".7"')) + b(-38, -34, 76, 20, CREAM, 3, 1.8) + say(0, -20, 12, 'おのみもの', INK), [102, 56]);
add('stall', SET_PROPS.stand + L('M-90-54V-194M90-54V-194', 5) + L('M-90-54V-194M90-54V-194', 1.8, '#D9BE8C') + `<g stroke="${K}" stroke-width="2.400" stroke-linejoin="round">${many(8, i => `<path d="M${-104 + i * 26}-200h26v20q-13 12-26 0z" fill="${i % 2 ? W : '#E8604C'}"/>`)}</g>`, [106, 202]);

// ---------- Trains, seen from the platform. The sill is at y = 0, and there's enough of each to fill the picture. ----------
const side = (doors, glass, lit) => { const pane = x => b(x, -120, 84, 54, glass, 7, 3) + `<path d="M${x + 12}-72l30-42h16l-30 42z" fill="#FFF" opacity="${lit ? .25 : .45}"/>`;
  return p('M-260-172H-46V0H-260zM46-172H260V0H46z', '#F4F6F8', 2.6) + flat(-46, -171, 92, 19, '#F4F6F8') + L('M-46-172h92', 2.6) + L('M-46-152h92', 2.6) + L('M-260-156H-46M46-156H260', 1.4, M) + flat(-260, -46, 214, 11, '#E8604C') + flat(46, -46, 214, 11, '#E8604C') + L('M-260-46H-46M-260-35H-46M46-46H260M46-35H260', 1.6) + pane(-148) + pane(64) + pane(-250) + pane(166) + b(-34, -168, 68, 11, INK, 2, 0) + say(0, -159.500, 8, '各駅停車', '#FFC95C') + flat(-260, 0, 520, 9, INK) + doors; };
const leaf = (x, glass, see) => `<path d="M${x}-150h44V0h-44zM${x + 8}-136v78h28v-78z" fill="#E6EBEF" fill-rule="evenodd" stroke="${K}" stroke-width="2.400"/>` + b(x + 8, -136, 28, 78, 'none', 4, 2) + `<rect x="${x + 8}" y="-136" width="28" height="78" rx="4" fill="${glass}" opacity="${see ? .38 : 1}"/>` + flat(x + 1, -46, 42, 11, '#E8604C');
const cabin = b(-45, -150, 90, 150, '#F7F0DC', 0, 2.4) + b(-32, -122, 64, 44, '#BFE3F2', 4, 2) + b(-45, -52, 90, 26, '#4FA596', 0, 2) + b(-45, -26, 90, 10, '#3C847D', 0, 1.8) + flat(-44, -15, 88, 15, '#D9C7A6') + L('M-20-150v14M20-150v14', 1.6) + o(-20, -131, 5, 5, 'none', 1.8) + o(20, -131, 5, 5, 'none', 1.8);
add('trainopen', side(cabin + b(-50, -150, 9, 150, '#E6EBEF', 0, 2.2) + b(41, -150, 9, 150, '#E6EBEF', 0, 2.2), '#9ED3E6'), [260, 172]);
add('trainshut', side(flat(-44, -150, 88, 150, '#DCEFF5') + leaf(-44, '#9ED3E6') + leaf(0, '#9ED3E6'), '#9ED3E6'), [260, 172]);
add('lasttrain', side(flat(-44, -150, 88, 150, '#FFE9A0') + leaf(-44, '#FFE08A') + leaf(0, '#FFE08A'), '#FFE08A', 1), [260, 172]);
add('lasttrainopen', side(cabin.replace('#F7F0DC', '#FFF0BE').replace('#BFE3F2', '#2E3468') + b(-50, -150, 9, 150, '#E6EBEF', 0, 2.2) + b(41, -150, 9, 150, '#E6EBEF', 0, 2.2), '#FFE08A', 1), [260, 172]);
// The lit train with one clear window (106 to the right of the doors), for somebody to look out of. Put "traininside" behind them.
add('lasttrainwindow', SET_PROPS.lasttrain.replace('M46-172H260V0H46z"', 'M46-172H260V0H46zM64-120V-66H148V-120z" fill-rule="evenodd"').replace(/<rect x="64" y="-120" width="84" height="54" rx="7" fill="[^"]*"/, '<rect x="64" y="-120" width="84" height="54" rx="7" fill="#FFF3C4" fill-opacity=".18"'), [260, 172]);
add('traininside', flat(56, -128, 100, 70, '#FFF0BE') + L('M76-128v20M136-128v20', 1.8), [160, 130]);
// The same doors, drawn over somebody standing inside: the glass can be seen through.
add('traindoors', leaf(-44, '#FFE08A', 1) + leaf(0, '#FFE08A', 1), [46, 152]);
// The driver's desk, in front of the driver.
add('console', p('M-190 0v-30l26-16h328l26 16V0z', '#55607C', 2.6) + L('M-164-46l-12 16h352l-12-16', 1.4) + [[-110, '#F4F8FA'], [-60, '#F4F8FA']].map(([x, f]) => o(x, -22, 17, 15, f, 2.2) + L(`M${x}-22l8-8`, 2, RED)).join('') + b(-22, -34, 50, 22, '#1D3A2A', 3, 2) + say(3, -19, 12, '0:00', '#8FF0A0') + L('M84-22v-26', 6) + o(84, -52, 9, 7, RED, 2.2) + [122, 142].map((x, i) => o(x, -22, 6, 6, ['#F4C24D', '#3FA37A'][i], 1.8)).join(''), [192, 60]);

// ---------- Places. `wide` shows the floor, which meets the wall at 152. ----------
const all = f => `<rect x="-60" y="-260" width="460" height="520" fill="${f}"/>`, near = f => `<g transform="translate(-59.500 -6) scale(1.350)">${f}</g>`, floor = (f, line = 152) => flat(-60, line, 460, 110, f) + L(`M-60 ${line}H400`, 2.4);
// A table top, for looking closely at something lying on it.
SET_PLACES.tabletop = () => all('#E9C492') + many(9, i => L(`M-60 ${-4 + i * 27}q90 ${i % 2 ? 7 : -6} 190 0t270 0`, 1.4, '#CFA26C')) + L('M-60 86H400', 2, '#B98050') + o(286, 40, 9, 5, '#DDB07A', 0) + o(286, 40, 4, 2.2, '#C9955F', 0);
// The other platform: outdoors, with tracks on both sides, so there's a yellow line at the back and one along the front edge, and people stand between them. It has a hedge and a fence behind, so nobody mixes up the two sides.
const across = () => all('#DDF0F7') + o(40, 128, 74, 44, '#9CCB8B', 2) + o(150, 136, 70, 36, '#8CBF7C', 2) + o(268, 126, 84, 46, '#9CCB8B', 2) + many(14, i => b(-20 + i * 28, 96, 6, 58, W, 1, 1.6)) + b(-60, 106, 460, 6, W, 0, 1.6) + b(-60, 132, 460, 6, W, 0, 1.6) + flat(-60, -60, 460, 74, '#4F7FA0') + L('M-60 14H400', 2.6) + L('M-60 20H400', 1.2) + b(20, 14, 13, 140, '#3F6EA8', 0, 2.2) + b(300, 14, 13, 140, '#3F6EA8', 0, 2.2) + L('M76 20v14M136 20v14', 2) + b(56, 34, 100, 26, W, 2, 2.2) + flat(57.200, 51, 97.600, 7.500, '#3FA37A') + say(106, 48, 12, '２番線', INK);
SET_PLACES.platform = wide => wide ? across() + floor('#E3DCCF') + flat(-60, 158, 460, 9, '#FFD15C') + L('M-60 158H400M-60 167H400', 1.2) + flat(-60, 192, 460, 6, '#FFD15C') + L('M-60 192H400M-60 198H400', 1.2) : near(across());
// The lost property office: shelves up to the ceiling, and a label on everything.
const tag = (x, y) => L(`M${x} ${y - 7}v5`, 1) + b(x - 5, y - 2, 10, 7, CREAM, 1, 1);
const thing = [
  (x, y) => b(x - 14, y - 16, 28, 16, WOOD, 1, 1.8) + flat(x - 3, y - 16, 6, 8, CREAM), (x, y) => o(x, y - 4, 17, 4, '#F6E0B0', 1.8) + p(`M${x - 9} ${y - 5}q0-13 9-13t9 13z`, '#F6E0B0', 1.8) + flat(x - 9, y - 9, 18, 3.500, '#E8604C'), (x, y) => p(`M${x - 8} ${y - 15}q8-10 16 0`, 'none', 2) + b(x - 13, y - 15, 26, 15, '#E8604C', 3, 1.8), (x, y) => o(x, y - 9, 9, 9, '#F7B6C4', 1.8) + o(x - 7, y - 17, 4, 4, '#F7B6C4', 1.6) + o(x + 7, y - 17, 4, 4, '#F7B6C4', 1.6) + o(x - 3, y - 10, 1, 1.3, INK, 0) + o(x + 3, y - 10, 1, 1.3, INK, 0), (x, y) => p(`M${x - 9} ${y}v-20h10v11l10 4v5z`, '#4FA59C', 1.8),
];
const brolly = (x, c, t) => `<g transform="rotate(${t} ${x} 150)">` + p(`M${x - 5} 148l1-46l4-8l4 8l1 46z`, c, 1.8) + L(`M${x} 94v-7`, 2) + L(`M${x} 148v4`, 2) + '</g>';
const lost = () => all('#F3EEDF') + b(-60, -60, 196, 214, '#C98F5A', 0, 2.4) + many(4, r => flat(-58, -50 + r * 47, 192, 41, '#E3B98A')) + many(4, r => L(`M-60 ${-7 + r * 47}H136`, 3) + many(5, i => { const x = -34 + i * 38, y = -8 + r * 47; return thing[(i * 2 + r * 3) % 5](x, y) + tag(x + 8, y - 3); })) + L('M40-60V136', 3)
  + b(-60, 132, 196, 22, '#B98050', 0, 2.4) + b(146, 104, 46, 48, '#8FA7B5', 3, 2.2) + ['#E8604C', '#3F6EA8', '#F4C24D', '#3FA37A', '#8C7BB8'].map((c, i) => brolly(152 + i * 8, c, -8 + i * 4)).join('') + b(144, 122, 50, 31, '#A9BFCC', 3, 2.2) + say(169, 141, 9, '忘れ物', INK);
SET_PLACES.lostoffice = wide => wide ? lost() + floor('#D9C7A6') : near(lost());
// The corridor outside: doors with name plates, and a long way to go.
const hall = () => all('#EEF1EA') + flat(-60, 108, 460, 46, '#CFDDD6') + L('M-60 108H400', 1.8) + [-30, 126, 282].map(x => b(x, 2, 90, 9, '#FFFBE0', 3, 1.8)).join('') + [[30, '遺失物係'], [256, '人事部']].map(([x, s], i) => b(x - 30, 36, 60, 117, i ? '#7FA9C4' : '#C98F5A', 0, 2.4) + b(x - 15, 48, 30, 34, '#DDF0F2', 1, 1.8) + o(x + 21, 100, 2.800, 2.800, '#F4C24D', 1.4) + b(x - 24, 20, 48, 13, W, 1, 1.6) + say(x, 30, 9, s, INK)).join('') + b(112, 44, 80, 46, '#DDB07A', 1, 2.2) + [[120, 50, 20, 26], [146, 52, 18, 18], [168, 50, 18, 30]].map(v => b(...v, W, 0, 1.2)).join('') + b(212, 118, 9, 24, '#E8604C', 3, 1.8) + L('M216 118v-5h6', 1.8);
SET_PLACES.corridor = wide => wide ? hall() + floor('#C9C2B4') + L('M40 166H300M20 184H320', 1, '#AFA796') : near(hall());
// A window at night over an old railway line, with weeds between the rails.
const line = bright => flat(52, -60, 236, 212, '#26305C') + o(238, 2, 13, 13, '#FFF3C4', 0) + [[80, 8], [128, -8], [176, 22], [262, 44], [98, 40]].map(([x, y]) => o(x, y, 1.500, 1.500, '#FFF', 0)).join('') + p('M52 92q40-34 84-14t74-16t78 20v72H52z', '#1B2547', 0) + flat(52, 104, 236, 48, '#3A4630') + p('M60 152L150 104h16L146 152zM196 152L176 104h16L280 152z', 'none', 0) + many(8, i => { const y = 107 + i * i * .7, k = (y - 96) / 56; return p(`M${170 - 62 * k} ${y}h${124 * k}v${2.5 + 3 * k}h${-124 * k}z`, '#5B4636', .8); }) + L('M158 104L122 152M182 104L218 152', bright ? 5 : 4, bright ? '#F4FAFF' : '#8A5A3C') + [[86, 150], [112, 146], [170, 150], [232, 150], [262, 144], [140, 126]].map(([x, y]) => L(`M${x} ${y}q-3-10-8-14M${x} ${y}q0-12 2-18M${x} ${y}q3-8 9-11`, 1.800, '#7FA06A')).join('');
const sash = bright => all('#D9B98A') + line(bright) + b(52, -60, 236, 212, 'none', 0, 3.4) + b(36, 150, 268, 13, '#B98050', 2, 3) + p('M52-60q-22 90-4 210H-60V-60z', '#8C4A4A', 2.4) + p('M288-60q22 90 4 210H400V-60z', '#8C4A4A', 2.4) + L('M10-60q-6 100 4 210M-20-60v210M330-60q6 100-4 210M360-60v210', 1.4, '#6B3438');
SET_PLACES.oldline = () => sash(0) + b(168, -60, 4, 210, '#F4EEE0', 0, 1.6) + b(52, 50, 236, 4, '#F4EEE0', 0, 1.6); SET_PLACES.oldlineopen = () => sash(1);
// A carriage of fifty years ago: wooden walls and benches, round lamps, and night outside.
const old = () => all('#B97F4E') + many(20, i => L(`M${-50 + i * 24}-60V152`, .9, '#9A6438')) + flat(-60, -60, 460, 72, '#E9D3A4') + L('M-60 12H400', 2.4) + [40, 170, 300].map(x => L(`M${x}-60V6`, 2.4) + o(x, 14, 12, 11, '#FFF3C4', 2) + L(`M${x - 8} 4h16`, 3)).join('') + [-24, 92, 208, 324].map(x => b(x, 34, 84, 50, '#26305C', 4, 3.4) + L(`M${x + 42} 34v50`, 2.4) + o(x + 20, 50, 1.400, 1.400, '#FFF', 0) + o(x + 64, 60, 1.400, 1.400, '#FFF', 0)).join('') + b(-60, 98, 460, 28, '#8C5C3A', 0, 2.4) + L('M-60 107H400M-60 116H400', 1.4, '#6B4028') + b(-60, 126, 460, 10, '#A9703F', 0, 2.4) + many(8, i => L(`M${-20 + i * 56} 136v16`, 4));
SET_PLACES.oldcarriage = wide => wide ? old() + floor('#8A6A4C') + L('M-60 168H400M-60 186H400', 1.2, '#6B4F38') : near(old());
// Looking down at the platform: paving, and the yellow line.
SET_PLACES.paving = () => all('#D5CFC4') + L('M-60 40H400M-60 112H400M-60 184H400M30-60V112M150-60V112M270-60V112M90 112V260M210 112V260M330 112V260', 1.4, '#B5AEA1') + flat(-60, -40, 460, 34, '#FFD15C') + L('M-60-40H400M-60-6H400', 2);
// A hillside at night, with weeds up to the knees.
const night = () => all('#26305C') + o(286, 30, 15, 15, '#FFF3C4', 0) + [[30, 24], [84, 52], [132, 16], [186, 44], [232, 20], [320, 70], [56, 84]].map(([x, y]) => o(x, y, 1.500, 1.500, '#FFF', 0)).join('') + p('M-60 112q70-54 140-22t110-24t100 20t110-10v90H-60z', '#1B2547', 2) + p('M-60 132q110-16 230-4t230-6v140H-60z', '#3A4630', 2.2) + many(18, i => { const x = -30 + i * 23, y = 146 + (i * 37) % 16; return L(`M${x} ${y}q-3-9-8-13M${x} ${y}q0-12 2-17M${x} ${y}q3-8 9-10`, 1.800, '#7FA06A'); });
SET_PLACES.nightfield = wide => wide ? night() : near(night());
// The driver's cab, looking back: a dark window, and the platform lights getting smaller.
SET_PLACES.cab = () => all('#AEB9C4') + b(46, -20, 248, 124, '#1B2547', 8, 3.4) + many(7, i => { const k = Math.pow(.74, i), x = 74 + (1 - k) * 210, y = 22 + (1 - k) * 34; return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(30 * k).toFixed(1)}" height="${(6 * k).toFixed(1)}" rx="2" fill="#FFE9A0"/>`; }) + p('M47 103V96L252 64L293 78V103z', '#55527A', 0) + L('M47 96L252 64', 2, '#FFD15C') + b(6, -60, 26, 260, '#8FA0AE', 0, 2.4) + b(308, -60, 26, 260, '#8FA0AE', 0, 2.4) + L('M46 122H294M46 134H294', 1.4, '#8793A0');
// A tall window for the library is part of manga-props.js. This is a wide lake behind a dam, in the evening.
SET_PLACES.lake = wide => all('#F9D5B4') + o(250, 52, 15, 15, '#FFF3C4', 0) + p('M-60 96q50-60 100-26t84-34t90 30t86-20t100 34v60H-60z', '#8A94B8', 2) + p('M-60 110q70-34 130-14t120-10t210 10v40H-60z', '#6E8A86', 2) + flat(-60, 116, 460, 150, '#7FA9C4') + L('M-60 116H400', 2.2) + many(16, i => L(`M${(i * 83) % 340} ${124 + (i * 17) % (wide ? 32 : 70)}h${14 + i % 3 * 8}`, 1.600, '#CDE3EA')) + (wide ? p('M-60 168q60-10 120-4t130-3t210 6v100H-60z', '#C9B48E', 2.4) : '');
Object.assign(SET_PROPS, N2_PROPS); Object.assign(SET_GRIPS, N2_GRIPS); Object.assign(SET_DIMS, N2_DIMS); Object.assign(SET_PLACES, N2_PLACES);
Object.assign(SET_PROPS, N5C_PROPS); Object.assign(SET_GRIPS, N5C_GRIPS); Object.assign(SET_DIMS, N5C_DIMS); Object.assign(SET_PLACES, N5C_PLACES);
// How the new N2 things are held: the flag and the broom like a pole, and the bag by its handle.
Object.assign(SET_HOLDS, { xn2flag: 'long', xn2broom: 'long', xn2bignet: 'long', xn2bagenv: 'hang', mn1jacket: 'hang' });
Object.assign(SET_TURNED, N2_TURNED);
Object.assign(SET_HOLDS, { n2newopen: 'umbrella', n2oldopen: 'umbrella', xn5cyellowup: 'umbrella', xn5cnavyup: 'umbrella', xn5cblackup: 'umbrella', xn5cfishbox: 'level', xn5cfishboxshut: 'level', xn5ctin: 'level', xn5ctinopen: 'level', xn5ctinempty: 'level', xn5cteacup: 'level' });
