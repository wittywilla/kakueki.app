// The ticket machine: remembers the addresses of your own servers, on this device only, and takes you to them.
import { serverAddress } from './address.js';
const $ = s => document.querySelector(s), KEY = 'kakueki-servers', form = $('#machine'), box = $('#server'), err = $('#server-error'), list = $('#tickets');
const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v.filter(x => typeof x === 'string').slice(0, 6) : []; } catch { return []; } }, save = v => { try { v.length ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch {} };
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }, status = t => { $('#open-status').textContent = t; };
const problem = t => { err.textContent = t; err.hidden = !t; t ? box.setAttribute('aria-invalid', 'true') : box.removeAttribute('aria-invalid'); };
function draw() {
  const all = read().map(serverAddress).filter(a => a.url); $('#saved').hidden = !all.length;
  list.replaceChildren(...all.map(a => el('li', { className: 'stub' }, el('a', { href: a.url, rel: 'noreferrer' }, el('small', {}, 'To'), el('b', {}, a.label)), el('button', { className: 'btn small pale', type: 'button', ariaLabel: 'Forget ' + a.label, onclick: () => { save(read().filter(x => serverAddress(x).url !== a.url)); draw(); status('Forgot ' + a.label + '.'); box.focus(); } }, 'Forget'))));
}
form.addEventListener('submit', e => {
  e.preventDefault(); const a = serverAddress(box.value); if (a.error) { problem(a.error); return box.focus(); }
  if (a.open) { problem('That address is on the internet without a private connection, so others could read what you send. Use one that starts with https://.'); return box.focus(); }
  problem(''); if ($('#remember').checked) save([a.url, ...read().filter(x => x !== a.url)]); draw(); status('Opening ' + a.label); location.href = a.url;
});
box.addEventListener('input', () => problem(''));
draw();
// Started from the home screen, it goes straight to the server used last, with a moment to stop it.
const last = read().map(serverAddress).find(a => a.url && !a.open);
if (last && new URLSearchParams(location.search).has('start')) {
  history.replaceState(null, '', '/open/'); const bar = $('#departing'), timer = setTimeout(() => { location.href = last.url; }, 2500); bar.hidden = false; $('#departing-to').textContent = last.label;
  $('#stay').onclick = () => { clearTimeout(timer); bar.hidden = true; status('Staying here.'); box.focus(); };
}
let prompt = null; const add = $('#install'); addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; add.hidden = false; }); add.onclick = async () => { await prompt?.prompt(); prompt = null; add.hidden = true; };
