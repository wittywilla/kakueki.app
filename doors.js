// Closes the doors on one page and opens them on the next. early.js draws them already closed when a page is arrived at this way.
const root = document.documentElement, KEY = 'kakueki-doors', wait = ms => new Promise(r => setTimeout(r, ms)), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('still');
export async function leave(url) {
  if (calm()) return void (location.href = url);
  try { sessionStorage.setItem(KEY, '1'); } catch {}
  root.classList.remove('arriving'); root.classList.add('shut'); await wait(620); location.href = url;
}
export function openDoors() { if (!root.classList.contains('shut')) return; document.querySelector('.curtain').getBoundingClientRect(); root.classList.remove('arriving'); requestAnimationFrame(() => root.classList.remove('shut')); }
addEventListener('pageshow', e => { if (e.persisted) openDoors(); }); // back and forward bring a page back as it was left: with its doors closed
