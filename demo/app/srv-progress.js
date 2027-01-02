import { recall } from './srv-fsrs.js';
import { LEVELS, REFERENCE } from './srv-content.js';
const DAY = 86400000;

// learned  = introduced and answered at least once
// retained = expected number you would still recall now (sum of predicted recall; a fresh miss counts as 0)
// The JLPT tests recognition only, so its figures use the "recognise" skill. Production is reported separately.
export function progress(content, cards, now) {
  const rec = new Map(), prod = new Map();
  for (const c of cards) (c.skill === 'recognise' ? rec : prod).set(c.item, c);
  const tally = list => {
    let learned = 0, retained = 0, strong = 0, produce = 0;
    for (const i of list) {
      const c = rec.get(i.id); if (!c) continue;
      learned++;
      if (c.rating > 1) { retained += recall(c.s, (now - c.last) / DAY); if (c.s >= 21) strong++; }
      const p = prod.get(i.id); if (p && p.rating > 1) produce += recall(p.s, (now - p.last) / DAY);
    }
    return { learned, retained, strong, produce, bundled: list.length };
  };
  const groups = new Map();
  for (const i of content.items) {
    if (i.own) continue; // an owner's own words aren't part of what a level covers
    const key = i.kind === 'kana' ? i.script : `${i.level}/${i.kind}`;
    if (!groups.has(key)) groups.set(key, []); groups.get(key).push(i);
  }
  const levels = {};
  for (const l of LEVELS) {
    const parts = {};
    for (const kind of ['vocab', 'kanji', 'grammar']) {
      const t = tally(groups.get(`${l}/${kind}`) || []);
      // Measure against the whole level, not only what the app ships, unless a full list was imported.
      t.total = content.complete[l]?.[kind] ? t.bundled : Math.max(t.bundled, REFERENCE[kind][l]);
      parts[kind] = t;
    }
    const weight = { vocab: 0.4, kanji: 0.25, grammar: 0.35 };
    const mix = f => Object.entries(weight).reduce((a, [k, w]) => a + w * parts[k][f] / parts[k].total, 0);
    levels[l] = { ...parts, learned: mix('learned'), retained: mix('retained') };
  }
  const other = {};
  for (const [k, key] of [['hiragana', 'hiragana'], ['katakana', 'katakana'], ['ekimae', 'EK/phrase'], ['tokyo', 'TK/phrase']]) { other[k] = tally(groups.get(key) || []); other[k].total = other[k].bundled; }
  return { levels, other };
}
