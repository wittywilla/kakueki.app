// New steps for the travel quests: finding the right door, machine or reader, hearing your stop, and reading the fare board.
// scenes.js hands over its own tools, so these look and behave like every other step.
import { h, fill, silent, sayBtn } from './core.js';
import { plain } from './text.js';
import { ROLE } from './cast.js';
import { sfx, ambience } from './sound.js';
import { draggable } from './card.js';
import { storyCard, money } from './story-card.js';
import { mike } from './mascot.js';
import { gear, SPOT } from './ride-art.js';
import { LEVELS, LOW } from './ride-rules.js';
import { S, setting } from './core.js';
import { onlyJa, setOnly, onlySwitch, inJa } from './japanese-only.js';

const NAMES = { NEW: ['はじめて', 'New to Japanese'], N5: ['N5', 'Beginner'], N4: ['N4', 'Upper beginner'], N3: ['N3', 'Intermediate'], N2: ['N2', 'Upper intermediate'], N1: ['N1', 'Advanced'] };
const keep = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
// Everyone picks a level and whether they want English at all. The choice is remembered on this device.
export const myLevel = () => { const k = keep('kk-ride-level'); return LEVELS.includes(k) ? k : setting('level') === 'N5' && S.cards.size < 30 ? 'NEW' : LEVELS.includes(setting('level')) ? setting('level') : 'N5'; };
export function levelPicker(levels, lv, done) {
  let ja = onlyJa(); const about = h('p.lvabout'), bs = LEVELS.filter(k => levels[k]).map(k => h('button.lvl', { type: 'button', role: 'radio', onclick: () => { lv = k; keep('kk-ride-level', k); draw(); } }, h('b', { lang: 'ja' }, NAMES[k][0]), h('small', NAMES[k][1])));
  const flip = onlySwitch(ja, () => { ja = !ja; setOnly(ja); draw(); }), box = h('div.lvbox', h('div.lvls', { role: 'radiogroup', 'aria-label': 'Level' }, bs), about, flip);
  const draw = () => { bs.forEach((b, i) => b.setAttribute('aria-checked', String(LEVELS.filter(k => levels[k])[i] === lv))); flip.setAttribute('aria-checked', String(ja)); box.classList.toggle('ja', ja); fill(about, done(levels[lv], ja)); }; draw();
  box.choice = () => ({ lv, ja }); box.redraw = draw; return box;
}
export function rideStart({ q, theme, panel, jp, turn }) {
  const box = levelPicker(q.levels, LEVELS.includes(theme) ? theme : myLevel(), (x, ja) => { turn(ja); const b = document.querySelector('.foot .btn.main'); if (b) fill(b, inJa(ja)('Start')); return ja ? jp(x.ja) : x.en; }); panel.querySelector('.qtitle').nextElementSibling.after(box); return Object.assign(() => box.choice(), { redraw: () => box.redraw() });
}

export function rideSteps({ s, g, set, panel, view, show, live, next, wait, judge, react, tell, voice, J, talking, mood, html, count, mode, T, read, ask, english, japanese }) {
  // One card for each story, with pretend yen. Now and then it starts nearly empty, and the driver helps.
  let purse = null; const mine = () => (purse ||= storyCard({ yen: s.lv !== 'NEW' && s.vary('card-low', [false, false, true]) ? 120 : 1480 }));
  const left = () => h('p.balance', J('残高[ざんだか]', { tap: false }), ' ', h('b', money(purse.balance)));
  const oops = (text, head = T('Not that one.')) => { panel.querySelector('.nearnote')?.remove(); mood('surprised'); sfx('tap'); tell(h('p.nearnote', { role: 'status' }, h('strong', h('span', { lang: 'ja' }, 'おしい！'), ' ', head), ' ', read(text))); };
  const stand = x => { if (x !== undefined) { set.style.setProperty('--at', x); set.dataset.sit = x === SPOT.seat || x === SPOT.priority ? '1' : ''; } };
  const picture = k => { const el = html('gpict.g-' + k, gear(k)); if (k === 'sit' || k === 'off') el.append(mike('happy', 60)); return el; };
  const pressed = () => { set.classList.add('pressed'); sfx('bus-button'); };
  // Not enough on the card. Many buses can add money while they're standing still, and it's never a dead end.
  const topUp = async fare => {
    await s.say('運転手', ...LOW.say); await s.choose(LOW.ask(purse.balance, fare), LOW.replies);
    purse.topUp(1000); purse.spend(fare); sfx('beep');
  };
  return {
    // Moves to another picture. cls sets things going, such as 'coming', 'moving' or 'open'.
    async scene(name, { cls = '', text, ja, fx, bed, ms = 400, face = 'happy', stand: x, ...more } = {}) {
      fill(g.foot); set.dataset.talk = ''; Object.assign(view, more); stand(x); show(name, cls); mood(face); if (bed !== undefined) ambience(bed); if (fx) sfx(fx);
      if (text) fill(panel, h('p.cue', ja && h('span', { lang: 'ja' }, ja + ' '), ask(text))); await wait(ms); return live();
    },
    // Doors, machines and readers, all in reach. With a card, drag it to the right one, or press the one you want. Gives back whether the first try was right.
    // spots: [{ v, kind, ja, en, note, at }]. note is what happens if you try it and it isn't the one, and at is where Mike walks to.
    async tap({ prompt, spots, answer, card, fare = 0, good, hint }) {
      count(); mood('think'); set.dataset.talk = ''; let ok = true, done = false; const held = card ? h('div.holdcard', h('div.cardbox', { 'aria-hidden': 'true' }, mine().draw()), left()) : null, pic = held?.querySelector('.story-card');
      await new Promise(finish => {
        const go = (o, b) => {
          if (done || b.disabled) return; stand(o.at);
          if (o.v !== answer) { ok = false; b.disabled = true; b.classList.add('near', 'shake'); b.append(h('span.mark', { 'aria-hidden': 'true' }, '△')); oops(o.note); return; }
          done = true; bs.forEach(x => (x.b.disabled = true)); b.classList.add('ok'); if (card) sfx(mine().balance < fare ? 'already' : 'beep'); finish();
        };
        const bs = spots.map(o => { const b = h('button.gear', { type: 'button' }, picture(o.kind), h('span.gname', J(o.ja, { tap: false })), h('small.tr.keep', { hidden: !english() }, o.en)); const size = plain(o.ja).replace(/ /g, '').length; b.classList.toggle('long', size > 5); b.classList.toggle('longest', size > 8); b.onclick = () => go(o, b); return { b, o }; });
        fill(panel, h('p.cue', ask(prompt)), h('div.gears', { role: 'group', 'aria-label': 'Where to go or tap' }, bs.map(x => x.b)), held, h('p.muted.hint', ask(hint || (card ? { en: 'Drag your card to a reader, or press the one you want.', ja: 'カード を 動[うご]かす か 、 絵[え]を 押[お]してください=押す 。' } : { en: 'Press the one you want.', ja: '絵[え]を 押[お]してください=押す 。' })))); panel.scrollTop = 0; fill(g.foot);
        if (held) draggable(pic, bs.map(x => x.b), (touch, el) => { if (touch && el) { const x = bs.find(y => y.b === el); go(x.o, x.b); } });
      });
      if (card && !mine().spend(fare)) await topUp(fare);
      count(ok); judge(ok ? 'good' : 'okay'); panel.querySelectorAll('.tr.keep').forEach(x => (x.hidden = false)); panel.querySelector('.hint')?.remove(); held?.remove();
      tell(ok ? react('good', good) : h('div.react', { role: 'status' }, h('strong.good', T('That\'s it.')), h('p', read(good)))); if (card) { const r = panel.lastElementChild; (r.querySelector(':scope > div') || r).append(left()); } await next('Continue'); return live(ok);
    },
    // One stop along the way. Listen (or read the sign) and choose: press the button, or stay on. There's no clock, and it can be heard again.
    // how: 'recorded' and 'driver' are heard, and 'screen' is only shown. With no sound to hear, the words are there from the start.
    async stopcall({ frame = 'go-busin', who = 'アナウンス', line, en, sign, goal, goalEn, how }) {
      talking(who); mood('think'); const quiet = how === 'screen', text = plain(line), hide = !quiet && !silent(); view.next = quiet ? sign : ''; show(frame, 'moving'); sfx('cabin-ding');
      const words = h('div', { hidden: hide }, h('p.sentence', J(line)), h('p.tr', { hidden: !english() }, en)), reveal = h('button.btn.quiet', { type: 'button', hidden: !hide, onclick: () => { words.hidden = false; reveal.hidden = true; } }, T('Show the words'));
      const got = await new Promise(ok => {
        fill(panel, h('p.who', h('span', { lang: 'ja' }, quiet ? '画面' : who), ' ', h('small', { hidden: japanese() }, quiet ? 'On the screen' : who === 'アナウンス' ? 'Recorded announcement' : 'The driver')), h('p.cue', japanese() || s.lv === 'N3' || s.lv === 'N2' || s.lv === 'N1' ? [h('b', { lang: 'ja' }, J(goal, { tap: false })), h('span', { lang: 'ja' }, 'で ', J('降[お]ります=降りる', { tap: false }), '。'), h('small.tr', { hidden: !english() }, `You get off at ${goalEn}.`)] : ['You get off at ', h('b', { lang: 'ja' }, J(goal, { tap: false })), ` (${goalEn}).`]),
          quiet ? h('div.ledline', { lang: 'ja' }, J(line, { tap: false })) : h('div.lrow', words, sayBtn(text, 'Hear it again', () => ({ el: words, mode, role: ROLE[who] }))), reveal);
        panel.scrollTop = 0; fill(g.foot, h('div.row.stopask', h('button.btn', { onclick: () => ok(false) }, h('span', { lang: 'ja' }, 'まだ乗っています'), h('small', { hidden: japanese() }, 'Stay on')), h('button.btn.main.stopkey', { onclick: () => ok(true) }, h('span', { lang: 'ja' }, 'とまります'), h('small', { hidden: japanese() }, 'Press the button'))));
        if (!quiet) voice(text, { role: ROLE[who] }).then(heard => { if (!heard) { words.hidden = false; reveal.hidden = true; } });
      }); await live();
      view.next = sign; show(frame, 'moving'); if (got) { pressed(); fill(g.foot); fill(panel, h('p.cue', h('span', { lang: 'ja' }, 'ピンポーン。 '), read({ en: 'Every button lights up.', ja: 'ボタン が 光[ひか]りました=光る 。' }))); await wait(1100); }
      return live(got);
    },
    // The board at the front: find the number on your ticket, and that's what you pay.
    async fareboard({ no, board, at }) {
      const me = h('div.seiri', { 'aria-label': `Your ticket: number ${no}` }, h('small', { lang: 'ja' }, '整理券'), h('strong', String(no)));
      return s.solve({ en: `You're getting off at ${at[2]}. What do you pay?`, ja: `${at[0]} で 降[お]ります=降りる 。 いくら です か 。` }, { answer: no, list: board.map(b => ({ v: b.no, ...b })), before: me, right: { en: `Ticket ${no}, so ${board.find(b => b.no === no).yen} yen.`, ja: `整理券[せいりけん] は ${no}番[ばん] だから 、 ${board.find(b => b.no === no).yen}円[えん] です 。` }, wrong: { en: 'Look at the number on your ticket, then find the same number on the board.', ja: '整理券[せいりけん]と 同[おな]じ 番号[ばんごう]を 見[み]てください=見る 。' }, box: bs => h('div.fareboard', { role: 'group', 'aria-label': 'Fare board' }, h('div.fbhead', { lang: 'ja' }, '運賃表'), h('div.fbgrid', bs)), draw: (b, o) => { b.className = 'fbcell'; b.append(h('small', String(o.no)), h('b', String(o.yen))); b.setAttribute('aria-label', `Number ${o.no}: ${o.yen} yen`); } });
    },
    // Something printed: a notice, a board, a ticket. Read it, then pick what's true. board: rows of [text, English], the first one a heading.
    async notice({ rows, prompt, options, answer, good, wrong, led }) {
      const paper = h(led ? 'div.notice.ledlook' : 'div.notice', rows.map(([ja, en], i) => h(i ? 'p' : 'strong', J(ja), h('small.tr', { hidden: !english() }, en))));
      return s.solve(prompt, { before: paper, answer, right: good, wrong: wrong || { en: 'Take another look.', ja: 'もう 一度[いちど] 、 読[よ]んでください=読む 。' }, list: options.map(([ja, en, v]) => ({ ja, en, v })), box: bs => h('div.opts', bs), draw: (b, o) => { b.className = 'opt'; b.append(h('span', J(o.ja, { tap: false }), h('small.tr.keep', { hidden: !english() }, o.en))); } });
    },
  };
}
