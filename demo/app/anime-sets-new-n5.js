// Props and places for the new N5 anime series. They join the ones in anime-sets.js, in the same form and already in color. All original.
import { SET_HOLDS, SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES } from './anime-sets.js';
import { K, W, M, p, o, b } from './manga-props.js';
const L = (d, w = 2, s = K) => p(d, 'none', w, s), many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const say = (x, y, size, s, fill = K, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,Yu Gothic,sans-serif" ${more}>${s}</text>`;
const flat = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`, at = (x, y, k, s, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${s}</g>`;
const INK = '#2A2433', WOOD = '#DDAA70', DARKWOOD = '#B98050', CREAM = '#FFF6E2';
const add = (name, art, [w, h], grip) => { SET_PROPS[name] = art; SET_DIMS[name] = [w, h]; if (grip) SET_GRIPS[name] = grip; };
const all = f => flat(-60, -260, 460, 520, f), near = f => `<g transform="translate(-59.500 -6) scale(1.350)">${f}</g>`, floor = (f, line = 152) => flat(-60, line, 460, 110, f) + L(`M-60 ${line}H400`, 2.4);

// ---------- Half Past Three ----------
// A round bun, as wide as 26. Plates of them, and what's left of one.
const bun = (x, y, k = 1) => at(x, y, k, p('M-13 5q-2-16 13-16t13 16q-13 5-26 0z', '#E9A552', 2) + L('M-7-4q3-4 8-4', 1.6, '#FFDCA0') + o(1, -7, 1, .8, '#FFF3D0', 0) + o(5, -5, 1, .8, '#FFF3D0', 0) + o(-3, -8, 1, .8, '#FFF3D0', 0));
const dish = p('M-40 6q40 12 80 0l-9 9q-31 6-62 0z', '#F4F8FA', 2.2) + o(0, 6, 40, 6, '#FFFFFF', 2.2) + o(0, 6, 28, 3.6, '#E6EEF2', 0);
const crumbs = [[-16, 5], [-6, 8], [4, 5], [13, 8], [20, 5], [-22, 7]].map(([x, y], i) => o(x, y, 1.5 + i % 2 * .6, 1.2, '#C98436', 0)).join('');
add('xn5plate', dish + crumbs, [42, 14]);
add('xn5bun', bun(0, 0), [14, 11], [0, 4, 100, 0]);
add('xn5bread1', dish + bun(0, 2, 1.15), [42, 20]);
add('xn5bread2', dish + bun(-15, 3, 1.05) + bun(15, 3, 1.05), [42, 20]);
add('xn5bread3', dish + bun(-17, 3) + bun(17, 3) + bun(0, -9), [42, 26]);
// A hill of bread: rows that get shorter towards the top.
const hill = (rows, k) => rows.map((n, r) => many(n, i => bun((i - (n - 1) / 2) * 23 * k + (r % 2 ? 2 : -1), -r * 14 * k, k))).join('');
add('xn5bread10', dish + at(0, 3, .82, hill([4, 3, 2, 1], 1)), [44, 46]);
add('xn5hill', hill([9, 8, 7, 6, 5, 4, 3, 2, 1], 1.15), [124, 140]);
add('xn5crumbs', [[0, 0], [5, 3], [1, 6], [8, -1]].map(([x, y]) => o(x, y, 1.8, 1.5, '#B8712A', .6)).join(''), [6, 5]);
// Notes, each in its writer's own hand: Natsumi's is round and orange, Tsutomu's is square and blue, and the third is thin and violet.
const note = (lines, c, paper, pin) => b(-44, -30, 88, 62, paper, 2, 2.4) + (pin ? o(0, -27, 3.4, 3.4, '#E8604C', 1.4) : '') + lines.map((s, i) => say(0, -8 + i * 19, 12.5, s, c)).join('');
add('xn5notea', note(['パンです。', 'どうぞ。'], '#C4581E', '#FFF6D8'), [46, 33]);
add('xn5noteb', note(['パンが', 'ありません。'], '#2C4E86', '#F4F8FA'), [46, 33]);
add('xn5notec', note(['いつも、', 'おいしいです。'], '#7A4FA0', '#F3ECFA').replaceAll('font-size="12.5"', 'font-size="11"'), [46, 33]);
add('xn5slip', b(-9, -6, 18, 12, '#FFFDF2', 1, 1.6) + L('M-5-2h10M-5 2h7', 1.2, '#C4581E'), [10, 7], [0, 5, 100, 0]);
add('xn5slipb', b(-9, -6, 18, 12, '#EEF5FB', 1, 1.6) + L('M-5-2h10M-5 2h7', 1.2, '#2F5FA8'), [10, 7], [0, 5, 100, 0]);
add('xn5notepad', b(-10, -15, 20, 26, '#3F5F8C', 2, 2) + b(-8, -12, 16, 21, '#FFFDF2', 1, 1.4) + L('M-5-7h10M-5-3h10M-5 1h6', 1.2, '#55504C') + L('M-6-17v4M-2-17v4M2-17v4M6-17v4', 1.6), [11, 18], [0, 8, 100, 0]);
add('xn5slipc', b(-9, -6, 18, 12, '#EADDF6', 1, 1.6) + L('M-5-2h10M-5 2h7', 1.2, '#7A4FA0'), [10, 7], [0, 5, 100, 0]);
// Aoi's notes, in thin violet letters. The long one is for both of them.
const violet = (lines, size = 11, w = 88, h = 62) => b(-w / 2, -h / 2 + 1, w, h, '#F3ECFA', 2, 2.4) + lines.map((s, i) => say(0, (i - (lines.length - 1) / 2) * (size + 7) + size * .4 + 1, size, s, '#7A4FA0')).join('');
add('xn5noteask', violet(['なつみさんは、', 'なんじに', 'おきますか。'], 10.5), [46, 33]);
add('xn5notehot', violet(['あついです。'], 12, 88, 40), [46, 22]);
add('xn5notenot', violet(['おばけじゃ', 'ありません！'], 12), [46, 33]);
add('xn5notehome', violet(['いってらっしゃい。', 'おかえりなさい。', 'あおい'], 10.5, 112, 70), [58, 37]);
// Shoes that haven't been anywhere for years, with a spider's web between them.
const shoe = x => p(`M${x - 13} 0v-9q0-5 5-5h7q2 7 14 8q4 2 3 6z`, '#8C8C9C', 2) + L(`M${x - 3}-11l5-2M${x}-8l5-2`, 1.2, '#E8E8EE') + L(`M${x - 13} 0h29`, 2.6);
add('xn5oldshoes', shoe(-18) + shoe(18) + L('M-26-14Q-4-20 10-14M-22-10Q-4-14 10-10M-20-17L-4-12L8-17M-4-20V-8', .9, '#B8B8C4') + [-20, 0, 14].map((x, i) => o(x, -4 - i % 2 * 3, 1, 1, '#D8D8E0', 0)).join(''), [36, 22]);
add('xn5noteunder', violet(['テーブルの', 'したは、', 'さむいですか。'], 11), [46, 33]);
add('xn5noteday', violet(['きょうは、', 'やすみですね。'], 11.5), [46, 33]);
add('xn5notelook', violet(['あしたも、', 'みますか。'], 12), [46, 33]);
add('xn5noteok', violet(['だいじょうぶ', 'ですか。'], 12), [46, 33]);
// The day, hour by hour: when Natsumi is out (orange), when Tsutomu is out (blue), and the half hour when both are.
const hour = (x, n) => L(`M${x} -34v66`, .8, '#C9B48E') + say(x, -38, 8, n);
add('xn5plan', b(-116, -58, 232, 116, '#FFFDF2', 3, 2.4) + hour(-40, '3:30') + hour(22, '17:00') + hour(40, '') + say(54, -38, 8, '17:30') + say(-88, -12, 9.5, 'なつみ', '#C4581E') + say(-88, 22, 9.5, 'つとむ', '#2C4E86') + b(-40, -24, 80, 18, '#F2A06C', 2, 1.6) + b(-64, 10, 24, 18, '#7FA6CC', 2, 1.6) + b(22, 10, 82, 18, '#7FA6CC', 2, 1.6) + `<rect x="21" y="-30" width="20" height="64" rx="3" fill="#FFE58A" opacity=".55"/>` + say(31, 50, 12, '！', '#E8604C'), [118, 60]);
// Clean washing, folded, and a plate of curry for each of them.
add('xn5laundry', b(-28, -14, 56, 14, '#F2A06C', 4, 2) + b(-26, -27, 52, 13, '#7FA6CC', 4, 2) + b(-24, -39, 48, 12, '#B79AD0', 4, 2) + b(-22, -50, 44, 11, '#FFFDF5', 4, 2) + L('M-10-7h30M-8-20h28M-6-33h24M-6-44h22', 1, '#5A4A5A'), [30, 51]);
add('xn5curry', p('M-32 2q32 12 64 0l-8 8q-24 6-48 0z', '#F4F8FA', 2.2) + o(0, 2, 32, 6, '#FFFFFF', 2.2) + p('M-26 1q2-15 17-14q10 1 9 14z', '#FFFDF5', 1.8) + p('M0 1q0-9 10-9q15 0 16 8q-10 6-26 1z', '#B8701F', 1.8) + o(10, -3, 3, 2.2, '#F08A3C', 1) + o(18, 0, 2.6, 2, '#E8C25A', 1) + `<g class="f-steam">${L('M-8-20q-4-5 0-9t0-9M8-18q-4-5 0-9t0-9', 1.4, '#B9AE9C')}</g>`, [34, 24]);
add('xn5sign', p('M-58 6l-8 26h132l-8-26z', '#E6DCF0', 2) + b(-62, -30, 124, 52, '#FFFDF2', 3, 2.4) + say(0, -12, 11, 'あおいさんの じかん', '#7A4FA0') + say(0, 9, 14, '5:00〜5:30', INK), [66, 33]);
// Aoi from the knees down: soft purple trousers, and socks that don't match. With a mop, in the second one.
const leg = (x, c) => p(`M${x - 13}-165h26l-2 145h-22z`, '#8C7AB0', 2.6) + p(`M${x - 11}-22h22v12q12 2 12 10h-34z`, c, 2.6) + L(`M${x - 11}-15h22`, 1.6, '#FFF');
add('xn5legs', leg(-20, '#F4C24D') + leg(22, '#6FA8D8'), [46, 172]);
add('xn5mop', L('M0-100V-16', 7) + L('M0-100V-16', 3.6, WOOD) + p('M-22 0q2-18 22-18t22 18z', '#E8F0F4', 2.4) + L('M-14-2l4-10M-4-2l2-12M6-2v-12M14-2l-2-9', 1.2, '#9FB4BE'), [24, 102]);
add('xn5shine', [[-22, 0, 9], [4, -8, 6], [22, 4, 8]].map(([x, y, k]) => `<path d="M${x} ${y - k}q1 ${k - 1} ${k} ${k}q-${k - 1} 1-${k} ${k}q-1-${k - 1}-${k}-${k}q${k - 1}-1 ${k}-${k}z" fill="#FFFBE0" stroke="#D9A93C" stroke-width="1.2"/>`).join(''), [32, 18]);
add('xn5legsmop', L('M-62-165V-16', 7) + L('M-62-165V-16', 3.6, WOOD) + p('M-84 0q2-18 22-18t22 18z', '#E8F0F4', 2.4) + L('M-76-2l4-10M-66-2l2-12M-56-2v-12M-48-2l-2-9', 1.2, '#9FB4BE') + leg(-16, '#F4C24D') + leg(28, '#6FA8D8'), [86, 172]);
add('xn5thermo', b(-70, -16, 140, 32, '#F4F8FA', 14, 2.6) + b(-44, -10, 62, 20, '#DDEBD2', 3, 1.8) + say(-13, 5.5, 15, '38.5', '#3A4A3A') + p('M69-9q22 2 24 9q-2 7-24 9z', '#C9D4DA', 2.2) + o(40, 0, 7, 7, '#F0806C', 1.8), [94, 17]);
add('xn5okayu', b(-26, -8, 52, 24, '#8C5A44', 8, 2.4) + o(0, -8, 27, 6, '#FFFDF5', 2.2) + o(3, -9, 3.6, 2.6, '#E8604C', 1.2) + b(-34, -2, 9, 7, '#8C5A44', 2, 2) + b(25, -2, 9, 7, '#8C5A44', 2, 2) + `<g class="f-steam">${L('M-8-20q-4-5 0-9t0-9M8-20q-4-5 0-9t0-9', 1.6, '#B9AE9C')}</g>`, [36, 40]);
add('xn5ice', p('M-44-52h88l-10 52h-68z', '#8FB8CC', 2.8) + L('M-42-40h84', 1.6, '#5E8CA4') + [[-26, -58, -12], [-4, -64, 10], [20, -58, -6], [8, -78, 14], [-16, -76, -8]].map(([x, y, a]) => at(x, y, 1, b(-10, -10, 20, 20, '#DDF2FA', 3, 2) + L('M-5-5h6', 1.6, '#FFF'), a)).join(''), [46, 92]);
// Aoi's drawing: a guard and a baker at the front door, under a clock.
add('xn5sketch', b(-62, -46, 124, 92, '#FFFDF5', 2, 2.4) + `<g opacity=".9">${o(0, -28, 8, 8, '#FFFDF5', 1.6, '#7A4FA0') + L('M0-28v6M0-28l3.800 1', 1.4, '#7A4FA0') + o(-30, -2, 13, 13, '#FFF3E6', 1.8, '#7A4FA0') + p('M-44-6q0-13 14-13t14 13z', '#8FB0D6', 1.8, '#7A4FA0') + L('M-35 0v2M-26 0v2M-34 6q4 3 8 0M-44 34q0-22 14-22t14 22', 1.8, '#7A4FA0') + p('M16 8q-2-24 14-24t14 24q-3-12-14-12t-14 12z', '#E9A88C', 1.8, '#7A4FA0') + L('M26-1v2M34-1v2M26 6q4 3 8 0M16 34q0-22 14-22t14 22M19 6q2 8 11 8t11-8', 1.8, '#7A4FA0')}</g>`, [64, 48]);
// A piece of bread in the shape of a very friendly ghost.
add('xn5ghostbun', p('M-15 10v-14q0-16 15-16t15 16v14l-5-4l-5 4l-5-4l-5 4l-5-4z', '#E9A552', 2) + o(-5, -6, 1.8, 2.6, INK, 0) + o(5, -6, 1.8, 2.6, INK, 0) + o(0, 0, 2.4, 2, INK, 0) + L('M-10-12q3-5 7-6', 1.6, '#FFDCA0'), [16, 21], [0, 4, 100, 0]);
// Somebody under a blanket, in a hurry. Only two odd socks show.
add('xn5blanket', L('M-12-8V-2M12-8V-2', 7) + L('M-12-8V-3M12-8V-3', 4, '#F0B8A0') + p('M-20 0q0-7 9-7t8 7z', '#F4C24D', 2) + p('M4 0q0-7 9-7t8 7z', '#6FA8D8', 2) + p('M-34-8q-6-60 8-92q6-20 26-20t26 20q14 32 8 92q-8 6-16 0q-10 6-18 0q-9 6-17 0q-9 6-17 0z', '#B79AD0', 2.6) + [[-16, -40], [10, -56], [-6, -84], [18, -26], [14, -92], [-22, -66]].map(([x, y]) => o(x, y, 4, 4, '#E7DAF3', 0)).join('') + L('M-6-112q-10 30-12 60M12-108q8 30 8 56', 1.4, '#8C6FAE'), [38, 122]);
add('xn5torch', `<path d="M14-7l84-34v82l-84-34z" fill="#FFF0A8" opacity=".55"/>` + b(-18, -5, 24, 10, '#4A5A78', 3, 2) + p('M6-5l9-4v18l-9-4z', '#F4C24D', 2) + o(-6, 0, 2, 2, '#F0554A', 1), [20, 9], [-8, 0, 90, 0]);
add('xn5tray', b(-46, 0, 92, 6, '#A9774A', 2, 2.2) + [-30, -10, 10, 30].map(x => bun(x, -4, .78)).join('') + [-20, 0, 20].map(x => bun(x, -14, .78)).join(''), [48, 20], [0, 4, 100, 0]);
// Somebody big, curled up small, under a table. Then the same person fast asleep with his head on it, under a blanket.
add('xn5hiding', p('M-34 0q-4-34 22-38h18q22 4 20 38z', '#33415F', 2.6) + p('M-30 0q4-16 22-14l4 14z', '#3F4F70', 2.2) + o(14, -24, 17, 16, '#FFE3CF', 2.4) + p('M-4-28q0-16 18-16t19 15q-18-5-37 1z', '#33415F', 2.4) + p('M14-30q14-3 22 3l-3 3q-8-4-18-2z', '#2A2433', 1.8) + o(11, -21, 1.8, 2.6, INK, 0) + o(21, -21, 1.8, 2.6, INK, 0) + L('M12-14q2-2 4 0t4 0', 1.8), [38, 46]);
add('xn5asleep', p('M-34 0q-8-10 0-20l20-10q34-2 46 22q6 20 2 66h-26q-2-40-14-58z', '#FFE9DA', 2.6) + many(24, i => { const x = 2 + (i % 4) * 8 + (i >> 2) % 2 * 4, y = -16 + (i >> 2) * 12; return x < 30 - (y < -4 ? 8 : 0) && x > (y > 2 ? 10 : -4) ? b(x - 3, y - 3, 6, 6, '#F2A58A', 0, 0) : ''; }) + o(-20, -14, 20, 17, '#FFE3CF', 2.4) + p('M-38-20q2-20 24-17q16 2 15 20q-20-5-39-3z', '#2F4F8F', 2.4) + L('M-43-19q22-5 44 3', 3) + o(-20, -29, 3, 3, '#F4C24D', 1.4) + L('M-31-10q3 3 6 0M-19-10q3 3 6 0M-24-3h5', 1.8) + o(-32, -4, 3, 2, '#F4A0A0', 0) + o(-12, -4, 3, 2, '#F4A0A0', 0), [46, 60]);
add('xn5corner', p('M-10 8q-4-12 8-14q12 0 14 8q-8 10-22 6z', '#B79AD0', 2.4), [14, 10]);
add('xn5water', b(-30, -4, 60, 6, '#A9774A', 2, 2) + [-12, 12].map(x => p(`M${x - 7}-22h14l-2 18h-10z`, '#E6F6FA', 2) + p(`M${x - 6}-15h12l-1.500 10h-9z`, '#9CCDE4', 0)).join(''), [32, 24]);
// The dining table. The floor is at y = 0.
add('xn5table', L('M-72-50V0M72-50V0', 8) + L('M-72-50V-2M72-50V-2', 3.6, DARKWOOD) + b(-86, -62, 172, 12, WOOD, 3, 2.6) + L('M-78-57H40', 1.2, '#F3CFA0'), [88, 63]);
add('xn5worktop', b(-120, -56, 240, 56, '#EFE3CF', 0, 2.6) + b(-126, -66, 252, 12, '#D9DEE4', 2, 2.6) + L('M-60-54V0M0-54V0M60-54V0', 1.6, '#C9B48E') + [-30, 30, 90, -90].map(x => L(`M${x - 8}-40h16`, 2.4, '#A9774A')).join(''), [128, 67]);
add('xn5stool', L('M-13-24L-17 0M13-24L17 0', 6) + L('M-13-24L-17-2M13-24L17-2', 2.6, DARKWOOD) + b(-19, -30, 38, 8, '#F0806C', 3, 2.4), [20, 31]);
// Light from under a door (in the dining room, the one in the middle).
add('xn5glow', `<path d="M-26 0h52l16 22h-84z" fill="#FFE58A" opacity=".75"/>` + flat(-26, -3, 52, 4, '#FFF6C8'), [42, 24]);

// The dining room: three bedroom doors in a row. Two have a name on them.
const door = (x, c, name, ink) => b(x - 33, 14, 66, 138, '#C9955F', 0, 2.6) + b(x - 28, 20, 56, 132, c, 0, 2) + b(x - 19, 62, 38, 34, 'none', 1, 1.4) + b(x - 19, 104, 38, 38, 'none', 1, 1.4) + o(x + 21, 92, 2.8, 2.8, '#F4C24D', 1.4) + (name ? b(x - 20, 34, 40, 16, CREAM, 3, 1.6) + say(x, 46, 10.5, name, ink) : o(x - 16, 42, 1.4, 1.4, '#8C6A48', 0) + o(x + 16, 42, 1.4, 1.4, '#8C6A48', 0));
const dining = () => all('#F7EBD2') + many(20, i => flat(-60 + i * 24, -60, 8, 212, '#F2E2C2')) + L('M-60-4H400', 1.6, '#D9BE8C') + door(58, '#F2B48C', 'なつみ', '#C4581E') + door(170, '#C7B9A2', '', '') + door(282, '#9DB9D6', 'つとむ', '#2C4E86');
SET_PLACES.xn5dining = wide => wide ? dining() + floor('#D9B383') + L('M-60 170H400M-60 190H400M20 152v18M140 152v18M250 152v18M80 170v20M200 170v20M310 170v20', 1, '#B98E5E') : near(dining());
// The front door, open onto the small hours, and the stone floor where shoes come off. A clock says half past three.
const clockAt = (x, y, r, hh, mm) => { const h = (hh % 12 + mm / 60) * Math.PI / 6, m = mm * Math.PI / 30; return o(x, y, r, r, '#FFFDF5', 2.6) + many(12, i => { const a = i * Math.PI / 6; return L(`M${(x + Math.sin(a) * r * .8).toFixed(1)} ${(y - Math.cos(a) * r * .8).toFixed(1)}L${(x + Math.sin(a) * r * .9).toFixed(1)} ${(y - Math.cos(a) * r * .9).toFixed(1)}`, i % 3 ? 1 : 2); }) + L(`M${x} ${y}L${(x + Math.sin(h) * r * .5).toFixed(1)} ${(y - Math.cos(h) * r * .5).toFixed(1)}`, 3.2) + L(`M${x} ${y}L${(x + Math.sin(m) * r * .74).toFixed(1)} ${(y - Math.cos(m) * r * .74).toFixed(1)}`, 2.2) + o(x, y, 1.8, 1.8, INK, 0); };
const entry = () => all('#F3E6D0') + flat(-60, -60, 92, 212, '#26305C') + [[-20, 20], [6, 44], [-34, 70], [16, 10], [-6, 92]].map(([x, y]) => o(x, y, 1.4, 1.4, '#FFF', 0)).join('') + o(8, 66, 7, 7, '#FFF3C4', 0) + p('M-60 130q40-10 90 0v24H-60z', '#1B2547', 0) + b(26, -10, 12, 162, '#B98050', 0, 2.4) + p('M38-4l26 12v140l-26 4z', '#4F7F9E', 2.6) + o(57, 84, 2.6, 3.6, '#F4C24D', 1.4)
  + clockAt(170, 36, 20, 3, 30) + b(262, 84, 70, 68, WOOD, 1, 2.4) + L('M262 106H332M262 128H332M297 84V152', 1.6) + b(258, 78, 78, 8, '#E9BE86', 1, 2.2) + at(284, 77, .8, p('M-9 0l2-16h14l2 16z', '#4FA59C', 2) + L('M0-16q-4-12-10-14M0-16q2-12 8-16M0-16v-16', 1.8, '#5E9E5C') + o(0, -34, 4, 4, '#F5A3B8', 1.4) + o(-10, -31, 3.6, 3.6, '#F5A3B8', 1.4) + o(9, -33, 3.6, 3.6, '#F5A3B8', 1.4)) + L('M150 78h40', 3, DARKWOOD) + [158, 180].map(x => L(`M${x} 78v7q0 4 5 3`, 2)).join('');
// Aoi's gray shoes have stood in front of the cupboard since the first episode, and nobody has asked about them.
SET_PLACES.xn5entry = wide => wide ? entry() + floor('#C9C2B8') + L('M-60 174H400M40 152l-20 50M110 152l-10 50M180 152v50M250 152l10 50M320 152l20 50', 1, '#A9A196') + at(304, 172, .82, SET_PROPS.xn5oldshoes) : near(entry());
SET_PLACES.xn5entryfloor = () => all('#C9C2B8') + b(-60, -60, 460, 96, WOOD, 0, 2.6) + L('M60-60V36M200-60V36', 2) + L('M-60 84H400M-60 150H400M40 36l-60 170M170 36v170M300 36l60 170', 1.4, '#A9A196');
// The bakery where Natsumi works, before it opens.
const shelf = y => L(`M-60 ${y}H206`, 4) + L(`M-60 ${y}H206`, 1.6, WOOD) + many(9, i => bun(-44 + i * 29, y - 7, .9));
const bakery = () => all('#FBEBCF') + b(-60, -60, 268, 212, '#EAD0A2', 0, 2.2) + shelf(28) + shelf(70) + shelf(112) + b(226, 20, 96, 132, '#C4705A', 2, 2.6) + many(5, r => L(`M226 ${42 + r * 22}H322`, 1, '#8C4A3A') + L(`M${250 + r % 2 * 20} ${20 + r * 22}v22M${290 + r % 2 * 14} ${20 + r * 22}v22`, 1, '#8C4A3A')) + p('M242 108v-26q0-20 32-20t32 20v26z', '#3B2A2A', 2.6) + p('M252 106q4-16 10-10q4-16 12-4q6-12 12 2q8-4 10 12z', '#F29A3C', 1.6, '#D8582C') + p('M266 106q4-10 8-4q6-8 10 4z', '#FFD978', 0);
SET_PLACES.xn5bakeryshut = () => all('#E4D9C6') + b(-60, -60, 268, 212, '#D3BF98', 0, 2.2) + [28, 70, 112].map(y => L(`M-60 ${y}H206`, 4) + L(`M-60 ${y}H206`, 1.6, WOOD)).join('') + b(226, 20, 96, 132, '#A8665A', 2, 2.6) + many(5, r => L(`M226 ${42 + r * 22}H322`, 1, '#7A453A')) + p('M242 108v-26q0-20 32-20t32 20v26z', '#2E2426', 2.6) + floor('#C4B596') + L('M-60 172H400', 1, '#A3946F');
SET_PLACES.xn5bakery = wide => wide ? bakery() + floor('#D9C7A6') + L('M-60 172H400', 1, '#B9A67E') : near(bakery());

// Under the dining table: its top is the ceiling, and its legs are the walls.
const under = () => all('#CDB79A') + many(20, i => flat(-60 + i * 24, -60, 8, 212, '#C4AC8C')) + floor('#B48D60', 150) + L('M-60 170H400M30 150v20M150 150v20M270 150v20M90 170v30M210 170v30', 1, '#8C6A48') + b(-70, -70, 480, 100, '#A9774A', 0, 2.8) + L('M-60 18H400', 1.4, '#8C5C38') + b(-26, 30, 24, 172, DARKWOOD, 0, 2.8) + b(342, 30, 24, 172, DARKWOOD, 0, 2.8);
SET_PLACES.xn5under = () => under();

// ---------- What's This, Koko? ----------
// Gen, who isn't here any more, in a frame on the wall. And the same photo close up.
const gen = o(0, 2, 12, 13, '#F4CBA6', 1.8) + p('M-10 6q-1 18 10 20q11-2 10-20q-4 4-10 3q-6 1-10-3z', '#F4F1EC', 1.8) + L('M-7 0q2-3 4 0M3 0q2-3 4 0', 1.6) + L('M-3 9q3 2.500 6 0', 1.4) + o(-12, 3, 2.4, 3.4, '#F4CBA6', 1.4) + o(12, 3, 2.4, 3.4, '#F4CBA6', 1.4);
const frame = `<g>${b(-23, -25, 46, 54, '#8A5A3A', 2, 2.4) + b(-18, -20, 36, 44, '#DCE8E4', 1, 1.6)}<clipPath id="xn5gen"><rect x="-17" y="-19" width="34" height="42"/></clipPath><g clip-path="url(#xn5gen)">${p('M-20 30q2-14 20-14t20 14z', '#8C9460', 1.8) + gen}</g></g>`;
add('xn5photogen', frame, [24, 30]);
// The clock tells the right time: morning, just before three, three, evening and night.
const clock5 = (h, m) => { const at5 = (turn, r) => `${(236 + r * Math.sin(turn * 6.2832)).toFixed(1)} ${(42 - r * Math.cos(turn * 6.2832)).toFixed(1)}`; return o(236, 42, 17, 17, '#FFFDF5', 2.6) + L(`M236 42L${at5(m / 60, 12)}M236 42L${at5((h % 12 + m / 60) / 12, 8)}`, 2.2) + o(236, 42, 1.6, 1.6); };
const living = (h, m) => all('#F6E6C8') + many(12, i => flat(-50 + i * 38, -260, 2, 412, '#EEDBB6')) + flat(-60, 140, 460, 12, '#E2C79A') + L('M-60 140H400', 1.6)
  + b(14, 22, 66, 62, '#FFFDF5', 2, 2.6) + flat(18, 26, 58, 54, '#BFE3F2') + p('M18 70q14-12 28-5t30-4v19h-58z', '#9CCB8A', 0) + L('M47 22v62M14 53h66', 2.2) + L('M10 86h74', 3.4)
  + at(170, 46, 1, frame) + clock5(h, m)
  + b(272, 74, 90, 78, WOOD, 3, 2.8) + b(278, 80, 78, 30, '#FFF6E2', 2, 2) + b(278, 114, 37, 32, '#E8BC84', 2, 1.8) + b(319, 114, 37, 32, '#E8BC84', 2, 1.8) + o(310, 130, 2, 2, '#FFE39A', 1.2) + o(324, 130, 2, 2, '#FFE39A', 1.2) + at(312, 74, .8, SET_PROPS.xn5oldphone);
const livingAt = (h, m) => wide => wide ? living(h, m) + floor('#D9B383') + L('M-60 170H400M-60 190H400M30 152v18M150 152v18M260 152v18M90 170v20M210 170v20M320 170v20', 1, '#B98E5E') : near(living(h, m));
Object.assign(SET_PLACES, { xn5living: livingAt(15, 0), xn5livingam: livingAt(9, 10), xn5livingpre: livingAt(14, 52), xn5livingtwo: livingAt(14, 58), xn5livingeve: livingAt(18, 20), xn5livingnight: livingAt(20, 45) });
// Koko's chest or back, filling the picture.
SET_PLACES.xn5kokoskin = () => all('#FFF4DC') + L('M-60 22H400M-60 182H400', 1.6, '#D8C8A2') + many(2, i => o(16 + i * 308, 22, 4, 4, '#E4D6B4', 1.6) + o(16 + i * 308, 182, 4, 4, '#E4D6B4', 1.6));
// Koko's box: shut, and open. The open one is drawn in front of whoever is inside.
add('xn5parcel', b(-38, -50, 76, 50, '#D9A868', 2, 2.6) + flat(-7, -49, 14, 48, '#EFD3A0') + L('M-38-36h76', 1.4, '#A97A42'), [40, 52], [0, -25, 90, 0]);
add('xn5openbox', p('M-38-42l-16 12 4 5 14-9zM38-42l16 12-4 5-14-9z', '#C89452', 2.2) + b(-38, -42, 76, 42, '#D9A868', 2, 2.6), [55, 44]);
// Names on paper, stuck on everything in the house.
const label = (word, w = word.length * 11 + 12) => b(-w / 2, -9, w, 18, '#FFF9D6', 2, 1.8) + say(0, 4, 10.5, word, '#33658A');
for (const [name, word] of Object.entries({ box: 'はこ', clock: 'とけい', phone: 'でんわ', photo: 'しゃしん', person: 'ひと', umbrella: 'かさ', window: 'まど', table: 'テーブル', koko: 'ココ', robot: 'ロボット', mirror: 'かがみ' })) add('xn5l' + name, label(word), [word.length * 5.5 + 7, 10], [0, 0, 100, 0]);
// An old telephone with a cord, and two teacups: hers is red, and his is blue.
add('xn5oldphone', p('M-22 0q2-16 10-20h24q8 4 10 20z', '#4F6F68', 2.4) + o(0, -9, 7, 7, '#FFFDF5', 1.8) + o(0, -9, 2, 2, '#4F6F68', 1) + p('M-25-20q0-10 12-10h26q12 0 12 10l-9 2q-2-5-6-5h-20q-4 0-6 5z', '#5E8279', 2.4), [26, 31]);
const yunomi = (c, c2) => p('M-10-20h20v12q0 8-5 8h-10q-5 0-5-8z', c, 2.2) + b(-5, -1, 10, 3, c, 0, 1.6) + o(0, -20, 10, 2.6, '#FFFDF5', 1.8) + L('M-6-14v6', 1.8, c2);
add('xn5bluecup', yunomi('#5E86B8', '#DCE8F4'), [11, 23], [0, -8, 100, 0]); add('xn5redcup', yunomi('#C8614F', '#F8E2D8'), [11, 23], [0, -8, 100, 0]);
add('xn5steam', `<g class="f-steam">${L('M-4 0q-4-5 0-9t0-9M4 0q-4-5 0-9t0-9', 1.5, '#B9AE9C')}</g>`, [8, 20]);
// A small brass key with a paper tag, and the letter Gen left on Koko's back.
const key = tag => at(0, 0, 1, o(-18, 0, 8, 8, '#E3B34C', 2.4) + o(-18, 0, 3, 3, '#FFF6E2', 1.6) + p('M-10-2.500h30v9h-4v-4h-4v6h-4v-6h-18z', '#E3B34C', 2.2) + (tag ? L('M-25 4q-6 6-4 12', 1.4) + b(-40, 15, 20, 16, '#FFFDF5', 2, 1.8) + say(-30, 27, 11, tag, '#33658A') : ''));
add('xn5key', key(''), [27, 9], [-16, 0, 60, 0]); add('xn5umbshut', L('M0-22v-8q0-7 6-7t6 6', 3.4, '#8A5A3A') + p('M-4-20q4-3 8 0l4 12q-2 22-7 30h-2q-5-8-7-30z', '#F0604D', 2.2) + L('M-2-17l1 36M3-17l-2 36', 1.3, '#B93C30') + L('M-7-4h14', 2, '#B93C30') + L('M0 22v6', 2.4), [14, 38], [0, -24, 100, 0]); // a closed umbrella, held by the handle
add('xn5keytag', key('1'), [40, 32], [-16, 0, 60, 0]);
add('xn5yone', b(-46, -28, 92, 56, '#FFFDF5', 2, 2.4) + say(0, 8, 21, 'よね へ', '#4B5A3A'), [47, 29]);
add('xn5repair', b(-60, -46, 120, 92, '#FFFDF5', 2, 2.4) + say(0, -24, 14, 'しゅうり') + L('M-48-14h96', 1.4) + say(-26, 6, 11, 'なまえ：') + say(22, 6, 12, 'げん', '#33658A') + say(-26, 28, 11, 'もの：') + say(22, 28, 12, 'ロボット', '#33658A'), [61, 47]);
// The heart on Koko's chest, close up, with a keyhole in it. Then with the key in, and open.
const lights5 = (...c) => c.map((f, i) => o(-20 + i * 20, [10, 14, 10][i], 6, 6, f, 2)).join(''), DIM5 = '#8C3A52', LIT5 = '#FFE58A';
const heart = (c, more) => p('M0 46q-62-36-62-76q0-28 29-30q23 0 33 23q10-23 33-23q29 2 29 30q0 40-62 76z', c, 3.4) + more;
add('xn5heart', heart('#F0708A', o(0, -26, 7, 7, '#5A2436', 1.6) + p('M-4-22h8l4 20h-16z', '#5A2436', 1.6) + lights5(DIM5, DIM5, DIM5)), [64, 62]);
add('xn5heartopen', heart('#FFD98A', `<g class="f-steam">${L('M-78-40l-14-8M78-40l14-8M0-72v-14M-50-66l-8-12M50-66l8-12', 3, '#F0B53C')}</g>` + o(0, -26, 7, 7, '#FFFBE0', 1.6) + p('M-4-22h8l4 20h-16z', '#FFFBE0', 1.6) + lights5(LIT5, DIM5, DIM5)), [94, 88]);
// A tall mirror on a stand. What's in it is drawn by the scene, in front.
add('xn5mirror', b(-36, -112, 72, 108, '#A56F4B', 6, 2.8) + b(-30, -106, 60, 96, '#D6EAF0', 4, 1.8) + L('M-22-84l18-18M-22-70l30-30', 1.6, '#FFFFFF') + L('M-30-4l-8 6M30-4l8 6', 4), [40, 114]);
// Koko, as the mirror shows it: a leaf, a round face behind glass, and a heart.
const limb = d => L(d, 7) + L(d, 3.6, '#C9D2D6'), glove5 = (x, y) => o(x, y, 3.6, 3.6, '#7CC6A4', 1.8), eyes5 = (d, w = 1.6, c = K) => L(d, w, c);
const twin = (face, l = [-15, -20], r = [15, -20], more = '', lean = 0) => limb('M-5-22L-6-6M5-22L6-6') + p('M-12-5h10v5h-10zM2-5h10v5h-10z', '#7CC6A4', 1.8) + at(0, -22, 1, at(0, 22, 1, limb(`M-9-42Q-16-32 ${l[0]} ${l[1]}M9-42Q16-32 ${r[0]} ${r[1]}`) + p('M-9-46q9-3 18 0q3 14 0 24q-9 4-18 0q-3-10 0-24z', '#FFF4DC', 2.2) + at(0, -33, .6, p('M0 5q-7-4.500-7-9a3.500 3.500 0 0 1 7-1.500a3.500 3.500 0 0 1 7 1.500q0 4.500-7 9z', '#F0506E', 0)) + glove5(...l) + glove5(...r)
  + L('M0-76v-6', 1.8) + p('M0-81q-6 0-7-5q5-2 7 5zM0-81q5 0 7-5q-5-2-7 5z', '#7CC6A4', 1.6) + b(-18, -70, 4, 12, '#4F8F7C', 1, 1.6) + b(14, -70, 4, 12, '#4F8F7C', 1, 1.6) + b(-15, -77, 30, 29, '#FFF4DC', 9, 2.4) + b(-11.5, -73, 23, 20, '#FFFFFF', 7, 1.8) + face + more), lean);
const shutEyes = L('M-7-64q2-3 4 0M3-64q2-3 4 0', 1.6), openEyes = o(-5, -64, 1.3, 1.8) + o(5, -64, 1.3, 1.8), smile5 = L('M-3-59q3 3 6 0', 1.5), love5 = x => at(x, -64, .5, p('M0 5q-7-4.500-7-9a3.500 3.500 0 0 1 7-1.500a3.500 3.500 0 0 1 7 1.500q0 4.500-7 9z', '#F0506E', 0));
for (const [name, art] of Object.entries({
  koko: twin(o(-5, -65, 2.8, 3.2, '#FFF', 1.4) + o(5, -65, 2.8, 3.2, '#FFF', 1.4) + o(-5, -65, .9, .9) + o(5, -65, .9, .9) + o(0, -58, 1.8, 2.4)), wave: twin(shutEyes + smile5, [-21, -56]), plain: twin(openEyes + L('M-2-58h4', 1.5)),
  book: twin(shutEyes + smile5, [-21, -52], undefined, b(-29, -64, 13, 17, '#5B8FC9', 1, 1.8) + glove5(-21, -50)), love: twin(love5(-5) + love5(5) + smile5), sad: twin(openEyes + L('M-3-57q3-3 6 0M-8-69l4-1M8-69l-4-1', 1.4)), bow: twin(shutEyes + smile5, undefined, undefined, '', -34),
})) add('xn5mirror' + name, SET_PROPS.xn5mirror + at(0, -18, .86, art), [40, 114]);
// The label on Koko's back from a few steps away, and the soft light from its heart.
add('xn5tag', b(-9, -5.5, 18, 11, '#FFFDF5', 1, 1.6) + say(0, 2.8, 6, 'よね へ', '#4B5A3A'), [10, 7]);
add('xn5heartglow', `<g class="f-steam"><circle r="44" fill="#FFE08A" opacity=".22"/><circle r="26" fill="#FFE9A8" opacity=".35"/></g>` + at(0, 2, .9, p('M0 7q-9-6-9-12a4.500 4.500 0 0 1 9-2a4.500 4.500 0 0 1 9 2q0 6-9 12z', '#FFF3B8', 1.4, '#F0B53C')), [45, 45]);
add('xn5heartlights', heart('#F0708A', o(0, -26, 7, 7, '#5A2436', 1.6) + p('M-4-22h8l4 20h-16z', '#5A2436', 1.6) + lights5(LIT5, DIM5, DIM5)), [64, 62]);

// ---------- The Bento on My Desk ----------
// An office in what used to be a primary school: the blackboard, the wooden wall and the big windows have stayed.
const office5 = (h, m) => all('#F3EBD3') + flat(-60, 104, 460, 48, '#C99A62') + many(23, i => L(`M${-50 + i * 20} 104v48`, 1, '#A97B48')) + L('M-60 104H400', 2.4)
  + many(2, i => b(-40 + i * 54, 14, 50, 82, '#FFFDF5', 1, 2.4) + flat(-36 + i * 54, 18, 42, 74, '#C4E4F0') + L(`M${-15 + i * 54} 14v82M${-40 + i * 54} 52h50`, 2)) + b(86, 16, 176, 78, '#A9743F', 2, 2.8) + b(92, 22, 164, 64, '#3F6B57', 1, 1.6) + flat(86, 88, 176, 6, '#8A5A30') + L('M86 88h176', 1.6)
  + say(174, 42, 10, 'きょうの よてい', '#F4F4E8') + say(150, 60, 9, '1:00 かいぎ', '#F4F4E8') + say(154, 76, 9, '3:00 でんわ', '#F7D98A') + b(206, 84, 14, 5, '#FFFDF5', 1, 1.2) + b(224, 84, 10, 4, '#F0A0A8', 1, 1.2) + at(60, -6, 1, clock5(h, m));
const officeAt = (h, m) => wide => wide ? office5(h, m) + floor('#D7AC74') + L('M-60 166H400M-60 182H400M10 152v14M90 152v14M170 152v14M250 152v14M50 166v16M130 166v16M210 166v16M290 166v16M10 182v40M90 182v40M170 182v40M250 182v40', 1, '#B3854E') : near(office5(h, m));
Object.assign(SET_PLACES, { xn5office: officeAt(12, 0), xn5officepm: officeAt(15, 10), xn5officeam: officeAt(9, 0), xn5officelate: officeAt(12, 40), xn5officenight: officeAt(21, 0) });
// The old school stairs, seen from below, and the room where the lunchboxes sleep.
const stairs5 = () => all('#F3EBD3') + flat(-60, 70, 460, 90, '#C99A62') + L('M-60 70H400', 2.2) + b(216, 8, 84, 54, '#FFFDF5', 1, 2.4) + flat(220, 12, 76, 46, '#C4E4F0') + L('M258 8v54', 2) + many(5, i => b(-70, 88 + i * 24, 480, 26, ['#D9B07A', '#DDB683', '#E1BC8B', '#E5C294', '#E9C89C'][i], 0, 2) + L(`M-60 ${93 + i * 24}H400`, 1, '#B3854E'));
SET_PLACES.xn5stairs = wide => wide ? stairs5() : near(stairs5());
const store5 = () => all('#D9CBB0') + many(3, r => b(-20, 30 + r * 42, 380, 8, WOOD, 1, 2.2) + many(11, i => at(6 + i * 33, 30 + r * 42, .58, b(-22, -20, 44, 20, ['#F4C24D', '#7FA6CC', '#F2A0B4', '#8CBF8A', '#E8846A', '#B79AD0'][(i * 5 + r * 2) % 6], 5, 2.6) + b(-10, -15, 20, 9, '#FFFDF5', 1, 1.6)))) + L('M-16 20v132M356 20v132', 5);
SET_PLACES.xn5store = wide => wide ? store5() + floor('#B99A72') : near(store5());
// A desk from the front, with room for somebody behind it, and a laptop seen from behind.
add('xn5desk', b(-48, -42, 96, 7, WOOD, 1, 2.6) + b(-44, -35, 88, 22, '#E8BC84', 0, 2.2) + L('M-40-13V0M40-13V0', 5) + L('M-40-13V0M40-13V0', 2, '#8C9AA4'), [50, 44]);
add('xn5laptop', b(-17, -22, 34, 22, '#A7B2BC', 2, 2.2) + o(0, -11, 2.6, 2.6, '#FFFDF5', 1) + b(-20, -3, 40, 4, '#8C98A4', 1, 1.8), [20, 24]);
// Children's lunchboxes, each with a name in a child's big letters. Shut, and in the hand.
const lunch = (word, c, mark) => b(-25, -22, 50, 22, c, 7, 2.4) + L('M-25-13h50', 1.8) + b(-15, -20, 30, 14, '#FFFDF5', 2, 1.6) + (mark || say(0, -9.5, word.length > 3 ? 7 : 8.6, word));
// A child's own writing: every letter a different size, and none of them straight. あおき is in the same pencil as the notes.
const kid5 = (word, c) => [...word].map((t, i) => at(-9 + i * 9, [-9.5, -8.2, -10.2][i], 1, say(0, 0, [10.5, 7.8, 9.6][i], t, c), [-14, 9, -7][i])).join('');
for (const [name, word, c, pen] of [['kuroda', 'くろだ', '#F7D257', '#C8394A'], ['goro', 'ごろう', '#7FB2E0', '#2F5FA8'], ['sakura', 'さくら', '#F5AEC0', '#3F8A4A'], ['aoki', 'あおき', '#8CC78A']]) add('xn5ob' + name, lunch(word, c, pen ? kid5(word, pen) : say(0, -9.7, 8.4, word, '#55504C', 'style="font-weight:400"')), [26, 23], [0, -11, 80, 0]);
add('xn5obajar', b(-25, -13, 50, 13, '#7FB2E0', 5, 2.4) + at(-25, -15, 1, b(0, -10, 50, 10, '#7FB2E0', 5, 2.4) + b(10, -8, 30, 6, '#FFFDF5', 1, 1.2), -16), [28, 36], [0, -8, 80, 0]);
add('xn5obsakdown', `<g transform="rotate(180 0 -11)">${lunch('さくら', '#F5AEC0', kid5('さくら', '#3F8A4A'))}</g>`, [26, 23], [0, -11, 80, 0]);
add('xn5obunder', b(-76, -44, 152, 90, '#7FB2E0', 16, 3) + b(-69, -37, 138, 76, '#9CC6EA', 11, 1.6), [78, 48]);
add('xn5obbig', b(-34, -20, 68, 20, '#9C5A3C', 4, 2.4) + L('M-34-11h68', 1.8) + p('M-8-20q8-10 16 0z', '#F4EBDD', 1.8), [35, 26], [0, -10, 80, 0]);
// Open lunches, seen from above: rolled egg and a little sausage, plain rice with a pickled plum, one with nothing in it, and Aoki's own.
const tray5 = (c, more) => b(-62, -36, 124, 72, c, 14, 3) + b(-55, -29, 110, 58, '#FFFDF5', 9, 2) + L('M4-29v58', 1.8) + more, rice5 = p('M-50-20q0-5 5-5h42v49h-42q-5 0-5-5z', '#FFFFFF', 1.4) + many(14, i => L(`M${-44 + (i * 17) % 38} ${-18 + (i * 11) % 38}l3 1`, 1.2, '#D9D9D2'));
const egg5 = (x, y) => b(x, y, 20, 14, '#FFD65C', 4, 2) + L(`M${x + 5} ${y + 7}q5-6 9 0q-2 5-6 2`, 1.4, '#E0A52E'), saus = (x, y) => p(`M${x} ${y}q-7 2-7 9l3 7l3-4l3 5l3-5l3 4l3-7q0-7-11-9z`, '#E8735A', 1.8) + o(x - 2, y + 7, 1, 1) + o(x + 4, y + 7, 1, 1), green5 = (x, y) => o(x, y, 8, 7, '#6DAA5A', 1.8) + o(x - 4, y - 3, 3, 3, '#86C072', 0);
add('xn5lunchegg', tray5('#F7D257', rice5 + egg5(9, -24) + egg5(31, -24) + egg5(9, -7) + saus(42, -5) + green5(18, 18) + green5(36, 20)), [64, 38]);
add('xn5lunchplum', tray5('#7FB2E0', rice5 + o(-24, 0, 7, 7, '#C8394A', 2) + egg5(9, -24) + egg5(31, -24) + green5(16, 8) + saus(40, 4)), [64, 38]);
add('xn5lunchempty', b(-62, -36, 124, 72, '#F5AEC0', 14, 3) + b(-55, -29, 110, 58, '#FFFDF5', 9, 2) + L('M4-29v58', 1.8), [64, 38]);
const inari5 = (x, y) => p(`M${x - 14} ${y + 8}q-3-12 6-15q8-3 16 0q9 3 6 15q-14 5-28 0z`, '#C98A45', 2.2) + L(`M${x - 8} ${y + 1}q8-4 16 0`, 1.2, '#9A6430');
add('xn5lunchaoki', b(-62, -36, 124, 72, '#8CC78A', 14, 3) + b(-55, -29, 110, 58, '#FFFDF5', 9, 2) + inari5(-34, -12) + inari5(0, -12) + inari5(-34, 13) + inari5(0, 13) + L('M21-29v58', 1.8) + egg5(28, -22) + egg5(28, -4) + green5(38, 19), [64, 38]);
// What the notes say, in pencil, in a round and careful hand.
const pencil5 = (lines, size = 12) => b(-62, -32, 124, 66, '#FFFDF2', 2, 2.4) + many(3, i => L(`M-54 ${-10 + i * 18}h108`, .8, '#C8D4DC')) + lines.map((t, i) => say(0, -14 + i * 18 + (lines.length < 3 ? 9 : 0), size, t, '#55504C')).join('');
add('xn5obnote', pencil5(['ひとりで', 'たべないで', 'ください。']), [64, 35]);
add('xn5obnotemake', pencil5(['きょうは、', 'つくって ください。']), [64, 35]);
add('xn5obnoteplum', pencil5(['うめぼしを、', 'はなに あげないで', 'ください。'], 11), [64, 35]);
add('xn5bossplate', b(-30, -11, 60, 22, '#FFFDF5', 2, 2.2) + say(0, 5, 13, '社長 佐倉'), [31, 12]);
add('xn5obnotelast', pencil5(['はなえさんへ', 'ひとりで', 'たべないで ください。'], 11), [64, 35]);
add('xn5obslip', b(-10, -7, 20, 14, '#FFFDF2', 1, 1.6) + L('M-6-3h12M-6 2h9', 1.2, '#55504C'), [11, 8], [0, 5, 100, 0]);
// A white work glove on a white sleeve: somebody who cleans.
add('xn5glove', p('M-70-12h44v24h-44z', '#FFFFFF', 2.4) + b(-30, -15, 12, 30, '#D9DEE2', 3, 2.2) + p('M-19-12q14-4 26-3q20 0 22 5q1 4-8 4q10 1 9 6q-2 4-12 3q4 4-2 6q-14 4-35 0z', '#F4F6F7', 2.4), [72, 18]);
// The pan: an egg that's just gone in, the same egg rolled up and black, and then cut open.
const pan5 = more => L('M30-2L62-12', 6.4) + L('M32-2.600L61-11.600', 3, '#6A5140') + p('M-34-4q2 16 14 17h40q12-1 14-17z', '#3A3F48', 2.6) + o(0, -4, 34, 10, '#565D68', 2.6) + more;
const roll5 = c => b(-20, -15, 40, 14, c, 6, 2.2) + L('M-12-12q8-3 22 0', 1.4, '#6A5A50');
add('xn5panraw', pan5(p('M-26-4q4-8 22-7t28 5q0 7-22 7t-28-5z', '#FFD65C', 2) + o(-6, -5, 4, 1.6, '#FFEBA8', 0)), [64, 18]);
add('xn5panblack', pan5(roll5('#2B2626')), [64, 20]);
add('xn5pancut', pan5(at(-8, 0, .8, roll5('#2B2626')) + o(17, -7, 8, 7, '#2B2626', 2.2) + L('M13-7q4-5 8 0q-3 4-5 1', 1.4, '#7A6A60')), [64, 20]);
// A flower in a pot, a pickled plum, and the same plum between chopsticks.
add('xn5flowerpot', L('M0-22V-52', 3, '#4F8F4A') + p('M0-32q-14-2-16-12q14 0 16 12zM0-28q14-2 16-12q-14 0-16 12z', '#6DB060', 2) + [0, 72, 144, 216, 288].map(a => `<g transform="translate(0 -58) rotate(${a})">${o(0, -8, 6, 7, '#F28AA8', 2)}</g>`).join('') + o(0, -58, 5, 5, '#F7D257', 1.8) + p('M-18-24h36l-5 24h-26z', '#C9744A', 2.4) + b(-20, -28, 40, 7, '#DB8A5E', 1, 2.2) + L('M-15-28h30', 2.6, '#5A4030'), [22, 74]);
add('xn5plum', o(0, -4, 5, 4.6, '#C8394A', 1.8) + L('M-2-6q2 2 4 1', 1, '#8E2030'), [7, 10]);
add('xn5plumstick', L('M-2 14L-6-12M3 14L4-12', 3.4) + L('M-2 13L-6-11M3 13L4-11', 1.6, '#D9B07A') + o(-1, -14, 5.5, 5, '#C8394A', 1.8), [9, 20], [0, 8, 100, 0]);
// The president's room: a window, a shelf of files, and no clock.
const boss5 = () => all('#EFE6D2') + flat(-60, 96, 460, 58, '#A9743F') + many(12, i => L(`M${-50 + i * 38} 98v54`, 1.2, '#8A5A30')) + L('M-60 96H400', 2.4) + b(24, 14, 96, 64, '#FFFDF5', 1, 2.4) + flat(28, 18, 88, 56, '#C4E4F0') + L('M72 14v64', 2) + b(196, 12, 116, 72, '#8A5A30', 1, 2.6) + many(2, r => many(9, i => b(201 + i * 12, 18 + r * 34, 10, 26, ['#7FA6CC', '#C8394A', '#8CBF8A', '#E0A03C'][(i + r * 2) % 4], 0, 1.4))) + L('M196 48h116', 2.4);
SET_PLACES.xn5bossroom = wide => wide ? boss5() + floor('#B98A50') + L('M-60 168H400M-60 184H400', 1, '#9A6E3C') : near(boss5());
add('xn5bucket', p('M-15-26h30l-4 26h-22z', '#7FA6CC', 2.4) + o(0, -26, 15, 3.6, '#DCEFF8', 2) + L('M-15-26q15-22 30 0', 2) + b(-11, -19, 22, 10, '#FFFDF5', 1, 1.2) + say(0, -11.5, 6.4, 'はなえ'), [17, 40], [0, -38, 80, 0]);

// ---------- One More Day of Summer ----------
// The list, with a red ring around everything that's done. The last line is in a green pen.
const plans = ['日の出を 見る', '流しそうめん', '海を 見る', 'スイカを わる', 'しゅくだい', 'きもだめし', '花火', '星を 見る', '写真を とる'];
const summerlist = done => b(-94, -72, 188, 144, '#FFFDF2', 2, 2.6) + many(6, i => L(`M-88 ${-34 + i * 20}H88`, .8, '#C8D8E0')) + say(0, -50, 14, '夏休みに すること', '#2F5FA8') + L('M0-36V62', 1, '#C8D8E0')
  + plans.map((t, i) => { const x = i < 5 ? -88 : 6, y = -24 + (i % 5) * 20; return `<text x="${x}" y="${y}" font-size="9.5" font-weight="700" fill="${K}" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,sans-serif">${i + 1}. ${t}</text>` + (i < done ? p(`M${x - 2} ${y - 4}q0-9 40-9t42 9t-42 9t-40-9z`, 'none', 2, '#E0483C') : ''); }).join('')
  + `<text x="6" y="56" font-size="11" font-weight="700" fill="#3A8A4E" font-family="Hiragino Maru Gothic ProN,Hiragino Sans,Noto Sans JP,sans-serif">10. 言う</text>`;
for (const n of [0, 1, 2, 3, 4]) add('xn5slist' + n, summerlist(n), [95, 73]);
add('xn5spage', b(-12, -16, 24, 32, '#FFFDF2', 1, 2) + L('M-8-10h16M-8-5h7M2-5h6M-8 0h7M2 0h6M-8 5h7M2 5h6M-8 10h7', 1.2, '#55504C') + L('M2 10h5', 1.4, '#3A8A4E'), [13, 17], [0, 12, 100, 0]);
// A phone on its side with a far-off sunrise on it, a wall, and a phone with nothing much to see.
const phoneview = (sky, more) => b(-88, -50, 176, 100, '#2A2A33', 12, 3) + `<clipPath id="xn5sview"><rect x="-76" y="-43" width="152" height="86" rx="4"/></clipPath><g clip-path="url(#xn5sview)">${flat(-76, -43, 152, 86, sky)}${more}</g>` + b(-76, -43, 152, 86, 'none', 4, 1.6);
const dawncity = flat(-76, -14, 152, 30, '#FFC27A') + o(6, 6, 17, 17, '#FFF0A0', 2) + p('M-76 8h14v-14h12v20h10v-30h9v24h16v10h28v-16h10v-14h12v26h14v-8h15v26H-76z', '#8A5A78', 1.8) + flat(-76, 24, 152, 24, '#F0A066') + many(5, i => L(`M${-20 + i * 4} ${28 + i * 4}h${52 - i * 8}`, 1.6, '#FFE7A0'));
add('xn5ssunrise', phoneview('#FF9E7A', dawncity), [90, 51]);
add('xn5swall', phoneview('#CFC6B4', many(5, r => L(`M-76 ${-30 + r * 17}H76`, 1.4, '#A89C86') + many(5, i => L(`M${-70 + i * 36 + r % 2 * 18} ${-47 + r * 17}v17`, 1.4, '#A89C86'))) + p('M40-20q18-4 26 8v30h-26z', '#FFE39A', 0)), [90, 51]);
add('xn5sphonecall', b(-11, -18, 22, 36, '#2A2A33', 4, 2) + b(-8, -14, 16, 28, '#3F5F8C', 1, 1.2) + o(0, -5, 4.5, 4.5, '#FFF6E2', 1) + o(0, 7, 3.4, 3.4, '#6DB060', 1), [12, 19], [0, 9, 100, 0]);
add('xn5sphone', b(-18, -11, 36, 22, '#2A2A33', 4, 2) + b(-14, -8, 28, 16, '#FFB27A', 1, 1.2) + o(0, 2, 4, 4, '#FFF0A0', 1), [19, 12], [0, 8, 100, 0]);
// A slide for noodles made of plastic bottles, with water running down it, and what goes down.
add('xn5sslide', L('M-118-96V0M-40-70V0M40-44V0M104-22V0', 4, '#8A6A48') + many(6, i => at(-104 + i * 38, -91 + i * 12.6, 1, p('M-20-10L20 3v12L-20 2z', '#D8F0F6', 2.2) + L('M-14-3L16 7', 2.4, '#8CC8E0'), 0)) + L('M-148 0V-122h14v8', 6) + L('M-148-1V-122h14v7', 2.6, '#A7B2BC') + o(-148, -126, 5, 3, '#C8394A', 1.8) + p('M-136-116h26v22q-13 8-26 0z', '#6C9BD2', 2.4) + L('M-112-98l8 6', 4, '#8CC8E0'), [138, 118]);
add('xn5snoodle', p('M-12-3q6-9 14-4q10-3 10 4q-2 8-12 6q-10 3-12-6z', '#FFFFFF', 2) + L('M-7-2q6-4 12 0M-6 2q6-3 11 0', 1.1, '#B9B4A8'), [13, 9]);
add('xn5stub', p('M-20-18h40l-5 18h-30z', '#7FC0D8', 2.4) + o(0, -18, 20, 4.5, '#E6F6FA', 2), [21, 23]);
const bottle5 = p('M-5-26h10v5q6 3 6 9v12h-22v-12q0-6 6-9z', '#D8F0F6', 2) + b(-4, -30, 8, 5, '#F2A33C', 1, 1.6) + b(-11, -12, 22, 7, '#8CC8E0', 0, 1.4);
add('xn5sbottle', bottle5, [12, 31]);
// Eleven of them: with the one in somebody's hand, that's twelve.
add('xn5sbottles', many(5, i => at(-50 + i * 25, -14, 1, bottle5)) + many(6, i => at(-62 + i * 25, 0, 1, bottle5)), [76, 46]);
add('xn5scolander', p('M-16-10h32q-2 15-11 15h-10q-9 0-11-15z', '#C8D0D6', 2.2) + p('M-12-11q4-9 12-6q9-3 12 6z', '#FFFFFF', 1.8) + many(5, i => o(-8 + i * 4, -3, 1, 1, '#6A7480', 0)), [18, 20], [0, 4, 100, 0]);
add('xn5sbook', p('M0-13q-9-4-19-1v25q10-3 19 1z', '#FFFDF5', 2) + p('M0-13q9-4 19-1v25q-10-3-19 1z', '#FFFDF5', 2) + L('M-15-7q6-1 11 1M-15-2q6-1 11 1M-15 3q6-1 11 1M4-6q6-2 11-1M4-1q6-2 11-1M4 4q6-2 11-1', 1, '#8A8F98') + L('M-20 13q11-3 20 1q9-4 20-1', 3, '#C4705A'), [22, 18], [0, 10, 100, 0]);
add('xn5sroof', b(-44, -50, 88, 50, '#F4EBDD', 0, 2.4) + p('M-56-48l24-36h64l24 36z', '#2F8FE0', 2.6) + L('M-40-58h80M-34-68h68', 1.6, '#1F6AB0') + b(-30, -36, 22, 20, '#C4E6F2', 1, 2) + b(8, -36, 22, 20, '#C4E6F2', 1, 2), [58, 86]);
// The long steps, and the top of them: roofs, two tall buildings, and a piece of sea as wide as a thumb.
const steps5 = (sign = 1) => all('#BFE3F2') + p('M-60 60q60-50 130-20t120-20t220 30v160H-60z', '#8FC47E', 2) + many(12, i => b(120 - i * 9, 20 + i * 12, 90 + i * 18, 13, i % 2 ? '#CFC8BC' : '#DAD4C8', 0, 1.8)) + L('M108 20L2 152M222 20L328 152', 3, '#8C9AA4') + (sign ? b(20, 62, 62, 20, '#3F7FB0', 2, 2.2) + L('M51 82v74', 4, '#8C9AA4') + say(51, 76, 11, '海見坂', '#FFFFFF') : '');
SET_PLACES.xn5ssteps = wide => wide ? steps5() + floor('#C9C2B4') + L('M-60 172H400', 1, '#A9A196') : near(steps5(0));
SET_PLACES.xn5shalfway = () => steps5(0) + floor('#CFC8BC') + L('M-60 163H400M-60 178H400M-60 192H400', 1.8);
const town5 = () => all('#A9DCF2') + o(292, 22, 15, 15, '#FFE58A', 2) + p('M20 30q10-14 26-6q14-10 24 4q12 2 8 10H16q-6-4 4-8z', '#FFFFFF', 1.8) + flat(-60, 92, 460, 60, '#9CCB8A') + b(150, 78, 26, 15, '#2F7FC0', 0, 1.6) + L('M152 82h9M163 86h10', 1.4, '#CFEAF8')
  + many(11, i => b(-50 + i * 41, 106 + (i * 7) % 12, 34, 40, ['#F4E2C0', '#F0CDB8', '#DCE6E8', '#F6EBCB'][i % 4], 1, 1.8) + p(`M${-54 + i * 41} ${107 + (i * 7) % 12}l21-13l21 13z`, ['#C4705A', '#6C88A8', '#8C9460', '#B98050'][i % 4], 1.8)) + b(104, 28, 46, 120, '#E6E0D4', 1, 2.4) + b(176, 36, 50, 112, '#D4DCE2', 1, 2.4) + many(18, i => b(110 + (i % 3) * 13, 36 + Math.floor(i / 3) * 16, 8, 9, '#8CB4CC', 0, 1.2)) + many(18, i => b(182 + (i % 3) * 14, 44 + Math.floor(i / 3) * 15, 9, 8, '#8CB4CC', 0, 1.2)) + L('M-60 140H400', 3.4, '#6B7480') + many(16, i => L(`M${-56 + i * 30} 128v24`, 3, '#6B7480')) + L('M-60 128H400', 3.4, '#6B7480');
SET_PLACES.xn5stop = wide => wide ? town5() + floor('#CFC8BC') + L('M-60 172H400M40 152l-20 50M170 152v50M300 152l20 50', 1, '#A9A196') : near(town5());
// What you can see between the buildings, close up.
SET_PLACES.xn5ssea = () => all('#CFEBF6') + flat(-60, 112, 460, 14, '#4F97CC') + L('M-60 112H400', 1.4, '#3A78A8') + flat(-60, 126, 460, 100, '#B9D3B4') + many(14, i => b(66 + (i * 29) % 190, 132 + (i * 13) % 50, 20, 14, ['#F4E2C0', '#F0CDB8', '#DCE6E8'][i % 3], 1, 1.2) + p(`M${63 + (i * 29) % 190} ${133 + (i * 13) % 50}l13-8l13 8z`, ['#C4705A', '#6C88A8', '#8C9460'][i % 3], 1.2)) + b(-60, -60, 146, 280, '#E6E0D4', 0, 3) + b(254, -60, 146, 280, '#D4DCE2', 0, 3) + many(8, i => b(-4 + (i % 2) * 42, 8 + Math.floor(i / 2) * 48, 28, 32, '#8CB4CC', 1, 2) + b(266 + (i % 2) * 42, 20 + Math.floor(i / 2) * 48, 28, 32, '#8CB4CC', 1, 2));
// A truck for moving house, and a street with Akari's home on it.
add('xn5struck', b(-70, -66, 92, 54, '#F4F6F8', 3, 2.8) + say(-24, -35, 13, 'ひっこし', '#2F7FC0') + L('M-60-24h72', 3, '#F2A33C') + p('M22-48h26q10 0 14 12l6 14v10h-46z', '#5B8FC9', 2.8) + p('M30-42h16q6 0 9 9l2 6h-27z', '#D8F0F6', 2) + [-46, 46].map(x => o(x, -10, 11, 11, '#3A3A44', 2.4) + o(x, -10, 4, 4, '#D4DCE2', 1.6)).join(''), [72, 68]);
// A whole watermelon, one that's been hit, a stick, and a cloth over somebody's eyes.
const stripes = many(5, i => L(`M${-20 + i * 10}-38q${-6 + i * 3} 18 0 36`, 3, '#2F6B3A'));
add('xn5smelon', o(0, -20, 27, 21, '#5FAE5A', 2.6) + stripes + L('M0-41q2-6 8-6', 2.4, '#7A5A38'), [28, 48]);
add('xn5smelonopen', p('M-34-2q-12-26 8-36l12 10l-4 9l9 6l-6 7l6 6z', '#5FAE5A', 2.6) + p('M-24-30l10 8l-4 9l9 6l-6 5q-16-4-9-28z', '#F0584E', 1.6) + p('M34-2q12-26-8-36l-12 10l4 9l-9 6l6 7l-6 6z', '#5FAE5A', 2.6) + p('M24-30l-10 8l4 9l-9 6l6 5q16-4 9-28z', '#F0584E', 1.6) + [[-20, -18], [-17, -9], [20, -18], [17, -9]].map(([x, y]) => o(x, y, 1.4, 2, K, 0)).join(''), [44, 40]);
const pole = turn => `<g transform="rotate(${turn})">${L('M0 10V-62', 6.4) + L('M0 9V-61', 3, '#D9B07A')}</g>`; // held across the body, clear of the face
add('xn5sstick', pole(62), [6, 9], [0, 0, 100, 0]);
add('xn5sstickdown', pole(112), [6, 9], [0, 0, 100, 0]);
add('xn5sphback', b(-8, -16, 16, 32, '#33415F', 4, 2) + o(-3, -10, 2.2, 2.2, '#8C9AA4', 1), [9, 17], [0, 8, 100, 0]);
add('xn5sblank', p('M0-16q-14-7-30-3v36q16-4 30 3z', '#FFFFFF', 2.2) + p('M0-16q14-7 30-3v36q-16-4-30 3z', '#FFFFFF', 2.2), [32, 22], [0, 14, 100, 0]);
add('xn5sblind', b(-29, -7, 58, 14, '#F4F1EA', 4, 2.2) + L('M-22-1h44', 1, '#B9B4A8'), [30, 8]);
add('xn5sbucket', p('M-15-24h30l-4 24h-22z', '#F0A03C', 2.4) + o(0, -24, 15, 3.6, '#B8701E', 2), [17, 28]);

// ---------- Mike's Lunch ----------
// The fish shop by the harbor, the tall counter somebody stands behind, and the sea wall.
const shopfront = () => all('#CFE8F2') + b(-60, -10, 460, 170, '#F3EAD6', 0, 0) + b(-10, 62, 360, 90, '#7D96A8', 0, 2.4) + many(4, i => b(4 + i * 86, 70, 74, 82, '#93ADBE', 2, 1.8)) + b(8, 4, 112, 26, '#2F6FA8', 3, 2.4) + say(64, 22, 16, '魚屋', '#FFFFFF')
  + p('M-14 36h368l16 24h-400z', '#FFFDF2', 2.4) + many(7, i => p(`M${-14 + i * 54} 36h27l${1 + i * .4} 24h-28z`, '#3F8AC0', 1.4)) + p('M-30 60h400v6q-10 7-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0t-20 0z', '#FFFDF2', 2);
SET_PLACES.xn5mshop = wide => wide ? shopfront() + floor('#C4BEB2') + L('M-60 174H400M30 152l-16 50M170 152v50M310 152l16 50', 1, '#A39C8E') : near(shopfront());
const seawall = () => all('#BFE4F4') + p('M34 34q10-14 26-6q14-10 24 4q12 2 8 10H30q-6-4 4-8z', '#FFFFFF', 1.8) + p('M236 24q8-11 20-5q11-8 19 3q10 2 6 8h-48q-4-3 3-6z', '#FFFFFF', 1.8) + flat(-60, 84, 460, 70, '#4C9CC8') + L('M-60 84H400', 2) + many(9, i => L(`M${-30 + i * 44} ${94 + (i * 13) % 26}h20`, 2, '#A8D8EC')) + b(266, 48, 12, 38, '#F4F4F0', 0, 2) + b(266, 58, 12, 9, '#E0584E', 0, 1.6) + p('M264 48h16l-8-9z', '#E0584E', 1.8) + p('M252 86q20-10 40 0z', '#A39C8E', 1.8) + b(-60, 118, 460, 36, '#D0CABC', 0, 2.4) + L('M-60 128H400', 1.4, '#A39C8E') + many(6, i => L(`M${-10 + i * 76} 128v24`, 1.4, '#A39C8E'));
SET_PLACES.xn5mharbor = wide => wide ? seawall() + floor('#BDB6A8') + L('M-60 176H400', 1, '#9A9384') : near(seawall());
const fishy = (x, y, c = '#8FB3C8') => at(x, y, 1, p('M-15 0q12-10 26 0l8-6v12l-8-6q-14 10-26 0z', c, 1.8) + o(-7, -1.4, 1.3, 1.3, K, 0) + L('M-2-4q3 4 0 8', 1, '#5F8499'), 0);
const counter = n => b(-78, -84, 156, 84, '#5B8FB8', 2, 2.8) + b(-70, -72, 140, 60, '#6FA3CA', 1, 1.8) + b(-84, -96, 168, 16, '#EAF6FA', 3, 2.6) + L('M-76-88l10-4M-40-86l12-5M6-87l10-4M48-86l12-5', 1.4, '#B4D6E2') + many(n, i => fishy((n === 1 ? 0 : -58 + i * 23), -98)) + b(-24, -58, 48, 24, '#FFFDF2', 1, 2) + say(0, -41, 13, '百円', '#C8394A'); // down to the ground, so nobody's feet show
for (const n of [0, 1, 6]) add('xn5mcounter' + n, counter(n), [86, 110]);
add('xn5mfish', fishy(0, 0), [21, 9], [-13, 0, 100, 0]);
add('xn5mfishhalf', p('M-15 0q7-7 14-6.400v12.800q-7 1-14-6.400z', '#8FB3C8', 1.8) + o(-7, -1.4, 1.3, 1.3, K, 0) + L('M-1-6l3 3l-3 3l3 3l-3 3', 1.6, '#F2C9B8'), [17, 9], [-11, 0, 100, 0]);
add('xn5mpack', p('M14-3l10-6v5l6 4l-6 4v5l-10-6z', '#8FB3C8', 1.8) + p('M-20-8q17-4 34 2l3 6l-3 6q-17 6-34 2q-4-8 0-16z', '#FFFDF2', 2) + L('M-16-4q8-2 14-1M2 5q6 0 9-2', 1, '#B9B4A8') + L('M-9-9.500v19M5-8.500v17', 1.8, '#C8394A'), [31, 11], [-14, 0, 100, 0]); // a fish in white paper, tied with red string, the tail sticking out
add('xn5mcoin', o(0, 0, 8, 8, '#D8DCE0', 2) + say(0, 3, 7, '100', '#4A4F58'), [10, 10], [-3, 0, 100, 0]);
add('xn5mapron', p('M-9-9h18v6q5 2 5 7v6q-14 4-28 0v-6q0-5 5-7z', '#3F8AC0', 1.8) + L('M-9-9l-3-5M9-9l3-5', 1.6, '#3F8AC0') + b(-5, 2, 10, 6, '#FFFDF2', 1, 1.2), [16, 16]);
add('xn5mcrate', b(-26, -26, 52, 26, '#D2A468', 1, 2.4) + L('M-26-17h52M-26-9h52', 1.6, '#A87840') + L('M-18-26v26M18-26v26', 2, '#A87840'), [28, 28]);
add('xn5mtag', b(-15, -8, 30, 16, '#FFFDF2', 2, 2) + say(0, 4.5, 11, '百円', '#C8394A'), [17, 10], [0, 4, 100, 0]);
add('xn5mbowl', p('M-17-9h34q-2 9-9 9h-16q-7 0-9-9z', '#E8A04C', 2.2) + o(0, -9, 17, 4, '#FFF4DC', 1.8), [19, 15]);
add('xn5mboatup', p('M-76-14q76-54 152 0l-12 14h-128z', '#7FA9C4', 2.8) + L('M-64-12q64-34 128 0M-40-26v22M0-34v32M40-26v22', 1.8, '#4F7A96') + p('M-20-2q20-22 40 0z', '#3A3A44', 2), [80, 44]);
add('xn5mcap', p('M-14 0q0-12 14-12t14 12z', '#3E5C8A', 2) + p('M-16 0h32q2 5-4 5h-24q-6 0-4-5z', '#2A3E60', 2) + o(0, -5, 3, 3, '#F2C14E', 1.2), [18, 14]);
add('xn5mclock', o(0, 0, 17, 17, '#FFFDF2', 2.8) + L('M0-13v2M0 11v2M-13 0h2M11 0h2', 1.6, '#8A8F98') + L('M0 0l3.400-7.300', 2.8) + L('M0 0l-10-5.800', 2) + o(0, 0, 1.6, 1.6, K, 0), [19, 19]); // ten to one
add('xn5mbooktail', p('M8 4l12-7v6l7 2l-8 3l2 7z', '#8FB3C8', 2) + b(-11, -14, 22, 28, '#4C86C6', 2, 2.2) + L('M-7-14v28', 1.8, '#2F5E96') + b(-3, -8, 10, 6, '#FFFDF2', 1, 1.2), [28, 16], [-6, 2, 100, 0]);
// The corridor of the old school, and the president's door, shut.
const oldhall = () => all('#F3EAD2') + b(-60, 96, 460, 60, '#C9995F', 0, 2.2) + many(20, i => L(`M${-40 + i * 22} 98v54`, 1, '#A87840')) + many(2, i => b(20 + i * 104, 24, 84, 58, '#FFFFFF', 2, 2.4) + b(25 + i * 104, 29, 35, 48, '#C4E6F2', 0, 1.6) + b(64 + i * 104, 29, 35, 48, '#C4E6F2', 0, 1.6)) + L('M-60 10H400', 1.6, '#C9B48E') + b(60, 0, 90, 7, '#FFF9DC', 2, 1.8) + b(220, 0, 90, 7, '#FFF9DC', 2, 1.8);
SET_PLACES.xn5oldhall = wide => wide ? oldhall() + floor('#D8AC72') + L('M-60 170H400M-60 186H400M40 152l-14 50M170 152v50M300 152l14 50', 1, '#B98A50') : near(oldhall());
add('xn5bossdoor', b(-42, -150, 84, 152, '#A8703C', 1, 2.8) + b(-35, -143, 70, 143, '#D39A5C', 1, 2.2) + b(-26, -84, 52, 34, '#C2864A', 2, 1.8) + b(-26, -42, 52, 34, '#C2864A', 2, 1.8) + o(-27, -66, 4, 4, '#F2C94C', 2), [44, 152]);
// A quiet street of houses, where somebody is moving out.
const home5 = (x, wall, roof, door) => b(x, 62, 96, 92, wall, 0, 2.4) + p(`M${x - 9} 64l20-32h74l20 32z`, roof, 2.6) + b(x + 12, 78, 30, 24, '#C4E6F2', 1, 2) + L(`M${x + 27} 78v24`, 1.6) + b(x + 58, 92, 26, 62, door, 1, 2.2) + o(x + 63, 124, 2, 2, '#F2C94C', 1) + b(x + 46, 100, 9, 6, '#FFFDF2', 1, 1.4);
const lane5 = () => all('#CDE9F6') + p('M-60 110q90-40 200-18t260-10v80H-60z', '#9CCB84', 2) + home5(-34, '#F3E6CC', '#5F7FA8', '#A8703C') + home5(92, '#EFD9CF', '#B0614A', '#6F8F7A') + home5(218, '#E6E9E4', '#7A6A8C', '#A8703C') + L('M-60 14Q60 30 170 16T400 20', 1.4, '#6A6A78') + b(78, 8, 6, 146, '#B9B4AC', 0, 2);
SET_PLACES.xn5slane = wide => wide ? lane5() + floor('#BDB8B0') + L('M-60 166H400', 2, '#F4F4F0') : near(lane5());

// The Quiet Drum: a neighborhood hall, the big drum, two small ones.
const skin5 = (r, more = '', skin = '#F2E0B8') => o(0, 0, r, r, '#7A3B22', 2.8) + o(0, 0, r * .86, r * .86, skin, 2) + many(20, i => { const a = i * Math.PI / 10; return o(Math.round(Math.cos(a) * r * 9.3) / 10, Math.round(Math.sin(a) * r * 9.3) / 10, r > 30 ? 1.9 : 1.2, r > 30 ? 1.9 : 1.2, '#D9B25A', .8); }) + o(0, 0, r * .3, r * .3, 'none', 1, '#DCCBA6') + more;
const stand5 = p('M-46 0l10-22h12l-4 22zM46 0l-10-22h-12l4 22z', '#8A5A30', 2.4) + b(-44, -26, 88, 9, '#A9743F', 1, 2.4);
add('xn5tbig', stand5 + at(0, -76, 1, skin5(54)), [56, 132]);
add('xn5tbigtear', stand5 + at(0, -76, 1, skin5(54, p('M-37 20l4-4l2 3l5-2l-1 5l4 3l-5 1l-1 4l-4-3l-4 2l1-5z', '#3E2316', 1.2))), [56, 132]);
add('xn5tbignew', stand5 + at(0, -76, 1, skin5(54, '', '#FFFEFA')), [56, 132]);
add('xn5tsmall', L('M-18 0L14-44M18 0L-14-44', 5) + L('M-18 0L14-44M18 0L-14-44', 2.6, '#A9743F') + p('M-22-62q22 7 44 0q7 13 0 26q-22 7-44 0q-7-13 0-26z', '#7A3B22', 2.4) + o(0, -61, 22, 6, '#F2E0B8', 2.2) + many(7, i => o(-18 + i * 6, -52.500 + (i % 6 ? 1.5 : 0), 1.1, 1.1, '#D9B25A', .7)), [26, 70]);
add('xn5tsmallnew', L('M-18 0L14-44M18 0L-14-44', 5) + L('M-18 0L14-44M18 0L-14-44', 2.6, '#A9743F') + p('M-22-62q22 7 44 0q7 13 0 26q-22 7-44 0q-7-13 0-26z', '#7A3B22', 2.4) + o(0, -61, 22, 6, '#FFFEFA', 2.2) + many(7, i => o(-18 + i * 6, -52.500 + (i % 6 ? 1.5 : 0), 1.1, 1.1, '#D9B25A', .7)), [26, 70]);
add('xn5tstick', b(-3, -30, 6, 40, '#E8C78E', 3, 2), [5, 32], [0, 2, 100, 0]);
add('xn5tnote', L('M-2 6v-24l16-4v24', 2.4) + o(-6, 6, 5, 4, '#332C38', 1) + o(10, 2, 5, 4, '#332C38', 1), [16, 24]);
add('xn5thum', L('M-44-34q-12 34 0 68M-56-44q-16 44 0 88M44-34q12 34 0 68M56-44q16 44 0 88', 2.2, '#9FB4D8'), [66, 90]);
const hall5 = () => all('#EADFC8') + flat(-60, 0, 460, 12, '#B98A50') + many(4, i => b(-38 + i * 116, 26, 74, 58, '#FFFDF5', 1, 2.4) + b(-34 + i * 116, 30, 66, 50, '#C9E4F2', 1, 1.4) + L(`M${-1 + i * 116} 30v50M${-34 + i * 116} 55h66`, 1.6)) + flat(-60, 112, 460, 40, '#C99F66') + L('M-60 112H400', 2.2) + many(11, i => L(`M${-50 + i * 42} 113v38`, 1, '#A87840'));
SET_PLACES.xn5thall = wide => wide ? hall5() + floor('#D8B47C') + L('M-60 166H400M-60 182H400', 1, '#B98A50') : near(hall5());
add('xn5tbottle', b(-7, -30, 14, 30, '#4C86C6', 4, 2.2) + b(-5, -37, 10, 8, '#2F5E96', 2, 2) + L('M-7-20h14', 1.4, '#CFE3F5'), [10, 40]);
add('xn5tpillow', p('M-36-2q-6-10 0-20q36-7 72 0q6 10 0 20q-36 6-72 0z', '#CFE3F5', 2.4) + L('M-28-17q28-4 56 0M-28-6q28 4 56 0', 1.2, '#8FB0CF'), [42, 28]);
add('xn5tpot', p('M-30 0l4-28q26-10 52 0l4 28q-30 5-60 0z', '#C9CFD6', 2.6) + o(0, -30, 26, 6, '#DDE2E7', 2.2) + L('M-29-8h-9v-7h9M29-8h9v-7h-9', 2.6), [38, 36, 0, -24]); // a pot, upside down
const ring5 = b(-56, -60, 112, 60, '#7A3B22', 8, 2.8) + o(0, -60, 56, 15, '#7A3B22', 2.8) + o(0, -60, 47, 11, '#3E2316', 2) + many(9, i => o(-50 + i * 12.5, -43 + Math.abs(4 - i) * -1.2, 1.9, 1.9, '#D9B25A', .8));
add('xn5topen', ring5, [60, 80]); // the big drum on its back, with the skin off
add('xn5tskin', o(0, -8, 48, 12, '#F3E4C4', 2.4) + L('M28-14l-6 5l4 2l-5 5', 1.8), [52, 24]);
const inside5 = more => all('#9A6A3E') + many(9, i => L(`M-60 ${12 + i * 24}q115 ${i % 2 ? 7 : -7} 230 0t230 0`, 1.2, '#7E5230')) + more;
const old5 = (x, y, t, z = 15, f = '#3A2416') => [...t].map((c, i) => c === ' ' ? '' : say(x, y + i * z * 1.16, z, c === 'ー' ? '｜' : c, f, 'style="font-weight:500"')).join('');
const olds5 = old5(308, 34, 'すぎ 大一', 14, '#5A3A22') + old5(276, 30, 'おの きく', 14, '#5A3A22') + old5(244, 36, 'まつだ 正', 14, '#543520');
SET_PLACES.xn5tinside = () => inside5(olds5 + old5(190, 24, 'ふじた ちえ 十さい', 15.5, '#2A1810') + old5(156, 44, 'こわいです。', 15.5, '#2A1810'));
SET_PLACES.xn5tinsidenew = () => inside5(olds5 + old5(206, 26, 'ふじた ちえ 十さい', 15, '#2A1810') + old5(176, 44, 'こわいです。', 15, '#2A1810') + old5(122, 30, 'ひびき 十さい', 19, '#1E1E26') + old5(84, 50, 'きいています。', 19, '#1E1E26'));
const shop5 = () => all('#E2D2B4') + flat(-60, 0, 460, 14, '#8A5A30') + many(3, i => b(-30 + i * 130, 34, 104, 6, '#A9743F', 1, 2) + o(-6 + i * 130, 20, 15, 13, '#7A3B22', 2) + o(-6 + i * 130, 20, 11, 9.5, '#FBF1DC', 1.4) + o(38 + i * 130, 22, 12, 11, '#7A3B22', 2) + o(38 + i * 130, 22, 9, 8, '#FBF1DC', 1.4)) + many(5, i => L(`M${-14 + i * 22} 58v${26 + i % 2 * 8}`, 3.4, '#8A5A30') + b(-20 + i * 22, 54, 12, 9, '#6A7078', 1, 1.6)) + b(210, 56, 84, 50, '#FFFDF5', 1, 2.4) + b(215, 61, 74, 40, '#C9E4F2', 1, 1.4) + L('M252 61v40', 1.6) + flat(-60, 132, 460, 20, '#B98A50') + L('M-60 132H400', 2);
SET_PLACES.xn5tworkshop = wide => wide ? shop5() + floor('#CDB48A') + L('M-60 170H400', 1, '#A88C60') : near(shop5());
const river5 = () => all('#CFE8F4') + o(70, 30, 34, 9, '#FFFFFF', 0) + o(96, 26, 22, 9, '#FFFFFF', 0) + p('M-60 86q60-26 130-10q70-30 150-6q80-20 180 8v20H-60z', '#9CC48A', 1.8) + many(6, i => b(6 + i * 58, 74 - i % 3 * 4, 18, 16, '#F3EAD8', 1, 1.4) + p(`M${3 + i * 58} ${75 - i % 3 * 4}l12-9l12 9z`, '#B5654A', 1.4)) + flat(-60, 96, 460, 44, '#7FB9D6') + L('M-60 96H400', 1.8) + many(9, i => L(`M${-30 + i * 46} ${106 + i % 3 * 10}h18`, 1.6, '#CFE8F4')) + p('M-60 140q230-9 460 0v20H-60z', '#8DBB72', 2);
SET_PLACES.xn5triver = wide => wide ? river5() + p('M-60 152H400V260H-60z', '#A3CC84', 0) + many(14, i => L(`M${-20 + i * 29} ${166 + i % 3 * 11}l3-7l3 7`, 1.4, '#6E9E56')) : near(river5());
const lamps5 = y => L(`M-60 ${y}q57 16 115 0t115 0t115 0t115 0`, 1.8) + many(12, i => { const x = -34 + i * 36, d = y + 5 + [3, 7, 4][i % 3]; return b(x - 3.5, d - 2, 7, 3, '#332C38', 0, 0) + o(x, d + 9, 8, 9, i % 2 ? '#F0604D' : '#FFE6A0', 1.8) + L(`M${x - 7} ${d + 6}h14M${x - 7} ${d + 12}h14`, .9, i % 2 ? '#B93C30' : '#D9A83C'); });
const fest5 = () => all('#27305C') + many(14, i => o(-40 + i * 31, 6 + i * 13 % 21, 1, 1, '#FFF6D0', 0)) + many(3, i => { const x = -34 + i * 148, c = ['#F0604D', '#3F8AC0', '#F4B93C'][i]; return b(x, 84, 104, 68, '#6A4A34', 1, 2) + b(x + 4, 86, 96, 30, '#FFE9B0', 0, 1.4) + many(6, j => p(`M${x - 4 + j * 19} 62h19v18q-9.500 8-19 0z`, j % 2 ? '#FFFDF5' : c, 1.8)) + b(x - 4, 116, 112, 8, '#A9743F', 1, 2); }) + lamps5(26);
SET_PLACES.xn5tstreet = wide => wide ? fest5() + floor('#8A8078') + L('M-60 172H400', 1, '#6E655E') : near(fest5());
add('xn5tbase', b(-146, -22, 292, 22, '#B98A50', 1, 2.6) + L('M-146-14h292', 1.4, '#8A5A30') + many(14, i => p(`M${-146 + i * 20.857} -22h20.857v8q-10.400 6-20.857 0z`, i % 2 ? '#FFFDF5' : '#F0604D', 1.4)), [150, 28]);
add('xn5tcrowd', many(7, i => { const x = -138 + i * 46, h = 44 + i % 3 * 7; return p(`M${x - 21} 0v-${h - 20}q21-16 42 0v${h - 20}z`, ['#3F6EA8', '#C8596A', '#5E8A5A', '#8A6AA8', '#C98A3C'][i % 5], 2.2) + o(x, -h, 14, 15, ['#3A2A26', '#6A4630', '#2A2630', '#A9A6AE'][i % 4], 2.2); }), [170, 74]); // seen from behind
SET_PLACES.xn5tedge = () => all('#D8B47C') + o(280, 50, 236, 210, '#7A3B22', 4) + o(280, 50, 204, 180, '#F2E0B8', 3) + many(14, i => { const a = 1.5 + i * .17; return o(Math.round(280 + Math.cos(a) * 220), Math.round(50 + Math.sin(a) * 195), 7, 7, '#D9B25A', 2); }) + p('M134 122l12-13l7 8l15-7l-2 14l15 8l-16 4l-2 14l-13-9l-14 6l3-14z', '#3E2316', 2.4) + L('M134 122l-9-3M168 110l6-7M181 132l9 1M152 145l-3 8', 1.6, '#B79A68');
Object.assign(SET_HOLDS, { xn5tray: 'level', xn5keytag: 'level' });
// The Sounds of Room 405
const rdoor5 = (x, n, w = 62, h = 118, c = '#7C9A92', who = '') => b(x - w / 2 - 5, 152 - h - 5, w + 10, h + 5, '#CFC6B8', 1, 2.4) + b(x - w / 2, 152 - h, w, h, c, 1, 2.4) + o(x + w / 2 - 9, 96, 3.4, 3.4, '#E0D6C0', 1.8) + b(x - 15, 48, 30, 14, '#FFFDF5', 2, 1.8) + say(x, 59, 11, n) + b(x - 15, 65, 30, 12, '#FFFDF5', 2, 1.6) + (who ? say(x, 74.5, 9.5, who) : L(`M${x - 9} 71h18`, 1.6, '#B8B0A4')) + b(x - 14, 100, 24, 5, '#5F7B74', 1, 1.4) + b(x + w / 2 + 10, 84, 9, 13, '#F4EFE4', 2, 1.8) + o(x + w / 2 + 14.5, 90, 2, 2, '#8A8078', 1);
const rhall5 = () => all('#EFE7D8') + flat(-60, 0, 460, 12, '#D8CDBA') + many(3, i => b(4 + i * 150, 4, 46, 7, '#FFFBE6', 3, 1.6)) + rdoor5(-12, '403') + rdoor5(118, '404') + rdoor5(252, '405', 62, 118, '#7C9A92', '音羽') + L('M-60 152H400', 2);
SET_PLACES.xn5rhall = wide => wide ? rhall5() + floor('#B9AFA0') + L('M-60 168H400', 1, '#A09686') : near(rhall5());
const rentry5 = () => all('#F1EADC') + b(8, 26, 84, 62, '#B98050', 2, 2.6) + b(13, 31, 74, 52, '#D9B98A', 0, 1.4) + b(20, 38, 26, 34, '#FFFDF5', 0, 1.4) + L('M24 46h18M24 53h18M24 60h12', 1.4, '#8A8078') + b(54, 38, 26, 20, '#FFF1B8', 0, 1.4) + L('M58 45h18M58 51h12', 1.4, '#8A8078') + b(112, 48, 62, 44, '#C9E4F2', 1, 2.4) + b(106, 92, 74, 7, '#B98050', 1, 2.2) + b(122, 30, 42, 14, '#FFFDF5', 2, 1.8) + say(143, 41, 10, '管理人') + b(206, 36, 64, 116, '#C7CDD4', 1, 2.6) + L('M238 36V152', 2) + b(276, 88, 9, 18, '#F4EFE4', 2, 1.8) + o(280.5, 97, 2.4, 2.4, '#F0A04D', 1.2) + b(224, 20, 28, 12, '#332C38', 2, 1.6) + say(238, 30, 10, '1', '#FFC95C') + b(302, 24, 90, 128, '#DDF0F7', 1, 2.6) + L('M346 24V152', 2) + L('M-60 152H400', 2);
SET_PLACES.xn5rentry = wide => wide ? rentry5() + floor('#CFC4B2') + p('M296 152h104v16h-72z', '#B5AA98', 1.8) : near(rentry5());
const rroom5 = () => all('#DCE3F0') + b(28, 26, 76, 62, '#1F2A5A', 1, 2.6) + o(82, 44, 8, 8, '#FFF0B8', 0) + L('M66 26v62M28 57h76', 2.2) + p('M22 22h16v72q-10 2-16 0zM94 22h16v72q-8 2-16 0z', '#F2B8C6', 2) + b(236, 60, 70, 6, '#B98050', 1, 2) + many(6, i => b(242 + i * 9, 38 + i % 2 * 4, 8, 22 - i % 2 * 4, ['#F0604D', '#5B8DB8', '#F4B93C', '#7BAE7F'][i % 4], 1, 1.4)) + b(150, 30, 54, 40, '#FFFDF5', 1, 2) + p('M160 62l12-16l9 10l7-8l10 14z', '#9CC48A', 1.4) + L('M-60 152H400', 2);
SET_PLACES.xn5rroom = wide => wide ? rroom5() + floor('#D9B98A') : near(rroom5());
const rboard5 = s => all('#B98050') + b(14, 10, 312, 180, '#D9B98A', 2, 3) + `<g transform="rotate(-2 170 100)">` + b(54, 30, 232, 140, '#FFFDF5', 1, 2.6) + o(170, 38, 5, 5, '#E4574D', 1.8) + s + '</g>';
SET_PLACES.xn5rboard1 = () => rboard5(say(170, 82, 24, '四百五ごうしつに') + say(170, 124, 28, 'うまが います？'));
SET_PLACES.xn5rboard2 = () => rboard5(say(170, 82, 24, '四百五ごうしつに') + say(160, 124, 28, 'うまが います') + L('M258 102l14 24M274 100l-18 26', 3, '#E4574D') + say(266, 124, 26, '？', '#B8B0A4'));
SET_PLACES.xn5rdoorlow = () => all('#7C9A92') + flat(-60, 112, 460, 14, '#FFE9A8') + L('M-60 112H400', 3) + flat(-60, 126, 460, 200, '#B9AFA0') + L('M-60 126H400', 3) + b(40, -40, 260, 120, '#739089', 2, 2);
const rbowl5 = (x, y) => p(`M${x - 34} ${y}q4-44 34-44q30 0 34 44z`, '#A9683A', 2.8) + b(x - 13, y - 50, 26, 8, '#8A5230', 2, 2.4) + L(`M${x - 22} ${y - 10}q4-18 14-24`, 2, '#C98A55');
SET_PLACES.xn5rtable = () => all('#2B2A40') + flat(-60, 128, 460, 120, '#6B4A3A') + L('M-60 128H400', 3) + p('M262-60l-50 188h150z', '#FFE9A8', 0) .replace('fill=', 'opacity=".16" fill=') + rbowl5(112, 148) + rbowl5(196, 148) + p('M256 149q0-13 12-14q13 1 13 14q-12 4-25 0z', '#F08A3C', 2.4) + p('M268 136q-15-6-15-22q11 3 14 13q1-15 9-20q7 12-2 28z', '#7BAE5F', 2.2);
add('xn5rcarrot', p('M-4-26q10-4 12 4q0 12-8 25q-8-14-8-25q0-4 4-4z', '#F08A3C', 2.2) + L('M-3-16h5M-1-9h5', 1.2, '#C9642A') + p('M0-26q-9-5-7-15q6 3 7 9q0-9 5-12q5 8-1 18z', '#7BAE5F', 1.8), [14, 46], [0, -14, 60, 0]);
add('xn5rcarrotflat', `<g transform="translate(-14 -7) rotate(-78)">${p('M-4-26q10-4 12 4q0 12-8 25q-8-14-8-25q0-4 4-4z', '#F08A3C', 2.2) + L('M-3-16h5M-1-9h5', 1.2, '#C9642A') + p('M0-26q-9-5-7-15q6 3 7 9q0-9 5-12q5 8-1 18z', '#7BAE5F', 1.8)}</g>`, [30, 18]);
add('xn5rbook', b(-13, -34, 26, 34, '#F4B93C', 2, 2.4) + b(-8, -28, 16, 9, '#FFFDF5', 1, 1.4) + say(0, -21, 7, 'おと') + L('M-13-6h26', 1.4, '#C98A2A'), [16, 38], [0, -12, 70, 0]);
add('xn5rhorse', o(0, -62, 66, 48, '#FFFFFF', 2.6) + o(-46, -14, 8, 6, '#FFFFFF', 2.2) + o(-58, -3, 4, 3, '#FFFFFF', 2) + b(-30, -98, 60, 76, '#C7CDD4', 1, 2.2) + b(-24, -92, 48, 70, '#FFF6E2', 0, 1.8) + p('M-16-22v-26q0-8 8-8h10l4-16q2-8 10-8l8 9l-4 5l-6-1l-1 24v21h-6v-14h-13v14z', '#B5794A', 2) + p('M6-56l4-18l5-6l-9 2q-6 6-6 20z', '#5A3A26', 1.4) + o(15, -74, 1.4, 1.4, '#2A2433', 0), [70, 112]); // somebody imagines a horse in a lift
Object.assign(SET_HOLDS, { xn5rcarrot: 'level', xn5rbook: 'flat' });
add('xn5rmikan', o(0, -11, 13, 11, '#F39A3C', 2.4) + o(-4, -13, 1, 1, '#D97C22', 0) + o(5, -8, 1, 1, '#D97C22', 0) + o(1, -6, 1, 1, '#D97C22', 0) + p('M0-21q5-6 10-3q-3 5-10 3z', '#7BAE5F', 1.8), [16, 26], [0, -10, 60, 0]);
add('xn5rslipper', p('M-22-3q-2-7 8-9q12-3 24 0q12 2 12 7q0 5-10 5h-26q-8 0-8-3z', '#C98A5A', 2.4) + p('M2-13q13-3 19 5q2 7-8 7q-10 0-13-4z', '#F2B8C6', 2.2), [24, 16]);
Object.assign(SET_HOLDS, { xn5rmikan: 'level' });
const COATS5 = ['#3F6EA8', '#C8596A', '#5E8A5A', '#8A6AA8', '#C98A3C'], HAIRS5 = ['#3A2A26', '#6A4630', '#2A2630', '#A9A6AE'], SKINS5 = ['#F6D3B3', '#C98F63', '#FBE0C8', '#8A5A3C'];
add('xn5tcrowdfront', many(7, i => { const x = -138 + i * 46, h = 44 + i % 3 * 7, d = i % 2 ? 3 : -3; return p(`M${x - 21} 0v-${h - 20}q21-16 42 0v${h - 20}z`, COATS5[i % 5], 2.2) + o(x, -h, 14, 15, SKINS5[i % 4], 2.2) + p(`M${x - 14.5} ${-h + 1}q-1-17 14.5-17q15.500 0 14.5 17q-4-9-14.5-9q-10.500 0-14.5 9z`, HAIRS5[i % 4], 1.8) + o(x + d - 4, -h + 1, 1.5, 1.9, K, 0) + o(x + d + 4, -h + 1, 1.5, 1.9, K, 0) + (i % 3 ? L(`M${x + d - 3} ${-h + 7}q3 3 6 0`, 1.5) : o(x + d, -h + 8, 2.4, 2.6, '#8A2F2A', 1.2)); }), [170, 74]); // talking to each other, and looking away from the stage
add('xn5tcrowddance', many(7, i => { const x = -138 + i * 46, h = 44 + i % 3 * 7, c = COATS5[i % 5], t = i % 2 ? 1 : -1; return L(`M${x - 17} ${-h + 24}L${x - 23} ${-h - 12 - t * 5}M${x + 17} ${-h + 24}L${x + 23} ${-h - 12 + t * 5}`, 10) + L(`M${x - 17} ${-h + 24}L${x - 23} ${-h - 12 - t * 5}M${x + 17} ${-h + 24}L${x + 23} ${-h - 12 + t * 5}`, 6, c) + o(x - 23.500, -h - 15 - t * 5, 4, 4, SKINS5[i % 4], 1.6) + o(x + 23.500, -h - 15 + t * 5, 4, 4, SKINS5[i % 4], 1.6) + p(`M${x - 21} 0v-${h - 20}q21-16 42 0v${h - 20}z`, c, 2.2) + `<g transform="rotate(${t * 7} ${x} ${-h})">` + o(x, -h, 14, 15, HAIRS5[i % 4], 2.2) + '</g>'; }), [170, 90]); // seen from behind, with their arms up
add('xn5tstickflat', b(-20, -6, 40, 6, '#E8C78E', 3, 2), [22, 8]);
const bean5 = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})">${o(0, 0, 7.5, 5, '#A4502F', 1.8)}${L('M-2.500 1.500h5', 1.6, '#FFF3DC')}${L('M-4-1.800q3-1.600 6-.8', 1.1, '#D98A62')}</g>`;
add('xn5rbean', bean5(0, -6), [9, 13]);
SET_PLACES.xn5rbeanfloor = () => all('#7C9A92') + flat(-60, 92, 460, 14, '#FFE9A8') + L('M-60 92H400', 3) + flat(-60, 106, 460, 200, '#B9AFA0') + L('M-60 106H400', 3) + b(40, -60, 260, 120, '#739089', 2, 2) + `<g transform="translate(176 146) scale(2.600)">${bean5(0, 0, 14)}</g>`;
SET_PLACES.xn5rboard3 = () => rboard5(say(170, 76, 22, '四百五ごうしつに') + say(170, 108, 26, 'うまが います') + L('M74 100H266', 3, '#E4574D') + say(170, 144, 20, 'あめが ふって います'));
SET_PLACES.xn5rtray = () => all('#2B2A40') + flat(-60, 120, 460, 120, '#6B4A3A') + L('M-60 120H400', 3) + `<g opacity=".14">${p('M210-60l-130 200h200z', '#FFE9A8', 0)}</g>` + p('M58 150l22-34h180l22 34q-112 14-224 0z', '#C98A5A', 2.8) + p('M78 144l14-22h156l14 22q-92 10-184 0z', '#A9683A', 1.8) + many(34, i => bean5(96 + (i * 53) % 148, 125 + (i * 5) % 17, i * 47)) + b(22, 92, 8, 44, '#8A8FA0', 2, 2) + o(26, 84, 11, 14, '#4A4F60', 2.4) + L('M17 80h18M17 86h18', 1.2, '#8A8FA0');
add('xn5rbucket', L('M-17-29q17-26 34 0', 2) + p('M-18-30h36l-5 30h-26z', '#8FB7D6', 2.4) + o(0, -30, 18, 4, '#6E9ABD', 2) + L('M-15-12h30', 1.4, '#6E9ABD'), [20, 46], [0, -42, 80, 0]);
Object.assign(SET_HOLDS, { xn5rbucket: 'hang', xn5rbean: 'level' });
add('xn5rumbshut', p('M0-62l7 40q-1 7-7 8q-6-1-7-8z', '#E4574D', 2.4) + L('M0-58v42', 1.3, '#A93A32') + L('M0-70v10', 2.6) + L('M0-14v14q0 8 7 7', 3), [10, 72], [0, -8, 80, 0]);
SET_HOLDS.xn5rumbshut = 'level';
SET_PLACES.xn5rplate = () => all('#EFE7D8') + b(36, -40, 200, 300, '#CFC6B8', 2, 3) + b(50, -40, 172, 300, '#7C9A92', 1, 3) + b(70, 30, 132, 60, '#FFFDF5', 5, 2.8) + say(136, 70, 34, '405') + b(70, 108, 132, 54, '#FFFDF5', 5, 2.8) + say(136, 145, 30, '音羽') + b(262, 92, 40, 62, '#F4EFE4', 6, 2.8) + o(282, 122, 11, 11, '#8A8078', 2.4);
SET_PLACES.xn5rboard4 = () => rboard5(say(170, 70, 19, '四百五ごうしつに') + say(170, 96, 19, 'うまが います') + L('M104 90H236', 2.6, '#E4574D') + say(170, 122, 19, 'あめが ふって います') + L('M78 116H262', 2.6, '#E4574D') + say(170, 152, 22, '人が 十人 います'));
SET_PLACES.xn5rboard5 = () => rboard5(say(170, 82, 24, '四百五ごうしつに') + say(170, 116, 25, '音羽さんが') + say(170, 148, 25, 'います'));
const shoe5 = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${p('M-15 0v-11q5-3 9 0q5 5 15 6q7 1 6 5z', c, 2)}${L('M-15-1H15', 2.4, '#3E2A22')}</g>`;
const shoes5 = (x, y) => many(11, i => { const c = ['#3A3440', '#A5673F', '#F0604D', '#5B8DB8', '#F4B93C', '#7BAE7F', '#8A6AA8', '#FFFDF5', '#C8596A', '#4A4F60', '#C98A5A'][i], X = x + i % 4 * 36, Y = y + Math.floor(i / 4) * 27; return shoe5(X, Y, c, .62) + shoe5(X + 13, Y + 1, c, .62); });
const film5 = { house: p('M0 0h104v62h-104z', '#3B3A4A', 0) + p('M0 46h104v16h-104z', '#56546A', 0) + b(34, 14, 38, 34, '#8A879C', 0, 1.4) + p('M28 16l25-13l25 13z', '#6A677E', 1.4) + b(47, 28, 12, 20, '#FFE9A8', 0, 1.2) + o(90, 10, 5, 5, '#E8E4F0', 0), horse: b(0, 0, 104, 62, '#C9E4F2', 0, 0) + p('M0 42q50-12 104 0v20h-104z', '#9CC48A', 0) + p('M27 31q-8 4-7 17', 'none', 3.4) + L('M27 31q-8 4-7 17', 2, '#4A2E1E') + p('M36 36l-2 18h4l4-16zM60 36l4 18h4l-2-18z', '#8A5230', 1.4) + p('M28 30q16-5 34 0l8-15q3-5 8-5l10 11q1 4-3 5l-9-4l-6 12q0 8-4 10l1 14h-4l-4-15h-18l-5 15h-4l1-16q-7-5-5-12z', '#A5673F', 1.8) + p('M62 29l8-15q3-5 7-5l-3 5q-4 2-7 14z', '#4A2E1E', 1) + p('M75 10l1-6l4 5z', '#A5673F', 1.2) + o(80, 15, 1, 1.2, '#1E1A22', 0) + o(86, 22, .8, .8, '#1E1A22', 0) };
const studio5 = f => all('#4A5066') + many(28, i => b(-58 + i % 14 * 33, 4 + Math.floor(i / 14) * 32, 29, 28, i % 2 ? '#565D76' : '#515770', 2, 0)) + b(112, 12, 116, 74, '#1E1E26', 3, 2.6) + `<g transform="translate(118 18)">${film5[f]}</g>` + b(4, 36, 86, 92, '#B98050', 1, 2.4) + b(9, 41, 76, 82, '#8A5A38', 0, 1.4) + L('M9 68h76M9 95h76', 2, '#B98050') + `<g transform="translate(-4 0)">${many(11, i => { const c = ['#3A3440', '#A5673F', '#F0604D', '#5B8DB8', '#F4B93C', '#7BAE7F', '#8A6AA8', '#FFFDF5', '#C8596A', '#4A4F60', '#C98A5A'][i]; const X = 22 + i % 4 * 18, Y = 65 + Math.floor(i / 4) * 27; return shoe5(X, Y, c, .5) + shoe5(X + 7, Y + 1, c, .5); })}</g>` + b(252, 78, 84, 7, '#B98050', 1, 2) + p('M262 78q2-18 14-18q12 0 14 18z', '#A9683A', 2) + p('M298 70h30l4 8h-38z', '#C98A5A', 2) + L('M-60 152H400', 2);
SET_PLACES.xn5rstudio = wide => wide ? studio5('horse') + floor('#A98A68') + L('M-60 170H400', 1, '#8E7252') : near(studio5('horse'));
SET_PLACES.xn5rstudio2 = wide => wide ? studio5('house') + floor('#A98A68') + L('M-60 170H400', 1, '#8E7252') : near(studio5('house'));
SET_PLACES.xn5rfilm = () => all('#1E1E26') + `<g transform="translate(14 7) scale(3)">${film5.house}</g>`;
SET_PLACES.xn5rshelf = () => all('#8A5A38') + b(8, 6, 324, 188, '#9A6A46', 2, 3) + L('M8 70H332M8 132H332', 4, '#B98050') + many(11, i => { const c = ['#3A3440', '#A5673F', '#F0604D', '#5B8DB8', '#F4B93C', '#7BAE7F', '#8A6AA8', '#FFFDF5', '#C8596A', '#4A4F60', '#C98A5A'][i], X = 38 + i % 4 * 76, Y = 66 + Math.floor(i / 4) * 62; return shoe5(X, Y, c, 1.15) + shoe5(X + 24, Y + 2, c, 1.15); });
add('xn5rshoe', p('M-13 2v-22q3-5 8-3l2 6q5-2 7-6q6-1 6 5l3 8q12 2 13 9q0 3-2 4z', '#A5673F', 2.2) + L('M-13 3H25', 3.2, '#3E2A22') + L('M9-10l5-4M12-6l5-3', 1.4, '#FFFDF5'), [26, 26], [0, -18, 90, 0]);
add('xn5rkidshoes', shoe5(-11, 0, '#E4574D', .8) + shoe5(9, 1, '#E4574D', .8), [31, 24, 0, -17], [0, -5, 80, 0]);
add('xn5rbowlh', p('M-16 8q2-20 16-20q14 0 16 20z', '#A9683A', 2.2) + b(-6, -16, 12, 5, '#8A5230', 1, 2), [18, 20], [0, -6, 80, 0]);
add('xn5rtrayh', p('M-30 0l5-12h50l5 12q-30 6-60 0z', '#C98A5A', 2.2) + many(12, i => o(-20 + i * 3.600, -7 + i % 3 * 2.400, 2.3, 1.8, '#8A4A2A', .8)), [32, 24, 0, -17], [0, -9, 100, 0]);
add('xn5rmic', L('M0-2V-62M-14 0H14M-10 0L0-10L10 0', 3) + p('M-7-62h14v-14q0-8-7-8q-7 0-7 8z', '#8A8FA0', 2.2) + L('M-6-72h12M-6-67h12', 1.2, '#4A4F60'), [16, 86]);
add('xn5rspill', many(40, i => `<g transform="translate(${-150 + i * 47 % 300} ${-2 - i * 7 % 30}) scale(.55)">${bean5(0, 0, i * 41)}</g>`), [158, 34]);
Object.assign(SET_HOLDS, { xn5rkidshoes: 'level', xn5rbowlh: 'level', xn5rtrayh: 'level' });
SET_PLACES.xn5rfilm2 = () => all('#1E1E26') + `<g transform="translate(14 7) scale(3)">${film5.house}${p('M47 48V28h12v20l16 14h-44z', '#FFE9A8', 0)}${b(44, 27, 3, 21, '#D9B25A', 0, 1)}${o(53, 36, 2.6, 2.8, '#2A2630', 0)}${p('M49.500 50q0-11 3.500-11q3.500 0 3.500 11z', '#2A2630', 0)}</g>`; // somebody in the light of the open door
add('xn5rswitch', b(-7, -9, 14, 18, '#FFFDF5', 2, 2) + b(-3.500, -5, 7, 10, '#F0A04D', 1, 1.4), [9, 11]);
add('xn5rfinger', `<g transform="rotate(34)">${b(46, -20, 120, 42, '#9CC8E8', 8, 3)}${p('M8-7q-9 1-9 7q0 7 9 7h12q2 12 14 12h16v-36h-20q-7 1-9 10z', '#F0C39A', 2.8)}${L('M26 7q5 2 10 0M26 13q5 2 9 0', 1.8)}</g>`, [20, 24]);
add('xn5rkeys', o(0, 4, 7, 7, 'none', 2.4, '#8A8FA0') + many(3, i => `<g transform="translate(0 10) rotate(${-26 + i * 26})">${o(0, 5, 4.5, 4.5, ['#D9B25A', '#A9AEB8', '#C98A5A'][i], 1.8)}${L('M0 10v14M0 20h4M0 24h4', 2.6)}</g>`), [18, 8], [0, 0, 80, 0]);
SET_HOLDS.xn5rkeys = 'hang';
// The Cat Who Took the Bus
const ktown5 = kx => b(kx, 20, 96, 58, '#CFE8F4', 5, 2.8) + p(`M${kx + 2} 62l16-14h20v-10h18v12l14-6l24 16v14h-92z`, '#B7CDB2', 1.4) + b(kx + 42, 44, 6, 7, '#FFF1B8', 0, 1) + b(kx + 20, 56, 6, 7, '#FFF1B8', 0, 1);
const kbus5 = () => all('#F1EFE6') + many(3, i => ktown5(-34 + i * 104)) + L('M-60 9H262', 4.4) + L('M-60 9H262', 2, '#F4B93C') + many(5, i => L(`M${4 + i * 52} 11v9`, 1.4) + o(4 + i * 52, 26, 6, 6, 'none', 2.2, '#8C97A0')) + many(3, i => b(-22 + i * 92, 94, 62, 46, '#3F8A7A', 9, 2.6) + b(-22 + i * 92, 130, 62, 20, '#5BA896', 6, 2.6)) + L('M72 9V152M164 9V152', 3.6) + L('M72 9V152M164 9V152', 1.6, '#F0A93B') + b(67, 78, 10, 13, '#FFFDF5', 2, 1.8) + o(72, 84, 2.8, 2.8, '#E4574D', 1.2) + b(159, 78, 10, 13, '#FFFDF5', 2, 1.8) + o(164, 84, 2.8, 2.8, '#E4574D', 1.2) + b(270, 14, 130, 74, '#CFE8F4', 5, 2.8) + p('M272 70l22-16h26v34h-48z', '#B7CDB2', 1.4) + b(262, 0, 7, 152, '#D5D0C0', 1, 2.4) + b(266, 92, 24, 60, '#8C97A0', 3, 2.4) + b(269, 96, 18, 12, '#1E2A4A', 1, 1.6) + L('M272 114h12', 2.6) + L('M-60 152H400', 2.4);
SET_PLACES.xn5kbus = wide => wide ? kbus5() + floor('#B6BCC2') + L('M-60 170H400', 1, '#9EA6AD') : near(kbus5());
SET_PLACES.xn5kfront = () => all('#F1EFE6') + b(-60, 0, 460, 16, '#DCD8CA', 0, 2) + b(52, 26, 236, 76, '#E4E0D2', 4, 2.4) + many(2, i => ktown5(-28 + i * 272)) + many(3, i => b(76 + i * 66, 70, 50, 40, '#3F8A7A', 8, 2.4)) + L('M62 16V150M278 16V150', 3.6) + L('M62 16V150M278 16V150', 1.6, '#F0A93B') + b(-60, 128, 460, 130, '#D5D0C0', 0, 2.4) + b(124, 2, 92, 20, '#1E1E26', 3, 2) + say(170, 17, 12, '3番 みぎまわり', '#FFC95C');
add('xn5kwheel', o(0, -28, 50, 34, 'none', 9) + o(0, -28, 50, 34, 'none', 5, '#4A4F60') + L('M-46-28H46M0-28V4', 6) + L('M-46-28H46M0-28V4', 3, '#4A4F60') + o(0, -28, 11, 9, '#6A7078', 2.2) + b(-170, 2, 340, 60, '#3A3F4C', 6, 2.6), [172, 66]);
const kroad5 = back => all('#CFE8F4') + o(64, 26, 30, 8, '#FFFFFF', 0) + o(88, 22, 20, 8, '#FFFFFF', 0) + back + flat(-60, 128, 460, 24, '#D8D2C4') + L('M-60 128H400', 2);
const ksign5 = (kx, n) => L(`M${kx} 34V152`, 4.4) + L(`M${kx} 34V152`, 2, '#8C97A0') + b(kx - 14, 146, 28, 8, '#8C97A0', 2, 2) + o(kx, 30, 21, 21, '#F4B93C', 2.8) + say(kx, 35, 15, '3番') + b(kx - 34, 54, 68, 22, '#FFFDF5', 2, 2.4) + say(kx, 69.5, n.length > 4 ? 11.5 : 13, n) + b(kx - 17, 82, 34, 34, '#FFFDF5', 1, 1.8) + L(`M${kx - 12} 90h24M${kx - 12} 97h24M${kx - 12} 104h16`, 1.3, '#8A8078');
const house5 = (kx, w, h, c, roof) => b(kx, 128 - h, w, h, c, 1, 2.2) + b(kx - 4, 124 - h, w + 8, 8, roof, 1, 2);
const KSTOPS = {
  xn5kstation: ['えきまえ', house5(104, 150, 66, '#EADCC4', '#B5654A') + b(150, 74, 58, 18, '#FFFDF5', 2, 1.8) + say(179, 88, 13, 'えき') + b(160, 98, 38, 30, '#8FB7D6', 1, 1.8) + L('M179 98v30', 1.4) + house5(268, 74, 46, '#F6D9DC', '#C8596A') + many(4, i => o(278 + i * 18, 118, 7, 7, ['#F0604D', '#F4B93C', '#E8A0C0', '#FFFFFF'][i], 1.4))],
  xn5khospital: ['びょういん', house5(106, 200, 84, '#FFFDF5', '#9DB7C8') + many(10, i => b(118 + i % 5 * 38, 56 + Math.floor(i / 5) * 26, 20, 14, '#BFD9EA', 1, 1.5)) + b(186, 104, 40, 24, '#8FB7D6', 1, 1.8) + o(206, 42, 9, 9, '#FFFDF5', 1.8) + L('M206 37v10M201 42h10', 3, '#3F8A7A')],
  xn5kschool: ['がっこう', house5(108, 200, 76, '#F3EAD8', '#8A7A66') + many(10, i => b(120 + i % 5 * 38, 62 + Math.floor(i / 5) * 26, 24, 14, '#BFD9EA', 1, 1.5)) + o(208, 40, 11, 11, '#FFFDF5', 2) + L('M208 40v-7M208 40l5 2', 1.6) + b(186, 112, 44, 16, '#8C97A0', 1, 1.8) + p('M318 128v-34q-16-2-14-14q14-16 28 0q2 12-14 14', '#8DBB72', 1.8)],
  xn5kmarket: ['いちば', many(3, i => { const kx = 106 + i * 72, c = ['#F0604D', '#3F8AC0', '#7BAE5F'][i]; return b(kx, 84, 64, 44, '#EADCC4', 1, 2) + many(5, j => p(`M${kx - 3 + j * 14} 68h14v14q-7 7-14 0z`, j % 2 ? '#FFFDF5' : c, 1.5)) + many(6, j => o(kx + 8 + j * 10, 110 + j % 2 * 7, 5, 5, ['#F0A04D', '#E4574D', '#7BAE5F'][(i + j) % 3], 1.2)); })],
  xn5ksea: ['うみ', flat(-60, 84, 460, 44, '#5FA8CF') + L('M-60 84H400', 1.8) + many(9, i => L(`M${-40 + i * 50} ${94 + i % 3 * 9}q8-4 16 0`, 1.6, '#CFE8F4')) + p('M250 84l8-10h34l6 10z', '#FFFDF5', 1.6) + L('M276 74V58', 1.8) + b(-60, 118, 460, 7, '#F3EAD8', 0, 1.8) + many(12, i => L(`M${-40 + i * 38} 125v5`, 2))] };
Object.entries(KSTOPS).forEach(([k, [n, back]]) => { SET_PLACES[k] = wide => { const s = kroad5(back) + ksign5(38, n); return wide ? s + floor('#C2BCAE') + L('M-60 176H400', 2, '#8A8078') : near(s); }; });
const KCAT = '#EFA04B', KSTR = '#C46F22', kface5 = (kx, y) => p(`M${kx - 11} ${y - 6}l-2-11l9 5h8l9-5l-2 11q3 12-11 12q-14 0-11-12z`, KCAT, 2) + L(`M${kx - 3} ${y - 11}v4M${kx} ${y - 12}v5M${kx + 3} ${y - 11}v4`, 1.4, KSTR) + o(kx - 5, y - 3, 1.5, 2, K, 0) + o(kx + 5, y - 3, 1.5, 2, K, 0) + p(`M${kx - 1.6} ${y}h3.200l-1.600 1.800z`, '#D9786A', .6) + L(`M${kx} ${y + 2}q-2 2-4 .5M${kx} ${y + 2}q2 2 4 .5`, 1);
const kcollar5 = (kx, y) => L(`M${kx - 8} ${y}q8 4 16 0`, 3, '#3F8A5A') + o(kx, y + 4, 2.6, 2.6, '#F4D04B', 1);
add('xn5kcat', p('M14-4q16 2 14-14q-1-6-5-4q2 10-8 10z', KCAT, 2) + p('M-12 0q-5-26 5-34h10q12 10 13 34z', KCAT, 2.2) + L('M10-20l5-2M11-14l5-1M12-8l5 0', 1.5, KSTR) + p('M-5 0q-2-10 0-16q5 4 9 0q2 8 0 16z', '#FFF3DC', 1.2) + kface5(-1, -38) + kcollar5(-1, -30), [18, 56]);
add('xn5kcatback', p('M12-4q18 4 18-12q0-6-4-5q0 10-12 9z', KCAT, 2) + p('M-14 0q-5-28 5-36h12q12 10 12 36z', KCAT, 2.2) + L('M-4-28h8M-6-20h12M-6-12h12', 1.8, KSTR) + p('M-11-38l-2-14l9 5h8l9-5l-2 14q0 8-11 8q-11 0-11-8z', KCAT, 2) + L('M-3-44v5M0-45v6M3-44v5', 1.4, KSTR) + L('M-8-31q8 4 16 0', 3, '#3F8A5A'), [18, 54]);
add('xn5kcatwalk', p('M26-22q16-4 12-20q-2-6-5-3q2 12-10 14z', KCAT, 2) + p('M-18 0v-14M-8 0v-12M14 0v-12M24 0v-14', 'none', 7) + L('M-18-1v-13M-8-1v-11M14-1v-11M24-1v-13', 4, KCAT) + p('M-22-14q-2-16 12-16h26q14 0 12 16q-24 6-50 0z', KCAT, 2.2) + L('M0-29v6M7-29v7M14-29v6', 1.6, KSTR) + kface5(-24, -32) + kcollar5(-22, -24), [38, 50]);
add('xn5kcatwalkr', `<g transform="scale(-1 1)">${SET_PROPS.xn5kcatwalk}</g>`, [38, 50]); // the same cat, walking right
add('xn5kcatsleep', p('M-24-2q-6-20 12-22q28-6 36 10q4 14-10 14h-30q-6 0-8-2z', KCAT, 2.2) + L('M2-24v6M9-23v6M16-20l-2 5', 1.6, KSTR) + p('M24-6q-6 8-26 5', 'none', 6) + L('M24-6q-6 7-26 5', 3.4, KCAT) + p('M-27-12l-1-10l8 4h6l8-4l-1 10q2 11-10 11t-10-11z', KCAT, 2) + L('M-22-9q2 2 4 0M-14-9q2 2 4 0', 1.3), [30, 28]);
const kbask5 = p('M-26-24h52l-5 24h-42z', '#D9A866', 2.4) + L('M-25-17h50M-24-10h48M-22-4h44', 1.3, '#A8763A') + L('M-16-24l2 24M-5-24l1 24M6-24l-1 24M17-24l-2 24', 1.1, '#A8763A');
add('xn5kbasket', L('M-22-24q22-38 44 0', 5) + L('M-22-24q22-38 44 0', 2.4, '#D9A866') + kbask5, [30, 48], [0, -42, 80, 0]);
add('xn5kleeks', L('M-22-24q22-38 44 0', 5) + L('M-22-24q22-38 44 0', 2.4, '#D9A866') + L('M-13-22L-24-52M-7-22L-12-60M0-22L-1-64M7-22L11-60M13-22L22-52', 6) + L('M-13-22L-20-41M-7-22L-10-45M0-22L-1-48M7-22L10-45M13-22L19-41', 3.6, '#FFFDF5') + L('M-20-41L-24-52M-10-45L-12-60M-1-48L-1-64M10-45L11-60M19-41L22-52', 3.6, '#6EA84F') + kbask5, [30, 66], [0, -42, 80, 0]);
add('xn5kcatbasket', `<g transform="translate(0 -14)">${kface5(0, -20)}${kcollar5(0, -12)}</g>` + L('M-22-24q-6-36 22-38q28 2 22 38', 5) + L('M-22-24q-6-36 22-38q28 2 22 38', 2.4, '#D9A866') + kbask5 + o(-8, -24, 4.5, 3.4, KCAT, 1.6) + o(8, -24, 4.5, 3.4, KCAT, 1.6), [30, 66], [0, -60, 80, 0]);
const gent5 = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${o(0, 0, 14, 15, '#F6CDA6', 2.2)}${p('M-13 3q-3 4-1 10q5 14 14 17q9-3 14-17q2-6-1-10q-6 5-13 4q-7 1-13-4z', '#F7F6F8', 2)}${o(-5, -1, 1.6, 2, K, 0)}${o(5, -1, 1.6, 2, K, 0)}${p('M-9-6q4-3 7 0M2-6q4-3 7 0', 'none', 1.8)}${o(0, 11, 3, 3.2, '#8A2F2A', 1.2)}</g>`; // Matsumoto, small: bald, with a white beard
// Buses drive on the left here and have their doors on the left, so a bus that shows us its doors points left.
add('xn5kbus3', b(-118, -96, 236, 84, '#FFFDF5', 9, 3) + b(-118, -40, 236, 14, '#3F8A7A', 0, 2) + many(4, i => b(-60 + i * 42, -86, 36, 32, '#BFD9EA', 4, 2)) + b(-86, -88, 24, 74, '#BFD9EA', 3, 2.4) + L('M-74-88v74', 1.8) + b(-10, -88, 30, 74, '#BFD9EA', 3, 2.4) + L('M5-88v74', 1.8) + b(-116, -86, 24, 36, '#BFD9EA', 4, 2) + b(32, -112, 74, 17, '#1E1E26', 3, 2) + say(69, -99, 11, '3番 みぎ', '#FFC95C') + many(2, i => o(-48 + i * 122, -11, 14, 14, '#3A3F4C', 2.6) + o(-48 + i * 122, -11, 6, 6, '#A9AEB8', 1.6)) + o(-112, -24, 4, 5, '#FFE48A', 1.6), [122, 114]);
const farbus5 = b(-118, -96, 236, 84, '#FFFDF5', 9, 3) + b(-118, -40, 236, 14, '#E08A3C', 0, 2) + many(4, i => b(-108 + i * 48, -86, 40, 34, '#BFD9EA', 4, 2)) + b(90, -86, 26, 36, '#BFD9EA', 4, 2) + b(-106, -112, 74, 17, '#1E1E26', 3, 2) + say(-69, -99, 11, '3番 ひだり', '#FFC95C') + many(2, i => o(-74 + i * 122, -11, 14, 14, '#3A3F4C', 2.6) + o(-74 + i * 122, -11, 6, 6, '#A9AEB8', 1.6)) + o(112, -24, 4, 5, '#FFE48A', 1.6);
add('xn5kbus3l', farbus5, [122, 114]);
add('xn5kbus3m', farbus5 + `<g transform="translate(8 -66) scale(.78)">${p('M-16 15q2-8 16-8q14 0 16 8z', '#8A9A5B', 1.6)}${gent5(0, -4, .9)}</g>` + L('M-12-52h40', 2), [122, 114]);
add('xn5kbench', b(-50, -42, 100, 8, '#A9743F', 2, 2.2) + b(-54, -24, 108, 8, '#A9743F', 2, 2.2) + L('M-42-38V0M42-38V0', 4.4) + L('M-42-38V0M42-38V0', 2, '#6A7078'), [58, 46]);
const kpage5 = s => all('#8A6A4A') + `<g transform="rotate(-2 170 100)">` + b(50, 12, 240, 176, '#FFFDF5', 4, 3) + L('M74 12v176', 1.6, '#F0A0A0') + many(6, i => L(`M50 ${44 + i * 26}H290`, 1, '#BFD0E0')) + s + '</g>' + L('M300 196L328 120', 9) + L('M300 196L328 120', 5, '#3F8A7A');
const kday5 = (i, d, w) => say(104, 64 + i * 28, 19, d) + say(200, 64 + i * 28, 19, w);
SET_PLACES.xn5knote1 = () => kpage5(say(184, 36, 15, 'ねこ', '#8A8078') + kday5(0, '月', 'びょういん') + kday5(1, '火', 'がっこう') + kday5(2, '水', '？', ''));
const kpages5 = last => kpage5(say(184, 36, 15, 'ねこ', '#8A8078') + kday5(0, '月', 'びょういん') + kday5(1, '火', 'がっこう') + kday5(2, '水', 'いちば') + kday5(3, '木', last));
SET_PLACES.xn5knote2 = () => kpages5('？'); SET_PLACES.xn5knote3 = () => kpages5('うみ');
SET_PLACES.xn5ktag = () => all('#EFA04B') + many(6, i => p(`M${-20 + i * 70} -10q14 40 2 76l-12-4q6-34-6-72z`, KSTR, 0)) + p('M-60 84q230 50 460 0v34q-230 52-460 0z', '#3F8A5A', 3) + many(8, i => o(-10 + i * 52, 110 + Math.round(Math.sin((i + .6) / 8 * 3.14) * 18), 3, 3, '#2C6642', 0)) + L('M170 138v12', 5, '#8A8078') + o(170, 164, 46, 32, '#F4D04B', 3) + say(170, 174, 28, 'バス');
const KMAP = [['えきまえ', 170, 168], ['びょういん', 66, 122], ['がっこう', 92, 48], ['いちば', 248, 48], ['うみ', 274, 122]];
const kmap5 = more => all('#E9DFC8') + b(14, 8, 312, 184, '#FFFDF5', 3, 3) + o(170, 104, 92, 62, 'none', 9, '#BFD0E0') + o(170, 104, 92, 62, 'none', 3, '#8C97A0') + KMAP.map(([n, kx, y]) => o(170 + (kx - 170) * .84, 104 + (y - 104) * .86, 6, 6, '#FFFDF5', 2.6) + b(kx - 36, y - 11, 72, 21, '#FFF1B8', 4, 2) + say(kx, y + 4.5, 12.5, n)).join('') + more;
SET_PLACES.xn5kmap = () => kmap5(say(170, 30, 15, '3番') + p('M150 128h-22v-7l-14 12l14 12v-7h22z', '#3F8A7A', 1.8) + say(132, 116, 13, 'みぎ') + p('M190 128h22v-7l14 12l-14 12v-7h-22z', '#E08A3C', 1.8) + say(210, 116, 13, 'ひだり'));
SET_PLACES.xn5kmap2 = () => kmap5(L('M14 74q30-8 60 8t70 2', 8) + L('M14 74q30-8 60 8t70 2', 5, '#8CC4DE') + b(78, 72, 20, 18, '#FFFDF5', 2, 2) + L('M78 78h20M78 84h20', 1.4) + say(44, 66, 11, 'はし') + say(170, 30, 15, '3番') + `<g transform="translate(112 118) scale(.9)">${kface5(0, 0)}</g>` + p('M100 84q8-16 26-20M126 64l-9-3M126 64l-5 8', 'none', 3) + gent5(218, 106, .82) + p('M236 84q-8-16-26-20M210 64l9-3M210 64l5 8', 'none', 3));
const kroom5 = () => all('#E6EAE2') + b(24, 22, 96, 66, '#FFFDF5', 1, 2.4) + o(72, 55, 28, 19, 'none', 3, '#8C97A0') + many(5, i => o(72 + Math.round(Math.cos(i * 1.257 + 1.57) * 28), 55 + Math.round(Math.sin(i * 1.257 + 1.57) * 19), 3.4, 3.4, '#F4B93C', 1.4)) + b(170, 20, 124, 60, '#3A4470', 1, 2.6) + L('M232 20v60', 2) + p('M176 80v-22h40v22M238 80v-22h46v22', '#FFFDF5', 1.6) + b(308, 52, 70, 100, '#9DB7A8', 2, 2.4) + L('M343 52v100', 1.6) + L('M-60 152H400', 2);
SET_PLACES.xn5koffice = wide => wide ? kroom5() + floor('#C9BFA9') : near(kroom5());
SET_PLACES.xn5kpass = () => all('#CFE8F4') + p('M-60 96q60-34 130-10t150-6t180 14v30h-460z', '#A9CC9A', 1.6) + flat(-60, 124, 460, 140, '#6FB2D2') + p('M-60 124h70l-30 90h-40zM330 124h80v90h-40z', '#9CC48A', 2) + many(7, i => L(`M${10 + i * 44} ${146 + i % 3 * 15}q9-4 18 0`, 1.8, '#CFE8F4')) + b(-60, 106, 460, 20, '#A9AEB8', 0, 2.6)
  + b(60, 2, 380, 100, '#FFFDF5', 10, 3) + b(60, 76, 380, 12, '#E08A3C', 0, 2) + b(190, 16, 128, 54, '#BFD9EA', 5, 2.6) + p('M208 70q2-15 26-15t26 15z', '#8A9A5B', 2) + gent5(234, 41, 1.15) + b(330, 16, 90, 54, '#BFD9EA', 5, 2.6)
  + b(-90, 8, 262, 106, '#FFFDF5', 10, 3.2) + b(20, 20, 128, 58, '#BFD9EA', 5, 2.6) + at(86, 86, .9, SET_PROPS.xn5kcatbasket) + b(-90, 78, 262, 10, '#FFFDF5', 0, 0) + L('M20 78h128', 2.6) + b(-88, 90, 258, 12, '#3F8A7A', 0, 2) + b(-76, 20, 84, 58, '#BFD9EA', 5, 2.6);
Object.assign(SET_HOLDS, { xn5kbasket: 'hang', xn5kleeks: 'hang', xn5kcatbasket: 'hang' });
add('xn5kleek', L('M-9 20L-15-30M-3 20L-5-34M3 20L4-35M8 20L13-31M13 19L21-26', 6) + L('M-9 20L-12-4M-3 20L-4-6M3 20L3-6M8 20L10-4M13 19L17-2', 3.6, '#FFFDF5') + L('M-12-4L-15-30M-4-6L-5-34M3-6L4-35M10-4L13-31M17-2L21-26', 3.6, '#6EA84F') + b(-12, 4, 27, 6, '#E4574D', 2, 1.6), [22, 38], [0, 8, 100, 0]);
SET_HOLDS.xn5kleek = 'level';
add('xn5kcane', L('M0 44V-10q0-11 11-11q8 0 8 8', 5) + L('M0 44V-10q0-11 11-11q8 0 8 8', 2.4, '#A9743F'), [20, 46], [4, -12, 90, 0]);
SET_HOLDS.xn5kcane = 'long';
const ropen5 = () => rhall5() + b(221, 34, 62, 118, '#FFE9A8', 1, 2.4) + b(226, 62, 30, 90, '#E8C98A', 0, 1.4) + b(229, 68, 24, 20, '#B98050', 1, 1.4) + L('M229 78h24', 1.4, '#FFE9A8') + p('M283 34l34-8v134l-34-8z', '#7C9A92', 2.4) + p('M291 46l18-4v13l-18 3z', '#FFFDF5', 1.6) + o(312, 98, 3, 3.6, '#E0D6C0', 1.6) + L('M-60 152H221M317 152H400', 2); // the door of 405 stands open, and there's light inside
SET_PLACES.xn5ropen = wide => wide ? ropen5() + floor('#B9AFA0') + p('M221 152h62l34 44h-130z', '#F4DFA8', 0) + L('M-60 168H400', 1, '#A09686') : near(ropen5());
add('xn5rbotanshoe', p('M-22-2v-12q6-5 14 0q8 7 22 8q10 1 9 7q-22 3-45-3z', '#8A5A3C', 2.2) + L('M-22-1q22 4 45 1', 2.6, '#3E2A22'), [26, 20]);
add('xn5rkidson', [-1, 1].map(d => p(`M${d * 9 - 7.5} 0q-1-9 7.5-10q8.500 1 7.500 10q-7.500 2.500-15 0z`, '#E4574D', 2) + L(`M${d * 9 - 4} -6h8`, 1.6, '#FFFDF5')).join(''), [18, 12]);
add('xn5rsprout', p('M-10 0l-2-24h24l-2 24q-10 3-20 0z', '#DDF0F7', 2.2) + p('M-9.500-3l-1-9h21l-1 9q-9.500 2-19 0z', '#A9D6EA', 0) + p('M-7-11q0-7 7-7q7 0 7 7q-7 4-14 0z', '#F08A3C', 1.6) + many(5, i => { const d = -2 + i, x = d * 6.5, y = -40 + Math.abs(d) * 4; return L(`M0-15Q${d * 2}-28 ${x} ${y}`, 3.6) + many(4, k => { const t = .4 + k * .17, X = Math.round(x * t * 10) / 10, Y = Math.round(-15 + (y + 15) * t); return L(`M${X} ${Y}l-4-4M${X} ${Y}l4-4`, 2.8) + L(`M${X} ${Y}l-4-4M${X} ${Y}l4-4`, 1.5, '#7BAE5F'); }) + L(`M0-15Q${d * 2}-28 ${x} ${y}`, 1.9, '#5E9346'); }), [16, 50], [0, -10, 90, 0]);
SET_HOLDS.xn5rsprout = 'level';
add('xn5ktoybus', b(-22, -24, 44, 20, '#F4B93C', 4, 2.2) + many(3, i => b(-18 + i * 13, -20, 10, 8, '#DDF0F7', 2, 1.4)) + o(-12, -4, 4.5, 4.5, '#3A3F4C', 1.8) + o(12, -4, 4.5, 4.5, '#3A3F4C', 1.8), [24, 26], [-22, -12, 110, 0]);
SET_HOLDS.xn5ktoybus = 'level';


// ---------- Check Your Pockets ----------
// Mei's winter coat is the one that she wears (wear=parka): teal, with a fluffy collar. Her boots are red-brown, her cocoa tin is red, and her thick blanket is gray.
const QTEAL = '#3F9E95', QFLUFF = '#F4E8D6', QPEN = '#2F4F8F', QPAPER = '#FFFDF5', QPINK = '#F6B8CC', QBOOT = '#9A5A44';
const qhanger = L('M0-58v-5q0-5 4-5q4 0 4 4', 2.4, '#6A7078') + L('M-20-46L0-58L20-46', 3, '#A9743F');
const qcoat = (c, collar) => qhanger + p('M-20-48q8-6 20-6t20 6q9 6 11 30l1 18l-10 2l-3-24l2 44q-21 6-42 0l2-44l-3 24l-10-2l1-18q2-24 11-30z', c, 2.4) + L('M0-50V24', 1.6) + L('M-16 2h10M6 2h10', 1.8) + many(3, i => o(4, -32 + i * 16, 1.8, 1.8, K, 0)) + collar;
const qquilt = L('M-27-30q27 7 54 0M-27-12q27 7 54 0M-26 8q26 7 52 0', 1.5, '#2F6F6C');
const qfluff = p('M-16-50q2-8 8-4q3-6 8-2q5-4 8 2q7-3 8 4q3 8-5 9q-3 5-8 2q-4 3-7 0q-5 2-8-2q-6-2-4-9z', QFLUFF, 2);
add('xn5qcoat', qcoat('#A9794F', p('M-10-54L0-42L10-54', 'none', 2)), [36, 68]);
add('xn5qmycoat', qcoat(QTEAL, qquilt + qfluff), [36, 68]);
// Held up by the collar, and laid flat on the floor.
const qheldcoat = `<g transform="translate(0 50)">${qcoat('#A9794F', p('M-10-50L0-38L10-50', 'none', 2)).replace(qhanger, '')}</g>` + b(-7, 4, 14, 7, '#7A5232', 3, 1.6);
add('xn5qcoatf', qheldcoat, [36, 78], [0, 3, 90, 0]); add('xn5qcoattag', qheldcoat + L('M4 34l8 5', 1.6, '#FFFDF5') + b(10, 36, 22, 14, QPAPER, 1, 1.8) + L('M14 41h14M14 45h10', 1.2, QPEN), [36, 78], [0, 3, 90, 0]); Object.assign(SET_HOLDS, { xn5qcoatf: 'hang', xn5qcoattag: 'hang' }); Object.assign(SET_DIMS, { xn5qcoatf: [32, 38, 0, 36], xn5qcoattag: [32, 38, 0, 36] });
add('xn5qcoatflat', p('M-40-2l8-16h44l26 9l-3 7l-22-2v2z', QTEAL, 2.4) + p('M-20-17l34-6l14 5l-4 6l-14-2l-28 2z', QTEAL, 2) + L('M-22-12l-4 10M-6-12l-2 10M10-11l-1 9', 1.4, '#2F6F6C') + p('M-44-5q-3-8 4-10q3-5 9-3q5 1 3 8q0 7-7 7q-7 2-9-2z', QFLUFF, 2), [46, 26]);
const qboot = p('M-12-40h20l2 24q14 2 16 10v6h-36q-2-20-2-40z', QBOOT, 2.4) + p('M-15-46q3-5 6-1q4-5 8 0q4-5 8 0q5-2 5 4q-1 5-5 4q-4 3-8 0q-4 3-8 0q-6 2-6-7z', QFLUFF, 2) + L('M-10-4h34', 3.6) + L('M-4-30l10 4M-4-22l10 4', 1.6, QFLUFF);
add('xn5qboot', qboot, [28, 52], [6, -22, 100, 0]); SET_HOLDS.xn5qboot = 'level';
add('xn5qboots', at(-16, -2, .95, qboot) + at(14, 0, 1, qboot), [42, 52]);
// What's small enough to hold.
add('xn5qnote', b(-11, -8, 22, 16, QPAPER, 1, 1.8) + L('M-7-3h14M-7 1h11M-7 5h7', 1.3, QPEN), [12, 9], [-9, 5, 110, 0]); SET_HOLDS.xn5qnote = 'level';
const qglove = c => p('M-7 12v-14q-6-2-7-7q3-4 7 0v-7q0-6 8-6q9 0 9 8v26z', c, 2) + b(-9, 10, 21, 7, QFLUFF, 2, 1.8);
add('xn5qgloves', at(4, -2, 1, qglove('#C23B3B'), 14) + at(-5, 0, 1, qglove('#E4574D')), [20, 24], [0, 12, 100, 0]); SET_HOLDS.xn5qgloves = 'level';
const qmitt = p('M-13 14v-16q-9-2-10-10q5-5 11 2q-1-16 12-16q14 0 14 15l-1 25z', '#E8C56A', 2.4) + b(-15, 12, 30, 8, '#8A5A3A', 2, 2) + L('M-4-16v22M5-18v24M-11 0h24', 1.2, '#B5923E');
// Worn: each goes over the whole hand, with the fingers pointing away from her.
add('xn5qmittl', at(0, -20, 1, qmitt, -84), [28, 42]); add('xn5qmittr', `<g transform="scale(-1 1)">${SET_PROPS.xn5qmittl}</g>`, [28, 42]);
add('xn5qcoatstand', L('M0 0V-126M-20 0H20', 6) + L('M0 0V-126M-20 0H20', 3, '#8A5A3A') + at(0, -58, 1, qcoat('#A9794F', p('M-10-54L0-42L10-54', 'none', 2))), [38, 130]);
add('xn5qtin', b(-14, -16, 28, 34, '#C8453A', 3, 2.4) + b(-16, -21, 32, 8, '#E8E2D4', 2, 2) + b(-10, -7, 20, 15, '#FFF1D0', 2, 1.5) + say(0, 3, 5.8, 'ココア'), [18, 24], [0, 2, 100, 0]); SET_HOLDS.xn5qtin = 'level'; SET_DIMS.xn5qtin = [18, 24, 0, 0];
add('xn5qiron', p('M-20 8h40q0-17-18-17h-16q-6 0-6 17z', '#DCE3E8', 2.4) + p('M-14-9q0-13 14-13h8q6 0 5 5q-1 3-5 3h-8q-5 0-5 6z', '#3F6F9F', 2.2), [22, 24], [0, -16, 100, 0]); SET_HOLDS.xn5qiron = 'level';
add('xn5qboard', L('M-26-50L22 0M22-50L-26 0', 5) + L('M-26-50L22 0M22-50L-26 0', 2.2, '#A9AEB8') + p('M-48-58h84q14 0 20 5q-6 5-20 5h-84z', '#CFE0EA', 2.4) + p('M-34-60q16-6 36-3l20 3v3h-56z', '#FFFDF5', 1.8), [58, 66]);
const qshirt = c => p('M-20-8q20-5 40 0v17h-40z', c, 2.2) + p('M-7-9L0-2L7-9', '#FFFDF5', 1.8) + L('M0-2V9', 1.3);
add('xn5qshirt', qshirt('#F7FAFC'), [22, 14], [0, 6, 100, 0]); SET_HOLDS.xn5qshirt = 'level'; SET_DIMS.xn5qshirt = [22, 14, 0, 0];
add('xn5qshirts', many(4, i => at(i % 2 ? 2 : -2, 8 - i * 11, 1, qshirt(['#F7FAFC', '#CFE0EA', '#F6E3C0', '#F7FAFC'][i]))), [26, 40], [0, 12, 100, 0]); SET_HOLDS.xn5qshirts = 'level'; SET_DIMS.xn5qshirts = [26, 40, 0, 0];
add('xn5qspoon', L('M0 22V-10', 4.4) + L('M0 22V-10', 2, '#C98F55') + o(0, -16, 6, 8, '#C98F55', 2), [8, 26], [0, 8, 100, 0]); SET_HOLDS.xn5qspoon = 'long';
add('xn5qsuit', o(0, 0, 4, 4, '#A9743F', 1.6) + `<g transform="translate(0 58)">${qcoat('#2E3340', p('M-10-54L0-28L10-54', '#FFFDF5', 2) + p('M-2-48h4l2 16l-4 5l-4-5z', '#A8323A', 1.3))}</g>`, [36, 84], [0, -1, 90, 0]); SET_HOLDS.xn5qsuit = 'hang'; SET_DIMS.xn5qsuit = [32, 44, 0, 38];
add('xn5qkgloves', at(4, -2, 1, qglove('#3A3F4C').replaceAll(QFLUFF, '#6A7078'), 14) + at(-5, 0, 1, qglove('#4A4F60').replaceAll(QFLUFF, '#6A7078')), [20, 24], [0, 12, 100, 0]);
add('xn5qpen', L('M0 12L0-9', 4.2) + L('M0 12L0-9', 2, '#3F6F9F') + L('M0 12v4', 1.8) + L('M1.8-7v7', 1.1), [4, 18], [0, 2, 100, 20]);
add('xn5qsheets', at(-16, 0, 1, p('M-12-2l20-5l7 5l-20 5z', QPAPER, 1.6) + L('M-5-2l11-3', 1.1, QPEN)) + at(12, 2, 1, p('M-12-2l20-5l7 5l-20 5z', QPAPER, 1.6) + L('M-5-2l11-3', 1.1, QPEN)), [32, 10]);
add('xn5qphoneside', b(-3, -18, 6, 34, '#3A3F4C', 2, 2) + L('M3-15V13', 1.6, '#9FD3E8'), [6, 20], [0, 4, 100, -8]);
// Only the receiver: one end at the ear, the other by the mouth, and the cord going down.
add('xn5qreceiver', L('M-2-16q-10 16 2 33', 9) + L('M-2-16q-10 16 2 33', 5, '#5E8279') + o(0, -17, 7, 5.5, '#5E8279', 2) + o(2, 18, 7, 5.5, '#5E8279', 2) + L('M-2 23q-9 6 0 12t-4 14q-6 6 2 12', 1.8), [12, 62], [-5, 1, 100, 0]);
Object.assign(SET_HOLDS, { xn5qkgloves: 'level', xn5qpen: 'long', xn5qphoneside: 'long', xn5qreceiver: 'long' });
add('xn5qfrontdesk', b(-132, -78, 264, 84, '#B98050', 2, 2.8) + b(-136, -84, 272, 9, '#E4BE8A', 2, 2.4) + L('M-50-75V4M44-75V4', 1.6, '#8A5A34'), [138, 88]);
// Bed, blanket, soup.
add('xn5qblanket', many(3, i => b(-26 + i, -8 - i * 8, 52 - i * 2, 9, '#8C919C', 4, 2)), [30, 28]);
const QFUTON = '#C9D6E8', QGRAY = '#8C919C';
const qbedbase = b(-82, -12, 164, 12, '#FFFDF5', 5, 2.4);
add('xn5qbed', qbedbase + b(-80, -28, 42, 17, '#FFFDF5', 7, 2.2) + p('M-66-20q0-17 15-17q14 0 15 15z', '#A4563F', 2) + p('M-56-10q2-20 20-20q50-8 96 2q22 4 22 20q-70 6-138-2z', QFUTON, 2.4) + L('M-30-26q8 8 4 18M10-30q6 12 0 22M46-28q6 10 2 20', 1.5, '#9AAAC2'), [86, 40]);
add('xn5qbed2', qbedbase + b(-80, -24, 36, 13, '#FFFDF5', 6, 2.2) + p('M-34-8q4-15 22-15q40-5 72 1q20 4 20 17q-58 4-114-3z', QFUTON, 2.4) + L('M10-24q6 10 0 18M42-23q6 8 2 16', 1.5, '#9AAAC2'), [86, 28]);
add('xn5qwrap', p('M-20-54q-20 4-28 24q-6 22-6 54h108q0-32-6-54q-8-20-28-24q8 14-2 26q-18 10-36 0q-10-12-2-26z', QGRAY, 2.6) + L('M-34-28q-6 22-6 50M34-28q6 22 6 50M-14-22q-4 20-3 44M14-22q4 20 3 44', 1.6, '#6C717C') + b(20, -16, 11, 8, QPAPER, 1, 1.5), [58, 60]);
add('xn5qwrap2', p('M-14-52q-16 4-20 22q-4 16-5 30h72q2-16-4-30q-6-18-19-22q6 12-2 20q-10 6-19 0q-9-8-3-20z', QGRAY, 2.4) + L('M-24-26q-4 12-4 24M22-26q5 12 4 24M0-20v18', 1.5, '#6C717C'), [44, 54]);
const qpot = p('M-30-30h60v22q0 9-9 9h-42q-9 0-9-9z', '#D9703A', 2.6) + b(-40, -25, 11, 7, '#3A3F4C', 2, 2) + b(29, -25, 11, 7, '#3A3F4C', 2, 2);
add('xn5qpot', qpot + o(0, -30, 30, 6, '#F2C26A', 2.2) + o(-9, -31, 4, 2, '#E4574D', 1) + o(8, -29, 4, 2, '#7BAE5F', 1) + L('M-12-42q-6-7 0-13t0-12M8-42q-6-7 0-13t0-12', 2, '#FFFDF5'), [42, 70]);
add('xn5qpotcloth', qpot + p('M-32-30q32-20 64 0z', '#D9703A', 2.4) + o(0, -42, 5, 4, '#3A3F4C', 1.8) + b(-13, -24, 26, 18, QPAPER, 1, 1.8) + L('M-9-18h18M-9-13h13', 1.3, '#4A4A52'), [42, 48]);
add('xn5qbowl', p('M-16-10h32q-2 12-10 12h-12q-8 0-10-12z', '#3F6F9F', 2.2) + o(0, -10, 16, 3.6, '#F2C26A', 1.8) + L('M-5-17q-4-5 0-9M5-17q-4-5 0-9', 1.6, '#FFFDF5'), [18, 28]);
// Mei's room. The same wall, with the curtain open or shut, and frost or snow in the window.
const qflakes = (n, x, y, w, h) => many(n, i => o(x + i * 37 % w, y + i * 23 % h, 2.4, 2.4, '#FFFFFF', .8));
const qpane = (sky, more) => b(30, 24, 104, 76, '#FFFDF5', 3, 2.6) + b(36, 30, 92, 64, sky, 1, 1.8) + more + L('M82 30v64M36 62h92', 2.4);
const qroom = pane => all('#F3E6D6') + pane + b(262, 84, 58, 68, '#C98F55', 3, 2.4) + L('M262 106h58M262 128h58', 1.8) + many(3, i => o(291, 96 + i * 22, 2.2, 2.2, K, 0)) + b(276, 66, 12, 18, '#FFFDF5', 1, 1.8) + p('M298 84v-10q-8-2-8-12h22q0 10-8 12v10z', '#7BAE5F', 1.8) + floor('#D8B48A') + flat(-60, 164, 460, 1.2, '#B98F62') + o(170, 180, 130, 12, '#E8C9C0', 1.8);
const qcold = qpane('#DCE9F0', p('M36 94v-22q14 8 20 22zM128 94v-20q-14 6-20 20zM36 30h22q-8 12-22 16zM128 30h-20q6 12 20 14z', '#FFFFFF', .8));
const qsnowpane = qpane('#B9C8D8', p('M36 94v-16l22-12l22 12l20-10l28 14v12z', '#FFFFFF', 1.6) + qflakes(14, 40, 34, 84, 50));
const qnightpane = qpane('#2F3A66', many(7, i => o(44 + i * 13, 40 + i * 19 % 44, 1.3, 1.3, '#FFF6C8', 0)) + p('M108 38q-9 8 2 15q-14 1-13-9q2-7 11-6z', '#FFE9A0', 0));
const qlamp = o(304, 62, 62, 54, '#FFE9A8', 0).replace('<ellipse', '<ellipse opacity=".55"') + L('M304 84V66', 3) + p('M288 66l8-20h16l8 20z', '#FFD97A', 2) + b(296, 80, 16, 4, '#8A5A3A', 1, 1.6);
const qshut = b(22, 18, 120, 6, '#8A5A3A', 2, 2) + p('M26 24h112v84q-56 8-112 0z', '#A9B4C8', 2.4) + many(6, i => L(`M${40 + i * 17} 26v80`, 1.4, '#8894AC'));
const qpair = (wide, art, line) => wide ? art : near(art);
SET_PLACES.xn5qroomnight = wide => qpair(wide, qroom(qnightpane).replaceAll('#F3E6D6', '#EBD3B0') + qlamp); SET_PLACES.xn5qroom = wide => qpair(wide, qroom(qcold)); SET_PLACES.xn5qroomsnow = wide => qpair(wide, qroom(qsnowpane)); SET_PLACES.xn5qbedam = wide => qpair(wide, qroom(qshut));
// The closet, close enough to see what sticks out of a boot.
const qcloset = (coat, slip) => all('#F3E6D6') + b(22, 2, 160, 172, '#6F5A4A', 2, 3) + b(12, -6, 10, 184, '#C98F55', 1, 2.4) + b(182, -6, 54, 184, '#D9A86C', 1, 2.6) + o(192, 92, 3, 7, '#8A5A3A', 1.8) + L('M24 20H180', 5) + L('M24 20H180', 2.2, '#A9AEB8') + (coat ? at(74, 82, 1.1, qcoat(QTEAL, qquilt + qfluff)) : at(74, 78, 1, qhanger)) + at(140, 82, 1, qcoat('#E8D9A8', p('M-10-54L0-42L10-54', 'none', 2))) + flat(-60, 176, 460, 120, '#D8B48A') + L('M-60 176H400', 2.4) + b(22, 168, 160, 8, '#8A7260', 0, 2)
  + (slip ? b(54, 110, 15, 22, QPAPER, 1, 1.8) + L('M58 115h7M58 119h6', 1.2, QPEN) : '') + at(64, 168, .95, qboot) + at(112, 168, .95, qboot);
SET_PLACES.xn5qcloset = () => qcloset(true, true); SET_PLACES.xn5qcloset2 = () => qcloset(false, true); SET_PLACES.xn5qcloset3 = () => qcloset(false, false);
// The street, on a windy day and on a white one.
const qstreet = snow => all(snow ? '#C6D2DE' : '#CFDDE6') + many(3, i => { const x = 8 + i * 112, c = ['#EADCC4', '#D8C8D0', '#CFD8C4'][i]; return b(x, 62, 88, 90, c, 1, 2.4) + p(`M${x - 8} 64l52-28l52 28z`, snow ? '#FFFFFF' : ['#8A6A5A', '#5F6F8A', '#A8604A'][i], 2.4) + b(x + 12, 80, 22, 20, '#8FB7D6', 1, 1.8) + b(x + 52, 108, 22, 44, '#A9743F', 1, 2); })
  + many(2, i => L(`M${104 + i * 112} 152v-54M${104 + i * 112} 116l-11-13M${104 + i * 112} 108l11-14`, 4, '#6F5A4A')) + floor(snow ? '#F4F8FB' : '#B9B3A8') + (snow ? many(7, i => o(-20 + i * 62, 153, 34, 6, '#FFFFFF', 0)) + qflakes(30, -10, 8, 350, 140) : many(4, i => L(`M${20 + i * 84} ${40 + i % 2 * 46}q24-10 44 0q10 8 2 12`, 1.8, '#FFFFFF')));
// Her boots, one careful step at a time.
SET_PLACES.xn5qsteps = () => all('#E4ECF3') + p('M-60 92q90-16 200-4t260-8v200H-60z', '#FFFFFF', 2) + many(3, i => o(20 + i * 42, 128 + i % 2 * 26, 15, 6, '#C6D4E2', 1.4)) + L('M206 -40V70M262 -40V52', 30) + L('M206 -40V70M262 -40V52', 25, '#FBDDC6') + at(204, 146, 1.9, qboot) + at(262, 124, 1.9, qboot) + p('M160 150q20-12 44-6t60-8t66 4v18h-170z', '#FFFFFF', 0) + qflakes(18, -10, 4, 350, 120);
SET_PLACES.xn5qstreet = wide => qpair(wide, qstreet(false)); SET_PLACES.xn5qstreetsnow = wide => qpair(wide, qstreet(true));
// The dry cleaner's: clean things in plastic on a rail, the counter, the hook for Mei's coat, and the door.
const qbag = (x, c) => b(x, 30, 24, 62, c, 5, 2) + L(`M${x + 12} 30v-8`, 2) + p(`M${x - 2} 32q14-8 28 0v66h-28z`, '#FFFFFF', 1, '#C8D4DC').replace('<path', '<path opacity=".34"');
const qshop = (o2 = {}) => all('#E6EEE8') + b(-60, 0, 460, 12, '#7FA08F', 0, 2) + L('M-20 22H236', 5) + L('M-20 22H236', 2.2, '#A9AEB8') + many(8, i => qbag(-8 + i * 30, ['#2E3340', '#F7FAFC', '#A9794F', '#C8596A', '#5F7FA8', '#F7FAFC', '#6F8A5A', '#8A6AA0'][i]))
  + L('M262 62v8q0 5-5 5', 4) + b(252, 54, 20, 9, '#C98F55', 2, 1.8) + b(288, 28, 62, 124, '#8C97A0', 2, 2.6) + b(295, 36, 48, 84, o2.dark ? '#33405F' : '#CFE6F0', 1, 2) + say(319, 64, 10, 'クリー', o2.dark ? '#8C97A0' : '#3F6F9F') + say(319, 78, 10, 'ニング', o2.dark ? '#8C97A0' : '#3F6F9F') + o(296, 130, 3, 3, '#FFE48A', 1.6)
  + b(-60, 108, 296, 44, '#C98F55', 2, 2.6) + b(-60, 104, 302, 8, '#E4BE8A', 2, 2.2) + L('M40 112v40M140 112v40', 1.6, '#9A6A3A') + b(14, 88, 26, 16, '#8FB7D6', 2, 2) + b(198, 90, 28, 14, '#E4574D', 2, 2) + (o2.more || '') + floor('#D5D9D6') + (o2.coat ? at(262, 134, .95, SET_PROPS.xn5qmycoat) : '');
const qdark = `<rect x="-60" y="-260" width="460" height="520" fill="#151B38" opacity=".5"/>`;
SET_PLACES.xn5qshop = wide => qpair(wide, qshop({ coat: 1 })); SET_PLACES.xn5qshopopen = wide => qpair(wide, qshop()); SET_PLACES.xn5qshopdark = wide => qpair(wide, qshop({ dark: 1, coat: 1 })) + qdark;
SET_PLACES.xn5qnomorning = wide => qpair(wide, qshop({ more: many(3, i => at(84 + i * 42, 96, 1, many(3 - i % 2, j => at(0, -j * 11, 1, qshirt(['#F7FAFC', '#CFE0EA', '#F6E3C0'][(i + j) % 3]))))) }));
SET_PLACES.xn5qweather = wide => qpair(wide, qshop({ coat: 1, more: L('M150 104v-10M182 104v-10', 3) + b(126, 62, 80, 34, '#FFF1B8', 3, 2.4) + say(166, 76, 11, 'めいの天気') + o(146, 87, 5, 5, '#F4A93C', 1.4) + p('M158 91q-3-7 4-7q3-6 9-1q6 0 4 8z', '#FFFFFF', 1.4) + many(3, i => o(184 + i * 6, 84 + i % 2 * 5, 2, 2, '#8FB7D6', 1)) }));
// The last day of March: window and closet both open.
const qblossom = (x, y, k = 1) => at(x, y, k, many(5, i => `<g transform="rotate(${i * 72})">${p('M0 0q-6-6-3-11l3 2l3-2q3 5-3 11z', QPINK, 1)}</g>`) + o(0, 0, 1.8, 1.8, '#E4788F', 0));
const qspring = all('#FBF1DC') + b(118, 18, 112, 84, '#FFFDF5', 3, 2.6) + b(124, 24, 100, 72, '#BFE3F2', 1, 1.8) + L('M124 84q40-34 100-52M168 56l12-24M196 42l16 18', 4, '#8A6A5A') + many(13, i => qblossom(132 + i * 31 % 88, 34 + i * 17 % 54, .95)) + b(104, 14, 12, 92, '#F4B8A0', 2, 2) + b(232, 14, 12, 92, '#F4B8A0', 2, 2) + b(10, 22, 78, 130, '#6F5A4A', 2, 2.6) + L('M12 34h74', 4) + L('M12 34h74', 1.8, '#A9AEB8') + at(34, 84, .8, qcoat('#E8D9A8', '')) + at(66, 84, .8, qcoat('#F6C8C0', '')) + b(262, 84, 58, 68, '#C98F55', 3, 2.4) + L('M262 106h58M262 128h58', 1.8) + many(3, i => o(291, 96 + i * 22, 2.2, 2.2, K, 0)) + floor('#E4C294') + p('M120 160h110l30 40h-170z', '#FFF0BE', 0) + many(5, i => o(128 + i * 29, 164 + i % 3 * 9, 3, 1.8, QPINK, .8));
SET_PLACES.xn5qspring = wide => qpair(wide, qspring);
// Jun's kitchen, and the front of Mei's door.
const qkitchen = all('#EAF0E4') + many(9, i => L(`M${-40 + i * 46} 20v72`, 1, '#C8D4C0')) + many(4, i => L(`M-60 ${20 + i * 24}H400`, 1, '#C8D4C0')) + b(-60, 104, 460, 9, '#DCE3E8', 0, 2.4) + b(-60, 113, 460, 60, '#F7F3EA', 0, 2.4) + b(34, 98, 74, 8, '#3A3F4C', 2, 2) + b(46, 122, 50, 30, '#8C97A0', 2, 2) + L('M210 28H316', 3.4, '#A9AEB8') + many(3, i => L(`M${226 + i * 34} 28v20`, 2) + o(226 + i * 34, 56, 9, 9, ['#DCE3E8', '#C98F55', '#DCE3E8'][i], 2)) + b(262, 84, 22, 20, '#E4574D', 2, 2) + floor('#CFC4B4', 173);
SET_PLACES.xn5qkitchen = () => near(qkitchen);
const qdoor = all('#D6DADC') + b(-60, 0, 460, 14, '#AEB6BC', 0, 2.4) + b(206, 26, 72, 126, '#6F8AA0', 2, 2.8) + o(242, 62, 3, 3, '#FFFDF5', 1.6) + b(214, 84, 7, 20, '#C9CED2', 2, 1.8) + b(290, 74, 12, 18, '#FFFDF5', 2, 2) + o(296, 84, 2.6, 2.6, '#3F6F9F', 1) + b(286, 48, 40, 17, '#FFFDF5', 1, 2) + say(306, 61, 12, '203') + b(20, 42, 92, 50, '#BFD3DE', 2, 2.4) + L('M66 42v50', 2) + floor('#B4B0A8') + p('M200 156h84l10 14h-104z', '#8A6A4A', 2);
SET_PLACES.xn5qdoor = wide => qpair(wide, qdoor);
// Two places at once, for the telephone call.
SET_PLACES.xn5qcall = () => all('#C9CCD8') + qshutin() + flat(170, -260, 230, 412, '#E6EEE8') + L('M176 22H400', 4) + many(4, i => qbag(186 + i * 38, ['#F7FAFC', '#A9794F', '#5F7FA8', '#C8596A'][i])) + flat(-60, 152, 230, 110, '#B9A58E') + flat(170, 152, 230, 110, '#D5D9D6') + L('M-60 152H400', 2.4) + b(166, -260, 8, 520, '#FFFDF5', 0, 2.4);
function qshutin() { return `<g transform="translate(6 8) scale(.9)">${qshut}</g>`; }
// The notes themselves. Mei writes in round blue letters, Umeko in big strong black ones, and Jun's lines go downhill.
const qdesk = c => all(c) + many(6, i => L(`M-60 ${20 + i * 34}q230 8 460-4`, 1.2, '#00000018'));
const qlines = (lines, x, y, step, size, c, lean = 0) => lines.map((s, i) => say(x, y + i * step, size, s, c, lean ? `transform="rotate(${lean} ${x} ${y})"` : '')).join('');
const qsheet = (lines, turn, size, w, h, more = '') => `<g transform="rotate(${turn} 170 100)">` + b(170 - w / 2, 100 - h / 2, w, h, QPAPER, 1, 3) + qlines(lines, 170, 100 - (lines.length - 1) * (size + 11) / 2 + size * .35, size + 11, size, QPEN) + more + '</g>';
const QN = { n1: ['今日は、寒いですね。', '手袋をしたほうがいいです。', 'わたしより'], n2: ['雪ですね！', 'ゆっくり歩いたほうがいいです。', 'わたしより'], n4: ['今日は、休んだほうがいいです。', 'お店に、電話ができますか。', 'わたしより'] };
SET_PLACES.xn5qn1 = () => qdesk('#9FB3BE') + qsheet(QN.n1, -3, 18.5, 306, 108); SET_PLACES.xn5qn2 = () => qdesk('#8A6A58') + qsheet(QN.n2, 3, 18, 306, 108);
const qupright = (cols, x, y, step, size) => cols.map((c, i) => [...c].map((ch, j) => say(x - i * step + (/[。、]/.test(ch) ? size * .5 : 0), y + j * (size + 2) - (/[。、]/.test(ch) ? size * .5 : 0), size, ch, QPEN)).join('')).join('');
SET_PLACES.xn5qn1b = () => qdesk('#C9A27A') + `<g transform="rotate(5 150 100)">` + b(94, 10, 112, 180, QPAPER, 1, 3) + qupright(['ほらね。'], 150, 62, 30, 32) + '</g>' + at(284, 140, 1.9, qglove('#E4574D'), -20);
SET_PLACES.xn5qn3 = () => qdesk('#4FA3A0') + `<g transform="rotate(-2 170 100)">` + p('M48 26l246-3l2 152l-250 2z', QPAPER, 3) + qlines(['あなたは、だれですか。'], 170, 72, 26, 21, QPEN) + say(170, 130, 30, 'わたしです。', INK) + say(226, 164, 24, 'うめこ', INK) + '</g>';
SET_PLACES.xn5qn4 = () => qdesk(QGRAY) + qsheet(QN.n4, 2, 17, 282, 158, b(136, 12, 68, 20, '#F0E3B0', 1, 1.6));
SET_PLACES.xn5qn5 = () => qdesk('#D9703A') + `<g transform="rotate(3 170 100)">` + b(42, 20, 256, 160, QPAPER, 2, 3) + many(5, i => L(`M42 ${52 + i * 29}H298`, 1, '#C8D4DC')) + qlines(['スープです。', '温めたほうがいいです。', '返事は、いりません。', 'じゅんより'], 168, 50, 32, 18, '#4A4A52', 3) + '</g>';
// The March page of the shop's own calendar, cut into five: 1 to 30 in the middle, the 3 at the top left, and the 31 alone in the sixth row, as it is when March begins on a Friday.
const QCUT = { n2: [0, 0, 170, 58], see: [170, 0, 70, 114], n1: [70, 114, 170, 56], tired: [0, 58, 70, 112], heavy: [70, 58, 100, 56] };
let qpageart = '';
const qpage = () => qpageart ||= '<g>' + flat(0, 0, 240, 170, '#CFE9F4') + p('M0 128q60-14 120-2t120-4v48H0z', '#DDEFC8', 0) + L('M-4 88q50-20 90-52t154-26M30 72l-16 34M200 18l14 74M120 24l44 14', 4.4, '#8A6A5A') + many(34, i => { const x = 10 + i * 47 % 224, y = 10 + i * 29 % 100; return x > 62 && x < 178 && y > 46 ? '' : qblossom(x, y, 1.3); }) + many(4, i => qblossom(10 + i * 15, 124 + i % 2 * 24, 1.1)) + [[196, 128], [212, 142], [184, 150], [226, 126]].map(([x, y]) => qblossom(x, y, 1.1)).join('')
  + b(72, 54, 96, 78, QPAPER, 2, 1.6) + [...'日月火水木金土'].map((d, i) => say(79 + i * 13.6, 66, 6.5, d, i ? K : '#C8354A')).join('') + many(31, i => { const c = (i + 5) % 7, w = Math.floor((i + 5) / 7); return say(79 + c * 13.6, 75 + w * 9.3 + (w === 5 ? 5.5 : 0), 8.6, String(i + 1), c ? K : '#C8354A'); }) + o(34, 58, 21, 21, QPAPER, 2.2) + say(34, 68, 30, '3', '#C8354A') + '</g>';
const qpiece = (key, x, y, k, turn = 0) => { const [cx, cy, cw, ch] = QCUT[key]; return at(x, y, k, `<clipPath id="xn5qcut-${key}"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}"/></clipPath><g transform="translate(${-cx - cw / 2} ${-cy - ch / 2})"><g clip-path="url(#xn5qcut-${key})">${qpage()}</g>${b(cx, cy, cw, ch, 'none', 0, 2 / k)}</g>`, turn); };
const qtogether = keys => keys.map(k => { const [cx, cy, cw, ch] = QCUT[k]; return qpiece(k, 50 + cx + cw / 2, 15 + cy + ch / 2, 1); }).join('');
SET_PLACES.xn5qb1 = () => qdesk('#C98F55') + qpiece('n1', 170, 100, 1.85, -3); SET_PLACES.xn5qb2 = () => qdesk('#C98F55') + qpiece('n2', 170, 100, 1.7, 3);
SET_PLACES.xn5qbacks = () => qdesk('#C98F55') + qpiece('n2', 108, 48, 1, -4) + qpiece('see', 284, 74, 1, 5) + qpiece('n1', 186, 152, 1, 3) + qpiece('tired', 52, 140, .9, -5);
SET_PLACES.xn5qmarch = () => qdesk('#C98F55') + qtogether(['tired', 'see', 'n2', 'n1']);
SET_PLACES.xn5qmarchfull = () => all('#E6EEE8') + qtogether(['tired', 'see', 'n2', 'n1', 'heavy']) + many(2, i => o(64 + i * 212, 22, 4, 4, '#3F6F9F', 1.6));
// The fronts of all four, and the counter with what was in the pockets.
const qsmall = (lines, x, y, w, h, turn, size = 11) => at(x, y, 1, b(-w / 2, -h / 2, w, h, QPAPER, 1, 2.2) + qlines(lines, 0, -(lines.length - 1) * (size + 5) / 2 + size * .36, size + 5, size, QPEN), turn);
SET_PLACES.xn5qfront = () => qdesk('#C98F55') + qsmall(QN.n1, 112, 44, 190, 64, -3, 12) + qsmall(QN.n2, 190, 148, 190, 64, 3, 11.5) + at(280, 64, .62, b(-50, -84, 100, 168, QPAPER, 1, 3) + qupright(['ほらね。'], 0, -34, 30, 30), 5) + at(50, 138, .62, b(-50, -84, 100, 168, QPAPER, 1, 3) + qupright(['つかれました', 'ね。', 'あまい物を、', 'どうぞ。'], 35, -52, 24, 19), -4);
const qacorn = (x, y, t) => at(x, y, 1.5, p('M-8-3h16q0 13-8 17q-8-4-8-17z', '#C98436', 2) + p('M-10-3q1-9 10-9t10 9z', '#7A5232', 2) + L('M0-12v-5', 2.4), t);
SET_PLACES.xn5qcounter = () => qdesk('#C98F55') + at(76, 72, 1, o(0, 0, 15, 15, 'none', 9) + o(0, 0, 15, 15, 'none', 5, '#E4BE4A') + L('M15 0h46M50 0v13M60 0v11', 8) + L('M15 0h46M50 0v13M60 0v11', 4, '#E4BE4A'), 20) + qacorn(72, 140, -14) + qacorn(122, 150, 22) + qsmall(QN.n1, 226, 106, 196, 68, 4, 12.5);
SET_PLACES.xn5qcounter2 = () => qdesk('#C98F55') + `<g transform="rotate(-3 150 100)">${b(52, 26, 180, 146, QPAPER, 2, 3)}</g>` + L('M276 168L304 62', 11) + L('M276 168L304 62', 7, '#3F6F9F') + L('M273 180L276 168', 4);
SET_PLACES.xn5qthree = () => qdesk('#C98F55') + b(216, 62, 54, 76, '#D9B98A', 2, 2.6) + L('M230 62q0-22 13-22t13 22', 3, '#8A5A3A') + at(74, 112, 1.55, qcoat(QTEAL, qquilt + qfluff)) + at(178, 174, 1.15, SET_PROPS.xn5qboots) + at(290, 140, 1.6, SET_PROPS.xn5qtin);
// Mei's coat on its hook, with something in the pocket, and with a hand.
const qbigcoat = c => all(c) + b(132, 2, 76, 14, '#C98F55', 3, 2.4) + p('M62 40q26-22 108-22t108 22l30 230h-276z', QTEAL, 3) + L('M170 36V260', 2.2) + L('M56 84q114 22 228 0M50 132q120 22 240 0', 2, '#2F6F6C') + p('M92 42q-4-22 18-20q10-16 28-6q16-12 32-4q16-8 32 4q18-10 28 6q22-2 18 20q0 20-20 18q-10 14-26 4q-16 10-32 2q-16 8-32-2q-16 10-26-4q-20 2-20-18z', QFLUFF, 2.6);
const qpocket = over => over + p('M196 122h76l6 62h-80z', QTEAL, 2.6) + L('M198 132h75', 1.8, '#2F6F6C');
SET_PLACES.xn5qpocketin = () => all('#CFDDE6') + `<g transform="translate(340 0) scale(-1 1)">${qbigcoat('#CFDDE6') + qpocket(L('M300 26Q318 84 262 112', 42) + L('M300 26Q318 84 262 112', 36, QTEAL) + L('M258 112L238 140', 24) + L('M258 112L238 140', 18, '#FFDDC6') + L('M276 92l12 26', 3, '#2F6F6C'))}</g>`;
SET_PLACES.xn5qmycoat2 = () => qbigcoat('#E6EEE8') + qpocket(`<g transform="rotate(6 236 110)">${b(210, 88, 50, 60, QPAPER, 1, 2.4)}${L('M218 98h34M218 108h26', 3, INK)}</g>`);
SET_PLACES.xn5qmycoatdark = () => qbigcoat('#AAB4B4') + qpocket(L('M400 74L268 96', 40) + L('M400 74L268 96', 34, '#4A62A0') + L('M270 96L240 134', 26) + L('M270 96L240 134', 20, '#F2CDA6') + L('M266 78l6 34', 3)) + qdark;
SET_PLACES.xn5qtext = () => qdesk('#8C919C') + b(84, -12, 172, 224, '#3A3F4C', 14, 3) + b(94, -6, 152, 212, '#F4F8FA', 6, 2) + b(94, -6, 152, 32, '#8FC0D8', 4, 2) + say(170, 16, 14, 'じゅん') + p('M108 48h124q8 0 8 8v56q0 8-8 8h-114l-14 12v-76q0-8 4-8z', '#FFFFFF', 2.4) + qlines(['何か、いりますか。', '返事は、', 'いつでもいいです。'], 172, 70, 20, 13, K);
SET_PLACES.xn5qtag = () => all('#A9794F') + L('M170-60V260', 2.4, '#7A5232') + many(2, i => o(184, 40 + i * 118, 11, 11, '#5F3F28', 2.6)) + L('M184 46q-30 20-58 34', 3.4, '#FFFDF5') + `<g transform="rotate(-6 120 120)">` + p('M50 84h132l14 18v66h-146z', QPAPER, 3) + o(182, 104, 4, 4, '#A9794F', 1.8) + qlines(['今日は、寒いですね。', '手袋をしたほうが', 'いいです。'], 116, 112, 21, 12.5, QPEN) + '</g>';

// ---------- What's This, Koko? episodes 5 to 8 ----------
add('xn5lno', label('いいえ'), [24, 10]);
// The box with a window cut in its side. The hole is a real one, so whoever is inside can be seen through it.
const winbox = b(-38, -50, 76, 11, '#D9A868', 0, 0) + flat(-38, -50, 20, 50, '#D9A868') + flat(18, -50, 20, 50, '#D9A868') + flat(-38, -16, 76, 16, '#D9A868') + p('M-38-50h76v50h-76zM-18-40h36v24h-36z', 'none', 2.6) + L('M-38-8h20M18-8h20', 1.2, '#B9853F');
add('xn5zwinbox', winbox, [40, 52]);
const inwin = face => `<clipPath id="xn5zw"><rect x="-18" y="-40" width="36" height="24"/></clipPath>` + flat(-18, -40, 36, 24, '#8A6236') + `<g clip-path="url(#xn5zw)">${at(0, 22, .8, face)}</g>` + winbox;
add('xn5zcarry', inwin(twin(openEyes + o(0, -57, 2.6, 2.8, '#C8394A', 1.2))), [40, 27], [0, -25, 80, 0]);
add('xn5zempty', flat(-18, -40, 36, 24, '#8A6236') + winbox, [40, 27], [0, -25, 80, 0]);
SET_DIMS.xn5zcarry = SET_DIMS.xn5zempty = [40, 27, 0, -25];
SET_PLACES.xn5zdark = () => all('#17131A') + flat(-60, 8, 460, 3, '#FFE9A8') + `<path d="M-60 11h460v26h-460z" fill="#FFE9A8" opacity=".12"/>` + L('M-60 11L60 200M400 11L280 200', 2, '#2C242E');
// Outside: the street, Gran's house, the view from the box, the station, the narrow street and the repair shop.
const sky5 = all('#CDE8F2') + `<g fill="#FFFFFF">${[[60, 34, 1], [250, 24, .8]].map(([x, y, k]) => at(x, y, k, '<path d="M-26 8q-8-14 8-15q6-14 20-6q16-5 18 9q12 4 4 12z"/>')).join('')}</g>`;
const zhouse5 = (x, c, r, w = 92) => b(x, 72, w, 80, c, 1, 2.4) + p(`M${x - 8} 74L${x + w / 2} 36L${x + w + 8} 74z`, r, 2.4) + b(x + 12, 88, 24, 22, '#BFE3F2', 1, 2) + L(`M${x + 24} 88v22M${x + 12} 99h24`, 1.4) + b(x + w - 36, 104, 22, 48, '#8A5A3A', 1, 2) + o(x + w - 19, 130, 1.6, 1.6, '#FFE39A', 1);
const road5 = (f, fill = '#C9C4BC') => wide => wide ? f + floor(fill) + L('M-60 176H400', 1.4, '#AFA99F') : near(f);
const zlane5 = sky5 + zhouse5(-36, '#F1E2C6', '#8C5A4A') + zhouse5(84, '#DDE6D0', '#5F7F9A') + zhouse5(212, '#F3D9CC', '#B0694E') + b(326, 112, 60, 40, '#B9C79A', 6, 2.2);
const gran5 = sky5 + b(-60, 112, 120, 40, '#9CC07E', 8, 2.2) + b(290, 112, 120, 40, '#9CC07E', 8, 2.2) + b(84, 70, 170, 82, '#F6E6C8', 1, 2.8) + p('M66 74L169 22L272 74z', '#5E8C6A', 2.8) + o(122, 104, 18, 18, '#BFE3F2', 2.4) + L('M122 86v36M104 104h36', 1.8) + b(186, 92, 38, 60, '#A56F4B', 1, 2.4) + L('M205 92v60', 1.6) + b(232, 96, 12, 16, '#FFFDF5', 1, 1.6);
SET_PLACES.xn5zlane = road5(zlane5); SET_PLACES.xn5zhome = road5(gran5);
SET_PLACES.xn5zhina = road5(sky5 + b(-60, 118, 460, 34, '#9CC07E', 6, 2.2) + zhouse5(118, '#F3D9CC', '#C8614F', 110) + many(5, i => o(246 + i * 11, 140, 4.500, 4.500, ['#F2C14E', '#E4536A', '#FFFDF5'][i % 3], 1.4) + L(`M${246 + i * 11} 144v8`, 1.8, '#5E8C6A')));
const boxwin = f => all('#D9A868') + `<clipPath id="xn5zv"><rect x="40" y="18" width="260" height="164"/></clipPath><g clip-path="url(#xn5zv)">${f}</g>` + p('M40 18h260v164h-260z', 'none', 4) + L('M-60 150H40M300 150H400M-60 60H40M300 60H400', 1.6, '#B9853F');
SET_PLACES.xn5zview = () => boxwin(sky5 + flat(-60, 120, 460, 140, '#A9CF8C') + L('M-60 120H400', 2) + [[80, 1], [270, 1.15]].map(([x, k]) => at(x, 124, k, b(-5, -34, 10, 36, '#8A5A3A', 1, 2.2) + o(0, -56, 30, 28, '#7DB56E', 2.4))).join('') + L('M150 160l34-62M184 98h22v62', 5, '#5B86C4') + p('M184 98q-26 16-46 62h-12q18-54 54-70z', '#F2C14E', 2.4) + b(218, 138, 54, 6, '#A9774A', 1, 2) + b(218, 124, 54, 6, '#A9774A', 1, 2) + L('M224 144v14M266 144v14', 3));
const eki5 = sky5 + b(-60, 70, 250, 82, '#EFE3CF', 0, 2.8) + b(-66, 56, 262, 16, '#9A5646', 1, 2.6) + b(8, 96, 92, 56, '#6F8C99', 1, 2.4) + L('M54 96v56M31 96v56M77 96v56', 1.6) + b(20, 76, 68, 16, '#33658A', 2, 2) + say(54, 88, 11, 'えき', '#FFFDF5') + o(142, 40, 20, 20, '#FFFDF5', 2.8) + L('M142 40V27M142 40L133 45', 2.4) + o(142, 40, 2, 2)
  + b(212, 82, 86, 70, '#F4F1EA', 1, 2.6) + b(206, 72, 98, 12, '#4F6F8F', 1, 2.4) + b(226, 104, 30, 48, '#BFD6DE', 1, 2.2) + b(264, 104, 24, 22, '#BFE3F2', 1, 2) + say(255, 97, 9.5, 'こうばん') + o(255, 64, 5, 5, '#E4473C', 2) + b(320, 92, 80, 60, '#F3D0DA', 1, 2.4) + b(314, 82, 90, 12, '#F08FA6', 1, 2.2) + many(4, i => o(330 + i * 12, 136, 5, 5, ['#F2C14E', '#E4536A', '#FFFDF5', '#F08FA6'][i], 1.6) + L(`M${330 + i * 12} 141v11`, 2, '#5E8C6A'));
SET_PLACES.xn5zeki = road5(eki5, '#D2CCC2');
const post5 = b(-15, -62, 30, 50, '#E4473C', 5, 2.6) + b(-10, -52, 20, 5, '#5A2020', 1, 1.6) + b(-8, -40, 16, 12, '#FFFDF5', 1, 1.6) + b(-7, -12, 14, 14, '#9AA4AC', 0, 2.2);
const alley5 = all('#D9E2E4') + b(-60, 0, 170, 152, '#CDBBA4', 0, 2.6) + b(206, 0, 200, 152, '#BFAE98', 0, 2.6) + many(6, i => L(`M-60 ${24 + i * 22}H110M206 ${24 + i * 22}H400`, 1, '#AE9C85')) + b(110, 84, 96, 68, '#E6DCC8', 0, 2) + L('M110 84h96', 2.4) + at(246, 156, 1, post5);
SET_PLACES.xn5zalley = road5(alley5, '#B9B2A8');
const face5 = (x, y, r, h, m, c = '#FFFDF5') => o(x, y, r, r, c, 2) + L(`M${x} ${y}L${(x + r * .72 * Math.sin(m / 60 * 6.2832)).toFixed(1)} ${(y - r * .72 * Math.cos(m / 60 * 6.2832)).toFixed(1)}M${x} ${y}L${(x + r * .48 * Math.sin((h % 12 + m / 60) / 12 * 6.2832)).toFixed(1)} ${(y - r * .48 * Math.cos((h % 12 + m / 60) / 12 * 6.2832)).toFixed(1)}`, 1.6);
const cuckoo5 = (x, y, k = 1) => at(x, y, k, p('M-15 16v-24l15-13l15 13v24z', '#9A6340', 2) + L('M-5 16v14M5 16v9', 1.4) + o(-5, 31, 2.4, 3, '#E3B34C', 1.2)) + face5(x, y + 3 * k, 8.500 * k, 11, 20);
const shopfront5 = all('#C9BBA6') + many(5, i => L(`M-60 ${20 + i * 30}H400`, 1, '#B3A48D')) + b(40, 34, 300, 118, '#8A5A3A', 1, 2.8) + b(30, 14, 320, 24, '#F2E6C8', 2, 2.8) + say(190, 32, 17, 'しゅうり', '#7A3A2A') + b(54, 52, 128, 78, '#E9F3F2', 1, 2.6) + L('M54 112h128', 2) + face5(78, 76, 15, 10, 10) + face5(118, 80, 18, 3, 0, '#F6E2B8') + cuckoo5(158, 78, .95) + b(66, 116, 26, 12, '#C8614F', 2, 1.8) + b(104, 114, 30, 14, '#6F8C99', 2, 1.8) + b(146, 116, 24, 12, '#E3B34C', 2, 1.8)
  + b(204, 52, 112, 100, '#B98050', 1, 2.6) + b(212, 60, 44, 62, '#E9F3F2', 1, 2) + b(264, 60, 44, 62, '#E9F3F2', 1, 2) + L('M260 52v100', 2.2) + L('M234 60v62M286 60v62M212 90h44M264 90h44', 1.4);
SET_PLACES.xn5zshopout = road5(shopfront5, '#B9B2A8');
SET_PLACES.xn5zshopopen = road5(shopfront5 + b(208, 56, 54, 96, '#5A4636', 0, 2.2) + b(212, 78, 46, 4, '#8A5A3A', 0, 1.4) + face5(224, 69, 7, 4, 0) + b(238, 64, 14, 14, '#5E8279', 2, 1.6) + L('M262 52v100', 2.6), '#B9B2A8');
const radio5 = b(-30, -38, 60, 38, '#A9683C', 8, 2.6) + o(-12, -19, 12, 12, '#E8D2A6', 2) + L('M-20-24h16M-22-19h20M-20-14h16', 1.2, '#8A5A34') + b(7, -31, 18, 10, '#FFF3C4', 2, 1.8) + L('M14-31v10', 1.4, '#C8394A') + o(11, -11, 4, 4, '#E3B34C', 1.6) + o(22, -11, 4, 4, '#E3B34C', 1.6);
add('xn5zradio', radio5 + L('M-22-2V2M22-2V2', 4), [32, 42]);
const zinside5 = all('#E4D2B4') + [[18, 0], [74, 0]].map(([y]) => b(-60, y + 32, 400, 6, '#8A5A3A', 0, 2)).join('') + face5(16, 30, 15, 9, 15) + face5(58, 32, 13, 3, 40, '#F6E2B8') + cuckoo5(100, 24, .95) + face5(146, 31, 14, 6, 0) + at(198, 50, .72, radio5) + face5(246, 32, 13, 12, 30, '#DCE8E4') + cuckoo5(286, 24, .95) + face5(326, 30, 14, 2, 20)
  + at(26, 106, .76, radio5) + b(66, 82, 14, 24, '#6F8C99', 2, 2) + face5(106, 92, 12, 7, 10) + at(160, 106, .7, radio5.replaceAll('#A9683C', '#5E8279')) + o(216, 88, 15, 15, '#DCE8EE', 2.2) + L('M216 88l8-10M216 88l4 12M216 88l-12-3M216 103v3M208 106h16', 2) + face5(258, 92, 12, 4, 50, '#F6E2B8') + b(284, 78, 60, 74, '#A9774A', 1, 2.6) + many(3, i => b(290, 84 + i * 22, 48, 18, '#C79660', 1, 1.8) + o(314, 93 + i * 22, 2.4, 2.4, '#FFE39A', 1.2));
SET_PLACES.xn5zshop = wide => wide ? zinside5 + floor('#A98A68') + L('M-60 172H400M-60 192H400', 1, '#8A6E4E') : near(zinside5);
// A street map as big as a door, and every place on it is "here".
add('xn5zbigmap', b(-62, -124, 124, 118, '#FFFDF5', 2, 2.8) + L('M-62-88H62M-62-50H62M-26-124V-6M22-124V-6', 7, '#DCD3C2') + b(-54, -116, 22, 20, '#CFE6BE', 1, 1.4) + b(30, -42, 24, 26, '#BFE3F2', 1, 1.4) + b(-20, -80, 34, 24, '#F0DCC0', 1, 1.4) + o(-2, -50, 8, 8, '#E4473C', 2) + say(-2, -28, 15, 'ここ', '#C8394A') + L('M-50-6V2M50-6V2', 5), [64, 126]);
SET_HOLDS.xn5zkey2 = SET_HOLDS.xn5zkey3 = 'level';
// Keys two and three, and the heart with more lights on.
for (const [n, t] of [['2', '2'], ['3', '3']]) add('xn5zkey' + n, key(t), [40, 32], [-16, 0, 60, 0]);
const shutheart = (...c) => heart('#F0708A', o(0, -26, 7, 7, '#5A2436', 1.6) + p('M-4-22h8l4 20h-16z', '#5A2436', 1.6) + lights5(...c)), openheart = (...c) => SET_PROPS.xn5heartopen.replace(lights5(LIT5, DIM5, DIM5), lights5(...c));
add('xn5zlights2', shutheart(LIT5, LIT5, DIM5), [64, 62]); add('xn5zlights3', shutheart(LIT5, LIT5, LIT5), [64, 62]);
add('xn5zheartopen2', openheart(LIT5, LIT5, DIM5), [94, 88]); add('xn5zheartopen3', openheart(LIT5, LIT5, LIT5), [94, 88]);
// The living room with the clock taken down, with the cupboard open, and with a second photo on the wall.
add('xn5zclock', o(0, 0, 17, 17, '#FFFDF5', 2.6) + L('M0 0V-12M0 0H8', 2.2) + o(0, 0, 1.6, 1.6), [18, 18], [0, 0, 100, 0]);
const room5 = (h, m, more, less = s => s) => wide => wide ? less(living(h, m)) + more + floor('#D9B383') + L('M-60 170H400M-60 190H400M30 152v18M150 152v18M260 152v18M90 170v20M210 170v20M320 170v20', 1, '#B98E5E') : near(less(living(h, m)) + more);
SET_PLACES.xn5zbare = room5(9, 10, o(236, 28, 1.8, 1.8), s => s.replace(clock5(9, 10), ''));
SET_PLACES.xn5zopen = room5(15, 0, b(278, 80, 78, 70, '#5A3F2C', 2, 2.2) + at(302, 149, .8, SET_PROPS.xn5redcup) + at(324, 149, .8, SET_PROPS.xn5bluecup));
const people5 = [['#C9D2D6', '#F4CBA6', -13], ['#37314A', '#F4CBA6', 13]].map(([h, s, x]) => p(`M${x - 9} 20q1-10 9-10t9 10z`, x < 0 ? '#F29BB2' : '#F2C14E', 1.6) + o(x, 2, 7, 8, s, 1.6) + p(`M${x - 8} 1q0-10 8-10t8 10q-8-5-16 0z`, h, 1.4) + L(`M${x - 3} 5q3 3 6 0`, 1.2)).join('');
SET_PLACES.xn5zwall = room5(10, 20, at(118, 46, 1, `<g>${b(-27, -22, 54, 44, '#C79660', 2, 2.4) + b(-22, -17, 44, 34, '#E9F3F2', 1, 1.6)}<clipPath id="xn5zp"><rect x="-21" y="-16" width="42" height="32"/></clipPath><g clip-path="url(#xn5zp)">${people5 + at(0, 24, .36, twin(shutEyes + smile5))}</g></g>`));
// Inside the cupboard, as Koko saw it: two cups on the shelf, and a little light where the door is open.
const incup = cups => () => all('#33261E') + flat(232, -60, 46, 320, '#FFE9B0') + `<path d="M232-60h46l90 320h-250z" fill="#FFE9B0" opacity=".14"/>` + L('M232-60V260M278-60V260', 3) + flat(-60, 150, 292, 110, '#5A4030') + L('M-60 150H232', 3) + cups;
SET_PLACES.xn5zcupboard = incup(at(86, 150, 3, SET_PROPS.xn5redcup) + at(166, 150, 3, SET_PROPS.xn5bluecup)); SET_PLACES.xn5zcupboard2 = incup('');
add('xn5zphone9', b(-10, -18, 20, 36, '#37314A', 4, 2.2) + flat(-7.500, -14, 15, 27, '#E9F3F2') + say(0, -3, 6.500, '9:00'), [11, 19], [0, 13, 130, 0]);
