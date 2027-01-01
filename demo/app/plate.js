// A builder's plate, like the metal one on the side of a real train. Ours says plainly that AI did much of the building.
import { h } from './core.js';
export const plate = () => h('section.plate', { 'aria-labelledby': 'plate-h' }, h('p.plate-top', h('span', { lang: 'ja' }, '製造銘板'), h('span', 'Builder\'s plate')),
  h('h2', { id: 'plate-h' }, 'Built with heavy use of AI'), h('p', 'AI wrote most of Kakueki\'s code, lessons and stories, and drew most of its pictures. The Japanese voices are computer-generated too.'),
  h('p', 'No native speaker has checked the lessons yet. They\'re still good practice, but from N2 up, work with a tutor as well. Plenty of online platforms offer one-to-one lessons.'),
  h('p', 'AI can get things wrong, so check anything important with a teacher, a dictionary or a native speaker. ', h('a', { href: 'https://github.com/wittywilla/Kakueki/issues', target: '_blank', rel: 'noopener' }, 'Tell us about a mistake', h('span.vh', ' (opens in a new tab)'))));
// The small one, for the map and the sign-in page.
export const plateLine = href => { const kids = [h('span', { lang: 'ja' }, '銘板'), ' Built with heavy use of AI']; return h('p.plateline', href ? h('a', { href }, kids) : h('span', kids)); };
