// The places in the trash stories. Everything is drawn for Kakueki, 400 x 240, with the same street and people as the trash game.
import { FRAMES, brush } from './art.js';
import { at, words, sack, bank, smoke, flame, truck, worker, worried, person, INK } from './psa-art.js';
const { r, c, e, p, ln } = brush, line = (q = '#7A878F', w = 1.5) => `stroke="${q}" stroke-width="${w}" stroke-linejoin="round"`;
const room = (o = {}) => FRAMES['kitchen-room']({ npc: '', ...o }), street = (o = {}) => FRAMES['gomi-room']({ town: 'city', npc: '', bags: 0, net: false, ...o });
const can = (x, y, q) => at(x, y, 1, r(-6, -18, 12, 18, q, 2) + e(0, -18, 6, 2, '#C9D2D6') + r(-6, -12, 12, 5, '#FFFFFF'));
// A bag you can see cans through.
const cans = (x, y, k = 1) => at(x, y, k, p('M-20 0q-8-4-6-18q3-16 17-19h18q13 3 17 19q3 14-6 18z', '#EAF4F7', line('#8CA3AE')) + `<g opacity=".8">${can(-11, -3, '#D9483B') + can(3, -3, '#3D8FC4') + can(14, -5, '#4FA05A') + can(-4, -14, '#F2C14E')}</g>` + p('M-20 0q-8-4-6-18q3-16 17-19h18q13 3 17 19q3 14-6 18z', '#FFFFFF55') + p('M-7-37l-7-10q7 1 10 4q4-4 7 0q5-3 10-4l-7 10z', '#EAF4F7', line('#8CA3AE')) + ln('M-7-37h13', '#E8776A', 3));
// A crow facing right. down: pecking at the ground.
const crow = (x, y, k = 1, down = false, flip = 1) => `<g transform="translate(${x} ${y}) scale(${k * flip} ${k})">${e(-2, 1, 17, 2.5, '#00000026')}${ln('M-3-8v8M3-8v8', '#2A2E38', 2)}<g class="pn-peck" ${down ? 'style="--peck:16deg"' : ''}>${p('M-34-17q8-4 14-5q6-11 20-11q14 0 16 11q0 13-15 15q-12 1-20-5q-8-1-15-5z', '#2A2E38') + p('M-18-20q9-8 21-4q-5 11-17 10z', '#414858') + (down ? c(17, -14, 8, '#2A2E38') + p('M22-10l9 9l-12-3z', '#565C6B') + c(18, -15, 2, '#FFFFFF') + c(18.5, -14.6, 1, INK) : c(14, -32, 8.5, '#2A2E38') + p('M21-35l13 4l-13 3z', '#565C6B') + c(16, -33, 2, '#FFFFFF') + c(16.5, -33, 1, INK))}</g></g>`;
const spill = ln('M150 206q-8 6-2 10M238 214l10-3', '#8C643E', 2) + p('M118 210l12-4l6 7l-13 4z', '#FFFFFF', line('#A9B5BB', 1)) + p('M214 199l10 3l-3 8l-11-3z', '#F7E6B5', line('#B98516', 1)) + p('M164 214q7-7 14 0z', '#F2C14E') + p('M92 200q5-5 9 0q-2 6-7 5z', '#D9483B') + ln('M252 203q8-6 17 0M256 203v5M261 201v7', '#9FB4BE', 1.8) + p('M190 218l14-1l-2 7l-11-1z', '#FFFFFF', line('#A9B5BB', 1)) + c(137, 222, 3, '#8CC084') + c(146, 224, 2.4, '#EE8434') + c(232, 222, 3, '#EE8434');
const torn = at(178, 200, 1.25, p('M-20 0q-9-5-4-17q4-12 14-14l6 3l7-4l6 5q10 3 13 11q3 11-4 16z', '#F7FAFB', line('#8CA3AE')) + p('M-10-4l4-12l6 5l6-8l5 9l-3 7z', '#5A4A42') + c(-2, -6, 3, '#EE8434') + c(5, -5, 2.5, '#8CC084') + ln('M-14-22l-6-8M12-24l8-6', '#8CA3AE', 2));
const broom = (x, y) => `<g class="pn-sweep" style="transform-origin:${x}px ${y - 60}px">${ln(`M${x} ${y - 62}L${x - 14} ${y - 8}`, '#A9794A', 4) + p(`M${x - 20} ${y - 13}l14 4l-5 14q-10-1-20-5z`, '#E2B45A', line('#A08423'))}</g>`;
// In front of whoever holds it, in their own units. The hose points at the fire on the right.
const extinguisher = ln('M2 23q22-8 32 4', '#2E3A43', 3) + p('M33 23l9 3l-3 7l-8-3z', '#2E3A43') + r(-9, 27, 18, 31, '#D9483B', 5, line('#8A2A1F')) + r(-4, 20, 8, 8, '#3B4A54', 1.5) + ln('M-4 19h13', '#2E3A43', 3) + r(-9, 46, 18, 5, '#FFFFFF');
const notice = (x, y, k = 1) => at(x, y, k, `<g transform="rotate(-4)">${r(-34, -13, 68, 25, '#D2303B', 2, line('#8E1420', 1.2)) + words(0, 7, '収集[しゅうしゅう]できません', 8.6, '#FFFFFF', { tiny: 4 })}</g>`);
const sheep = (x, y, o) => person('sheep', x, y, 1, o), bubble = (x, y, s) => at(x, y, 1, c(0, 0, 15, '#FFFFFF', line(INK, 2)) + p('M-7 12l-6 9l13-7z', '#FFFFFF', line(INK, 2)) + r(-7, 11, 10, 3, '#FFFFFF') + s), heart = p('M0 8C-6 4-9 0-9-4C-9-9-2-9 0-5C2-9 9-9 9-4C9 0 6 4 0 8z', '#E9575A');
export const SCENE = {
  kitchen: () => room({ night: true }) + at(292, 222, 1.35, sack()) + at(198, 88, .78, bank('sleepy')),
  aside: () => room({ night: true }) + at(292, 222, 1.35, sack()) + r(180, 92, 38, 20, '#F2C14E', 3, line('#A08423')) + at(199, 76, .72, bank('ok', true)) + r(181, 95, 36, 17, '#F2C14E', 3) + cans(224, 224, 1.3),
  dusk: () => street({ night: true }) + e(276, 197, 26, 4, '#00000030'),
  out: () => street({ night: true }) + at(184, 192, 1.2, sack()),
  net: () => street({ bags: 3, net: true }) + crow(148, 74, .8) + sheep(330, 136) + bubble(366, 92, heart),
  crows: () => street() + spill + torn + crow(112, 196, .95, true) + crow(236, 196, .9, true, -1) + crow(148, 74, .8, false) + broom(300, 206) + worried(sheep(330, 138, { arms: '-30,12 hold' })),
  swept: () => street({ bags: 1, net: true }) + crow(148, 74, .8) + sheep(330, 136) + bubble(366, 92, heart),
  sticker: () => street() + cans(190, 196, 1.45) + notice(190, 176, 1.12) + sheep(330, 138),
  home: () => room() + cans(282, 224, 1.45) + r(326, 100, 30, 24, '#FFFFFF', 1, line('#8C98A0', 1)) + words(341, 117, '資源[しげん]', 10, '#1F5FA8'),
  fire: () => street() + smoke(208, 128, 1.45) + at(190, 222, 1.02, truck({ load: 1 })) + flame(209, 186, 1.05) + flame(197, 180, .7) + worried(worker(120, 160, .95, 'redpanda', 'hold', extinguisher)),
  after: () => street() + e(64, 213, 46, 8, '#2E3A4333') + p('M20 212q20-22 44-16t44 16z', '#4A4F54') + p('M34 207q16-10 30-7t24 9z', '#33383C') + at(190, 222, 1.02, truck()) + smoke(208, 140, .6, '#A9B0B4') + worker(138, 160, .95),
};
export { crow, bubble, heart };
