// From N2 up, the lessons are good practice but not enough on their own, and no native speaker has checked them. This says so once, kindly, at the top of those lines.
// It stays folded once someone has closed it, and can always be opened again. No tutoring service is named on purpose.
import { h } from './core.js';
const LINES = ['N2', 'N1'], KEY = 'kk-tutor';
const closed = () => { try { return localStorage.getItem(KEY) === 'closed'; } catch { return false; } };
export const tutorNote = line => LINES.includes(line) && h('details.tutor', { open: !closed(), ontoggle: e => { try { localStorage.setItem(KEY, e.currentTarget.open ? 'open' : 'closed'); } catch {} } },
  h('summary', h('span', { lang: 'ja', 'aria-hidden': 'true' }, '先生'), 'Time to find a tutor, too'),
  h('p', `Kakueki is good practice at ${line}. But AI wrote these lessons and no native speaker has checked them, so a few things may be wrong or sound unnatural.`),
  h('p', 'From here on, work with a tutor as well. They\'ll hear what an app can\'t, like whether you sound natural and polite enough. Plenty of online platforms offer one-to-one lessons.'));
