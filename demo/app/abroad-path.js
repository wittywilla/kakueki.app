// "What are you here for?" One light question with four answers. It only suggests what to try next: nothing is ever hidden or locked.
// pathQuestion() can go anywhere: on the map, in Settings, or as a step in the welcome. Give it what to do afterwards.
import { h, setting, saveSettings } from './core.js';
export const PATHS = {
  visit: { jp: '旅行', name: 'Visiting Japan', about: 'A trip, short or long', title: 'Ten things for your first trip', lead: 'Most useful first. Pick any of them, in any order.',
    parts: [['Before you fly', ['emergency', 'understand', 'food', 'arrival']], ['Where you sleep and what you eat', ['hotel', 'inn', 'shopping']], ['Out and about', ['sights', 'clinic', 'disaster']]] },
  move: { jp: '引っ越し', name: 'Moving to Japan', about: 'For work, study, family or a change', title: 'Your first month', lead: 'Roughly the order most people need them. Yours may be different, and that\'s fine.',
    parts: [['Before you go', ['emergency', 'understand', 'home', 'status']], ['Your first two weeks', ['cityhall', 'insurance', 'phone', 'bank']], ['Settling in', ['movein', 'neighbours', 'clinic', 'disaster']]] },
  live: { jp: '暮らし', name: 'Already living there', about: 'The next step from getting by', title: 'Feeling at home', lead: 'For things that come up once you\'ve settled in.',
    parts: [['Work and money', ['work', 'contract', 'atwork', 'tax']], ['Looking after yourself', ['clinic', 'talk', 'rights', 'fairness']], ['Everything else', ['licence', 'school', 'pets', 'leaving']]] },
  joy: { jp: '楽しみ', name: 'Just for the joy of it', about: 'No plans, just curious', title: 'A taste of Japan from home', lead: 'Little scenes that are fun even if you never pack a bag.',
    parts: [['Try one', ['inn', 'food', 'sights', 'manners', 'shopping']]] },
};
export const pathNow = () => (Object.hasOwn(PATHS, setting('path') || '') ? setting('path') : null);
// Asked once. After that, people change it in Settings or on the page itself.
export const pathAsked = () => !!setting('path');
export function pathQuestion({ done = () => {}, skip = true, title = 'What brings you to Japanese?', heading = 'h2' } = {}) {
  const choose = async k => { await saveSettings({ path: k }); done(k); }, now = pathNow();
  return h('section.pathask', { 'aria-label': title }, h(heading, title), h('p.muted', 'We\'ll suggest things to try. Everything stays open to you either way, and you can change this whenever you like.'),
    h('div.pathopts', Object.entries(PATHS).map(([k, p]) => h('button.pathopt', { type: 'button', 'aria-pressed': now ? String(now === k) : null, onclick: () => choose(k) }, h('b', { lang: 'ja', 'aria-hidden': 'true' }, p.jp), h('span', h('strong', p.name), h('small', p.about))))),
    skip && h('button.btn.quiet.wide', { type: 'button', onclick: () => choose('none') }, 'Skip this'));
}
// For Settings.
export const pathSettings = () => { const s = h('select', { onchange: e => saveSettings({ path: e.target.value }) }, [...Object.entries(PATHS).map(([k, p]) => [k, p.name]), ['none', 'No suggestions']].map(([v, t]) => h('option', { value: v, selected: (pathNow() || 'none') === v }, t))); return h('div.panel.form', h('h2', 'Visiting and living in Japan'), h('label.field', h('strong', 'What brings you to Japanese?'), s, h('small', 'This only changes what we suggest. Nothing is hidden or locked.')), h('a.btn', { href: '#/abroad' }, 'See every topic')); };
