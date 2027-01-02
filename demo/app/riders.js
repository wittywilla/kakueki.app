// The passengers on the cat train. While it stands at a platform its doors are open and they get up, look out, wander to the doorway or swap places, each in their own time.
// board() sits everyone down and shuts the doors, in about a second, and only then does the train go. With reduced motion they're simply seated.
// train.js draws each carriage as a g.cabin with data-spots (the middle of each window and doorway) and one g.rider for everybody in it, at home in data-home.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, MOST = 950;
const between = (a, b, chance = Math.random) => a + chance() * (b - a);
// When each passenger sets off for their seat and how long it takes. Further away means quicker steps, never a longer wait.
export const sitDown = (away, chance = Math.random) => away.map(d => { const delay = Math.round(between(0, 140, chance)); return { delay, ms: Math.min(MOST - 130 - delay, Math.round(260 + Math.abs(d) * 4 * between(.85, 1.15, chance))) }; });
// What someone does next: [what, where]. Nobody walks into a place that's taken, unless the two swap.
export function nextMove(me, all, spots, chance = Math.random) {
  const at = all.map(r => r.spot), free = spots.map((_, i) => i).filter(i => !at.includes(i)), other = all.find(r => r !== me && !r.busy && Math.abs(r.spot - me.spot) === 1), n = chance();
  if (n < .36) return ['look']; if (n > .86 && other) return ['swap', other]; if (free.length) return ['walk', free[Math.floor(chance() * free.length)]]; return other && n > .6 ? ['swap', other] : ['look'];
}
const cabins = new Set(); globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').addEventListener?.('change', e => { for (const c of cabins) if (e.matches) c.rest(); });

export function atPlatform(root) {
  const crews = [...root.querySelectorAll('.cabin')].map(c => { const spots = c.dataset.spots.split(',').map(Number), crew = [...c.querySelectorAll('.rider')].map(el => ({ el, home: +el.dataset.home, spot: spots.indexOf(+el.dataset.home), busy: false, timer: 0, moves: [] })); return { spots, crew }; }), all = crews.flatMap(c => c.crew);
  let open = false;
  const off = r => { clearTimeout(r.timer); r.moves.forEach(a => a.cancel()); r.moves = []; r.busy = false; }, place = (r, x) => { r.el.style.transform = x ? `translateX(${x}px)` : ''; };
  const shown = el => root.isConnected && !document.hidden && !root.closest('.asleep') && el.getClientRects().length > 0;
  function walk(c, r, to) {
    const x0 = c.spots[r.spot] - r.home, x1 = c.spots[to] - r.home, ms = Math.abs(x1 - x0) / between(26, 40) * 1000, steps = Math.max(2, Math.round(ms / 330)); r.busy = true; r.spot = to;
    const a = r.el.animate([{ transform: `translateX(${x0}px)` }, { transform: `translateX(${x1}px)` }], { duration: ms, easing: 'ease-in-out' }), b = r.el.querySelector('.npc').animate([{ transform: 'none' }, { transform: 'translateY(-2.5px) rotate(1.5deg)' }, { transform: 'none' }, { transform: 'translateY(-2.5px) rotate(-1.5deg)' }, { transform: 'none' }], { duration: ms / steps * 2, iterations: steps / 2 });
    r.moves = [a, b]; place(r, x1); a.onfinish = () => { r.moves = []; r.busy = false; };
  }
  function look(r) { r.busy = true; const s = Math.random() < .5 ? -1 : 1, a = r.el.querySelector('.npc').animate([{ transform: 'none' }, { transform: `translate(${4 * s}px,-3px) scale(1.07) rotate(${4 * s}deg)`, offset: .2 }, { transform: `translate(${4 * s}px,-3px) scale(1.07) rotate(${2 * s}deg)`, offset: .75 }, { transform: 'none' }], { duration: between(1800, 3400), easing: 'ease-in-out' }); r.moves = [a]; a.onfinish = () => { r.moves = []; r.busy = false; }; }
  const later = (c, r, ms = between(1800, 7500)) => { clearTimeout(r.timer); r.timer = setTimeout(() => {
    if (!root.isConnected) return stop(); if (!open) return;
    if (!r.busy && shown(r.el) && !calm()) { const [what, to] = nextMove(r, c.crew, c.spots); if (what === 'look') look(r); else if (what === 'walk') walk(c, r, to); else { const mine = r.spot; walk(c, r, to.spot); walk(c, to, mine); } }
    later(c, r);
  }, ms); };
  const rest = () => { all.forEach(r => { off(r); place(r, 0); r.spot = crews.find(c => c.crew.includes(r)).spots.indexOf(r.home); }); };
  function start() { if (open) return; open = true; root.classList.add('standing'); cabins.add(me); for (const c of crews) for (const r of c.crew) later(c, r, between(700, 5000)); }
  function stop() { open = false; rest(); cabins.delete(me); }
  async function board() {
    open = false; root.classList.remove('standing'); cabins.delete(me); if (calm()) return rest();
    const from = all.map(r => (r.el.getClientRects().length ? new DOMMatrix(getComputedStyle(r.el).transform).m41 : 0)), plan = sitDown(from);
    rest();
    await Promise.race([Promise.all(all.map((r, i) => { const { delay, ms } = plan[i], npc = r.el.querySelector('.npc'), sit = delay + (Math.abs(from[i]) > 1 ? ms : 0);
      r.moves = [npc.animate([{ transform: 'none' }, { transform: 'translateY(-4px) scale(.98,1.03)', offset: .35 }, { transform: 'translateY(2px) scale(1.03,.95)', offset: .7 }, { transform: 'none' }], { duration: 240, delay: Math.min(sit, MOST - 240), easing: 'ease-in-out' })];
      if (Math.abs(from[i]) > 1) r.moves.push(r.el.animate([{ transform: `translateX(${from[i]}px)` }, { transform: 'none' }], { duration: ms, delay, easing: 'ease-in-out', fill: 'backwards' })); return Promise.all(r.moves.map(a => a.finished)).catch(() => {}); })), new Promise(ok => setTimeout(ok, MOST + 50))]);
    all.forEach(off);
  }
  const me = { start, stop, board, rest }; return me;
}
