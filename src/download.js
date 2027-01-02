// The Download page: this device's file at the top, and one device's steps at a time below. Without this, every device is listed and all the links still work.
import { device } from './device.js';
const $ = id => document.getElementById(id), parts = [...document.querySelectorAll('.dl')], links = [...document.querySelectorAll('.dl-nav a')];
const ask = navigator.userAgentData?.getHighEntropyValues?.(['architecture']).catch(() => null), more = await Promise.race([ask, new Promise(r => setTimeout(r, 600))]);
const d = device({ ua: navigator.userAgent, touch: navigator.maxTouchPoints, arch: more?.architecture || '' }), from = d && $(d.id);
const show = id => { for (const p of parts) p.hidden = p.id !== id; for (const a of links) a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); };
const named = () => parts.find(p => '#' + p.id === location.hash);
if (from) {
  const box = $('yours'), slot = box.querySelector('.dl-slot'), tip = box.querySelector('.dl-tip'), name = { ios: 'iPhone or iPad', android: 'Android device', mac: 'Mac', linux: 'Linux computer', windows: 'Windows PC' }[d.id];
  $('yours-h').textContent = `For this ${name}`; box.querySelector('.dl-help').href = '#' + d.id;
  if (d.id === 'ios') { slot.append(from.querySelector('.trip ~ .dl-acts').cloneNode(true)); tip.textContent = from.querySelector('.dl-alt') ? 'Your browser is the easiest way in. There are also unofficial apps for AltStore, further down.' : 'There’s no app to download yet. Kakueki runs in your browser, from a computer you own.'; }
  else {
    const all = [...from.querySelectorAll('.dl-row:not([data-lite])')], fits = d.arch ? all.filter(r => r.dataset.arch === d.arch) : all, rows = fits.length ? fits : all, ul = document.createElement('ul'); ul.className = 'dl-rows';
    for (const r of rows) { const c = r.cloneNode(true); if (d.id !== 'linux') { const [first, ...rest] = c.querySelectorAll('.btn'); for (const b of rest) b.remove(); first.querySelector('span').firstChild.data = 'Download'; } ul.append(c); } // the other kinds are in the steps below
    slot.append(ul); tip.textContent = d.id === 'mac' && rows.length > 1 ? 'Not sure which chip you have? Open the Apple menu and choose About This Mac.' : d.id === 'windows' && d.arch === 'arm' && !fits.length ? 'This PC has an ARM chip. Windows can usually run this version too, but we haven’t tested it.' : '';
  }
  box.hidden = false;
}
show((named() || from || parts[0]).id); document.documentElement.classList.add('one');
const go = () => { const p = named(); if (!p) return; show(p.id); p.scrollIntoView({ behavior: 'instant' }); $('dl-' + p.id).focus({ preventScroll: true }); };
addEventListener('hashchange', go); if (named()) go();
for (const a of document.querySelectorAll('a[href^="#"]')) a.addEventListener('click', () => { if (a.hash === location.hash) go(); }); // pressing the same link again
