// Runs before the page is drawn, so nothing flickers.
document.documentElement.classList.add('has-js');
try { if (localStorage.getItem('kakueki-still')) document.documentElement.classList.add('still'); } catch (e) {}
