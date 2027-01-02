// 駅前ラジオ, Ekimae Radio: short programs from a small studio by the station. Listening comes first, and the script stays hidden until it's asked for.
import { here } from './where.js';
import { h, fill, go, silent } from './core.js';
import { arena } from './games.js';
import { mike } from './mascot.js';
import { animal } from './art.js';
import { sfx } from './sound.js';
import { react, feeling } from './react.js';
import { spoken, heard, finished, listen, quiz, script, theEnd, shelves } from './talks.js';
const ja = s => h('span', { lang: 'ja' }, s);

// The studio: a window on the tracks, a lamp, a row of microphones and whoever is on today. The bars only move while someone is talking.
const mic = x => `<g transform="translate(${x} 150)"><path d="M0 12v12" stroke="#5A6670" stroke-width="4"/><rect x="-11" y="22" width="22" height="4.500" rx="2" fill="#5A6670"/><rect x="-9" y="-16" width="18" height="30" rx="9" fill="#3B4A54"/><path d="M-9-4h18M-9 3h18" stroke="#8C98A0" stroke-width="2"/></g>`;
const cans = `<g transform="translate(0 -4)"><path d="M-26-4q-2-27 26-27t26 27" fill="none" stroke="#28405E" stroke-width="5"/><rect x="-32" y="-10" width="11" height="18" rx="5" fill="#C4402F"/><rect x="21" y="-10" width="11" height="18" rx="5" fill="#C4402F"/></g>`;
function studio(t) {
  const cast = [...new Set(t.lines.map(l => l.who))].filter(w => w !== 'ミケ'), cat = t.lines.some(l => l.who === 'ミケ'), from = cat ? 165 : 120, step = (350 - from) / Math.max(1, cast.length - 1);
  const el = h('div.set.studio', { 'aria-hidden': 'true' }), art = h('div.art');
  art.innerHTML = `<svg viewBox="0 30 400 172" preserveAspectRatio="xMidYMid meet" overflow="visible"><rect x="-1500" y="-300" width="3400" height="700" fill="#F3E3CC"/><rect x="-1500" y="-300" width="3400" height="334" fill="#B5654A"/>
<rect x="84" y="42" width="176" height="50" rx="6" fill="#BDE4F4"/><svg x="84" y="42" width="176" height="50" viewBox="84 42 176 50"><path d="M84 80q40-18 88-4t88-6v24H84z" fill="#A9CF94"/><g class="passing"><rect x="96" y="64" width="110" height="20" rx="6" fill="#FFFBF5"/><rect x="96" y="76" width="110" height="5" fill="#2F7FC1"/><path d="M104 68h14v6h-14zM124 68h14v6h-14zM144 68h14v6h-14zM164 68h14v6h-14zM184 68h14v6h-14z" fill="#7CC8EA"/></g></svg><rect x="84" y="42" width="176" height="50" rx="6" fill="none" stroke="#8C5A3C" stroke-width="5"/>
<g class="onair"><rect x="284" y="44" width="92" height="28" rx="6" fill="#4A2A26"/><text x="330" y="64" text-anchor="middle" font-size="16" font-weight="700" fill="#FFF4DC" font-family="system-ui,sans-serif">ON AIR</text></g>
<g class="bars" fill="#C4402F">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${20 + i * 8}" y="${52}" width="5" height="34" rx="2.5" style="--i:${i}"/>`).join('')}</g>
${cast.map((w, i) => { const f = spoken().people[w].face, x = cast.length === 1 && !cat ? 200 : from + i * step; return `<g data-who="${i}">${animal(f === 'speaker' ? 'penguin' : f, x, 126, .95, '', '', cans)}</g>`; }).join('')}
<rect x="-1500" y="174" width="3400" height="300" fill="#A06A3C"/><rect x="-1500" y="170" width="3400" height="8" fill="#C98F5A"/>${cast.map((w, i) => mic((cast.length === 1 && !cat ? 200 : from + i * step) - 34)).join('')}</svg>`;
  fill(el, art, cat && h('div.cat', mike('happy', 84)));
  return { el, who: (who, l) => { const i = cast.indexOf(who); art.querySelectorAll('[data-who]').forEach((x, n) => x.classList.toggle('on', n === i)); el.dataset.talk = who === 'ミケ' ? 'mike' : who ? 'npc' : ''; if (l) react(who === 'ミケ' ? el.querySelector('.cat') : art.querySelector(`[data-who="${i}"]`), feeling(l.en, l.feel)); } };
}
export function playRadio(id) {
  const t = spoken().radio.find(x => x.id === id); if (!t) return void go('#/library/radio');
  const g = arena('Ekimae Radio', '#/library/radio'), air = studio(t); here({ title: t.en, level: t.level }); g.score(t.level); let right = null;
  const names = [...new Set(t.lines.map(l => l.who))].map((w, i) => [i > 0 && ', ', ja(w), ` (${spoken().people[w].en.split(',')[0]})`]);
  const intro = () => { fill(g.stage, h('div.q.talkintro', air.el, h('p.kicker', t.about), h('h1', { lang: 'ja' }, t.title.replace(/\[[^\]]*\]|=\S*| /g, '')), h('p.cue', t.en), h('p.muted', 'On air: ', names))); fill(g.foot, silent() ? [h('p.muted', 'There\'s no sound right now, so you\'ll read this one.'), h('button.btn.main.wide', { onclick: () => read(ask) }, 'Read the programme')] : h('button.btn.main.wide', { onclick: tune }, 'Tune in')); g.foot.querySelector('.main').focus({ preventScroll: true }); };
  const play = (title, button, done) => listen(g, t, { scene: air, title, button, done }), tune = () => play(t.en, 'I\'m ready for the questions', ask);
  const ask = () => quiz(g, t, { again: back => (silent() ? read(back) : play('Listen again', 'Back to the question', back)), done: n => { right = n; result(); } });
  const read = (then, button = 'On to the questions') => script(g, t, { title: t.title, sub: t.en, button, done: then });
  const result = () => { g.foot.className = 'foot'; g.keys = null; air.who(''); fill(g.stage, h('div.q.talkintro', air.el, h('h1', right === t.ask.length ? 'You caught everything!' : 'That\'s all for today'), h('p.cue', `${right} of ${t.ask.length} right first time.`), h('p.muted', 'Want to see what they said? Tap any word in the script to look it up.'))); fill(g.foot, h('div.stack', h('button.btn.main.wide', { onclick: () => read(end, 'Finish') }, 'Read the script'), h('button.btn.wide', { onclick: end }, 'Finish'))); g.foot.querySelector('.main').focus({ preventScroll: true }); };
  async function end() {
    await finished(id); if (!g.live) return; const list = spoken().radio, next = list.slice(list.indexOf(t) + 1).find(x => !heard(x.id)) || list.find(x => !heard(x.id)); sfx('win');
    theEnd(g, t, { pic: mike(right === t.ask.length ? 'love' : 'cheer', 140), title: 'See you next time!', lead: `You've listened to ${list.filter(x => heard(x.id)).length} of ${list.length} programs.`, links: [next && h('a.btn.main.wide', { href: '#/radio/' + next.id }, `Next: ${next.en}`), h('button.btn.wide', { onclick: () => playRadio(id) }, 'Listen again'), h('a.btn.wide', { href: '#/library/radio' }, 'All programs')] });
  }
  intro();
}
export const radioShelves = () => shelves(spoken().radio, t => h('a.tile.talktile', { href: '#/radio/' + t.id }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, heard(t.id) ? '✓' : '聞'), h('span', h('strong', t.en), h('span', t.about), heard(t.id) > 0 && h('small', 'Heard'))), 'heard');
