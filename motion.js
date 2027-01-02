// Explains why nothing moves when the device asks for less motion, and how to change that. It opens by itself once, and only on those devices.
import { device } from './device.js';
const box = document.getElementById('motion-help'), reduce = matchMedia('(prefers-reduced-motion: reduce)'), SEEN = 'kakueki-motion-seen';
const seen = () => { try { return localStorage.getItem(SEEN); } catch { return '1'; } }, saw = () => { try { localStorage.setItem(SEEN, '1'); } catch {} };
const mine = device({ ua: navigator.userAgent, touch: navigator.maxTouchPoints })?.id, here = box.querySelector(`[data-os="${mine}"]`);
if (here) { box.querySelector('.mo-yours').append(here); here.open = true; } else box.querySelector('.mo-more').open = true;
const tell = () => { const on = reduce.matches; box.querySelector('.mo-on').hidden = !on; box.querySelector('.mo-off').hidden = on; };
export function showMotionHelp() { tell(); if (!box.open) box.showModal(); box.querySelector('h2').focus({ preventScroll: true }); box.scrollTop = 0; }
box.addEventListener('close', saw); box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-close]')) box.close(); });
reduce.addEventListener('change', tell);
document.getElementById('motion-link').addEventListener('click', e => { e.preventDefault(); showMotionHelp(); });
if (reduce.matches && !seen()) setTimeout(() => { if (reduce.matches && !document.querySelector('dialog[open]')) showMotionHelp(); }, 1200);
