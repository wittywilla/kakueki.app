// The donate buttons, and where they may appear. Several app stores restrict links to outside payments, so an app wrapped for a store shows none unless that store is listed here. See docs/DONATIONS.md.
import { h } from './core.js';
import { mayAsk } from './stores.js';
export const SPONSOR = 'https://github.com/sponsors/wittywilla';
export const canDonate = () => mayAsk(navigator.userAgent);
const heart = () => h('span', { 'aria-hidden': 'true' }, '♥ '), tab = () => h('span.vh', ' (opens in a new tab)');
const go = (how, text, cls = '') => h('a.btn.donate' + cls, { href: `${SPONSOR}?frequency=${how}`, target: '_blank', rel: 'noopener' }, heart(), text, tab());
// One payment, or a monthly one. Both only support the developers, and the words beside them say so.
export const donateButtons = (cls = '') => canDonate() && h('div.donate-ways', go('one-time', 'Give once', cls), go('recurring', 'Support monthly', cls));
// What it costs, in the same words everywhere. A store app says it without a link, a button or a word about paying anywhere else.
export const FREE = 'Every lesson, story, game and test is included for everyone.', ONLY = 'The only thing you could ever pay for is optional support for the developers, once or monthly, and it unlocks nothing.', SEEN = 'If you ever see something to buy in this app, it\'s only an optional way to support the developers. It doesn\'t unlock anything.';
export const costs = () => `${FREE} ${canDonate() ? ONLY : SEEN}`;
export const donatePanel = () => canDonate() && h('div.panel.form', h('h2', 'Support Kakueki'), h('p.muted', costs()), donateButtons(), h('small', 'You can cancel monthly support on GitHub.'));
export const costNote = () => !canDonate() && h('div.panel.form', h('h2', 'What it costs'), h('p', 'Nothing. ' + FREE), h('small', SEEN));
export const donateLine = () => canDonate() && h('p.plateline', h('a', { href: SPONSOR, target: '_blank', rel: 'noopener' }, heart(), 'Support Kakueki', tab()));
