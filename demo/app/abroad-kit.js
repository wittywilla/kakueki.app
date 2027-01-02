// Short ways to write the quests about visiting and living in Japan. Each quest has several parts. A part has its own level, place and stamp, and can be opened on its own.
export const MADE_UP = 'Everything here is made up. Please don\'t use your own details.';
export const yes = (jp, en, v = 1) => ({ jp, en, v, tone: 'good' });
export const hmm = (jp, en, note, v = 1) => ({ jp, en, v, tone: 'okay', note });
export const no = (jp, en, note, v = 0) => ({ jp, en, v, tone: 'oops', note });
// A form is always filled in for somebody made up.
export const form = (s, prompt, facts, rows) => s.form({ prompt, facts: [MADE_UP, ...facts], rows });
// part: { about, level, room, npc, scene: what's going on, end: [Japanese, English, Mike's mood, text], how, art, play }
export function quest(id, icon, title, en, place, parts) {
  const keys = Object.keys(parts), first = parts[keys[0]];
  return { id, icon, title, en, place, scene: first.room, level: Math.min(...keys.map(k => 6 - (+parts[k].level[1] || 5))), home: '#/abroad/' + id.slice(2), parts, endings: Object.fromEntries(keys.map(k => [k, parts[k].end])),
    async play(s) { const keys = Object.keys(parts), k = parts[s.theme] ? s.theme : keys.length > 1 ? s.vary(id, keys) : keys[0], p = parts[k]; await s.setup(p.scene, p.room, p.npc, p.level); await p.play(s); return k; } };
}

// Adds parts from another file: { 'v-hotel': { first: part(…) } }.
export function more(quests, extra) { for (const q of quests) { Object.assign(q.parts, extra[q.id]); for (const [k, p] of Object.entries(q.parts)) q.endings[k] = p.end; q.level = Math.min(...Object.values(q.parts).map(p => 6 - (+p.level[1] || 5))); } return quests; }

// A part can also be written as a list of steps, played from top to bottom. Punctuation gets its own spaces here, so lines stay easy to read and write.
export const sp = t => t.replace(/([、。？！「」（）・：〜※])/g, ' $1 ').replace(/\s+/g, ' ').trim();
const opt = o => ({ ...o, jp: sp(o.jp) }), pair = l => l.map((x, i) => (i % 2 ? x : sp(x)));
export const say = (who, jp, en) => s => s.say(who, sp(jp), en);
export const ask = (q, ...os) => s => s.choose(q, os.map(opt));
// gap: the sentence has ＿＿ in it, and the first answer is the right one. after: 'English|why'
export const gap = (q, text, os, after) => s => s.blank(q, sp(text), os.map(sp), sp(os[0]), after);
// rows: [label, English, right answer, …wrong ones]
export const fillIn = (prompt, facts, ...rows) => s => form(s, prompt, facts, rows.map(([ja, en, ...os]) => [sp(ja), en, s.shuffle(os.map(sp)), sp(os[0])]));
export const readIt = (kind, from, title, lines, ...asks) => s => s.letter({ kind, from: from && pair(from), title: pair(title), lines: lines.map(pair), asks: asks.map(([q, os, why]) => [q, os.map(o => (Array.isArray(o) ? pair(o) : [o])), why]) });
export const order = (prompt, steps, why) => s => s.steps({ prompt, steps: steps.map(pair), why });
export const hear = (prompt, who, jp, en, answer) => s => s.number({ prompt, line: [who, sp(jp), en], answer });
// One of several small scenes, so a part isn't the same every time.
export const either = (...lists) => async s => { for (const f of s.pick(lists)) await f(s); };
// part('N5', 'hotel', 'bear', about, scene, how, [stamp pieces], [Japanese ending, English, mood, text], …steps)
export const part = (level, room, npc, about, scene, how, art, end, ...steps) => ({ level, room, npc, about, scene, how, art, end, play: async s => { for (const f of steps) await f(s); } });
