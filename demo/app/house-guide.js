// The house as a guide to Japanese homes: a card for every word built into it, walks through how each room is used, a hunt for things by name, and the floor plan.
import { h, fill, sheet, sayBtn, speak } from './core.js';
import { LEVELS } from './talks.js';
import { plain } from './text.js';
import { ROOMS, WALKS, roomOf } from './house.js';
import { thingOf } from './things.js';
import { ruby, mixed, hears } from './collect.js';
import { NOTES, WALKS_JA, PAGE } from './house-ja.js';
import { onlyJa, setOnlyJa, chooseLevel, LEVEL_NAMES } from './station-ja.js';
import { levelNow, memory, remember } from './station-talk.js';
import { QUESTS } from './quests.js';
import { closeUp, MATS } from './room-scene.js';
import { effectsOn, sfx } from './sound.js';

// A word on the page, in English or, for anyone who has turned English off, in Japanese.
export const W = (key, en) => (onlyJa() ? ruby(PAGE[key]) : en);
// The note about something in Japanese: plain up to N4, fuller from N3.
export const noteJa = key => NOTES[key]?.[['N3', 'N2', 'N1'].includes(levelNow()) ? 1 : 0];
// The level, and the switch that turns English off. Both are shared with My Station. again(): draws the page over.
export function options(again) {
  const ja = onlyJa(), redo = sel => { again(); document.querySelector(sel)?.focus({ preventScroll: true }); };
  return h('div.rm-opts', h('label', h('span', ja ? 'レベル' : 'Level', ' '), h('select', { class: 'rm-level', onchange: e => { const m = memory(); m.level = e.target.value; remember(m); chooseLevel(m.level); redo('.rm-level'); } }, ['NEW', ...LEVELS].map(l => h('option', { value: l, selected: l === levelNow() }, LEVEL_NAMES[l]?.[ja ? 0 : 1] || l)))),
    h('button.rm-only', { type: 'button', role: 'switch', 'aria-checked': String(ja), onclick: () => { setOnlyJa(!ja); redo('.rm-only'); } }, h('i', { 'aria-hidden': 'true' }), h('span', h('b', ruby('日本語[にほんご] だけ')), !ja && h('small', 'Japanese only'))));
}
const say = ([ja, en]) => h('div.example', h('p', ruby(ja)), !onlyJa() && h('p.muted', en), sayBtn(plain(ja), onlyJa() ? '文を 聞く' : 'Play the sentence'));
// What something is called, how it's used, and a sentence with it.
export function wordSheet(room, id) {
  const f = roomOf(room).fixed.find(f => f.id === id), pic = closeUp(room, f.box);
  const box = h('div.cl-one'), ja = onlyJa(), note = noteJa(`${room}/${id}`), quest = f.quest && QUESTS.some(q => q.id === f.quest); let close;
  const draw = en => fill(box, pic, h('h2.cl-name', ruby(f.ja), sayBtn(plain(f.ja), `Hear ${f.name} in Japanese`)), en && h('p.cl-en', f.name), ja && note && h('p', ruby(note)), en && h('p', mixed(f.note)), !ja && note && h('details', h('summary', 'Read it in Japanese'), h('p', ruby(note), ' ', sayBtn(plain(note), 'Hear it in Japanese'))), h('div.example', h('p', ruby(f.ex[0])), en && h('p.muted', f.ex[1]), sayBtn(plain(f.ex[0]), 'Play the sentence')),
    h('div.cl-acts', f.panel && h('a.btn.main.wide', { href: '#/room/panels/' + f.panel, onclick: () => close() }, W('tryIt', 'Try its buttons')), quest && h('a.btn.wide', { href: '#/play/' + f.quest, onclick: () => close() }, W('trash', 'Practice sorting the trash')), hears(f) && h('button.btn.wide', { type: 'button', onclick: () => sfx(f.sound) }, W('hear', 'Hear what it sounds like')), ja && !en && h('button.btn.wide', { type: 'button', onclick: () => draw(true) }, W('english', ''))));
  draw(!ja); close = sheet(ja ? plain(f.ja) : f.name, box);
}

// A walk: one step at a time, with a ring round what it's about. Gives back the card.
export function walkCard(walk, { show, done }) {
  let i = 0; const ja = onlyJa() && WALKS_JA[walk.id], name = () => (ja ? ruby(ja[0]) : walk.name), box = h('section.rm-card', { 'aria-label': ja ? plain(ja[0]) : walk.name, tabindex: -1 });
  const draw = focus => {
    const s = walk.steps[i], last = i === walk.steps.length - 1; show(s.at);
    fill(box, h('p.rm-count', name(), ja ? ` ${i + 1} / ${walk.steps.length}` : `: step ${i + 1} of ${walk.steps.length}`), h('p', { role: 'status' }, ja ? ruby(ja[1][i]) : mixed(s.text)), s.say && say(s.say),
      h('div.rm-bar', i > 0 && h('button.btn', { type: 'button', onclick: () => { i--; draw(true); } }, W('back', 'Back')), h('button.btn.main', { type: 'button', onclick: () => { if (last) return done(); i++; draw(true); } }, last ? W('finish', 'Finish') : W('next', 'Next')), !last && h('button.btn.quiet', { type: 'button', onclick: () => done() }, W('stop', 'Stop'))));
    if (focus) box.querySelector('.btn.main').focus({ preventScroll: true });
  };
  draw(); return box;
}

// A hunt: here's the word, where is it? A wrong tap just says what that was. Nothing is counted or kept.
export function huntCard(room, things, { show, done }) {
  const all = [...roomOf(room).fixed, ...things.map(s => thingOf(s[0]))], mix = list => list.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), todo = mix(all).slice(0, 6), total = todo.length, ja = onlyJa(), noteOf = x => (ja ? (noteJa(`${room}/${x.id}`) ? ruby(noteJa(`${room}/${x.id}`)) : ruby(x.ex[0])) : mixed(x.note)), box = h('section.rm-card', { 'aria-label': ja ? '探す' : 'Find it', tabindex: -1 }), note = h('p', { role: 'status' }); let it = null, found = false;
  const next = focus => {
    it = todo.shift(); found = false; show(null); if (!it) return done(W('found', 'You found everything. Nice going!')); fill(note, W('tap', 'Tap it in the picture.'));
    const picks = mix([it, ...mix(all.filter(x => x !== it)).slice(0, 3)]), step = h('div.rm-bar', h('button.btn', { type: 'button', onclick: () => right(true) }, W('show', 'Show me')), h('button.btn.quiet', { type: 'button', onclick: () => done('') }, W('stop', 'Stop')));
    fill(box, h('p.rm-count', ja ? [W('find'), ` ${total - todo.length} / ${total}`] : `Find it: ${total - todo.length} of ${total}`), h('h2.cl-name', ruby(it.ja), sayBtn(plain(it.ja), 'Hear the word')), note, h('details', h('summary', W('list', 'Choose from a list instead')), h('div.rm-bar', picks.map(x => h('button.btn', { type: 'button', onclick: () => answer(x.id) }, ja ? noteOf(x) : x.name)))), step); box.step = step; if (effectsOn()) speak(plain(it.ja)); if (focus) box.focus({ preventScroll: true });
  };
  function right(shown) { found = true; show(it.id); fill(note, h('strong', shown ? W('here', 'Here it is: ') : W('right', 'That\'s it: ')), !ja && `${it.name}. `, noteOf(it)); box.querySelector('details').hidden = true; fill(box.step, h('button.btn.main', { type: 'button', onclick: () => next(true) }, todo.length ? W('next', 'Next') : W('finish', 'Finish'))); box.step.firstChild.focus({ preventScroll: true }); }
  function answer(id) { if (found || !it) return; if (id === it.id) { sfx('ding'); return right(false); } const x = all.find(x => x.id === id); if (x) fill(note, ...(ja ? ['「', ruby(x.ja), '」', W('again')] : ['That\'s ', ruby(x.ja), `, ${x.name.toLowerCase()}. Have another look.`])); }
  box.answer = answer; next(); return box;
}
export const walksIn = room => WALKS.filter(w => w.room === room);

// The floor plan, drawn the way an estate agent's is. Each room is a link.
const KANA = { genkan: 'げんかん', tatami: 'わしつ', bath: 'おふろ', bedroom: 'しんしつ' }, mats = () => { const seen = new Set(), u = 25, t = 118 / 3; return MATS.flatMap((row, y) => [...row].map((m, x) => { if (seen.has(m)) return ''; seen.add(m); const long = row[x + 1] === m; return `M${20 + x * u} ${46 + y * t}h${long ? u * 2 : u}v${long ? t : t * 2}h${long ? -u * 2 : -u}z`; })).join(''); };
const PLAN = { balcony: [20, 12, 200, 34], tatami: [20, 46, 200, 118], kitchen: [20, 164, 130, 126], bath: [220, 46, 110, 104], toilet: [220, 150, 110, 54], genkan: [220, 232, 110, 58], bedroom: [20, 290, 200, 92] };
export function planSheet(here, go) {
  const NS = 'http://www.w3.org/2000/svg', s = (t, a, ...k) => { const el = document.createElementNS(NS, t); for (const [n, v] of Object.entries(a)) n === 'onclick' ? el.addEventListener('click', v) : el.setAttribute(n, v); el.append(...k); return el; }; let close;
  const svg = s('svg', { viewBox: '0 0 350 394', class: 'rm-plan', role: 'group', 'aria-label': 'Floor plan' }, s('path', { d: 'M20 46H330V290H220V382H20z', class: 'wall' }), s('path', { d: 'M150 164H220V204H330V232H220V290H150z', class: 'hall' }),
    ...Object.entries(PLAN).map(([id, [x, y, w, t]]) => { const r = roomOf(id); return s('a', { href: '#/room/' + id, class: 'pl-' + id + (id === here ? ' on' : ''), 'aria-label': r.name + (id === here ? ', you\'re here' : ''), onclick: e => { e.preventDefault(); close(); go(id); } }, s('rect', { x, y, width: w, height: t }), ...(id === 'tatami' ? [s('path', { class: 'mats', d: mats() })] : []), ...(id === 'bedroom' ? [s('path', { class: 'shut', d: 'M20 290h34v92h-34zM54 290l-34 92M186 290h34v92h-34zM186 290l34 92' })] : []), s('text', { x: x + w / 2, y: y + t / 2 + (t < 40 ? 5 : 1), lang: 'ja' }, { genkan: '玄関', tatami: '和室', bedroom: '寝室', kitchen: 'DK', bath: 'お風呂', toilet: 'トイレ', balcony: 'ベランダ' }[id]), ...(KANA[id] ? [s('text', { x: x + w / 2, y: y + t / 2 - 13, class: 'kana' }, KANA[id])] : []), ...(t < 40 ? [] : [s('text', { x: x + w / 2, y: y + t / 2 + 15, class: 'en' }, r.name)])); }));
  const ja = onlyJa(); close = sheet(ja ? '間取り' : 'Floor plan', h('h2', ja ? ruby('間取[まど]り') : [ruby('間取[まど]り'), ' Floor plan']), h('p', ja ? ruby('Lは 居間[いま] 、 Dは 食堂[しょくどう] 、 Kは 台所[だいどころ]です 。 数字[すうじ]は ほかの 部屋[へや]の 数[かず]です 。 この 家[いえ]は 2DKです 。') : 'Homes are listed by what they have. L is living room, D is dining room, K is kitchen, and the number counts the other rooms. This one is a 2DK.'), svg,
    h('p', ja ? ruby('部屋[へや]の 大[おお]きさは 畳[たたみ]の 数[かず]で 言[い]います 。 六畳[ろくじょう]は 十[じゅう]平方[へいほう]メートル くらいです 。') : mixed('Room sizes are often given in tatami mats, 畳[じょう], even when the floor is wood. Six mats is roughly ten square meters, though mats differ a little by region. 南向[みなみむ]き, facing south, is popular for the sun.')), h('p', h('a.btn.wide', { href: '#/room/homes', onclick: () => close() }, W('homes', 'Compare three kinds of home'))),
    h('ul.rm-list', ROOMS.map(r => h('li', h('button.linkish', { type: 'button', 'aria-current': r.id === here ? 'true' : null, onclick: () => { close(); go(r.id); } }, ruby(r.ja), !ja && ` ${r.name}`), h('small', ja ? [' ', ruby(noteJa(r.id))] : `. ${r.about}`)))));
}
