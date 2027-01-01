// Course updates and the refresher that finds your stop.
import { h, fill, add, go, S, $app, api, loadAll, card, record, setting, saveSettings, toast, LINES, pick, hush, now, speedBtn, silent } from './core.js';
import { M, nextStop } from './learn.js';
import { stopsOf, begin, answer, nextStopToAsk, verdict, settled } from './placement.js';
import { mike } from './mascot.js';
const info = () => S.content.course, mine = () => setting('course') || 1;
const added = () => Object.values(info().since).filter(v => v > mine() && v <= info().version).length;
const news = () => info().versions.filter(v => v.version > mine());
// One quiet card on the map. It never blocks a lesson, and "stay" is always an answer.
export function courseNotice() {
  if (info().version <= mine() || (setting('courseAsked') || 0) >= info().version) return null;
  const v = news(), big = v.some(x => x.big), box = h('section.panel.update', h('h2', h('span', { lang: 'ja' }, 'ダイヤ改正'), ' ' + v.at(-1).name), h('p', v.at(-1).note), h('p.muted', `The course has changed, but you won't lose any progress. Carry on as you were, or take a short quiz to see where you fit in now.`),
    h('div.stack', h('a.btn.wide' + (big ? '.main' : ''), { href: '#/placement' }, 'Take the quiz'), h('button.btn.wide' + (big ? '' : '.main'), { onclick: async () => { await saveSettings({ courseAsked: info().version }); box.remove(); toast('No problem, carry on as you were. Look for "new" on the map if you want to see what\'s been added.'); } }, 'Carry on as I was')));
  return box;
}
export function courseSettings() {
  const v = info().versions.at(-1), behind = info().version > mine();
  return h('div.panel.form', h('h2', 'My course'), h('p', `${v.name}, version ${v.version}.`), behind && h('p.muted', `You started on version ${mine()}, so anything added since then is marked "new" on the map.`), S.data.courseError && h('p.err', { role: 'status' }, 'There\'s a mistake in the latest course edit, so you\'re still seeing the version before it. ' + S.data.courseError),
    h('a.btn', { href: '#/placement' }, 'Find my stop'), h('small', 'A short quiz to find the best place for you to start. You can see the result before anything changes.'));
}
const ask = i => i.kind === 'kana' ? M.kanaRead(i) : i.kind === 'kanji' ? M.kanjiMeaning(i, { hard: true }) : i.kind === 'grammar' ? M.cloze(i) : M.meaning(i);
export function placement() {
  const stops = stopsOf(S.content), m = begin(stops, id => card(id), now()), before = m.log.slice(); let live = true;
  document.body.classList.add('playing'); hush();
  const quit = () => { live = false; document.body.classList.remove('playing'); removeEventListener('hashchange', quit); removeEventListener('keydown', key); }; setTimeout(() => live && addEventListener('hashchange', quit));
  const stage = h('main.stage', { tabindex: -1 }), foot = h('footer.foot'), bar = h('i'), score = h('strong.score', '');
  const key = e => { const n = +e.key; if (n) stage.querySelectorAll('.opt')[n - 1]?.click(); }; addEventListener('keydown', key);
  fill($app(), h('div.player', h('header.phead', h('button.x', { 'aria-label': 'Leave the quiz', onclick: () => { quit(); go('#/'); } }, '×'), h('span.bar', { 'aria-hidden': 'true' }, bar), score, !silent() && speedBtn()), stage, foot));
  const known = [...S.cards.values()].filter(c => c.skill === 'recognise').length;
  fill(stage, h('div.q.place', mike('conductor', 140), h('h1', 'Find my stop'), h('p', known ? `Mike already knows what you've studied, so this won't take long: 8 to 25 questions.` : 'Mike will ask you 8 to 25 questions. They\'ll get easier or harder depending on how you do.'), h('p.muted', 'If you don\'t know one, just say so. It works better than guessing.')));
  fill(foot, h('button.btn.main.wide', { onclick: next }, 'Start'));
  function next() {
    if (!live) return; if (settled(m)) return end(); const at = nextStopToAsk(m); if (at === null) return end();
    const left = stops[at].items.filter(id => !m.used.has(id)).map(id => S.items.get(id)), kinds = [...new Set(left.map(i => i.kind))], kind = pick(kinds), item = pick(left.filter(i => i.kind === kind)), q = ask(item); let done = false;
    bar.style.width = Math.min(96, m.asked.length / 18 * 100) + '%'; score.textContent = `${m.asked.length + 1}`;
    const say = r => { if (done) return; done = true; answer(m, at, item.id, r); const c = card(item.id); if (c && (r !== 'right' || c.due <= now())) record([{ item: item.id, skill: 'recognise', rating: r === 'right' ? 3 : 1, source: 'placement' }]);
      buttons.forEach((b, i) => { b.disabled = true; if (q.options[i].ok) b.classList.add('ok'); }); setTimeout(next, r === 'right' ? 450 : 1100); };
    const buttons = q.options.map(o => { const b = h('button.opt', { onclick: () => { if (!o.ok) b.classList.add('no'); say(o.ok ? 'right' : 'wrong'); } }, h('span', o.node)); return b; });
    fill(stage, h('div.q', h('h1.qtitle', q.title), q.prompt(), h('div.opts' + (q.grid ? '.grid' : ''), buttons))); fill(foot, h('button.btn.wide', { onclick: () => say('unsure') }, "I don't know")); stage.focus({ preventScroll: true });
  }
  function end() {
    quit(); const { at, sure } = verdict(m), stop = stops[at], right = m.asked.filter(a => a.result === 'right').length, missed = new Set(m.asked.filter(a => a.result !== 'right').map(a => a.id));
    const fillIn = stops.slice(0, at).flatMap(s => s.items).filter(id => !card(id) && !missed.has(id)), old = nextStop(stop.line), warm = stop.items.every(id => card(id)), page = h('main.page.finish');
    const settle = async () => { try { for (let i = 0; i < fillIn.length; i += 4000) await api('known', { items: fillIn.slice(i, i + 4000), of: fillIn.length }); await saveSettings({ course: info().version, courseAsked: info().version, line: stop.line, ...(stop.line !== 'KANA' && { level: stop.line }) }); await loadAll(); dispatchEvent(new Event('kk-line')); go(warm ? '#/station/' + stop.id : '#/'); } catch (e) { toast('That didn\'t work, so nothing has changed. ' + e.message); } };
    fill($app(), page); add(page, mike(right > m.asked.length / 2 ? 'proud' : 'happy', 150), h('p.arrive', { lang: 'ja' }, 'ここから！'), h('h1', `Start at ${stop.name}`), h('p.lead', `${LINES[stop.line].name}. ${right} of ${m.asked.length} right.`),
      h('p', sure >= .78 ? 'This looks like the right place for you.' : 'This is our best guess. If it feels too easy, skip ahead whenever you like.'),
      h('p.muted', warm ? 'You\'ve been here before, so it\'ll make a good warm-up.' : fillIn.length ? `We'll skip the ${fillIn.length} words and characters that come before this. They'll pop up in your reviews now and then, so you can catch anything you've forgotten.` : old && old !== stop ? 'You\'ll keep all your progress.' : ''),
      h('div.stack', h('button.btn.main.wide', { onclick: settle }, 'Start here'), h('button.btn.wide', { onclick: async () => { await saveSettings({ courseAsked: info().version }); go('#/'); } }, 'Go back to where I was')), h('p.muted', 'You can retake this any time in Settings.')); scrollTo(0, 0);
  }
}
