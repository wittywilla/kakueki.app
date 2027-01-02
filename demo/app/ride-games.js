// The five getting-around games. They share one screen: pick a level, answer a few quick questions, and see how the trip went.
// The questions come from ride-rounds.js. With "Take your time" on, nothing runs out. Keys 1 to 9 choose, and everything is a real button.
import { h, fill, S, $app, jp, sayBtn, speak, silent, noteGame, sheet } from './core.js';
import { plain } from './text.js';
import { ROLE } from './cast.js';
import { frame } from './art.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { wordHelp } from './quest-words.js';
import { gear, thing, SPOT } from './ride-art.js';
import { LEVELS } from './ride-rules.js';
import { levelPicker, myLevel } from './ride-play.js';
import { onlyJa, inJa } from './japanese-only.js';
import { ROUNDS } from './ride-rounds.js';
import { arena } from './games.js';

const untimed = () => { try { return localStorage.getItem('kk-untimed') === '1'; } catch { return false; } };
const html = (cls, s) => { const el = h('div.' + cls); el.innerHTML = s; return el; };
const WORDS = { see: ['See how you did', '結果[けっか] を 見[み]る'], next: ['Next', '次[つぎ]へ'], right: ["That's it.", 'そう 、 それ ！'], near: ['Not this time.', 'おしい ！'], late: ['That one went by.', '時間切[じかんぎ]れ です 。'], show: ['Show the words', '文字[もじ] を 見[み]る'], again: ['Play again', 'もう 一度[いちど]'], level: ['Change level', 'レベル を 変[か]える'], back: ['Back to games', '戻[もど]る'], look: ['Worth another look', 'もう 一度[いちど] 見[み]て おこう'] };
const tapWord = info => sheet(info.word, h('div.big', { lang: 'ja' }, info.word, info.kana !== info.word && h('span.reading', info.kana)), h('p.cue', info.en), sayBtn(info.word));
const J = (src, tap) => jp(src, { tap: tap === false ? undefined : tapWord, more: t => { const en = wordHelp(t.surface); return en && { word: t.surface, kana: t.kana, en }; } });

function start(id) {
  const game = ROUNDS[id], g = arena(game.en); let ja = onlyJa();
  const levels = Object.fromEntries(LEVELS.map((k, i) => [k, game.levels[i]])), play = h('button.btn.main.wide', { onclick: () => { const { lv, ja } = box.choice(); g.quit(); run(id, lv, ja); } });
  const title = h('h1.qtitle', { tabindex: -1 }), box = levelPicker(levels, myLevel(), (x, only) => { ja = only; fill(play, inJa(ja)('Start')); fill(title, h('span', { lang: 'ja' }, J(game.jp, false)), !ja && [h('br'), h('small', game.en)]); return ja ? J(x.ja) : x.en; });
  fill(g.stage, h('div.q.scene', h('div.panel.talkbox', title, box))); fill(g.foot, play); title.focus({ preventScroll: true });
}

function run(id, lv, ja) {
  const game = ROUNDS[id], g = arena(ja ? plain(game.jp) : game.en), list = game.make(lv), slow = untimed(), W = k => (ja ? J(WORDS[k][1], false) : WORDS[k][0]), t = x => (ja ? J(x.ja) : x.en), hard = ['N3', 'N2', 'N1'].includes(lv) && !ja, missed = []; let n = 0, right = 0, clock = 0;
  const set = h('div.set'), panel = h('div.panel.talkbox'), cat = h('div.cat'), art = html('art', ''); fill(set, art, cat); g.stage.classList.add('sceneplay'); fill(g.stage, h('div.scene.ridegame', set, panel)); set.hidden = !list[0].frame;
  const ask = () => {
    const q = list[n++], view = { weather: 'sun', place: q.way ? { ...q.way, to: '' } : {}, gate: q.gate, board: undefined }; let done = false, left = game.secs; g.stop(clock);
    if (q.frame) { art.innerHTML = frame(q.frame, view); set.className = 'set ' + (q.cls || ''); set.dataset.frame = q.frame; set.style.setProperty('--at', q.stand); set.dataset.sit = q.stand === SPOT.seat ? '1' : ''; } const mood = m => fill(cat, mike(m, 92)); mood('think');
    const heard = q.say, hide = heard && !silent(), calls = q.calls || (heard ? [heard] : []), english = !ja && lv === 'NEW';
    const words = h('div', { hidden: hide && lv !== 'NEW' }, calls.map(c => [h('p.sentence', J(c.jp)), h('p.tr', { hidden: !english }, c.en)])), reveal = h('button.btn.quiet', { type: 'button', hidden: words.hidden === false, onclick: () => { words.hidden = false; reveal.hidden = true; } }, W('show'));
    const hear = async () => { for (const c of calls) { if (done || !g.live) return; const ok = await speak(plain(c.jp), { role: ROLE[c.who] }); if (!ok && !done) { words.hidden = false; reveal.hidden = true; } } };
    const cue = h(ja || hard || q.place ? 'h1.cue.asked.tall' : 'h1.cue.asked', { tabindex: -1 }, hard ? [h('span', J(q.cue.ja)), h('small.tr', { hidden: true }, q.cue.en)] : q.place && !ja ? h('span', 'Get off at ', h('b', { lang: 'ja' }, J(q.place[0], false)), ` (${q.place[2]}).`) : h('span', t(q.cue))), secs = h('div.clock', { 'aria-hidden': 'true', hidden: slow }, h('i'));
    const label = o => h('span', J(o.ja, false), h('small.tr.keep', { hidden: !english }, o.en));
    const choose = o => {
      if (done) return; done = true; g.stop(clock); const ok = o?.v === q.answer; if (ok) right++; else missed.push(q); g.score(`${right}/${list.length}`);
      bs.forEach(b => { b.el.disabled = true; if (b.o.v === q.answer) b.el.classList.add('ok'); else if (b.o === o) b.el.classList.add('no', 'near'); }); if (heard) { words.hidden = false; reveal.hidden = true; } panel.querySelectorAll('.tr').forEach(x => (x.hidden = ja));
      if (q.bell && o?.v === 'press') { set.classList.add('pressed'); sfx('bus-button'); } else sfx(ok ? 'good' : 'tap'); mood(ok ? 'cheer' : 'surprised');
      if (q.walk) set.style.setProperty('--at', SPOT[q.answer === 'front' ? (q.frame === 'go-tram' ? 'tramFront' : 'outFront') : q.frame === 'go-tram' ? 'tramMid' : 'outMid']);
      const item = q.word && S.byWord.get(plain(q.word)); if (item) noteGame(item.id, 'recognise', ok, 'game');
      const note = h('div.react.after', { role: 'status' }, h('div', h('strong', { class: ok ? 'good' : '' }, W(ok ? 'right' : o ? 'near' : 'late')), h('p', t(ok ? q.good : q.bad)))), next = h('button.btn.main.wide', { onclick: () => (n < list.length ? ask() : finish()) }, W(n < list.length ? 'next' : 'see'));
      panel.append(note); fill(g.foot, next); next.focus({ preventScroll: true }); requestAnimationFrame(() => note.scrollIntoView({ block: 'end' }));
    };
    const bs = q.options.map((o, i) => { const key = h('span.n', { 'aria-hidden': 'true' }, i + 1), pic = o.kind && html('gpict.g-' + o.kind, gear(o.kind)); if (o.kind === 'sit' || (o.kind === 'off' && id === 'tap')) pic.append(mike('happy', 60));
      const el = q.press ? h('button.fbcell', { 'aria-label': ja ? `${o.v}番 ${plain(o.ja)}` : `Number ${o.v}: ${o.en}`, lang: ja && 'ja' }, h('small', o.v), h('b', String(q.board[i].yen))) : pic ? h('button.gear', key, pic, h('span.gname', label(o))) : h('button.opt', key, label(o));
      if (pic && plain(o.ja).replace(/ /g, '').length > 5) el.classList.add('long'); el.type = 'button'; el.onclick = () => choose(o); return { o, el }; });
    const board = q.show === 'board' && h('div.fareboard', q.press ? { role: 'group', 'aria-label': 'Fare board' } : { role: 'img', 'aria-label': q.board.map(b => `${b.no}: ${b.yen}`).join(', ') }, h('div.fbhead', { lang: 'ja' }, '運賃表'), h('div.fbgrid', q.press ? bs.map(b => b.el) : q.board.map(b => h('div.fbcell', h('small', b.no), h('b', String(b.yen))))));
    const flights = q.flights && h('table.flights', h('thead', h('tr', ['時刻', '行き先', '搭乗口'].map(x => h('th', { lang: 'ja', scope: 'col' }, x)))), h('tbody', q.flights.map((f, i) => h('tr', { class: i === q.me ? 'mine' : '' }, h('td', f.time), h('td', J(f.city[0], false), lv === 'NEW' && !ja && ` ${f.city[1]}`), h('td', f.gate)))));
    fill(panel, secs, cue, q.ticket && h('div.seiri', { role: 'img', 'aria-label': `${ja ? '整理券' : 'Your ticket'}: ${q.ticket}` }, h('small', { lang: 'ja' }, '整理券'), h('strong', String(q.ticket))), q.sign && h('div.doorsign', J(q.sign.ja), h('small.tr', { hidden: !(q.sign.both && !ja) }, q.sign.en)), flights, q.notice && h('div.notice', h('strong', J(q.notice[0])), h('p', J(q.notice[1]))), board,
      q.thing && h('div.packing', html('itempic', thing(q.thing)), q.name && J(q.name.ja), q.name && h('small.tr', { hidden: !(q.both && !ja) }, q.name.en)), q.read && h('div.read', J(q.read.ja), h('small.tr', { hidden: true }, q.read.en)),
      heard && h('div.lrow', words, !silent() && sayBtn(plain(heard.jp), 'Hear it again', () => ({ role: ROLE[heard.who] }))), heard && reveal, !q.press && h(q.options[0].kind ? 'div.gears' : q.show ? 'div.opts.nums' : 'div.opts', bs.map(b => b.el)));
    panel.scrollTop = 0; fill(g.foot); g.score(`${right}/${list.length}`); g.keys = k => bs[k - 1]?.el.click(); cue.focus({ preventScroll: true }); if (heard) hear();
    // The bar moves once a second, so it still counts down, in steps, when motion is off.
    if (!slow) { const bar = secs.firstChild, tick = () => { if (done) return; left--; bar.style.transform = `scaleX(${Math.max(0, left / game.secs)})`; if (left < 0) choose(null); else clock = g.after(tick, 1000); }; clock = g.after(tick, 1000); }
  };
  const finish = () => {
    g.quit(); const all = list.length, good = right * 2 >= all, title = h('h1', { tabindex: -1 }, ja ? J(`${all}問[もん] 中[ちゅう] 、 ${right}問[もん] 正解[せいかい] ！`, false) : `${right} of ${all}`), seen = new Set(), look = missed.filter(q => { const k = (q.say?.jp || q.read?.ja || q.notice?.[1] || q.good.en); return !seen.has(k) && seen.add(k); });
    fill($app(), h('main.page.finish.ridedone', mike(right === all ? 'love' : good ? 'cheer' : 'happy', 120), h('p.arrive', { lang: 'ja' }, J(game.jp, false)), title, h('p.lead', ja ? J(good ? 'いい 旅[たび] でした ね 。' : '少[すこ]しずつ 、 慣[な]れて=慣れる いきましょう=いく 。') : right === all ? 'A perfect trip.' : good ? 'You got there, with a little help along the way.' : 'Everyone mixes these up at first. Somebody kind always helps.'),
      look.length ? h('section.panel', h('h2', W('look')), h('ul', look.map(q => h('li', J(q.say?.jp || q.read?.ja || q.notice?.[1] || q.name?.ja || q.sign?.ja || q.cue.ja), h('small', t(q.good)))))) : null,
      h('div.stack', h('button.btn.main.wide', { onclick: () => run(id, lv, ja) }, W('again')), h('button.btn.wide', { onclick: () => start(id) }, W('level')), h('a.btn.wide', { href: '#/games' }, W('back'))))); scrollTo(0, 0); title.focus({ preventScroll: true }); sfx(good ? 'good' : 'tap');
  };
  ask();
}
// For the list in games.js: [id, name, glyph, about, start, group].
export const RIDE_GAMES = Object.entries(ROUNDS).map(([id, r]) => ['ride-' + id, r.en, r.glyph, r.about, () => start(id), 'Getting around']);
