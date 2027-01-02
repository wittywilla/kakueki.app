// Everything drawn in the manga: people with bodies and hands, Mike in ink, props, backgrounds,
// and where bubbles and sound words may sit.
// The stage is 340 wide and 200 high (more is drawn above it for tall frames). A figure is drawn with its
// feet at the origin and placed by a camera: "wide" shows the floor, "mid" crops at the hips, "close" is a face.
import { PROPS, GRIPS, DIMS, BGS } from './manga-props.js';
import { STAFF, STAFF_HEAD } from './manga-staff.js';
import { THINGS, THING_HEAD } from './anime-things.js';
import { peopleKit, made, seated, sizeOf, topOf, PEOPLE, ANIMALS } from './anime-people.js';
import { CLOCK } from './story-names.js';
import { SET_PROPS, SET_GRIPS, SET_DIMS, SET_PLACES, SET_HOLDS, SET_TURNED } from './anime-sets.js';
import './anime-sets-n1.js';
import './anime-sets-zero.js';
import './anime-sets-n3.js';
import './anime-sets-n2.js';
import './anime-sets-n5.js';
import './anime-sets-n4.js';
import './anime-sets-new-n5.js';
import './anime-sets-new-n5b.js';
import './anime-sets-heart.js';
const K = '#1B1B1F', W = '#FFFEFA', G = '#C9C8CC', M = '#8C8B92', DOTS = 'url(#dots)', DENSE = 'url(#dense)';
// Anime draws these same people in colour, in parts that can move on their own. For manga `paint` is null, and every drawing is plain ink.
let paint = null;
const tint = (part, s) => (paint && s ? paint(part, s) : s), part = (cls, s) => (paint && s ? `<g class="${cls}">${s}</g>` : s);
export function painted(fn, draw) { const was = paint; paint = fn; try { return draw(); } finally { paint = was; } }
let LW = 2.4; // ink weight in local units; lowered for enlarged figures so close-ups do not get heavy lines
const r1 = v => Math.round(v * 10) / 10;
const p = (d, f = 'none', w = LW, s = K) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${r1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
const o = (x, y, a, b, f = W, w = LW) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${a}" ry="${b}" fill="${f}" stroke="${K}" stroke-width="${r1(w)}"/>`;
const b = (x, y, w, q, f = W, r = 0, s = LW) => `<rect x="${x}" y="${y}" width="${w}" height="${q}" rx="${r}" fill="${f}" stroke="${K}" stroke-width="${r1(s)}"/>`;
// Screen tone always gets paper underneath, so nothing behind shows through the dots.
const inked = (d, f, w) => (f === DOTS || f === DENSE ? p(d, W, w) : '') + p(d, f, w);
const tube = (d, w, f = W) => p(d, 'none', w + LW * 2) + p(d, 'none', w, W) + (f === W ? '' : p(d, 'none', w, f));
const DEFS = `<defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3" cy="3" r="1.25" fill="#8C8B92"/></pattern><pattern id="dense" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.5" cy="2.5" r="1.7" fill="#5A5A62"/></pattern><pattern id="check" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#FFFEFA"/><rect width="3.5" height="3.5" fill="#C9C8CC"/><rect x="3.5" y="3.5" width="3.5" height="3.5" fill="#C9C8CC"/><path d="M0 3.5h7M3.5 0v7" stroke="#1B1B1F" stroke-width=".7"/></pattern></defs>`;

// ---------- People ----------
const eyes = (y = -2) => [-9, 9].map(x => o(x, y, 2.8, 3.8, K, 0) + `<circle cx="${x + 1}" cy="${y - 1.5}" r="1" fill="${W}"/>`).join('');
const blush = () => p('M-19 5l-2 4M-15 5l-2 4M15 5l-2 4M19 5l-2 4', 'none', LW * .55, M);
export const HEART = 'M0 5q-7-4.500-7-9a3.500 3.500 0 0 1 7-1.500a3.500 3.500 0 0 1 7 1.500q0 4.500-7 9z';
// Mouth shapes for the five vowels and a closed one, for figures that talk. Only one shows at a time. `snout` ones are smaller and sit under a nose.
const IN = '#8C2F3C', TONGUE = '#F08A86';
const speech = snout => {
  const y = snout ? 6 : 5, k = snout ? .8 : 1, open = (w, h, t) => p(`M${-w * k} ${y}q${w * k}-2.500 ${w * 2 * k} 0q${.6 * k} ${h * k}-${w * k} ${h * k}t-${w * k}-${h * k}z`, IN, LW * .7) + (t ? `<ellipse cx="0" cy="${r1(y + h * k * .72)}" rx="${r1(w * k * .55)}" ry="${r1(h * k * .2)}" fill="${TONGUE}"/>` : '');
  return Object.entries({ a: open(6.500, 10, 1), i: open(7.500, 4.500, 0), u: o(0, y + 4, 2.600 * k, 3 * k, IN, LW * .7), e: open(7, 7, 1), o: o(0, y + 4.500, 4.200 * k, 5.200 * k, IN, LW * .7), n: p(`M${-4 * k} ${y + 3.500}q${4 * k} 2 ${8 * k} 0`) }).map(([v, d]) => `<g class="v v-${v}" display="none">${d}</g>`).join('');
};
// Each face comes as [eyes, mouth, marks], so an animated one can blink and speak.
const FACE = {
  happy: () => [p('M-13-2q4-5 8 0M5-2q4-5 8 0'), p('M-6 6q6 8 12 0z', M, LW * .8), blush()],
  eat: () => [p('M-13-2q4-5 8 0M5-2q4-5 8 0'), o(9, 8, 7, 5.5, W, LW * .8) + p('M-4 8q3 3 6 0', 'none', LW * .8), blush()],
  proud: () => [p('M-15-10l9 3M15-10l-9 3', 'none', LW * 1.15) + eyes(), p('M-6 7q6 6 12 0z', W, LW * .8)],
  shock: () => [o(-10, -2, 5.5, 6.5, W, LW * .8) + o(10, -2, 5.5, 6.5, W, LW * .8) + o(-10, -2, 1.6, 1.6, K, 0) + o(10, -2, 1.6, 1.6, K, 0), o(0, 11, 4.5, 5.5, K, 0)],
  angry: () => [p('M-15-10l9 5M15-10l-9 5', 'none', LW * 1.2) + eyes(-1), p('M-6 11q6-6 12 0'), p('M17-17l5 3M22-19l-2 6M15-13l5-1M20-12l3 4', 'none', LW * .7)],
  sad: () => [p('M-15-7l8-3M15-7l-8-3') + eyes(-1), p('M-5 10q5-4 10 0')],
  sweat: () => [eyes(-1), p('M-7 9q3-3 5 0t5 0t4 0'), p('M22-15q-5 7 0 9q5-2 0-9z', W, LW * .75)],
  dizzy: () => [p('M-13-6l7 7M-6-6l-7 7M6-6l7 7M13-6l-7 7'), p('M-7 9q3-3 5 0t5 0t4 0')],
  smug: () => [p('M-14-3h9M5-3h9', 'none', LW * 1.2) + p('M-15-9l9 1M15-9l-9 1', 'none', LW * .8), p('M-4 7q5 4 9-2')],
  sleepy: () => [p('M-13-1q4 4 8 0M5-1q4 4 8 0'), o(0, 10, 3, 2.4, W, LW * .8)],
  puzzled: () => [p('M-14-8.500q4-1 8-.5M5-9q4.500-5 9.500-1.500') + eyes(-1), p('M-4 10.500q2.500-2.500 4.500-.5t4.500-1')],
  plain: () => [eyes(-1), p('M-4 9h8')],
  // A small smile under raised brows, for pity or quiet pride; and eyes closed for a moment, awake but far away.
  gentle: () => [p('M-15-8q3-4 8-4.500M15-8q-3-4-8-4.500', 'none', LW * .9) + eyes(-1), p('M-5 8q5 4.500 10 0')],
  solemn: () => [p('M-15-8l8-2M15-8l-8-2', 'none', LW * .9) + p('M-13-1.500q4 3 8 0M5-1.500q4 3 8 0'), p('M-4 10h8')],
  cry: () => [p('M-15-8l8-3M15-8l-8-3') + p('M-14-3q4 4 8 0M6-3q4 4 8 0') + p('M-12.500 0q-3 9-1.500 14q1.500 3 4 0q1.500-6-.5-14zM12.500 0q3 9 1.500 14q-1.500 3-4 0q-1.500-6 .5-14z', W, LW * .6), p('M-5 14q5-9 10 0z', M, LW * .8)],
  laugh: () => [p('M-15-6l8 4l-8 4M15-6l-8 4l8 4'), p('M-9 4h18q0 11-9 11t-9-11z', M, LW * .8) + p('M-7.500 4h15v2.500h-15z', W, LW * .5), blush()],
  love: () => [[-9.5, 9.5].map(x => `<path transform="translate(${x} -1)" d="${HEART}" fill="${K}"/>`).join(''), p('M-6 7q6 8 12 0z', M, LW * .8), blush()],
  tired: () => [p('M-15-8.500l8-1M15-8.500l-8-1', 'none', LW * .8) + o(-9, -.5, 2.4, 2.6, K, 0) + o(9, -.5, 2.4, 2.6, K, 0) + p('M-14-3.500h10M4-3.500h10', 'none', LW * 1.1) + p('M-13 4.500q4 2.500 8 0M5 4.500q4 2.500 8 0', 'none', LW * .55, M), p('M-5 11q2.500-2.500 5 0t5 0'), p('M17 9q5 0 6 4q3 0 3 3', 'none', LW * .6, M)],
};
// Behind glasses the eyes stay small and centred in each lens.
const SPECS = {
  shock: () => [o(-10, -3, 2.2, 2.2, K, 0) + o(10, -3, 2.2, 2.2, K, 0) + p('M-15-14q5-4 10-1M5-15q5-3 10 1'), o(0, 12, 4.5, 5.5, K, 0)],
  smug: () => [p('M-14-2q4-4 8 0M6-2q4-4 8 0'), p('M-4 8q5 4 9-2')],
};
// Marks that stay on a face whatever the mood: Jii's moustache and the lines beside his eyes.
const EXTRA = { jii: () => p('M-19-4l-3-1.500M-19-1l-3 1M19-4l3-1.500M19-1l3 1', 'none', LW * .5, M) + p('M0 3q-5-3-11 1q4 5 11 2q7 3 11-2q-6-4-11-1z', G, LW * .5) };
const HAIR = {
  haru: () => p('M-25-2q-5-28 16-30q4-7 10-2q26 0 24 32q-5-7-7-13q-8 5-16-2q-9 7-18 2q-5 5-9 13z', K, LW * .8),
  mei: () => inked('M-26 18q-8-52 26-51t26 51q-6 3-9 0q2-15-1-26q-16 2-26-6q-5 7-8 9q-2 12 1 23q-4 3-9 0z', DENSE),
  boss: () => p('M-25-5q0-27 25-27t25 27q-4-3-6-11q-19-3-38 0q-2 8-6 11z', G),
  // The same job with longer hair: a ponytail at the back, and a lock beside each ear.
  attendant: () => inked('M-20 5Q-32 1-36 12Q-41 26-31 42Q-29 33-25 28Q-21 22-19 14z', DENSE) + o(-22, 9, 3.6, 4.6, W, LW * .7) + p('M-25.500-7Q-27 8-22.500 17Q-18 8-16-7zM25.500-7Q27 8 22.500 17Q18 8 16-7z', DENSE, LW * .8) + HAIR.clerk(),
  clerk: () => p('M-25-6q0-25 25-25t25 25z', K, LW * .8) + p('M-29-7h58', 'none', LW * 1.7) + o(0, -19, 4, 4, W, LW * .7),
  gran: () => o(0, -29, 11, 9, G, LW * .8) + p('M-26 1q-3-28 26-28t26 28q-5-5-8-13q-9-7-18-7t-18 7q-3 8-8 13z', G, LW * .8) + p('M-14-22q5 4 6 9M14-22q-5 4-6 9', 'none', LW * .5),
  // Ken wears a cap with the peak pulled round to the front; Jii is bald on top with a tuft over each ear.
  clerkbare: () => p('M-26 3q-5-32 26-32t26 32q-3-9-7-13q-9 3-19 2q-11 1-19-2q-4 4-7 13z', G, LW * .8),
  attendantbare: () => inked('M-20 5Q-32 1-36 12Q-41 26-31 42Q-29 33-25 28Q-21 22-19 14z', DENSE) + o(-22, 9, 3.6, 4.6, W, LW * .7) + p('M-25.500 8q-6-37 25.500-37t25.500 37Q26 13 22.500 17Q18 8 16-8q-9 3-16 2q-8 1-16-2Q-18 8-22.500 17Q-26 13-25.500 8z', DENSE, LW * .8),
  kenbare: () => p('M-26-5q-1 10 3 15q3-6 2-15zM26-5q1 8-2 13q-2-6-1-13z', K, LW * .6),
  ken: () => p('M-26-5q-1 10 3 15q3-6 2-15zM26-5q1 8-2 13q-2-6-1-13z', K, LW * .6) + p('M-26-6q-2-28 26-28t26 28q-26-8-52 0z', W) + p('M0-34v22M-15-30q-3 10-2 21M15-30q3 10 2 21', 'none', LW * .55) + p('M-6-12q22-8 38 4q1 4-3 5q-15-8-35-3z', K, LW * .6) + o(0, -34, 2.6, 2, K, 0),
  jii: () => o(-23.5, -8, 4.6, 8.5, G, LW * .7) + o(23.5, -8, 4.6, 8.5, G, LW * .7) + p('M-5-26q2-5 7-5M4-26.500q2-4 6-3', 'none', LW * .5),
  kid: () => p('M-26-1q-3-27 26-27t26 27q-4-4-6-9l-7 4l-5-6l-8 6l-7-6l-6 6l-6-4q-3 5-7 9z', DENSE, LW * .8) + p('M-2-27q0-8 7-10', 'none', LW),
};
// On an animal's head the eyes go above the muzzle and a little wider, the mouth under the nose, and marks clear of the ears.
const BAGS = () => p('M-13 4.500q4 2.500 8 0M5 4.500q4 2.500 8 0', 'none', LW * .55, M);
const SNOUT = { eyes: s => `<g transform="translate(0 -5) scale(1.12)">${s.replace(BAGS(), '')}</g>`, mouth: s => `<g transform="translate(0 3.500) scale(.8)">${s}</g>`, marks: (s, mood) => (s ? `<g transform="translate(${mood === 'angry' ? '15 4' : mood === 'sweat' ? '5 1' : '0 0'})">${s}</g>` : '') };
const cheeks = () => p('M-20 3l-2 4M-16.500 3l-2 4M16.500 3l-2 4M20 3l-2 4', 'none', LW * .55, M);
// Kumada the bear and Mimi the rabbit have people's bodies and their own heads. Their features are the usual ones, lower down on a muzzle.
const HEAD = {
  kumada: (dx, q = {}) => part('f-ears', tint({ k: 'pelt', name: 'kumada' }, [-20, 20].map(x => o(x, -20, 9.5, 9.5, G) + (q.back ? '' : o(x, -19, 4.6, 4.6, M, 0))).join(''))) + tint({ k: 'pelt', name: 'kumada' }, o(0, 0, 29, 25.5, G)) + (q.back ? '' : `<g transform="translate(${dx} 0)">${tint({ k: 'muzzle', name: 'kumada' }, o(0, 13, 13.500, 9.500, W, LW * .7) + o(0, 6.800, 4, 2.800, K, 0))}</g>`),
  mimi: (dx, q = {}) => part('f-ears', tint({ k: 'pelt', name: 'mimi' }, [-1, 1].map(s => `<g transform="rotate(${s * (q.ears === 'down' ? 112 : 9)} ${s * 11} -18)">${o(s * 11, -40, 7.500, 23, W) + (q.back ? '' : o(s * 11, -38, 3.400, 15, DOTS, 0))}</g>`).join(''))) + tint({ k: 'pelt', name: 'mimi' }, o(0, 0, 28, 24.500)) + (q.back ? '' : `<g transform="translate(${dx} 0)">${tint({ k: 'muzzle', name: 'mimi' }, o(0, 12.500, 11.500, 8.500, W, 0) + p('M-2.800 5.500h5.600l-2.800 3.200z', K, LW * .4))}</g>`),
};
// Where a hand goes, for the arm on the right of the figure (mirrored for the left). Shoulder is at 16,-90.
// In a panel, `a: 'down wave'` names the arm on the left of the picture, then the one on the right; `46,-60` gives a spot instead.
const ARM = {
  down: [19, -50], hip: [17, -60], up: [30, -131], wave: [40, -113], out: [50, -82], hold: [31, -84], front: [5, -72], cam: [20, -88],
  ear: [25, -117], cheek: [20, -108], chin: [7, -99], head: [28, -128], belly: [6, -64], back: [8, -58], point: [54, -95], reach: [46, -121],
  mouth: [9, -101], bite: [17, -98], pat: [52, -102], stop: [38, -103], umb: [20, -80], low: [3, -58], keys: [9, -66],
  cross: [-12, -74], pray: [3.4, -82], shrug: [39, -86], type: [12, -61],
};
// Seen from the side, a raised hand goes forward of the face instead of across it: [forward of the shoulder, height].
// A hand to the ear or the head goes round the back of the head, and that arm is drawn behind it. Reaching goes straight
// ahead whatever the lean, so someone bent over a table reaches along its top.
const SIDEARM = { up: [28, -120], wave: [29, -116], stop: [35, -97], cheek: [15, -108], mouth: [9, -103], bite: [11, -103], ear: [-27, -114], head: [-29, -127] };
// Which way an open hand points when it is not simply the end of the forearm: [across (outwards is positive), down].
const PALM = { pray: [-.1, -1], stop: [.1, -1], wave: [.2, -1], shrug: [.85, -.5], up: [.15, -1], reach: [.5, -.87], type: [-.5, .87], keys: [-.5, .87] };
// Poses are drawn facing right and mirrored for a figure that faces left. A `side` pose is seen three-quarters on:
// limb 0 is the near one (drawn in front) and limb 1 the far one. Feet and hands are given in figure units, feet at the origin.
// `toes` tilts each shoe (degrees, toes down is positive; 'back' lays it pointing backwards).
const POSE = {
  stand: {},
  // `step` runs from 0 to 1 over two paces; without it they are caught in mid stride, as in manga.
  walk: q => q.step === undefined ? { side: 1, lean: 3, hip: [0, 1], feet: [[-16, -2], [16, -1]], toes: [26, -14], arms: [[17, -57], [-15, -55]] } : stride(q.step, 16, 9, 3, [[0, -56], [0, -56]], 15),
  run: q => q.step === undefined ? { side: 1, lean: 13, hip: [0, -6], feet: [[-31, -25], [21, -12]], toes: [62, -16], arms: [[22, -88], [-24, -74]] } : stride(q.step, 25, 24, 13, [[2, -80], [2, -80]], 21),
  crouch: { side: 1, lean: 17, hip: [8, 31], feet: [[17, 0], [27, 0]], arms: [[33, -31], [40, -32]] },
  sit: q => { const top = q.seat ?? 22, y = -top - 5.5, hang = Math.min(0, y + 24.5); return { side: 1, lean: 2, hip: [0, 50 + y], feet: [[hang ? 23 : 24, hang], [hang ? 28 : 29, hang]], toes: hang ? [18, 18] : [0, 0], arms: [[13, y - 6], [19, y - 7]] }; },
  seiza: { side: 1, lean: 1, hip: [-2, 36], knees: [[18.9, -5], [24.5, -6]], feet: [[-6.6, -5], [-1, -6]], toes: ['back', 'back'], arms: [[10, -21], [15, -22]] },
  bow: { side: 1, lean: 38, hip: [-10, 0], feet: [[-9, 0], [1, 0]], arms: [[0, -49], [7, -50]] },
  jump: { hip: [0, -17], feet: [[-25, -20], [25, -20]], toes: [20, 20], arms: [[-37, -145], [37, -145]] },
  // Sitting on the floor with the legs out in front, hands on the thighs.
  floor: { side: 1, lean: -8, hip: [-24, 42], feet: [[28.500, -5.500], [31.500, -7]], toes: [-72, -72], arms: [[-9, -16], [-3, -17]] },
  // In a wheelchair: hands on the thighs, or on the wheels' rims when it's moving. Only for people who use one (anime-people.js).
  chair: q => { const c = Math.cos((q.step || 0) * 6.283), push = q.step !== undefined; return { side: 1, lean: 2 + (q.bend || 0) + (push ? 3 * c + 3 : 0), hip: [0, 18], feet: [[27, -8], [32, -8]], toes: [0, 0], arms: push ? [[-3 + 11 * c, -38], [3 + 11 * c, -39]] : [[13, -38], [19, -39]] }; },
  // Kneeling with the forehead to the floor and both hands flat in front of it.
  dogeza: { side: 1, lean: 84, up: 70, face: () => [p('M-13-1q4 3.500 8 0M5-1q4 3.500 8 0'), ''], hip: [-44, 27], knees: [[-22, -5], [-17, -6]], feet: [[-47.400, -5], [-42.400, -6]], toes: ['back', 'back'], arms: [[37, -3], [43, -4]] },
  // Down on one knee, the near knee on the floor and the far foot planted in front.
  kneel: { side: 1, lean: 5, hip: [0, 20], knees: [[5, -5], [26, -25]], feet: [[-20, -5], [27, 0]], toes: ['back', 0], arms: [[20, -33], [26, -34]] },
  // Riding a bicycle. With the figure at the bike's x and the usual ground line, the hips are on the saddle, the hands on the
  // grips and the feet on the pedals of `bike x 152 100` in a wide shot (`bike x 226 136` in a mid one).
  ride: { side: 1, lean: 17, hip: [-18, -14], feet: [[-4, -17], [-2, -32]], toes: [8, -6], arms: [[6.500, -67], [8.500, -68]] },
  // Flying like a hero in a dream: body nearly level, both arms ahead, legs trailing, head up.
  fly: { side: 1, lean: 62, tilt: -48, hip: [-24, 0], feet: [[-68, -32], [-64, -40]], toes: ['back', 'back'], arms: [[54, -51], [57, -55]] },
  fall: { flat: 1, knee: -1, feet: [[-31, -14], [-17, -1]], arms: [[-40, -108], [8, -136]] },
  lie: { flat: 1 },
  // Asleep on the back under a quilt: no arms are drawn and the body is kept slim, so a quilt drawn in front covers all but the head.
  bed: { flat: 1, tuck: 1, feet: [[-5, 0], [5, 0]] },
};
// One drawing of a walk. The foot on the ground slides back while the other swings forward, and each arm goes against its own leg.
function stride(at, reach, lift, lean, arms, swing) {
  const leg = t => { const a = t * 6.283, up = Math.max(0, -Math.sin(a)); return [r1(reach * Math.cos(a)), r1(-lift * up), Math.round(up > 0 ? 34 * up * -Math.cos(a) + 6 : Math.cos(a) * -12)]; }, [n, f] = [leg(at), leg(at + .5)], c = Math.cos(at * 6.283);
  return { side: 1, lean, hip: [0, r1(1 - 3 * Math.abs(Math.sin(at * 6.283)) - (lift > 15 ? 4 : 0))], feet: [[n[0], n[1] - 1], [f[0], f[1] - 1]], toes: [n[2], f[2]], arms: [[arms[0][0] - swing * c, arms[0][1] - 2 * Math.abs(c)], [arms[1][0] + swing * c, arms[1][1] - 2 * Math.abs(c)]] };
}
const pose = q => { const P = POSE[q.pose] || POSE.stand; return typeof P === 'function' ? P(q) : P; };
const turn = (x, y, deg, cx = 0, cy = 0) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); x -= cx; y -= cy; return [cx + x * c - y * s, cy + x * s + y * c]; };
// The middle joint of a two-part limb; `score` picks which way the elbow or knee points.
function joint(ax, ay, bx, by, len, score) {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || .01; const max = len * 2 - .5;
  if (d > max) { bx = ax + dx * max / d; by = ay + dy * max / d; d = max; }
  const a = Math.atan2(by - ay, bx - ax), q = Math.acos(Math.min(1, d / (len * 2)));
  const c = [1, -1].map(s => [ax + len * Math.cos(a + s * q), ay + len * Math.sin(a + s * q)]).sort((u, v) => score(v) - score(u))[0];
  return [r1(c[0]), r1(c[1]), r1(bx), r1(by)];
}
// Seen from the side a joint only folds one way: a knee lets the shin swing back, an elbow lets the forearm swing forward.
const fold = (ax, ay, bx, by, len, way) => joint(ax, ay, bx, by, len, c => way * ((c[0] - ax) * (by - c[1]) - (c[1] - ay) * (bx - c[0])));
// The elbow of an arm seen from the front. A real elbow hangs down and a little out from the shoulder. When the hand is
// too close to the shoulder for that (at the face, say) the arm is coming towards the reader, so either half may be
// drawn shorter, never longer.
function elbow(sx, sy, hx, hy, s) {
  const L = 21, d = Math.hypot(hx - sx, hy - sy), rx = sx + 5 * s, ry = sy + 20.4;
  if (d > L * 2 - .5) return joint(sx, sy, hx, hy, L, () => 0);
  const cost = (ex, ey) => { const u = Math.hypot(ex - sx, ey - sy), v = Math.hypot(hx - ex, hy - ey); return v > L + .2 || u > L + .2 ? 1e9 : ((ex - rx) ** 2 + (ey - ry) ** 2) / (L * L) + 1.5 * ((1 - u / L) ** 2 + (1 - v / L) ** 2) + ((ex - sx) * s < -2 ? .6 : 0); };
  const exact = [1, -1].map(k => joint(sx, sy, hx, hy, L, c => k * c[1])); let best = exact[0], low = cost(best[0], best[1]);
  const c2 = cost(exact[1][0], exact[1][1]); if (c2 < low) { best = exact[1]; low = c2; }
  for (let a = 0; a < 360; a += 6) for (let u = L; u >= 7; u -= 2) { const ex = sx + u * Math.cos(a * Math.PI / 180), ey = sy + u * Math.sin(a * Math.PI / 180), c = cost(ex, ey); if (c < low - .02) { low = c; best = [r1(ex), r1(ey), hx, hy]; } }
  return best;
}
// The outline round a set of points, for cloth that hangs from the hips over both legs.
function hull(pts) {
  pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = list => { const h = []; for (const q of list) { while (h.length > 1 && cross(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return 'M' + [...half(pts), ...half(pts.reverse())].map(q => `${r1(q[0])} ${r1(q[1])}`).join('L') + 'z';
}
// A point part of the way down a leg (0 at the hip, 1 at the foot).
const along = ([ax, ay, kx, ky, fx, fy], t) => t < .5 ? [ax + (kx - ax) * t * 2, ay + (ky - ay) * t * 2] : [kx + (fx - kx) * (t * 2 - 1), ky + (fy - ky) * (t * 2 - 1)];
const ring = (x, y, r) => Array.from({ length: 16 }, (_, i) => [x + r * Math.cos(i * .3927), y + r * Math.sin(i * .3927)]);
// How a thing is carried by somebody who's walking or running. The arm that carries it stays nearly still and the other one swings.
// flat: held against the side or the chest. hang: straight down from the hand. over: an umbrella. rest: in front of the body, upright, as for a cup or a phone.
const FLAT = new Set('box cake photo paper blank book map scroll sketchbook stampbook openbook basket papers shogi calculator cakebox classphoto oldphoto scales clock sign showcase trophy gift'.split(' ')), HANG = new Set('bag suitcase trash lantern kettle pan shoes club mop guitar dumbbell robot'.split(' '));
const brolly = n => n === 'umbrella' || SET_HOLDS[n] === 'umbrella';
const carried = n => (SET_HOLDS[n] === 'level' ? 'rest' : SET_HOLDS[n] === 'hang' || SET_HOLDS[n] === 'flat' ? SET_HOLDS[n] : FLAT.has(n.split('@')[0]) ? 'flat' : HANG.has(n) ? 'hang' : brolly(n) ? 'over' : 'rest');
// Things that have to stay upright, so they can't hang from a lowered hand like a book can.
const LEVEL = new Set('box cake cakebox basket scales trophy gift tea teabowl soup bowl coffee cup papercup papercuphot glass ramen rice bento pudding cup plant daruma bonsai laptop openbook showcase sushi tin jug mikan wilt onigiri watermelon tofu'.split(' '));
const level = n => SET_HOLDS[n] === 'level' || LEVEL.has(n), long = n => SET_HOLDS[n] === 'long' || brolly(n) || LONG.test(n);
// Long thin things are held across the body or over the head on purpose. At the ears, mouth and eyes a thing belongs at the face.
// Solid all the way to its sides, so the near side is as good a place for the hand as any, and the arm doesn't have to cross it.
const SQUARE = new Set('box cakebox cake gift jug wilt basket scales showcase laptop tofu papercup papercuphot glass cup coffee trophy tin'.split(' '));
// Somebody with a microphone talks into it: its head comes up to just below the mouth, and no higher, so it never hides the face. `out` and `point` hold it out to somebody else, and a lowered hand keeps it down.
const MIC = /^(n4)?mic$/, TALKING = /^(hold|front|chin|mouth|cheek|bite)$/;
// A bird sits on a raised hand, and a sign is held up to be read.
const PERCH = /^(sign|crow|bird|devil|devilsad|devilhold)$/;
const LONG = /umbrella$|^(mop|club|guitar|brush|chopsticks)$/, POLE = /umbrella$|^mop$/, ATFACE = /^(ear|cheek|mouth|bite|chin|cam|head|pray)$/, CHEST = /^(front|belly|low|keys|type|cross|back)$/;
// Where a held thing reaches, measured from the hand: [left, top, right, bottom].
function reachOf(v, mirror) { const [flip, back] = wayRound(v, mirror), [w, h, cx = 0, cy = 0] = DIM[v.n] || [20, 20], a = v.rot * back * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), xs = [], ys = []; for (const [x, y] of [[-w, -h], [w, -h], [w, h], [-w, h]]) { const X = (x + cx - v.ax * back) * v.k, Y = (y + cy - v.ay) * v.k; xs.push((X * c - Y * s) * flip); ys.push(X * s + Y * c); } return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; }
// A pole leans the other way, or further out, when it would cross the face. It turns as little as it can, and stays off the floor.
function offFace(v, { x, y }, mirror) {
  const [w, h, cx = 0, cy = 0] = DIM[v.n] || [20, 20], [flip, back] = wayRound(v, mirror), own = v.rot, tall = h >= w, slim = Math.min(w, h, 8);
  const score = rot => { v.rot = rot; let bad = 0; for (let i = -6; i <= 6; i++) for (const e of [-slim, 0, slim]) { const [X, Y] = turn(((tall ? e : w * i / 6) + cx - v.ax * back) * v.k, ((tall ? h * i / 6 : e) + cy - v.ay) * v.k, rot * back), px = x + X * flip, py = y + Y; bad += Math.max(0, 30 - Math.hypot(px, (py + 123) * .95)) + Math.max(0, py); } return bad; };
  let best = [score(own), own]; for (let d = 5; d <= 110 && best[0] > 0; d += 5) for (const e of [d, -d]) { const c = score(own + e); if (c < best[0]) best = [c, own + e]; } v.rot = best[1];
}
// Keeps one held thing clear of the shoulder, the face and the body. `off` is how far it moves from its usual place in the hand, and the hand
// goes along when the thing would leave it. From the front a thing moves outward, and from the side forward.
function clear(v, arms, limb, { side, P, q, mirror, world }) {
  const i = v.i; if (i === 2) return; const s = v.out = side || i ? 1 : -1, a = arms[i], named = q.a ? a.n : 'down';
  if (MIC.test(v.n) && q.a && TALKING.test(named) && !P.flat) {
    const [flip] = wayRound(v, mirror), [x0, y0, up] = v.n === 'mic' ? [24, 0, -90] : [0, -20, 0]; v.rot = up + (side && flip < 0 ? 22 : -22);
    const c = turn((x0 - v.ax) * v.k, (y0 - v.ay) * v.k, v.rot); arms[i] = limb(i, [(side ? 19 : 5 * s + (q.face ? 4 : 0)) - c[0] * flip, -96 - c[1]]); return;
  }
  if (v.at || P.flat || q.a && ATFACE.test(named)) return;
  // The shaft of an umbrella or a mop goes up beside the head, not through the arm.
  const how = carried(v.n), low = a.y > -66; if (long(v.n)) { if (low && (POLE.test(v.n) || brolly(v.n) || SET_HOLDS[v.n] === 'long') && !CHEST.test(named)) arms[i] = limb(i, side ? [brolly(v.n) ? 20 : 30, -78] : [(brolly(v.n) ? 31 : 37) * s, /umbrella/.test(v.n) || brolly(v.n) ? -80 : -66]); if (!brolly(v.n) && /^(club|mop)$/.test(v.n) || SET_HOLDS[v.n] === 'long') offFace(v, arms[i], mirror); return; } let b = reachOf(v, mirror), hx = a.x, hy = a.y, dx = 0, dy = 0;
  const inner = () => (s > 0 ? hx + dx + b[0] : -(hx + dx + b[2])), top = () => hy + dy + b[1], bottom = () => hy + dy + b[3];
  // How far out the nearer edge has to be: past the face, past the shoulder, or anywhere.
  const push = () => { const d = Math.max(0, need() - inner()), outer = s > 0 ? hx + dx + b[2] : -(hx + dx + b[0]); return s * (q.room ? Math.min(d, Math.max(0, q.room[s > 0 ? 1 : 0] - outer)) : d); };
  const need = () => (top() < -98 && bottom() > -150 ? (side ? 31 : 34) : top() < -80 && bottom() > -96 ? (side ? 12 : 23) : -99);
  if (how === 'hang' && q.a && CHEST.test(named)) hy += Math.max(0, -97 - top());
  else
  if (how === 'hang') { // from the handle: the hand and the thing move together, and nothing goes through the floor
    hx += push(); const deep = Math.max(...[b[0], b[2]].map(x => world(hx + x, hy + b[3])[1])); if (deep > 0) hy -= deep; hx += push();
  } else if (q.a && CHEST.test(named)) dy = Math.max(0, -97 - top());
  else {
    if (low && top() < -76) {
      if (!side && !level(v.n) && !PERCH.test(v.n)) { v.rot = 0; b = reachOf(v, mirror); dy = -7 - b[1]; dx = s * Math.max(-b[2] * s, 5 - inner()); const mid = (b[0] + b[2]) / 2; dx = s * (Math.max(hx * s, 5 + (b[2] - b[0]) / 2)) - hx - mid; } // a book hangs at the side, held by its top edge
      else if (!side) { hy = -62; hx = 29 * s; }
    }
    if (side && low) dy = Math.min(16, Math.max(0, -94 - top())); // in the lap, below the chin
    // A wide thing is drawn a little smaller when no arm could hold it out past the face.
    const upright = level(v.n) || PERCH.test(v.n) && v.n !== 'sign', board = how === 'flat' && v.n !== 'sign' && !level(v.n), wide = s > 0 ? -b[0] : b[2], far = 41 + a.sx * s - need(); if (!board && !SQUARE.has(v.n) && wide > far && wide > 0) { const r = Math.max(upright ? .6 : .75, Math.min(1, far / wide)); v.k *= r; v.w *= r; v.h *= r; b = reachOf(v, mirror);
      // Something still too wide, like a sign, is tilted away from the face.
      const rot = v.rot, past = () => (s > 0 ? -b[0] : b[2]) - far - 4; if (past() > 0 && !upright) { let best = [past(), 0]; for (let d = 5; d <= 75 && best[0] > 0; d += 5) for (const e of [d, -d]) { v.rot = rot + e; b = reachOf(v, mirror); if (past() < best[0]) best = [past(), e]; } v.rot = rot + best[1]; b = reachOf(v, mirror); } }
    dx += push();
    // A flat thing is held by its edge. Anything else is held where its grip is, so the hand goes along with it.
    const edge = inner(), want = SQUARE.has(v.n) ? Math.max(hx * s, Math.min(side ? 36 : 44, hx * s + dx * s)) : !board ? hx * s + dx * s : edge + 2 > hx * s ? edge + 2 : hx * s, go = s * (want - hx * s); hx += go; dx -= go;
  }
  // An arm is only so long: a raised hand comes down a little when it has to go further out.
  const out = Math.abs(hx - a.sx), most = Math.sqrt(Math.max(0, 41 * 41 - out * out)); if (hy < a.sy - most) { const d = a.sy - most - hy; hy += d; }
  if (Math.hypot(hx - a.x, hy - a.y) > .5) { arms[i] = limb(i, [hx, hy]); dx += hx - arms[i].x; dy += hy - arms[i].y; }
  if (dx || dy) v.off = [dx, dy];
}
// The bones of a figure: where the hips, knees, feet, shoulders, elbows and hands are. Upper-body points are given in the
// upper body's own frame (it leans about the hips); `world` turns them into figure units.
function rig(q, mirror) {
  if (q.mix) { const { from, t } = q.mix; return blend(rig(from, mirror), rig({ ...q, mix: null }, mirror), t); }
  const P = pose(q), side = !!P.side, [hx, hy] = P.hip || [0, 0], lean = (P.lean || 0) + (q.lean || 0) * mirror, SX = side ? 4 : 16, HX = side ? 3 : 8;
  const names = (q.a || 'down down').split(' '); if (names.length < 2) names.push('down'); if (mirror < 0) names.reverse();
  const local = ([x, y]) => turn(x - hx, y - hy, -lean, 0, -50), world = (x, y) => { [x, y] = turn(x, y, lean, 0, -50); return [x + hx, y + hy]; };
  const holds = (!q.hold ? [] : typeof q.hold[0] === 'string' ? [q.hold] : q.hold).map(([n, s, size, rot]) => { const [ax, ay, ds, dr] = GRIP[n] || [0, 0, 100, 0], k = (size || ds) / 100, [w, h, cx = 0, cy = 0] = DIM[n] || [20, 20], two = s === 'both' || s === 'c'; return { n, i: two ? 2 : (s === 'r') === (mirror > 0) ? 1 : 0, k, rot: two ? 0 : rot ?? dr, ax: two ? cx : ax, ay: two ? cy : ay, w: w * k, h: h * k }; });
  // Something carried in both hands sits at the chest, clear of the chin, with a hand on each side of it.
  const two = holds.find(v => v.i === 2), goal = i => { const s = i ? 1 : -1, n = names[i], g = ARM[n] || (v => v.length === 2 && v.every(Number.isFinite) ? v : ARM.down)(n.split(',').map(Number)); if (side && n === 'reach') { const v = turn(37, -11 + 19 * Math.min(1, Math.max(0, lean) / 48), -lean); return [SX * s + v[0], -90 + v[1]]; } return n === 'cross' ? [g[0] * s, i ? -71 : -78] : side && names[0] === names[1] && /^(cheek|head)$/.test(n) ? [i ? 19 : 9, i ? -114 : -110] : side && names[0] === names[1] && n === 'ear' ? [i ? 28 : -23, i ? -117 : -119] : side && SIDEARM[n] ? [SX * s + SIDEARM[n][0], SIDEARM[n][1]] : side && ARM[n] ? [SX * s + Math.abs(g[0] - 16) * .9, g[1]] : [g[0] * s, g[1]]; };
  if (two) { const y = Math.max(Math.min(-58, Math.max(-86, q.step !== undefined && !q.a ? -74 : (goal(0)[1] + goal(1)[1]) / 2, -99 + two.h)), (side ? -88 : -97) + two.h), wide = two.w > 30; two.at = [side ? Math.max(12, two.w - 5) : 0, y]; two.grip = (wide ? [30, y + Math.min(two.h, 16)] : [Math.max(7, two.w + 1), y + Math.min(3, two.h * .3)]).map((v, i) => (i ? Math.min(v, -50) : v)); }
  const limb = (i, to) => {
    const s = i ? 1 : -1, n = names[i], sy = n === 'shrug' ? -93 : -90, sx = SX * s;
    const t = to ? to : two ? [two.at[0] + two.grip[0] * s, two.grip[1]] : P.arms && (!q.a || n === 'down') ? local(P.arms[i]) : goal(i);
    const [ex, ey, x, y] = side ? fold(sx, sy, t[0], t[1], 21, !i && !to && !two && q.a && names[0] === 'ear' && names[1] === 'ear' ? 1 : -1) : elbow(sx, sy, t[0], t[1], s), d = Math.hypot(x - ex, y - ey) || 1, pm = !two && !to && q.a && PALM[n];
    const fore = [(x - ex) / d, (y - ey) / d]; return { s, n, sx, sy, ex, ey, x, y, fore, dir: pm ? [pm[0] * s, pm[1]] : fore };
  }, arms = [0, 1].map(i => limb(i));
  // Someone holding a guitar by the neck brings the other hand over its body to the strings.
  const gt = !two && holds.find(v => v.n === 'guitar' && v.i < 2), j = gt && 1 - gt.i;
  if (gt && !holds.some(v => v.i === j) && /^(low|down|belly|front|hold|hip|keys)$/.test(names[j])) { const a = arms[gt.i], [dx, dy] = turn(-60 * gt.k, 3 * gt.k, gt.rot); arms[j] = limb(j, [a.x + (gt.i ? dx : -dx), a.y + dy]); }
  // On the move, whatever is held is carried properly instead of swinging with the arm.
  if (/^(walk|run)$/.test(q.pose) && !q.a) {
    const beat = Math.cos((q.step || 0) * 12.566), sway = Math.cos((q.step ?? .25) * 6.283), run = q.pose === 'run', lift = beat * (run ? 1.2 : .5);
    for (const v of holds) {
      const how = carried(v.n), i = v.i, up = i ? 1 : -1; if (i === 2) continue;
      if (how === 'flat') {
        const k = Math.min(1, 21 / v.w, 22 / v.h), y = Math.max(i ? -71 : -70, -80 + v.h * k + (v.w * k > 18 ? 1 : 0)) + lift; v.k *= k; [, , v.ax = 0, v.ay = 0] = DIM[v.n] || []; v.rot = 4 * up; v.flat = 1;
        v.at = [i ? 15 : 3, y]; if (i) v.slim = .68; arms[i] = limb(i, i ? [19, y + 8] : [9, y + Math.min(v.h * k, 20) - 1]);
      } else if (how === 'hang') { arms[i] = limb(i, [(i ? 5 : -5) + sway * (i ? 3 : -3), -53 + lift]); v.rot = (-lean + sway * (run ? 7 : 4)) * up; v.low = 1; }
      else if (how === 'over') { arms[i] = limb(i, [17, -76 + lift]); v.rot = (-lean - (run ? 4 : 9)) * up; }
      else { arms[i] = limb(i, [25, -76 + lift]); v.rot += -lean * up; }
    }
  }
  for (const v of holds) clear(v, arms, limb, { side, P, q, mirror, world });
  const legs = [0, 1].map(i => { const s = i ? 1 : -1, ax = HX * s + hx, ay = -50 + hy, f = (P.feet || [[-9, 0], [9, 0]])[i]; return [ax, ay, ...(P.knees ? [...P.knees[i], ...f] : side ? fold(ax, ay, f[0], f[1], 25.5, 1) : joint(ax, ay, f[0], f[1], 25.5, c => c[0] * (P.knee || s)))]; });
  return { P, side, hx, hy, lean, names, holds, two, arms, legs, world };
}
// A drawing part of the way between two poses, for the moments in between in an anime.
function blend(A, B, t) {
  const n = (a, b) => a + (b - a) * t, near = t < .5 ? A : B, hx = n(A.hx, B.hx), hy = n(A.hy, B.hy), lean = n(A.lean, B.lean);
  const arms = B.arms.map((b, i) => { const a = A.arms[i], o = { s: b.s, n: near.arms[i].n }; for (const k of ['sx', 'sy', 'ex', 'ey', 'x', 'y']) o[k] = r1(n(a[k], b[k])); for (const k of ['fore', 'dir']) { const x = n(a[k][0], b[k][0]), y = n(a[k][1], b[k][1]), d = Math.hypot(x, y) || 1; o[k] = [x / d, y / d]; } return o; });
  return { P: near.P, side: near.side, hx, hy, lean, names: B.names, holds: B.holds.map(v => { const a = A.holds.find(x => x.n === v.n && x.i === v.i), [x, y] = a?.off || [0, 0], [X, Y] = v.off || [0, 0]; return a && (a.off || v.off) ? { ...v, off: [n(x, X), n(y, Y)] } : v; }), two: B.two, arms, legs: B.legs.map((l, i) => l.map((v, j) => r1(n(A.legs[i][j], v)))), world: (x, y) => { [x, y] = turn(x, y, lean, 0, -50); return [x + hx, y + hy]; } };
}
// A mitten with a thumb. It lies along `dir`; the thumb is on the upper, inner side, as a relaxed hand shows it.
function hand(x, y, [dx, dy], s, point, flat, wrap, open) {
  // An open palm, held up to the person in front: four fingers, and the thumb on the side nearer the face.
  if (open) { const fingers = [[-4.300, -5.800, -11.500], [-1.400, -1.900, -13.800], [1.600, 2.200, -13.200], [4.400, 6, -10.300]].map(([a, b, h]) => `M${a}-2L${b} ${h}`).join(''), thumb = 'M-3.500 2.500L-9.500-3.200', palm = 'M-5.600-3Q0-4.800 5.700-3Q6.200 3.500 2.800 6H-2.800Q-6.200 3.500-5.600-3z'; return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s} 1) rotate(${r1(Math.atan2(dx * s, -dy) * 57.3)})">${p(fingers, 'none', 2.300 + LW * 1.5)}${p(thumb, 'none', 2.700 + LW * 1.5)}${p(palm, K, LW * 1.5)}${p(fingers, 'none', 2.300, W)}${p(thumb, 'none', 2.700, W)}${p(palm, W, 0)}${p('M-3.200 3.800Q-1.500 1-2.600-1', 'none', LW * .4)}</g>`; }
  // Fingers closed round a glass, seen from the front. The usual fist reads as a heart there.
  if (wrap) return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s} 1)">${p('M-5.500-3.500Q-5.500-6-3-6H3.500Q5.800-6 5.800-4T5 -2Q6.300-1.800 6.300 0T5 2Q5.600 2.300 5.600 4T3.200 6H-2.500Q-5.500 6-5.500 3.500z', W) + p('M-.500-2H5M-.500 2H5', 'none', LW * .6)}</g>`;
  const a = Math.atan2(dy, dx) * 180 / Math.PI, nx = -dy, ny = dx, flip = nx * -s * .6 - ny > 0 ? 1 : -1; // which side of the hand faces up and in
  const thumb = point ? 'M-2.400 3.600q1 4.600 5.300 3.800q2.600-.800 1.800-3.800' : 'M-3 3.500q-.400 4.800 3.600 4.800q3.200-.400 2.800-4.200';
  if (flat) return `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})">${p('M-5-3Q-5.500 0-5 3L2 3.400Q7.500 3.200 7.500 0T2-3.400z', W)}</g>`;
  return `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)}) scale(1 ${flip})">${p(thumb, W)}${point ? p('M3-2.200h11.500', 'none', 3.4 + LW * 2) + p('M3-2.200h11.500', 'none', 3.4, W) : ''}${p('M-5-3.800Q-5.500 0-5 3.800L1 4.800Q6.800 4.800 6.800 0T1-4.800z', W)}${point ? p('M2.500-.400q3 .4 3.200 4', 'none', LW * .6) : ''}</g>`;
}
// A shoe, and where the leg ends inside it. The cup turns with the shin and always wraps the whole end of the leg. The toe turns with the foot,
// and both are one outline, so no leg can show past them at any angle. `w` is the leg's width, and `tilt` is as in POSE.
export function foot([hx, hy, kx, ky, x, y], w, side, tilt, s, flat) {
  if (Math.hypot(x - kx, y - ky) < 7) { kx = hx; ky = hy; } // knee and foot pass each other halfway between two poses: go by the thigh
  const deg = (dx, dy) => Math.atan2(-dx, dy) * 180 / Math.PI, near = v => ((v + 540) % 360) - 180, shin = deg(x - kx, y - ky), R = w / 2 + LW + .4, k = R / 8.3;
  // Kneeling or flying: the foot lies in line with the shin, sole up, so the shoe carries on where the leg stops.
  if (side && tilt === 'back') { const t = shin + 90, u = (shin * Math.PI) / 180, ax = x + Math.sin(u) * 5, ay = y - Math.cos(u) * 5; return { ax, ay, R, k, t, a: shin, x: ax - Math.cos(u) * 3.2, y: ay - Math.sin(u) * 3.2, side, s }; }
  const t = side ? shin + Math.max(-45, Math.min(75, near((tilt || 0) - shin))) : shin * (flat ? 1 : Math.max(0, Math.min(1, -y / 10))), rad = t * Math.PI / 180, up = R - 2;
  const ax = x + Math.sin(rad) * up, ay = y - Math.cos(rad) * up; return { ax, ay, R, k, t, a: deg(ax - kx, ay - ky), x, y, side, s };
}
function shoe(f, fill = K, w = LW) {
  const cup = `<path transform="translate(${r1(f.ax)} ${r1(f.ay)}) rotate(${r1(f.a)})" d="M${r1(-f.R)}-2V0A${r1(f.R)} ${r1(f.R)} 0 0 0 ${r1(f.R)} 0V-2z"`, toe = `<path transform="translate(${r1(f.x)} ${r1(f.y)}) rotate(${r1(f.t)})${f.k === 1 ? '' : ` scale(${f.k.toFixed(2)} 1)`}" d="${f.side ? 'M-7.500 2Q-8.800-3-7.500-7L3-8.500Q6-5 9.500-4.600Q13-3.800 13 0Q13 2 10.500 2z' : `M${f.s * 1.8 - 7} 2Q${f.s * 1.8 - 10}-5 ${f.s - 6}-7H${f.s + 6}Q${f.s * 1.8 + 10}-5 ${f.s * 1.8 + 7} 2z`}"`;
  const line = `fill="${fill}" stroke="${K}" stroke-width="${r1(w)}" stroke-linejoin="round"/>`, paper = `fill="${fill}"/>`; return `${cup} ${line}${toe} ${line}${cup} ${paper}${toe} ${paper}`;
}
const CHECK = 'url(#check)';
// The collar of a yukata, a kimono or any robe that wraps: the wearer's left side lies over the right, so we see a y. The other way round is how the dead are dressed.
// `m` undoes a mirrored figure, so it's the same on the page whichever way they face. VEE is where the neck shows.
const VEE = '<!--vee-->', crossed = m => `<g transform="scale(${m} 1)">${VEE}${p('M-9.500-96.500h5.500L2-86L-1-81.500z', W, LW * .7)}${p('M9.500-96.500L-9-64H-13.500L4-96.500z', W, LW * .7)}</g>`;
// What each person wears: sleeve and trouser tone, the top, and any cloth that hangs below the hips
// (`fall`: how far down the leg it reaches, its half-width at the hips and at the hem, its tone).
const TORSO = 'M-17-86q0-10 10-10h14q10 0 10 10l1 37q-18 5-36 0z';
const CAST = {
  haru: { leg: DOTS, top: () => p(TORSO, W) + p('M-9-96q9 10 18 0M-3-88v10M3-88v9M-10-61h20', 'none', LW * .8) },
  ken: { sleeve: CHECK, leg: G, top: () => inked(TORSO, CHECK) + p('M-8-96l8 9l8-9', W, LW * .8) + p('M0-87v38', 'none', LW * .7) + [-79, -69, -59].map(y => o(3.5, y, 1, 1, K, 0)).join('') },
  mei: { legw: 7.5, top: () => p(TORSO, W) + p('M0-84v28', 'none', LW * .7) + [-77, -69, -61].map(y => o(3.2, y, 1.2, 1.2, K, 0)).join('') + p('M-7-97L-14-91L-7-82L0-88L7-82L14-91L7-97Q0-91-7-97z', W, LW * .8) + p('M0-87l-6-3v6zM0-87l6-3v6z', K, LW * .4), fall: [.5, 17.5, 23, DENSE] },
  boss: { sleeve: DENSE, leg: DENSE, top: () => inked(TORSO, DENSE) + p('M-8-96l8 13l8-13z', W) + p('M-2.500-88h5l2 17l-4.500 5l-4.500-5z', K, LW * .4) },
  get attendant() { return CAST.clerk; },
  clerk: { leg: G, top: () => p(TORSO, W) + inked('M-11-83h22l2 35q-13 3-26 0z', DOTS, LW * .8) + p('M-11-83l3-12M11-83l-3-12M-6-96l6 7l6-7', 'none', LW * .8) },
  gran: { sleeve: DOTS, top: () => inked(TORSO, DOTS) + p('M-8-96l8 12l8-12', W, LW * .8) + p('M-13-72h26v22q-13 4-26 0z', W, LW * .8), fall: [.78, 18, 22.5, G] },
  jii: { sleeve: G, leg: DOTS, top: () => p(TORSO, G) + p('M-7-96L0-70L7-96z', W, LW * .8) + p('M0-70v21', 'none', LW * .8) + [-64, -56].map(y => o(3.5, y, 1.2, 1.2, W, LW * .5)).join('') + p('M-15-62h8M7-62h8', 'none', LW * .7) },
  // A big bear in a knitted vest, and a rabbit in a long cardigan with a ribbon.
  kumada: { fur: G, main: DOTS, sleeve: W, sleevew: 12, leg: DENSE, legw: 13, top: () => p('M-22-84q0-13 13-13h18q13 0 13 13q5 20 1 35q-23 7-46 0q-4-15 1-35z', W) + inked('M-20-84q3-9 11-12L0-80L9-96q8 3 11 12q5 20 1 33q-21 7-42 0q-4-13 1-33z', DOTS, LW * .8) + p('M-16-68l5 4l5-4l5 4l5-4l5 4l5-4', 'none', LW * .7) },
  mimi: { fur: W, sleeve: DOTS, legw: 8, top: () => inked(TORSO, DOTS) + p('M-7-96L0-62L7-96z', W, LW * .8) + p('M0-62v13', 'none', LW * .8) + p('M0-88l-7-4v8zM0-88l7-4v8z', K, LW * .4) + o(3.5, -56, 1.2, 1.2, W, LW * .5), fall: [.6, 17.500, 22, G] },
  kid: { top: () => p(TORSO, W) + p('M-17-82h34M-18-73h36M-18-64h36', 'none', LW * 1.3) },
};
const bib = s => tint({ k: 'fall', wear: 'apron' }, s);
const WEAR = {
  work: () => ({ top: () => p(TORSO, W) + p('M-8-96l8 10l8-10', 'none', LW * .8) + p('M-2.500-87h5l1.500 13l-4 5l-4-5z', K, LW * .4), sleeve: W }),
  // A doctor's white coat, open over a shirt and tie, with a stethoscope.
  coat: () => ({ sleeve: W, top: () => p(TORSO, W) + p('M-7-96L0-66L7-96z', G, LW * .8) + p('M-2-90h4l1.200 12l-3.200 4l-3.200-4z', K, LW * .4) + p('M0-66v17', 'none', LW * .8) + p('M-15-66h9v9h-9z', 'none', LW * .7) + p('M-12-70v6', 'none', LW * 1.1) + p('M-8-97q-5 17 3 23M8-97q4 12-2 19', 'none', LW * .7) + o(-4, -72, 3, 3, G, LW * .7) + o(6, -78, 1.6, 1.6, K, 0), fall: [.52, 18, 19, W], seam: 1 }),
  // An apron goes over whatever the person has on. The bib is painted like the skirt, not like the shirt under it. Behind, the straps cross and tie at the waist. Seen half from the side, it's toward the front.
  apron: base => ({ top: side => { const straps = side ? 'M-4-85l-3-11M12-85l-2-10.500' : 'M-8-85l-2-11M8-85l2-11'; return base.top() + bib(p(straps, 'none', LW * 2.6) + p(straps, 'none', LW * 1.1, G) + inked(side ? 'M-5-86h18.500q3.500 20 4.500 37q-13 4-26 0z' : 'M-9-86h18l5 37q-14 4-28 0z', G, LW * .8) + p(side ? 'M1-66h11v8h-11z' : 'M-6-66h12v8h-12z', 'none', LW * .7)); },
    behind: () => bib(p('M-10-95.500L12-53M10-95.500L-12-53', 'none', LW * 2.6) + p('M-10-95.500L12-53M10-95.500L-12-53', 'none', LW * 1.1, G) + inked('M-17.500-56q17.500 4 35 0v5q-17.500 4-35 0z', G, LW * .7) + inked('M0-52q-4-7-9-5q-2 5 9 5q4-7 9-5q2 5-9 5zM-1-51l-4 9M1-51l4 9', G, LW * .7)), over: [.46, 14, 17, G] }),
  yukata: (base, m) => ({ sleeve: DOTS, sleevew: 12, top: () => inked(TORSO, DOTS) + crossed(m) + p('M-18-64h36v11q-18 4-36 0z', K, LW * .6) + p('M-13-59h26', 'none', LW * .6, W), fall: [.86, 17.5, 20, DOTS], seam: 'wrap' }),
  // A winter coat and a scarf.
  scarf: () => ({ sleeve: G, sleevew: 10.5, top: () => p('M-18-86q0-10 10-10h16q10 0 10 10l1 38q-19 5-38 0z', G) + p('M0-90v42', 'none', LW * .8) + [-80, -68, -56].map(y => o(4, y, 1.4, 1.4, W, LW * .5)).join('') + p('M-16-62h8M8-62h8', 'none', LW * .7), neck: () => inked('M-14-103q14 6 28 0q3 6 0 12q-14 6-28 0q-3-6 0-12z', DOTS, LW * .8) + inked('M5-92l10-1l3 24l-10 1z', DOTS, LW * .8) + p('M9-68v4M13-68.500v4M16.500-69v4', 'none', LW * .6), fall: [.3, 19, 20, G], seam: 1 }),
  // The same winter coat without the scarf, and an old railway uniform buttoned to the top.
  overcoat: () => ({ sleeve: G, sleevew: 10.5, top: () => p('M-18-86q0-10 10-10h16q10 0 10 10l1 38q-19 5-38 0z', G) + p('M-9-96L0-80L9-96', W, LW * .8) + p('M-9-96l-5 7l8 9l6-5M9-96l5 7l-8 9l-6-5M0-80v32', 'none', LW * .8) + [-72, -61].map(y => o(4, y, 1.4, 1.4, W, LW * .5)).join('') + p('M-16-62h8M8-62h8', 'none', LW * .7), fall: [.3, 19, 20, G], seam: 1 }),
  uniform: () => ({ sleeve: DENSE, leg: DENSE, top: () => inked('M-18-86q0-10 10-10h16q10 0 10 10l1 38q-19 5-38 0z', DENSE) + p('M-8-98h16v6h-16z', DENSE, LW * .8) + p('M0-92v44', 'none', LW * .8) + [-87, -78, -69, -60, -52].map(y => o(3.5, y, 1.9, 1.9, W, LW * .5)).join('') + p('M-15-76h8M-15-60h7M8-60h7', 'none', LW * .8) }),
  // A blanket round the shoulders, wrapped across the front and hanging to the knees.
  blanket: () => ({ sleeve: CHECK, sleevew: 13, top: () => inked('M-21-85q0-12 12-12h18q12 0 12 12l2 38q-23 6-46 0z', CHECK) + p('M7-97L-9-47', 'none', LW * 1.1), neck: () => inked('M-15-102q15 7 30 0q4 6 1 11q-16 7-32 0q-3-5 1-11z', CHECK, LW * .8), fall: [.5, 21, 24, CHECK] }),
};
const KIT = peopleKit({ crossed, p, o, b, inked, lw: () => LW, color: () => !!paint, part, rest: r1 }), sized = n => SIZE[n] || sizeOf(n) || 1; Object.assign(WEAR, KIT.WEAR);
const SIZE = { kid: .74, jii: .95, kumada: 1.06, mimi: .9 };
// Things worn on the head, so they move with it. A newspaper counts, when it's raining.
// A warm hat with flaps over the ears: the cap, and one flap with its string. -1 is the side away from where the face is turned.
const EARCAP = () => inked('M-25-27q25-13 50 0l-1 14q-24-11-48 0z', DOTS), earflap = s => inked(`M${s * 22}-21L${s * 30}-20L${s * 34.5} 6Q${s * 30} 11 ${s * 25} 7.500z`, DOTS, LW * .9) + p(`M${s * 30} 9q${s * 2} 5 ${s * -1} 10`, 'none', LW * .7);
const HAT = {
  sun: () => o(0, -17, 33, 6.5, W, LW) + p('M-18-18q0-21 18-21t18 21q-18 5-36 0z', W) + p('M-18.500-21q18.500 5 37 0v5q-18.500 5-37 0z', G, LW * .6),
  flat: () => inked('M-27-7q-2-21 25-22q24-1 29 17q-1 3-6 3q-22-6-48 2z', DOTS) + p('M0-29q12 3 21 20', 'none', LW * .6),
  rail: () => inked('M-26-13q-3-20 26-20t26 20z', DENSE) + p('M-26-13q26-6 52 0v6q-26-6-52 0z', W, LW * .8) + p('M-27-7q27-9 54 0q-10 6-27 4t-27-4z', K, LW * .5) + o(0, -22, 4, 4, W, LW * .7),
  news: () => p('M-44-10L0-42L44-10L37-3L0-30L-37-3z', W) + p('M-31-14L-5-33M-25-13L-4-28M31-14L5-33M25-13L4-28', 'none', LW * .6),
  ears: (back, side) => earflap(-1) + (side ? '' : earflap(1)) + EARCAP(),
  // Not finished yet: only the flap on the wearer's own left. It stays on that side whichever way they turn, so it's out of sight when that side faces away.
  oneear: (back, side, mirror) => (side && !back ? (mirror < 0 ? earflap(-1) : '') : earflap((back ? -1 : 1) * mirror)) + EARCAP(),
};
Object.assign(HAT, KIT.HAT);
// Somebody seen from behind: all hair, and a plain back.
const NAPE = { haru: K, mei: DENSE, ken: W, boss: G, clerk: G, attendant: DENSE, gran: G, jii: null, kid: DENSE };
// Grandpa's hair goes round from ear to ear, below a bald top.
const backHead = (name, hat) => (name === 'jii' ? p('M-22-14q5 13 22 13t22-13q5 1 4.500 9q-.5 18-10.500 25q-16 5-32 0q-10-7-10.500-25q-.5-8 4.500-9z', W) + p('M-22-14q5 13 22 13t22-13q5 1 4.500 9q-.5 18-10.500 25q-16 5-32 0q-10-7-10.500-25q-.5-8 4.500-9z', G) + p('M-11 16v5M-4 17v5M4 17v5M11 16v5M-20-2q0 5 2 9M20-2q0 5-2 9', 'none', LW * .5) + (hat ? '' : p('M-5-26q2-5 7-5M4-26.500q2-4 6-3', 'none', LW * .5)) : '') + (NAPE[name] ? p('M-25.500 4q-5-32 25.500-32t25.500 32q-3 15-10 18q-15 5-31 0q-7-3-10-18z', W) + p('M-25.500 4q-5-32 25.500-32t25.500 32q-3 15-10 18q-15 5-31 0q-7-3-10-18z', NAPE[name]) + p('M-10 18v5M0 19v5M10 18v5', 'none', LW * .6) : '')
  + (name === 'attendant' ? p('M-5 9Q-12 26-6 42Q0 49 6 42Q12 26 5 9z', W) + p('M-5 9Q-12 26-6 42Q0 49 6 42Q12 26 5 9z', DENSE) + o(0, 9, 6, 3.6, W, LW * .7) : '') + (!hat && (name === 'attendant' || name === 'clerk') ? p('M-25.500-3q0-28 25.500-28t25.500 28q-25 6-51 0z', K, LW * .8) : '');
// Which way round a held thing is drawn. Writing is never mirrored, so for that the grip and the tilt change sides instead.
const wayRound = (v, mirror) => { const own = v.i === 0 ? -1 : 1, flip = PROP[v.n].includes('<text') ? (mirror < 0 ? -1 : 1) : own; return [flip, flip !== own ? -1 : 1]; };
const heldAt = (v, arms, two) => v.at || (v.i === 2 ? two.at : [arms[v.i].x + (v.off?.[0] || 0), arms[v.i].y + (v.off?.[1] || 0)]);
const inHand = (v, arms, two, mirror) => { const at = heldAt(v, arms, two), [flip, back] = wayRound(v, mirror); return `<g data-big="${v.w >= 12 && v.h >= 12 ? 1 : 0}" transform="translate(${r1(at[0])} ${r1(at[1])}) scale(${flip} 1) rotate(${r1(v.rot * back)}) scale(${v.slim ? `${(v.k * v.slim).toFixed(3)} ${v.k.toFixed(3)}` : v.k}) translate(${-v.ax * back} ${-v.ay})">${tint({ k: 'prop', name: v.n }, SET_TURNED[v.n] && flip !== (v.out || flip) ? SET_TURNED[v.n] : PROP[v.n])}</g>`; };
function person(name, mood, q, mirror) {
  const R = rig(q, mirror), { P, side, hx, hy, lean, arms, legs, holds } = R, mk = made(name), base = mk ? KIT.fit(mk, mirror) : CAST[name] || CAST.haru, adult = name !== 'kid', worn = (adult || q.wear === 'swim') && WEAR[q.wear] ? WEAR[q.wear](base, mirror) : {}, skin = base.fur || W;
  // A whole outfit takes the place of short sleeves, shorts and a skirt, unless it says otherwise.
  const fit = { ...base, ...(worn.sleeve && { bare: 0, main: worn.sleeve }), ...(worn.leg && { short: 0, skin: 0, ...(mk && { fall: 0 }) }), ...worn }, broad = base.w || 1; if (fit.leg === 'skin') { fit.leg = skin; fit.skin = 1; } if (fit.seam === 'wrap') fit.seam = q.back ? .01 : -3 * mirror;
  // Somebody in a headscarf keeps arms and legs covered, whatever they put on.
  if (mk?.hair[0] === 'scarf') { fit.bare = 0; if (fit.short) { fit.leg = fit.short; fit.short = fit.skin = 0; } else if (fit.skin) { fit.leg = KIT.tights(); fit.skin = 0; } }
  const held = holds.map(v => [v.i, inHand(v, arms, R.two, mirror), brolly(v.n) && v.i !== 2]);
  const wearing = { name, wear: (adult || q.wear === 'swim') && WEAR[q.wear] ? q.wear : '' }, dye = (k, s) => tint({ k, ...wearing }, s), fur = s => base.fur ? s.replaceAll(W, base.fur) : s, paw = s => base.paw ? s.replaceAll(W, base.paw) : fur(s), capped = q.hat === 'swim';
  const arm = i => { const { sx, sy, ex, ey, x, y, dir, fore, s, n } = arms[i], wx = r1(x - fore[0] * 3), wy = r1(y - fore[1] * 3), bent = Math.hypot(x - ex, y - ey) > 4; const line = `M${sx} ${sy}L${ex} ${ey}` + (bent ? `L${wx} ${wy}` : ''), cuff = `M${sx} ${sy}L${r1(sx + (ex - sx) * .6)} ${r1(sy + (ey - sy) * .6)}`; return [(fit.bare ? dye('skin', tube(line, 8, skin)) + dye('sleeve', tube(cuff, (fit.sleevew || 9) + 1.5, fit.sleeve || W)) : dye('sleeve', tube(line, fit.sleevew || 9, fit.sleeve || W))) + (i === spill ? splash((ex + wx) / 2, (ey + wy) / 2, Math.atan2(wy - ey, wx - ex) * 57.3) : ''), held.filter(v => v[0] === i && !v[2]).map(v => v[1]).join(''), dye(q.gloves === 1 || q.gloves === (i ? 'r' : 'l') ? 'glove' : 'skin', paw(hand(x, y, dir, s, n === 'point' && q.a, n === 'pray' && q.a, holds.some(v => v.i === i && v.n === 'glass'), n === 'stop' && q.a && !holds.some(v => v.i === i))))]; };
  // A spill on a sleeve (`stain=1`) goes on the arm that is raised higher.
  const spill = q.stain ? (arms[0].y < arms[1].y ? 0 : 1) : -1, splash = (x, y, a) => `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})">${p('M-6-2.500q1-3 4-2q2-2.500 4-.5q3-1 3.500 2q2.500 1 .5 3q-.5 2.500-3 1.500q-1 3.500-2.500 4.500q-1.500-1-1-4q-3 1.500-3.500-1q-3.500 0-2-3.500z', K, LW * .4)}${o(8.5, -3.5, 1.1, 1.1, K, 0)}${o(-8, 3.5, .9, .9, K, 0)}</g>`;
  // A big thing is cradled, so the arm comes across in front of it; a small one sticks out of the fist.
  const inFront = ([sleeve, item, fist]) => (/data-big="1"/.test(item) ? item + sleeve : sleeve + item) + fist;
  const inHands = side && q.a && /^(cheek|head)$/.test(arms[0].n) && arms[0].n === arms[1].n;
  const plugged = side && q.a && arms[0].n === 'ear' && arms[1].n === 'ear';
  const behind = side ? [0, 1].filter(i => i === 1 || q.a && !inHands && !plugged && /^(ear|head)$/.test(arms[i].n)) : [0, 1].filter(i => q.a && arms[i].n === 'back'), front = P.tuck ? [] : [0, 1].filter(i => !behind.includes(i));
  const hugged = side ? behind.filter(i => holds.some(v => v.flat && v.i === i)) : []; // held to the chest by the far arm: the thing and the hand are in front
  const beyond = side ? behind.filter(i => i === 1 && holds.some(v => v.low && v.i === i)) : []; // hanging from the far hand: behind the legs too
  const under = held.filter(v => v[2]).map(v => v[1]).join(''), both = held.filter(v => v[0] === 2).map(v => v[1]).join('');
  const leg = i => {
    const [ax, ay, kx, ky] = legs[i], w = fit.legw || 11, f = foot(legs[i], w, side, P.toes?.[i], i ? 1 : -1, P.flat), slip = q.feet === 'slippers', socks = q.feet === 'socks';
    return dye(fit.skin ? 'skin' : 'leg', tube(`M${r1(ax)} ${r1(ay)}L${kx} ${ky}L${r1(f.ax)} ${r1(f.ay)}`, w, fit.leg || W)) + (fit.short ? dye('top', tube(`M${r1(ax)} ${r1(ay)}L${r1(ax + (kx - ax) * .75)} ${r1(ay + (ky - ay) * .75)}`, w + 3.5, fit.short)) : '') + (slip ? shoe(f, '#F5A3B8', LW * 1.4) + `<g transform="translate(${r1(f.x)} ${r1(f.y)}) rotate(${r1(f.t)})">${o(side ? 5 : 0, -3, 3, 2.400, W, LW * .5)}</g>` : socks ? shoe(f, '#F6F3EC') : fit.barefoot ? dye('skin', shoe(f, skin)) : dye('shoe', shoe(f, base.shoe || K)));
  };
  // Cloth below the hips follows the legs, so a skirt swings with a stride and covers the lap of someone sitting.
  const cloth = ([reach, top, hem, tone], seam) => { const waist = [R.world(-top, -53), R.world(top, -53)], k = side ? .8 : 1, pts = [...waist.flatMap(w => ring(w[0], w[1], 1)), ...legs.flatMap(l => [0, .2, .4, .5, .6, .8, 1].flatMap(t => { const c = along(l, t * reach), r = ((top - 8) * (1 - t) + (hem - 9) * t) * k + 1; if (t < 1) return ring(c[0], c[1], r); const e = along(l, reach - .04), d = Math.hypot(c[0] - e[0], c[1] - e[1]) || 1, ux = (c[0] - e[0]) / d, uy = (c[1] - e[1]) / d; return ring(0, 0, 1).map(([a, b2]) => [c[0] - uy * a * r + ux * b2 * 1.5, c[1] + ux * a * r + uy * b2 * 1.5]); }))], d = hull(pts), a = along(legs[0], reach), b2 = along(legs[1], reach); return inked(d, tone) + (seam ? p(`M${r1(hx + seam)} ${r1(hy - 50)}L${r1((a[0] + b2[0]) / 2 + seam)} ${r1(Math.max(a[1], b2[1]) + 6)}`, 'none', LW * .7) : ''); };
  const lower = dye('fall', (fit.fall ? cloth([fit.fall[0], fit.fall[1] * broad, fit.fall[2] * broad, fit.fall[3]], fit.seam) : '') + (fit.over ? cloth(fit.over, q.back ? .01 : 0) : ''));
  // A turned face moves across the head, but not so far that Mei's side hair covers an eye.
  const look = q.face ? (side ? 1.6 : 1) : 0, ear = x => o(x, 2, 4, 6);
  const specs = name === 'boss' && q.specs !== 'off' ? `<g ${q.specs ? 'transform="translate(0 -19)" ' : ''}fill="${W}" fill-opacity=".6" stroke="${K}" stroke-width="${r1(LW * .8)}"><circle cx="-10" cy="-3" r="7.6"/><circle cx="10" cy="-3" r="7.6"/><path d="M-2.400-3h4.800" fill="none"/></g>` : '';
  const lenses = mk && KIT.lens(mk), lens = !lenses || q.specs === 'off' ? '' : `<g ${q.specs ? 'transform="translate(0 -19)"' : mk.animal ? 'transform="translate(0 -4.500) scale(1.120)"' : ''}>${lenses}</g>`, dark = mk?.glasses?.[0] === 'dark' && !q.specs;
  const face = P.face || (name === 'boss' || /^(round|square)$/.test(mk?.glasses?.[0])) && !q.specs && SPECS[mood] || FACE[mood] || FACE[{ yawn: 'sleepy', cream: 'eat' }[mood]] || FACE.happy;
  const own = mk?.animal ? dx => KIT.animalHead(mk, dx, q.back) : HEAD[name], [look1, say1, marks1 = ''] = P.face ? P.face() : face(), look0 = own ? SNOUT.eyes(look1) : look1, say0 = own ? SNOUT.mouth(say1) : say1, marks = own ? SNOUT.marks(marks1 === blush() ? cheeks() : marks1, mood) : marks1, features = dye(mood === 'tired' ? 'weary' : 'face', part('f-eyes', look0) + part('f-mouth', say0) + marks), lids = paint && !P.face ? `<g class="f-lids" display="none">${own ? SNOUT.eyes(p('M-13-1q4 2.500 8 0M5-1q4 2.500 8 0')) : p('M-13-1q4 2.500 8 0M5-1q4 2.500 8 0')}</g>` + part('f-talk', speech(own ? 1 : 0)) : '';
  const madeHead = () => { const [back, front, top] = KIT.hair(mk, !!HAT[q.hat]), scarf = mk.hair[0] === 'scarf'; return (capped ? '' : dye('hair', back)) + (scarf ? '' : part('f-ears', dye('skin', fur(ear(-25) + (side ? '' : ear(25)))))) + dye('skin', fur(o(0, 0, 25, 25))) + dye('hair', KIT.beard(mk, skin, look * 4.5) + (capped && !scarf ? '' : top + front)) + KIT.aid(mk, side); };
  const skull = own ? own(look * 4.5, q) : mk ? madeHead() : part('f-ears', dye('skin', ear(-25) + (side ? '' : ear(25)))) + dye('skin', o(0, 0, 25, 25)) + (capped ? '' : dye('hair', HAIR[HAT[q.hat] && HAIR[name + 'bare'] ? name + 'bare' : name]()));
  const hat = HAT[q.hat] ? tint({ k: 'hat', name: q.hat }, HAT[q.hat](q.back, side, mirror)) : '';
  const head = q.back && !own ? `<g transform="translate(0 -124)">${part('f-head', dye('skin', mk?.hair[0] === 'scarf' ? '' : fur(ear(-25) + ear(25) + o(0, 0, 25, 25))) + (capped && mk?.hair[0] !== 'scarf' ? '' : dye('hair', mk ? KIT.backHair(mk) : backHead(name, hat))) + (mk ? KIT.aid(mk) : '') + hat)}</g>` : `<g transform="translate(0 -124) rotate(${q.tilt ?? P.tilt ?? 0})">${part('f-head', `${skull}<g transform="translate(${look * (name === 'mei' ? 2 : 4.5)} 4)">${own && q.back ? '' : `${mk && !own ? KIT.marks(mk) : ''}${P.face ? '' : specs + (dark ? '' : lens)}${features}${lids}${dark ? lens : ''}${mk && !own ? KIT.overMouth(mk) : EXTRA[name]?.() || ''}`}</g>${hat}`)}</g>`;
  const coat = dye('top', q.back ? inked(TORSO, fit.main || fit.sleeve || W) + p('M-8-95q8 4 16 0M0-62v14', 'none', LW * .7) + (fit.behind?.() || '') : fit.top(side)).replace(VEE, () => dye('skin', fur(p('M-5-97h10L-.500-88.500z', W, 0)))), slim = (P.tuck ? .6 : side ? .82 : 1) * broad, dress = slim === 1 ? coat : `<g transform="scale(${r1(slim * 100) / 100} 1)">${coat}</g>`, tail = mk && !P.tuck ? KIT.tail(mk) : '';
  const inChair = q.pose === 'chair' && KIT.chair(q.step), stick = mk && !both ? KIT.stick(mk, { ...R, pose: q.pose || 'stand' }, q.step) : '', wheel = inChair ? `<g transform="rotate(${r1(-lean)} 0 -50) translate(${-hx} ${-hy})">${inChair[1]}</g>` : '';
  const upper = `<g transform="translate(${hx} ${hy}) rotate(${lean} 0 -50)">${paint ? '<g class="f-body">' : ''}${q.back ? '' : tail}${behind.filter(i => !beyond.includes(i)).map(i => (hugged.includes(i) ? arm(i)[0] : inFront(arm(i)))).join('')}${dye('skin', fur(b(-5, -102, 10, 9)))}${dress}${hugged.map(i => arm(i)[1] + arm(i)[2]).join('')}${q.back ? tail : ''}${dye('top', fit.neck?.(q.back) || '')}${mk ? dye('top', KIT.drape(mk, q.back)) : ''}${under}${head}${wheel}${front.filter(i => arm(i)[1]).map(i => inFront(arm(i))).join('')}${front.filter(i => !arm(i)[1]).map(i => arm(i)[0]).join('')}${q.back ? '' : both}${front.filter(i => !arm(i)[1]).map(i => arm(i)[2]).join('')}${inHands ? arm(1)[2] : ''}${paint ? '</g>' : ''}</g>`;
  return `<g transform="${P.flat ? 'translate(-61 -17) rotate(90) ' : ''}">${inChair ? inChair[0] : ''}${beyond.length ? `<g transform="translate(${hx} ${hy}) rotate(${lean} 0 -50)">${beyond.map(i => inFront(arm(i))).join('')}</g>` : ''}${q.back && both ? `<g transform="translate(${hx} ${hy}) rotate(${lean} 0 -50)">${both}</g>` : ''}${side ? leg(1) + leg(0) : leg(0) + leg(1)}${lower}${stick}${upper}</g>`;
}

// Where everything in somebody's hands is, in the frame of their upper body, for the tests: [left, top, right, bottom] and the hand.
export const holding = ({ q, mirror }) => { const R = rig(q, mirror); return R.holds.map(v => { const b = reachOf(v, mirror), hand = v.i === 2 ? null : [R.arms[v.i].x, R.arms[v.i].y], at = heldAt(v, R.arms, R.two); return { n: v.n, arm: v.i === 2 ? 'both' : q.a ? R.arms[v.i].n : 'down', side: R.side, mic: MIC.test(v.n) && !!q.a && v.i < 2 && TALKING.test(R.arms[v.i].n) && !R.P.flat, long: long(v.n), size: DIM[v.n], hang: carried(v.n) === 'hang', hand, box: [at[0] + b[0], at[1] + b[1], at[0] + b[2], at[1] + b[3]], art: () => inHand(v, R.arms, R.two, mirror) }; }); };
// ---------- Mike, drawn from the mascot's own shapes (a 200 by 200 box, feet at 100,195) ----------
const CS = .4, C_HEAD = 'M38 106C38 72 64 54 100 54S162 72 162 106C162 134 136 148 100 148S38 134 38 106z', C_TAIL = 'M76 184Q30 190 25 164Q23 151 33 150', C_BODY = 'M65 184Q62 142 100 140T135 184Q135 195 124 195H76Q65 195 65 184z';
const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${W}"/>`;
const ceye = (dx = 0) => [73, 127].map(x => `<ellipse cx="${x}" cy="108" rx="9.5" ry="11.5" fill="${K}"/>` + dot(x + 3 + dx, 103.5, 4) + dot(x - 3 + dx, 112.5, 1.8)).join('');
const cmouth = 'M89 120q5.5 7 11 0q5.5 7 11 0';
const CAT = {
  happy: () => [ceye(), p(cmouth, 'none', 3.8)],
  proud: () => [p('M62 105Q74 117 84 109M138 105Q126 117 116 109', 'none', 5), p('M84 118q8 10 16 1q8 9 16-1', 'none', 4)],
  smug: () => [[73, 127].map(x => `<path d="M${x - 9.5} 106a9.5 10.5 0 0 0 19 0z" fill="${K}"/>` + dot(x + 3, 110, 2.6)).join('') + p('M60 105h26M114 105h26', 'none', 5), p('M90 120q6 7 12 1q5 4 10-4', 'none', 3.8)],
  sweat: () => [ceye(-5), p('M88 123q3-4 6 0t6 0t6 0t6 0', 'none', 3.6), p('M171 52q-10 14 0 19q10-5 0-19z', W, 3.4)],
  sad: () => [ceye() + p('M61 95q10-3 19-9M139 95q-10-3-19-9', 'none', 4.2), p('M90 127q10-8 20 0', 'none', 3.8), p('M146 118q-5 8 0 11q5-3 0-11z', W, 3)],
  sleepy: () => [p('M63 107Q73 116 83 107M117 107Q127 116 137 107', 'none', 4.5), p('M93 121q3.5 4 7 0q3.5 4 7 0', 'none', 3.5)],
  shock: () => [[73, 127].map(x => `<circle cx="${x}" cy="107" r="12" fill="${W}" stroke="${K}" stroke-width="3.5"/><circle cx="${x}" cy="107" r="4.5" fill="${K}"/>`).join(''), o(100, 128, 5.5, 6.5, K, 0)],
  yawn: () => [p('M62 104l22 5M138 104l-22 5', 'none', 4.5), o(100, 129, 11, 12, K, 0) + `<ellipse cx="100" cy="135" rx="6" ry="4" fill="${M}"/>`],
  angry: () => [ceye() + p('M58 88l27 10M142 88l-27 10', 'none', 6), p('M89 127q5.500-7 11 0q5.500-7 11 0', 'none', 3.8), p('M158 30l10 6M170 26l-4 12M154 40l11-2M166 42l6 8', 'none', 3.4)],
  puzzled: () => [ceye(3) + p('M60 92q11-5 22-1M118 84q11-6 22 0', 'none', 4.4), p('M92 125q7-5 15 1', 'none', 3.8), [[9, W], [4, K]].map(([w, s]) => p('M166 40q1-10 10-10q9 1 8 9q-1 6-8 8v5M176 61v.1', 'none', w, s)).join('')],
  plain: () => [ceye(), p('M91 124h18', 'none', 3.8)],
  cry: () => [p('M60 94q10-3 19-9M140 94q-10-3-19-9', 'none', 4.2) + p('M62 104Q73 115 84 104M116 104Q127 115 138 104', 'none', 5) + p('M66 112q-6 18-2 28q5 5 10 0q3-12-1-28zM134 112q6 18 2 28q-5 5-10 0q-3-12 1-28z', W, 3), o(100, 131, 7, 8, K, 0)],
  love: () => [[73, 127].map(x => `<path transform="translate(${x} 104) scale(2.1)" d="${HEART}" fill="${K}"/>`).join(''), p(cmouth, 'none', 3.8), p('M52 121l-3 7M59 122l-3 7M141 122l3 7M148 121l3 7', 'none', 2.6, M)],
  cream: () => [p('M63 111Q73 96 83 111M117 111Q127 96 137 111', 'none', 5), p(cmouth, 'none', 3.8) + `<path d="M96 124v5a5 5.5 0 0 0 10 0v-5z" fill="${M}" stroke="${K}" stroke-width="2.6"/>`, o(80, 127, 8, 5, W, 3) + o(121, 129, 6.5, 4.5, W, 3) + o(112, 138, 4, 3, W, 2.6)],
};
const C_ARM = { 'up-r': ['M126 164Q160 160 173 132', 173, 132], 'up-l': ['M74 164Q40 160 27 132', 27, 132], 'hold-l': ['M74 164Q82 168 91 160'], 'hold-r': ['M126 164Q118 168 109 160'], 'glass-l': ['M74 166Q60 158 57 142'], 'glass-r': ['M126 166Q140 158 143 142'], 'cross-l': ['M76 168Q118 180 166 158'], point: ['M126 166L170 150', 170, 150] };
const C_SET = { up: ['up-l', 'up-r'], hold: ['hold-l', 'hold-r'], glass: ['glass-l', 'glass-r'], pull: ['cross-l', 'up-r'] };
// Mike's head with ears, patches, face and cap, which every pose shares. It is never mirrored, so the black patch stays on the same side.
const fleece = s => tint({ k: 'fleece', name: 'mike' }, s), features = ([e, m, x = '']) => tint({ k: 'face', name: 'mike' }, part('f-eyes', e) + part('f-mouth', m) + x) + (paint ? `<g class="f-lids" display="none">${p('M63 110Q73 116 83 110M117 110Q127 116 137 110', 'none', 4.5)}</g>` + part('f-talk', `<g transform="translate(100 112.500) scale(1.45)">${speech(1)}</g>`) : '');
const chead = mood => part('f-ears', fleece(p('M43 88C38 62 38 40 46 34S76 43 90 60z', K) + `<path d="M50 68C48 56 48 48 51 45S64 50 71 58z" fill="${W}"/>` + inked('M157 88C162 62 162 40 154 34S124 43 110 60z', DOTS)))
  + fleece(`<path d="${C_HEAD}" fill="${W}"/><path d="M38.8 96.3C42.8 71.7 62.4 57.4 89.5 54.5C89 74 77 89 60 91Q48 92 38.8 96.3z" fill="${K}"/><path d="M116.4 55.4C139.1 59.4 155.6 72 160.5 92.700Q150 89 139 88C125 86 117 72 116.4 55.4z" fill="${DOTS}"/>` + p(C_HEAD))
  + p('M45 121l-3 7M52 122l-3 7M59 123l-3 7M141 123l3 7M148 122l3 7M155 121l3 7', 'none', 2.6, M)
  + features((CAT[mood] || CAT[{ eat: 'cream', dizzy: 'sweat', laugh: 'proud', tired: 'sleepy' }[mood]] || CAT.happy)()) + `<path d="M96.5 112h7q2 0 .8 1.8l-3 3.4q-1.3 1.2-2.6 0l-3-3.4q-1.2-1.8.8-1.8z" fill="${K}"/>`
  + tint({ k: 'cap', name: 'mike' }, inked('M66 54C52 36 66 19 100 19S148 36 134 54z', DENSE) ) + tint({ k: 'band', name: 'mike' }, p('M65 50Q100 38 135 50L137 64Q100 52 63 64z', W)) + tint({ k: 'peak', name: 'mike' }, p('M62 63Q100 48 138 63Q130 75 100 72Q70 75 62 63z', K, LW * .6)) + tint({ k: 'badge', name: 'mike' }, o(100, 46, 7.5, 7.5, W, LW * .6));
const TIP = '#66525B', tailTip = (d, w) => p(d, 'none', w + LW * 2) + (paint ? p(d, 'none', w, TIP) : '');
const ctail = (d, tip) => tube(d, 15, DOTS) + tailTip(tip, 15), cleg = (d, x, y) => tube(d, 14) + o(x, y, 10.5, 7), bell = (x, y) => o(x, y, 6, 6, W, LW * .6);
const CBODY = p('M40 150Q38 128 66 128H112Q134 128 134 152Q134 172 112 172H62Q42 172 40 150z', W) + `<path d="M70 129H102Q104 144 90 150Q74 148 70 129z" fill="${DOTS}"/><path d="M41 148Q40 136 50 131Q58 142 50 156Q43 156 41 148z" fill="${K}"/>`; // his body side-on
// Mike off his haunches. Each pose faces right, with the head at [x, y, scale, tilt] in his 200 by 200 box.
const C_POSE = {
  // Tucked up like a loaf of bread, seen from the front.
  loaf: { head: [100, 128, 1, 0], back: () => ctail('M150 184Q190 190 186 160Q184 150 176 150', 'M186 160Q184 150 176 150') + p('M30 190Q22 146 62 136H138Q178 146 170 190Q170 196 160 196H40Q30 196 30 190z', W) + `<path d="M140 138Q172 148 169 186Q150 180 146 160Q144 148 140 138z" fill="${DOTS}"/>`, front: () => o(82, 189, 15, 7.5) + o(118, 189, 15, 7.5) },
  // Curled up asleep, nose to tail.
  curl: { head: [66, 152, .78, -10], back: () => o(108, 160, 66, 36) + `<path d="M120 126Q160 128 172 156Q150 150 138 152Q124 142 120 126z" fill="${DOTS}"/>` + p('M84 131Q108 120 136 128', 'none', LW * .6, M), front: () => ctail('M166 176Q140 200 92 191', 'M106 194.500Q98 194 90 191') },
  walk: { head: [130, 112, .8, 0], back: ({ step } = {}) => { const leg = (x, d, x2, t) => { if (step === undefined) return cleg(d, x2, 189); const a = (step + t) * 6.283, f = x + 15 * Math.cos(a), y = 188 - 9 * Math.max(0, -Math.sin(a)); return cleg(`M${x} 164Q${r1((x + f) / 2)} 178 ${r1(f)} ${r1(y)}`, r1(f + 2), r1(y + 1)); }; return ctail('M46 142Q26 130 28 104Q29 94 37 92', 'M28 104Q29 94 37 92') + leg(108, 'M108 164Q105 178 100 188', 102, .5) + leg(68, 'M68 164Q74 178 79 188', 82, 0) + CBODY + leg(118, 'M118 164Q123 178 128 188', 131, 0) + leg(56, 'M56 164Q51 178 46 188', 48, .5); } },
  // A gallop: both front paws, then both back ones, with the tail streaming behind.
  run: { head: [134, 104, .8, 0], back: ({ step = 0 } = {}) => { const up = r1(-6 * Math.abs(Math.sin(step * 6.283))), leg = (x, t, way) => { const a = (step + t) * 6.283, f = x + 27 * Math.cos(a), y = 188 - 20 * Math.max(0, -Math.sin(a)); return cleg(`M${x} ${160 + up}Q${r1((x + f) / 2 + way * 5)} ${r1((160 + y) / 2)} ${r1(f)} ${r1(y)}`, r1(f + 3), r1(y + 1)); }, body = s => `<g transform="translate(0 ${up})">${s}</g>`; return body(ctail('M46 142Q24 138 10 122Q4 115 2 108', 'M10 122Q4 115 2 108')) + leg(110, .12, 1) + leg(66, .62, -1) + body(CBODY) + leg(118, 0, 1) + leg(56, .5, -1); } },
  // A leap, front paws reaching and the tail streaming behind.
  jump: { head: [120, 66, .8, -8], back: () => `<g transform="translate(0 -42) rotate(-20 88 150)">${ctail('M46 140Q28 128 18 108Q15 101 16 94', 'M18 108Q15 101 16 94') + cleg('M112 158Q134 158 150 150', 154, 149) + cleg('M62 164Q48 178 34 184', 30, 186) + CBODY + cleg('M118 166Q140 172 156 166', 160, 165) + cleg('M54 164Q38 172 22 172', 18, 173)}</g>` },
  // The long stretch after a nap: chest to the floor, tail end in the air.
  stretch: { head: [148, 146, .8, 6], back: () => ctail('M50 122Q34 106 40 82Q43 72 51 72', 'M40 82Q43 72 51 72') + cleg('M72 150Q77 172 79 188', 82, 189) + cleg('M118 174Q140 184 160 187', 166, 188) + `<g transform="translate(0 10)">${p('M38 124Q38 100 62 100Q82 100 98 122L136 148Q150 164 134 174H110Q66 172 46 148Q38 138 38 124z', W) + `<path d="M64 100.500Q82 101 97 121L110 130Q96 142 80 132Q66 120 64 100.500z" fill="${DOTS}"/><path d="M39 126Q38 110 48 103.500Q58 116 50 134Q42 134 39 126z" fill="${K}"/>`}</g>` + cleg('M56 150Q54 172 53 188', 56, 189) + cleg('M124 178Q142 190 164 190', 170, 191) },
};
const cpose = q => C_POSE[q.pose];
// A cat on all fours carries things in the mouth, hanging a little in front so that the legs are free.
const bitten = (q, x, y) => { const [n, , size] = typeof q.hold[0] === 'string' ? q.hold : q.hold[0], [w, h, cx = 0, cy = 0] = DIM[n] || [20, 20], turned = h > w * 1.15, k = Math.min((size || GRIP[n]?.[2] || 100) / 100 / CS, 34 / Math.max(w, h)); return `<g transform="translate(${r1(x + 16)} ${r1(y + 14 + (turned ? w : h) * k)}) rotate(${turned ? 96 : 6}) scale(${k.toFixed(3)}) translate(${-cx} ${-cy})">${tint({ k: 'prop', name: n }, PROP[n])}</g>`; };
function cat(mood, q, mirror = 1) {
  const keep = LW; LW = LW / CS; const P = cpose(q); let out;
  if (P) { const [x, y, k, tilt] = P.head; out = fleece(P.back(q)) + (q.hold && /^(walk|run)$/.test(q.pose) ? bitten(q, x, y) : '') + `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${k * mirror} ${k}) translate(-100 -100)">${part('f-head', chead(mood))}</g>` + (P.front ? fleece(P.front(q)) : ''); }
  else {
    const arms = (q.a ? q.a.split(' ') : []).flatMap(a => C_SET[a] || [a]).filter(a => C_ARM[a]), back = arms.filter(a => /^up|point/.test(a)), front = arms.filter(a => !back.includes(a));
    const limb = a => part(a.endsWith('l') ? 'f-arm-l' : 'f-arm-r', fleece(tube(C_ARM[a][0], 16) + (a === 'point' ? tube('M170 150L190 141', 6) : '')));
    const held = (q.hold ? (typeof q.hold[0] === 'string' ? [q.hold] : q.hold) : []).map(([n, s, size, rot]) => { const [ax, ay, ds, dr] = GRIP[n] || [0, 0, 100, 0], at = s === 'r' ? [173, 132] : s === 'l' ? [27, 132] : n === 'stampbook' ? [78, 168] : [100, 160]; /* a book hangs from the mouth, so the face stays clear */ return `<g transform="translate(${at[0]} ${at[1]}) scale(${s === 'l' ? -1 : 1} 1) rotate(${rot ?? dr}) scale(${(size || ds) / 100 / CS}) translate(${-ax} ${-ay})">${tint({ k: 'prop', name: n }, PROP[n])}</g>`; }).join('');
    out = (q.tail === 0 || q.close ? '' : part('f-tail', fleece(tube(C_TAIL, 16, DOTS) + tailTip('M25 164Q23 151 33 150', 16))))
      + back.map(limb).join('') + part('f-body', fleece(p(C_BODY, W) + `<path d="M121 149Q134 160 133 182Q119 178 121 149z" fill="${DOTS}"/>` + o(85, 189, 13, 8.5) + o(115, 189, 13, 8.5))
      + tint({ k: 'collar', name: 'mike' }, p('M68 146Q100 158 132 146L131 154Q100 167 69 154z', K, LW * .4)) + tint({ k: 'badge', name: 'mike' }, o(100, 163, 6.5, 6.5, W, LW * .6)) + part('f-head', chead(mood))) + front.map(limb).join('') + held;
  }
  LW = keep; return `<g transform="scale(${CS}) translate(-100 -195)">${out}</g>`;
}

// ---------- Station staff with bodies of their own: Penda, Ponkotsu No. 3 and Maimai. manga-staff.js draws them. ----------
Object.assign(STAFF, THINGS); Object.assign(STAFF_HEAD, THING_HEAD);
const OWN = { penda: 1, ponkotsu: 1, maimai: 1, shoe: 1 }, LOOSE = n => n === 'mike' || OWN[n];
const staff = (f, mirror) => STAFF[f.n](f.mood, f.q, mirror, { LW, near: f.k > 1.3, color: !!paint, tint, part, live: (cls, s) => (paint ? part(cls, s).replace('<g ', cls === 'f-lids' ? '<g display="none" ' : '<g ') : ''), prop: (n, size, side, rot) => { const [ax, ay, ds, dr] = GRIP[n] || [0, 0, 100, 0], flip = PROP[n].includes('<text') ? (mirror < 0 ? -1 : 1) : side, back = flip === side ? 1 : -1; return `<g transform="scale(${flip} 1) rotate(${(rot ?? dr) * back}) scale(${(size || ds) / 100}) translate(${-ax * back} ${-ay})">${tint({ k: 'prop', name: n }, PROP[n])}</g>`; } });

// ---------- Props. Drawn around their own middle; GRIP is where a hand takes hold: [x, y, usual size, usual tilt]. ----------
const star = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-8l2.2 5.2l5.6.4l-4.300 3.600l1.400 5.500l-4.900-3l-4.900 3l1.400-5.500l-4.300-3.600l5.600-.4z" fill="${W}" stroke="${K}" stroke-width="${r1(1.8 / s)}" stroke-linejoin="round"/>`;
const spark = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12z" fill="${W}" stroke="${K}" stroke-width="${r1(2 / s)}" stroke-linejoin="round"/>`;
const burst = (n, r, q) => 'M' + Array.from({ length: n * 2 }, (_, i) => { const a = i / n * Math.PI, d = i % 2 ? q : r; return `${r1(Math.cos(a) * d)} ${r1(Math.sin(a) * d)}`; }).join('L') + 'z';
const tabletop = w => p(`M${-w + 8}-10h${w * 2 - 16}l10 10h${-w * 2 - 4}z`, W, 2.6) + b(-w - 2, 0, w * 2 + 4, 8, W, 1, 2.6);
const paper = lines => b(-15, -24, 36, 46, W, 1, 2.4) + b(-20, -21, 36, 46, W, 1, 2.4) + (lines ? p('M-14-11h24M-14-3h24M-14 5h24M-14 13h15', 'none', 1.6) : '');
const PROP = {
  house: inked('M-84-20L0-78L84-20z', DENSE, 3.4) + b(-66, -20, 132, 98, W, 0, 3) + p('M-66 4h132M-66 30h132M-66 56h132', 'none', 1.4) + b(-20, 14, 36, 64, G, 0, 3) + p('M-2 14v64', 'none', 2.4) + b(-56, 2, 26, 26, W, 0, 3) + p('M-43 2v26M-56 15h26', 'none', 2) + b(28, 2, 26, 26, W, 0, 3) + p('M41 2v26M28 15h26', 'none', 2),
  cupboard: b(-62, -80, 124, 156, W, 2, 3.4) + p('M0-80v156', 'none', 3) + b(-54, -72, 46, 140, W, 0, 2) + b(8, -72, 46, 140, W, 0, 2) + o(-12, 0, 3.5, 6, K, 0) + o(12, 0, 3.5, 6, K, 0),
  flowers: [[-34, -40], [-16, -62], [4, -46], [22, -66], [38, -42], [-46, -18], [48, -16], [-8, -30], [16, -24]].map(([x, y]) => p(`M0 14L${x} ${y}`, 'none', 2.4)).join('') + [[-34, -40], [-16, -62], [4, -46], [22, -66], [38, -42], [-46, -18], [48, -16], [-8, -30], [16, -24]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${o(0, -7, 4.6, 6, i % 2 ? G : W, 1.8)}</g>`).join('')}${o(0, 0, 3.6, 3.6, K, 0)}</g>`).join('') + p('M-22 8h44l-8 36h-28z', W, 3),
  dandelion: p('M1 2Q-3-16 2-34', 'none', 2.6) + `<g transform="translate(2 -38)">${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${o(0, -7, 2.2, 6, W, 1.5)}</g>`).join('')}${o(0, 0, 3.4, 3.4, G, 1.6)}</g>` + p('M-10 0h20l-3 24h-14z', W, 2.6),
  // The cool pot has no steam, for when someone's face is right behind it.
  potcool: p('M-34-18h68l-4 40q-30 8-60 0z', G, 3) + p('M-38-18h76', 'none', 5) + p('M-34-8h-9v10h8M34-8h9v10h-8', 'none', 3),
  pot: p('M-34-18h68l-4 40q-30 8-60 0z', G, 3) + p('M-38-18h76', 'none', 5) + p('M-34-8h-9v10h8M34-8h9v10h-8', 'none', 3) + p('M-12-30q-6-8 0-15t0-14M10-30q-6-8 0-15t0-14', 'none', 2),
  box: b(-44, -26, 88, 56, W, 1, 3) + b(-44, -26, 88, 14, G, 1, 2.4) + b(-9, -26, 18, 26, W, 0, 2) + p('M18 16h16M18 22h10', 'none', 2),
  chair: p('M-24-54v104M-24-6h46v56M-24 20h46', 'none', 6) + b(-28, -8, 54, 9, W, 2, 2.6) + b(-28, -54, 9, 42, W, 2, 2.6),
  key: o(0, -14, 10, 10, W, 3.4) + o(0, -14, 3.5, 3.5, K) + p('M0-4v28M0 14h9M0 22h7', 'none', 4.4),
  mop: p('M0-60V30', 'none', 5) + p('M-16 30h32l5 22q-21 8-42 0z', DOTS, 3),
  clock: '', // drawn by face() below, which can show any time
  fridge: b(-28, -48, 56, 104, W, 5, 3) + p('M-28-12h56', 'none', 3) + p('M18-36v14M18-2v20', 'none', 4),
  fridgeopen: b(-28, -48, 56, 104, W, 5, 3) + b(-22, -42, 44, 92, G, 2, 2) + p('M-22-14h44M-22 16h44', 'none', 2.4) + p('M28-46l26 9v92l-26 7z', W, 3) + p('M33-30l15 5v18l-15-3zM33 6l15 3v18l-15 2z', 'none', 2) + spark(-1, 0, .7) + spark(-11, -28, .4) + spark(10, 32, .45),
  umbrella: p('M0-6v66q0 9 7 9t7-7', 'none', 4) + p('M-48 0q4-42 48-42t48 42q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0z', W, 3) + p('M-48 0q4-42 48-42t48 42q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0q-8-9-16 0z', DENSE, 3) + p('M0-42v-7', 'none', 4),
  broken: p('M-4-10L18 44q4 8 10 4', 'none', 4) + p('M-46-30Q-2 14 38-42Q16-30 8-20Q-8-34-18-18Q-30-36-46-30z', W, 3) + p('M-46-30Q-2 14 38-42Q16-30 8-20Q-8-34-18-18Q-30-36-46-30z', DENSE, 3) + p('M-18-18L-4-10L8-20', 'none', 2),
  cake: o(0, 38, 52, 8, W, 3) + p('M-40 14L30-16q12 8 10 30z', W, 4) + p('M-40 14h80v20h-80z', W, 4) + p('M-40 14h80v20h-80z', DOTS, 4) + o(18, -18, 9, 9, K),
  camera: b(-40, -22, 80, 54, W, 8, 5) + b(-40, -22, 80, 54, DENSE, 8, 5) + b(-28, -32, 22, 12, K, 2, 2) + o(0, 5, 18, 18, W, 5) + o(0, 5, 7, 7, K),
  tail: p('M-50 40q50 6 60-30t38-20q-26-14-46 6t-52 20z', K, 3) + p('M-70 20h-40M-64 34h-56M-74 48h-36M-20-6h-50', 'none', 3),
  photo: b(-46, -36, 92, 76, W, 2, 4) + p('M-34 22V-24H34V22z', G, 2.5) + p('M-14 22q0-30 20-36q18-4 14 10', 'none', 10) + p('M-30-8h10M-30 2h14M-30 12h8', 'none', 2.4),
  train: b(-150, -44, 300, 92, W, 12, 3.4) + [-130, -56, 66].map(x => b(x, -28, 52, 32, G, 4, 2.6)).join('') + b(14, -30, 36, 76, W, 0, 2.6) + p('M32-30v76', 'none', 2) + p('M-150 22h164M50 22h100', 'none', 6) + p('M-150-36h300', 'none', 2),
  calendar: b(-40, -34, 80, 78, W, 3, 3) + `<rect x="-40" y="-34" width="80" height="18" fill="${K}"/>` + [0, 1, 2].map(r => [0, 1, 2, 3].map(q => b(-33 + q * 17, -10 + r * 17, 13, 13, W, 2, 1.6)).join('')).join('') + p('M-36-40v10M36-40v10', 'none', 4),
  // An open laptop from behind, as seen across a desk: the lid leans towards the reader, so its top edge is the wider one.
  laptop: inked('M-40 13L-45-25q-.5-5 4.500-5h81q5 0 4.500 5L40 13z', DOTS, 3.4) + p('M-36 9l-4-31.500q-.3-3 2.700-3h74.600q3 0 2.700 3L36 9', 'none', 1.5, M) + p('M-5-12l5-5l5 5l-5 5z', W, 2) + b(-43, 13, 86, 8, W, 3, 3.4) + p('M-24 13v3.500h48V13', 'none', 2) + p('M-38 26h76', 'none', 2.4, M),
  phone: b(-14, -36, 28, 66, W, 6, 5) + b(-8, -26, 16, 38, G, 1, 2.5),
  pudding: o(0, 13, 18, 4.5, W, 2.2) + p('M-8-9h16l5 20h-26z', W, 2.4) + p('M-8-9h16l1.600 6h-19.200z', K, 2.4),
  cup: p('M-11-9h22l-4 21h-14z', W, 2.4) + p('M-9-2q9 4 18 0', 'none', 1.6) + p('M5-10l11-16', 'none', 2.4) + o(18, -29, 3.4, 5, W, 2),
  onigiri: p('M0-14q4 0 6 4l9 15q3 7-4 7h-22q-7 0-4-7l9-15q2-4 6-4z', W, 2.4) + p('M-6 2h12v10h-12z', K, 1),
  table: tabletop(100) + p('M-88 8v110M88 8v110', 'none', 6),
  desk: tabletop(100) + b(-96, 8, 192, 120, W, 0, 2.6) + p('M-96 30h192', 'none', 2),
  counter: p('M-96-8h196l8 8h-212z', W, 2.6) + b(-104, 0, 212, 130, W, 0, 2.6) + `<rect x="-104" y="8" width="212" height="122" fill="${DOTS}"/>` + b(-84, -46, 46, 38, W, 3, 2.6) + b(-78, -40, 24, 13, G, 1, 2) + p('M-78-20h34M-78-14h34', 'none', 1.6),
  futon: o(-84, -15, 22, 9, W, 2.6) + b(-110, -7, 220, 13, W, 6, 2.6) + p('M-56-34q72-12 160 0q6 14 0 28h-160q-8-14 0-28z', W, 2.6) + p('M-56-34q72-12 160 0q6 14 0 28h-160q-8-14 0-28z', DOTS, 2.6) + p('M-40-33q-6 14 0 27', 'none', 2),
  book: b(-16, -22, 32, 44, W, 2, 2.6) + p('M-13-22v44', 'none', 5) + p('M-6-13l8 22M1-15l8 22M8-15l6 16', 'none', 2.2) + p('M16-10l-6 4l6 4l-6 4l6 4', W, 2),
  jug: p('M-12-18h22l-2 36h-18z', W, 2.6) + p('M10-10q13 0 11 12t-12 8', 'none', 2.6) + p('M-12-18l-5-3', 'none', 2.6) + p('M-11-4h20', 'none', 1.6),
  glass: p('M-7-10h14l-2 20h-10z', W, 2.4) + p('M-6-3h12', 'none', 1.4),
  bill: b(-11, -17, 22, 32, W, 2, 2.4) + p('M-6-9h12M-6-3h12M-6 3h8', 'none', 1.6),
  paper: paper(1), blank: paper(0) + spark(-2, -2, .8),
  club: p('M0 40L6-44', 'none', 4.6) + p('M4-44q2-14 20-12q6 2 4 10q-10-2-16 6z', K, 3) + p('M0 40l1.500-22', 'none', 8),
  // A flat floor cushion: a soft square seen from a low angle, with its tuft in the middle.
  cushion: inked('M-38-9Q0-13 38-9Q48-8 46 1Q45 8 38 10Q0 14-38 10Q-45 8-46 1Q-48-8-38-9z', DOTS, 2.6) + p('M-45 3Q0 9 45 3', 'none', 1.4) + p('M-5-3l10 3M5-3l-10 3', 'none', 1.6) + p('M-24-6q10 3 19 4M24-6q-10 3-19 4', 'none', 1, M),
  finder: p('M-120-50v-34h34M120-50v-34h-34M-120 50v34h34M120 50v34h-34', 'none', 5) + p('M-9 0h18M0-9v18', 'none', 2.4) + o(104, -68, 5, 5, K, 0),
  // Half the panel shown as somewhere else: a slanted cut with speed lines behind it.
  split: `<path d="M-20-270H158L128 210H-20z" fill="${W}"/>` + Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 37) % 50 - 20} ${196 - i * 11}h${40 + (i * 53) % 70}" stroke="${K}" stroke-width="${1 + i % 3}" opacity="${i % 3 ? .35 : .8}"/>`).join('') + p('M158-270L128 210', 'none', 5) + p('M165-270L135 210', 'none', 1.6),
  zig: p('M172-270l-16 62l26 42l-26 50l26 50l-26 50l26 52l-16 74', 'none', 11, W) + p('M172-270l-16 62l26 42l-26 50l26 50l-26 50l26 52l-16 74', 'none', 5),
  hand: tube('M110 34Q50 16 14 3', 15) + tube('M6 0L-13-4', 5) + o(10, 2, 10, 9, W, 2.4),
  puff: o(0, 0, 10, 8, W, 2) + o(14, -5, 8, 6.5, W, 2) + o(25, 2, 5.5, 4.5, W, 2) + p('M-18 2h-12M-16-6h-9', 'none', 2),
  stars: star(0, 0, 1.2) + star(20, -12, .8) + star(-16, -14, .6) + p('M8 12q6 4 12 0', 'none', 1.8),
  spark: spark(0, 0, 1.2) + spark(22, -16, .6) + spark(-18, 14, .5),
  zzz: p('M0 0h10l-10 12h10', 'none', 2.6) + p('M16-22h14l-14 17h14', 'none', 3) + p('M36-50h18l-18 22h18', 'none', 3.4),
  spiral: p('M0 0q5-6 9 0t-9 9t-11-9t11-13t16 13t-16 18', 'none', 2.4) + p('M30-24q3-4 6 0t-6 6t-8-6t8-9', 'none', 2),
  flash: `<path d="${burst(9, 34, 12)}" fill="${W}" stroke="${K}" stroke-width="2.6" stroke-linejoin="round"/>`,
  store: b(-72, -84, 144, 164, W, 0, 3) + b(-72, -84, 144, 24, W, 0, 3) + `<rect x="-72" y="-84" width="144" height="24" fill="${DENSE}"/>` + b(-30, -80, 60, 16, W, 3, 2) + p('M-18-72h36', 'none', 3) + b(-62, -50, 52, 130, W, 0, 2.6) + p('M-36-50v130', 'none', 2) + b(0, -50, 62, 78, W, 0, 2.6) + p('M4-22h54M4 2h54', 'none', 1.6) + [8, 22, 36, 48].map(x => b(x, -36, 8, 14, G, 1, 1.4) + b(x, -12, 8, 14, G, 1, 1.4)).join('') + b(0, 34, 62, 46, W, 0, 2.6) + `<rect x="0" y="34" width="62" height="46" fill="${DOTS}"/>`,
  fork: p('M0 12V-6M-3-6v-8M0-6v-8M3-6v-8M-3-6h6', 'none', 1.8),
  spoon: p('M0 12V-5', 'none', 2.2) + o(0, -9, 3.6, 5, W, 2),
};
const GRIP = { box: [0, 30, 50, 0], key: [0, 24, 100, 14], mop: [0, -10, 80, 6], phone: [0, 22, 38, 6], umbrella: [0, 58, 100, -9], cake: [0, 44, 42, 0], camera: [0, 4, 46, 0], clock: [0, 0, 34, 0], photo: [-38, 34, 60, 0], pudding: [0, 16, 100, 0], onigiri: [0, 12, 100, 0], jug: [16, 2, 100, 0], bill: [0, 14, 100, 0], paper: [0, 20, 64, 8], blank: [0, 20, 64, 8], book: [0, 20, 100, 0], club: [1, 30, 100, 24], fork: [0, 10, 100, -20], spoon: [0, 10, 100, -20] };
// Half the width and height of each prop at size 100, and where its middle is when that is not the origin.
const DIM = { house: [86, 80], cupboard: [64, 80, 0, -2], flowers: [61, 63, 1, -17], dandelion: [14, 39, 2, -13], pot: [45, 44, 0, -16], potcool: [45, 24, 0, 3], box: [46, 30, 0, 2], chair: [29, 55, -1, -2], key: [12, 27], mop: [23, 60, 0, -2], clock: [42, 42], fridge: [30, 54, 0, 4], fridgeopen: [43, 57, 13, 7], umbrella: [50, 61, 0, 10], broken: [44, 48, -4, 4], cake: [54, 38, 0, 10], camera: [43, 34, 0, 1], tail: [86, 34, -36, 16], photo: [48, 40, 0, 2], train: [153, 48, 0, 2], calendar: [42, 44, 0, 2], laptop: [60, 28], phone: [17, 36, 0, -3], pudding: [19, 15, 0, 4], cup: [26, 25, 1, -11], onigiri: [17, 15, 0, -1], table: [104, 67, 0, 55], desk: [104, 71, 0, 59], counter: [108, 90, 2, 42], futon: [112, 25, 0, -17], book: [18, 25], jug: [21, 21, 2, -1], glass: [9, 12], bill: [13, 18, 0, -1], paper: [22, 26, 1, 1], blank: [22, 26, 1, 1], club: [17, 51, 13, -7], cushion: [48, 13], puff: [32, 11, 0, -2], fork: [4, 14, 0, -1], spoon: [5, 14, 0, -1] };
Object.assign(PROP, PROPS, SET_PROPS); Object.assign(GRIP, GRIPS, SET_GRIPS); Object.assign(DIM, DIMS, SET_DIMS);
// An old family photograph, a little faded: a young woman in a kimono, her father in a suit, and a cat very like Mike in the corner.
{
  const dark = s => s.replaceAll(`fill="${G}"`, `fill="${K}"`), small = (x, k, s) => `<g transform="translate(${x} 39) scale(${k})">${s}</g>`;
  PROP.oldphoto = b(-75, -55, 150, 110, W, 2, 3.4) + '<clipPath id="oldphoto"><rect x="-65" y="-45" width="130" height="84"/></clipPath>' + `<rect x="-65" y="-45" width="130" height="84" fill="${W}"/><rect x="-65" y="-45" width="130" height="84" fill="${DOTS}" opacity=".45"/>`
    + '<g clip-path="url(#oldphoto)">' + p('M-65 18h130', 'none', 1.4, M) + b(-58, -38, 26, 34, W, 0, 1.4) + p('M-45-38v34M-58-21h26', 'none', 1)
    + small(24, .5, dark(person('jii', 'plain', { a: 'down down' }, 1))) + small(-14, .5, dark(person('gran', 'happy', { wear: 'yukata', a: 'front front' }, 1))) + small(50, .45, cat('happy', {}, 1))
    + `<rect x="-65" y="-45" width="130" height="84" fill="${W}" opacity=".22"/></g>` + b(-65, -45, 130, 84, 'none', 0, 1.6) + p('M-62 47h20', 'none', 1.2, M);
  DIM.oldphoto = [75, 55]; GRIP.oldphoto = [-60, 50, 40, 0];
  // A working timetable: one slanting line for each train, and one in red that stops halfway.
  PROP.diagram = b(-84, -52, 168, 104, W, 2, 2.6) + [-36, -18, 0, 18, 36].map(y => p(`M-76 ${y}h152`, 'none', .8, M)).join('') + [-60, -40, -20, 0, 20, 40, 60].map(x => p(`M${x}-44v88`, 'none', .8, M)).join('')
    + [-76, -58, -44, -22, 2, 30, 44].map(x => p(`M${x}-44l32 88`, 'none', 1.2)).join('') + [-70, -36, -14, 14, 38].map(x => p(`M${x} 44l34-88`, 'none', 1.2)).join('') + p('M-30-44l17 44q13 1 26 0l17 44', 'none', 3, '#D8323C') + o(-13, 0, 2.6, 2.6, '#D8323C', 0) + o(13, 0, 2.6, 2.6, '#D8323C', 0);
  // A class photo: a teacher and eleven children outside a wooden school.
  const pupil = (x, y, k, hair) => `<g transform="translate(${x} ${y}) scale(${k})">` + p('M-9 26v-10q0-8 9-8t9 8v10z', hair ? G : W, 2) + o(0, 0, 8, 8.5, W, 2) + p(hair ? 'M-8 2q-2-11 8-11t8 11q-3-6-8-6t-8 6z' : 'M-8-1q0-8 8-8t8 8q-8-3-16 0z', K, 1) + o(-3, 1, .8, 1, K, 0) + o(3, 1, .8, 1, K, 0) + p('M-2 4.500q2 1.500 4 0', 'none', 1) + '</g>';
  PROP.classphoto = b(-75, -55, 150, 110, W, 2, 3.4) + b(-65, -45, 130, 84, G, 0, 0) + p('M-56-22l56-20l56 20z', M, 1.6) + b(-50, -22, 100, 40, W, 0, 1.6) + [-15, -8, -1, 6].map(y => p(`M-50 ${y}h100`, 'none', .7, M)).join('') + [-40, -18, 24].map(x => b(x, -16, 15, 14, M, 0, 1.4)).join('')
    + pupil(46, -2, 1.25, 1) + [-52, -33, -14, 5, 24].map((x, i) => pupil(x, 5, .85, i % 2)).join('') + [-56, -36, -16, 4, 24, 44].map((x, i) => pupil(x, 21, .85, i % 2 === 0)).join('') + b(-65, -45, 130, 84, 'none', 0, 1.6) + b(-73, 40, 146, 13, W, 0, 0) + p('M-62 47h20', 'none', 1.2, M);
  // An envelope with "letter of resignation" down the front, and a small date in the corner.
  const word = (x, y, size, s) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${K}" font-family="Hiragino Mincho ProN,Noto Serif JP,Yu Mincho,serif">${s}</text>`;
  PROP.resignation = b(-26, -46, 52, 92, W, 2, 2.4) + p('M-26-36h52', 'none', 1.2, M) + word(0, -10, 17, '退') + word(0, 10, 17, '職') + word(0, 30, 17, '届') + [...'二月九日'].map((c, i) => word(-20, 19 + i * 6, 5.5, c)).join('');
  // Old rails seen from the side of the line, with weeds coming up between the sleepers.
  PROP.track = [-150, -110, -70, -30, 10, 50, 90, 130].map(x => p(`M${x}-14l-10 24h22l6-24z`, G, 1.6)).join('') + b(-180, -14, 360, 4, M, 0, 1.6) + b(-180, 4, 360, 6, M, 0, 1.8) + [-128, -52, 30, 112].map(x => p(`M${x} 4q-2-12-8-16M${x} 4q0-14 3-20M${x} 4q3-10 9-13`, 'none', 1.8)).join('');
  // Wall clocks at two times stories need: just before half past five, and eight sharp.
  const face = (h, m) => o(0, 0, 40, 40, W, 3.4) + Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30})">${p(i % 3 ? 'M0-35v4' : 'M0-35v7', 'none', i % 3 ? 1.6 : 2.6)}</g>`).join('') + `<g transform="rotate(${h * 30 + m / 2})">${p('M0 4v-22', 'none', 4)}</g><g transform="rotate(${m * 6})">${p('M0 6v-34', 'none', 2.8)}</g>` + o(0, 0, 2.6, 2.6, K, 0);
  // A plain clock says 10:10. clock@6:30 says half past six, and every time of day is drawn when a script asks for it.
  PROP.clock = face(10, 10); const timed = (all, make) => Object.setPrototypeOf(all, new Proxy({}, { get: (_, n) => { const t = typeof n === 'string' && CLOCK.exec(n); return t ? (all[n] = make(+t[1] % 12, +t[2])) : undefined; } }));
  timed(DIM, () => DIM.clock); timed(GRIP, () => GRIP.clock); timed(PROP, face);
  PROP.clockfive = face(5, 29); PROP.clockeight = face(8, 0);
  // The times the N5 and N4 strips say out loud, and a calendar with one day circled.
  PROP.clocknine = face(9, 0); PROP.clockten = face(10, 0); PROP.clocktwelve = face(12, 1); PROP.clockninefifty = face(9, 50); for (const n of ['clocknine', 'clockten', 'clocktwelve', 'clockninefifty']) DIM[n] = [40, 40];
  PROP.clockone = face(1, 0); DIM.clockone = [40, 40];
  PROP.calcircle = PROP.calendar + o(7.5, 13.5, 13, 12, 'none', 4.4); DIM.calcircle = DIM.calendar;
  // The same train at a platform with its doors open.
  PROP.trainstopped = PROP.train + b(6, -30, 52, 76, '#33323A', 0, 2.6) + b(6, -30, 9, 76, W, 0, 2.2) + b(49, -30, 9, 76, W, 0, 2.2) + p('M4 47h56', 'none', 4); DIM.trainstopped = DIM.train;
  // A thick card ticket from long ago, with a punched hole and the name of a station that isn't there any more.
  PROP.oldticket = b(-46, -28, 92, 56, W, 2, 2.6) + `<rect x="-46" y="-28" width="92" height="56" rx="2" fill="${DOTS}" opacity=".35"/>` + b(-41, -23, 82, 46, 'none', 1, 1) + word(0, 2, 19, '月見沢') + word(0, 15, 7, 'ゆき') + o(37, -19, 4, 4, K, 0);
  Object.assign(DIM, { clockfive: [40, 40], clockeight: [40, 40], oldticket: [46, 28], diagram: [84, 52], classphoto: [75, 55], resignation: [26, 46], track: [180, 16] }); Object.assign(GRIP, { oldticket: [-36, 20, 30, 0], classphoto: [-60, 50, 40, 0], resignation: [0, 40, 44, 0] });
  // The third photo: Haru flat out in the air, and the other two turning round to laugh.
  PROP.photojump = b(-75, -55, 150, 110, W, 2, 3.4) + '<clipPath id="photojump"><rect x="-66" y="-46" width="132" height="86"/></clipPath>' + `<rect x="-66" y="-46" width="132" height="86" fill="${W}"/>` + '<g clip-path="url(#photojump)">' + p('M-66 24h132', 'none', 1.4, M) + p('M50-34h20M44-24h26M52 8h18M46 18h22', 'none', 2)
    + `<g transform="translate(-46 37) scale(.44)">${cat('proud', {}, 1)}</g><g transform="translate(-22 39) scale(.5)">${person('mei', 'laugh', { a: 'mouth down' }, 1)}</g><g transform="translate(36 28) scale(-.52 .52)">${person('haru', 'shock', { pose: 'fly' }, -1)}</g></g>` + b(-66, -46, 132, 86, 'none', 0, 1.6);
  DIM.photojump = [75, 55]; GRIP.photojump = [-60, 50, 40, 0];
  // Three photos for the N3 and N2 strips: a young stationmaster long ago, somebody waving from a window of a train that carries nobody, and the boss's cat.
  const snap = (id, back, inside, mount = b(-46, -36, 92, 76, W, 2, 4)) => mount + `<clipPath id="${id}"><rect x="-36" y="-27" width="72" height="56"/></clipPath><g clip-path="url(#${id})">` + back + inside + '</g>' + b(-36, -27, 72, 56, 'none', 0, 2.2), wall = f => `<rect x="-36" y="-27" width="72" height="56" fill="${W}"/><rect x="-36" y="-27" width="72" height="56" fill="${f}" opacity=".7"/>`;
  PROP.photostation = snap('photostation', wall(DOTS) + b(-33, -22, 26, 12, W, 1, 1.4) + p('M-29-16h18M-33 8H36M-33 12H36', 'none', 1.4), `<g transform="translate(6 70) scale(.62)">${person('haru', 'happy', { wear: 'uniform', hat: 'rail' }, 1)}</g>` + p('M6 1.500q-4-2.500-8 1.500q4 2 8 .5q4 1.500 8-.5q-4-4-8-1.500z', K, .8));
  PROP.photoghost = snap('photoghost', `<rect x="-36" y="-27" width="72" height="56" fill="#33323A"/>` + b(-44, -18, 90, 60, DENSE, 3, 2) + b(-50, -11, 24, 28, K, 2, 1.8) + b(26, -11, 26, 28, K, 2, 1.8) + b(-21, -16, 42, 36, W, 2, 2.4), `<clipPath id="ghostpane"><rect x="-20" y="-15" width="40" height="34"/></clipPath><g clip-path="url(#ghostpane)"><rect x="-21" y="-16" width="42" height="36" fill="${DOTS}"/><g transform="translate(-4 61) scale(.5)">${person('clerk', 'gentle', { wear: 'uniform', hat: 'rail', a: 'down wave' }, 1)}</g></g>` + p('M-44 23H46', 'none', 1.4));
  PROP.photocat = snap('photocat', wall(DOTS) + b(-40, 16, 80, 16, W, 4, 1.8), p('M-22 30Q-27 6-20-4L-20-22L-8-13Q0-16 8-13L20-22L20-4Q27 6 22 30z', W, 2.6) + p('M-20-22L-8-13Q-15-11-20-4zM20-22L8-13Q15-11 20-4z', K, 1.6) + p('M-5-15v7M0-16v9M5-15v7M-22 6l8 1M22 6l-8 1M-22 13l7-1M22 13l-7-1', 'none', 2.2) + p('M-12 0q4-5 8 0M4 0q4-5 8 0', 'none', 2.4) + p('M-2 5h4l-2 2.600z', K, 1) + p('M0 8q-1 4-5 3M0 8q1 4 5 3M-30 2l-9-2M-30 7h-9M30 2l9-2M30 7h9', 'none', 1.3) + p('M-16 20q16 7 32 0', 'none', 3) + o(0, 24, 3.4, 3.4, W, 1.6));
  for (const n of ['photostation', 'photoghost', 'photocat']) { DIM[n] = DIM.photo; GRIP[n] = GRIP.photo; }
  // A grand portrait in a heavy frame: a cat very like Mike, crowned, on a cushion.
  PROP.kingcat = b(-50, -62, 100, 124, G, 2, 3.4) + b(-44, -56, 88, 112, W, 0, 1.4) + b(-39, -51, 78, 102, W, 0, 2.4) + `<rect x="-39" y="-51" width="78" height="102" fill="${DOTS}" opacity=".5"/>`
    + [[-47, -59], [47, -59], [-47, 59], [47, 59]].map(([x, y]) => o(x, y, 4, 4, W, 1.6)).join('') + p('M-39-20q10-8 0-31M39-20q-10-8 0-31', 'none', 1.4, M)
    + `<g transform="translate(0 40) scale(.82 .6)">${PROP.cushion}</g>` + `<g transform="translate(0 38) scale(.92)">${cat('proud', {}, 1)}</g>`
    + '<g transform="translate(0 15) scale(.85)">' + p('M-17-34l-4-17l10 8l11-14l11 14l10-8l-4 17z', W, 2.4) + p('M-17-34h34', 'none', 3.4) + [[-21, -51], [0, -57], [21, -51]].map(([x, y]) => o(x, y, 2.4, 2.4, W, 1.6)).join('') + o(0, -40, 2.2, 2.2, K, 0) + '</g>' + b(-12, 55, 24, 6, W, 1, 1.2);
  DIM.kingcat = [50, 62];
}

// ---------- Backgrounds. `fl` is true in a wide shot, where the floor is in view (it meets the wall at 152). ----------
const full = (f, extra = '') => `<rect x="-5" y="-260" width="440" height="465" fill="${f}" ${extra}/>`;
const rays = (n, inner, w, cx, cy) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, q = inner + (i * 37 % 23), c = Math.cos(a), s = Math.sin(a), t = w * (.6 + (i * 13 % 7) / 7); return `<path d="M${r1(cx + c * q * 1.25)} ${r1(cy + s * q)}L${r1(cx + c * 560 - s * t)} ${r1(cy + s * 560 + c * t)}L${r1(cx + c * 560 + s * t)} ${r1(cy + s * 560 - c * t)}z" fill="${K}"/>`; }).join('');
const wall = fl => fl ? p('M-10 152H440', 'none', 2.4) + p('M-10 157H440', 'none', 1.2) : '';
const BG = {
  snow: fl => BG.night(fl) + Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 67) % 350}" cy="${(i * 43) % 440 - 250}" r="${1.8 + i % 3}" fill="${W}"/>`).join('') + (fl ? p('M-10 176Q60 166 130 174T280 172T450 176V210H-10z', W, 2.4) : ''),
  room: fl => b(214, 20, 98, 80, W, 0, 2.4) + p('M263 20v80M214 60h98', 'none', 2) + p('M206 100h114', 'none', 4) + wall(fl),
  tone: () => full(DOTS, 'opacity=".8"'),
  focus: (fl, cx, cy) => rays(64, 96, 3.2, cx, cy),
  flash: (fl, cx, cy) => rays(40, 118, 1.6, cx, cy),
  shock: (fl, cx, cy) => full(DENSE, 'opacity=".55"') + rays(44, 108, 3, cx, cy),
  speed: () => Array.from({ length: 70 }, (_, i) => `<path d="M${(i * 53) % 90 - 20} ${196 - i * 6.5}H${250 + (i * 71) % 190}" stroke="${K}" stroke-width="${1 + (i * 7) % 3}" opacity="${i % 3 ? .35 : .8}"/>`).join(''),
  rain: fl => full(DOTS, 'opacity=".5"') + Array.from({ length: 132 }, (_, i) => `<path d="M${(i * 47) % 440} ${(i * 31) % 410 - 235}l-5 24" stroke="${K}" stroke-width="1.6"/>`).join('') + (fl ? `<rect x="-5" y="160" width="440" height="45" fill="${W}"/>` + p('M-10 160H440', 'none', 2.4) + [[40, 180, 26], [165, 196, 34], [300, 176, 22]].map(([x, y, r]) => o(x, y, r, r / 5, G, 1.6)).join('') : ''),
  // Indoors on a wet day: a big window with rain running down it, a curtain drawn back at one side.
  rainy: fl => b(52, 12, 216, 94, G, 0, 2.6) + Array.from({ length: 58 }, (_, i) => `<path d="M${58 + (i * 61) % 204} ${16 + (i * 37) % 72}l-3 ${9 + i % 3 * 4}" stroke="${i % 3 ? W : K}" stroke-width="${i % 3 ? 1.6 : 1.1}" stroke-linecap="round"/>`).join('') + p('M52 82q30-9 58 0t56 0t54-2t48 2', 'none', 1.2, M)
    + p('M124 12v94M196 12v94M52 58h216', 'none', 2.2) + p('M44 106h232', 'none', 4.5) + p('M40 8h262', 'none', 3.4)
    + inked('M262 8h38q-3 40 2 64q3 18 0 44h-34q5-12 0-26q-9-30-6-82z', DOTS, 2.4) + p('M272 10q-4 50 6 104M284 10q-2 50 6 104M293 10q0 50 4 104', 'none', 1.2) + wall(fl),
  // The open sea at night, seen from the shore.
  nightsea: fl => { const y = fl ? 112 : 142; return full('#33323A') + `<circle cx="206" cy="15" r="13" fill="${W}"/>` + [[30, 24], [84, 58], [150, 18], [206, 66], [322, 80], [112, 90], [60, -40], [200, -70], [130, -120], [280, -150], [20, 92], [310, 14]].map(([x, q], i) => `<circle cx="${x}" cy="${q}" r="${i % 3 ? 1.4 : 2}" fill="${W}"/>`).join('')
    + `<rect x="-5" y="${y}" width="440" height="100" fill="${K}"/>` + p(`M-10 ${y}H440`, 'none', 1.6, M)
    + Array.from({ length: 9 }, (_, i) => `<path d="M${206 - 4 - i * 2.2} ${y + 5 + i * 5}h${8 + i * 4.4}" stroke="${W}" stroke-width="${1.4 + i * .18}" stroke-linecap="round" opacity="${i % 2 ? .9 : .6}"/>`).join('')
    + Array.from({ length: 22 }, (_, i) => `<path d="M${(i * 83) % 330 + 2} ${y + 6 + (i * 29) % (fl ? 38 : 56)}q${4 + i % 3 * 2}-2.500 ${8 + i % 3 * 4} 0" fill="none" stroke="${i % 4 ? M : W}" stroke-width="1.3" stroke-linecap="round"/>`).join('')
    + (fl ? p('M-10 160q22-7 44-1t48-2t50 2t46-3t52 3t50-2t60 1V210H-10z', G, 0) + p('M-10 160q22-7 44-1t48-2t50 2t46-3t52 3t50-2t60 1', 'none', 3.4, W) + p('M-10 156q24-6 46-1t50-2t48 2t48-3t50 3t50-2t58 1', 'none', 1.2, M) + [[40, 180], [120, 192], [214, 178], [290, 188], [170, 172]].map(([x, q]) => o(x, q, 2.2, 1.2, M, 0)).join('') : ''); },
  station: fl => p('M-10 26H440M-10 38H440', 'none', 2.4) + p('M40 38v16M150 38v16', 'none', 2.4) + b(26, 54, 138, 34, W, 2, 2.4) + p('M40 71h110', 'none', 5) + p('M60 62h70M70 80h50', 'none', 1.6) + b(300, 38, 16, fl ? 114 : 170, G, 0, 2.4) + (fl ? p('M-10 152H440', 'none', 3.4) + `<rect x="-5" y="158" width="440" height="9" fill="${DOTS}"/>` + p('M-10 158H440M-10 167H440', 'none', 1.4) : ''),
  night: fl => { const y = fl ? 166 : 206; return full('#33323A') + `<circle cx="292" cy="30" r="17" fill="${W}"/>` + [[30, 24], [90, 44], [160, 16], [226, 52], [322, 84], [60, -40], [200, -70], [130, -120], [280, -150]].map(([x, q]) => `<circle cx="${x}" cy="${q}" r="1.8" fill="${W}"/>`).join('') + [[0, 62], [54, 88], [112, 50], [190, 74], [246, 100], [300, 64], [352, 84], [404, 56]].map(([x, q]) => b(x, y - q, 52, q, K, 0, 1) + `<rect x="${x + 10}" y="${y + 10 - q}" width="8" height="10" fill="${W}"/><rect x="${x + 30}" y="${y + 24 - q}" width="8" height="10" fill="${W}"/>`).join('') + `<rect x="-5" y="${y}" width="440" height="50" fill="${G}"/>` + p(`M-10 ${y}H440`, 'none', 2.4); },
  shop: fl => b(-6, 8, 446, 20, W, 0, 2.4) + `<rect x="-6" y="8" width="446" height="20" fill="${DENSE}"/>` + [58, 98, 138].map((y, r) => p(`M-10 ${y}H440`, 'none', 3) + Array.from({ length: 19 }, (_, i) => { const x = 6 + i * 23, k = (i + r) % 3; return k === 0 ? b(x, y - 24, 11, 23, i % 2 ? G : W, 3, 1.8) : k === 1 ? b(x - 2, y - 17, 17, 16, W, 2, 1.8) + p(`M${x + 1} ${y - 10}h11`, 'none', 1.4) : p(`M${x + 6} ${y - 20}l9 19h-18z`, i % 2 ? W : G, 1.8); }).join('')).join('') + wall(fl),
  cafe: fl => [70, 250, 400].map(x => p(`M${x}-260V-8`, 'none', 2) + p(`M${x - 16} 10q2-18 16-18t16 18z`, W, 2.4) + `<path d="M${x - 16} 10q2-18 16-18t16 18z" fill="${DOTS}"/>`).join('') + b(128, 46, 84, 50, W, 2, 2.4) + p('M140 60h60M140 70h60M140 80h40', 'none', 1.8) + p('M-10 122H440', 'none', 2.4) + (fl ? `<rect x="-5" y="123" width="440" height="29" fill="${DOTS}" opacity=".7"/>` : `<rect x="-5" y="123" width="440" height="82" fill="${DOTS}" opacity=".7"/>`) + wall(fl),
  office: fl => b(18, 22, 124, 70, W, 2, 2.4) + p('M30 78l22-22l18 12l34-28', 'none', 3) + p('M30 84h100', 'none', 1.6) + p('M60 92v6M100 92v6', 'none', 2.4) + b(212, 26, 100, 72, W, 0, 2.4) + p('M212 38h100M212 50h100M212 62h100M212 74h100M212 86h100', 'none', 1.6) + wall(fl),
  // Looking at a windowsill from inside: the sill is at 150, and Mike sits on it.
  window: () => b(52, -30, 236, 180, W, 0, 3) + p('M170-30v180M52 60h236', 'none', 3) + p('M84 30q8-14 20-6q12-10 20 6z', W, 2) + p('M206-2q8-12 18-5q10-8 18 5z', W, 2) + b(36, 150, 268, 13, W, 2, 3) + `<rect x="-5" y="164" width="440" height="41" fill="${DOTS}"/>` + p('M52-30q-22 60-4 180M288-30q22 60 4 180', W, 2.4) + `<path d="M-5-260H52V-30q-22 60-4 180H-5zM440-260H288V-30q22 60 4 180H440z" fill="${DOTS}"/>`,
  // Looking out through a shop window at night.
  pane: () => full('#33323A') + [[40, 30], [120, 60], [300, 44], [250, -30], [80, -90], [200, -140]].map(([x, q]) => `<circle cx="${x}" cy="${q}" r="1.8" fill="${W}"/>`).join('') + p('M40-260L10 205M56-260L26 205M300-260L270 205', 'none', 5, '#55545E'),
  nightroom: fl => full(DOTS, 'opacity=".75"') + b(212, 18, 100, 82, '#33323A', 0, 2.4) + `<circle cx="284" cy="44" r="12" fill="${W}"/>` + [[230, 36], [250, 70], [296, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="${W}"/>`).join('') + p('M262 18v82M212 59h100', 'none', 2.4, W) + p('M204 100h116', 'none', 4) + (fl ? `<rect x="-5" y="152" width="440" height="53" fill="${W}"/>` + p('M-10 152H440', 'none', 2.4) + p('M90 152l-24 53M250 152l24 53', 'none', 1.4) : ''),
};
Object.assign(BG, BGS, SET_PLACES);

// ---------- Putting a panel together ----------
const CAM = { wide: [1.1, 190], mid: [1.5, 278], close: [2.3, 391] }, CATCAM = { wide: [1.1, 190], mid: [1.5, 178], close: [2.6, 214] };
// A closer shot frames the upper body, so someone sitting or kneeling is lifted back into it.
// The staff are shorter than people, so in a nearer shot they're lifted until the whole face is in the picture.
// Somebody small from anime-people.js is brought up so the face is in a nearer picture, and isn't shrunk so much in a close one.
const lifted = ({ up, cam, ...f }) => { const m = made(f.n); if (!m || m.size >= 1 || f.q.k || f.q.g !== undefined || cam === 'wide') return f; const k = cam === 'close' ? f.k / m.size * Math.max(m.size, .85) : f.k, head = cam === 'close' ? Math.max(106, topOf(f.n, f.q) * k + 8) : 128; return { ...f, k, g: Math.min(f.g + (k - f.k) * 124, head + 124 * k - up * k / f.k) }; };
const figs = (x, film) => { const all = cast(x, film); return film ? all : all.map(f => (f.q.hold && boned(f) ? { ...f, q: { ...f.q, room: roomFor(f, all) } } : f)); };
// In a printed panel, how far a held thing may reach before it meets the frame or somebody else's head, to the figure's own left and right.
const roomFor = (f, all) => { let l = -12, r = 352; for (const g of all) if (g !== f) { const h = headBox(g); if (g.at < f.at) l = Math.max(l, h.right - 5 * g.k); else r = Math.min(r, h.left + 5 * g.k); } const a = (f.at - l) / f.k, b = (r - f.at) / f.k; return f.mirror < 0 ? [b, a] : [a, b]; };
const cast = (x, film) => (x.who || []).map(([n, at, mood, q0 = {}]) => { const q = seated(n, q0), cam = q.cam || x.cam || 'mid', c = (n === 'mike' ? CATCAM : CAM)[cam], k0 = (q.k || c[0]) * sized(n), up = !LOOSE(n) && cam !== 'wide' && /^(sit|seiza|floor|kneel|dogeza|chair)$/.test(q.pose) ? (pose(q).up ?? pose(q).hip[1]) * k0 : 0; const k = q.k || (OWN[n] && n !== 'penda' && cam === 'close' ? 2 : c[0]), low = OWN[n] && cam !== 'wide' ? Math.min(c[1], (cam === 'close' ? 188 : 182) - STAFF_HEAD[n](q)[3] * k) : c[1]; return lifted({ n, at, mood, q, up, cam, k: k * sized(n), g: q.g ?? low - up + (film && n === 'mike' && cam === 'mid' ? 36 : 0), mirror: (n !== 'mike' || C_POSE[q.pose]) && q.face < 0 ? -1 : 1 }); });
// Anything held or worn by someone without a person's bones is placed by their own drawing.
const boned = f => !LOOSE(f.n);
// Where a point of a figure's upper body lands on the stage.
const stage = (f, x, y, R = rig(f.q, f.mirror)) => { [x, y] = R.world(x, y); if (R.P.flat) [x, y] = [-y - 61, x - 17]; return [f.at + f.k * x * f.mirror, f.g + f.k * y]; };
const headBox = f => { if (OWN[f.n]) { const [l, t, r, b] = STAFF_HEAD[f.n](f.q); return { left: f.at + (f.mirror < 0 ? -r : l) * f.k, right: f.at + (f.mirror < 0 ? -l : r) * f.k, top: f.g + t * f.k, bottom: f.g + b * f.k }; } if (f.n === 'mike') { const [x, y, k] = cpose(f.q)?.head || [100, 100, 1], cx = f.at + (x - 100) * CS * f.k * f.mirror, u = CS * f.k; return { left: cx - 65 * k * u, right: cx + 65 * k * u, top: f.g + (y - 82 * k - 195) * u, bottom: f.g + (y + 50 * k - 195) * u }; } const [x, y] = stage(f, 0, -124); return { left: x - 27 * f.k, right: x + 27 * f.k, top: y - (f.n === 'mimi' ? 64 : f.q.hat === 'news' || f.q.hat === 'sun' ? 42 : f.q.hat === 'chef' ? 46 : topOf(f.n, f.q) || 33) * f.k, bottom: y + 26 * f.k }; };
const draft = f => { LW = 2.4 / Math.sqrt(f.k); const s = OWN[f.n] ? staff(f, f.mirror) : f.n === 'mike' ? cat(f.mood, f.k > 2 ? { ...f.q, close: 1 } : f.q, f.mirror) : person(f.n, f.mood, f.q, f.mirror); LW = 2.4; return `<g transform="translate(${f.at} ${f.g}) scale(${r1(f.k * f.mirror)} ${f.k})">${s}</g>`; };
const item = ([n, at, y, size = 100, q = {}]) => `<g transform="translate(${at} ${y}) rotate(${q.turn || 0}) scale(${size / 100})">${PROP[n]}</g>`;
export const draw = (x, thumb) => {
  const fl = x.cam === 'wide', fs = figs(x), props = x.prop || [], c = fs.length ? headBox(fs[x.focus || 0]) : { left: 170, right: 170, top: 100, bottom: 100 };
  const shade = fl ? fs.filter(f => !f.q.top && f.g > 180).map(f => `<ellipse cx="${f.at}" cy="${f.g + 2}" rx="${r1((pose(f.q).flat ? 70 : 25) * f.k)}" ry="4.500" fill="${M}" opacity=".45"/>`).join('') : '';
  return `<svg viewBox="${thumb ? '0 0 340 200' : '0 -260 340 460'}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${DEFS}${full(W)}${BG[x.bg](fl, (c.left + c.right) / 2, (c.top + c.bottom) / 2 + 4)}`
    + props.filter(v => v[4]?.back).map(item).join('') + shade + fs.filter(f => !f.q.top).map(draft).join('').replaceAll(IN, K) /* ink only: no red mouths on a printed page */ + props.filter(v => !v[4]?.back).map(item).join('') + fs.filter(f => f.q.top).map(draft).join('').replaceAll(IN, K) + '</svg>';
};
// Where each head is, in stage units. An umbrella held up counts too, so the frame leaves room for it.
export const heads = x => {
  const fs = figs(x), out = fs.map(headBox);
  for (const f of fs) for (const [n, s, size] of f.q.hold ? (typeof f.q.hold[0] === 'string' ? [f.q.hold] : f.q.hold) : []) if (n === 'umbrella') { const u = (size || 100) / 100 * f.k, R = boned(f) && rig(f.q, f.mirror), h = R && R.arms[(s === 'r') === (f.mirror > 0) ? 1 : 0], at = h && stage(f, h.x, h.y, R), cx = at ? at[0] : f.at + (s === 'l' ? -29 : 29) * f.k, cy = (at ? at[1] : f.g - 25 * f.k) - 58 * u; out.push({ left: cx - 48 * u, right: cx + 48 * u, top: cy - 50 * u, bottom: cy }); }
  // A fist raised above the head needs room as well.
  for (const f of fs) if (boned(f)) { const R = rig(f.q, f.mirror), top = headBox(f).top; for (const a of R.arms) { const [x, y] = stage(f, a.x, a.y, R), r = 8 * f.k; if (y - r < top) out.push({ left: x - r, right: x + r, top: y - r, bottom: y + r }); } }
  for (const h of out) h.top -= 7; // air for a bubble's tail
  return out.length ? out : [{ left: 170, right: 170, top: 60, bottom: 60 }];
};
// Bodies and solid props, so a sound word can keep off them as well.
const SOLID = { clock: 40, cake: 45, calendar: 42, laptop: 50, photo: 46, book: 20, phone: 20, broken: 45, tail: 50, cup: 16, flash: 30 };
const solids = x => [...figs(x).map(f => { const h = headBox(f), flat = pose(f.q).flat; return flat ? { left: f.at - 85 * f.k, right: f.at + 85 * f.k, top: f.g - 40 * f.k, bottom: f.g } : { left: h.left - 4 * f.k, right: h.right + 4 * f.k, top: h.bottom, bottom: Math.min(200, f.g) }; }), ...(x.prop || []).filter(v => SOLID[v[0].split('@')[0]]).map(([n, at, y, size = 100]) => { const r = SOLID[n.split('@')[0]] * size / 100; return { left: at - r, right: at + r, top: y - r, bottom: y + r }; })];
// What an anime needs: one figure on its own with its feet at the origin, one prop, and a background by itself.
// On film Mike sits lower in a middle shot, cut off by the frame like everyone else, so he never hangs in the air.
export const headOf = headBox, placed = x => figs(x, 1), figure = f => { LW = 2.4 / Math.sqrt(f.k); try { return OWN[f.n] ? staff(f, f.mirror) : f.n === 'mike' ? cat(f.mood, f.k > 2 ? { ...f.q, close: 1 } : f.q, f.mirror) : person(f.n, f.mood, f.q, f.mirror); } finally { LW = 2.4; } };
export const propArt = n => PROP[n], backdrop = (name, wide, cx = 170, cy = 100) => BG[name](wide, cx, cy), flatPose = q => !!pose(q).flat, TONES = DEFS;
export const NAMES = { figures: [...Object.keys(CAST), 'mike', ...Object.keys(OWN), ...Object.keys(PEOPLE), ...Object.keys(ANIMALS)], props: Object.keys(PROP), backgrounds: Object.keys(BG), poses: Object.keys(POSE).filter(k => k !== 'chair'), catPoses: Object.keys(C_POSE), moods: [...new Set([...Object.keys(FACE), ...Object.keys(CAT)])], arms: Object.keys(ARM), catArms: [...Object.keys(C_ARM), ...Object.keys(C_SET)], wear: Object.keys(WEAR), held: Object.keys(GRIP) };
// Puts a sound word in the emptiest place: never over a line, and off faces, bodies and props when there is room.
export function settle(frame, fx, x, faces) {
  const F = frame.getBoundingClientRect(), W0 = frame.clientWidth, H0 = frame.clientHeight, u = W0 / 340; if (!W0) return;
  const art = frame.querySelector('.mart'), dx = art ? art.getBoundingClientRect().left - F.left - frame.clientLeft : 0; // the drawing may be slid sideways
  const R = fx.getBoundingClientRect(), w = R.width, q = R.height, ox = fx.offsetWidth, oy = fx.offsetHeight;
  const bubs = [...frame.querySelectorAll('.bub')].map(b => { const r = b.getBoundingClientRect(); return { left: r.left - F.left - 3, right: r.right - F.left, top: r.top - F.top - 3, bottom: r.bottom - F.top + 12 }; });
  const px = f => ({ left: f.left * u + dx, right: f.right * u + dx, top: H0 - (200 - f.top) * u, bottom: H0 - (200 - f.bottom) * u });
  const skulls = faces.map(px).map(f => ({ left: f.left - 8, right: f.right + 8, top: f.top, bottom: f.bottom + 8 })), rest = solids(x).map(px);
  const over = (l, t, b) => Math.max(0, Math.min(l + w, b.right) - Math.max(l, b.left)) * Math.max(0, Math.min(t + q, b.bottom) - Math.max(t, b.top));
  const hx = x.sfx[1] / 100 * W0, hy = H0 - (200 - x.sfx[2] * 2) * u; let best = null;
  for (let l = 4; l <= W0 - w - 4; l += 6) for (let t = 4; t <= H0 - q - 4; t += 6) { const c = bubs.reduce((a, b) => a + over(l, t, b) * 9, 0) + skulls.reduce((a, b) => a + over(l, t, b) * 3, 0) + rest.reduce((a, b) => a + over(l, t, b) * 1.2, 0) + Math.hypot(l - hx, t - hy); if (!best || c < best[0]) best = [c, l, t]; }
  if (best) Object.assign(fx.style, { left: best[1] + (w - ox) / 2 + 'px', top: best[2] + (q - oy) / 2 + 'px' });
}
