// The stamps this person has, and the ones they could still find. The notebook, the map, the IC card and the stamp that lands on screen all ask here.
import { h, S, api } from './core.js';
import { catalogue } from './stamp-list.js';
import { drawStamp } from './stamp-draw.js';
import { isOwnId, FINISHES } from './stamp-format.js';
import { QUESTS } from './quests.js';
import { ANIME } from './anime-list.js';
import { shown as allowed } from './psa-topics.js';

export const PLACES = [ // [section, a letter for its tab, name, what it’s for]
  ['lines', '駅', 'Lessons and lines', 'One for every stop you’ve been through, and one for a whole line.'], ['quests', '寄', 'Side quests', 'Every quest ends in more than one way, and each ending has a stamp.'], ['talks', '話', 'Conversations', 'People you’ve talked to, and what about.'], ['stories', '本', 'Stories', 'One for each story you’ve read to the end.'],
  ['radio', '音', 'Radio', 'From the tiny studio by the station.'], ['news', '聞', 'Newspaper', 'One for each topic, at each level.'], ['manga', '漫', 'Manga', 'One for every manga, from the two-panel ones to the long ones.'], ['anime', '映', 'Anime', 'One for every episode you finish, and rainbow foil for a whole series.'], ['tests', '試', 'Tests', 'For sitting down and having a go, whatever the score.'],
  ['station', '家', 'My Station', 'From the characters who live at your station.'], ['places', '国', 'Around Japan', 'For getting to know Japan, one place at a time.'], ['express', '急', 'Express challenges', 'For races against yourself.'], ['daily', '日', 'Daily life', 'For turning up, and for everything you meet on the way.'], ['days', '祝', 'Special days', 'For studying on days that only come once a year. They’re back every year, so you can’t miss one for good.'], ['own', '我', 'This server', 'Made by the owner of this server.'],
];
export const have = id => S.data.stamps?.[id];
const QUEST = new Map(QUESTS.map(q => [q.id, q])), EPISODE = new Map(ANIME.map(a => ['s:' + a.id, a]));
// A topic that's hidden for an account hides its stamps too. They aren't lost: they're back as soon as the topic is. An optional quest only shows once it's been done.
const topicOk = s => { const q = s.section === 'quests' && s.earn?.when === 'scene' && QUEST.get(s.earn.id); return !q || (allowed(q) && (!q.optional || !!have(s.id))); };
const shown = s => topicOk(s) && (!s.needs || have(s.id) || (s.needs === 'graded' ? S.data.gradedInfo : S.data.express && S.settings?.express !== false));
export const allStamps = () => [...catalogue(S.content).filter(shown), ...(S.data.ownStamps?.list || []).map(s => ({ ...s, group: s.server || 'This server' }))];
export const placeOf = s => (isOwnId(s.id) ? 'own' : s.section);
export const find = id => allStamps().find(s => s.id === id);
export const newest = (n = 12) => { const all = new Map(allStamps().map(s => [s.id, s])); return Object.entries(S.data.stamps || {}).filter(([id]) => all.has(id)).sort((a, b) => b[1] - a[1]).slice(0, n).map(([id]) => all.get(id)); };
// In the full app the pages come from the device, so "this server" would be the wrong one.
const away = () => (S.user?.inside || S.user?.desktop) && !!S.data.ownStamps?.tag;
export const sections = () => { const by = new Map(); for (const s of allStamps()) { const p = placeOf(s); if (!by.has(p)) by.set(p, []); by.get(p).push(s); } return PLACES.filter(([id]) => by.has(id) || (id === 'own' && S.data.ownStamps?.secret)).map(([id, jp, name, about]) => ({ id, jp, about: id === 'own' && new Set((by.get(id) || []).map(s => s.server)).size > 1 ? 'Made by the owners of servers you’ve been on.' : id === 'own' && away() ? 'Made by the owner of the server this device is connected to.' : about, name: id === 'own' ? S.data.ownStamps?.name && S.data.ownStamps.name !== 'This server' ? S.data.ownStamps.name : away() ? 'The connected server' : name : name, list: by.get(id) || [], got: (by.get(id) || []).filter(s => have(s.id)).length })); };
export const hidden = s => !!s.secret && !have(s.id);
export const episodeOf = s => EPISODE.get(s.id) || null;
// A season or a whole series: how many episodes are planned, how many are out and how many have been finished. Marking one as watched doesn't finish it.
export const seriesOf = s => s.earn?.when === 'season' && { whole: s.id.startsWith('s:series:'), season: s.id.startsWith('s:season:') ? +s.id.split(':').pop() : 0, n: s.earn.n, out: s.earn.of.length, done: s.earn.of.filter(id => Object.keys(S.data.scenes?.[id] || {}).length).length };
export const special = s => FINISHES[s.design.finish];

// Uploaded pictures come once and are then kept on this device, so a stamp from a server someone has left still has its picture.
const pictures = new Map(), keep = (mode, ask) => new Promise((yes, no) => { const o = indexedDB.open('kakueki-stamps', 1); o.onupgradeneeded = () => o.result.createObjectStore('pictures'); o.onerror = () => no(o.error); o.onsuccess = () => { const t = o.result.transaction('pictures', mode), r = ask(t.objectStore('pictures')); t.oncomplete = () => { o.result.close(); yes(r.result); }; t.onabort = () => { o.result.close(); no(t.error); }; }; });
export const pictureOf = id => {
  if (pictures.has(id)) return pictures.get(id); pictures.set(id, null);
  (async () => { let png = await keep('readonly', s => s.get(id)).catch(() => null); if (!png) { png = (await api('stamps/picture', { id })).png; keep('readwrite', s => s.put(png, id)).catch(() => {}); } addPicture(id, png); })().catch(() => { setTimeout(() => pictures.delete(id), 20000); }); return null;
};
export const addPicture = (id, png) => { pictures.set(id, 'data:image/png;base64,' + png); document.querySelectorAll(`[data-picture="${id}"]`).forEach(el => el.redraw?.()); };
// One print. It’s always made by stamp-draw.js from checked numbers and letters, never from anything that could be markup.
export function print(s, { got = true, big = false } = {}) {
  const el = h('span.press' + (got ? '' : '.empty'), { 'aria-hidden': 'true', 'data-picture': s.design.picture?.id }), draw = () => { el.innerHTML = drawStamp(s.design, { got, secret: hidden(s) && !got, key: s.id, picture: pictureOf, big, ours: !isOwnId(s.id) }); }; el.redraw = draw; draw(); return el;
}
export const date = ts => new Date(ts).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
export const bookName = ja => S.settings.bookName || (ja ? (S.user.name ? `${S.user.name}の スタンプ 帳[ちょう]` : '私[わたし]の スタンプ 帳[ちょう]') : S.user.name ? `${S.user.name}’s stamp book` : 'My stamp book');
// The way in from the map and the IC card.
export function bookLink() {
  const n = Object.keys(S.data.stamps || {}).length, last = newest(3);
  return h('a.booklink', { href: '#/stamps' }, h('span.minibook', { 'aria-hidden': 'true', 'data-cover': S.settings.bookCover || 'navy' }, h('b', { lang: 'ja' }, '印')), h('span', h('strong', 'Stamp book'), h('small', n ? `${n.toLocaleString()} ${n === 1 ? 'stamp' : 'stamps'} so far` : 'Your first stamp goes here')), last.length > 0 && h('span.lastones', last.map(s => print(s))));
}
