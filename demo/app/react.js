// How everyone in town reacts to what happens. One small list, for lessons, stories, side quests, games and anything still to come.
//
//   react(el, 'surprised')                    one character. el is the drawing, or anything around it.
//   everyone(el, 'right')                     everybody in el, each in their own way and a little apart. 'right', 'almost' or 'wrong'.
//   everyone([a, b], 'right', { after: 800 }) more than one place, and a wait first
//   react(el, feeling('Oh no, my bag!'))      picks one from an English line. Gives null when nothing stands out, and react() then does nothing.
//
// The names:
//   glad      happy  hop  clap  cheer  nod  love  proud  laugh  relieved
//   gentle    tilt  encourage  thinking
//   in a tale surprised  worried  shy  sleepy  wave  bow
// In story data the name goes after the English: "佐藤> えっ ！ | What?! | surprised". Write "none" to stop one being picked from the words.
//
// Someone holding something: put them and the thing together in <g class="a-holding"> with no transform of its own. They then smile instead of waving, clapping or cheering, so nothing is left in the air, and the thing moves with them.
//
// Nothing waits for a reaction. It only changes how someone looks for a moment, so screen readers never hear it: if it matters, say it in words too.
// With reduced motion the face changes and nothing moves. During timed and graded tests (body.testing) nothing happens at all.
// Nobody is ever sad about, cross with or laughing at the learner: everyone() only uses the kind ones below.
// This file only imports arms.js, which imports nothing, so the server can check names with it too. Mike redraws himself (el.look in mascot.js); everyone else is drawn over by face().

import { bothArms } from './arms.js';

// eyes, mouth and mark are drawn in face(). move is in MOVES. paws are only for show while moving. mike is the mood he takes.
export const REACTIONS = {
  happy: { eyes: 'smile', mouth: 'open', move: 'sway', mike: 'happy' },
  hop: { eyes: 'smile', mouth: 'open', move: 'hop', mike: 'cheer' },
  clap: { eyes: 'smile', mouth: 'open', move: 'bob', paws: 'clap', mike: 'excited' },
  cheer: { eyes: 'smile', mouth: 'open', mark: 'star', move: 'hop', paws: 'up', mike: 'cheer' },
  nod: { eyes: 'smile', move: 'nod', mike: 'happy' },
  love: { eyes: 'heart', mark: 'heart', move: 'sway', mike: 'love' },
  proud: { eyes: 'rest', mark: 'star', move: 'stretch', mike: 'proud' },
  laugh: { eyes: 'smile', mouth: 'open', move: 'shake', mike: 'cheer' },
  relieved: { eyes: 'rest', mark: 'puff', move: 'sigh', mike: 'happy' },
  tilt: { eyes: 'up', mark: 'ask', move: 'tilt', mike: 'think' },
  encourage: { eyes: 'wink', mouth: 'open', move: 'nod', mike: 'oops' },
  thinking: { eyes: 'up', mark: 'dots', move: 'tilt', mike: 'think' },
  surprised: { eyes: 'wide', mouth: 'round', mark: 'bang', move: 'start', mike: 'surprised' },
  worried: { eyes: 'brows', mark: 'drop', move: 'fidget', mike: 'think' },
  shy: { eyes: 'rest', blush: true, mark: 'drop', move: 'tilt', mike: 'oops' },
  sleepy: { eyes: 'rest', mark: 'zed', move: 'sigh', mike: 'sleepy' },
  wave: { eyes: 'smile', mouth: 'open', move: 'sway', paws: 'wave', mike: 'wave' },
  bow: { eyes: 'rest', move: 'bow', mike: 'happy' },
};
export const SETS = { right: ['hop', 'clap', 'cheer', 'nod', 'happy', 'proud', 'love'], almost: ['thinking', 'encourage', 'tilt'], wrong: ['encourage', 'tilt', 'nod'] };

// ---- choosing ----
// Leaves out what was done most recently, so the tenth right answer doesn't look like the first.
const lately = [];
export function choose(set, busy = [], chance = Math.random) {
  const all = SETS[set] || [set], fresh = all.filter(k => !busy.includes(k) && !lately.includes(k)), from = fresh.length ? fresh : all.filter(k => k !== lately.at(-1)), list = from.length ? from : all;
  const k = list[Math.floor(chance() * list.length)]; lately.push(k); while (lately.length > Math.max(1, Math.min(3, all.length - 1))) lately.shift(); return k;
}
// The first one that fits wins. Only plain cases, because no reaction is better than a wrong one.
const SIGNS = [
  ['relieved', /\b(phew|thank goodness|what a relief|that's a relief|you're a lifesaver|saved me|glad (?:you're|it's|that) )/i],
  ['worried', /\b(sorry to hear|how sorry i am)\b/i], // sorry for someone, not for something they did
  ['shy', /\b(sorry|i(?:'ll| do| must)?(?: go and)? apologi[sz]e|my apologies|my fault|how embarrassing|embarrassed|forgive me|pardon)\b/i],
  ['laugh', /\b(ha ha|haha|hee hee|that's funny|just kidding|only joking|so funny)\b/i],
  ['surprised', /\?!|!\?|^(what|really|huh|eh|oh|wow|whoa|goodness)[!?]|\b(no way|i can't believe|what a surprise|i had no idea)\b/i],
  ['worried', /\b(oh no|oh dear|i'm worried|i've lost|i lost|i've left my|in trouble|a fever|it hurts|that sounds (?:hard|rough|tough)|are you (?:ok|okay|all right)\?|what should i do|what shall (?:i|we) do)\b/i],
  ['cheer', /\b(congratulations|hooray|we did it|you did it|i passed|cheers!|happy birthday)\b/i],
  ['love', /\b(delicious|so cute|how cute|how lovely|i love|so pretty|looks tasty|smells good)\b/i],
  ['sleepy', /\b(good night|so tired|exhausted|so sleepy|i'm sleepy)\b/i],
  ['bow', /^(?:welcome\b(?! back| home)|certainly\b)|\b(nice to meet you|good to meet you|thank you very much|thank you for (?:waiting|coming|your)|excuse me)/i],
  ['wave', /^(hello|hi|hey|good morning|good afternoon|good evening|morning|goodbye|bye|see you|welcome back|welcome home)\b|\bsee you (?:later|tomorrow|soon|then|there)\b/i],
  ['happy', /\b(well done|spot on|that's great|wonderful|brilliant|perfect|lovely|i'm (?:so )?(?:happy|glad)|good luck|have fun)\b/i],
  ['nod', /\b(thank you|thanks|great)\b/i],
  ['thinking', /^(hmm|well,|let me see|let's see|i wonder)\b|\b(i'm not sure|i wonder)\b/i],
  ['tilt', /\?["”]?$/],
];
export const feeling = (english, tag) => (tag ? (tag === 'none' ? null : tag) : SIGNS.find(([, re]) => re.test(String(english || '').trim().replace(/’/g, "'")))?.[0] || null);

// ---- drawing ----
const INK = '#3A2B2B', GOLD = '#FFCB4D', stroke = (d, c = INK, w = 2.4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const HEART = 'M0 4C-4 1-6-1-6-4C-6-7-2-7 0-4C2-7 6-7 6-4C6-1 4 1 0 4z';
const EYES = {
  smile: ([a, b]) => stroke(`M${a - 4.5} ${b + 1.5}q4.500-6 9 0`), rest: ([a, b]) => stroke(`M${a - 4.5} ${b - .5}q4.500 4.500 9 0`),
  wide: ([a, b]) => `<circle cx="${a}" cy="${b}" r="5.500" fill="#fff" stroke="${INK}" stroke-width="1.800"/><circle cx="${a}" cy="${b}" r="2.400" fill="${INK}"/>`,
  up: ([a, b], i, r) => `<circle cx="${a + 1.5}" cy="${b - 1.8}" r="${r}" fill="${INK}"/>`, brows: ([a, b], i, r) => `<circle cx="${a}" cy="${b + .6}" r="${r}" fill="${INK}"/>` + stroke(i ? `M${a + 5} ${b - 5.5}l-7-3` : `M${a - 5} ${b - 5.5}l7-3`, INK, 2),
  heart: ([a, b]) => `<path transform="translate(${a} ${b + 1})" d="${HEART}" fill="#E8516A" stroke="#FFF6EE" stroke-width="1" stroke-linejoin="round"/>`, wink: (p, i, r) => (i ? EYES.smile(p) : `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${INK}"/>`),
};
const MOUTH = { open: 'M-5.500-1.500Q0 1 5.500-1.500Q5 5.500 0 5.500T-5.500-1.500z', round: 'M-3 1.500a3 3.800 0 1 0 6 0a3 3.800 0 1 0-6 0z' };
const rim = `stroke="#fff" stroke-width="1.500" paint-order="stroke" stroke-linejoin="round"`;
const MARK = {
  star: `<path d="M0-9Q1.500-1.500 9 0Q1.500 1.500 0 9Q-1.500 1.500-9 0Q-1.500-1.500 0-9z" fill="${GOLD}" stroke="#C98612" stroke-width="1.500"/>`, heart: `<path d="${HEART}" transform="scale(1.300)" fill="#E8516A" ${rim}/>`,
  bang: stroke('M-3 5l-2-11M4 5l4-10', '#fff', 6) + stroke('M-3 5l-2-11M4 5l4-10', '#E8742A', 3.4), ask: stroke('M-4-4Q-3-9 1-9Q6-8 5-4Q4-1 0 0V3', '#fff', 6) + stroke('M-4-4Q-3-9 1-9Q6-8 5-4Q4-1 0 0V3M0 8v.1', '#2F7FC1', 3.2),
  drop: '<path d="M0-8Q5-1 5 2A5 5 0 0 1-5 2Q-5-1 0-8z" fill="#8FD0F2" stroke="#3F95CC" stroke-width="1.500"/>', puff: stroke('M-5-3q5-5 9-1M-4 4q6-4 10 1', '#fff', 5) + stroke('M-5-3q5-5 9-1M-4 4q6-4 10 1', '#7C93A3', 2.4),
  dots: [-6, 0, 6].map(x => `<circle cx="${x}" r="2.200" fill="#2F7FC1" stroke="#fff" stroke-width="1"/>`).join(''), zed: stroke('M-4-5h8l-8 10h8', '#fff', 6) + stroke('M-4-5h8l-8 10h8', '#5A9BD0', 2.8),
};
// Where things go comes from the drawing itself (data-face in art.js): both eyes, their size, the mouth if it can open, the mark, the colour of the paws, and the cheeks if they aren't just under the eyes.
export const readFace = s => { const [lx, ly, rx, ry, r, mouth, mark, fur, ...cheeks] = String(s).split(' '), at = p => p && p !== '-' ? p.split(',').map(Number) : null; return { eyes: [[+lx, +ly], [+rx, +ry]], r: +r, mouth: at(mouth), mark: at(mark), fur, cheeks: cheeks.length ? cheeks.map(at) : null }; };
export function face(name, where, blush = '#F2808A') {
  const q = REACTIONS[name], [l, r] = where.eyes;
  return [l, r].map((p, i) => EYES[q.eyes](p, i, where.r)).join('') + (q.mouth && where.mouth ? `<path transform="translate(${where.mouth})" d="${MOUTH[q.mouth]}" fill="#8C3A3A"/>` : '')
    + (q.blush ? (where.cheeks || [[l[0] - 7, l[1] + 8], [r[0] + 7, r[1] + 8]]).map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="${where.cheeks ? 4 : 5.5}" ry="${where.cheeks ? 3 : 3.5}" fill="${blush}"/>`).join('') : '') + (q.mark && where.mark ? `<g class="r-mark"><g transform="translate(${where.mark})">${MARK[q.mark]}</g></g>` : '');
}

// ---- moving ----
// Each is [which part, steps, how long]. u is one unit of the drawing and s flips left and right. They start from and go back to wherever the character already is.
const T = (x, offset) => ({ transform: x, ...(offset !== undefined && { offset }) });
const MOVES = {
  hop: (u, s) => ['body', [T(`translateY(${-9 * u}px) rotate(${2 * s}deg)`, .25), T('none', .5), T(`translateY(${-5 * u}px)`, .7), T('none', .9)], 780], bob: u => ['body', [T(`translateY(${-3 * u}px)`, .2), T('none', .4), T(`translateY(${-3 * u}px)`, .6), T('none', .8)], 900],
  sway: (u, s) => ['body', [T(`rotate(${5 * s}deg)`, .25), T(`rotate(${-4 * s}deg)`, .6)], 1200], nod: u => ['head', [T(`translateY(${4 * u}px)`, .2), T('none', .42), T(`translateY(${3 * u}px)`, .64), T('none', .86)], 900],
  tilt: (u, s) => ['head', [T(`rotate(${11 * s}deg)`, .2), T(`rotate(${10 * s}deg)`, .8)], 1600], stretch: () => ['body', [T('scale(.97,1.07)', .25), T('scale(.98,1.05)', .7)], 1200],
  shake: u => ['body', [.12, .26, .4, .54, .68, .82].map((o, i) => T(i % 2 ? 'none' : `translateY(${-3 * u}px) scale(1.02,.98)`, o)), 1100], sigh: u => ['body', [T(`translateY(${-1 * u}px) scale(.99,1.03)`, .25), T('scale(1.03,.94)', .6)], 1400],
  start: u => ['body', [T(`translateY(${-8 * u}px) scale(.98,1.04)`, .15), T('scale(1.02,.98)', .35), T('none', .5)], 700], fidget: (u, s) => ['body', [.15, .3, .45, .6].map((o, i) => T(`translateX(${(i % 2 ? 1.5 : -1.5) * s * u}px)`, o)), 1000], bow: u => ['head', [T(`translateY(${9 * u}px) scale(1,.94)`, .3), T(`translateY(${9 * u}px) scale(1,.94)`, .6)], 1300],
};
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, busy = new WeakMap();
// Which way the arms go (arms.js), and how far they swing at the shoulder, in degrees. Staff who were drawn with arms move their own: the left one from and to, then the right one. scaleY(-1) lifts a hanging arm with its elbow still outwards.
const PAWS = { clap: { arms: 'together', swing: [0, -16], own: ['rotate(-12deg)', 'rotate(-30deg)', 'rotate(20deg)', 'rotate(38deg)'] }, up: { arms: 'up', swing: [-5, 9], own: ['rotate(-8deg) scaleY(-1)', 'rotate(12deg) scaleY(-1)', 'rotate(8deg)', 'rotate(-12deg)'] }, wave: { arms: 'down wave', swing: [-7, 13], own: ['rotate(-10deg) scaleY(-1)', 'rotate(16deg) scaleY(-1)', 'rotate(-10deg)', 'rotate(16deg)'], one: true } };
function paws(who, name, fur, k) {
  const q = PAWS[name], kind = (who.getAttribute('class').match(/is-(\w+)/) || [])[1], own = [...who.querySelectorAll('.a-arm')].filter(a => !a.closest('.a-arms')), run = (a, [from, to]) => a.animate([T(from), T(to)], { duration: (name === 'clap' ? 150 : 230) * k, iterations: 8, direction: 'alternate', easing: 'ease-in-out' });
  if (own.length) return { moves: (q.one ? own.slice(-1) : own).map(a => run(a, a.classList.contains('r') ? q.own.slice(2) : q.own.slice(0, 2))), bits: [] };
  if (kind === 'maimai') return { moves: [], bits: [] }; // a snail
  const bits = bothArms(kind, q.arms, fur).map((art, front) => { if (!art) return null; const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = art; front ? who.append(g) : who.prepend(g); return g; }).filter(Boolean);
  const moves = bits.flatMap(g => [...g.querySelectorAll('.a-arm')].filter(a => !q.one || a.classList.contains('r')).map(a => run(a, q.swing.map(n => `rotate(${a.classList.contains('r') ? n : -n}deg)`))));
  return { bits, moves };
}
// Back to normal, at once.
function calm(el) { const b = busy.get(el); if (!b) return; clearTimeout(b.timer); b.bits.forEach(x => x.remove()); b.moves.forEach(a => a.cancel()); b.held?.forEach(a => { a.style.display = ''; }); el.classList.remove('reacting'); b.back?.(); busy.delete(el); }

// Hands that are full stay where they are.
export const handsFull = (name, full) => (full && REACTIONS[name]?.paws ? 'happy' : name);
const find = el => (!el ? null : el.matches?.('.alive[data-face],.mike') ? el : el.querySelector?.('.alive[data-face],.mike') || null);
export function react(el, name, { after = 0, keep = false } = {}) {
  const who = find(el), holding = who?.closest('.a-holding'); name = handsFull(name, holding); const q = REACTIONS[name]; if (!who || !q || document.body.classList.contains('testing')) return;
  if (after) return void setTimeout(() => who.isConnected && react(who, name, { keep }), after);
  calm(who); const now = { bits: [], moves: [] }, mike = who.classList.contains('mike'), k = .9 + Math.random() * .25; busy.set(who, now);
  if (mike) { if (!keep && who.look) now.back = who.look(q.mike); } else { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), where = readFace(who.dataset.face); if (where.mark && who.closest('.asker')) where.mark = [where.mark[0] - 6, where.mark[1] + 5]; /* round portraits would cut it off */ g.innerHTML = face(name, where); (who.querySelector('.a-head') || who).append(g); now.bits.push(g); who.classList.add('reacting'); if (q.paws && !still()) { const held = [...who.querySelectorAll('.a-arms')], p = paws(who, q.paws, where.fur, k); held.forEach(a => { a.style.display = 'none'; }); now.held = held; now.bits.push(...p.bits); now.moves.push(...p.moves); } }
  let lasts = 1700 * k;
  if (!still() && who.animate) {
    const [part, steps, ms] = MOVES[q.move](mike ? (who.clientWidth || 90) / 90 : 1, Math.random() < .5 ? 1 : -1), body = mike ? who.querySelector('svg') : holding || who.closest('.npc') || who, on = (part === 'head' && who.querySelector(mike ? '.m-head' : '.a-head')) || body;
    for (const t of mike && on !== body ? who.querySelectorAll('.m-head') : [on]) now.moves.push(t.animate(steps, { duration: ms * k, easing: 'ease-in-out' })); lasts = Math.max(lasts, ms * k);
  }
  now.timer = setTimeout(() => calm(who), lasts);
}
// Everybody in one or more places. Mike keeps the look he was given, since it goes with the words beside him, and only moves.
export function everyone(where, set, { after = 0 } = {}) {
  const all = [where].flat().filter(Boolean).flatMap(el => [...(find(el) === el ? [el] : el.querySelectorAll('.alive[data-face],.mike'))]), used = [];
  all.forEach((el, i) => { const k = choose(set, used); used.push(k); react(el, k, { keep: true, after: after + (i ? 70 * i + Math.random() * 320 : 1) }); });
}
