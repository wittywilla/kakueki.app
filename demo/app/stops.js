// What there is to do at each stop: read, interact and play, always at least four choices.
import { STOP_GAMES } from './stopgames.js';
import { MANGA } from './manga-data.js';
import { QUESTS, TRIPS } from './quests.js';
const LEVEL = { KANA: 1, N5: 1, N4: 2, N3: 3, N2: 4, N1: 5, EK: 2, TK: 3 };
// Takes turns through the list, so neighbouring stops offer different things. When a level is short, it borrows from the one below.
const turn = (all, level, at, min = 3) => { let l = level, from = all.filter(x => x.level === l); while (from.length < min && l > 1) { l--; from = [...from, ...all.filter(x => x.level === l)]; } return (from.length ? from : all)[at % (from.length || all.length)]; };
// A trip that puts this stop's lesson to use, if there is one.
export const tripFor = id => { const t = TRIPS[id], q = t && QUESTS.find(x => x.id === t[0]); return q ? { id: q.id, icon: q.icon, href: `#/play/${q.id}/${t[1]}`, about: t[2] } : null; };
export function choicesAt(content, stop, rank = j => j.level) {
  const line = content.stations.filter(s => s.line === stop.line), at = line.indexOf(stop), level = LEVEL[stop.line], items = stop.items.map(id => content.byId?.get(id) || content.items.find(i => i.id === id));
  const by = k => content.journeys.filter(j => j.kind === k).sort((a, b) => rank(a) - rank(b)), manga = MANGA.map(m => ({ m, level: 6 - +m.level[1] }));
  const story = turn(by('story'), level, at), quest = turn(by('quest'), level, at), plain = turn(manga.filter(x => !x.m.pick), level, at).m, branch = turn(manga.filter(x => x.m.pick), level, at, 2).m, scene = QUESTS[at % QUESTS.length], trip = tripFor(stop.id);
  return [
    { type: 'Read', id: 'j:' + story.id, href: '#/read/' + story.id, jp: '読', name: story.en, about: 'Story' },
    { type: 'Read', id: 's:' + plain.id, href: '#/manga/' + plain.id, jp: '漫', name: plain.en, about: 'Manga' },
    trip ? { type: 'Interact', id: 's:' + trip.id, href: trip.href, jp: trip.icon, name: trip.about, about: 'A trip that uses this lesson' } : at % 2 ? { type: 'Interact', id: 'j:' + quest.id, href: '#/read/' + quest.id, jp: '寄', name: quest.en, about: 'Side quest' } : { type: 'Interact', id: 's:' + scene.id, href: '#/play/' + scene.id, jp: scene.icon, name: scene.en, about: 'Animated quest' },
    { type: 'Interact', id: 's:' + branch.id, href: '#/manga/' + branch.id, jp: '選', name: branch.en, about: 'You choose the ending' },
    ...STOP_GAMES.filter(g => g.fits(items)).map(g => ({ type: 'Play', id: 'g:' + g.id, href: `#/at/${stop.id}/${g.id}`, jp: g.jp, name: g.name, about: g.about })),
  ];
}
