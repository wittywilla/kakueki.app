// What there is to do at each stop: read, interact and play, always at least four choices.
import { STOP_GAMES } from './stopgames.js';
import { RIDE_STOPS } from './ride-trips.js';
import { MANGA } from './manga-data.js';
import { QUESTS, TRIPS } from './quests.js'; import { counted } from './psa-topics.js';
import { using, againAt } from './again.js';
const easy = (m, most) => !most || m.level >= most; // a parent's choice, kept with the course (core.js)
const LEVEL = { KANA: 1, N5: 1, N4: 2, N3: 3, N2: 4, N1: 5, EK: 2, TK: 3, VI: 1, LV: 3 };
// Takes turns through the list, so neighbouring stops offer different things. When a level is short, it borrows from the one below.
const turn = (all, level, at, min = 3) => { let l = level, from = all.filter(x => x.level === l); while (from.length < min && l > 1) { l--; from = [...from, ...all.filter(x => x.level === l)]; } return (from.length ? from : all)[at % (from.length || all.length)]; };
// A trip that puts this stop's lesson to use, if there is one.
export const tripFor = (id, stop) => { const t = TRIPS[id] || RIDE_STOPS[`${stop?.line}/${stop?.name}`], q = t && QUESTS.find(x => x.id === t[0]); return q ? { id: q.id, icon: q.icon, href: `#/play/${q.id}/${t[1]}`, about: t[2] } : null; };
export function choicesAt(content, stop, rank = j => j.level) {
  // The owner's own stops and stories never change what the others offer.
  const line = content.stations.filter(s => s.line === stop.line && (!s.own || s === stop)), at = line.indexOf(stop), level = LEVEL[stop.line], items = stop.items.map(id => content.byId?.get(id) || content.items.find(i => i.id === id));
  const by = k => content.journeys.filter(j => j.kind === k && !j.id.startsWith('own-')).sort((a, b) => rank(a) - rank(b)), shown = MANGA.filter(m => easy(m, content.most)), manga = shown.map(m => ({ m, level: 6 - +m.level[1] }));
  // Whatever uses most of this stop's words comes first. When nothing does, the list takes turns.
  const fit = using(content, items, level), best = (kind, test = () => true) => fit.find(p => p.kind === kind && test(p)), other = k => content.spoken?.[k]?.length ? turn(content.spoken[k].map(x => ({ ...x, level: 6 - +x.level[1] })), level, at) : null;
  const brief = content.spoken?.briefs?.find(b => b.stop === `${stop.line}/${stop.name}`), comic = best('manga', p => !p.branch), fork = best('manga', p => p.branch), paper = best('news') || other('news'), show = best('radio') || other('radio');
  const story = (stop.own && content.journeys.find(j => j.id.startsWith('own-' + stop.own))) || turn(by('story'), level, at), quest = turn(by('quest'), level, at), plain = (comic && MANGA.find(m => 's:' + m.id === comic.id)) || turn(manga.filter(x => !x.m.pick), level, at).m, branch = (fork && MANGA.find(m => 's:' + m.id === fork.id)) || turn(manga.filter(x => x.m.pick), level, at, 2).m, scenes = counted(QUESTS), scene = scenes[at % scenes.length], trip = tripFor(stop.id, stop), talk = content.spoken?.talks.find(t => t.stop === `${stop.line}/${stop.name}`);
  return [
    { type: 'Read', id: 'j:' + story.id, href: '#/read/' + story.id, jp: '読', name: story.en, about: 'Story' },
    { type: 'Read', id: 's:' + plain.id, href: '#/manga/' + plain.id, jp: '漫', name: plain.en, about: plain.panels.length > 5 ? `Manga, ${plain.panels.length} panels` : 'Manga' },
    paper && { type: 'Read', id: 's:' + paper.id.replace(/^s:/, ''), href: '#/news/' + paper.id.replace(/^s:/, ''), jp: '新', name: paper.en, about: 'Newspaper' },
    brief && { type: 'Read', id: 's:' + brief.id, href: '#/brief/' + brief.id, jp: '短', name: 'News in brief', about: `This stop's words in ${brief.lines.length} short items` },
    talk && { type: 'Interact', id: 's:' + talk.id, href: '#/talk/' + talk.id, jp: '話', name: talk.en, about: `Conversation: ${talk.goal}` },
    show && { type: 'Interact', id: 's:' + show.id.replace(/^s:/, ''), href: '#/radio/' + show.id.replace(/^s:/, ''), jp: '聞', name: show.en, about: 'Ekimae Radio' },
    trip ? { type: 'Interact', id: 's:' + trip.id, href: trip.href, jp: trip.icon, name: trip.about, about: 'A trip that uses this lesson' } : at % 2 ? { type: 'Interact', id: 'j:' + quest.id, href: '#/read/' + quest.id, jp: '寄', name: quest.en, about: 'Side quest' } : { type: 'Interact', id: 's:' + scene.id, href: '#/play/' + scene.id, jp: scene.icon, name: scene.en, about: 'Animated quest' },
    { type: 'Interact', id: 's:' + branch.id, href: '#/manga/' + branch.id, jp: '選', name: branch.en, about: 'You choose the ending' },
    ...STOP_GAMES.filter(g => g.fits(items)).map(g => ({ type: 'Play', id: 'g:' + g.id, href: `#/at/${stop.id}/${g.id}`, jp: g.jp, name: g.name, about: g.about })),
  ].filter(Boolean);
}
// Other places this stop's words come up, leaving out what the page already offers.
export const moreAt = (content, stop, shown) => againAt(content, stop, stop.items.map(id => content.byId?.get(id) || content.items.find(i => i.id === id)), LEVEL[stop.line], new Set(shown.map(c => c.id)));
