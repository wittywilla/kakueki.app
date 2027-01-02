// The view along the line. Every line has its own countryside, and the cat train is always somewhere in it:
// waiting at the platform on the map, rolling along the top of a lesson, and pulling in when the lesson ends.
// Only transform and opacity ever move, and whatever is off screen stands still.
import { h } from './core.js';
import { train, FRIENDS } from './train.js';
import { animal, pace, kinds } from './art.js';
import { sfx } from './sound.js';
import { atPlatform } from './riders.js';
import { everyone } from './react.js';

const W = 1600, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// The same stop always gets the same view, so the numbers come from a fixed start, not from chance.
const dice = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
const at = (x, k, body) => `<g transform="translate(${Math.round(x)} 200) scale(${k.toFixed(2)})">${body}</g>`;
const house = (x, k, roof, wall) => at(x, k, `<rect class="d-${wall}" x="-26" y="-42" width="52" height="42" rx="4"/><path class="d-${roof}" d="M-33-40L0-68L33-40Q0-33-33-40z"/><g class="d-win"><rect x="-17" y="-29" width="12" height="13" rx="3"/><rect x="5" y="-29" width="12" height="13" rx="3"/></g>`);
const tree = (x, k, c = 'd-leaf') => at(x, k, `<path class="d-trunk" d="M-3 0L-2-26H2L3 0z"/><path class="${c}" d="M0-64Q16-66 19-52Q33-45 26-31Q24-18 9-21Q0-15-9-21Q-24-18-26-31Q-33-45-19-52Q-16-66 0-64z"/><g class="d-dots"><circle cx="-10" cy="-42" r="3"/><circle cx="8" cy="-50" r="3"/><circle cx="12" cy="-32" r="3"/></g>`);
const pine = (x, k) => at(x, k, `<path class="d-trunk" d="M-3 0V-22h6V0z"/><path class="d-pine" d="M0-74L17-44H9L22-20H-22L-9-44H-17z"/>`);
const block = (x, w, tall, c) => { let win = ''; for (let y = 14; y < tall - 12; y += 20) for (let i = 8; i < w - 12; i += 16) win += `<rect x="${i - w / 2}" y="${-tall + y}" width="9" height="11" rx="2"/>`; return at(x, 1, `<rect class="${c}" x="${-w / 2}" y="${-tall}" width="${w}" height="${tall}" rx="5"/><g class="d-win">${win}</g>`); };
const shop = (x, k, c) => at(x, k, `<rect class="d-w1" x="-32" y="-46" width="64" height="46" rx="4"/><path class="${c}" d="M-37-32H37L32-48H-32z"/><path class="d-stripe" d="M-20-32L-17-48H-7L-8-32zM6-32L5-48H15L19-32z"/><rect class="d-win" x="-22" y="-24" width="20" height="16" rx="3"/><rect class="d-door" x="6" y="-24" width="15" height="24" rx="3"/>`);
const pole = x => at(x, 1, `<path class="d-pole" d="M-2 0V-84h4V0zM-16-78h32v4h-32zM-11-66h22v3h-22z"/>`);
const gate = (x, k) => at(x, k, `<path class="d-red" d="M-26 0V-52h6V0zM20 0V-52h6V0zM-34-50H34L38-60H-38zM-30-40H30v5H-30z"/>`);
const peak = (x, w, tall) => `<path class="d-far" d="M${x - w / 2} 200L${x - 26} ${200 - tall + 12}Q${x} ${200 - tall - 10} ${x + 26} ${200 - tall + 12}L${x + w / 2} 200z"/><path class="d-snow" d="M${x - 58} ${200 - tall + 48}L${x - 26} ${200 - tall + 12}Q${x} ${200 - tall - 10} ${x + 26} ${200 - tall + 12}L${x + 58} ${200 - tall + 48}L${x + 36} ${200 - tall + 38}L${x + 16} ${200 - tall + 52}L${x - 4} ${200 - tall + 36}L${x - 26} ${200 - tall + 52}L${x - 42} ${200 - tall + 38}z"/>`;
const boat = (x, y) => `<g transform="translate(${x} ${y})"><path class="d-snow" d="M0-26L14-4H0z"/><path class="d-red" d="M-14-2H18L12 6H-9z"/></g>`;
const light = (x, y) => `<g transform="translate(0 ${y - 200})">${at(x, 1, `<path class="d-snow" d="M-9 0L-6-52H6L9 0z"/><path class="d-red" d="M-8-18H8L7.500-30H-7.500zM-9-52H9L0-66z"/><rect class="d-win" x="-5" y="-50" width="10" height="9" rx="2"/>`)}</g>`;
const mast = x => at(x, 1, `<path class="d-red" d="M-24 0L-3-150H3L24 0H15L0-96L-15 0zM-13-58H13v6H-13zM-9-102H9v5H-9z"/>`);
// Round hills that begin and end at the same height, so the strip can be laid end to end.
const hills = (c, y, amp, r, step = 200) => { let d = `M0 200V${y}`; for (let x = 0; x < W; x += step) d += `Q${x + step / 2} ${Math.round(y - amp * (.5 + r()))} ${x + step} ${y}`; return `<path class="${c}" d="${d}V200z"/>`; };
const ground = `<path class="d-near" d="M0 200V186Q400 178 800 186T1600 186V200z"/>`;
const row = (r, gap, make) => { let s = ''; for (let x = 40 + r() * gap / 2; x < W - 50; x += gap * (.7 + r() * .6)) s += make(x, r); return s; };
const ROOFS = ['r1', 'r2', 'r3'], any = (r, list) => list[r() * list.length | 0];
const home = (x, r) => house(x, .85 + r() * .3, any(r, ROOFS), r() < .5 ? 'w1' : 'w2');
// [far away, close by] for each line.
const VIEWS = {
  KANA: r => [hills('d-hill', 140, 40, r), hills('d-near', 176, 18, r, 160) + row(r, 150, (x, r) => (r() < .4 ? home(x, r) : tree(x, .9 + r() * .5, 'd-pink'))), peak(520, 560, 170)], // the big mountain stands alone, so it's only drawn once however wide the screen is
  N5: r => [hills('d-far', 118, 50, r, 400) + hills('d-hill', 146, 36, r), hills('d-near', 178, 14, r, 160) + row(r, 105, (x, r) => (r() < .6 ? home(x, r) : r() < .7 ? tree(x, .9 + r() * .4) : pole(x)))],
  N4: r => [hills('d-far', 124, 40, r, 400) + row(r, 150, (x, r) => block(x, 50 + r() * 30 | 0, 70 + r() * 50 | 0, 'd-t1')), hills('d-near', 184, 10, r, 160) + row(r, 100, (x, r) => (r() < .4 ? shop(x, .95 + r() * .2, any(r, ['d-r1', 'd-r2', 'd-r3'])) : r() < .6 ? home(x, r) : r() < .5 ? block(x, 46, 66 + r() * 30 | 0, 'd-w2') : tree(x, 1 + r() * .3)))],
  N3: r => [`<rect class="d-sea" y="128" width="${W}" height="72"/><path class="d-foam" d="M60 146h90v4H60zM420 160h120v4H420zM880 142h80v4H880zM1240 156h110v4H1240z"/>` + boat(300, 150) + boat(1050, 142) + light(700, 172) + hills('d-hill', 166, 22, r, 400), hills('d-sand', 184, 10, r, 160) + row(r, 130, (x, r) => (r() < .7 ? pine(x, .8 + r() * .5) : home(x, r)))],
  N2: r => [hills('d-far', 150, 20, r, 400) + row(r, 90, (x, r) => block(x, 44 + r() * 36 | 0, 84 + r() * 70 | 0, 'd-t1')), ground + row(r, 120, (x, r) => (r() < .7 ? block(x, 52 + r() * 30 | 0, 60 + r() * 60 | 0, r() < .5 ? 'd-w1' : 'd-w2') : tree(x, 1 + r() * .3)))],
  N1: r => [peak(300, 480, 176) + peak(760, 620, 190) + peak(1270, 520, 160) + hills('d-hill', 150, 30, r), hills('d-near', 178, 16, r, 160) + gate(820, 1.3) + row(r, 90, (x, r) => (Math.abs(x - 820) < 70 ? '' : pine(x, .8 + r() * .7)))],
  EK: r => [hills('d-far', 140, 24, r, 400) + row(r, 130, (x, r) => block(x, 56 + r() * 30 | 0, 76 + r() * 40 | 0, 'd-t1')), ground + row(r, 84, (x, r) => (r() < .75 ? shop(x, 1 + r() * .2, any(r, ['d-r1', 'd-r2', 'd-r3'])) : tree(x, .9 + r() * .3, 'd-pink')))],
  VI: r => [`<rect class="d-sea" y="136" width="${W}" height="64"/>` + peak(430, 520, 168) + boat(820, 150) + boat(1380, 146) + hills('d-hill', 164, 26, r, 400), hills('d-near', 180, 12, r, 160) + gate(560, 1.1) + row(r, 120, (x, r) => (Math.abs(x - 560) < 70 ? '' : r() < .4 ? shop(x, 1, any(r, ['d-r1', 'd-r2', 'd-r3'])) : tree(x, .9 + r() * .4, 'd-pink')))],
  LV: r => [hills('d-far', 128, 30, r, 400) + row(r, 210, (x, r) => block(x, 60 + r() * 30 | 0, 70 + r() * 44 | 0, 'd-t1')) + hills('d-hill', 158, 20, r), hills('d-near', 182, 10, r, 160) + row(r, 92, (x, r) => (r() < .45 ? home(x, r) : r() < .45 ? block(x, 62, 74 + r() * 26 | 0, 'd-w1') : r() < .5 ? pole(x) : tree(x, .8 + r() * .4)))],
  TK: r => [hills('d-far', 156, 16, r, 400) + mast(1010) + row(r, 80, (x, r) => (Math.abs(x - 1010) < 60 ? '' : block(x, 44 + r() * 40 | 0, 96 + r() * 78 | 0, 'd-t1'))), ground + row(r, 110, (x, r) => (r() < .75 ? (Math.abs(x - 1010) < 75 ? (r(), r(), r(), '') : block(x, 56 + r() * 34 | 0, 64 + r() * 70 | 0, r() < .5 ? 'd-w1' : 'd-w2')) : tree(x, 1.1 + r() * .3, 'd-pink')))],
};
let n = 0; const made = new Map();
const layers = line => { if (!made.has(line)) made.set(line, (VIEWS[line] || VIEWS.N5)(dice(line.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7)))); return made.get(line); };
// One layer, drawn once and shown as many times as the screen needs.
const strip = (cls, art, reps, once = '') => { const id = 'dio' + ++n; return `<svg class="${cls}" viewBox="0 0 ${W * reps} 200" aria-hidden="true" focusable="false">${once}<g id="${id}">${art}</g>${Array.from({ length: reps - 1 }, (_, i) => `<use href="#${id}" x="${W * (i + 1)}"/>`).join('')}</svg>`; };
const CLOUD = 'M-70 24Q-98 24-98 2Q-98-20-74-22Q-64-52-32-46Q-12-74 20-56Q48-62 56-34Q92-36 94-4Q94 24 68 24z';
// Nine skies side by side, so a very wide screen sees more clouds and not the same three grown huge. They're hung from the sun, not from the screen's edge, so the clear sky around it is there at every width, however far the clouds drift.
const SKY = `<i class="dio-orb"></i><svg class="dio-clouds" viewBox="0 0 7200 110" aria-hidden="true"><g class="dio-drift">${Array.from({ length: 9 }, (_, i) => `<path transform="translate(${i * 800 + 445} 44) scale(.5)" d="${CLOUD}"/><path transform="translate(${i * 800 + 640} 72) scale(.36)" d="${CLOUD}"/><path transform="translate(${i * 800 + 90} 36) scale(.44)" d="${CLOUD}"/>`).join('')}</g></svg>`;
export const timeOf = (hr = new Date().getHours()) => (hr < 5 || hr >= 19 ? 'night' : hr >= 16 ? 'dusk' : 'day');
// Asleep while out of sight.
const seen = 'IntersectionObserver' in globalThis ? new IntersectionObserver(es => { for (const e of es) e.target.classList.toggle('asleep', !e.isIntersecting); }) : null;
export function diorama(line, cls = '', reps = 2) {
  const [far, near, once] = layers(line), el = h('div.dio' + cls, { 'data-time': timeOf(), 'data-line': line });
  el.innerHTML = SKY + strip('dio-far', far, reps, once) + strip('dio-near', near, reps); seen?.observe(el); return el; // only ever this file's own drawings
}
const draw = (tag, markup) => { const e = h(tag); e.innerHTML = markup; return e; };
// The cat train at the platform, with its doors open and people moving about. A tap shuts the doors, everyone hurries to a seat, and off it goes and comes back round.
export function catTrain(stops) {
  const f = Math.min(stops, FRIENDS.length), words = f ? `${f} ${f === 1 ? 'friend' : 'friends'} on board` : 'Finish a stop and a friend gets on';
  const b = h('button.dio-train', { type: 'button', 'aria-label': `The cat train. ${words}. Send it off`, title: words, onclick: () => go() }, draw('span.one', train(f, 1)), draw('span.two', train(f, 2))), riders = atPlatform(b);
  const roll = (from, to, duration, easing) => b.animate([{ transform: from }, { transform: to }], { duration, easing, fill: 'forwards' }), wait = ms => new Promise(ok => setTimeout(ok, ms));
  // self: it left by itself. Then it's slow and silent, and stays away for a moment.
  async function go(self) {
    if (b.classList.contains('off')) return; b.classList.add('off'); if (!calm()) { if (!self) sfx('doors'); await riders.board(); if (!b.isConnected) return; b.classList.add('away'); } if (!self) sfx('leave');
    if (!calm()) {
      b.classList.toggle('slow', !!self); const ms = self ? 9000 : 2200, out = roll('none', 'translateX(130%)', ms, self ? 'cubic-bezier(.5,0,.85,.7)' : 'cubic-bezier(.6,0,.9,.6)'); await out.finished.catch(() => {}); if (self) await wait(3000 + Math.random() * 6000); if (!b.isConnected) return;
      const back = roll('translateX(calc(-100*var(--cqw,1cqw) - 20%))', 'none', ms, self ? 'cubic-bezier(.15,.3,.5,1)' : 'cubic-bezier(.1,.5,.3,1)'); out.cancel(); await back.finished.catch(() => {}); back.cancel();
    }
    b.classList.remove('off', 'away', 'slow'); riders.start();
  }
  // Every so often it leaves without being asked, unless nobody can see it, someone is on it with the keyboard, or they'd rather things kept still.
  const later = () => setTimeout(() => { if (!b.isConnected) return; if (!calm() && !document.hidden && !b.closest('.asleep') && !b.matches(':hover, :focus-visible')) go(true); later(); }, 40000 + Math.random() * 80000);
  later().unref?.(); riders.start(); return b;
}
// A friend lives at every stop. The same one as on the map.
export const friendAt = i => FRIENDS[i % (FRIENDS.length - 1)];
// whole: standing on their feet with a wave, and not just from the chest up.
export const friendArt = (kind, size = 72, whole = false) => { const s = h('span.dio-pal', { 'aria-hidden': 'true', style: `width:${size}px;${pace()}` }); s.innerHTML = whole ? `<svg viewBox="-34 -50 68 113">${animal(kind, 0, 0, 1, '', kinds[kind], '', 'down wave')}</svg>` : `<svg viewBox="-34 -50 68 78">${animal(kind, 0, 0)}</svg>`; return s; };
// The top of a lesson: the train crosses the view as the answers come in, and a friend gets on at every quarter.
export function rideBar(total, line, halfway) {
  const view = diorama(line, '.dio-ride', 5), car = h('span.band-train'), el = h('div.band', { role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': 0, 'aria-valuemax': total }, view, h('i.band-rail'), halfway && h('i.band-stop'), h('i.band-end'), car);
  let on = -1; const set = done => { const p = Math.min(1, done / total), f = Math.floor(p * 4); el.style.setProperty('--p', p); el.setAttribute('aria-valuenow', done); if (f !== on) { on = f; car.innerHTML = train(f, 1); } }; // only ever our own drawing
  set(0); return { el, set };
}
// The end of a lesson: the train pulls in beside whoever is waiting.
export function arrivalScene(line, who) {
  const el = diorama(line, '.dio-arrive'); el.setAttribute('aria-hidden', 'true');
  const cars = draw('span.dio-pull', train(4, 1)), riders = atPlatform(cars); el.append(h('i.dio-plat'), cars, who); setTimeout(() => { if (el.isConnected) { riders.start(); everyone(cars, 'right'); } }, 1900); return el;
}
// The train standing at a platform, as a picture only.
export const parked = () => { const s = draw('span.dio-parked', train(0, 1)); s.setAttribute('aria-hidden', 'true'); return s; };
