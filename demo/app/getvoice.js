// Adding the recorded voice to the server: the button, the progress, and the owner's reminder on the map.
import { h, fill, api, S, engine, findVoices, speak } from './core.js';
import { voiceTermsNote } from './voice-credits.js';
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
    fill(box, r.error && h('p.err', { role: 'alert' }, r.error), h('p', r.ready ? 'There\'s a newer recording, with this version\'s lessons in it.' : 'Kakueki has its own natural voice, recorded for every lesson. ' + (S.user.desktop ? 'It\'s downloaded once from GitHub and kept on this computer.' : 'Your server downloads it once from GitHub, and then everyone connected to it can listen.')), button(`${r.error ? 'Try again' : r.ready ? 'Get the new recording' : 'Get the voice'} (${mb(r.bytes)})`), live);
  }
  setTimeout(look); return h('div.getvoice', box, voiceTermsNote()); // whoever gets the file is told whose it is, before, during and after
}
// Extra voices and speech recognition, where the server can fetch them itself. restart is the page's own way of restarting, if it has one.
const EXTRA = { voices: ['Extra voices', 'Choose who\'s speaking, and hear lessons you write yourself.'], speech: ['Speech recognition', 'Gives Say this a second opinion.'] };
export function extrasBox(first, restart) {
  const box = h('div.stack'), live = h('p.vh', { role: 'status' }), rows = new Map(); let said = '';
  const size = b => b < 1e9 ? mb(b) : (b / 1e9).toFixed(1) + ' GB', tell = t => { if (t !== said) live.textContent = said = t; };
  const look = async () => { if (!box.isConnected) return; try { show((await api('admin/voice')).extras); } catch { setTimeout(look, 4000); } };
  function show(list) {
    for (const x of list) {
      const [name, what] = EXTRA[x.part], key = [x.ready, x.busy, x.unpacking, x.error].join(); let r = rows.get(x.part); if (!r) { r = { el: h('div.getvoice'), bar: h('progress', { 'aria-label': `Downloading: ${name}` }), count: h('small') }; rows.set(x.part, r); }
      r.bar.max = x.bytes; r.bar.value = x.done; r.count.textContent = `${size(x.done)} of ${size(x.bytes)}`; if (r.key === key) continue; r.key = key;
      const get = t => h('button.btn', { type: 'button', onclick: async () => { try { show((await api('admin/get-extra', { part: x.part })).extras); } catch (e) { tell(e.message); fill(r.el, h('p.err', e.message), get('Try again')); r.key = null; } } }, t);
      if (x.busy) { tell(x.unpacking ? `Unpacking: ${name}.` : `Downloading: ${name}.`); fill(r.el, h('p', h('strong', name), x.unpacking ? ' Unpacking…' : ' Downloading…'), !x.unpacking && [r.bar, r.count]); }
      else if (x.ready) { if (x.fresh) tell(`${name}: downloaded.`); fill(r.el, h('p', h('strong', name), x.fresh ? (restart ? ' Downloaded. Restart Kakueki to start using it.' : ' Downloaded. Stop Kakueki and start it again to use it.') : ' Downloaded.'), x.fresh && restart && h('button.btn.main', { type: 'button', onclick: restart }, 'Restart Kakueki')); }
      else fill(r.el, x.error && h('p.err', { role: 'alert' }, x.error), h('p', h('strong', name), ' ' + what), get(`${x.error ? 'Try again' : 'Get it'} (${size(x.bytes)})`));
    }
    if (list.some(x => x.busy)) setTimeout(look, 1000);
  }
  show(first); fill(box, [...rows.values()].map(r => r.el), live); return box;
}
// Only the owner sees this, and only while nobody on the server can hear anything.
export function voiceNotice() {
  if (!S.user.owner || engine().voices.length) return null; const box = h('section.panel.voicenote', { hidden: true, 'aria-label': 'Add the voice' });
  api('admin/voice').then(v => { if (!v.recorded.available || v.recorded.ready || v.voices) return; box.hidden = false; fill(box, h('h2', 'Give Kakueki its voice'), voiceBox()); }, () => {}); return box;
}
