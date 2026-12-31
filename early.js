// Runs before the page is drawn, so nothing flickers.
(function () {
  var root = document.documentElement, mode = document.currentScript.getAttribute('data-doors'), came = false; root.classList.add('has-js');
  try { if (localStorage.getItem('kakueki-still')) root.classList.add('still'); } catch (e) {}
  try { came = sessionStorage.getItem('kakueki-doors'); if (mode) sessionStorage.removeItem('kakueki-doors'); } catch (e) {}
  if (!mode || (mode === 'arriving' && !came) || root.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.classList.add('shut', 'arriving');
  setTimeout(function () { root.classList.remove('arriving', 'shut'); }, 6000); // whatever happens, the doors open
})();
