// The phone and tablet app that carries everything itself: keeping a copy of your progress, and moving to a server. Nobody else sees any of this.
import { h, fill, api, flush, go, loadAll, sheet, toast, dayId } from './core.js';
import { sync } from './write.js';
export const ISSUES = 'https://github.com/wittywilla/Kakueki/issues';
// The app asks where to keep the file. In a plain browser it's an ordinary download.
function save(name, text) {
  const ios = globalThis.webkit?.messageHandlers?.kakuekiFiles; if (globalThis.KakuekiFiles?.save) return void globalThis.KakuekiFiles.save(name, text); if (ios) return void ios.postMessage({ name, text });
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = h('a', { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}
const waiting = async () => { await flush(); await sync(); }; // answers still on their way go in first
async function keepCopy() { try { await waiting(); save(`kakueki-${dayId()}.json`, JSON.stringify(await api('export'))); } catch (e) { toast(e.message); } }
async function bringBack(input) {
  const [f] = input.files; if (!f) return; let file, it; try { await waiting(); file = await f.text(); it = await api('restore', { file, check: true }); } catch (e) { return toast(e.status ? e.message : 'That file couldn\'t be opened. Try another copy of it.'); } finally { input.value = ''; }
  const when = new Date(it.exported || NaN), n = (x, one, many) => `${x.toLocaleString()} ${x === 1 ? one : many}`, err = h('p.err', { role: 'alert' });
  const yes = h('button.btn.main.wide', { type: 'button', onclick: async () => {
    yes.disabled = true; yes.textContent = 'Just a moment…'; err.textContent = '';
    try { await waiting(); await api('restore', { file }); } catch (e) { err.textContent = e.message; yes.disabled = false; yes.textContent = 'Replace my progress'; return; }
    for (const k of ['queue', 'writing', 'today']) try { localStorage.removeItem(`kk-${k}-`); } catch {}
    close(); try { await loadAll(); } catch { return location.reload(); } dispatchEvent(new Event('kk-line')); go('#/'); toast('Your data is back.');
  } }, 'Replace my progress');
  const close = sheet('Restore my data', h('h2', 'Restore my data'), h('p', `This file has ${n(it.words, 'word or character', 'words and characters')} and ${n(it.answers, 'answer', 'answers')}`, isNaN(when) ? '.' : `, saved on ${when.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' })}.`),
    h('p', h('strong', 'It replaces all the progress and settings on this device.'), ' To keep what\'s here now, close this and export it first.'), it.server && h('p.muted', 'It comes from a Kakueki server. Your points are worked out again from what you studied, and things you bought in the shop don\'t come with it.'), err, yes);
}
export function insidePanel() {
  const input = h('input', { type: 'file', hidden: true, onchange: () => bringBack(input) }); // any file can be picked, because some phones hide .json files otherwise
  return h('div.panel.form', h('h2', 'This app'), h('p', h('strong', 'Everything is on this device.'), ' The lessons and your progress are here, and you don\'t need the internet.'),
    h('button.btn', { type: 'button', onclick: keepCopy }, 'Export my data'), h('small', 'Saves your progress as a file. Keep a copy somewhere else, in case you lose this device or delete the app.'),
    h('button.btn', { type: 'button', onclick: () => input.click() }, 'Restore my data'), input, h('small', 'Brings your progress back from a file you exported. You\'ll see what\'s in it before anything changes.'),
    h('a.btn.quiet', { href: 'kakueki-app:server' }, 'Connect to a server instead'), h('small', 'This is optional. Progress on a server is separate, and what\'s on this device stays here.'));
}
