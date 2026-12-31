// Reads the four-panel manga: ink drawings, speech bubbles, and Japanese that can be tapped.
import { h, fill, go, S, $app, api, card, record, known, jp, speak, hush, sayBtn, sheet, toast, dayId, shuffle, helpAt, muted, speaker } from './core.js';
import { plain, parseTokens } from './text.js';
import { MANGA, SFX } from './manga-data.js';
import { MANGA_WORDS } from './manga-words.js';
import { ROLE } from './cast.js';
import { draw, heads, settle } from './manga-art.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
const NAMES = { ハル: 'Haru', ミケ: 'Mike', メイ: 'Mei', 店員: 'the clerk', 部長: 'the boss', 編集者: 'the editor', 電話: 'the voice on the phone' };
const isRead = m => !!S.data.scenes?.[m.id];
export const mangaTiles = () => ['N5', 'N4', 'N3', 'N2', 'N1'].map(l => h('section', h('h2', l), h('div.mtiles', MANGA.filter(m => m.level === l).map(m => { const art = h('span.mthumb'); art.innerHTML = draw(m.panels.at(-1), true); return h('a.mtile', { href: '#/manga/' + m.id }, art, h('strong', { lang: 'ja' }, plain(m.title)), h('span', m.en), h('small', m.pick ? `${Object.keys(S.data.scenes?.[m.id] || {}).length} of ${m.pick.options.length} endings` : isRead(m) ? 'Read' : 'Four panels')); }))));
export function readManga(id) {
  const m = MANGA.find(x => x.id === id), app = $app(); if (!m) return void go('#/library/manga');
  const like = MANGA.filter(x => x.level === m.level), mode = helpAt(like.indexOf(m), like.length), queue = [];
  const words = new Map(); let en = false, up = !['N5', 'N4'].includes(m.level); try { const v = localStorage.getItem('kk-tate'); if (v) up = v === '1'; } catch {}
  document.body.classList.add('playing'); const quit = () => { run = 0; hush(); document.body.classList.remove('playing'); removeEventListener('hashchange', quit); }; setTimeout(() => location.hash === '#/manga/' + id && addEventListener('hashchange', quit));
  const tap = info => { const i = info.item, c = i && card(i.id), close = sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), h('p.cue', info.en), sayBtn(info.word), i && !c && h('button.btn.main.wide', { onclick: () => { record([{ item: i.id, skill: 'recognise', rating: 1, source: 'story' }]); toast(`${info.word} is now in your reviews.`); close(); } }, 'Add to my reviews')); speak(info.word); };
  const J = src => { for (const t of parseTokens(src)) if (!t.punct && !t.gloss) { const v = S.byWord.get(t.lemma); if (v) words.set(v.id, v); } return jp(src, { tap, more: t => MANGA_WORDS[t.surface] && { word: t.surface, kana: t.kana, en: MANGA_WORDS[t.surface] } }); };
  const watch = [];
  const say = (el, who, text) => speak(plain(text), { role: ROLE[who], el, mode });
  const listen = h('button.btn', { onclick: () => (run ? stop() : play()) }), listenBtn = () => { listen.textContent = run ? 'Stop' : 'Read it to me'; };
  let run = 0; const stop = () => { run = 0; hush(); listenBtn(); };
  async function play(from = 0) {
    if (muted()) return toast('Sound is off. You can turn it on in Settings.');
    const me = run = Date.now(); listenBtn();
    for (const [el, who, text] of queue.slice(from)) { if (run !== me || !el.isConnected) return; el.closest('.koma').scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); await say(el, who, text); if (run === me) await new Promise(r => setTimeout(r, 250)); }
    if (run === me) { run = 0; listenBtn(); }
  }
  listenBtn();
  const panel = (x, n) => {
    const art = h('div.mart', x.alt && { role: 'img', 'aria-label': x.alt }); art.innerHTML = draw(x);
    // Bubbles that would cover a face get their own space above it.
    const spoken = x.say.filter(l => l[0] !== 'box').length, faces = heads(x), first = x.say[0][0] === 'box', more = x.say.length > 1;
    const crowded = (x.who || []).some(w => w[1] > 120 || (w[3]?.k || 1) > 1.2), cls = (spoken > 1 ? '.two' : '') + (crowded || !spoken ? '.crowd' : '') + (more && first ? '.top-note' : '') + (more && !first && x.say.at(-1)[0] === 'box' ? '.foot-note' : '') + (more ? '' : '.solo');
    const room = Math.max(...faces.map(f => 200 - f.top)) / 340 * 100 + 2;
    const fx = x.sfx && h('button.msfx', { lang: 'ja', style: `rotate:${x.sfx[3]}deg;font-size:${x.sfx[4]}rem`, 'aria-label': `Sound word ${x.sfx[0]}`, onclick: () => sheet(x.sfx[0], h('div.big', { lang: 'ja' }, x.sfx[0]), h('p.cue', SFX[x.sfx[0]]), h('p.muted', 'You\'ll see words like this all over manga, and people use them when they talk, too.')) }, x.sfx[0]);
    const lines = x.say.map(([side, who, text, , kind]) => { const b = h(`div.bub.${side}.${side === 'box' ? 'narr' : kind || 'talk'}`, { role: 'group', 'aria-label': who || 'Narration', onclick: e => { if (!e.target.closest('.word')) { run = 0; listenBtn(); say(b, who, text); } } }, J(text), h('button.bsay', { type: 'button', 'aria-label': who ? `Hear what ${NAMES[who] || who} says` : 'Hear the narration' }, speaker())); queue.push([b, who, text]); return b; });
    const talk = x.say.map(([, who, text, english]) => h('li', sayBtn(plain(text), 'Play audio', () => ({ role: ROLE[who] })), h('span', who && h('b', { lang: 'ja' }, who + ' '), english)));
    let frame; const out = h('section.koma', { 'aria-label': `Panel ${n + 1}` }, frame = h('div.frame' + cls, { style: `--room:${room.toFixed(1)}%` }, art, fx, lines), h('ul.gloss', { hidden: !en }, talk));
    if (fx) watch.push([frame, () => settle(frame, fx, x, faces)]);
    return out;
  };
  const page = h('main.page.manga' + (up ? '.tate' : ''), h('h1', { lang: 'ja' }, jp(m.title)), h('p.muted', `${m.en} · ${m.level} · Read right to left`), h('div.row.mlisten', listen, h('small', mode === 'word' ? 'Words light up as you hear them. Tap a speaker to hear one line, or a word to see what it means.' : mode === 'line' ? 'Bubbles light up as you hear them. Tap a speaker to hear one line, or a word to see what it means.' : 'No highlighting this time. Tap a speaker to hear one line, or a word to see what it means.')), m.panels.map(panel));
  const btn = (label, on, f) => h('button.btn.quiet', { 'aria-pressed': String(on), onclick: e => { const v = f(); e.currentTarget.setAttribute('aria-pressed', String(v)); } }, label);
  const after = h('div'), sizes = new ResizeObserver(list => list.forEach(e => watch.find(w => w[0] === e.target)?.[1]())), place = () => watch.forEach(w => { w[1](); sizes.observe(w[0]); });
  const [q, options, right] = m.ask || ['', [], 0]; let tried = false, again = false;
  const bs = shuffle(options.map((t, i) => [t, i])).map(([t, i]) => { const x = h('button.opt', { onclick: () => { if (i !== right && !again && bs.length > 2) { again = true; x.disabled = true; x.classList.add('near'); x.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); fill(after, h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right.'), ' Have another go.')); return; } if (i === right) sfx('good'); bs.forEach(y => { y.el.disabled = true; if (y.i === right) y.el.classList.add('ok'); }); if (i !== right) x.classList.add('no'); if (!tried) { tried = true; done(i === right); } } }, h('span', jp(t))); return { el: x, i }; });
  async function done(ok, end = 'read', note = m.note) {
    const fresh = [...words.values()].filter(v => !known(v.id) && !card(v.id)).slice(0, 10);
    fill(after, h('div.react', { role: 'status' }, mike(ok ? 'cheer' : 'oops', 72), h('div', h('strong', { class: ok ? 'good' : 'bad' }, m.pick ? 'そうなったか！' : ok ? 'ばっちり！' : 'Not this time'), h('p', note))), h('div.stack', m.pick && h('button.btn.main.wide', { onclick: () => { undo(); } }, 'Go back and choose again'), fresh.length > 0 && h('button.btn.wide', { onclick: e => { record(fresh.map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); e.currentTarget.replaceWith(h('p.muted', `${fresh.length} words added to your reviews.`)); } }, `Add ${fresh.length} new word${fresh.length === 1 ? '' : 's'} to my reviews`), h('a.btn.wide' + (m.pick ? '' : '.main'), { href: '#/library/manga' }, 'More manga')));
    try { const r = await api('scenes', { id: m.id, ending: end, day: dayId() }); S.data.scenes = r.scenes; S.data.wallet = r.wallet; } catch { toast('You finished, but we couldn\'t reach the server to save it.'); }
  }
  // A branching manga stops before its last panel, and what you say decides what is drawn there.
  let undo;
  function branch() {
    const box = h('section.panel.mpick'), tail = h('div'), start = queue.length;
    undo = () => { stop(); queue.length = start; fill(tail); fill(after); ask(); box.scrollIntoView({ block: 'center' }); };
    const ask = () => fill(box, h('h2', m.pick.q), h('div.opts', m.pick.options.map(o => { const b = h('button.opt', { onclick: () => {
      stop(); box.querySelectorAll('.opt').forEach(x => (x.disabled = true)); b.classList.add('ok'); fill(tail, o.panels.map((x, i) => panel(x, m.panels.length + i))); place();
      requestAnimationFrame(() => tail.scrollIntoView({ block: 'start', behavior: 'smooth' })); done(true, o.end, o.note); if (!muted()) speak(plain(o.jp), { el: b, mode }).then(ok => ok && b.isConnected && !run && queue.length > start && play(start));
    } }, h('span', jp(o.jp), h('span.mtr', { hidden: !en }, o.en))); return b; })));
    ask(); page.append(box, tail, after);
  }
  if (m.pick) branch(); else page.append(h('section.panel', h('h2', q), h('div.opts', bs.map(x => x.el)), after));
  fill(app, h('header.phead.mhead', h('button.x', { 'aria-label': 'Close the manga', onclick: () => { quit(); go('#/library/manga'); } }, '×'), h('strong.gname', 'Manga'), h('div.row.tools', btn('Vertical', up, () => { up = !up; page.classList.toggle('tate', up); try { localStorage.setItem('kk-tate', up ? '1' : '0'); } catch {} return up; }), btn('English', false, () => { en = !en; page.querySelectorAll('.gloss,.mtr').forEach(g => (g.hidden = !en)); return en; }))), page); scrollTo(0, 0);
  place();
}
