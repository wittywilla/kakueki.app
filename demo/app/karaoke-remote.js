// The karaoke tablet. An original design that works the way real ones do: look for a song, look at it, add it, and change how it sounds.
// The machine itself is plain data and a few rules, so it can be tested without a screen.
import { h, fill, jp } from './core.js';
import { parseTokens, plain } from './text.js';
import { SONGS, song } from './karaoke-songs.js';
import { j } from './outing-talk.js';

const hira = s => s.replace(/[ァ-ヶ]/g, x => String.fromCharCode(x.charCodeAt(0) - 96)), kana = src => hira(parseTokens(src).map(t => t.kana).join(''));
const FIELD = { title: s => s.title, singer: s => s.singer, first: s => s.first };
// Small kana and voicing marks are easy to miss on a keyboard, so the machine doesn't mind them. Real ones don't either.
const loose = s => hira(s).normalize('NFD').replace(/[\u3099\u309A]/g, '').replace(/[ぁぃぅぇぉっゃゅょ]/g, x => String.fromCharCode(x.charCodeAt(0) + 1)).replace(/\s/g, '');
export const search = (by, text) => { const q = loose(text); return q ? SONGS.filter(s => loose(kana(FIELD[by](s))).startsWith(q) || loose(plain(FIELD[by](s))).startsWith(q)) : []; };

export const SOUND = { music: [0, 10], mic: [0, 10], echo: [0, 10] };
export const machine = (o = {}) => ({ playing: null, queue: [], sound: { music: 6, mic: 6, echo: 4 }, guide: true, score: false, lang: 'ja', log: [], ...JSON.parse(JSON.stringify(o)) });
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
// Each does one thing a button does. `log` is what the room noticed.
export const DO = {
  add: (m, id, who = 'you', { key = 0, tempo = 0 } = {}) => { const x = { id, who, key, tempo }; if (m.playing) m.queue.push(x); else m.playing = x; m.log.push(['add', who, id]); },
  first: (m, id, who = 'you', { key = 0, tempo = 0 } = {}) => { const over = m.queue.some(x => x.who !== who); m.queue.unshift({ id, who, key, tempo }); m.log.push([over ? 'jump' : 'add', who, id]); },
  move: (m, i, d) => { const to = i + d; if (to < 0 || to >= m.queue.length) return; [m.queue[i], m.queue[to]] = [m.queue[to], m.queue[i]]; m.log.push(['move']); },
  drop: (m, i) => { const [x] = m.queue.splice(i, 1); if (x) m.log.push(['drop', x.who, x.id]); },
  stop: m => { const x = m.playing; if (!x) return; m.playing = m.queue.shift() || null; m.log.push(['stop', x.who, x.id]); },
  key: (m, d) => { if (m.playing) m.playing.key = clamp(m.playing.key + d, -6, 6); }, tempo: (m, d) => { if (m.playing) m.playing.tempo = clamp(m.playing.tempo + d, -4, 4); }, flat: m => { if (m.playing) m.playing.key = 0; },
  sound: (m, k, d) => { m.sound[k] = clamp(m.sound[k] + d, ...SOUND[k]); }, guide: m => { m.guide = !m.guide; }, score: m => { m.score = !m.score; }, lang: m => { m.lang = m.lang === 'ja' ? 'en' : 'ja'; },
};
// Whether a friend's request has been met. want: { has: [ids in the queue or playing], order: [ids], gone: id, key, tempo, echo/mic/music: [least, most], guide, score, lang }
export const met = (m, w) => { const ids = m.queue.map(x => x.id), all = [m.playing?.id, ...ids]; return (!w.has || w.has.every(x => all.includes(x))) && (!w.order || w.order.join() === ids.join()) && (!w.gone || !all.includes(w.gone)) && (!w.stopped || m.playing?.id !== w.stopped) && (w.key === undefined || m.playing?.key === w.key) && (w.tempo === undefined || m.playing?.tempo === w.tempo) && ['echo', 'mic', 'music'].every(k => !w[k] || (m.sound[k] >= w[k][0] && m.sound[k] <= w[k][1])) && ['guide', 'score', 'lang'].every(k => w[k] === undefined || m[k] === w[k]); };

const B = { // what's printed on the buttons
  title: ['曲名[きょくめい]', 'Title'], singer: ['歌手名[かしゅめい]', 'Singer'], first: ['歌[うた]い出[だ]し', 'First line'], all: ['全曲[ぜんきょく]', 'All songs'], queue: ['予約[よやく] 一覧[いちらん]', 'Queue'], sound: ['音[おと]の 設定[せってい]', 'Sound'], home: ['検索[けんさく]', 'Search'],
  add: ['予約[よやく]する', 'Add to queue'], jump: ['割[わ]り込[こ]み 予約[よやく]', 'Play next'], back: ['戻[もど]る', 'Back'], stop: ['演奏[えんそう] 中止[ちゅうし]', 'Stop song'], now: ['演奏中[えんそうちゅう]', 'Now playing'], none: ['演奏[えんそう]は ありません', 'Nothing playing'], empty: ['予約[よやく]は ありません', 'The queue is empty'],
  key: ['キー', 'Key'], tempo: ['テンポ', 'Tempo'], flat: ['原曲[げんきょく]キー', 'Original key'], guide: ['ガイド メロディー', 'Guide melody'], echo: ['エコー', 'Echo'], mic: ['マイク 音量[おんりょう]', 'Microphone'], music: ['音楽[おんがく]の 音量[おんりょう]', 'Music'], score: ['採点[さいてん]', 'Scoring'], on: ['入[い]り', 'On'], off: ['切[き]り', 'Off'],
  hits: ['件[けん]', 'found'], nohit: ['見[み]つかりません 。 文字[もじ]を 減[へ]らして みて ください 。', 'Nothing found. Try fewer letters.'], cancel: ['取[と]り消[け]し', 'Cancel'], del: ['一文字[いちもじ] 消[け]す', 'Delete'], clear: ['全部[ぜんぶ] 消[け]す', 'Clear'], up: ['上[うえ]へ', 'Move up'], down: ['下[した]へ', 'Move down'],
  sure: ['歌[うた]の 途中[とちゅう]です 。 止[と]めますか 。', 'Someone is singing. Stop the song?'], yes: ['止[と]める', 'Stop it'], no: ['止[と]めない', 'Keep playing'], you: ['自分[じぶん]', 'You'], type: ['ひらがなで 入[い]れて ください 。', 'Type in hiragana. The first few letters are enough.'],
};
export const LABELS = B;
const ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わ を ん'];

// Draws the tablet and keeps it up to date. ja: everything in Japanese, whatever the machine is set to. said() gives a person's name. changed() runs after every press that does something.
export function remote(m, { ja, said, changed = () => {}, help = () => false }) {
  let page = 'home', by = 'title', typed = '', chosen = null, pick = { key: 0, tempo: 0 }, asking = false, slim = false, line = 0; const el = h('div.rm', { role: 'group', 'aria-label': ja ? 'リモコン' : 'Karaoke remote' });
  const en = () => !ja && m.lang === 'en', L = k => (en() ? B[k][1] : [jp(B[k][0]), !ja && h('small.tr', { hidden: !help() }, B[k][1])]), name = k => (en() ? B[k][1] : ja ? plain(B[k][0]) : `${plain(B[k][0])}, ${B[k][1]}`);
  const did = (fn, ...a) => { DO[fn](m, ...a); changed(fn); draw(); }, go = p => { page = p; asking = false; draw(true); };
  const btn = (k, on, cls = '', more = {}) => h('button.rmb', { type: 'button', class: 'rmb ' + cls, onclick: on, 'aria-label': name(k), 'data-do': k, ...more }, L(k)), signed = n => (n > 0 ? '+' + n : n < 0 ? '−' + -n : '0');
  const titleOf = s => (en() ? s.en : jp(j(s.title))), singerOf = s => (en() ? s.by : jp(j(s.singer)));
  const step = (k, v, on, [a, b] = ['−', '+']) => h('div.rmstep', { role: 'group', 'aria-label': name(k) }, h('span', L(k)), h('button.rmb', { type: 'button', 'data-do': k + '-', 'aria-label': `${name(k)} −`, onclick: () => on(-1) }, a), h('output', v), h('button.rmb', { type: 'button', 'data-do': k + '+', 'aria-label': `${name(k)} +`, onclick: () => on(1) }, b));
  const row = s => h('li', h('button.rmrow', { type: 'button', 'data-song': s.id, onclick: () => { chosen = s; pick = { key: 0, tempo: 0 }; go('song'); } }, h('b', titleOf(s)), h('span', singerOf(s))));
  const kanaKey = x => h('button', { type: 'button', 'data-kana': x, onclick: () => { if (typed.length < 12) typed += x; draw(); } }, x);
  const P = {
    home: () => { const hits = search(by, typed); return [
      h('div.rmtabs', { role: 'group', 'aria-label': name('home') }, ['title', 'singer', 'first'].map(k => btn(k, () => { by = k; typed = ''; draw(); }, '', { 'aria-pressed': String(by === k) })), btn('all', () => go('all'))),
      h('div.rmtype', h('output.rmtyped', { lang: 'ja', 'aria-live': 'polite' }, typed || h('span', { lang: en() ? 'en' : 'ja' }, en() ? B.type[1] : jp(B.type[0]))), btn('del', () => { typed = typed.slice(0, -1); draw(); }, 'small', { disabled: !typed }), btn('clear', () => { typed = ''; draw(); }, 'small', { disabled: !typed })),
      slim ? [h('div.rmpad', { lang: 'ja' }, ROWS.map((r, i) => h('button', { type: 'button', 'data-row': r, 'aria-pressed': String(i === line), 'aria-label': `${r[0]}行`, onclick: () => { line = i; draw(); } }, r[0]))), h('div.rmpad.five', { lang: 'ja' }, [...ROWS[line].replace(/ /g, ''), 'ー'].map(kanaKey))] : h('div.rmkeys', { lang: 'ja' }, ROWS.map(r => h('div', [...r].map(x => (x === ' ' ? h('i') : kanaKey(x))))), h('div', kanaKey('ー'))),
      typed && h('p.rmhits', { role: 'status' }, hits.length ? [`${hits.length} `, L('hits')] : L('nohit')), typed && h('ul.rmlist', hits.map(row))]; },
    all: () => [h('div.rmhead', btn('back', () => go('home'), 'small')), h('ul.rmlist', SONGS.map(row))],
    song: () => { const s = chosen; return [h('div.rmhead', btn('back', () => go('home'), 'small')), h('div.rmsong', h('b', titleOf(s)), h('span', singerOf(s)), h('p', '♪ ', jp(j(s.first)), ' …')),
      h('div.rmsteps', step('key', signed(pick.key), d => { pick.key = clamp(pick.key + d, -6, 6); draw(); }, ['♭', '♯']), step('tempo', signed(pick.tempo), d => { pick.tempo = clamp(pick.tempo + d, -4, 4); draw(); })),
      h('div.rmacts', btn('add', () => { page = 'queue'; did('add', s.id, 'you', pick); }, 'main'), m.playing && btn('jump', () => { page = 'queue'; did('first', s.id, 'you', pick); }))]; },
    queue: () => [m.queue.length ? h('ol.rmlist.rmq', m.queue.map((x, i) => { const s = song(x.id), n = (en() ? s.en : plain(s.title)); return h('li', h('span.rmn', i + 1), h('div', h('b', titleOf(s)), h('span', x.who === 'you' ? L('you') : said(x.who), x.key ? ` ・ ${en() ? 'Key' : 'キー'} ${signed(x.key)}` : '')), h('div.rmqb', h('button.rmb', { type: 'button', 'data-do': 'up' + i, disabled: !i, 'aria-label': `${name('up')}: ${n}`, onclick: () => did('move', i, -1) }, '▲'), h('button.rmb', { type: 'button', 'data-do': 'down' + i, disabled: i === m.queue.length - 1, 'aria-label': `${name('down')}: ${n}`, onclick: () => did('move', i, 1) }, '▼'), h('button.rmb', { type: 'button', 'data-do': 'drop' + i, 'aria-label': `${name('cancel')}: ${n}`, onclick: () => did('drop', i) }, L('cancel')))); })) : h('p.rmnone', L('empty'))],
    sound: () => [h('div.rmsteps', m.playing && [step('key', signed(m.playing.key), d => did('key', d), ['♭', '♯']), step('tempo', signed(m.playing.tempo), d => did('tempo', d))], step('music', m.sound.music, d => did('sound', 'music', d)), step('mic', m.sound.mic, d => did('sound', 'mic', d)), step('echo', m.sound.echo, d => did('sound', 'echo', d))),
      h('div.rmacts.two', m.playing && btn('flat', () => did('flat')), ['guide', 'score'].map(k => h('button.rmb', { type: 'button', 'data-do': k, 'aria-pressed': String(m[k]), onclick: () => did(k) }, L(k), h('b', L(m[k] ? 'on' : 'off')))))],
  };
  function draw(top) {
    const held = document.activeElement?.closest?.('.rm') === el && document.activeElement, mark = held && ['data-do', 'data-kana', 'data-row', 'data-song'].map(a => held.hasAttribute(a) && `[${a}="${held.getAttribute(a)}"]`).find(Boolean), s = m.playing && song(m.playing.id);
    fill(el, h('div.rmtop', h('div.rmnow', h('small', L(s ? 'now' : 'none')), s && h('b', titleOf(s)), s && h('small', m.playing.who === 'you' ? L('you') : said(m.playing.who))), s && btn('stop', () => { asking = true; draw(); }, 'stop'), !ja && h('button.rmb.lang', { type: 'button', 'data-do': 'lang', onclick: () => did('lang') }, m.lang === 'ja' ? 'English' : h('span', { lang: 'ja' }, '日本語'))),
      h('nav.rmnav', { 'aria-label': ja ? 'メニュー' : 'Remote menu' }, ['home', 'queue', 'sound'].map(k => h('button.rmb', { type: 'button', 'data-do': 'nav-' + k, 'aria-current': (page === k || (k === 'home' && ['all', 'song'].includes(page))) ? 'page' : undefined, onclick: () => go(k) }, L(k), k === 'queue' && h('b.rmcount', m.queue.length)))),
      asking && h('div.rmask', { role: 'alertdialog', 'aria-label': name('sure') }, h('p', L('sure')), btn('no', () => { asking = false; draw(); }, 'main'), btn('yes', () => { asking = false; did('stop'); })),
      h('div.rmbody', P[page]()));
    const body = el.querySelector('.rmbody'); if (top) el.scrollIntoView?.({ block: 'nearest' });
    if (asking) el.querySelector('.rmask button').focus({ preventScroll: true }); else if (held) (mark && el.querySelector(mark + ':not(:disabled)') || body.querySelector('button:not(:disabled)') || el.querySelector('.rmnav button')).focus({ preventScroll: true });
  }
  draw();
  // On a phone the keyboard asks for the row first, so every key is big enough to press.
  let off = false; const lock = () => el.querySelectorAll('button').forEach(b => (b.disabled = true));
  const size = () => { const now = el.clientWidth > 0 && el.clientWidth < 500; if (now !== slim) { slim = now; el.classList.toggle('slim', now); draw(); if (off) lock(); } };
  const watch = new ResizeObserver(size); watch.observe(el);
  return { el, draw, stop: () => { off = true; el.classList.add('off'); lock(); } };
}
