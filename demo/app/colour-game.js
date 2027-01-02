// Colour trains: hear a colour, catch the right train. The newcomer level is the short, easy game it always was; the levels above add words, shades and longer lines.
// What it says and paints is in colour-data.js. Nobody needs to see colour: names can go on the platform signs, screen readers hear them, and every answer is given in words.
import { h, fill, S, go, silent, setting, speak, known, noteGame, sayBtn, jp, shuffle, pick } from './core.js';
import { arena } from './games.js';
import { summary } from './learn.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { colourTrain, FRIENDS } from './train.js';
import { everyone } from './react.js';
import { GROUPS, LEVELS, PAINT, USUAL, WORDS, game, groupsAt, hex, join, train, word } from './colour-data.js';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const untimed = () => keep('kk-untimed') === '1' || calm(); // a clock nobody can see running wouldn't be fair
const onlyJa = () => keep('kk-only-ja') === '1'; // one choice, shared with the other activities that have it
export const TEXT = {
  title: ['Color trains', '色[いろ] の 電車[でんしゃ]'], about: ['Listen for the color, then catch that train.', '色[いろ] を 聞[き]いて 、 その 電車[でんしゃ] に 乗[の]って ください 。'],
  level: ['Level', 'レベル'], groups: ['What to practice', '練習[れんしゅう] する もの'], start: ['Start', 'はじめる'], onlyBig: ['日本語[にほんご] だけ', '日本語[にほんご] だけ'],
  slow: ['Take your time', 'ゆっくり'], slowAbout: ['The trains wait for you.', '電車[でんしゃ] は 待[ま]って います 。'], slowCalm: ['The trains are waiting, because your device asks for less motion.', '動[うご]き を 減[へ]らす 設定[せってい] な ので 、 電車[でんしゃ] は 待[ま]って います 。'],
  names: ['Color names on the signs', '色[いろ] の 名前[なまえ] を 書[か]く'], namesAbout: ['Play without needing to see the colors.', '色[いろ] が 見[み]えなくて も 遊[あそ]べます 。'], off: ['Off', 'なし'], en: ['English', '英語[えいご]'], ja: ['Japanese', 'あり'],
  book: ['The colors at this level', 'この レベル の 色[いろ]'], vary: ['Shades vary from book to book and screen to screen, so each one is "about this color".', '色[いろ] は 本[ほん] や 画面[がめん] で 少[すこ]し 違[ちが]います 。 だいたい の 色[いろ] です 。'],
  catch: ['Catch the right train', '電車[でんしゃ] に 乗[の]って ください'], ear: ['Now by ear only', '聞[き]いて ください'], sign: ['Don\'t trust the sign on the train', '電車[でんしゃ] の 字[じ] は ちがいます'], say: ['Which color fills the gap?', '＿＿ は 何[なに]色[いろ] です か'],
  again: ['Play again', 'もう 一度[いちど] 聞[き]く'], read: ['Read it instead', '字[じ] で 読[よ]む'], next: ['Next train', '次[つぎ] の 電車[でんしゃ]'], end: ['See how you did', '終[お]わり'], quiet: ['No recording for this one yet, so here it is in writing.', 'まだ 音[おと] が ない ので 、 読[よ]んで ください 。'],
  right: ['', '出発[しゅっぱつ] 進行[しんこう] ！'], oops: ['Not that one.', 'これ では ありません 。'], gone: ['That one\'s left. Here it is, and it\'ll come round again.', '電車[でんしゃ] が 出[で]ました 。 また 来[き]ます 。'],
  replay: ['Play again', 'もう 一度[いちど]'], other: ['Choose other colors', 'ほか の 色[いろ]'], back: ['Back', 'もどる'], done: ['', '終点[しゅうてん] です'], look: ['Worth another look', 'もう 一度[いちど] 見[み]ましょう'],
};
const NAMES = { KANA: ['New to it', 'はじめて'], MIX: ['Mix, N5 to N1', 'いろいろ'] };
const t = k => { const [en, ja] = TEXT[k]; return onlyJa() ? h('span', { lang: 'ja' }, jp(ja)) : en; }, words = k => (onlyJa() ? plain(TEXT[k][1]) : TEXT[k][0]), both = x => (onlyJa() ? h('span', { lang: 'ja' }, jp(x.ja)) : x.en);
const itemOf = ([w, k]) => S.content.items.find(i => i.id === `v:${w}:${k}`) || S.content.items.find(i => i.kind === 'vocab' && i.kana === k);
const chip = k => h('i.cchip', { 'aria-hidden': 'true', style: `--c:${hex(k)}` });
function choices() {
  let c = {}; try { c = JSON.parse(keep('kk-colours')) || {}; } catch {}
  const set = setting('level'), fresh = S.content.items.filter(i => i.kind === 'vocab' && known(i.id)).length < 10;
  const level = USUAL[c.level] ? c.level : set === 'N5' && fresh ? 'KANA' : LEVELS.includes(set) ? set : 'N5', can = groupsAt(level).map(g => g.id), mine = (c.groups?.[level] || USUAL[level]).filter(g => can.includes(g));
  return { level, groups: mine.length ? mine : USUAL[level], all: c.groups || {}, names: ['en', 'ja'].includes(c.names) ? c.names : 'off' };
}
const save = (c, patch) => { const n = { ...c, ...patch }; keep('kk-colours', JSON.stringify({ level: n.level, names: n.names, groups: n.groupsNow ? { ...c.all, [n.level]: n.groupsNow } : c.all })); };
function frame() { const g = arena('Color trains'); if (onlyJa()) { const p = g.stage.parentElement; p.lang = 'ja'; p.querySelector('.x').setAttribute('aria-label', '戻る'); fill(p.querySelector('.gname'), jp(TEXT.title[1])); } return g; }

// The page before the game.
export function colourTrains() {
  const g = frame(), draw = focus => {
    const c = choices(), ja = onlyJa(), set = (id, patch) => { save(c, patch); draw(id); };
    const flip = (id, on, name, about, press, off) => h('button.cswitch', { type: 'button', id, role: 'switch', 'aria-checked': String(on), disabled: off, onclick: press }, h('i', { 'aria-hidden': 'true' }), h('span', h('strong', name), about && h('small', about)));
    const level = l => h('button.opt', { type: 'button', id: 'cl-' + l, 'aria-pressed': String(l === c.level), onclick: () => set('cl-' + l, { level: l }) }, h('span', ja ? jp(NAMES[l]?.[1] || l) : NAMES[l]?.[0] || l));
    const group = x => { const on = c.groups.includes(x.id); return h('button.opt', { type: 'button', id: 'cg-' + x.id, 'aria-pressed': String(on), onclick: () => { const now = on ? c.groups.filter(k => k !== x.id) : [...c.groups, x.id]; if (now.length) set('cg-' + x.id, { groupsNow: now }); } }, h('b.ctick', { 'aria-hidden': 'true' }, on ? '✓' : ''), h('span', h('strong', ja ? jp(x.ja) : x.en), h('small', { lang: 'ja' }, jp(x.eg)))); };
    const name = (k, v) => h('button.opt', { type: 'button', id: 'cn-' + k, 'aria-pressed': String(v), onclick: () => set('cn-' + k, { names: k }) }, h('span', t(k))), shown = ja && c.names === 'en' ? 'ja' : c.names;
    fill(g.stage, h('div.cset', h('header.chead', h('div', h('h1.qtitle', { tabindex: -1 }, t('title')), h('p', t('about'))), mike('cheer', 84)),
      flip('c-ja', ja, h('span', { lang: 'ja' }, jp(TEXT.onlyBig[0])), !ja && 'Japanese only', () => { keep('kk-only-ja', ja ? '0' : '1'); g.quit(); colourTrains(); document.getElementById('c-ja')?.focus({ preventScroll: true }); }),
      h('section', h('h2', { id: 'c-lv' }, t('level')), h('div.clevels', { role: 'group', 'aria-labelledby': 'c-lv' }, [...LEVELS, 'MIX'].map(level))),
      h('section', h('h2', { id: 'c-gr' }, t('groups')), h('div.cgroups', { role: 'group', 'aria-labelledby': 'c-gr' }, groupsAt(c.level).map(group))),
      h('section', h('h2', { id: 'c-nm' }, t('names')), h('p.muted', t('namesAbout')), h('div.cnames', { role: 'group', 'aria-labelledby': 'c-nm' }, name('off', shown === 'off'), !ja && name('en', shown === 'en'), name('ja', shown === 'ja'))),
      flip('c-slow', untimed(), t('slow'), t(calm() ? 'slowCalm' : 'slowAbout'), () => { keep('kk-untimed', untimed() ? '0' : '1'); draw('c-slow'); }, calm()),
      book(c)));
    fill(g.foot, h('button.btn.main.wide', { onclick: () => { g.quit(); play(c); } }, t('start')));
    if (focus) document.getElementById(focus)?.focus({ preventScroll: true });
  };
  draw();
}
// Every colour at this level, with its name, how it joins a noun, and where a traditional name comes from.
function book(c) {
  const top = c.level === 'MIX' ? 5 : LEVELS.indexOf(c.level), list = WORDS.filter(w => c.groups.includes(w.group) && LEVELS.indexOf(w.level) <= top); if (!list.length) return null;
  return h('details.cbook', h('summary', t('book')), h('p.muted', t('vary')), h('ul', list.map(w => h('li', chip(w.paint), h('div', h('p', h('b', { lang: 'ja' }, jp(w.attr.replace(/ の$/, ''))), !onlyJa() && ` ${w.en}`), h('p.muted', both(w.from || join(w)))), sayBtn(plain(w.attr).replace(/の$/, ''), onlyJa() ? '聞く' : `Hear ${w.en}`)))));
}

function play(c) {
  const g = frame(), first = c.level === 'KANA', queue = game({ level: c.level, groups: c.groups, n: first ? 15 : 12 }), total = queue.length, list = [], ja = onlyJa(), names = ja && c.names === 'en' ? 'ja' : c.names; let n = 0, pts = 0;
  const label = k => { const x = train(k); return ja ? plain(x.ja) : x.en; };
  const round = () => {
    const r = queue[n]; if (!r) return finish(c, g, list, pts);
    n++; const part = !first ? 2 : n <= 5 || (silent() && n <= 10) ? 1 : n <= 10 ? 2 : 3, still = untimed(), line = plain(r.line), time = first ? 7500 - Math.min(n, 15) * 230 + (part > 1 ? 1200 : 0) : 9000 + line.length * 300; let done = false, clock = 0, turn = 0;
    const msg = h('div.cmsg', { role: 'status' }), said = h('p.csaid', { lang: 'ja' }, jp(r.line)), note = h('p.muted'), sentence = r.gap && h('p.csaid.cgap', { lang: 'ja' }, jp(r.gap));
    const open = () => { said.hidden = false; reader?.remove(); }, reader = part > 1 && !silent() ? h('button.btn.quiet', { type: 'button', onclick: () => { open(); hear.focus({ preventScroll: true }); } }, t('read')) : null;
    // If a line can't be played, its words appear. A line that was only cut off by another one doesn't count.
    const tell = async () => { const mine = ++turn, ok = await speak(line); if (ok === false && mine === turn && !done && g.live && said.hidden) { open(); note.textContent = ''; note.append(t('quiet')); } };
    const hear = h('button.btn', { type: 'button', onclick: tell }, t('again')); said.hidden = !(part === 1 || silent());
    const lanes = r.trains.map((k, i) => {
      const x = train(k), who = shuffle(FRIENDS.slice(0, 5)), wrong = part === 3 && names === 'off' ? pick(WORDS.filter(w => w.group === 'basic' && w.paint !== k)) : null, e = h('span.gtrain', { style: `--t:${time}ms` });
      e.innerHTML = colourTrain(hex(x.body), { sign: !!wrong, stripe: x.line ? hex(x.line) : '', riders: [who[0], '', who[1], who[2]] }); if (wrong) e.append(h('b', { lang: 'ja' }, wrong.item[1]));
      return h('button.lane.clane', { type: 'button', 'aria-label': ja ? `${i + 1}番線、${label(k)}` : `Platform ${i + 1}, ${label(k)}`, onclick: () => choose(k) }, h('span.pf', i + 1), names !== 'off' && h('span.cname', names === 'ja' ? { lang: 'ja' } : {}, names === 'ja' ? jp(x.ja.replace(/ 電車\[でんしゃ\]$/, '')) : x.en.replace(' train', '')), e);
    });
    const choose = k => {
      if (done) return; done = true; turn++; g.stop(clock); const ok = k === r.goal, late = k === null, of = (r.item ? [r.item] : r.words.map(id => word(id)?.item)).filter(Boolean).map(itemOf).filter(Boolean);
      if (late && !r.twice) queue.push({ ...r, twice: true, trains: shuffle(r.trains) });
      else { const show = of[0]; list.push({ item: { ...(show || { id: 'x:' + n, kind: 'game' }), word: plain(r.full || word(r.words[0])?.attr || r.line).replace(/の$/, ''), en: r.full || !word(r.words[0]) ? r.en : word(r.words[0]).en }, misses: ok || late ? 0 : 1, almost: late, paint: r.goal, ja: r.full || word(r.words[0])?.attr.replace(/ の$/, '') || r.line }); }
      if (!late) for (const i of of) noteGame(i.id, 'recognise', ok, 'game');
      lanes.forEach((l, i) => { const good = r.trains[i] === r.goal; l.classList.add(good ? 'ok' : 'dim'); if (good) l.querySelector('.pf').append(' ✓'); });
      if (ok) { pts += 10 * (first ? part : 1); sfx('good'); } everyone(lanes[r.trains.indexOf(r.goal)], ok ? 'right' : 'wrong'); g.score(pts);
      const full = r.full || r.line; said.hidden = true; reader?.remove(); note.textContent = ''; if (sentence) sentence.hidden = true;
      fill(msg, h('p.cverdict', chip(r.goal.split('+')[0]), h('strong', ok ? ['✓ ', h('span', { lang: 'ja' }, jp(TEXT.right[1]))] : late ? t('gone') : ['△ ', h('span', { lang: 'ja' }, 'おしい！'), ' ', t('oops')]), h('span', ja ? jp(train(r.goal).ja) : train(r.goal).en)), h('div.crow', h('p.csaid', { lang: 'ja' }, jp(full)), sayBtn(plain(full), ja ? '聞く' : 'Hear it')), !ja && h('p', r.en), r.why && h('p.muted', both(r.why)));
      if (first && !still) return g.after(round, ok ? 1400 : 3200);
      const on = h('button.btn.main.wide', { onclick: round }, t(n >= queue.length ? 'end' : 'next')); fill(g.foot, on); on.focus({ preventScroll: true });
    };
    fill(g.stage, h('div.q.cplay', h('p.muted.ccount', { 'aria-label': ja ? `${queue.length}問中${n}問目` : `Train ${n} of ${queue.length}` }, `${n} / ${queue.length}`), h('h1.qtitle', t(r.gap ? 'say' : part === 3 && names === 'off' ? 'sign' : part === 1 || silent() ? 'catch' : 'ear')), sentence, note, said, part === 1 || silent() ? null : h('div.row.chear', hear, reader), h('div.lanes' + (still ? '.calm' : ''), lanes), msg)); fill(g.foot); g.stage.scrollTop = 0;
    if (silent() && !first) note.append(ja ? '' : 'There\'s no sound, so read it instead.');
    g.keys = k => lanes[k - 1]?.click(); tell(); if (!still) clock = g.after(() => choose(null), time);
  };
  round();
}
function finish(c, g, list, pts) {
  g.quit(); const more = () => [h('button.btn.main.wide', { onclick: () => play(c) }, t('replay')), h('button.btn.wide', { onclick: colourTrains }, t('other'))];
  if (!onlyJa()) return summary({ title: `Color trains: ${pts} points`, jpTitle: 'いろいろ', list, more: more(), back: '#/games' });
  const e = frame(), missed = list.filter(r => r.misses), right = list.filter(r => !r.misses && !r.almost).length; e.score(pts);
  fill(e.stage, h('div.cset.cend', mike(missed.length ? 'happy' : 'cheer', 110), h('h1.qtitle', { tabindex: -1 }, t('done')), h('p.cue', jp(`${list.length}問[もん] 中[ちゅう] ${right}問[もん] できました 。`)), missed.length > 0 && h('section.panel', h('h2', t('look')), h('ul.cmiss', missed.map(r => h('li', chip(r.paint.split('+')[0]), h('span', jp(r.ja)))))), h('div.stack', more())));
  fill(e.foot, h('button.btn.wide', { onclick: () => { e.quit(); go('#/games'); } }, t('back'))); e.stage.querySelector('h1').focus({ preventScroll: true });
}
export { GROUPS, PAINT };
