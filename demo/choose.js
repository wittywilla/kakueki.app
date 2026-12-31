// The first thing in the demo: a short level check, or pick a level yourself. Nothing is made up, so the app opens with only what the person says they know.
import { begin } from './server.js';
import { h, fill } from './app/core.js';
import { mike } from './app/mascot.js';
const LEVELS = [
  ['zero', 'あ', 'I\'m brand new', 'Start with the very first sounds.'], ['hiragana', 'ひ', 'I can read hiragana', 'Start with katakana.'], ['kana', 'カ', 'I can read hiragana and katakana', 'Start with your first words.'],
  ['some', '話', 'I know some basics', 'Start halfway through N5, with numbers, time and simple verbs behind you.'], ['n5', '駅', 'I\'ve finished N5, or gone further', 'Start with daily life and how Tokyo talks. The demo has no N4 to N1 lessons, but the full app does.'],
];
export const choose = () => new Promise(done => {
  const pick = async (level, hash) => { document.querySelectorAll('.choose button').forEach(b => (b.disabled = true)); if (hash) history.replaceState(null, '', hash); await begin(level); done(); };
  fill(document.getElementById('app'), h('main.page.choose', { tabindex: -1 }, mike('wave', 116), h('h1', 'Where shall we start?'), h('p.lead', 'Tell Mike how much Japanese you know. You can change it later.'),
    h('div.panel', h('h2', 'Not sure?'), h('p', 'Answer 8 to 25 quick questions and we\'ll find your stop.'), h('button.btn.main.wide', { onclick: () => pick('zero', '#/placement') }, 'Check my level')),
    h('h2', 'Or choose for yourself'), h('div.levels', LEVELS.map(([id, jp, name, about]) => h('button.tile', { onclick: () => pick(id) }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, jp), h('span', h('strong', name), h('span', about)))))));
});
