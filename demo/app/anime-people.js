// People built from parts, for the anime and the manga: hair, skin, body, age, glasses, clothes and aids. docs/PEOPLE.md lists every part.
// This file holds only plain data and drawings. manga-art.js puts each one on the same bones as everybody else, so every pose, mood and arm works.
// A look is written as a line of parts, such as "hair=bob,brown;skin=3;top=hoodie,teal". That line is also the figure's name, so nothing has to be registered. All original.
const w = s => s.trim().split(/\s+/), K = '#1B1B1F', W = '#FFFEFA', G = '#C9C8CC', M = '#8C8B92', DOTS = 'url(#dots)', DENSE = 'url(#dense)';
// ---------- What can be chosen ----------
// Each color has its anime paint and the screen tone that stands for it in a printed manga.
export const COLORS = { white: ['#EDF3FF', W], cream: ['#F7E3AC', W], yellow: ['#FFD15C', W], orange: ['#F29A55', DOTS], red: ['#E0574A', DENSE], pink: ['#F4A3B5', DOTS], purple: ['#9A7CC0', DOTS], navy: ['#3F5484', DENSE], blue: ['#6C9BD2', DOTS], sky: ['#A9D8EE', W], teal: ['#3F9C94', DENSE], green: ['#6FAE6B', DOTS], olive: ['#8C9460', DOTS], brown: ['#8A5F45', DENSE], beige: ['#DFC39C', G], gray: ['#A7ABB8', G], charcoal: ['#565A6C', DENSE], black: ['#3B3847', DENSE] };
export const HAIR_COLORS = { black: ['#37314A', K], dark: ['#54392F', DENSE], brown: ['#86573B', DENSE], chestnut: ['#AD6242', DOTS], ginger: ['#D9793F', DOTS], blond: ['#EBC66E', W], gray: ['#A9A6B2', G], silver: ['#DAD6E2', W], white: ['#F6F3F7', W], pink: ['#F2A0B8', DOTS], blue: ['#5F8CC8', DENSE], green: ['#62A583', DENSE], purple: ['#9478BE', DENSE] };
export const SKINS = [['#FFEBDD', W], ['#FFDFC9', W], ['#F4CBA6', W], ['#E0AE84', W], ['#C48C63', '#EFEDF0'], ['#A56F4B', '#E3E1E6'], ['#87593D', '#D8D6DC']];
export const HAIRS = w('short crop bald thinning side spiky fluffy curly afro pixie mop slick bob bangs long wavy ponytail sideponytail twintails bun topknot lowbun braid braids locs undercut scarf');
export const TOPS = w('tee polo shirt blouse sweater turtleneck hoodie cardigan jacket vest suit blazer stripes overalls dress kimono');
export const LEGS = w('pants jeans wide shorts skirt pleats longskirt leggings');
export const BODIES = w('slim medium broad round'), HEIGHTS = w('short medium tall'), AGES = w('small child teen adult older'), GLASSES = w('none round square half dark'), BEARDS = w('none stubble moustache goatee beard longbeard'), AIDS = w('none hearing wheelchair cane whitecane'), MARKS = w('none freckles mole lines'), LOOKS = w('feminine masculine either');
// Animals to build: each color of fur goes with a color for the chest and muzzle. The last one in KINDS is for the insides of the ears, a mask, a beak or spines.
export const FURS = { white: [['#F8F4EE', W], ['#FFFFFF', W]], cream: [['#F2DDBB', W], ['#FFF8EA', W]], gray: [['#9FA3B2', G], ['#EFEDF3', W]], charcoal: [['#5B5B6C', DENSE], ['#D9D6E0', W]], black: [['#45414F', DENSE], ['#D5D1DC', W]], brown: [['#A06F4E', DENSE], ['#F0DBC0', W]], golden: [['#DFA05E', DOTS], ['#FFF5E6', W]], orange: [['#E98B4A', DOTS], ['#FFF6EA', W]], blue: [['#6E93C4', DOTS], ['#F4F8FC', W]], green: [['#8CC56A', DOTS], ['#EAF5C9', W]] };
const PINK = ['#F2AEB8', DOTS], DARK = ['#5A3F38', K], BEAK = ['#F0A43C', G];
export const KINDS = { rabbit: PINK, cat: PINK, dog: PINK, fox: DARK, tanuki: DARK, goat: ['#C9B18C', G], penguin: BEAK, crow: ['#8B879B', G], frog: PINK, hedgehog: ['#8A6349', DENSE], owl: BEAK }, ACCENTS = w('ears tail paws');
const LISTS = { animal: [Object.keys(KINDS), Object.keys(FURS)], accent: [ACCENTS, Object.keys(COLORS)], hair: [HAIRS, Object.keys(HAIR_COLORS)], skin: [w('1 2 3 4 5 6 7')], age: [AGES], body: [BODIES], height: [HEIGHTS], top: [TOPS, Object.keys(COLORS), Object.keys(COLORS)], legs: [LEGS, Object.keys(COLORS)], shoes: [Object.keys(COLORS)], glasses: [GLASSES], beard: [BEARDS], aid: [AIDS, AIDS], mark: [MARKS, MARKS], looks: [LOOKS] };
export const PARTS = Object.keys(LISTS);
// Checks a list of parts and writes it the one way it's always written. Throws a sentence that says what to change.
export function lookOf(parts) {
  const got = {}; for (const part of parts) { const i = part.indexOf('='), k = part.slice(0, i), v = part.slice(i + 1); if (i < 1 || !Object.hasOwn(LISTS, k)) throw new Error(`"${part.slice(0, 30)}" isn't a part of a person. The parts are ${PARTS.join(', ')}.`); if (got[k]) throw new Error(`${k} is there twice.`);
    const vs = v.split(','), lists = k === 'hair' && vs[0] === 'scarf' ? [HAIRS, Object.keys(COLORS)] : LISTS[k]; if (vs.length > lists.length) throw new Error(`${k} has too many parts.`); vs.forEach((x, j) => { if (!lists[j].includes(x)) throw new Error(`${k} can't be "${x.slice(0, 20)}". It can be ${lists[j].join(', ')}.`); }); got[k] = v; }
  if (got.animal) { for (const k of ['hair', 'skin', 'beard', 'mark']) if (got[k]) throw new Error(`An animal doesn't have ${k}=.`); if (!got.animal.includes(',')) throw new Error(`An animal needs a color too, such as animal=${got.animal},gray.`); if (!got.looks) throw new Error('An animal needs looks=, for the voice.'); if (got.accent && !got.accent.includes(',')) throw new Error(`accent needs a color too, such as accent=${got.accent},red.`); } else if (got.accent) throw new Error('accent is only for animals.');
  for (const k of got.animal ? [] : ['hair', 'skin', 'looks']) if (!got[k]) throw new Error(`A person needs ${k}=.`);
  return PARTS.filter(k => got[k] && got[k] !== 'none').map(k => `${k}=${got[k]}`).join(';');
}
const look = s => lookOf(w(s)), person = (voice, s) => ({ voice, look: look(s) });
// ---------- Ready-made people: a voice and a look each. Both stay the same everywhere. ----------
export const PEOPLE = {
  // Children and teenagers
  sora: person('Y', 'hair=fluffy,brown skin=2 age=child top=stripes,blue legs=shorts,navy shoes=red looks=masculine'),
  hina: person('M', 'hair=twintails,black skin=2 age=child top=overalls,red,yellow shoes=yellow looks=feminine'),
  kai: person('Y', 'hair=crop,black skin=5 age=child top=tee,orange legs=shorts,olive shoes=blue mark=freckles looks=masculine'),
  momo: person('E', 'hair=bangs,dark skin=3 age=child top=hoodie,green legs=leggings,charcoal shoes=white glasses=round looks=feminine'),
  noa: person('F', 'hair=curly,dark skin=6 age=child top=dress,yellow,white shoes=pink looks=feminine'),
  riku: person('H', 'hair=spiky,black skin=2 age=teen top=hoodie,navy,yellow legs=jeans,blue shoes=white looks=masculine'),
  akari: person('V', 'hair=ponytail,chestnut skin=2 age=teen top=blazer,navy,red legs=pleats,gray shoes=brown looks=feminine'),
  yuzu: person('E', 'hair=bob,black skin=1 age=teen top=sweater,cream legs=pleats,navy shoes=black glasses=round looks=feminine'),
  minato: person('A', 'hair=mop,dark skin=3 age=teen body=slim top=cardigan,beige,white legs=pants,charcoal shoes=brown looks=either'),
  leo: person('Y', 'hair=afro,dark skin=7 age=teen top=jacket,red,white legs=jeans,navy shoes=white looks=masculine'),
  // Adults
  nagisa: person('I', 'hair=long,black skin=1 body=slim top=blouse,sky,white legs=longskirt,navy shoes=black looks=feminine'),
  takumi: person('S', 'hair=side,dark skin=2 top=suit,charcoal,blue legs=pants,charcoal shoes=black glasses=square looks=masculine'),
  shiori: person('L', 'hair=lowbun,dark skin=3 top=turtleneck,purple legs=wide,charcoal shoes=black glasses=half looks=feminine'),
  daichi: person('K', 'hair=crop,black skin=4 body=broad height=tall top=tee,white legs=jeans,navy shoes=brown beard=stubble looks=masculine'),
  emi: person('O', 'hair=pixie,ginger skin=1 top=stripes,red legs=jeans,blue shoes=white mark=freckles looks=feminine'),
  hayato: person('H', 'hair=undercut,blond skin=3 top=jacket,black,white legs=pants,olive shoes=red looks=masculine'),
  aisha: person('Z', 'hair=scarf,teal skin=5 top=cardigan,cream,white legs=longskirt,brown shoes=beige looks=feminine'),
  nur: person('W', 'hair=scarf,pink skin=3 height=short top=dress,navy shoes=black glasses=round looks=feminine'),
  kofi: person('R', 'hair=crop,black skin=7 height=tall top=shirt,sky,white legs=pants,navy shoes=brown beard=goatee looks=masculine'),
  amara: person('D', 'hair=braids,black skin=7 top=blouse,orange,white legs=wide,brown shoes=cream looks=feminine'),
  priya: person('Q', 'hair=braid,black skin=5 top=blouse,purple,cream legs=longskirt,red shoes=brown looks=feminine'),
  mateo: person('S', 'hair=curly,dark skin=4 top=polo,green,white legs=pants,beige shoes=white beard=beard looks=masculine'),
  ingrid: person('L', 'hair=bun,blond skin=1 height=tall top=sweater,blue,white legs=pants,cream shoes=brown looks=feminine'),
  hikaru: person('A', 'hair=topknot,black skin=2 top=hoodie,gray,red legs=wide,black shoes=white aid=wheelchair looks=either'),
  tsubasa: person('B', 'hair=short,brown skin=2 top=jacket,teal,white legs=jeans,charcoal shoes=orange aid=wheelchair looks=masculine'),
  mio: person('W', 'hair=sideponytail,brown skin=2 top=cardigan,pink,white legs=jeans,sky shoes=white aid=hearing looks=feminine'),
  ren: person('U', 'hair=slick,black skin=3 body=slim top=vest,brown,white legs=pants,brown shoes=black aid=hearing looks=masculine'),
  kanade: person('I', 'hair=wavy,dark skin=3 top=blazer,beige,white legs=pants,navy shoes=black glasses=dark aid=whitecane looks=feminine'),
  goro: person('R', 'hair=short,black skin=3 body=round top=polo,orange,white legs=pants,navy shoes=white looks=masculine'),
  botan: person('V', 'hair=bob,chestnut skin=2 body=round top=dress,green,cream shoes=brown looks=feminine'),
  jun: person('A', 'hair=locs,dark skin=6 top=shirt,yellow,white legs=jeans,navy shoes=black looks=either'),
  satsuki: person('n', 'hair=bangs,purple skin=1 top=jacket,pink,black legs=skirt,black shoes=purple looks=feminine'),
  // Older people
  umeko: person('G', 'hair=bun,white skin=2 age=older height=short top=cardigan,green,cream legs=longskirt,brown shoes=purple glasses=half mark=lines looks=feminine'),
  fumi: person('D', 'hair=pixie,gray skin=3 age=older top=turtleneck,red legs=wide,gray shoes=black aid=cane mark=lines looks=feminine'),
  yone: person('Q', 'hair=curly,silver skin=2 age=older body=round height=short top=blouse,pink,white legs=wide,purple shoes=beige mark=lines looks=feminine'),
  genzo: person('J', 'hair=bald skin=3 age=older height=short top=kimono,olive,brown shoes=brown beard=longbeard aid=cane mark=lines looks=masculine'),
  shigeru: person('C', 'hair=thinning,gray skin=2 age=older top=vest,navy,white legs=pants,beige shoes=brown glasses=square aid=hearing mark=lines looks=masculine'),
  samuel: person('J', 'hair=crop,white skin=7 age=older top=cardigan,red,white legs=pants,gray shoes=brown beard=beard glasses=round mark=lines looks=masculine'),
  tomoe: person('G', 'hair=long,silver skin=1 age=older top=kimono,purple,yellow shoes=red mark=lines looks=feminine'),
  isamu: person('K', 'hair=slick,gray skin=4 age=older body=broad height=tall top=shirt,blue,white legs=jeans,navy shoes=brown beard=moustache mark=lines looks=masculine'),
};
// ---------- Animals with people's bodies, like Kumada and Mimi. [kind, coat, chest and muzzle, ears inside or markings], then clothes. ----------
const animal = (voice, kind, fur, pale, mark, s, size = .95) => ({ voice, kind, fur, pale, mark, size, look: look(`hair=bald skin=1 looks=either ${s}`) });
export const ANIMALS = {
  kitsu: animal('L', 'fox', ['#E98B4A', DOTS], ['#FFF6EA', W], ['#5A3B36', K], 'top=blazer,navy,white legs=pants,navy shoes=brown'),
  ponta: animal('R', 'tanuki', ['#A98263', G], ['#F3DFC3', W], ['#553E37', DENSE], 'body=round top=vest,green,cream legs=pants,brown shoes=black'),
  shibao: animal('B', 'dog', ['#DFA05E', G], ['#FFF5E6', W], ['#F2B7A0', DOTS], 'top=hoodie,red,white legs=jeans,navy shoes=white'),
  haiiro: animal('I', 'cat', ['#9FA3B2', G], ['#EFEDF3', W], ['#F2AEB8', DOTS], 'top=turtleneck,black legs=longskirt,gray shoes=black', .9),
  // The same gray cat with many years at the harbor behind them: small and thin, a white face, and a nick in one ear. Somebody else than Haiiro in The Color Shop.
  haiiroold: animal('I', 'cat', ['#A9ACB8', G], ['#F6F4F8', W], ['#E3B4BA', DOTS], 'body=slim age=older top=turtleneck,black legs=longskirt,gray shoes=black', .68),
  yagi: animal('J', 'goat', ['#F7F3EC', W], ['#FFFFFF', W], ['#C9B18C', G], 'top=suit,brown,red legs=pants,brown shoes=black glasses=half'),
  penny: animal('M', 'penguin', ['#45557E', DENSE], ['#FFFBF2', W], ['#F3A33C', G], 'top=stripes,sky legs=shorts,yellow shoes=orange', .78),
  kuro: animal('U', 'crow', ['#4A4760', DENSE], ['#4A4760', DENSE], ['#8B879B', G], 'top=vest,purple,white legs=pants,charcoal shoes=black'),
  kero: animal('Y', 'frog', ['#8CC56A', DOTS], ['#EAF5C9', W], ['#F2A7A0', G], 'top=overalls,blue,white shoes=red', .84),
  harika: animal('E', 'hedgehog', ['#F2DBBB', W], ['#FFF5E4', W], ['#8A6349', DENSE], 'top=dress,pink,white shoes=brown', .78),
  hoshiro: animal('D', 'owl', ['#B58A62', G], ['#F8E8CC', W], ['#EBAA44', DOTS], 'body=round top=cardigan,teal,cream legs=pants,charcoal shoes=brown glasses=round'),
  // A small household robot, about as high as Mike. It's new to everything, so it asks.
  mame: animal('F', 'robot', ['#FFF4DC', W], ['#FFFFFF', W], ['#7CC6A4', DOTS], 'top=tee,cream shoes=teal', .42),
};
// ---------- Looking somebody up ----------
const read = s => Object.fromEntries(s.split(';').map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1).split(',')]; })), memo = new Map();
export const isMade = n => typeof n === 'string' && (Object.hasOwn(PEOPLE, n) || Object.hasOwn(ANIMALS, n) || n.startsWith('hair=') || n.startsWith('animal='));
export function made(n) {
  if (!isMade(n)) return null; let m = memo.get(n); if (m) return m; const ready = Object.hasOwn(ANIMALS, n) ? ANIMALS[n] : null, v = read(ready?.look || PEOPLE[n]?.look || n), one = k => v[k]?.[0], a = ready || (v.animal ? { kind: v.animal[0], fur: FURS[v.animal[1]][0], pale: FURS[v.animal[1]][1], mark: KINDS[v.animal[0]], accent: v.accent } : null); if (a && !v.hair) { v.hair = ['bald']; v.skin = ['1']; }
  m = { ...v, animal: a, age: one('age') || 'adult', body: one('body') || 'medium', looks: one('looks'), aids: v.aid || [], voice: (ready || PEOPLE[n])?.voice, size: ready ? ready.size : { small: .58, child: .74, teen: .92, adult: 1, older: .96 }[one('age') || 'adult'] * { short: .94, medium: 1, tall: 1.06 }[one('height') || 'medium'] }; if (memo.size > 400) memo.clear(); memo.set(n, m); return m;
}
export const sizeOf = n => made(n)?.size;
// How far above the middle of the head the drawing goes, so a frame leaves room for it.
export const topOf = (n, q) => { const m = made(n); return !m || m.animal ? (m ? { fox: 41, cat: 38, dog: 36, goat: 44, hedgehog: 38, owl: 38, frog: 37, rabbit: 64, robot: 47 }[m.animal.kind] || 33 : 0) : q.hat ? 33 : { afro: 41, bun: 41, topknot: 41, spiky: 37, curly: 35, fluffy: 35 }[m.hair[0]] || 33; };
// Somebody in a wheelchair stays in it for everything that's done standing, sitting or moving. Lying down, sitting on the floor and dreams of flying happen out of it.
const OUT = new Set(['floor', 'seiza', 'lie', 'bed', 'fall', 'fly']), BEND = { bow: 26, dogeza: 40, crouch: 16, kneel: 16, run: 8 };
export function seated(n, q) {
  const m = made(n); if (!m?.aids.includes('wheelchair') || q.pose === 'chair' || OUT.has(q.pose)) return q.mix && m?.aids.includes('wheelchair') && q.mix.from.pose !== 'chair' && !OUT.has(q.mix.from.pose) ? { ...q, mix: { ...q.mix, from: seated(n, q.mix.from) } } : q;
  return { ...q, pose: 'chair', bend: BEND[q.pose] || 0, ...(q.pose === 'jump' && !q.a && { a: 'up up' }), ...(q.mix && { mix: { ...q.mix, from: seated(n, q.mix.from) } }) };
}
// ---------- The drawings. manga-art.js gives its pens, and `color()` says whether this is for the anime. ----------
export function peopleKit({ crossed, p, o, b, inked, lw, color, part, rest }) {
  const ink = ([paint, tone]) => (color() ? paint : tone), cloth = c => ink(COLORS[c]), L = (d, k = .8, s) => p(d, 'none', lw() * k, s), fill = (d, f, k = .8) => inked(d, f, lw() * k), both = f => f(-1) + f(1), flip = s => `<g transform="scale(-1 1)">${s}</g>`, pair = s => s + flip(s), bare = (d, f) => `<path d="${d}" fill="${f}"/>`;
  const TORSO = 'M-17-86q0-10 10-10h14q10 0 10 10l1 37q-18 5-36 0z', BELLY = 'M-17-86q0-10 10-10h14q10 0 10 10q6 17 4 37q-21 7-42 0q-2-20 4-37z', WAIST = 'M-16.500-86q0-10 10-10h13q10 0 10 10q-3 16 .5 37q-17 5-34 0q3.500-21 .5-37z';
  // ---- Clothes. `c` is the main color and `a` the second one. ----
  const buttons = (x, ys, r = 1.100) => ys.map(y => o(x, y, r, r, K, 0)).join(''), lapels = () => pair(L('M-9-96l-5 8l6 3l-2 5L0-67'));
  const TOP = {
    tee: (t, c) => ({ bare: 1, top: () => fill(t, c, 1) + L('M-8-96q8 8 16 0') }),
    polo: (t, c, a) => ({ bare: 1, top: () => fill(t, c, 1) + p('M-8-97l8 7l8-7l3 6l-8 6l-3-5l-3 5l-8-6z', a, lw() * .7) + L('M0-90v13', .7) + buttons(2.600, [-83]) }),
    shirt: (t, c, a) => ({ top: () => fill(t, c, 1) + p('M-8-97l8 8l8-8l3 7l-8 6l-3-5l-3 5l-8-6z', a, lw() * .7) + L('M0-88v39M6-77h7v7h-7z', .7) + buttons(2.800, [-80, -70, -60]) }),
    blouse: (t, c, a) => ({ top: () => fill(t, c, 1) + pair(p('M0-93q-3 9-11 7q-4-5 3-11z', a, lw() * .7)) + L('M0-91v42', .6) + buttons(2.800, [-80, -71, -62]) + L('M-12-76q2 10 0 20M12-76q-2 10 0 20', .5) }),
    sweater: (t, c) => ({ sleevew: 10.5, top: () => fill(t, c, 1) + L('M-9-96q9 10 18 0M-7-98q7 7 14 0') + L('M-17-55q17 5 34 0M-12-54v4M-6-53v4M0-52v4M6-53v4M12-54v4', .6) }),
    turtleneck: (t, c) => ({ top: () => fill(t, c, 1) + L('M-6-88v36M6-88v36', .5), neck: () => fill('M-7.500-103h15v9q-7.500 4-15 0z', c, .8) + L('M-7-98q7 3 14 0', .6) }),
    hoodie: (t, c, a) => ({ sleevew: 10.5, top: () => fill(t, c, 1) + L('M-11-51v-10l4-5h14l4 5v10', .7), neck: back => fill('M-15-98q15 13 30 0q5 6 0 11q-7 6-15 6t-15-6q-5-5 0-11z', c, .8) + (back ? '' : L('M-4-82v11M4-82v9', 1, a === W || a === COLORS.white[0] ? K : a)) }),
    cardigan: (t, c, a) => ({ top: () => fill(t, c, 1) + p('M-7-96L0-64L7-96z', a, lw() * .8) + L('M0-64v15M-14-62h7M7-62h7', .7) + [-60, -54].map(y => o(3.500, y, 1.200, 1.200, W, lw() * .5)).join('') }),
    jacket: (t, c, a) => ({ top: () => fill(t, a, 1) + L('M-7-96q7 8 14 0', .7) + pair(fill('M-17-86q0-10 10-10h2q-4 24-1 48q-6 0-12-2z', c, .9) + L('M-15-62l6 2', .7)) }),
    vest: (t, c, a) => ({ sleeve: a, top: () => fill(t, a, 1) + fill('M-14-91q2-4 6-5L0-78L8-96q4 1 6 5q3 20 1 41q-15 5-30 0q-2-21 1-41z', c, .8) + L('M0-78v28', .7) + buttons(2.800, [-72, -63, -55]) }),
    suit: (t, c, a) => ({ top: () => fill(t, c, 1) + p('M-9-96L0-68L9-96z', W, lw() * .8) + p('M-2.500-91h5l1.500 15l-4 6l-4-6z', a, lw() * .6) + lapels() + L('M0-68v19M7-76h6', .7) + buttons(2.800, [-61]) }),
    blazer: (t, c, a) => ({ top: () => fill(t, c, 1) + p('M-9-96L0-68L9-96z', W, lw() * .8) + (a === COLORS.white[0] || a === W ? '' : pair(p('M0-88l-7-4v8z', a, lw() * .6))) + lapels() + L('M0-68v19', .7) + p('M8-78h6v5q-3 3-6 0z', a, lw() * .5) + buttons(2.800, [-62, -55]) }),
    stripes: (t, c, a) => ({ sleeve: a, top: () => p(t, a) + [-84, -74, -64, -54].map(y => L(`M-15.500 ${y}h31`, 1.500, color() ? c : K)).join('') + L('M-8-96q8 8 16 0') }),
    overalls: (t, c, a) => ({ sleeve: a, leg: c, top: () => p(t, a) + L('M-8-96q8 8 16 0') + fill('M-11-79h22l2 13h4v17q-17 5-34 0v-17h4z', c, .9) + L('M-9-79l-3-15M9-79l3-15', 2.200, color() ? c : K) + L('M-6-72h12v8h-12z', .7) + both(s => o(s * 8.500, -77, 1.400, 1.400, W, lw() * .5)) }),
    dress: (t, c, a) => ({ legs: 0, fall: [.6, 16.500, 24, c], top: () => fill(t, c, 1) + pair(p('M0-92q-3 8-11 6q-4-5 3-10z', a, lw() * .7)) + L('M-16-57q16 5 32 0', .8) }),
    kimono: (t, c, a) => ({ legs: 0, sleevew: 13, fall: [.9, 17.500, 19, c], seam: 'wrap', top: m => fill(t, c, 1) + crossed(m) + p('M-18-66h36v13q-18 4-36 0z', a, lw() * .7) + L('M-18-59q18 3 36 0', .6) }),
  };
  const LEG = { pants: c => ({ leg: c }), jeans: c => ({ leg: c }), wide: c => ({ leg: c, legw: 14 }), leggings: c => ({ leg: c, legw: 9 }), shorts: c => ({ skin: 1, short: c }), skirt: c => ({ skin: 1, fall: [.48, 16.500, 23, c] }), pleats: c => ({ skin: 1, fall: [.5, 16.500, 24, c], seam: .01 }), longskirt: c => ({ skin: 1, fall: [.84, 16.500, 23, c] }) };
  const tonedC = (v, i, d) => cloth(v?.[i] || d);
  // What somebody has on, in the same form as in manga-art.js, with a few extras: `bare` arms, `short` trousers, `main` for the back, and `shoe`.
  function fit(m, mirror) {
    if (m.animal?.kind === 'robot') { const f = ink(m.animal.fur), d = ink(m.animal.mark), joint = ink(['#C9D2D6', G]); return { fur: f, paw: d, main: f, sleeve: joint, leg: joint, legw: 9, sleevew: 7, w: 1, shoe: d, top: () => fill('M-15-95q15-5 30 0q8 12 7 29q-1 14-9 17q-13 4-26 0q-8-3-9-17q-1-17 7-29z', f, 1) + p('M-11-82q11-4 22 0q2 9 0 17q-11 4-22 0q-2-8 0-17z', W, lw() * .7) + `<path transform="translate(0 -72) scale(.9)" d="M0 5q-7-4.500-7-9a3.500 3.500 0 0 1 7-1.500a3.500 3.500 0 0 1 7 1.500q0 4.500-7 9z" fill="${color() ? '#F0827A' : K}"/>` }; }
    const a = m.animal, skin = a ? ink(a.fur) : ink(SKINS[m.skin[0] - 1]), t = m.body === 'round' ? BELLY : m.looks === 'feminine' && m.age !== 'child' && m.age !== 'small' && m.body !== 'broad' ? WAIST : TORSO, c = tonedC(m.top, 1, 'gray'), top = TOP[m.top?.[0] || 'tee'](t, c, tonedC(m.top, 2, 'white')), legs = top.legs === 0 ? { skin: 1 } : top.leg ? { leg: top.leg } : LEG[m.legs?.[0] || 'pants'](tonedC(m.legs, 1, 'navy')), thick = { slim: -1, medium: 0, broad: 1.500, round: 2 }[m.body];
    return { fur: skin, main: c, sleeve: c, ...legs, ...top, leg: legs.leg || skin, legw: (legs.legw || (legs.skin ? 8.500 : 11)) + thick, sleevew: (top.sleevew || 9) + thick * .6, paw: a?.accent?.[0] === 'paws' ? cloth(a.accent[1]) : 0, w: { slim: .94, medium: 1, broad: 1.180, round: 1.120 }[m.body], shoe: color() || COLORS[m.shoes?.[0]]?.[1] === W ? tonedC(m.shoes, 0, 'brown') : K, top: () => top.top(mirror) };
  }
  // ---- Hair: [drawn over the face, behind the head, on top and hidden by a hat] ----
  const CAP = (a = 0, e = a) => `M-26 ${a}C-27.500-20-16-29.500 0-29.500S27.500-20 26 ${e}`, bumps = (pts, r) => 'M' + pts.map(([x, y], i) => (i ? `A${r} ${r} 0 0 1 ` : '') + `${rest(x)} ${rest(y)}`).join(''), arc = (rx, ry, from, to, n, cy = 0) => Array.from({ length: n + 1 }, (_, i) => { const t = (from + (to - from) * i / n) * Math.PI / 180; return [rx * Math.cos(t), cy + ry * Math.sin(t)]; });
  const BANG = 'Q23-4 21-11Q0-7-21-11Q-23-4-26 2z', SWEEP = 'Q22-5 20-12Q4-9-5-18Q-11-9-20-8Q-23-4-26 0z';
  const tie = (c = '#E0574A') => (color() ? c : W);
  const HAIR = {
    short: h => [fill(CAP(0) + SWEEP, h)],
    crop: h => [fill('M-25.500-5C-27-20-15-27 0-27S27-20 25.500-5Q22-8 21-14Q0-20-21-14Q-22-8-25.500-5z', h)],
    bald: () => [L('M8-20q5 1 8 5', .5, M)],
    thinning: h => [pair(fill('M-25 3Q-28-9-22-17Q-19-12-20.500-6Q-22-1-25 3z', h)) + L('M-7-25q7-4 15 0M-9-22q8-4 18 0', .6, color() ? h : K)],
    side: h => [fill('M-26 0C-28-20-18-30-4-30C14-31 28-22 26 0Q22-5 21-12Q2-10-12-20Q-15-10-21-9Q-23-4-26 0z', h) + L('M-11-20q3-6 8-8', .6)],
    spiky: h => [fill('M-26 0L-31-9L-26-12L-30-22L-21-21L-20-32L-11-27L-4-37L3-28L13-35L15-26L25-27L23-18L31-15L26-9L27 0Q22-4 20-11L13-7L9-14L2-6L-4-14L-11-7L-15-13Q-20-5-26 0z', h)],
    fluffy: h => [fill(bumps([...arc(27, 29, 178, 362, 8), ...arc(20, 11, 0, -180, 5, -4).map(([x, y]) => [x, y])], 6) + 'z', h)],
    curly: h => [fill(bumps([...arc(27, 29, 172, 368, 11), ...arc(21, 13, -5, -175, 7, -1)], 4.800) + 'z', h) + L('M-14-20q3-4 6 0t6-1t6 1t5 1', .6)],
    afro: h => [fill(bumps([...arc(23, 27, 180, 360, 9), ...arc(21, 14, -5, -175, 7, 0)], 4) + 'z', h), fill(bumps(arc(33, 33, 155, 385, 15, -5), 5) + 'Q0 24-30 9z', h)],
    pixie: h => [fill('M-26 5C-29-20-16-29.500 0-29.500S29-20 26 5Q21 2 20-9Q6-7-3-17Q-9-7-20-6Q-20 2-26 5z', h)],
    mop: h => [fill('M-27 5C-31-20-17-31 0-31S31-20 27 5L22 1L20-5L14-1L9-6L3-2L-3-7L-9-1L-14-6L-20-1L-22 2z', h)],
    slick: h => [fill('M-25.500-2C-29-20-16-30 1-30S29-19 25.500-2Q22-7 21-13Q12-22-1-21Q-15-21-21-12Q-22-6-25.500-2z', h) + L('M-8-22q3-5 8-6M5-22q4-3 9-2', .6)],
    bob: h => [fill('M-26 17C-35-10-25-30 0-30S35-10 26 17Q21 20 17.500 16Q22 0 19.500-10Q5-8-4-18Q-9-9-19.500-8Q-22 2-17.500 16Q-21 20-26 17z', h)],
    bangs: h => [fill('M-26 19C-34-10-25-30 0-30S34-10 26 19Q21 21 17.500 18Q22 3 20-9Q0-5-20-9Q-22 3-17.500 18Q-21 21-26 19z', h) + L('M-8-8v-6M0-7v-6M8-8v-6', .5)],
    long: h => [fill('M-26 10C-31-15-22-30 0-30S31-15 26 10Q23 18 20 16Q22 0 19.500-10Q5-8-4-18Q-9-9-19.500-8Q-22 2-20 16Q-23 18-26 10z', h), pair(fill('M-24-8Q-35 18-30 43Q-23 48-15 44Q-19 32-18 18Q-14 4-16-8z', h))],
    wavy: h => [fill('M-26 8C-31-15-22-30 0-30S31-15 26 8Q21 10 20-8Q5-7-2-18Q-9-8-20-7Q-21 9-26 8z', h), pair(fill('M-22-10Q-37-2-31 9Q-38 18-31 27Q-35 37-27 43Q-19 46-15 41Q-20 34-17 27Q-22 19-16 12Q-14 0-15-10z', h))],
    ponytail: h => [fill(CAP(0) + SWEEP, h), fill('M-14-22Q-36-30-40-8Q-42 12-33 29Q-25 20-25 3Q-25-8-14-12z', h) + L('M-17-23l4 9', 2.200, tie())],
    sideponytail: h => [fill(CAP(2) + BANG, h) + fill('M-23 9Q-34 12-33 27Q-33 40-25 45Q-18 36-20 24Q-20 14-18 10z', h) + L('M-26 12l8 1', 2.200, color() ? COLORS.yellow[0] : W)],
    twintails: h => [fill(CAP(1) + BANG, h), pair(fill('M-20-16Q-38-22-39-2Q-40 16-33 27Q-25 18-26 4Q-26-4-19-7z', h) + L('M-24-17l3 9', 2.200, tie()))],
    bun: h => [fill('M-26 0C-28-20-16-29.500 0-29.500S28-20 26 0Q21-4 19-13Q10-20 0-20T-19-13Q-21-4-26 0z', h), '', o(0, -33, 11, 8.500, W, lw() * .8) + o(0, -33, 11, 8.500, h, lw() * .8) + L('M-6-33q6-6 11 0', .6)],
    topknot: h => [fill('M-25.500-3C-28-20-16-29 0-29S28-20 25.500-3Q22-8 20-15Q0-25-20-15Q-22-8-25.500-3z', h), '', fill('M-5-28Q-12-41 0-41.500T5-28z', h) + L('M-5.500-29h11', 1.800, tie())],
    lowbun: h => [fill(CAP(3) + SWEEP.replace('-26 0z', '-26 3z'), h), o(-25, 13, 10.500, 10, W, lw() * .8) + o(-25, 13, 10.500, 10, h, lw() * .8) + L('M-31 12q5-6 9 1', .6)],
    braid: h => [fill(CAP(4) + SWEEP.replace('-26 0z', '-26 4z'), h) + [14, 23, 32, 41].map((y, i) => o(-22 + i * .6, y, 6.500 - i * .5, 5.800, W, lw() * .7) + o(-22 + i * .6, y, 6.500 - i * .5, 5.800, h, lw() * .7)).join('') + L('M-23 47h6', 2, tie()) + fill('M-23.500 48h7l-1 7h-5z', h, .6)],
    braids: h => [fill(CAP(4) + 'Q22-4 19-11Q8-13 0-22Q-8-13-19-11Q-22-4-26 4z', h) + L('M0-22v-7', .6) + pair([13, 21, 29, 37].map((y, i) => o(-24.500, y, 5.500 - i * .4, 5.200, W, lw() * .7) + o(-24.500, y, 5.500 - i * .4, 5.200, h, lw() * .7)).join('') + L('M-27.500 43h6', 2, tie('#F2B93C')))],
    locs: h => [fill('M-26 2C-28-20-16-30 0-30S28-20 26 2Q21-4 19-12Q0-20-19-12Q-21-4-26 2z', h) + L('M-13-16q-1-7 2-11M-4-18v-10M5-18v-10M14-15q1-7-3-12', .6), [-30, -24, -18, 18, 24, 30].map((x, i) => p(`M${x * .75}-8Q${x * 1.15} 8 ${x} ${[27, 32, 29, 30, 33, 26][i]}`, 'none', 7 + lw() * 1.600) + p(`M${x * .75}-8Q${x * 1.15} 8 ${x} ${[27, 32, 29, 30, 33, 26][i]}`, 'none', 7, color() ? h : h === K ? '#3A3A42' : G)).join('')],
    undercut: h => [pair(fill('M-25.500 0Q-27-10-22-17Q-20-10-21.500-5z', color() ? HAIR_COLORS.dark[0] : DOTS, .6)) + fill('M-23-12C-26-28-10-34 6-32C24-31 29-18 24-8Q14-8 6-17Q-4-9-23-12z', h)],
    // A headscarf goes round the face and covers the hair, ears and neck.
    scarf: () => [''],
  };
  const NAPES = { crop: 0, bald: 0, thinning: 0 };
  // Somebody's own hair from behind.
  const backHair = m => { const n = m.hair[0], h = n === 'scarf' ? 0 : ink(HAIR_COLORS[m.hair[1] || 'black']), skull = y => fill(`M-25.500 ${y - 10}C-28-20-16-29.500 0-29.500S28-20 25.500 ${y - 10}Q20 ${y + 8} 0 ${y + 8}T-25.500 ${y - 10}z`, h, 1);
    if (n === 'bald') return L('M-9 17q9 4 18 0', .5, M); if (n === 'thinning') return fill('M-25 0Q-26 12-18 17Q0 22 18 17Q26 12 25 0Q20 7 0 7T-25 0z', h);
    const [front, behind = '', top = ''] = HAIR[n]?.(h) || ['']; return (n === 'afro' ? behind + fill(bumps(arc(25, 24, 0, 360, 14), 5) + 'z', h, .6) : n === 'locs' ? skull(8) + [-26, -18, -9, 0, 9, 18, 26].map((x, i) => p(`M${x * .8}-10L${x * 1.100} ${[27, 31, 33, 31, 34, 30, 28][i]}`, 'none', 7.500 + lw() * 1.600) + p(`M${x * .8}-10L${x * 1.100} ${[27, 31, 33, 31, 34, 30, 28][i]}`, 'none', 7.500, color() ? h : G)).join('') + L('M-16-14q16-10 32 0', .5) : n === 'curly' || n === 'fluffy' ? fill(bumps(arc(26, 25, 0, 360, 13), 4.800) + 'z', h, 1) + L('M-14-14q3-4 6 0t6-1t6 1t5 1M-16 0q3-4 6 0t6-1t6 1t6-1M-11 12q3-4 6 0t6-1t6 1', .5) : n === 'spiky' ? fill('M-26 6L-32-7L-27-11L-31-22L-21-21L-20-32L-11-27L-4-37L3-28L13-35L15-26L25-27L24-18L32-14L27-8L30 2L24 8L21 19L13 14L8 23L1 16L-7 23L-11 15L-20 19L-21 9z', h, 1) : n === 'long' ? skull(14) + fill('M-26-4Q-34 20-29 43Q-14 49 0 45Q14 49 29 43Q34 20 26-4Q14-12 0-12T-26-4z', h, 1) + L('M-9 4v32M8 4v32', .5) : n === 'wavy' ? skull(14) + fill('M-25-8Q-37-2-31 9Q-38 18-31 27Q-35 37-26 42Q-13 46 0 42Q13 46 26 42Q35 37 31 27Q38 18 31 9Q37-2 25-8Q12-14 0-14T-25-8z', h, 1) : n === 'sideponytail' ? skull(12) + fill('M-20 6Q-34 12-33 27Q-33 40-25 45Q-18 36-20 24Q-20 14-14 9z', h) + L('M-26 12l8 1', 2.200, tie(COLORS.yellow[0])) : /^(bob|bangs|mop)$/.test(n) ? fill('M-27 14C-35-10-25-30 0-30S35-10 27 14Q24 22 0 22T-27 14z', h, 1) : n === 'ponytail' ? skull(12) + fill('M-6-14Q-13 14-5 40Q0 46 5 40Q13 14 6-14z', h) + L('M-7-13h14', 2.200, tie()) : n === 'lowbun' ? skull(13) + o(0, 15, 11, 10, W) + o(0, 15, 11, 10, h) : n === 'twintails' ? behind + skull(12) + L('M0-29v46', .5) : n === 'braid' ? skull(13) + [20, 29, 38].map(y => o(0, y, 6.500, 5.800, W, lw() * .7) + o(0, y, 6.500, 5.800, h, lw() * .7)).join('') : n === 'braids' ? skull(13) + pair([17, 25, 33].map(y => o(-16, y, 5.500, 5.200, W, lw() * .7) + o(-16, y, 5.500, 5.200, h, lw() * .7)).join('')) : skull(NAPES[n] === 0 ? 8 : 14)) + (front && top); };
  const veil = c => bare('M0 0', 'none') + `<path fill-rule="evenodd" d="M0-31C22-31 30-14 29 4Q28 22 14 30H-14Q-28 22-29 4C-30-14-22-31 0-31zM0-19Q-20-18-20.500 1Q-20 19 0 23Q20 19 20.500 1Q20-18 0-19z" fill="${c === K ? c : W}" stroke="${K}" stroke-width="${rest(lw() * .8)}" stroke-linejoin="round"/><path fill-rule="evenodd" d="M0-31C22-31 30-14 29 4Q28 22 14 30H-14Q-28 22-29 4C-30-14-22-31 0-31zM0-19Q-20-18-20.500 1Q-20 19 0 23Q20 19 20.500 1Q20-18 0-19z" fill="${c}" stroke="${K}" stroke-width="${rest(lw() * .8)}" stroke-linejoin="round"/>` + L('M-24 12q3 9 10 15M21 17q-4 7-11 10', .6);
  const drape = (c, back) => (back ? fill('M-16-100q16 8 32 0q5 9 3 17q-19 9-38 0q-2-9 3-17z', c, .8) : fill('M-16-100q16 8 32 0q5 9 3 17q-8 6-16 7l-7 13l-4-13q-9-2-11-7q-2-9 3-17z', c, .8) + L('M-13-90q12 8 24 1M4-77q7-2 11-8', .6));
  // ---- Faces ----
  const lens = m => { const g = m.glasses?.[0]; if (!g) return ''; const dark = g === 'dark', f = dark ? (color() ? '#3B3A4E' : K) : W, op = dark ? 1 : .55, s = `fill="${f}" fill-opacity="${op}" stroke="${K}" stroke-width="${rest(lw() * .8)}"`, one = { round: x => `<circle cx="${x}" cy="-2.500" r="7.800" ${s}/>`, square: x => `<rect x="${x - 8}" y="-8.500" width="16" height="12" rx="2.500" ${s}/>`, dark: x => `<rect x="${x - 8.500}" y="-8.500" width="17" height="12.500" rx="5" ${s}/>`, half: x => `<path d="M${x - 7.500}-1h15q0 7.500-7.500 7.500t-7.500-7.500z" ${s}/>` }[g]; return one(-10) + one(10) + L(g === 'half' ? 'M-2.500 0q2.500-2 5 0M-17.500-1l-6-2M17.500-1l6-2' : 'M-2.200-3q2.200-2 4.400 0M-18-3l-5-1M18-3l5-1', .8) + (dark ? L('M-14-5l4-1M6-5l4-1', .6, W) : ''); };
  const beard = (m, skin, dx) => { const n = m.beard?.[0], h = ink(HAIR_COLORS[m.hair[0] === 'scarf' ? 'dark' : m.hair[1] || (m.age === 'older' ? 'white' : 'dark')]), lips = `<ellipse cx="${rest(dx)}" cy="13.500" rx="9.500" ry="6.800" fill="${skin}"/>`; if (!n || n === 'moustache') return '';
    if (n === 'stubble') return [[-15, 12], [-11, 17], [-5, 20.500], [1, 21.500], [7, 20], [12, 16], [16, 11], [-18, 7], [18, 7]].map(([x, y]) => o(x, y, .8, .8, color() ? '#8A7468' : M, 0)).join(''); if (n === 'goatee') return fill('M-6.500 19Q0 16.500 6.500 19Q7 27 0 29.500Q-7 27-6.500 19z', h, .7);
    return fill(n === 'beard' ? 'M-25-1Q-27 24 0 31Q27 24 25-1Q22 6 15 5.500Q0 1-15 5.500Q-22 6-25-1z' : 'M-25-1Q-28 24-11 33Q-5 46 0 50Q5 46 11 33Q28 24 25-1Q22 6 15 5.500Q0 1-15 5.500Q-22 6-25-1z', h) + lips; };
  const overMouth = m => { const n = m.beard?.[0]; if (n !== 'moustache' && n !== 'longbeard') return ''; const h = ink(HAIR_COLORS[m.hair[1] || (m.age === 'older' ? 'white' : 'dark')]); return fill('M0 3.500q-5-3-11.500 1.500q4 4 11.500 1.500q7.500 2.500 11.500-1.500q-6.500-4.500-11.500-1.500z', h, .6); };
  const marks = m => (m.mark || []).map(n => ({ freckles: () => [[-15, 5], [-12, 7.500], [-17.500, 8], [15, 5], [12, 7.500], [17.500, 8]].map(([x, y]) => o(x, y, .9, .9, color() ? '#B9714E' : M, 0)).join(''), mole: () => o(12, 11, 1.200, 1.200, K, 0), lines: () => L('M-19.500-3l-3-1.500M-19.500 0l-3 1M19.500-3l3-1.500M19.500 0l3 1M-12 7q-2 3-1 6M12 7q2 3 1 6', .5, color() ? '#A9705C' : M) })[n]?.() || '').join('');
  // A hearing aid sits behind the top of the ear, with a thin tube to the ear canal. It's drawn over the hair, so it can always be seen.
  const aid = (m, side) => { const d = 'M-1-6.500q4.500-.5 4.800 4q.2 3-1.300 5', s = x => `<g transform="translate(${x * 25} 2) scale(${x} 1)">${p(d, 'none', 2.600 + lw() * 1.200)}${p(d, 'none', 2.600, color() ? '#5FB3C9' : W)}${L('M-1-6.500q-3 1.500-2 6', .5)}${o(-2.600, .4, 1.300, 1.300, color() ? '#5FB3C9' : W, lw() * .4)}</g>`; return m.aids.includes('hearing') ? s(-1) + (side ? '' : s(1)) : ''; };
  // ---- Animals' heads. The eyes, muzzle and mouth go where Kumada's do. ----
  const ears = s => part('f-ears', s), nose = (c = K) => o(0, 6.800, 3.600, 2.600, c, 0), HEADS = {
    fox: (f, l, d) => [ears(pair(fill('M-25-9L-25-40L-6-22z', f, 1) + p('M-21-17L-21.500-32L-12-22z', d, 0))), 'M0-25Q27-25 28-1Q27 14 12 20Q5 25 0 25T-12 20Q-27 14-28-1Q-27-25 0-25z', pair(bare('M-27 3Q-20 2-12 8Q-4 8 0 4V24Q-6 24-12 19Q-25 14-27 3z', l)), nose()],
    tanuki: (f, l, d) => [ears(both(s => o(s * 19, -21, 8.500, 8.500, f) + o(s * 19, -20, 4.200, 4.200, d, 0))), 'M0-24.500Q28-24 30 1Q29 24 0 25.500Q-29 24-30 1Q-28-24 0-24.500z', pair(bare('M-28 3Q-25-12-10-10Q-1-8-3 1Q-10 9-20 10Q-27 10-28 3z', color() ? '#8A6450' : M)) , o(0, 13, 12.500, 9, l, lw() * .6) + nose()],
    dog: (f, l, d) => [ears(pair(fill('M-25-9Q-29-28-21-35Q-11-31-7-22z', f, 1) + p('M-21-17Q-23-25-20-29Q-15-26-12-22z', d, 0))), 'M0-24.500Q27-24 28-1Q28 24 0 25Q-28 24-28-1Q-27-24 0-24.500z', pair(bare('M-27 2Q-16 4-9 7Q-4 2 0 3V24Q-26 23-27 2z', l)) + both(s => o(s * 10, -14.500, 3.200, 2.200, l, 0)), nose()],
    cat: (f, l, d) => [ears(pair(fill('M-25-8L-24-37Q-12-32-5-23z', f, 1) + p('M-20.500-17L-20-29Q-14-26-10-22z', d, 0))), 'M0-24Q27-24 28 0Q27 23 0 24.500Q-27 23-28 0Q-27-24 0-24z', L('M-5-23v7M0-24v9M5-23v7', 1, color() ? '#777B8D' : M) + pair(L('M-20 8l-12-2M-20 12l-12 2', .6)), o(0, 12.500, 10.500, 7.800, l, 0) + p('M-2.800 5.200h5.600l-2.800 3.200z', color() ? '#E58C9B' : K, lw() * .4)],
    // Years later: a nick in one ear, white all round the muzzle and over the eyes, loose fur at the cheeks, and whiskers that hang.
    oldcat: (f, l, d) => [ears(fill('M-25-8L-24-37Q-12-32-5-23z', f, 1) + p('M-20.500-17L-20-29Q-14-26-10-22z', d, 0) + flip(fill('M-25-8L-24.400-26L-20.500-28.500L-24.100-31.500L-24-37Q-12-32-5-23z', f, 1) + p('M-19.500-17L-18.500-26Q-14-25-10-22z', d, 0))), 'M0-24Q26-24 27 0L31 9L24.500 10L25 16L18 16.500Q11 24.500 0 24.500T-18 16.500L-25 16L-24.500 10L-31 9L-27 0Q-26-24 0-24z', bare('M-17 15Q-22 3-9 2Q0-1 9 2Q22 3 17 15Q10 23.500 0 23.500T-17 15z', l) + both(s => `<path d="M${s * 5}-13.500Q${s * 11}-19 ${s * 17}-12.500Q${s * 11}-14.500 ${s * 5}-13.500z" fill="${l}"/>`) + pair(L('M-19 9q-8 0-13 5M-19 12.500q-6 1-10 6', .6)), p('M-2.800 5.200h5.600l-2.800 3.200z', color() ? '#D98F9C' : K, lw() * .4)],
    goat: (f, l, d) => [ears(pair(fill('M-8-22Q-12-41-22-43Q-24-30-17-19z', d, .9) + L('M-19-37l-5 1M-17-30l-6 1', .5) + fill('M-24-9Q-42-12-43-1Q-34 6-24-1z', f, .9))), 'M0-24.500Q25-24 26-2Q25 24 0 25Q-25 24-26-2Q-25-24 0-24.500z', fill('M-7-24Q-4-13 0-13Q5-14 7-24z', f, .6), fill('M-6 21Q-5 34 0 38Q5 34 6 21z', f, .8) + o(0, 13, 11.500, 9, l, lw() * .5) + nose(color() ? '#C98F86' : K)],
    rabbit: (f, l, d, e = f) => [ears(pair(fill('M-20-16Q-27-42-20-58Q-14-66-9-56Q-4-40-5-21z', e, 1) + p('M-16-23Q-20-42-16.500-54Q-13-57-11-51Q-8-38-9-24z', d, 0))), 'M0-24.500Q27-24 28 0Q27 24 0 25Q-27 24-28 0Q-27-24 0-24.500z', '', both(s => o(s * 4.500, 12, 6, 5, l, 0)) + p('M-2.800 4.800h5.600l-2.800 3.200z', color() ? '#E58C9B' : K, lw() * .4)],
    // A screen of a face in a soft shell, with a sprout on top that the head carries about.
    robot: (f, l, d) => [L('M0-28V-36', 1.300) + ears(fill('M0-35Q-12-36-13-45Q-3-47 0-35z', d, .8) + fill('M0-35Q9-35 12-43Q3-47 0-35z', d, .8)) + both(s => fill(`M${s * 25}-8h${s * 6}v16h${s * -6}z`, d, .8)), 'M-15-26Q0-29 15-26Q28-24 28-2Q28 20 16 24Q0 27-16 24Q-28 20-28-2Q-28-24-15-26z', p('M-14-18Q0-20 14-18Q22-17 22-1Q22 14 14 17.500Q0 20-14 17.500Q-22 14-22-1Q-22-17-14-18z', l, lw() * .7), ''],
    penguin: (f, l, d) => ['', 'M0-25Q28-24 28 0Q28 25 0 25.500Q-28 25-28 0Q-28-24 0-25z', bare('M0-9Q-9-19-18-12Q-26-2-20 12Q-12 24 0 24.500Q12 24 20 12Q26-2 18-12Q9-19 0-9z', l), p('M-6 5.500Q0 .5 6 5.500Q3 10 0 10T-6 5.500z', d, lw() * .6)],
    crow: (f, l, d) => ['', 'M0-25Q28-24 28 0Q28 25 0 25.500Q-28 25-28 0Q-28-24 0-25z', fill('M-6-24Q-8-32-13-33Q-2-36 1-30Q5-35 10-34Q6-29 6-24z', f, .7), both(s => o(s * 10.500, -7, 8.500, 8.500, color() ? '#E9E5F2' : W, 0)) + p('M-9 5Q0-3 9 5Q4 12 0 12.500Q-4 12-9 5z', d, lw() * .7)],
    frog: (f, l, d) => [ears(both(s => o(s * 13, -23, 10, 10, f))), 'M0-22Q30-21 31 3Q29 23 0 24Q-29 23-31 3Q-30-21 0-22z', bare('M-25 12Q0 2 25 12Q17 23 0 23T-25 12z', l) + both(s => o(s * 21, 7, 3.500, 2.300, d, 0)), both(s => o(s * 2, 5.500, .8, .8, K, 0))],
    hedgehog: (f, l, d) => [ears(fill('M-28 8L-36 2L-31-4L-38-13L-30-16L-32-27L-22-26L-20-36L-11-31L-4-40L2-32L11-38L15-29L25-32L26-22L34-20L31-11L38-5L31-1L35 7L28 10z', d, 1) + both(s => o(s * 20, -15, 6, 6, f))), 'M0-17Q24-17 26 2Q25 23 0 24.500Q-25 23-26 2Q-24-17 0-17z', '', o(0, 13, 10, 8, l, 0) + nose()],
    owl: (f, l, d) => [ears(pair(fill('M-24-12Q-29-30-25-37Q-14-31-7-23z', f, 1))), 'M0-25Q28-24 29 0Q28 25 0 26Q-28 25-29 0Q-28-24 0-25z', L('M-6-20q6 7 12 0M-3-22q3 4 6 0', .6), both(s => o(s * 11, -3, 13, 14, l, lw() * .5)) + p('M-4 3.500h8l-4 8z', d, lw() * .6)],
  };
  // Patches of fur stay where they are on the head and only the muzzle moves with the face, so nothing spills over the edge. The outline goes on last.
  const animalHead = (m, dx, back) => { const a = m.animal, [f, l, d] = [a.fur, a.pale, a.mark].map(ink), tip = a.accent?.[0] === 'ears' ? cloth(a.accent[1]) : f, kind = a.kind === 'cat' && m.age === 'older' ? 'oldcat' : a.kind, set = HEADS[kind](f, l, back && /^(fox|tanuki|dog|cat|rabbit)$/.test(a.kind) ? tip : d), [, head, patch, muzzle] = set, e = tip === f ? set[0] : HEADS[kind](tip, l, back && /^(fox|tanuki|dog|cat|rabbit)$/.test(a.kind) ? tip : d)[0]; return back ? (a.kind === 'hedgehog' ? fill('M-28 8L-36 2L-31-4L-38-13L-30-16L-32-27L-22-26L-20-36L-11-31L-4-40L2-32L11-38L15-29L25-32L26-22L34-20L31-11L38-5L31-1L35 7L28 10L29 20L19 19L14 28L5 23L-3 29L-10 22L-19 25L-21 17L-30 18z', d, 1) + L('M-14-18l4-7 4 7M4-16l4-7 4 7M-20-2l4-7 4 7M-4-1l4-7 4 7M13 0l4-7 4 7M-12 13l4-7 4 7M5 14l4-7 4 7', .6, color() ? '#5E412E' : K) : e + fill(head, f, 1)) : e + fill(head, f, 1) + patch + p(head, 'none') + `<g transform="translate(${dx} 0)">${muzzle}</g>`; };
  const TAIL = { rabbit: f => o(-15, -56, 7.500, 7, f), fox: (f, l) => fill('M-4-54Q-26-48-38-60Q-47-74-38-86Q-28-76-20-68Q-10-60-4-62z', f, 1) + fill('M-42.500-73Q-45-80-38-86Q-31-79-29-76Q-37-79-42.500-73z', l, .7), tanuki: (f, l, d) => fill('M-6-56Q-20-44-32-52Q-38-62-28-67Q-16-68-6-62z', f, 1) + L('M-20-50q-3-7 1-16M-28-51q-3-6 0-14', 2, color() ? d : K), dog: f => fill('M-10-56Q-28-50-34-62Q-35-75-24-75Q-17-73-20-66Q-25-69-26-64Q-22-60-10-63z', f, 1), cat: f => p('M-8-55Q-30-46-32-64Q-31-76-37-82', 'none', 6 + lw() * 2) + p('M-8-55Q-30-46-32-64Q-31-76-37-82', 'none', 6, f), goat: f => fill('M-12-56Q-22-58-24-68Q-15-68-10-62z', f, .9), hedgehog: (f, l, d) => fill('M-15-90L-23-85L-18-80L-26-74L-19-70L-26-63L-18-60L-22-53L-12-52z', d, .9), crow: f => fill('M-10-56L-30-44L-24-43L-27-38L-10-48z', f, .9), penguin: f => fill('M-10-54L-22-46L-10-46z', f, .9), owl: f => fill('M-10-56L-25-44L-21-43L-22-39L-10-46z', f, .9) };
  const tail = m => (TAIL[m.animal?.kind] ? part('f-tail', TAIL[m.animal.kind](m.animal.accent?.[0] === 'tail' ? cloth(m.animal.accent[1]) : ink(m.animal.fur), ink(m.animal.pale), ink(m.animal.mark))) : '');
  // ---- A wheelchair, in two layers: [behind the person, in front]. And canes. ----
  const FRAME = ['#3F9C94', DENSE], chair = step => {
    const t = (step || 0) * 90, tyre = (x, k) => `<g transform="translate(${x} -20.500)"><ellipse rx="${20.500 * k}" ry="20.500" fill="none" stroke="${K}" stroke-width="4.200"/><ellipse rx="${16 * k}" ry="16" fill="none" stroke="${color() ? '#9AA7B5' : M}" stroke-width="2"/><g transform="rotate(${rest(t)})">${[0, 45, 90, 135].map(a => `<g transform="rotate(${a})">${L('M-18 0H18', .5, color() ? '#7C8896' : M)}</g>`).join('')}</g>${o(0, 0, 3.200, 3.200, ink(FRAME), lw() * .7)}</g>`, bar = d => p(d, 'none', 3 + lw() * 1.400) + p(d, 'none', 3, color() ? FRAME[0] : G);
    return [tyre(1, 1) + bar('M-17-27V-66q0-4-8-4') + fill('M-19.500-60h5v32h-5z', color() ? '#4A5068' : DENSE, .8) + b(-17, -27, 37, 4.500, color() ? '#4A5068' : K, 2, lw() * .7) + bar('M17-26L26-5H40') + o(23, -4.500, 4.800, 4.800, color() ? '#5A6074' : K, lw() * .7) + o(23, -4.500, 1.600, 1.600, W, 0), tyre(-5, 1)];
  };
  const stick = (m, R, step) => {
    const white = m.aids.includes('whitecane'); if (!white && !m.aids.includes('cane')) return ''; if (!/^(stand|walk|run|bow|sit)$/.test(R.pose)) return '';
    const free = i => R.arms[i].n === 'down' && !R.holds.some(h => h.i === i || h.i === 2), i = [1, 0].find(free), at = i === undefined ? R.arms[1] : R.arms[i], [x, y] = i === undefined ? R.world((at.ex + at.x) / 2, (at.ey + at.y) / 2) : R.world(at.x, at.y), s = R.side ? 1 : at.s;
    const tx = i === undefined ? x : x + s * (white ? 30 : 4) + (white && step !== undefined ? 7 * Math.sin(step * 6.283) : 0), ty = i === undefined ? Math.min(-2, y + 50) : -1, d = `M${rest(x)} ${rest(y)}L${rest(tx)} ${rest(ty)}`, mid = (u, v) => `M${rest(x + (tx - x) * u)} ${rest(y + (ty - y) * u)}L${rest(x + (tx - x) * v)} ${rest(y + (ty - y) * v)}`, top = white ? mid(-.16, 0) : i === undefined ? `M${rest(x)} ${rest(y + 2)}v-5q0-5 6-5q6 0 6 5` : `M${rest(x - 7)} ${rest(y)}h14`;
    const draw = (d2, c, t) => p(d2, 'none', t + lw() * 1.300) + p(d2, 'none', t, c); return draw(top, white ? K : color() ? '#8A5F45' : W, 3) + draw(d, white ? W : color() ? '#8A5F45' : W, white ? 2.600 : 3) + (white ? draw(mid(.78, .96), color() ? '#E0483E' : G, 2.600) : '') + o(tx, ty, 2.200, 1.800, K, 0);
  };
  // ---- Clothes anybody can put on with wear=. Fixed colors, so a uniform is the same on everybody. ----
  const C = (...k) => k.map(x => cloth(x)), HOSP = ['#8CCBC4', DOTS], SAFE = ['#F2913D', DOTS], worn = (f, extra = {}) => ({ short: 0, bare: 0, neck: undefined, seam: undefined, ...f, ...extra });
  const WEAR = {
    pajamas: () => { const [c, a] = C('sky', 'white'); return worn(TOP.shirt(TORSO, c, a), { sleeve: c, main: c, leg: c, legw: 12, fall: 0, top: () => TOP.shirt(TORSO, c, a).top() + both(s => o(s * 10, -60, 1.500, 1.500, cloth('yellow'), 0) + o(s * 10, -84, 1.500, 1.500, cloth('yellow'), 0)) }); },
    sweats: () => { const [c, a] = C('gray', 'white'); return worn(TOP.hoodie(TORSO, c, a), { sleeve: c, main: c, leg: c, legw: 12.500, fall: 0 }); },
    school: () => { const [c, a, l] = C('navy', 'red', 'gray'); return worn(TOP.suit(TORSO, c, a), { sleeve: c, main: c, leg: l, fall: 0 }); },
    gakuran: () => { const [c] = C('black'); return worn({ sleeve: c, main: c, leg: c, fall: 0, top: () => fill(TORSO, c, 1) + p('M-8-99h16v7h-16z', c, lw() * .8) + L('M0-92v43', .7) + [-85, -76, -67, -58].map(y => o(0, y, 1.900, 1.900, color() ? '#F2C14E' : W, lw() * .5)).join('') }); },
    sailor: () => { const [c, a, r] = C('white', 'navy', 'red'); return worn({ sleeve: c, main: c, leg: 'skin', legw: 8.500, fall: [.5, 16.500, 24, a], top: () => fill(TORSO, c, 1) + fill('M-15-94Q-17-84-14-77L0-70L14-77Q17-84 15-94L8-97L0-80L-8-97z', a, .8) + L('M-12-80L0-73.500L12-80', .6, W) + p('M0-72l-7-4v9zM0-72l7-4v9zM-2-70l-3 12h3l2-8l2 8h3l-3-12z', r, lw() * .6) }); },
    gym: () => { const [c, a] = C('white', 'navy'); return worn({ sleeve: c, main: c, bare: 1, leg: 'skin', legw: 8.500, short: a, fall: 0, top: () => fill(TORSO, c, 1) + L('M-8-96q8 8 16 0', 1.400, color() ? a : K) + b(-8, -78, 16, 9, W, 1, lw() * .6) }); },
    suit: () => { const [c, a] = C('charcoal', 'blue'); return worn(TOP.suit(TORSO, c, a), { sleeve: c, main: c, leg: c, fall: 0 }); },
    station: () => { const [c, a, l] = C('sky', 'navy', 'navy'); return worn(TOP.vest(TORSO, a, c), { sleeve: c, main: a, leg: l, fall: 0, top: () => TOP.vest(TORSO, a, c).top() + p('M-2.500-93h5l1.500 11l-4 4l-4-4z', color() ? '#F2B93C' : W, lw() * .5) + b(-12, -76, 8, 4, W, 1, lw() * .5) }); },
    hivis: () => { const [l] = C('navy'), c = ink(SAFE); return worn({ sleeve: c, main: c, leg: l, fall: 0, top: () => fill(TORSO, c, 1) + L('M0-94v45', .8) + L('M-10-95v45M10-95v45M-17-66h34', 2.400, color() ? '#F4F3D8' : W) + L('M-8-96l8 6l8-6', .7) }); },
    scrubs: () => { const c = ink(HOSP); return worn({ sleeve: c, main: c, bare: 1, leg: c, legw: 12, fall: 0, top: () => fill(TORSO, c, 1) + p('M-8-97L0-82L8-97z', 'none', lw() * .8) + L('M5-76h8v8h-8zM9-76v-4', .7) }); },
    gown: (_, m) => { const c = ink(['#D3E6F2', W]); return worn({ sleeve: c, main: c, sleevew: 11, leg: 'skin', legw: 8.500, fall: [.66, 17, 20, c], top: () => fill(TORSO, c, 1) + `<g transform="scale(${m} 1)">${L('M8-96L-5-64M-8-96L1-79', .8) + L('M-5-64q-7-5-6 1t6-1l-4 8', .7)}</g>` + [[-11, -80], [-10, -62], [10, -82], [12, -56], [-3, -56]].map(([x, y]) => o(x, y, 1.100, 1.100, color() ? '#7FAFD0' : M, 0)).join('') }); },
    chef: (_, m) => { const [c, l] = C('white', 'charcoal'); return worn({ sleeve: c, main: c, leg: l, fall: 0, top: () => fill(TORSO, c, 1) + `<g transform="scale(${m} 1)">${L('M9-95Q-6-88-6-50', .8)}</g>` + both(s => [-82, -72, -62].map(y => o(s * 5 - 1, y, 1.500, 1.500, K, 0)).join('')) + p('M-9-99h18v6l-9 5l-9-5z', color() ? '#F08A7A' : DOTS, lw() * .7), over: [.5, 15, 17, c] }); },
    happi: () => { const [c, a] = C('blue', 'white'); return worn({ sleeve: c, main: c, sleevew: 12.500, leg: cloth('white'), legw: 9.500, fall: [.2, 18, 20, c], top: () => fill(TORSO, a, 1) + pair(fill('M-17-86q0-10 10-10h3L-4-48q-7 1-14-1z', c, .9) + p('M-8-97h5v49h-5z', color() ? '#33415F' : K, lw() * .5)) + p('M-18-63h36v6h-36z', color() ? '#E0574A' : DENSE, lw() * .6) }); },
    kimono: (_, m) => { const [c, a] = C('pink', 'teal'); const t = TOP.kimono(TORSO, c, a); return worn(t, { sleeve: c, main: c, leg: cloth('white'), sleevew: 13.500, top: () => t.top(m) + [[-11, -80], [11, -74], [-12, -70]].map(([x, y]) => o(x, y, 2, 2, W, 0)).join('') }); },
    summer: () => { const [c, a] = C('yellow', 'blue'); return worn(TOP.tee(TORSO, c), { sleeve: c, main: c, leg: 'skin', legw: 8.500, short: a, fall: 0 }); },
    // For the pool: a short-sleeved rash guard, shorts to the knee and bare feet. With a headscarf, arms and legs are covered too.
    swim: () => { const [c, a] = C('navy', 'navy'), s = color() ? '#7FD0DE' : W; return worn({ sleeve: c, main: c, bare: 1, leg: 'skin', legw: 9.500, short: a, fall: 0, barefoot: 1, top: () => fill(TORSO, c, 1) + pair(p('M-16.500-84q4 16 1 35', 'none', lw() * 1.400, s)) + L('M-7-96q7 5 14 0', 1.200, s) + L('M0-95v11', .7, s) }); },
    // Uniforms for jobs: a police officer, a waiter in a cafe, and the work kimono of an old restaurant.
    police: () => { const [c, l] = C('blue', 'navy'); return worn(TOP.shirt(TORSO, c, c), { sleeve: c, main: c, leg: l, fall: 0, top: () => TOP.shirt(TORSO, c, c).top() + p('M-2.500-90h5l1.500 15l-4 5l-4-5z', K, lw() * .4) + p('M7-82h8v4.500q-1 4-4 5q-3-1-4-5z', color() ? '#F2C14E' : W, lw() * .7) + b(-14, -81, 8, 6, W, 1, lw() * .6) + b(-18, -57, 36, 6, K, 1, lw() * .5) + b(-3, -57.500, 6, 7, W, 1, lw() * .6) + b(9, -59, 7, 10, K, 1, lw() * .5) }); },
    waiter: () => { const [c, a] = C('white', 'black'); return worn(TOP.shirt(TORSO, c, c), { sleeve: c, main: c, leg: a, fall: 0, top: () => fill(TORSO, c, 1) + p('M-8-97L0-89L8-97', 'none', lw() * .8) + p('M-11-87Q0-79 11-87L16-50Q0-45-16-50z', a, lw() * .8) + p('M-11-87l-2-8M11-87l2-8', 'none', lw() * 1.600) + p('M0-90l-8-4v8zM0-90l8-4v8z', K, lw() * .4) + p('M-7-66h14', 'none', lw() * .7, W), over: [.5, 15, 18, a] }); },
    samue: (_, m) => { const [c, a] = C('navy', 'white'), d = color() ? c : DENSE; return worn({ sleeve: d, main: d, sleevew: 12, leg: d, legw: 12.500, fall: [.14, 18, 19, d], top: () => fill(TORSO, d, 1) + `<g transform="scale(${m || 1} 1)">${p('M9-96L-8-64L-13-64L3-96z', a, lw() * .7) + p('M-8-96L2-79', 'none', lw() * 2.600) + p('M-8-96L2-79', 'none', lw(), W) + p('M-10-60l-7-4v7zM-10-60l6-4v7zM-10-59l-4 9M-10-59l3 9', d, lw() * .8)}</g>` }); },
    knit: () => { const [c] = C('orange'); return worn(TOP.sweater(TORSO, c), { sleeve: c, main: c, top: () => TOP.sweater(TORSO, c).top() + L('M-15-76l5 4l5-4l5 4l5-4l5 4l5-4', 1.300, color() ? '#FFF3DC' : K) }); },
    parka: () => { const [c] = C('teal'), f = ink(['#F4E8D6', W]); return worn({ sleeve: c, main: c, sleevew: 13, fall: [.16, 19, 20, c], top: () => fill('M-19-86q0-11 11-11h16q11 0 11 11l2 39q-21 5-42 0z', c, 1) + L('M0-88v41M-20-74q20 5 40 0M-20-60q20 5 40 0', .7), neck: () => fill('M-17-99q4-4 8 0q4-4 9 0q5-4 9 0q4-4 8 0q5 6 0 11q-4 4-8 1q-4 4-9 1q-5 3-9-1q-4 3-8-1q-5-5 0-11z', f, .8) }); },
    raincoat: () => { const [c] = C('yellow'); return worn({ sleeve: c, main: c, sleevew: 12, fall: [.52, 19, 23, c], seam: 1, top: () => fill('M-18-86q0-10 10-10h16q10 0 10 10l1 38q-19 5-38 0z', c, 1) + L('M0-92v44M-15-63h8v8M7-63h8v8', .7) + [-82, -70, -58].map(y => o(4, y, 1.500, 1.500, W, lw() * .5)).join(''), neck: () => fill('M-15-98q15 12 30 0q4 5 0 9q-15 10-30 0q-4-4 0-9z', c, .8) }); },
    trench: () => { const [c] = C('beige'); return worn({ sleeve: c, main: c, sleevew: 10.500, fall: [.44, 18.500, 22, c], seam: 1, top: () => fill('M-18-86q0-10 10-10h16q10 0 10 10l1 38q-19 5-38 0z', c, 1) + p('M-9-97L0-80L9-97z', W, lw() * .8) + L('M-9-96l-6 8l9 7l6-5M9-96l6 8l-9 7l-6-5', .8) + p('M-18.500-63h37v6h-37z', c, lw() * .8) + b(-3, -65, 7, 10, W, 1, lw() * .6) + both(s => o(s * 6, -72, 1.300, 1.300, K, 0)) }); },
  };
  const HAT = {
    // A swim cap with goggles pushed up. The hair goes inside, so none is drawn.
    swim: back => fill('M-26.500-3C-28-21-16-30 0-30S28-21 26.500-3Q14-12 0-12T-26.500-3z', color() ? '#4FB0C6' : DOTS, 1) + (back ? L('M-27-14q27 9 54 0', 2.200, color() ? '#3B4A63' : K) : L('M-27-13L-15-19M27-13L15-19M-4-20h8', 1.500, color() ? '#3B4A63' : K) + both(s => o(s * 9.500, -20, 6.500, 4.500, color() ? '#BFE9F2' : W, lw() * .9))),
    chef: () => p('M-20-16V-27Q-31-30-28-40Q-22-48-13-43Q0-53 13-43Q22-48 28-40Q31-30 20-27V-16q-20-5-40 0z', W) + L('M-20-25q20-5 40 0M-8-32v-7M8-32v-7', .6),
    beanie: () => fill('M-26-10C-28-30-14-36 0-36S28-30 26-10z', color() ? '#D5503F' : DOTS, 1) + p('M-28-15q28-8 56 0v8q-28-8-56 0z', color() ? '#F2C7A0' : W, lw() * .8) + o(0, -38, 6, 5.500, color() ? '#FFF3DC' : W, lw() * .8),
    cap: () => fill('M-26-9C-28-28-14-33 0-33S28-28 26-9Q0-17-26-9z', color() ? '#5B86C4' : DENSE, 1) + p('M-10-13Q16-20 42-8Q42-4 36-4Q12-12-10-9z', color() ? '#3F5484' : K, lw() * .7) + o(0, -33, 2.400, 1.800, color() ? '#3F5484' : K, 0),
    // Aoki's orange cap, in a child's size.
    kidcap: () => fill('M-26-9C-28-28-14-33 0-33S28-28 26-9Q0-17-26-9z', color() ? '#F2674A' : W, 1) + L('M0-33V-13M-14-30q-4 9-3 18M14-30q4 9 3 18', .6) + p('M-10-13Q16-20 42-8Q42-4 36-4Q12-12-10-9z', color() ? '#3B2A2A' : K, lw() * .7) + o(0, -33, 2.400, 1.800, color() ? '#3B2A2A' : K, 0),
    hardhat: () => fill('M-27-10C-28-30-14-36 0-36S28-30 27-10z', color() ? '#F7CF4C' : W, 1) + p('M-32-10q32-9 64 0v4q-32-8-64 0z', color() ? '#F7CF4C' : W, lw() * .8) + L('M-6-35v20M6-35v20', .7),
    // Hats for jobs: a police cap, a driver's, a kitchen kerchief tied at the back and an old restaurant's round cap. Then nothing at all, for staff whose own cap isn't wanted, and hair that has just got up.
    police: back => fill('M-25-14Q-34-20-31-28Q0-43 31-28Q34-20 25-14z', color() ? '#33415F' : DENSE, 1) + p('M-25.500-16q25.500-7 51 0v7q-25.500-7-51 0z', color() ? '#33415F' : K, lw() * .7) + (back ? '' : p('M-24-9q24-8 48 0q-8 8-24 7t-24-7z', K, lw() * .6) + p('M0-31l2.200 4.500l5 .7l-3.600 3.500l.9 5l-4.500-2.400l-4.500 2.400l.9-5l-3.600-3.500l5-.7z', color() ? '#F2C14E' : W, lw() * .7)),
    driver: back => fill('M-25-14Q-32-19-29-26Q0-39 29-26Q32-19 25-14z', color() ? '#4A5068' : G, 1) + p('M-25.500-16q25.500-7 51 0v7q-25.500-7-51 0z', W, lw() * .7) + (back ? '' : p('M-24-9q24-8 48 0q-8 8-24 7t-24-7z', K, lw() * .6) + o(0, -20, 3, 3, color() ? '#F2C14E' : W, lw() * .7)),
    kerchief: () => p('M22-12L37-16L33-8L38-1L22-6z', W, lw() * .8) + fill('M-27-7Q-29-33 0-33T27-7Q0-21-27-7z', W, 1) + L('M-24-15Q0-27 24-15', .7),
    wabou: () => p('M-24-12L-22-34Q0-41 22-34L24-12Q0-20-24-12z', W) + p('M-25-17q25-8 50 0v7q-25-8-50 0z', color() ? '#33415F' : DENSE, lw() * .8) + L('M-20-34Q0-29 20-34', .7),
    bare: () => '',
    bedhair: back => p('M-14-23Q-19-32-31-30Q-26-26-25-16zM4-28Q1-38-9-39Q-5-34-6-27zM15-23Q24-32 32-28Q26-24 26-12zM-25-9Q-30-14-35-11Q-30-7-26-1z', K, lw() * .6),
    headband: () => p('M-26.500-14q26.500-8 53 0v7q-26.500-8-53 0z', color() ? '#FFFDF6' : W, lw() * .8) + p('M24-13l12-5l-3 7l6 4l-14 1z', W, lw() * .7) + o(0, -14, 2.400, 2.400, color() ? '#E0483E' : K, 0),
  };
  return {
    fit, tights: () => cloth('charcoal'), skinOf: m => (m.animal ? ink(m.animal.fur) : ink(SKINS[m.skin[0] - 1])), hair: (m, hat) => { const n = m.hair[0]; if (n === 'scarf') return ['', veil(cloth(m.hair[1] || 'navy')), '']; const h = ink(HAIR_COLORS[m.hair[1] || 'black']), [f, back = '', top = ''] = HAIR[n](h); return [hat && n === 'afro' ? '' : back, f, hat ? '' : top]; },
    backHair: m => (m.hair[0] === 'scarf' ? fill('M-28 2C-30-16-20-31 0-31S30-16 28 2Q28 22 17 31H-17Q-28 22-28 2z', cloth(m.hair[1] || 'navy'), 1) + L('M-14 20q14 8 28 0', .6) : backHair(m)), drape: (m, back) => (m.hair[0] === 'scarf' ? drape(cloth(m.hair[1] || 'navy'), back) : ''),
    lens, beard, overMouth, marks, aid, animalHead, tail, chair, stick, WEAR, HAT,
  };
}
export const NEW_WEAR = w('pajamas sweats school gakuran sailor gym suit station hivis scrubs gown chef happi kimono summer knit parka raincoat trench swim police waiter samue'), NEW_HATS = w('chef beanie cap kidcap hardhat headband swim police driver kerchief wabou bare bedhair');
// New clothes that go over somebody's own trousers or skirt, so those keep their own paint.
export const OVER_OWN = { knit: ['leg', 'fall'], parka: ['leg'], raincoat: ['leg'], trench: ['leg'] };
