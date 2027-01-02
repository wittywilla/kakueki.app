// Reads the manga, from two panels to sixteen: ink drawings, speech bubbles, and Japanese that can be tapped.
import { here } from './where.js';
import { easyEnough, send, unsaved, h, fill, go, S, $app, api, card, record, known, jp, speak, hush, sayBtn, sheet, toast, dayId, shuffle, helpAt, muted, speaker, speedBtn, silent } from './core.js';
import { plain, parseTokens } from './text.js';
import { MANGA, SFX } from './manga-data.js';
import { MANGA_WORDS } from './manga-words.js';
import { ROLE } from './cast.js';
import { spoken as extra } from './talks.js';
import { draw, heads, settle } from './manga-art.js';
import { mike } from './mascot.js';
import { everyone } from './react.js';
import { sfx } from './sound.js';
const NAMES = { リナ: 'Rina', ソウタ: 'Sota', ナオ: 'Nao', ダイ: 'Dai', アキ: 'Aki', ソウ: 'So', おばあちゃん: 'Aki\'s grandma', ハル: 'Haru', ペン田: 'Section Chief Penda', ポンコツ3号: 'Ponkotsu No. 3', マイマイ: 'Maimai', ミミ: 'Mimi', くまだ: 'Kumada', ミケ: 'Mike', メイ: 'Mei', 店員: 'the clerk', 配達員: 'the delivery driver', 天気予報: 'the weather forecast', 部長: 'the boss', 編集者: 'the editor', 編集長: 'the chief editor', 獣医: 'the vet', 新人: 'the new hire', 電話: 'the voice on the phone', おばあさん: 'the old lady', 子供: 'the child', 駅長: 'the stationmaster', アナウンス: 'the announcement', 先生: 'the teacher', 店主: 'the owner', 担当者: 'the official', 作業員: 'the worker', 冷蔵庫: 'the fridge', 男: 'the man', 金貸し: 'the moneylender', ケン: 'Ken', 旅行者: 'the traveler', おじいさん: 'the old man', 医者: 'the doctor', 美容師: 'the hairdresser', 司書: 'the librarian', 運転手: 'the driver', お巡りさん: 'the police officer', 係の人: 'the staff member', 係員: 'the attendant', ロボット: 'the robot', レジ: 'the self-checkout', 悪魔: 'the devil', 声: 'the voice', 石像: 'the statue' };
const isRead = m => !!S.data.scenes?.[m.id];
// The strips by length, so there's something for a two-minute wait and something for a long ride.
const SIZES = [['Any length', () => true], ['Quick, 2 or 3 panels', m => m.panels.length < 4], ['Four or five panels', m => m.panels.length === 4 || m.panels.length === 5], ['Stories, 6 or more', m => m.panels.length > 5], ['You choose the ending', m => m.pick]];
const words4 = m => (m.pick ? '' : m.panels.length === 2 ? 'Two panels' : m.panels.length === 4 ? 'Four panels' : `${m.panels.length} panels, about ${Math.max(1, Math.round(m.panels.length / 4))} min`);
const all = () => MANGA.filter(m => easyEnough(m.level, S.content.most));
export function mangaTiles() {
  const shelf = h('div'), show = fits => fill(shelf, ['N5', 'N4', 'N3', 'N2', 'N1'].map(l => tiles(l, all().filter(m => m.level === l && fits(m))))), bs = SIZES.map(([t, f], i) => h('button.btn.quiet', { 'aria-pressed': String(!i), onclick: e => { bs.forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); show(f); } }, t));
  show(SIZES[0][1]); return [h('div.msizes', { role: 'group', 'aria-label': 'Length' }, bs), shelf];
}
const tiles = (l, all) => all.length > 0 && h('section', h('h2', l), h('div.mtiles', all.map(m => { const art = h('span.mthumb'); art.innerHTML = draw(m.panels.at(-1), true); return h('a.mtile', { href: '#/manga/' + m.id }, art, h('strong', { lang: 'ja' }, plain(m.title)), h('span', m.en), h('small', m.pick ? `${Object.keys(S.data.scenes?.[m.id] || {}).length} of ${m.pick.options.length} endings` : (isRead(m) ? 'Read · ' : '') + words4(m))); })));
export function readManga(id) {
  const m = all().find(x => x.id === id), app = $app(); if (!m) return void go('#/library/manga'); here({ title: m.en, level: m.level });
  const like = MANGA.filter(x => x.level === m.level && !x.long === !m.long), mode = helpAt(like.indexOf(m), like.length), queue = [];
  const words = new Map(); let en = false, up = !['N5', 'N4'].includes(m.level); try { const v = localStorage.getItem('kk-tate'); if (v) up = v === '1'; } catch {}
  document.body.classList.add('playing'); const quit = () => { run = 0; hush(); document.body.classList.remove('playing'); removeEventListener('hashchange', quit); }; setTimeout(() => location.hash === '#/manga/' + id && addEventListener('hashchange', quit));
  const tap = info => { const i = info.item, c = i && card(i.id), close = sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), h('p.cue', info.en), sayBtn(info.word), i && !c && h('button.btn.main.wide', { onclick: () => { record([{ item: i.id, skill: 'recognise', rating: 1, source: 'story' }]); toast(`${info.word} is now in your reviews.`); close(); } }, 'Add to my reviews')); speak(info.word); };
  const J = src => { for (const t of parseTokens(src)) if (!t.punct && !t.gloss) { const v = S.byWord.get(t.lemma); if (v) words.set(v.id, v); } return jp(src, { tap, more: t => { const en = MANGA_WORDS[t.surface] || extra().words[t.surface]; return en && { word: t.surface, kana: t.kana, en }; } }); };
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
    let frame; const out = h('section.koma', { style: `--r:${(room / 100).toFixed(3)}`, 'aria-label': m.long ? `Panel ${n + 1} of ${m.panels.length}` : `Panel ${n + 1}` }, frame = h('div.frame' + cls, { style: `--room:${room.toFixed(1)}%` }, art, fx, lines), h('ul.gloss', { hidden: !en }, talk));
    if (fx) watch.push([frame, () => settle(frame, fx, x, faces)]);
    return out;
  };
  const page = h('main.page.manga' + (up ? '.tate' : ''), h('h1', { lang: 'ja' }, jp(m.title)), h('p.muted', `${m.en} · ${m.level} · ${m.long ? m.panels.length + ' panels · ' : ''}Read right to left`), h('div.row.mlisten', listen, h('small', mode === 'word' ? 'Words light up as you hear them. Tap a speaker to hear one line, or a word to see what it means.' : mode === 'line' ? 'Bubbles light up as you hear them. Tap a speaker to hear one line, or a word to see what it means.' : 'No highlighting this time. Tap a speaker to hear one line, or a word to see what it means.')), m.panels.map(panel));
  const btn = (label, on, f) => h('button.btn.quiet', { 'aria-pressed': String(on), onclick: e => { const v = f(); e.currentTarget.setAttribute('aria-pressed', String(v)); } }, label);
  const after = h('div'), sizes = new ResizeObserver(list => list.forEach(e => watch.find(w => w[0] === e.target)?.[1]())), place = () => watch.forEach(w => { w[1](); sizes.observe(w[0]); });
  // One question after another, each with a second go before the answer is shown.
  const asks = m.asks || (m.ask ? [m.ask] : []), quiz = h('section.panel'); let wrong = 0;
  function question(n) {
    const [q, options, right] = asks[n]; let again = false, over = false; const last = n === asks.length - 1; fill(after);
    const bs = shuffle(options.map((t, i) => [t, i])).map(([t, i]) => { const x = h('button.opt', { onclick: () => {
      if (over) return; if (i !== right && !again && bs.length > 2) { again = true; x.disabled = true; x.classList.add('near'); x.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); fill(after, h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' Not quite right.'), ' Try again.')); return; }
      over = true; const ok = i === right; if (ok) sfx('good'); else wrong++; bs.forEach(y => { y.el.disabled = true; if (y.i === right) y.el.classList.add('ok'); }); if (!ok) x.classList.add('no');
      if (last) return done(!wrong); const next = h('button.btn.main.wide', { onclick: () => { question(n + 1); quiz.scrollIntoView({ block: 'start' }); quiz.querySelector('h2').focus({ preventScroll: true }); } }, 'Next question');
      fill(after, h('p.nearnote', { role: 'status' }, h('strong', { lang: 'ja', class: ok ? 'good' : 'bad' }, ok ? 'ばっちり！' : 'どんまい！'), ok ? ' That\'s right.' : ' The answer is the one marked in green.'), next); next.focus({ preventScroll: true });
    } }, h('span', jp(t))); return { el: x, i }; });
    fill(quiz, asks.length > 1 && h('p.muted', `Question ${n + 1} of ${asks.length}`), h('h2', { tabindex: -1 }, jp(q)), h('div.opts', bs.map(x => x.el)), after);
  }
  async function done(ok, end = 'read', note = m.note) {
    const fresh = [...words.values()].filter(v => !known(v.id) && !card(v.id)).slice(0, 10);
    fill(after, h('div.react', { role: 'status' }, mike(ok ? 'cheer' : 'oops', 72), h('div', h('strong', { class: ok ? 'good' : 'bad' }, m.pick ? 'そうなったか！' : ok ? 'ばっちり！' : 'Not this time'), h('p', note))), h('div.stack', m.pick && h('button.btn.main.wide', { onclick: () => { undo(); } }, 'Go back and choose again'), fresh.length > 0 && h('button.btn.wide', { onclick: e => { record(fresh.map(v => ({ item: v.id, skill: 'recognise', rating: 1, source: 'story' }))); e.currentTarget.replaceWith(h('p.muted', `${fresh.length} words added to your reviews.`)); } }, `Add ${fresh.length} new word${fresh.length === 1 ? '' : 's'} to my reviews`), h('a.btn.wide' + (m.pick ? '' : '.main'), { href: '#/library/manga' }, 'More manga'))); everyone(after, ok || m.pick ? 'right' : 'almost');
    try { const r = await send('scenes', { id: m.id, ending: end, day: dayId() }); S.data.scenes = r.scenes; S.data.wallet = r.wallet; } catch (e) { unsaved(e); }
  }
  // A branching manga stops before its last panel, and what you say decides what is drawn there.
  let undo;
  function branch() {
    const box = h('section.panel.mpick'), tail = h('div'), start = queue.length;
    undo = () => { stop(); queue.length = start; fill(tail); fill(after); ask(); box.scrollIntoView({ block: 'center' }); };
    const ask = () => fill(box, h('h2', /[\u3040-\u30FF]/.test(m.pick.q) ? jp(m.pick.q) : m.pick.q), h('div.opts', m.pick.options.map(o => { const b = h('button.opt', { onclick: () => {
      stop(); box.querySelectorAll('.opt').forEach(x => (x.disabled = true)); b.classList.add('ok'); fill(tail, o.panels.map((x, i) => panel(x, m.panels.length + i))); place();
      requestAnimationFrame(() => tail.scrollIntoView({ block: 'start', behavior: 'smooth' })); done(true, o.end, o.note); if (!muted()) speak(plain(o.jp), { el: b, mode }).then(ok => ok && b.isConnected && !run && queue.length > start && play(start));
    } }, h('span', jp(o.jp), h('span.mtr', { hidden: !en }, o.en))); return b; })));
    ask(); beside(box); page.append(tail, after);
  }
  // The last panel and the question share the screen: side by side where there's room, one under the other on a phone.
  const beside = el => { const last = page.querySelector('.koma:last-child'), box = h('div.mlast'); last.replaceWith(box); box.append(last, el); return box; };
  if (m.pick) branch(); else { question(0); beside(quiz); }
  fill(app, h('header.phead.mhead', h('button.x', { 'aria-label': 'Close the manga', onclick: () => { quit(); go('#/library/manga'); } }, '×'), h('strong.gname', 'Manga'), h('div.row.tools', !silent() && speedBtn(), btn('Vertical', up, () => { up = !up; page.classList.toggle('tate', up); try { localStorage.setItem('kk-tate', up ? '1' : '0'); } catch {} return up; }), btn('English', false, () => { en = !en; page.querySelectorAll('.gloss,.mtr').forEach(g => (g.hidden = !en)); return en; }))), page); scrollTo(0, 0);
  place();
  // A long story shows how far through it you are.
  if (m.panels.length > 5) { const bar = h('i'), all = [...page.querySelectorAll('.koma')], at = () => { const n = all.filter(k => k.getBoundingClientRect().top < innerHeight * .6).length; bar.style.width = n / all.length * 100 + '%'; }; app.querySelector('.mhead').append(h('div.mprog', { 'aria-hidden': 'true' }, bar)); addEventListener('scroll', at, { passive: true }); addEventListener('hashchange', () => removeEventListener('scroll', at), { once: true }); at(); }
}
