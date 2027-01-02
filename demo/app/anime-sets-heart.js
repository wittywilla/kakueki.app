// Things drawn for the stories about ordinary hard days (manga-heart.js, anime/heart-*.txt). Same form as anime-sets.js, and added to the same lists. All original.
import { K, W, M, G, DOTS, p, o, b } from './manga-props.js';
import { SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES } from './anime-sets.js';
import { backdrop } from './manga-art.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), INK = '#2A2433', BLUE = '#3F6EA8';
const say = (x, y, size, s, fill = INK) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif">${s}</text>`;
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };
// A window with one curtain drawn and the other open. It's centered.
add('h3curtain', b(-46, -50, 92, 100, W, 1, 3) + p('M4-50h42v60q-22-16-42-2z', W, 0, 'none') + o(26, -28, 8, 8, W, 1.6) + L('M0-50V50M0 0h46', 2.4, K) + p('M-52-54h54q-6 54-2 108h-52z', W, 0, 'none') + p('M-52-54h54q-6 54-2 108h-52z', DOTS, 2.4) + L('M-40-52q-3 52 0 104M-26-52q-3 52 0 104M-12-52q-4 52 0 104', 1.6, M) + p('M42-54h12v108h-10q4-54-2-108z', W, 0, 'none') + p('M42-54h12v108h-10q4-54-2-108z', DOTS, 2.2) + L('M-58-55H60', 4.4, K), [60, 58]);
// A sheet of ten tablets, as a pharmacy in Japan hands them over. Nothing is written on it.
add('h2meds', b(-17, -30, 34, 60, W, 4, 2.2) + L('M-17-20H17', 1.2, M) + [0, 1, 2, 3, 4].map(i => o(-7.5, -13 + i * 9, 4.6, 3.1, G, 1.5) + o(7.5, -13 + i * 9, 4.6, 3.1, G, 1.5)).join(''), [19, 32], [0, -18, 62, 8]);
// The front of a small house: a closed door with a doorbell beside it, a lamp, and a pot by the step. The ground is at 0.
add('h4front', b(-200, -230, 400, 222, '#F1E4CF', 0, 0) + L('M-200-200H200M-200-170H200M-200-140H200M-200-110H200M-200-80H200M-200-50H200M-200-20H200', 1.2, '#DCCBB0') + b(-200, -10, 400, 60, '#CFC9BE', 0, 2) + b(18, -142, 74, 136, '#8A6A4E', 1, 2.6) + b(25, -135, 60, 129, '#B98A5E', 1, 2.2) + b(34, -126, 42, 46, '#DCEBEF', 2, 2) + L('M55-126v46M34-103h42', 1.6, '#8A6A4E') + b(74, -66, 6, 20, '#E4D9C4', 3, 1.8) + b(102, -88, 13, 20, W, 2, 2) + o(108.500, -78, 3.2, 3.2, '#E59AA8', 1.4) + b(8, -8, 94, 8, '#B9B2A6', 1, 2.2) + p('M-6-132h14v16h-14z', '#FFE9A8', 2) + p('M126-6h26l3-22h-32z', '#C9794F', 2.2) + o(132, -38, 10, 12, '#7DB07A', 2) + o(147, -40, 11, 14, '#8FC08B', 2), [200, 230]);
// An office copier with a lid, a panel, a paper slot and two drawers. Its base is at 0.
const copier = (light, more = '') => b(-40, -66, 80, 66, '#E4E8EC', 3, 2.6) + b(-44, -82, 88, 17, '#C9D1D9', 3, 2.6) + b(-42, -90, 66, 9, '#F4F6F8', 3, 2.2) + b(26, -92, 20, 12, '#5B6B7A', 2, 2) + o(41, -86, 2.4, 2.4, light, 1) + b(-30, -61, 60, 9, '#3C4650', 1, 1.8) + b(-34, -44, 68, 17, '#D3DAE0', 1, 1.8) + b(-34, -23, 68, 17, '#D3DAE0', 1, 1.8) + L('M-9-35.500H9M-9-14.500H9', 3, '#77858F') + more;
add('h2copier', copier('#6CC48A'), [48, 94]);
add('h2copierjam', copier('#E5573F', p('M-22-57h34l6 12l-9-3l-7 5l-8-5l-7 4l-9-6z', W, 1.8)), [48, 94]);
add('h2copiernote', copier('#6CC48A', b(-20, -43, 40, 34, '#FFE88A', 0, 1.8) + L('M-15-36h30M-15-30h26M-15-24h30M-15-18h18', 1.8, '#6B6478')), [48, 94]);
// A crumpled sheet that turns out to be a list of turns: who talks to Nishimura, and when.
add('h2rota', p('M-40-54l20 3l22-4l38 3l-2 30l3 28l-3 46l-30-2l-24 3l-24-2l2-40l-3-30z', W, 2.4) + say(0, -39, 9.5, '西村さんに') + say(0, -28, 9.5, '話しかける係') + [0, 1, 2, 3, 4, 5].map(i => L(`M-32 ${-22 + i * 13.4}H32`, 1.5, '#6B6478')).join('') + L('M-10-22V45', 1.5, '#6B6478') + ['月', '火', '水', '木', '金'].map((d, i) => say(-21, -11.6 + i * 13.4, 9.5, d, BLUE)).join('') + ['相川', '田辺', '相川', '三浦', '田辺'].map((d, i) => say(12, -11.6 + i * 13.4, 9.5, d)).join('') + L('M-36-46l14 22M30-50l-8 20', 1.2, '#B8B2A6'), [42, 56], [0, 34, 62, 0]);
// The floor shown on the back wall of the elevator: the office isn't on the first.
add('h2floor', b(-25, -30, 50, 60, W, 0, 2) + `<text y="20" font-size="54" text-anchor="middle" fill="${INK}" font-family="Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif">5</text>`, [26, 31]);
// The note on the copier, close up. Every line is good advice for a copier.
add('h2note', b(-66, -52, 132, 104, '#FFE88A', 1, 2.6) + b(-22, -60, 44, 14, '#F4D9A6', 0, 1.4) + say(0, -28, 13, '紙が つまったら', INK) + say(0, -6, 13, '１ むりに 引かない') + say(0, 15, 13, '２ 少し 待つ') + say(0, 36, 13, '３ 左下を 軽く トン'), [68, 62]);
// A phone screen with one short message and nothing else to answer.
add('h4oldcup', o(0, -3, 16, 4, '#FFFFFF', 1.6) + p('M-13-22h26q2 14-4 20h-18q-6-6-4-20z', '#E59AA8', 2.2) + o(0, -22, 13, 3.6, '#F7DDB6', 1.8) + L('M-5-14q5 4 10 0', 1.8, W), [18, 26]);
// One small flower in a pot, standing up and hanging down.
const pot1 = b(-15, 2, 30, 7, W, 1, 2.4) + p('M-12 9h24l-3 18h-18z', W, 2.4), bloom = [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${o(0, -8.500, 5.6, 7.2, W, 2)}</g>`).join('') + o(0, 0, 5, 5, G, 2);
add('h1flower', L('M0 2Q-3-16 0-32', 2.6) + p('M-1-8q-16-2-20-14q16-2 20 14z', DOTS, 2) + p('M0-12q14-4 17-15q-15-1-17 15z', DOTS, 2) + `<g transform="translate(0 -38)">${bloom}</g>` + pot1, [24, 52], [0, 16, 84, 0]);
add('h1droop', L('M0 2Q-2-26 12-28Q24-28 25-14', 2.6) + p('M-1-6q-14 2-20 12q-2-16 20-12z', DOTS, 2) + `<g transform="translate(26 -5) rotate(160)">${bloom}</g>` + pot1, [36, 34], [0, 16, 84, 0]);
// Nao's phone on the table, ringing.
add('h1phonering', b(-12, -20, 24, 42, W, 4, 2.6) + b(-8.500, -15, 17, 30, G, 1, 1.4) + o(0, -3, 5, 5, W, 1.4) + L('M0-3v-3.500M0-3h2.500', 1.2) + L('M-18-12q-5 12 0 24M-25-17q-7 17 0 34M18-12q5 12 0 24M25-17q7 17 0 34', 2.2), [32, 24]);
// The same window with both curtains shut: at night, and with the day at its edges.
const folds = x => L(`M${x}-52q-3 52 0 104M${x + 13}-52q-3 52 0 104M${x + 26}-52q-4 52 0 104`, 1.6, M), cloth = d => p(d, W, 0, 'none') + p(d, DOTS, 2.4), shut = light => (light ? b(-60, -52, 120, 108, W, 0, 2) + L('M-68-30l-9-4M-69 0h-10M-68 30l-9 4M68-30l9-4M69 0h10M68 30l9 4', 2) : '') + cloth(`M-54-54H${light ? -2 : 0}q-3 54 0 108H-54z`) + cloth(`M${light ? 3 : 0}-54H54V54H${light ? 3 : 0}q-3-54 0-108z`) + folds(-42) + folds(13) + L('M-62-55H62', 4.4, K);
add('h3shut', shut(0), [64, 58]); add('h3shutday', shut(1), [80, 58]);
// A month on the wall. The days with a ring were good ones. There isn't a pattern.
add('h3calendar', b(-46, -40, 92, 84, W, 3, 3) + `<rect x="-46" y="-40" width="92" height="17" fill="${K}"/>` + L('M-36-46v10M36-46v10', 4) + [0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4, 5, 6].map(d => o(-36 + d * 12, -14 + r * 12.5, 1.1, 1.1, K, .6)).join('')).join('') + [2, 3, 6, 8, 12, 15, 16, 20, 23, 25].map(n => o(-36 + n % 7 * 12, -14 + Math.floor(n / 7) * 12.5, 5, 5, 'none', 1.8)).join(''), [48, 48]);
// Apple, peeled and sliced on a plate with little forks, as it's served to a guest. Then the last slice, and one slice to eat.
const slice = (x, y, t = 0) => `<g transform="translate(${x} ${y}) rotate(${t})">${p('M-12-3q12 14 24 0q-3-5-12-5t-12 5z', '#FFF3CF', 1.8) + L('M-6-3.500h12', 1, '#D9B36A')}</g>`, pick = (x, y) => L(`M${x} ${y}l7-15`, 2, '#8FA7B8'), dish = o(0, 6, 40, 9, '#FFFFFF', 2.2) + o(0, 5, 30, 5.5, '#EEF4F6', 1);
add('h4plate', dish + slice(-17, 0, -8) + slice(15, 0, 8) + slice(-1, -5, 0) + slice(-9, 4, 4) + slice(11, 5, -6) + pick(-16, -3) + pick(12, -3), [42, 20]);
add('h4platelast', dish + slice(6, 2, -6) + pick(7, 0), [42, 20]);
add('h4slice', slice(0, 0, 0) + L('M0 3v8', 2, '#8FA7B8'), [14, 12], [0, 8, 80, 0]);
// The park in autumn. In a manga it's the same park; an anime paints its leaves (anime-art.js).
SET_PLACES.h4autumn = wide => backdrop('park', wide);
