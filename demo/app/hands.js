// Human-style hands for close-ups. The townspeople have paws, so this is how the app shows what fingers do.
// Every hand is the same jointed model (scripts/hands), so fingers, thumbs and wrists stay right. How to use them: docs/HANDS.md.
//   hand('ring front')                     one picture, as SVG text
//   hand('beckon side', { step: 2 })       one step of a movement
//   handMove('beckon side', { ja })        the movement, with a button to play it and its steps side by side
import { SHAPES } from './hand-shapes.js';
import { h } from './core.js';

// Skin, its shadow and lines, and nails. Every tone is used equally: toneFor() deals them out.
export const TONES = [['#F8DCC6', '#DFA986', '#FDF1E9'], ['#EFC29B', '#CB8F63', '#FAE5D5'], ['#D29A6A', '#A66C42', '#EDCBAD'], ['#A06A46', '#74472A', '#D3A98B'], ['#70473A', '#4C2D22', '#B08672']];
const SLEEVES = ['#6FA8C9', '#E39AAE', '#8DB580', '#E5B45A', '#9C8CC4'], INK = '#4A353B', DEEP = '#1E1216'; // DEEP: for the lines on darker skin, where INK would be lost
let dealt = Math.random() * 5 | 0; export const toneFor = () => dealt++ % TONES.length;
export const HANDS = Object.keys(SHAPES), stepsOf = k => SHAPES[k].steps.length;

// What each picture shows, for anyone who can't see it. [English, Japanese with readings]
export const TELLS = {
  'ring front': ['An open palm with the tips of the thumb and index finger touching to make a ring. The other three fingers stand up, apart from each other.', '親指[おやゆび]と 人差[ひとさ]し指[ゆび]で 輪[わ]を 作[つく]った 手[て]。 手[て]のひらが こちらを 向[む]いていて 、 ほかの 三本[さんぼん]の 指[ゆび]は 立[た]っている 。'],
  'money front': ['A hand held out sideways, seen from a little above. The palm is up, and the thumb and index finger make a ring.', '手[て]のひらを 上[うえ]に 向[む]けて 、 親指[おやゆび]と 人差[ひとさ]し指[ゆび]で 輪[わ]を 作[つく]った 手[て]。'],
  'flat front': ['An open hand with the fingers together, palm facing you.', '指[ゆび]を そろえて 開[ひら]いた 手[て]。 手[て]のひらが こちらを 向[む]いている 。'],
  'spread front': ['An open hand with all five fingers spread, palm facing you.', '五本[ごほん]の 指[ゆび]を 広[ひろ]げた 手[て]。 手[て]のひらが こちらを 向[む]いている 。'],
  'fist front': ['A closed fist, with the thumb across the front of the fingers.', '握[にぎ]った 手[て]。 親指[おやゆび]は ほかの 指[ゆび]の 前[まえ]に ある 。'],
  'peace front': ['Index and middle finger up in a V, palm facing you.', '人差[ひとさ]し指[ゆび]と 中指[なかゆび]を 立[た]てた 手[て]。 手[て]のひらが こちらを 向[む]いている 。'],
  'peace back': ['Index and middle finger up in a V, with the back of the hand facing you.', '人差[ひとさ]し指[ゆび]と 中指[なかゆび]を 立[た]てた 手[て]。 手[て]の 甲[こう]が こちらを 向[む]いている 。'],
  'pinky front': ['A fist with only the little finger up.', '小指[こゆび]だけを 立[た]てた 手[て]。'],
  'thumb up': ['A fist with the thumb pointing up.', '親指[おやゆび]を 上[うえ]に 立[た]てた 手[て]。'], 'thumb down': ['A fist with the thumb pointing down.', '親指[おやゆび]を 下[した]に 向[む]けた 手[て]。'],
  'show1 front': ['The index finger up.', '人差[ひとさ]し指[ゆび]を 立[た]てた 手[て]。'], 'show2 front': ['The index and middle fingers up.', '人差[ひとさ]し指[ゆび]と 中指[なかゆび]を 立[た]てた 手[て]。'],
  'show3 front': ['The index, middle and ring fingers up. The thumb holds the little finger down.', '人差[ひとさ]し指[ゆび]と 中指[なかゆび]と 薬指[くすりゆび]を 立[た]てた 手[て]。'], 'show4 front': ['Four fingers up, with the thumb folded in.', '親指[おやゆび]を 曲[ま]げて 、 ほかの 四本[よんほん]の 指[ゆび]を 立[た]てた 手[て]。'],
  'show6 front': ['An open hand, with the index finger of the other hand laid across its palm.', '開[ひら]いた 手[て]の ひらに 、 もう 一方[いっぽう]の 手[て]の 人差[ひとさ]し指[ゆび]を 当[あ]てている 。'],
  in1: ['A hand with the palm facing you. The thumb is folded in and four fingers are up.', '手[て]のひらが こちらを 向[む]いている 。 親指[おやゆび]だけ 曲[ま]げていて 、 四本[よんほん]の 指[ゆび]は 立[た]っている 。'], in2: ['A hand with the palm facing you. The thumb and index finger are folded in. Three fingers are up.', '手[て]のひらが こちらを 向[む]いている 。 親指[おやゆび]と 人差[ひとさ]し指[ゆび]を 曲[ま]げている 。 三本[さんぼん]の 指[ゆび]は 立[た]っている 。'],
  in3: ['A hand with the palm facing you. The thumb, index and middle fingers are folded in. The ring and little fingers are up.', '手[て]のひらが こちらを 向[む]いている 。 薬指[くすりゆび]と 小指[こゆび]だけが 立[た]っている 。'], in4: ['A hand with the palm facing you. Only the little finger is up.', '手[て]のひらが こちらを 向[む]いている 。 小指[こゆび]だけが 立[た]っている 。'], in5: ['A hand with the palm facing you. All five fingers are folded into a fist.', '手[て]のひらが こちらを 向[む]いている 。 五本[ごほん]の 指[ゆび]を 全部[ぜんぶ] 曲[ま]げて 、 手[て]を 握[にぎ]っている 。'],
  // The same counting hand from the other side, where the folded fingers hide the thumb.
  'in1 front': ['The back of a hand. Four fingers are up and the thumb is folded in behind.', '手[て]の 甲[こう]。 四本[よんほん]の 指[ゆび]が 立[た]っている 。 親指[おやゆび]は 向[む]こうで 曲[ま]げている 。'], 'in2 front': ['The back of a hand. Three fingers are up. The index finger is folded down, and the thumb is out of sight behind.', '手[て]の 甲[こう]。 三本[さんぼん]の 指[ゆび]が 立[た]っている 。 人差[ひとさ]し指[ゆび]は 曲[ま]げている 。 親指[おやゆび]は 向[む]こうに あって 見[み]えない 。'], 'in3 front': ['The back of a hand. The ring and little fingers are up. The others are folded, with the thumb out of sight behind.', '手[て]の 甲[こう]。 薬指[くすりゆび]と 小指[こゆび]が 立[た]っている 。 ほかの 指[ゆび]は 曲[ま]げている 。 親指[おやゆび]は 向[む]こうに あって 見[み]えない 。'], 'in4 front': ['The back of a hand. Only the little finger is up. The thumb is out of sight behind.', '手[て]の 甲[こう]。 小指[こゆび]だけが 立[た]っている 。 親指[おやゆび]は 向[む]こうに あって 見[み]えない 。'], 'in5 front': ['The back of a hand. All the fingers are folded into a fist.', '手[て]の 甲[こう]。 指[ゆび]を 全部[ぜんぶ] 曲[ま]げて 、 手[て]を 握[にぎ]っている 。'],
  'beckon side': ['An arm held out with the palm down. The fingers sweep down and back toward the person, again and again.', '手[て]のひらを 下[した]に 向[む]けて 、 指[ゆび]を 自分[じぶん]の ほうへ 何度[なんど]も 動[うご]かす 。'],
  'come side': ['A hand held out with the palm up. The fingers curl back toward the person.', '手[て]のひらを 上[うえ]に 向[む]けて 、 指[ゆび]を 自分[じぶん]の ほうへ 曲[ま]げる 。'],
  'self side': ['Someone pointing at the tip of their own nose, seen from the side.', '横[よこ]から 見[み]た 顔[かお]。 人差[ひとさ]し指[ゆび]で 自分[じぶん]の 鼻[はな]の 先[さき]を 指[さ]している 。'],
  'no front': ['A hand held upright with its edge toward you, waving quickly from side to side.', '手[て]を 縦[たて]に して 、 顔[かお]の 前[まえ]で 左右[さゆう]に 振[ふ]る 。'],
  'cut side': ['A flat hand held out with the thumb side up, moving down and up in small chops.', '手[て]を 縦[たて]に して 前[まえ]に 出[だ]し 、 上下[じょうげ]に 小[ちい]さく 動[うご]かす 。'],
  'pray front': ['Two hands with the palms together and the fingers pointing up.', '両手[りょうて]の ひらを 合[あ]わせて 、 指[ゆび]を 上[うえ]に 向[む]けている 。'], 'sorry front': ['One hand held upright with its edge toward you.', '片手[かたて]を 縦[たて]に して 、 顔[かお]の 前[まえ]に 立[た]てている 。'],
  'quiet side': ['An index finger held straight up against a pair of lips.', '人差[ひとさ]し指[ゆび]を 立[た]てて 、 口[くち]に 当[あ]てている 。'],
  'drink side': ['A hand curled as if holding a small cup, tipping back.', '小[ちい]さな 杯[さかずき]を 持[も]つ 形[かたち]の 手[て]を 、 口[くち]の ほうへ 傾[かたむ]ける 。'],
  'cross front': ['Two index fingers crossed to make an X.', '両手[りょうて]の 人差[ひとさ]し指[ゆび]を 交差[こうさ]させて 、 ばつの 形[かたち]を 作[つく]っている 。'],
  'promise front': ['Two people\'s right hands, with their little fingers hooked together.', '二人[ふたり]の 右手[みぎて]。 小指[こゆび]と 小指[こゆび]を からめている 。'],
  'flatter front': ['A fist turning on top of the other hand\'s open palm, as if grinding something.', '開[ひら]いた 手[て]の ひらの 上[うえ]で 、 もう 一方[いっぽう]の 握[にぎ]った 手[て]を 回[まわ]している 。'],
  'give front': ['Two hands holding out a card, one on each side.', '両手[りょうて]で カードを 持[も]って 、 差[さ]し出[だ]している 。'],
};
export const tell = (k, ja) => (TELLS[k] || TELLS[k.split(' ')[0]] || TELLS[k.replace(/ (own|back|front|turned)$/, ' front')] || TELLS[k.replace(/ (own|back|front|turned)$/, ' side')])[ja ? 1 : 0];

// Two signs mean nothing without a face, so a plain piece of one goes with the hand: a nose seen from the side, and a pair of lips. It's one person, so the nose has the hand's skin tone.
const FACES = {
  'self side': { box: [-272, -112, 345, 176], skin: 'M-222-112C-216-96-218-82-214-74C-208-60-196-48-186-38C-177-28-182-16-194-16C-200-16-204-14-207-11C-208-6-203-3-199 2C-196 6-199 9-204 10C-199 12-198 17-202 21C-209 27-205 36-208 44C-212 54-224 58-236 60C-276 40-280-70-222-112z', edge: 'M-222-112C-216-96-218-82-214-74C-208-60-196-48-186-38C-177-28-182-16-194-16C-200-16-204-14-207-11C-208-6-203-3-199 2C-196 6-199 9-204 10C-199 12-198 17-202 21C-209 27-205 36-208 44C-212 54-224 58-236 60', line: 'M-242-62q7-7 15-2M-204 10h-17' },
  'quiet side': { box: [-92, -182, 149, 255], lips: 'M-84-146C-66-160-48-172-34-167Q-20-162-6-167C8-172 26-160 44-146C26-124 2-116-20-116C-42-116-66-124-84-146z', mouth: 'M-84-146Q-50-138-20-143Q10-138 44-146' },
};
// A thin light edge round every hand, like Mike's, so dark skin and dark lines stay clear of a dark background. On light pages it can't be seen.
export const RIM = '#FFF8EC';
const P = (d, more) => (d ? `<path d="${d}" ${more}/>` : '');
// One picture as SVG text. tone and tone2 are numbers from TONES (two people need two tones), sleeve picks a color, and things are what's held.
export function hand(k, { step = 0, tone = 1, tone2 = tone, sleeve = 0, sleeve2 = k.startsWith('promise') ? sleeve + 1 : sleeve, held = '#FFFDF7', label = '', flip = false } = {}) {
  const s = SHAPES[k], a = s.steps[step], face = FACES[k], [x, y, w, t] = (face || s).box, A = TONES[tone % 5], B = TONES[tone2 % 5], two = tone2 !== tone, ink = Math.max(tone % 5, tone2 % 5) > 2 ? DEEP : INK;
  const head = face ? P(face.edge, `stroke="${RIM}" stroke-width="11"`) + P(face.skin, `fill="${A[0]}"`) + P(face.lips, `stroke="${RIM}" stroke-width="10"`) + P(face.lips, `fill="#C9655F" stroke="${ink}" stroke-width="4"`) + P(face.mouth, `stroke="${ink}" stroke-width="3.2"`) + P(face.line, `stroke="${ink}" stroke-width="3.2"`) + P(face.edge, `stroke="${ink}" stroke-width="4.6"`) : '';
  const art = head + P(a.edge, `stroke="${RIM}" stroke-width="11"`) + P(a.edge, `fill="${A[0]}"`) + (two ? P(a.skin2, `fill="${B[0]}"`) : '') + P(a.sleeve1, `fill="${SLEEVES[sleeve % 5]}"`) + P(a.sleeve2, `fill="${SLEEVES[sleeve2 % 5]}"`) + P(a.thing1, `fill="${held}"`)
    + P(a.shade, two ? 'fill="#5A2C1E" opacity=".2"' : `fill="${A[1]}" opacity=".5"`) + P(a.dim, 'fill="#33242A" opacity=".16"') + P(a.nail, `fill="${two ? '#FFF1E8' : A[2]}" ${two ? 'fill-opacity=".6" ' : ''}stroke="${two ? '#5A2C1E' : A[1]}" stroke-width="1.3"`) + P(a.crease, `stroke="${two ? '#5A2C1E' : A[1]}" ${two ? 'opacity=".45" ' : ''}stroke-width="2"`) + P(a.line, `stroke="${ink}" stroke-width="3.6"`) + P(a.edge, `stroke="${ink}" stroke-width="4.6"`);
  return `<svg class="hand" viewBox="${x - 3} ${y - 3} ${w + 6} ${t + 6}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${flip ? `<g transform="matrix(-1 0 0 1 ${2 * x + w} 0)">${art}</g>` : art}</svg>`;
}
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// A movement. Its steps are always there side by side, numbered, so it makes sense without moving. Playing it is up to the person, and it stops by itself.
// Somebody's hands keep their skin tone for as long as the app is open, and both of them have the same one. Only two people hooking fingers have two.
export const secondTone = (key, tone) => (key === 'promise front' ? (tone + 2) % 5 : tone);
export function handMove(k, { ja = false, tone = toneFor(), play = ['Play the movement', '動[うご]きを 見[み]る'], words = x => x, ...o } = {}) {
  const n = stepsOf(k), pic = (step, cls) => { const d = h('div' + cls, { 'aria-hidden': 'true' }); d.innerHTML = hand(k, { ...o, step, tone }); return d; }, root = h('figure.handmove', { role: 'group' });
  if (n === 1) { root.append(pic(0, '.handbig')); } else {
    const big = h('div.handbig'), frames = Array.from({ length: n }, (_, i) => pic(i, '.handframe')); big.append(...frames); const on = i => frames.forEach((f, q) => f.classList.toggle('on', q === i)); on(0);
    const go = () => { if (still() || root.dataset.going) return; root.dataset.going = '1'; const order = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)]; let t = 0; const tick = () => { if (!root.isConnected || t >= order.length * 4) { on(0); delete root.dataset.going; return; } on(order[t++ % order.length]); setTimeout(tick, 190); }; tick(); };
    const steps = h('div.handsteps', Array.from({ length: n }, (_, i) => h('div.handstep', h('b', { 'aria-hidden': 'true' }, String(i + 1)), pic(i, ''))));
    root.append(big, ...(still() ? [] : [h('button.btn.quiet.handplay', { type: 'button', onclick: go }, words(play[ja ? 1 : 0]))]), steps); root.play = go;
  }
  root.append(h('p.sr', words(tell(k, ja)))); return root;
}
