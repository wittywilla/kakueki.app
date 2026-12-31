// Adding the recorded voice to the server: the button, the progress, and the owner's reminder on the map.
import { h, fill, api, S, engine, findVoices, speak } from './core.js';
const mb = b => Math.round(b / 1e6) + ' MB';
// Shows whether the voice is there, fetches it, and follows the download. onReady runs once when it arrives.
export function voiceBox(onReady) {
  const box = h('div.getvoice', h('p.muted', 'Checking…')), bar = h('progress', { 'aria-label': 'Downloading the voice' }), count = h('small'), live = h('p.vh', { role: 'status' }); let was = null;
  const start = async () => { try { show(await api('admin/get-voice', {})); } catch (e) { live.textContent = e.message; fill(box, h('p', e.message), button('Try again'), live); } };
  const button = t => h('button.btn.main', { type: 'button', onclick: start }, t);
  const look = async () => { if (!box.isConnected) return; try { show((await api('admin/voice')).recorded); } catch { setTimeout(look, 4000); } };
  async function show(r) {
    if (r.busy) { bar.max = r.bytes; bar.value = r.done; count.textContent = `${mb(r.done)} of ${mb(r.bytes)}`; if (was !== 'busy') { live.textContent = 'Downloading the voice.'; fill(box, h('p', h('strong', 'Downloading the voice…'), ' You can carry on studying.'), bar, count, live); } was = 'busy'; return void setTimeout(look, 1000); }
    if (r.ready && r.current) { const fresh = was === 'busy'; was = 'ready'; live.textContent = fresh ? 'The voice is ready.' : ''; if (fresh) { await findVoices(); onReady?.(); } return fill(box, h('p', h('strong', 'The natural voice is ready.'), ` It sounds the same on every device.`), h('button.btn', { type: 'button', onclick: () => speak('こんにちは') }, 'Hear it'), live); }
    was = 'idle'; if (!r.available) return fill(box, h('p.muted', 'This version doesn\'t have a voice to download yet.'));
    fill(box, r.error && h('p.err', { role: 'alert' }, r.error), h('p', r.ready ? 'There\'s a newer recording, with this version\'s lessons in it.' : 'Kakueki has its own natural voice, recorded for every lesson. Your server downloads it once from GitHub, and then everyone connected to it can listen.'), button(`${r.error ? 'Try again' : r.ready ? 'Get the new recording' : 'Get the voice'} (${mb(r.bytes)})`), live);
  }
  setTimeout(look); return box;
}
// Only the owner sees this, and only while nobody on the server can hear anything.
export function voiceNotice() {
  if (!S.user.owner || engine().voices.length) return null; const box = h('section.panel.voicenote', { hidden: true, 'aria-label': 'Add the voice' });
  api('admin/voice').then(v => { if (!v.recorded.available || v.recorded.ready || v.voices) return; box.hidden = false; fill(box, h('h2', 'Give Kakueki its voice'), voiceBox()); }, () => {}); return box;
}
