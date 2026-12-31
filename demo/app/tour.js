// A short tutorial for someone's first visit. It can be left at any point and opened again from Settings.
import { h, fill, saveSettings, speak, muted } from './core.js';
import { mike } from './mascot.js';
import { canDonate, donateButtons } from './donate.js';
export function tour(page) {
  let at = 0; const leave = to => { saveSettings({ tour: true }); location.hash = to; }, jp = t => h('span', { lang: 'ja' }, t);
  const row = (a, b, c) => h('li', h('b', { lang: 'ja', 'aria-hidden': 'true' }, a), h('span', h('strong', b), h('small', c)));
  const STEPS = [
    () => ['wave', 'Welcome aboard!', h('p', 'I\'m Mike. Kakueki works like a train line: every ', h('strong', 'line'), ' is a level, and every ', h('strong', 'stop'), ' is a set of short lessons.'), h('ul.tourlist', row('線', 'Lines', 'Kana first, then N5 up to N1. There are lines for daily life and Tokyo speech too.'), row('駅', 'Stops', 'Learn a few new things, then read, play or chat with them.'))],
    () => ['happy', 'Before we depart', h('ul.tourlist',
      row('英', 'Japanese, taught in English', 'English is the only language we teach in for now. We\'d like to add more, but there\'s no date yet.'),
      row('新', 'This is early access', 'Expect rough edges and frequent changes. Kakueki is built with heavy use of AI, so if something looks wrong, please tell us.'),
      row('無', 'Free and open source, for good', canDonate() ? 'You\'ll never need to pay. If you\'d like to help fund the app, you can give once or subscribe monthly. It doesn\'t unlock anything.' : 'You\'ll never need to pay, and nothing is locked.')), donateButtons('.quiet')],
    () => {
      const said = h('p', { role: 'status' }), opts = ['a', 'ki', 'nu'].map(r => h('button.opt', { type: 'button', onclick: e => { const ok = r === 'a'; opts.forEach(o => { o.classList.remove('no'); }); e.currentTarget.classList.add(ok ? 'ok' : 'no'); said.textContent = ok ? 'That\'s it! You can read your first Japanese letter.' : 'Not that one. あ is "a", as in "father". Try again.'; if (ok) { opts.forEach(o => { o.disabled = true; }); if (!muted()) speak('あ'); next.textContent = 'Next'; } } }, r));
      return ['happy', 'Try a question', h('p', jp('あ'), ' sounds like the "a" in "father". Which one is it?'), h('p.tourkana', { lang: 'ja' }, 'あ'), h('div.opts', opts), said, h('p.muted', 'Wrong answers are fine. Kakueki explains them, then asks again later.')];
    },
    () => ['conductor', 'Reviews keep it in your head', h('p', 'Each word comes back just before you\'d forget it. Ones you know well wait longer.'), h('ul.tourlist', row('復', 'When reviews are ready', 'They\'re at the top of your map. A few minutes is plenty.'), row('休', 'When you take a break', 'Nothing is lost, and your streak waits for you.'))],
    () => ['proud', 'More than lessons', h('p', 'Look along the menu whenever you want a change.'), h('ul.tourlist', row('遊', 'Games', 'Quick ones, plus writing practice.'), row('読', 'Read', 'Stories, manga and side quests. Tap a word to see what it means.'), row('試', 'Tests', 'Kana, kanji and JLPT-style practice.'), row('録', 'Progress', 'What you\'ve learned, and what you still remember.'))],
    () => ['cheer', 'Where would you like to start?', h('p', 'You can change your mind at any time.'), h('div.stack', h('button.btn.main.wide', { onclick: () => leave('#/') }, 'I\'m new to Japanese'), h('button.btn.wide', { onclick: () => leave('#/placement') }, 'I know some already')), h('p.muted', 'If you know some, a short quiz finds the right stop for you.')],
  ];
  const next = h('button.btn.main', { onclick: () => show(at + 1) }, 'Next'), back = h('button.btn', { onclick: () => show(at - 1) }, 'Back');
  function show(i) {
    at = i; const [mood, title, ...kids] = STEPS[i](), last = i === STEPS.length - 1, head = h('h1', { tabindex: -1 }, title); next.textContent = i === 2 ? 'Skip this one' : 'Next';
    fill(page, h('div.tour', h('p.tourbar', h('span.vh', `Step ${i + 1} of ${STEPS.length}`), STEPS.map((_, k) => h('i', { class: k === i ? 'here' : k < i ? 'past' : '' }))), mike(mood, 120), head, ...kids, h('div.row.tournav', i > 0 && back, !last && next), !last && h('button.btn.quiet.wide', { onclick: () => leave('#/') }, 'Skip the tutorial'))); head.focus({ preventScroll: true }); scrollTo(0, 0);
  }
  show(0);
}
