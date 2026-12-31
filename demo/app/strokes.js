// Judges handwriting stroke by stroke against KanjiVG-style paths, in a 109 by 109 square.
export const BOX = 109, N = 24;
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export function resample(pts, n = N) {
  if (pts.length < 2) return Array.from({ length: n }, () => [...pts[0]]);
  const at = [0]; for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + gap(pts[i], pts[i - 1]));
  const total = at.at(-1); let i = 1;
  return Array.from({ length: n }, (_, k) => {
    const want = total * k / (n - 1); while (i < pts.length - 1 && at[i] < want) i++;
    const span = at[i] - at[i - 1], t = span ? (want - at[i - 1]) / span : 0;
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
  });
}
// Stroke paths use only move and cubic curve commands, absolute or relative.
export function pathPoints(d) {
  const tok = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)(?:e-?\d+)?/g) || [], out = []; let i = 0, cmd = '', x = 0, y = 0, cx = 0, cy = 0;
  const num = () => { const v = +tok[i++]; if (!Number.isFinite(v)) throw new Error('Unreadable stroke path: ' + d); return v; };
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++];
    const rel = cmd === cmd.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = cmd.toUpperCase();
    if (C === 'M') { x = ox + num(); y = oy + num(); cx = x; cy = y; out.push([x, y]); continue; }
    if (C !== 'C' && C !== 'S') throw new Error('Unsupported path command ' + cmd);
    const a = C === 'C' ? [ox + num(), oy + num()] : [2 * x - cx, 2 * y - cy], b = [ox + num(), oy + num()], e = [ox + num(), oy + num()];
    for (let k = 1; k <= 16; k++) { const t = k / 16, u = 1 - t; out.push([0, 1].map(j => u ** 3 * [x, y][j] + 3 * u * u * t * a[j] + 3 * u * t * t * b[j] + t ** 3 * e[j])); }
    [cx, cy] = b; [x, y] = e;
  }
  return out;
}
export const lengthOf = p => p.reduce((a, q, i) => a + (i ? gap(q, p[i - 1]) : 0), 0);
const apart = (a, b) => a.reduce((s, p, i) => s + gap(p, b[i]), 0) / a.length;
const centred = p => { const c = [0, 1].map(j => p.reduce((a, q) => a + q[j], 0) / p.length); return p.map(q => [q[0] - c[0], q[1] - c[1]]); };
const back = p => [...p].reverse();
const near = (u, e) => Math.min(apart(u, e), apart(u, back(e)));

// How far a stroke may sit from its place, in units of the 109 square: on average along it, where it starts, and where it ends.
export const PLACE = { trace: { mean: 9, start: 12, end: 13 }, dots: { mean: 10, start: 11, end: 15 }, memory: { mean: 9, start: 13, end: 14 } };
const way = ([dx, dy]) => [Math.abs(dy) > 5 && (dy > 0 ? 'low' : 'high'), Math.abs(dx) > 5 && (dx > 0 ? 'far right' : 'far left')].filter(Boolean).join(' and too ');
// Why one stroke is wrong, or ok. `model` holds the resampled model strokes, `i` the one expected now.
export function judge(u, model, i, { place = PLACE.trace } = {}) {
  const e = model[i], d = near(u, e), len = lengthOf(e); let best = i, bd = d;
  model.forEach((m, j) => { const x = near(u, m); if (x < bd) { bd = x; best = j; } });
  if (best !== i && bd < 14 && d > 5 && d > bd * 1.5) return { ok: false, why: 'order', drew: best };
  const cu = centred(u), ce = centred(e), fwd = apart(cu, ce), rev = apart(cu, back(ce)), shape = Math.min(11, 3 + len * .14);
  if (rev < fwd * .8 && rev < shape * 1.3) return { ok: false, why: 'direction' };
  const ratio = lengthOf(resample(u, 6)) / lengthOf(resample(e, 6)); // Few points, so a shaky pen does not count as extra length.
  if (len > 15 && (ratio < .6 || ratio > 1.8)) return { ok: false, why: ratio < 1 ? 'short' : 'long' };
  if (fwd > shape) return { ok: false, why: 'shape' };
  const off = k => [u.at(k)[0] - e.at(k)[0], u.at(k)[1] - e.at(k)[1]], a = off(0), b = off(-1), mean = [0, 1].map(k => u.reduce((t, p, n) => t + p[k] - e[n][k], 0) / u.length);
  if (apart(u, e) > place.mean) return { ok: false, why: 'position', where: way(mean) };
  if (Math.hypot(...a) > place.start) return { ok: false, why: 'start', where: way(a) };
  if (Math.hypot(...b) > place.end) return { ok: false, why: 'end', where: way(b) };
  return { ok: true };
}
// Whether two strokes properly cross, each running on at least `past` either side of the crossing.
function crosses(a, b, past) {
  const side = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), la = lengthOf(a) / (a.length - 1), lb = lengthOf(b) / (b.length - 1);
  for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) if (side(a[i - 1], a[i], b[j - 1]) * side(a[i - 1], a[i], b[j]) < 0 && side(b[j - 1], b[j], a[i - 1]) * side(b[j - 1], b[j], a[i]) < 0 && Math.min((i - .5) * la, (a.length - i - .5) * la, (j - .5) * lb, (b.length - j - .5) * lb) >= past) return true;
  return false;
}
const closest = (a, b) => Math.min(...a.map(p => Math.min(...b.map(q => gap(p, q)))));
// Strokes that should cross and don't, or do and shouldn't. It's what tells 刀 from 力 and 田 from 由.
function meetings(us, model) {
  const out = [];
  for (let j = 1; j < model.length; j++) for (let i = 0; i < j; i++) {
    if (crosses(model[i], model[j], 12)) { if (!crosses(us[i], us[j], 1)) out.push({ why: 'cross', at: j, with: i }); }
    else if (closest(model[i], model[j]) > 10 && crosses(us[i], us[j], 4)) out.push({ why: 'apart', at: j, with: i });
  }
  return out;
}
// Forgives writing a little small, large or off centre, but only a little.
function align(strokes, model) {
  const box = s => { const p = s.flat(), xs = p.map(q => q[0]), ys = p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const a = box(strokes), b = box(model), clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v)), size = r => Math.max(r[2] - r[0], r[3] - r[1], 1);
  const k = clamp(size(b) / size(a), .75, 1.35), mid = r => [(r[0] + r[2]) / 2, (r[1] + r[3]) / 2], ma = mid(a), mb = mid(b), shift = [0, 1].map(j => clamp(mb[j] - ma[j], -12, 12));
  return strokes.map(s => s.map(p => [0, 1].map(j => (p[j] - ma[j]) * k + ma[j] + shift[j])));
}
// Marks a whole character written from memory. Returns every fault, in the order the strokes were drawn.
export function mark(drawn, model) {
  const us = align(drawn.map(s => resample(s)), model), faults = [];
  if (us.length !== model.length) {
    const hit = new Set(us.map(u => { let b = -1, bd = 14; model.forEach((m, j) => { const x = near(u, m); if (x < bd) { bd = x; b = j; } }); return b; }));
    faults.push({ why: 'count', drew: us.length, need: model.length, missing: us.length < model.length ? model.map((_, j) => j).filter(j => !hit.has(j)) : [] });
    return { ok: false, faults };
  }
  us.forEach((u, i) => { const r = judge(u, model, i, { place: PLACE.memory }); if (!r.ok) faults.push({ ...r, at: i }); });
  if (!faults.length) faults.push(...meetings(us, model));
  return { ok: !faults.length, faults };
}
export function explain(f) {
  const n = f.at + 1;
  if (f.why === 'count') return `You used ${f.drew} stroke${f.drew === 1 ? '' : 's'}. It should be ${f.need}.` + (f.missing.length ? ` Look at stroke ${f.missing.map(j => j + 1).join(' and ')}.` : '');
  return { order: `Stroke ${n} should have come next, but you drew stroke ${f.drew + 1}.`, direction: `Stroke ${n} goes the other way.`, short: `Stroke ${n} is too short.`, long: `Stroke ${n} is too long.`, shape: `Stroke ${n} has the wrong shape.`, position: `Stroke ${n} is ${f.where ? `too ${f.where}` : 'out of place'}.`, start: `Stroke ${n} starts ${f.where ? `too ${f.where}` : 'in the wrong place'}.`, end: `Stroke ${n} ends ${f.where ? `too ${f.where}` : 'in the wrong place'}.`, cross: `Stroke ${n} should cross stroke ${f.with + 1}.`, apart: `Stroke ${n} shouldn't cross stroke ${f.with + 1}.` }[f.why];
}
// ---- Guidance that fades ----
// Where a stroke starts and ends, in words, for people who can't see the drawing.
const spot = ([x, y]) => { const v = y < BOX / 3 ? 'top' : y > BOX * 2 / 3 ? 'bottom' : 'middle', w = x < BOX / 3 ? 'left' : x > BOX * 2 / 3 ? 'right' : ''; return v === 'middle' ? w || 'middle' : (v + ' ' + w).trim(); };
export function describe(p) {
  const a = p[0], b = p.at(-1), from = spot(a), to = spot(b), dx = b[0] - a[0], dy = b[1] - a[1], ax = Math.abs(dx), ay = Math.abs(dy);
  const way = [ay * 2.5 > ax && (dy > 0 ? 'down' : 'up'), ax * 2.5 > ay && (dx > 0 ? 'right' : 'left')].filter(Boolean).join(' and ');
  return `${from === to ? `Stays near the ${from}` : `From ${from} to ${to}`}, heading ${way}`;
}
// Three possible next strokes: the right one, plus later strokes or the right one drawn backwards.
export function choicesFor(model, i, rnd = Math.random) {
  const later = model.map((_, j) => j).filter(j => j > i).sort(() => rnd() - .5).slice(0, 2), out = [{ stroke: i, back: false }, ...later.map(j => ({ stroke: j, back: false }))];
  if (out.length < 3) out.push({ stroke: i, back: true });
  return out.sort(() => rnd() - .5);
}
// Everything that went wrong, in a sentence or three. Two strokes that changed places are one mistake, not two.
export function explainAll(faults) {
  const said = new Set(), out = [];
  for (const f of faults) {
    if (said.has(f)) continue; const twin = f.why === 'order' && faults.find(g => g !== f && g.why === 'order' && g.at === f.drew && g.drew === f.at);
    if (twin) { said.add(twin); out.push(`You swapped strokes ${Math.min(f.at, f.drew) + 1} and ${Math.max(f.at, f.drew) + 1}.`); } else out.push(explain(f));
  }
  return out.slice(0, 3).join(' ') + (out.length > 3 ? ` There ${out.length === 4 ? 'is 1 more' : `are ${out.length - 3} more`} to fix, too.` : '');
}
export const STAGES = ['Follow along', 'Trace it', 'Start dots only', 'From memory'];
export const MASTERED = 2;
// A clean go moves on a stage; three slips, or one mistake from memory, bring a little help back.
export function advance({ stage = 0, clean = 0, tries = 0 } = {}, slips) {
  tries++;
  if (stage === 3) return slips ? { stage: 2, clean: 0, tries } : { stage: 3, clean: Math.min(99, clean + 1), tries };
  return { stage: slips === 0 ? stage + 1 : slips >= 3 ? Math.max(0, stage - 1) : stage, clean: 0, tries };
}
// Extra goes at a character whose strokes keep going wrong. `weak` is how many strokes needed showing again this time. Clean goes work them off.
export const RETEACH = 2; // misses on one stroke before it's shown again
export const extraGoes = (left, weak, slips) => (weak ? Math.max(left, Math.min(4, 1 + weak)) : slips ? left : Math.max(0, left - 1));
