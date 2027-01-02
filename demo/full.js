// The demo is a sample. The big sections that it leaves out lead here instead, with a way to get them.
import { h, fill } from './app/core.js';
import { mike } from './app/mascot.js';
import { DEMO, FULL } from './app/sizes.js';
const NAMES = { abroad: 'Visiting and living in Japan', manners: 'Manners', psa: 'Public notices', food: 'Food and allergies', gestures: 'Symbols and gestures', karaoke: 'Karaoke', drugstore: 'The drugstore', vending: 'Vending machines', express: 'Timed lessons', places: 'Around Japan', exam: 'Practice tests', graded: 'Graded tests', heart: 'How are you, really?', room: 'My Room', 'station-life': 'My Station', parents: 'Parental controls' };
// A page inside a section, such as one vending machine game, still opens when the demo has it.
const HAS = { manners: ['take', 'sign'], gestures: ['hands', 'ok'], vending: ['buy', 'pay'], karaoke: ['remote'], drugstore: ['which'], exam: ['N5'] };
export const fullOnly = (a, b) => Object.hasOwn(NAMES, a) && !(HAS[a] || []).includes(b);
export function fullPage(page, a) {
  fill(page, h('header.phero', h('div', h('h1', { tabindex: -1 }, NAMES[a]), h('p', 'This part is in the full app. The demo has a sample of the rest: lessons, manga, stories, games, side quests and five anime series.')), mike('love', 104)),
    h('div.stack', h('a.btn.main.wide', { href: '/download/', target: '_top' }, 'Get the full app. It\'s free'), h('a.btn.wide', { href: '#/library/quests' }, 'See the demo\'s side quests'), h('a.btn.wide', { href: '#/' }, 'Back to the map')));
}

// What's here, and what's in the full app, in place of a row of zeros.
const WORDS = { lessons: ['lesson', 'lessons'], words: ['word', 'words'], kanji: ['kanji', 'kanji'], grammar: ['grammar point', 'grammar points'], talks: ['conversation', 'conversations'], questions: ['practice question', 'practice questions'], manga: ['manga', 'manga'], anime: ['anime episode', 'anime episodes'] };
const say = (o, more = '') => { const l = Object.keys(WORDS).filter(k => o[k] > 0).map(k => `${o[k].toLocaleString('en')} ${more}${WORDS[k][o[k] === 1 ? 0 : 1]}`); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0] || ''; };
export function courseCard() {
  const row = l => {
    const here = DEMO.levels[l], all = FULL.levels[l]; if (!here.lessons) return h('li', h('h3', l), h('p.infull', h('strong', 'In the full app'), say(all) + '.'));
    const more = Object.fromEntries(Object.keys(WORDS).map(k => [k, all[k] - here[k]])), whole = ['lessons', 'words', 'kanji', 'grammar'].every(k => !more[k]);
    return h('li', h('h3', l), h('p.inhere', h('strong', 'In this demo'), `${whole ? `The whole ${l} course: ` : ''}${say(here)}.`), h('p.infull', h('strong', 'In the full app'), `All of that, plus ${say(more, 'more ')}.`));
  };
  return h('div.panel.form.sizes', h('h2', 'What\'s in the demo, and in the full app'), h('p.muted', `The demo is a free sample. The full app is free too, and you download it to get every level from N5 to N1, ${FULL.quests - DEMO.quests} more side quests, My Room, My Station and more.`), h('ul', Object.keys(FULL.levels).map(row)), h('a.btn.main.wide', { href: '/download/', target: '_top' }, 'Get the full app. It\'s free'));
}
