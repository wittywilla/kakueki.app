// Anime in colour: the same figures, props and places as the manga (manga-art.js), painted, and with scenery that moves by itself.
// The drawing is ink on paper; this file only decides which paint goes on which part. All original.
import { painted, figure, propArt, backdrop, TONES, HEART } from './manga-art.js';
import { isMade, NEW_WEAR, OVER_OWN } from './anime-people.js';
import { SET_PROPS, SET_PLACES } from './anime-sets.js';
const K = '#1B1B1F', W = '#FFFEFA', G = '#C9C8CC', M = '#8C8B92', DOTS = 'url(#dots)', DENSE = 'url(#dense)', CHECK = 'url(#check)', NIGHT = '#33323A';
// White clothes are a cool white, so that evening light never makes them look like skin.
const LINE = '#2A2433', SKIN = '#FFE6D2', CLOTH = '#EDF3FF';
// A paint pot: what paper, light grey, mid grey, dots, dense dots, check and solid black turn into. Lines stay ink unless `M` is given.
const pot = (w, g = w, d = g, dd = d, k = LINE, m = '#8A7F92') => ({ [W]: w, [G]: g, [DOTS]: d, [DENSE]: dd, [CHECK]: dd, [K]: k, [M]: m });
const dip = (s, c) => s.replace(/(fill|stroke)="([^"]+)"/g, (all, what, v) => (what === 'stroke' && v === K ? `stroke="${LINE}"` : c[v] ? `${what}="${c[v]}"` : all));
// Paints one shape, found by how its outline begins (or, for a box, where it is).
const shape = (s, start, fill) => s.replace(new RegExp(`(<path d="${start.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^>]*? fill=")(?!none)[^"]*`, 'g'), `$1${fill}`), boxAt = (s, x, y, fill) => s.replace(new RegExp(`(<rect x="${x}" y="${y}"[^>]*? fill=")[^"]*`, 'g'), `$1${fill}`);
const shapes = (s, list) => list.reduce((a, [d, fill]) => shape(a, d, fill), s);
const LOOK = {
  haru: { skin: pot(SKIN), hair: pot(W, G, G, G, '#3A3350'), top: pot('#FFD15C'), sleeve: pot('#FFD15C'), leg: pot('#6E93C4', '#6E93C4', '#6E93C4'), shoe: pot(W, W, W, W, '#E8604C') },
  mei: { skin: pot('#FFDDC6'), hair: pot('#A4563F'), top: pot(CLOTH, W, W, W, '#E4536A'), sleeve: pot(CLOTH), leg: pot('#FFDDC6'), fall: pot('#2F8F8A'), shoe: pot(W, W, W, W, '#8A3F55') },
  ken: { skin: pot('#C98D63'), hair: pot('#F2674A', G, G, G, '#3B2A2A'), top: pot('#FFFEFA', G, G, 'url(#ck)'), sleeve: pot(W, G, G, 'url(#ck)'), leg: pot('#8C7BB8', '#8C7BB8'), shoe: pot(W, W, W, W, '#4A4152') },
  boss: { skin: pot('#FBD9BE'), hair: pot('#A9A6B2', '#A9A6B2'), top: pot(W, G, '#56648C', '#56648C', '#D2485A'), sleeve: pot('#56648C', G, G, '#56648C'), leg: pot('#56648C', G, G, '#56648C'), shoe: pot(W, W, W, W, '#3B3346') },
  clerk: { skin: pot(SKIN), hair: pot('#FFD15C', '#5A4438', G, G, '#2C4E86'), top: pot(CLOTH, '#3FA37A', '#3FA37A'), sleeve: pot(CLOTH), leg: pot('#55607C', '#55607C'), shoe: pot(W, W, W, W, '#3B3346') },
  attendant: { skin: pot('#F3C9A5'), hair: pot('#E8604C', G, G, '#7B4B35', '#2C4E86'), top: pot(CLOTH, '#3FA37A', '#3FA37A'), sleeve: pot(CLOTH), leg: pot('#55607C', '#55607C'), shoe: pot(W, W, W, W, '#3B3346') },
  gran: { skin: pot('#FFE0C8'), hair: pot('#E6E1EC', '#E6E1EC'), top: pot('#FFF9EE', G, '#C59AD6'), sleeve: pot('#C59AD6', G, '#C59AD6'), leg: pot('#FFE0C8'), fall: pot('#8D6AA8', '#8D6AA8'), shoe: pot(W, W, W, W, '#6A4A5E') },
  jii: { skin: pot('#F7D2B2'), hair: pot('#F0EDF2', '#F0EDF2'), top: pot(W, '#8FA860', '#8FA860'), sleeve: pot('#8FA860', '#8FA860'), leg: pot('#A98462', G, '#A98462'), shoe: pot(W, W, W, W, '#5B4636') },
  kid: { skin: pot(SKIN), hair: pot('#5E4338', G, G, '#5E4338', '#5E4338'), top: pot('#8BD0E8'), sleeve: pot('#8BD0E8'), leg: pot('#E8604C'), shoe: pot(W, W, W, W, '#3B3346') },
  kumada: { skin: pot('#A9744E', '#A9744E'), pelt: pot('#A9744E', '#A9744E', G, G, K, '#F2B7A0'), muzzle: pot('#F6E2C6'), top: pot('#FFF6EC', G, '#D5503F'), sleeve: pot('#FFF6EC'), leg: pot('#4E5F86', G, G, '#4E5F86'), shoe: pot(W, W, W, W, '#5E3F2C') },
  mimi: { skin: pot('#FBF2EF'), pelt: pot('#FBF2EF', G, '#F6B9C2'), muzzle: pot('#FFFFFF', G, G, G, '#E87F93'), top: pot('#FFF9EE', G, '#A98ACB', G, '#E4536A'), sleeve: pot('#A98ACB', G, '#A98ACB'), leg: pot('#FBF2EF'), fall: pot('#F2A7B5', '#F2A7B5'), shoe: pot(W, W, W, W, '#7A5A9E') },
  penda: { coat: pot('#7A66A8'), front: pot('#FFF3DC'), brow: pot('#FFC53D'), feet: pot('#F0806C', '#F0806C'), cap: pot('#FFD15C', G, G, '#26406E', '#D2485A'), tie: pot(W, W, W, W, '#D2485A'), mug: pot('#FFFFFF') },
  ponkotsu: { brass: pot('#FFE3A0', '#E9B44C'), chest: pot('#4FA59C', G, '#4FA59C'), pipe: pot('#B9C3CC', '#B9C3CC'), lamp: pot(W, W, W, W, '#F0554A'), ticket: pot('#FFD3C0'), tyre: pot('#C8D0D6', G, G, G, '#3B4A54') },
  maimai: { skin: pot('#BFE08A'), shell: pot('#F29A55', G, '#F29A55', G, '#B8622A'), cap: pot('#FFD15C', G, G, '#26406E', '#D2485A'), sign: pot(W, W, W, W, '#D2485A') },
  mike: { fleece: { ...pot('#FFFBF5', G, '#F9AE57', G, '#66525B', '#F39CA6') }, cap: pot(W, G, G, '#3E6FB0'), band: pot('#E9575A'), peak: pot(W, G, G, G, '#34456B'), collar: pot(W, G, G, G, '#3E8FC4'), badge: pot('#FFCB4D') }, // the app's own Mike (mascot.js)
};
const HATS = { sun: pot('#F6E0B0', '#3B3346'), flat: pot('#8C7A5A', G, '#8C7A5A'), rail: pot('#F4C24D', G, G, '#26324F'), news: pot('#F4F1EA'), ears: pot(W, G, '#E8604C'), oneear: pot(W, G, '#E8604C') };
const WEAR = { overcoat: { top: pot(CLOTH, '#6C8FBF'), sleeve: pot('#6C8FBF', '#6C8FBF'), fall: pot('#6C8FBF', '#6C8FBF') }, uniform: { top: pot('#F4C24D', G, G, '#33415F'), sleeve: pot('#33415F', G, G, '#33415F'), leg: pot('#33415F', G, G, '#33415F') }, work: { top: pot(CLOTH, G, G, G, '#3F6EA8'), sleeve: pot(CLOTH) }, coat: { top: pot(CLOTH, '#9CC9E8', G, G, '#3F6EA8'), sleeve: pot(CLOTH), fall: pot(CLOTH) }, apron: { top: null, fall: pot('#F0806C', '#F0806C') }, yukata: { top: pot('#FFF6EC', G, '#5B7CC0', G, '#E8604C'), sleeve: pot('#5B7CC0', G, '#5B7CC0'), fall: pot('#5B7CC0', G, '#5B7CC0') }, scarf: { top: pot('#FFF6EC', '#C98A5A', '#E8604C'), sleeve: pot('#C98A5A', '#C98A5A'), fall: pot('#C98A5A', '#C98A5A') }, blanket: { top: pot(W, G, G, 'url(#ck2)'), sleeve: pot(W, G, G, 'url(#ck2)'), fall: pot(W, G, G, 'url(#ck2)') } };
// Props: each has its own colours, and anything without an entry gets a warm, neutral set.
const THINGS = {
  umbrella: pot('#FF8F7A', G, G, '#F0604E'), phone: pot('#3B4A66', '#A6DDF0', G, G), table: pot('#E2B07A'), desk: pot('#D9A873'), counter: pot('#F3D6A6', '#F6F1E4', '#E39A63'), chair: pot('#D08F5C'), bench: pot('#6FA8C9', '#5E93B5', '#6FA8C9', '#4F7F9E'), fridge: pot('#DDF0F2'), fridgeopen: pot('#EAF7F8', '#FFF3C9'), cake: pot('#FFF6EC', '#FFD9B8', '#F5A3A0', G, '#E4455A'), onigiri: pot('#FFFFFF', G, G, G, '#2F4A3B'), ticket: pot('#FFD3C0', '#F6A98D', '#F6A98D'), train: pot('#F4F6F8', '#9ED3E6', '#E8604C', '#E8604C', '#E8604C'),
  tree: pot('#A9D596', '#8CC57A', '#8CC57A', '#5E9E5C'), plant: pot('#9CCB7E', '#7CBB6C', '#7CBB6C', '#5E9E5C'), wilt: pot('#C9C27A', '#B8A860', '#B8A860'), bonsai: pot('#D9C4A0', '#A9744E', '#7CBB6C'), radish: pot('#FFFDF5', '#7CBB6C', '#8CC57A'), petals: pot('#FFD3DD', '#F7A8BC', '#F7A8BC', '#F7A8BC', LINE, '#F2A7B5'), puddle: pot('#E4F6FC', '#A6DDF0', '#A6DDF0'), drips: pot('#BFE8F7'), cloud: pot('#FFFFFF'), snowman: pot('#FFFFFF', '#F29A55', '#F29A55'), ghost: pot('#FFFFFF'),
  apple: pot('#F0604E', '#7CBB6C', '#D0453C', '#D0453C', LINE, '#FFB3A6'), tomato: pot('#F0604E', G, '#D0453C', G, '#4F8A54', '#FFB3A6'), daruma: pot('#FFF6EC', G, G, G, LINE, '#E0483E'), egg: pot('#FFF3E2', '#F3D9BC'), tofu: pot('#FFFFFF', '#E9E6DF'), rice: pot('#FFFFFF', '#8FC1E0', '#8FC1E0'), fish: pot('#DCE8EF', '#8FB3C9', '#8FB3C9'), knife: pot('#DDE5EA', '#AEB9C4', '#AEB9C4'), scissors: pot('#F0604E', '#C3CDD6', '#C3CDD6'),
  mirror: pot('#E2B07A', '#CDE9F3'), tv: pot('#D9DEE4', '#5E7E96', '#5E7E96'), microwave: pot('#E6EBEF', '#7E93A3', '#7E93A3'), washer: pot('#F7FBFC', '#A6DDF0', '#A6DDF0'), aircon: pot('#FFFFFF', '#CDD8DF'), bathtub: pot('#FFFFFF', '#CDD8DF'), lift: pot('#EEF1F3', '#B9C3CC', '#B9C3CC'), liftin: pot('#EEF1F3', '#D5DCE3', '#D5DCE3'), liftgap: pot('#EEF1F3', '#B9C3CC', '#B9C3CC'), kettle: pot('#C3CDD6', '#9DABB6', '#9DABB6'), bus: pot('#F7FBFC', '#9ED3E6', '#3FA37A'), car: pot('#8FB3D9', '#CDE9F3', '#7399C2'), taxi: pot('#FFD15C', '#CDE9F3', '#E9B44C'), lighthouse: pot('#FFFFFF', '#F0604E', '#F0604E'), trophy: pot('#FFD15C', '#E9A93C', '#E9A93C'), lantern: pot('#FFE2A8', '#F0604E', '#F0604E', '#D8483E'), vending: pot('#F0604E', '#CDE9F3', '#FFD15C', '#3F6EA8'), book: pot('#5E93C9'), box: pot('#DDAA70', '#C98F55'), bag: pot('#E8604C', '#C94A3A', '#E8604C'), suitcase: pot('#4FA59C', '#3C847D', '#4FA59C', '#3C847D'), cup: pot('#FFF6EC'), coffee: pot('#FFFFFF', '#8A5A3C', '#8A5A3C', '#6B4028'), tea: pot('#8FC1A0', '#6FA885', '#8FC1A0'), ramen: pot('#F0604E', '#F7D98B', '#F7D98B', '#C4402F'), letter: pot('#FFFDF5', '#FFE3C2'), paper: pot('#FFFFFF'), papers: pot('#FFFFFF', '#F3EBDD'), laptop: pot('#D5DCE3', '#AEB9C4', '#C3CDD6'), clock: pot('#FFFDF5'), sofa: pot('#8FB3D9', '#7399C2', '#8FB3D9', '#6387B0'), bed: pot('#FFFDF5', '#A9C7E8', '#A9C7E8'), futon: pot('#FFFDF5', G, '#A9C7E8'), gift: pot('#FF9DAE', '#FFD15C', '#FFD15C', '#E4536A'), flowers: pot('#FFB3C4', '#FFD15C', G, G, '#4F8A54'), moon: pot('#FFF3C4'), map: pot('#F7F1D8', '#BFE0A8', '#A6D5EA'), stamp: pot('#D9A873', G, '#C9955F', G, '#D2485A'), key: pot('#F4C24D'), trash: pot('#8FA7B5', '#748C9A', '#8FA7B5'), sign: pot('#F4F8FA', '#3F8FC4', '#3F8FC4', '#3F8FC4'), bookshelf: pot('#C98F5A', '#E8776A', '#7FA9C4', '#8CC084'), pudding: pot('#FFD978', G, G, G, '#8A4B22'), calendar: pot('#FFFFFF', G, G, G, '#E8604C'), fan: pot('#8FC9E0', '#F6A98D', '#FFE2A8'), watermelon: pot('#F4F8E6', '#F0604E', '#F0604E', '#3F8A4B', LINE, '#5BA65A'), mikan: pot('#FFB04D', '#6FB35F', '#F08C2E'), purse: pot('#E8604C'), wallet: pot('#A9744E', '#8C5C3A', '#A9744E'), coin: pot('#FFD978', '#E9B44C', '#E9B44C'), cushion: pot('#F0806C', G, '#F0806C'), store: pot('#F7FBFC', '#8CC084', '#FFD978', '#3FA37A'), robot: pot('#E9B44C', '#4FA59C', '#B9C3CC'), bento: pot('#FFFDF5', '#F0806C', '#8CC084', '#3A2A2A'), bread: pot('#F0C27A', '#DDA35A', '#DDA35A'), hat: pot('#F6E0B0', '#E8604C', '#F6E0B0', '#E8604C'), medicine: pot('#FFFFFF', '#F0604E', '#CDE9F3'), water: pot('#DFF3FA', '#A6DDF0', '#A6DDF0'),
};
// Parts that share an ink with something else in the same drawing: [how the outline begins, its paint].
const WHOLE = { tree: [['M-13-1q7-6', '#9C6B46']], plant: [['M-15-26h30', '#D9805A']], wilt: [['M-15-26h30', '#D9805A']] };
const PLAIN = pot('#FFF3DF', '#E3C79F', '#F0CFA0', '#C98F5A'), clean = { ...pot(W), [K]: '#3B3346' };
// Clothes and people from anime-people.js bring their own paint, so only their ink changes.
const BARE_INK = {}, NEW_OUTFITS = new Set(NEW_WEAR);
export const brush = (part, s) => {
  if (part.k === 'weary') return s.replaceAll(`"${M}"`, '"#9A8CA8"').replaceAll(`"${K}"`, `"${LINE}"`);
  if (part.k === 'face') return s.replaceAll(`fill="${M}"`, 'fill="#D9606C"').replaceAll(`stroke="${M}"`, 'stroke="#F2938F"').replaceAll(`"${K}"`, `"${LINE}"`);
  if (part.k === 'hat') return dip(s, HATS[part.name] || BARE_INK); if (part.k === 'glove') return s;
  if (part.k === 'prop' && SET_PROPS[part.name]) return s.replaceAll(`stroke="${K}"`, `stroke="${LINE}"`);
  if (part.k === 'prop') return shapes(dip(s, THINGS[part.name] || PLAIN), WHOLE[part.name] || []); if (NEW_OUTFITS.has(part.wear) && /^(top|sleeve|leg|fall)$/.test(part.k) && !OVER_OWN[part.wear]?.includes(part.k)) return dip(s, BARE_INK); const own = isMade(part.name) || part.name === 'shoe' ? {} : LOOK[part.name] || LOOK.haru, c = (part.wear && WEAR[part.name === 'mimi' && part.wear === 'overcoat' ? 'scarf' : part.wear]?.[part.k]) || own[part.k]; return c ? dip(s, c) : isMade(part.name) ? dip(s, BARE_INK) : s;
};
// One figure by itself, feet at the origin, in parts that CSS and the player can move.
const cache = new Map();
export function cel(f) {
  const key = JSON.stringify([f.n, f.mood, f.q, f.k, f.mirror]), old = cache.get(key); if (old) return old;
  const s = painted(brush, () => figure(f)).replace(new RegExp(`(d="${HEART}" fill=")[^"]*`, 'g'), '$1#F0506E'); if (cache.size > 240) cache.delete(cache.keys().next().value); cache.set(key, s); return s;
}
export const thing = n => brush({ k: 'prop', name: n }, propArt(n));
export const PATTERNS = TONES.replace('</defs>', `<pattern id="ck" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#F8FBE8"/><rect width="3.500" height="3.500" fill="#7DBB78"/><rect x="3.500" y="3.500" width="3.500" height="3.500" fill="#A9D39A"/></pattern><pattern id="ck2" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#FFEFD8"/><rect width="3.500" height="3.500" fill="#F2A07E"/><rect x="3.500" y="3.500" width="3.500" height="3.500" fill="#F6BE9C"/></pattern></defs>`);

// ---------- Places. The manga's own backgrounds, painted: paper becomes the wall, and the tones become whatever they stand for there. ----------
const WALL = {
  room: pot('#FFF1D9', '#BFE3F2', '#F6D9A8', '#E3B98A'), nightroom: pot('#E6DDF2', '#8E86B5', '#8A83B8', '#6C649C'), kitchen: pot('#F4FAF2', '#BFD9CF', '#FFD9A0', '#E8A86A'), office: pot('#EEF4F6', '#C9D9E0', '#BFD0DA', '#8FA7B8'), cafe: pot('#FFF3DC', '#E9C79A', '#D79A66', '#A9673F'), shop: pot('#FFFBEF', '#9AD0C4', '#F7C86A', '#3FA37A'), station: pot('#EEF3F4', '#A9BCC6', '#FFD15C', '#3F6EA8'), night: pot('#FFF0B8', '#6B6890', '#55527A', '#44416A', '#3C3A60'), pane: pot('#FFF0B8', '#8E86B5', '#6C649C', '#55527A'), rain: pot('#DCE6EC', '#A9BCC9', '#B9CAD5', '#8FA3B5'), rainy: pot('#F3EDE2', '#9DB6C6', '#D9B48A', '#B98B5E'), window: pot('#CDEBF7', '#FFFFFF', '#F6C98A', '#E3A56A'), snow: pot('#F4F8FC', '#7C86B0', '#55527A', '#44416A', '#3C3A60'), nightsea: pot('#FFF3C4', '#D9CDA8', '#55527A', '#44416A', '#28305C'),
  park: pot('#E4F4FA', '#9CCB8B', '#A9D596', '#6FAE6B'), street: pot('#F4F1EA', '#9FC5D6', '#F0A07E', '#C96F5A'), class: pot('#FFF6E3', '#DDE8D8', '#F2D3A0', '#4F8A6E'), beach: pot('#DFF3FA', '#A9D4A0', '#4FB0D0', '#E8C98A'), mountain: pot('#E4F4FA', '#A9C4D6', '#B5D59A', '#5E9E6B'), carriage: pot('#F7F4EC', '#A9DCEF', '#4FA596', '#3C847D'), clinic: pot('#F2FAF8', '#BFE0DA', '#CDE9E2', '#8CC4BA'), shrine: pot('#F4EEE0', '#8FBF86', '#6FA86C', '#B8473A'), onsen: pot('#F4EEE0', '#BFDCE3', '#A9D2DC', '#8A6A4C'), stage: pot('#FFF0CC', '#D9A05E', '#C4485A', '#9C2F45'), lift: pot('#F3F0E8', '#C9D0D6', '#DCD6C6', '#A9B3BC'), liftopen: pot('#F3F0E8', '#C9D0D6', '#DCD6C6', '#A9B3BC'), museum: pot('#F6EFE4', '#D9C4A0', '#E8D9BE', '#B98B5E'), library: pot('#F6E8CF', '#A9C7B5', '#E39A7A', '#8C5C3A'), gate: pot('#F4F1EA', '#A9C4D2', '#FFD15C', '#3F6EA8'),
  tone: pot('#FFF0E0', '#FFDCC0', '#FFD3B5', '#FFC59E'), focus: { ...pot('#FFF6DC'), [K]: '#FFD98A' }, flash: { ...pot('#FFEFF2'), [K]: '#FFB9C6' }, shock: { ...pot('#D9D5F0', '#9C95CF', '#9C95CF', '#9C95CF'), [K]: '#6C649C' }, speed: { ...pot('#EAF6FB'), [K]: '#8FCBE3' },
};
const DARK = { nightroom: '#3A3F78', night: '#2E3468', pane: '#2E3468', snow: '#4A5590', nightsea: '#28305C' };
export const BARE = new Set(['tone', 'focus', 'flash', 'shock', 'speed']);
// With `night`, a daytime place keeps its own colours and the player lays the dark over it.
const CLOUD = 'M-30 9q-11-1', EARTH = '#EBD9B4', VERMILION = '#E5573F', SUNNY = '#FFE08A';
const LAND = {
  park: s => shapes(s, [['M112 208Q150', EARTH], ['M-6 0q3-24', '#A67B58']]),
  beach: s => shapes(s, [['M-10 210V', '#F7E3B0'], ['M28 184l3-6', '#F29A7A'], ['M282 176q6-9', '#FFD3C0']]).replace(/(<ellipse cx="\d+" cy="30" rx="15" ry="15" fill=")[^"]*/, `$1${SUNNY}`),
  mountain: (s, time, wide) => (wide ? `<rect x="-60" y="151" width="460" height="120" fill="#BFDDA4"/>` : '') + shapes(s, [['M24 128L150', '#93B59B'], ['M136 46q14-12', '#FFFFFF'], ['M146 208q26-22', EARTH]]).replace('<path ', '<rect x="-12" y="127" width="460" height="25" fill="#B5D59A"/>$&'), // grass behind the dips in the front hill
  shrine: s => boxAt(boxAt(shapes(s, [['M-13-49h26', '#C9CDD2'], ['M45 162L50', VERMILION], ['M273 162l5', VERMILION], ['M59 14h3', '#BF4030'], ['M26 12h288', VERMILION]]), 34, 28, VERMILION), 140, 92, '#6B4A38'), // a dim hall behind the rope
  class: s => boxAt(s, 50, 40, '#3F6B57'),
  // Glass shows the hour: blue by day, orange at dusk, and a moon at night where the cloud was.
  library: (s, time) => shape(s, 'M146 112V34', { night: '#2E3468', evening: '#F7C48D' }[time] || '#CDEBF7').replace(/<g transform="translate\(168 62\)[^>]*>.*?<\/g>/, g => (time === 'night' ? `<circle cx="180" cy="32" r="7" fill="#FFF3C4"/>` : g)),
};
// The park with yellow and orange trees, and leaves on the grass.
const LEAF = (x, y, t, c) => `<path transform="translate(${x} ${y}) rotate(${t})" d="M-5 0q5-6 10 0q-5 6-10 0z" fill="${c}" stroke="${LINE}" stroke-width=".8"/>`;
const autumn = s => { let n = 0; return s.replace(/(d="M-32-38q-15-3[^"]*" fill=")[^"]*/g, (_, d) => d + (n++ < 2 ? '#F0BE54' : '#E58A4E')); }, leaves = [[24, 176, 10], [58, 190, -30], [92, 172, 40], [126, 186, -12], [212, 174, 24], [248, 190, -40], [286, 172, 8], [318, 186, 34]].map(([x, y, t], i) => LEAF(x, y, t, i % 2 ? '#E58A4E' : '#F0BE54')).join('');
export const place = (name, wide, time) => {
  if (name === 'h4autumn') return autumn(place('park', wide, time)) + (wide ? leaves : '');
  if (SET_PLACES[name]) return backdrop(name, wide).replaceAll(`stroke="${K}"`, `stroke="${LINE}"`);
  let art = dip(backdrop(name, wide), WALL[name] || PLAIN); if (LAND[name]) art = shape(LAND[name](art, time, wide), CLOUD, '#FFFFFF');
  return (DARK[name] ? art.replaceAll(NIGHT, DARK[name]) : art).replaceAll(`stroke="${K}"`, `stroke="${LINE}"`);
};
export const wallOf = name => (DARK[name] || (WALL[name] || PLAIN)[W]);
