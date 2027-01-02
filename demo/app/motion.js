// A friendly note for anyone whose device asks for less motion. Many people don't know that setting is on. It's shown once, only then, and never during a lesson or setup.
// It stays available in Settings. The website has the same one (kakueki.app, src/page.mjs), so keep the words in step.
import { h, fill, sheet, toast, S } from './core.js';
const less = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') || { matches: false }, KEY = 'kk-motion-note';
// Checked against each system's own help pages in January 2027: [name, "On …", steps, last step to see motion, last step to hold still, a note].
export const SYSTEMS = {
  mac: ['Mac', 'On this Mac', ['Open the Apple menu and choose System Settings.', 'Choose Accessibility, then Motion.'], 'Turn off Reduce motion.', 'Turn on Reduce motion.', 'In macOS 15 and earlier, it\'s under Accessibility, then Display.'],
  iphone: ['iPhone', 'On this iPhone', ['Open the Settings app.', 'Tap Accessibility, then Motion.'], 'Turn off Reduce Motion.', 'Turn on Reduce Motion.'],
  ipad: ['iPad', 'On this iPad', ['Open the Settings app.', 'Tap Accessibility, then Motion.'], 'Turn off Reduce Motion.', 'Turn on Reduce Motion.'],
  windows: ['Windows', 'On this PC', ['Open Start, then Settings.', 'Choose Accessibility, then Visual effects.'], 'Turn on Animation effects.', 'Turn off Animation effects.', 'In Windows 10, choose Ease of Access, then Display. The switch is called Show animations in Windows.'],
  android: ['Android', 'On this device', ['Open the Settings app.', 'Tap Accessibility, then Color and motion.'], 'Turn off Remove animations.', 'Turn on Remove animations.', 'On a Samsung Galaxy, tap Accessibility, then Vision enhancements or Visibility enhancements. The switch is called Reduce animations or Remove animations. On other makes, search Settings for "animations".'],
  chromebook: ['Chromebook', 'On this Chromebook', ['Select the time, then Settings.', 'Choose Accessibility, then Display and magnification.'], 'Turn off Reduced animations.', 'Turn on Reduced animations.', 'If you don\'t see that, look for Remove animations under Color and motion.'],
  gnome: ['Linux with GNOME, such as Ubuntu or Fedora', 'On GNOME, such as Ubuntu or Fedora', ['Open Settings.', 'Choose Accessibility, then Seeing.'], 'Turn off Reduced Motion.', 'Turn on Reduced Motion.', 'In GNOME 47 to 49 the switch is called Animation Effects, and it\'s on when things can move. In 44 to 46 it\'s called Reduce Animation.'],
  kde: ['Linux with KDE Plasma', 'On KDE Plasma', ['Open System Settings.', 'Choose Animations.'], 'Move Global animation speed away from Instant.', 'Move Global animation speed to Instant.', 'In Plasma 6.0 to 6.3, choose Workspace Behavior, then General Behavior. On other Linux desktops, look for animations or effects in the system\'s settings.'],
};
// An iPad asks for the Mac version of pages, but a Mac has no touch screen. Linux doesn't say which desktop it runs, so both are shown.
export function systemOf(ua = navigator.userAgent, touch = navigator.maxTouchPoints) {
  return /iPhone|iPod/.test(ua) ? ['iphone'] : /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1) ? ['ipad'] : /Android/.test(ua) ? ['android'] : /CrOS/.test(ua) ? ['chromebook'] : /Windows/.test(ua) ? ['windows'] : /Macintosh/.test(ua) ? ['mac'] : /Linux|X11/.test(ua) ? ['gnome', 'kde'] : [];
}
export const stepsFor = (k, moving = true) => [...SYSTEMS[k][2], SYSTEMS[k][moving ? 3 : 4]];
const how = (k, title, tag) => [h(tag, title), h('ol.msteps', stepsFor(k, less.matches).map(s => h('li', s))), SYSTEMS[k][5] && h('p.muted', SYSTEMS[k][5])];

let shut = null;
function show() {
  const mine = systemOf(), others = Object.keys(SYSTEMS).filter(k => !mine.includes(k)), title = less.matches ? 'Everyone\'s holding still' : 'Motion settings', head = h('h2', { tabindex: -1, autofocus: true }, title);
  const close = sheet(title, h('div.motion', head,
    less.matches ? [h('p', 'Kakueki normally moves: trains roll in and the passengers wander about. Your device has a setting on that asks for less motion, so we\'ve kept everything still.'), h('p', 'If you like it this way, there\'s nothing to do, and everything works just the same. If you didn\'t know it was on, here\'s how to change it:')]
      : h('p', 'Motion is on. If you\'d rather have everyone hold still, your device has a setting for that, and Kakueki follows it:'),
    mine.map(k => how(k, SYSTEMS[k][1], 'h3')), h('details', { open: !mine.length }, h('summary', mine.length ? 'Other devices' : 'Choose your device'), others.map(k => how(k, SYSTEMS[k][0], 'h3'))),
    h('p.muted', 'This changes your other apps too. You can find these steps again in Settings.')));
  head.focus({ preventScroll: true }); head.closest('dialog').scrollTop = 0; shut = () => { shut = null; if (head.isConnected) close(); };
}
const told = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return true; } }; // if it can't be remembered, it would come back every time
// The pages where nothing would be interrupted.
export const quiet = hash => ['', 'games', 'library', 'tests', 'progress', 'station', 'settings', 'card'].includes(hash.split('/')[1] || '');
const free = () => S.user && S.data && quiet(location.hash) && !document.body.classList.contains('playing') && !document.querySelector('dialog[open],.player,.welcome,.traindoors') && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
let timer; export function motionNote() {
  clearTimeout(timer); if (!less.matches || told()) return;
  timer = setTimeout(() => { if (!less.matches || told() || !free()) return; try { localStorage.setItem(KEY, '1'); } catch { return; } show(); }, 900);
}
// In Settings, whatever the device says.
export function motionPanel() {
  const now = h('p.muted', { role: 'status' }), box = h('div.panel.form', h('h2', 'Motion'), now, h('button.btn', { type: 'button', onclick: show }, 'How to change it'));
  const draw = () => fill(now, less.matches ? 'Your device is set to reduce motion, so Kakueki is holding still.' : 'The train and everyone in town can move. Kakueki follows your device\'s motion setting.'); draw(); box.redraw = draw; box.classList.add('motionset'); return box;
}
less.addEventListener?.('change', () => {
  document.querySelector('.motionset')?.redraw(); if (less.matches) return motionNote();
  const was = shut; was?.(); if (was || told()) toast('Motion is on. Everyone can move again!');
});
