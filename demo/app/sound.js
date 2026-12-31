// Sound effects and background noise. The moving train is a public-domain recording (see CREDITS.md); the rest is generated here. Quiet by design, and background noise always fades in.
import { muted } from './core.js';
// Everything passes through here on its way to the speakers. Deep rumble is taken out, sounds that pile up are held down, and nothing can ever go past the ceiling.
const CEILING = .3;
function guard(c, level) {
  const into = c.createGain(), cut = [0, 1].map(() => { const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 120; f.Q.value = .7; return f; }), hold = c.createDynamicsCompressor(), trim = c.createGain(), cap = c.createWaveShaper(), low = c.createGain(), end = c.createGain();
  into.gain.value = level; hold.threshold.value = -26; hold.knee.value = 8; hold.ratio.value = 12; hold.attack.value = .003; hold.release.value = .2; trim.gain.value = .4; // the browser's compressor turns everything up by itself, so this turns it back down
  cap.curve = Float32Array.from({ length: 2049 }, (_, i) => { const x = i / 1024 - 1; return CEILING * Math.tanh(x / CEILING); });
  into.connect(cut[0]).connect(cut[1]).connect(hold).connect(trim).connect(cap).connect(low).connect(end).connect(c.destination); return { into, low, end };
}
const LEVEL = .3, UNDER = .13; // UNDER: how much is left of every sound while someone speaks
let ctx = null, out = null, low = null, end = null, talking = false, recent = new Map(), live = [], bg = null, noiseBuf = null;
export const effectsOn = () => { try { return !muted() && localStorage.getItem('kk-sfx') !== '0'; } catch { return !muted(); } };
export const effectsWanted = () => { try { return localStorage.getItem('kk-sfx') !== '0'; } catch { return true; } };
export const setEffects = on => { try { localStorage.setItem('kk-sfx', on ? '1' : '0'); } catch {} if (!on) ambience(null); };

const noiseOf = c => { const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
const env = (c, to, t, peak, attack, len) => { const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); g.connect(to); return g; };
function tone(c, to, t, freq, len = .3, { type = 'sine', peak = .3, attack = .008, slide } = {}) {
  const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len); o.connect(env(c, to, t, peak, attack, len)); o.start(t); o.stop(t + len + .05);
}
const bell = (c, to, t, f, len = 1) => { tone(c, to, t, f, len, { peak: .26 }); tone(c, to, t, f * 2, len * .6, { peak: .08 }); tone(c, to, t, f * 3.01, len * .3, { peak: .03 }); };
function hiss(c, to, t, len, { freq = 1200, q = .7, type = 'bandpass', peak = .25, attack = .02, slide } = {}) {
  const n = c.createBufferSource(), f = c.createBiquadFilter(); n.buffer = noiseBuf ||= noiseOf(c); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(freq, t); if (slide) f.frequency.exponentialRampToValueAtTime(slide, t + len);
  n.connect(f).connect(env(c, to, t, peak, attack, len)); n.start(t, Math.random()); n.stop(t + len + .05);
}
// Melodies are our own, in the spirit of a shop door and a platform rather than copies of real ones.
const wood = (c, to, t, f, len) => { tone(c, to, t, f, len, { peak: .3, attack: .004 }); tone(c, to, t, f * 3.9, .07, { peak: .06, attack: .002 }); hiss(c, to, t, .03, { freq: 1100, peak: .05, attack: .002 }); }; // like a small marimba
const CHEERS = [[[523, 659, 784], .085], [[392, 523, 659, 784], .07], [[587, 740, 880], .09], [[659, 784, 659, 880], .075], [[440, 554, 659, 880], .07]]; let cheer = 0;
const TUNE_NEXT = [[392, 0, .5], [523, .2, .5], [659, .4, .7], [587, .75, .5], [494, .95, .5], [587, 1.15, .6], [523, 1.5, 1.2]];
export const FX = {
  door: (c, o, t) => { hiss(c, o, t, .5, { freq: 700, slide: 1600, peak: .12 }); [659, 880, 740, 988].forEach((f, i) => bell(c, o, t + .1 + i * .2, f, .7)); },
  beep: (c, o, t) => tone(c, o, t, 1760, .1, { type: 'triangle', peak: .22 }),
  drop: (c, o, t) => { tone(c, o, t, 190, .14, { peak: .4, slide: 90 }); hiss(c, o, t, .07, { freq: 2400, peak: .1 }); },
  lift: (c, o, t) => tone(c, o, t, 330, .12, { peak: .22, slide: 560 }),
  coin: (c, o, t) => { bell(c, o, t, 2093, .3); bell(c, o, t + .06, 2637, .4); },
  till: (c, o, t) => { hiss(c, o, t, .12, { freq: 3000, peak: .16 }); bell(c, o, t + .1, 1319, .8); bell(c, o, t + .18, 1568, .9); },
  tap: (c, o, t) => { tone(c, o, t, 1175, .09, { type: 'triangle', peak: .2 }); tone(c, o, t + .11, 1568, .16, { type: 'triangle', peak: .2 }); },
  already: (c, o, t) => { tone(c, o, t, 466, .1, { type: 'triangle', peak: .2 }); tone(c, o, t + .15, 466, .16, { type: 'triangle', peak: .2 }); }, // scanned already: two level notes, where a fresh scan goes up
  good: (c, o, t) => { const [notes, gap] = CHEERS[cheer = (cheer + 1 + (Math.random() * (CHEERS.length - 1) | 0)) % CHEERS.length]; notes.forEach((f, i) => wood(c, o, t + i * gap, f, i === notes.length - 1 ? .7 : .4)); },
  jingle: (c, o, t) => TUNE_NEXT.forEach(([f, at, len]) => { bell(c, o, t + at, f, len); tone(c, o, t + at, f / 2, len, { peak: .08, attack: .02 }); }),
  oops: (c, o, t) => { tone(c, o, t, 311, .2, { peak: .22, type: 'triangle' }); tone(c, o, t + .17, 247, .3, { peak: .22, type: 'triangle' }); },
  leave: (c, o, t) => { hiss(c, o, t, .5, { freq: 3400, slide: 1600, peak: .05, attack: .1 }); hiss(c, o, t + .4, 2.4, { freq: 90, slide: 280, peak: .4, attack: .8 }); },
  arrive: (c, o, t) => { hiss(c, o, t, 2.4, { freq: 260, slide: 90, peak: .4, attack: .5 }); hiss(c, o, t + 1.7, .7, { freq: 3800, slide: 1800, peak: .06, attack: .2 }); },
  doors: (c, o, t) => { hiss(c, o, t, .55, { freq: 2600, slide: 900, peak: .16 }); tone(c, o, t + .5, 110, .12, { peak: .35 }); },
  melody: (c, o, t) => [784, 988, 1175, 988, 880, 1047, 1319, 1175].forEach((f, i) => bell(c, o, t + i * .19, f, .55)),
  steam: (c, o, t) => { tone(c, o, t, 120, 1.1, { type: 'triangle', peak: .14, attack: .1 }); [0, .2, .4].forEach(d => tone(c, o, t + 1.15 + d, 1976, .12, { peak: .16 })); },
  sale: (c, o, t) => [0, .24].forEach(d => { tone(c, o, t + d, 1480, .5, { peak: .14 }); tone(c, o, t + d, 2217, .35, { peak: .07 }); }),
  snooze: (c, o, t) => { hiss(c, o, t, .9, { freq: 380, slide: 240, peak: .16, attack: .4 }); hiss(c, o, t + 1.1, .8, { freq: 600, slide: 420, peak: .08, attack: .3 }); },
  win: (c, o, t) => [523, 659, 784, 1047].forEach((f, i) => { bell(c, o, t + i * .12, f, .8); tone(c, o, t + .5, f, 1.2, { peak: .07 }); }),
};
// Background noise: a steady bed plus little events now and then. [bed layers], [event, every s]
const loop = (c, to, { freq, q = .5, type = 'lowpass', level }) => { const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); n.buffer = noiseBuf ||= noiseOf(c); n.loop = true; f.type = type; f.Q.value = q; f.frequency.value = freq; g.gain.value = level; n.connect(f).connect(g).connect(to); n.start(); return n; };
const hum = (c, to, freq, level) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = freq; g.gain.value = level; o.connect(g).connect(to); o.start(); return o; };
const TUNE = [523, 587, 659, 784, 880];
export const BEDS = {
  konbini: { bed: (c, o) => [hum(c, o, 100, .05), hum(c, o, 201, .015), loop(c, o, { freq: 420, level: .06 })], every: 2.6, event: (c, o, t) => (Math.random() < .3 ? tone(c, o, t, 1760, .07, { type: 'triangle', peak: .025 }) : [0, 1, 2].forEach(i => tone(c, o, t + i * .28, TUNE[Math.random() * 5 | 0], .5, { peak: .03 }))) },
  supa: { bed: (c, o) => [loop(c, o, { freq: 600, level: .08 }), loop(c, o, { freq: 300, q: 1.5, type: 'bandpass', level: .1 })], every: 1.5, event: (c, o, t) => [0, 1, 2, 3].forEach(i => tone(c, o, t + i * .19, TUNE[(i * 2 + (Math.random() * 3 | 0)) % 5] * 1.5, .25, { type: 'triangle', peak: .025 })) },
  platform: { bed: (c, o) => [loop(c, o, { freq: 240, level: .14 }), loop(c, o, { freq: 900, q: 2, type: 'bandpass', level: .025 })], every: 4, event: (c, o, t) => (Math.random() < .5 ? [0, .14, .4, .54].forEach(d => tone(c, o, t + d, 2600, .09, { peak: .02, slide: 3100 })) : hiss(c, o, t, 2, { freq: 200, peak: .1, attack: .8 })) },
  train: { bed: (c, o) => [loop(c, o, { freq: 160, level: .3 }), hum(c, o, 62, .05), loop(c, o, { freq: 1500, q: 1, type: 'bandpass', level: .012 })], every: 1.25, event: (c, o, t) => [0, .13].forEach(d => { tone(c, o, t + d, 95, .09, { peak: .22, slide: 60 }); hiss(c, o, t + d, .05, { freq: 900, peak: .05 }); }) },
  evening: { bed: (c, o) => [loop(c, o, { freq: 260, level: .07 })], every: 1.8, event: (c, o, t) => [0, .07, .14, .21].forEach(d => tone(c, o, t + d, 4100, .05, { peak: .012 })) },
};
function ready() {
  if (!effectsOn()) return false;
  try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (!out) { ({ into: out, low, end } = guard(ctx, LEVEL)); low.gain.value = talking ? UNDER : 1; } wake(); fetchClips(); return true; } catch { return false; }
}
// Recordings: [file, loudness, seconds to play, seconds to fade out, where to start]. Until one has loaded, or if it can't, the generated sound plays instead.
const CLIPS = { arrive: ['stop', .8, 6, 2.5, 4], leave: ['depart', .8, 12, 4], train: ['ride', .55] }, loaded = new Map();
function fetchClips() { for (const [file] of Object.values(CLIPS)) if (!loaded.has(file)) { loaded.set(file, null); fetch(`/sounds/${file}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)).then(b => loaded.set(file, b)).catch(() => loaded.delete(file)); } }
function clip(name, to) {
  const [file, level, secs, fade, from = 0] = CLIPS[name] || [], b = loaded.get(file); if (!b) return null;
  const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime; s.buffer = b; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + .05); s.connect(g).connect(to); s.start(t, from);
  if (secs) { g.gain.setValueAtTime(level, t + secs - fade); g.gain.linearRampToValueAtTime(0, t + secs); s.stop(t + secs); } else { s.loop = true; s.loopStart = .06; s.loopEnd = b.duration - .06; }
  return s;
}
// Fades in and out rather than switching, because a sudden stop makes speakers thump.
let resting = 0;
const wake = () => { clearTimeout(resting); if (ctx.state === 'suspended') ctx.resume(); end.gain.cancelScheduledValues(ctx.currentTime); end.gain.setTargetAtTime(1, ctx.currentTime, .02); };
const rest = () => { end.gain.cancelScheduledValues(ctx.currentTime); end.gain.setTargetAtTime(0, ctx.currentTime, .02); clearTimeout(resting); resting = setTimeout(() => ctx.suspend(), 120); };
// The same sound again within a moment is skipped, and a new recording fades out the one before it.
export function sfx(name) {
  if (!FX[name] || !ready()) return; const now = ctx.currentTime; if (now - (recent.get(name) ?? -1) < .09) return; recent.set(name, now);
  if (CLIPS[name] && loaded.get(CLIPS[name][0])) { for (const { s, g } of live) { g.gain.setTargetAtTime(0, now, .06); try { s.stop(now + .4); } catch {} } const g = ctx.createGain(); g.connect(out); const s = clip(name, g); live = [{ s, g }]; return; }
  FX[name](ctx, out, now + .01);
}
export function ambience(name) {
  if (bg) { const { g, nodes, timer } = bg; bg = null; clearInterval(timer); g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, .25); setTimeout(() => { nodes.forEach(n => { try { n.stop(); } catch {} }); g.disconnect(); }, 1500); }
  const b = BEDS[name]; if (!b || !ready()) return;
  const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, ctx.currentTime, 1.2); g.connect(out);
  const real = clip(name, g); if (real) { bg = { g, nodes: [real, name === 'train' && clip('leave', g)].filter(Boolean), timer: 0 }; return; }
  bg = { g, nodes: b.bed(ctx, g), timer: setInterval(() => ctx.state === 'running' && !document.hidden && b.event(ctx, g, ctx.currentTime + .05), b.every * 1000) };
}
// Voices come first: everything else drops quickly when a line starts, and comes back slowly after it.
document.addEventListener('kk-voice', e => { talking = e.detail; if (low) { low.gain.cancelScheduledValues(ctx.currentTime); low.gain.setTargetAtTime(talking ? UNDER : 1, ctx.currentTime, talking ? .04 : .5); } });
document.addEventListener('visibilitychange', () => { if (!ctx || !end) return; if (document.hidden) rest(); else if (effectsOn()) wake(); });
// Renders a sound without playing it, so its loudness can be checked in silence.
export async function measure(name, secs = 3) {
  const c = new OfflineAudioContext(1, 44100 * secs, 44100), g = c.createGain(); g.gain.value = LEVEL; g.connect(c.destination); const saved = noiseBuf; noiseBuf = null;
  if (FX[name]) FX[name](c, g, .01); else { BEDS[name].bed(c, g); for (let t = .1; t < secs; t += BEDS[name].every) BEDS[name].event(c, g, t); }
  const d = (await c.startRendering()).getChannelData(0); noiseBuf = saved; let peak = 0, sum = 0; for (const v of d) { peak = Math.max(peak, Math.abs(v)); sum += v * v; } return { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / d.length).toFixed(4) };
}
// How loud the background is through the whole chain, with and without someone speaking, in dB. Silent, like measure().
export async function mix(name, talk, secs = 6) {
  const c = new OfflineAudioContext(1, 44100 * secs, 44100), g = guard(c, LEVEL); g.low.gain.value = talk ? UNDER : 1; const [file, level] = CLIPS[name] || []; const saved = noiseBuf; noiseBuf = null;
  if (file) { const s = c.createBufferSource(), v = c.createGain(); s.buffer = await c.decodeAudioData(await (await fetch(`/sounds/${file}.mp3`)).arrayBuffer()); v.gain.value = level; s.connect(v).connect(g.into); s.start(0, CLIPS[name][4] || 0); } else BEDS[name].bed(c, g.into);
  const d = (await c.startRendering()).getChannelData(0).subarray(44100); noiseBuf = saved; let sum = 0; for (const v of d) sum += v * v; return +(10 * Math.log10(sum / d.length)).toFixed(1);
}
