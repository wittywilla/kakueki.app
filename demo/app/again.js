// Finds where a stop's own words turn up in everything else there is to read and hear, so they keep coming back in new sentences.
import { parseTokens } from './text.js';
import { MANGA } from './manga-data.js';
const made = new WeakMap(), N = l => 6 - +l[1];
// Every piece with the words in it: { id, kind, level, en, href, jp, has }.
export function pieces(content) {
  if (made.has(content)) return made.get(content);
  const sp = content.spoken || {}, words = list => { const has = new Set(); for (const s of list) if (s) for (const t of parseTokens(s)) if (!t.punct && !t.gloss) { has.add(t.lemma); has.add(t.surface); } return has; };
  const out = [
    ...MANGA.filter(m => !content.most || m.level >= content.most).map(m => ({ id: 's:' + m.id, kind: 'manga', level: N(m.level), en: m.en, href: '#/manga/' + m.id, jp: '漫', branch: !!m.pick, has: words([...m.panels, ...(m.pick?.options.flatMap(o => o.panels) || [])].flatMap(p => p.say.map(l => l[2]))) })),
    ...(sp.news || []).map(n => ({ id: 's:' + n.id, kind: 'news', level: N(n.level), en: n.en, href: '#/news/' + n.id, jp: '新', has: words(n.lines.map(l => l.jp)) })),
    ...(sp.briefs || []).map(b => ({ id: 's:' + b.id, kind: 'brief', level: N(b.level), en: b.en, href: '#/brief/' + b.id, jp: '短', stop: b.stop, has: words(b.lines.map(l => l.jp)) })),
    ...(sp.radio || []).map(t => ({ id: 's:' + t.id, kind: 'radio', level: N(t.level), en: t.en, href: '#/radio/' + t.id, jp: '聞', has: words(t.lines.map(l => l.jp)) })),
    ...(sp.talks || []).map(t => ({ id: 's:' + t.id, kind: 'talk', level: N(t.level), en: t.en, href: '#/talk/' + t.id, jp: '話', stop: t.stop, has: words(t.lines.map(l => l.jp)) })),
  ];
  const often = new Map(); for (const p of out) for (const w of p.has) often.set(w, (often.get(w) || 0) + 1);
  const all = { out, often }; made.set(content, all); return all;
}
// The pieces that use this stop's words, best first. A word that's rare elsewhere counts for more.
export function using(content, items, level, near = l => l === level) {
  const { out, often } = pieces(content), mine = [...new Set(items.filter(i => i?.kind === 'vocab').map(i => i.word))];
  return out.filter(p => near(p.level)).map(p => { const words = mine.filter(w => p.has.has(w)); return { ...p, words, score: words.reduce((a, w) => a + 1 / often.get(w), 0) }; }).filter(p => p.score).sort((a, b) => b.score - a.score);
}
const KIND = { manga: 'Manga', news: 'Newspaper', radio: 'Radio', talk: 'Conversation', brief: 'News in brief' };
// For the stop page: up to six more places to meet these words, no more than two of a kind.
export function againAt(content, stop, items, level, shown) {
  const n = {}, out = []; for (const p of using(content, items, level, l => Math.abs(l - level) <= 1)) {
    if (shown.has(p.id) || (n[p.kind] || 0) >= 2) continue; n[p.kind] = (n[p.kind] || 0) + 1; out.push({ id: p.id, href: p.href, jp: p.jp, name: p.en, about: KIND[p.kind], words: p.words.sort((a, b) => b.length - a.length).slice(0, 4) }); if (out.length === 6) break;
  } return out;
}
