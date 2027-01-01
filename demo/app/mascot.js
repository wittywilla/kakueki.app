// Mike (ミケ), the calico stationmaster.
// Moods: happy, cheer, think, surprised, sleepy, proud, love, wave, conductor, oops, excited, yum, sing.
// Mike never scolds or looks sad. Every mood is friendly, "oops" most of all.
import { S } from './core.js';
import { pace } from './art.js';

const INK = '#4A353B', EYE = '#33242A', FUR = '#FFFBF5', DARK = '#66525B', ORANGE = '#F9AE57', PINK = '#FFB6BE', GOLD = '#FFCB4D', RED = '#E9575A';
const line = (d, w = 4, c = EYE) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const twice = f => f(73) + f(127);

// Eyes sit at x 73 and 127, y 108.
const round = (x, y = 108, dx = 0) => `<ellipse cx="${x}" cy="${y}" rx="9.500" ry="11.500" fill="${EYE}"/><circle cx="${x + 3 + dx}" cy="${y - 4.5}" r="4" fill="#fff"/><circle cx="${x - 3 + dx}" cy="${y + 4.5}" r="1.800" fill="#fff"/>`;
const heart = (x, y, s, c = '#F0506E') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 10C-7 5-12 0-12-5C-12-12-3-13 0-6C3-13 12-12 12-5C12 0 7 5 0 10z" fill="${c}"/>`;
const EYES = {
  happy: `<g class="m-blink">${twice(x => round(x))}</g>`,
  cheer: line('M63 111Q73 96 83 111M117 111Q127 96 137 111', 5),
  think: `<g class="m-blink">${twice(x => round(x + 4, 104, 1))}</g>` + line('M67 88Q75 83 83 86M122 84Q131 77 140 83', 3.5),
  surprised: twice(x => `<circle cx="${x}" cy="107" r="12.500" fill="#fff" stroke="${EYE}" stroke-width="3.500"/><circle cx="${x}" cy="107" r="8" fill="${EYE}"/><circle cx="${x + 3}" cy="104" r="3.400" fill="#fff"/><circle cx="${x - 3}" cy="110.500" r="1.600" fill="#fff"/>`),
  sleepy: line('M63 107Q73 116 83 107M117 107Q127 116 137 107', 4.5),
  proud: line('M62 105Q74 117 84 109M138 105Q126 117 116 109', 5) + line('M65 92Q72 86 80 89M135 92Q128 86 120 89', 4),
  love: `<g class="m-beat">${heart(73, 108, 1.15)}${heart(127, 108, 1.15)}</g>`,
  conductor: twice(x => round(x, 108, 1)) + line('M64 91Q72 88 81 91M136 91Q128 88 119 91', 4.5),
  oops: round(73) + line('M136 100L119 108L136 115', 5),
};
EYES.wave = EYES.happy; EYES.yum = EYES.cheer; EYES.sing = EYES.sleepy;
EYES.excited = `<g class="m-beat">${twice(x => `<circle cx="${x}" cy="108" r="13" fill="${EYE}"/><path transform="translate(${x} 107) scale(.95)" d="M0-11L3-3.500L11-3L5 2.500L7 10L0 6L-7 10L-5 2.500L-11-3L-3-3.500z" fill="${GOLD}"/><circle cx="${x + 5}" cy="101" r="2.600" fill="#fff"/>`)}</g>`;

const OPEN = (d, tongue) => `<path d="${d}" fill="#9C3446" stroke="${EYE}" stroke-width="3"/>${tongue}`;
const SMILE = line('M89 120q5.500 7 11 0q5.500 7 11 0', 3.5);
const MOUTH = {
  happy: SMILE,
  cheer: OPEN('M87 120Q100 125 113 120Q113 138 100 138T87 120z', '<ellipse cx="100" cy="133" rx="6" ry="3.500" fill="#FF8F9C"/>'),
  think: line('M95 122Q102 127 109 120', 3.5),
  surprised: OPEN('M94 127a6 7 0 1 0 12 0a6 7 0 1 0-12 0z', ''),
  sleepy: line('M93 121q3.500 4 7 0q3.500 4 7 0', 3.5),
  proud: line('M84 118q8 10 16 1q8 9 16-1', 4),
  wave: OPEN('M90 120Q100 124 110 120Q110 133 100 133T90 120z', '<ellipse cx="100" cy="129" rx="4.500" ry="2.500" fill="#FF8F9C"/>'),
  conductor: OPEN('M91 121Q100 117 109 121Q111 136 100 136T91 121z', '<ellipse cx="100" cy="132" rx="5" ry="2.600" fill="#FF8F9C"/>'),
  oops: `<path d="M95 122v6a6 6.500 0 0 0 12 0v-6z" fill="#FF8F9C" stroke="${EYE}" stroke-width="3"/>` + SMILE,
};
MOUTH.love = MOUTH.wave; MOUTH.excited = MOUTH.cheer;
MOUTH.yum = `<g class="m-chew">${line('M90 121Q100 133 110 121', 4)}</g>`; MOUTH.sing = OPEN('M93 126a7 7.500 0 1 0 14 0a7 7.500 0 1 0-14 0z', '<ellipse cx="100" cy="130" rx="4" ry="2.300" fill="#FF8F9C"/>');

// Limbs are thick strokes: ink underneath, fur on top. "back" arms are drawn behind the body, "front" arms over the head.
const limb = (d, c = FUR) => `<path class="m-limb" d="${d}" fill="none" stroke="${INK}" stroke-width="23"/><path d="${d}" fill="none" stroke="${c}" stroke-width="16"/>`;
const beans = (x, y) => `<g fill="${PINK}"><ellipse cx="${x}" cy="${y + 2}" rx="4.500" ry="3.600"/><circle cx="${x - 5}" cy="${y - 4}" r="1.900"/><circle cx="${x}" cy="${y - 6}" r="1.900"/><circle cx="${x + 5}" cy="${y - 4}" r="1.900"/></g>`;
const arm = (side, d, extra = '', c) => `<g class="m-arm-${side}">${limb(d, c)}${extra}</g>`;
const BACK = {
  cheer: arm('l', 'M74 164Q40 160 27 132', beans(27, 131)) + arm('r', 'M126 164Q160 160 173 132', beans(173, 131)),
  wave: arm('r', 'M126 166Q168 164 178 124', beans(178, 122)),
  proud: arm('l', 'M76 158Q38 164 74 180') + arm('r', 'M124 158Q162 164 126 180'),
  conductor: arm('l', 'M76 158Q38 164 74 180') + arm('r', 'M126 166L166 153', `<path class="m-finger" d="M170 147L191 140" stroke="${INK}" stroke-width="14"/><circle cx="168" cy="152" r="12" fill="#fff" stroke="${INK}" stroke-width="3.500"/><path d="M169 147.500L191 140" stroke="#fff" stroke-width="7.500"/><path d="M171 155h6" stroke="${INK}" stroke-width="2.500"/><path d="M151 146L156 166" stroke="#4E86C6" stroke-width="6"/>`),
};
BACK.excited = BACK.cheer; BACK.sing = BACK.proud;
const FRONT = {
  yum: `<g class="m-bite">${arm('l', 'M74 166Q72 156 86 156') + arm('r', 'M126 166Q128 156 114 156')}<path d="M100 137Q105 137 108 142L117 158Q120 166 112 166H88Q80 166 83 158L92 142Q95 137 100 137z" fill="#fff" stroke="${INK}" stroke-width="3.500"/><path d="M93 155h14v11H93z" fill="#3B5247"/></g>`,
  think: arm('r', 'M124 166Q122 154 112 146'),
  surprised: arm('l', 'M74 166Q60 158 57 142') + arm('r', 'M126 166Q140 158 143 142'),
  love: arm('l', 'M74 164Q82 168 91 160') + arm('r', 'M126 164Q118 168 109 160'),
  oops: arm('r', 'M130 166Q166 160 158 128'),
};

// Little signs beside the head, clear of every hat.
const star = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-12Q2-2 12 0Q2 2 0 12Q-2 2-12 0Q-2-2 0-12z" fill="${GOLD}" stroke="#C98612" stroke-width="2.500"/>`;
const note = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 12V-10L10-13V8" fill="none" stroke="${c}" stroke-width="4"/><ellipse cx="-7" cy="12" rx="5" ry="4" fill="${c}"/><ellipse cx="6" cy="8" rx="5" ry="4" fill="${c}"/></g>`;
const FX = {
  excited: `<g class="m-pop">${star(17, 66, 1.1)}${star(185, 60, 1.2)}${star(194, 92, .6)}</g>`,
  yum: `<g class="m-rise">${heart(182, 74, .8, '#FF7E95')}</g>`,
  sing: `<g class="m-rise">${note(184, 62, 1, '#3F95CC')}</g><g class="m-rise m-rise2">${note(18, 76, .85, '#F08A2C')}</g>`,
  cheer: `<g class="m-pop">${star(17, 68, .9)}${star(185, 62, 1.1)}</g>`,
  think: `<g class="m-pop">${line('M177 44Q178 33 188 34Q199 36 196 46Q193 53 186 55V61', 6.5, '#3F95CC')}<circle cx="186" cy="72" r="4" fill="#3F95CC"/></g>`,
  surprised: `<g class="m-pop">${line('M174 66L181 46M186 78L198 64', 6.5, '#F08A2C')}</g>`,
  sleepy: `<g class="m-z">${line('M173 56h12l-12 14h12', 5, '#5A9BD0')}</g><g class="m-z m-z2">${line('M187 28h14l-14 16h14', 5.5, '#5A9BD0')}</g>`,
  proud: `<g class="m-pop">${star(184, 62, 1.2)}${star(196, 86, .6)}</g>`,
  love: `<g class="m-rise">${heart(186, 66, 1)}</g><g class="m-rise m-rise2">${heart(15, 70, .75, '#FF7E95')}</g>`,
  wave: `<g class="m-pop">${line('M182 101Q191 103 194 112M186 90Q200 94 204 108', 4.5, '#F08A2C')}</g>`,
  conductor: `<g class="m-pop">${line('M178 126L179 115M190 124L196 114', 5, '#F08A2C')}</g>`,
  oops: `<path class="m-drop" d="M187 47Q196 59 196 65A9 9 0 0 1 178 65Q178 59 187 47z" fill="#8FD0F2" stroke="#3F95CC" stroke-width="3"/>`,
};

// Hats: [outline shapes, details]. The outline shapes are also drawn once in white as the sticker edge.
const petals = [0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a})" d="M0 0C-13-6-12-19-5-22L0-18L5-22C12-19 13-6 0 0z"/>`).join('');
const HAT = {
  cap: [`<path d="M66 54C52 36 66 19 100 19S148 36 134 54z" fill="#3E6FB0"/><path d="M65 50Q100 38 135 50L137 64Q100 52 63 64z" fill="${RED}"/><path d="M62 63Q100 48 138 63Q130 75 100 72Q70 75 62 63z" fill="#34456B"/>`,
    `<path d="M75 36Q82 27 95 26" fill="none" stroke="#8DB4E4" stroke-width="4"/><circle cx="100" cy="46" r="7.500" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`],
  bow: [`<g transform="translate(136 55) rotate(16)" fill="${RED}"><path d="M0 0C-10-18-29-17-29-1S-10 17 0 0C10 17 29 15 29-1S10-18 0 0z"/><circle r="7.500" fill="#FF7F80"/></g>`,
    `<g transform="translate(136 55) rotate(16)">${line('M-21-5L-13-2M21-5L13-2', 3, '#B93640')}</g>`],
  sakura: [`<g transform="translate(137 57) rotate(8)" fill="#FFB9CE">${petals}</g>`,
    `<g transform="translate(137 57) rotate(8)"><circle r="5" fill="${GOLD}"/><g stroke="#E57A9B" stroke-width="2">${[36, 108, 180, 252, 324].map(a => `<path d="M0-7V-10" transform="rotate(${a})"/>`).join('')}</g></g>`],
  onigiri: ['<path d="M100 8Q108 8 113 16L131 46Q137 60 122 61H78Q63 60 69 46L87 16Q92 8 100 8z" fill="#fff"/>',
    `<path d="M87 41H113V60H87z" fill="#3B5247"/><g fill="${EYE}"><circle cx="91" cy="31" r="2.400"/><circle cx="109" cy="31" r="2.400"/></g>${line('M97 33q3 3.500 6 0', 2.4)}`],
  phones: [`<path class="m-band" d="M39 102C36 27 164 27 161 102" fill="none" stroke-width="14"/><rect x="26" y="88" width="22" height="36" rx="10" fill="#FF8F6B"/><rect x="152" y="88" width="22" height="36" rx="10" fill="#FF8F6B"/>`,
    `${line('M39 90C40 31 160 31 161 90', 7, '#7C82D6')}<path d="M33 98V110M167 98V110" stroke="#FFD0BF" stroke-width="4"/>`],
  kabuto: [`<path d="M60 64C56 16 144 16 140 64z" fill="#6272B4"/><path d="M62 4C52 38 76 54 100 54S148 38 138 4C134 28 120 39 100 39S66 28 62 4z" fill="${GOLD}"/><path d="M52 66Q100 42 148 66L154 78Q100 56 46 78z" fill="${RED}"/>`,
    `<circle cx="100" cy="47" r="6" fill="${RED}" stroke="${INK}" stroke-width="3"/>`],
  crown: [`<path d="M71 60L64 27Q74 34 82 40L100 16L118 40Q126 34 136 27L129 60Q100 50 71 60z" fill="${GOLD}"/>`,
    `<path d="M73 56Q100 46 127 56" fill="none" stroke="#E59A1F" stroke-width="4"/><circle cx="100" cy="39" r="5" fill="${RED}"/><circle cx="82" cy="46" r="3" fill="#5FB4E5"/><circle cx="118" cy="46" r="3" fill="#5FB4E5"/>`],
  scarf: ['', ''],
};
const NECK = {
  scarf: [`<path d="M112 152L128 184Q121 191 110 188L100 156z" fill="#C9414B"/><path d="M62 143Q100 160 138 143L141 156Q100 175 59 156z" fill="${RED}"/>`, line('M108 180l14-4', 4, '#FFD9D2')],
  collar: ['', `<path d="M68 146Q100 158 132 146L131 154Q100 167 69 154z" fill="#3E8FC4" stroke="${INK}" stroke-width="3"/><circle cx="100" cy="163" r="6.500" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>${line('M100 163v3', 2.5, INK)}`],
};

const HEAD = 'M38 106C38 72 64 54 100 54S162 72 162 106C162 134 136 148 100 148S38 134 38 106z';
const TAIL = 'M76 184Q30 190 25 164Q23 151 33 150';
const BODY = 'M65 184Q62 142 100 140T135 184Q135 195 124 195H76Q65 195 65 184z';
const EAR_L = 'M43 88C38 62 38 40 46 34S76 43 90 60z', EAR_R = 'M157 88C162 62 162 40 154 34S124 43 110 60z';

const LABEL = {
  happy: 'smiling', cheer: 'cheering', think: 'thinking', surprised: 'surprised', sleepy: 'sleepy', proud: 'looking proud',
  love: 'with heart eyes', wave: 'waving', conductor: 'pointing and calling', oops: 'winking kindly', excited: 'with stars in both eyes', yum: 'eating a rice ball', sing: 'singing',
};

export function mike(mood = 'happy', size = 120, hat = S.settings.hat || 'cap') {
  if (!Object.hasOwn(LABEL, mood)) mood = 'happy';
  if (!Object.hasOwn(HAT, hat)) hat = 'cap';
  const [hatShape, hatDetail] = HAT[hat], [neckShape, neckDetail] = NECK[hat] || NECK.collar;
  const back = BACK[mood] || '', front = FRONT[mood] || '';
  const el = document.createElement('span');
  el.className = 'mike mike-' + mood; el.style.cssText = `width:${size}px;${pace()}`;
  el.setAttribute('role', 'img'); el.setAttribute('aria-label', `Mike the cat, ${LABEL[mood]}`);
  // Fixed markup only: nothing here comes from user input. No ids, so any number of Mikes can share a page.
  // The m-halo copy is the white sticker edge that keeps dark parts visible on dark backgrounds. It moves with the same classes.
  el.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
<g class="m-halo" stroke="#fff" stroke-width="13" fill="#fff"><g class="m-tail"><path class="m-limb" d="${TAIL}" fill="none"/></g><path d="M38 160L72 146V182H46z" stroke="none"/>${back}<path d="${BODY}"/>${neckShape}
<g class="m-head"><g class="m-ear-l"><path d="${EAR_L}"/></g><g class="m-ear-r"><path d="${EAR_R}"/></g><path d="${HEAD}"/>${hatShape}</g>${front}</g>
<g class="m-tail">${limb(TAIL, ORANGE)}${line('M25 164Q23 151 33 150', 16, DARK)}</g>${back}
<g stroke="${INK}" stroke-width="4"><path d="${BODY}" fill="${FUR}"/><path d="M121 149Q134 160 133 182Q119 178 121 149z" fill="${ORANGE}" stroke="none"/>
<ellipse cx="85" cy="189" rx="13" ry="8.500" fill="${FUR}"/><ellipse cx="115" cy="189" rx="13" ry="8.500" fill="${FUR}"/>${neckShape}</g>${neckDetail}
<g class="m-head"><g stroke="${INK}" stroke-width="4"><g class="m-ear-l"><path d="${EAR_L}" fill="${DARK}"/><path d="M50 68C48 56 48 48 51 45S64 50 71 58z" fill="${PINK}" stroke="none"/></g><g class="m-ear-r"><path d="${EAR_R}" fill="${ORANGE}"/><path d="M150 68C152 56 152 48 149 45S136 50 129 58z" fill="${PINK}" stroke="none"/></g>
<path d="${HEAD}" fill="${FUR}" stroke="none"/><path d="M38.800 96.300C42.800 71.700 62.400 57.400 89.500 54.500C89 74 77 89 60 91Q48 92 38.800 96.300z" fill="${DARK}" stroke="none"/><path d="M116.400 55.400C139.100 59.400 155.600 72 160.500 92.700Q150 89 139 88C125 86 117 72 116.400 55.400z" fill="${ORANGE}" stroke="none"/><path d="${HEAD}" fill="none"/></g>
<g fill="#FF9DA8" opacity="${mood === 'love' || mood === 'oops' ? .95 : .7}"><ellipse cx="54" cy="123" rx="9.500" ry="6"/><ellipse cx="146" cy="123" rx="9.500" ry="6"/></g>
${EYES[mood]}${MOUTH[mood]}<path d="M96.500 112h7q2 0 .8 1.800l-3 3.400q-1.300 1.200-2.600 0l-3-3.400q-1.200-1.800.8-1.800z" fill="#EE7384"/>
<g stroke="${INK}" stroke-width="3.500">${hatShape}</g>${hatDetail}</g>${front}${FX[mood] || ''}</svg>`;
  return el;
}
