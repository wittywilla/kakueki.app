// Starts and finishes Express challenges. The server and the phone app both run this, each with its own way of storing things, so the two can't drift apart.
// db: what one learner has. course: the version they're on. met(id). run(id), putRun(row), dropRun(row), runs(). best(scope), putBest(row). credit(key, points) and stamp(name) say whether that was new. tap(day): they studied today.
import { askOf, poolOf, draw, sound, decide, RUN_POINTS, RUNS_A_DAY, INPUTS, PACES } from './express-rules.js';
const KEEP = 2 * 86400000, OPEN = 6, fine = id => typeof id === 'string' && /^[\w-]{1,64}$/.test(id), newId = () => [...globalThis.crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');
const ghostOf = b => b && b.even !== null ? { final: b.final, even: b.even, par: b.par, splits: b.splits } : null;
const poolFor = (db, content, scope) => poolOf(scope, content, db.met, id => (content.course?.since?.[id] || 1) > db.course);

export function start(db, body, content, now, Fail) {
  const ask = askOf(body), pool = poolFor(db, content, ask.scope); if (!pool) throw new Fail(400, 'Finish this lesson once first. Then you can race it.');
  const questions = draw({ ...ask, pool, items: content.byId, content, met: db.met }), row = { id: newId(), scope: ask.scope, started: now, spec: { questions, input: ask.input, pace: ask.pace }, result: null };
  // Old runs are tidied away. One that was left open can still be sent in for two days.
  const old = db.runs().sort((a, b) => b.started - a.started); old.filter((r, n) => r.started < now - KEEP || (!r.result && old.slice(0, n).filter(x => !x.result).length >= OPEN)).forEach(db.dropRun);
  db.putRun(row); return { id: row.id, scope: row.scope, ...row.spec, ghost: ghostOf(db.best(row.scope)) };
}
export function finish(db, body, content, now, Fail) {
  if (!fine(body.id)) throw new Fail(400, 'That run can\'t be saved.'); const was = db.run(body.id); if (was?.result) return was.result; // sent twice, counted once
  let run = was && { scope: was.scope, started: was.started, ...was.spec };
  if (!run) { // drawn on a device that had no connection, or sent in late
    const r = body.run || {}, scope = String(r.scope || '').slice(0, 60), pool = poolFor(db, content, scope); if (!pool || !INPUTS.includes(r.input) || !PACES.includes(r.pace) || !sound(r.questions, { scope, pool, items: content.byId })) throw new Fail(410, 'This lesson has changed since that run, so it can\'t be saved. Your reviews are safe.');
    run = { scope, started: null, questions: r.questions, input: r.input, pace: r.pace };
  }
  if (!run.questions.every(q => content.byId.has(q.i) && (q.f === 'gap' || (q.o || []).every(o => content.byId.has(o))))) throw new Fail(410, 'This lesson has changed since that run, so it can\'t be saved. Your reviews are safe.');
  const d = decide(run, body, db.best(run.scope), content.byId, now); let points = 0; db.putBest(d.keep);
  for (const t of d.tiers) if (db.credit(`express:${run.scope}:${t.id}`, t.points)) points += t.points;
  if (db.tap(body.day)) for (let n = 1; n <= RUNS_A_DAY; n++) if (db.credit(`express:day:${body.day}:${n}`, RUN_POINTS)) { points += RUN_POINTS; break; }
  const result = { id: body.id, ...d.result, points, stamps: d.stamps.filter(s => db.stamp(s)), best: { tier: d.keep.tier, final: d.keep.final, even: d.keep.even } };
  db.putRun({ id: body.id, scope: run.scope, started: run.started ?? now, spec: null, result }); return result;
}
// For the map and the stop pages: the best tier and time for each lesson.
export const medals = rows => Object.fromEntries(rows.map(r => [r.scope, { tier: r.tier, final: r.final, even: r.even, runs: r.runs }]));
