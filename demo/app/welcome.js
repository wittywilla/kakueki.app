// The very first visit. It starts with reading a real word, and the practical notes come after. Each step has its own address, so Back and a reload both work.
import { h, fill, S, $app, go, saveSettings, sayBtn, toast } from './core.js';
import { mike } from './mascot.js';
import { startLesson } from './learn.js';
import { demoButton } from './progress-file.js';
import { parentsLink } from './parental.js';
import { setupExtras, setupDone, cards, asksTitle, asksLead } from './permissions.js';
import { awayStep, awayChoice, addAway, awaySays } from './away.js';
import { diorama, parked } from './diorama.js';
const jp = t => h('span', { lang: 'ja' }, t), row = (a, b, c) => h('li', h('b', { lang: 'ja', 'aria-hidden': 'true' }, a), h('span', h('strong', b), h('small', c)));
// The full app carries everything, so it can also be told to use a server. A browser or Kakueki Lite is already on one, and so is a phone visiting someone's desktop app.
const whole = () => S.user.inside || (S.user.desktop && /^(localhost|127\.\d+\.\d+\.\d+|\[::1\])$/.test(location.hostname) && !/ KakuekiClient\//.test(navigator.userAgent));
export function welcome(returning) {
  const extra = setupExtras(), away = awayStep(), page = h('main.page.welcome', { tabindex: -1 }), at = Math.max(0, Math.min(3 + !!whole() + !!away + !!extra.length, (+location.hash.split('/')[2] || 1) - 1)), leave = () => { setupDone(); return saveSettings({ tour: true }); }, step = d => go('#/welcome/' + (at + 1 + d)), on = () => h('button.btn.main.wide', { type: 'button', onclick: () => step(1) }, 'Next'), back = () => h('button.btn.quiet.wide', { type: 'button', onclick: () => step(-1) }, 'Back');
  const begin = () => { leave(); history.replaceState(null, '', '#/'); startLesson(S.content.stations.find(s => s.line === 'KANA').id); };
  const read = () => {
    const cat = h('div.wcat', mike('wave', 124)), said = h('p.wsaid', { role: 'status' }, 'Put the two together. What does it say?'), word = h('div.wword', [['ね', 'ne'], ['こ', 'ko']].map(([k, r]) => h('div.wkana', h('b', { lang: 'ja' }, k), h('span', r))));
    const opts = ['koko', 'neko', 'nene'].map(r => h('button.opt', { type: 'button', onclick: e => {
      if (r !== 'neko') { opts.forEach(o => o.classList.remove('near')); e.currentTarget.classList.add('near'); said.textContent = 'Not quite! Read from the left: ne, then ko.'; return; }
      opts.forEach(o => { o.disabled = true; o.classList.remove('near'); }); e.currentTarget.classList.add('ok'); fill(cat, mike('love', 124)); word.classList.add('joined');
      fill(title, 'You just read Japanese!'); fill(said, h('strong', jp('ねこ'), ' means "cat". That\'s me!'), h('span', 'Now say it out loud: ', h('b', 'neko'), '.'), sayBtn('猫')); fill(nav, on()); nav.firstChild.focus({ preventScroll: true });
    } }, r)), title = h('h1', { tabindex: -1 }, 'Hi, I\'m Mike! Let\'s read a word.'), nav = h('div.stack', h('button.btn.quiet.wide', { type: 'button', onclick: () => step(1) }, 'Skip this'));
    return [stand(cat), title, word, h('div.opts', opts), said, nav];
  };
  const place = () => {
    const err = h('p.err', { role: 'alert' }), here = location.hash, server = h('button.btn.wide', { type: 'button', onclick: async () => {
      server.disabled = true; err.textContent = '';
      try { const { join, canJoin } = await import('./join.js'); if (!canJoin()) { server.disabled = false; location.href = 'kakueki-app:server'; return; } const joined = await join({ from: 'setup' }); if (location.hash !== here) return; if (!joined) return welcome(true); dispatchEvent(new Event('kk-line')); if (!S.cards.size) return step(1); await saveSettings({ tour: true }); go('#/permissions'); } // progress from the server already says where they are; what this device can do is still worth asking
      catch { if (location.hash !== here) return; if (!page.isConnected) welcome(true); else server.disabled = false; $app().querySelector('.welcome .err').textContent = 'That didn\'t open. You can carry on here, and connect later in Settings.'; }
    } }, 'Connect to a server');
    if (returning) setTimeout(() => page.isConnected && server.focus({ preventScroll: true }));
    return [stand(h('div.wcat', mike('proud', 116)), true), h('h1', { tabindex: -1 }, 'It\'s all on this device'), h('p', 'The lessons and your progress are right here, so you don\'t need anything else.'), h('p', 'If you, your family or your class has a Kakueki server, you can connect to it and learn on all your devices.'), h('div.stack', h('button.btn.main.wide', { type: 'button', onclick: () => step(1) }, 'Use everything on this device'), server, err), h('p.muted', 'You can change this later in Settings.'), h('div.stack', back())];
  };
  const how = () => [stand(h('div.wcat', mike('conductor', 116)), true), h('h1', { tabindex: -1 }, 'All aboard!'), h('ul.tourlist', row('駅', 'Every stop is a few short lessons', 'Learn something new, then play, read or chat with it.'), row('復', 'Mike brings words back', 'Each one returns just before you\'d forget it.'), row('休', 'Take a break whenever you like', 'You never lose anything, however long you\'re away.')), h('div.stack', on(), back())];
  const notes = () => [stand(h('div.wcat', mike('happy', 116)), true), h('h1', { tabindex: -1 }, 'Good to know'), h('ul.tourlist',
    row('無', 'Actually free, all of it', 'No subscription, no ads, no paid version. It\'s open source too.'),
    row('英', 'Japanese, taught in English', 'We\'d like to add more languages, but there\'s no date yet.'),
    row('新', 'Early access, built with heavy use of AI', 'No native speaker has checked the lessons yet. They\'re still good practice, but from N2 up, work with a tutor too.')), h('div.stack', on(), back())];
  // Kakueki Lite only: everywhere else this is asked while connecting, in join.js.
  const out = () => {
    const [mood, title, lead, ...rest] = awayChoice({ server: away.server, pick: yes => { if (yes) addAway(away.me).then(r => r !== 'added' && toast(awaySays[r])); step(1); } }); // it only matters once they're out, so nobody waits for it here
    return [stand(h('div.wcat', mike(mood, 116)), true), h('h1', { tabindex: -1 }, title), h('p', lead), ...rest, h('div.stack', back())];
  };
  const asks = () => [stand(h('div.wcat', mike('happy', 116)), true), h('h1', { tabindex: -1 }, asksTitle(extra)), h('p', asksLead(extra)), cards(extra), h('div.stack', on(), back())];
  const start = () => [stand(h('div.wcat', mike('excited', 116)), true), h('h1', { tabindex: -1 }, 'Where shall we start?'), h('div.stack', h('button.btn.main.wide', { type: 'button', onclick: begin }, 'I\'m new to Japanese'), h('button.btn.wide', { type: 'button', onclick: () => { leave(); location.hash = '#/placement'; } }, 'I know some already'), demoButton(leave), h('button.btn.quiet.wide', { type: 'button', onclick: () => { leave(); location.hash = '#/'; } }, 'Look around first'), parentsLink()), h('p.muted', 'If you know some, you can pick your level or take a short quiz.'), h('div.stack', back())];
  // Mike on the platform of the Kana line, and from the second step his train is in.
  const stand = (cat, train) => { const d = diorama('KANA', '.dio-welcome'); d.append(h('i.dio-plat'), train ? parked() : '', cat); return d; }, STEPS = [read, ...(whole() ? [place] : []), ...(away ? [out] : []), how, notes, ...(extra.length ? [asks] : []), start];
  fill(page, h('p.tourbar', h('span.vh', `Step ${at + 1} of ${STEPS.length}`), STEPS.map((_, k) => h('i', { class: k === at ? 'here' : k < at ? 'past' : '' }))), ...STEPS[at]()); fill($app(), page); scrollTo(0, 0);
  if (!returning) setTimeout(() => page.isConnected && page.querySelector('h1').focus({ preventScroll: true })); // once the page itself has been given focus
}
