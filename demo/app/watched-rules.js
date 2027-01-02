// What's kept about watching anime, and which of two devices is right. The page, the server and the phone app all use this.
// A row is { id, what, v, ts }. what is 'seen' (v: true or false) or 'place' (v: where it was left, or null). Each is its own choice, and the newest one wins.
const ID = /^[a-z0-9][a-z0-9-]{0,79}$/, int = (v, hi) => Number.isInteger(v) && v >= 0 && v <= hi, thing = v => !!v && typeof v === 'object' && !Array.isArray(v);
export const MOST_WATCHED = 10000, AT_ONCE = 2000;
// A place, with only the parts that belong in one. s and i: the scene and the step. far: the furthest scene. pct: how much of it has been watched. answers: what was said right so far.
export function placeOf(v) {
  if (!thing(v) || !int(v.s, 999) || !int(v.i, 999) || !thing(v.answers) || Object.keys(v.answers).length > 99) return null;
  const answers = {}; for (const [k, a] of Object.entries(v.answers)) { if (!/^\d{1,3}$/.test(k) || typeof a !== 'boolean') return null; answers[k] = a; }
  return { s: v.s, i: v.i, far: int(v.far, 999) ? v.far : v.s, pct: int(v.pct, 100) ? v.pct : 0, answers, ...(typeof v.name === 'string' && v.name && { name: v.name.slice(0, 120) }) };
}
// The row as it may be saved, or null if it isn't one.
export function rowOf(r, now) {
  if (!thing(r) || typeof r.id !== 'string' || !ID.test(r.id) || !Number.isFinite(r.ts) || r.ts < 0) return null; const ts = Math.min(now, Math.round(r.ts));
  if (r.what === 'seen') return typeof r.v === 'boolean' ? { id: r.id, what: 'seen', v: r.v, ts } : null;
  if (r.what !== 'place') return null; const v = r.v === null ? null : placeOf(r.v); return r.v !== null && !v ? null : { id: r.id, what: 'place', v, ts };
}
// { 'a-n5-1': { seen: [true, ts], place: [null, ts] } }, which is how pages get it.
export function shape(rows) { const o = {}; for (const { id, what, v, ts } of rows) (o[id] ??= {})[what] = [v, ts]; return o; }
