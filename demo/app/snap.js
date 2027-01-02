// A picture of the screen behind a report, made on this device. The page is drawn again from its own parts, so nothing else on the device can be in it, and what people typed is left empty.
// Safari won't hand over a picture made this way, so there people can pick a screenshot instead.
const WIDE = 1100, MOST = 300000;
const asData = async url => { const r = await fetch(url); if (!r.ok) throw new Error(); const b = await r.blob(); return new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); }); };
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('That picture couldn\'t be opened.')); i.src = src; });
// Smaller and plainer until it fits. Drawing it again also leaves out a photo's place and time.
export async function shrink(src) {
  const i = await load(src); let side = Math.min(1, WIDE / Math.max(i.width, i.height)), q = .8;
  for (let n = 0; n < 8; n++) { const c = document.createElement('canvas'); c.width = Math.max(1, i.width * side); c.height = Math.max(1, i.height * side); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); const out = c.toDataURL('image/jpeg', q); if (out.length <= MOST) return out; side *= .8; q = Math.max(.5, q - .08); }
  throw new Error('That picture is too big.');
}
export async function snap() {
  const w = innerWidth, t = innerHeight, app = document.getElementById('app'), copy = app.cloneNode(true), root = document.documentElement;
  // A copy forgets how far each part was scrolled.
  const from = app.querySelectorAll('*'), to = copy.querySelectorAll('*'); from.forEach((e, n) => { if (e.scrollTop && to[n]) { const d = document.createElement('div'); d.append(...to[n].childNodes); d.style.cssText = `margin-top:${-e.scrollTop}px`; to[n].append(d); to[n].style.overflow = 'hidden'; } });
  copy.querySelectorAll('input,textarea').forEach(e => { e.removeAttribute('value'); e.textContent = ''; }); copy.querySelectorAll('[data-private]').forEach(e => { e.textContent = ''; }); copy.querySelectorAll('script,iframe').forEach(e => e.remove());
  await Promise.all([...copy.querySelectorAll('img')].map(async e => { try { e.src = await asData(new URL(e.getAttribute('src'), location.href)); } catch { e.remove(); } }));
  const css = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules].map(r => r.cssText); } catch { return []; } }).filter(r => !r.startsWith('@font-face') && !r.startsWith('@import')).join('\n');
  const html = document.createElement('html'); for (const a of root.attributes) html.setAttribute(a.name, a.value); html.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml'); html.style.cssText += `;width:${w}px;height:${t}px;overflow:hidden`; html.style.fontSize = getComputedStyle(root).fontSize;
  const style = document.createElement('style'), still = document.createElement('style'), body = document.createElement('body'); style.textContent = css; still.textContent = '*,*::before,*::after{animation-play-state:paused!important;transition:none!important}'; body.className = document.body.className; body.style.cssText = `width:${w}px;min-height:${t}px;margin:0${document.body.classList.contains('playing') ? '' : `;margin-top:${-scrollY}px`}`; body.append(copy); html.append(style, still, body);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${t}"><foreignObject width="100%" height="100%">${new XMLSerializer().serializeToString(html)}</foreignObject></svg>`; return shrink('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
}
