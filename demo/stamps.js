// Which stamps the demo's book has: the ones that can be earned with what's in the sample.
import { ANIME } from './app/anime-list.js';
import { MANGA } from './app/manga-data.js';
import { QUESTS } from './app/quests.js';
export function inDemo(content) {
  const scenes = new Set([...ANIME, ...MANGA, ...QUESTS, ...['talks', 'radio', 'news', 'briefs'].flatMap(k => content.spoken[k] || [])].map(x => x.id)), stories = new Set(content.journeys.map(j => j.id)), items = new Set(content.items.map(i => i.id));
  const CAN = { scene: e => scenes.has(e.id), any: e => e.of.some(id => scenes.has(id)), all: e => e.of.every(id => scenes.has(id)), season: e => e.of.length > 0 && e.of.every(id => scenes.has(id)), story: e => stories.has(e.id), met: e => e.of.every(i => items.has(i)), exam: e => e.level === 'N5', graded: () => false, hand: () => false };
  return s => (CAN[s.earn.when] || (() => true))(s.earn);
}
