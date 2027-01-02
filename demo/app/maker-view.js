// The preview beside the editor. It's a page of its own, so the app's real lesson code can run there without touching anyone's progress.
import { h, S, setting, muted } from './core.js';

// The styles come from the learning app's own page, because the server's pages look different and a preview has to look like the real thing.
let sheets = null; const LINK = /<link rel="stylesheet" href="[^"]+">/g, styles = () => (sheets ??= fetch('/').then(r => (r.ok ? r.text() : '')).catch(() => '').then(t => { const l = t.match(LINK); if (l) return l.join(''); sheets = null; return [...document.querySelectorAll('link[rel=stylesheet]')].map(x => x.outerHTML).join(''); }));
export function preview(leave) {
  const el = h('iframe.mk-frame', { title: 'Preview: what a learner sees', src: 'about:blank' }); let ready, win = null, last = ''; const up = new Promise(r => (ready = r));
  // Written by hand, because a page with an address of its own isn't allowed inside another one.
  const start = css => { const d = el.contentDocument; if (!d || win === el.contentWindow && d.getElementById('app')) return; win = el.contentWindow; win.kkReady = ready; d.open(); d.write(`<!DOCTYPE html><html lang="en" data-theme="${setting('theme')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Preview</title><script src="/older.js"></script>${css}</head><body class="mk-inner"><div id="app"></div><div id="sheet-root"></div><div id="toast" role="status" aria-live="polite"></div><script type="module" src="/maker-stage.js"></script></body></html>`); d.close(); win.kkReady = ready; };
  // what: { view: 'item' | 'lesson' | 'talk' | 'story' | 'line' | 'none', … }, made: what the lesson adds to the course.
  async function show(what, made = {}, { live = false, force = false } = {}) {
    const m = { items: [], talks: [], journeys: [], ...made }, now = JSON.stringify([what, m, live]); if (now === last && !force) return; last = now; const css = await styles(); if (now !== last || !el.isConnected) return; start(css); await up; if (now !== last || !el.contentWindow?.kkShow) return;
    if (live) el.contentWindow.focus(); await el.contentWindow.kkShow({ content: S.content, data: JSON.stringify({ ...S.data, cards: [], reviews: [] }), settings: S.settings, cards: [...S.cards], made: m, what, live, muted: muted(), theme: setting('theme'), leave });
  }
  return { el, show, stop: () => { last = ''; show({ view: 'none' }); } };
}

// What a lesson would add to the course, worked out here so the preview never waits for the server.
const has = (v, ...ks) => ks.every(k => v[k]), cut = (list, n) => Array.from({ length: n }, (_, i) => list.slice(Math.floor(i * list.length / n), Math.floor((i + 1) * list.length / n)));
export const wordId = (d, n) => `v:${d.get(n, 'word')}:${d.get(n, 'kana')}`;
export function examplesOf(d, e) { return { examples: e.kids.filter(x => x.type === 'ex').map(x => ({ jp: d.get(x, 'jp'), en: d.get(x, 'en') })).filter(x => has(x, 'jp', 'en')), note: e.kids.filter(x => x.type === 'note').map(x => d.get(x, 'text'))[0] || '' }; }
export function itemOf(d, n, level, course = S.items) {
  const g = k => d.get(n, k);
  if (n.type === 'word' || n.type === 'entry') { const id = `v:${g('word')}:${g('kana')}`, had = course.get(id), i = { kind: 'vocab', level, pos: 'n', ...had, id, word: g('word'), kana: g('kana') }; if (n.type === 'word') Object.assign(i, { pos: g('pos') || 'n', en: g('en') }); const e = n.type === 'entry' ? n : d.all.find(x => x.type === 'entry' && d.get(x, 'word') === i.word && d.get(x, 'kana') === i.kana); if (e) { const x = examplesOf(d, e); if (x.examples.length) i.examples = d.kind === 'own' ? [...x.examples, ...(had?.examples || []).filter(a => !x.examples.some(b => a.jp === b.jp))] : x.examples; if (x.note) i.note = x.note; } return has(i, 'word', 'kana', 'en') ? i : null; }
  if (n.type === 'point') { const ex = n.kids.filter(x => x.type === 'gap').map(x => ({ jp: d.get(x, 'jp'), en: d.get(x, 'en'), wrong: d.list(x, 'wrong') })).filter(x => /\{[^{}]+\}/.test(x.jp) && x.en && x.wrong.length > 2 && x.wrong.every(Boolean)); return g('title') && g('en') && ex.length ? { id: `g:${level}:${g('title')}`, kind: 'grammar', level, title: g('title'), en: g('en'), body: n.kids.filter(x => x.type === 'body').map(x => d.get(x, 'text')).join(' '), examples: ex } : null; }
  if (n.type === 'kanji') return g('char') && g('en') ? { id: 'k:' + g('char'), kind: 'kanji', level, char: g('char'), on: g('on') ? g('on').split(',') : [], kun: g('kun') ? g('kun').split(',') : [], en: g('en'), strokes: +g('strokes') || 1 } : null;
  if (n.type === 'phrase') return g('phrase') && g('en') ? { id: `p:${level}:${g('phrase')}`, kind: 'phrase', level, phrase: g('phrase'), kana: g('kana'), plain: g('plain'), en: g('en'), register: g('register'), note: g('note') } : null; return null;
}
export function talkOf(d, n) {
  const t = { id: d.get(n, 'id') || 'own-preview', level: (d.get(n, 'stop') || d.get(n, 'level') || 'N5').split('/')[0], stop: d.get(n, 'stop'), title: d.get(n, 'title'), en: d.get(n, 'en'), goal: d.get(n, 'goal'), scene: d.get(n, 'scene') || 'home-room', lines: [], ask: [], also: [] };
  for (const x of n.kids) { const g = k => d.get(x, k); if (x.type === 'say' && g('jp') && g('en')) { const l = { who: g('who'), jp: g('jp'), en: g('en') }; for (const y of x.kids) { const v = k => d.get(y, k); if (y.type === 'wrong' && v('jp') && v('en')) (l.wrong ||= []).push({ jp: v('jp'), en: v('en'), why: v('why') }); if (y.type === 'or' && v('jp')) (l.or ||= []).push(v('jp')); if (y.type === 'key' && v('jp')) (l.key ||= []).push({ jp: v('jp'), tip: v('en') }); } t.lines.push(l); } else if (x.type === 'quiz' && g('q') && g('right') && d.list(x, 'wrong').filter(Boolean).length > 1) t.ask.push({ q: g('q'), right: g('right'), wrong: d.list(x, 'wrong').filter(Boolean) }); else if (x.type === 'also' && g('jp') && g('en')) t.also.push({ to: g('to'), jp: g('jp'), en: g('en') }); else if (x.type === 'role') (t.roles ||= {})[g('who')] = g('en'); else if (x.type === 'about') t.note = g('text'); }
  return t.title && t.en && t.lines.length && t.ask.length && t.lines.some(l => l.who === 'ミケ') ? t : null;
}
export function storyOf(d, n) {
  const g = k => d.get(n, k), j = { id: g('id') || 'own-preview', kind: g('kind') || 'story', title: g('title'), kana: g('kana'), en: g('en'), level: +g('level') || 1, place: g('place'), next: null, scenes: {}, order: [] }; let last = null;
  for (const p of n.kids.filter(x => x.type === 'part')) { const s = { steps: [] }, name = d.get(p, 'name'); if (last && !last.steps.some(x => x.go || x.choices)) last.steps.push({ go: name }); for (const x of p.kids) { const v = k => d.get(x, k); if (x.type === 'say' && v('jp')) s.steps.push({ who: v('who'), jp: v('jp'), en: v('en') }); if (x.type === 'go') s.steps.push({ go: v('to') }); if (x.type === 'ask') { const c = x.kids.filter(y => y.type === 'reply').map(y => Object.fromEntries(['jp', 'en', 'go', 'grade', 'note'].map(k => [k, d.get(y, k)]))).filter(y => y.jp && y.en); if (c.length > 1) s.steps.push({ ask: v('text') || '…', choices: c }); } } j.scenes[name] = last = s; j.order.push(name); }
  const ok = x => Object.hasOwn(j.scenes, x); for (const s of Object.values(j.scenes)) s.steps = s.steps.filter(x => !x.go || ok(x.go)).map(x => (x.choices ? { ...x, choices: x.choices.map(c => ({ ...c, go: ok(c.go) ? c.go : j.order.at(-1) })) } : x)); return j.title && j.order.length && Object.values(j.scenes).some(s => s.steps.some(x => x.jp)) ? j : null;
}
export function lessonOf(d) {
  const level = d.head('level')[0] || 'N5', [name = '', jp = '', romaji = ''] = d.head('stop'), id = d.head('id')[0], take = (part, t, f) => (d.part(part)?.kids || []).filter(n => n.type === t).map(n => f(d, n, level)).filter(Boolean), v = take('words', 'word', itemOf), g = take('grammar', 'point', itemOf), n = Math.max(1, Math.round((v.length + g.length) / 7)), a = cut(v, n), b = cut(g, n), lessons = a.map((x, k) => [...x, ...b[k]].map(i => i.id));
  return { items: [...v, ...g], stop: { id: `${level}-${id}`, line: level, name: name || 'Your stop', jp: jp || '駅', romaji, items: lessons.flat(), lessons, own: id }, talks: take('talk', 'talk', talkOf), journeys: take('story', 'story', storyOf) };
}
