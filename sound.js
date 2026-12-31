// Train sounds. Off until someone turns them on. The moving train is a public-domain recording (see /credits/); our own code makes the rest.
// Everything passes through here on its way to the speakers. Deep rumble is taken out, sounds that pile up are held down, and nothing can ever go past the ceiling.
const CEILING = .3;
function guard(c, level) {
  const into = c.createGain(), cut = [0, 1].map(() => { const f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 120; f.Q.value = .7; return f; }), hold = c.createDynamicsCompressor(), trim = c.createGain(), cap = c.createWaveShaper(), end = c.createGain();
  into.gain.value = level; hold.threshold.value = -26; hold.knee.value = 8; hold.ratio.value = 12; hold.attack.value = .003; hold.release.value = .2; trim.gain.value = .4; // the browser's compressor turns everything up by itself, so this turns it back down
  cap.curve = Float32Array.from({ length: 2049 }, (_, i) => { const x = i / 1024 - 1; return CEILING * Math.tanh(x / CEILING); });
  into.connect(cut[0]).connect(cut[1]).connect(hold).connect(trim).connect(cap).connect(end).connect(c.destination); return { into, end };
}
let ctx = null, out = null, end = null, resting = 0, on = false, want = 0, sent = 0, recent = new Map(), bed = null, idle = 0, bellTimer = 0, one = null; const clips = {};
export const soundOn = () => on;
const clip = async n => (clips[n] ??= ctx.decodeAudioData(await (await fetch(`/sounds/${n}.mp3`)).arrayBuffer()));
const tone = (f, at, len, { type = 'sine', peak = .2, slide, attack = .006 } = {}) => { const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + .05); };
const hiss = (at, len, f, peak) => { const t = ctx.currentTime + at, b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(q).connect(g).connect(out); s.start(t); };
// Kept soft and low, like felt on wood, so nothing sounds like an arcade machine. Trains are always the real recording.
const felt = (f, at, len = .7, peak = .11) => { tone(f, at, len, { peak, attack: .018 }); tone(f * 2, at, len * .4, { peak: peak * .12, attack: .012 }); };
const FX = {
  tap: () => felt(587, 0, .3), good: () => { felt(392, 0); felt(494, .13, .9); }, oops: () => felt(262, 0, .45),
  chime: () => { felt(392, 0, 1); felt(494, .18, 1); felt(587, .36, 1.4); },
  doors: () => { hiss(0, .5, 1500, .16); tone(150, .45, .12, { peak: .2 }); }, couple: () => { tone(180, 0, .13, { peak: .25, slide: 120 }); hiss(0, .07, 1800, .09); },
  flap: () => { for (let i = 0; i < 22; i++) hiss(i * .045, .025, 2200 + Math.random() * 500, .06); },
};
// Fades rather than stops, because a sudden stop makes speakers thump.
function hushOne() { if (!one) return; const t = ctx.currentTime; one.g.gain.cancelScheduledValues(t); one.g.gain.setTargetAtTime(0, t, .06); one.s.stop(t + .4); one = null; }
const wake = () => { clearTimeout(resting); end.gain.cancelScheduledValues(ctx.currentTime); end.gain.setTargetAtTime(1, ctx.currentTime, .02); return ctx.resume(); };
const rest = () => { end.gain.cancelScheduledValues(ctx.currentTime); end.gain.setTargetAtTime(0, ctx.currentTime, .02); clearTimeout(resting); resting = setTimeout(() => ctx.suspend(), 120); };
export async function play(name) {
  if (!on) return; const now = ctx.currentTime; if (now - (recent.get(name) ?? -1) < .09) return; recent.set(name, now); // the same sound again within a moment is skipped
  if (FX[name]) return FX[name]();
  const buffer = await clip(name).catch(() => null); if (!buffer || !on) return; hushOne(); const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime; one = { s, g }; s.buffer = buffer; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.7, t + .05); s.connect(g).connect(out); s.start();
}
// One change at a time: hundreds of overlapping ones can make the sound crackle.
const swell = (to, over) => { const t = ctx.currentTime; bed.gain.cancelScheduledValues(t); bed.gain.setTargetAtTime(to, t, over); };
// The faster you scroll, the louder the ride. It fades away when you stop.
export function ride(speed) { if (!on || !bed) return; const now = ctx.currentTime; want = .05 + speed * .5; if (now - sent > .1) { sent = now; swell(want, .22); } clearTimeout(idle); idle = setTimeout(() => swell(0, .7), 160); }
export function bell(ring) { if (!ring || !on) { clearInterval(bellTimer); bellTimer = 0; return; } if (bellTimer) return; const ding = () => { if (document.hidden) return; tone(710, 0, .4, { peak: .045, attack: .012 }); tone(755, 0, .4, { peak: .04, attack: .012 }); }; ding(); bellTimer = setInterval(ding, 460); }
export async function setSound(v) {
  on = v; if (!v) { bell(false); if (ctx) { hushOne(); rest(); } return; }
  if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); ({ into: out, end } = guard(ctx, .45)); }
  await wake();
  if (!bed && !clips.ride) { const g = ctx.createGain(); g.gain.value = 0; g.connect(out); clip('ride').then(b => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .06; s.loopEnd = b.duration - .06; s.connect(g); s.start(); bed = g; }).catch(() => {}); }
}
document.addEventListener('visibilitychange', () => { if (ctx && on) document.hidden ? rest() : wake(); });
