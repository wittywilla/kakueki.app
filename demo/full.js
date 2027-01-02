// The demo is a sample. The big sections that it leaves out lead here instead, with a way to get them.
import { h, fill } from './app/core.js';
import { mike } from './app/mascot.js';
const NAMES = { abroad: 'Visiting and living in Japan', manners: 'Manners', psa: 'Public notices', food: 'Food and allergies', gestures: 'Symbols and gestures', karaoke: 'Karaoke', drugstore: 'The drugstore', vending: 'Vending machines', express: 'Timed lessons', places: 'Around Japan', exam: 'Practice tests', graded: 'Graded tests', heart: 'How are you, really?', room: 'My Room', 'station-life': 'My Station', parents: 'Parental controls' };
// A page inside a section, such as one vending machine game, still opens when the demo has it.
const HAS = { manners: ['take', 'sign'], gestures: ['hands', 'ok'], vending: ['buy', 'pay'], karaoke: ['remote'], drugstore: ['which'], exam: ['N5'] };
export const fullOnly = (a, b) => Object.hasOwn(NAMES, a) && !(HAS[a] || []).includes(b);
export function fullPage(page, a) {
  fill(page, h('header.phero', h('div', h('h1', { tabindex: -1 }, NAMES[a]), h('p', 'This part is in the full app. The demo has a sample of the rest: lessons, manga, stories, games, side quests and five anime series.')), mike('love', 104)),
    h('div.stack', h('a.btn.main.wide', { href: '/download/', target: '_top' }, 'Get the full app. It\'s free'), h('a.btn.wide', { href: '#/library/quests' }, 'See the demo\'s side quests'), h('a.btn.wide', { href: '#/' }, 'Back to the map')));
}
