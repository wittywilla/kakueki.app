// A stop's number changes when another is added before it, so its stamp goes by the line and the name instead.
export const stopKey = s => (s.own ? `own:${s.own}` : `${s.line}:${s.name.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 80)}`);

// Who has earned what. The server and the phone app both decide it here, from what's already been saved, so nobody can give themselves a stamp.
// facts: what one learner has done. Each is a function, asked only when a rule needs it.
//   scenes() -> [{ id, ending, last }]   journeys() -> [{ id, last }]   days() -> ['2027-01-01']   exams() -> [{ level, ts, result }]   writing() -> [{ item, stage, ts }]
//   met() -> Map of item -> when it was first met
// have: the ids they already hold. They're never looked at again, so a stamp can't be lost when a rule changes.
// Gives back [{ id, ts }], oldest first.
export function earned(list, facts, have, content, now = Date.now()) {
  const memo = {}, get = k => (memo[k] ??= facts[k]()), noon = d => Math.min(now, Date.parse(d + 'T12:00:00Z')), out = new Map(), held = id => have.has(id) || out.has(id);
  const scenes = () => (memo.byScene ??= get('scenes').reduce((m, r) => { const l = m.get(r.id); if (l) l.push(r); else m.set(r.id, [r]); return m; }, new Map())), stories = () => (memo.byStory ??= new Map(get('journeys').map(r => [r.id, r]))), first = rows => (rows.length ? Math.min(...rows.map(r => r.last || now)) : null);
  const stops = memo.stops = new Map(content.stations.map(s => [stopKey(s), s])), RANK = ['finish', 'pass', 'top'], days = () => (memo.sorted ??= [...get('days')].sort());
  const nth = (values, n) => (values.length >= n ? [...values].sort((a, b) => a - b)[n - 1] : null);
  const WHEN = {
    scene: e => first((scenes().get(e.id) || []).filter(r => e.ending === undefined || r.ending === e.ending)), any: e => first(e.of.flatMap(id => scenes().get(id) || [])), all: e => { const each = e.of.map(id => first(scenes().get(id) || [])); return each.length && each.every(t => t !== null) ? Math.max(...each) : null; }, story: e => { const r = stories().get(e.id); return r ? r.last || now : null; },
    // A season or a whole series. n is how many episodes are planned, and nothing is earned while any of them is still to come.
    season: e => (e.of.length === e.n ? WHEN.all(e) : null),
    met: e => { const met = get('met'); return e.of.length && e.of.every(i => met.has(i)) ? Math.max(...e.of.map(i => met.get(i))) : null; },
    stop: e => { const s = stops.get(e.id); if (!s?.items.length) return null; const met = get('met'); return s.items.every(i => met.has(i)) ? Math.max(...s.items.map(i => met.get(i))) : null; },
    line: e => { const own = content.stations.filter(s => s.line === e.id && !s.own); return own.length && own.every(s => held('stop:' + stopKey(s))) ? Math.max(...own.map(s => out.get('stop:' + stopKey(s)) ?? have.get('stop:' + stopKey(s)))) : null; },
    days: e => (days().length >= e.n ? noon(days()[e.n - 1]) : null), date: e => { const d = days().find(x => (e.on.length === 5 ? x.slice(5) : x) === e.on); return d ? noon(d) : null; },
    words: e => nth(memo.words ??= [...get('met')].filter(([i]) => !i.startsWith('pl:')).map(([, ts]) => ts), e.n), writing: e => { const want = content.items.filter(i => i.kind === 'kana' && i.script === e.set), done = new Map(get('writing').filter(w => w.stage >= 3).map(w => [w.item, w.ts])); return want.length && want.every(i => done.has(i.id)) ? Math.max(...want.map(i => done.get(i.id))) : null; },
    exam: e => { const r = get('exams').filter(x => x.level === e.level && !x.result.graded && (e.result === 'done' || x.result.estimate?.pass === true)); return r.length ? Math.min(...r.map(x => x.ts)) : null; }, graded: e => { const r = get('exams').filter(x => x.level === e.level && RANK.indexOf(x.result.graded?.stamp) >= RANK.indexOf(e.stamp)); return r.length ? Math.min(...r.map(x => x.ts)) : null; }, hand: () => null,
  };
  // Lines come after stops, because they're made of them.
  for (const s of [...list].sort((a, b) => (a.earn.when === 'line') - (b.earn.when === 'line'))) { if (held(s.id)) continue; const ts = WHEN[s.earn.when]?.(s.earn); if (ts !== null && ts !== undefined) out.set(s.id, Math.min(now, Math.round(ts))); }
  return [...out].map(([id, ts]) => ({ id, ts })).sort((a, b) => a.ts - b.ts);
}
