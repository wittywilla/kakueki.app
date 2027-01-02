// Drawings for the town notices: posters, screens and the short ad. All original, in the same flat style as art.js.
import { FRAMES, brush, crew } from './art.js';
import { folk } from './daily-art.js';
import { segments } from './text.js';
const { r, c, e, p, ln } = brush;
export const INK = '#3A2B2B';
const line = (q = '#7A878F', w = 1.5) => `stroke="${q}" stroke-width="${w}" stroke-linejoin="round"`;
export const at = (x, y, k, s, more = '') => `<g transform="translate(${x} ${y}) scale(${k})${more}">${s}</g>`;
const FONT = 'font-family="Hiragino Sans,Noto Sans JP,Yu Gothic UI,sans-serif"';
// Words on a sign, with small readings above the kanji, as on real signs for everyone. x is the middle.
export function words(x, y, src, size, fill, { weight = 700, gap = 0, edge, tiny = 7 } = {}) {
  const segs = segments(src), w = s => [...s].reduce((a, ch) => a + (/[ -~]/.test(ch) ? .58 : 1) * size + gap, 0), all = segs.reduce((a, s) => a + w(s.t), 0) - gap; let left = x - all / 2, out = '';
  for (const s of segs) {
    out += `<text x="${left.toFixed(1)}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${gap ? `letter-spacing="${gap}"` : ''} ${edge ? `stroke="${edge}" stroke-width="${size * .22}" stroke-linejoin="round" paint-order="stroke"` : ''} ${FONT}>${s.t}</text>`;
    if (s.r) out += `<text x="${(left + (w(s.t) - gap) / 2).toFixed(1)}" y="${(y - size * .98).toFixed(1)}" font-size="${Math.max(tiny, size * .36).toFixed(1)}" font-weight="600" fill="${fill}" text-anchor="middle" ${edge ? `stroke="${edge}" stroke-width="${size * .14}" stroke-linejoin="round" paint-order="stroke"` : ''} ${FONT}>${s.r}</text>`;
    left += w(s.t);
  }
  return out;
}
const svg = (w, h, s, cls = '') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true">${s}</svg>`;
export const person = (kind, x, y, k, o) => folk(kind, x, y, k, o).replaceAll(' id="npc"', '');
// ---- things that turn up again and again ----
// A tied bag of trash standing on 0,0. o.q is its color.
export const sack = (o = {}) => p('M-17 0q-8-4-5-17q3-15 15-18h14q12 3 15 18q3 13-5 17z', o.q || '#F7FAFB', line('#8CA3AE')) + p('M-7-35l-7-10q7 1 10 4q4-4 7 0q5-3 10-4l-7 10z', o.q || '#F7FAFB', line('#8CA3AE')) + ln('M-7-35h14', '#E8776A', 3) + ln('M-12-9q3-11 7-15M10-10q-1-7-4-11', '#D3DFE5', 2);
export const bottle = (o = {}) => p('M-22-7q0-6 6-6h22l8 4h6v9h-6l-8 4h-22q-6 0-6-5z', '#CDE9F4', line('#5C93AC')) + r(18, -9.500, 6, 10, '#3D8FC4', 1.5) + r(-13, -13.5, 15, 18, o.label || '#4FA05A') + ln('M-10-8h9M-10-4h6', '#FFFFFF', 1.6) + ln('M-19-9v4', '#FFFFFF', 1.6);
// A power bank with a face: a thick slab with four lights, and a short loose cable. Once it's taped, the cable is gone and the tape covers the place where it goes in. mood: sleepy, squash, ok.
export const bank = (mood = 'sleepy', taped = false) => (taped ? '' : ln('M12-26q2-13 12-11q9 3 7 14', '#6B7780', 3.5) + r(27, -24, 8, 9, '#3B4A54', 2) + r(28.5, -15, 5, 5, '#C9D2D6', 1, line('#6B7780', 1))) + r(-20, -28, 44, 56, '#9FB0B9', 9, line(INK, 2.4)) + r(-20, -28, 38, 56, '#FFFFFF', 9, line(INK, 2.4)) + [-9.5, -4.500, .5, 5.500].map((x, i) => c(x - 1, -19, 1.7, mood === 'ok' ? (i < 1 ? '#3A9560' : '#CBD5DA') : mood === 'squash' ? '#D9483B' : i < 3 ? '#3A9560' : '#CBD5DA')).join('') + (taped ? p('M3-31h15v9h-15z', '#F2C14E', line('#A08423', 1.2)) + ln('M7-31v9M14-31v9', '#D9A62E', 1) : '')
  + (mood === 'squash' ? ln('M-10-6l6 3l-6 3M10-6l-6 3l6 3', INK, 2.2) + e(0, 7, 3, 4, INK) : mood === 'ok' ? c(-7, -3, 2.4, INK) + c(7, -3, 2.4, INK) + ln('M-4 4q4 4 8 0', INK, 2) : ln('M-10-3q3 3 6 0M4-3q3 3 6 0', INK, 2.2) + ln('M-2 5h4', INK, 2)) + e(-12, 3, 3, 2, '#F29C9C') + e(12, 3, 3, 2, '#F29C9C') + p('M1 12l-5 7h4l-1 6l6-8h-4z', '#3A9560');
export const smoke = (x, y, k = 1, q = '#5B6166') => at(x, y, k, `<g class="pn-smoke">${c(0, 0, 11, q, 'opacity=".9"') + c(-9, -15, 14, q, 'opacity=".75"') + c(8, -28, 17, q, 'opacity=".55"') + c(-6, -48, 20, q, 'opacity=".32"')}</g>`);
export const flame = (x, y, k = 1) => at(x, y, k, `<g class="pn-flame">${p('M0 0q-15-2-13-16q1-7 7-13q0 7 4 8q-1-12 7-19q-1 9 5 15q5 6 3 14q-2 10-13 11z', '#EE7A2C') + p('M0 0q-8-1-7-9q1-5 4-7q1 4 3 4q0-6 4-9q0 5 3 9q3 11-7 12z', '#FFD15C')}</g>`);
// A garbage truck facing right, standing on 0,0 at its back wheel side. In left-hand traffic, that's how it looks beside the far sidewalk.
export const truck = (o = {}) => e(96, 2, 104, 5, '#00000026') + p('M6-20l-4-34q0-8 5-14l16-22h16v72H8z', '#5FA0BF', line('#2F6480', 2)) + p('M7-28l-2-25q0-6 4-11l11-15h7v51z', '#26343D') + (o.load ? at(17, -28, .52, sack()) : '') + r(36, -96, 92, 80, '#8CC7DF', 4, line('#2F6480', 2)) + r(36, -44, 92, 10, '#FFFFFF') + ln('M58-94v46M82-94v46M106-94v46', '#6FAEC8', 2) + words(82, -58, 'ごみ 収集車[しゅうしゅうしゃ]'.replace(' ', ''), 11.5, '#1F4A5F')
  + p('M134-16v-62q0-5 5-5h26q7 0 10 7l12 26q3 5 3 10v24z', '#FFFFFF', line('#2F6480', 2)) + p('M146-75h17q5 0 7 5l9 20h-33z', '#BFE3EC', line('#2F6480', 1.5)) + ln('M141-76v56M141-40h40', '#B8C6CC', 1.5) + r(147, -37, 8, 3, '#7A878F', 1) + r(184, -32, 6, 8, '#FFD15C', 2) + r(0, -22, 5, 9, '#D9483B', 1) + r(28, -18, 160, 8, '#3B4A54', 2) + [52, 160].map(x => c(x, -9, 13, '#2E3A43') + c(x, -9, 5.5, '#C9D2D6')).join('') + r(150, -89, 14, 6, '#F2A33A', 2);
// The people who collect the trash: helmet, gloves and a bright vest.
const GASP = s => s.replace(/<path d="M-4 8q2 3 4 0q2 3 4 0"[^>]*>/, e(0, 10, 3, 3.8, INK));
export const worried = s => GASP(s);
export const worker = (x, y, k = .9, kind = 'redpanda', arms = '', held = '') => person(kind, x, y, k, { arms, coat: '#3F6E8C', wear: p('M-15 34q5-8 9-9l2 33h-11zM15 34q-5-8-9-9l-2 33h11z', '#F2D14E') + ln('M-14 47h10M4 47h10', '#FFFFFF', 3) + held, on: p('M-25-14q0-24 25-24t25 24z', '#FFFFFF', line('#8C98A0')) + r(-28, -16, 56, 5, '#FFFFFF', 2.5, line('#8C98A0')) + ln('M-8-36q-3 10-3 20M8-36q3 10 3 20', '#C9D2D6', 2) });

// ---- posters: 300 x 420 ----
const paper = s => svg(300, 420, s);
const POSTER = {
  // Maimai's home is always with them, and so is the trash.
  home: () => paper(`<defs><linearGradient id="pnDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C4A86"/><stop offset=".55" stop-color="#E88E6B"/><stop offset="1" stop-color="#FBD08D"/></linearGradient></defs>${r(0, 0, 300, 420, 'url(#pnDusk)')}` + [[30, 30], [72, 58], [260, 36], [226, 78], [150, 22]].map(([x, y]) => c(x, y, 1.8, '#FFF3C4')).join('')
    + p('M0 236q60-46 130-28t170-22v234H0z', '#5C6E93') + p('M0 268q90-38 170-16t130-14v182H0z', '#4B7A62') + p('M244 250C222 272 262 284 238 308C210 334 90 336 30 386H214C236 352 288 322 274 294C262 274 242 268 257 250z', '#F0D9B0')
    + e(250, 251, 28, 4, '#00000022') + r(230, 220, 40, 31, '#FFF7E6', 1) + p('M223 223l27-22l27 22z', '#B5483A') + r(244, 232, 12, 19, '#8C5A3C') + r(259, 229, 8, 8, '#FFD15C') + r(233, 229, 8, 8, '#FFD15C')
    + e(112, 366, 78, 7, '#00000030') + at(118, 272, 1.6, crew('maimai') + ln('M-41 12q8 12 3 27M-30-3q24 6 46 24', '#F4E3C5', 2.6) + `<g transform="translate(-36 4) rotate(-50) scale(.62)">${sack({ q: '#FFFDF2' })}</g>`)
    + r(0, 84, 300, 86, '#FFF7E6') + r(0, 84, 300, 5, '#C4402F') + r(0, 165, 300, 5, '#C4402F') + words(150, 115, 'ごみは', 22, '#7A2A1E') + words(150, 155, '持[も]ち 帰[かえ]りましょう'.replace(' ', ''), 30, '#7A2A1E')
    + r(0, 384, 300, 36, '#3C2F4A') + words(150, 413, '家[いえ]が、どんなに 遠[とお]くても。'.replace(' ', ''), 16, '#FFF3D6')),
};

// ---- inside the train, for announcements: 400 x 240 ----
const view = s => svg(400, 240, s);
// The conductor has both wings free in here: no mug on a moving train.
const MUG = r(36, 22, 14, 15, '#FFFFFF', 3, 'stroke="#8C98A0" stroke-width="1.5"') + p('M50 26q7 0 7 4t-7 4', 'none', 'stroke="#8C98A0" stroke-width="2"') + ln('M40 18q-3-4 0-7M46 18q-3-4 0-7', '#B4C0C6', 2);
const BOARD = {
  bottle: () => view(FRAMES['train-in']({ weather: 'sun', place: {} }) + `<g>${person('bear', 92, 136, .82, { sit: true, coat: '#6A8F5B' })}${person('rabbit', 318, 136, .82, { sit: true, coat: '#B0563F' })}</g>` + e(206, 212, 32, 4, '#00000022') + at(206, 148, 1.12, crew('penda').replace(MUG, '')) + `<g class="pn-roll" transform="translate(150 0)"><g class="pn-dash">${ln('M-62 214h22M-70 222h28M-58 230h16', '#FFFFFF', 3)}</g><ellipse cx="0" cy="226" rx="25" ry="3.500" fill="#00000030"/><g transform="translate(0 220)"><g class="pn-spin">${bottle()}</g></g></g>`),
};

// ---- the fifteen-second ad: five pictures of three seconds ----
const dim = (q, s) => r(0, 0, 400, 240, q) + s;
const AD = {
  battery: [
    () => view(dim('#FBE8D3', r(0, 178, 400, 62, '#C9A070') + r(0, 174, 400, 6, '#A97F52') + r(34, 40, 88, 66, '#BDE4F4', 3, line('#FFFFFF', 6)) + ln('M78 40v66M34 73h88', '#FFFFFF', 4) + at(66, 88, .8, c(0, 0, 8, '#8CC084')) + e(282, 214, 62, 7, '#00000022') + p('M232 212q-12-6-8-38q2-22 10-36q46 12 94 0q10 14 12 36q4 32-8 38q-50 8-100 0z', '#F7FAFB', line('#8CA3AE', 2)) + e(281, 138, 47, 9, '#DCE8ED', line('#8CA3AE', 2)) + `<g class="pn-hop">${at(281, 116, 1.15, bank('sleepy'))}</g>` + p('M234 139q47 15 94 0l2 20q-50 12-98 0z', '#F7FAFB') + ln('M234 139q47 15 94 0', '#8CA3AE', 2) + ln('M246 176q4 16 2 26M318 172q-3 16 0 28M284 180v14', '#D3DFE5', 3))),
    () => view(dim('#28343C', p('M0 0h400v240H0z', '#28343C') + [60, 140, 220, 300].map(x => ln(`M${x} 0v240`, '#33424C', 3)).join('') + r(0, 206, 400, 34, '#1C262D') + [[70, 206, 1.9], [122, 210, 1.7], [88, 150, 1.5]].map(([x, y, k]) => at(x, y, k, sack())).join('') + at(206, 208, 1.7, sack({ q: '#E7EFF2' })) + `<g class="pn-wobble">${at(178, 128, 1.25, bank('squash'))}</g>` + `<g class="pn-press">${r(262, 20, 150, 186, '#8C98A0', 4, line('#5A6670', 3)) + [48, 88, 128, 168].map(y => r(262, y, 150, 9, '#A9B5BB')).join('') + r(254, 20, 14, 186, '#F2C14E', 2, line('#A08423', 2)) + [30, 62, 94, 126, 158].map(y => p(`M254 ${y + 14}l14-14v14l-14 14z`, '#3A2B2B')).join('')}</g>` + ln('M230 92l11-11M230 120h15M226 146l12 10', '#FFD15C', 5))),
    () => view(FRAMES['gomi-room']({ town: 'city', bags: 0, net: false, npc: '' }) + smoke(64, 118, 1.15) + at(40, 222, 1.16, truck({ load: 1 })) + smoke(56, 150, .8, '#3F464B') + worried(worker(312, 158, .95)) + ln('M276 104l-8-10M350 104l8-10M312 92v-12', '#F08A2C', 5)),
    () => view(FRAMES['gomi-room']({ town: 'city', bags: 0, net: false, npc: '' }) + r(0, 0, 400, 240, '#1C262D', 0, 'opacity=".28"') + at(150, 222, 1.16, truck()) + flame(173, 176, 1.25) + flame(160, 168, .9) + smoke(166, 128, 1.5) + worried(worker(56, 160, .95)) + r(74, 182, 15, 30, '#D9483B', 4, line('#8A2A1F')) + r(77, 176, 9, 7, '#3B4A54', 1) + ln('M84 180q16-6 24 2', '#2E3A43', 4) + `<g class="pn-spray">${p('M108 178q24-14 46-16v30q-26 0-46-8z', '#FFFFFF', 'opacity=".85"') + c(152, 166, 10, '#FFFFFF', 'opacity=".9"') + c(160, 182, 12, '#FFFFFF', 'opacity=".9"') + c(146, 192, 8, '#FFFFFF', 'opacity=".9"')}</g>`),
    () => view(dim('#DDF0E3', r(0, 186, 400, 54, '#B9D3BF') + r(0, 182, 400, 6, '#96B89E') + e(208, 220, 92, 8, '#00000022') + e(208, 133, 82, 15, '#5A4A1C', line('#A08423', 2.5)) + `<g class="pn-hop">${at(208, 104, 1.3, bank('ok', true))}</g>` + p('M126 133q6 15 82 15t82-15v75q0 8-8 8H134q-8 0-8-8z', '#F2C14E', line('#A08423', 2.5)) + r(146, 168, 124, 34, '#FFFFFF', 4) + words(208, 194, '電池[でんち] 回収[かいしゅう]'.replace(' ', ''), 17, '#5A4512') + ln('M104 92l-10-8M112 76l-5-12M312 92l10-8M304 76l5-12', '#3A9560', 5))),
  ],
};
export const PSA_ART = { poster: POSTER, board: BOARD, ad: AD };
