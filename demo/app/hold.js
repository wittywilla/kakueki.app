// Stops everything on the page while someone writes a report, then starts it again exactly where it was: waits, repeating timers, animations, sound and the microphone.
// It has to load before anything else, so that every screen's timers go through it, including ones written later. Nothing here knows about any particular game.
// Timers that start during a hold belong to whatever is on top of the page, so they run as usual.
const G = globalThis, real = { once: G.setTimeout.bind(G), every: G.setInterval.bind(G), clear: G.clearTimeout.bind(G), frame: G.requestAnimationFrame?.bind(G), unframe: G.cancelAnimationFrame?.bind(G), now: () => G.performance.now() };
const timers = new Map(), frames = new Map(), media = new Set(), contexts = new Set(); let held = null, total = 0;

// A timer keeps the first number the browser gave it, so a page can still cancel one that was stopped and started again.
const tick = (id, t) => () => { if (!t.every) timers.delete(id); else t.due = real.now() + t.ms; t.fn(...t.args); };
const timer = every => (fn, ms = 0, ...args) => {
  if (typeof fn !== 'function') return real[every ? 'every' : 'once'](fn, ms, ...args);
  const t = { fn, args, ms: Math.max(0, +ms || 0), every, due: 0, now: 0 }; t.due = real.now() + t.ms; let id = 0; const run = () => tick(id, t)(); id = t.now = every ? real.every(run, t.ms) : real.once(run, t.ms); timers.set(id, t); return id;
};
const cancel = id => { const t = timers.get(id); real.clear(t ? t.now : id); timers.delete(id); };
function stop(id, t) { t.left = Math.max(0, t.due - real.now()); real.clear(t.now); t.now = 0; }
function start(id, t) {
  const run = tick(id, t); t.due = real.now() + t.left;
  t.now = real.once(() => { if (t.every) t.now = real.every(run, t.ms); run(); }, t.left);
}

if (G.document && !G.kakuekiHold) {
  G.setTimeout = timer(false); G.setInterval = timer(true); G.clearTimeout = G.clearInterval = cancel;
  if (real.frame) {
    G.requestAnimationFrame = fn => { const id = real.frame(t => { if (!frames.delete(id)) return; fn(t); }); frames.set(id, { fn, now: id }); return id; };
    G.cancelAnimationFrame = id => { const f = frames.get(id); real.unframe(f ? f.now : id); frames.delete(id); };
  }
  // Players and sound systems made by any screen are noticed when they're first used.
  const M = G.HTMLMediaElement?.prototype, play = M?.play; if (play) M.play = function () { media.add(this); return play.call(this); };
  for (const k of ['AudioContext', 'webkitAudioContext']) if (G[k]) G[k] = class extends G[k] { constructor(...a) { super(...a); contexts.add(this); } };
}

// Returns what starts everything again. The kk-hold event tells a screen that has something of its own to stop, such as a recording in progress.
export function hold() {
  if (held) { held.deep++; return once(release); }
  const from = Date.now(), h = held = { deep: 1, from, timers: [...timers], frames: [...frames], media: [], contexts: [], moving: [] };
  h.timers.forEach(([id, t]) => stop(id, t)); h.frames.forEach(([, f]) => real.unframe(f.now));
  for (const m of media) if (m.paused || m.ended) media.delete(m); else { h.media.push(m); m.pause(); }
  for (const c of contexts) if (c.state === 'closed') contexts.delete(c); else if (c.state === 'running' && !(G.OfflineAudioContext && c instanceof G.OfflineAudioContext)) { h.contexts.push(c); c.suspend().catch(() => {}); }
  for (const a of G.document?.getAnimations?.() || []) if (a.playState === 'running') { h.moving.push(a); a.pause(); }
  G.dispatchEvent?.(new CustomEvent('kk-hold', { detail: true })); return once(release);
}
const once = f => { let did = false; return () => { if (!did) { did = true; f(); } }; };
function release() {
  const h = held; if (!h || --h.deep) return; held = null; total += Date.now() - h.from;
  h.moving.forEach(a => { try { if (a.playState === 'paused') a.play(); } catch {} }); // its element may be gone
  h.contexts.forEach(c => c.state !== 'closed' && c.resume().catch(() => {})); h.media.forEach(m => m.play().catch(() => {}));
  for (const [id, f] of h.frames) if (frames.get(id) === f) f.now = real.frame(t => { if (frames.delete(id)) f.fn(t); });
  h.timers.filter(([id, t]) => timers.get(id) === t).sort(([, a], [, b]) => a.left - b.left).forEach(([id, t]) => start(id, t));
  G.dispatchEvent?.(new CustomEvent('kk-hold', { detail: false }));
}
export const holding = () => !!held;
// For a screen that counts time with Date.now(): how many milliseconds have been spent on hold since the page opened.
export const heldFor = () => total + (held ? Date.now() - held.from : 0);
if (G.document) G.kakuekiHold = true;
