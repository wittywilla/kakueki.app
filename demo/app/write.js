// Unlimited writing practice. Help fades for each character as it is repeated, and the last stage is marked strictly.
import { h, fill, go, S, api, card, shuffle, pick, now, dayId, toast, sayBtn, say } from './core.js';
import { arena } from './games.js';
import { pathPoints, resample, judge, mark, explain, explainAll, advance, describe, choicesFor, STAGES, MASTERED, BOX } from './strokes.js';
import { mike } from './mascot.js';
const SETS = [['hiragana', 'Hiragana', 'あ'], ['katakana', 'Katakana', 'ア'], ...['N5', 'N4', 'N3', 'N2', 'N1'].map(l => [l, l + ' kanji', l])];
const cache = new Map();
const load = async set => { if (!cache.has(set)) { const r = await fetch(`/strokes/${set}.json`); if (r.status === 404) return null; if (!r.ok) throw new Error('unavailable'); cache.set(set, await r.json()); } return cache.get(set); };
const inSet = set => S.content.items.filter(i => (i.kind === 'kana' ? i.script : i.kind === 'kanji' && i.level) === set && [...i.char].length === 1);

// ---- Progress, kept on the device until the server has it ----
const key = () => 'kk-writing-' + (S.user?.name || '').toLowerCase();
const waiting = () => { try { return JSON.parse(localStorage.getItem(key())) || {}; } catch { return {}; } };
const keep = w => { try { localStorage.setItem(key(), JSON.stringify(w)); } catch {} };
const state = id => waiting()[id] || S.data.writing?.[id] || { stage: 0, clean: 0, tries: 0 };
const mastered = id => { const s = state(id); return s.stage === 3 && s.clean >= MASTERED; };
let busy = false;
async function sync() {
  const w = waiting(), rows = Object.entries(w).map(([item, s]) => ({ item, ...s })); if (busy || !rows.length) return; busy = true;
  try {
    const r = await api('writing', { rows, day: dayId() }), left = waiting(); S.data.writing ??= {};
    for (const { item, ...s } of rows) { S.data.writing[item] = s; if (left[item]?.ts === s.ts) delete left[item]; } keep(left); S.data.wallet = r.wallet;
  } catch (e) { if (e.status) toast(e.message); } finally { busy = false; }
}
const save = (id, s) => { keep({ ...waiting(), [id]: { ...s, ts: now() } }); sync(); };
addEventListener('online', () => S.user && sync());

// ---- Choosing what to write ----
let choice = { set: 'hiragana', which: 'all', help: 'fade', how: 'draw' };
const badge = id => (mastered(id) ? 4 : state(id).tries ? state(id).stage : -1);
const BADGE = { '-1': 'new', 0: STAGES[0], 1: STAGES[1], 2: STAGES[2], 3: STAGES[3], 4: 'mastered' };
const seg = (label, options, k, redraw) => h('fieldset.seg', h('legend', label), h('div', options.map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(choice[k] === v), onclick: () => { choice[k] = v; redraw(); } }, t))));
export async function writePage(page) {
  sync(); const box = h('div'), head = h('header.phero', h('div', h('h1', 'Writing practice'), h('p.muted', 'Practise as much as you like. Mike will guide your hand at first, then let you go it alone.')), mike('happy', 104));
  fill(page, h('a.backlink', { href: '#/games' }, 'Games'), head, box);
  const draw = async () => {
    let data; try { data = await load(choice.set); } catch { return fill(box, h('p.panel', 'You need to be online the first time you practise writing. Try again once you\'re connected.')); }
    if (!data) return fill(box, h('div.panel', h('h2', 'One more thing to install'), h('p', 'To check your writing, Kakueki needs to know each character\'s stroke order. That comes from KanjiVG, which is free. The README shows you how to add it.')));
    const all = inSet(choice.set).filter(i => data.strokes[i.char]), pool = choice.which === 'mine' ? all.filter(i => card(i.id)) : all, n = all.filter(i => mastered(i.id)).length;
    fill(box, h('div.panel.form', seg('Characters', SETS.map(([v, t]) => [v, t]), 'set', draw), seg('Include', [['all', 'All of them'], ['mine', 'Only ones I\'ve learned']], 'which', draw), seg('How to answer', [['draw', 'Draw'], ['tap', 'Pick the next stroke']], 'how', draw), choice.how === 'tap' ? h('p.muted', 'No drawing needed. You\'ll learn the stroke order by picking each stroke in turn. This doesn\'t count towards writing from memory.') : seg('Help', [['fade', 'Less as I get better'], ['strict', 'None. Be strict!']], 'help', draw),
      h('p.muted', { role: 'status' }, pool.length ? `You can write ${n} of ${all.length} from memory` : 'You haven\'t learned any of these yet. Pick "All of them" if you\'d like to start anyway.'), h('button.btn.main.wide', { disabled: !pool.length, onclick: () => begin(pool, data) }, 'Start writing')),
      h('section', h('h2', 'Or pick just one'), h('p.muted', 'The bar fills up as you need less help. When it\'s full and green, you\'ve got it.'), h('div.glyphs', pool.map(i => h('button.glyph', { type: 'button', 'data-stage': badge(i.id), 'aria-label': `${i.char}, ${i.romaji || i.en}, ${BADGE[badge(i.id)]}`, onclick: () => begin([i], data) }, h('b', { lang: 'ja' }, i.char), h('i', { 'aria-hidden': 'true' }))))),
      h('p.muted.credit', 'Stroke data: ', h('a', { href: data.credit.url, target: '_blank', rel: 'noopener' }, data.credit.name), ` © ${data.credit.by}, `, h('a', { href: data.credit.licenceUrl, target: '_blank', rel: 'noopener' }, data.credit.licence), `. ${data.credit.changes}.`));
  };
  draw();
}
// A few characters rotate at a time. Mastering one brings in the next, and old ones return now and then.
export function rotation(pool, isDone, { size = 5, rnd = Math.random } = {}) {
  let last; const active = [];
  return () => {
    for (let i = active.length; i--;) if (isDone(active[i])) active.splice(i, 1);
    for (const c of pool) { if (active.length >= size) break; if (!active.includes(c) && !isDone(c)) active.push(c); }
    const old = pool.filter(isDone), from = !active.length || (old.length && rnd() < .15) ? old : active, open = from.filter(c => c !== last), list = open.length ? open : pool.filter(c => c !== last);
    return (last = list.length ? list[rnd() * list.length | 0] : pool[0]);
  };
}
const NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs, ...kids) => { const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs || {})) if (v !== null && v !== undefined) el.setAttribute(k, v); el.append(...kids); return el; };
const line = pts => pts.length < 2 ? `M${pts[0]}l.01,0` : 'M' + pts.map(p => p.map(v => v.toFixed(1)).join()).join('L');

const begin = (pool, data) => (choice.how === 'tap' ? pickStrokes : practise)(pool, data);
// The same stroke order, without drawing. Works with a keyboard, a switch or a screen reader.
function pickStrokes(pool, data) {
  const g = arena('Stroke order', '#/write'), next = rotation(pool, () => false); let done = 0; g.score('0');
  const round = item => {
    if (!g.live) return;
    const paths = data.strokes[item.char], model = paths.map(d => resample(pathPoints(d))); let i = 0, slips = 0;
    const guide = s('g'), pad = s('svg', { viewBox: `0 0 ${BOX} ${BOX}`, class: 'pad', role: 'img' }, s('path', { class: 'cross', d: 'M54.5,0V109M0,54.5H109' }), guide);
    const msg = h('div.verdict', { role: 'status' }), count = h('p.muted'), opts = h('div.strokepick'), foot = h('div.row', sayBtn(say(item)));
    const arrow = p => { const [x, y] = p.at(-1), [u, v] = p.at(-5), a = Math.atan2(y - v, x - u), w = t => `${(x - 11 * Math.cos(a + t)).toFixed(1)},${(y - 11 * Math.sin(a + t)).toFixed(1)}`; return s('path', { class: 'tip', d: `M${w(.5)}L${x.toFixed(1)},${y.toFixed(1)}L${w(-.5)}` }); };
    const show = () => {
      guide.replaceChildren(...paths.slice(0, i).map(d => s('path', { class: 'ink', d }))); pad.setAttribute('aria-label', `${item.char}, ${i} of ${paths.length} strokes in place`); count.textContent = i < paths.length ? `Which stroke comes next? (${i + 1} of ${paths.length})` : '';
      if (i === paths.length) {
        g.keys = null; g.score(String(++done)); opts.replaceChildren(); fill(msg, h('strong.good', slips ? 'Finished' : 'きれい！'), h('p', slips ? `You got there with ${slips} slip${slips === 1 ? '' : 's'}.` : 'You got every stroke in the right order.'));
        fill(foot, h('button.btn.quiet', { onclick: () => round(item) }, 'Same again'), h('button.btn.main', { onclick: () => round(next()) }, 'Next')); foot.lastChild.focus({ preventScroll: true }); return;
      }
      const list = choicesFor(model, i), bs = list.map((o, n) => { const p = o.back ? [...model[o.stroke]].reverse() : model[o.stroke]; return h('button.opt', { 'aria-label': `${n + 1}. ${describe(p)}`, onclick: e => choose(o, e.currentTarget) }, s('svg', { viewBox: `0 0 ${BOX} ${BOX}`, class: 'pad', 'aria-hidden': 'true' }, ...paths.slice(0, i).map(d => s('path', { class: 'ghost', d })), s('path', { class: 'model', d: line(p) }), arrow(p), s('circle', { class: 'dot', cx: p[0][0], cy: p[0][1], r: 5 }))); });
      fill(opts, ...bs); g.keys = n => bs[n - 1]?.click();
    };
    const choose = (o, b) => {
      if (o.stroke === i && !o.back) { i++; fill(msg); show(); if (i < paths.length) opts.firstChild.focus({ preventScroll: true }); return; }
      slips++; b.disabled = true; b.classList.add('no'); [...opts.children].find(x => !x.disabled)?.focus({ preventScroll: true });
      fill(msg, h('strong.bad', o.back ? 'That\'s the right stroke, but it goes the other way.' : 'Not that one yet. It comes later.'));
    };
    fill(g.stage, h('div.q', h('p.kicker', 'Stroke order'), h('h1.qtitle', `Write "${item.kind === 'kanji' ? item.en : item.romaji}"`), pad, count, opts)); fill(g.foot, msg, foot); show();
  };
  round(next());
}
function practise(pool, data) {
  const g = arena('Writing practice', '#/write'), strict = choice.help === 'strict', next = rotation(pool, i => mastered(i.id)); let done = 0; g.score('0');
  const round = (item, forced) => {
    if (!g.live) return;
    const st = state(item.id), stage = strict ? 3 : forced ?? st.stage, paths = data.strokes[item.char], model = paths.map(d => resample(pathPoints(d))), kanji = item.kind === 'kanji';
    const drawn = []; let slips = 0, cur = null, over = false, ink;
    const guide = s('g'), layer = s('g'), pad = s('svg', { viewBox: `0 0 ${BOX} ${BOX}`, class: 'pad', role: 'img', 'aria-label': stage === 3 ? 'Blank writing square' : `Writing square for ${item.char}` }, s('path', { class: 'cross', d: 'M54.5,0V109M0,54.5H109' }), guide, layer);
    const msg = h('div.verdict', { role: 'status' }), count = h('p.muted'), foot = h('div.row');
    const number = (i, cls = 'num') => { const [x, y] = model[i][0], [x2, y2] = model[i][3], len = Math.hypot(x2 - x, y2 - y) || 1; return s('text', { class: cls, x: Math.max(4, Math.min(105, x - (x2 - x) / len * 6)), y: Math.max(7, Math.min(107, y - (y2 - y) / len * 6 + 2.5)) }, String(i + 1)); };
    const help = () => {
      const i = drawn.length; guide.replaceChildren(); if (over) return;
      if (stage <= 1) paths.forEach((d, j) => j >= i && guide.append(s('path', { class: 'ghost', d })));
      if (i >= paths.length) return;
      if (stage === 0) guide.append(s('path', { class: 'lead', d: paths[i], pathLength: 1 }), number(i));
      if (stage === 0 || stage === 2) guide.append(s('circle', { class: 'dot', cx: model[i][0][0], cy: model[i][0][1], r: 3.6 }));
    };
    const status = () => { count.textContent = stage === 3 ? `${drawn.length} drawn` : `Stroke ${Math.min(drawn.length + 1, paths.length)} of ${paths.length}`; };
    const stroke = (pts, cls = 'ink') => s('path', { class: cls, d: line(pts) });
    const note = (title, text, cls = '') => fill(msg, h('strong', { class: cls }, title), text && h('p', text));
    const finish = result => {
      over = true; const after = advance({ ...st, stage }, result.slips); if (stage === 3 && result.slips) after.stage = Math.min(after.stage, st.stage); // Trying strict marking early never takes help away.
      save(item.id, after);
      g.score(String(++done)); help(); result.show?.();
      const up = after.stage > stage, won = stage === 3 && !result.slips, m = won && after.clean >= MASTERED;
      if (won) note(m ? 'きれい！ Mastered' : 'きれい！', m ? `That's ${after.clean} perfect in a row, all from memory.` : 'Every stroke was right. One more like that and you\'ve got it.', 'good');
      else if (stage < 3) note(result.slips ? 'Finished' : 'きれい！', result.slips ? `${result.slips} slip${result.slips === 1 ? '' : 's'}. ${after.stage < stage ? "You'll get a bit more help next time." : "Let's try it once more with the same help."}` : up ? `Next time: ${STAGES[after.stage].toLowerCase()}.` : '', result.slips ? '' : 'good');
      fill(foot, h('button.btn.quiet', { onclick: () => round(item) }, 'Same again'), h('button.btn.main', { onclick: () => round(next()) }, 'Next')); foot.lastChild.focus({ preventScroll: true });
    };
    const check = () => {
      if (!drawn.length) return note('Draw it first');
      const r = mark(drawn, model), bad = new Set(r.faults.filter(f => f.at !== undefined).map(f => f.at));
      if (!r.ok) note('Not yet', explainAll(r.faults), 'bad');
      finish({ slips: r.ok ? 0 : 1, show: () => { pad.append(guide); layer.replaceChildren(...drawn.map((p, i) => stroke(p, 'ink' + (bad.has(i) ? ' wrong' : r.ok ? ' fine' : ' pale')))); if (!r.ok) { paths.forEach((d, i) => guide.append(s('path', { class: 'model', d }), number(i))); } } });
    };
    const end = () => {
      if (!cur) return; const pts = cur; cur = null; ink.remove(); if (over) return;
      if (stage === 3) { drawn.push(pts); layer.append(stroke(pts)); status(); if (drawn.length === paths.length) check(); return; }
      const i = drawn.length, r = judge(resample(pts), model, i, { tol: stage === 2 ? 14 : 18 });
      if (r.ok) { drawn.push(pts); layer.append(stroke(pts)); fill(msg); help(); status(); if (drawn.length === paths.length) finish({ slips }); return; }
      slips++; const miss = stroke(pts, 'ink wrong gone'); layer.append(miss); g.after(() => miss.remove(), 700); note('Try that stroke again', explain({ ...r, at: i }), 'bad');
      if (stage === 2 && slips >= 2) guide.append(s('path', { class: 'lead', d: paths[i], pathLength: 1 }));
    };
    const at = e => { const r = pad.getBoundingClientRect(); return [(e.clientX - r.left) * BOX / r.width, (e.clientY - r.top) * BOX / r.height]; };
    pad.addEventListener('pointerdown', e => { if (over || cur || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch {} cur = [at(e)]; layer.append(ink = stroke(cur)); });
    pad.addEventListener('pointermove', e => { if (!cur) return; for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) cur.push(at(x)); ink.setAttribute('d', line(cur)); });
    pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', () => { if (cur) { cur = null; ink.remove(); } });
    const clue = kanji ? h('p.muted', { lang: 'ja' }, [...item.kun, ...item.on].slice(0, 4).join('、')) : h('p.muted', `${item.script}, ${item.row} row`);
    if (stage === 3) fill(foot, h('button.btn.quiet', { onclick: () => { if (over) return; drawn.pop(); layer.lastChild?.remove(); status(); } }, 'Undo'), !strict && h('button.btn.quiet', { onclick: () => round(item, 1) }, 'Show me'), h('button.btn.main', { onclick: check }, 'Check'));
    else fill(foot, sayBtn(say(item)), h('span.muted', 'Draw on the square'));
    fill(g.stage, h('div.q', h('p.kicker', STAGES[stage]), h('h1.qtitle', kanji ? `Write "${item.en}"` : `Write "${item.romaji}"`), clue, pad, count)); fill(g.foot, msg, foot); help(); status();
  };
  round(next());
}
