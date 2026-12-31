// Finds where someone belongs in the course. It assumes knowledge fades along the line: solid up to some stop, shaky around it, new after it.
// It starts from what the learner's own memory cards predict, then asks whichever question would settle the matter fastest.
export const LINE_ORDER = ['KANA', 'N5', 'N4', 'N3', 'N2', 'N1'];
export const stopsOf = content => LINE_ORDER.flatMap(l => content.stations.filter(s => s.line === l));
const know = (stop, at) => .03 + .92 / (1 + Math.exp((stop - at + .5) / 1.6)); // chance of knowing something at `stop` when your edge is `at`
const recall = (s, days) => Math.pow(1 + 19 / 81 * Math.max(0, days) / s, -.5);
const norm = a => { const m = Math.max(...a), p = a.map(x => Math.exp(x - m)), t = p.reduce((x, y) => x + y, 0); return p.map(x => x / t); };

export function begin(stops, cardOf, now = Date.now()) {
  // Without evidence, earlier is a little likelier: starting too easy costs minutes, starting too hard costs the learner.
  const log = Array.from({ length: stops.length + 1 }, (_, at) => -at / 90);
  let history = false;
  stops.forEach((s, i) => {
    let yes = 0, seen = 0; for (const id of s.items) { const c = cardOf(id); if (c) { seen++; if (c.rating > 1) yes += recall(c.s, (now - c.last) / 86400000); } }
    if (!seen) return; history = true; const w = 3 * seen / s.items.length, k = yes / seen; // a whole stop counts as about three answers
    for (let at = 0; at < log.length; at++) { const p = know(i, at); log[at] += w * (k * Math.log(p) + (1 - k) * Math.log(1 - p)); }
  });
  return { stops, log, history, asked: [], used: new Set() };
}
// result: 'right', 'wrong' or 'unsure'. A right answer may be a lucky one in four.
const like = (p, r) => r === 'right' ? p + (1 - p) * .25 : (1 - p) * .75;
export const belief = m => norm(m.log);
export function answer(m, stop, id, result) { m.log = m.log.map((x, at) => x + Math.log(like(know(stop, at), result))); m.asked.push({ stop, id, result }); m.used.add(id); return m; }
export function nextStopToAsk(m) {
  const P = belief(m), H = a => -a.reduce((t, p) => t + (p > 1e-12 ? p * Math.log(p) : 0), 0), times = i => m.asked.filter(a => a.stop === i).length; let best = null;
  for (let i = 0; i < m.stops.length; i++) {
    if (times(i) >= 3 || m.stops[i].items.every(id => m.used.has(id))) continue;
    let after = 0; for (const r of ['right', 'wrong']) { const j = P.map((p, at) => p * like(know(i, at), r)), t = j.reduce((a, b) => a + b, 0); if (t > 0) after += t * H(j.map(x => x / t)); }
    after += times(i) * .02; if (!best || after < best[0]) best = [after, i];
  }
  return best?.[1] ?? null;
}
export function verdict(m) {
  const P = belief(m); let sum = 0, at = 0; for (; at < P.length - 1; at++) { sum += P[at]; if (sum >= .45) break; }
  const near = P.reduce((t, p, i) => t + (Math.abs(i - at) <= 2 ? p : 0), 0); // Never skip a stop on luck alone: something before it must have been answered right, or remembered from earlier study.
  if (at < 4 && !m.history && !m.asked.some(a => a.result === 'right' && a.stop < at)) at = 0;
  return { at: Math.min(at, m.stops.length - 1), sure: near };
}
export const settled = (m, min = 8, max = 25) => m.asked.length >= max || (m.asked.length >= min && verdict(m).sure >= .78);
