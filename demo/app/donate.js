// The donate buttons, and where they may appear. Several app stores restrict links to outside payments, so an app wrapped for a store shows none unless that store is listed here. See docs/DONATIONS.md.
import { h } from './core.js';
import { mayAsk } from './stores.js';
export const SPONSOR = 'https://github.com/sponsors/wittywilla';
export const canDonate = () => mayAsk(navigator.userAgent);
const heart = () => h('span', { 'aria-hidden': 'true' }, '♥ '), tab = () => h('span.vh', ' (opens in a new tab)');
const go = (how, text, cls = '') => h('a.btn.donate' + cls, { href: `${SPONSOR}?frequency=${how}`, target: '_blank', rel: 'noopener' }, heart(), text, tab());
// One payment, or a monthly subscription. Both only help fund the app, and the words beside them say so.
export const donateButtons = (cls = '') => canDonate() && h('div.donate-ways', go('one-time', 'Give once', cls), go('recurring', 'Support monthly', cls));
export const donatePanel = () => canDonate() && h('div.panel.form', h('h2', 'Support Kakueki'), h('p.muted', 'Kakueki is free. If you\'d like to help pay for its development, you can give once or start a monthly subscription.'), donateButtons(), h('small', 'Both are optional and only help fund the app. They don\'t unlock anything, because everyone already has everything. You can cancel a monthly subscription on GitHub.'));
export const donateLine = () => canDonate() && h('p.plateline', h('a', { href: SPONSOR, target: '_blank', rel: 'noopener' }, heart(), 'Support Kakueki', tab()));
