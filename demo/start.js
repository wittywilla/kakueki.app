// The stand-in server goes in first, then the real app starts.
import { reset } from './server.js';
import { leave, openDoors } from '/doors.js';
document.getElementById('demo-reset').onclick = () => { reset(); location.hash = ''; location.reload(); };
if (window.top !== window) document.documentElement.classList.add('framed');
// The voice is on unless someone turns it off, here or in Settings. Pressing a speaker while it's off turns it on again.
const { muted, setMuted, jaVoices, speak, toast } = await import('./app/core.js'), sound = document.getElementById('demo-sound');
const show = () => { sound.textContent = 'Sound: ' + (muted() ? 'off' : 'on'); sound.setAttribute('aria-pressed', !muted()); };
const NOVOICE = 'This device has no Japanese voice, so words can’t be read aloud. You can add one in its speech settings.';
const check = ok => setTimeout(() => { const t = jaVoices().length ? ok : NOVOICE; if (t) toast(t); }, 400); // some browsers list their voices a moment late
sound.onclick = () => { setMuted(!muted()); show(); if (!muted()) { speak('こんにちは'); check('Sound is on.'); } };
document.addEventListener('click', e => {
  if (!e.target.closest?.('.say, .listen') && !/^(Read it to me|Play again|Listen|Play)$/.test(e.target.closest?.('button')?.textContent.trim() || '')) return void setTimeout(show);
  if (muted()) { setMuted(false); show(); check('Sound is on. You can turn it off in Settings.'); } else if (!jaVoices().length) check('');
}, true);
show();
await import('./app/app.js');
// The doors stay closed until there's something to see behind them.
for (let i = 0; i < 200 && document.querySelector('#app .boot'); i++) await new Promise(r => setTimeout(r, 25));
await Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 500))]); requestAnimationFrame(() => setTimeout(openDoors, 120));
document.querySelector('#demo-bar a').addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return; e.preventDefault(); leave('/'); });
