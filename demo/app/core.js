import { voiceKey } from '../voice-key.js';
import { CAST, CREDITS } from './cast.js';
// Shared state, DOM helper, speech, saving, and Japanese text rendering.
import { parseTokens, hasKanji, letter } from './text.js';
import { toRomaji } from './kana.js';

export function h(tag, ...args) {
  const [name, ...cls] = tag.split('.'); const el = document.createElement(name || 'div');
  if (cls.length) el.className = cls.join(' ');
  for (const a of args.flat(Infinity)) {
    if (a === null || a === undefined || a === false) continue;
    if (a instanceof Node) el.append(a);
    else if (typeof a === 'object') for (const [k, v] of Object.entries(a)) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style') el.style.cssText = v;
      else if (k === 'value') el.value = v;
      else el.setAttribute(k, v === true ? '' : v);
    } else el.append(String(a));
  }
  return el;
}
// Like append and replaceChildren, but accepts nested lists and skips null and false, as h() does.
export const add = (el, ...kids) => { el.append(...kids.flat(Infinity).filter(k => k !== null && k !== undefined && k !== false)); return el; };
export const fill = (el, ...kids) => { el.replaceChildren(); return add(el, ...kids); };
// Setting the hash to its current value fires no event, so leaving a game would otherwise do nothing.
export const go = hash => { if (location.hash === hash) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = hash; };
// Copies text. The older way still works where a page isn't given the clipboard, as over plain http and in the desktop app.
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const was = document.activeElement, box = h('textarea', { value: text, readonly: true, 'aria-hidden': 'true', style: 'position:fixed;top:0;opacity:0' }); (document.querySelector('dialog[open]') || document.body).append(box); box.select();
  try { return document.execCommand('copy'); } catch { return false; } finally { box.remove(); was?.focus({ preventScroll: true }); }
}
export const $app = () => document.getElementById('app');
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = a => a[Math.random() * a.length | 0];
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
export const pct = x => { const p = x * 100; return p > 0 && p < 1 ? '<1%' : Math.floor(p) + '%'; };
export const LINES = {
  KANA: { name: 'Kana Line', jp: 'かな線', about: 'Hiragana and katakana' },
  N5: { name: 'N5 Line', jp: 'N5線', about: 'First words and sentences' }, N4: { name: 'N4 Line', jp: 'N4線', about: 'Everyday conversation' },
  N3: { name: 'N3 Line', jp: 'N3線', about: 'Opinions and feelings' }, N2: { name: 'N2 Line', jp: 'N2線', about: 'News and work' }, N1: { name: 'N1 Line', jp: 'N1線', about: 'Full nuance' },
  EK: { name: 'Ekimae', jp: '駅前', about: 'Daily life around the station' }, TK: { name: 'Tokyo Line', jp: '東京線', about: 'How people really talk' },
  VI: { name: 'Travel Line', jp: '旅線', about: 'What to say on a trip' }, LV: { name: 'Living Line', jp: '暮らし線', about: 'Settling in and everyday paperwork' },
};
export const S = { user: null, settings: {}, cards: new Map(), items: new Map(), content: null, data: null, byWord: new Map() };
export const setting = k => S.settings[k] ?? { furigana: 'smart', romaji: false, goal: 10, retention: 0.9, level: 'N5', voice: '', rate: 1, kanjiKana: false, theme: 'auto', follow: 'fade', typing: 'advanced', speaking: 'on', course: 1, courseAsked: 0 }[k];
export const cardKey = (item, skill) => item + '\n' + skill;
export const card = (item, skill = 'recognise') => S.cards.get(cardKey(item, skill));
export const known = id => { const c = card(id); return !!c && c.rating > 1; };
export const era = () => S.data?.era || '', ours = r => (r.era || '') === era();

// Which stretch of progress this is. A reset starts a new one, and nothing made before it is ever sent again (server/ERASING.md).
// Parental controls: when something needs the PIN, this asks for it and tries once more. parental.js sets it.
let onLocked = null; export const whenLocked = fn => { onLocked = fn; };
export async function api(path, body, asked) {
  if (body && S.data?.era !== undefined) body = { era: S.data.era, ...body };
  // Browsers word a lost connection in their own ways, such as "Failed to fetch". People get one plain sentence instead.
  const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}).catch(() => { throw new Error('We can\'t reach the server. Check your connection, then try again.'); });
  const data = await r.json().catch(() => ({}));
  if (r.status === 423 && data.need === 'pin' && onLocked && !asked && await onLocked(data.lock)) return api(path, body, true);
  if (!r.ok) { const e = new Error(data.error || 'Something went wrong. Please try again.'); e.status = r.status; e.data = data; if (r.status === 409 && data.reset) dispatchEvent(new Event('kk-reset')); else if (r.status !== 401 && r.status !== 423 && !/^(sync|carry|join)/.test(path)) dispatchEvent(new CustomEvent('kk-api', { detail: `${path.split('?')[0]} (${r.status})` })); throw e; }
  if (data.newStamps) dispatchEvent(new CustomEvent('kk-stamps', { detail: data.newStamps }));
  if (body) dispatchEvent(new CustomEvent('kk-saved', { detail: path })); return data; // client/sync.js sends it on
}
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
// The course is too big for localStorage in Safari, which stops at 5 MB, so it has a database of its own.
const keep = (mode, ask) => new Promise((yes, no) => {
  const o = indexedDB.open('kakueki', 1); o.onupgradeneeded = () => o.result.createObjectStore('kept'); o.onerror = () => no(o.error);
  o.onsuccess = () => { const t = o.result.transaction('kept', mode), r = ask(t.objectStore('kept')), end = f => () => { o.result.close(); f(); }; t.oncomplete = end(() => yes(r.result)); t.onabort = end(() => no(t.error)); };
});
export async function loadAll() {
  try {
    const [content, data] = await Promise.all([S.content?.whole || S.content || api('content'), api('state')]);
    const mine = data.user.inside; // the app that carries everything has all this already
    if (content !== (S.content?.whole || S.content) && !mine) keep('readwrite', s => s.put(content, 'content')).then(() => localStorage.removeItem('kk-content')).catch(() => {});
    useContent(shelf(content, data)); useState(data); if (!mine) store.set('kk-state', data);
  } catch (e) {
    if (e.status) throw e;
    const c = await keep('readonly', s => s.get('content')).catch(() => null) || store.get('kk-content'), d = store.get('kk-state'); if (!c || !d) throw e;
    useContent(shelf(c, d)); useState(d); toast('You\'re offline. We\'ll save your answers once you\'re back.');
  }
}
// A parent can keep reading to easier levels. What's harder is left out here, once, so no page has to think about it. Lessons are never touched.
export const easyEnough = (level, most) => !most || (typeof level === 'number' ? level : 6 - +level[1]) <= 6 - +most[1];
function shelf(c, d) {
  const most = (d.controls?.on && d.controls.most) || null; if (S.content && (S.content.whole || S.content) === c && (S.content.most || null) === most) return S.content; if (!most) return c;
  const ok = x => easyEnough(x.level, most), sp = c.spoken; return { ...c, whole: c, most, journeys: c.journeys.filter(ok), ...(sp && { spoken: Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, Array.isArray(v) ? v.filter(ok) : v])) }) };
}
function useContent(c) {
  if (S.content === c) return;
  S.content = c; S.items = new Map([...c.items, ...(c.places || [])].map(i => [i.id, i])); S.byWord = new Map();
  for (const i of c.items) if (i.kind === 'vocab') for (const w of [i.word, i.kana]) if (!S.byWord.has(w)) S.byWord.set(w, i);
}
function useState(d) {
  S.data = d; S.user = d.user; S.settings = d.settings; S.skew = d.now - Date.now();
  S.cards = new Map(d.cards.map(c => [cardKey(c.item, c.skill), c]));
  // Answers given offline and not yet sent still count on this device.
  for (const r of queue()) local(r);
  for (const { path, body: b } of later()) { if (path === 'scenes') { const q = (d.scenes[b.id] ??= {}); q[b.ending] ??= 1; } if (path === 'journeys') d.journeys[b.id] ??= { best: b.score, total: b.total, times: 1 }; }
  document.documentElement.dataset.theme = setting('theme'); dispatchEvent(new Event('kk-state'));
}
export const now = () => Date.now() + (S.skew || 0);
const qKey = () => 'kk-queue-' + (S.user?.name || '').toLowerCase();
const queue = () => (store.get(qKey()) || []).filter(ours); // answers from before a reset are left out, and go the next time this is saved
const local = r => { const k = cardKey(r.item, r.skill), c = S.cards.get(k); S.cards.set(k, { ...(c || { item: r.item, skill: r.skill, s: 1, d: 5, reps: 0, lapses: 0 }), rating: r.rating, last: r.ts, due: r.ts + (r.rating === 1 ? 600000 : Math.max(86400000, (c?.s || 1) * 86400000)) }); };
export const dayId = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let sending = null;
export function record(list) {
  const rows = list.map(r => ({ id: uid(), ts: now(), era: era(), ...r })); if (!rows.length) return Promise.resolve();
  store.set(qKey(), [...queue(), ...rows]); rows.forEach(local); dispatchEvent(new Event('kk-studied')); return flush();
}
export function flush() {
  catchUp(); return sending ??= (async () => {
    await null; // Lets `sending` be assigned first; with an empty queue the clean-up below would otherwise run too early.
    try {
      let q; while ((q = queue().slice(0, 500)).length) {
        const r = await api('reviews', { reviews: q, day: dayId(), zone: new Date().getTimezoneOffset() }), done = new Set(q.map(x => x.id));
        store.set(qKey(), queue().filter(x => !done.has(x.id)));
        for (const c of r.cards) S.cards.set(cardKey(c.item, c.skill), c);
        S.data.progress = r.progress; S.data.wallet = r.wallet; for (const x of q) S.data.reviews.push([x.ts, 0, x.rating]);
      }
    } catch (e) { if (e.status && !e.data?.reset) toast(e.message); } finally { sending = null; }
  })();
}
// Something finished with no connection is kept on this device and sent later, with its stamp to follow.
const lKey = () => 'kk-later-' + (S.user?.name || '').toLowerCase(), later = () => (store.get(lKey()) || []).filter(x => ours(x.body)); let posting = null;
export async function send(path, body) { try { return await api(path, body); } catch (e) { if (!e.status && !S.user?.inside) { store.set(lKey(), [...later(), { path, body: { era: era(), ...body } }].slice(-200)); e.kept = true; } throw e; } }
const catchUp = () => posting ??= (async () => { await null; try { let x; while ((x = later()[0])) { try { await api(x.path, x.body); } catch (e) { if (!e.status || e.status === 401 || e.status >= 500) break; } store.set(lKey(), later().slice(1)); } } finally { posting = null; } })();
addEventListener('online', () => S.user && (flush(), catchUp()));
// Games only touch the schedule when it is fair: a due card, or a slip on something already learned.
export function noteGame(item, skill, ok, source) {
  const c = card(item, skill); if (!c) return;
  if (!ok || c.due <= now()) record([{ item, skill, rating: ok ? 3 : 1, source }]);
}
export const dueCards = () => [...S.cards.values()].filter(c => c.due <= now() && S.items.has(c.item)).sort((a, b) => a.due - b.due);
export async function saveSettings(patch) { const was = S.settings; S.settings = { ...was, ...patch }; document.documentElement.dataset.theme = setting('theme'); try { await api('settings', patch); } catch (e) { if (e.status === 423) S.settings = was; else toast('Not saved: ' + e.message); } }

export const unsaved = e => toast(e?.kept ? 'You\'re offline. This is saved on your device, and we\'ll send it once you\'re back.' : S.user?.inside ? 'You finished, but Kakueki couldn\'t save it on this device.' : 'You finished, but we couldn\'t reach the server to save it.');

let toastTimer, toastSize;
// In a lesson or a game it sits just above the panel with the feedback, or beside it on a low, wide screen, and moves when the panel grows.
export function toast(msg) {
  const t = document.getElementById('toast'); t.textContent = msg; t.className = 'on'; clearTimeout(toastTimer); toastSize?.disconnect();
  const foot = document.querySelector('.player>.foot'), put = () => { const r = foot?.isConnected && foot.getBoundingClientRect(), beside = r && r.left > 40 && r.top < innerHeight / 3; t.style.bottom = !foot ? '' : !r?.height || beside ? '12px' : `${Math.min(innerHeight - r.top + 10, innerHeight * .7)}px`; t.style.left = beside ? `${r.left / 2}px` : ''; t.style.maxWidth = beside ? `${r.left - 24}px` : ''; };
  put(); if (foot && window.ResizeObserver) (toastSize = new ResizeObserver(put)).observe(foot); toastTimer = setTimeout(() => { t.className = ''; toastSize?.disconnect(); }, 4000);
}
export function sheet(title, ...kids) {
  const root = document.getElementById('sheet-root'), back = document.activeElement; root.replaceChildren();
  const close = () => { d.close(); };
  const d = h('dialog.sheet', { 'aria-label': title, onclick: e => e.target === d && close(), onclose: () => { d.remove(); /* only this one: another may have opened since */ back?.isConnected && back.focus?.({ preventScroll: true }); } }, h('div.sheet-in', ...kids, h('button.btn.quiet.wide', { onclick: close }, 'Close')));
  root.append(d); d.showModal(); return close;
}

// ---- speech ----
// The device's own voice is never used: it sounds different everywhere, and on some browsers it's only noise.
// One shared player: phones only allow sound from an element the learner has already started.
const player = new Audio(); let vox = { voices: [{ id: 0, name: 'Kakueki', credit: CREDITS, recorded: true }], listen: false }, stopPlayer = null, turn = null;
const lineAt = q => { const k = voiceKey(q.get('text') + (q.get('kana') ? '|' + q.get('kana') : ''), Object.hasOwn(CAST, q.get('role') || '') ? q.get('role') : 'n'); return `voice/${k[0]}/${k}.mp3?v=2`; };
// An owner's own lessons can come with recordings. The course lists them, each with a stamp that changes when it's made again, so a phone that kept the old one fetches the new one.
export const stampOf = (text, role) => { const said = S.content?.said, t = said && String(text).replace(/[\s{}]/g, ''); return said && (said[`${role || 'n'}|${t}`] || said['n|' + t]); };
// In the app that carries everything, a line is read out of one big file, so it's fetched whole and played from memory. Only the newest one is held.
let held = ''; const whole = async url => { const r = await fetch(url); if (!r.ok) throw new Error('No recording'); return r.blob(); };
export const engine = () => vox;
export async function findVoices(tries = 3) {
  try { vox = await api('voices'); try { localStorage.setItem('kk-voices', JSON.stringify(vox.voices)); } catch {} }
  catch (e) { let last = []; if (!e.status) try { last = JSON.parse(localStorage.getItem('kk-voices')) || []; } catch {} vox = { voices: last.filter(v => v.recorded), listen: false }; } // offline, lines heard before still play
  if (!vox.voices.length && tries > 1) setTimeout(() => S.user && findVoices(tries - 1), 12000); return vox; // an engine may still be starting
}
// How fast everything is read aloud. One choice for the whole app, kept with the account.
export const PACES = [[0.6, 'Slow'], [0.75, 'Relaxed'], [0.9, 'Steady'], [1, 'Natural'], [1.15, 'Fast']];
export const pace = () => PACES.reduce((a, p) => (Math.abs(p[0] - setting('rate')) < Math.abs(a[0] - setting('rate')) ? p : a));
let lineRate = 1, lineFixed = true; // the line that's playing now: its own speed, and whether the speed button leaves it alone
export function setPace(v) { if (!lineFixed) player.defaultPlaybackRate = player.playbackRate = Math.max(.5, v * lineRate); return saveSettings({ rate: v }); }
// The button at the top of everything that's read aloud. The voice changes speed while it's speaking.
export function speedBtn() {
  const b = h('button.btn.quiet.speed', { type: 'button', onclick: () => {
    const row = h('div.opts.speeds', { role: 'group', 'aria-label': 'Reading speed' }, PACES.map(([v, t]) => h('button.opt', { type: 'button', 'aria-pressed': String(v === pace()[0]), onclick: e => { row.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-pressed', String(x === e.currentTarget))); setPace(v); show(); if (!turn) speak('次は、各駅。各駅です。', { asked: true }); } }, h('span', h('strong', t), h('small', v + '×')))));
    sheet('Reading speed', h('h2', 'Reading speed'), h('p.muted', 'For everything that\'s read aloud, until you change it.'), row);
  } }), show = () => { const [v, t] = pace(); b.textContent = v + '×'; b.setAttribute('aria-label', `Reading speed: ${t}, ${v} times`); };
  show(); return b;
}
function speakVox(text, { rate, pace: fixed, kana, role, me }) {
  const mine = vox.voices.find(v => v.id === S.settings.vox) || vox.voices[0], by = re => vox.voices.find(v => !v.recorded && re.test(v.name));
  const v = mine.recorded ? mine : (role === 'A' && by(/四国めたん|春日部つむぎ/)) || (role === 'B' && by(/玄野武宏/)) || mine, speed = Math.max(.5, (fixed || pace()[0]) * rate); lineRate = rate; lineFixed = !!fixed || !v.recorded;
  // The recorded voice is sped up or slowed down here. An engine makes the line at the speed asked for.
  const q = new URLSearchParams({ text, voice: v.id }); if (kana) q.set('kana', kana); if (v.recorded) { if (role) q.set('role', role); const s = !kana && stampOf(text, role); if (s) q.set('v', s); } else q.set('speed', speed.toFixed(2));
  stopPlayer?.(false); const mineNow = turn = {}; document.dispatchEvent(new CustomEvent('kk-voice', { detail: true })); // background noise drops while someone speaks
  if (me) player.onplaying = () => { const step = () => { if (reading !== me) return; if (player.duration) me.frac(player.currentTime / player.duration); requestAnimationFrame(step); }; step(); };
  // Only the line that's playing now may clear the player. A line that was cut off reports back late, and mustn't touch the one after it.
  return new Promise(done => {
    let watch = 0; const fin = r => { clearInterval(watch); if (turn === mineNow) { turn = null; player.onended = player.onerror = player.onplaying = null; stopPlayer = null; document.dispatchEvent(new CustomEvent('kk-voice', { detail: false })); } done(r); };
    stopPlayer = r => { player.pause(); fin(r); }; player.onended = () => fin(true); player.onerror = () => fin('failed');
    const start = src => { player.src = src; player.preservesPitch = player.webkitPreservesPitch = true; player.defaultPlaybackRate = player.playbackRate = v.recorded ? speed : 1; player.play().catch(e => fin(e.name === 'AbortError' || e.name === 'NotAllowedError' ? false : 'failed'));
    // A browser may never say that a clip has ended, and everything after it would wait for ever. So this moves on a second after the end, or after six seconds without moving. A clip that's paused or still loading is left alone. It starts with the clip, or the one before would count as ended.
    let was = -1, still = 0; watch = setInterval(() => {
      const t = player.currentTime, end = player.ended || player.duration - t < .1; if (t !== was || (!end && (player.paused || player.readyState < 3))) { was = t; still = 0; return; }
      if (++still >= (end ? 4 : 24)) { player.pause(); fin(true); } // counted, not timed, so waking from sleep doesn't skip a line
    }, 250);
    };
    if (!S.user?.inside) return start(lineAt(q)); whole(lineAt(q)).then(b => { if (turn !== mineNow) return; URL.revokeObjectURL(held); start(held = URL.createObjectURL(b)); }).catch(() => fin('failed'));
  });
}
// Kept on the device, not the account: a phone on the train may be silent while the PC is not.
export const muted = () => { try { return localStorage.getItem('kk-mute') === '1'; } catch { return false; } };
// No sound to listen to, whether it's switched off or the server has no voice. Listening questions give way to written ones.
export const silent = () => muted() || !vox.voices.length;
export const setMuted = on => { try { localStorage.setItem('kk-mute', on ? '1' : '0'); } catch {} if (on) hush(); };
// ---- read-along: phrases light up as they are said ----
// Easier texts light up phrase by phrase, middling ones mark only the line, and the hardest leave it to your ears.
export const helpAt = (i, n) => { const f = setting('follow'); if (f !== 'fade') return f === 'always' ? 'word' : 'off'; const x = i / Math.max(1, n); return x < .5 ? 'word' : x < .75 ? 'line' : 'off'; };
let reading = null;
function follow(el, mode) {
  const all = [...el.querySelectorAll('.phrase')]; let sum = 0;
  const parts = all.map(p => { const p0 = { p, start: sum }; sum += p.say.beats; return p0; });
  const light = q => parts.forEach(x => x.p.classList.toggle('now', x === q)), last = f => parts.filter(f).at(-1);
  if (mode === 'line') el.classList.add('saying');
  const me = {
    frac(f) { if (mode === 'word') light(last(x => x.start <= f * sum)); },
    end() { light(null); el.classList.remove('saying'); if (reading === me) reading = null; },
  };
  return me;
}
export async function speak(text, opt = {}) {
  reading?.end(); if (muted() && !opt.asked) return false;
  let me = opt.el && opt.mode && opt.mode !== 'off' ? (reading = follow(opt.el, opt.mode)) : null;
  if (opt.frac) { const lit = me; me = reading = { frac(f) { lit?.frac(f); opt.frac(f); }, end() { lit?.end(); if (reading === me) reading = null; } }; } // a cartoon's mouth keeps time with the recording
  try { return await speakNow(text, { ...opt, me }); } finally { me?.end(); }
}
const once = new Set(), tell = t => { if (!once.has(t)) { once.add(t); toast(t); } };
async function speakNow(text, opt) {
  if (!vox.voices.length) { if (!opt.quiet) tell(S.user?.inside ? 'This copy of Kakueki doesn\'t have its voice.' : S.user?.owner ? `${S.user.desktop ? 'Kakueki\'s voice isn\'t here yet' : 'The voice isn\'t on your server yet'}. You can add it in Settings.` : 'The voice isn\'t on this server yet. Its owner can add it.'); return false; }
  if (!/[\p{L}\p{N}]/u.test(text)) return true; /* "…" is a silence, not a missing line */ if (text.length > 400) return false; const r = await speakVox(text, { rate: 1, ...opt }); if (r !== 'failed') return r; console.warn('No recording for: ' + text);
  if (!opt.quiet) tell(navigator.onLine || S.user?.inside ? 'This line can\'t be read aloud yet.' : 'You\'re offline. Only lines you\'ve heard before can be read aloud.'); return false;
}
export const hush = () => { reading?.end(); stopPlayer?.(false); };
// The recording of one line, for comparing with what someone says.
export async function lineAudio(text) { const v = vox.voices.find(x => x.recorded) || vox.voices[0], s = stampOf(text), r = await fetch(lineAt(new URLSearchParams({ text, voice: v.id, ...(s && { v: s }) }))); if (!r.ok) throw new Error('No recording'); return r.blob(); }
// Any sound file or browser recording as plain 16 kHz mono numbers.
export async function toPcm(blob) {
  const b = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await blob.arrayBuffer()), out = new Float32Array(b.length); for (let c = 0; c < b.numberOfChannels; c++) b.getChannelData(c).forEach((x, i) => { out[i] += x / b.numberOfChannels; }); return out;
}
// The WAV that the speech server expects.
export async function toWav(blob) {
  const pcm = await toPcm(blob), v = new DataView(new ArrayBuffer(44 + pcm.length * 2)), str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, pcm.length * 2, true);
  pcm.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true)); return new Blob([v], { type: 'audio/wav' });
}
export async function recognise(blob) { const r = await fetch('/api/listen', { method: 'POST', headers: { 'Content-Type': 'audio/wav' }, body: await toWav(blob) }), d = await r.json(); if (!r.ok) throw new Error(d.error); return d.heard; }
export const sayBtn = (text, label = 'Play audio', along) => h('button.say', { type: 'button', 'aria-label': label, onclick: e => { e.stopPropagation(); speak(text, along?.()); } }, speaker());
export function speaker() { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M4 9v6h4l5 4V5L8 9H4zm12.5-.5a5 5 0 0 1 0 7M18.8 6a8.5 8.5 0 0 1 0 12'); s.append(p); return s; }

// ---- Japanese text ----
export const say = item => item.kind === 'kana' ? letter(item.char) : item.kind === 'kanji' ? (item.kun[0] || item.on[0]) : item.kind === 'grammar' ? '' : item.word || item.phrase;
export const face = item => item.word || item.char || item.phrase || item.title;
function hideReading(seg, lemma) {
  const mode = setting('furigana'); if (mode === 'always') return false; if (mode === 'never') return true;
  const w = S.byWord.get(lemma), c = w && card(w.id); if (c && c.rating > 1 && c.s >= 7) return true;
  return [...seg.t].filter(hasKanji).every(k => { const c = card('k:' + k); return c && c.rating > 1 && c.s >= 7; });
}
export const PARTICLES = new Set('は が を に で へ と も の や か ね よ な から まで より です でした ます だ'.split(' '));
export function lookup(tok) {
  if (tok.gloss) return { word: tok.surface, kana: tok.kana, en: tok.gloss };
  const v = S.byWord.get(tok.lemma); if (v && !PARTICLES.has(tok.surface)) return { item: v, word: v.word, kana: v.kana, en: v.en };
  const g = S.content.items.find(i => i.kind === 'grammar' && i.title.split('・').includes(tok.surface)); return g ? { grammar: g, word: tok.surface, kana: tok.kana, en: g.en } : null;
}
export function jp(text, { tap, more } = {}) {
  if (!/[\u3040-\u30ff\u3400-\u9fff]/.test(text) && /[a-z] [a-z]/i.test(text)) return h('span', { lang: 'en' }, text); // English keeps its spaces
  // Lines break between phrases: a particle or 。 stays with its word, and an opening bracket with the next one.
  const wrap = h('span.jp', { lang: 'ja' }); let group, size = 0, open = false, n = -1;
  for (const t of parseTokens(text)) { n++;
    const opens = t.punct && /^[「『（(【]/.test(t.surface), joins = group && (open || (t.punct && !opens && size < 14) || (PARTICLES.has(t.surface) && size + t.surface.length <= 10));
    if (!joins) { wrap.append(h('wbr'), group = h('span.phrase')); /* Firefox needs to be told it can break the line here */ group.say = { chars: 0, beats: 0, from: n, words: [] }; size = 0; } group.say.to = n; size += t.surface.length;
    const beats = t.punct ? (/[。！？…]/.test(t.surface) ? 3 : 1.5) : t.kana.replace(/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/g, '').length; group.say.chars += t.surface.length; group.say.beats += beats; open = opens;
    const kids = t.segs.map(s => s.r && !hideReading(s, t.lemma) ? h('ruby', s.t, h('rt', s.r)) : s.t);
    const info = tap && !t.punct && (lookup(t) || more?.(t));
    group.append(info ? h('button.word', { type: 'button', class: 'word' + (info.item ? (known(info.item.id) ? ' known' : ' new') : ''), onclick: () => tap(info, t) }, kids) : h(opens ? 'span.opens' : 'span', kids)); group.say.words.push({ n, beats, word: t.surface, kana: t.kana, lemma: t.lemma, punct: !!t.punct, el: group.lastChild }); // .opens keeps the bracket on the line of the word after it, even when that word is a button
  }
  return wrap;
}
// A spoken phrase has no spaces, so this finds where a line may break: 救急車を / 呼んで / ください. The longest part sets the size, so that it always fits.
export function phraseParts(w) {
  const cut = w.replace(/([ぁ-んを、。？！・])(?=[おご]?[一-龠々０-９\dA-Za-zァ-ヶ（])/g, (m, c) => (/[おごっ]/.test(c) ? c : c + '|'))
    .replace(/([はがをにでともの、])(?=いま|あり|ど[このれう]|いく|いつ|いり|いけ|なら|なく|なけ|こ[のれこ]|そ[のれ]|もら|でき|つな|つけ|つら|ひど|よろ|よく|か[かき]|すぐ|だめ|だれ|ござ|はい|はぐ|ほか|やさ|ゆっ|ちょ|も[うっ]|ずっ|じめ|みんな)/g, '$1|').replace(/([をに])(?=なり|する|しま|した|して)/g, '$1|')
    .replace(/(.)(?=ください|もらえ|いただ|しまい|まいり|いいです|ありが|ありま|ございま|よろしい|しれませ|おきます|おります|かかりま)/g, '$1|').replace(/([一-龠ァ-ヶー]{2})(?=したい)/g, '$1|').replace(/([てで])(?=いますか?$)/g, '$1|').split('|').filter(Boolean);
  const out = []; for (const p of cut) { const was = out[out.length - 1]; if (was && (/^もう$|まも$|なる$|落とし$|後ろ$|[買使]い$|[一二三]か$/.test(was) || /^[用箱]/.test(p) || (/[一-龠][きりみちしけえべれせぎびげ]$/.test(was) && /^[一-龠]/.test(p) && !/少し$/.test(was)) || p.length < 2)) out[out.length - 1] += p; else out.push(p); }
  return out;
}
// The same places in its reading.
function kanaParts(parts, kana) {
  if (!/、/.test(kana) && parts.some(p => /[一-龠]、/.test(p))) return [kana]; // no way to tell where it splits
  const any = c => /[ぁ-んー]/.test(c) ? c : /[ァ-ヶ]/.test(c) ? `[${c}${String.fromCharCode(c.charCodeAt(0) - 96)}]` : /[、。？！・（）]/.test(c) ? c + '?' : '';
  const m = new RegExp('^' + parts.map(p => '(' + p.replace(/[^ぁ-んァ-ヶー、。？！・（）]+/g, '\0').split('').map(c => c === '\0' ? '.+?' : any(c)).join('') + ')').join('') + '$').exec(kana);
  return m ? m.slice(1) : [kana];
}
export const inPhrases = (text, parts = phraseParts(text)) => h('span', { style: `font-size:min(1em,calc((100vw - 76px)/${Math.max(...parts.map(p => p.length))}))` }, parts.map(p => [h('wbr'), h('span.nobr', p)]));
export const wordFace = (item, { reading = true } = {}) => {
  const w = item.word || item.phrase, parts = item.phrase && phraseParts(w), kids = [h('span.jp', { lang: 'ja' }, parts ? inPhrases(w, parts) : w)];
  if (reading && hasKanji(w)) kids.push(h('span.reading', { lang: 'ja' }, parts ? inPhrases(item.kana, kanaParts(parts, item.kana)) : item.kana));
  if (reading && setting('romaji')) kids.push(h('span.romaji', toRomaji(item.kana)));
  return kids;
};
