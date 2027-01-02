// Passengers who stretch their legs while the train stands at the platform. Each keeps their own time, and all of them are back in their seats before it leaves.
const trips = new WeakMap(), nap = ms => new Promise(r => setTimeout(r, ms));
const where = el => { const t = getComputedStyle(el).transform; return t === 'none' ? 0 : new DOMMatrixReadOnly(t).e; };
// Everyone who can walk, one group for each car. A group is the same passenger behind each of that car's windows.
const groups = train => [...train.querySelectorAll('.car')].map(c => [...c.querySelectorAll('.walker')]).filter(g => g.length);
function walk(g, to, ms) {
  const from = where(g[0]), steps = Math.max(1, Math.round(ms / 260)), lift = Math.min(2.4, Math.abs(to - from) / 6);
  // A little bob for each step.
  const path = Array.from({ length: steps * 2 + 1 }, (_, i) => ({ transform: `translate(${(from + (to - from) * i / steps / 2).toFixed(1)}px,${i % 2 ? -lift : 0}px)` }));
  return Promise.all(g.map(el => { el.getAnimations().forEach(a => a.cancel()); el.style.transform = `translate(${to}px,0)`; return el.animate(path, { duration: ms, easing: 'linear' }).finished.catch(() => {}); }));
}
export function stroll(train, still = () => false) {
  if (still() || trips.has(train)) return; const trip = { on: true }; trips.set(train, trip);
  groups(train).forEach(async (g, i) => {
    const { from, to } = g[0].dataset, a = +from, b = +to; await nap(700 + i * 900 + Math.random() * 1800);
    while (trip.on) {
      // Out of sight or in another tab, they wait.
      if (document.hidden || g[0].getBoundingClientRect().bottom < -200) { await nap(1500); continue; }
      const now = where(g[0]), next = Math.abs(now) > 20 && Math.random() < .45 ? 0 : a + Math.random() * (b - a), far = Math.abs(next - now);
      if (far > 14) await walk(g, next, far * (30 + Math.random() * 16));
      if (trip.on) await nap(1400 + Math.random() * 4600);
    }
  });
}
export async function sitDown(train) {
  const trip = trips.get(train); if (!trip) return; trip.on = false; trips.delete(train);
  await Promise.all(groups(train).map((g, i) => { const far = Math.abs(where(g[0])); return far < 1 ? 0 : walk(g, 0, Math.min(1100, 380 + far * 5 + i * 60)); }));
}
