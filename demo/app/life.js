// Saves work, and battery: anyone who's scrolled out of sight stands still until they're back. mascot.css has the pause.
const WHO = '.pal,.dio-pal,.mike,.sideview,.gtrain', seen = new WeakSet(), root = document.getElementById('app');
if (root && 'IntersectionObserver' in globalThis) {
  const eye = new IntersectionObserver(es => { for (const e of es) e.target.classList.toggle('resting', !e.isIntersecting); }, { rootMargin: '40px' });
  let due = false; const look = () => { due = false; for (const el of root.querySelectorAll(WHO)) if (!seen.has(el)) { seen.add(el); eye.observe(el); } };
  new MutationObserver(() => { if (!due) { due = true; requestAnimationFrame(look); } }).observe(root, { childList: true, subtree: true }); look();
}
