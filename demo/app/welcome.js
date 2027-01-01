// The very first visit. It starts with reading a real word, and the practical notes come after.
import { h, fill, S, $app, saveSettings, sayBtn } from './core.js';
import { mike } from './mascot.js';
import { canDonate, donateButtons } from './donate.js';
import { startLesson } from './learn.js';
import { demoButton } from './progress-file.js';
import { diorama, parked } from './diorama.js';
const jp = t => h('span', { lang: 'ja' }, t), row = (a, b, c) => h('li', h('b', { lang: 'ja', 'aria-hidden': 'true' }, a), h('span', h('strong', b), h('small', c)));
export function welcome() {
  const page = h('main.page.welcome', { tabindex: -1 }), leave = () => saveSettings({ tour: true }); fill($app(), page);
  const begin = () => { leave(); history.replaceState(null, '', '#/'); startLesson(S.content.stations.find(s => s.line === 'KANA').id); };
  const read = () => {
    const cat = h('div.wcat', mike('wave', 124)), said = h('p.wsaid', { role: 'status' }, 'Put the two together. What does it say?'), word = h('div.wword', [['ね', 'ne'], ['こ', 'ko']].map(([k, r]) => h('div.wkana', h('b', { lang: 'ja' }, k), h('span', r))));
    const opts = ['koko', 'neko', 'nene'].map(r => h('button.opt', { type: 'button', onclick: e => {
      if (r !== 'neko') { e.currentTarget.classList.add('near'); said.textContent = 'Nearly! Read from the left: ne, then ko.'; return; }
      opts.forEach(o => { o.disabled = true; o.classList.remove('near'); }); e.currentTarget.classList.add('ok'); fill(cat, mike('love', 124)); word.classList.add('joined');
      fill(title, 'You just read Japanese!'); fill(said, h('strong', jp('ねこ'), ' means "cat". That\'s me!'), h('span', 'Now say it out loud: ', h('b', 'neko'), '.'), sayBtn('ねこ')); fill(nav, h('button.btn.main.wide', { onclick: () => show(1) }, 'Next')); nav.firstChild.focus({ preventScroll: true });
    } }, r)), title = h('h1', { tabindex: -1 }, 'Hi, I\'m Mike! Let\'s read a word.'), nav = h('div.stack', h('button.btn.quiet.wide', { onclick: () => show(1) }, 'Skip this'));
    return [stand(cat), title, word, h('div.opts', opts), said, nav];
  };
  const how = () => [stand(h('div.wcat', mike('conductor', 116)), true), h('h1', { tabindex: -1 }, 'All aboard!'), h('ul.tourlist', row('駅', 'Every stop is a few short lessons', 'Learn something new, then play, read or chat with it.'), row('復', 'Mike brings words back', 'Each one returns just before you\'d forget it.'), row('休', 'Take a break whenever you like', 'You never lose anything, however long you\'re away.')), h('div.stack', h('button.btn.main.wide', { onclick: () => show(2) }, 'Next'))];
  const start = () => [stand(h('div.wcat', mike('excited', 116)), true), h('h1', { tabindex: -1 }, 'Where shall we start?'), h('div.stack', h('button.btn.main.wide', { onclick: begin }, 'I\'m new to Japanese'), h('button.btn.wide', { onclick: () => { leave(); location.hash = '#/placement'; } }, 'I know some already'), demoButton(leave), h('button.btn.quiet.wide', { onclick: () => { leave(); location.hash = '#/'; } }, 'Look around first')),
    h('ul.wnotes', h('li', h('strong', 'Free and open source, for good. '), canDonate() ? 'Nothing is locked. You can help fund it if you\'d like to.' : 'Nothing is locked.'), h('li', h('strong', 'Early access, built with heavy use of AI. '), 'Expect rough edges, and tell us if something looks wrong.'), h('li', h('strong', 'Taught in English '), 'for now.')), donateButtons('.quiet')];
  // Mike on the platform of the Kana line, and from the second step his train is in.
  const stand = (cat, train) => { const d = diorama('KANA', '.dio-welcome'); d.append(h('i.dio-plat'), train ? parked() : '', cat); return d; };
  const STEPS = [read, how, start];
  function show(i) { const kids = STEPS[i](); fill(page, h('p.tourbar', h('span.vh', `Step ${i + 1} of ${STEPS.length}`), STEPS.map((_, k) => h('i', { class: k === i ? 'here' : k < i ? 'past' : '' }))), ...kids); page.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0); }
  show(0);
}
