// The donate buttons, and where they may appear. Several app stores restrict links to outside payments, so an app wrapped for a store shows none unless that store is listed here. See docs/DONATIONS.md.
import { h } from './core.js';
import { mayAsk } from './stores.js';
export const SPONSOR = 'https://github.com/sponsors/wittywilla';
export const canDonate = () => mayAsk(navigator.userAgent);
const heart = () => h('span', { 'aria-hidden': 'true' }, '♥ '), tab = () => h('span.vh', ' (opens in a new tab)');
export const donateButton = (cls = '') => canDonate() && h('a.btn.donate' + cls, { href: SPONSOR, target: '_blank', rel: 'noopener' }, heart(), 'Support Kakueki', tab());
export const donatePanel = () => canDonate() && h('div.panel.form', h('h2', 'Support Kakueki'), h('p.muted', 'Kakueki is free, with no subscriptions. If you\'d like to help, a donation gives its maker more time to work on it.'), donateButton(), h('small', 'It\'s always optional, and nothing in the app is held back.'));
export const donateLine = () => canDonate() && h('p.plateline', h('a', { href: SPONSOR, target: '_blank', rel: 'noopener' }, heart(), 'Support Kakueki', tab()));
