// Every set of town notices and stories. A set is { id, notices, stories, heading, facts, who, voices, words, stamps }, and its pictures go in psa-pictures.js.
// To add one: import it here and put it in SETS. Everything else, and the tests, follow from that. docs/PSA.md has the details.
import { PSAS as NOTICES, WHO as NAMES } from './psa-list.js';
import { MORE, MORE_WHO, MORE_VOICES } from './psa-more.js';
import { LITTER } from './litter-bag.js';
import { WALKS, WALK_WHO, WALK_VOICES } from './litter-walk.js';
import { FACTS as RULES } from './psa-facts.js';
import { PSA_WORDS } from './psa-words.js';
import { litterArt, litterShapes } from './litter-stamps.js';
export const SETS = [
  { id: 'litter', notices: [...NOTICES, ...MORE], stories: [...LITTER, ...WALKS], heading: { en: 'Trash stories', ja: 'ごみの 物語[ものがたり]' }, facts: RULES, who: { ...NAMES, ...MORE_WHO, ...WALK_WHO }, voices: { モバイルバッテリー: 'P', ...MORE_VOICES, ...WALK_VOICES }, words: PSA_WORDS, stamps: { art: litterArt, shapes: litterShapes } },
];
// Names and facts belong to everyone, so the same one may only mean one thing. test/litter.test.js checks that.
const all = key => Object.assign({}, ...SETS.map(s => s[key]));
export const PSAS = SETS.flatMap(s => s.notices), STORIES = SETS.flatMap(s => s.stories || []), FACTS = all('facts'), WHO = all('who'), VOICES = all('voices'), WORDS = all('words');
export const psaById = id => PSAS.find(x => x.id === id), setOf = x => SETS.find(s => s.notices.includes(x) || s.stories?.includes(x));
// Picks one that suits the place: new ones first, then whichever was longest ago. Never one that was already shown in the last day.
export function pickPsa(form, place, { list = PSAS, seen = {}, now = Date.now(), mix = a => [...a] } = {}) {
  const when = x => Math.max(seen[x.id]?.shown || 0, seen[x.id]?.opened || 0);
  return mix(list.filter(x => (!form || form === 'any' || x.form === form) && (!place || x.where.includes(place)) && now - when(x) > 864e5)).sort((a, b) => when(a) - when(b))[0] || null;
}
// Topics a child's account can hide, and what parental controls call them (TOPICS in locks.js there). OPEN topics are for everyone. A new topic goes in one of the two. One thing can have several topics, and then every one of them has to be allowed.
export const CARE = { smoking: 'smoking-alcohol', drinking: 'smoking-alcohol', both: 'smoking-alcohol' }, OPEN = ['litter'];
// The same answer as topicShown() in parental.js. While nobody knows yet whether controls are on, topics with care stay hidden. A quest with no topic is always shown.
export const topicsOf = x => [x.topic].flat().filter(Boolean);
export const mayShow = (x, controls) => topicsOf(x).every(t => OPEN.includes(t) || (!!CARE[t] && !!controls && (!controls.on || !!controls.topics?.includes(CARE[t]))));
