// Plays the anime on an old tube TV. An episode is a text file (docs/STORIES.md): this turns its steps into moving figures, voices and questions.
import { stampSpot } from './press.js';
import { h, fill, go, S, $app, send, card, record, known, jp, speak, hush, sayBtn, sheet as openSheet, toast, dayId, shuffle, muted, silent, speedBtn, pace } from './core.js';
import { choose, placeIn, putPlace, sendNow } from './watched.js';
import { takeStart, playLink } from './anime-library.js';
import { tooSoon, anyOrder } from './anime-shelf.js'; import { B } from './anime-words.js';
import { endScreen } from './anime-end.js'; import { studioLogo } from './anime-studio.js'; import { featured, creditPages, readings } from './anime-credits.js';
import { plain, parseTokens } from './text.js';
import { parseStories, litTogether, endingOf, deciderOf } from './story-text.js';
import { DIRECT, addDirect, englishOf, natural, setNatural } from './anime-direct.js';
import { ANIME } from './anime-list.js';
import { MANGA_WORDS } from './manga-words.js';
import { spoken as extra } from './talks.js';
import { placed, headOf } from './manga-art.js'; import { headsIn, aim, labelSpot, spot, comingUp, covers, NOTE, SFX, wantNote, wantSfx } from './anime-room.js';
import { cel, thing, place, wallOf, PATTERNS } from './anime-art.js';
import { pace as own } from './art.js';
import { sfx, ambience, prepare, stopSounds } from './sound.js'; import { noiseAt, footstep, rolls, reaction, rustle, covered, LEVELS } from './anime-sound.js'; import { firstQuestion } from './anime-steps.js';
import { onlyJa, setOnlyJa, pair, romaji } from './anime-ja.js';
// The player's own words in both languages: the one that isn't wanted is hidden, so the switch works in the middle of anything.
const both = (en, ja) => [h('span.tv-en', en), ja && h('span.tv-ja', jp(ja))], T = (key, ...x) => both(...pair(key, ...x)), say1 = (key, ...x) => { const [en, ja] = pair(key, ...x); return onlyJa() ? plain(ja) : en; }, one = (key, ...x) => { const [en, ja] = pair(key, ...x); return onlyJa() ? jp(ja) : en; };
const sheet = (...x) => { const close = openSheet(...x), b = document.querySelector('#sheet-root .sheet-in')?.lastChild; if (onlyJa() && b) fill(b, one('shut')); return close; };
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, wait = ms => new Promise(r => setTimeout(r, ms)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const LIGHT = { dawn: ['#FFB489', .2], evening: ['#F0743C', .26], night: ['#1F2A6B', .46] };
const seen = a => S.data.scenes?.[a.id] || {}, read = f => fetch('/anime/' + f).then(r => { if (!r.ok) throw new Error('missing'); return r.text(); });
const svg = (x, view = '0 0 340 200') => `<svg viewBox="${view}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PATTERNS}${x}</svg>`;
const fig1 = (n, x, mood, q, cam) => placed({ cam, who: [[n, x, mood, q]] })[0], drawn = f => `<g transform="scale(${f.k * f.mirror} ${f.k})">${cel(f)}</g>`;
const item = ([n, , , size = 100, q = {}]) => `<g transform="rotate(${q.turn || 0}) scale(${size / 100})">${thing(n)}</g>`;
const room = (bg, wide, time) => `<rect x="-60" y="-60" width="460" height="320" fill="${wallOf(bg)}"/>${place(bg, wide, time)}`;

// How each reaction moves. The names are the ones the rest of the app uses.
const K = (...x) => x.map(t => (typeof t === 'string' ? { transform: t } : t)), N = 'none', MOVES = {
  start: [K(N, { transform: 'translateY(-11px) scale(.97,1.06)', offset: .35 }, { transform: 'scale(1.06,.93)', offset: .7 }, N), 420], shake: [K(N, 'translateY(-4px) rotate(-1.5deg)', N, 'translateY(-4px) rotate(1.5deg)', N), 620], fidget: [K(N, 'rotate(-2deg)', 'rotate(2deg)', N), 900],
  hop: [K(N, 'scale(1.05,.92)', 'translateY(-16px) scale(.96,1.05)', 'scale(1.05,.93)', N), 560], nod: [K(N, 'scale(1.01,.96)', N, 'scale(1.01,.96)', N), 620], tilt: [K(N, { transform: 'rotate(5deg)', offset: .3 }, { transform: 'rotate(5deg)', offset: .7 }, N), 1000], sigh: [K(N, 'scale(.99,1.03)', 'scale(1.03,.95)', N), 1100], sway: [K(N, 'rotate(-2.5deg)', N, 'rotate(2.5deg)', N), 900], stretch: [K(N, { transform: 'scale(.97,1.07)', offset: .4 }, { transform: 'scale(.97,1.07)', offset: .7 }, N), 800], bow: [K(N, { transform: 'scale(1.02,.88)', offset: .35 }, { transform: 'scale(1.02,.88)', offset: .7 }, N), 950] };
const REACT = { happy: 'sway', hop: 'hop', clap: 'shake', cheer: 'hop', nod: 'nod', love: 'sway', proud: 'stretch', laugh: 'shake', relieved: 'sigh', tilt: 'tilt', encourage: 'nod', thinking: 'tilt', surprised: 'start', worried: 'fidget', shy: 'tilt', sleepy: 'sigh', wave: 'sway', bow: 'bow' }, moves = (g, name) => { const r = MOVES[REACT[name]]; if (g && r && !still()) g.pose.animate(r[0], { duration: r[1], easing: 'ease-in-out' }); };

// The picture of an episode, for the library: its place and two of its people.
export const thumb = a => svg(room(a.bg, true) + [[a.star[0], 110, 1], [a.star[1], 235, -1]].filter(x => x[0]).map(([n, x, face]) => { const f = fig1(n, x, 'happy', { face }, 'wide'); return `<g transform="translate(${f.at} ${f.g})">${drawn(f)}</g>`; }).join(''));
// The vowel of each beat in a line, so a mouth can follow it. Silence where there's a comma or a full stop.
const ROWS = { a: 'あかがさざただなはばぱまやらわゃぁ', i: 'いきぎしじちぢにひびぴみりぃゐ', u: 'うくぐすずつづぬふぶぷむゆるゅぅゔ', e: 'えけげせぜてでねへべぺめれぇゑ', o: 'おこごそぞとどのほぼぽもよろをょぉ' };
// The title and everybody in the episode. The cast stays in the lower half and the title above their heads, as large as fits on one line.
export function titleCard(series, people) {
  const cast = [...new Set(Object.values(people || {}).map(c => c.figure).filter(Boolean))], k = cast.length > 6 ? .46 : .52, parade = h('div.tvparade', { 'aria-hidden': 'true' }), long = Math.max(8, plain(series.title).length);
  parade.innerHTML = svg(room('street', true) + cast.map((n, i) => { const f = fig1(n, 0, 'happy', { face: 1 }, 'wide'); return `<g transform="translate(${cast.length === 1 ? 170 : 42 + i * 222 / Math.max(1, cast.length - 1)} 196) scale(${k})"><g class="tvhop" style="--n:${i}">${drawn(f)}</g></g>`; }).join(''));
  return [parade, h('div', h('h1', { lang: 'ja', style: `--f:${Math.min(6, 62 / long).toFixed(2)}` }, jp(series.title)), h('small.tv-en', series.en))];
}
// The train of the end credits: everybody has a window of their own.
export function creditTrain(people) {
  const n = people.length, w = Math.min(64, 300 / n), x0 = 170 - n * w / 2, k = Math.min(.5, w / 110);
  return `<rect x="-60" y="-60" width="460" height="320" fill="#26325C"/><g fill="#FFF6E2"><circle cx="30" cy="22" r="1.400"/><circle cx="120" cy="12" r="1"/><circle cx="222" cy="26" r="1.400"/><circle cx="312" cy="14" r="1.100"/></g><path d="M-60 178H400V260H-60Z" fill="#1B2447"/><path d="M-60 183H400" stroke="#FFC95C" stroke-width="2.500"/><g class="tvtrain"><rect x="${x0 - 14}" y="128" width="${n * w + 28}" height="50" rx="13" fill="#F9AE57" stroke="#4A353B" stroke-width="2.500"/><path d="M${x0 - 13} 166H${x0 + n * w + 13}V167Q${x0 + n * w + 13} 177 ${x0 + n * w + 3} 177H${x0 - 3}Q${x0 - 13} 177 ${x0 - 13} 167Z" fill="#FFF6E2"/>${people.map((p, i) => { const cx = x0 + (i + .5) * w; if (!p.figure) return `<rect x="${cx - w / 2 + 3}" y="133" width="${w - 6}" height="31" rx="6" fill="#7FB2D6" stroke="#4A353B" stroke-width="2"/><text x="${cx}" y="155" font-size="17" font-weight="800" text-anchor="middle" fill="#1B2447" style="font-family:inherit">${[...p.ja][0]}</text>`; const f = fig1(p.figure, 0, 'happy', { face: 1 }, 'wide'), b = headOf(f), size = Math.min(k, 27 / (b.bottom - b.top)); return `<clipPath id="tvw${i}"><rect x="${cx - w / 2 + 3}" y="133" width="${w - 6}" height="31" rx="6"/></clipPath><rect x="${cx - w / 2 + 3}" y="133" width="${w - 6}" height="31" rx="6" fill="#FFE6A3"/><g clip-path="url(#tvw${i})"><g class="tvhop" style="--n:${i}"><g transform="translate(${cx - ((b.left + b.right) / 2 - f.at) * size} ${163 - (b.bottom - f.g) * size}) scale(${size})">${drawn(f)}</g></g></g><rect x="${cx - w / 2 + 3}" y="133" width="${w - 6}" height="31" rx="6" fill="none" stroke="#4A353B" stroke-width="2"/>`; }).join('')}</g>`;
}
// The mouth to draw at a point in the line, from 0 to 1. At a comma or a silence it's closed, never missing: the resting mouth is hidden while somebody speaks.
export const shapeAt = (beats, f) => { const v = beats[Math.min(beats.length - 1, Math.floor(f * beats.length))]; return !v || v === '-' ? 'n' : v; };
export function mouths(src) {
  const out = []; for (const t of parseTokens(src)) { if (t.punct) { if (/[、。！？!?…]/.test(t.surface)) out.push('-'); continue; }
    for (const c of t.kana.replace(/[ァ-ヶ]/g, x => String.fromCharCode(x.charCodeAt(0) - 96))) { const v = Object.keys(ROWS).find(k => ROWS[k].includes(c)); if (/[ゃゅょぁぃぅぇぉ]/.test(c) && out.length) out[out.length - 1] = v; else out.push(c === 'ー' ? out.at(-1) || '-' : v || 'n'); } }
  while (out.at(-1) === '-') out.pop(); return out;
}

export async function watchAnime(id) {
  const a = ANIME.find(x => x.id === id), app = $app(), here = '#/anime/' + id; if (!a) return void go('#/library/anime');
  document.body.classList.add('playing'); fill(app, h('main.page', h('p.muted', { role: 'status' }, one('tuning')))); let m, series, direct = false;
  try { const [x, y, d] = await Promise.all([read(a.file), read('series.txt'), DIRECT.has(a.series) && read(`direct/${a.series}.txt`).catch(() => '')]); m = parseStories(x).stories[0]; direct = !!d && addDirect(m, d) > 0; series = parseStories(y).series.find(s => s.id === a.series); } catch { m = null; }
  if (location.hash !== here) return; if (!m) { document.body.classList.remove('playing'); return void fill(app, h('main.page', h('h1', one('nosignal')), h('p', one('lost')), h('button.btn.main', { onclick: () => watchAnime(id) }, one('retry')), h('a.btn', { href: '#/library/anime' }, one('back')))); }
  // The story as it's played: the recap, then the episode. The titles come first unless the script puts them after an opening scene.
  const main = [...m.scenes], titled = x => x.steps.some(t => t.t === 'titles'); if (!main.some(titled)) main[0] = { ...main[0], steps: [{ t: 'titles' }, ...main[0].steps] }; const base = [...(m.before?.scenes || []).map(x => ({ ...x, recap: 1 })), ...main], chapters = base.map((x, s) => x.chapter && [s, x.chapter]).filter(Boolean);
  const after = () => [...m.endings?.find(e => e.end === endOf())?.scenes.filter(fits) || [], ...m.always?.scenes || [], ...(m.next?.scenes || []).map(x => ({ ...x, ahead: 1 }))];
  let token = 0, playing = false, reel = [...base], at = { s: 0, i: 0 }, shown = -1, on = false, english = m.level === 'NEW', done = false, words = new Map(), answers = {}, replay = null, song = null, stage = null, figs = new Map(), things = new Map();
  let prefer = null; try { prefer = localStorage.getItem('kk-subs'); } catch {}
  let subs = m.subtitles === 'on' || prefer === 'on' || silent() || (m.subtitles === 'first' && !Object.keys(seen(a)).length);
  // ---------- The television ----------
  const world = h('div.tvworld'), shade = h('div.tvlight'), sky = h('div.tvsky'), snow = h('div.tvsnow'), osd = h('div.tvosd', { 'aria-hidden': 'true' }), cardBox = h('div.tvcard'), pic = h('div.tvpic', { role: 'img' }, world, sky, shade);
  // Labels that are only read aloud can't hold both languages, so they're written again when the switch changes.
  const labels = [], named = (el, key) => { const put = k => { key = k ?? key; const s = say1(key); el.setAttribute('aria-label', s); el.lang = onlyJa() ? 'ja' : 'en'; if (el.title !== undefined && el.matches('button')) el.title = s; }; labels.push(put); put(); el.rename = put; return el; }, describe = (en, ja) => { pic.setAttribute('aria-label', onlyJa() && ja ? plain(ja) : en); pic.lang = onlyJa() && ja ? 'ja' : 'en'; }; describe(...pair('isoff'));
  const start = h('div.tvstarts'), early = () => { const t = tooSoon(a); if (!t) return false; const f = t.a, any = anyOrder(f.series), go = placeIn(f.id);
    const note = c => h('p.tvearly' + c, t.series ? B('earlyafter', f.show, f.showJa) : B('early', f.n)); fill(sub, note('.under')); // a small television has no room for it, so there it goes underneath
    fill(start, note(''), playLink('a.tvstart', f, {}, h('span', { 'aria-hidden': 'true' }, '▶'), h('span', t.series ? B('thatfirst') : any ? B(go ? 'contone' : 'playone', f.en, f.title) : B(go ? 'contep' : 'startep', f.n))), h('button.tvstart.less', { type: 'button', onclick: () => power() }, anyOrder(a.series) ? B('anywayone') : B('anyway', a.n))); return true; }, resumeB = () => { if (early()) return; const p = placeIn(a.id); fill(start, p && h('button.tvstart', { type: 'button', onclick: () => power(p) }, h('span', { 'aria-hidden': 'true' }, '▶'), p.name ? T('from', p.name, chapters.filter(c => c[0] <= p.s).at(-1)?.[1].jp || m.title) : T('resume')), h('button.tvstart' + (p ? '.less' : ''), { type: 'button', onclick: () => power() }, !p && h('span', { 'aria-hidden': 'true' }, '▶'), p ? T('restart') : T('on'))); };
  const screen = h('div.tvscreen.off', pic, cardBox, osd, snow, h('div.tvglass', { 'aria-hidden': 'true' }), start);
  const knob = (cls, key, f) => named(h('button.tvknob.' + cls, { type: 'button', onclick: f }, h('i')), key), dial = knob('channel', 'nextscene', () => { turn(dial, 45); hop(1); }), back1 = knob('small', 'lastscene', () => { turn(back1, -45); hop(-1); }), lamp = named(h('button.tvpower', { type: 'button', onclick: () => (on ? off() : power(placeIn(a.id))) }, h('i')), 'on');
  const turn = (el, d) => { el.turned = (el.turned || 0) + d; el.firstChild.style.rotate = el.turned + 'deg'; };
  const tv = h('div.tv', h('div.tvears', { 'aria-hidden': 'true' }, h('i'), h('i')), h('div.tvbody', screen, h('div.tvpanel', h('span.tvbrand', { 'aria-hidden': 'true' }, '各駅'), dial, back1, h('span.tvgrille', { 'aria-hidden': 'true' }), lamp)), h('div.tvlegs', { 'aria-hidden': 'true' }, h('i'), h('i')));
  const sub = h('div.tvsubs'), says = h('div.vh', { role: 'status' }), desk = h('div.tvdesk', sub, says), script = h('ol.tvscript'), wrap = h('div.tvwrap', h('div.tvset', tv, desk)); resumeB();
  const icon = (d, key, f, cls = '') => { const b = named(h('button.tvbtn' + cls, { type: 'button', onclick: f }), key); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`; return b; };
  const PLAY = 'M7 4v16l13-8z', PAUSE = 'M6 4h4v16H6zM14 4h4v16h-4z', playB = icon(PLAY, 'play', () => (!on ? power(placeIn(a.id)) : playing ? pause() : play()), '.big'), showPlay = () => { playB.querySelector('path').setAttribute('d', playing ? PAUSE : PLAY); playB.rename(playing ? 'pause' : 'play'); wrap.classList.toggle('paused', !playing); };
  const toggle = (key, v, f) => h('button.btn.quiet', { type: 'button', 'aria-pressed': String(v), onclick: e => e.currentTarget.setAttribute('aria-pressed', String(f())) }, T(key));
  const full = icon('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', 'full', () => { if (document.fullscreenElement) document.exitFullscreen(); else if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => wrap.classList.toggle('tvfull')); else wrap.classList.toggle('tvfull'); }, '.tv-line');
  // Japanese only: no English anywhere on this page, whatever the level.
  // The direct English comes first, since every word of it lights up. The natural English is a press away.
  const naturalB = direct && toggle('natural', natural(), () => { setNatural(!natural()); caption(); if (wrap.classList.contains('withscript')) write(); return natural(); });
  const englishB = toggle('english', english, () => { english = !english; wrap.classList.toggle('en', english); if (naturalB) naturalB.hidden = !english; return english; }), onlyB = h('button.btn.quiet.tvonly', { type: 'button', 'aria-pressed': String(onlyJa()), onclick: () => { setOnlyJa(!onlyJa()); language(); } }, h('span', { lang: 'ja' }, jp('日本語[にほんご] だけ')), h('small.tv-en', 'Japanese only'));
  const language = () => { const ja = onlyJa(); document.body.classList.toggle('onlyja', ja); onlyB.setAttribute('aria-pressed', String(ja)); labels.forEach(f => f()); settle(); englishB.hidden = ja; if (naturalB) naturalB.hidden = ja || !english; if (shown >= 0 && on) describe(live().alt); else if (!on) describe(...pair('isoff')); };
  const bar = named(h('div.tvbar', { role: 'group' }, icon('M6 5h3v14H6zM20 5v14L9 12z', 'prev', () => step(-1)), playB, icon('M15 5h3v14h-3zM4 5v14l11-7z', 'next', () => step(1)), icon('M12 5V1L6 6l6 5V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z', 'hear', () => step(0)), full), 'playing');
  const extras = named(h('div.tvbar.soft', { role: 'group' }, toggle('subs', subs, () => { subs = !subs; try { subs ? localStorage.setItem('kk-subs', 'on') : localStorage.removeItem('kk-subs'); } catch {} caption(); return subs; }), englishB, naturalB, toggle('script', false, () => { const v = !wrap.classList.contains('withscript'); wrap.classList.toggle('withscript', v); if (v) write(); return v; }), onlyB), 'help');
  if (chapters.length) extras.append(h('button.btn.quiet', { type: 'button', onclick: () => menu() }, T('chapters'))); desk.append(bar, extras); wrap.append(named(h('section.tvside', h('h2', T('script')), script), 'script')); wrap.classList.toggle('en', english);
  // ---------- Words and subtitles ----------
  const tapWord = info => { const go_ = playing; pause(); const i = info.item, c = i && card(i.id), close = sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), onlyJa() ? info.en && h('button.btn', { type: 'button', onclick: e => e.currentTarget.replaceWith(h('p.cue', { lang: 'en' }, info.en)) }, one('meaning')) : h('p.cue', info.en), sayBtn(info.word), i && !c && h('button.btn.main.wide', { onclick: () => { record([{ item: i.id, skill: 'recognise', rating: 1, source: 'story' }]); toast(say1('added1', info.word)); close(); } }, one('add1'))); if (go_) document.querySelector('#sheet-root dialog')?.addEventListener('close', () => location.hash === here && play(), { once: true }); };
  const J = (src, tap = tapWord) => { for (const t of parseTokens(src)) if (!t.punct) { const v = S.byWord.get(t.lemma); if (v) words.set(v.id, v); } return jp(src, tap ? { tap, more: t => { const en = m.words?.[t.surface] || m.cast?.[t.surface]?.en || MANGA_WORDS[t.surface] || extra().words[t.surface]; return en && { word: t.surface, kana: t.kana, en }; } } : {}); };
  const nameOf = who => m.cast?.[who]?.en || who, roleOf = who => { const v = m.cast?.[who]?.voice; return !who ? 'P' : v === 'n' || v === '-' ? undefined : v; };
  const callOf = who => both(nameOf(who), who), sounds = src => m.level === 'NEW' && h('span.tvromaji', { lang: 'ja-Latn' }, romaji(src));
  let line = null; const caption = l => { if (l !== undefined) line = l; if (!line) return void fill(sub); if (!subs) return void fill(sub, h('p.tvnosub', T('nosubs'))); fill(sub, h('p.tvline', line.who && h('b', callOf(line.who), ['think', 'write', 'phone', 'whisper'].includes(line.how) && T(line.how)), line.el = h('span', J(line.jp)), sounds(line.jp), line.enEl = h('span.tven', englishOf(line).at && !onlyJa() ? englishOf(line).at.map(([t, of]) => (of ? Object.assign(h('span.tvpair', t), { of }) : t)) : englishOf(line).en))); };
  // While a line is spoken, the English that goes with each word lights up with it. A word with nothing of its own in English lights nothing there.
  const people = new Set(Object.keys(m.cast || {}).flatMap(k => [k, k.replace(/(さん|くん|ちゃん|様|先生|先輩|部長|課長|係長|社長|店長|駅長|会長)$/, '')])), isName = w => people.has(w) || /\bname\b/.test(m.words?.[w] || '');
  const pairUp = (l, f) => {
    const at = l && englishOf(l).at; if (!at || !l.el || !l.enEl) return; if (l.unitsAt !== at) { l.units = null; l.unitsAt = at; } const all = l.units ||= litTogether([...l.el.querySelectorAll('.phrase')].flatMap((p, phrase) => p.say.words.map(w => ({ ...w, phrase }))), at, isName), total = all.reduce((n, u) => n + u.beats, 0); let sum = 0, now = null; if (f !== null) for (const u of all) { if (sum <= f * total) now = u; sum += u.beats; }
    if (l.lit === now) return; l.lit = now; for (const u of all) for (const w of u.words) w.el.classList.toggle('now', u === now);
    for (const e of l.enEl.querySelectorAll('.tvpair')) e.classList.toggle('now', !!now && e.of.some(i => now.ns.includes(i)));
  };
  // ---------- The stage ----------
  const G = tag => document.createElementNS('http://www.w3.org/2000/svg', tag), live = () => stage?.scene;
  const tween = (ms, f, me) => new Promise(r => { if (still() || ms <= 0) { f(1); return r(); } const t0 = performance.now(), go_ = t => { const p = Math.min(1, (t - t0) / ms); if (me !== token) return r(); f(p); p < 1 ? requestAnimationFrame(go_) : r(); }; requestAnimationFrame(go_); });
  const ease = p => p * p * (3 - 2 * p);
  function look(name, patch = {}) {
    const g = figs.get(name); if (!g) return; const q = { ...g.q, ...patch }; for (const k in q) if (q[k] === null || k === 'pose' && q[k] === 'stand') delete q[k];
    const f = fig1(name, g.x, g.mood, q, live().cam); g.f = f; g.at.setAttribute('transform', `translate(${f.at.toFixed(1)} ${f.g})`); const s = drawn(f); if (g.html !== s) g.pose.innerHTML = g.html = s;
  }
  const pop = g => { if (!still()) g.pose.animate([{ transform: 'scale(1.05,.93)' }, { transform: 'scale(.98,1.03)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); };
  function addFig(name, x, mood, q) {
    const g = { x, mood, q: { ...q }, at: G('g'), pose: G('g') }; g.at.setAttribute('class', 'tvfig'); g.at.setAttribute('style', own()); g.pose.setAttribute('class', 'tvpose'); g.at.append(g.pose); figs.set(name, g); (q?.under ? stage.behind : stage.cast).append(g.at); look(name); return g;
  }
  function addThing(p) { const g = G('g'), id = p[4]?.id || 'p' + things.size, t = { x: p[1], y: p[2], p, el: g }; g.innerHTML = item(p); t.put = () => g.setAttribute('transform', `translate(${t.x} ${t.y})`); t.put(); (p[4]?.back ? stage.behind : stage.front).append(g); things.set(id, t); }
  // Words on the picture find their own room (anime-room.js). `beat` is the moment of the scene we're at: 0 as it opens, then one for each step.
  let beat = 0, label = null, resettle = null; const unit = () => 340 / (screen.clientWidth || 340), headsNow = () => stage.heads ||= headsIn(stage.scene), at_ = (el, x, y) => { el.style.left = x / 3.4 + '%'; el.style.top = y / 2 + '%'; };
  function settle() { const el = osd.firstElementChild; if (!el || !stage) { label = null; return; } const u = unit(), was = label?.at; label = null; for (const k of [1, .82]) if (!label) { el.style.setProperty('--k', k); label = labelSpot(headsNow(), Math.min(beat, headsNow().length - 1), { w: el.offsetWidth * u, h: el.offsetHeight * u }, was); } el.style.visibility = label ? '' : 'hidden'; if (label) at_(el, label.left, label.top); }
  const onScreen = s => { fill(osd, s && h('span', s)); label = null; settle(); };
  const cam = v => { stage.cam = v; const z = v.z, x = clamp(v.x, 170 / z, 340 - 170 / z), y = clamp(v.y, 100 / z, 200 - 100 / z); stage.far.setAttribute('transform', `translate(170 100) scale(${1 + (z - 1) * .75}) translate(${-(170 + (x - 170) * .8)} ${-(100 + (y - 100) * .8)})`); stage.near.setAttribute('transform', `translate(170 100) scale(${z}) translate(${-x} ${-y})`); };
  const light = t => { const [c, o] = LIGHT[t] || ['#FFF', 0]; shade.style.background = c; shade.style.opacity = o; }, weather = w => { sky.className = 'tvsky ' + (w || 'none'); fill(sky, w && w !== 'none' && Array.from({ length: w === 'rain' ? 34 : 18 }, (_, i) => h('i', { style: `left:${(i * 37 + 11) % 104 - 2}%;--y:${((i * .618) % 1 * 94).toFixed(1)}%;--d:-${((i * .618) % 1 * 6).toFixed(2)}s;--s:${(.7 + (i * .37) % 1 * .7).toFixed(2)}` }))); };
  function setScene(n) {
    const x = reel[n]; shown = n; beat = 0; screen.querySelectorAll('.tvsfx').forEach(e => e.remove()); // a sound word belongs to its own scene
    figs = new Map(); things = new Map(); world.innerHTML = svg('<g class="far"></g><g class="near"><g class="behind"></g><g class="cast"></g><g class="front"></g></g>'); const f = c => world.querySelector('.' + c);
    stage = { scene: x, far: f('far'), near: f('near'), behind: f('behind'), cast: f('cast'), front: f('front') }; stage.far.innerHTML = `<g class="tvplace ${x.bg}">${room(x.bg, x.cam === 'wide', x.time)}</g>`; world.className = 'tvworld on-' + x.bg;
    onScreen(x.ahead ? T('ahead') : x.recap ? T('recap') : clock); for (const p of x.prop || []) addThing(p); for (const w of x.who || []) addFig(w[0], w[1], w[2], w[3]); cam({ x: 170, y: 100, z: 1 }); light(x.time); weather(x.weather); describe(x.alt);
  }
  // Moves somebody across the stage, walking on twos like a real cartoon.
  async function travel(name, to, by, secs, me, after) {
    const g = figs.get(name); if (!g) return; const from = g.x, gap = Math.abs(to - from), run = by === 'run', legs = by === 'walk' || run, ms = (secs || gap / (run ? 150 : 85)) * 1000, face = name === 'mike' && by === 'slide' ? undefined : to > from ? 1 : -1; let last = -1; g.moving = true; if (by === 'hop') sfx('step-hop', { soft: .8 });
    if (!still() && gap > 1) await tween(ms, p => { g.x = from + (to - from) * (legs ? p : ease(p)); const n = Math.floor(p * ms / 1000 * (run ? 14 : 10)); if ((legs || by === 'slide' && rolls(name)) && n !== last && n % 4 === 0) { const s = footstep(name, live(), run, g.q.feet); sfx(s.name, s); } if (!legs) last = n; if (legs && n !== last) { last = n; look(name, { a: undefined, pose: run ? 'run' : 'walk', step: n % 8 / 8, ...(face && { face }) }); } else g.at.setAttribute('transform', g.at.getAttribute('transform').replace(/translate\(\S+/, `translate(${g.x.toFixed(1)}`)); if (by === 'hop') g.pose.setAttribute('transform', `translate(0 ${(-Math.abs(Math.sin(p * Math.PI * Math.max(2, Math.round(gap / 35)))) * 14).toFixed(1)})`); }, me);
    g.pose.removeAttribute('transform'); g.x = to; g.moving = false; after?.(g);
  }
  // One step of a scene. `now` puts everything where it ends up without playing it, for jumping about.
  async function act(t, me, now) {
    const quick = now || still(), n = stage ? live().steps.indexOf(t) : -1; if (!now && n >= 0) { beat = n + 1; settle(); }
    if (t.t === 'fig') {
      const gone = t.off && (t.off === 'left' ? -70 : 410); let g = figs.get(t.name), fresh = !g; if (!g) { if (gone !== undefined && gone !== false) return; g = addFig(t.name, t.from === 'left' ? -60 : t.from === 'right' ? 400 : t.x ?? 170, t.mood || 'happy', t.q); } else if (t.from === 'left' || t.from === 'right') g.x = t.from === 'left' ? -60 : 400;
      const q = { ...g.q, ...t.q }; if (t.mood && !t.q.a && !t.q.hold && !g.q.hold) delete q.a; if (!('face' in t.q) && g.q.face) q.face = g.q.face; const to = gone || (t.x ?? g.x), end = v => { v.mood = t.mood || v.mood; v.q = q; if (gone) { v.at.remove(); figs.delete(t.name); } else { look(t.name); if (!now) pop(v); } };
      if (!now && !fresh && !gone) { const s = rustle(g.q, q); if (s && !beside(t)) sfx(s.name, s); }
      if (now || to === g.x && !gone) { g.x = to; end(g); return; } const p = travel(t.name, to, t.by || 'walk', t.in, me, end); return t.wait === 0 ? void p : p;
    }
    if (t.t === 'prop') { if (!now && !opening && !beside(t)) sfx('place', { soft: .6 }); return addThing(t.prop); }
    if (t.t === 'clock') { onScreen(clock = t.time === 'none' ? '' : t.time); return; } if (t.t === 'titles') return now ? undefined : titles(me);
    if (t.t === 'light') return light(t.time); if (t.t === 'weather') return weather(t.name);
    if (t.t === 'camera') {
      const from = stage.cam, to = aim(t, from, figs);
      if (t.move === 'shake') { if (!quick) world.animate([{ translate: '0 0' }, { translate: '-1.2% .6%' }, { translate: '1% -.6%' }, { translate: '-.6% .3%' }, { translate: '0 0' }], { duration: 380 }); return; }
      if (quick) return cam(to); const p = tween((t.in || 1.2) * 1000, k => { k = ease(k); cam({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k, z: from.z + (to.z - from.z) * k }); }, me); return t.wait === 0 ? void p : p;
    }
    if (t.t === 'move') { const g = things.get(t.id); if (!g) return; const x = g.x, y = g.y, p = tween(now ? 0 : (t.in || .8) * 1000, k => { const e = t.by === 'drop' ? k * k : ease(k); g.x = x + (t.x - x) * e; g.y = y + (t.y - y) * e - (t.by === 'arc' ? Math.sin(k * Math.PI) * 40 : 0); g.put(); }, me); return t.wait === 0 ? void p : p; }
    if (t.t === 'hide') { things.get(t.id)?.el.remove(); things.delete(t.id); return; }
    if (now) { if (t.t === 'noise') noise = t.name; return; }
    if (t.t === 'wait') return wait(t.s * 1000); if (t.t === 'sound') { sfx(t.name); return wait(250); } if (t.t === 'noise') return bed(t.name);
    if (t.t === 'react') { const s = reaction(t.name, t.who); if (s.name && !beside(t)) sfx(s.name, { ...s, soft: m.level === 'N1' ? .3 : s.soft }); return moves(figs.get(t.who), t.name); }
    if (t.t === 'sfx') {
      const e = h('div.tvsfx', { lang: 'ja' }, t.text); screen.append(e); const u = unit(), w0 = e.offsetWidth * u, h0 = e.offsetHeight * u, sizes = SFX.map(k => ({ k, w: (w0 + h0 * .13) * 1.12 * k, h: (h0 + w0 * .13) * 1.12 * k })); // it's tilted, and jumps up a little larger
      const b = spot(sizes, n < 0 ? [] : comingUp(live(), headsNow(), n), wantSfx(t.side), label ? [label] : []); if (!b) { e.remove(); return; } e.style.setProperty('--k', b.k); at_(e, (b.left + b.right) / 2 - w0 * b.k / 2, (b.top + b.bottom) / 2 - h0 * b.k / 2); setTimeout(() => e.remove(), 1300); return;
    }
    if (t.t === 'say') return talk(t, me); if (t.t === 'talk') return question(t, me);
  }
  let noise = 'none', heard = null, clock = '', opening = false;
  // The background changes only when it's really another one, so that it doesn't start over at every cut.
  const bed = n => { noise = n; if (n !== heard) { heard = n; ambience(n === 'none' ? null : n, LEVELS.backgrounds); } }, hushAll = () => { heard = null; ambience(null); stopSounds(); };
  const beside = t => { const list = live()?.steps || [], i = list.indexOf(t); return i < 0 || covered(list, i); };
  // A note goes where nobody's face is. If there's no such place, we look at the note by itself for a moment, as at a letter in a film.
  function lay(note) {
    const u = unit(); note.style.setProperty('--k', 1); const full = parseFloat(getComputedStyle(note).fontSize) || 16, heads = headsNow()[Math.min(beat, headsNow().length - 1)] || [];
    const sizes = NOTE.filter(([k]) => full * k >= 13).map(([k, w]) => { note.style.setProperty('--k', k); note.style.width = w / 3.4 + '%'; return { k, w, h: note.offsetHeight * u + w * .018, wide: note.scrollWidth > note.clientWidth + 1 }; }).filter(x => !x.wide), b = spot(sizes, heads, wantNote, label ? [label] : []) || spot(sizes, [], ({ w, h }) => [170 - w / 2, 100 - h / 2]);
    screen.classList.toggle('reading', !heads.length ? false : !spot(sizes, heads, wantNote)); if (!b) return; note.style.setProperty('--k', b.k); note.style.width = b.w / 3.4 + '%'; at_(note, b.left, b.top + b.w * .009); osd.classList.toggle('under', !!label && covers(label, b));
  }
  const away = note => { note.remove(); if (screen.querySelector('.tvnote')) return; resettle = null; screen.classList.remove('reading'); osd.classList.remove('under'); };
  // A spoken line: the recording sets the time, and without one the line lasts about as long as it would take to say.
  async function talk(t, me) {
    const beats = mouths(t.jp), quietly = t.how === 'think' || t.how === 'write', g = quietly ? null : figs.get(t.figure), note = t.how === 'write' && h('div.tvnote', h('span', jp(t.jp))); let last; if (note) { screen.querySelector('.tvnote')?.remove(); screen.append(note); (resettle = () => lay(note))(); } caption(t); says.textContent = subs ? '' : onlyJa() ? `${t.who} ${say1('nosubs2')}` : `${t.who ? nameOf(t.who) + ' speaks. ' : ''}Subtitles are off.`;
    const mouth = v => { if (!g || v === last) return; last = v; g.pose.querySelectorAll('.v').forEach(x => x.toggleAttribute('data-on', x.classList.contains('v-' + v))); }, frac = f => { mouth(shapeAt(beats, f)); pairUp(line, f); };
    if (g) { g.pose.classList.add('talking'); mouth('n'); } const el = line?.el, ok = !note && !muted() && await speak(plain(t.jp), { role: roleOf(t.who), frac, quiet: true, ...(el && { el, mode: englishOf(line).at && !onlyJa() ? 'off' : 'word' }) });
    if (me === token && ok !== true) { const ms = (beats.length * (note ? 190 : 130) + (note ? 1300 : 500)) / pace()[0]; if (still()) await wait(ms); else { const t0 = performance.now(); while (me === token && performance.now() - t0 < ms) { frac((performance.now() - t0) / ms); await wait(70); } } }
    pairUp(t, null); if (note) away(note); if (g) { g.pose.classList.remove('talking'); mouth('-'); } if (me === token) await wait(260);
  }
  // Somebody asks, and the learner answers for a character. Near misses can always be said again. Only an answer that's left wrong can change the ending.
  async function question(t, me) {
    await talk(t, me); if (me !== token) return; const left = shuffle(t.options), who = nameOf(t.as || 'ハル'); delete answers[t.n];
    for (;;) {
      const pickd = await ask(h('div.tvask', h('h3', { tabindex: -1 }, T(t.asHow === 'write' ? 'writes' : 'says', who, t.as || 'ハル')), h('p.tvasked', h('span', J(t.jp)), sounds(t.jp), h('span.tven', englishOf(t).en)), h('div.tvopts', left.map(o => h('button.tvopt', { type: 'button', 'data-pick': left.indexOf(o) }, h('span', J(o.jp, null)), sounds(o.jp), h('span.tven', o.en)))))); if (me !== token) return; const o = left[pickd];
      await talk({ who: t.as || '', figure: t.asFigure, jp: o.jp, en: o.en, at: o.at, ...(t.asHow && { how: t.asHow }) }, me); if (me !== token) return;
      if (o.kind === 'right') { sfx('good'); answers[t.n] = true; moves(figs.get(t.figure), 'nod'); break; }
      sfx('near'); const g = figs.get(t.figure), mood = g?.mood; if (g) { g.mood = o.kind === 'near' ? 'puzzled' : 'happy'; look(t.figure); pop(g); }
      await talk({ who: t.who, figure: t.figure, ...o.back }, me); if (me !== token) return; if (g) { g.mood = mood; look(t.figure); }
      const again = await ask(h('div.tvask', h('h3', { tabindex: -1 }, T(o.kind === 'near' ? 'close1' : 'meant')), h('p.tvasked', h('span', J(o.back.jp)), sounds(o.back.jp), h('span.tv-en', o.back.en)), h('div.tvopts.two', h('button.tvopt.tv-retry', { type: 'button', 'data-pick': 'again' }, h('span', jp('あ 、 違[ちが]います 。')), h('small.tv-en', pair('other')[0])), o.kind === 'wrong' && h('button.tvopt', { type: 'button', 'data-pick': 'keep' }, h('span', jp('はい 、 そう です 。')), h('small.tv-en', pair('keep')[0]))))); if (me !== token) return;
      if (again === 'keep') { answers[t.n] = false; break; } left.splice(pickd, 1);
    }
    caption(null);
  }
  const ask = box => new Promise(r => { fill(sub, box); screen.classList.add('asking'); box.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => { screen.classList.remove('asking'); fill(sub); r(/^\d+$/.test(b.dataset.pick) ? +b.dataset.pick : b.dataset.pick); })); box.querySelector('h3').focus({ preventScroll: true }); });
  // ---------- Playing ----------
  const fuzz = async (ms = 260) => { if (still()) return; screen.classList.add('fuzz'); await wait(ms); screen.classList.remove('fuzz'); };
  const endOf = () => endingOf(m, answers), fits = x => (x.missed === undefined || answers[x.missed] === false) && (x.got === undefined || answers[x.got] !== false);
  // Whoever is already there when a scene opens is on stage from its first frame, even if the script sets the light or the sound first.
  async function setUp(me) { const list = reel[at.s].steps; opening = true; while (me === token && list[at.i] && (/^(prop|clock|light|weather|noise|sound)$/.test(list[at.i].t) || list[at.i].t === 'fig' && !list[at.i].from && !list[at.i].off && !figs.has(list[at.i].name))) { if (list[at.i].t === 'sound') sfx(list[at.i].name); else await act(list[at.i], me); at.i++; } opening = false; }
  // A scene opens with the background it chose, rather than with the place's own one for a moment first.
  const lead = (s, i) => { const list = reel[s].steps; if (i) return i; while (list[i] && (/^(prop|clock|light|weather|noise|sound)$/.test(list[i].t) || list[i].t === 'fig' && !list[i].from && !list[i].off)) i++; return i; };
  const wanted = [...new Set([...[...base, ...(m.endings || []).flatMap(e => e.scenes), ...(m.always?.scenes || [])].flatMap(x => x.steps.filter(t => t.t === 'sound' || t.t === 'noise').map(t => t.name)), 'paper', 'pick-up', 'put-down', 'cloth', 'char-surprised', 'char-nod', 'char-happy', 'char-puzzled', 'char-aww', 'char-giggle'])];
  async function play() {
    const me = ++token; delete screen.dataset.cut; playing = true; done = false; showPlay(); wake(); prepare(wanted); bed(at.s < reel.length ? noiseAt(reel, at.s, lead(at.s, at.i)) : noise);
    for (;;) {
      if (at.s >= reel.length) { const more = reel.length === base.length && after(); if (more?.length) { reel = [...base, ...more]; continue; } break; }
      const x = reel[at.s]; if (!fits(x)) { at = { s: at.s + 1, i: 0 }; continue; } if (at.i === 0 && shown !== at.s && x.steps[0]?.t === 'titles') { await titles(me); if (me !== token) return; at.i = 1; }
      if (shown !== at.s) { const cut = reel[at.s].cut; caption(null); if (cut && cut !== 'cut' && !still()) { screen.dataset.cut = cut; await wait(380); if (me !== token) return; setScene(at.s); await wait(60); delete screen.dataset.cut; await wait(380); } else { await fuzz(150); if (me !== token) return; setScene(at.s); } if (me !== token) return; bed(noiseAt(reel, at.s, lead(at.s, 0))); await setUp(me); await wait(still() ? 100 : 350); }
      if (at.i === 0) await setUp(me);
      if (x.ahead && !reel[at.s - 1]?.ahead) { onScreen(T('ahead')); await act({ t: 'say', who: '', jp: '次回[じかい] 、 「 ' + m.next.jp + ' 」 。', en: `Next time: ${m.next.en}.` }, me); if (me !== token) return; }
      while (at.i < reel[at.s].steps.length) { if (me !== token) return; const t = reel[at.s].steps[at.i]; if (!replay) keep(); if (t.t === 'ask') { const { s, i } = at; token++; playing = false; showPlay(); hushAll(); return void quiz(0, [m.asks[t.n]], () => { asked.add(t.n); done = false; fill(sub); line = null; if (i + 1 < reel[s].steps.length) jump(s, i + 1); else { at = { s: s + 1, i: 0 }; } play(); }); }
        await act(reel[at.s].steps[at.i], me); if (me !== token) return; at.i++; if (replay && at.s === replay.s && at.i >= replay.i) { const r = replay.back; replay = null; pause(); return r(); } }
      at = { s: at.s + 1, i: 0 };
    }
    if (me === token) { playing = false; showPlay(); hushAll(); noise = 'none'; osd.textContent = clock = ''; quiz(0); }
  }
  const keep = () => { if (at.s >= reel.length || reel[at.s].recap) return; far = Math.max(far, at.s); putPlace(a.id, { s: at.s, i: at.i, answers: { ...answers }, far, pct: clamp(Math.round(95 * (sofar(at.s) + at.i) / sofar(base.length)), 1, 95), name: chapters.filter(c => c[0] <= at.s).at(-1)?.[1].en }); }, sofar = s => base.slice(0, s).reduce((n, x) => n + x.steps.length, 0); let far = placeIn(a.id)?.far || 0;
  function pause() { const note = screen.querySelector('.tvnote'); if (note) away(note); delete screen.dataset.cut; token++; playing = false; hush(); hushAll(); showPlay(); rest(); screen.classList.remove('asking'); figs.forEach((g, n) => { g.pose.classList.remove('talking'); if (g.moving) { g.moving = false; look(n); } }); }
  const asked = new Set(); // questions in the middle that have been answered this time
  const spoken = t => t.t === 'say' || t.t === 'talk';
  // Puts the stage where it would be just before a step, then plays on from there.
  function jump(s, i) { pause(); at = { s, i }; if (s < base.length) reel = [...base]; setScene(s); noise = noiseAt(reel, s, i); clock = ''; reel.slice(0, s).forEach(x => x.steps.forEach(t => { if (t.t === 'clock') clock = t.time === 'none' ? '' : t.time; })); onScreen(reel[s].ahead ? T('ahead') : reel[s].recap ? T('recap') : clock); for (const t of reel[s].steps.slice(0, i)) act(t, token, true); beat = i; settle(); }
  function step(d) {
    if (!on || done) return; const all = reel.flatMap((x, s) => x.steps.map((t, i) => [s, i, t])).filter(x => spoken(x[2])), n = all.findIndex(([s, i]) => s > at.s || s === at.s && i >= at.i), now = n < 0 ? all.length : n, end = d > 0 && now + d >= all.length, to = all[clamp(now + d, 0, all.length - 1)];
    if (d > 0 && halted(end ? { s: reel.length, i: 0 } : { s: to[0], i: to[1] })) return; if (end) { pause(); at = { s: reel.length, i: 0 }; return play(); } jump(to[0], to[1]); play();
  }
  // Nobody can skip past a question, whichever kind it is: the story needs an answer. Skipping takes you to it instead.
  const waiting = t => t.t === 'talk' ? answers[t.n] === undefined : t.t === 'ask' && !asked.has(t.n);
  function halted(to) { const q = firstQuestion(reel, at, to, waiting, fits); if (!q) return false; if (q.s !== at.s || q.i !== at.i) { jump(q.s, q.i); play(); } return true; }
  function hop(d) { if (!on || done) return; const s = at.s + d; if (d > 0 && halted({ s, i: 0 })) return; if (s < 0) { jump(0, 0); return play(); } if (s >= reel.length) { pause(); at = { s: reel.length, i: 0 }; return play(); } fuzz(); jump(s, 0); play(); }
  // ---------- Switching on, the studio and the title ----------
  async function titles(me, studio) {
    const skip = h('button.tvskip', { type: 'button', onclick: () => { skipped = true; } }, T('skip')); let skipped = false, over = false; const until = async ms => { for (let t = 0; t < ms && !skipped && !over && me === token; t += 80) await wait(80); }, show = (...x) => { fill(cardBox, ...x); fill(sub, skip); }; // the button is under the picture, off everybody's faces
    if (studio) { const logo = studioLogo(series); cardBox.className = 'tvcard c-studio'; show(logo.box); logo.sounds(() => me === token && !skipped); await until(still() ? 2200 : logo.ms); skip.remove(); fill(cardBox); cardBox.className = 'tvcard'; return; }
    onScreen(''); // the clock would stand on somebody's feet
    caption(null); // so would the last line, under the title
    if (me === token) {
      const sung = song && !muted() && await song.play().then(() => true, () => false); if (song) song.onended = () => { over = true; }; cardBox.className = 'tvcard c-title'; show(...titleCard(series, m.cast)); if (!sung) sfx('jingle'); await until(sung ? 90000 : 4200);
    }
    if (me === token) { cardBox.className = 'tvcard c-episode'; skipped = false; show(h('div', h('small', T('episode', m.number ?? a.n)), h('h2', { lang: 'ja' }, jp(m.title)), h('small.tv-en', m.en))); await until(2600); }
    if (song) { song.onended = null; song.pause(); } skip.remove(); fill(cardBox); cardBox.className = 'tvcard'; if (me === token) onScreen(clock);
  }
  // The people of the episode ride past in a train while their names go by.
  async function credits(me) {
    const people = featured(m, reel.filter(x => !x.recap && !x.ahead)); if (!people.length) return; let skipped = false; const skip = h('button.btn', { type: 'button', onclick: () => { skipped = true; } }, T('skipcredits')), ride = h('div.tvparade.tvride', { 'aria-hidden': 'true' }), box = h('div.tvrolls');
    ride.innerHTML = svg(creditTrain(people)); caption(null); onScreen(''); cardBox.className = 'tvcard c-credits'; fill(cardBox, ride, box); fill(sub, h('div.row.tvskipbar', skip)); describe(...pair('credits')); sfx('jingle');
    for (const p of creditPages(m, people, a.id, readings(m, reel), screen.clientWidth < 380, screen.clientWidth < 250)) { fill(box, p.el); for (let t = 0; t < p.ms && !skipped && me === token; t += 80) await wait(80); if (skipped || me !== token) break; }
    if (me === token) fill(sub);
  }
  async function power(from) {
    if (on) return; on = true; done = false; start.hidden = true; fill(sub); lamp.rename('off'); tv.classList.add('tv-lit'); describe(`${series.en}. ${m.en}.`, `${series.title} 。 ${m.title} 。`); const me = ++token; playing = true; showPlay(); wake();
    if (series.theme && !song) { song = new Audio(`/anime/themes/${series.theme}.mp3`); song.volume = .8; if (!muted()) song.play().then(() => song.pause(), () => {}); } // started by the tap, which phones insist on
    const was = from; at = was ? { s: was.s, i: was.i } : { s: 0, i: 0 }; reel = [...base]; answers = was ? { ...was.answers } : {}; shown = -1; screen.classList.remove('off'); screen.classList.add('warming'); await wait(still() ? 50 : 1100); screen.classList.remove('warming'); if (me !== token) return; await fuzz(450); if (!was) await titles(me, true); if (me === token) { caption(null); if (was) { if (was.s >= base.length) reel = [...base, ...after()]; if (was.s < reel.length) { const r = reel; jump(was.s, Math.min(was.i, reel[was.s].steps.length)); reel = r; } else at = { s: 0, i: 0 }; } play(); } else if (location.hash === here && on) { fill(cardBox); cardBox.className = 'tvcard'; }
  }
  function off() { pause(); song?.pause(); on = false; done = false; replay = null; osd.textContent = ''; fill(cardBox); cardBox.className = 'tvcard'; fill(sub); resumeB(); line = null; tv.classList.remove('tv-lit'); screen.classList.add('off'); start.hidden = false; lamp.rename('on'); describe(...pair('isoff')); }
  // ---------- Ponkotsu's quiz show: what happened, and why ----------
  const ends = m.asks.filter(x => !x.now); let wrong = 0, credited = false;
  const host = (lcd, mood, arms = 'hip up') => { const f = fig1('ponkotsu', 170, mood, { face: 1, a: arms, lcd }, 'wide'); world.innerHTML = svg(room('stage', true) + `<g transform="translate(170 192)"><g class="tvpose">${drawn(f)}</g></g>`); world.className = 'tvworld'; shown = -1; light(); weather(); describe(...pair('host')); };
  // The answer you tap is read out in Ponkotsu's voice, just after the buzzer. Moving on stops it.
  let telling; const quietNow = () => { clearTimeout(telling); hush(); }, tellIt = (t, b) => { quietNow(); telling = setTimeout(() => { if (b.isConnected && location.hash === here) speak(plain(t), { role: 'P', quiet: true }); }, 450); };
  async function quiz(n, asks = ends, then = finish) {
    const mid = then !== finish; done = true; caption(null); osd.textContent = ''; if (!asks.length) return then(); if (!n) { wrong = 0; await fuzz(500); sfx('jingle'); } if (!on || location.hash !== here) return; const x = asks[n]; host('？', 'happy'); let gone = [];
    const put = () => { const all = shuffle(x.o.map((t, i) => [t, i])), note = h('div', { role: 'status' }), box = h('div.tvask', h('small', mid ? T('brake') : T('show', n + 1, asks.length)), h('h3', { tabindex: -1 }, J(x.q)), sounds(x.q), x.en && h('span.tven', x.en), h('div.tvopts', all.map(([t, i]) => h('button.tvopt', { type: 'button', disabled: gone.includes(i), onclick: e => choose(e.currentTarget, i) }, h('span', J(t, null)), sounds(t), x.oEn && h('span.tven', x.oEn[i])))), note); fill(sub, box); box.querySelector('h3').focus({ preventScroll: true });
      const next = () => h('button.btn.main', { type: 'button', onclick: () => { quietNow(); n + 1 < asks.length ? quiz(n + 1, asks, then) : then(); } }, T(n + 1 < asks.length ? 'nextq' : mid ? 'resume2' : 'seeend')), watch = () => x.mark && h('button.btn', { type: 'button', onclick: () => { quietNow(); again(x.mark, () => { host('？', 'happy'); done = true; put(); }); } }, T('rewatch'));
      const choose = (b, i) => { tellIt(x.o[i], b); if (i === x.right) { sfx('good'); b.classList.add('ok'); box.querySelectorAll('.tvopt').forEach(o => (o.disabled = true)); host('ピンポン', 'love', 'up up'); fill(note, h('p', h('strong', { lang: 'ja' }, 'ピンポーン！'), ' ', x.why ? both(x.why, x.whyJa || pair('right')[1]) : T('right')), h('div.row', next(), watch())); } else { wrong++; sfx('near'); gone.push(i); b.disabled = true; b.classList.add('no'); host('ブー', 'sweat', 'head down'); fill(note, h('p', h('strong', { lang: 'ja' }, 'ブー！'), ' ', T('wrong')), h('div.row', watch())); } note.querySelector('button')?.focus({ preventScroll: true }); };
    }; put();
  }
  function again(mark, back) { const s = reel.findIndex(x => x.steps.some(t => t.t === 'mark' && t.id === mark)); if (s < 0) return back(); const steps = reel[s].steps, i = steps.findIndex(t => t.t === 'mark' && t.id === mark); let k = i, n = 0; while (k < steps.length && n < 2) { if (spoken(steps[k])) { if (steps[k].t === 'talk') break; n++; } k++; } const whole = reel; jump(s, i); reel = whole; replay = { s, i: k, back }; play(); }
  async function finish() {
    const me = token; if (!credited) { credited = true; fill(sub); await credits(me); if (me !== token || !on || location.hash !== here) return; }
    const end = endOf(), e = m.endings?.find(x => x.end === end), fresh = [...words.values()].filter(v => !known(v.id) && !card(v.id)).slice(0, 10); done = true; sfx(end === 'oops' ? 'melody' : 'win');
    cardBox.className = 'tvcard c-ending c-' + end; fill(cardBox, h('div', h('span.tvstamp', { lang: 'ja' }, end === 'oops' ? '珍' : '良'), h('h2', { lang: 'ja' }, jp(e?.jp || m.title)), h('small', T(end === 'good' || end === 'oops' ? end : 'end'), h('span.tv-en', `: ${e?.en || m.en}`))));
    const other = m.endings && !seen(a)[end === 'good' ? 'oops' : 'good'], rewatch = (s, i) => { fill(cardBox); cardBox.className = 'tvcard'; fill(sub); line = null; done = false; jump(s, i); play(); }, firstAsk = base.flatMap((x, s) => x.steps.map((t, i) => [s, i, t])).find(x => x[2].t === 'talk' && x[2].n === deciderOf(m, answers));
    // What was asked on the way and in the quiz, with the answers that fit.
    const answers_ = () => [...base.flatMap(x => x.steps).filter(t => t.t === 'talk').map(t => { const o = t.options.find(o => o.kind === 'right'); return [[h('b', callOf(t.who)), ' ', J(t.jp), sounds(t.jp), h('span.tven.always', t.en)], [J(o.jp), sounds(o.jp), h('span.tven.always', o.en)]]; }), ...m.asks.map(x => [[J(x.q), x.en && h('span.tven.always', x.en)], [J(x.o[x.right]), x.oEn && h('span.tven.always', x.oEn[x.right])], x.why && both(x.why, x.whyJa || pair('right')[1])])];
    const spot = stampSpot('s:' + a.id); fill(sub, endScreen({ a, stamp: spot.el, good: end !== 'oops', ending: [T(end === 'good' || end === 'oops' ? end : 'end'), h('span.tv-en', `: ${e?.en || m.en}`)], lead: T(end === 'oops' ? 'scenic' : 'just'), note: both(e?.note || m.note, e?.noteJa || m.noteJa), seenOther: !other, fresh, replay: firstAsk && (() => { answers = {}; rewatch(firstAsk[0], firstAsk[1]); }), again: () => { answers = {}; rewatch(0, 0); }, answers: answers_ })); sub.querySelector('h3').focus({ preventScroll: true });
    choose([{ id: a.id, what: 'seen', v: true }, { id: a.id, what: 'place', v: null }]);
    // The server decides what was earned, and says so in the answer. With no connection the ending waits on this device, and the stamp comes later.
    try { const r = await send('scenes', { id: a.id, ending: end, day: dayId() }); S.data.scenes = r.scenes; S.data.wallet = r.wallet; spot.saved(r.newStamps); } catch (e) { spot.failed(e.kept); if (!e.kept) toast(say1('unsaved')); }
  }
  // ---------- Chapters ----------
  function menu() { const was = playing; if (on && !done) pause(); const free = Object.keys(seen(a)).length > 0, close = sheet(say1('chapters'), h('ol.tvchapters', chapters.map(([s, c], i) => h('li', h('button.btn.wide', { type: 'button', disabled: !free && s > far, onclick: () => { close(); fill(cardBox); cardBox.className = 'tvcard'; fill(sub); line = null; if (!on) return power({ s, i: 0, answers: {} }); done = false; jump(s, 0); play(); } }, onlyJa() ? h('b', { lang: 'ja' }, `${i + 1}. `, jp(c.jp)) : [h('b', `${i + 1}. ${c.en}`), h('span', { lang: 'ja' }, plain(c.jp))]))))); if (was) document.querySelector('#sheet-root dialog')?.addEventListener('close', () => setTimeout(() => location.hash === here && on && !playing && !done && play(), 30), { once: true }); }
  // ---------- The script, for reading along ----------
  function write() { fill(script, reel.map((x, s) => [h('li.tvalt.tv-en', x.alt), x.steps.map((t, i) => spoken(t) && h('li', h('button.tvbtn.mini', { type: 'button', 'aria-label': onlyJa() ? `${say1('fromhere')}： ${plain(t.jp)}` : `Play from here: ${englishOf(t).en}`, onclick: () => { if (!on || done && !playing) return; jump(s, i); play(); } }, '▶'), h('div', h('b', t.who ? callOf(t.who) : T('announce')), h('span', J(t.jp)), sounds(t.jp), h('span.tven.always', englishOf(t).en))))])); }
  let lock = null; const wake = async () => { try { lock = await navigator.wakeLock?.request('screen'); } catch {} }, rest = () => { lock?.release?.().catch(() => {}); lock = null; };
  const keys = e => { if (document.querySelector('#sheet-root dialog, .awend') || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.key === ' ' && !e.target.closest('button,a,[role=button]')) { e.preventDefault(); playB.click(); } else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'r') step(0); else if (e.key === 'c') extras.children[0].click(); else if (e.key === 'f') full.click(); else if (e.key === 'Escape') wrap.classList.remove('tvfull'); };
  const hide = () => { if (document.hidden && playing && on && !done) pause(); }, quit = () => { token++; on = false; hush(); hushAll(); song?.pause(); rest(); sendNow(); document.body.classList.remove('playing', 'onlyja'); removeEventListener('keydown', keys); document.removeEventListener('visibilitychange', hide); removeEventListener('hashchange', quit); };
  addEventListener('keydown', keys); document.addEventListener('visibilitychange', hide); setTimeout(() => addEventListener('hashchange', quit));
  setScene(0); wrap.classList.add('paused'); new ResizeObserver(() => { settle(); resettle?.(); }).observe(screen);
  document.body.classList.toggle('onlyja', onlyJa()); language();
  fill(app, h('header.phead.tvhead', named(h('button.x', { onclick: () => go('#/library/anime/' + a.series) }, '×'), 'close'), h('strong.gname', both(series.en, series.title)), !silent() && h('div.row.tools', speedBtn())), h('main.page.anime', { tabindex: -1 }, h('h1.vh', both(`${series.en}: ${m.en}`, `${series.title} ： ${m.title}`)), wrap)); scrollTo(0, 0);
  const soon = takeStart(id); if (soon?.ask && tooSoon(a)) start.querySelector('a').focus({ preventScroll: true }); else if (soon) power(soon.fresh ? undefined : placeIn(a.id)); // somebody pressed Play on the way here
}
