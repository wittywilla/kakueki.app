// "Say this": the learner says a line aloud, and hears at once how it went. The grading is in ear.js and runs on this device, so it works without a speech server.
import { h, add, fill, S, shuffle, pick, card, known, speak, hush, jp, sheet, setting, engine, recognise, lineAudio, toPcm } from './core.js';
import { shape, grade } from './ear.js';
import { wake, listenClosely, hearingState, hearingBox } from './hearing.js';
import { parseTokens, plain, hasKanji } from './text.js';
import { normKana, toRomaji } from './kana.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { stateOf, request, refused } from './permissions.js';

// ---- what to say ----
export const beatsOf = kana => [...String(kana).replace(/[\s、。！？「」…・]/g, '')].reduce((a, c) => { if (/[ゃゅょぁぃぅぇぉャュョァィゥェォ]/.test(c) && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []);
const MIN = 4, MAX = 26; // shorter lines can't be judged fairly, and longer ones are too much for one breath
const kanaOf = src => parseTokens(src).filter(t => !t.punct).map(t => t.segs.map(x => x.r ?? x.t).join('')).join('');
const word = i => ({ text: i.word || i.phrase, kana: i.kana, en: i.en, note: i.note }), line = (src, en) => { src = src.replace(/[{}]/g, ''); return { text: plain(src), src, kana: kanaOf(src), en }; };
const fits = (l, min = MIN) => { const n = beatsOf(l.kana).length; return n >= min && n <= MAX; }, tiny = l => fits(l, 3); // kana lessons have to make do with three
// Words first, whole sentences later. Each level asks for a bit more in one breath.
const LONG = { N5: 12, N4: 15, N3: 19, N2: 23, N1: MAX };
const sentence = i => { const all = i.examples.map(e => line(e.jp, e.en)).filter(fits), cap = LONG[i.level] || 15, ok = all.filter(l => beatsOf(l.kana).length <= cap); return ok.length ? pick(ok) : all.sort((a, b) => a.kana.length - b.kana.length)[0]; };
const vocab = () => S.content.items.filter(i => i.kind === 'vocab' && i.level === 'N5');
export function lineFor(i, met = []) {
  if (i.kind === 'grammar') return sentence(i) || null;
  if (i.kind === 'vocab' || i.kind === 'phrase') { const l = word(i); return fits(l) ? l : null; }
  if (i.kind === 'kanji') { const w = S.content.items.filter(x => x.kind === 'vocab' && x.word.includes(i.char) && fits(word(x))).sort((a, b) => !!known(b.id) - !!known(a.id) || (b.level > a.level) - (b.level < a.level)); return w[0] ? word(w[0]) : null; }
  if (i.kind === 'kana') { // a real word made only of kana this person has met
    const have = new Set([...S.content.items.filter(x => x.kind === 'kana' && x.script === i.script && card(x.id)), ...met].flatMap(x => [...x.char])), w = vocab().filter(x => (i.script === 'katakana' ? /^[ァ-ヶー]+$/.test(x.word) : true) && tiny(word(x)) && [...(i.script === 'katakana' ? x.word : x.kana)].every(c => have.has(c) || c === 'ー'));
    const face = x => i.script === 'katakana' ? x.word : x.kana, has = l => l.filter(x => face(x).includes(i.char)), any = has(vocab().filter(x => (i.script !== 'katakana' || /^[ァ-ヶー]+$/.test(x.word)) && tiny(word(x)))).sort((a, b) => a.kana.length - b.kana.length).slice(0, 8), x = pick(has(w).length ? has(w) : any.length ? any : w);
    // Early on there's no whole word to read yet, so this one is shown with its sound in romaji.
    return x ? { text: x.word, shown: face(x), kana: face(x), en: x.en, romaji: w.includes(x) ? null : toRomaji(x.kana) } : null;
  }
  return null;
}
// For a lesson where everything is too short to grade: another word from the same level, one this person knows if there is one.
const spare = level => { const all = S.content.items.filter(i => i.kind === 'vocab' && i.level === (level === 'KANA' ? 'N5' : level) && fits(word(i))), mine = all.filter(i => known(i.id)), i = pick(mine.length ? mine : all.slice(0, 40)); return i ? word(i) : null; };
let resting = false; // "I can't talk now" lasts until the app is opened again
export const canTalk = () => !resting && setting('speaking') !== 'never' && engine().voices.length > 0 && !!navigator.mediaDevices?.getUserMedia;
export const sayStep = l => ({ title: 'Say this', speak: l });
// A whole sentence for the end of a lesson: one that uses a word from it if there is one, or else one from a grammar point this person knows.
function sentenceFor(items) {
  const level = items.find(i => LONG[i.level])?.level; if (!level) return null; const own = pick(items.filter(i => i.kind === 'grammar').map(sentence).filter(Boolean)); if (own) return own;
  const upTo = Object.keys(LONG).indexOf(level), g = S.content.items.filter(i => i.kind === 'grammar' && Object.keys(LONG).indexOf(i.level) <= upTo), ok = l => fits(l) && beatsOf(l.kana).length <= LONG[level], words = items.filter(i => i.kind === 'vocab' && i.word.length > 1).map(i => i.word), using = g.flatMap(i => i.examples.filter(e => words.some(w => plain(e.jp).includes(w))).map(e => line(e.jp, e.en))).filter(ok);
  return pick(using) || pick(g.filter(i => i.level === level && known(i.id)).map(sentence).filter(l => l && ok(l))) || (upTo > 1 ? pick(g.filter(i => i.level === level).map(sentence).filter(l => l && ok(l))) : null) || null;
}
// n speaking steps for a set of items, each about something different. The last of several is a whole sentence if there's one to say.
export function sayable(items, n) { const out = []; if (canTalk()) for (const i of shuffle(items)) { if (out.length >= n) break; if (n > 1 && out.length === n - 1) { const s = sentenceFor(items); if (s && !out.some(o => o.text === s.text)) { out.push(s); break; } } const l = lineFor(i, items); if (l && !out.some(o => o.text === l.text)) out.push(l); } if (canTalk() && !out.length && n) { const l = spare(items[0]?.level); if (l) out.push(l); } return out.map(sayStep); }

// ---- listening ----
const shapes = new Map(), ours = text => { if (!shapes.has(text)) { const p = lineAudio(text).then(toPcm).then(x => shape(x)); p.catch(() => shapes.delete(text)); shapes.set(text, p); } return shapes.get(text); };
// Lines to compare with, in two sets: short and long. They're picked once and shared, so each recording is only fetched once.
const sets = new Map(), LONGER = 8, NEED = 24;
function setOf(long) {
  if (!sets.has(long)) { const seen = new Set(), all = S.content.items.flatMap(i => i.kind === 'vocab' || i.kind === 'phrase' ? [word(i)] : i.kind === 'grammar' ? i.examples.map(e => line(e.jp, e.en)) : []).map(x => ({ text: x.text, kana: normKana(x.kana), n: beatsOf(x.kana).length })).filter(x => x.n >= 3 && x.n <= MAX && (x.n >= LONGER) === long && !seen.has(x.text) && seen.add(x.text)); sets.set(long, shuffle(all).slice(0, 44)); } return sets.get(long);
}
async function compareWith(l) {
  const k = normKana(l.kana), alike = x => x.text === l.text || x.kana.slice(0, 2) === k.slice(0, 2) || x.kana.slice(-3) === k.slice(-3) || x.kana.includes(k) || k.includes(x.kana), n = beatsOf(l.kana).length, list = setOf(n >= LONGER).filter(x => !alike(x)).sort((a, b) => Math.abs(a.n - n) - Math.abs(b.n - n)), ref = await ours(l.text), rest = [];
  for (let i = 0; i < list.length && rest.length < NEED; i += 8) for (const r of await Promise.allSettled(list.slice(i, i + 8).map(x => ours(x.text)))) if (r.status === 'fulfilled' && r.value && rest.length < NEED) rest.push(r.value);
  return ref && rest.length >= 12 ? [ref, rest] : null;
}
let ctx = null; const audio = () => (ctx && ctx.state !== 'closed' ? ctx : (ctx = new AudioContext()));
// Asks for the microphone. Some browsers turn down the detailed request, so a plain one goes in after it.
async function microphone() {
  if (globalThis.kakuekiDevice) { let s = await stateOf('microphone'); if (s === 'ask') s = await request('microphone'); if (s === 'denied') throw Object.assign(new Error('Refused'), { name: 'NotAllowedError' }); }
  try { return await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { if (['NotAllowedError', 'SecurityError', 'NotFoundError'].includes(e.name)) throw e; return navigator.mediaDevices.getUserMedia({ audio: true }); }
}
// Raw sound at any rate, as plain 16 kHz mono numbers.
async function to16k(bits, rate) { const n = bits.reduce((a, b) => a + b.length, 0); if (!n) throw new Error('Nothing recorded'); const o = new OfflineAudioContext(1, Math.ceil(n * 16000 / rate), 16000), b = o.createBuffer(1, n, rate), to = b.getChannelData(0); let at = 0; for (const x of bits) { to.set(x, at); at += x.length; } const s = o.createBufferSource(); s.buffer = b; s.connect(o.destination); s.start(); return (await o.startRendering()).getChannelData(0); }
// How loud something has to be, in dB, to count as speech in this room.
export const speechAbove = floor => Math.max(floor + 10, -68);
// Records until the speaker stops. It waits for a voice, then for a second of quiet. The sound is kept twice, by the browser's recorder and as plain numbers, so either can be graded.
// deaf() is called if the loudness can't be followed. Then it records until the button is pressed again, or the time is up.
async function hear({ secs, level, ended, deaf }) {
  let c = audio(); c.resume().catch(() => {}); // straight from the press: Safari won't wake it once the question about the microphone has been answered
  const stream = await microphone(), track = stream.getTracks()[0]; if (c.state !== 'running') c.resume().catch(() => {});
  let src = null, an = null, tap = null, rec = null; const bits = [], raw = [], buf = new Float32Array(1024), t0 = performance.now(); let floor = -70, talked = 0, last = 0, timer = 0, over = false, warned = false;
  // A headset can change the sound rate after the first recording, and Firefox won't join two rates. A new context has the right one.
  const join = () => { src = c.createMediaStreamSource(stream); an = c.createAnalyser(); an.fftSize = 1024; src.connect(an); try { tap = c.createScriptProcessor(4096, 1, 1); tap.onaudioprocess = e => raw.push(new Float32Array(e.inputBuffer.getChannelData(0))); src.connect(tap); tap.connect(c.destination); } catch { tap = null; } };
  try { join(); } catch { try { c.close().catch(() => {}); c = ctx = new AudioContext({ sampleRate: track.getSettings?.().sampleRate || undefined }); c.resume().catch(() => {}); join(); } catch { an = null; } }
  try { rec = new MediaRecorder(stream); rec.ondataavailable = e => e.data.size && bits.push(e.data); rec.start(); } catch { rec = null; }
  if (!rec && !an) { stream.getTracks().forEach(t => t.stop()); throw new DOMException('Nothing here can record', 'NotSupportedError'); }
  const finish = drop => { stream.getTracks().forEach(t => t.stop()); src?.disconnect(); if (tap) { tap.disconnect(); tap.onaudioprocess = null; } if (!drop) ended(rec && bits.length ? new Blob(bits, { type: rec.mimeType }) : null, () => to16k(raw, c.sampleRate)); };
  const stop = drop => { if (over) return; over = true; clearInterval(timer); if (rec?.state === 'recording') { rec.onstop = () => finish(drop); rec.stop(); } else finish(drop); };
  track.onended = () => stop();
  const quiet = []; timer = setInterval(() => {
    const now = performance.now() - t0; if (!an || c.state !== 'running') { if (now > 700 && !warned) { warned = true; deaf(); } if (now > secs * 1000) stop(); return; }
    an.getFloatTimeDomainData(buf); let s = 0; for (const x of buf) s += x * x; const db = 10 * Math.log10(s / buf.length + 1e-10); level(Math.max(0, Math.min(1, (db - Math.min(-60, floor)) / 45)));
    if (now < 300) { if (now > 80) quiet.push(db); return; } if (quiet.length) { floor = Math.min(-38, Math.max(...quiet)); quiet.length = 0; } floor = Math.min(floor, db + 3);
    if (db > speechAbove(floor)) { talked += 60; last = now; } if ((talked > 200 && now - last > 1100) || now > secs * 1000 || (talked <= 200 && now > 8000)) stop();
  }, 60); return stop;
}
const shiftName = p => p > 1.6 ? 'You took your time, and that\'s fine.' : p < .72 ? 'You were quicker than Kakueki.' : 'Your timing was very close to Kakueki\'s.';
// Two melodies over each other: Kakueki's as a wide band, the learner's as a thin line.
function melody(g) {
  const W = 300, H = 74, smooth = (a, k) => a.map((p, i) => { const near = a.slice(Math.max(0, i - 3), i + 4).map(x => x[k]).filter(x => x !== null && Math.abs(x) < 11).sort((x, y) => x - y); return near.length > 2 && p[k] !== null ? near[near.length >> 1] : null; }), end = g.melody.at(-1)?.[0] || 1, y = v => H / 2 - Math.max(-8, Math.min(8, v)) * (H / 2 - 7) / 8;
  const draw = k => { let d = '', on = false; smooth(g.melody, k).forEach((v, i) => { if (v === null) return void (on = false); d += `${on ? 'L' : 'M'}${(6 + g.melody[i][0] / end * (W - 12)).toFixed(1)} ${y(v).toFixed(1)}`; on = true; }); return d; };
  const box = h('figure.melody'), pic = h('div'); pic.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="ours" d="${draw(2)}"/><path class="mine" d="${draw(1)}"/></svg>`; // only ever our own numbers
  return add(box, pic, h('figcaption', h('span.k-ours', 'Kakueki'), h('span.k-mine', 'You'), h('span.vh', ' The rise and fall of both voices. ' + shiftName(g.pace)))), box;
}
// The line beat by beat, with the one or two to work on marked, and what to do about them in words.
const ja = t => h('span', { lang: 'ja' }, t);
const beatRow = c => h('p.saybeats', { lang: 'ja', 'aria-hidden': 'true' }, c.beats.map((b, i) => h(c.off.some(o => o.at === i) ? 'mark' : 'span', b)));
export function advice(c) {
  const o = c.off[0]; if (!o) return ['Listen once more, and copy each sound.']; const before = c.beats[o.at - 1];
  if (o.sound === 'cl') return o.kind === 'missing' ? ['Leave a tiny pause before ', ja(c.beats[o.at + 1] || o.want), '.'] : ['Keep the small ', ja('っ'), ' silent, like holding your breath for a beat.'];
  if (o.kind === 'missing' && o.long) return ['Hold ', ja(before), ' for one more beat.'];
  if (o.kind === 'extra') return ['Keep ', ja(o.want), ' short, just one beat.'];
  if (o.kind === 'missing') return ['I couldn\'t quite hear ', ja(o.want), '. Give it a full beat.'];
  return o.got && o.got !== o.want ? ['Your ', ja(o.want), ' sounded closer to ', ja(o.got), '.'] : ['Listen closely to ', ja(o.want), ', then try it again.'];
}
// Offers the better listening once, and never in the way.
const asked = on => { try { if (on) localStorage.setItem('kk-hearing-asked', '1'); return !!localStorage.getItem('kk-hearing-asked'); } catch { return true; } };
function offer(slot) {
  if (asked()) return; hearingState().then(s => { if (!slot.isConnected || (s !== 'offered' && s !== 'owner')) return; fill(slot, h('button.linkish', { type: 'button', onclick: () => { asked(true); slot.remove();
    sheet('Better listening', h('div.hearcat', mike('think', 72)), hearingBox()); } }, 'Get feedback on each sound')); });
}
const same = (a, b) => { a = [...normKana(a)]; b = [...normKana(b)]; if (!a.length || !b.length) return 0; let row = Array(b.length + 1).fill(0); for (const x of a) { let d = 0; for (let j = 1; j <= b.length; j++) { const t = row[j]; row[j] = x === b[j - 1] ? d + 1 : Math.max(row[j], row[j - 1]); d = t; } } return 2 * row[b.length] / (a.length + b.length); };

// Browsers built into other apps often refuse the microphone without asking, and have no setting for it.
const mac = () => /Mac/.test(navigator.platform) && !navigator.maxTouchPoints;
// A desktop app has no site settings. Mac and Windows have a switch for it, and most Linux systems only have sound settings.
const inApp = () => (mac() ? 'Turn Kakueki on in System Settings > Privacy & Security > Microphone' : /Win/.test(navigator.platform) ? 'In Settings > Privacy & security > Microphone, turn on microphone access for desktop apps' : 'Check in your computer\'s sound settings that the microphone is on');
export const blocked = () => (globalThis.kakuekiDevice ? refused('microphone') : S.user?.inside ? 'The microphone is blocked. Allow Kakueki to use it in your device\'s settings, then open Kakueki again.' : S.user?.desktop ? `The microphone is blocked. ${inApp()}, then open Kakueki again.` : ['The microphone is blocked here. ', h('strong', 'If you said no'), ', allow it for this site in your browser\'s settings, then try again. ', mac() && [h('strong', 'On a Mac'), ', also check that your browser is turned on in System Settings > Privacy & Security > Microphone. '], h('strong', 'If you weren\'t asked'), ', you may be in a browser inside another app. Open this page in Safari, Chrome or Firefox instead.']);
// One "Say this" screen, in a lesson or a game. o: { stage, foot, alive(), next(result), rest() }.
export function sayThis(l, { stage, foot, alive, next, rest }) {
  let stop = null, pcm = null, tries = 0, result = null, playing = null, busy = false; const ready = compareWith(l).catch(() => null), slot = h('div.hearoffer'); wake();
  const done = () => { stop?.(true); quietMine(); removeEventListener('hashchange', done); removeEventListener('kk-hold', held); }, held = e => { if (!e.detail) return; quietMine(); if (!stop) return; stop(true); stop = null; button.classList.remove('live'); button.textContent = 'Say it'; button.removeAttribute('aria-label'); button.style.removeProperty('--loud'); msg.textContent = 'I stopped listening while the report was open. Tap the button and say it aloud.'; }, quietMine = () => { try { playing?.stop(); } catch {} playing = null; }; addEventListener('hashchange', done); addEventListener('kk-hold', held);
  const on = () => { done(); next(result); }, msg = h('p.muted.saymsg', { role: 'status' }, 'Tap the button and say it aloud. It stops when you do.'), shown = h('div.sayout');
  const mine = () => { if (!pcm) return; hush(); quietMine(); const c = audio(); c.resume(); const b = c.createBuffer(1, pcm.length, 16000), n = c.createBufferSource(); let top = .01; for (const x of pcm) top = Math.max(top, Math.abs(x)); b.copyToChannel(pcm.map(x => x * Math.min(8, .5 / top)), 0); n.buffer = b; n.connect(c.destination); n.start(); playing = n; };
  const model = (rate, asked = true) => { quietMine(); if (stop) return; speak(l.text, { ...(rate && { rate }), asked }); }, back = h('button.btn', { onclick: mine, hidden: true }, 'Hear yourself');
  const button = h('button.recbtn', { onclick: start }, 'Say it'), skip = () => h('div.row', h('button.btn.quiet', { onclick: () => { resting = true; done(); rest(); } }, 'I can\'t talk now'), h('button.btn', { onclick: on }, 'Skip'));
  const say = (title, text, cls) => { foot.className = 'foot ' + cls; fill(foot, h('div.peek', mike(cls === 'ok' ? 'cheer' : 'think', 64)), h('div.verdict' + (cls === 'near' ? '.nearly' : ''), { role: 'status' }, h('i.lamp', { 'aria-hidden': 'true' }), h('strong', title), h('p', text)), h('div.row', h('button.btn.quiet', { onclick: start }, 'Try again'), h('button.btn.main', { onclick: on }, 'Continue'))); foot.querySelector('.btn.main').focus({ preventScroll: true }); };
  async function start() {
    if (busy) return; if (stop) return stop(); busy = true; hush(); quietMine(); fill(shown); foot.className = 'foot'; fill(foot, skip()); msg.textContent = 'Getting the microphone ready…';
    try {
      const s = await hear({ secs: Math.min(20, 5 + beatsOf(l.kana).length * .45), level: v => button.style.setProperty('--loud', v.toFixed(2)), ended, deaf: () => { button.textContent = 'Done'; msg.textContent = 'Go ahead, I\'m recording. Press Done when you\'ve finished.'; } });
      if (!alive()) return s(true); stop = s; button.classList.add('live'); button.textContent = 'Listening'; button.setAttribute('aria-label', 'Listening. Press to stop.'); msg.textContent = 'Go ahead, I\'m listening.';
    } catch (e) { fill(msg, e.name === 'NotAllowedError' || e.name === 'SecurityError' ? blocked() : e.name === 'NotFoundError' ? 'No microphone was found. Plug one in, or skip this one.' : `The microphone couldn't start. Another app may be using it, or your computer may be blocking it. (${e.name || 'Unknown error'})`); } finally { busy = false; }
  }
  async function ended(blob, spare) {
    stop = null; button.classList.remove('live'); button.textContent = 'Again'; button.removeAttribute('aria-label'); button.style.removeProperty('--loud'); if (!alive()) return; busy = true; msg.textContent = 'Comparing…';
    try {
      pcm = await (blob ? toPcm(blob) : Promise.reject()).catch(spare); back.hidden = false; const closely = listenClosely(pcm, l.kana), set = await ready, c = await closely; if (!alive()) return;
      if (!set && !c) { msg.textContent = 'This one couldn\'t be graded, because the voice didn\'t load. Listen to both and compare them yourself.'; fill(foot, h('button.btn.main.wide', { onclick: on }, 'Continue')); return; }
      const g = set ? await grade(pcm, ...set, () => new Promise(r => setTimeout(r))) : { grade: 'quiet' }; let heard = ''; if (c && (g.grade !== 'quiet' || !set)) g.grade = c.grade;
      if (!c && g.grade !== 'clear' && g.grade !== 'quiet' && blob && engine().listen) { heard = await recognise(blob).catch(() => ''); if (Math.max(same(heard, l.text), same(heard, l.kana)) > .85) g.grade = 'clear'; }
      if (!alive()) return; tries++; const rank = { clear: 2, close: 1 }; if ((rank[g.grade] || 0) >= (rank[result] || 0)) result = g.grade; if (g.grade === 'close' && c?.off.length) fill(shown, beatRow(c)); else if (['clear', 'close'].includes(g.grade) && g.melody) fill(shown, melody(g)); msg.textContent = heard ? `It heard: ${heard}` : '';
      const jpn = t => h('span', { lang: 'ja' }, t);
      if (g.grade === 'clear') { sfx('good'); say([jpn(pick(['いい声！', '伝わったよ！', 'その調子！'])), ' That was clear'], g.pace ? shiftName(g.pace) : 'Every sound came through.', 'ok'); }
      else if (g.grade === 'close') say([jpn('おしい！'), ' Nearly there'], c ? advice(c) : g.pace > 1.7 ? 'Listen once more, then say it in one breath.' : 'Listen once more, and copy the rhythm.', 'near');
      else if (g.grade === 'part') say('I only caught part of it', 'Say the whole line once more.', 'near');
      else if (g.grade === 'quiet') say('I couldn\'t hear you', 'Move closer to the microphone, or speak up a little.', 'near');
      else say('I couldn\'t match that one', tries > 1 ? 'Try it slowly, one beat at a time. You can move on whenever you like.' : 'Listen slowly, then try again.', 'near');
    } catch { msg.textContent = 'That recording couldn\'t be read. Try once more.'; } finally { busy = false; }
  }
  const text = l.src ? h('p.sentence', jp(l.src)) : h('div.big' + (l.text.length > 7 ? '.long' : ''), { lang: 'ja' }, l.shown || l.text, l.romaji ? h('span.reading', { lang: 'en' }, l.romaji) : hasKanji(l.shown || l.text) && h('span.reading', l.kana));
  foot.className = 'foot'; fill(stage, h('div.q.sayq', h('h1.qtitle', 'Say this'), text, h('p.cue', l.en), h('div.row', h('button.btn', { onclick: () => model() }, 'Listen'), h('button.btn', { onclick: () => model(.65) }, 'Slowly'), back), button, msg, shown, slot)); fill(foot, skip()); offer(slot); model(0, false); button.focus({ preventScroll: true }); return done;
}
