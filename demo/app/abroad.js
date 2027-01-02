// "Visiting and living in Japan": a page to browse every topic, one page for each topic, and one for each path.
// Paths and topics only ever suggest. Everything here is open to everyone from the start.
import { h, add, fill, S, card, jp, sayBtn, inPhrases } from './core.js';
import { TOPICS, GROUPS, WHO, topic, levelsOf } from './abroad-topics.js';
import { FACTS, SOURCES, NUMBERS } from './abroad-facts.js';
import { PATHS, pathNow, pathAsked, pathQuestion } from './abroad-path.js';
import { QUESTS } from './quests.js';
import { normKana } from './kana.js';
import { plain } from './text.js';
import { startLesson, stationState } from './learn.js';
import { stampPic } from './scenes.js';
import { mike } from './mascot.js';
import { frame } from './art.js';
import { moreLinks, keepEmergencies } from './abroad-links.js';
import { onlyJa, setOnly, loadJa, inJa, onlySwitch, READY } from './japanese-only.js';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const day = d => { const [y, m, n] = d.split('-').map(Number); return `${MONTHS[m - 1]} ${n}, ${y}`; };
export const stopOf = t => S.content.stations.find(s => s.line === t.stop[0] && s.name === t.stop[1]);
const got = t => S.data.scenes?.['v-' + t.id] || {};
// Something at this topic has been finished: its phrases, or any part of its quest.
export const tried = t => { const st = stopOf(t); return Object.keys(got(t)).length > 0 || !!(st && stationState(st).done); };
export const pathTopics = k => PATHS[k].parts.flatMap(p => p[1]).map(topic).filter(Boolean);
const face = s => jp(s), ruby = t => h('span', { lang: 'ja' }, face(t.jp));

// Always the first thing on these pages.
const numbers = here => h('aside.sos', { 'aria-label': 'Emergency numbers in Japan' }, h('strong', 'In an emergency in Japan'), h('ul', NUMBERS.slice(0, here ? 3 : 2).map(([n, en, ja, say]) => h('li', h('b', n), h('span', en, here && h('small', { lang: 'ja' }, ja), h('small', { lang: 'ja' }, say))))), !here && h('a', { href: '#/abroad/emergency' }, 'What to say'));
const tile = (t, note) => h('a.tile.vtile', { href: '#/abroad/' + t.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, t.quest?.icon || plain(t.jp)[0]), h('span', h('strong', t.en), h('span', { lang: 'ja' }, plain(t.jp)), h('small', note || t.about), h('small.vlev', tried(t) ? '✓ Tried · ' : '', levels(t))));

const pathCard = k => { const p = PATHS[k], all = pathTopics(k), next = all.filter(t => !tried(t)).slice(0, 3); return h('section.panel.vpath', h('p.kicker', `Your suggestions: ${p.name}`), h('h2', p.title), next.length ? h('div.tiles', next.map(t => tile(t))) : h('p', 'You\'ve tried everything on this list. Have a look around for more.'), h('div.row.vlinks', h('a.btn', { href: '#/abroad/path/' + k }, 'See the whole list'), h('a.btn.quiet', { href: '#/abroad/path' }, 'Change'))); };
// Where it happens, until you've earned its stamp.
const ORDER = ['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'], LEVEL = { NEW: 'New to Japanese' }, levels = t => levelsOf(t).map(l => LEVEL[l] || l).join(', ');
const place = p => { const el = h('span.vplace', { 'aria-hidden': 'true' }); el.innerHTML = frame(p.room + '-room', { npc: p.npc, weather: 'sun', place: {} }); return el; }; // only ever our own drawings
const pick = { who: '', level: '', q: '' }; // kept while the app is open, so coming back finds the same list
function browse(page) {
  const list = h('div.vlist'), count = h('p.muted', { role: 'status' }), k = pathNow();
  const hay = new Map(TOPICS.map(t => { const st = stopOf(t), items = st ? st.items.map(i => S.items.get(i)) : []; return [t, [t.en, plain(t.jp), t.about, t.words, GROUPS[t.group], ...items.flatMap(i => [i.en, i.phrase, i.kana]), ...Object.values(t.quest?.parts || {}).map(p => p.about)].join('\n').toLowerCase()]; }));
  const fits = t => (!pick.who || t.for.includes(pick.who)) && (!pick.level || levelsOf(t).includes(pick.level)) && pick.q.trim().toLowerCase().split(/\s+/).every(w => { const text = hay.get(t), kana = /^[a-z' -]+$/.test(w) && w.length > 3 && normKana(w); return !w || text.includes(w) || (kana && /^[ぁ-ゖー]+$/.test(kana) && text.includes(kana)); });
  const draw = () => { const found = TOPICS.filter(fits), on = pick.who || pick.level || pick.q.trim(); count.textContent = on ? `${found.length || 'No'} ${found.length === 1 ? 'topic' : 'topics'} found` : `${TOPICS.length} topics, all open`; fill(list, !found.length && h('div.nothing', mike('think', 110), h('p', 'Nothing like that yet. Try another word, or clear the filters.'), h('button.btn', { onclick: () => { Object.assign(pick, { who: '', level: '', q: '' }); page.replaceChildren(); browse(page); page.querySelector('input').focus(); } }, 'Show everything')), Object.entries(GROUPS).map(([g, name]) => { const ts = found.filter(t => t.group === g); return ts.length && h('section', h('h2', name), h('div.tiles', ts.map(t => tile(t)))); }).filter(Boolean)); };
  const chips = (key, label, opts) => { const row = h('div.vchips', { role: 'group', 'aria-label': label }, opts.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(pick[key] === v), onclick: e => { pick[key] = v; row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); draw(); } }, t))); return row; };
  add(page, h('a.backlink', { href: '#/' }, 'Map'), h('h1', 'Visiting and living in Japan'), numbers(), k ? pathCard(k) : pathAsked() ? h('p.vlinks', h('a', { href: '#/abroad/path' }, 'Would you like some suggestions?')) : pathQuestion({ done: () => { page.replaceChildren(); browse(page); page.focus({ preventScroll: true }); } }),
    h('section.vfind', h('h2', 'Find a topic'), h('input.type', { type: 'search', 'aria-label': 'Search topics and phrases', placeholder: 'Try "hotel", "allergy" or "rent"', value: pick.q, oninput: e => { pick.q = e.target.value; draw(); } }), chips('who', 'Who it\'s for', [['', 'Everyone'], ...Object.entries(WHO)]), chips('level', 'Level', [['', 'Any level'], ...['NEW', 'N5', 'N4', 'N3', 'N2', 'N1'].map(l => [l, LEVEL[l] || l])]), count), list, h('p.muted.vfoot', 'Nobody has to do any of this. Dip in wherever you like.'));
  draw();
}
const source = k => { const [name, url, when] = SOURCES[k]; return h('small.vsrc', `From ${name}. Checked ${day(when)}. `, h('a', { href: url, target: '_blank', rel: 'noopener' }, 'Check the latest here', h('span.vh', `: ${name}`))); };
function topicPage(page, t) {
  const st = stopOf(t), x = st && stationState(st), have = got(t), facts = FACTS[t.id] || [], see = t.see.map(id => topic(id) ? [`#/abroad/${id}`, topic(id).en] : QUESTS.some(q => q.id === id) ? ['#/play/' + id, QUESTS.find(q => q.id === id).en, 'Side quest'] : (s => s && ['#/station/' + s.id, s.name, 'Lesson'])(S.content.stations.find(s => `${s.line}/${s.name}` === id))).filter(Boolean);
  if (st) page.dataset.line = st.line;
  const ready = t.quest && READY.includes(t.quest.id), only = ready && onlyJa(), T = inJa(only);
  if (only) loadJa().then(() => { const a = page.querySelector('.vscenes'); if (a) a.replaceWith(scenes()); });
  const scenes = () => h('section.vscenes', h('h2', T('Try it')), h('p.muted', T('Nothing here is real, so mistakes cost nothing.')), t.id === 'emergency' && h('p.vreal', h('strong', 'Please never call 119 or 110 to practice.'), ' Someone may be waiting for real help. Practice here as often as you like.'),
    ready && onlySwitch(only, () => { setOnly(!only); page.replaceChildren(); topicPage(page, t); page.querySelector('.onlyja').focus(); }),
    h('div.tiles', Object.entries(t.quest.parts).sort(([, a], [, b]) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level)).map(([k, p]) => h('a.tile.vtry', { href: `#/play/${t.quest.id}/${k}` }, have[k] ? stampPic(t.quest.id, k) : place(p), h('span', h('strong', T(p.about)), h('small', T(LEVEL[p.level] || p.level), have[k] && (only ? ' · ✓' : ' · ✓ Stamp found')))))));
  const phrase = i => h('li', h('div.lrow', h('p.vsay', h('span', { lang: 'ja' }, inPhrases(i.phrase)), i.kana !== i.phrase && h('span.reading', { lang: 'ja' }, i.kana)), sayBtn(i.phrase)), h('p', h('strong', i.en), h('small.vreg', i.register)), h('p.muted', i.note));
  add(page, h('a.backlink', { href: '#/abroad' }, 'All topics'), numbers(t.id === 'emergency'), h('header.vhead', h('p.vjp', ruby(t)), h('h1', t.en), h('p.lead', t.about), h('p.muted', `${[...t.for].map(k => WHO[k]).join(' · ')} · ${levels(t)}`)),
    st && h('section', h('h2', 'Say it'), h('div.stack.vstart', st.lessons.map((ids, n) => { const left = ids.filter(i => !card(i)).length; return h('button.btn.wide' + (left && st.lessons.slice(0, n).every(l => l.every(i => card(i))) ? '.main' : ''), { onclick: () => startLesson(st.id, n) }, st.lessons.length > 1 ? `Lesson ${n + 1}` : 'Learn these', h('small', left ? `${left} new` : '✓ Practice')); })), h('details.vphrases', { open: t.id === 'emergency' || !x.n }, h('summary', `All ${st.items.length} phrases`), h('ul', st.items.map(i => S.items.get(i)).map(phrase)))),
    t.quest && scenes(),
    facts.length > 0 && h('section', h('h2', 'Good to know'), h('ul.vfacts', facts.map(([text, key, differs]) => h('li', h('p', text), differs && h('p.vdiff', h('strong', 'This differs by '), differs + '.'), source(key)))), h('p.muted.vfoot', 'This teaches the language and what to expect. It isn\'t legal, tax, immigration or medical advice. Rules and prices change, and yours may be different, so check before you decide anything.')),
    see.length > 0 && h('section', h('h2', 'Goes well with'), h('ul.vsee', see.map(([href, name, kind]) => h('li', h('a', { href }, name, kind && h('small', ' ' + kind))))), moreLinks(t.id)));
}
function pathPage(page, k) {
  if (!PATHS[k]) { const back = () => { location.hash = pathNow() ? '#/abroad/path/' + pathNow() : '#/abroad'; }; return void add(page, h('a.backlink', { href: '#/abroad' }, 'All topics'), pathQuestion({ done: back, heading: 'h1' })); }
  const p = PATHS[k]; let n = 0;
  add(page, h('a.backlink', { href: '#/abroad' }, 'All topics'), h('header.vhead', h('p.vjp', { lang: 'ja' }, p.jp), h('h1', p.title), h('p.lead', p.lead)), numbers(), p.parts.map(([name, ids]) => { const ts = ids.map(topic).filter(Boolean); return ts.length > 0 && h('section', h('h2', name), h('ol.vroute', { start: n + 1 }, ts.map(t => (n++, h('li', tile(t)))))); }), h('p.muted.vfoot', 'This is only a suggestion. Skip whatever you don\'t need.'), h('div.row.vlinks', h('a.btn', { href: '#/abroad' }, 'See every topic'), h('a.btn.quiet', { href: '#/abroad/path' }, 'Change my answer')));
}
export function abroadPage(page, a, b) { page.classList.add('abroad'); setTimeout(keepEmergencies, 1500); const t = topic(a); if (a === 'path') pathPage(page, b); else if (t) topicPage(page, t); else browse(page); }

// On the map: one line on the departures board, and the question once, for people who have started.
export const abroadRow = row => { if (['visit', 'move', 'live'].includes(pathNow())) setTimeout(keepEmergencies, 8000); const k = pathNow(), next = k && pathTopics(k).find(t => !tried(t)); return row(k ? PATHS[k].jp : '旅と暮らし', next ? next.en : 'Visiting and living in Japan', next ? 'For you' : 'Browse', next ? '#/abroad/' + next.id : '#/abroad'); };
export function abroadAsk() { if (pathAsked() || !S.cards.size) return null; const box = pathQuestion({ done: k => { if (k === 'none') box.remove(); else location.hash = '#/abroad/path/' + k; } }); box.classList.add('panel'); return box; }
// At the top of the two lines these lessons are on.
export const abroadLine = line => ['VI', 'LV'].includes(line) && h('p.vlinks', h('a.btn', { href: '#/abroad' }, 'Practice, facts and every topic'));
