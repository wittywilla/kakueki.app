// Town notices (公共広告): posters, announcements and short ads about everyday life, for showing anywhere in the app.
//   psa('poster', 'station')     a small picture to put in a page. Pressing it opens the notice. null if there's nothing new to show today.
//   psaBreak('station')          the same for the end of a lesson or quest: any form, every couple of hours at most.
//   psaFor('poster', 'station')  the same choice, as { id, w, h, svg, title } for scenes that are one big drawing. Open it with openPsa(id).
// Nothing ever opens by itself, makes a sound by itself, or has to be answered. docs/PSA.md is the guide for other parts of the app.
import { h, fill, S, jp, speak, sayBtn, shuffle, hush, muted } from './core.js';
import { plain } from './text.js';
import { sfx } from './sound.js';
import { stampPic } from './scenes.js';
import { SETS, PSAS, WHO, psaById, pickPsa } from './psa-sets.js';
import { picture, frames } from './psa-pictures.js';
import { shown } from './psa-topics.js';
import { onlyJa, level, tongue, picker, factCard, advice, art, calm, keep, voiceOf, past, note } from './psa-kit.js';
export const seenPsas = () => { const p = past(); return PSAS.filter(x => p[x.id] && shown(x)); };
export const choosePsa = (form, place) => pickPsa(form, place, { list: PSAS.filter(shown), seen: past(), mix: shuffle });
const SIZE = { poster: [300, 420], board: [400, 240], ad: [400, 240] };
export function psaFor(form, place) {
  const x = choosePsa(form, place); if (!x) return null; note(x.id, 'shown');
  const [w, hh] = SIZE[x.form]; return { id: x.id, form: x.form, w, h: hh, svg: picture(x), title: onlyJa() ? plain(x.title.ja) : x.title.en };
}
export function psa(form, place) {
  const x = psaFor(form, place); if (!x) return null;
  return h('button.psa', { type: 'button', 'data-form': x.form, 'aria-label': `${onlyJa() ? '' : 'Notice: '}${x.title}`, onclick: () => openPsa(x.id) }, art('psathumb', x.svg));
}
// A notice for the end of a lesson or a quest: now and then, never after every one. null the rest of the time.
export function psaBreak(...places) {
  if (Date.now() - (past()['~break']?.shown || 0) < 2 * 36e5) return null;
  for (const place of shuffle(places)) for (const form of shuffle(['poster', 'board', 'ad'])) { const el = psa(form, place); if (el) { note('~break', 'shown'); return h('aside.pnbreak', el); } }
  return null;
}
export function openPsa(id) {
  const x = psaById(id); if (!x || !shown(x)) return; note(id, 'opened'); sfx('paper');
  const root = document.getElementById('sheet-root'), back = document.activeElement, view = notice(x), close = () => d.close();
  const d = h('dialog.sheet.psasheet', { 'aria-label': onlyJa() ? plain(x.title.ja) : x.title.en, onclick: e => e.target === d && close(), onclose: () => { view.stop(); hush(); root.replaceChildren(); back?.isConnected && back.focus?.({ preventScroll: true }); } }, h('div.sheet-in', view.el, h('button.btn.quiet.wide', { onclick: close }, tongue().t('close'))));
  root.replaceChildren(d); d.showModal();
}

// One notice: the picture, what it says, a small question, and what stands behind it.
export function notice(x) {
  const k = tongue(), { t, J, tr, ja, lv } = k, v = x.levels[lv], el = h('article.pnview', { 'data-form': x.form }); let stop = () => {};
  const say = ([who, src, en], i) => h('div.pnline', { 'data-n': i }, h('div', who && who !== v.lines[i - 1]?.[0] && h('p.who', t(WHO[who], { tap: false })), h('p.sentence', J(src)), tr(en)), sayBtn(plain(src), ja ? '聞[き]く'.replace(/\[.*?\]/, '') : 'Play audio', () => ({ role: voiceOf(who) })));
  const lines = h('div.pnlines', v.lines.map(say)), flip = k.flip(() => el);
  const pic = x.form === 'ad' ? advert(x, v, k, lines) : { el: art('pnpic', picture(x)), stop: () => {} }; stop = pic.stop;
  fill(el, h('div.pnhead', h('h2', { tabindex: -1 }, t(x.title, { tap: false })), flip), h('div.pnbody', h('figure.pnfig', pic.el, h('figcaption.vh', t(x.alt, { tap: false }))), h('div.pntext', lines, question(v.ask, k), x.facts.length > 0 && h('details.pnwhy', h('summary', t('source')), x.facts.map(f => factCard(f, k)), advice(k)))));
  return { el, stop: () => stop() };
}
// Nothing is lost by a wrong answer: it's crossed out, it says why, and you can try again or leave it.
function question(a, k) {
  const { t, J, ja, lv } = k, out = h('div', { role: 'status' }), easy = lv === 'NEW' && !ja, list = shuffle(a.o.map((o, i) => ({ o, ok: !i }))), help = [];
  const bs = list.map(({ o, ok }) => { const en = !ja && !easy && h('span.tr', { hidden: !k.en }, o[1]); if (en) help.push(en); const b = h('button.opt', { type: 'button', onclick: () => {
    if (!ok) { b.disabled = true; b.classList.add('near'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); sfx('nearly'); return void fill(out, h('p.nearnote', o[2] ? t({ en: o[2], ja: o[3] }) : t('near'))); } // each wrong answer has a reason of its own
    bs.forEach(x => (x.disabled = true)); b.classList.add('ok'); help.forEach(x => { x.hidden = false; x.classList.remove('tr'); x.classList.add('pnen'); }); sfx('good'); fill(out, h('div.pnyes', h('strong', t('yes')), h('p', t(a.why)))); } }, easy ? h('span', o[1]) : h('span', J(o[0], { tap: false }), en)); return b; });
  // In Japanese at N5 and above, the question itself is in Japanese too, with English if it's asked for.
  return h('section.pnask', h('h3', easy || ja ? t(a.q, { tap: false }) : [J(a.q.ja, { tap: false }), k.tr(a.q.en)]), h('div.opts', bs), out);
}
// The ad: pictures of three seconds each. It waits to be started, can be paused, and with reduced motion it's turned by hand.
const EACH = 3000;
function advert(x, v, k, lines) {
  const n = frames(x), still = calm(), screen = h('div.pnscreen'), cap = h('p.pncap'), bar = h('div.pnbar', { 'aria-hidden': 'true' }, Array.from({ length: n }, () => h('i'))), main = h('button.btn.main', { type: 'button' }), prev = h('button.btn', { type: 'button', 'aria-label': k.ja ? '前へ' : 'Previous picture', onclick: () => { pause(); show(Math.max(0, at - 1)); } }, '‹'), next = h('button.btn', { type: 'button', 'aria-label': k.ja ? '次へ' : 'Next picture', onclick: () => { pause(); show(Math.min(n - 1, at + 1)); } }, '›');
  let at = 0, timer = 0, on = false;
  const show = i => { at = i; screen.replaceChildren(art('pnpic', picture(x, i))); fill(cap, k.J(v.lines[i][1], { tap: false })); [...bar.children].forEach((b, j) => (b.className = j < i ? 'done' : j === i ? 'now' : '')); lines.querySelectorAll('.pnline').forEach((l, j) => l.classList.toggle('now', on && j === i)); prev.disabled = !i; next.disabled = i === n - 1; name(); };
  const name = () => fill(main, k.t(on ? 'pause' : at === n - 1 ? 'replay' : 'play'));
  const pause = () => { on = false; clearTimeout(timer); el.classList.remove('on'); hush(); name(); };
  const run = () => { const line = v.lines[at]; if (!muted()) speak(plain(line[1]), { role: voiceOf(line[0]) }); timer = setTimeout(() => { if (at === n - 1) { pause(); show(at); } else { show(at + 1); run(); } }, EACH); };
  main.onclick = () => { if (on) { pause(); return show(at); } on = true; el.classList.add('on'); show(at === n - 1 ? 0 : at); run(); };
  const el = h('div.pnad' + (still ? '.still' : ''), screen, cap, bar, h('div.pnctl', prev, main, next)); show(0); return { el, stop: () => { on = false; clearTimeout(timer); } };
}

// #/psa: everything seen so far, and the stories. #/psa/<id> is one notice on a page of its own.
export function psaPage(page, id) {
  let now = {}; const draw = () => {
    now.stop?.(); now = {}; const k = tongue(), { t, ja } = k, one = psaById(id);
    if (one && shown(one)) { note(one.id, 'opened'); now = notice(one); return void fill(page, h('a.backlink', { href: '#/psa' }, t('page')), h('div.panel.pnpage', now.el), picker(draw)); }
    const got = new Set(seenPsas().map(x => x.id)), open = PSAS.filter(shown), main = open.filter(x => !x.optional), extra = open.filter(x => x.optional), fresh = main.find(x => !got.has(x.id)) || main[Math.random() * main.length | 0];
    const tile = x => h('li', h('a.pntile', { href: '#/psa/' + x.id, 'data-form': x.form }, art('psathumb', picture(x)), h('strong', t(x.title, { tap: false })))), blank = x => h('li', h('div.pntile.none', { 'data-form': x.form }, h('div.psathumb', h('span', { 'aria-hidden': 'true' }, '？')), h('span', t('notyet'))));
    const story = q => { const mine = S.data.scenes?.[q.id] || {}, all = Object.keys(q.endings), n = all.filter(e => mine[e]).length; return h('a.tile.pnstory', { href: q.page }, h('span.roundel', { lang: 'ja', 'aria-hidden': 'true' }, q.icon), h('span', h('strong', h('span', jp(q.title))), !ja && h('span', q.en), h('small', ja ? h('span', k.J(`${n}／${all.length} 見[み]つけました`, { tap: false })) : `${n} of ${all.length} endings found`), h('span.pnprints', { 'aria-hidden': 'true' }, all.map(e => stampPic(q.id, e, !!mine[e]))))); };
    fill(page, h('a.backlink', { href: '#/library/quests' }, t('home')), h('h1', t('page')), h('p', t('about')), picker(draw),
      h('section', h('ul.pnwall', main.map(x => (got.has(x.id) ? tile(x) : blank(x)))), h('a.btn.wide', { href: '#/psa/' + fresh.id }, t('see'))),
      // Optional ones are simply there to open. They're never a gap in the collection.
      extra.length > 0 && h('section', h('h2', t('extra')), h('p', t('extraAbout')), h('ul.pnwall', extra.map(tile))),
      SETS.map(s => [s, (s.stories || []).filter(shown)]).filter(([, l]) => l.length).map(([s, l]) => h('section', h('h2', t(s.heading, { tap: false })), h('p', t('storiesAbout')), h('div.pnstories', l.map(story)))), advice(k));
  };
  // A parent may change what's shown while the page is open.
  addEventListener('kk-controls', draw); addEventListener('hashchange', () => { now.stop?.(); removeEventListener('kk-controls', draw); }, { once: true }); draw();
}
