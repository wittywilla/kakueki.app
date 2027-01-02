// Help inside the app: short answers that fit the app you're in, with a way on to the full guides. Works offline.
import { h, add, fill, S } from './core.js';
import { PARTS, answersFor, findAnswers } from './help-answers.js';
import { mayAsk } from './stores.js';
const GITHUB = 'https://github.com/wittywilla/Kakueki/blob/alpha/docs/', QUIET_SITE = ''; // 'https://kakueki.app/docs/app/' once the website has the guides
export const placeOf = (user, ua) => (user.inside ? 'inside' : user.desktop ? 'desktop' : / KakuekiClient\//.test(ua) ? 'lite' : 'browser');
const webPath = f => { const [file, id] = f.split('#'); return (file === 'README.md' ? '' : file.replace('.md', '').toLowerCase() + '/') + (id ? '#' + id : ''); };
// Where a guide is. A server has them all itself. An app from a store that hides the donate buttons gets the copy without links to GitHub (docs/DONATIONS.md).
export function guideAt(file, { inside, ask }) { if (!inside) return (ask ? '/docs/' : '/docs/app/') + webPath(file); return ask ? GITHUB + file : QUIET_SITE && QUIET_SITE + webPath(file); }
const words = t => t.split(/\*\*(.+?)\*\*/).map((x, i) => (i % 2 ? h('strong', x) : x));
function body(a) { const out = []; let ol = null; for (const t of a) { const m = /^\d+\. (.*)$/.exec(t); if (!m) { ol = null; out.push(h('p', words(t))); } else { if (!ol) out.push(ol = h('ol')); ol.append(h('li', words(m[1]))); } } return out; }
export function helpPage(page) {
  const list = answersFor({ place: placeOf(S.user, navigator.userAgent), owner: S.user.owner }), ways = { inside: S.user.inside, ask: mayAsk(navigator.userAgent) };
  const link = (file, text, cls = 'a.morehelp', about) => { const href = guideAt(file, ways); return href && h(cls, { href, 'aria-label': about, ...(ways.inside ? { target: '_blank', rel: 'noopener' } : {}) }, text); }; // the desktop app won't open its own pages in a new window
  const one = (x, open) => h('details.answer', { id: 'help-' + x.id, open }, h('summary', x.q), h('div', body(x.a), link(x.more, 'Read more', 'a.morehelp', `Read more: ${x.q}`)));
  const out = h('div.answers'), count = h('p.vh', { role: 'status' });
  const draw = () => {
    const q = box.value.trim(), hits = q ? findAnswers(list, q) : list; count.textContent = q ? `${hits.length || 'No'} ${hits.length === 1 ? 'answer' : 'answers'} found` : '';
    if (q) return fill(out, hits.length ? hits.map((x, i) => one(x, i === 0)) : h('p.nohelp', 'Nothing here matches. Try a simpler word', ways.inside && !guideAt('README.md', ways) ? '.' : ', or look in the full guides below.'));
    fill(out, PARTS.map(p => { const mine = hits.filter(x => x.part === p); return mine.length > 0 && h('section', { 'aria-label': p }, h('h2', p), mine.map(x => one(x, false))); }));
  };
  const box = h('input.type', { type: 'search', 'aria-label': 'Search Help', placeholder: 'Search, such as "microphone"', autocomplete: 'off', oninput: () => draw() });
  const full = link('README.md', 'Open the full guides', 'a.btn.wide'); draw();
  add(page, h('div.helpbox', h('a.backlink', { href: '#/settings' }, 'Settings'), h('h1', 'Help'), box, count, out, h('div.stack.helpmore', full, full && h('small.muted', ways.inside ? 'They\'re on the web, so you need the internet.' : S.user.desktop ? 'They\'re in this app, so they work without the internet.' : 'They\'re on your server.'), h('a.btn.wide', { href: '#/tour' }, 'Show me the tutorial'))));
}
