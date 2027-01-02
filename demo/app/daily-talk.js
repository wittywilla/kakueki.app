// A short way to write a visit. A turn is [who, Japanese, English], a choice { q, o: [[Japanese, English, tone, note?, reply?]] }, a gap { b, x, o: [answer, ...others], n }, or a function that does something with the hands.
// Gives back how many things went a little wrong. Nothing is ever taken away for it: it only steers the ending.
import { lastQuestion } from './daily-levels.js';
export const G = 'good', K = 'okay', X = 'oops';
export async function run(s, turns) {
  let off = 0;
  for (const t of turns) {
    if (!t) continue;
    if (typeof t === 'function') { const r = await t(s); off += r === false ? 1 : typeof r === 'number' ? Math.min(r, 2) / 2 : 0; }
    else if (Array.isArray(t)) await s.say(...t);
    else if (t.q) { const i = await s.choose(t.q, t.o.map(([jp, en, tone, note], v) => ({ jp, en, tone, note, v }))), [, , tone, , reply] = t.o[i]; off += { good: 0, okay: .5, oops: 1 }[tone]; if (reply) await s.say(...reply); }
    else if (!await s.blank(t.b, t.x, t.o, t.o[0], t.n)) off += 1;
  }
  return off;
}
// The other two things someone could pick, from a longer list.
export const two = (s, all, not) => s.shuffle(all.filter(x => x !== not)).slice(0, 2);
// A whole visit from a list of jobs: { key: { k: picture, ja, en, level, ends: { key: [Japanese, English, mood, text] }, play } }. The menu, the endings and the links all come from that one list.
// A job with a `topic` can be hidden by a parent: no menu row, no stamp and no link. scenes.js sets the answer, so scripts and tests see everything.
export const topics = { shown: () => true };
export const visit = ({ jobs, prompt, ...q }) => { const open = () => Object.entries(jobs).filter(([, j]) => !j.topic || topics.shown(j.topic)); return { level: 1, ...q, get endings() { return Object.assign({}, ...open().map(([, j]) => j.ends)); }, async play(s) { const end = await jobs[await s.menu({ key: q.id, prompt, list: open().map(([v, { k, ja, en, level }]) => ({ v, k, ja, en, level })) })].play(s); await lastQuestion(s, q.id); return end; } }; };
// Ways to answer that come up all day long.
export const thanks = (q = 'What do you say?') => ({ q, o: [['ありがとうございます 。', 'Thank you.', G], ['どうも 。', 'Thanks.', G], ['ごめんなさい 。', "I'm sorry.", X, 'There\'s nothing to be sorry about. ありがとうございます is all you need.']] });
export const CLERKS = ['shiba', 'cat', 'otter', 'fox', 'sheep', 'elephant', 'hedgehog', 'bear'];
