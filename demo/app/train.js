// The cat train: on the home screen, at the end of a lesson, and in the doors that close and open between them. Drawings shared with kakueki.app.
import { h } from './core.js';
import { animal } from './art.js';
import { sfx } from './sound.js';
const INK = '#3B2A30', FUR = '#FFFBF5', DARK = '#5B4851', ORANGE = '#F9A64B', BLUE = '#2F7FC1', PINK = '#FFA9B4', GOLD = '#FFCB4D', calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches; let n = 0;
const draw = (tag, markup) => { const e = h(tag); e.innerHTML = markup; return e; }; // only ever this file's own drawings
const wheel = x => `<g class="wheel" style="transform-origin:${x}px 134px"><circle cx="${x}" cy="134" r="14" fill="${DARK}" stroke="${INK}" stroke-width="5"/><path d="M${x} 125v18M${x - 9} 134h18" stroke="#CDBFC2" stroke-width="3.5"/><circle cx="${x}" cy="134" r="4" fill="${GOLD}"/></g>`;
const pane = (x, y, w, tall, who, k) => { const id = 'tr' + ++n, box = `x="${x}" y="${y}" width="${w}" height="${tall}" rx="11"`; return `<clipPath id="${id}"><rect ${box}/></clipPath><rect ${box} fill="var(--glass)"/><g clip-path="url(#${id})">${who ? animal(who, x + w / 2, y + 28 * k / .72, k) : ''}<path d="M${x + 6} ${y + tall}l16-${tall}h9l-16 ${tall}z" fill="#fff" opacity=".35"/></g><rect ${box} fill="none" stroke="${INK}" stroke-width="4.5"/>`; };
const seat = (x, who) => pane(x, 46, 50, 42, who, .72), under = xs => `<path d="M14 124h${xs.at(-1) + 14}v10H14z" fill="${INK}"/>${xs.map(wheel).join('')}`;
const door = x => `<g stroke="${INK}" stroke-width="4"><path d="M${x} 44h34v78h-34zM${x + 34} 44h34v78h-34z" fill="#F4F0EA"/><rect x="${x + 9}" y="54" width="16" height="30" rx="6" fill="var(--glass)"/><rect x="${x + 43}" y="54" width="16" height="30" rx="6" fill="var(--glass)"/></g><path d="M${x + 2} 104h64v16h-64z" fill="${BLUE}"/>`;
const CAR = 'M24 30H240Q258 30 258 48V108Q258 126 240 126H24Q6 126 6 108V48Q6 30 24 30z', HEAD = 'M24 30H216C278 30 314 66 314 104V108Q314 126 296 126H24Q6 126 6 108V48Q6 30 24 30z';
const tail = `<g class="wag"><path d="M92 104Q40 112 34 74Q30 46 52 44" fill="none" stroke="${INK}" stroke-width="27" stroke-linecap="round"/><path d="M92 104Q40 112 34 74Q30 46 52 44" fill="none" stroke="${ORANGE}" stroke-width="16" stroke-linecap="round"/><path d="M33 68Q31 46 52 44" fill="none" stroke="${DARK}" stroke-width="16" stroke-linecap="round"/></g>`;
const car = ([a, b]) => `${under([48, 82, 182, 216])}<path d="${CAR}" fill="${FUR}"/><path d="M8 102H256V110Q256 124 240 124H24Q8 124 8 108z" fill="${BLUE}"/><path d="M60 30q6-9 16-9h40q10 0 14 9z" fill="#D9CFCB" stroke="${INK}" stroke-width="4.5"/>${seat(22, a)}${door(98)}${seat(192, b)}<path d="${CAR}" fill="none" stroke="${INK}" stroke-width="6"/>`;
const head = ([a, b]) => { const id = 'tr' + ++n; return `${under([48, 82, 232, 266])}<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M184 44L190-3Q192-11 200-6L236 34z" fill="${DARK}"/><path d="M298 74L300 22Q299 13 290 18L250 40z" fill="${ORANGE}"/></g><path d="M196 28L199 8L214 27zM288 50L289 32L271 42z" fill="${PINK}" stroke="${PINK}" stroke-width="4" stroke-linejoin="round"/><clipPath id="${id}"><path d="${HEAD}"/></clipPath><g clip-path="url(#${id})"><path d="${HEAD}" fill="${FUR}"/><path d="M168 26H244Q242 66 206 70Q176 72 168 26z" fill="${DARK}"/><path d="M262 26H322V96Q270 88 262 26z" fill="${ORANGE}"/><path d="M0 102H330V130H0z" fill="${BLUE}"/></g>${seat(24, a)}${seat(94, b)}
<g class="blink"><ellipse cx="216" cy="80" rx="8.5" ry="10.5" fill="${INK}"/><circle cx="219" cy="76" r="3.6" fill="#fff"/><ellipse cx="276" cy="80" rx="8.5" ry="10.5" fill="${INK}"/><circle cx="279" cy="76" r="3.6" fill="#fff"/></g><path d="M242 87h9q2 0 .6 2l-3.5 3.6q-1.6 1.4-3.2 0l-3.5-3.6q-1.4-2 .6-2z" fill="#EE7384"/><path d="M237 95q5 6 9.5 0q4.5 6 9.5 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><g fill="#FF9DA8" opacity=".8"><ellipse cx="200" cy="94" rx="8.5" ry="5"/><ellipse cx="293" cy="94" rx="8.5" ry="5"/></g><circle cx="246" cy="112" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><path d="M246 112v5" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="${HEAD}" fill="none" stroke="${INK}" stroke-width="6"/>`; };
// Friends get on in this order, one for every finished stop.
export const FRIENDS = ['rabbit', 'bear', 'penguin', 'shiba', 'tanuki', 'rabbit'];
export const aboard = stops => Math.min(stops, FRIENDS.length);
function train(friends, cars = 2) {
  const who = i => (i < friends ? FRIENDS[i] : null), w = 86 + 256 * cars + 316, at = i => 84 + 256 * i;
  return `<svg class="cattrain" viewBox="0 -14 ${w} 166" aria-hidden="true"><g>${tail}</g>${Array.from({ length: cars }, (_, i) => `<g transform="translate(${at(i)} 0)">${car([who(2 + (cars - 1 - i) * 2 + 1), who(2 + (cars - 1 - i) * 2)])}</g>`).join('')}<g transform="translate(${at(cars)} 0)">${head([who(1), who(0)])}</g></svg>`;
}
const LAND = '<svg class="land" viewBox="0 0 800 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="far" d="M250 150L372 34Q388 20 404 34L530 150z"/><path class="snow" d="M345 60L372 34Q388 20 404 34L432 60L414 54L396 66L378 54L362 66z"/><path class="hill" d="M0 150V104Q90 62 190 102T400 100T610 92T800 106V150z"/><path class="near" d="M0 150V124Q130 98 270 122T540 118T800 124V150z"/></svg>';

// The strip on the home screen. A tap sends the train off, and it comes back round.
export function ride(stops) {
  const f = aboard(stops), hr = new Date().getHours(), time = hr < 5 || hr >= 19 ? 'night' : hr >= 16 ? 'dusk' : 'day', words = f ? `${f} ${f === 1 ? 'friend' : 'friends'} on board` : 'Finish a stop and a friend gets on';
  const line = draw('span.ridecar', train(f)), b = h('button.ride', { type: 'button', 'data-time': time, 'aria-label': `The cat train. ${words}. Send it off`, onclick: async () => {
    if (b.classList.contains('off')) return; b.classList.add('off'); sfx('leave');
    if (!calm()) { await line.animate([{ transform: 'none' }, { transform: 'translateX(120%)' }], { duration: 2200, easing: 'cubic-bezier(.6,0,.9,.6)' }).finished.catch(() => {}); await line.animate([{ transform: 'translateX(-120%)' }, { transform: 'none' }], { duration: 2200, easing: 'cubic-bezier(.1,.5,.3,1)' }).finished.catch(() => {}); }
    b.classList.remove('off');
  } }, draw('span.sky', LAND), line, h('span.railbed'), h('span.ridenote', { 'aria-hidden': 'true' }, words)); return b;
}
// Pulls in under the results of a lesson.
export const arrival = () => h('div.pullin', { 'aria-hidden': 'true' }, draw('span.ridecar', train(4, 1)), h('span.railbed'));
// Train doors that shut, let the screen change behind them, then open. Nothing waits for them when motion is turned down.
export async function doors(change) {
  if (document.querySelector('.traindoors')) return; if (calm()) return change();
  const d = h('div.traindoors', { 'aria-hidden': 'true' }, h('i'), h('i')), [l, r] = d.children, slide = (from, to, ms) => Promise.all([l.animate([{ transform: `translateX(${-from}%)` }, { transform: `translateX(${-to}%)` }], { duration: ms, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'both' }).finished, r.animate([{ transform: `translateX(${from}%)` }, { transform: `translateX(${to}%)` }], { duration: ms, easing: 'cubic-bezier(.6,0,.3,1)', fill: 'both' }).finished]).catch(() => {});
  document.body.append(d); await slide(102, 0, 260); try { change(); } finally { await slide(0, 102, 420); d.remove(); }
}
