// The IC card: tap in each day, charge it by studying, spend points on Mike and new designs.
import { bookLink } from './my-stamps.js';
import { h, S, $app, api, toast, sheet, dayId, speak } from './core.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { DESIGNS, CASES, CHARMS, beep, gateBits } from './card-more.js';
import { goodPic } from './good-pic.js';
import { costLine } from './collect.js';
import { SHOP, EARN, MILESTONES, GOAL, GOAL_POINTS } from './shop.js';
export const today = dayId;
export const tapped = () => S.data.wallet.taps.includes(today());
// Days since the last visit before today. More than one means the learner is coming back from a transfer.
export function gap() { const t = S.data.wallet.taps.filter(d => d < today()).at(-1); return t ? Math.round((Date.parse(today()) - Date.parse(t)) / 86400000) - 1 : 0; }
export const streak = () => S.data.wallet.taps.length;
export const doneToday = () => S.data.reviews.filter(r => dayId(new Date(r[0])) === today()).length;
const days = n => `${n} ${n === 1 ? 'day' : 'days'}`;
const wait = ms => new Promise(r => setTimeout(r, ms));
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const thing = id => SHOP.find(x => x.id === id);
const svg = (cls, box, body) => { const s = h('span', { class: cls, 'aria-hidden': 'true' }); s.innerHTML = `<svg viewBox="${box}" preserveAspectRatio="xMidYMid slice">${body}</svg>`; return s; }; // fixed markup only

// ---- card drawings ----
// Each is drawn on a 340 x 214 card. The bottom 64 is covered by the name band and the top left holds the card's name, so the art sits right of centre.
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const turn = (n, f, start = 0) => seq(n, i => `<g transform="rotate(${start + 360 / n * i})">${f(i)}</g>`);
const at = (x, y, s, r, body) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
const flower = (fill, heart) => `<g fill="${fill}">${turn(5, () => '<path d="M0 0C-15-9-14-28-5-34L0-28 5-34C14-28 15-9 0 0z"/>')}</g><g stroke="${heart}" stroke-width="1.6" stroke-linecap="round">${turn(10, i => `<path d="M0-3V${i % 2 ? -10 : -14}"/>`)}</g><circle r="3.4" fill="${heart}"/>`;
const umbrella = (a, b) => turn(8, i => `<path d="M0 0L-15.3-37Q0-31 15.3-37z" fill="${i % 2 ? a : b}"/>`) + '<circle r="3.5" fill="#fff"/>';
const fish = (body, fin) => `<path d="M-24 0C-38-20-56-18-62-9-52-7-50-3-46 0-50 3-52 7-62 9-56 18-38 20-24 0z" fill="${fin}"/><path d="M-6-9Q-14-25-24-23-20-12-16-6zM-6 9Q-14 25-24 23-20 12-16 6z" fill="${fin}"/><path d="M28 0C22-14-6-16-28 0-6 16 22 14 28 0z" fill="${body}"/><path d="M8-10Q2 0 8 10-6 13-12 8-4 0-12-8-6-13 8-10z" fill="#fff" opacity=".85"/><circle cx="20" cy="-6" r="2" fill="#14212B"/><circle cx="20" cy="6" r="2" fill="#14212B"/>`;
const ART = {
  sky: () => `<g fill="none" stroke-width="13">${['#0F83BF', '#2C9FD8', '#7CCBEE', '#FFC95C', '#EAF7FD', '#2C9FD8', '#0F83BF'].map((c, i) => `<path d="M${318 - i * 21}-10V${36 + i * 4}Q${318 - i * 21} ${92 + i * 10} ${380} ${92 + i * 10}" stroke="${c}"/>`).join('')}</g><g fill="#fff" stroke="#14212B" stroke-width="4"><circle cx="255" cy="22" r="8.5"/><circle cx="287" cy="111" r="8.5"/></g>`,
  petal: () => at(272, 50, 1.95, 12, flower('#FBD3E0', '#B83A68')) + at(184, 112, 1.05, 40, flower('#EE94B4', '#8E2549')) + at(206, 22, .62, -8, flower('#D8608A', '#FBD3E0')) + at(330, 134, .9, 20, flower('#EE94B4', '#8E2549')) + [[150, 60, 30], [122, 128, 80], [232, 134, -20], [158, 10, 120], [60, 116, 50]].map(([x, y, r]) => at(x, y, .5, r, '<path d="M0 0C-15-9-14-28-5-34L0-28 5-34C14-28 15-9 0 0z" fill="#FBD3E0"/>')).join(''),
  matcha: () => `<circle cx="252" cy="74" r="112" fill="#3B6530"/><circle cx="252" cy="74" r="96" fill="#1F2F22"/><circle cx="252" cy="74" r="88" fill="#35503A"/><circle cx="252" cy="74" r="78" fill="#86B552"/><g fill="none" stroke-linecap="round"><path d="M192 74a60 60 0 0 1 120 0 52 52 0 0 1-104 0 44 44 0 0 1 88 0 36 36 0 0 1-72 0 28 28 0 0 1 56 0" stroke="#A9CF74" stroke-width="5"/><path d="M190 100a68 68 0 0 0 40 38" stroke="#C6E29B" stroke-width="3"/></g><g fill="#D9EDB8"><circle cx="214" cy="30" r="4"/><circle cx="224" cy="22" r="2.5"/><circle cx="205" cy="40" r="2"/><circle cx="300" cy="118" r="3"/></g>`,
  linemap: () => `<g fill="none" stroke-width="9" stroke-linejoin="round"><path d="M150-10V24L214 88H350" stroke="#D8414B"/><path d="M350 24H262L166 120H-10" stroke="#0B7FB3"/><path d="M286-10V118L250 160" stroke="#1B8A53"/><path d="M206-10V40L322 156" stroke="#E39A1F"/><path d="M350 124H222L180 160" stroke="#7A4FB0"/></g><g fill="#fff" stroke="#14212B" stroke-width="3.5"><circle cx="206" cy="80" r="8"/><rect x="278" y="80" width="16" height="48" rx="8"/><circle cx="238" cy="48" r="6"/></g><g fill="#fff"><circle cx="150" cy="8" r="2.8"/><circle cx="178" cy="52" r="2.8"/><circle cx="130" cy="120" r="2.8"/><circle cx="90" cy="120" r="2.8"/><circle cx="50" cy="120" r="2.8"/><circle cx="318" cy="24" r="2.8"/><circle cx="246" cy="88" r="2.8"/><circle cx="246" cy="124" r="2.8"/><circle cx="322" cy="124" r="2.8"/><circle cx="206" cy="14" r="2.8"/></g>`,
  kingyo: () => `<g fill="none" stroke="#9FD6DE" stroke-width="3">${[22, 42, 64, 88].map(r => `<ellipse cx="256" cy="66" rx="${r * 1.3}" ry="${r}"/>`).join('')}<ellipse cx="112" cy="128" rx="34" ry="15"/><ellipse cx="112" cy="128" rx="18" ry="7"/></g><g fill="#6FAE6A"><path d="M318 14a26 26 0 1 1-25-20l3 19z"/><path d="M160 122a17 17 0 1 1-13-15l-3 14z" fill="#8CC285"/></g>` + at(232, 62, 1.15, -28, fish('#D8412F', '#F0775F')) + at(196, 118, .72, 14, fish('#E8882B', '#F5B25E')),
  rain: () => `<g stroke="#8FA3C4" stroke-width="2.5" stroke-linecap="round">${seq(34, i => { const x = (i * 97) % 350, y = (i * 53) % 150; return x < 165 && y < 78 ? '' : `<path d="M${x} ${y}l-5 15"/>`; })}</g>` + at(262, 40, 1.35, 10, umbrella('#E0525B', '#C43A45')) + at(180, 98, .95, 24, umbrella('#FFC95C', '#EDAE33')) + at(326, 112, 1.1, 5, umbrella('#5CC3B4', '#3FA596')) + at(186, 16, .66, 0, umbrella('#F2F5F9', '#CFD9E6')) + at(108, 132, .6, 14, umbrella('#7FB6E8', '#5E99D0')),
  night: () => `<circle cx="240" cy="36" r="21" fill="#FFE3A3"/><circle cx="231" cy="31" r="19" fill="#141C46"/><g fill="#C9D3FF">${[[210, 18], [284, 66], [184, 40], [322, 72], [160, 14], [196, 66], [272, 14], [326, 16]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 1.3 : 2}"/>`).join('')}</g><path d="M0 150V104H26V92H52V108H78V84H98V74H112V84H126V112H150V88H176V62H183V50H187V62H194V88H214V100H240V78H268V94H292V84H318V104H340V150z" fill="#2B3672"/><g fill="#FFC95C">${seq(46, i => { const x = 6 + (i * 37) % 328, y = 96 + (i * 5) % 4 * 8; return i % 3 ? `<rect x="${x}" y="${y + 6}" width="3.5" height="3.5"/>` : ''; })}</g><path d="M0 142H340V150H0z" fill="#0B1030"/><path d="M34 119H226Q246 119 250 142H34z" fill="#E9EDF7"/><path d="M34 134H249V138H34z" fill="#D8414B"/><g fill="#FFD77F">${seq(9, i => `<rect x="${42 + i * 20}" y="123" width="14" height="8" rx="1.5"/>`)}</g><path d="M224 123h4q9 0 12 8h-16z" fill="#2B3672"/><path d="M250 139l70 3h-70z" fill="#FFE3A3" opacity=".7"/>`,
  yabane: () => seq(6, c => { const x = 150 + c * 34, up = c % 2 ? 1 : -1; return seq(6, r => { const y = -34 + r * 44 + (c % 2 ? 22 : 0), v = 15 * up; return `<path d="M${x} ${y}l15 ${v}v30l-15 ${-v}z" fill="${r % 2 ? '#F3E6CF' : '#B884C9'}"/><path d="M${x + 32} ${y}l-15 ${v}v30l15 ${-v}z" fill="${r % 2 ? '#DDC9A6' : '#9C64B0'}"/>`; }); }),
  asanoha: () => { const s = 42, k = s * Math.sqrt(3) / 2; let d = ''; for (let r = -1; r < 5; r++) for (let c = 0; c < 18; c++) { const x = c * s / 2 - (r & 1 ? 0 : s / 2), y = r * k - 10, up = c % 2, p = up ? [[x, y + k], [x + s, y + k], [x + s / 2, y]] : [[x, y], [x + s, y], [x + s / 2, y + k]], m = [x + s / 2, y + (up ? 2 : 1) * k / 3]; if (Math.hypot(m[0] - 256, m[1] - 62) > 100) continue; d += `M${p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}z` + p.map(q => `M${m.map(v => v.toFixed(1)).join(' ')}L${q.map(v => v.toFixed(1)).join(' ')}`).join(''); } return `<path d="${d}" fill="#12806F" stroke="#C9EFE4" stroke-width="2" stroke-linejoin="round"/>`; },
  wave: () => seq(13, r => seq(8, c => { const x = c * 48 + (r % 2 ? 24 : 0), y = 26 + r * 12; return y < 158 - x * .42 ? '' : `<circle cx="${x}" cy="${y}" r="23" fill="#1B5AA8" stroke="#E4F0FC" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="16" fill="#123E7C" stroke="#8FC1EE" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="8.5" fill="#1B5AA8" stroke="#E4F0FC" stroke-width="2.5"/>`; })),
  fuji: () => `<path d="M0 58H340V150H0z" fill="#B5453F"/><path d="M0 92H340V150H0z" fill="#DB6B3E"/><path d="M0 118H340V150H0z" fill="#F09A4C"/><circle cx="268" cy="54" r="34" fill="#FFD479"/><path d="M96 150Q168 118 202 46H238Q272 118 344 150z" fill="#40285E"/><path d="M202 46H238Q246 64 256 80L246 74 238 86 228 72 219 88 210 74 198 82 187 76Q196 60 202 46z" fill="#FFF6EC"/><path d="M0 138Q60 122 130 138T340 134V150H0z" fill="#2A1838"/><g fill="#FFE6C4"><rect x="96" y="70" width="58" height="6" rx="3"/><rect x="122" y="80" width="46" height="5" rx="2.5"/><rect x="286" y="100" width="60" height="5" rx="2.5"/></g>`,
  gold: () => `<g fill="none" stroke="#EBC965" stroke-width="1.3">${seq(24, i => `<ellipse cx="254" cy="72" rx="108" ry="40" transform="rotate(${i * 7.5} 254 72)"/>`)}</g><g fill="none" stroke="#FFF0C2" stroke-width="1.6">${seq(12, i => `<ellipse cx="254" cy="72" rx="38" ry="15" transform="rotate(${i * 15} 254 72)"/>`)}</g>`,
};
const art = {}, picture = id => svg('ic-art', '0 0 340 214', art[id] ??= Object.hasOwn(DESIGNS, id) ? DESIGNS[id].svg : (ART[id] || ART.sky)());
const WAVES = '<path d="M7 8.5a5 5 0 0 1 0 7M11 5.5a9.5 9.5 0 0 1 0 13M15 2.5a14 14 0 0 1 0 19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>';
const GIFT = '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C7 7 6 2.5 9 2.5S12 7 12 7s0-4.5 3-4.5S17 7 12 7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
// A design from card-more.js brings its own colours. The case is a frame around the edge, and the charm hangs in front of everything.
const tint = id => { const d = Object.hasOwn(DESIGNS, id) && DESIGNS[id]; return d ? `--c:${d.c};--b:${d.b};--ct:${d.t || '#fff'};--bt:${d.bt || '#fff'}` : null; };
const trim = ({ case: a, charm: b } = {}) => [Object.hasOwn(CASES, a || '') && svg('ic-case', '0 0 340 214', CASES[a]), Object.hasOwn(CHARMS, b || '') && svg('ic-charm', '-34 -8 68 78', CHARMS[b])];
export const mini = (id, more) => h('span', { class: 'ic-mini ic-' + id, style: tint(id) }, picture(id), trim(more));
export function icCard(design = S.settings.design || 'sky', hat, mood = 'happy', more = S.settings) {
  const since = S.data.wallet.taps[0], when = since && new Date(since + 'T12:00').toLocaleDateString('en', { month: 'short', year: 'numeric' });
  return h('div', { class: 'ic ic-' + design, style: tint(design) }, picture(design), trim(more),
    h('div.ic-top', h('span.ic-name', h('b', 'NyaPass'), h('span', { lang: 'ja' }, 'ニャパス')), svg('ic-waves', '0 0 24 24', WAVES)),
    h('div.ic-low', h('span.ic-who', S.user.name ? h('span', S.user.name) : null, when && h('small', 'since ' + when)), h('strong', h('span.ic-pts', S.data.wallet.points.toLocaleString()), h('small', ' pt'))),
    h('div.ic-cat', mike(mood, 88, hat)));
}
export function goalRing(link = true) {
  const n = Math.min(GOAL, doneToday()), full = n >= GOAL, next = MILESTONES.find(m => m.days > streak()), prev = [...MILESTONES].reverse().find(m => m.days <= streak())?.days || 0;
  return h(link ? 'a.goals' : 'div.goals', { href: link && '#/card' }, h('span', { class: 'ring' + (full ? ' full' : ''), style: `--g:${n / GOAL}` }, h('b', full ? { lang: 'ja', 'aria-label': 'Done' } : null, full ? '済' : n)), h('span', h('strong', full ? 'Daily goal reached' : n ? `${GOAL - n} more to reach today's goal` : `Today: ${GOAL} answers`), h('small', full ? `+${GOAL_POINTS} points` : `Worth ${GOAL_POINTS} points`)),
    h('span.streak', h('strong', streak(), h('small', streak() === 1 ? ' day' : ' days')), next ? h('span.sbar', h('i', { style: `width:${100 * (streak() - prev) / (next.days - prev)}%` })) : null, h('small', next ? `Gift at ${next.days}` : 'You\'ve earned every gift')));
}
// Tapping in only happens here, at the reader. The map sends people to this page.
async function tapIn() {
  try { S.data.wallet = await api('tap', { day: today() }); beep(S.settings.beep); return true; }
  catch (e) { toast(e.status ? e.message : 'You need to be online to tap in. Try again once you\'re connected.'); return false; }
}
// The card leans toward the pointer, like something you could pick up. A finger has no hover, so there it leans the way it's being dragged.
function tilt(area, c) {
  const flat = () => { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }, lean = (x, y) => { c.style.setProperty('--ry', `${Math.max(-1, Math.min(1, x)) * 11}deg`); c.style.setProperty('--rx', `${Math.max(-1, Math.min(1, y)) * -8}deg`); }; let last = null;
  area.addEventListener('pointermove', e => { if (still()) return; if (e.pointerType === 'touch') { if (last) lean((e.clientX - last[0]) / 14, (e.clientY - last[1]) / 14); last = [e.clientX, e.clientY]; return; } const b = c.getBoundingClientRect(); lean((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1); });
  for (const t of ['pointerleave', 'pointerup', 'pointercancel']) area.addEventListener(t, e => { last = null; if (t !== 'pointerup' || e.pointerType === 'touch') flat(); });
  return c;
}
// Lets the card be picked up and held to the reader, or to any of several. hit gets the one it touched. It scans the moment it touches, like the real thing, and has to come away before it can scan again.
export function draggable(c, reader, hit) {
  let from = null, moved = false, on = false; c.classList.add('drag');
  c.addEventListener('pointerdown', e => { if (e.button) return; from = [e.clientX, e.clientY]; moved = false; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => {
    if (!from) return; const x = e.clientX - from[0], y = e.clientY - from[1]; if (!moved && Math.hypot(x, y) < 6) return;
    moved = true; c.classList.add('held'); c.style.translate = `${x}px ${y}px`; const a = c.getBoundingClientRect(), touching = [reader].flat().find(el => { const b = el.getBoundingClientRect(); return a.top < b.bottom - 26 && a.bottom > b.top + 26 && a.left < b.right - 40 && a.right > b.left + 40; });
    if (touching && !on) hit(true, touching); on = !!touching;
  });
  const drop = () => { from = null; on = false; c.classList.remove('held'); c.style.translate = ''; };
  c.addEventListener('pointerup', drop); c.addEventListener('pointercancel', drop); c.addEventListener('dragstart', e => e.preventDefault());
  c.addEventListener('click', () => { if (moved) moved = false; else hit(false); });
}
const tilted = c => { const box = h('div.tilts', c); tilt(box, c); return box; };
function countUp(from, to, els, ms = 800) {
  const show = v => els.forEach(e => (e.textContent = Math.round(v).toLocaleString()));
  if (still()) return show(to);
  const t0 = performance.now(), step = t => { const p = Math.min(1, Math.max(0, (t - t0) / ms)); show(from + (to - from) * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); setTimeout(() => show(to), ms + 60); // a hidden tab gets no frames
}
// The points pill in the page header belongs to app.js; this keeps it true after a tap or a purchase.
export const syncPill = () => { const p = $app().querySelector('.pts'), n = S.data.wallet.points; if (p) { p.lastChild.textContent = n.toLocaleString() + ' pt'; p.setAttribute('aria-label', `IC card, ${n} points`); } };

function giftLine() {
  const n = streak(), next = MILESTONES.find(m => m.days > n), stops = [];
  MILESTONES.forEach(m => {
    const on = n >= m.days, g = m.gift && thing(m.gift);
    // The train stands between two stops, or at the start of the line, until it reaches the next one.
    if (m === next) stops.push(h('li.here', { 'aria-current': 'step' }, h('i.tcar'), h('span', h('strong', n ? `You are here: ${days(n)}` : 'Your line starts here'), h('small', `${days(m.days - n)} of study to ${m.name}`))));
    stops.push(h('li', { class: on ? 'on' : '' }, h('b.stop', m.days), h('span', h('strong', m.name), h('small', `${on ? 'Received ' : ''}+${m.points} pt` + (g ? ` and ${g.name}` : ''))), g ? h('span.gpic', g.type === 'hat' ? mike(on ? 'proud' : 'happy', 52, g.id) : mini(g.id)) : svg('gpic gbox', '0 0 24 24', GIFT)));
  });
  return h('ol.route', stops);
}
function calendar(view, move) {
  const taps = new Set(S.data.wallet.taps), first = S.data.wallet.taps[0] || today(), t = today(), y = view.getFullYear(), m = view.getMonth(), n = new Date(y, m + 1, 0).getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7;
  // Every day between the first visit and today is on the way somewhere: studied, or a transfer.
  const kind = i => { const d = today(new Date(y, m, i)); return taps.has(d) ? 'on' : d > first && d < t ? 'xfer' : ''; };
  let studied = 0, transfers = 0;
  const cells = Array.from({ length: n }, (_, k) => {
    const i = k + 1, me = kind(i), prev = kind(i - 1), next = kind(i + 1), isNow = today(new Date(y, m, i)) === t; if (me === 'on') studied++; if (me === 'xfer' && (prev !== 'xfer' || i === 1)) transfers++;
    const join = (a, side) => me && a && (me === 'on' && a === 'on' ? ` ${side}-rail` : ` ${side}-walk`);
    return h('li', { class: me + (join(prev, 'l') || '') + (join(next, 'r') || '') + (isNow ? ' now' : ''), 'aria-current': isNow ? 'date' : null }, h('span', i), me && h('span.sr', me === 'on' ? ', studied' : ', transfer'));
  });
  const nav = (step, label, glyph, ok) => h('button.calnav', { type: 'button', 'aria-label': label, 'data-step': step, disabled: !ok, onclick: () => move(step) }, h('span', { 'aria-hidden': 'true' }, glyph));
  return h('section.panel', h('div.calhead', h('h2', { 'aria-live': 'polite' }, view.toLocaleDateString('en', { month: 'long', year: 'numeric' })), nav(-1, 'Previous month', '‹', today(new Date(y, m, 1)) > first), nav(1, 'Next month', '›', today(new Date(y, m + 1, 1)) <= t)),
    h('div.calweek', { 'aria-hidden': 'true' }, [...'MTWTFSS'].map(d => h('span', d))), h('ol.cal', Array.from({ length: lead }, () => h('li', { 'aria-hidden': 'true' })), cells),
    h('p.calkey', h('span', h('i.k-on'), `${days(studied)} studied`), h('span', h('i.k-x'), transfers === 1 ? '1 transfer ' : `${transfers} transfers `, h('span', { lang: 'ja' }, h('ruby', '乗', h('rt', 'の')), 'り', h('ruby', '換', h('rt', 'か')), 'え'))));
}
export function cardPage() {
  const page = $app().querySelector('.page'); let view = new Date(), news = null, mood = 'happy'; view = new Date(view.getFullYear(), view.getMonth(), 1);
  const using = type => S.settings[type] || { design: 'sky', beep: 'beep-pi' }[type] || 'bare-' + type;
  async function take(x, close) {
    try { const had = S.data.wallet.owned.includes(x.id) || x.price === 0, r = await api('buy', { id: x.id }); S.data.wallet = r.wallet; S.settings = r.settings; mood = x.type === 'hat' ? 'love' : 'happy'; close?.(); syncPill(); render(); page.querySelector(`[data-id="${x.id}"]`)?.focus({ preventScroll: true }); if (!had) toast(`${x.name} is yours! You're using it now.`); }
    catch (e) { toast(e.status ? e.message : 'You need to be online to use the shop. Try again once you\'re connected.'); }
  }
  // Something not owned yet opens at full size first, so nobody spends points by brushing the screen.
  function look(x) {
    const need = x.days ? x.days - streak() : x.price - S.data.wallet.points, word = x.days ? `A gift for studying ${days(x.days)}. Only ${days(Math.max(0, need))} to go, and there's no rush.` : need > 0 ? `${x.price} points. You need ${need} more, which is about ${Math.ceil(need / EARN.answer)} answers.` : `${x.price} points. You have ${S.data.wallet.points.toLocaleString()}.`;
    let close; const buy = !x.days && need <= 0 && h('button.btn.main.wide', { onclick: () => take(x, close) }, `Get it for ${x.price} points`);
    const show = x.type === 'design' ? tilted(icCard(x.id)) : x.type === 'case' || x.type === 'charm' ? tilted(icCard(undefined, undefined, 'happy', { ...S.settings, [x.type]: x.id })) : goodPic(x, 'cl-big', true);
    close = sheet(x.name, h('h2', x.name), show, x.type === 'beep' && h('button.btn.wide', { onclick: () => beep(x.id) }, 'Hear it'), h('p.look', x.earn ? [costLine(x), '. There\'s no time limit.'] : word), !x.earn && buy);
  }
  const shelf = (type, title) => h('section', h('h2', title), h('div', { class: 'shelf shelf-' + type }, SHOP.filter(x => x.type === type).map(x => {
    const own = x.price === 0 || S.data.wallet.owned.includes(x.id), on = using(type) === x.id;
    return h('button.good', { type: 'button', 'data-id': x.id, 'aria-pressed': String(on), onclick: () => { if (own && type === 'beep') beep(x.id); return on ? null : own ? take(x) : look(x); } },
      type === 'design' ? mini(x.id) : goodPic(x, 'cl-slot'), h('strong', x.name), h('small', on ? 'In use' : own ? 'Use this' : x.days ? `Gift at ${x.days} days` : x.earn ? costLine(x) : x.price.toLocaleString('en') + ' pt'));
  })));
  function gate() {
    const done = tapped(), c = icCard(undefined, undefined, mood), read = h('span.rd-big', done ? { lang: 'ja' } : null, done ? '済' : `+${EARN.tap}`), line = h('span', { role: 'status' }, done ? 'You\'ve tapped in today' : 'Drag your card to the reader');
    const box = h('div', { class: 'gate' + (done ? ' lit' : '') }, h('div.reader', h('div.rd-screen', line, read), h('div.rd-pad', svg('', '0 0 24 24', WAVES))), h('div.beep', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), c);
    const reader = box.querySelector('.reader'); tilt(box, c);
    if (done) {
      let off = 0; const again = () => { clearTimeout(off); sfx('already'); navigator.vibrate?.([15, 60, 15]); line.textContent = ''; box.classList.remove('again'); void box.offsetWidth; box.classList.add('again'); requestAnimationFrame(() => { line.textContent = 'Already scanned today'; }); off = setTimeout(() => { box.classList.remove('again'); line.textContent = 'You\'ve tapped in today'; }, 2600); };
      draggable(c, reader, again); c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'Your card. Scan it again'); c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); again(); } });
      return [box, h('p.lead', { tabindex: -1 }, news || 'You\'ve tapped in today.'), news && h('a.btn.main.wide', { href: '#/' }, 'Go to the map')];
    }
    let busy = false;
    const go = async held => {
      if (busy) return; busy = true; btn.disabled = true; const w0 = S.data.wallet, n0 = streak();
      if (!held) box.classList.add('go'); const [ok] = await Promise.all([tapIn(), wait(still() || held ? 0 : 300)]);
      if (!ok) { box.classList.remove('go'); btn.disabled = false; busy = false; return; }
      const w = S.data.wallet, got = w.points - w0.points, stop = MILESTONES.find(m => m.days > n0 && m.days <= streak()), gift = stop?.gift && thing(stop.gift);
      navigator.vibrate?.(25); box.classList.add('lit', 'beeping'); mood = stop ? 'proud' : 'conductor'; if (gateBits(S.settings.gate)) { const fx = h('div.gate-fx', { 'aria-hidden': 'true' }); fx.innerHTML = gateBits(S.settings.gate); box.append(fx); } c.querySelector('.ic-cat').replaceChildren(mike(mood, 88)); line.textContent = 'Beep! Have a good trip.'; read.textContent = `+${got}`; countUp(w0.points, w.points, [c.querySelector('.ic-pts')]); syncPill(); setTimeout(() => speak('いってらっしゃい'), 450);
      news = stop ? `${stop.name}! +${stop.points} pt${gift ? `, and the ${gift.name} is yours. Find it in the shop below.` : ' for reaching this stop.'}` : `+${got} points on your card. You've studied for ${days(streak())} now.`;
      await wait(still() ? 900 : 950); box.classList.remove('go'); await wait(still() ? 0 : gateBits(S.settings.gate) ? 1300 : 650);
      const mine = document.activeElement === btn || [page, document.body].includes(document.activeElement); render(); if (mine && page.isConnected) page.querySelector('.lead')?.focus({ preventScroll: true });
    };
    const btn = h('button.btn.quiet.wide', { onclick: () => go(false) }, 'Tap in without dragging'), away = gap(); draggable(c, reader, go); c.classList.add('ready');
    return [box, away > 0 ? h('p.lead', 'Welcome back! All your points and days are still here.') : null, btn];
  }
  const cal = () => calendar(view, step => { view = new Date(view.getFullYear(), view.getMonth() + step, 1); const old = page.querySelector('.calhead').parentNode, fresh = cal(); old.replaceWith(fresh); const b = fresh.querySelector(`[data-step="${step}"]`); (b.disabled ? fresh.querySelector('.calnav:not(:disabled)') : b)?.focus({ preventScroll: true }); });
  function render() {
    const n = streak(), [box, ...below] = gate();
    page.replaceChildren(h('h1', 'IC card'), h('div.cardrow', box, h('div.cardside', below, goalRing(false), h('ul.earn', [[EARN.answer, 'Every answer, right or wrong'], [EARN.journey, 'A new story or side quest'], [EARN.ending, 'A new ending in an animated quest'], [EARN.exam, 'A JLPT practice test']].map(([p, t]) => h('li', h('b', `+${p}`), h('span', t)))), h('p.muted', 'Points are earned by studying, never bought. They don\'t expire, and you don\'t lose anything for taking a day off.'), bookLink(), h('a.btn.wide', { href: '#/play/l-tap' }, 'New to IC cards? See how one works'))),
      h('section.panel', h('h2', `${days(n)} of study`), h('p.muted', 'This number only ever goes up. If you take a break, that\'s just a transfer (', h('span', { lang: 'ja' }, h('ruby', '乗', h('rt', 'の')), 'り', h('ruby', '換', h('rt', 'か')), 'え'), '), and we\'ll be here when you get back.'), giftLine()),
      cal(), shelf('design', 'Card designs'), shelf('case', 'Cases'), shelf('charm', 'Charms'), shelf('beep', 'The sound it makes'), shelf('gate', 'As you go through the gate'),
      h('section.panel.card-more', mike('wave', 104), h('div', h('h2', 'More for your points'), h('p', h('a', { href: '#/room/wear' }, 'Mike\'s wardrobe'), ' has hats, clothes, glasses, scarves and bags. ', h('a', { href: '#/room/things' }, 'The collection'), ' has everything else, for My Room and the station.'))));
  }
  render();
}
