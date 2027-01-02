// Plays one of the small moments in litter-moments.js inside a quest: what happens, your choice, and, if it goes wrong, why it matters and how to put it right.
import { h, fill, sayBtn, speak, shuffle } from './core.js';
import { plain } from './text.js';
import { mike } from './mascot.js';
import { sfx } from './sound.js';
import { PICTURES } from './psa-pictures.js';
import { WHO } from './psa-sets.js';
import { MOMENTS } from './litter-moments.js';
import { tongue, factCard, advice, art, voiceOf, past, note } from './psa-kit.js';
const GAP = 20 * 36e5; // one a day at most, whichever quest it's in
export const momentDue = (now = Date.now()) => now - (past()['~moment']?.shown || 0) > GAP;
// panel, foot and en (whether English is showing) belong to the quest. Resolves when it's over or skipped.
export async function playMoment(id, { panel, foot, live = x => x, mood = () => {}, en = () => false }) {
  const m = MOMENTS.find(x => x.id === id); if (!m || !momentDue()) return; note('~moment', 'shown');
  const k = tongue(), over = Symbol('skipped'), pic = () => art('ltart pnmoment', `<svg viewBox="0 20 400 220" aria-hidden="true">${PICTURES.litter.scene[m.art]()}</svg>`);
  const show = (...kids) => { fill(panel, h('div.pnmom', ...kids)); panel.scrollTop = 0; panel.querySelector('h2')?.focus({ preventScroll: true }); };
  const say = ([who, src, en]) => { speak(plain(src), { role: voiceOf(who) }); return h('div.pnline', h('div', h('p.who', k.t(WHO[who], { tap: false })), h('p.sentence', k.J(src)), k.tr(en)), sayBtn(plain(src), k.ja ? '聞く' : 'Play audio', () => ({ role: voiceOf(who) }))); };
  const help = () => { k.en = k.lv === 'NEW' || en(); }; // the quest's own English button
  const wait = async start => { const v = await new Promise(start); await live(); help(); if (v === over) throw over; return v; };
  const press = (...keys) => wait(ok => fill(foot, h('div.ltfoot', keys.map((key, i) => h('button.btn.wide' + (i ? '' : '.main'), { type: 'button', onclick: () => ok(key === 'skip' ? over : key) }, k.t(key))))));
  const pick = (list, draw) => wait(ok => { draw(shuffle(list).map(o => h('button.opt', { type: 'button', onclick: e => o.go(ok, e.currentTarget) }, h('span', k.J(o.say[0], { tap: false }), k.tr(o.say[1]))))); fill(foot, h('div.ltfoot', h('button.btn.wide', { type: 'button', onclick: () => ok(over) }, k.t('skip')))); });
  try {
    help(); mood('surprised');
    const well = await pick([{ say: m.good.say, go: ok => ok(true) }, { say: m.bad.say, go: ok => ok(false) }], bs => show(h('h2.vh', { tabindex: -1 }, k.t(m.ask)), say(m.line[k.lv]), h('p.cue', k.t(m.ask)), h('div.opts', bs)));
    if (well) { sfx('good'); mood('cheer'); show(h('h2.vh', { tabindex: -1 }, k.t('yes')), say(m.good.line)); await press('next'); return; }
    sfx(m.sound); mood('oops'); const part = (key, x) => h('section.ltwhy', h('h3', k.t(key)), h('p', k.t(x)));
    show(pic(), h('h2', { tabindex: -1 }, k.t('happened')), h('p', k.t(m.bad.happened)), part('why', m.bad.why), h('section.ltwhy', h('h3', k.t('rule')), m.facts.map(f => factCard(f, k))), part('instead', m.bad.instead), advice(k)); await press('mend', 'skip');
    mood('think'); const { ok: right, no, note: hint } = m.bad.fix, tip = h('div', { role: 'status' });
    await pick([{ say: right, go: ok => ok(1) }, { say: no, go: (_, b) => { b.disabled = true; b.classList.add('near'); sfx('nearly'); fill(tip, h('p.nearnote', k.t(hint))); } }], bs => show(h('h2', { tabindex: -1 }, k.t('sorry')), h('div.opts', bs), tip));
    sfx('good'); mood('happy'); show(h('h2', { tabindex: -1 }, k.t('say')), h('div.pnline', h('p.sentence', k.J(right[0])), sayBtn(plain(right[0]), k.ja ? '聞く' : 'Play audio')), say(m.bad.line)); await press('next');
  } catch (e) { if (e !== over) throw e; }
}
