// One calm clock for anything timed. It imports nothing and makeClock touches no page, so it can be tested by itself.
const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
export const clockText = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = s / 3600 | 0, m = (s / 60 | 0) % 60; return `${h ? h + ':' + String(m).padStart(2, '0') : m}:${String(s % 60).padStart(2, '0')}`; };
export const timeWords = ms => { const s = Math.round(ms / 1000); return s < 60 ? plural(s, 'second') : plural(Math.round(s / 60), 'minute'); };
// All times are in milliseconds.
// limit: how long there is, or null to only count up. factor: 1, 1.5 or 2 for extra time. used: time already spent.
// gap: a longer wait than this between two looks means the device slept. It isn't counted, and onGap(ms) hears about it. Infinity counts everything.
// say(text, left) gets a few reminders, and only the latest when several pass at once. marks: when they come, as time left.
export function makeClock({ limit = null, factor = 1, used = 0, now = () => performance.now(), gap = 2000, every = 1000, marks, onTick, onEnd, onGap, say, tick = setInterval, untick = clearInterval } = {}) {
  let spent = used, last = null, beat = null, over = false; const holds = new Set(), full = () => (limit === null ? null : limit * factor), left = () => (limit === null ? null : Math.max(0, full() - spent));
  const due = () => (marks || (full() >= 600000 ? [full() / 2, 300000, 60000] : [full() / 2, 30000, 10000])).filter(m => m < full()), said = new Set(limit === null ? [] : due().filter(m => full() - used <= m));
  const count = () => { if (last === null) return; const t = now(), d = t - last; last = t; if (d > gap) onGap?.(d); else if (d > 0) spent += d; };
  const check = () => {
    if (limit === null || over) return; if (left() <= 0) { over = true; onEnd?.(); return; }
    const passed = due().filter(m => left() <= m && !said.has(m)); passed.forEach(m => said.add(m)); if (passed.length) say?.(Math.min(...passed) === full() / 2 ? 'Half the time is left.' : `${timeWords(Math.min(...passed))} left.`, left());
  };
  const look = () => { count(); onTick?.(spent, left()); check(); };
  return {
    start() { if (beat === null) { last = holds.size ? null : now(); beat = tick(look, every); look(); } }, stop() { count(); last = null; if (beat !== null) untick(beat); beat = null; },
    hold(name) { count(); last = null; holds.add(name); }, release(name) { if (holds.delete(name) && !holds.size && beat !== null) last = now(); }, // holds can overlap: it runs again when the last one goes
    set(ms) { spent = ms; if (last !== null) last = now(); if (limit !== null && left() > 0) over = false; look(); }, // when a server knows better
    setLimit(ms) { limit = ms; over = false; said.clear(); if (ms !== null) due().filter(m => left() <= m).forEach(m => said.add(m)); }, // when the target changes on the way. null only counts up
    used: () => { count(); return spent; }, left: () => { count(); return left(); }, limit: full, get over() { return over; }, get held() { return holds.size > 0; },
  };
}
// The clock on the page: a button that hides or shows the time. h is core.js's. The choice is kept on this device. It's never read out by itself; reminders are for that.
export function clockFace(h, name = 'time left') {
  const time = h('span', { 'aria-hidden': 'true' }), el = h('button.clock', { type: 'button' }, time); let hidden = false, text = ''; try { hidden = localStorage.getItem('kk-clock') === 'hidden'; } catch {}
  const draw = () => { time.textContent = hidden ? 'Show time' : text; el.setAttribute('aria-label', hidden ? `Show the ${name}` : `${text} ${name}. Hide it`); };
  el.onclick = () => { hidden = !hidden; try { localStorage.setItem('kk-clock', hidden ? 'hidden' : 'shown'); } catch {} draw(); }; draw();
  return { el, show(t) { if (t !== text) { text = t; draw(); } } };
}
