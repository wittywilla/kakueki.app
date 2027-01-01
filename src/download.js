// Puts the right download for this device at the top of the page. Without this, the full list below still works.
import { device } from './device.js';
const box = document.getElementById('yours'), ask = navigator.userAgentData?.getHighEntropyValues?.(['architecture']).catch(() => null);
const more = await Promise.race([ask, new Promise(r => setTimeout(r, 600))]), d = device({ ua: navigator.userAgent, touch: navigator.maxTouchPoints, arch: more?.architecture || '' }), from = d && document.getElementById(d.id);
if (from) {
  const all = [...from.querySelectorAll('.dl-row:not([data-lite])')], fits = d.arch ? all.filter(r => r.dataset.arch === d.arch) : all, rows = fits.length ? fits : all, ul = document.createElement('ul'); ul.className = 'dl-rows';
  for (const r of rows) ul.append(r.cloneNode(true));
  const slot = d.id === 'ios' ? [...from.querySelectorAll('.dl-ed, .dl-steps, .dl-steps + p, .dl-steps ~ .dl-acts')].slice(0, 4).map(n => n.cloneNode(true)) : [ul]; // here the browser is the way in, so its steps go first
  const name = { ios: 'iPhone or iPad', android: 'Android device' }[d.id] || (d.id === 'mac' ? 'Mac' : d.id === 'linux' ? 'Linux computer' : 'Windows PC');
  box.querySelector('h2').textContent = `For this ${name}`; box.querySelector('.dl-slot').replaceChildren(...slot);
  const note = box.querySelector('.dl-tip'); if (d.id === 'mac' && rows.length > 1) note.textContent = 'Not sure which chip you have? Open the Apple menu and choose About This Mac.'; else if (d.id === 'windows' && d.arch === 'arm' && !fits.length) note.textContent = 'This PC has an ARM chip. Windows can usually run this version too, but we haven’t tested it.'; else note.remove();
  const a = box.querySelector('.dl-help'); a.href = '#' + d.id; if (d.id === 'ios') a.parentNode.remove(); if (from.querySelector('[data-lite]')) box.querySelector('.dl-lite').hidden = false; box.hidden = false;
}
if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); // the box above just pushed everything down
