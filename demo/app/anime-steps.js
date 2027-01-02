// Where skipping ahead in an episode has to stop. The story needs an answer, so nobody can jump over a question by accident.
const before = (a, b) => a.s < b.s || a.s === b.s && a.i < b.i;
// The first step from `from` up to, but not including, `to` that isQuestion says is still waiting for an answer. Scenes that `plays` leaves out are passed over.
export function firstQuestion(reel, from, to, isQuestion, plays = () => true) {
  for (let s = from.s; s < reel.length && s <= to.s; s++) { if (!plays(reel[s])) continue; for (let i = s === from.s ? from.i : 0; i < reel[s].steps.length && before({ s, i }, to); i++) if (isQuestion(reel[s].steps[i])) return { s, i }; }
  return null;
}
