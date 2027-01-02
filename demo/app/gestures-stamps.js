// Stamps for the symbol and gesture lessons and games, one for each level of each. Hands are the same jointed hands as everywhere else, as ink silhouettes.
import { SHAPES } from './hand-shapes.js';
export const gesturesShapes = ({ poly, wavy, soft }) => ({ 'g-signs': ['#B3352B', soft(6)], 'g-hands': ['#8A4B14', wavy(10, 2)], 'g-ok': ['#0B6291', poly(6)], 'g-tell': ['#6B4A9E', wavy(7, 2.400)], 'g-count': ['#1F7A4A', poly(5)], 'g-answer': ['#B02F63', soft(3.4)], 'g-form': ['#34495E', soft(8)] });
export function gesturesArt({ C, R, L, T, P, D, at, tilt, who, heart, tick, say }) {
  // A hand, k units tall, with its middle at x, y.
  const hand = (name, x, y, size, step = 0, flip = 1) => { const s = SHAPES[name], [a, b, w, t] = s.box, z = size / Math.max(w, t), q = s.steps[step], p = (d, more) => (d ? `<path d="${d}" ${more}/>` : ''); return `<g transform="translate(${x} ${y}) scale(${(z * flip).toFixed(3)} ${z.toFixed(3)}) translate(${-(a + w / 2)} ${-(b + t / 2)})" stroke-linejoin="round" stroke-linecap="round">${p(q.edge, `fill="${P}"`)}${p(q.sleeve1, 'fill="currentColor"')}${p(q.sleeve2, 'fill="currentColor"')}${p(q.thing1, `fill="${P}"`)}${p(q.line, `fill="none" stroke="currentColor" stroke-width="${(1.5 / z).toFixed(1)}"`)}${p(q.edge, `fill="none" stroke="currentColor" stroke-width="${(1.9 / z).toFixed(1)}"`)}</g>`; };
  const ring = (x, y, r, w = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}"/>`, ex = (x, y, r, w = 4) => L(`M${x - r} ${y - r}l${2 * r} ${2 * r}M${x + r} ${y - r}l${-2 * r} ${2 * r}`, w), tri = (x, y, r, w = 4) => L(`M${x} ${y - r}l${r * 1.05} ${r * 1.8}h${-r * 2.1}z`, w);
  const bubble = (...kids) => `<g transform="translate(8.500 8.500) scale(.83)">${D('M22 26h56q8 0 8 8v28q0 8-8 8h-30l-12 11v-11h-14q-8 0-8-8v-28q0-8 8-8z')}${kids.join('')}</g>`, sheet = (...kids) => R(26, 20, 48, 60, 3) + kids.join('');
  const row = (y, m, w = 18) => L(`M33 ${y}h${w}`, 2.4) + (m === 'o' ? ring(64, y, 4.6, 2.4) : m === 'x' ? ex(64, y, 4, 2.4) : m === 'd' ? ring(64, y, 5.2, 1.8) + ring(64, y, 2.2, 1.8) : tri(64, y, 4.6, 2.2));
  const door = R(34, 24, 32, 52, 2, 'wash') + C(59, 51, 2, 'ink');
  return {
    'g-signs': {
      NEW: ['Learned why a circle is good news', ring(50, 50, 13, 4) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, b = a + Math.PI / 4, p = (q, r) => `${(50 + r * Math.sin(q)).toFixed(1)} ${(50 - r * Math.cos(q)).toFixed(1)}`; return L(`M${p(a, 20)}Q${p((a + b) / 2, 38)} ${p(b, 20)}`, 3.4); }).join('')],
      N5: ['Told a good day from a very good day', ring(50, 50, 24, 4) + ring(50, 50, 13, 4)], N4: ['Read a laundry label before washing', L('M24 40q5 5 9 0t9 0t9 0t9 0t9 0t7 0M26 36l6 36h36l6-36', 3.6) + T(50, 65, '40', 18)],
      N3: ['Found the circle button that means yes', R(18, 36, 64, 32, 14, 'wash') + C(35, 52, 8) + L('M35 46v12M29 52h12', 2.6) + ring(69, 52, 5, 2.4) + ex(58, 60, 3.6, 2.4) + tri(58, 45, 4.4, 2.2)], N2: ['Worked out what 〆 is short for', L('M70 28L30 72Q37 41 51 41Q59 42 66 58', 5)], N1: ['Checked the key before trusting a mark', at(46, 46, 1, C(0, 0, 20, 'wash'), L('M14 14l17 17', 6)) + ring(38, 46, 5, 2.8) + tri(53, 46, 5, 2.6)],
    },
    'g-hands': {
      NEW: ['Walked over when somebody beckoned', hand('beckon side', 50, 50, 60, 1)], N5: ['Posed with your palm to the camera', hand('peace front', 50, 50, 60)], N4: ['Sealed a promise with your little finger', hand('promise front', 50, 51, 50)],
      N3: ['Learned to play rock, paper, scissors', hand('fist front', 32, 58, 34) + hand('peace front', 50, 36, 36) + hand('spread front', 69, 58, 36)], N2: ['Learned that a nod isn\'t always a yes', who('bear', 50, 48, 1.3, 'nap') + L('M76 34v22M70 50l6 7l6-7', 3)], N1: ['Learned the three cuts of a sumo winner', hand('cut side', 50, 56, 58) + L('M27 24v12M73 24v12M50 20v12', 3.2)],
    },
    'g-ok': {
      NEW: ['Knew when you could come in', door + ring(50, 42, 8, 3.4)], N5: ['Checked what was in the cake first', R(34, 46, 34, 22, 2, 'wash') + L('M34 57h34M26 73h50', 2.6) + C(51, 40, 5.5, 'ink') + L('M51 34v-5', 2.4) + T(72, 40, '？', 18)], N4: ['Read the sign before going any further', R(24, 24, 52, 32, 3) + ring(39, 40, 8, 3.4) + ex(61, 40, 7, 3.4) + L('M50 56v22', 4)],
      N3: ['Answered that it depends', tri(50, 46, 24, 4.4) + T(50, 60, '？', 20)], N2: ['Solved five tricky signs in a row', R(28, 22, 44, 56, 3) + [32, 41, 50, 59, 68].map((y, i) => L(`M35 ${y}h16`, 2.2) + (i % 2 ? ex(62, y, 2.8, 2) : ring(62, y, 3.2, 2))).join('')], N1: ['Told two meanings of one circle apart', ring(36, 46, 14, 4) + ring(64, 46, 14, 4) + T(36, 80, '有', 14) + T(64, 80, '無', 14)],
    },
    'g-tell': {
      NEW: ['Asked again when words and fingers differed', bubble(hand('show3 front', 38, 48, 36), T(66, 56, '２', 22))], N5: ['Kept a birthday secret', bubble(hand('quiet side', 50, 48, 38))], N4: ['Understood a gesture while somebody was on the phone', bubble(ex(38, 48, 10, 4.4), R(58, 34, 14, 27, 3, 'ink'), R(60, 38, 10, 17, 1, 'cut'))],
      N3: ['Helped somebody who only hinted', [[28, 56], [50, 56], [39, 38]].map(([x, y]) => R(x, y, 22, 18, 1, 'wash') + L(`M${x} ${y + 6}h22`, 1.6)).join('') + at(50, 25, .7, heart())], N2: ['Heard what nobody said out loud', bubble(hand('money front', 50, 48, 42))], N1: ['Heard the difference between two kinds of 結構', bubble(T(50, 46, '結構', 20), ring(38, 58, 5, 2.6), ex(62, 58, 4.4, 2.6))],
    },
    'g-count': {
      NEW: ['Counted to ten on one hand', hand('in3 own', 40, 50, 48) + T(70, 58, '10', 20)], N5: ['Ordered by number with your fingers', hand('show3 front', 42, 48, 50) + [34, 50, 66].map(y => C(73, y, 5, 'wash')).join('')], N4: ['Counted people without counting them as things', ['pup', 'bunny', 'bear', 'kitten'].map((k, i) => who(k, [34, 66, 34, 66][i], [38, 38, 64, 64][i], .62, 'joy', 0)).join('')],
      N3: ['Counted umbrellas with the right sound', [34, 50, 66].map((x, i) => at(x, 48, .9, D('M-9 0q1-11 9-11t9 11q-4.500-3-9 0q-4.500-3-9 0z', i % 2 ? 'ink' : 'wash'), L('M0-1v18q0 5-5 4', 2.2))).join('')], N2: ['Kept a tally five strokes at a time', L('M33 29h34M50 29v36M50 46h14M38 44v21M29 65h42', 4.6)], N1: ['Counted the nights of a trip', D('M58 22a29 29 0 1 0 18 46a25 25 0 0 1-18-46z', 'wash') + T(67, 46, '泊', 18)],
    },
    'g-answer': {
      NEW: ['Answered from the far side of a park', who('pup', 50, 56, 1, 'joy') + L('M38 74Q17 42 50 27M62 74Q83 42 50 27', 4.6)], N5: ['Turned down a cup of coffee kindly', hand('no front', 40, 50, 50) + at(70, 58, .95, D('M-8-7h15l-2 17h-11z', 'wash'), L('M7-3q7 0 4 7h-5', 2))], N4: ['Slipped past without stepping on a toe', hand('cut side', 50, 42, 54) + L('M24 72h34M52 65l8 7l-8 7', 3.2)],
      N3: ['Took a card with both hands', hand('give front', 50, 50, 66)], N2: ['Bowed deeply and took your time over it', L('M34 78V54L62 42', 9) + C(70, 40, 9, 'ink') + T(36, 36, '２秒', 13)], N1: ['Saw a guest off all the way to the elevator', R(28, 22, 44, 56, 2, 'wash') + L('M50 22v56', 2.4) + L('M39 46l-5 5l5 5M61 46l5 5l-5 5', 2.6)],
    },
    'g-form': {
      NEW: ['Wrote down what a friend likes', sheet(row(36, 'o'), row(50, 'x'), row(64, 'o'))], N5: ['Found a day for a picnic', R(24, 26, 52, 50, 3) + R(24, 26, 52, 11, 3, 'ink') + [50, 65].map((y, j) => [35, 50, 65].map((x, i) => (i === 2 && !j ? ring(x, y, 5, 2.6) : ex(x, y, 3, 2)))).flat().join('')], N4: ['Filled in a form for a friend without glasses', sheet(row(64, 'o'), row(52, 'x')) + ring(40, 35, 7, 2.6) + ring(59, 35, 7, 2.6) + L('M47 34q2.500-2 5 0', 2.4)],
      N3: ['Marked a maybe as a maybe', sheet(row(34, 'o', 14), tri(50, 58, 13, 4))], N2: ['Checked the right boxes on a survey', sheet([36, 50, 64].map((y, i) => R(33, y - 5, 10, 10, 1) + L(`M49 ${y}h18`, 2.4) + (i === 1 ? '' : L(`M34 ${y - 1}l4 5l8-11`, 3))).join(''))], N1: ['Used four marks to set a date for everyone', sheet(row(33, 'd'), row(44, 'o'), row(55, 't'), row(67, 'x'))],
    },
  };
}
