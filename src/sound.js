// Train sounds. Off until someone turns them on. The moving train is a public-domain recording (see /credits/); our own code makes the rest.
let ctx = null, out = null, on = false, bed = null, idle = 0, bellTimer = 0, one = null; const clips = {};
export const soundOn = () => on;
const clip = async n => (clips[n] ??= ctx.decodeAudioData(await (await fetch(`/sounds/${n}.mp3`)).arrayBuffer()));
const tone = (f, at, len, { type = 'sine', peak = .2, slide, attack = .006 } = {}) => { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .05); };
const hiss = (at, len, f, peak) => { const t = ctx.currentTime + at, b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(q).connect(g).connect(out); s.start(t); };
const FX = {
  tap: () => { tone(1175, 0, .09, { type: 'triangle' }); tone(1568, .11, .16, { type: 'triangle' }); },
  good: () => [523, 659, 784].forEach((f, i) => tone(f, i * .09, .5)), oops: () => { tone(330, 0, .2, { type: 'triangle' }); tone(277, .16, .28, { type: 'triangle' }); },
  chime: () => [659, 831, 988, 1319].forEach((f, i) => { tone(f, i * .16, .9, { peak: .16 }); tone(f * 2, i * .16, .5, { peak: .04 }); }),
  doors: () => { hiss(0, .5, 1800, .22); tone(110, .45, .12, { peak: .3 }); }, couple: () => { tone(170, 0, .13, { peak: .35, slide: 80 }); hiss(0, .07, 2400, .16); },
  flap: () => { for (let i = 0; i < 22; i++) hiss(i * .045, .025, 2600 + Math.random() * 900, .07); },
  meow: () => { tone(620, 0, .16, { type: 'triangle', peak: .12, slide: 980, attack: .03 }); tone(980, .13, .34, { type: 'triangle', peak: .13, slide: 560, attack: .03 }); },
};
export async function play(name) {
  if (!on) return; if (FX[name]) return FX[name]();
  const buffer = await clip(name).catch(() => null); if (!buffer || !on) return; one?.stop(); const s = one = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buffer; g.gain.value = .7; s.connect(g).connect(out); s.start();
}
// The faster you scroll, the louder the ride. It fades away when you stop.
export function ride(speed) { if (!on || !bed) return; bed.gain.setTargetAtTime(.05 + speed * .6, ctx.currentTime, .18); clearTimeout(idle); idle = setTimeout(() => bed?.gain.setTargetAtTime(0, ctx.currentTime, .7), 160); }
export function bell(ring) { if (!ring || !on) { clearInterval(bellTimer); bellTimer = 0; return; } if (bellTimer) return; const ding = () => { if (document.hidden) return; tone(710, 0, .4, { peak: .07 }); tone(755, 0, .4, { peak: .06 }); tone(1480, 0, .14, { peak: .03 }); }; ding(); bellTimer = setInterval(ding, 460); }
export async function setSound(v) {
  on = v; if (!v) { bell(false); one?.stop(); one = null; await ctx?.suspend(); return; }
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); const lim = ctx.createDynamicsCompressor(); out = ctx.createGain(); out.gain.value = .45; out.connect(lim).connect(ctx.destination); }
  await ctx.resume();
  if (!bed) { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); clip('ride').then(b => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .06; s.loopEnd = b.duration - .06; s.connect(g); s.start(); bed = g; }).catch(() => {}); }
}
document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? ctx.suspend() : ctx.resume(); });
