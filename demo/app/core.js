import { voiceKey } from '../voice-key.js';
// Shared state, DOM helper, speech, saving, and Japanese text rendering.
import { parseTokens, hasKanji } from './text.js';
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
};
export const S = { user: null, settings: {}, cards: new Map(), items: new Map(), content: null, data: null, byWord: new Map() };
export const setting = k => S.settings[k] ?? { furigana: 'smart', romaji: false, goal: 10, retention: 0.9, level: 'N5', voice: '', rate: 0.9, kanjiKana: false, theme: 'auto', follow: 'fade', typing: 'advanced', course: 1, courseAsked: 0 }[k];
export const cardKey = (item, skill) => item + '\n' + skill;
export const card = (item, skill = 'recognise') => S.cards.get(cardKey(item, skill));
export const known = id => { const c = card(id); return !!c && c.rating > 1; };

export async function api(path, body) {
  const r = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(data.error || 'Something went wrong. Please try again.'); e.status = r.status; e.data = data; if (r.status !== 401 && r.status !== 423) dispatchEvent(new CustomEvent('kk-api', { detail: `${path.split('?')[0]} (${r.status})` })); throw e; }
  return data;
}
const store = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
export async function loadAll() {
  try {
    const [content, data] = await Promise.all([S.content || api('content'), api('state')]);
    useContent(content); useState(data); store.set('kk-content', content); store.set('kk-state', data);
  } catch (e) {
    if (e.status) throw e;
    const c = store.get('kk-content'), d = store.get('kk-state'); if (!c || !d) throw e;
    useContent(c); useState(d); toast('You\'re offline. We\'ll save your answers once you\'re back.');
  }
}
function useContent(c) {
  if (S.content === c) return;
  S.content = c; S.items = new Map(c.items.map(i => [i.id, i])); S.byWord = new Map();
  for (const i of c.items) if (i.kind === 'vocab') for (const w of [i.word, i.kana]) if (!S.byWord.has(w)) S.byWord.set(w, i);
}
function useState(d) {
  S.data = d; S.user = d.user; S.settings = d.settings; S.skew = d.now - Date.now();
  S.cards = new Map(d.cards.map(c => [cardKey(c.item, c.skill), c]));
  // Answers given offline and not yet sent still count on this device.
  for (const r of queue()) local(r);
  document.documentElement.dataset.theme = setting('theme');
}
export const now = () => Date.now() + (S.skew || 0);
const qKey = () => 'kk-queue-' + (S.user?.name || '').toLowerCase();
const queue = () => store.get(qKey()) || [];
const local = r => { const k = cardKey(r.item, r.skill), c = S.cards.get(k); S.cards.set(k, { ...(c || { item: r.item, skill: r.skill, s: 1, d: 5, reps: 0, lapses: 0 }), rating: r.rating, last: r.ts, due: r.ts + (r.rating === 1 ? 600000 : Math.max(86400000, (c?.s || 1) * 86400000)) }); };
export const dayId = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let sending = null;
export function record(list) {
  const rows = list.map(r => ({ id: uid(), ts: now(), ...r })); if (!rows.length) return Promise.resolve();
  store.set(qKey(), [...queue(), ...rows]); rows.forEach(local); return flush();
}
export function flush() {
  return sending ??= (async () => {
    await null; // Lets `sending` be assigned first; with an empty queue the clean-up below would otherwise run too early.
    try {
      let q; while ((q = queue().slice(0, 500)).length) {
        const r = await api('reviews', { reviews: q, day: dayId(), zone: new Date().getTimezoneOffset() }), done = new Set(q.map(x => x.id));
        store.set(qKey(), queue().filter(x => !done.has(x.id)));
        for (const c of r.cards) S.cards.set(cardKey(c.item, c.skill), c);
        S.data.progress = r.progress; S.data.wallet = r.wallet; for (const x of q) S.data.reviews.push([x.ts, 0, x.rating]);
      }
    } catch (e) { if (e.status) toast(e.message); } finally { sending = null; }
  })();
}
addEventListener('online', () => S.user && flush());
// Games only touch the schedule when it is fair: a due card, or a slip on something already learned.
export function noteGame(item, skill, ok, source) {
  const c = card(item, skill); if (!c) return;
  if (!ok || c.due <= now()) record([{ item, skill, rating: ok ? 3 : 1, source }]);
}
export const dueCards = () => [...S.cards.values()].filter(c => c.due <= now() && S.items.has(c.item)).sort((a, b) => a.due - b.due);
export async function saveSettings(patch) { Object.assign(S.settings, patch); document.documentElement.dataset.theme = setting('theme'); try { await api('settings', patch); } catch (e) { toast('Not saved: ' + e.message); } }

let toastTimer;
export function toast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.className = 'on'; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.className = ''), 4000); }
export function sheet(title, ...kids) {
  const root = document.getElementById('sheet-root'), back = document.activeElement; root.replaceChildren();
  const close = () => { d.close(); };
  const d = h('dialog.sheet', { 'aria-label': title, onclick: e => e.target === d && close(), onclose: () => { root.replaceChildren(); back?.isConnected && back.focus?.({ preventScroll: true }); } }, h('div.sheet-in', ...kids, h('button.btn.quiet.wide', { onclick: close }, 'Close')));
  root.append(d); d.showModal(); return close;
}

// ---- speech ----
let voices = [];
const loadVoices = () => { voices = (window.speechSynthesis?.getVoices() || []).filter(v => /^ja/i.test(v.lang)); };
loadVoices(); window.speechSynthesis?.addEventListener?.('voiceschanged', loadVoices);
export const jaVoices = () => { loadVoices(); return voices; };
const NOVELTY = /Eddy|Flo|Grand|Reed|Rocko|Sandy|Shelley/;
// One shared player: phones only allow sound from an element the learner has already started.
const player = new Audio(); let vox = { voices: [{ id: 2, name: '四国めたん', credit: 'VOICEVOX:四国めたん' }], listen: false }, stopPlayer = null;
export const engine = () => vox;
export async function findVoices(tries = 3) { try { vox = await api('voices'); } catch { vox = { voices: [], listen: false }; } if (!vox.voices.length && tries > 1) setTimeout(() => S.user && findVoices(tries - 1), 12000); return vox; } // the engine may still be starting
function speakVox(text, { rate, kana, role, me }) {
  const pickVoice = role === 'A' ? vox.voices.find(v => /四国めたん|春日部つむぎ/.test(v.name)) : role === 'B' ? vox.voices.find(v => /青山龍星|玄野武宏/.test(v.name)) : null;
  const q = new URLSearchParams({ text, speed: (setting('rate') * rate).toFixed(2), voice: pickVoice?.id ?? S.settings.vox ?? vox.voices[0].id }); if (kana) q.set('kana', kana);
  stopPlayer?.(false); if (me) player.onplaying = () => { const step = () => { if (reading !== me) return; if (player.duration) me.frac(player.currentTime / player.duration); requestAnimationFrame(step); }; step(); };
  return new Promise(done => { const fin = r => { player.onended = player.onerror = player.onplaying = null; stopPlayer = null; done(r); }; stopPlayer = r => { player.pause(); fin(r); }; player.onended = () => fin(true); player.onerror = () => fin('failed'); player.src = `voice/${(k => k[0] + '/' + k)(voiceKey(text + (kana ? '|' + kana : ''), role === 'B' ? 'B' : 'n'))}.mp3`; player.playbackRate = player.defaultPlaybackRate = setting('rate') * rate; player.play().catch(e => fin(e.name === 'AbortError' ? false : e.name === 'NotAllowedError' ? false : 'failed')); });
}
// Kept on the device, not the account: a phone on the train may be silent while the PC is not.
export const muted = () => { try { return localStorage.getItem('kk-mute') === '1'; } catch { return false; } };
export const setMuted = on => { try { localStorage.setItem('kk-mute', on ? '1' : '0'); } catch {} if (on) hush(); };
// ---- read-along: phrases light up as they are said ----
// Easier texts light up phrase by phrase, middling ones mark only the line, and the hardest leave it to your ears.
export const helpAt = (i, n) => { const f = setting('follow'); if (f !== 'fade') return f === 'always' ? 'word' : 'off'; const x = i / Math.max(1, n); return x < .5 ? 'word' : x < .75 ? 'line' : 'off'; };
let reading = null;
function follow(el, mode) {
  const all = [...el.querySelectorAll('.phrase')]; let at = 0, sum = 0, timer = 0, exact = false;
  const parts = all.map(p => { const p0 = { p, from: at, start: sum }; at += p.say.chars; sum += p.say.beats; return p0; });
  const light = q => parts.forEach(x => x.p.classList.toggle('now', x === q)), last = f => parts.filter(f).at(-1);
  if (mode === 'line') el.classList.add('saying');
  const me = {
    char(i) { exact = true; if (mode === 'word') light(last(x => x.from <= i)); },
    frac(f) { if (!exact && mode === 'word') light(last(x => x.start <= f * sum)); },
    // Voices that do not report where they are get a steady estimate from the length of each phrase.
    begin(ms) { const t0 = performance.now(), step = () => { me.frac(Math.min(.999, (performance.now() - t0) / ms(sum))); if (!exact && reading === me) timer = requestAnimationFrame(step); }; step(); },
    end() { cancelAnimationFrame(timer); exact = true; light(null); el.classList.remove('saying'); if (reading === me) reading = null; },
  };
  return me;
}
export async function speak(text, opt = {}) {
  reading?.end(); if (muted()) return false;
  const me = opt.el && opt.mode && opt.mode !== 'off' ? (reading = follow(opt.el, opt.mode)) : null;
  try { return await speakNow(text, { ...opt, me }); } finally { me?.end(); }
}
async function speakNow(text, opt) {
  if (vox.voices.length && text.length <= 400) { window.speechSynthesis?.cancel(); const r = await speakVox(text, { rate: 1, ...opt }); if (r === 'failed') console.warn('No recording for: ' + text); return r === true; }
  return false;
}
// Firefox on a Mac plays a loud noise in place of the Mac's Japanese voice (seen in Firefox 162). Silence is better.
const NOISY = /Macintosh.*Firefox\//.test(navigator.userAgent); let warned = false;
function speakDevice(text, { rate = 1, pitch = 1, voice, keep = false, me } = {}) {
  if (!window.speechSynthesis) return Promise.resolve(false);
  if (NOISY) { if (!warned) { warned = true; toast('Firefox on a Mac turns the built-in Japanese voice into a loud noise, so it\'s kept quiet here. Try another browser, or add the natural voice to your server.'); } return Promise.resolve(false); }
  if (!keep) speechSynthesis.cancel();
  return new Promise(done => {
    const u = new SpeechSynthesisUtterance(text); u.lang = 'ja-JP'; u.rate = setting('rate') * rate; u.pitch = pitch;
    const list = jaVoices(), v = list.find(x => x.voiceURI === (voice || setting('voice'))) || list.find(x => !NOVELTY.test(x.name)) || list[0]; if (v) u.voice = v;
    const limit = setTimeout(() => done(false), 3000 + text.length * 500);
    if (me) { u.onstart = () => me.begin(beats => beats * 145 / u.rate); u.onboundary = e => me.char(e.charIndex); }
    u.onend = () => { clearTimeout(limit); done(true); }; u.onerror = () => { clearTimeout(limit); done(false); };
    speechSynthesis.speak(u);
  });
}
export const hush = () => { reading?.end(); stopPlayer?.(false); window.speechSynthesis?.cancel(); };
// Turns any browser recording into the 16 kHz mono WAV that the recogniser expects.
export async function toWav(blob) {
  const ctx = new AudioContext(), src = await ctx.decodeAudioData(await blob.arrayBuffer()); ctx.close();
  const off = new OfflineAudioContext(1, Math.ceil(src.duration * 16000), 16000), node = off.createBufferSource(); node.buffer = src; node.connect(off.destination); node.start();
  const pcm = (await off.startRendering()).getChannelData(0), v = new DataView(new ArrayBuffer(44 + pcm.length * 2)), str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, pcm.length * 2, true);
  pcm.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true)); return new Blob([v], { type: 'audio/wav' });
}
export async function recognise(blob) { const r = await fetch('/api/listen', { method: 'POST', headers: { 'Content-Type': 'audio/wav' }, body: await toWav(blob) }), d = await r.json(); if (!r.ok) throw new Error(d.error); return d.heard; }
export const sayBtn = (text, label = 'Play audio', along) => h('button.say', { type: 'button', 'aria-label': label, onclick: e => { e.stopPropagation(); speak(text, along?.()); } }, speaker());
export function speaker() { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M4 9v6h4l5 4V5L8 9H4zm12.5-.5a5 5 0 0 1 0 7M18.8 6a8.5 8.5 0 0 1 0 12'); s.append(p); return s; }

// ---- Japanese text ----
export const say = item => item.kind === 'kana' ? item.char : item.kind === 'kanji' ? (item.kun[0] || item.on[0]) : item.kind === 'grammar' ? '' : item.word || item.phrase;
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
export function jp(text, { tap, blank } = {}) {
  // Lines break between phrases: a particle or 。 stays with its word, and an opening bracket with the next one.
  const wrap = h('span.jp', { lang: 'ja' }); let group, size = 0, open = false;
  for (const t of parseTokens(text)) {
    const opens = t.punct && /^[「『（(【]/.test(t.surface), joins = group && (open || (t.punct && !opens && size < 14) || (PARTICLES.has(t.surface) && size + t.surface.length <= 10));
    if (!joins) { wrap.append(group = h('span.phrase')); group.say = { chars: 0, beats: 0 }; size = 0; } size += t.surface.length;
    group.say.chars += t.surface.length; group.say.beats += t.punct ? (/[。！？…]/.test(t.surface) ? 3 : 1.5) : t.kana.replace(/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/g, '').length; open = opens;
    const kids = t.segs.map(s => s.r && !hideReading(s, t.lemma) ? h('ruby', s.t, h('rt', s.r)) : s.t);
    const info = tap && !t.punct && lookup(t);
    group.append(info ? h('button.word', { type: 'button', class: 'word' + (info.item ? (known(info.item.id) ? ' known' : ' new') : ''), onclick: () => tap(info, t) }, kids) : h('span', kids));
  }
  return wrap;
}
export const wordFace = (item, { reading = true } = {}) => {
  const w = item.word || item.phrase; const kids = [h('span.jp', { lang: 'ja' }, w)];
  if (reading && hasKanji(w)) kids.push(h('span.reading', { lang: 'ja' }, item.kana));
  if (reading && setting('romaji')) kids.push(h('span.romaji', toRomaji(item.kana)));
  return kids;
};
